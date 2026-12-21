import {
  CampRouteDefinition,
  CampSchoolId,
  SequentialTopicProgress,
  SequentialTopicStatus
} from '../../types/camps';
import { getActiveCloudUserId, scopedUserKey } from './userSessionScope';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import {
  MathLevelingGeneratorService,
  MathLevelingTemplateId
} from './mathLevelingGeneratorService';
import {
  PhysicsLevelingGeneratorService,
  PhysicsLevelingTemplateId
} from './physicsLevelingGeneratorService';
import {
  ChemistryLevelingGeneratorService,
  ChemistryLevelingTemplateId
} from './chemistryLevelingGeneratorService';
import {
  BiologyLevelingGeneratorService,
  BiologyLevelingTemplateId
} from './biologyLevelingGeneratorService';

export interface CampSchoolInfo {
  readonly id: CampSchoolId;
  readonly name: string;
  readonly tagline: string;
  readonly emoji: string;
  readonly accentClass: string;
}

export const CAMP_SCHOOLS: ReadonlyArray<CampSchoolInfo> = [
  {
    id: 'ESC_MATEMATICAS',
    name: 'Escuela de Matemáticas',
    tagline: 'Aritmética, Álgebra, Geometría y Trigonometría paso a paso',
    emoji: '📐',
    accentClass: 'from-amber-500 to-orange-500'
  },
  {
    id: 'ESC_FISICA',
    name: 'Escuela de Física',
    tagline: 'Vectores, Cinemática, Dinámica, Fluidos, Calor y Electricidad',
    emoji: '⚡',
    accentClass: 'from-violet-500 to-indigo-500'
  },
  {
    id: 'ESC_QUIMICA',
    name: 'Escuela de Química',
    tagline: 'Átomo, Nomenclatura, Estequiometría, pH y Química Orgánica',
    emoji: '🧪',
    accentClass: 'from-pink-500 to-rose-500'
  },
  {
    id: 'ESC_LECTURA_VIDA',
    name: 'Escuela de Biología y Vida',
    tagline: 'Ecología, Célula, Genética y Anatomía Humana',
    emoji: '🧬',
    accentClass: 'from-emerald-500 to-teal-500'
  }
];

export const DEFAULT_CAMP_ROUTES: ReadonlyArray<CampRouteDefinition> = [
  {
    id: 'camp-mat-aritmetica',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_aritmetica',
    name: 'Aritmética desde Cero',
    description: 'Domina operaciones combinadas, fracciones, MCM/MCD, regla de tres y notación científica.',
    suggestedGrade: '1° a 3° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Calculator',
    colorHex: '#F59E0B',
    visualOrder: 10
  },
  {
    id: 'camp-mat-algebra',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_algebra',
    name: 'Álgebra y Factorización',
    description: 'Ecuaciones lineales, factorización cuadrática, sistemas 2×2, exponentes, inecuaciones y logaritmos.',
    suggestedGrade: '2° a 5° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Variable',
    colorHex: '#EA580C',
    visualOrder: 20
  },
  {
    id: 'camp-mat-geometria',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_geometria',
    name: 'Geometría Plana y del Espacio',
    description: 'Áreas, ángulos, Pitágoras, circunferencia y volúmenes de sólidos.',
    suggestedGrade: '3° a 6° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Shapes',
    colorHex: '#D97706',
    visualOrder: 30
  },
  {
    id: 'camp-mat-trigonometria',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_trigonometria',
    name: 'Trigonometría Paso a Paso',
    description: 'Grados y radianes, razones SOHCAHTOA en triángulos rectángulos y ángulos notables.',
    suggestedGrade: '4° a 6° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Triangle',
    colorHex: '#B45309',
    visualOrder: 40
  },
  // ---- ESCUELA DE FÍSICA (3 Campamentos detallados) ----
  {
    id: 'camp-fis-cinematica',
    schoolId: 'ESC_FISICA',
    subjectId: 'fis_cinematica',
    name: 'Magnitudes, Vectores y Cinemática',
    description: 'Conversión SI, vectores 2D, MRU, MRUV acelerado y caída libre paso a paso.',
    suggestedGrade: '3° a 4° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Gauge',
    colorHex: '#8B5CF6',
    visualOrder: 10
  },
  {
    id: 'camp-fis-dinamica',
    schoolId: 'ESC_FISICA',
    subjectId: 'fis_dinamica',
    name: 'Estática, Dinámica y Energía',
    description: 'Equilibrio de fuerzas (ΣF = 0), Segunda Ley de Newton, trabajo y energía cinética/potencial.',
    suggestedGrade: '4° a 5° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Zap',
    colorHex: '#7C3AED',
    visualOrder: 20
  },
  {
    id: 'camp-fis-fluidos-elec',
    schoolId: 'ESC_FISICA',
    subjectId: 'fis_electricidad_optica',
    name: 'Fluidos, Termodinámica y Electricidad',
    description: 'Presión hidrostática (P = ρgh), escalas térmicas (°C ↔ K) y Ley de Ohm (V = IR).',
    suggestedGrade: '5° a 6° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Lightbulb',
    colorHex: '#6D28D9',
    visualOrder: 30
  },

  // ---- ESCUELA DE QUÍMICA (3 Campamentos detallados) ----
  {
    id: 'camp-qui-inorganica',
    schoolId: 'ESC_QUIMICA',
    subjectId: 'qui_nomenclatura',
    name: 'Átomo, Nomenclatura y Balanceo',
    description: 'Estructura atómica (Z, A, N), nomenclatura de óxidos/ácidos/sales y balanceo químico.',
    suggestedGrade: '3° a 4° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Atom',
    colorHex: '#EC4899',
    visualOrder: 10
  },
  {
    id: 'camp-qui-estequiometria',
    schoolId: 'ESC_QUIMICA',
    subjectId: 'qui_estequiometria',
    name: 'Estequiometría y Soluciones',
    description: 'Cálculo de masa molar, conversión gramos ↔ moles y concentración molar (M = n/V).',
    suggestedGrade: '4° a 5° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'FlaskConical',
    colorHex: '#DB2777',
    visualOrder: 20
  },
  {
    id: 'camp-qui-organica-fisico',
    schoolId: 'ESC_QUIMICA',
    subjectId: 'qui_organica',
    name: 'Gases, pH y Química Orgánica',
    description: 'Gases ideales (PV = nRT), escala pH/pOH e hidrocarburos (alcanos, alquenos, alquinos).',
    suggestedGrade: '5° a 6° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Hexagon',
    colorHex: '#BE185D',
    visualOrder: 30
  },

  // ---- ESCUELA DE BIOLOGÍA Y VIDA (2 Campamentos detallados) ----
  {
    id: 'camp-bio-escolar',
    schoolId: 'ESC_LECTURA_VIDA',
    subjectId: 'bio_celular',
    name: 'Biología Celular y Ecología',
    description: 'Cadenas tróficas, célula y organelos, mitosis/meiosis y bioenergética celular.',
    suggestedGrade: '1° a 4° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Microscope',
    colorHex: '#10B981',
    visualOrder: 10
  },
  {
    id: 'camp-bio-genetica-anat',
    schoolId: 'ESC_LECTURA_VIDA',
    subjectId: 'bio_genetica',
    name: 'Genética y Anatomía Humana',
    description: 'Cuadro de Punnett, ADN y transcripción, y sistemas fundamentales del cuerpo humano.',
    suggestedGrade: '4° a 6° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Dna',
    colorHex: '#059669',
    visualOrder: 20
  }
];

