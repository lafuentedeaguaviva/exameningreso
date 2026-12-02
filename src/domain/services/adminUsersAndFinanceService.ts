import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { AuthenticatedUser, PlanCode, PlanStatus, UserRole } from '../../types/auth';
import { PlanCatalogService } from './planCatalogService';
import { QrPaymentOrder, QrPaymentVerificationService } from './qrPaymentVerificationService';

export interface AdminUserAccount extends AuthenticatedUser {
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly department?: string | null;
  readonly targetCareerId?: string | null;
}

export interface MonthlyRevenueBucket {
  readonly monthKey: string; // YYYY-MM
  readonly monthLabel: string; // ej: "Dic 2026"
  readonly mensualCount: number;
  readonly mensualRevenueBob: number;
  readonly paseFebreroCount: number;
  readonly paseFebreroRevenueBob: number;
  readonly totalOrders: number;
  readonly totalRevenueBob: number;
}

export interface FinanceDashboardSummary {
  readonly totalRevenueBob: number;
  readonly currentMonthRevenueBob: number;
  readonly previousMonthRevenueBob: number;
  readonly monthOverMonthPct: number | null;
  readonly pendingReviewBob: number;
  readonly pendingReviewCount: number;
  readonly paidOrdersCount: number;
  readonly averageTicketBob: number;
  readonly totalUsersCount: number;
  readonly paidUsersCount: number;
  readonly conversionRatePct: number;
  readonly monthlyBuckets: ReadonlyArray<MonthlyRevenueBucket>;
}

const MONTH_NAMES_ES = [
  'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun',
  'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'
] as const;

function formatMonthLabel(monthKey: string): string {
  const [yearStr, monthStr] = monthKey.split('-');
  const monthIdx = Math.max(0, Math.min(11, Number(monthStr) - 1));
  return `${MONTH_NAMES_ES[monthIdx]} ${yearStr}`;
}

