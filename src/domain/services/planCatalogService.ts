import { PlanCode } from '../../types/auth';

export type PlanCategory = 'INGRESO' | 'CAMPAMENTOS';

export interface SubscriptionPlanDefinition {
  readonly code: PlanCode;
  readonly category: PlanCategory;
  readonly name: string;
  readonly badge?: string;
  readonly tagline: string;
  readonly priceBob: number;
  readonly billingLabel: string;
  readonly billingMode: 'GRATIS' | 'MENSUAL' | 'PAGO_UNICO_FECHA_FIJA';
  readonly fixedExpiresAt: string | null;
  readonly durationDays: number | null;
  readonly isFeatured: boolean;
  readonly grantsSiblingCoupon?: boolean;
  readonly ctaLabel: string;
  readonly features: ReadonlyArray<string>;
}

export const FEBRUARY_PASS_EXPIRES_ISO = '2027-02-28T23:59:59-04:00';

export const SELAH_PLANS: ReadonlyArray<SubscriptionPlanDefinition> = [
  // ==================== INGRESO UNIVERSITARIO ====================
  {
    code: 'GRATIS',
    category: 'INGRESO',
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
    category: 'INGRESO',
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
    category: 'INGRESO',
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
  },

  // ==================== CAMPAMENTOS Y PLAN HERMANOS ====================
  {
    code: 'CAMPAMENTO_4_SEMANAS_49',
    category: 'CAMPAMENTOS',
    name: 'Campamento 1 Mes',
    tagline: 'Ideal para nivelación escolar intensiva en vacaciones (30 días).',
    priceBob: 49,
    billingLabel: 'Pago único · 30 días',
    billingMode: 'MENSUAL',
    fixedExpiresAt: null,
    durationDays: 30,
    isFeatured: false,
    ctaLabel: 'Activar 1 Mes por QR',
    features: [
      'Acceso total a las 8 Escuelas y 28 Campamentos secuenciales',
      'Horario Semanal Liviano (15 min/día) + Radiografía Rápida',
      'Herramientas Visuales: Pintador 10×10, Escalera Métrica y Pizarra táctil',
      'Audio nativo en Inglés y Hebreo + 54 Parashot con 7 Aliyot',
      'Diploma PDF Verificable al completar cada campamento'
    ]
  },
  {
    code: 'CAMPAMENTO_VERANO_69',
    category: 'CAMPAMENTOS',
    name: 'Pase Vacacional Completo',
    badge: 'Mejor valor individual · 90 días',
    tagline: '3 meses completos para dominar todas las escuelas a tu ritmo.',
    priceBob: 69,
    billingLabel: 'Pago único · 90 días',
    billingMode: 'MENSUAL',
    fixedExpiresAt: null,
    durationDays: 90,
    isFeatured: false,
    ctaLabel: 'Activar Pase 90 días por QR',
    features: [
      '90 días de acceso total a las 8 Escuelas y 131 temas secuenciales',
      'Decimales, Unidades, Regla de Tres, Álgebra, Física, Química, Ortografía, Inglés, Hebreo y Parashá',
      'Todas las Herramientas Visuales interactivas sin límites',
      'Reporte de avance por WhatsApp para padres + Diplomas PDF'
    ]
  },
  {
    code: 'CAMPAMENTO_HERMANOS_89',
    category: 'CAMPAMENTOS',
    name: 'Plan Hermanos (2 Cuentas)',
    badge: 'Ahorras Bs. 49 · 2 cuentas separadas',
    tagline: '1 pago QR = 2 cuentas independientes (cero mezcla de avances ni horarios).',
    priceBob: 89,
    billingLabel: 'Pago único · 2 cuentas × 90 días',
    billingMode: 'MENSUAL',
    fixedExpiresAt: null,
    durationDays: 90,
    isFeatured: true,
    grantsSiblingCoupon: true,
    ctaLabel: 'Activar Plan Hermanos por QR',
    features: [
      'Activa al instante la cuenta del Hermano 1 (90 días completos)',
      'Genera un Cupón Único (SELAH-H2-...) para la cuenta propia del Hermano 2',
      'Cada hermano tiene su propio curso, horario liviano, progreso y Diplomas PDF',
      'Ahorras Bs. 49 frente a comprar dos pases vacacionales por separado'
    ]
  },
  {
    code: 'COMBO_TOTAL_119',
    category: 'CAMPAMENTOS',
    name: 'Combo Total (Campamentos + Ingreso)',
    badge: 'Todo en 1 · Hasta 28 Feb',
    tagline: 'Une las 8 Escuelas de Campamentos + todo Ingreso Universitario.',
    priceBob: 119,
    billingLabel: 'Pago único · Ambos módulos',
    billingMode: 'PAGO_UNICO_FECHA_FIJA',
    fixedExpiresAt: FEBRUARY_PASS_EXPIRES_ISO,
    durationDays: null,
    isFeatured: false,
    ctaLabel: 'Activar Combo Total por QR',
    features: [
      'Módulo Campamentos completo (8 Escuelas + 28 rutas + Diplomas PDF)',
      'Módulo Ingreso Universitario completo (UAGRM, UMSA, ESFM, ANAPOL, COLMIL)',
      'Simulacros ilimitados + Tutor IA + todas las Herramientas Visuales'
    ]
  }
];

export const PlanCatalogService = {
  getAllPlans(): ReadonlyArray<SubscriptionPlanDefinition> {
    return SELAH_PLANS;
  },

  getPlansByCategory(category: PlanCategory): ReadonlyArray<SubscriptionPlanDefinition> {
    return SELAH_PLANS.filter(p => p.category === category);
  },

  getPlanByCode(code: PlanCode): SubscriptionPlanDefinition {
    return SELAH_PLANS.find(p => p.code === code) || SELAH_PLANS[0];
  },

  computeExpiresAtIso(code: PlanCode): string | null {
    const plan = this.getPlanByCode(code);
    if (plan.fixedExpiresAt) return plan.fixedExpiresAt;
    if (plan.durationDays && plan.durationDays > 0) {
      const target = new Date(Date.now() + plan.durationDays * 24 * 60 * 60 * 1000);
      return target.toISOString();
    }
    return null;
  },

  getDaysRemainingUntilFebruaryEnd(): number {
    const target = new Date(FEBRUARY_PASS_EXPIRES_ISO).getTime();
    const diffMs = target - Date.now();
    if (diffMs <= 0) return 0;
    return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  }
};
