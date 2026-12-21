import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { AuthenticatedUser } from '../../types/auth';
import { PlanCatalogService } from './planCatalogService';

export interface SiblingCouponRecord {
  readonly code: string;
  readonly buyerUserId: string;
  readonly buyerEmail: string;
  readonly status: 'DISPONIBLE' | 'CANJEADO';
  readonly redeemedByEmail?: string | null;
  readonly expiresAtIso: string;
  readonly createdAtIso: string;
}

const LOCAL_COUPONS_KEY = 'selah_sibling_coupons_v1';

function readLocalCoupons(): SiblingCouponRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_COUPONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalCoupons(items: ReadonlyArray<SiblingCouponRecord>): void {
  try {
    localStorage.setItem(LOCAL_COUPONS_KEY, JSON.stringify(items));
  } catch {
    // ignore storage quota errors
  }
}

function generateCouponCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `SELAH-H2-${suffix}`;
}

export class SiblingCouponService {
  /**
   * Emite un cupón de 1 solo uso para la cuenta independiente del Hermano 2
   * al confirmar un pago de Plan Hermanos (CAMPAMENTO_HERMANOS_89).
   */
  public static async issueCouponForBuyer(
    buyer: AuthenticatedUser,
    orderId?: string
  ): Promise<SiblingCouponRecord> {
    const expiresAtIso =
      PlanCatalogService.computeExpiresAtIso('CAMPAMENTO_VERANO_69') ||
      new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString();

    const record: SiblingCouponRecord = {
      code: generateCouponCode(),
      buyerUserId: buyer.id,
      buyerEmail: buyer.email,
      status: 'DISPONIBLE',
      redeemedByEmail: null,
      expiresAtIso,
      createdAtIso: new Date().toISOString()
    };

    const existing = readLocalCoupons();
    saveLocalCoupons([record, ...existing]);

    if (!buyer.id.startsWith('local-') && supabaseWrapper.hasActiveConnection()) {
      const client = supabaseWrapper.getClient();
      if (client) {
        try {
          await client.from('cupones_hermanos').insert({
            codigo: record.code,
            comprador_usuario_id: buyer.id,
            comprador_email: buyer.email,
            orden_pago_id: orderId || null,
            plan_otorgado: 'CAMPAMENTO_VERANO_69',
            modulo_otorgado: 'CAMPAMENTOS',
            estado: 'DISPONIBLE',
            fecha_expiracion: expiresAtIso
          });
        } catch {
          // degradación segura si aún no se corrió sql/13
        }
      }
    }

    return record;
  }

  public static async getCouponsIssuedByUser(
    user: AuthenticatedUser
  ): Promise<ReadonlyArray<SiblingCouponRecord>> {
    const localMatches = readLocalCoupons().filter(
      c => c.buyerUserId === user.id || c.buyerEmail.toLowerCase() === user.email.toLowerCase()
    );

    if (user.id.startsWith('local-') || !supabaseWrapper.hasActiveConnection()) {
      return localMatches;
    }

    const client = supabaseWrapper.getClient();
    if (!client) return localMatches;

    try {
      const { data, error } = await client
        .from('cupones_hermanos')
        .select('codigo, comprador_usuario_id, comprador_email, estado, canjeado_por_email, fecha_expiracion, creado_en')
        .eq('comprador_usuario_id', user.id)
        .order('creado_en', { ascending: false });

      if (error || !Array.isArray(data)) return localMatches;

      const cloudItems: SiblingCouponRecord[] = data.map(row => ({
        code: String(row.codigo),
        buyerUserId: String(row.comprador_usuario_id),
        buyerEmail: String(row.comprador_email || user.email),
        status: row.estado === 'CANJEADO' ? 'CANJEADO' : 'DISPONIBLE',
        redeemedByEmail: row.canjeado_por_email ? String(row.canjeado_por_email) : null,
        expiresAtIso: String(row.fecha_expiracion),
        createdAtIso: String(row.creado_en || new Date().toISOString())
      }));

      const merged = new Map<string, SiblingCouponRecord>();
      localMatches.forEach(c => merged.set(c.code, c));
      cloudItems.forEach(c => merged.set(c.code, c));
      return Array.from(merged.values());
    } catch {
      return localMatches;
    }
  }

