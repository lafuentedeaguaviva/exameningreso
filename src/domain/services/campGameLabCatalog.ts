/**
 * Catálogo declarativo de Pasos Gamificados (GAME_LAB) intercalados en la ruta secuencial
 * de cada campamento de la Escuela de Matemáticas (Opción A: Lección -> Juego -> Lección -> Examen).
 */
import { StudyToolId } from './studyToolsRegistryService';

export type GameLabEngineKind =
  | 'VERTICAL_SUM'
  | 'VERTICAL_SUB'
  | 'VERTICAL_ADD_SUB'
  | 'VERTICAL_MUL'
  | 'VERTICAL_DIV'
  | 'FRACTION_PAINTER'
  | 'DECIMAL_PAINTER'
  | 'METRIC_STAIRS'
  | 'EQUATION_BALANCE'
  | 'GEOMETRY_LAB'
  | 'GEOMETRY_3D_LAB'
  | 'TRIG_CIRCLE'
  | 'BLITZ_SPRINT';

export interface CampGameLabConfig {
  readonly engine: GameLabEngineKind;
  readonly toolId: StudyToolId;
  readonly emoji: string;
  readonly goalPrompt: string;
  readonly targetWins: number;
  readonly observableCriteria?: string;
  readonly sprintTheme?:
    | 'FRACTIONS'
    | 'PERCENTAGES'
    | 'RULE_OF_THREE'
    | 'INTEGERS'
    | 'ALGEBRA_BASICA'
    | 'ALGEBRA'
    | 'STATISTICS'
    | 'TRIG_2'
    | 'FUNCTIONS'
    | 'FINANCE'
    | 'FIS_MAGNITUDES'
    | 'FIS_CINEMATICA'
    | 'FIS_DINAMICA'
    | 'FIS_FLUIDOS_TERMO'
    | 'FIS_FLUIDOS_ELEC'
    | 'QUI_ATOMO'
    | 'QUI_INORGANICA'
    | 'QUI_ESTEQUIOMETRIA'
    | 'QUI_GASES_PH'
    | 'QUI_ORGANICA_PH'
    | 'BIO_ECOLOGIA'
    | 'BIO_CELULAR'
    | 'BIO_GENETICA'
    | 'BIO_ANATOMIA'
    | 'LENG_ORTOGRAFIA'
    | 'LENG_CONECTORES'
    | 'ENG_A1'
    | 'ENG_A2'
    | 'ENG_B1'
    | 'HEB_ALEFBET'
    | 'HEB_NIQQUD'
    | 'HEB_VOCAB'
    | 'PARASHA_TORA';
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
    subtitle: 'Supera 3 cuentas rápidas alternando sumas con llevadas y restas',
    config: {
      engine: 'VERTICAL_ADD_SUB',
      toolId: 'VERTICAL_MATH_TRAINER',
      emoji: '📓',
      goalPrompt: 'Resuelve 3 operaciones verticales (+ y −) sin error',
      targetWins: 3,
      observableCriteria: 'Meta observable: 3/3 cuentas verticales en < 90 s registrando llevadas y préstamos.'
    }
  },
  // 2. Multiplicación y División
  {
    id: 'lab-mat-mult-div',
    campId: 'camp-mat-mult-div',
    insertAfterLessonOrder: 2,
    title: 'Laboratorio: Cuaderno de Multiplicación Rápida',
    subtitle: 'Completa 3 multiplicaciones verticales paso a paso',
    config: {
      engine: 'VERTICAL_MUL',
      toolId: 'VERTICAL_MATH_TRAINER',
      emoji: '✖️',
      goalPrompt: 'Completa 3 multiplicaciones verticales exactas',
      targetWins: 3,
      observableCriteria: 'Meta observable: 3/3 multiplicaciones con Escalera de Ceros bien alineada.'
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
      targetWins: 3,
      observableCriteria: 'Meta observable: 3/3 fracciones representadas con partes iguales exactas.'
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
      observableCriteria: 'Meta observable: 4/4 operaciones simplificadas en < 60 s.',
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
      targetWins: 3,
      observableCriteria: 'Meta observable: 3/3 decimales distinguiendo décimos (columnas) de centésimos (casillas).'
    }
  },
  // 5. Porcentajes y Vida Real
  {
    id: 'lab-mat-porcentajes-reto',
    campId: 'camp-mat-porcentajes',
    insertAfterLessonOrder: 3,
    title: 'Juego Relámpago: Descuentos y Porcentajes',
    subtitle: 'Calcula 4 descuentos rápidos de tienda sin calculadora',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'MATH_BLITZ_60_GAME',
      emoji: '🏷️',
      goalPrompt: 'Acierta 4 cálculos rápidos de porcentajes',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 descuentos e IVA (13% Bolivia) en Bs. calculados en 1 paso.',
      sprintTheme: 'PERCENTAGES'
    }
  },
  // 6. Sistemas de Unidades
  {
    id: 'lab-mat-unidades-escalera',
    campId: 'camp-mat-unidades',
    insertAfterLessonOrder: 2,
    title: 'Laboratorio: Escalera Métrica Interactiva',
    subtitle: 'Sube y baja escalones (km–mm, kg–g, L–mL) moviendo la coma',
    config: {
      engine: 'METRIC_STAIRS',
      toolId: 'METRIC_STAIRS_INTERACTIVE',
      emoji: '🪜',
      goalPrompt: 'Completa 3 conversiones exactas en la escalera métrica',
      targetWins: 3,
      observableCriteria: 'Meta observable: 3/3 saltos de coma exactos entre prefijos métricos.'
    }
  },
  // 7. Regla de Tres
  {
    id: 'lab-mat-regla-tres-blitz',
    campId: 'camp-mat-regla-tres',
    insertAfterLessonOrder: 3,
    title: 'Juego Relámpago: Proporciones al Instante',
    subtitle: 'Resuelve 4 reglas de tres directas e inversas',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'MATH_BLITZ_60_GAME',
      emoji: '⚡',
      goalPrompt: 'Acierta 4 retos rápidos de proporcionalidad',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 reglas de tres distinguiendo directa (cruz) vs. inversa (línea).',
      sprintTheme: 'RULE_OF_THREE'
    }
  },
  // 8. Aritmética de Secundaria
  {
    id: 'lab-mat-aritmetica-signos',
    campId: 'camp-mat-aritmetica',
    insertAfterLessonOrder: 5,
    title: 'Juego Relámpago: Duelo de Signos y Potencias',
    subtitle: 'Domina enteros positivos/negativos y potencias en 4 retos rápidos',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'MATH_BLITZ_60_GAME',
      emoji: '⚔️',
      goalPrompt: 'Acierta 4 operaciones con signos y potencias',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 ejercicios respetando PEMDAS y ley de signos.',
      sprintTheme: 'INTEGERS'
    }
  },
  // 9. Álgebra Básica
  {
    id: 'lab-mat-algebra-balanza',
    campId: 'camp-mat-algebra',
    insertAfterLessonOrder: 4,
    title: 'Juego Relámpago: Polinomios y Exponentes',
    subtitle: 'Supera 4 retos rápidos de términos semejantes, valor numérico y potencias',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'MATH_BLITZ_60_GAME',
      emoji: '🧮',
      goalPrompt: 'Acierta 4 retos rápidos de álgebra básica y monomios',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 reducciones sin mezclar potencias distintas (x vs x²).',
      sprintTheme: 'ALGEBRA_BASICA'
    }
  },
  // 10. Factorización
  {
    id: 'lab-mat-factorizacion-sprint',
    campId: 'camp-mat-factorizacion',
    insertAfterLessonOrder: 3,
    title: 'Juego Relámpago: Productos Notables Express',
    subtitle: 'Identifica factor común, binomios y diferencias de cuadrados rápido',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'MATH_BLITZ_60_GAME',
      emoji: '🧩',
      goalPrompt: 'Acierta 4 factorizaciones y productos notables',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 factorizaciones sin olvidar el doble producto (2ab).',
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
      targetWins: 3,
      observableCriteria: 'Meta observable: 3/3 despejes manteniendo ambos platillos equilibrados.'
    }
  },
  // 12. Sistemas 2x2
  {
    id: 'lab-mat-sistemas-balanza',
    campId: 'camp-mat-sistemas',
    insertAfterLessonOrder: 3,
    title: 'Laboratorio: Equilibrio Algebraico 2×2',
    subtitle: 'Resuelve 3 despejes rápidos para consolidar sustitución y reducción',
    config: {
      engine: 'EQUATION_BALANCE',
      toolId: 'EQUATION_BALANCE_GAME',
      emoji: '⚖️',
      goalPrompt: 'Completa 3 despejes exactos en la balanza',
      targetWins: 3,
      observableCriteria: 'Meta observable: 3/3 sistemas verificando ambos valores (x, y).'
    }
  },
  // 13. Geometría Plana
  {
    id: 'lab-mat-geometria-2d',
    campId: 'camp-mat-geometria',
    insertAfterLessonOrder: 4,
    title: 'Laboratorio: Constructor de Áreas, Ángulos y Pitágoras',
    subtitle: 'Resuelve retos visuales en figuras 2D interactivas',
    config: {
      engine: 'GEOMETRY_LAB',
      toolId: 'GEOMETRY_VISUAL_CALCULATOR',
      emoji: '📐',
      goalPrompt: 'Resuelve 3 retos visuales de geometría plana 2D',
      targetWins: 3,
      observableCriteria: 'Meta observable: 3/3 áreas y Pitágoras con unidades cuadradas correctas.'
    }
  },
  // 14. Estadística y Probabilidad
  {
    id: 'lab-mat-estadistica-sprint',
    campId: 'camp-mat-estadistica',
    insertAfterLessonOrder: 3,
    title: 'Juego Relámpago: Promedios y Dados',
    subtitle: 'Calcula media, mediana, moda y probabilidades al vuelo',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'MATH_BLITZ_60_GAME',
      emoji: '🎲',
      goalPrompt: 'Acierta 4 retos rápidos de estadística y azar',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 medianas ordenando datos primero y probabilidades ≤ 1.',
      sprintTheme: 'STATISTICS'
    }
  },
  // 15. Geometría 3D
  {
    id: 'lab-mat-geometria-3d',
    campId: 'camp-mat-geo-espacio',
    insertAfterLessonOrder: 4,
    title: 'Laboratorio: Simulador de Volúmenes 3D',
    subtitle: 'Calcula volúmenes de cubos, cilindros, conos y esferas',
    config: {
      engine: 'GEOMETRY_3D_LAB',
      toolId: 'GEOMETRY_VISUAL_CALCULATOR',
      emoji: '🧊',
      goalPrompt: 'Resuelve 3 retos visuales de volúmenes 3D',
      targetWins: 3,
      observableCriteria: 'Meta observable: 3/3 volúmenes recordando el factor 1/3 en conos y pirámides.'
    }
  },
  // 16. Trigonometría 1
  {
    id: 'lab-mat-trig1-circulo',
    campId: 'camp-mat-trigonometria',
    insertAfterLessonOrder: 3,
    title: 'Laboratorio: Círculo Trigonométrico Táctil',
    subtitle: 'Mueve el ángulo hasta acertar sen, cos y tan de ángulos notables',
    config: {
      engine: 'TRIG_CIRCLE',
      toolId: 'TRIG_UNIT_CIRCLE',
      emoji: '🎯',
      goalPrompt: 'Ubica 3 ángulos notables exactos en el círculo',
      targetWins: 3,
      observableCriteria: 'Meta observable: 3/3 ángulos notables (30°, 45°, 60°) con signos por cuadrante.'
    }
  },
  // 17. Trigonometría 2
  {
    id: 'lab-mat-trig2-circulo',
    campId: 'camp-mat-trig-2',
    insertAfterLessonOrder: 4,
    title: 'Juego Relámpago: Identidades, Senos, Cosenos y Alturas',
    subtitle: 'Supera 4 retos rápidos de Trigonometría 2 antes del Examen Final',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'TRIG_UNIT_CIRCLE',
      emoji: '🎯',
      goalPrompt: 'Acierta 4 retos de identidades y leyes trigonométricas',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 ejercicios eligiendo correctamente Ley de Senos o Cosenos.',
      sprintTheme: 'TRIG_2'
    }
  },
  // 18. Funciones y Logaritmos
  {
    id: 'lab-mat-funciones-sprint',
    campId: 'camp-mat-funciones-log',
    insertAfterLessonOrder: 4,
    title: 'Juego Relámpago: Funciones y Exponenciales',
    subtitle: 'Evalúa dominio, pendientes, vértices y f(x) = bˣ en segundos',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'MATH_BLITZ_60_GAME',
      emoji: '📈',
      goalPrompt: 'Acierta 4 retos rápidos de funciones',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 vértices, pendientes y exponenciales en < 60 s.',
      sprintTheme: 'FUNCTIONS'
    }
  },
  // 11. Factorización II
  {
    id: 'lab-mat-factorizacion-2-sprint',
    campId: 'camp-mat-factorizacion-2',
    insertAfterLessonOrder: 4,
    title: 'Juego Relámpago: Trinomios, Cubos y Ruffini',
    subtitle: 'Resuelve Casos VI, VII, IX y raíces por Ruffini sin fallar signos',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'MATH_BLITZ_60_GAME',
      emoji: '🧩',
      goalPrompt: 'Acierta 4 retos de Factorización II',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s verificando signos MOP y resto 0 en Ruffini.',
      sprintTheme: 'ALGEBRA'
    }
  },
  // 20. Logaritmos
  {
    id: 'lab-mat-logaritmos-sprint',
    campId: 'camp-mat-logaritmos',
    insertAfterLessonOrder: 4,
    title: 'Juego Relámpago: Logaritmos y Ecuaciones',
    subtitle: 'Domina propiedades, cambio de base y ecuaciones logarítmicas',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'MATH_BLITZ_60_GAME',
      emoji: '🔢',
      goalPrompt: 'Acierta 4 retos rápidos de logaritmos',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 60 s convirtiendo log_b(x)=y a x=bʸ sin confundir base y argumento.',
      sprintTheme: 'FUNCTIONS'
    }
  },
  // 19. Educación Financiera
  {
    id: 'lab-mat-finanzas-sprint',
    campId: 'camp-mat-finanzas',
    insertAfterLessonOrder: 3,
    title: 'Juego Relámpago: Decisiones Inteligentes (Bs.)',
    subtitle: 'Elige la mejor oferta y calcula tu ahorro e interés simple',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'MATH_BLITZ_60_GAME',
      emoji: '💰',
      goalPrompt: 'Acierta 4 decisiones financieras escolares',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 compras inteligentes por precio unitario en Bs. e interés simple.',
      sprintTheme: 'FINANCE'
    }
  },
  // ---- ESCUELA DE FÍSICA (5 Campamentos) ----
  // ---- ESCUELA DE FÍSICA (14 Laboratorios con Criterio Observable) ----
  {
    id: 'lab-fis-magnitudes-sprint',
    campId: 'camp-fis-magnitudes',
    insertAfterLessonOrder: 4,
    title: 'Laboratorio Relámpago: Longitud y Tiempo',
    subtitle: 'Convierte km a m, m a cm, minutos a s y horas a segundos',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PHYSICS_FORMULAS',
      emoji: '📏',
      goalPrompt: 'Acierta 4 conversiones rápidas de longitud y reloj',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s diferenciando base 100/1000 (longitud) de base 60/3600 (tiempo).',
      sprintTheme: 'FIS_MAGNITUDES'
    }
  },
  {
    id: 'lab-fis-masa-volumen-sprint',
    campId: 'camp-fis-masa-volumen',
    insertAfterLessonOrder: 4,
    title: 'Laboratorio Relámpago: Masa y Volumen',
    subtitle: 'Domina kg a g, toneladas a kg, Litros a mL y m³ a Litros',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PHYSICS_FORMULAS',
      emoji: '🧪',
      goalPrompt: 'Acierta 4 conversiones de masa y volumen',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s diferenciando 1 L = 1000 mL de 1 m³ = 1000 L.',
      sprintTheme: 'FIS_MAGNITUDES'
    }
  },
  {
    id: 'lab-fis-despejes-sprint',
    campId: 'camp-fis-despejes-notacion',
    insertAfterLessonOrder: 4,
    title: 'Laboratorio Relámpago: Masa vs. Peso, Notación y Despejes',
    subtitle: 'Distingue kg de Newtons, potencias 10⁺ⁿ / 10⁻ⁿ y despeja fórmulas',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PHYSICS_FORMULAS',
      emoji: '⚖️',
      goalPrompt: 'Acierta 4 retos de Peso, Notación Científica y Despeje',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s despejando variables del denominador sin invertirlas.',
      sprintTheme: 'FIS_MAGNITUDES'
    }
  },
  {
    id: 'lab-fis-vectores-sprint',
    campId: 'camp-fis-vectores',
    insertAfterLessonOrder: 4,
    title: 'Laboratorio Relámpago: Vectores 1D, Pitágoras y Componentes',
    subtitle: 'Suma flechas en 1D, aplica Pitágoras 2D y proyecta Fx/Fy',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PHYSICS_FORMULAS',
      emoji: '🧭',
      goalPrompt: 'Acierta 4 cálculos rápidos de Vectores',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s sin confundir seno y coseno ni olvidar la raíz en Pitágoras.',
      sprintTheme: 'FIS_MAGNITUDES'
    }
  },
  {
    id: 'lab-fis-cinematica-sprint',
    campId: 'camp-fis-cinematica',
    insertAfterLessonOrder: 4,
    title: 'Laboratorio Relámpago: MRU y Conversión 3.6',
    subtitle: 'Calcula distancia, velocidad, tiempo y convierte km/h ↔ m/s',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PHYSICS_FORMULAS',
      emoji: '🚲',
      goalPrompt: 'Acierta 4 retos rápidos de MRU',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s aplicando el triángulo d-v-t y el factor 3.6.',
      sprintTheme: 'FIS_CINEMATICA'
    }
  },
  {
    id: 'lab-fis-mruv-sprint',
    campId: 'camp-fis-mruv',
    insertAfterLessonOrder: 4,
    title: 'Laboratorio Relámpago: MRUV, Aceleración, Distancia y Frenado',
    subtitle: 'Domina a = Δv/t, vf, d = ½at² y tiempo de frenado',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PHYSICS_FORMULAS',
      emoji: '🏎️',
      goalPrompt: 'Acierta 4 retos rápidos de MRUV y Frenado',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s usando ½at² sin olvidar el cuadrado del tiempo.',
      sprintTheme: 'FIS_CINEMATICA'
    }
  },
  {
    id: 'lab-fis-parabolico-sprint',
    campId: 'camp-fis-parabolico',
    insertAfterLessonOrder: 3,
    title: 'Laboratorio Relámpago: Caída Libre y Tiro Vertical',
    subtitle: 'Usa g = 10 m/s², h = 5t², tiempo de vuelo y altura máxima',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PHYSICS_FORMULAS',
      emoji: '⬇️',
      goalPrompt: 'Acierta 4 retos de Caída Libre y Tiro Vertical',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s diferenciando tiempo de subida vs. tiempo de vuelo.',
      sprintTheme: 'FIS_CINEMATICA'
    }
  },
  {
    id: 'lab-fis-tiro-parabolico-sprint',
    campId: 'camp-fis-tiro-parabolico',
    insertAfterLessonOrder: 2,
    title: 'Laboratorio Relámpago: Movimiento Parabólico (Horizontal y Oblicuo)',
    subtitle: 'Separa eje X (MRU) de eje Y (Gravedad) y proyecta vx/vy',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PHYSICS_FORMULAS',
      emoji: '🎯',
      goalPrompt: 'Acierta 4 retos de Movimiento Parabólico',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s sin meter gravedad en el eje horizontal X.',
      sprintTheme: 'FIS_CINEMATICA'
    }
  },
  {
    id: 'lab-fis-dinamica-sprint',
    campId: 'camp-fis-dinamica',
    insertAfterLessonOrder: 4,
    title: 'Laboratorio Relámpago: Estática, Newton, Fricción y Rampas',
    subtitle: 'Domina equilibrio, F = m·a, rozamiento y plano inclinado',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PHYSICS_FORMULAS',
      emoji: '🚀',
      goalPrompt: 'Acierta 4 retos rápidos de Dinámica y Rampas',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s usando W = m·g y sen(θ) en plano inclinado.',
      sprintTheme: 'FIS_DINAMICA'
    }
  },
  {
    id: 'lab-fis-energia-sprint',
    campId: 'camp-fis-energia',
    insertAfterLessonOrder: 4,
    title: 'Laboratorio Relámpago: Trabajo, Potencia y Energía',
    subtitle: 'Calcula Joules, Watts, Ec, Ep y conservación v = √(2gh)',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PHYSICS_FORMULAS',
      emoji: '🔋',
      goalPrompt: 'Acierta 4 retos rápidos de Trabajo y Energía',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s sin olvidar elevar v² ni sacar √(2gh).',
      sprintTheme: 'FIS_DINAMICA'
    }
  },
  {
    id: 'lab-fis-fluidos-termo-sprint',
    campId: 'camp-fis-fluidos-termo',
    insertAfterLessonOrder: 4,
    title: 'Laboratorio Relámpago: Densidad, Presión y Pascal',
    subtitle: 'Domina ρ = m/V, P = F/A, P = ρgh y prensa hidráulica',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PHYSICS_FORMULAS',
      emoji: '💧',
      goalPrompt: 'Acierta 4 retos rápidos de Fluidos y Pascal',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s convirtiendo Pa ↔ kPa y usando A₂/A₁.',
      sprintTheme: 'FIS_FLUIDOS_TERMO'
    }
  },
  {
    id: 'lab-fis-termodinamica-sprint',
    campId: 'camp-fis-termodinamica',
    insertAfterLessonOrder: 3,
    title: 'Laboratorio Relámpago: Kelvin, Calor Sensible y Gases',
    subtitle: 'Convierte °C ↔ K, aplica Q = m·c·ΔT y Ley de Boyle',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PHYSICS_FORMULAS',
      emoji: '🔥',
      goalPrompt: 'Acierta 4 retos de Calor y Gases Ideales',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s sumando 273 para Kelvin y usando ΔT.',
      sprintTheme: 'FIS_FLUIDOS_TERMO'
    }
  },
  {
    id: 'lab-fis-fluidos-elec-sprint',
    campId: 'camp-fis-fluidos-elec',
    insertAfterLessonOrder: 4,
    title: 'Laboratorio Relámpago: Coulomb, Ohm, Circuitos y Consumo Bs.',
    subtitle: 'Domina Ley de Ohm, serie/paralelo y factura en Bolivianos',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PHYSICS_FORMULAS',
      emoji: '💡',
      goalPrompt: 'Acierta 4 retos de Electricidad y Circuitos',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s diferenciando serie (suma) vs. paralelo (producto/suma).',
      sprintTheme: 'FIS_FLUIDOS_ELEC'
    }
  },
  {
    id: 'lab-fis-ondas-optica-sprint',
    campId: 'camp-fis-ondas-optica',
    insertAfterLessonOrder: 2,
    title: 'Laboratorio Relámpago: Ondas, Sonido y Espejos',
    subtitle: 'Calcula v = λ·f y aplica Ley de Reflexión (θᵢ = θᵣ)',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PHYSICS_FORMULAS',
      emoji: '🌊',
      goalPrompt: 'Acierta 4 retos de Ondas y Óptica',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s midiendo ángulos desde la Normal.',
      sprintTheme: 'FIS_FLUIDOS_ELEC'
    }
  },
  // ---- ESCUELA DE QUÍMICA (5 Campamentos) ----
  // ---- ESCUELA DE QUÍMICA (12 Laboratorios con Criterio Observable) ----
  {
    id: 'lab-qui-atomo-sprint',
    campId: 'camp-qui-atomo',
    insertAfterLessonOrder: 3,
    title: 'Laboratorio Relámpago: Materia, Mezclas y Cambios',
    subtitle: 'Distingue mezclas homogéneas, estados y cambios físicos vs. químicos',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PERIODIC_TABLE',
      emoji: '🧪',
      goalPrompt: 'Acierta 4 retos rápidos de Materia y Cambios',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s sin confundir cambios de estado con reacciones químicas.',
      sprintTheme: 'QUI_ATOMO'
    }
  },
  {
    id: 'lab-qui-estructura-sprint',
    campId: 'camp-qui-estructura-tabla',
    insertAfterLessonOrder: 4,
    title: 'Laboratorio Relámpago: Átomo, Octeto y Enlaces',
    subtitle: 'Calcula neutrones (A − Z), completa el octeto y distingue enlaces',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PERIODIC_TABLE',
      emoji: '⚛️',
      goalPrompt: 'Acierta 4 retos rápidos de Átomo y Enlaces',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s restando A − Z y diferenciando enlace iónico vs. covalente.',
      sprintTheme: 'QUI_ATOMO'
    }
  },
  {
    id: 'lab-qui-inorganica-sprint',
    campId: 'camp-qui-inorganica',
    insertAfterLessonOrder: 4,
    title: 'Laboratorio Relámpago: Valencias, Óxidos, Anhídridos e Hidróxidos',
    subtitle: 'Distingue óxido básico vs. anhídrido, valencias y grupo −OH',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PERIODIC_TABLE',
      emoji: '🧫',
      goalPrompt: 'Acierta 4 retos de Óxidos y Bases',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s diferenciando Metal+O (básico) de No Metal+O (anhídrido).',
      sprintTheme: 'QUI_INORGANICA'
    }
  },
  {
    id: 'lab-qui-acidos-sales-sprint',
    campId: 'camp-qui-acidos-sales',
    insertAfterLessonOrder: 3,
    title: 'Laboratorio Relámpago: Hidrácidos, Oxácidos y Sales',
    subtitle: 'Diferencia HCl, H₂SO₄, NaCl y CaCO₃ en segundos',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PERIODIC_TABLE',
      emoji: '⚗️',
      goalPrompt: 'Acierta 4 retos de Ácidos y Sales',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s diferenciando terminaciones -hídrico, -ico, -uro y -ato.',
      sprintTheme: 'QUI_INORGANICA'
    }
  },
  {
    id: 'lab-qui-reacciones-sprint',
    campId: 'camp-qui-reacciones',
    insertAfterLessonOrder: 3,
    title: 'Laboratorio Relámpago: Reacciones, Balanceo y Lavoisier',
    subtitle: 'Identifica síntesis/combustión, balancea y conserva la masa',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PERIODIC_TABLE',
      emoji: '✨',
      goalPrompt: 'Acierta 4 retos de Reacciones y Balanceo',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s ajustando solo coeficientes (sin tocar subíndices).',
      sprintTheme: 'QUI_INORGANICA'
    }
  },
  {
    id: 'lab-qui-estequiometria-sprint',
    campId: 'camp-qui-estequiometria',
    insertAfterLessonOrder: 4,
    title: 'Laboratorio Relámpago: Masa Molar, Gramos ↔ Moles y Avogadro',
    subtitle: 'Convierte g → mol, mol → g y calcula moléculas sin calculadora',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PERIODIC_TABLE',
      emoji: '⚖️',
      goalPrompt: 'Acierta 4 conversiones de Masa Molar y Moles',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s aplicando n = m/M y m = n·M sin invertirlos.',
      sprintTheme: 'QUI_ESTEQUIOMETRIA'
    }
  },
  {
    id: 'lab-qui-estequiometria-reacciones-sprint',
    campId: 'camp-qui-estequiometria-reacciones',
    insertAfterLessonOrder: 3,
    title: 'Laboratorio Relámpago: Mol–Mol, Masa–Masa y Reactivo Limitante',
    subtitle: 'Domina proporciones de reacción y encuentra el reactivo que se acaba primero',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PERIODIC_TABLE',
      emoji: '🧮',
      goalPrompt: 'Acierta 4 retos de Estequiometría en Reacciones',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s pasando por moles antes de comparar masas.',
      sprintTheme: 'QUI_ESTEQUIOMETRIA'
    }
  },
  {
    id: 'lab-qui-soluciones-sprint',
    campId: 'camp-qui-soluciones',
    insertAfterLessonOrder: 3,
    title: 'Laboratorio Relámpago: % m/m, Molaridad y Diluciones',
    subtitle: 'Domina soluto/solvente, conversión mL → L y C₁V₁ = C₂V₂',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PERIODIC_TABLE',
      emoji: '💧',
      goalPrompt: 'Acierta 4 retos de Soluciones y Diluciones',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s convirtiendo mL a Litros y sumando masa total.',
      sprintTheme: 'QUI_ESTEQUIOMETRIA'
    }
  },
  {
    id: 'lab-qui-gases-ph-sprint',
    campId: 'camp-qui-gases-ph',
    insertAfterLessonOrder: 3,
    title: 'Laboratorio Relámpago: Boyle, Charles y PV = nRT',
    subtitle: 'Domina relación inversa P–V, directa V–T y Kelvin (+273)',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PERIODIC_TABLE',
      emoji: '💨',
      goalPrompt: 'Acierta 4 retos de Gases Ideales',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s convirtiendo °C a Kelvin antes de operar.',
      sprintTheme: 'QUI_GASES_PH'
    }
  },
  {
    id: 'lab-qui-acidos-ph-sprint',
    campId: 'camp-qui-acidos-ph',
    insertAfterLessonOrder: 3,
    title: 'Laboratorio Relámpago: Escala pH, pOH y Neutralización',
    subtitle: 'Clasifica ácidos/bases, calcula pH + pOH = 14 y Ácido + Base',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PERIODIC_TABLE',
      emoji: '🍋',
      goalPrompt: 'Acierta 4 retos de Ácidos, Bases y pH',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s usando pH + pOH = 14 sin confundir pH alto con ácido.',
      sprintTheme: 'QUI_GASES_PH'
    }
  },
  {
    id: 'lab-qui-organica-ph-sprint',
    campId: 'camp-qui-organica-fisico',
    insertAfterLessonOrder: 4,
    title: 'Laboratorio Relámpago: Carbono, Alcanos, Alquenos y Alquinos',
    subtitle: 'Domina prefijos Met-Et-Prop-But, 2n+2/2n/2n−2 y 4 enlaces',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PERIODIC_TABLE',
      emoji: '⬡',
      goalPrompt: 'Acierta 4 retos de Hidrocarburos',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s aplicando 2n+2, 2n y 2n−2 correctamente.',
      sprintTheme: 'QUI_ORGANICA_PH'
    }
  },
  {
    id: 'lab-qui-grupos-bio-sprint',
    campId: 'camp-qui-grupos-bio',
    insertAfterLessonOrder: 4,
    title: 'Laboratorio Relámpago: Grupos Funcionales y Biomoléculas',
    subtitle: 'Identifica −OH, −CHO, −COOH y monómeros de biomoléculas',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'PERIODIC_TABLE',
      emoji: '🧬',
      goalPrompt: 'Acierta 4 retos de Grupos Funcionales y Biomoléculas',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s diferenciando alcohol (−OH) de ácido (−COOH).',
      sprintTheme: 'QUI_ORGANICA_PH'
    }
  },
  // ---- ESCUELA DE BIOLOGÍA Y VIDA (6 Campamentos con Criterio Observable) ----
  {
    id: 'lab-bio-ecologia-sprint',
    campId: 'camp-bio-ecologia',
    insertAfterLessonOrder: 4,
    title: 'Laboratorio Relámpago: Ecología, Reinos y Evolución',
    subtitle: 'Ordena niveles biológicos, cadenas tróficas, Fungi y Darwin',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'ANATOMY_ATLAS',
      emoji: '🌿',
      goalPrompt: 'Acierta 4 retos rápidos de Ecología y Evolución',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s diferenciando Población, Comunidad y Ecosistema.',
      sprintTheme: 'BIO_ECOLOGIA'
    }
  },
  {
    id: 'lab-bio-escolar-sprint',
    campId: 'camp-bio-escolar',
    insertAfterLessonOrder: 4,
    title: 'Laboratorio Relámpago: Célula, Membrana y Bioenergética',
    subtitle: 'Distingue procariota/eucariota, organelos, ósmosis y ATP',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'ANATOMY_ATLAS',
      emoji: '🔬',
      goalPrompt: 'Acierta 4 retos rápidos de Biología Celular',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s distinguiendo transporte pasivo vs. activo (ATP).',
      sprintTheme: 'BIO_CELULAR'
    }
  },
  {
    id: 'lab-bio-reproduccion-sprint',
    campId: 'camp-bio-reproduccion',
    insertAfterLessonOrder: 3,
    title: 'Laboratorio Relámpago: Mitosis, Meiosis y Reproducción',
    subtitle: 'Diferencia 2n → 2n (mitosis) de 2n → n (meiosis)',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'ANATOMY_ATLAS',
      emoji: '🧫',
      goalPrompt: 'Acierta 4 retos de División Celular y Reproducción',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s sin confundir mitosis (2 × 46) con meiosis (4 × 23).',
      sprintTheme: 'BIO_CELULAR'
    }
  },
  {
    id: 'lab-bio-genetica-sprint',
    campId: 'camp-bio-genetica-anat',
    insertAfterLessonOrder: 4,
    title: 'Laboratorio Relámpago: ADN, ARN, Punnett y Herencia ABO',
    subtitle: 'Supera 4 retos de genética molecular y herencia humana',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'ANATOMY_ATLAS',
      emoji: '🧬',
      goalPrompt: 'Acierta 4 retos rápidos de Genética Molecular',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s usando Uracilo (U) en ARN y distinguiendo genotipo/fenotipo.',
      sprintTheme: 'BIO_GENETICA'
    }
  },
  {
    id: 'lab-bio-anatomia-sprint',
    campId: 'camp-bio-anatomia',
    insertAfterLessonOrder: 3,
    title: 'Laboratorio Relámpago: Huesos, Circulación y Digestión',
    subtitle: 'Conecta huesos, arterias/venas, alvéolos y nefrona',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'ANATOMY_ATLAS',
      emoji: '❤️',
      goalPrompt: 'Acierta 4 retos rápidos de Anatomía y Fisiología',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s diferenciando arterias/venas y nefrona/neurona.',
      sprintTheme: 'BIO_ANATOMIA'
    }
  },
  {
    id: 'lab-bio-sistemas-control-sprint',
    campId: 'camp-bio-sistemas-control',
    insertAfterLessonOrder: 3,
    title: 'Laboratorio Relámpago: Nervioso, Endocrino e Inmune',
    subtitle: 'Domina sinapsis, insulina/tiroxina y anticuerpos',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'ANATOMY_ATLAS',
      emoji: '🛡️',
      goalPrompt: 'Acierta 4 retos de Sistemas de Control y Defensa',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s diferenciando antígeno, anticuerpo y hormonas clave.',
      sprintTheme: 'BIO_ANATOMIA'
    }
  },
  {
    id: 'lab-bio-botanica-sprint',
    campId: 'camp-bio-botanica-micro',
    insertAfterLessonOrder: 3,
    title: 'Laboratorio Relámpago: Botánica, Fungi y Virus',
    subtitle: 'Diferencia xilema/floema, quitina y virus vs. bacterias',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'ANATOMY_ATLAS',
      emoji: '🌿',
      goalPrompt: 'Acierta 4 retos de Botánica y Microbiología',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s sin confundir xilema/floema ni antibióticos con virus.',
      sprintTheme: 'BIO_CELULAR'
    }
  },
  {
    id: 'lab-bio-bioquimica-sprint',
    campId: 'camp-bio-bioquimica-salud',
    insertAfterLessonOrder: 3,
    title: 'Laboratorio Relámpago: Bioquímica, CRISPR y Salud',
    subtitle: 'Monómeros, PCR/CRISPR y vectores de salud en 4 retos',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'ANATOMY_ATLAS',
      emoji: '🧬',
      goalPrompt: 'Acierta 4 retos de Bioquímica y Biotecnología',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s conectando biomoléculas, traducción y biotecnología.',
      sprintTheme: 'BIO_GENETICA'
    }
  },
  // ---- ESCUELA DE LENGUAJE Y ORTOGRAFÍA (6 Campamentos con Criterio Observable) ----
  {
    id: 'lab-leng-ortografia-sprint',
    campId: 'camp-leng-ortografia',
    insertAfterLessonOrder: 4,
    title: 'Duelo Relámpago: Sílabas, Tildes y Diacrítica',
    subtitle: 'Atrapa las 4 trampas de acentuación, hiato y diacrítica en segundos',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'READING_RADAR',
      emoji: '✍️',
      goalPrompt: 'Acierta 4 retos rápidos de Tildación sin errores',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s diferenciando diptongo/hiato, agudas/graves/esdrújulas y tilde diacrítica.',
      sprintTheme: 'LENG_ORTOGRAFIA'
    }
  },
  {
    id: 'lab-leng-grafemas-sprint',
    campId: 'camp-leng-grafemas-puntuacion',
    insertAfterLessonOrder: 5,
    title: 'Duelo Relámpago: Grafemas, Homófonos y Porque/Sino',
    subtitle: 'Aplica reglas B/V, C/S/Z, G/J/H/R y homófonos trampa sin dudar',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'READING_RADAR',
      emoji: '📝',
      goalPrompt: 'Acierta 4 retos de Ortografía de Letras y Homófonos',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s dominando B/V, C/S/Z, G/J/H, homófonos y porque/por qué/sino/si no.',
      sprintTheme: 'LENG_ORTOGRAFIA'
    }
  },
  {
    id: 'lab-leng-puntuacion-sprint',
    campId: 'camp-leng-puntuacion-estilo',
    insertAfterLessonOrder: 4,
    title: 'Duelo Relámpago: Puntuación, Mayúsculas y Siglas',
    subtitle: 'Evita la coma criminal, domina dos puntos, comillas y símbolos (Bs, km)',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'READING_RADAR',
      emoji: '✒️',
      goalPrompt: 'Acierta 4 retos de Puntuación y Estilo Formal',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s evitando coma entre sujeto y verbo y escribiendo símbolos sin punto.',
      sprintTheme: 'LENG_ORTOGRAFIA'
    }
  },
  {
    id: 'lab-leng-gramatica-sprint',
    campId: 'camp-leng-gramatica',
    insertAfterLessonOrder: 4,
    title: 'Duelo Relámpago: Sustantivo, Adjetivo, Determinantes y Pronombres',
    subtitle: 'Distingue apócopes, ordinales vs. partitivos y pronombres tónicos',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'READING_RADAR',
      emoji: '📚',
      goalPrompt: 'Acierta 4 retos de Gramática I',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s diferenciando determinantes, pronombres ("detrás de mí") y ordinales.',
      sprintTheme: 'LENG_CONECTORES'
    }
  },
  {
    id: 'lab-leng-verbos-sprint',
    campId: 'camp-leng-verbos',
    insertAfterLessonOrder: 5,
    title: 'Duelo Relámpago: Verbos, Modos, Adverbios y Nexos',
    subtitle: 'Domina tiempos, subjuntivo, verboides, adverbios invariables y e/u',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'READING_RADAR',
      emoji: '⚡',
      goalPrompt: 'Acierta 4 retos de Verbos, Adverbios y Nexos',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s conjugando irregulares ("satisfizo", "quepo") y usando adverbios invariables.',
      sprintTheme: 'LENG_CONECTORES'
    }
  },
  {
    id: 'lab-leng-sintaxis-base-sprint',
    campId: 'camp-leng-sintaxis-base',
    insertAfterLessonOrder: 4,
    title: 'Duelo Relámpago: Concordancia, Sujeto y Complementos',
    subtitle: 'Acierta "hubo" singular, sujeto tácito, predicado nominal y OD/OI',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'READING_RADAR',
      emoji: '🎯',
      goalPrompt: 'Acierta 4 retos de Concordancia y Oración Simple',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s evitando "hubieron" y diferenciando Atributo, OD y OI.',
      sprintTheme: 'LENG_CONECTORES'
    }
  },
  {
    id: 'lab-leng-sintaxis-sprint',
    campId: 'camp-leng-sintaxis',
    insertAfterLessonOrder: 4,
    title: 'Duelo Relámpago: Coordinadas, Yuxtapuestas y Subordinadas',
    subtitle: 'Cuenta verbos conjugados y distingue coordinadas, yuxtapuestas y subordinadas',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'READING_RADAR',
      emoji: '🧩',
      goalPrompt: 'Acierta 4 retos de Oración Compuesta y Subordinación',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s diferenciando coordinadas, yuxtapuestas y subordinadas ("cuyo").',
      sprintTheme: 'LENG_CONECTORES'
    }
  },
  {
    id: 'lab-leng-conectores-sprint',
    campId: 'camp-leng-conectores',
    insertAfterLessonOrder: 4,
    title: 'Duelo Relámpago: Redacción, Vicios e Inferencia',
    subtitle: 'Conecta ideas, elimina el dequeísmo y resuelve analogías e inferencias',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'READING_RADAR',
      emoji: '💬',
      goalPrompt: 'Acierta 4 retos rápidos de Redacción y Razonamiento Verbal',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s distinguiendo contraste vs. causa, dequeísmo y literal vs. inferencia.',
      sprintTheme: 'LENG_CONECTORES'
    }
  },
  // ---- ESCUELA DE IDIOMAS: INGLÉS (4 Campamentos con Criterio Observable) ----
  {
    id: 'lab-eng-a1-sprint',
    campId: 'camp-eng-a1',
    insertAfterLessonOrder: 4,
    title: 'English Sprint A1: To Be, Articles & Do/Does',
    subtitle: 'Supera 4 retos rápidos de Inglés A1 antes del Examen Final',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'SCRATCHPAD_WHITEBOARD',
      emoji: '🌎',
      goalPrompt: 'Acierta 4 retos rápidos de Inglés A1',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s usando To Be para edad y Do/Does correctamente.',
      sprintTheme: 'ENG_A1'
    }
  },
  {
    id: 'lab-eng-a1-plus-sprint',
    campId: 'camp-eng-a1-plus',
    insertAfterLessonOrder: 3,
    title: 'English Sprint A1+: Continuous, There is/are & Wh-',
    subtitle: 'Domina acciones ahora mismo, existencia y preguntas Wh-',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'SCRATCHPAD_WHITEBOARD',
      emoji: '🚀',
      goalPrompt: 'Acierta 4 retos rápidos de Inglés A1+',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s incluyendo To Be antes de -ing y There is/are.',
      sprintTheme: 'ENG_A1'
    }
  },
  {
    id: 'lab-eng-a2-sprint',
    campId: 'camp-eng-a2',
    insertAfterLessonOrder: 3,
    title: 'English Sprint A2: Past Simple, IN/ON/AT & Future',
    subtitle: 'Domina irregulares, pirámide de preposiciones y going to/will',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'SCRATCHPAD_WHITEBOARD',
      emoji: '✈️',
      goalPrompt: 'Acierta 4 retos rápidos de Inglés A2',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s usando verbo base con didn’t y la pirámide IN/ON/AT.',
      sprintTheme: 'ENG_A2'
    }
  },
  {
    id: 'lab-eng-b1-sprint',
    campId: 'camp-eng-b1',
    insertAfterLessonOrder: 3,
    title: 'English Sprint B1: Modals, Comparatives & False Friends',
    subtitle: 'Evita falsos amigos y domina should/must/can en 4 retos',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'SCRATCHPAD_WHITEBOARD',
      emoji: '🎓',
      goalPrompt: 'Acierta 4 retos rápidos de Inglés B1',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s sin agregar "to" tras modales ni caer en falsos amigos.',
      sprintTheme: 'ENG_B1'
    }
  },
  {
    id: 'lab-eng-b1p-sprint',
    campId: 'camp-eng-b1-plus',
    insertAfterLessonOrder: 3,
    title: 'English Sprint B1+: Passive, Phrasal Verbs & Connectors',
    subtitle: 'Domina voz pasiva, phrasal verbs y Although vs. Despite',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'SCRATCHPAD_WHITEBOARD',
      emoji: '🧩',
      goalPrompt: 'Acierta 4 retos rápidos de Inglés B1+',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s diferenciando voz pasiva y conectores.',
      sprintTheme: 'ENG_B1'
    }
  },
  {
    id: 'lab-eng-b2-sprint',
    campId: 'camp-eng-b2',
    insertAfterLessonOrder: 3,
    title: 'English Sprint B2: Second Conditional & Reported Speech',
    subtitle: 'Supera hipótesis con would y backshift en Reported Speech',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'SCRATCHPAD_WHITEBOARD',
      emoji: '🏆',
      goalPrompt: 'Acierta 4 retos rápidos de Inglés B2',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s sin poner "would" tras "If" ni decir "said me".',
      sprintTheme: 'ENG_B1'
    }
  },
  // ---- ESCUELA DE HEBREO (4 Campamentos con Criterio Observable) ----
  {
    id: 'lab-heb-alefbet-sprint',
    campId: 'camp-heb-alefbet',
    insertAfterLessonOrder: 3,
    title: 'Desafío Relámpago: Alef-Bet, Sofit y Dagesh',
    subtitle: 'Reconoce letras clave, Sofit y letras Begadkefat',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'SCRATCHPAD_WHITEBOARD',
      emoji: '✨',
      goalPrompt: 'Acierta 4 retos rápidos del Alef-Bet y Sofit',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s leyendo de derecha a izquierda y distinguiendo שׁ/שׂ.',
      sprintTheme: 'HEB_ALEFBET'
    }
  },
  {
    id: 'lab-heb-niqqud-sprint',
    campId: 'camp-heb-niqqud',
    insertAfterLessonOrder: 3,
    title: 'Desafío Relámpago: Niqqud, Shevá y Lectura Real',
    subtitle: 'Lee palabras con vocales: Shalom, Selah, Emet y Bereshit',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'SCRATCHPAD_WHITEBOARD',
      emoji: '📖',
      goalPrompt: 'Acierta 4 lecturas rápidas con Niqqud',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s pronunciando consonante → vocal.',
      sprintTheme: 'HEB_NIQQUD'
    }
  },
  {
    id: 'lab-heb-vocab-sprint',
    campId: 'camp-heb-vocab',
    insertAfterLessonOrder: 3,
    title: 'Desafío Relámpago: Saludos, Prefijos y Plurales',
    subtitle: 'Combina vocabulario, prefijos הַ/וְ/בְּ/לְ y plurales -im/-ot',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'SCRATCHPAD_WHITEBOARD',
      emoji: '🗣️',
      goalPrompt: 'Acierta 4 retos rápidos de vocabulario y prefijos',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s distinguiendo los 4 prefijos inseparables.',
      sprintTheme: 'HEB_VOCAB'
    }
  },
  {
    id: 'lab-heb-raices-sprint',
    campId: 'camp-heb-raices',
    insertAfterLessonOrder: 3,
    title: 'Desafío Relámpago: Raíces Shoresh, Números y Berajot',
    subtitle: 'Reconoce raíces de 3 letras, números y Jazak Ve’ematz',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'SCRATCHPAD_WHITEBOARD',
      emoji: '✡️',
      goalPrompt: 'Acierta 4 retos de Raíces y Bendiciones',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s identificando la raíz de 3 consonantes.',
      sprintTheme: 'HEB_VOCAB'
    }
  },
  {
    id: 'lab-heb-biblico-sprint',
    campId: 'camp-heb-biblico-tiempos',
    insertAfterLessonOrder: 3,
    title: 'Desafío Relámpago: Vav Conversivo, Smijut y Qatal/Yiqtol',
    subtitle: 'Distingue וַיֹּאמֶר vs. וְהָיָה, sufijos posesivos y constructo',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'SCRATCHPAD_WHITEBOARD',
      emoji: '📜',
      goalPrompt: 'Acierta 4 retos de Gramática Bíblica',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s reconociendo Vav HaHipuj y sufijos posesivos.',
      sprintTheme: 'HEB_ALEFBET'
    }
  },
  {
    id: 'lab-heb-binyanim-sprint',
    campId: 'camp-heb-binyanim',
    insertAfterLessonOrder: 3,
    title: 'Desafío Relámpago: Los 7 Binyanim del Tanaj',
    subtitle: 'Identifica Pa’al, Nif’al, Pi’el, Hif’il y Hitpa’el en raíces bíblicas',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'SCRATCHPAD_WHITEBOARD',
      emoji: '🏛️',
      goalPrompt: 'Acierta 4 retos de Binyanim Bíblicos',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s diferenciando pasivo (נִ-), causativo (הִ-) y reflexivo (הִתְ-).',
      sprintTheme: 'HEB_ALEFBET'
    }
  },
  {
    id: 'lab-heb-daat-mikra-sprint',
    campId: 'camp-heb-daat-mikra',
    insertAfterLessonOrder: 3,
    title: 'Desafío Relámpago: Lectura Daat Mikrá del Tanaj',
    subtitle: 'Aplica Teamim, paralelismo poético y semántica bíblica',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'SCRATCHPAD_WHITEBOARD',
      emoji: '🕯️',
      goalPrompt: 'Acierta 4 retos de Lectura Daat Mikrá',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s leyendo versículos de Bereshit, Shemá y Tehilim.',
      sprintTheme: 'HEB_ALEFBET'
    }
  },
  // ---- ESCUELA DE PARASHÁ (5 Libros con Criterio Observable) ----
  {
    id: 'lab-parasha-bereshit-sprint',
    campId: 'camp-parasha-bereshit',
    insertAfterLessonOrder: 6,
    title: 'Trivia Mesiánica: Bereshit (Génesis)',
    subtitle: 'Repasa las historias de la Creación, Noaj, Abraham, Jacob y José',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'SCRATCHPAD_WHITEBOARD',
      emoji: '📜',
      goalPrompt: 'Acierta 4 preguntas de Bereshit y Yeshúa',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s conectando las Parashot de Bereshit con Yeshúa.',
      sprintTheme: 'PARASHA_TORA'
    }
  },
  {
    id: 'lab-parasha-shemot-sprint',
    campId: 'camp-parasha-shemot',
    insertAfterLessonOrder: 6,
    title: 'Trivia Mesiánica: Shemot (Éxodo)',
    subtitle: 'Repasa Pésaj, el Mar Rojo, el Sinaí y el Tabernáculo',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'SCRATCHPAD_WHITEBOARD',
      emoji: '🔥',
      goalPrompt: 'Acierta 4 preguntas de Shemot y libertad',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s recordando el significado de Pésaj y Sinaí.',
      sprintTheme: 'PARASHA_TORA'
    }
  },
  {
    id: 'lab-parasha-vayikra-sprint',
    campId: 'camp-parasha-vayikra',
    insertAfterLessonOrder: 5,
    title: 'Trivia Mesiánica: Vayikrá (Levítico)',
    subtitle: 'Repasa santidad (Kadosh), fiestas del Eterno y amor al prójimo',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'SCRATCHPAD_WHITEBOARD',
      emoji: '🕊️',
      goalPrompt: 'Acierta 4 preguntas de Vayikrá y las fiestas',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s comprendiendo los Moadim y Levítico 19:18.',
      sprintTheme: 'PARASHA_TORA'
    }
  },
  {
    id: 'lab-parasha-bamidbar-sprint',
    campId: 'camp-parasha-bamidbar',
    insertAfterLessonOrder: 5,
    title: 'Trivia Mesiánica: Bamidbar (Números)',
    subtitle: 'Repasa el maná, la valentía de Caleb y Josué y la Bendición Sacerdotal',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'SCRATCHPAD_WHITEBOARD',
      emoji: '⛺',
      goalPrompt: 'Acierta 4 preguntas de Bamidbar y confianza',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s aplicando la fe de Josué y Caleb.',
      sprintTheme: 'PARASHA_TORA'
    }
  },
  {
    id: 'lab-parasha-devarim-sprint',
    campId: 'camp-parasha-devarim',
    insertAfterLessonOrder: 6,
    title: 'Trivia Mesiánica: Devarim (Deuteronomio)',
    subtitle: 'Repasa el Shemá, la fidelidad y ¡Jazak Ve’ematz!',
    config: {
      engine: 'BLITZ_SPRINT',
      toolId: 'SCRATCHPAD_WHITEBOARD',
      emoji: '👑',
      goalPrompt: 'Acierta 4 preguntas de Devarim y el Shemá',
      targetWins: 4,
      observableCriteria: 'Meta observable: 4/4 aciertos en < 90 s conectando el Shemá con las enseñanzas de Yeshúa.',
      sprintTheme: 'PARASHA_TORA'
    }
  }
];

export function getGameLabBlueprintsForCamp(
  campId: string
): ReadonlyArray<CampGameLabNodeBlueprint> {
  return CAMP_GAME_LAB_BLUEPRINTS.filter(b => b.campId === campId);
}
