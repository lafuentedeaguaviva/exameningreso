import { AppModuleId, AuthenticatedUser, ModuleEntitlement, PlanCode, PlanStatus } from '../../types/auth';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { scopedUserKey } from './userSessionScope';

export const FREE_CAMP_LESSONS_LIMIT = 2;
export const FREE_TRIAL_DAYS = 3;
const FREE_CAMP_LESSONS_KEY = 'selah_camp_free_lessons_used_v1';
const LOCAL_TRIAL_START_KEY = 'selah_trial_3days_start_v1';

export type PaywallTriggerReason =
  | 'SIMULADOR_OFICIAL'
  | 'SEGUNDO_DIAGNOSTICO'
  | 'DIA_2_PLAN'
  | 'REVANCHA'
  | 'CAMPAMENTO_LIMITE_2_LECCIONES';

function toLocalDayStartMs(iso: string): number {
  const d = new Date(iso);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

function getDiffCalendarDays(startIso: string, nowIso: string): number {
  const msPerDay = 86_400_000;
  return Math.floor((toLocalDayStartMs(nowIso) - toLocalDayStartMs(startIso)) / msPerDay);
}

export const FreemiumAccessService = {
  hasPremiumAccess(user: AuthenticatedUser | null, isImpersonating: boolean = false): boolean {
    if (!user) return false;
    if (!isImpersonating && (user.role === 'ADMIN' || user.role === 'REVISOR')) {
      return true;
    }
    if (user.planCode === 'GRATIS' || user.planStatus !== 'ACTIVA') {
      return false;
    }
    if (user.planExpiresAt) {
      return new Date(user.planExpiresAt).getTime() > Date.now();
    }
    return true;
  },

  canTakeFreeDiagnostic(user: AuthenticatedUser | null, isImpersonating: boolean = false): boolean {
    if (this.hasPremiumAccess(user, isImpersonating)) return true;
    return !user?.diagnosticoGratisUsado;
  },

  ensureLocalTrialStarted(): string {
    try {
      const key = scopedUserKey(LOCAL_TRIAL_START_KEY);
      const existing = localStorage.getItem(key);
      if (existing) return existing;
      const nowIso = new Date().toISOString();
      localStorage.setItem(key, nowIso);
      return nowIso;
    } catch {
      return new Date().toISOString();
    }
  },

  getTrialStartIso(user: AuthenticatedUser | null): string | null {
    if (user?.pruebaDia1Inicio) return user.pruebaDia1Inicio;
    try {
      return localStorage.getItem(scopedUserKey(LOCAL_TRIAL_START_KEY));
    } catch {
      return null;
    }
  },

  getRemainingTrialDays(
    user: AuthenticatedUser | null,
    isImpersonating: boolean = false
  ): number {
    if (this.hasPremiumAccess(user, isImpersonating)) return 0;
    const startIso = this.getTrialStartIso(user);
    if (!startIso) return 0;
    const diffDays = getDiffCalendarDays(startIso, new Date().toISOString());
    if (diffDays < 0 || diffDays >= FREE_TRIAL_DAYS) return 0;
    return FREE_TRIAL_DAYS - diffDays;
  },

  isDayOneTrialActive(user: AuthenticatedUser | null, isImpersonating: boolean = false): boolean {
    if (this.hasPremiumAccess(user, isImpersonating)) return false;
    return this.getRemainingTrialDays(user, isImpersonating) > 0;
  },

  isDayOneTrialExpired(user: AuthenticatedUser | null, isImpersonating: boolean = false): boolean {
    if (this.hasPremiumAccess(user, isImpersonating)) return false;
    const startIso = this.getTrialStartIso(user);
    if (!startIso) return false;
    return getDiffCalendarDays(startIso, new Date().toISOString()) >= FREE_TRIAL_DAYS;
  },

  canAccessOfficialSimulator(
    user: AuthenticatedUser | null,
    isImpersonating: boolean = false
  ): boolean {
    return this.hasPremiumAccess(user, isImpersonating);
  },

  canAccessRevancha(user: AuthenticatedUser | null, isImpersonating: boolean = false): boolean {
    return this.hasPremiumAccess(user, isImpersonating);
  },

  /**
   * Resuelve qué módulos (CAMPAMENTOS / INGRESO_UNIVERSITARIO) puede ver el usuario
   * según su compra (entitlements), plan activo o rol.
   * - Si solo compró Campamentos => ['CAMPAMENTOS']
   * - Si solo compró Ingreso Universitario => ['INGRESO_UNIVERSITARIO']
   * - Si tiene Combo o rol ADMIN/REVISOR => ['INGRESO_UNIVERSITARIO', 'CAMPAMENTOS']
   * - Si está en plan GRATIS => respeta su módulo elegido en onboarding (default INGRESO_UNIVERSITARIO)
   */
  getEnabledModules(
    user: AuthenticatedUser | null,
    isImpersonating: boolean = false
  ): ReadonlyArray<AppModuleId> {
    if (!user) return ['INGRESO_UNIVERSITARIO'];
    if (!isImpersonating && (user.role === 'ADMIN' || user.role === 'REVISOR')) {
      return ['INGRESO_UNIVERSITARIO', 'CAMPAMENTOS'];
    }

    const activeFromEntitlements = (user.moduleEntitlements || [])
      .filter(e => {
        if (e.status !== 'ACTIVA') return false;
        if (e.expiresAt && new Date(e.expiresAt).getTime() <= Date.now()) return false;
        return true;
      })
      .map(e => e.moduleId);

    const moduleSet = new Set<AppModuleId>(activeFromEntitlements);

    if (this.hasPremiumAccess(user, isImpersonating)) {
      if (user.planCode === 'COMBO_TOTAL_119') {
        moduleSet.add('INGRESO_UNIVERSITARIO');
        moduleSet.add('CAMPAMENTOS');
      } else if (
        user.planCode === 'CAMPAMENTO_4_SEMANAS_49' ||
        user.planCode === 'CAMPAMENTO_VERANO_69' ||
        user.planCode === 'CAMPAMENTO_HERMANOS_89'
      ) {
        moduleSet.add('CAMPAMENTOS');
      } else {
        moduleSet.add('INGRESO_UNIVERSITARIO');
      }
    }

    if (moduleSet.size > 0) {
      return Array.from(moduleSet);
    }

    // Usuarios gratuitos pueden explorar ambos módulos (en Campamentos tienen 2 lecciones gratis)
    return user.preferredModule === 'CAMPAMENTOS'
      ? ['CAMPAMENTOS', 'INGRESO_UNIVERSITARIO']
      : ['INGRESO_UNIVERSITARIO', 'CAMPAMENTOS'];
  },

  hasCampamentosAccess(
    user: AuthenticatedUser | null,
    isImpersonating: boolean = false
  ): boolean {
    if (!user) return false;
    if (!isImpersonating && (user.role === 'ADMIN' || user.role === 'REVISOR')) {
      return true;
    }
    const hasEntitlement = (user.moduleEntitlements || []).some(
      e =>
        e.moduleId === 'CAMPAMENTOS' &&
        e.status === 'ACTIVA' &&
        (!e.expiresAt || new Date(e.expiresAt).getTime() > Date.now())
    );
    if (hasEntitlement) return true;
    if (!this.hasPremiumAccess(user, isImpersonating)) return false;
    return (
      user.planCode === 'COMBO_TOTAL_119' ||
      user.planCode === 'CAMPAMENTO_4_SEMANAS_49' ||
      user.planCode === 'CAMPAMENTO_VERANO_69' ||
      user.planCode === 'CAMPAMENTO_HERMANOS_89'
    );
  },

  getUsedFreeCampLessonIds(): ReadonlyArray<string> {
    try {
      const raw = localStorage.getItem(scopedUserKey(FREE_CAMP_LESSONS_KEY));
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
    } catch {
      return [];
    }
  },

  getRemainingFreeCampLessons(
    user: AuthenticatedUser | null,
    isImpersonating: boolean = false
  ): number {
    if (
      this.hasCampamentosAccess(user, isImpersonating) ||
      this.isDayOneTrialActive(user, isImpersonating)
    ) {
      return Infinity;
    }
    const used = this.getUsedFreeCampLessonIds().length;
    return Math.max(0, FREE_CAMP_LESSONS_LIMIT - used);
  },

  canAccessCampLesson(
    topicId: string,
    user: AuthenticatedUser | null,
    isImpersonating: boolean = false
  ): boolean {
    if (
      this.hasCampamentosAccess(user, isImpersonating) ||
      this.isDayOneTrialActive(user, isImpersonating)
    ) {
      return true;
    }
    const used = this.getUsedFreeCampLessonIds();
    if (used.includes(topicId)) return true;
    return used.length < FREE_CAMP_LESSONS_LIMIT;
  },

  recordFreeCampLessonUsed(
    topicId: string,
    user: AuthenticatedUser | null,
    isImpersonating: boolean = false
  ): void {
    if (!topicId || this.hasCampamentosAccess(user, isImpersonating)) return;
    const used = this.getUsedFreeCampLessonIds();
    if (used.includes(topicId)) return;
    try {
      localStorage.setItem(
        scopedUserKey(FREE_CAMP_LESSONS_KEY),
        JSON.stringify([...used, topicId])
      );
    } catch {
      // Ignorar errores de almacenamiento local
    }
  },

  hasModuleAccess(
    user: AuthenticatedUser | null,
    moduleId: AppModuleId,
    isImpersonating: boolean = false
  ): boolean {
    return this.getEnabledModules(user, isImpersonating).includes(moduleId);
  },

  canSwitchModules(
    user: AuthenticatedUser | null,
    isImpersonating: boolean = false
  ): boolean {
    return this.getEnabledModules(user, isImpersonating).length > 1;
  },

  async hydrateModuleEntitlementsFromDb(userId: string): Promise<ReadonlyArray<ModuleEntitlement>> {
    if (!userId || userId.startsWith('local-') || !supabaseWrapper.hasActiveConnection()) {
      return [];
    }
    const client = supabaseWrapper.getClient();
    if (!client) return [];

    try {
      const { data, error } = await client
        .from('usuario_modulos_acceso')
        .select('modulo_id, plan_code, estado, fecha_expiracion')
        .eq('usuario_id', userId);

      if (error || !Array.isArray(data)) return [];
      return data
        .filter(
          row => row.modulo_id === 'INGRESO_UNIVERSITARIO' || row.modulo_id === 'CAMPAMENTOS'
        )
        .map(row => ({
          moduleId: row.modulo_id as AppModuleId,
          planCode: (row.plan_code || 'GRATIS') as PlanCode,
          status: (row.estado || 'ACTIVA') as PlanStatus,
          expiresAt: row.fecha_expiracion ? String(row.fecha_expiracion) : null
        }));
    } catch {
      return [];
    }
  },

  getPaywallCopy(reason: PaywallTriggerReason): {
    readonly title: string;
    readonly subtitle: string;
  } {
    switch (reason) {
      case 'SIMULADOR_OFICIAL':
        return {
          title: 'Desbloquea los Simulacros Oficiales ilimitados',
          subtitle:
            'Tu cuenta gratuita incluye 1 diagnóstico + 3 días de prueba gratis. Activa tu plan por QR para rendir simulacros cronometrados ilimitados.'
        };
      case 'SEGUNDO_DIAGNOSTICO':
        return {
          title: 'Ya usaste tu Examen Diagnóstico gratuito',
          subtitle:
            'Activa tu Pase hasta Febrero o Plan Mensual por QR para evaluar todas las carreras que quieras y seguir tu avance completo.'
        };
      case 'REVANCHA':
        return {
          title: 'Modo Revancha disponible con Plan Activo',
          subtitle:
            'Vuelve a entrenar todas tus preguntas falladas hasta dominarlas al 100% activando tu acceso por QR en segundos.'
        };
      case 'CAMPAMENTO_LIMITE_2_LECCIONES':
        return {
          title: 'Completaste tus 2 lecciones gratis en Escuelas y Campamentos',
          subtitle:
            'Ya probaste nuestras lecciones interactivas y herramientas visuales. Activa tu Pase Campamento por QR (desde Bs. 49) para desbloquear las 7 Escuelas completas, Hojas PDF y Diplomas Verificables.'
        };
      case 'DIA_2_PLAN':
      default:
        return {
          title: 'Completaste tu Día 1 Gratis · Continúa al Día 2',
          subtitle:
            'Ya probaste tu diagnóstico y tu plan de 1 día. Activa tu plan por QR para desbloquear todos los días de estudio hasta tu examen.'
        };
    }
  }
};