  /**
   * Canjea un cupón de Hermano 2 en su PROPIA cuenta independiente.
   * Nunca permite mezclar cuentas: bloquea si el comprador intenta canjear su propio cupón.
   */
  public static async redeemCoupon(
    rawCode: string,
    currentUser: AuthenticatedUser
  ): Promise<{
    readonly ok: boolean;
    readonly message: string;
    readonly expiresAtIso?: string | null;
  }> {
    const code = rawCode.trim().toUpperCase();
    if (!code || !code.startsWith('SELAH-H2-')) {
      return {
        ok: false,
        message: 'Ingresa un código válido con formato SELAH-H2-XXXXXX.'
      };
    }

    // 1. Intentar canje oficial en Supabase
    if (!currentUser.id.startsWith('local-') && supabaseWrapper.hasActiveConnection()) {
      const client = supabaseWrapper.getClient();
      if (client) {
        try {
          const { data: couponRow, error } = await client
            .from('cupones_hermanos')
            .select('*')
            .eq('codigo', code)
            .maybeSingle();

          if (!error && couponRow) {
            if (couponRow.estado === 'CANJEADO') {
              return { ok: false, message: 'Este cupón ya fue canjeado anteriormente.' };
            }
            if (String(couponRow.comprador_usuario_id) === currentUser.id) {
              return {
                ok: false,
                message:
                  'Este cupón es para la cuenta independiente de tu hermano/a. Inicia sesión con su propia cuenta para canjearlo sin mezclar sus avances.'
              };
            }

            const expiresAtIso = String(
              couponRow.fecha_expiracion ||
                PlanCatalogService.computeExpiresAtIso('CAMPAMENTO_VERANO_69')
            );

            await client
              .from('cupones_hermanos')
              .update({
                estado: 'CANJEADO',
                canjeado_por_usuario_id: currentUser.id,
                canjeado_por_email: currentUser.email,
                fecha_canje: new Date().toISOString()
              })
              .eq('codigo', code);

            await client.from('usuario_modulos_acceso').upsert(
              {
                usuario_id: currentUser.id,
                modulo_id: 'CAMPAMENTOS',
                plan_code: 'CAMPAMENTO_VERANO_69',
                estado: 'ACTIVA',
                fecha_expiracion: expiresAtIso
              },
              { onConflict: 'usuario_id,modulo_id' }
            );

            return {
              ok: true,
              expiresAtIso,
              message:
                '¡Cupón de Hermano canjeado! Tu cuenta independiente de Campamentos (90 días) ya está activa.'
            };
          }
        } catch {
          // fallback local abajo
        }
      }
    }

    // 2. Respaldo local (útil para pruebas locales o antes de correr sql/13)
    const locals = readLocalCoupons();
    const found = locals.find(c => c.code === code);
    if (!found) {
      return {
        ok: false,
        message: 'No encontramos ese cupón. Verifica que esté bien escrito o pide soporte por WhatsApp.'
      };
    }
    if (found.status === 'CANJEADO') {
      return { ok: false, message: 'Este cupón ya fue utilizado.' };
    }
    if (found.buyerUserId === currentUser.id) {
      return {
        ok: false,
        message:
          'Este cupón debe canjearse en la cuenta propia del Hermano 2 para no mezclar su aprendizaje.'
      };
    }

    const updatedLocals = locals.map(c =>
      c.code === code
        ? { ...c, status: 'CANJEADO' as const, redeemedByEmail: currentUser.email }
        : c
    );
    saveLocalCoupons(updatedLocals);

    return {
      ok: true,
      expiresAtIso: found.expiresAtIso,
      message: '¡Cupón canjeado con éxito! Tu cuenta independiente de Campamentos ya está activa.'
    };
  }

  public static buildWhatsAppShareUrl(code: string, buyerName: string): string {
    const text = `🎁 *Cupón Plan Hermanos — SELAH (proyectoedu.cloud)*\n\nHola, ${buyerName} activó el Plan Hermanos y aquí tienes tu cupón para tu PROPIA cuenta independiente (90 días de Campamentos):\n\n🔑 Código: *${code}*\n\n1. Crea o entra a tu propia cuenta en proyectoedu.cloud\n2. Ve a *Planes y QR* → *Canjear Cupón de Hermano*\n3. Pega el código ¡y listo!`;
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  }
}
