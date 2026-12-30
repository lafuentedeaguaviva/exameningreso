import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { PlanCode } from '../../types/auth';
import { PlanCatalogService } from './planCatalogService';

export type QrOrderStatus = 'PENDIENTE' | 'REVISION_MANUAL' | 'PAGADO' | 'EXPIRADO' | 'RECHAZADO';

export interface QrPaymentConfig {
  readonly accountHolderName: string;
  readonly bankName: string;
  readonly qrImageUrl: string;
  readonly whatsappSupportE164: string;
  readonly orderExpirationMinutes: number;
}

export interface QrPaymentOrder {
  readonly id: string;
  readonly userId: string | null;
  readonly userEmail: string;
  readonly userName: string;
  readonly planCode: PlanCode;
  readonly baseAmountBob: number;
  readonly uniqueCents: number;
  readonly expectedAmountBob: number;
  readonly referenceCode: string;
  readonly status: QrOrderStatus;
  readonly expiresAt: string;
  readonly payerName?: string | null;
  readonly receiptNote?: string | null;
  readonly verifiedBy?: 'WEBHOOK_ANDROID' | 'ADMIN_MANUAL' | null;
  readonly verifiedAt?: string | null;
  readonly createdAt: string;
}

export interface QrNotificationLog {
  readonly id: string;
  readonly packageName: string | null;
  readonly title: string | null;
  readonly body: string;
  readonly parsedAmountBob: number | null;
  readonly parsedReference: string | null;
  readonly matchStatus: 'EMPAREDADO' | 'SIN_COINCIDENCIA' | 'IGNORADO';
  readonly receivedAt: string;
}

const LOCAL_CONFIG_KEY = 'selah_qr_config_v1';
const LOCAL_ORDERS_KEY = 'selah_qr_orders_v1';

const DEFAULT_QR_CONFIG: QrPaymentConfig = {
  accountHolderName: 'proyectoedu.cloud (Configura tu nombre en Admin)',
  bankName: 'BCP / Banco Unión / Yape Bolivia',
  qrImageUrl: '',
  whatsappSupportE164: '+59170000000',
  orderExpirationMinutes: 25
};

function readLocalConfig(): QrPaymentConfig {
  if (typeof window === 'undefined') return DEFAULT_QR_CONFIG;
  try {
    const raw = localStorage.getItem(LOCAL_CONFIG_KEY);
    return raw ? { ...DEFAULT_QR_CONFIG, ...(JSON.parse(raw) as Partial<QrPaymentConfig>) } : DEFAULT_QR_CONFIG;
  } catch {
    return DEFAULT_QR_CONFIG;
  }
}

function readLocalOrders(): QrPaymentOrder[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(LOCAL_ORDERS_KEY);
    return raw ? (JSON.parse(raw) as QrPaymentOrder[]) : [];
  } catch {
    return [];
  }
}

function writeLocalOrders(orders: QrPaymentOrder[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(orders.slice(0, 100)));
  } catch {
    // ignore
  }
}

function generateReferenceCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i += 1) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `SLH-${suffix}`;
}

function generateUniqueCents(existingPendingCents: ReadonlyArray<number>): number {
  const used = new Set(existingPendingCents);
  for (let attempt = 0; attempt < 30; attempt += 1) {
    const candidate = Math.floor(Math.random() * 89) + 11; // 11..99
    if (!used.has(candidate)) return candidate;
  }
  return Math.floor(Math.random() * 89) + 11;
}