export type CampGeneratorEngine =
  | { readonly engine: 'MATH'; readonly templateId: MathLevelingTemplateId }
  | { readonly engine: 'PHYSICS'; readonly templateId: PhysicsLevelingTemplateId }
  | { readonly engine: 'CHEMISTRY'; readonly templateId: ChemistryLevelingTemplateId }
  | { readonly engine: 'BIOLOGY'; readonly templateId: BiologyLevelingTemplateId };

export interface CampTopicDefinition {
  readonly id: string;
  readonly campId: string;
  readonly order: number;
  readonly title: string;
  readonly subtitle: string;
  readonly prerequisiteTopicId: string | null;
  readonly unlockThresholdPct: number;
  readonly microLessonSummary: string;
  readonly goldenRule: string;
  readonly mashalAnalogy: string;
  readonly generator: CampGeneratorEngine;
}

export interface ResolvedCampTopicNode extends CampTopicDefinition {
  readonly status: SequentialTopicStatus;
  readonly bestScorePct: number;
  readonly attempts: number;
  readonly unlockedBySufficiency: boolean;
}

export interface CampPracticeOption {
  readonly id: string;
  readonly label: 'A' | 'B' | 'C' | 'D';
  readonly textLatex: string;
  readonly isCorrect: boolean;
  readonly explanationLatex: string;
}

export interface CampPracticeQuestion {
  readonly id: string;
  readonly questionLatex: string;
  readonly diagramImageUrl?: string;
  readonly options: ReadonlyArray<CampPracticeOption>;
  readonly stepByStepSolution: string;
  readonly goldenRule: string;
  readonly lifelineHint: string;
}

