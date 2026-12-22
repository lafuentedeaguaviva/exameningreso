/**
 * Catálogo declarativo de Pasos Gamificados (GAME_LAB) intercalados en la ruta secuencial
 * de cada campamento de la Escuela de Matemáticas (Opción A: Lección -> Juego -> Lección -> Examen).
 */
import { StudyToolId } from './studyToolsRegistryService';

export type GameLabEngineKind =
  | 'VERTICAL_SUM'
  | 'VERTICAL_SUB'
  | 'VERTICAL_MUL'
  | 'VERTICAL_DIV'
  | 'FRACTION_PAINTER'
  | 'DECIMAL_PAINTER'
  | 'METRIC_STAIRS'
  | 'EQUATION_BALANCE'
  | 'GEOMETRY_LAB'
  | 'TRIG_CIRCLE'
  | 'BLITZ_SPRINT';

export interface CampGameLabConfig {
  readonly engine: GameLabEngineKind;
  readonly toolId: StudyToolId;
  readonly emoji: string;
  readonly goalPrompt: string;
  readonly targetWins: number;
  readonly sprintTheme?:
    | 'FRACTIONS'
    | 'PERCENTAGES'
    | 'RULE_OF_THREE'
    | 'INTEGERS'
    | 'ALGEBRA'
    | 'STATISTICS'
    | 'FUNCTIONS'
    | 'FINANCE';
}

export interface CampGameLabNodeBlueprint {
  readonly id: string;
  readonly campId: string;
  readonly insertAfterLessonOrder: number;
  readonly title: string;
  readonly subtitle: string;
  readonly config: CampGameLabConfig;
}

