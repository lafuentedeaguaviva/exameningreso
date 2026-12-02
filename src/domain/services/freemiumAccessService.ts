import { AuthenticatedUser } from '../../types/auth';

export type PaywallTriggerReason =
  | 'SIMULADOR_OFICIAL'
  | 'SEGUNDO_DIAGNOSTICO'
  | 'DIA_2_PLAN'
  | 'REVANCHA';

function toLocalDateKey(iso: string): string {
  const d = new Date(iso);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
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

  isDayOneTrialActive(user: AuthenticatedUser | null, isImpersonating: boolean = false): boolean {
    if (this.hasPremiumAccess(user, isImpersonating)) return false;
    if (!user?.diagnosticoGratisUsado || !user.pruebaDia1Inicio) return false;
    return toLocalDateKey(user.pruebaDia1Inicio) === toLocalDateKey(new Date().toISOString());
  },

  isDayOneTrialExpired(user: AuthenticatedUser | null, isImpersonating: boolean = false): boolean {
    if (this.hasPremiumAccess(user, isImpersonating)) return false;
    if (!user?.diagnosticoGratisUsado || !user.pruebaDia1Inicio) return false;
    return toLocalDateKey(user.pruebaDia1Inicio) !== toLocalDateKey(new Date().toISOString());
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

  getPaywallCopy(reason: PaywallTriggerReason): {
    readonly title: string;
    readonly subtitle: string;
  } {
    switch (reason) {
      case 'SIMULADOR_OFICIAL':
        return {
          title: 'Desbloquea los Simulacros Oficiales ilimitados',
          subtitle:
            'Tu cuenta gratuita incluye 1 diagnóstico + las actividades del Día 1. Activa tu plan por QR para rendir simulacros cronometrados ilimitados.'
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