const CAMP_TOPICS_CATALOG: ReadonlyArray<CampTopicDefinition> = [
  // ---- CAMPAMENTO ARITMÉTICA ----
  {
    id: 'tema-mat-ari-pemdas',
    campId: 'camp-mat-aritmetica',
    order: 1,
    title: 'Operaciones Combinadas (PEMDAS)',
    subtitle: 'Jerarquía de signos, paréntesis y multiplicación',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Antes de sumar o restar, resuelve siempre multiplicaciones y divisiones. Así evitas el error #1 de secundaria.',
    goldenRule: 'Paréntesis → Exponentes → Multiplicación/División → Suma/Resta.',
    mashalAnalogy: 'En una fila de prioridades, × y ÷ tienen pase VIP antes que + y −.',
    generator: { engine: 'MATH', templateId: 'ARITMETICA_OPERACIONES_COMBINADAS' }
  },
  {
    id: 'tema-mat-ari-fracciones',
    campId: 'camp-mat-aritmetica',
    order: 2,
    title: 'Fracciones y Racionales',
    subtitle: 'Suma, resta y simplificación sin errores',
    prerequisiteTopicId: 'tema-mat-ari-pemdas',
    unlockThresholdPct: 70,
    microLessonSummary: 'Nunca sumes denominadores directo. Usa el método mariposa (productos cruzados) y simplifica al final.',
    goldenRule: '$\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd}$.',
    mashalAnalogy: 'Para sumar tercios y cuartos primero debes cortar ambas pizzas en porciones del mismo tamaño.',
    generator: { engine: 'MATH', templateId: 'ARITMETICA_FRACCIONES_OPERACIONES' }
  },
  {
    id: 'tema-mat-ari-divisibilidad',
    campId: 'camp-mat-aritmetica',
    order: 3,
    title: 'Divisibilidad, MCM y MCD',
    subtitle: 'Problemas de coincidencias y repartos',
    prerequisiteTopicId: 'tema-mat-ari-fracciones',
    unlockThresholdPct: 70,
    microLessonSummary: 'Usa MCM cuando dos eventos periódicos vuelven a coincidir; usa MCD cuando repartes en grupos máximos iguales.',
    goldenRule: '$\\text{MCM}(a,b) = \\frac{a \\cdot b}{\\text{MCD}(a,b)}$.',
    mashalAnalogy: 'El MCM es cuando dos relojes con distinto ritmo vuelven a sonar juntos.',
    generator: { engine: 'MATH', templateId: 'ARITMETICA_MCM_MCD' }
  },
  {
    id: 'tema-mat-ari-regla-tres',
    campId: 'camp-mat-aritmetica',
    order: 4,
    title: 'Regla de Tres (Directa e Inversa)',
    subtitle: 'Proporcionalidad aplicada a problemas reales',
    prerequisiteTopicId: 'tema-mat-ari-divisibilidad',
    unlockThresholdPct: 70,
    microLessonSummary: 'Si al aumentar una magnitud la otra disminuye (obreros vs. días), es inversa: multiplica en línea horizontal.',
    goldenRule: 'Inversa: $A_1 \\cdot B_1 = A_2 \\cdot B_2$.',
    mashalAnalogy: 'El doble de amigos ayudando termina el trabajo en la mitad del tiempo.',
    generator: { engine: 'MATH', templateId: 'ARITMETICA_REGLA_DE_TRES' }
  },
  {
    id: 'tema-mat-ari-notacion',
    campId: 'camp-mat-aritmetica',
    order: 5,
    title: 'Notación Científica',
    subtitle: 'Potencias de 10 y lectura rápida',
    prerequisiteTopicId: 'tema-mat-ari-regla-tres',
    unlockThresholdPct: 70,
    microLessonSummary: 'Deja exactamente un dígito entre 1 y 9 antes de la coma y cuenta cuántos lugares la moviste.',
    goldenRule: '$a \\times 10^n$ con $1 \\le a < 10$.',
    mashalAnalogy: 'El exponente cuenta los pasos que dio la coma para ubicarse detrás del primer dígito.',
    generator: { engine: 'MATH', templateId: 'ARITMETICA_NOTACION_CIENTIFICA' }
  },

  // ---- CAMPAMENTO ÁLGEBRA ----
  {
    id: 'tema-mat-ecuaciones-lineales',
    campId: 'camp-mat-algebra',
    order: 1,
    title: 'Ecuaciones Lineales',
    subtitle: 'Despeje seguro de la incógnita x',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Lo que suma pasa restando y lo que multiplica pasa dividiendo. Siempre verifica sustituyendo x.',
    goldenRule: '$ax + b = c \\Rightarrow x = \\frac{c - b}{a}$.',
    mashalAnalogy: 'Una ecuación es una balanza: lo que haces en un platillo debes hacerlo en el otro.',
    generator: { engine: 'MATH', templateId: 'ALGEBRA_ECUACIONES_LINEALES' }
  },
  {
    id: 'tema-mat-exponentes',
    campId: 'camp-mat-algebra',
    order: 2,
    title: 'Leyes de Exponentes',
    subtitle: 'Potencias con igual base y simplificación',
    prerequisiteTopicId: 'tema-mat-ecuaciones-lineales',
    unlockThresholdPct: 70,
    microLessonSummary: 'Producto de bases iguales suma exponentes; cociente resta; potencia de potencia multiplica.',
    goldenRule: '$a^m \\cdot a^n = a^{m+n},\\; (a^m)^n = a^{m\\cdot n}$.',
    mashalAnalogy: 'Multiplicar potencias de la misma base solo junta sus contadores de factores.',
    generator: { engine: 'MATH', templateId: 'ALGEBRA_POTENCIAS_EXPONENTES' }
  },
  {
    id: 'tema-mat-factorizacion',
    campId: 'camp-mat-algebra',
    order: 3,
    title: 'Factorización y Cuadráticas',
    subtitle: 'Trinomio x² + bx + c y raíces',
    prerequisiteTopicId: 'tema-mat-exponentes',
    unlockThresholdPct: 70,
    microLessonSummary: 'Busca dos números que multiplicados den $c$ y sumados den $b$.',
    goldenRule: '$x^2 + (p+q)x + pq = (x+p)(x+q)$.',
    mashalAnalogy: 'Factorizar es desarmar un producto en sus dos piezas originales.',
    generator: { engine: 'MATH', templateId: 'ALGEBRA_FACTORIZACION_CUADRATICA' }
  },
  {
    id: 'tema-mat-sistemas',
    campId: 'camp-mat-algebra',
    order: 4,
    title: 'Sistemas de Ecuaciones 2×2',
    subtitle: 'Método rápido de reducción',
    prerequisiteTopicId: 'tema-mat-factorizacion',
    unlockThresholdPct: 70,
    microLessonSummary: 'Suma o resta las dos ecuaciones para eliminar una variable al instante y despeja la otra.',
    goldenRule: 'Elimina una incógnita primero, luego sustituye para hallar la segunda.',
    mashalAnalogy: 'Dos pistas independientes te revelan exactamente el precio de cada producto.',
    generator: { engine: 'MATH', templateId: 'ALGEBRA_SISTEMAS_2X2' }
  },
  {
    id: 'tema-mat-logaritmos',
    campId: 'camp-mat-algebra',
    order: 5,
    title: 'Logaritmos Básicos',
    subtitle: 'Definición exponencial inversa',
    prerequisiteTopicId: 'tema-mat-sistemas',
    unlockThresholdPct: 70,
    microLessonSummary: 'El logaritmo responde a una pregunta simple: ¿a qué exponente debo elevar la base para obtener el argumento?',
    goldenRule: '$\\log_b(N) = x \\iff b^x = N$.',
    mashalAnalogy: 'El logaritmo es el buscador de exponentes.',
    generator: { engine: 'MATH', templateId: 'ALGEBRA_LOGARITMOS_BASICOS' }
  },

  // ---- CAMPAMENTO GEOMETRÍA ----
  {
    id: 'tema-mat-geometria-plana',
    campId: 'camp-mat-geometria',
    order: 1,
    title: 'Áreas y Ángulos Básicos',
    subtitle: 'Triángulos y suma de ángulos internos',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Los ángulos internos de todo triángulo suman $180^\\circ$ y su área es base por altura dividido entre 2.',
    goldenRule: '$A_{\\triangle} = \\frac{b \\cdot h}{2},\\; \\alpha + \\beta + \\gamma = 180^\\circ$.',
    mashalAnalogy: 'Todo triángulo es exactamente la mitad de un rectángulo con la misma base y altura.',
    generator: { engine: 'MATH', templateId: 'GEOMETRIA_AREAS_ANGULOS' }
  },
  {
    id: 'tema-mat-pitagoras',
    campId: 'camp-mat-geometria',
    order: 2,
    title: 'Teorema de Pitágoras',
    subtitle: 'Triángulos rectángulos y ternas pitagóricas',
    prerequisiteTopicId: 'tema-mat-geometria-plana',
    unlockThresholdPct: 70,
    microLessonSummary: 'La hipotenusa siempre es el lado más largo (frente al ángulo de 90°).',
    goldenRule: '$a^2 + b^2 = c^2$.',
    mashalAnalogy: 'La escalera apoyada en la pared siempre es más larga que la altura o la distancia al piso.',
    generator: { engine: 'MATH', templateId: 'GEOMETRIA_PITAGORAS' }
  },
  {
    id: 'tema-mat-circunferencia',
    campId: 'camp-mat-geometria',
    order: 3,
    title: 'Circunferencia: Área y Perímetro',
    subtitle: 'Radio vs. diámetro y fórmulas con π',
    prerequisiteTopicId: 'tema-mat-pitagoras',
    unlockThresholdPct: 70,
    microLessonSummary: 'Si el problema te da el diámetro, divídelo entre 2 inmediatamente para hallar el radio.',
    goldenRule: '$r = D/2,\\; A = \\pi r^2,\\; P = 2\\pi r$.',
    mashalAnalogy: 'El radio es el largo de una porción de pizza desde el centro hasta el borde.',
    generator: { engine: 'MATH', templateId: 'GEOMETRIA_CIRCUNFERENCIA_AREAS' }
  },
  {
    id: 'tema-mat-geometria-espacio',
    campId: 'camp-mat-geometria',
    order: 4,
    title: 'Volúmenes de Sólidos',
    subtitle: 'Cilindros y prismas en 3D',
    prerequisiteTopicId: 'tema-mat-circunferencia',
    unlockThresholdPct: 70,
    microLessonSummary: 'Para cualquier cilindro o prisma, calcula el área de la base y multiplícala por la altura.',
    goldenRule: '$V_{\\text{cilindro}} = \\pi r^2 h$.',
    mashalAnalogy: 'Es como apilar monedas iguales: el área de una moneda por la altura de la torre.',
    generator: { engine: 'MATH', templateId: 'GEOMETRIA_VOLUMENES_SOLIDOS' }
  },

  // ---- CAMPAMENTO TRIGONOMETRÍA ----
  {
    id: 'tema-mat-trig-radianes',
    campId: 'camp-mat-trigonometria',
    order: 1,
    title: 'Grados y Radianes',
    subtitle: 'Conversión rápida con π = 180°',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Media vuelta son $180^\\circ$ y equivale exactamente a $\\pi$ radianes.',
    goldenRule: '$\\text{rad} = \\text{grados} \\cdot \\frac{\\pi}{180^\\circ}$.',
    mashalAnalogy: 'Grados y radianes son dos monedas para medir el mismo giro.',
    generator: { engine: 'MATH', templateId: 'TRIGONOMETRIA_GRADOS_RADIANES' }
  },
  {
    id: 'tema-mat-trig-sohcahtoa',
    campId: 'camp-mat-trigonometria',
    order: 2,
    title: 'Razones Trigonométricas (SOHCAHTOA)',
    subtitle: 'Seno, Coseno y Tangente en triángulos rectángulos',
    prerequisiteTopicId: 'tema-mat-trig-radianes',
    unlockThresholdPct: 70,
    microLessonSummary: 'Identifica el cateto opuesto, el adyacente y la hipotenusa antes de dividir.',
    goldenRule: '$\\sin\\theta = \\frac{CO}{H},\\; \\cos\\theta = \\frac{CA}{H},\\; \\tan\\theta = \\frac{CO}{CA}$.',
    mashalAnalogy: 'El seno mira al frente (opuesto) y el coseno se apoya al costado (adyacente).',
    generator: { engine: 'MATH', templateId: 'TRIGONOMETRIA_RAZONES_TRIANGULO' }
  },
  {
    id: 'tema-mat-trigonometria',
    campId: 'camp-mat-trigonometria',
    order: 3,
    title: 'Ángulos Notables (30°, 45°, 60°)',
    subtitle: 'Valores exactos sin calculadora',
    prerequisiteTopicId: 'tema-mat-trig-sohcahtoa',
    unlockThresholdPct: 70,
    microLessonSummary: 'Domina la tabla de 30°, 45° y 60°: aparece en casi todos los exámenes de colegio y universidad.',
    goldenRule: '$\\sin 30^\\circ = \\frac{1}{2},\\; \\sin 45^\\circ = \\frac{\\sqrt{2}}{2},\\; \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$.',
    mashalAnalogy: 'Son los tres ángulos estrella que resuelves de memoria sin tocar calculadora.',
    generator: { engine: 'MATH', templateId: 'TRIGONOMETRIA_ANGULOS_NOTABLES' }
  },

  // ---- FÍSICA CAMPAMENTO 1: MAGNITUDES, VECTORES Y CINEMÁTICA ----
  {
    id: 'tema-niv-fis-magnitudes',
    campId: 'camp-fis-cinematica',
    order: 1,
    title: 'Magnitudes y Conversión SI',
    subtitle: 'Unidades de longitud, masa y tiempo',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Antes de aplicar cualquier fórmula física, convierte todo al Sistema Internacional (m, kg, s).',
    goldenRule: '$1\\text{ km} = 1000\\text{ m},\\; 1\\text{ h} = 3600\\text{ s}$.',
    mashalAnalogy: 'Pasar de kilómetros a metros es como cambiar billetes grandes a monedas.',
    generator: { engine: 'PHYSICS', templateId: 'FISICA_CONVERSION_UNIDADES_SI' }
  },
  {
    id: 'tema-niv-fis-vectores',
    campId: 'camp-fis-cinematica',
    order: 2,
    title: 'Vectores 2D y Resultante',
    subtitle: 'Módulo de vectores perpendiculares',
    prerequisiteTopicId: 'tema-niv-fis-magnitudes',
    unlockThresholdPct: 70,
    microLessonSummary: 'Dos vectores perpendiculares se combinan exactamente con Pitágoras.',
    goldenRule: '$R = \\sqrt{F_x^2 + F_y^2}$.',
    mashalAnalogy: 'Caminar al este y luego al norte te deja a una distancia diagonal más corta que la suma.',
    generator: { engine: 'PHYSICS', templateId: 'FISICA_VECTORES_RESULTANTE' }
  },
  {
    id: 'tema-niv-fis-cinematica',
    campId: 'camp-fis-cinematica',
    order: 3,
    title: 'MRU y Conversión km/h ↔ m/s',
    subtitle: 'Velocidad constante y distancia',
    prerequisiteTopicId: 'tema-niv-fis-vectores',
    unlockThresholdPct: 70,
    microLessonSummary: 'Para pasar de km/h a m/s divide entre 3.6 y luego aplica $d = v \\cdot t$.',
    goldenRule: '$d = v \\cdot t$ y $1\\text{ m/s} = 3.6\\text{ km/h}$.',
    mashalAnalogy: 'A velocidad constante, cada segundo avanzas exactamente el mismo tramo.',
    generator: { engine: 'PHYSICS', templateId: 'FISICA_MRU_CONVERSION' }
  },
  {
    id: 'tema-niv-fis-mruv',
    campId: 'camp-fis-cinematica',
    order: 4,
    title: 'MRUV y Aceleración',
    subtitle: 'Velocidad final y distancia acelerada',
    prerequisiteTopicId: 'tema-niv-fis-cinematica',
    unlockThresholdPct: 70,
    microLessonSummary: 'La aceleración indica cuánto aumenta o disminuye la velocidad en cada segundo.',
    goldenRule: '$v_f = v_0 + a \\cdot t,\\; d = v_0 t + \\frac{1}{2} a t^2$.',
    mashalAnalogy: 'Acelerar es pisar el pedal parejo: cada segundo el velocímetro suma el mismo salto.',
    generator: { engine: 'PHYSICS', templateId: 'FISICA_MRUV_ACELERACION' }
  },
  {
    id: 'tema-niv-fis-caida-libre',
    campId: 'camp-fis-cinematica',
    order: 5,
    title: 'Caída Libre (g = 10 m/s²)',
    subtitle: 'Altura, velocidad de impacto y tiempo de vuelo',
    prerequisiteTopicId: 'tema-niv-fis-mruv',
    unlockThresholdPct: 70,
    microLessonSummary: 'La caída libre es un MRUV vertical donde la aceleración siempre es la gravedad $g = 10\\text{ m/s}^2$.',
    goldenRule: '$v_f = g \\cdot t,\\; h = \\frac{1}{2} g t^2$.',
    mashalAnalogy: 'Al soltar una pelota, la Tierra le regala +10 m/s extra de velocidad cada segundo.',
    generator: { engine: 'PHYSICS', templateId: 'FISICA_CAIDA_LIBRE' }
  },

  // ---- FÍSICA CAMPAMENTO 2: ESTÁTICA, DINÁMICA Y ENERGÍA ----
  {
    id: 'tema-niv-fis-estatica',
    campId: 'camp-fis-dinamica',
    order: 1,
    title: 'Estática y Equilibrio',
    subtitle: 'Peso, tensión y primera condición (ΣF = 0)',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'No confundas masa (kg) con peso (N). En equilibrio, fuerzas hacia arriba = fuerzas hacia abajo.',
    goldenRule: '$W = m \\cdot g$ y $\\sum F = 0$.',
    mashalAnalogy: 'Una cuerda quieta jala hacia arriba con la misma fuerza con la que el peso jala hacia abajo.',
    generator: { engine: 'PHYSICS', templateId: 'FISICA_ESTATICA_EQUILIBRIO' }
  },
  {
    id: 'tema-niv-fis-dinamica',
    campId: 'camp-fis-dinamica',
    order: 2,
    title: 'Segunda Ley de Newton',
    subtitle: 'Fuerza neta, masa y aceleración (F = m·a)',
    prerequisiteTopicId: 'tema-niv-fis-estatica',
    unlockThresholdPct: 70,
    microLessonSummary: 'A mayor fuerza neta, mayor aceleración; a mayor masa, más cuesta acelerar.',
    goldenRule: '$F_{\\text{neta}} = m \\cdot a$.',
    mashalAnalogy: 'Empujar un carrito vacío acelera mucho más rápido que empujar uno lleno.',
    generator: { engine: 'PHYSICS', templateId: 'FISICA_DINAMICA_NEWTON' }
  },
  {
    id: 'tema-niv-fis-energia',
    campId: 'camp-fis-dinamica',
    order: 3,
    title: 'Trabajo y Energía Mecánica',
    subtitle: 'Energía cinética y potencial gravitatoria',
    prerequisiteTopicId: 'tema-niv-fis-dinamica',
    unlockThresholdPct: 70,
    microLessonSummary: 'La energía cinética depende de la velocidad al cuadrado; la potencial depende de la altura.',
    goldenRule: '$E_c = \\frac{1}{2}mv^2,\\; E_p = mgh$.',
    mashalAnalogy: 'En una montaña rusa, la altura arriba se convierte en pura velocidad abajo.',
    generator: { engine: 'PHYSICS', templateId: 'FISICA_TRABAJO_ENERGIA' }
  },

  // ---- FÍSICA CAMPAMENTO 3: FLUIDOS, TERMODINÁMICA Y ELECTRICIDAD ----
  {
    id: 'tema-niv-fis-fluidos',
    campId: 'camp-fis-fluidos-elec',
    order: 1,
    title: 'Hidrostática y Presión',
    subtitle: 'Presión en líquidos (P = ρgh)',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'En agua pura, cada metro de profundidad aumenta la presión en 10 kPa.',
    goldenRule: '$P = \\rho \\cdot g \\cdot h$.',
    mashalAnalogy: 'Cuanto más hondo buceas, más columna de agua cargas encima.',
    generator: { engine: 'PHYSICS', templateId: 'FISICA_HIDROSTATICA_PRESION' }
  },
  {
    id: 'tema-niv-fis-termodinamica',
    campId: 'camp-fis-fluidos-elec',
    order: 2,
    title: 'Termodinámica: Escalas Térmicas',
    subtitle: 'Conversión Celsius ↔ Kelvin',
    prerequisiteTopicId: 'tema-niv-fis-fluidos',
    unlockThresholdPct: 70,
    microLessonSummary: 'La escala Kelvin siempre es 273 unidades mayor que la escala Celsius.',
    goldenRule: '$T(\\text{K}) = T(^\\circ\\text{C}) + 273$.',
    mashalAnalogy: 'Kelvin arranca 273 escalones abajo del cero de Celsius.',
    generator: { engine: 'PHYSICS', templateId: 'FISICA_TERMODINAMICA_CALOR' }
  },
  {
    id: 'tema-niv-fis-electricidad',
    campId: 'camp-fis-fluidos-elec',
    order: 3,
    title: 'Ley de Ohm y Circuitos',
    subtitle: 'Voltaje, corriente y resistencia (V = I·R)',
    prerequisiteTopicId: 'tema-niv-fis-termodinamica',
    unlockThresholdPct: 70,
    microLessonSummary: 'El triángulo V-I-R te permite despejar voltaje, corriente o resistencia en 2 segundos.',
    goldenRule: '$V = I \\cdot R,\\; P = V \\cdot I$.',
    mashalAnalogy: 'El voltaje es la presión del agua, la corriente es el caudal y la resistencia es lo angosto de la tubería.',
    generator: { engine: 'PHYSICS', templateId: 'FISICA_LEY_DE_OHM' }
  },

  // ---- QUÍMICA CAMPAMENTO 1: ÁTOMO, NOMENCLATURA Y BALANCEO ----
  {
    id: 'tema-niv-quim-atomo',
    campId: 'camp-qui-inorganica',
    order: 1,
    title: 'Estructura Atómica (Z y A)',
    subtitle: 'Protones, neutrones y electrones',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'El número atómico $Z$ indica los protones; los neutrones se hallan restando $A - Z$.',
    goldenRule: '$A = Z + N \\Rightarrow N = A - Z$.',
    mashalAnalogy: '$Z$ es el carnet de identidad del elemento: nunca cambia para el mismo átomo.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUIMICA_ESTRUCTURA_ATOMICA' }
  },
  {
    id: 'tema-niv-quim-nomenclatura',
    campId: 'camp-qui-inorganica',
    order: 2,
    title: 'Nomenclatura Inorgánica',
    subtitle: 'Óxidos, hidróxidos, ácidos y sales',
    prerequisiteTopicId: 'tema-niv-quim-atomo',
    unlockThresholdPct: 70,
    microLessonSummary: 'Identifica primero el grupo funcional (OH = hidróxido, H inicial = ácido, O = óxido).',
    goldenRule: 'Metal + O = Óxido básico; No metal + O = Anhídrido.',
    mashalAnalogy: 'La fórmula química es como el apellido del compuesto: revela de qué familia viene.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUIMICA_NOMENCLATURA_INORGANICA' }
  },
  {
    id: 'tema-niv-quim-balanceo',
    campId: 'camp-qui-inorganica',
    order: 3,
    title: 'Balanceo de Ecuaciones Químicas',
    subtitle: 'Ley de conservación de la masa (tanteo)',
    prerequisiteTopicId: 'tema-niv-quim-nomenclatura',
    unlockThresholdPct: 70,
    microLessonSummary: 'Nunca cambies subíndices: solo ajusta coeficientes delante de las fórmulas siguiendo orden Metal → No metal → H → O.',
    goldenRule: 'Átomos en reactivos = Átomos en productos.',
    mashalAnalogy: 'Balancear es como cocinar: si entran 4 huevos a la mezcla, deben aparecer en los platos servidos.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUIMICA_BALANCEO_ECUACIONES' }
  },

  // ---- QUÍMICA CAMPAMENTO 2: ESTEQUIOMETRÍA Y SOLUCIONES ----
  {
    id: 'tema-niv-quim-estequiometria',
    campId: 'camp-qui-estequiometria',
    order: 1,
    title: 'Masa Molar de Compuestos',
    subtitle: 'Cálculo exacto en g/mol',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Suma las masas atómicas multiplicadas por cada subíndice de la fórmula.',
    goldenRule: '$M = \\sum (\\text{subíndice} \\times \\text{masa atómica})$.',
    mashalAnalogy: 'Es como sumar el peso de todas las frutas que pusiste dentro de una bolsa.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUIMICA_MASA_MOLAR' }
  },
  {
    id: 'tema-niv-quim-moles',
    campId: 'camp-qui-estequiometria',
    order: 2,
    title: 'Conversión Gramos ↔ Moles',
    subtitle: 'Puente estequiométrico fundamental',
    prerequisiteTopicId: 'tema-niv-quim-estequiometria',
    unlockThresholdPct: 70,
    microLessonSummary: 'Para pasar de gramos a moles divide entre la masa molar; de moles a gramos multiplica.',
    goldenRule: '$n = \\frac{m}{M} \\iff m = n \\cdot M$.',
    mashalAnalogy: 'Un mol es como una "docena gigante" que usan los químicos para contar átomos pesándolos.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUIMICA_MOLES_GRAMOS' }
  },
  {
    id: 'tema-niv-quim-soluciones',
    campId: 'camp-qui-estequiometria',
    order: 3,
    title: 'Soluciones y Molaridad',
    subtitle: 'Concentración molar (M = n / V)',
    prerequisiteTopicId: 'tema-niv-quim-moles',
    unlockThresholdPct: 70,
    microLessonSummary: 'El volumen SIEMPRE debe estar en litros (L). Si está en mL, divide entre 1000 primero.',
    goldenRule: '$M = \\frac{n}{V(\\text{L})}$.',
    mashalAnalogy: 'Más cucharadas de azúcar en la misma taza de agua = mayor concentración (molaridad).',
    generator: { engine: 'CHEMISTRY', templateId: 'QUIMICA_SOLUCIONES_MOLARIDAD' }
  },

  // ---- QUÍMICA CAMPAMENTO 3: GASES, pH Y QUÍMICA ORGÁNICA ----
  {
    id: 'tema-niv-quim-gases',
    campId: 'camp-qui-organica-fisico',
    order: 1,
    title: 'Gases Ideales (PV = nRT)',
    subtitle: 'Ecuación de estado y temperatura en Kelvin',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'En gases ideales la temperatura SIEMPRE va en Kelvin ($K = ^\\circ\\text{C} + 273$).',
    goldenRule: '$P \\cdot V = n \\cdot R \\cdot T$.',
    mashalAnalogy: 'Si calientas un globo cerrado, las moléculas chocan más fuerte y sube la presión o el volumen.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUIMICA_GASES_IDEALES' }
  },
  {
    id: 'tema-niv-quim-acidos-bases',
    campId: 'camp-qui-organica-fisico',
    order: 2,
    title: 'Escala de pH y pOH',
    subtitle: 'Ácidos, neutros y bases',
    prerequisiteTopicId: 'tema-niv-quim-gases',
    unlockThresholdPct: 70,
    microLessonSummary: 'Si $pH < 7$ es ácido; si $pH > 7$ es básico; y siempre suman 14 con el $pOH$.',
    goldenRule: '$pH + pOH = 14$.',
    mashalAnalogy: 'pH y pOH reparten siempre una regla de 14 cm.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUIMICA_PH_ACIDOS_BASES' }
  },
  {
    id: 'tema-niv-quim-organica',
    campId: 'camp-qui-organica-fisico',
    order: 3,
    title: 'Química Orgánica: Hidrocarburos',
    subtitle: 'Alcanos, alquenos y alquinos',
    prerequisiteTopicId: 'tema-niv-quim-acidos-bases',
    unlockThresholdPct: 70,
    microLessonSummary: 'Memoriza los prefijos (Met, Et, Prop, But, Pent) y la escalera $2n+2$, $2n$, $2n-2$.',
    goldenRule: 'Alcano $C_nH_{2n+2}$, Alqueno $C_nH_{2n}$, Alquino $C_nH_{2n-2}$.',
    mashalAnalogy: 'Cada enlace doble o triple quita 2 hidrógenos disponibles.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUIMICA_ORGANICA_HIDROCARBUROS' }
  },

  // ---- BIOLOGÍA CAMPAMENTO 1: BIOLOGÍA CELULAR Y ECOLOGÍA ----
  {
    id: 'tema-niv-bio-ecologia',
    campId: 'camp-bio-escolar',
    order: 1,
    title: 'Ecología y Cadenas Tróficas',
    subtitle: 'Productores, consumidores y descomponedores',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Toda cadena comienza en los productores (plantas) y se cierra con los descomponedores (hongos y bacterias).',
    goldenRule: 'Productores (autótrofos) → Consumidores → Descomponedores.',
    mashalAnalogy: 'Plantas = cocina, animales = comensales, hongos = reciclaje.',
    generator: { engine: 'BIOLOGY', templateId: 'BIOLOGIA_ECOLOGIA_ECOSISTEMAS' }
  },
  {
    id: 'tema-niv-bio-celula',
    campId: 'camp-bio-escolar',
    order: 2,
    title: 'La Célula y sus Organelos',
    subtitle: 'Mitocondria, ribosomas, núcleo y membrana',
    prerequisiteTopicId: 'tema-niv-bio-ecologia',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cada organelo cumple un oficio único: mitocondria produce ATP, ribosoma fabrica proteínas.',
    goldenRule: 'Mitocondria = energía (ATP); Ribosoma = proteínas; Núcleo = ADN.',
    mashalAnalogy: 'La célula funciona como una ciudad en miniatura con central eléctrica y fábricas.',
    generator: { engine: 'BIOLOGY', templateId: 'BIOLOGIA_CELULA_ORGANELOS' }
  },
  {
    id: 'tema-niv-bio-mitosis',
    campId: 'camp-bio-escolar',
    order: 3,
    title: 'Mitosis y Meiosis',
    subtitle: 'División celular somática vs. gametos',
    prerequisiteTopicId: 'tema-niv-bio-celula',
    unlockThresholdPct: 70,
    microLessonSummary: 'Mitosis produce 2 células idénticas (2n); Meiosis produce 4 gametos haploides (n) con variabilidad.',
    goldenRule: 'Mitosis = 2 células diploides (2n); Meiosis = 4 células haploides (n).',
    mashalAnalogy: 'Mitosis es fotocopiar un libro entero; meiosis es repartir mitades para combinar con otro.',
    generator: { engine: 'BIOLOGY', templateId: 'BIOLOGIA_MITOSIS_MEIOSIS' }
  },
  {
    id: 'tema-niv-bio-energia',
    campId: 'camp-bio-escolar',
    order: 4,
    title: 'Bioenergética (Fotosíntesis y ATP)',
    subtitle: 'Cómo obtienen energía plantas y animales',
    prerequisiteTopicId: 'tema-niv-bio-mitosis',
    unlockThresholdPct: 70,
    microLessonSummary: 'La fotosíntesis guarda energía solar en glucosa (cloroplasto); la respiración libera ATP (mitocondria).',
    goldenRule: 'Cloroplasto = fotosíntesis; Mitocondria = respiración celular (ATP).',
    mashalAnalogy: 'El ATP es la batería recargable universal de todas las células.',
    generator: { engine: 'BIOLOGY', templateId: 'BIOLOGIA_BIOENERGETICA' }
  },

  // ---- BIOLOGÍA CAMPAMENTO 2: GENÉTICA Y ANATOMÍA HUMANA ----
  {
    id: 'tema-niv-bio-genetica',
    campId: 'camp-bio-genetica-anat',
    order: 1,
    title: 'Genética Básica (Cuadro de Punnett)',
    subtitle: 'Alelos dominantes, recesivos y proporciones',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Un alelo dominante (A) se expresa incluso en heterocigotos (Aa); el recesivo solo en (aa).',
    goldenRule: 'Cruce $Aa \\times Aa$ produce $25\\% AA : 50\\% Aa : 25\\% aa$.',
    mashalAnalogy: 'El cuadro de Punnett es una tabla de multiplicar para predecir rasgos heredados.',
    generator: { engine: 'BIOLOGY', templateId: 'BIOLOGIA_GENETICA_PUNNETT' }
  },
  {
    id: 'tema-niv-bio-adn',
    campId: 'camp-bio-genetica-anat',
    order: 2,
    title: 'ADN y Transcripción a ARN',
    subtitle: 'Bases nitrogenadas (A-T / A-U, C-G)',
    prerequisiteTopicId: 'tema-niv-bio-genetica',
    unlockThresholdPct: 70,
    microLessonSummary: 'En el ARN no existe Timina (T): siempre se reemplaza por Uracilo (U).',
    goldenRule: 'ADN: A↔T, C↔G | ARN: A→U, T→A, C↔G.',
    mashalAnalogy: 'Transcribir ADN a ARN es copiar una receta del libro maestro para llevarla a la cocina (ribosoma).',
    generator: { engine: 'BIOLOGY', templateId: 'BIOLOGIA_ADN_TRANSCRIPCION' }
  },
  {
    id: 'tema-niv-bio-anatomia',
    campId: 'camp-bio-genetica-anat',
    order: 3,
    title: 'Anatomía y Sistemas Humanos',
    subtitle: 'Circulatorio, respiratorio, nervioso y digestivo',
    prerequisiteTopicId: 'tema-niv-bio-adn',
    unlockThresholdPct: 70,
    microLessonSummary: 'Conecta cada órgano clave con su función vital dentro del cuerpo humano.',
    goldenRule: 'Corazón = bombeo; Alvéolos = intercambio gaseoso; Nefrona = filtración renal.',
    mashalAnalogy: 'Tu cuerpo es una red de sistemas coordinados que trabajan 24/7 sin pausa.',
    generator: { engine: 'BIOLOGY', templateId: 'BIOLOGIA_ANATOMIA_FISIOLOGIA' }
  }
];