export const AdminUsersAndFinanceService = {
  async listAllUsers(): Promise<{
    readonly users: ReadonlyArray<AdminUserAccount>;
    readonly source: 'SUPABASE' | 'LOCAL_EMPTY';
    readonly error?: string;
  }> {
    const client = supabaseWrapper.getClient();
    if (!client) {
      return {
        users: [],
        source: 'LOCAL_EMPTY',
        error: 'Conecta Supabase para listar todas las cuentas registradas.'
      };
    }

    const { data, error } = await client
      .from('cuentas_usuario')
      .select(
        'id, correo_electronico, nombre_completo, rol, codigo_plan, estado_plan, plan_vence_en, url_avatar, departamento, carrera_objetivo_id, diagnostico_gratis_usado, prueba_dia_1_inicio, prueba_dia_1_carrera_id, fecha_creacion, fecha_actualizacion'
      )
      .order('fecha_creacion', { ascending: false })
      .limit(500);

    if (error || !data) {
      return {
        users: [],
        source: 'LOCAL_EMPTY',
        error: error?.message || 'No se pudo consultar cuentas_usuario.'
      };
    }

    const users: AdminUserAccount[] = data.map((row: any) => ({
      id: row.id,
      email: row.correo_electronico || '',
      fullName: row.nombre_completo || 'Postulante Selah',
      role: (row.rol || 'ESTUDIANTE') as UserRole,
      planCode: (row.codigo_plan || 'GRATIS') as PlanCode,
      planStatus: (row.estado_plan || 'ACTIVA') as PlanStatus,
      planExpiresAt: row.plan_vence_en ?? null,
      avatarUrl: row.url_avatar ?? undefined,
      isLocalSession: false,
      diagnosticoGratisUsado: Boolean(row.diagnostico_gratis_usado),
      pruebaDia1Inicio: row.prueba_dia_1_inicio ?? null,
      pruebaDia1CarreraId: row.prueba_dia_1_carrera_id ?? null,
      department: row.departamento ?? null,
      targetCareerId: row.carrera_objetivo_id ?? null,
      createdAt: row.fecha_creacion || new Date().toISOString(),
      updatedAt: row.fecha_actualizacion || row.fecha_creacion || new Date().toISOString()
    }));

    return { users, source: 'SUPABASE' };
  },

  async updateUserRole(userId: string, nextRole: UserRole): Promise<{ ok: boolean; message?: string }> {
    const client = supabaseWrapper.getClient();
    if (!client) return { ok: false, message: 'Supabase no conectado.' };

    const { error } = await client
      .from('cuentas_usuario')
      .update({
        rol: nextRole,
        fecha_actualizacion: new Date().toISOString()
      })
      .eq('id', userId);

    if (error) return { ok: false, message: error.message };
    return { ok: true, message: `Rol actualizado a ${nextRole}.` };
  },

  async updateUserPlan(userId: string, nextPlan: PlanCode): Promise<{ ok: boolean; message?: string }> {
    const client = supabaseWrapper.getClient();
    if (!client) return { ok: false, message: 'Supabase no conectado.' };

    const plan = PlanCatalogService.getPlanByCode(nextPlan);
    let expiresAt: string | null = plan.fixedExpiresAt;
    if (!expiresAt && plan.durationDays) {
      const d = new Date();
      d.setDate(d.getDate() + plan.durationDays);
      expiresAt = d.toISOString();
    }

    const { error } = await client
      .from('cuentas_usuario')
      .update({
        codigo_plan: nextPlan,
        estado_plan: 'ACTIVA',
        plan_vence_en: expiresAt,
        fecha_actualizacion: new Date().toISOString()
      })
      .eq('id', userId);

    if (error) return { ok: false, message: error.message };
    return { ok: true, message: `Plan actualizado a ${plan.name}.` };
  },

  async loadFinanceSummary(): Promise<{
    readonly summary: FinanceDashboardSummary;
    readonly orders: ReadonlyArray<QrPaymentOrder>;
  }> {
    const [orders, usersResult] = await Promise.all([
      QrPaymentVerificationService.listAllOrders(),
      this.listAllUsers()
    ]);

    const summary = this.computeFinanceSummary(orders, usersResult.users);
    return { summary, orders };
  },

  computeFinanceSummary(
    orders: ReadonlyArray<QrPaymentOrder>,
    users: ReadonlyArray<AdminUserAccount>
  ): FinanceDashboardSummary {
    const paidOrders = orders.filter(o => o.status === 'PAGADO');
    const pendingReviewOrders = orders.filter(
      o => o.status === 'REVISION_MANUAL' || o.status === 'PENDIENTE'
    );

    const totalRevenueBob = paidOrders.reduce((acc, o) => acc + o.expectedAmountBob, 0);
    const pendingReviewBob = pendingReviewOrders.reduce((acc, o) => acc + o.expectedAmountBob, 0);
    const averageTicketBob = paidOrders.length > 0 ? totalRevenueBob / paidOrders.length : 0;

    // Agrupar ingresos por mes (YYYY-MM)
    const bucketMap = new Map<
      string,
      {
        mensualCount: number;
        mensualRevenueBob: number;
        paseFebreroCount: number;
        paseFebreroRevenueBob: number;
        totalOrders: number;
        totalRevenueBob: number;
      }
    >();

    // Asegurar que aparezcan al menos los últimos 6 meses en el gráfico
    const now = new Date();
    for (let i = 5; i >= 0; i -= 1) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      bucketMap.set(key, {
        mensualCount: 0,
        mensualRevenueBob: 0,
        paseFebreroCount: 0,
        paseFebreroRevenueBob: 0,
        totalOrders: 0,
        totalRevenueBob: 0
      });
    }

    for (const order of paidOrders) {
      const refDate = new Date(order.verifiedAt || order.createdAt);
      const key = `${refDate.getFullYear()}-${String(refDate.getMonth() + 1).padStart(2, '0')}`;
      const curr = bucketMap.get(key) || {
        mensualCount: 0,
        mensualRevenueBob: 0,
        paseFebreroCount: 0,
        paseFebreroRevenueBob: 0,
        totalOrders: 0,
        totalRevenueBob: 0
      };

      const isMensual = order.planCode === 'MENSUAL_35';
      bucketMap.set(key, {
        mensualCount: curr.mensualCount + (isMensual ? 1 : 0),
        mensualRevenueBob: curr.mensualRevenueBob + (isMensual ? order.expectedAmountBob : 0),
        paseFebreroCount: curr.paseFebreroCount + (!isMensual ? 1 : 0),
        paseFebreroRevenueBob: curr.paseFebreroRevenueBob + (!isMensual ? order.expectedAmountBob : 0),
        totalOrders: curr.totalOrders + 1,
        totalRevenueBob: curr.totalRevenueBob + order.expectedAmountBob
      });
    }

    const monthlyBuckets: MonthlyRevenueBucket[] = Array.from(bucketMap.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([monthKey, stats]) => ({
        monthKey,
        monthLabel: formatMonthLabel(monthKey),
        mensualCount: stats.mensualCount,
        mensualRevenueBob: Math.round(stats.mensualRevenueBob * 100) / 100,
        paseFebreroCount: stats.paseFebreroCount,
        paseFebreroRevenueBob: Math.round(stats.paseFebreroRevenueBob * 100) / 100,
        totalOrders: stats.totalOrders,
        totalRevenueBob: Math.round(stats.totalRevenueBob * 100) / 100
      }));

    const currentMonthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const prevMonthKey = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, '0')}`;

    const currentMonthRevenueBob = bucketMap.get(currentMonthKey)?.totalRevenueBob || 0;
    const previousMonthRevenueBob = bucketMap.get(prevMonthKey)?.totalRevenueBob || 0;
    const monthOverMonthPct =
      previousMonthRevenueBob > 0
        ? Math.round(((currentMonthRevenueBob - previousMonthRevenueBob) / previousMonthRevenueBob) * 100)
        : null;

    const totalUsersCount = users.length;
    const paidUsersCount = users.filter(u => u.planCode !== 'GRATIS' && u.planStatus === 'ACTIVA').length;
    const conversionRatePct =
      totalUsersCount > 0 ? Math.round((paidUsersCount / totalUsersCount) * 1000) / 10 : 0;

    return {
      totalRevenueBob: Math.round(totalRevenueBob * 100) / 100,
      currentMonthRevenueBob: Math.round(currentMonthRevenueBob * 100) / 100,
      previousMonthRevenueBob: Math.round(previousMonthRevenueBob * 100) / 100,
      monthOverMonthPct,
      pendingReviewBob: Math.round(pendingReviewBob * 100) / 100,
      pendingReviewCount: pendingReviewOrders.length,
      paidOrdersCount: paidOrders.length,
      averageTicketBob: Math.round(averageTicketBob * 100) / 100,
      totalUsersCount,
      paidUsersCount,
      conversionRatePct,
      monthlyBuckets
    };
  },

  buildMonthlyRevenueCsv(buckets: ReadonlyArray<MonthlyRevenueBucket>): string {
    const header = [
      'Mes',
      'Ordenes Plan Mensual (Bs.35)',
      'Ingresos Mensual (Bs.)',
      'Ordenes Pase Febrero (Bs.79)',
      'Ingresos Pase Febrero (Bs.)',
      'Total Ordenes Pagadas',
      'Total Recaudado (Bs.)'
    ].join(',');

    const rows = buckets.map(b =>
      [
        `"${b.monthLabel}"`,
        b.mensualCount,
        b.mensualRevenueBob.toFixed(2),
        b.paseFebreroCount,
        b.paseFebreroRevenueBob.toFixed(2),
        b.totalOrders,
        b.totalRevenueBob.toFixed(2)
      ].join(',')
    );

    return [header, ...rows].join('\n');
  }
};
