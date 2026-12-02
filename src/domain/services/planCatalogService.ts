import { PlanCode } from '../../types/auth';

export interface SubscriptionPlanDefinition {
  readonly code: PlanCode;
  readonly name: string;
  readonly badge?: string;
  readonly tagline: string;
  readonly priceBob: number;
  readonly billingLabel: string;
  readonly billingMode: 'GRATIS' | 'MENSUAL' | 'PAGO_UNICO_FECHA_FIJA';
  readonly fixedExpiresAt: string | null;
  readonly durationDays: number | null;
  readonly isFeatured: boolean;
  readonly ctaLabel: string;
  readonly features: ReadonlyArray<string>;
}

export const FEBRUARY_PASS_EXPIRES_ISO = '2027-02-28T23:59:59-04:00';

export const SELAH_PLANS: ReadonlyArray<SubscriptionPlanDefinition> = [
  {
    code: 'GRATIS',
    name: 'Plan Explorador',
    tagline: 'Empieza gratis y mide tu probabilidad real de ingreso.',
    priceBob: 0,
    billingLabel: 'Gratis para siempre',
    billingMode: 'GRATIS',
    fixedExpiresAt: null,
    durationDays: null,
    isFeatured: false,
    ctaLabel: 'Empezar gratis',
    features: [
      '1 simulacro diagnóstico inicial',
      'Hasta 15 preguntas diarias de práctica',
      'Explorador de 89 carreras y temarios oficiales',
      'Funciona desde cualquier celular sin instalar nada'
    ]
  },
  {
    code: 'PASE_FEBRERO_79',
    name: 'Pase hasta Febrero',
    badge: 'Más elegido · Pago único',
    tagline: 'Todo desbloqueado hasta el 28 de febrero sin pagos mensuales.',
    priceBob: 79,
    billingLabel: 'Pago único · Acceso hasta 28 Feb',
    billingMode: 'PAGO_UNICO_FECHA_FIJA',
    fixedExpiresAt: FEBRUARY_PASS_EXPIRES_ISO,
    durationDays: null,
    isFeatured: true,
    ctaLabel: 'Activar Pase por QR',
    features: [
      'Acceso total hasta el 28 de febrero (sin renovaciones)',
      'Bancos completos: ESFM, UMSA, UMSS, COLMIL, ANAPOL y más',
      'Simulacros ilimitados cronometrados + Modo Revancha',
      'Tutor IA socrático + Arena Competitiva semanal',
      'Activación automática por QR desde tu celular'
    ]
  },
  {
    code: 'MENSUAL_35',
    name: 'Plan Mensual',
    tagline: 'Flexibilidad total mes a mes si prefieres pagar por 30 días.',
    priceBob: 35,
    billingLabel: 'Bs. 35 / 30 días',
    billingMode: 'MENSUAL',
    fixedExpiresAt: null,
    durationDays: 30,
    isFeatured: false,
    ctaLabel: 'Elegir Mensual por QR',
    features: [
      'Banco completo de preguntas oficiales',
      'Simulacros ilimitados cronometrados',
      'Tutor IA socrático y plan diario personalizado',
      'Activación automática por QR desde tu celular'
    ]
  }
];

export const PlanCatalogService = {
  getAllPlans(): ReadonlyArray<SubscriptionPlanDefinition> {
    return SELAH_PLANS;
  },

  getPlanByCode(code: PlanCode): SubscriptionPlanDefinition {
    return SELAH_PLANS.find(p => p.code === code) || SELAH_PLANS[0];
  },

  getDaysRemainingUntilFebruaryEnd(): number {
    const target = new Date(FEBRUARY_PASS_EXPIRES_ISO).getTime();
    const diffMs = target - Date.now();
    if (diffMs <= 0) return 0;
    return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  }
};