export const QrPaymentVerificationService = {
  async getConfig(): Promise<QrPaymentConfig> {
    const client = supabaseWrapper.getClient();
    if (!client) return readLocalConfig();

    const { data, error } = await client
      .from('configuracion_pago_qr')
      .select('*')
      .eq('id', 1)
      .maybeSingle();

    if (error || !data) return readLocalConfig();

    return {
      accountHolderName: data.nombre_titular || DEFAULT_QR_CONFIG.accountHolderName,
      bankName: data.nombre_banco || DEFAULT_QR_CONFIG.bankName,
      qrImageUrl: data.url_imagen_qr || '',
      whatsappSupportE164: data.whatsapp_soporte_e164 || DEFAULT_QR_CONFIG.whatsappSupportE164,
      orderExpirationMinutes: Number(data.minutos_expiracion_orden) || 25
    };
  },

  async saveConfig(config: QrPaymentConfig): Promise<{ ok: boolean; message?: string }> {
    if (typeof window !== 'undefined') {
      localStorage.setItem(LOCAL_CONFIG_KEY, JSON.stringify(config));
    }
    const client = supabaseWrapper.getClient();
    if (!client) return { ok: true, message: 'Guardado localmente (conecta Supabase para sincronizar).' };

    const { error } = await client.from('configuracion_pago_qr').upsert({
      id: 1,
      nombre_titular: config.accountHolderName,
      nombre_banco: config.bankName,
      url_imagen_qr: config.qrImageUrl,
      whatsapp_soporte_e164: config.whatsappSupportE164,
      minutos_expiracion_orden: config.orderExpirationMinutes,
      fecha_actualizacion: new Date().toISOString()
    });

    if (error) return { ok: false, message: error.message };
    return { ok: true, message: 'Configuración de QR guardada en Supabase.' };
  },

  async createOrder(params: {
    readonly userId: string | null;
    readonly userEmail: string;
    readonly userName: string;
    readonly planCode: PlanCode;
  }): Promise<QrPaymentOrder> {
    const plan = PlanCatalogService.getPlanByCode(params.planCode);
    const config = await this.getConfig();
    const client = supabaseWrapper.getClient();

    let pendingCents: number[] = [];
    if (client) {
      const { data } = await client
        .from('ordenes_pago_qr')
        .select('centavos_unicos')
        .in('estado', ['PENDIENTE', 'REVISION_MANUAL'])
        .gt('expira_en', new Date().toISOString());
      pendingCents = (data || []).map(r => Number(r.centavos_unicos));
    } else {
      pendingCents = readLocalOrders()
        .filter(o => o.status === 'PENDIENTE' || o.status === 'REVISION_MANUAL')
        .map(o => o.uniqueCents);
    }

    const uniqueCents = generateUniqueCents(pendingCents);
    const expectedAmountBob = Math.round((plan.priceBob + uniqueCents / 100) * 100) / 100;
    const referenceCode = generateReferenceCode();
    const expiresAt = new Date(Date.now() + config.orderExpirationMinutes * 60 * 1000).toISOString();

    const localOrder: QrPaymentOrder = {
      id: typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `ord-${Date.now()}`,
      userId: params.userId,
      userEmail: params.userEmail,
      userName: params.userName,
      planCode: params.planCode,
      baseAmountBob: plan.priceBob,
      uniqueCents,
      expectedAmountBob,
      referenceCode,
      status: 'PENDIENTE',
      expiresAt,
      createdAt: new Date().toISOString()
    };

    if (client && params.userId && !params.userId.startsWith('local-')) {
      const { data, error } = await client
        .from('ordenes_pago_qr')
        .insert({
          usuario_id: params.userId,
          correo_usuario: params.userEmail,
          nombre_usuario: params.userName,
          codigo_plan: params.planCode,
          monto_base_bob: plan.priceBob,
          centavos_unicos: uniqueCents,
          monto_esperado_bob: expectedAmountBob,
          codigo_referencia: referenceCode,
          estado: 'PENDIENTE',
          expira_en: expiresAt
        })
        .select('*')
        .single();

      if (!error && data) {
        return {
          ...localOrder,
          id: data.id
        };
      }
    }

    const existing = readLocalOrders();
    writeLocalOrders([localOrder, ...existing]);
    return localOrder;
  },

  async getOrderStatus(orderId: string): Promise<QrPaymentOrder | null> {
    const client = supabaseWrapper.getClient();
    if (client) {
      const { data, error } = await client
        .from('ordenes_pago_qr')
        .select('*')
        .eq('id', orderId)
        .maybeSingle();

      if (!error && data) {
        return {
          id: data.id,
          userId: data.usuario_id,
          userEmail: data.correo_usuario,
          userName: data.nombre_usuario,
          planCode: data.codigo_plan as PlanCode,
          baseAmountBob: Number(data.monto_base_bob),
          uniqueCents: Number(data.centavos_unicos),
          expectedAmountBob: Number(data.monto_esperado_bob),
          referenceCode: data.codigo_referencia,
          status: data.estado as QrOrderStatus,
          expiresAt: data.expira_en,
          payerName: data.nombre_pagador,
          receiptNote: data.nota_comprobante,
          verifiedBy: data.verificado_por,
          verifiedAt: data.verificado_en,
          createdAt: data.fecha_creacion
        };
      }
    }

    return readLocalOrders().find(o => o.id === orderId) || null;
  },

  async markForManualReview(orderId: string, receiptNote: string): Promise<boolean> {
    const client = supabaseWrapper.getClient();
    if (client) {
      const { error } = await client
        .from('ordenes_pago_qr')
        .update({ estado: 'REVISION_MANUAL', nota_comprobante: receiptNote })
        .eq('id', orderId);
      if (!error) return true;
    }

    const updated = readLocalOrders().map(o =>
      o.id === orderId ? { ...o, status: 'REVISION_MANUAL' as const, receiptNote } : o
    );
    writeLocalOrders(updated);
    return true;
  },

  async listAllOrders(): Promise<ReadonlyArray<QrPaymentOrder>> {
    const client = supabaseWrapper.getClient();
    if (client) {
      const { data, error } = await client
        .from('ordenes_pago_qr')
        .select('*')
        .order('fecha_creacion', { ascending: false })
        .limit(80);

      if (!error && data) {
        return data.map(row => ({
          id: row.id,
          userId: row.usuario_id,
          userEmail: row.correo_usuario,
          userName: row.nombre_usuario,
          planCode: row.codigo_plan as PlanCode,
          baseAmountBob: Number(row.monto_base_bob),
          uniqueCents: Number(row.centavos_unicos),
          expectedAmountBob: Number(row.monto_esperado_bob),
          referenceCode: row.codigo_referencia,
          status: row.estado as QrOrderStatus,
          expiresAt: row.expira_en,
          payerName: row.nombre_pagador,
          receiptNote: row.nota_comprobante,
          verifiedBy: row.verificado_por,
          verifiedAt: row.verificado_en,
          createdAt: row.fecha_creacion
        }));
      }
    }
    return readLocalOrders();
  },

  async listNotificationLogs(): Promise<ReadonlyArray<QrNotificationLog>> {
    const client = supabaseWrapper.getClient();
    if (!client) return [];

    const { data, error } = await client
      .from('bitacora_notificaciones_qr')
      .select('*')
      .order('recibido_en', { ascending: false })
      .limit(40);

    if (error || !data) return [];
    return data.map(row => ({
      id: row.id,
      packageName: row.nombre_paquete,
      title: row.titulo,
      body: row.cuerpo,
      parsedAmountBob: row.monto_detectado_bob !== null ? Number(row.monto_detectado_bob) : null,
      parsedReference: row.referencia_detectada,
      matchStatus: row.estado_coincidencia,
      receivedAt: row.recibido_en
    }));
  },

  async approveOrderManually(order: QrPaymentOrder): Promise<{ ok: boolean; message?: string }> {
    const plan = PlanCatalogService.getPlanByCode(order.planCode);
    let expiresAt: string | null = plan.fixedExpiresAt;
    if (!expiresAt && plan.durationDays) {
      const d = new Date();
      d.setDate(d.getDate() + plan.durationDays);
      expiresAt = d.toISOString();
    }

    const nowIso = new Date().toISOString();
    const client = supabaseWrapper.getClient();

    if (client && order.userId && !order.userId.startsWith('local-')) {
      const { error: orderErr } = await client
        .from('ordenes_pago_qr')
        .update({
          estado: 'PAGADO',
          verificado_por: 'ADMIN_MANUAL',
          verificado_en: nowIso
        })
        .eq('id', order.id);

      if (orderErr) return { ok: false, message: orderErr.message };

      await client
        .from('cuentas_usuario')
        .update({
          codigo_plan: order.planCode,
          estado_plan: 'ACTIVA',
          plan_vence_en: expiresAt,
          fecha_actualizacion: nowIso
        })
        .eq('id', order.userId);

      return { ok: true, message: `Plan ${plan.name} activado para ${order.userEmail}.` };
    }

    const updated = readLocalOrders().map(o =>
      o.id === order.id
        ? { ...o, status: 'PAGADO' as const, verifiedBy: 'ADMIN_MANUAL' as const, verifiedAt: nowIso }
        : o
    );
    writeLocalOrders(updated);
    return { ok: true, message: 'Orden aprobada en modo local.' };
  },

  async rejectOrder(orderId: string): Promise<void> {
    const client = supabaseWrapper.getClient();
    if (client) {
      await client.from('ordenes_pago_qr').update({ estado: 'RECHAZADO' }).eq('id', orderId);
    }
    const updated = readLocalOrders().map(o =>
      o.id === orderId ? { ...o, status: 'RECHAZADO' as const } : o
    );
    writeLocalOrders(updated);
  },

  buildWhatsAppSupportUrl(config: QrPaymentConfig, message: string): string {
    const cleanPhone = config.whatsappSupportE164.replace(/[^\d]/g, '');
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  },

  buildWhatsAppProofUrl(config: QrPaymentConfig, order: QrPaymentOrder): string {
    const msg =
      `Hola proyectoedu.cloud, acabo de pagar por QR:\n` +
      `• Código: ${order.referenceCode}\n` +
      `• Monto exacto: Bs. ${order.expectedAmountBob.toFixed(2)}\n` +
      `• Correo: ${order.userEmail}\n` +
      `Adjunto mi comprobante para activar mi plan.`;
    return this.buildWhatsAppSupportUrl(config, msg);
  }
};