const PROGRESS_STORAGE_KEY = 'selah_camps_topic_progress_v1';
const ACTIVE_CAMP_STORAGE_KEY = 'selah_active_camp_id_v1';
const memoryTopicProgress = new Map<string, Record<string, SequentialTopicProgress>>();

export class CampsCurriculumService {
  public static getSchools(): ReadonlyArray<CampSchoolInfo> {
    return CAMP_SCHOOLS;
  }

  public static getCampRoutes(schoolId?: CampSchoolId): ReadonlyArray<CampRouteDefinition> {
    if (!schoolId) return DEFAULT_CAMP_ROUTES;
    return DEFAULT_CAMP_ROUTES.filter(c => c.schoolId === schoolId);
  }

  public static getCampById(campId: string): CampRouteDefinition {
    return DEFAULT_CAMP_ROUTES.find(c => c.id === campId) || DEFAULT_CAMP_ROUTES[0];
  }

  public static getActiveCampId(): string {
    try {
      const saved = localStorage.getItem(scopedUserKey(ACTIVE_CAMP_STORAGE_KEY));
      if (saved && DEFAULT_CAMP_ROUTES.some(c => c.id === saved)) {
        return saved;
      }
    } catch {
      // fallback
    }
    return DEFAULT_CAMP_ROUTES[0].id;
  }