export const CAMP_GAME_LAB_BLUEPRINTS: ReadonlyArray<CampGameLabNodeBlueprint> = [
  // 1. Suma y Resta
  {
    id: 'lab-mat-bas-suma-resta',
    campId: 'camp-mat-basicas',
    insertAfterLessonOrder: 3,
    title: 'Laboratorio: Desafío Cuaderno Vertical (+ y −)',
    subtitle: 'Supera 3 cuentas rápidas con llevadas y Truco Ninja',
    config: {
      engine: 'VERTICAL_SUB',
      toolId: 'VERTICAL_MATH_TRAINER',
      emoji: '📓',
      goalPrompt: 'Resuelve 3 operaciones verticales seguidas sin error',
      targetWins: 3
    }
  },
  // 2. Multiplicación y División
  {
    id: 'lab-mat-mult-div',
    campId: 'camp-mat-mult-div',
    insertAfterLessonOrder: 1,
    title: 'Laboratorio: Cuaderno de Multiplicación Rápida',
    subtitle: 'Completa 3 multiplicaciones verticales paso a paso',
    config: {
      engine: 'VERTICAL_MUL',
      toolId: 'VERTICAL_MATH_TRAINER',
      emoji: '✖️',
      goalPrompt: 'Completa 3 multiplicaciones verticales exactas',
      targetWins: 3
    }
  },
  // 3. Fracciones desde Cero
  {
    id: 'lab-mat-fracciones-pintor',
    campId: 'camp-mat-fracciones',
    insertAfterLessonOrder: 2,
    title: 'Laboratorio: Pinta la Fracción Exacta',
    subtitle: 'Toca las barras visuales hasta formar 3 fracciones',
    config: {
      engine: 'FRACTION_PAINTER',
      toolId: 'FRACTION_DECIMAL_PAINTER',
      emoji: '🎨',
      goalPrompt: 'Pinta exactamente 3 fracciones objetivo en la barra',
      targetWins: 3
    }
  },
  {
    id: 'lab-mat-fracciones-blitz',
    campId: 'camp-mat-fracciones',
    insertAfterLessonOrder: 6,
    title: 'Juego Relámpago: Desafío Final de Fracciones (MCM y Mixtas)',
    subtitle: 'Supera 4 retos rápidos de fracciones antes del Examen Final',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'MATH_BLITZ_60_GAME',
      emoji: '⚡',
      goalPrompt: 'Acierta 4 retos rápidos de MCM, mixtas y operaciones',
      targetWins: 4,
      sprintTheme: 'FRACTIONS'
    }
  },
  // 4. Decimales sin Errores
  {
    id: 'lab-mat-decimales-cuadricula',
    campId: 'camp-mat-decimales',
    insertAfterLessonOrder: 1,
    title: 'Laboratorio: Cuadrícula 10×10 de Decimales',
    subtitle: 'Representa décimos y centésimos pintando bloques',
    config: {
      engine: 'DECIMAL_PAINTER',
      toolId: 'FRACTION_DECIMAL_PAINTER',
      emoji: '🟦',
      goalPrompt: 'Pinta 3 números decimales exactos en la cuadrícula',
      targetWins: 3
    }
  },
  // 5. Porcentajes y Vida Real
  {
    id: 'lab-mat-porcentajes-reto',
    campId: 'camp-mat-porcentajes',
    insertAfterLessonOrder: 1,
    title: 'Juego Relámpago: Descuentos y Porcentajes',
    subtitle: 'Calcula 4 descuentos rápidos de tienda sin calculadora',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'MATH_BLITZ_60_GAME',
      emoji: '🏷️',
      goalPrompt: 'Acierta 4 cálculos rápidos de porcentajes',
      targetWins: 4,
      sprintTheme: 'PERCENTAGES'
    }
  },
  // 6. Sistemas de Unidades
  {
    id: 'lab-mat-unidades-escalera',
    campId: 'camp-mat-unidades',
    insertAfterLessonOrder: 1,
    title: 'Laboratorio: Escalera Métrica Interactiva',
    subtitle: 'Sube y baja escalones (km–mm, kg–g) moviendo la coma',
    config: {
      engine: 'METRIC_STAIRS',
      toolId: 'METRIC_STAIRS_INTERACTIVE',
      emoji: '🪜',
      goalPrompt: 'Completa 3 conversiones exactas en la escalera métrica',
      targetWins: 3
    }
  },
  // 7. Regla de Tres
  {
    id: 'lab-mat-regla-tres-blitz',
    campId: 'camp-mat-regla-tres',
    insertAfterLessonOrder: 1,
    title: 'Juego Relámpago: Proporciones al Instante',
    subtitle: 'Resuelve 4 reglas de tres directas e inversas',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'MATH_BLITZ_60_GAME',
      emoji: '⚡',
      goalPrompt: 'Acierta 4 retos rápidos de proporcionalidad',
      targetWins: 4,
      sprintTheme: 'RULE_OF_THREE'
    }
  },
  // 8. Aritmética de Secundaria
  {
    id: 'lab-mat-aritmetica-signos',
    campId: 'camp-mat-aritmetica',
    insertAfterLessonOrder: 1,
    title: 'Juego Relámpago: Duelo de Signos y Potencias',
    subtitle: 'Domina enteros positivos/negativos en 4 retos rápidos',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'MATH_BLITZ_60_GAME',
      emoji: '⚔️',
      goalPrompt: 'Acierta 4 operaciones con signos y potencias',
      targetWins: 4,
      sprintTheme: 'INTEGERS'
    }
  },
  // 9. Álgebra Básica
  {
    id: 'lab-mat-algebra-balanza',
    campId: 'camp-mat-algebra',
    insertAfterLessonOrder: 1,
    title: 'Laboratorio: Balanza Interactiva de X',
    subtitle: 'Equilibra ambos platillos para descubrir el valor de x',
    config: {
      engine: 'EQUATION_BALANCE',
      toolId: 'EQUATION_BALANCE_GAME',
      emoji: '⚖️',
      goalPrompt: 'Equilibra y despeja x en 3 balanzas visuales',
      targetWins: 3
    }
  },
  // 10. Factorización
  {
    id: 'lab-mat-factorizacion-sprint',
    campId: 'camp-mat-factorizacion',
    insertAfterLessonOrder: 1,
    title: 'Juego Relámpago: Productos Notables Express',
    subtitle: 'Identifica binomios y diferencias de cuadrados rápido',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'MATH_BLITZ_60_GAME',
      emoji: '🧩',
      goalPrompt: 'Acierta 4 factorizaciones y productos notables',
      targetWins: 4,
      sprintTheme: 'ALGEBRA'
    }
  },
  // 11. Ecuaciones
  {
    id: 'lab-mat-ecuaciones-balanza',
    campId: 'camp-mat-ecuaciones',
    insertAfterLessonOrder: 1,
    title: 'Laboratorio: Balanza de Ecuaciones Lineales',
    subtitle: 'Despeja x manteniendo el equilibrio en ambos platillos',
    config: {
      engine: 'EQUATION_BALANCE',
      toolId: 'EQUATION_BALANCE_GAME',
      emoji: '⚖️',
      goalPrompt: 'Despeja x en 3 ecuaciones usando la balanza',
      targetWins: 3
    }
  },
  // 12. Sistemas 2x2
  {
    id: 'lab-mat-sistemas-balanza',
    campId: 'camp-mat-sistemas',
    insertAfterLessonOrder: 1,
    title: 'Laboratorio: Equilibrio Algebraico 2×2',
    subtitle: 'Resuelve 3 despejes rápidos para dominar sustitución',
    config: {
      engine: 'EQUATION_BALANCE',
      toolId: 'EQUATION_BALANCE_GAME',
      emoji: '⚖️',
      goalPrompt: 'Completa 3 despejes exactos en la balanza',
      targetWins: 3
    }
  },
  // 13. Geometría Plana
  {
    id: 'lab-mat-geometria-2d',
    campId: 'camp-mat-geometria',
    insertAfterLessonOrder: 1,
    title: 'Laboratorio: Constructor de Áreas y Perímetros',
    subtitle: 'Calcula áreas visuales en figuras 2D interactivas',
    config: {
      engine: 'GEOMETRY_LAB',
      toolId: 'GEOMETRY_VISUAL_CALCULATOR',
      emoji: '📐',
      goalPrompt: 'Resuelve 3 retos visuales de áreas y perímetros',
      targetWins: 3
    }
  },
  // 14. Estadística y Probabilidad
  {
    id: 'lab-mat-estadistica-sprint',
    campId: 'camp-mat-estadistica',
    insertAfterLessonOrder: 1,
    title: 'Juego Relámpago: Promedios y Dados',
    subtitle: 'Calcula media, moda y probabilidades al vuelo',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'MATH_BLITZ_60_GAME',
      emoji: '🎲',
      goalPrompt: 'Acierta 4 retos rápidos de estadística y azar',
      targetWins: 4,
      sprintTheme: 'STATISTICS'
    }
  },
  // 15. Geometría 3D
  {
    id: 'lab-mat-geometria-3d',
    campId: 'camp-mat-geometria-3d',
    insertAfterLessonOrder: 1,
    title: 'Laboratorio: Simulador de Volúmenes 3D',
    subtitle: 'Calcula volúmenes de cubos, cilindros y esferas',
    config: {
      engine: 'GEOMETRY_LAB',
      toolId: 'GEOMETRY_VISUAL_CALCULATOR',
      emoji: '🧊',
      goalPrompt: 'Resuelve 3 retos visuales de volúmenes 3D',
      targetWins: 3
    }
  },
  // 16. Trigonometría 1
  {
    id: 'lab-mat-trig1-circulo',
    campId: 'camp-mat-trigonometria',
    insertAfterLessonOrder: 1,
    title: 'Laboratorio: Círculo Trigonométrico Táctil',
    subtitle: 'Mueve el ángulo hasta acertar sen, cos y tan',
    config: {
      engine: 'TRIG_CIRCLE',
      toolId: 'TRIG_UNIT_CIRCLE',
      emoji: '🎯',
      goalPrompt: 'Ubica 3 ángulos notables exactos en el círculo',
      targetWins: 3
    }
  },
  // 17. Trigonometría 2
  {
    id: 'lab-mat-trig2-circulo',
    campId: 'camp-mat-trig-2',
    insertAfterLessonOrder: 1,
    title: 'Laboratorio: Cuadrantes y Signos Trigonométricos',
    subtitle: 'Explora ángulos de 0° a 360° y acierta 3 valores',
    config: {
      engine: 'TRIG_CIRCLE',
      toolId: 'TRIG_UNIT_CIRCLE',
      emoji: '🎯',
      goalPrompt: 'Acierta 3 valores en el círculo trigonométrico',
      targetWins: 3
    }
  },
  // 18. Funciones y Logaritmos
  {
    id: 'lab-mat-funciones-sprint',
    campId: 'camp-mat-funciones-log',
    insertAfterLessonOrder: 1,
    title: 'Juego Relámpago: Pendientes y Logaritmos',
    subtitle: 'Evalúa funciones lineales y logaritmos en segundos',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'MATH_BLITZ_60_GAME',
      emoji: '📈',
      goalPrompt: 'Acierta 4 retos rápidos de funciones y logaritmos',
      targetWins: 4,
      sprintTheme: 'FUNCTIONS'
    }
  },
  // 19. Educación Financiera
  {
    id: 'lab-mat-finanzas-sprint',
    campId: 'camp-mat-finanzas',
    insertAfterLessonOrder: 1,
    title: 'Juego Relámpago: Decisiones Inteligentes (Bs.)',
    subtitle: 'Elige la mejor oferta y calcula tu ahorro semanal',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'MATH_BLITZ_60_GAME',
      emoji: '💰',
      goalPrompt: 'Acierta 4 decisiones financieras escolares',
      targetWins: 4,
      sprintTheme: 'FINANCE'
    }
  }
];

export function getGameLabBlueprintsForCamp(
  campId: string
): ReadonlyArray<CampGameLabNodeBlueprint> {
  return CAMP_GAME_LAB_BLUEPRINTS.filter(b => b.campId === campId);
}