  public static setActiveCampId(campId: string): void {
    try {
      localStorage.setItem(scopedUserKey(ACTIVE_CAMP_STORAGE_KEY), campId);
    } catch {
      // ignore
    }
  }

  private static getProgressMap(): Record<string, SequentialTopicProgress> {
    const key = scopedUserKey(PROGRESS_STORAGE_KEY);
    const mem = memoryTopicProgress.get(key);
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, SequentialTopicProgress>;
        memoryTopicProgress.set(key, parsed);
        return parsed;
      }
    } catch {
      // fallback
    }
    return mem ? { ...mem } : {};
  }

  public static getSequentialNodesForCamp(campId: string): ReadonlyArray<ResolvedCampTopicNode> {
    const defs = CAMP_TOPICS_CATALOG.filter(t => t.campId === campId).sort(
      (a, b) => a.order - b.order
    );
    const progressMap = this.getProgressMap();

    return defs.map(def => {
      const saved = progressMap[def.id];
      if (saved && saved.status === 'DOMINADO') {
        return {
          ...def,
          status: 'DOMINADO',
          bestScorePct: saved.bestScorePct,
          attempts: saved.attempts,
          unlockedBySufficiency: saved.unlockedBySufficiency
        };
      }

      const prereqDone =
        !def.prerequisiteTopicId ||
        progressMap[def.prerequisiteTopicId]?.status === 'DOMINADO';

      const status: SequentialTopicStatus = prereqDone
        ? saved && saved.attempts > 0
          ? 'EN_PROGRESO'
          : 'DISPONIBLE'
        : 'BLOQUEADO';

      return {
        ...def,
        status,
        bestScorePct: saved?.bestScorePct || 0,
        attempts: saved?.attempts || 0,
        unlockedBySufficiency: Boolean(saved?.unlockedBySufficiency)
      };
    });
  }

  public static getCampCompletionStats(campId: string): {
    readonly masteredCount: number;
    readonly totalCount: number;
    readonly percent: number;
  } {
    const nodes = this.getSequentialNodesForCamp(campId);
    const masteredCount = nodes.filter(n => n.status === 'DOMINADO').length;
    const totalCount = nodes.length;
    const percent = totalCount > 0 ? Math.round((masteredCount / totalCount) * 100) : 0;
    return { masteredCount, totalCount, percent };
  }

  public static async recordTopicAttempt(
    topicId: string,
    scorePct: number,
    options?: { readonly isSufficiencyBypass?: boolean; readonly unlockThresholdPct?: number }
  ): Promise<{ readonly mastered: boolean; readonly savedToCloud: boolean }> {
    const isBypass = Boolean(options?.isSufficiencyBypass);
    const threshold = isBypass ? 80 : options?.unlockThresholdPct || 70;
    const map = this.getProgressMap();
    const prev = map[topicId];
    const bestScorePct = Math.max(prev?.bestScorePct || 0, Math.round(scorePct));
    const mastered = prev?.status === 'DOMINADO' || scorePct >= threshold;

    const updated: SequentialTopicProgress = {
      topicId,
      status: mastered ? 'DOMINADO' : 'EN_PROGRESO',
      bestScorePct,
      unlockedBySufficiency: Boolean(prev?.unlockedBySufficiency || (isBypass && mastered)),
      attempts: (prev?.attempts || 0) + 1,
      updatedAtIso: new Date().toISOString()
    };

    const nextMap = { ...map, [topicId]: updated };
    const key = scopedUserKey(PROGRESS_STORAGE_KEY);
    memoryTopicProgress.set(key, nextMap);
    try {
      localStorage.setItem(key, JSON.stringify(nextMap));
    } catch {
      // fallback memoria
    }

    const cloudUserId = getActiveCloudUserId();
    if (!cloudUserId || !supabaseWrapper.hasActiveConnection()) {
      return { mastered, savedToCloud: false };
    }
    const client = supabaseWrapper.getClient();
    if (!client) return { mastered, savedToCloud: false };

    try {
      const { error } = await client.from('progreso_temas_usuario').upsert(
        {
          usuario_id: cloudUserId,
          tema_id: topicId,
          estado: updated.status,
          mejor_puntaje_pct: updated.bestScorePct,
          desbloqueado_por_suficiencia: updated.unlockedBySufficiency,
          intentos: updated.attempts,
          fecha_actualizacion: updated.updatedAtIso
        },
        { onConflict: 'usuario_id,tema_id' }
      );
      return { mastered, savedToCloud: !error };
    } catch {
      return { mastered, savedToCloud: false };
    }
  }

  public static async hydrateTopicProgressFromDb(): Promise<void> {
    const cloudUserId = getActiveCloudUserId();
    if (!cloudUserId || !supabaseWrapper.hasActiveConnection()) return;
    const client = supabaseWrapper.getClient();
    if (!client) return;

    try {
      const { data, error } = await client
        .from('progreso_temas_usuario')
        .select('tema_id, estado, mejor_puntaje_pct, desbloqueado_por_suficiencia, intentos, fecha_actualizacion')
        .eq('usuario_id', cloudUserId);

      if (error || !Array.isArray(data) || data.length === 0) return;

      const merged = { ...this.getProgressMap() };
      for (const row of data) {
        const tid = String(row.tema_id || '');
        if (!tid) continue;
        const local = merged[tid];
        const dbStatus = String(row.estado || 'EN_PROGRESO') as SequentialTopicStatus;
        merged[tid] = {
          topicId: tid,
          status: local?.status === 'DOMINADO' || dbStatus === 'DOMINADO' ? 'DOMINADO' : dbStatus,
          bestScorePct: Math.max(local?.bestScorePct || 0, Number(row.mejor_puntaje_pct) || 0),
          unlockedBySufficiency: Boolean(local?.unlockedBySufficiency || row.desbloqueado_por_suficiencia),
          attempts: Math.max(local?.attempts || 0, Number(row.intentos) || 0),
          updatedAtIso: String(row.fecha_actualizacion || new Date().toISOString())
        };
      }
      const key = scopedUserKey(PROGRESS_STORAGE_KEY);
      memoryTopicProgress.set(key, merged);
      try {
        localStorage.setItem(key, JSON.stringify(merged));
      } catch {
        // ignore
      }
    } catch {
      // ignore if table 09 not migrated yet
    }
  }

  /**
   * Genera ejercicios en vivo ($0 tokens IA) para el tema seleccionado en el Campamento.
   */
  public static generatePracticeQuestions(
    topic: CampTopicDefinition,
    count: number = 5
  ): ReadonlyArray<CampPracticeQuestion> {
    const gen = topic.generator;
    if (gen.engine === 'MATH') {
      return MathLevelingGeneratorService.generateBatch({
        subjectId: 'mat',
        templateIds: [gen.templateId],
        difficultyMode: 'MIXTO',
        count
      }).map(q => ({
        id: q.id,
        questionLatex: q.questionLatex,
        diagramImageUrl: q.diagramImageUrl,
        options: q.options.map(o => ({
          id: o.id,
          label: o.label,
          textLatex: o.textLatex,
          isCorrect: o.isCorrect,
          explanationLatex: o.explanationLatex
        })),
        stepByStepSolution: q.stepByStepSolution,
        goldenRule: q.goldenRule,
        lifelineHint: q.lifelineHint
      }));
    }
    if (gen.engine === 'PHYSICS') {
      return PhysicsLevelingGeneratorService.generateBatch({
        subjectId: 'fis',
        templates: [gen.templateId],
        difficultyMode: 'MIXTO',
        count
      }).map(q => ({
        id: q.id,
        questionLatex: q.questionLatex,
        diagramImageUrl: q.diagramImageUrl,
        options: q.options.map(o => ({
          id: o.id,
          label: o.label,
          textLatex: o.textLatex,
          isCorrect: o.isCorrect,
          explanationLatex: o.explanationLatex
        })),
        stepByStepSolution: q.stepByStepSolution,
        goldenRule: q.goldenRule,
        lifelineHint: q.lifelineHint
      }));
    }
    if (gen.engine === 'CHEMISTRY') {
      return ChemistryLevelingGeneratorService.generateBatch({
        subjectId: 'qui',
        templates: [gen.templateId],
        difficultyMode: 'MIXTO',
        count
      }).map(q => ({
        id: q.id,
        questionLatex: q.questionLatex,
        diagramImageUrl: q.diagramImageUrl,
        options: q.options.map(o => ({
          id: o.id,
          label: o.label,
          textLatex: o.textLatex,
          isCorrect: o.isCorrect,
          explanationLatex: o.explanationLatex
        })),
        stepByStepSolution: q.stepByStepSolution,
        goldenRule: q.goldenRule,
        lifelineHint: q.lifelineHint
      }));
    }
    return BiologyLevelingGeneratorService.generateBatch({
      subjectId: 'bio',
      templates: [gen.templateId],
      difficultyMode: 'MIXTO',
      count
    }).map(q => ({
      id: q.id,
      questionLatex: q.questionLatex,
      diagramImageUrl: q.diagramImageUrl,
      options: q.options.map(o => ({
        id: o.id,
        label: o.label,
        textLatex: o.textLatex,
        isCorrect: o.isCorrect,
        explanationLatex: o.explanationLatex
      })),
      stepByStepSolution: q.stepByStepSolution,
      goldenRule: q.goldenRule,
      lifelineHint: q.lifelineHint
    }));
  }
}
