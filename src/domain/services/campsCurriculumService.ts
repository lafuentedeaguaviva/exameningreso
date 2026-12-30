import {
  CampRouteDefinition,
  CampSchoolId,
  SequentialTopicProgress,
  SequentialTopicStatus
} from '../../types/camps';
import {
  CampGameLabConfig,
  getGameLabBlueprintsForCamp
} from './campGameLabCatalog';
import { getActiveCloudUserId, scopedUserKey } from './userSessionScope';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import {
  MathLevelingGeneratorService,
  MathLevelingTemplateId
} from './mathLevelingGeneratorService';
import {
  MathAppliedCampGeneratorService,
  MathAppliedTemplateId
} from './mathAppliedCampGeneratorService';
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
import {
  LanguageLevelingGeneratorService,
  LanguageLevelingTemplateId
} from './languageLevelingGeneratorService';
import {
  EnglishLevelingGeneratorService,
  EnglishLevelingTemplateId
} from './englishLevelingGeneratorService';
import {
  HebrewLevelingGeneratorService,
  HebrewLevelingTemplateId
} from './hebrewLevelingGeneratorService';
import { ParashaLevelingGeneratorService } from './parashaLevelingGeneratorService';
import { ALL_54_PARASHOT, ParashaEntry, TorahBookId } from '../../data/parashaCycleData';

export interface CampSchoolInfo {
  readonly id: CampSchoolId;
  readonly name: string;
  readonly tagline: string;
  readonly emoji: string;
  readonly accentClass: string;
}

export const SHOW_PARASHA_SCHOOL = false;

export const CAMP_SCHOOLS: ReadonlyArray<CampSchoolInfo> = [
  {
    id: 'ESC_MATEMATICAS',
    name: 'Escuela de Matemáticas',
    tagline: 'Aritmética, Decimales, Unidades, Regla de Tres, Álgebra, Geometría y Trigonometría',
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
  },
  {
    id: 'ESC_LENGUAJE',
    name: 'Escuela de Lenguaje y Ortografía',
    tagline: 'Tildación, Homófonos, Conectores y Razonamiento Verbal',
    emoji: '✍️',
    accentClass: 'from-blue-500 to-indigo-500'
  },
  {
    id: 'ESC_IDIOMAS',
    name: 'Escuela de Idiomas (Inglés 🔊)',
    tagline: 'Inglés CEFR A1–B1 desde cero con pronunciación nativa',
    emoji: '🌎',
    accentClass: 'from-sky-500 to-cyan-500'
  },
  {
    id: 'ESC_HEBREO',
    name: 'Escuela de Hebreo 🔊',
    tagline: 'Alef-Bet, Niqqud, Lectura y Hebreo Bíblico/Moderno',
    emoji: '✍️',
    accentClass: 'from-indigo-500 to-violet-600'
  },
  {
    id: 'ESC_PARASHA',
    name: 'Escuela de Parashá (54 Porciones)',
    tagline: 'Torá (7 Aliyot), Haftará y Brit Hadashá de Bereshit a Devarim',
    emoji: '📜',
    accentClass: 'from-amber-600 to-yellow-500'
  }
];

export const DEFAULT_CAMP_ROUTES: ReadonlyArray<CampRouteDefinition> = [
  {
    id: 'camp-mat-basicas',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_basicas',
    name: '1. Suma y Resta',
    description: 'Sumas con llevadas, restas prestándose, restas con ceros (Truco Ninja −1) y problemas reales.',
    suggestedGrade: '4° a 5° Prim.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'PlusCircle',
    colorHex: '#10B981',
    visualOrder: 1
  },
  {
    id: 'camp-mat-mult-div',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_basicas',
    name: '2. Multiplicación y División',
    description: 'Multiplicación de 1 y 2 cifras, división exacta/residuo, divisor de 2 cifras y problemas de 4 operaciones.',
    suggestedGrade: '4° a 6° Prim.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Divide',
    colorHex: '#059669',
    visualOrder: 2
  },
  {
    id: 'camp-mat-fracciones',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_aritmetica',
    name: '3. Fracciones desde Cero',
    description: 'Mixtas, equivalentes, homogéneas, MCM en heterogéneas, multiplicación y división de fracciones.',
    suggestedGrade: '5° Prim. a 1° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'PieChart',
    colorHex: '#14B8A6',
    visualOrder: 3
  },
  {
    id: 'camp-mat-decimales',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_decimales',
    name: '4. Decimales sin Errores',
    description: 'Valor posicional 10×10, comparación/redondeo, suma/resta alineando la coma, multiplicación y división.',
    suggestedGrade: '5° Prim. a 1° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Hash',
    colorHex: '#F97316',
    visualOrder: 4
  },
  {
    id: 'camp-mat-porcentajes',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_decimales',
    name: '5. Porcentajes y Vida Real',
    description: 'Fracción ↔ Decimal ↔ %, atajos mentales, descuentos/IVA y variación porcentual.',
    suggestedGrade: '6° Prim. a 2° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Percent',
    colorHex: '#FB923C',
    visualOrder: 5
  },
  {
    id: 'camp-mat-unidades',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_unidades',
    name: '6. Sistemas de Unidades',
    description: 'Escalera métrica (km–mm), masa, litros, tiempo, áreas/volúmenes y velocidad (km/h ↔ m/s).',
    suggestedGrade: '6° Prim. a 3° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Ruler',
    colorHex: '#EAB308',
    visualOrder: 6
  },
  {
    id: 'camp-mat-regla-tres',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_regla_tres',
    name: '7. Regla de Tres y Proporcionalidad',
    description: 'Razones, regla de tres directa, inversa, compuesta, repartos proporcionales y escalas.',
    suggestedGrade: '1° a 3° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Scale',
    colorHex: '#D97706',
    visualOrder: 7
  },
  {
    id: 'camp-mat-aritmetica',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_aritmetica',
    name: '8. Aritmética de Secundaria',
    description: 'Enteros y signos, PEMDAS, primos/divisibilidad, MCM/MCD, potencias/raíces y notación científica.',
    suggestedGrade: '1° a 2° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Calculator',
    colorHex: '#F59E0B',
    visualOrder: 8
  },
  {
    id: 'camp-mat-algebra',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_algebra',
    name: '9. Álgebra Básica y Polinomios',
    description: 'Términos semejantes, valor numérico, leyes de exponentes y multiplicación/división de monomios.',
    suggestedGrade: '2° a 3° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Variable',
    colorHex: '#EA580C',
    visualOrder: 9
  },
  {
    id: 'camp-mat-factorizacion',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_algebra',
    name: '10. Productos Notables y Factorización I (Casos I–IV)',
    description: 'Factor común, agrupación, binomio al cuadrado, trinomio cuadrado perfecto y diferencia de cuadrados.',
    suggestedGrade: '2° a 4° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Grid',
    colorHex: '#C2410C',
    visualOrder: 10
  },
  {
    id: 'camp-mat-factorizacion-2',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_algebra',
    name: '11. Factorización II: Trinomios, Cubos y Ruffini',
    description: 'Trinomio x²+bx+c, Aspa Simple, suma y diferencia de cubos y Regla de Ruffini paso a paso.',
    suggestedGrade: '3° a 5° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Layers',
    colorHex: '#B45309',
    visualOrder: 11
  },
  {
    id: 'camp-mat-ecuaciones',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_algebra',
    name: '12. Ecuaciones (1° y 2° Grado)',
    description: 'Ecuaciones lineales, con paréntesis, con fracciones, planteo/inecuaciones y cuadráticas.',
    suggestedGrade: '2° a 5° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Equal',
    colorHex: '#9A3412',
    visualOrder: 12
  },
  {
    id: 'camp-mat-sistemas',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_algebra',
    name: '13. Sistemas de Ecuaciones 2×2',
    description: 'Métodos de Sustitución, Igualación, Reducción y problemas reales con dos incógnitas.',
    suggestedGrade: '3° a 5° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Layers',
    colorHex: '#7C2D12',
    visualOrder: 13
  },
  {
    id: 'camp-mat-geometria',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_geometria',
    name: '14. Geometría Plana',
    description: 'Ángulos, triángulos, cuadriláteros/polígonos, Teorema de Pitágoras y circunferencia.',
    suggestedGrade: '2° a 5° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Shapes',
    colorHex: '#D97706',
    visualOrder: 14
  },
  {
    id: 'camp-mat-geo-espacio',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_geometria',
    name: '15. Geometría del Espacio (3D)',
    description: 'Cubos, prismas, cilindros, conos/pirámides (1/3), esferas y área superficial total.',
    suggestedGrade: '3° a 6° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Box',
    colorHex: '#B45309',
    visualOrder: 15
  },
  {
    id: 'camp-mat-estadistica',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_razonamiento',
    name: '16. Estadística y Probabilidad',
    description: 'Media, mediana, moda, probabilidad clásica, tablas de frecuencia (%) y rango.',
    suggestedGrade: '2° a 5° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'BarChart3',
    colorHex: '#0EA5E9',
    visualOrder: 16
  },
  {
    id: 'camp-mat-trigonometria',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_trigonometria',
    name: '17. Trigonometría 1: Fundamentos',
    description: 'Grados y radianes, SOHCAHTOA, ángulos notables (30°/45°/60°) y signos por cuadrantes.',
    suggestedGrade: '4° a 5° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Triangle',
    colorHex: '#92400E',
    visualOrder: 17
  },
  {
    id: 'camp-mat-trig-2',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_trigonometria',
    name: '18. Trigonometría 2: Identidades y Leyes',
    description: 'Identidad pitagórica, Ley de Senos, Ley de Cosenos y problemas de alturas y elevación.',
    suggestedGrade: '5° a 6° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Compass',
    colorHex: '#78350F',
    visualOrder: 18
  },
  {
    id: 'camp-mat-funciones-log',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_funciones',
    name: '19. Funciones: Dominio, Recta, Parábola y Exponencial',
    description: 'Evaluación y dominio, función lineal (y=mx+b), parábola/vértice y función exponencial.',
    suggestedGrade: '5° a 6° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'TrendingUp',
    colorHex: '#6366F1',
    visualOrder: 19
  },
  {
    id: 'camp-mat-logaritmos',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_funciones',
    name: '20. Logaritmos y Ecuaciones Logarítmicas',
    description: 'Definición de logaritmo, propiedades (producto/cociente/potencia), cambio de base y ecuaciones.',
    suggestedGrade: '5° a 6° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Calculator',
    colorHex: '#4F46E5',
    visualOrder: 20
  },
  {
    id: 'camp-mat-finanzas',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_razonamiento',
    name: '21. Educación Financiera Escolar',
    description: 'Presupuesto y ahorro semanal (Bs.), comparar ofertas por precio unitario e interés simple.',
    suggestedGrade: '5° Prim. a 3° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Wallet',
    colorHex: '#10B981',
    visualOrder: 21
  },
  // ---- ESCUELA DE FÍSICA (14 Campamentos progresivos sin saltos · 50 temas) ----
  {
    id: 'camp-fis-magnitudes',
    schoolId: 'ESC_FISICA',
    subjectId: 'fis_magnitudes',
    name: '1. Medidas de Longitud y Tiempo',
    description: 'Paso a paso: km a m, metros a cm/mm, minutos a segundos y horas a segundos.',
    suggestedGrade: '1° a 2° Sec.',
    durationWeeks: 2,
    isSequential: true,
    icon: 'Ruler',
    colorHex: '#A78BFA',
    visualOrder: 5
  },
  {
    id: 'camp-fis-masa-volumen',
    schoolId: 'ESC_FISICA',
    subjectId: 'fis_magnitudes',
    name: '2. Medidas de Masa y Volumen',
    description: 'Uno por uno: kg a gramos, toneladas, Litros a mililitros y metros cúbicos (m³).',
    suggestedGrade: '1° a 2° Sec.',
    durationWeeks: 2,
    isSequential: true,
    icon: 'Beaker',
    colorHex: '#9333EA',
    visualOrder: 6
  },
  {
    id: 'camp-fis-despejes-notacion',
    schoolId: 'ESC_FISICA',
    subjectId: 'fis_magnitudes',
    name: '3. Masa vs. Peso, Notación y Despejes',
    description: 'Diferencia entre kg y Newtons, potencias de 10 positivas, negativas y despejes.',
    suggestedGrade: '2° a 3° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Scale',
    colorHex: '#8B5CF6',
    visualOrder: 7
  },
  {
    id: 'camp-fis-vectores',
    schoolId: 'ESC_FISICA',
    subjectId: 'fis_magnitudes',
    name: '4. Vectores desde Cero: Flechas y Pitágoras',
    description: 'Escalares vs. vectores 1D, Pitágoras 2D, descomposición Fx/Fy y suma por componentes.',
    suggestedGrade: '3° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Compass',
    colorHex: '#7C3AED',
    visualOrder: 9
  },
  {
    id: 'camp-fis-cinematica',
    schoolId: 'ESC_FISICA',
    subjectId: 'fis_cinematica',
    name: '5. Cinemática I: MRU (Velocidad Constante)',
    description: 'Distancia vs. desplazamiento, hallar distancia, hallar velocidad/tiempo y factor 3.6.',
    suggestedGrade: '3° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Gauge',
    colorHex: '#6D28D9',
    visualOrder: 11
  },
  {
    id: 'camp-fis-mruv',
    schoolId: 'ESC_FISICA',
    subjectId: 'fis_cinematica',
    name: '6. Cinemática II: MRUV y Aceleración',
    description: 'Qué es acelerar, velocidad final, distancia acelerada (½at²) y frenado.',
    suggestedGrade: '3° a 4° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'FastForward',
    colorHex: '#5B21B6',
    visualOrder: 13
  },
  {
    id: 'camp-fis-parabolico',
    schoolId: 'ESC_FISICA',
    subjectId: 'fis_cinematica',
    name: '7. Cinemática III: Caída Libre y Tiro Vertical',
    description: 'Gravedad g = 10 m/s², tiempo de subida, tiempo de vuelo y altura máxima.',
    suggestedGrade: '4° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'ArrowDownUp',
    colorHex: '#4C1D95',
    visualOrder: 15
  },
  {
    id: 'camp-fis-tiro-parabolico',
    schoolId: 'ESC_FISICA',
    subjectId: 'fis_cinematica',
    name: '8. Cinemática IV: Movimiento Parabólico',
    description: 'Tiro horizontal desde mesas/aviones y tiro oblicuo con ángulo (vx y vy).',
    suggestedGrade: '4° Sec.',
    durationWeeks: 2,
    isSequential: true,
    icon: 'Target',
    colorHex: '#4338CA',
    visualOrder: 17
  },
  {
    id: 'camp-fis-dinamica',
    schoolId: 'ESC_FISICA',
    subjectId: 'fis_dinamica',
    name: '9. Estática, Leyes de Newton y Plano Inclinado',
    description: 'Equilibrio (ΣF = 0), 2da Ley de Newton (F = m·a), fricción y descomposición en rampas.',
    suggestedGrade: '4° a 5° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Zap',
    colorHex: '#6366F1',
    visualOrder: 20
  },
  {
    id: 'camp-fis-energia',
    schoolId: 'ESC_FISICA',
    subjectId: 'fis_dinamica',
    name: '10. Trabajo, Potencia y Energía Mecánica',
    description: 'Trabajo (J), Potencia (W) por separado, Ec/Ep y Conservación de la Energía.',
    suggestedGrade: '4° a 5° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'BatteryCharging',
    colorHex: '#3B82F6',
    visualOrder: 22
  },
  {
    id: 'camp-fis-fluidos-termo',
    schoolId: 'ESC_FISICA',
    subjectId: 'fis_fluidos_termo',
    name: '11. Fluidos: Densidad, Presión y Pascal',
    description: 'Densidad (ρ = m/V), presión en sólidos, hidrostática (P = ρgh), Pascal y Arquímedes.',
    suggestedGrade: '5° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Droplets',
    colorHex: '#0284C7',
    visualOrder: 25
  },
  {
    id: 'camp-fis-termodinamica',
    schoolId: 'ESC_FISICA',
    subjectId: 'fis_fluidos_termo',
    name: '12. Calor, Temperatura y Gases Ideales',
    description: 'Escalas °C ↔ Kelvin, calor sensible (Q = m·c·ΔT) y Leyes de Boyle y Charles.',
    suggestedGrade: '5° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Flame',
    colorHex: '#EA580C',
    visualOrder: 27
  },
  {
    id: 'camp-fis-fluidos-elec',
    schoolId: 'ESC_FISICA',
    subjectId: 'fis_electricidad_optica',
    name: '13. Electricidad y Circuitos en Casa',
    description: 'Ley de Coulomb, Ley de Ohm (V = IR), circuitos serie/paralelo y consumo eléctrico en Bs.',
    suggestedGrade: '5° a 6° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Lightbulb',
    colorHex: '#D97706',
    visualOrder: 30
  },
  {
    id: 'camp-fis-ondas-optica',
    schoolId: 'ESC_FISICA',
    subjectId: 'fis_electricidad_optica',
    name: '14. Ondas, Sonido y Óptica Geométrica',
    description: 'Velocidad de onda (v = λ·f), sonido y Ley de Reflexión en espejos planos.',
    suggestedGrade: '6° Sec.',
    durationWeeks: 2,
    isSequential: true,
    icon: 'Waves',
    colorHex: '#0D9488',
    visualOrder: 32
  },

  // ---- ESCUELA DE QUÍMICA (12 Campamentos progresivos sin saltos · 42 temas) ----
  {
    id: 'camp-qui-atomo',
    schoolId: 'ESC_QUIMICA',
    subjectId: 'qui_atomo_enlaces',
    name: '1. Materia, Mezclas y Cambios de Estado',
    description: 'Sustancias puras vs. mezclas, estados de la materia y cambios físicos vs. químicos.',
    suggestedGrade: '1° a 2° Sec.',
    durationWeeks: 2,
    isSequential: true,
    icon: 'FlaskConical',
    colorHex: '#06B6D4',
    visualOrder: 5
  },
  {
    id: 'camp-qui-estructura-tabla',
    schoolId: 'ESC_QUIMICA',
    subjectId: 'qui_atomo_enlaces',
    name: '2. El Átomo, Tabla Periódica y Enlaces',
    description: 'Protones/neutrones (Z, A), grupos/periodos, regla del octeto y enlaces iónico/covalente.',
    suggestedGrade: '2° a 3° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Atom',
    colorHex: '#0891B2',
    visualOrder: 7
  },
  {
    id: 'camp-qui-inorganica',
    schoolId: 'ESC_QUIMICA',
    subjectId: 'qui_nomenclatura',
    name: '3. Nomenclatura I: Valencias, Óxidos y Bases',
    description: 'Regla del cero, Óxidos Básicos (Metal+O), Anhídridos (No Metal+O) e Hidróxidos (−OH).',
    suggestedGrade: '3° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'TestTube2',
    colorHex: '#0E7490',
    visualOrder: 10
  },
  {
    id: 'camp-qui-acidos-sales',
    schoolId: 'ESC_QUIMICA',
    subjectId: 'qui_nomenclatura',
    name: '4. Nomenclatura II: Ácidos Hidrácidos, Oxácidos y Sales',
    description: 'Ácidos sin oxígeno (HCl), ácidos con oxígeno (H₂SO₄) y sales binarias/oxisales.',
    suggestedGrade: '3° a 4° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'FlaskRound',
    colorHex: '#155E75',
    visualOrder: 12
  },
  {
    id: 'camp-qui-reacciones',
    schoolId: 'ESC_QUIMICA',
    subjectId: 'qui_nomenclatura',
    name: '5. Reacciones y Balanceo Químico',
    description: 'Tipos de reacciones, balanceo por tanteo y conservación de la masa (Lavoisier).',
    suggestedGrade: '3° a 4° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Sparkles',
    colorHex: '#164E63',
    visualOrder: 14
  },
  {
    id: 'camp-qui-estequiometria',
    schoolId: 'ESC_QUIMICA',
    subjectId: 'qui_estequiometria',
    name: '6. Estequiometría I: Masa Molar, Moles y Avogadro',
    description: 'Masa molar (g/mol), gramos → moles, moles → gramos y número de Avogadro.',
    suggestedGrade: '4° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Scale',
    colorHex: '#0284C7',
    visualOrder: 16
  },
  {
    id: 'camp-qui-estequiometria-reacciones',
    schoolId: 'ESC_QUIMICA',
    subjectId: 'qui_estequiometria',
    name: '7. Estequiometría II: Mol–Mol, Masa–Masa y Limitante',
    description: 'Proporción mol–mol, cálculos gramo–gramo paso a paso y reactivo limitante.',
    suggestedGrade: '4° a 5° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Calculator',
    colorHex: '#0369A1',
    visualOrder: 18
  },
  {
    id: 'camp-qui-soluciones',
    schoolId: 'ESC_QUIMICA',
    subjectId: 'qui_estequiometria',
    name: '8. Soluciones, Porcentaje y Molaridad',
    description: 'Soluto y solvente (% m/m), concentración molar (M = n/V) y diluciones (C₁V₁ = C₂V₂).',
    suggestedGrade: '4° a 5° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Droplet',
    colorHex: '#075985',
    visualOrder: 20
  },
  {
    id: 'camp-qui-gases-ph',
    schoolId: 'ESC_QUIMICA',
    subjectId: 'qui_gases_ph',
    name: '9. Leyes de los Gases Ideales',
    description: 'Ley de Boyle (P–V), Ley de Charles (V–T en Kelvin) y ecuación PV = nRT.',
    suggestedGrade: '5° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Wind',
    colorHex: '#2563EB',
    visualOrder: 22
  },
  {
    id: 'camp-qui-acidos-ph',
    schoolId: 'ESC_QUIMICA',
    subjectId: 'qui_gases_ph',
    name: '10. Ácidos, Bases, pH y Neutralización',
    description: 'Escala de pH (0–14), relación pH + pOH = 14 y neutralización Ácido + Base → Sal + Agua.',
    suggestedGrade: '5° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Flame',
    colorHex: '#1D4ED8',
    visualOrder: 25
  },
  {
    id: 'camp-qui-organica-fisico',
    schoolId: 'ESC_QUIMICA',
    subjectId: 'qui_organica',
    name: '11. Química Orgánica: Carbono e Hidrocarburos',
    description: 'Tetravalencia y prefijos IUPAC, alcanos, alquenos/alquinos y fórmulas semidesarrolladas.',
    suggestedGrade: '5° a 6° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Hexagon',
    colorHex: '#0D9488',
    visualOrder: 28
  },
  {
    id: 'camp-qui-grupos-bio',
    schoolId: 'ESC_QUIMICA',
    subjectId: 'qui_organica',
    name: '12. Grupos Funcionales y Biomoléculas',
    description: 'Alcoholes (−OH), aldehídos/cetonas, ácidos carboxílicos (−COOH) y biomoléculas.',
    suggestedGrade: '6° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Dna',
    colorHex: '#0F766E',
    visualOrder: 30
  },

  // ---- ESCUELA DE BIOLOGÍA Y VIDA (8 Campamentos · 30 temas) ----
  {
    id: 'camp-bio-ecologia',
    schoolId: 'ESC_LECTURA_VIDA',
    subjectId: 'bio_ecologia',
    name: '1. Ecología, Taxonomía y Evolución',
    description: 'Niveles de organización biológica, cadenas tróficas, los 5 reinos y Selección Natural (Darwin).',
    suggestedGrade: '1° a 3° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Leaf',
    colorHex: '#34D399',
    visualOrder: 5
  },
  {
    id: 'camp-bio-escolar',
    schoolId: 'ESC_LECTURA_VIDA',
    subjectId: 'bio_celular',
    name: '2. Biología Celular, Membrana y Bioenergética',
    description: 'Célula procariota vs. eucariota, organelos, membrana/transporte y fotosíntesis/ATP.',
    suggestedGrade: '2° a 4° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Microscope',
    colorHex: '#10B981',
    visualOrder: 10
  },
  {
    id: 'camp-bio-reproduccion',
    schoolId: 'ESC_LECTURA_VIDA',
    subjectId: 'bio_celular',
    name: '3. División Celular y Reproducción',
    description: 'Mitosis, meiosis (gametos 2n → n) y reproducción asexual vs. sexual.',
    suggestedGrade: '3° a 4° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Sparkles',
    colorHex: '#0D9488',
    visualOrder: 15
  },
  {
    id: 'camp-bio-genetica-anat',
    schoolId: 'ESC_LECTURA_VIDA',
    subjectId: 'bio_genetica',
    name: '4. Genética y Biología Molecular',
    description: 'ADN, genes y cromosomas (2n/n), transcripción a ARN, Cuadro de Punnett y herencia ABO/sexual.',
    suggestedGrade: '4° a 5° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Dna',
    colorHex: '#059669',
    visualOrder: 20
  },
  {
    id: 'camp-bio-anatomia',
    schoolId: 'ESC_LECTURA_VIDA',
    subjectId: 'bio_anatomia',
    name: '5. Anatomía I: Huesos, Circulación y Digestión',
    description: 'Osteología (huesos), sistemas circulatorio/respiratorio y digestivo/excretor (nefrona).',
    suggestedGrade: '5° a 6° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Activity',
    colorHex: '#047857',
    visualOrder: 25
  },
  {
    id: 'camp-bio-sistemas-control',
    schoolId: 'ESC_LECTURA_VIDA',
    subjectId: 'bio_anatomia',
    name: '6. Anatomía II: Control Nervioso, Endocrino e Inmune',
    description: 'Neurona y sinapsis, hormonas y glándulas, y defensas del sistema inmunológico.',
    suggestedGrade: '5° a 6° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Shield',
    colorHex: '#065F46',
    visualOrder: 30
  },
  {
    id: 'camp-bio-botanica-micro',
    schoolId: 'ESC_LECTURA_VIDA',
    subjectId: 'bio_ecologia',
    name: '7. Botánica, Hongos y Microbiología (Virus vs. Bacterias)',
    description: 'Xilema y floema, flor y polinización, reino Fungi/Protistas y virus vs. bacterias.',
    suggestedGrade: '3° a 5° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Leaf',
    colorHex: '#15803D',
    visualOrder: 35
  },
  {
    id: 'camp-bio-bioquimica-salud',
    schoolId: 'ESC_LECTURA_VIDA',
    subjectId: 'bio_genetica',
    name: '8. Bioquímica, Biotecnología y Salud Pública',
    description: 'Biomoléculas y enzimas, ciclo celular y traducción, PCR/CRISPR y vectores de salud.',
    suggestedGrade: '5° a 6° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Dna',
    colorHex: '#047857',
    visualOrder: 40
  },

  // ---- ESCUELA DE LENGUAJE Y ORTOGRAFÍA (8 Campamentos · 34 temas) ----
  {
    id: 'camp-leng-ortografia',
    schoolId: 'ESC_LENGUAJE',
    subjectId: 'leng_ortografia',
    name: '1. Sílabas, Tildación y Diacrítica',
    description: 'Diptongo/hiato, agudas/graves/esdrújulas, tildación especial (monosílabos, -mente) y tilde diacrítica.',
    suggestedGrade: '1° a 4° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'PenTool',
    colorHex: '#3B82F6',
    visualOrder: 10
  },
  {
    id: 'camp-leng-grafemas-puntuacion',
    schoolId: 'ESC_LENGUAJE',
    subjectId: 'leng_ortografia',
    name: '2. Ortografía de Letras y Homófonos',
    description: 'Reglas B/V, C/S/Z/X, G/J/H/R/RR/LL/Y, homófonos trampa y palabras juntas o separadas (porque/sino).',
    suggestedGrade: '2° a 4° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Edit3',
    colorHex: '#0EA5E9',
    visualOrder: 15
  },
  {
    id: 'camp-leng-puntuacion-estilo',
    schoolId: 'ESC_LENGUAJE',
    subjectId: 'leng_ortografia',
    name: '3. Puntuación, Mayúsculas y Abreviaturas',
    description: 'Coma/punto/punto y coma, dos puntos/comillas/raya, mayúsculas vs. minúsculas, siglas y números.',
    suggestedGrade: '2° a 5° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Feather',
    colorHex: '#0284C7',
    visualOrder: 20
  },
  {
    id: 'camp-leng-gramatica',
    schoolId: 'ESC_LENGUAJE',
    subjectId: 'leng_razonamiento_verbal',
    name: '4. Gramática I: Sustantivo, Adjetivo y Pronombre',
    description: 'Sustantivo y artículo, adjetivo calificativo y grados, determinantes y pronombres personales/posesivos/relativos.',
    suggestedGrade: '2° a 5° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'BookOpen',
    colorHex: '#1D4ED8',
    visualOrder: 25
  },
  {
    id: 'camp-leng-verbos',
    schoolId: 'ESC_LENGUAJE',
    subjectId: 'leng_razonamiento_verbal',
    name: '5. Gramática II: El Verbo, Adverbio y Nexos',
    description: 'Tiempos verbales, modos (Indicativo/Subjuntivo/Imperativo), verboides, adverbios invariables, preposiciones y conjunciones.',
    suggestedGrade: '2° a 5° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Zap',
    colorHex: '#3730A3',
    visualOrder: 30
  },
  {
    id: 'camp-leng-sintaxis-base',
    schoolId: 'ESC_LENGUAJE',
    subjectId: 'leng_razonamiento_verbal',
    name: '6. Gramática III: Concordancia y Oración Simple',
    description: 'Concordancia nominal/verbal, sujeto (expreso/tácito/compuesto), predicado nominal vs. verbal, voz pasiva y OD/OI/CC.',
    suggestedGrade: '3° a 6° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Target',
    colorHex: '#4338CA',
    visualOrder: 35
  },
  {
    id: 'camp-leng-sintaxis',
    schoolId: 'ESC_LENGUAJE',
    subjectId: 'leng_razonamiento_verbal',
    name: '7. Gramática IV: Oración Compuesta y Subordinación',
    description: 'Oración simple vs. coordinada, yuxtapuestas, subordinadas sustantivas/adjetivas (cuyo) y subordinadas adverbiales.',
    suggestedGrade: '4° a 6° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Layers',
    colorHex: '#4F46E5',
    visualOrder: 40
  },
  {
    id: 'camp-leng-conectores',
    schoolId: 'ESC_LENGUAJE',
    subjectId: 'leng_razonamiento_verbal',
    name: '8. Redacción, Vicios y Comprensión Lectora',
    description: 'Conectores lógicos, vicios de redacción (dequeísmo/redundancia), sinónimos/analogías e inferencia.',
    suggestedGrade: '3° a 6° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'MessageSquare',
    colorHex: '#2563EB',
    visualOrder: 45
  },

  // ---- ESCUELA DE IDIOMAS: INGLÉS A1-B1 CON AUDIO 🔊 (4 Campamentos · 18 temas) ----
  {
    id: 'camp-eng-a1',
    schoolId: 'ESC_IDIOMAS',
    subjectId: 'eng_a1',
    name: '1. Inglés A1: Desde Cero (Audio 🔊)',
    description: 'Verb To Be, artículos a/an/the, Present Simple (do/does), vocabulario y have/frecuencia.',
    suggestedGrade: '1° a 3° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Volume2',
    colorHex: '#0EA5E9',
    visualOrder: 10
  },
  {
    id: 'camp-eng-a1-plus',
    schoolId: 'ESC_IDIOMAS',
    subjectId: 'eng_a1',
    name: '2. Inglés A1+: Acciones, Existencia y Habilidades (Audio 🔊)',
    description: 'Present Continuous (-ing), There is/are, Wh-Questions, can/can\'t y decir la hora.',
    suggestedGrade: '2° a 4° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Sparkles',
    colorHex: '#06B6D4',
    visualOrder: 15
  },
  {
    id: 'camp-eng-a2',
    schoolId: 'ESC_IDIOMAS',
    subjectId: 'eng_a2',
    name: '3. Inglés A2: Pasado, Preposiciones y Futuro (Audio 🔊)',
    description: 'Was/Were y regulares (-ed), irregulares con didn\'t, pirámide in/on/at y going to vs. will.',
    suggestedGrade: '3° a 5° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'MessageCircle',
    colorHex: '#0284C7',
    visualOrder: 20
  },
  {
    id: 'camp-eng-b1',
    schoolId: 'ESC_IDIOMAS',
    subjectId: 'eng_b1',
    name: '4. Inglés B1: Modales, Present Perfect y Condicionales (Audio 🔊)',
    description: 'Modales (should, must, can), comparativos, falsos amigos, Present Perfect y condicionales.',
    suggestedGrade: '5° a 6° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Globe',
    colorHex: '#0369A1',
    visualOrder: 30
  },
  {
    id: 'camp-eng-b1-plus',
    schoolId: 'ESC_IDIOMAS',
    subjectId: 'eng_b1',
    name: '5. Inglés B1+: Voz Pasiva, Phrasal Verbs y Conectores (Audio 🔊)',
    description: 'Passive Voice (is made/was built), phrasal verbs, conectores lógicos y relative clauses.',
    suggestedGrade: '5° a 6° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Layers',
    colorHex: '#075985',
    visualOrder: 35
  },
  {
    id: 'camp-eng-b2',
    schoolId: 'ESC_IDIOMAS',
    subjectId: 'eng_b1',
    name: '6. Inglés B2: Second Conditional, Reported Speech y Reading (Audio 🔊)',
    description: 'Second Conditional (would), used to vs. -ing/to, Reported Speech y comprensión lectora B2.',
    suggestedGrade: '6° Sec. / PreU',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Award',
    colorHex: '#0C4A6E',
    visualOrder: 40
  },

  // ---- ESCUELA DE HEBREO BÍBLICO Y DAAT MIKRÁ CON AUDIO 🔊 (7 Campamentos · 27 temas) ----
  {
    id: 'camp-heb-alefbet',
    schoolId: 'ESC_HEBREO',
    subjectId: 'heb_alefbet',
    name: '1. Hebreo Bíblico: Alef-Bet Letra por Letra (Audio 🔊)',
    description: 'Las 22 letras de derecha a izquierda (א–ת con Gematria), 5 Sofit y letras Begadkefat.',
    suggestedGrade: '1° a 6° Sec.',
    durationWeeks: 5,
    isSequential: true,
    icon: 'Sparkles',
    colorHex: '#6366F1',
    visualOrder: 10
  },
  {
    id: 'camp-heb-niqqud',
    schoolId: 'ESC_HEBREO',
    subjectId: 'heb_niqqud',
    name: '2. Hebreo: Niqqud, Shevá y Kamatz Katan (Audio 🔊)',
    description: 'Vocales Niqqud, Shevá, lectura real y reglas Daat Mikrá (Kamatz Katan, Maqqef, Dagesh Jazak).',
    suggestedGrade: '1° a 6° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'BookOpen',
    colorHex: '#4F46E5',
    visualOrder: 20
  },
  {
    id: 'camp-heb-vocab',
    schoolId: 'ESC_HEBREO',
    subjectId: 'heb_vocab',
    name: '3. Hebreo: Vocabulario, Prefijos y Plurales (Audio 🔊)',
    description: 'Saludos modernos y bíblicos, prefijos הַ/וְ/בְּ/לְ y plurales -im/-ot.',
    suggestedGrade: '2° a 6° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Volume2',
    colorHex: '#4338CA',
    visualOrder: 30
  },
  {
    id: 'camp-heb-raices',
    schoolId: 'ESC_HEBREO',
    subjectId: 'heb_vocab',
    name: '4. Hebreo: Raíces (Shoresh), Números y Berajot (Audio 🔊)',
    description: 'Raíces de 3 letras, números del 1 al 10 y bendiciones/frases clave de la Torá.',
    suggestedGrade: '2° a 6° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Star',
    colorHex: '#3730A3',
    visualOrder: 40
  },
  {
    id: 'camp-heb-biblico-tiempos',
    schoolId: 'ESC_HEBREO',
    subjectId: 'heb_vocab',
    name: '5. Hebreo Bíblico I: Vav Conversivo, Smijut y Tiempos (Audio 🔊)',
    description: 'Vav HaHipuj (וַיֹּאמֶר / וְהָיָה), sufijos posesivos, Estado Constructo (Smijut) y Qatal/Yiqtol.',
    suggestedGrade: '3° a 6° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Scroll',
    colorHex: '#312E81',
    visualOrder: 50
  },
  {
    id: 'camp-heb-binyanim',
    schoolId: 'ESC_HEBREO',
    subjectId: 'heb_vocab',
    name: '6. Hebreo Bíblico II: Los 7 Binyanim del Verbo (Audio 🔊)',
    description: 'Pa’al (Qal) vs. Nif’al, Pi’el vs. Hif’il y Hitpa’el reflexivo en raíces del Tanaj.',
    suggestedGrade: '4° a 6° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Layers',
    colorHex: '#1E1B4B',
    visualOrder: 60
  },
  {
    id: 'camp-heb-daat-mikra',
    schoolId: 'ESC_HEBREO',
    subjectId: 'heb_parasha',
    name: '7. Lectura Daat Mikrá: Teamim, Paralelismo y Tanaj (Audio 🔊)',
    description: 'Acentos masoréticos (Etnajtá, Sof Pasuk), paralelismo poético, semántica bíblica y lectura del Tanaj.',
    suggestedGrade: '4° a 6° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'BookOpen',
    colorHex: '#4338CA',
    visualOrder: 70
  },

  // ---- ESCUELA DE PARASHÁ (5 LIBROS DE LA TORÁ = 54 PARASHOT COMPLETAS) ----
  {
    id: 'camp-parasha-bereshit',
    schoolId: 'ESC_PARASHA',
    subjectId: 'parasha_bereshit',
    name: 'Libro 1: Bereshit / Génesis (12 Parashot)',
    description: 'De Bereshit a Vayejí: 7 Aliyot diarias, Haftará, Brit Hadashá y conexión mesiánica.',
    suggestedGrade: '1° a 6° Sec.',
    durationWeeks: 12,
    isSequential: true,
    icon: 'BookOpen',
    colorHex: '#D97706',
    visualOrder: 10
  },
  {
    id: 'camp-parasha-shemot',
    schoolId: 'ESC_PARASHA',
    subjectId: 'parasha_shemot',
    name: 'Libro 2: Shemot / Éxodo (11 Parashot)',
    description: 'De Shemot a Pekudei: liberación de Egipto, Pésaj, Sinaí, Tabernáculo, Aliyot, Haftará y Brit Hadashá.',
    suggestedGrade: '1° a 6° Sec.',
    durationWeeks: 11,
    isSequential: true,
    icon: 'BookOpen',
    colorHex: '#B45309',
    visualOrder: 20
  },
  {
    id: 'camp-parasha-vayikra',
    schoolId: 'ESC_PARASHA',
    subjectId: 'parasha_vayikra',
    name: 'Libro 3: Vayikrá / Levítico (10 Parashot)',
    description: 'De Vayikrá a Bejukotai: santidad, Yom Kipur, las 7 Fiestas (Moadim), Aliyot, Haftará y Brit Hadashá.',
    suggestedGrade: '1° a 6° Sec.',
    durationWeeks: 10,
    isSequential: true,
    icon: 'BookOpen',
    colorHex: '#92400E',
    visualOrder: 30
  },
  {
    id: 'camp-parasha-bamidbar',
    schoolId: 'ESC_PARASHA',
    subjectId: 'parasha_bamidbar',
    name: 'Libro 4: Bamidbar / Números (10 Parashot)',
    description: 'De Bamidbar a Masei: travesía por el desierto, Bendición Sacerdotal, Estrella de Jacob, Aliyot y Brit Hadashá.',
    suggestedGrade: '1° a 6° Sec.',
    durationWeeks: 10,
    isSequential: true,
    icon: 'BookOpen',
    colorHex: '#78350F',
    visualOrder: 40
  },
  {
    id: 'camp-parasha-devarim',
    schoolId: 'ESC_PARASHA',
    subjectId: 'parasha_devarim',
    name: 'Libro 5: Devarim / Deuteronomio (11 Parashot)',
    description: 'De Devarim a Vezot HaBerajá: el Shemá, Jazak veEmatz, Cántico de Moisés, Aliyot, Haftará y Brit Hadashá.',
    suggestedGrade: '1° a 6° Sec.',
    durationWeeks: 11,
    isSequential: true,
    icon: 'BookOpen',
    colorHex: '#A16207',
    visualOrder: 50
  }
];

export type CampGeneratorEngine =
  | { readonly engine: 'MATH'; readonly templateId: MathLevelingTemplateId }
  | { readonly engine: 'MATH_APPLIED'; readonly templateId: MathAppliedTemplateId }
  | { readonly engine: 'PHYSICS'; readonly templateId: PhysicsLevelingTemplateId }
  | { readonly engine: 'CHEMISTRY'; readonly templateId: ChemistryLevelingTemplateId }
  | { readonly engine: 'BIOLOGY'; readonly templateId: BiologyLevelingTemplateId }
  | { readonly engine: 'LANGUAGE'; readonly templateId: LanguageLevelingTemplateId }
  | { readonly engine: 'ENGLISH'; readonly templateId: EnglishLevelingTemplateId }
  | { readonly engine: 'HEBREW'; readonly templateId: HebrewLevelingTemplateId }
  | { readonly engine: 'PARASHA'; readonly parashaId: string };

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
  readonly workedExample?: string;
  readonly topTrapWarning?: string;
  readonly bridgeNote?: string;
  readonly parashaMeta?: ParashaEntry;
  readonly nodeKind?: 'LESSON' | 'GAME_LAB';
  readonly gameLabConfig?: CampGameLabConfig;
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
  readonly audioTextEn?: string;
  readonly audioTextHe?: string;
  readonly options: ReadonlyArray<CampPracticeOption>;
  readonly stepByStepSolution: string;
  readonly goldenRule: string;
  readonly conceptualHint?: string;
  readonly lifelineHint: string;
}

const CAMP_TOPICS_CATALOG: ReadonlyArray<CampTopicDefinition> = [
  // ---- CAMPAMENTO 1: SUMA Y RESTA ----
  {
    id: 'tema-mat-bas-valor-posicional',
    campId: 'camp-mat-basicas',
    order: 1,
    title: 'El valor posicional: el mapa del número',
    subtitle: 'Unidades, decenas, centenas, miles (U, D, C, UM, DM) y ceros internos',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Cada dígito vale distinto según la columna que ocupa (U=1, D=10, C=100, UM=1000, DM=10000). Alinear y leer bien estas columnas evita todos los errores al sumar o restar.',
    goldenRule: '10 unidades = 1 decena · 10 decenas = 1 centena · El 0 intermedio guarda la columna vacía.',
    mashalAnalogy: 'Un número es como un edificio de columnas: en el 1° piso viven las Unidades (Bs. 1), en el 2° las Decenas (Bs. 10) y en el 3° las Centenas (Bs. 100).',
    workedExample: '$358 = 300 + 50 + 8$ ($3$ C $+ 5$ D $+ 8$ U). Y $3\\text{ DM} + 4\\text{ UM} + 0\\text{ C} + 7\\text{ D} + 2\\text{ U} = 34\\,072$.',
    topTrapWarning: 'Borrar un 0 intermedio (escribir 3472 en vez de 34 072) o confundir valor absoluto con valor relativo.',
    generator: { engine: 'MATH_APPLIED', templateId: 'BAS_VALOR_POSICIONAL' }
  },
  {
    id: 'tema-mat-bas-suma',
    campId: 'camp-mat-basicas',
    order: 2,
    title: 'Sumas con Llevadas (Acarreo)',
    subtitle: 'Suma de 2, 3+ cifras y varios sumandos alineando U, D y C',
    prerequisiteTopicId: 'tema-mat-bas-valor-posicional',
    unlockThresholdPct: 70,
    microLessonSummary: 'Para sumar números grandes sin equivocarte, empieza siempre por la derecha (unidades). Cada vez que una columna llega a 10 o más, anotas la unidad y llevas el 1 a la siguiente columna.',
    goldenRule: 'De derecha a izquierda: Unidades → Decenas → Centenas (anota siempre el 1 que llevas).',
    mashalAnalogy: 'Cada vez que juntas 10 monedas de Bs. 1, las cambias por 1 billete de Bs. 10 en la columna vecina.',
    workedExample: '$268 + 157$: unidades $8+7=15$ (pones 5, llevas 1) → decenas $6+5+1=12$ (pones 2, llevas 1) → centenas $2+1+1=4$ → $425$.',
    topTrapWarning: 'Olvidar sumar el 1 que llevabas en la columna de las decenas.',
    generator: { engine: 'MATH_APPLIED', templateId: 'BAS_SUMA_LLEVADAS' }
  },
  {
    id: 'tema-mat-bas-resta-prestamo',
    campId: 'camp-mat-basicas',
    order: 3,
    title: 'Restas Prestándose del Vecino',
    subtitle: 'Cómo pedir prestado 1 decena cuando el de arriba es menor',
    prerequisiteTopicId: 'tema-mat-bas-suma',
    unlockThresholdPct: 70,
    microLessonSummary: 'Si en una columna el número de arriba es menor que el de abajo, le pides prestado 1 al vecino de la izquierda: ese vecino baja en 1 y tu número suma +10.',
    goldenRule: 'El vecino de la izquierda presta 1 (baja −1) y tu columna recibe +10.',
    mashalAnalogy: 'Es como cambiar 1 billete de Bs. 10 del bolsillo vecino por 10 monedas de Bs. 1 para poder pagar exacto.',
    workedExample: '$432 - 158$: en unidades $2 < 8$ → el 3 presta 1 (queda en 2) y el 2 se vuelve $12$ ($12-8=4$). En decenas $2 < 5$ → el 4 presta 1 (queda en 3) y $12-5=7$. En centenas $3-1=2$ → **$274$**.',
    topTrapWarning: 'Olvidar restarle 1 al vecino que te prestó (o restar el de abajo menos el de arriba: hacer $8-2=6$).',
    generator: { engine: 'MATH_APPLIED', templateId: 'BAS_RESTA_PRESTAMO' }
  },
  {
    id: 'tema-mat-bas-resta',
    campId: 'camp-mat-basicas',
    order: 4,
    title: 'Restas con Ceros (Truco Ninja −1)',
    subtitle: 'El truco infalible para restar a 500 o 1000 sin enredos',
    prerequisiteTopicId: 'tema-mat-bas-resta-prestamo',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cuando hay varios ceros seguidos arriba (como 500 o 1000), pedir prestado en cadena enreda. Mejor usa el Truco Ninja: bájale 1 a AMBOS números y resta directo sin prestar.',
    goldenRule: 'Truco de ceros: $500 - 168 = 499 - 167 = 332$ (¡cero préstamos!).',
    mashalAnalogy: 'Si ambos bajan un escalón juntos, la distancia entre los dos sigue siendo exactamente la misma.',
    workedExample: '$600 - 247$: bajamos 1 a ambos → $599 - 246 = 353$.',
    topTrapWarning: 'Bajarle 1 solo al número de arriba (500→499) y olvidar bajarle 1 al de abajo.',
    generator: { engine: 'MATH_APPLIED', templateId: 'BAS_RESTA_CEROS' }
  },
  {
    id: 'tema-mat-bas-suma-resta-prob',
    campId: 'camp-mat-basicas',
    order: 5,
    title: 'Problemas Reales de Suma y Resta',
    subtitle: 'Compras en la feria, total gastado y cálculo de cambio',
    prerequisiteTopicId: 'tema-mat-bas-resta',
    unlockThresholdPct: 70,
    microLessonSummary: 'En problemas de compras con cambio siempre haces 2 pasos ordenados: primero sumas todo lo que compraste y después lo restas al billete con el que pagas.',
    goldenRule: 'Paso 1: Suma tus compras · Paso 2: Resta al billete para hallar el cambio.',
    mashalAnalogy: 'Primero juntas todo en el carrito (suma) y luego la cajera cobra del billete (resta).',
    workedExample: 'Cuaderno Bs. 24 + regla Bs. 18 = Bs. 42 → pagando con Bs. 100: $100 - 42 = 58$ Bs de cambio.',
    topTrapWarning: 'Responder el total gastado (Bs. 42) cuando la pregunta pide cuánto cambio te devuelven (Bs. 58).',
    generator: { engine: 'MATH_APPLIED', templateId: 'BAS_PROBLEMAS_SUMA_RESTA' }
  },

  // ---- CAMPAMENTO 2: MULTIPLICACIÓN Y DIVISIÓN (5 LECCIONES ESPECÍFICAS) ----
  {
    id: 'tema-mat-bas-mult',
    campId: 'camp-mat-mult-div',
    order: 1,
    title: 'Multiplicación por 1 Cifra y Tablas',
    subtitle: 'Descomposición mental y llevadas sin errores',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Multiplicar por 1 cifra es sumar repetidamente. Si descompones en decenas y unidades, nunca te trabas.',
    goldenRule: '$24 \\times 6 = (20 \\times 6) + (4 \\times 6) = 120 + 24 = 144$.',
    mashalAnalogy: 'En vez de cargar una caja pesada de 24 kg, la partes en una de 20 kg y otra de 4 kg.',
    workedExample: '$34 \\times 7 = (30 \\times 7) + (4 \\times 7) = 210 + 28 = 238$.',
    topTrapWarning: 'Olvidar sumar lo que llevabas al multiplicar las decenas.',
    generator: { engine: 'MATH_APPLIED', templateId: 'BAS_MULTIPLICACION' }
  },
  {
    id: 'tema-mat-bas-mult-2c',
    campId: 'camp-mat-mult-div',
    order: 2,
    title: 'Multiplicación por 2 Cifras (Escalera de Ceros)',
    subtitle: 'Productos parciales y el cero obligatorio en decenas',
    prerequisiteTopicId: 'tema-mat-bas-mult',
    unlockThresholdPct: 70,
    microLessonSummary: 'Para multiplicar por 2 cifras, primero multiplicas por las unidades y luego por las decenas dejando un cero (espacio) a la derecha.',
    goldenRule: 'Segunda fila SIEMPRE corre un lugar a la izquierda (agrega 0) antes de sumar.',
    mashalAnalogy: 'Es como hacer 2 multiplicaciones fáciles y apilarlas en escalera.',
    workedExample: '$24 \\times 13 = (24 \\times 3) + (24 \\times 10) = 72 + 240 = 312$.',
    topTrapWarning: 'Alinear la segunda fila pegada a la derecha sin dejar el 0 de las decenas.',
    generator: { engine: 'MATH_APPLIED', templateId: 'BAS_MULT_DOS_CIFRAS' }
  },
  {
    id: 'tema-mat-bas-div',
    campId: 'camp-mat-mult-div',
    order: 3,
    title: 'División Exacta y con Residuo (1 Cifra)',
    subtitle: 'Repartos iguales y prueba de la división',
    prerequisiteTopicId: 'tema-mat-bas-mult-2c',
    unlockThresholdPct: 70,
    microLessonSummary: 'Dividir es repartir en partes iguales. Lo que sobra se llama residuo y SIEMPRE debe ser menor que el divisor.',
    goldenRule: '$\\text{Dividendo} = \\text{Divisor} \\times \\text{Cociente} + \\text{Residuo}$ (con $r < d$).',
    mashalAnalogy: 'Si repartes 26 caramelos entre 4 amigos, cada uno recibe 6 ($4\\times 6=24$) y sobran 2 en la bolsa.',
    workedExample: '$53 \\div 6$: $6 \\times 8 = 48$ → cociente $8$ y residuo $53 - 48 = 5$.',
    topTrapWarning: 'Dejar un residuo más grande que el divisor (si te sobran 7 repartiendo entre 6, ¡aún alcanza para 1 más a cada uno!).',
    generator: { engine: 'MATH_APPLIED', templateId: 'BAS_DIVISION_RESIDUO' }
  },
  {
    id: 'tema-mat-bas-div-2c',
    campId: 'camp-mat-mult-div',
    order: 4,
    title: 'División por 2 Cifras (Estimación)',
    subtitle: 'Cómo estimar cocientes con divisores como 12, 15 o 25',
    prerequisiteTopicId: 'tema-mat-bas-div',
    unlockThresholdPct: 70,
    microLessonSummary: 'Al dividir entre 2 cifras, estima cuántas veces cabe el divisor y comprueba multiplicando Cociente × Divisor.',
    goldenRule: 'Prueba rápida: si $\\text{Cociente} \\times \\text{Divisor} = \\text{Dividendo}$, tu división es 100% exacta.',
    mashalAnalogy: 'Si tienes Bs. 180 y cada libro cuesta Bs. 15, preguntas "¿cuántos billetes de 15 caben en 180?" → 12.',
    workedExample: '$195 \\div 15$: $15 \\times 10 = 150$, faltan $45 = 15 \\times 3$ → total $10 + 3 = 13$.',
    topTrapWarning: 'No comprobar el resultado multiplicando el cociente por el divisor.',
    generator: { engine: 'MATH_APPLIED', templateId: 'BAS_DIV_DOS_CIFRAS' }
  },
  {
    id: 'tema-mat-bas-problemas',
    campId: 'camp-mat-mult-div',
    order: 5,
    title: 'Problemas con las 4 Operaciones',
    subtitle: 'Compras, cambio y situaciones de la vida real',
    prerequisiteTopicId: 'tema-mat-bas-div-2c',
    unlockThresholdPct: 70,
    microLessonSummary: 'El verdadero superpoder de las 4 operaciones es saber cuál usar al leer un problema: multiplicar para totales repetidos, sumar para juntar, restar para hallar cambio o diferencia, dividir para repartir.',
    goldenRule: 'Lee la pregunta final: "¿cuánto pagas en total?" (×/+) vs. "¿cuánto cambio te dan?" (−).',
    mashalAnalogy: 'Ir a la librería con Bs. 100 usa 2 pasos: multiplicas lo que compras y luego restas al billete.',
    workedExample: '4 cuadernos a Bs. 15 pagando con Bs. 100: gastas $4 \\times 15 = 60$ Bs → cambio = $100 - 60 = 40$ Bs.',
    topTrapWarning: 'Responder el total gastado (Bs. 60) cuando la pregunta pide cuánto cambio te devuelven (Bs. 40).',
    generator: { engine: 'MATH_APPLIED', templateId: 'BAS_PROBLEMAS_4_OPS' }
  },

  // ---- CAMPAMENTO 3: FRACCIONES DESDE CERO (6 LECCIONES ESPECÍFICAS CON MCM) ----
  {
    id: 'tema-mat-frac-mixtas',
    campId: 'camp-mat-fracciones',
    order: 1,
    title: 'Fracciones Propias, Impropias y Números Mixtos',
    subtitle: 'Convertir entre fracción impropia (7/4) y mixto (1 3/4)',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Una fracción es propia si el numerador es menor que el denominador (< 1) e impropia si es mayor (> 1). Toda fracción impropia se puede escribir como número mixto (entero + fracción).',
    goldenRule: 'Impropia → Mixto: divide arriba ÷ abajo. Mixto → Impropia: $(\\text{Entero} \\times \\text{Abajo}) + \\text{Arriba}$.',
    mashalAnalogy: 'Tener 7 cuartos de pizza equivale a 1 pizza entera (4/4) más 3 porciones sueltas ($1\\frac{3}{4}$).',
    workedExample: '$\\frac{11}{4}$: $11 \\div 4 = 2$ y sobran $3$ → $2\\frac{3}{4}$. Al revés: $(2\\times 4)+3 = 11 \\Rightarrow \\frac{11}{4}$.',
    topTrapWarning: 'Cambiar el denominador al convertir un número mixto. ¡El denominador nunca cambia!',
    generator: { engine: 'MATH_APPLIED', templateId: 'FRAC_PROPIA_IMPROPIA_MIXTA' }
  },
  {
    id: 'tema-mat-frac-equiv',
    campId: 'camp-mat-fracciones',
    order: 2,
    title: 'Fracciones Equivalentes y Simplificación (MCD)',
    subtitle: 'Cómo reducir fracciones a su mínima expresión',
    prerequisiteTopicId: 'tema-mat-frac-mixtas',
    unlockThresholdPct: 70,
    microLessonSummary: 'Dos fracciones son equivalentes cuando representan la misma porción aunque tengan números distintos. Para simplificar, divide numerador y denominador por el mismo divisor común.',
    goldenRule: '$\\frac{6}{8} = \\frac{6 \\div 2}{8 \\div 2} = \\frac{3}{4}$ (divide arriba y abajo por igual).',
    mashalAnalogy: 'Comer 2 cuartos de pizza es exactamente la misma cantidad que comer media pizza.',
    workedExample: '$\\frac{9}{12}$: ambos se dividen entre 3 → $\\frac{9\\div 3}{12\\div 3} = \\frac{3}{4}$.',
    topTrapWarning: 'Dividir solo el numerador y olvidar dividir el denominador por el mismo número.',
    generator: { engine: 'MATH_APPLIED', templateId: 'FRAC_VISUAL_EQUIV' }
  },
  {
    id: 'tema-mat-frac-homogeneas',
    campId: 'camp-mat-fracciones',
    order: 3,
    title: 'Suma y Resta de Fracciones Homogéneas',
    subtitle: 'Igual denominador: el paso rápido sin complicaciones',
    prerequisiteTopicId: 'tema-mat-frac-equiv',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cuando las fracciones tienen el MISMO denominador (homogéneas), solo sumas o restas los numeradores y copias el denominador igual.',
    goldenRule: '$\\frac{a}{d} + \\frac{b}{d} = \\frac{a + b}{d}$ (el de abajo NO se suma).',
    mashalAnalogy: '3 octavos de torta + 2 octavos de torta = 5 octavos (siguen siendo octavos, no dieciseisavos).',
    workedExample: '$\\frac{3}{8} + \\frac{1}{8} = \\frac{4}{8} = \\frac{1}{2}$ (simplificando entre 4).',
    topTrapWarning: 'Sumar los denominadores y escribir $\\frac{3}{8} + \\frac{1}{8} = \\frac{4}{16}$. ¡Falso!',
    generator: { engine: 'MATH_APPLIED', templateId: 'FRAC_HOMOGENEAS' }
  },
  {
    id: 'tema-mat-ari-fracciones',
    campId: 'camp-mat-fracciones',
    order: 4,
    title: 'Mínimo Común Múltiplo (MCM) en Fracciones Heterogéneas',
    subtitle: 'Suma y resta con distinto denominador usando MCM',
    prerequisiteTopicId: 'tema-mat-frac-homogeneas',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cuando los denominadores son distintos, halla el Mínimo Común Múltiplo (MCM) para convertir ambas fracciones al mismo denominador pequeño y evita números gigantes.',
    goldenRule: '1) Halla $\\text{MCM}(b, d)$. 2) Divide el MCM entre el de abajo y multiplica por el de arriba. 3) Opera.',
    mashalAnalogy: 'Para sumar cuartos y sextos, el tamaño común más pequeño de porción es el doceavo ($\\text{MCM}(4,6)=12$).',
    workedExample: '$\\frac{1}{4} + \\frac{1}{6}$: $\\text{MCM}(4,6) = 12 \\Rightarrow \\frac{3}{12} + \\frac{2}{12} = \\frac{5}{12}$.',
    topTrapWarning: 'Hallar el MCM (12) pero copiar los numeradores originales ($1 + 1 = 2$) sin multiplicarlos.',
    generator: { engine: 'MATH_APPLIED', templateId: 'FRAC_MCM_HETEROGENEAS' }
  },
  {
    id: 'tema-mat-frac-mult',
    campId: 'camp-mat-fracciones',
    order: 5,
    title: 'Multiplicación de Fracciones y "Fracción de un Total"',
    subtitle: 'Multiplicar recto y calcular 3/4 de una cantidad',
    prerequisiteTopicId: 'tema-mat-ari-fracciones',
    unlockThresholdPct: 70,
    microLessonSummary: 'Multiplicar fracciones es directo: multiplicas recto (numerador×numerador y denominador×denominador). Además, la palabra "DE" (ej. 3/4 de 80) siempre significa multiplicar.',
    goldenRule: '$\\frac{a}{b}\\times\\frac{c}{d} = \\frac{ac}{bd}$ · Para $\\frac{a}{b}$ de $N$: divide $N \\div b$ y multiplica por $a$.',
    mashalAnalogy: 'En multiplicación caminas en línea recta: arriba con arriba y abajo con abajo.',
    workedExample: '$\\frac{3}{4}$ de $80$: $80 \\div 4 = 20$, luego $20 \\times 3 = 60$.',
    topTrapWarning: 'Multiplicar en cruz cuando es una multiplicación (×). En × siempre se multiplica recto.',
    generator: { engine: 'MATH_APPLIED', templateId: 'FRAC_MULTIPLICACION_SOLA' }
  },
  {
    id: 'tema-mat-frac-mult-div',
    campId: 'camp-mat-fracciones',
    order: 6,
    title: 'División de Fracciones (Invertir y Multiplicar)',
    subtitle: 'Regla "Conserva, Cambia, Voltea" sin confusiones',
    prerequisiteTopicId: 'tema-mat-frac-mult',
    unlockThresholdPct: 70,
    microLessonSummary: 'Para dividir fracciones nunca dividas recto: conserva la primera, cambia ÷ por × y voltea la segunda fracción.',
    goldenRule: '$\\frac{a}{b}\\div\\frac{c}{d} = \\frac{a}{b}\\times\\frac{d}{c} = \\frac{ad}{bc}$.',
    mashalAnalogy: 'Dividir fracciones es un giro de 180° a la segunda fracción para volverla una multiplicación fácil.',
    workedExample: '$\\frac{2}{5} \\div \\frac{1}{3} = \\frac{2}{5} \\times \\frac{3}{1} = \\frac{6}{5}$.',
    topTrapWarning: 'Voltear la primera fracción en vez de la segunda (o voltear las dos).',
    generator: { engine: 'MATH_APPLIED', templateId: 'FRAC_DIVISION_PROBLEMAS' }
  },

  // ---- CAMPAMENTO 4: DECIMALES SIN ERRORES (5 LECCIONES ESPECÍFICAS) ----
  {
    id: 'tema-mat-dec-valor',
    campId: 'camp-mat-decimales',
    order: 1,
    title: 'Lectura y Valor Posicional Decimal',
    subtitle: 'Décimas, centésimas y tablero visual 10×10',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Un número decimal divide la unidad en 10 partes (décimas), 100 partes (centésimas) o 1000 partes (milésimas). En un tablero de 100 cuadritos, cada cuadrito vale 0.01.',
    goldenRule: '1 cifra tras la coma = décimas ($/10$); 2 cifras = centésimas ($/100$). Ej: $35/100 = 0.35$.',
    mashalAnalogy: 'Piensa en 1 boliviano dividido en 100 centavos: 35 centavos son Bs. 0.35.',
    workedExample: 'Si pintas 24 cuadritos de un tablero de 100 → $24 \\div 100 = 0.24$.',
    topTrapWarning: 'No confundas $0.7$ (70 centésimas) con $0.07$ (7 centésimas). ¡El cero intermedio cambia todo!',
    generator: { engine: 'MATH_APPLIED', templateId: 'DEC_VALOR_POSICIONAL' }
  },
  {
    id: 'tema-mat-dec-redondeo',
    campId: 'camp-mat-decimales',
    order: 2,
    title: 'Comparar, Ordenar y Redondear Decimales',
    subtitle: 'Por qué 0.5 es mayor que 0.25 y regla del 5',
    prerequisiteTopicId: 'tema-mat-dec-valor',
    unlockThresholdPct: 70,
    microLessonSummary: 'Tener más cifras después de la coma NO hace más grande a un decimal. Iguala el largo con ceros para comparar y usa la regla del 5 para redondear.',
    goldenRule: 'Compara igualando ceros ($0.5 = 0.50 > 0.25$). Redondeo: si la cifra siguiente es $\\ge 5$, sube +1.',
    mashalAnalogy: 'Bs. 0.5 son 50 centavos; Bs. 0.25 son 25 centavos. ¡Con 50 centavos compras el doble!',
    workedExample: 'Redondear $3.47$ a décimas: como la centésima es $7 \\ge 5$, sube a $3.5$.',
    topTrapWarning: 'Creer que $0.25 > 0.5$ solo porque 25 tiene más dígitos que 5.',
    generator: { engine: 'MATH_APPLIED', templateId: 'DEC_REDONDEO_COMPARACION' }
  },
  {
    id: 'tema-mat-dec-suma-resta',
    campId: 'camp-mat-decimales',
    order: 3,
    title: 'Suma y Resta Alineando la Coma',
    subtitle: 'Operaciones con dinero y medidas decimales',
    prerequisiteTopicId: 'tema-mat-dec-redondeo',
    unlockThresholdPct: 70,
    microLessonSummary: 'Para sumar o restar decimales nunca alinees a la derecha como con enteros: alinea la coma en columna vertical y rellena los espacios vacíos con ceros.',
    goldenRule: 'Coma debajo de coma; rellena con ceros a la derecha ($4.5 = 4.50$).',
    mashalAnalogy: 'Es como sumar billetes con billetes y monedas con monedas: cada moneda va en su columna.',
    workedExample: '$12.5 - 3.25 \\Rightarrow 12.50 - 3.25 = 9.25$.',
    topTrapWarning: 'Restar $12.5 - 3.25$ escribiendo el 5 encima del 5 de .25 da un resultado totalmente errado.',
    generator: { engine: 'MATH_APPLIED', templateId: 'DEC_SUMA_RESTA' }
  },
  {
    id: 'tema-mat-dec-mult-div',
    campId: 'camp-mat-decimales',
    order: 4,
    title: 'Multiplicación de Decimales (Conteo de Cifras)',
    subtitle: 'Multiplica como enteros y ubica la coma al final',
    prerequisiteTopicId: 'tema-mat-dec-suma-resta',
    unlockThresholdPct: 70,
    microLessonSummary: 'Al multiplicar decimales, ignora las comas, multiplica como enteros normales y al final cuenta el total de cifras decimales entre ambos factores.',
    goldenRule: 'Total de decimales del resultado = decimales del 1° factor + decimales del 2° factor.',
    mashalAnalogy: 'Primero haces el trabajo limpio sin comas y al final colocas el punto decimal contando desde la derecha.',
    workedExample: '$1.5 \\times 0.4$: $15 \\times 4 = 60$, con $1 + 1 = 2$ decimales → $0.60 = 0.6$.',
    topTrapWarning: 'Alinear las comas como en la suma en vez de sumar la cantidad de cifras decimales.',
    generator: { engine: 'MATH_APPLIED', templateId: 'DEC_MULT_DIV' }
  },
  {
    id: 'tema-mat-dec-div',
    campId: 'camp-mat-decimales',
    order: 5,
    title: 'División de Decimales (Quitar la Coma al Divisor)',
    subtitle: 'Corre la coma igual en ambos números y divide fácil',
    prerequisiteTopicId: 'tema-mat-dec-mult-div',
    unlockThresholdPct: 70,
    microLessonSummary: 'Si el divisor tiene coma, corre la coma el MISMO número de lugares a la derecha tanto en el dividendo como en el divisor hasta que el divisor sea entero.',
    goldenRule: '$4.8 \\div 0.4 \\xrightarrow{\\times 10} 48 \\div 4 = 12$ (mismo salto en ambos números).',
    mashalAnalogy: 'Al dividir entre $0.5$ (medio), preguntas "¿cuántas mitades caben?": siempre caben el DOBLE.',
    workedExample: '$6 \\div 0.5 \\xrightarrow{\\times 10} 60 \\div 5 = 12$.',
    topTrapWarning: 'Creer que dividir siempre achica el número: $6 \\div 0.5 = 12$ (crece porque $0.5 < 1$).',
    generator: { engine: 'MATH_APPLIED', templateId: 'DEC_DIVISION_SOLA' }
  },

  // ---- CAMPAMENTO 5: PORCENTAJES Y VIDA REAL ----
  {
    id: 'tema-mat-dec-frac-pct',
    campId: 'camp-mat-porcentajes',
    order: 1,
    title: 'Fracción ↔ Decimal ↔ Porcentaje',
    subtitle: 'Los 3 idiomas de una misma cantidad',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Fracciones, decimales y porcentajes son 3 formas de escribir lo mismo. Divide el numerador entre el denominador para obtener el decimal y multiplica por 100 para el porcentaje.',
    goldenRule: '$\\frac{3}{4} = 0.75 = 75\\%$ · $\\frac{1}{5} = 0.20 = 20\\%$ · $\\frac{1}{2} = 0.50 = 50\\%$.',
    mashalAnalogy: 'Decir "media salteña", "0.5 salteña" o "50% de la salteña" es exactamente la misma comida.',
    workedExample: '$\\frac{2}{5} = 2 \\div 5 = 0.40 = 40\\%$.',
    topTrapWarning: 'Escribir $\\frac{1}{4}$ como $14\\%$ o $0.14$. ¡Siempre divide $1 \\div 4 = 0.25 = 25\\%$!',
    generator: { engine: 'MATH_APPLIED', templateId: 'DEC_FRAC_PORCENTAJE' }
  },
  {
    id: 'tema-mat-pct-calculo',
    campId: 'camp-mat-porcentajes',
    order: 2,
    title: 'Cálculo Rápido de Porcentajes',
    subtitle: 'El atajo mental del 10%, 20%, 25% y 50%',
    prerequisiteTopicId: 'tema-mat-dec-frac-pct',
    unlockThresholdPct: 70,
    microLessonSummary: 'Hallar el 10% de cualquier número es solo quitar un cero (dividir entre 10). Con eso puedes calcular el 20%, 30% o 50% en 3 segundos en tu cabeza.',
    goldenRule: '$10\\%$ = dividir entre 10 · $50\\%$ = la mitad · $25\\%$ = la cuarta parte.',
    mashalAnalogy: 'El 10% es tu billete comodín: si 10% de 300 es 30, entonces 30% son tres billetes de 30 = 90.',
    workedExample: '20% de 150: $10\\%$ es $15$ → el doble ($20\\%$) es $30$.',
    topTrapWarning: 'Olvidar dividir entre 100 al usar la fórmula $\\frac{\\% \\times \\text{Total}}{100}$.',
    generator: { engine: 'MATH_APPLIED', templateId: 'PCT_CALCULO_RAPIDO' }
  },
  {
    id: 'tema-mat-dec-descuentos',
    campId: 'camp-mat-porcentajes',
    order: 3,
    title: 'Descuentos, Recargos e IVA (Vida Real)',
    subtitle: 'Compras, ofertas y porcentajes aplicados',
    prerequisiteTopicId: 'tema-mat-pct-calculo',
    unlockThresholdPct: 70,
    microLessonSummary: 'Para hallar un precio con descuento, calcula el monto del descuento y réstalo al precio original (o multiplica directamente por el porcentaje que SÍ pagas).',
    goldenRule: '$\\text{Precio Final} = \\text{Precio} \\times \\left(1 - \\frac{\\%}{100}\\right)$.',
    mashalAnalogy: 'Si una tienda te descuenta el 20%, significa que solo te toca pagar el 80% del precio.',
    workedExample: 'Mochila de Bs. 200 con 25% de descuento: descuento = $200 \\times 0.25 = 50$ Bs → pagas $200 - 50 = 150$ Bs.',
    topTrapWarning: 'Responder el monto del descuento (Bs. 50) cuando la pregunta pide cuánto pagarás al final (Bs. 150).',
    generator: { engine: 'MATH_APPLIED', templateId: 'DEC_DESCUENTOS_IVA' }
  },
  {
    id: 'tema-mat-pct-variacion',
    campId: 'camp-mat-porcentajes',
    order: 4,
    title: 'Variación Porcentual y Hallar el 100% Original',
    subtitle: '¿Cuánto % subió o bajó? y calcular el total inicial',
    prerequisiteTopicId: 'tema-mat-dec-descuentos',
    unlockThresholdPct: 70,
    microLessonSummary: 'Para saber cuánto porcentaje subió o bajó un precio, divide el cambio entre el precio INICIAL. Y si conoces una parte (ej. 20% = 6), multiplica hasta llegar al 100%.',
    goldenRule: 'Variación % = $\\frac{\\text{Cambio}}{\\text{Valor Inicial}} \\times 100\\%$.',
    mashalAnalogy: 'Si 20% de un pastel son 6 porciones, como 20% cabe 5 veces en 100%, el pastel entero tiene $6\\times 5 = 30$ porciones.',
    workedExample: 'Un cuaderno sube de Bs. 20 a Bs. 25 (+5 Bs): $\\frac{5}{20} = 25\\%$ de aumento.',
    topTrapWarning: 'Dividir el cambio entre el precio NUEVO (25) en lugar del precio INICIAL (20).',
    generator: { engine: 'MATH_APPLIED', templateId: 'PCT_HALLAR_TOTAL_VARIACION' }
  },

  // ---- CAMPAMENTO SISTEMAS DE UNIDADES Y CONVERSIONES ----
  {
    id: 'tema-mat-uni-longitud',
    campId: 'camp-mat-unidades',
    order: 1,
    title: 'Escalera Métrica de Longitud',
    subtitle: 'Conversiones km, hm, dam, m, dm, cm y mm',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'El Sistema Métrico funciona como una escalera de 7 escalones donde cada paso vale 10. Si bajas hacia unidades más pequeñas multiplicas; si subes hacia unidades más grandes divides.',
    goldenRule: 'Bajar $n$ escalones = $\\times 10^n$ · Subir $n$ escalones = $\\div 10^n$.',
    mashalAnalogy: 'Bajar escaleras da más velocidad (multiplicas ×10); subir escaleras cansa y frena (divides ÷10).',
    workedExample: 'Convertir $2.5\\text{ km}$ a metros: de km a m bajas 3 escalones → $2.5 \\times 1000 = 2500\\text{ m}$.',
    topTrapWarning: 'Dividir cuando vas de una unidad grande (km) a una pequeña (m). ¡En 1 km caben MUCHOS metros!',
    generator: { engine: 'MATH_APPLIED', templateId: 'UNI_LONGITUD' }
  },
  {
    id: 'tema-mat-uni-masa-cap',
    campId: 'camp-mat-unidades',
    order: 2,
    title: 'Masa y Capacidad (kg, g, L, mL)',
    subtitle: 'Saltos rápidos de 1000 en cocina y laboratorio',
    prerequisiteTopicId: 'tema-mat-uni-longitud',
    unlockThresholdPct: 70,
    microLessonSummary: 'La misma escalera métrica sirve para gramos (masa) y litros (capacidad). En la vida diaria los saltos más usados son de 3 escalones (factor 1000).',
    goldenRule: '$1\\text{ kg} = 1000\\text{ g}$ · $1\\text{ g} = 1000\\text{ mg}$ · $1\\text{ L} = 1000\\text{ mL}$.',
    mashalAnalogy: 'Una botella de 1.5 litros llena exactamente 6 vasos de 250 mL porque $1.5 \\times 1000 = 1500\\text{ mL}$.',
    workedExample: 'Convertir $750\\text{ mL}$ a litros: subes 3 escalones → $750 \\div 1000 = 0.75\\text{ L}$.',
    topTrapWarning: 'Usar factor 100 en vez de 1000 entre gramos y kilogramos ("kilo" siempre significa MIL).',
    generator: { engine: 'MATH_APPLIED', templateId: 'UNI_MASA_CAPACIDAD' }
  },
  {
    id: 'tema-mat-uni-tiempo',
    campId: 'camp-mat-unidades',
    order: 3,
    title: 'Conversiones de Tiempo (Base 60)',
    subtitle: 'Horas, minutos, segundos y decimales de hora',
    prerequisiteTopicId: 'tema-mat-uni-masa-cap',
    unlockThresholdPct: 70,
    microLessonSummary: 'El tiempo NO usa base 10 sino base 60 (sistema sexagesimal). Por eso media hora ($0.5\\text{ h}$) son 30 minutos y 1 hora tiene 3600 segundos.',
    goldenRule: '$1\\text{ día} = 24\\text{ h}$ · $1\\text{ h} = 60\\text{ min} = 3600\\text{ s}$.',
    mashalAnalogy: 'El reloj tiene 60 rayitas: cuando la manecilla da media vuelta (0.5) marca 30, no 50.',
    workedExample: 'Convertir $2.5\\text{ h}$ a minutos: $2.5 \\times 60 = 150\\text{ min}$.',
    topTrapWarning: 'Creer que $1.5$ horas son 1 hora y 50 minutos. ¡Son 1 hora y 30 minutos ($0.5 \\times 60 = 30$)!',
    generator: { engine: 'MATH_APPLIED', templateId: 'UNI_TIEMPO' }
  },
  {
    id: 'tema-mat-uni-area-vol',
    campId: 'camp-mat-unidades',
    order: 4,
    title: 'Superficie (m²) y Volumen (m³ ↔ L)',
    subtitle: 'Escalones al cuadrado (×100) y al cubo (×1000)',
    prerequisiteTopicId: 'tema-mat-uni-tiempo',
    unlockThresholdPct: 70,
    microLessonSummary: 'En áreas ($\\text{m}^2$) cada escalón vale $10^2 = 100$. En volúmenes ($\\text{m}^3$) cada escalón vale $10^3 = 1000$. Y el puente mágico con litros es: $1\\text{ m}^3 = 1000\\text{ L}$.',
    goldenRule: '$1\\text{ m}^2 = 10\\,000\\text{ cm}^2$ · $1\\text{ m}^3 = 1000\\text{ L}$ · $1\\text{ L} = 1000\\text{ cm}^3$.',
    mashalAnalogy: 'Un cubo de 1 metro × 1 metro × 1 metro (tanque de agua) guarda exactamente 1000 botellas de 1 litro.',
    workedExample: '$3.5\\text{ m}^3$ a litros: $3.5 \\times 1000 = 3500\\text{ L}$.',
    topTrapWarning: 'Decir que $1\\text{ m}^2 = 100\\text{ cm}^2$. ¡Falso! Como es largo × ancho, es $100 \\times 100 = 10\\,000\\text{ cm}^2$.',
    generator: { engine: 'MATH_APPLIED', templateId: 'UNI_AREA_VOLUMEN' }
  },
  {
    id: 'tema-mat-uni-velocidad',
    campId: 'camp-mat-unidades',
    order: 5,
    title: 'Velocidad (km/h ↔ m/s) y Sistema Inglés',
    subtitle: 'El factor mágico 3.6 y pulgadas a centímetros',
    prerequisiteTopicId: 'tema-mat-uni-area-vol',
    unlockThresholdPct: 70,
    microLessonSummary: 'Para pasar de km/h a m/s divide entre 3.6 (y multiplica por 3.6 para volver). En el sistema inglés, recuerda que 1 pulgada equivale a 2.54 cm.',
    goldenRule: '$\\text{km/h} \\xrightarrow{\\div 3.6} \\text{m/s}$ · $\\text{m/s} \\xrightarrow{\\times 3.6} \\text{km/h}$ · $1\\text{ pulg} = 2.54\\text{ cm}$.',
    mashalAnalogy: 'El número 3.6 sale de simplificar 3600 segundos entre 1000 metros: te ahorra 3 pasos en Física.',
    workedExample: '$72\\text{ km/h} \\div 3.6 = 20\\text{ m/s}$.',
    topTrapWarning: 'Multiplicar km/h por 3.6 en lugar de dividir: el valor en m/s siempre es menor que en km/h.',
    generator: { engine: 'MATH_APPLIED', templateId: 'UNI_INGLES_VELOCIDAD' }
  },

  // ---- CAMPAMENTO REGLA DE TRES Y PROPORCIONALIDAD ----
  {
    id: 'tema-mat-r3-razones',
    campId: 'camp-mat-regla-tres',
    order: 1,
    title: 'Razones y Proporciones',
    subtitle: 'Igualdad de razones y producto cruzado',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Una razón compara dos cantidades mediante división ($a/b$). Dos razones iguales forman una proporción y siempre cumplen la regla del producto cruzado.',
    goldenRule: '$\\frac{a}{b} = \\frac{c}{d} \\iff a \\cdot d = b \\cdot c$.',
    mashalAnalogy: 'Si para 1 jarra de limonada usas 2 limones, para 3 jarras usas 6 limones: mantienen el mismo sabor.',
    workedExample: '$\\frac{3}{5} = \\frac{12}{x} \\Rightarrow 3x = 60 \\Rightarrow x = 20$.',
    topTrapWarning: 'Sumar el mismo número arriba y abajo en vez de multiplicar. ¡Las proporciones son multiplicativas!',
    generator: { engine: 'MATH_APPLIED', templateId: 'R3_RAZONES_PROPORCIONES' }
  },
  {
    id: 'tema-mat-r3-directa',
    campId: 'camp-mat-regla-tres',
    order: 2,
    title: 'Regla de Tres Simple Directa',
    subtitle: 'Cuando ambas magnitudes suben o bajan juntas',
    prerequisiteTopicId: 'tema-mat-r3-razones',
    unlockThresholdPct: 70,
    microLessonSummary: 'Dos magnitudes son directas si al doble de una le corresponde el doble de la otra (cuadernos y costo, gasolina y kilómetros). Se resuelve multiplicando en cruz.',
    goldenRule: 'Directa (+ → +): multiplica en CRUZ y divide entre el término opuesto a $x$.',
    mashalAnalogy: 'Si compras el triple de pasajes, pagas el triple de bolivianos.',
    workedExample: '4 cuadernos → Bs. 48; 7 cuadernos → $x = \\frac{7 \\times 48}{4} = 84$ Bs.',
    topTrapWarning: 'Mezclar unidades diferentes en la misma columna (por ejemplo, poner kg arriba y gramos abajo).',
    generator: { engine: 'MATH_APPLIED', templateId: 'R3_SIMPLE_DIRECTA' }
  },
  {
    id: 'tema-mat-r3-inversa',
    campId: 'camp-mat-regla-tres',
    order: 3,
    title: 'Regla de Tres Simple Inversa',
    subtitle: 'Obreros vs. días y velocidad vs. tiempo',
    prerequisiteTopicId: 'tema-mat-r3-directa',
    unlockThresholdPct: 70,
    microLessonSummary: 'Es inversa cuando al aumentar una magnitud la otra DISMINUYE (más obreros = menos días; más velocidad = menos tiempo). ¡NO multipliques en cruz: multiplica en línea recta!',
    goldenRule: 'Inversa (+ → −): $A_1 \\cdot B_1 = A_2 \\cdot x \\Rightarrow x = \\frac{A_1 \\cdot B_1}{A_2}$.',
    mashalAnalogy: 'Si el doble de personas limpian el curso, terminan en la MITAD del tiempo.',
    workedExample: '4 obreros → 6 días; 8 obreros → $x = \\frac{4 \\times 6}{8} = 3$ días.',
    topTrapWarning: 'Aplicar producto cruzado por costumbre y concluir que 8 obreros tardan 12 días (¡ilógico!).',
    generator: { engine: 'MATH_APPLIED', templateId: 'R3_SIMPLE_INVERSA' }
  },
  {
    id: 'tema-mat-r3-compuesta',
    campId: 'camp-mat-regla-tres',
    order: 4,
    title: 'Regla de Tres Compuesta',
    subtitle: 'Problemas con 3 o más magnitudes combinadas',
    prerequisiteTopicId: 'tema-mat-r3-inversa',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cuando intervienen 3 o más variables (máquinas, horas y piezas), el método más rápido y seguro es reducir primero a la unidad: ¿cuánto hace 1 máquina en 1 hora?',
    goldenRule: 'Calcula el rendimiento de 1 unidad en 1 hora/día y luego multiplica por el nuevo escenario.',
    mashalAnalogy: 'En vez de adivinar toda la fábrica junta, mira cuánto produce un solo trabajador en una hora.',
    workedExample: '4 máquinas en 5 horas = 200 piezas → 1 máquina en 1 hora = 10 piezas → 6 máquinas en 4 horas = $10 \\times 6 \\times 4 = 240$ piezas.',
    topTrapWarning: 'No verificar si cada variable respecto a la incógnita es directa o inversa.',
    generator: { engine: 'MATH_APPLIED', templateId: 'R3_COMPUESTA' }
  },
  {
    id: 'tema-mat-r3-reparto-escalas',
    campId: 'camp-mat-regla-tres',
    order: 5,
    title: 'Reparto Proporcional y Escalas de Mapas',
    subtitle: 'División justa por partes y lectura cartográfica',
    prerequisiteTopicId: 'tema-mat-r3-compuesta',
    unlockThresholdPct: 70,
    microLessonSummary: 'Para repartir una cantidad proporcionalmente a partes (ej. 2 y 3), suma las partes, divide el total para hallar el valor de 1 parte ($k$) y multiplica. En mapas, $1\\text{ km} = 100\\,000\\text{ cm}$.',
    goldenRule: 'Reparto: $k = \\frac{\\text{Total}}{\\text{Suma de partes}}$. Escala: tacha 5 ceros para pasar cm a km.',
    mashalAnalogy: 'Si tú pusiste 2 fichas y tu amigo 3 fichas para comprar una pizza de 10 porciones, cada ficha vale 2 porciones.',
    workedExample: 'Repartir Bs. 200 proporcional a 2 y 3: suma = 5, $k = 200 \\div 5 = 40$ → reciben Bs. 80 y Bs. 120.',
    topTrapWarning: 'Entregar el valor de $k$ (una parte) como respuesta final sin multiplicar por la parte que pide el problema.',
    generator: { engine: 'MATH_APPLIED', templateId: 'R3_REPARTO_ESCALAS' }
  },

  // ---- CAMPAMENTO 8: ARITMÉTICA DE SECUNDARIA (6 LECCIONES ESPECÍFICAS) ----
  {
    id: 'tema-mat-ari-enteros',
    campId: 'camp-mat-aritmetica',
    order: 1,
    title: 'Números Enteros y Ley de Signos (+ / −)',
    subtitle: 'Suma de negativos (deudas) y multiplicación de signos',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'En secundaria aparecen los números negativos. Al sumar, signos distintos se restan y gana el mayor. Al multiplicar o dividir, signos iguales dan positivo (+) y distintos dan negativo (−).',
    goldenRule: 'Suma: distintos se restan. Producto: $(-)\\times(-) = (+)$ y $(+)\\times(-) = (-)$.',
    mashalAnalogy: 'Un negativo es una deuda: si debes Bs. 8 y pagas Bs. 5, todavía debes Bs. 3 ($-8 + 5 = -3$).',
    workedExample: '$(-4)\\times(-3) = +12$ · $-10 + 4 = -6$.',
    topTrapWarning: 'Confundir la regla de suma con la de multiplicación (decir que $-5 - 3 = +8$ es falso; debes 5 y debes 3 = debes 8, es $-8$).',
    generator: { engine: 'MATH_APPLIED', templateId: 'ARI_ENTEROS_SIGNOS' }
  },
  {
    id: 'tema-mat-ari-pemdas',
    campId: 'camp-mat-aritmetica',
    order: 2,
    title: 'Operaciones Combinadas (PEMDAS)',
    subtitle: 'Jerarquía de signos, paréntesis y multiplicación',
    prerequisiteTopicId: 'tema-mat-ari-enteros',
    unlockThresholdPct: 70,
    microLessonSummary: 'Antes de sumar o restar, resuelve siempre paréntesis, multiplicaciones y divisiones. Así evitas el error #1 de secundaria.',
    goldenRule: 'Paréntesis → Exponentes → Multiplicación/División → Suma/Resta.',
    mashalAnalogy: 'En una fila de prioridades, × y ÷ tienen pase VIP antes que + y −.',
    workedExample: '$4 + 3 \\times 5$: primero multiplicas $3 \\times 5 = 15$, luego sumas $4 + 15 = 19$.',
    topTrapWarning: 'Sumar $4 + 3 = 7$ antes de multiplicar por 5 (da 35 y es incorrecto).',
    generator: { engine: 'MATH', templateId: 'ARITMETICA_OPERACIONES_COMBINADAS' }
  },
  {
    id: 'tema-mat-ari-primos',
    campId: 'camp-mat-aritmetica',
    order: 3,
    title: 'Números Primos y Criterios de Divisibilidad',
    subtitle: 'Reglas del 2, 3, 5 y descomposición en factores primos',
    prerequisiteTopicId: 'tema-mat-ari-pemdas',
    unlockThresholdPct: 70,
    microLessonSummary: 'Todo número compuesto puede desarmarse en un producto único de números primos (2, 3, 5, 7, 11...). Esta es la llave maestra para el MCM, MCD y fracciones.',
    goldenRule: 'Divisible por 2 (par), por 3 (suma de cifras múltiplo de 3), por 5 (termina en 0 o 5).',
    mashalAnalogy: 'Los números primos son los ladrillos Lego indivisibles con los que se construyen todos los demás números.',
    workedExample: '$36 = 2 \\times 18 = 2 \\times 2 \\times 9 = 2^2 \\times 3^2$.',
    topTrapWarning: 'Dejar números compuestos como $4 \\times 9$ en la descomposición prima (4 y 9 aún se pueden factorizar).',
    generator: { engine: 'MATH_APPLIED', templateId: 'ARI_PRIMOS_DIVISIBILIDAD' }
  },
  {
    id: 'tema-mat-ari-divisibilidad',
    campId: 'camp-mat-aritmetica',
    order: 4,
    title: 'MCM y MCD (Coincidencias y Repartos)',
    subtitle: 'Cómo hallar MCM y MCD y cuándo usar cada uno',
    prerequisiteTopicId: 'tema-mat-ari-primos',
    unlockThresholdPct: 70,
    microLessonSummary: 'Usa MCM cuando dos eventos periódicos vuelven a coincidir; usa MCD cuando repartes en grupos máximos iguales.',
    goldenRule: '$\\text{MCM}(a,b) = \\frac{a \\cdot b}{\\text{MCD}(a,b)}$.',
    mashalAnalogy: 'El MCM es cuando dos relojes con distinto ritmo vuelven a sonar juntos.',
    workedExample: 'Buses cada 6 min y 8 min coinciden en $\\text{MCM}(6,8) = 24$ min.',
    topTrapWarning: 'Confundir MCM (siempre ≥ al mayor) con MCD (siempre ≤ al menor).',
    generator: { engine: 'MATH', templateId: 'ARITMETICA_MCM_MCD' }
  },
  {
    id: 'tema-mat-ari-potencias',
    campId: 'camp-mat-aritmetica',
    order: 5,
    title: 'Potencias y Raíces Exactas',
    subtitle: 'Cuadrados, cubos, raíz cuadrada y raíz cúbica',
    prerequisiteTopicId: 'tema-mat-ari-divisibilidad',
    unlockThresholdPct: 70,
    microLessonSummary: 'Una potencia multiplica la base por sí misma tantas veces como indique el exponente. La raíz hace exactamente el camino de regreso.',
    goldenRule: '$2^3 = 2\\cdot 2\\cdot 2 = 8$ (NO $2\\times 3$). $\\sqrt{144} = 12$ porque $12^2 = 144$.',
    mashalAnalogy: 'Elevar al cuadrado es armar un cuadrado con lado $n$; sacar raíz es preguntar cuánto mide el lado.',
    workedExample: '$\\sqrt{81} + 2^3 = 9 + 8 = 17$.',
    topTrapWarning: 'Multiplicar base por exponente (decir $3^2 = 6$ o $2^3 = 6$). ¡Es multiplicación repetida!',
    generator: { engine: 'MATH_APPLIED', templateId: 'ARI_POTENCIAS_RAICES' }
  },
  {
    id: 'tema-mat-ari-notacion',
    campId: 'camp-mat-aritmetica',
    order: 6,
    title: 'Notación Científica',
    subtitle: 'Potencias de 10 y lectura rápida',
    prerequisiteTopicId: 'tema-mat-ari-potencias',
    unlockThresholdPct: 70,
    microLessonSummary: 'Deja exactamente un dígito entre 1 y 9 antes de la coma y cuenta cuántos lugares la moviste.',
    goldenRule: '$a \\times 10^n$ con $1 \\le a < 10$.',
    mashalAnalogy: 'El exponente cuenta los pasos que dio la coma para ubicarse detrás del primer dígito.',
    workedExample: '$45\\,000 = 4.5 \\times 10^4$ (la coma saltó 4 lugares a la izquierda).',
    topTrapWarning: 'Dejar dos cifras antes de la coma (como $45 \\times 10^3$): en notación científica estricta debe ser $4.5 \\times 10^4$.',
    generator: { engine: 'MATH', templateId: 'ARITMETICA_NOTACION_CIENTIFICA' }
  },

  // ---- CAMPAMENTO 9: ÁLGEBRA BÁSICA Y POLINOMIOS ----
  {
    id: 'tema-mat-alg-semejantes',
    campId: 'camp-mat-algebra',
    order: 1,
    title: 'Términos Semejantes y Expresiones',
    subtitle: 'Suma y resta de monomios con igual parte literal',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Solo puedes sumar o restar términos que tengan la misma letra y el mismo exponente.',
    goldenRule: '$ax + cx = (a+c)x$ (nunca mezcles $x$ con $y$ en una suma).',
    mashalAnalogy: 'Puedes sumar 3 manzanas + 4 manzanas = 7 manzanas, pero no puedes sumar manzanas con peras.',
    workedExample: '$(5x + 3y) + (2x - y) = 7x + 2y$.',
    topTrapWarning: 'Escribir $7x + 2y = 9xy$. ¡Error! Son términos distintos.',
    generator: { engine: 'MATH_APPLIED', templateId: 'ALG_TERMINOS_SEMEJANTES' }
  },
  {
    id: 'tema-mat-alg-valor-num',
    campId: 'camp-mat-algebra',
    order: 2,
    title: 'Valor Numérico de Polinomios',
    subtitle: 'Sustituir x respetando exponentes primero',
    prerequisiteTopicId: 'tema-mat-alg-semejantes',
    unlockThresholdPct: 70,
    microLessonSummary: 'Reemplaza la letra $x$ por el número dado entre paréntesis y resuelve primero las potencias antes de multiplicar.',
    goldenRule: 'En $ax^2 + b$: primero elevas $x^2$, después multiplicas por $a$ y al final sumas $b$.',
    mashalAnalogy: 'Un polinomio es una máquina: metes un número por la ranura $x$ y sale el resultado procesado.',
    workedExample: 'Para $P(x) = 3x^2 + 5$ con $x = 2$: $3(2^2) + 5 = 3(4) + 5 = 17$.',
    topTrapWarning: 'Multiplicar $3 \\times 2 = 6$ y luego elevar $6^2 = 36$. ¡La potencia afecta solo a la $x$!',
    generator: { engine: 'MATH_APPLIED', templateId: 'ALG_VALOR_NUMERICO' }
  },
  {
    id: 'tema-mat-exponentes',
    campId: 'camp-mat-algebra',
    order: 3,
    title: 'Leyes de Exponentes',
    subtitle: 'Potencias con igual base y simplificación',
    prerequisiteTopicId: 'tema-mat-alg-valor-num',
    unlockThresholdPct: 70,
    microLessonSummary: 'Producto de bases iguales suma exponentes; cociente resta; potencia de potencia multiplica.',
    goldenRule: '$a^m \\cdot a^n = a^{m+n},\\; (a^m)^n = a^{m\\cdot n}$.',
    mashalAnalogy: 'Multiplicar potencias de la misma base solo junta sus contadores de factores.',
    workedExample: '$x^3 \\cdot x^4 = x^{3+4} = x^7$ y $(x^3)^2 = x^{3\\cdot 2} = x^6$.',
    topTrapWarning: 'Multiplicar los exponentes en $x^3 \\cdot x^4$ y escribir $x^{12}$ en vez de $x^7$.',
    generator: { engine: 'MATH', templateId: 'ALGEBRA_POTENCIAS_EXPONENTES' }
  },
  {
    id: 'tema-mat-alg-mult-div',
    campId: 'camp-mat-algebra',
    order: 4,
    title: 'Multiplicación y División de Monomios y Polinomios',
    subtitle: 'Propiedad distributiva algebraica 3x(2x + 5) y cocientes',
    prerequisiteTopicId: 'tema-mat-exponentes',
    unlockThresholdPct: 70,
    microLessonSummary: 'Al multiplicar o dividir expresiones algebraicas, opera primero los números (coeficientes) y luego las letras iguales sumando o restando sus exponentes.',
    goldenRule: 'Números se multiplican/dividen normal · Exponentes de igual letra se SUMAN en × y se RESTAN en ÷.',
    mashalAnalogy: 'Cada término tiene 2 pisos: planta baja (los números) y segundo piso (los exponentes); nunca los mezcles.',
    workedExample: '$3x(2x + 5) = 6x^2 + 15x$ · $\\frac{12x^5}{3x^2} = 4x^3$.',
    topTrapWarning: 'Olvidar sumar los exponentes de $x \\cdot x = x^2$ y escribir $6x + 15x$.',
    generator: { engine: 'MATH_APPLIED', templateId: 'ALG_MULT_DIV_MONOMIOS' }
  },

  // ---- CAMPAMENTO 10: PRODUCTOS NOTABLES Y FACTORIZACIÓN I (CASOS I–IV) ----
  {
    id: 'tema-mat-fac-comun',
    campId: 'camp-mat-factorizacion',
    order: 1,
    title: 'Caso I: Factor Común Monomio y Polinomio',
    subtitle: 'El primer paso obligatorio antes de cualquier otro caso',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Antes de probar cualquier fórmula, mira si todos los términos comparten un número divisor (MCD) o una letra repetida con menor exponente.',
    goldenRule: 'Saca afuera el MCD de los coeficientes y las letras repetidas con MENOR exponente.',
    mashalAnalogy: 'Si todos tus amigos llevan la misma mochila, la ponen en una sola caja común afuera del paréntesis.',
    workedExample: '$6x^2 + 9x = 3x(2x + 3)$.',
    topTrapWarning: 'Sacar un factor demasiado pequeño (como $3$ sin sacar la $x$) dejando la factorización incompleta.',
    generator: { engine: 'MATH_APPLIED', templateId: 'FAC_FACTOR_COMUN' }
  },
  {
    id: 'tema-mat-fac-agrupacion',
    campId: 'camp-mat-factorizacion',
    order: 2,
    title: 'Caso II: Factor Común por Agrupación de Términos',
    subtitle: 'Armar parejas que compartan un paréntesis idéntico',
    prerequisiteTopicId: 'tema-mat-fac-comun',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cuando no hay un factor común para todos los términos, los agrupas en parejas (2 y 2), sacas factor común en cada pareja y luego sacas el paréntesis repetido.',
    goldenRule: 'En agrupación, los dos paréntesis internos deben quedar IDÉNTICOS.',
    mashalAnalogy: 'Es como ordenar 4 amigos en dos equipos para descubrir que ambos llevan la misma camiseta.',
    workedExample: '$ax + ay + bx + by = a(x+y) + b(x+y) = (x+y)(a+b)$.',
    topTrapWarning: 'No cambiar los signos dentro del paréntesis cuando sacas un signo menos afuera.',
    generator: { engine: 'MATH_APPLIED', templateId: 'FAC_AGRUPACION' }
  },
  {
    id: 'tema-mat-prod-notables',
    campId: 'camp-mat-factorizacion',
    order: 3,
    title: 'Productos Notables (Binomio al Cuadrado)',
    subtitle: 'Expansión rápida de (x + a)² sin olvidar el término central',
    prerequisiteTopicId: 'tema-mat-fac-agrupacion',
    unlockThresholdPct: 70,
    microLessonSummary: 'Elevar un binomio al cuadrado siempre produce 3 términos: el primero al cuadrado, el DOBLE del primero por el segundo, y el segundo al cuadrado.',
    goldenRule: '$(a + b)^2 = a^2 + 2ab + b^2$.',
    mashalAnalogy: 'Imagina un cuadrado dividido en 4 piezas: siempre aparecen 2 rectángulos medianos ($2ab$).',
    workedExample: '$(x + 3)^2 = x^2 + 2(x)(3) + 3^2 = x^2 + 6x + 9$.',
    topTrapWarning: 'Escribir $(x + 3)^2 = x^2 + 9$ olvidando el término central $6x$.',
    generator: { engine: 'MATH_APPLIED', templateId: 'ALG_PRODUCTOS_NOTABLES' }
  },
  {
    id: 'tema-mat-fac-tcp',
    campId: 'camp-mat-factorizacion',
    order: 4,
    title: 'Caso III: Trinomio Cuadrado Perfecto (TCP)',
    subtitle: 'El camino inverso del binomio al cuadrado',
    prerequisiteTopicId: 'tema-mat-prod-notables',
    unlockThresholdPct: 70,
    microLessonSummary: 'Sacas raíz cuadrada al primero y al último término; si el doble de su producto es igual al término central, escribes el binomio al cuadrado.',
    goldenRule: '$a^2 \\pm 2ab + b^2 = (a \\pm b)^2$.',
    mashalAnalogy: 'Es como comprobar que una galleta redonda es perfecta midiendo los bordes y el relleno del centro.',
    workedExample: '$x^2 + 6x + 9 = (x + 3)^2$ porque $2 \\cdot x \\cdot 3 = 6x$.',
    topTrapWarning: 'No verificar el término central ($2ab$) antes de cerrar el paréntesis al cuadrado.',
    generator: { engine: 'MATH_APPLIED', templateId: 'FAC_TCP' }
  },
  {
    id: 'tema-mat-dif-cuadrados',
    campId: 'camp-mat-factorizacion',
    order: 5,
    title: 'Caso IV: Diferencia de Cuadrados (a² − b²)',
    subtitle: 'Factorización relámpago en suma por diferencia',
    prerequisiteTopicId: 'tema-mat-fac-tcp',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cuando ves dos cuadrados separados por un signo MENOS, sacas ambas raíces y escribes suma por diferencia.',
    goldenRule: '$a^2 - b^2 = (a + b)(a - b)$.',
    mashalAnalogy: 'Es como abrir un cierre relámpago en dos mitades espejo: una con $+$ y otra con $-$.',
    workedExample: '$x^2 - 25 = (x + 5)(x - 5)$.',
    topTrapWarning: 'Intentar aplicar esta regla a una SUMA de cuadrados ($x^2 + 25$ no se factoriza así en reales).',
    generator: { engine: 'MATH_APPLIED', templateId: 'ALG_FACTOR_COMUN_DIF' }
  },

  // ---- CAMPAMENTO 11: FACTORIZACIÓN II (TRINOMIOS, CUBOS Y RUFFINI) ----
  {
    id: 'tema-mat-factorizacion',
    campId: 'camp-mat-factorizacion-2',
    order: 1,
    title: 'Caso VI: Trinomio x² + bx + c',
    subtitle: 'Dos números que sumen b y multipliquen c',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Busca dos números que multiplicados den $c$ y sumados den $b$.',
    goldenRule: '$x^2 + (p+q)x + pq = (x+p)(x+q)$.',
    mashalAnalogy: 'Factorizar es desarmar un producto en sus dos piezas originales.',
    workedExample: '$x^2 + 5x + 6$: buscamos 2 números que sumen 5 y multipliquen 6 → $2$ y $3$ → $(x+2)(x+3)$.',
    topTrapWarning: 'Confundir los signos de las raíces: si $(x+2)(x+3)=0$, las soluciones son $x=-2$ y $x=-3$.',
    generator: { engine: 'MATH', templateId: 'ALGEBRA_FACTORIZACION_CUADRATICA' }
  },
  {
    id: 'tema-mat-fac-aspa',
    campId: 'camp-mat-factorizacion-2',
    order: 2,
    title: 'Caso VII: Trinomio ax² + bx + c (Aspa Simple)',
    subtitle: 'Cuando x² tiene un coeficiente distinto de 1',
    prerequisiteTopicId: 'tema-mat-factorizacion',
    unlockThresholdPct: 70,
    microLessonSummary: 'Descompones el primer término ($ax^2$) y el último ($c$) en columnas, multiplicas en aspa (cruz) y verificas que la suma dé exactamente el término central $bx$.',
    goldenRule: 'Producto en cruz de los extremos = término central $bx$.',
    mashalAnalogy: 'Es como armar una X: si las dos diagonales suman el número del medio, encontraste los paréntesis.',
    workedExample: '$2x^2 + 5x + 2 = (2x + 1)(x + 2)$ porque $(2x)(2) + (x)(1) = 5x$.',
    topTrapWarning: 'Leer los paréntesis en diagonal en vez de leerlos en línea recta horizontal.',
    generator: { engine: 'MATH_APPLIED', templateId: 'FAC_ASPA_SIMPLE' }
  },
  {
    id: 'tema-mat-fac-cubos',
    campId: 'camp-mat-factorizacion-2',
    order: 3,
    title: 'Caso IX: Suma y Diferencia de Cubos (a³ ± b³)',
    subtitle: 'Fórmula de signos: Mismo · Opuesto · Positivo',
    prerequisiteTopicId: 'tema-mat-fac-aspa',
    unlockThresholdPct: 70,
    microLessonSummary: 'Saca la raíz cúbica de ambos términos; arma un paréntesis corto (con el mismo signo) y un paréntesis largo (con signo opuesto en el medio y último positivo).',
    goldenRule: '$a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)$.',
    mashalAnalogy: 'El truco MOP te salva: Mismo signo, Opuesto en el medio, Positivo al final.',
    workedExample: '$x^3 + 8 = (x + 2)(x^2 - 2x + 4)$.',
    topTrapWarning: 'Poner un 2 delante de $ab$ en el segundo paréntesis (en cubos es solo $ab$).',
    generator: { engine: 'MATH_APPLIED', templateId: 'FAC_SUMA_DIF_CUBOS' }
  },
  {
    id: 'tema-mat-fac-ruffini',
    campId: 'camp-mat-factorizacion-2',
    order: 4,
    title: 'Regla de Ruffini y Polinomios de Grado 3',
    subtitle: 'División sintética rápida para encontrar factores exactos',
    prerequisiteTopicId: 'tema-mat-fac-cubos',
    unlockThresholdPct: 70,
    microLessonSummary: 'Prueba los divisores del término independiente en la tabla de Ruffini. Cuando el resto da 0, encontraste un factor $(x - r)$ y bajas el grado del polinomio.',
    goldenRule: 'Resto $0$ al probar $x = r \\implies (x - r)$ es factor exacto.',
    mashalAnalogy: 'Es como ir pelando una cebolla capa por capa hasta llegar al núcleo.',
    workedExample: '$x^3 - 6x^2 + 11x - 6 = (x - 1)(x - 2)(x - 3)$.',
    topTrapWarning: 'Olvidar escribir un $0$ en la tabla cuando falta un término del polinomio (como $x^2$).',
    generator: { engine: 'MATH_APPLIED', templateId: 'FAC_RUFFINI' }
  },

  // ---- CAMPAMENTO 11: ECUACIONES (1° Y 2° GRADO — 5 LECCIONES) ----
  {
    id: 'tema-mat-ecuaciones-lineales',
    campId: 'camp-mat-ecuaciones',
    order: 1,
    title: 'Ecuaciones Lineales (1° Grado)',
    subtitle: 'Despeje seguro de la incógnita x en balanza',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Para despejar x, haz la operación contraria en ambos lados de la balanza hasta dejar la x sola.',
    goldenRule: '$ax + b = c \\Rightarrow x = \\frac{c - b}{a}$.',
    mashalAnalogy: 'Una ecuación es una balanza: lo que haces en un platillo debes hacerlo en el otro.',
    workedExample: '$3x - 7 = 14$ → sumas 7: $3x = 21$ → divides entre 3: $x = 7$.',
    topTrapWarning: 'Olvidar cambiar el signo al trasladar un término al otro lado del igual.',
    generator: { engine: 'MATH', templateId: 'ALGEBRA_ECUACIONES_LINEALES' }
  },
  {
    id: 'tema-mat-ec-parentesis',
    campId: 'camp-mat-ecuaciones',
    order: 2,
    title: 'Ecuaciones con Paréntesis (Propiedad Distributiva)',
    subtitle: 'Multiplica el número de afuera por todo lo de adentro',
    prerequisiteTopicId: 'tema-mat-ecuaciones-lineales',
    unlockThresholdPct: 70,
    microLessonSummary: 'Antes de mover términos, elimina los paréntesis multiplicando el factor externo por CADA término interno (o dividiendo ambos lados).',
    goldenRule: '$k(x + a) = kx + ka$ (no olvides multiplicar el segundo término).',
    mashalAnalogy: 'Si compras 3 combos iguales de (hamburguesa + soda), recibes 3 hamburguesas Y 3 sodas.',
    workedExample: '$3(x + 2) = 21 \\Rightarrow 3x + 6 = 21 \\Rightarrow 3x = 15 \\Rightarrow x = 5$.',
    topTrapWarning: 'Escribir $3(x + 2) = 3x + 2$ olvidando multiplicar $3 \\times 2 = 6$.',
    generator: { engine: 'MATH_APPLIED', templateId: 'EC_PARENTESIS_DISTRIBUTIVA' }
  },
  {
    id: 'tema-mat-ec-fracc',
    campId: 'camp-mat-ecuaciones',
    order: 3,
    title: 'Ecuaciones con Fracciones',
    subtitle: 'Cómo eliminar denominadores limpiamente',
    prerequisiteTopicId: 'tema-mat-ec-parentesis',
    unlockThresholdPct: 70,
    microLessonSummary: 'Primero despeja sumas o restas sueltas; luego el número que está dividiendo a la $x$ pasa multiplicando al otro lado.',
    goldenRule: '$\\frac{x}{d} + b = c \\Rightarrow x = (c - b) \\cdot d$.',
    mashalAnalogy: 'Primero quitas las capas externas (sumas/restas) y al final liberas el denominador.',
    workedExample: '$\\frac{x}{3} + 2 = 6 \\Rightarrow \\frac{x}{3} = 4 \\Rightarrow x = 12$.',
    topTrapWarning: 'Multiplicar por el denominador sin haber restado primero el término independiente.',
    generator: { engine: 'MATH_APPLIED', templateId: 'ALG_ECUACIONES_FRACC' }
  },
  {
    id: 'tema-mat-ec-planteo',
    campId: 'camp-mat-ecuaciones',
    order: 4,
    title: 'Problemas de Planteo e Inecuaciones (>, <)',
    subtitle: 'Traduce lenguaje verbal a ecuaciones y resuelve desigualdades',
    prerequisiteTopicId: 'tema-mat-ec-fracc',
    unlockThresholdPct: 70,
    microLessonSummary: 'Traduce palabra por palabra: "doble" es $2x$, "triple" es $3x$, "aumentado" es $+$. En inecuaciones se despeja igual que una ecuación.',
    goldenRule: 'Doble $= 2x$, aumentado $= +$, disminuido $= -$. En $2x - 3 > 7 \\Rightarrow x > 5$.',
    mashalAnalogy: 'Plantear una ecuación es traducir una historia del español al idioma matemático.',
    workedExample: '"El doble de un número más 5 es 19": $2x + 5 = 19 \\Rightarrow x = 7$.',
    topTrapWarning: 'Voltear el signo de la inecuación cuando el coeficiente de $x$ es positivo.',
    generator: { engine: 'MATH_APPLIED', templateId: 'EC_PLANTEO_INECUACIONES' }
  },
  {
    id: 'tema-mat-ec-cuadraticas',
    campId: 'camp-mat-ecuaciones',
    order: 5,
    title: 'Ecuaciones Cuadráticas (2° Grado)',
    subtitle: 'Raíces por factorización y fórmula general',
    prerequisiteTopicId: 'tema-mat-ec-planteo',
    unlockThresholdPct: 70,
    microLessonSummary: 'Una ecuación cuadrática tiene hasta 2 soluciones. Factorízala como $(x - r_1)(x - r_2) = 0$ o usa la fórmula general.',
    goldenRule: '$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$.',
    mashalAnalogy: 'Una parábola puede cruzar el piso en dos puntos: esos dos cruces son tus dos raíces.',
    workedExample: '$x^2 - 5x + 6 = 0 \\Rightarrow (x-2)(x-3)=0 \\Rightarrow x = 2$ y $x = 3$.',
    topTrapWarning: 'No cambiar el signo al sacar la raíz del paréntesis: $(x-2)=0$ da $x=+2$, no $-2$.',
    generator: { engine: 'MATH_APPLIED', templateId: 'ALG_CUADRATICA_FORMULA' }
  },

  // ---- CAMPAMENTO 12: SISTEMAS DE ECUACIONES 2×2 (3 MÉTODOS + PROBLEMAS) ----
  {
    id: 'tema-mat-sistemas-sustitucion',
    campId: 'camp-mat-sistemas',
    order: 1,
    title: 'Método de Sustitución',
    subtitle: 'Ideal cuando una letra ya está despejada (ej. y = 2x)',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Si ya conoces a qué equivale una letra (ej. $y = 2x$), sustitúyela en la segunda ecuación para quedarte con una sola incógnita.',
    goldenRule: 'Despeja una variable → Sustitúyela en la otra ecuación → Resuelve.',
    mashalAnalogy: 'Es como cambiar un billete de Bs. 20 por dos de Bs. 10 para poder pagar exacto.',
    workedExample: '$y = 2x$ y $x + y = 15 \\Rightarrow x + 2x = 15 \\Rightarrow 3x = 15 \\Rightarrow x = 5$.',
    topTrapWarning: 'Olvidar sumar la $x$ original al reemplazar ($x + 2x = 3x$, no $2x$).',
    generator: { engine: 'MATH_APPLIED', templateId: 'SIS_SUSTITUCION' }
  },
  {
    id: 'tema-mat-sistemas-igualacion',
    campId: 'camp-mat-sistemas',
    order: 2,
    title: 'Método de Igualación',
    subtitle: 'Despeja la misma letra en ambas ecuaciones e iguálalas',
    prerequisiteTopicId: 'tema-mat-sistemas-sustitucion',
    unlockThresholdPct: 70,
    microLessonSummary: 'Si ambas ecuaciones tienen despejada la misma letra ($y = \\dots$ y $y = \\dots$), entonces sus dos lados derechos deben ser iguales.',
    goldenRule: 'Si $y = A$ y $y = B$, entonces $A = B$.',
    mashalAnalogy: 'Si dos caminos distintos miden lo mismo que el puente $y$, entonces ambos caminos miden igual entre sí.',
    workedExample: '$y = x + 3$ y $y = 2x - 1 \\Rightarrow x + 3 = 2x - 1 \\Rightarrow x = 4$.',
    topTrapWarning: 'Despejar $y$ en una ecuación y $x$ en la otra (para igualar debe ser la MISMA letra).',
    generator: { engine: 'MATH_APPLIED', templateId: 'SIS_IGUALACION' }
  },
  {
    id: 'tema-mat-sistemas',
    campId: 'camp-mat-sistemas',
    order: 3,
    title: 'Método de Reducción (Eliminación)',
    subtitle: 'Suma o resta ecuaciones para eliminar una letra',
    prerequisiteTopicId: 'tema-mat-sistemas-igualacion',
    unlockThresholdPct: 70,
    microLessonSummary: 'Suma o resta las dos ecuaciones para eliminar una variable al instante y despeja la otra.',
    goldenRule: 'Elimina una incógnita primero, luego sustituye para hallar la segunda.',
    mashalAnalogy: 'Dos pistas independientes te revelan exactamente el precio de cada producto.',
    workedExample: '$x + y = 10$ y $x - y = 2$ → sumamos ambas: $2x = 12 \\Rightarrow x = 6$, luego $y = 4$.',
    topTrapWarning: 'Hallar solo $x$ y olvidar calcular $y$ (o no verificar en ambas ecuaciones).',
    generator: { engine: 'MATH', templateId: 'ALGEBRA_SISTEMAS_2X2' }
  },
  {
    id: 'tema-mat-sistemas-problemas',
    campId: 'camp-mat-sistemas',
    order: 4,
    title: 'Problemas Reales con 2 Incógnitas',
    subtitle: 'Traduce enunciados de suma y diferencia a ecuaciones',
    prerequisiteTopicId: 'tema-mat-sistemas',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cuando conoces la suma ($S$) y la diferencia ($D$) de dos cantidades, el sistema se resuelve en 1 paso: el mayor es $(S+D)/2$.',
    goldenRule: '$x + y = S,\\; x - y = D \\Rightarrow x = \\frac{S+D}{2},\\; y = \\frac{S-D}{2}$.',
    mashalAnalogy: 'Si entre dos hermanos suman 14 años y se llevan 2 años, el mayor tiene $(14+2)/2 = 8$ años.',
    workedExample: 'Suma = 12, diferencia = 4 → mayor = $(12+4)/2 = 8$, menor = $4$.',
    topTrapWarning: 'Responder el número menor cuando el enunciado pregunta por el mayor.',
    generator: { engine: 'MATH_APPLIED', templateId: 'ALG_SISTEMAS_PROBLEMAS' }
  },

  // ---- CAMPAMENTO 13: GEOMETRÍA PLANA (5 LECCIONES ESPECÍFICAS) ----
  {
    id: 'tema-mat-geo-angulos',
    campId: 'camp-mat-geometria',
    order: 1,
    title: 'Ángulos: Complementarios, Suplementarios y Opuestos',
    subtitle: 'Reglas de 90°, 180° y rectas cruzadas en X',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Antes de entrar a figuras, domina los 3 secretos de los ángulos: complementarios suman 90°, suplementarios sobre una recta suman 180° y los opuestos por el vértice siempre miden igual.',
    goldenRule: 'Complementarios $= 90^\\circ$ · Suplementarios $= 180^\\circ$ · Opuestos en X $=$ Iguales.',
    mashalAnalogy: 'Un ángulo de 90° es la esquina de una hoja; 180° es una línea recta abierta por completo.',
    workedExample: 'Si un ángulo sobre una recta mide $130^\\circ$, su vecino mide $180^\\circ - 130^\\circ = 50^\\circ$.',
    topTrapWarning: 'Confundir complementario ($90^\\circ$) con suplementario ($180^\\circ$).',
    generator: { engine: 'MATH_APPLIED', templateId: 'GEO_ANGULOS_PARALELAS' }
  },
  {
    id: 'tema-mat-geometria-plana',
    campId: 'camp-mat-geometria',
    order: 2,
    title: 'Áreas y Ángulos de Triángulos',
    subtitle: 'Base por altura entre 2 y suma de 180°',
    prerequisiteTopicId: 'tema-mat-geo-angulos',
    unlockThresholdPct: 70,
    microLessonSummary: 'Los ángulos internos de todo triángulo suman $180^\\circ$ y su área es base por altura dividido entre 2.',
    goldenRule: '$A_{\\triangle} = \\frac{b \\cdot h}{2},\\; \\alpha + \\beta + \\gamma = 180^\\circ$.',
    mashalAnalogy: 'Todo triángulo es exactamente la mitad de un rectángulo con la misma base y altura.',
    workedExample: 'Triángulo de base $10\\text{ cm}$ y altura $6\\text{ cm}$: $A = \\frac{10 \\times 6}{2} = 30\\text{ cm}^2$.',
    topTrapWarning: 'Olvidar dividir entre 2 al calcular el área de un triángulo.',
    generator: { engine: 'MATH', templateId: 'GEOMETRIA_AREAS_ANGULOS' }
  },
  {
    id: 'tema-mat-geo-cuadrilateros',
    campId: 'camp-mat-geometria',
    order: 3,
    title: 'Cuadriláteros y Polígonos (Trapecio, Rombo)',
    subtitle: 'Fórmulas de trapecio, rombo y suma de ángulos internos',
    prerequisiteTopicId: 'tema-mat-geometria-plana',
    unlockThresholdPct: 70,
    microLessonSummary: 'Aprende las fórmulas clave del trapecio, el rombo y cómo calcular la suma de ángulos internos de cualquier polígono de $n$ lados.',
    goldenRule: 'Trapecio: $\\frac{(B+b)h}{2}$ · Rombo: $\\frac{D\\cdot d}{2}$ · Polígono: $(n-2)\\cdot 180^\\circ$.',
    mashalAnalogy: 'Un polígono se puede cortar en $(n-2)$ triángulos, cada uno de $180^\\circ$.',
    workedExample: 'Pentágono ($n=5$): $(5-2) \\times 180^\\circ = 540^\\circ$.',
    topTrapWarning: 'Olvidar dividir entre 2 en el trapecio y el rombo.',
    generator: { engine: 'MATH_APPLIED', templateId: 'GEO_CUADRILATEROS_POLIGONOS' }
  },
  {
    id: 'tema-mat-pitagoras',
    campId: 'camp-mat-geometria',
    order: 4,
    title: 'Teorema de Pitágoras',
    subtitle: 'Triángulos rectángulos y ternas pitagóricas',
    prerequisiteTopicId: 'tema-mat-geo-cuadrilateros',
    unlockThresholdPct: 70,
    microLessonSummary: 'La hipotenusa siempre es el lado más largo (frente al ángulo de 90°).',
    goldenRule: '$a^2 + b^2 = c^2$.',
    mashalAnalogy: 'La escalera apoyada en la pared siempre es más larga que la altura o la distancia al piso.',
    workedExample: 'Catetos $3$ y $4$ → $c = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$.',
    topTrapWarning: 'Olvidar sacar la raíz cuadrada al final (responder 25 en vez de 5).',
    generator: { engine: 'MATH', templateId: 'GEOMETRIA_PITAGORAS' }
  },
  {
    id: 'tema-mat-circunferencia',
    campId: 'camp-mat-geometria',
    order: 5,
    title: 'Circunferencia: Área y Perímetro',
    subtitle: 'Radio vs. diámetro y fórmulas con π',
    prerequisiteTopicId: 'tema-mat-pitagoras',
    unlockThresholdPct: 70,
    microLessonSummary: 'Si el problema te da el diámetro, divídelo entre 2 inmediatamente para hallar el radio.',
    goldenRule: '$r = D/2,\\; A = \\pi r^2,\\; P = 2\\pi r$.',
    mashalAnalogy: 'El radio es el largo de una porción de pizza desde el centro hasta el borde.',
    workedExample: 'Círculo de radio $r = 5\\text{ cm}$ → Área = $\\pi(5)^2 = 25\\pi\\text{ cm}^2$.',
    topTrapWarning: 'Usar el diámetro en vez del radio en $A = \\pi r^2$.',
    generator: { engine: 'MATH', templateId: 'GEOMETRIA_CIRCUNFERENCIA_AREAS' }
  },

  // ---- CAMPAMENTO 15: GEOMETRÍA DEL ESPACIO (3D — 4 LECCIONES) ----
  {
    id: 'tema-mat-geo3d-cubos',
    campId: 'camp-mat-geo-espacio',
    order: 1,
    title: 'Cubos y Prismas Rectangulares',
    subtitle: 'Volumen 3D = largo × ancho × alto',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'El volumen mide cuánto espacio cabe adentro de una caja o cubo. En un cubo de arista $a$, sus 3 dimensiones son iguales: $V = a^3$.',
    goldenRule: '$V_{\\text{cubo}} = a^3$ · $V_{\\text{prisma}} = A_{\\text{base}} \\cdot h$.',
    mashalAnalogy: 'Es como contar cuántos cubitos de $1\\text{ cm}^3$ caben dentro de una caja.',
    workedExample: 'Cubo de arista $4\\text{ cm}$: $V = 4 \\times 4 \\times 4 = 64\\text{ cm}^3$.',
    topTrapWarning: 'Multiplicar $4 \\times 3 = 12$ en lugar de $4^3 = 64$.',
    generator: { engine: 'MATH_APPLIED', templateId: 'GEO3D_PRISMAS_CUBOS' }
  },
  {
    id: 'tema-mat-geometria-espacio',
    campId: 'camp-mat-geo-espacio',
    order: 2,
    title: 'Volumen de Cilindros',
    subtitle: 'Área del círculo base por la altura',
    prerequisiteTopicId: 'tema-mat-geo3d-cubos',
    unlockThresholdPct: 70,
    microLessonSummary: 'Para cualquier cilindro, calcula el área del círculo de la base ($\\pi r^2$) y multiplícala por la altura $h$.',
    goldenRule: '$V_{\\text{cilindro}} = \\pi r^2 h$.',
    mashalAnalogy: 'Es como apilar monedas iguales: el área de una moneda por la altura de la torre.',
    workedExample: 'Cilindro con $r = 3$ y $h = 5$ → $V = \\pi (3^2)(5) = 45\\pi$.',
    topTrapWarning: 'Multiplicar el radio por 2 ($2r$) en lugar de elevarlo al cuadrado ($r^2$).',
    generator: { engine: 'MATH', templateId: 'GEOMETRIA_VOLUMENES_SOLIDOS' }
  },
  {
    id: 'tema-mat-geo3d-cono',
    campId: 'camp-mat-geo-espacio',
    order: 3,
    title: 'Conos y Pirámides (Factor 1/3)',
    subtitle: 'Cuerpos terminados en punta',
    prerequisiteTopicId: 'tema-mat-geometria-espacio',
    unlockThresholdPct: 70,
    microLessonSummary: 'Todo sólido que termina en punta (cono o pirámide) guarda exactamente la tercera parte del volumen de su cilindro o prisma correspondiente.',
    goldenRule: '$V_{\\text{cono}} = \\frac{1}{3}\\pi r^2 h$.',
    mashalAnalogy: 'Necesitas llenar exactamente 3 conos de helado con agua para llenar 1 vaso cilíndrico del mismo radio y altura.',
    workedExample: 'Cono con $r = 3$ y $h = 5$ → $V = \\frac{1}{3}\\pi(9)(5) = 15\\pi$.',
    topTrapWarning: 'Olvidar dividir entre 3 y dar el volumen del cilindro completo.',
    generator: { engine: 'MATH_APPLIED', templateId: 'GEO3D_CONO_ESFERA' }
  },
  {
    id: 'tema-mat-geo3d-esfera',
    campId: 'camp-mat-geo-espacio',
    order: 4,
    title: 'Esferas y Área Superficial Total (3D)',
    subtitle: 'Volumen de la esfera (4/3 πr³) y caras externas',
    prerequisiteTopicId: 'tema-mat-geo3d-cono',
    unlockThresholdPct: 70,
    microLessonSummary: 'Distingue claramente el VOLUMEN (espacio interno en $\\text{cm}^3$) del ÁREA SUPERFICIAL (papel necesario para envolver por fuera en $\\text{cm}^2$).',
    goldenRule: 'Esfera: $V = \\frac{4}{3}\\pi r^3$, $A = 4\\pi r^2$ · Cubo: $A_{\\text{total}} = 6a^2$.',
    mashalAnalogy: 'El volumen es el aire dentro de un balón; el área superficial es el cuero que lo cubre por fuera.',
    workedExample: 'Esfera de radio $r = 3$: $V = \\frac{4}{3}\\pi(27) = 36\\pi$.',
    topTrapWarning: 'Confundir $4\\pi r^2$ (área) con $\\frac{4}{3}\\pi r^3$ (volumen).',
    generator: { engine: 'MATH_APPLIED', templateId: 'GEO3D_ESFERA_AREA_TOTAL' }
  },

  // ---- CAMPAMENTO 16: TRIGONOMETRÍA 1 (5 LECCIONES) ----
  {
    id: 'tema-mat-trig-lados',
    campId: 'camp-mat-trigonometria',
    order: 1,
    title: 'Identificar Cateto Opuesto, Adyacente e Hipotenusa',
    subtitle: 'El mapa antes de usar seno, coseno y tangente',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Antes de aplicar cualquier fórmula trigonométrica, identifica el lado frente a 90° (Hipotenusa), el lado frente a tu ángulo θ (Opuesto) y el vecino (Adyacente).',
    goldenRule: '$H$ = frente a $90^\\circ$ · $CO$ = frente a $\\theta$ · $CA$ = pegado a $\\theta$.',
    mashalAnalogy: 'Es como señalar en tu barrio: la casa de enfrente (opuesto) y la casa vecina (adyacente).',
    workedExample: 'En un triángulo $3$–$4$–$5$: $H = 5$, y desde el ángulo frente a $3$, $CO = 3$ y $CA = 4$.',
    topTrapWarning: 'Creer que el cateto opuesto es siempre el lado vertical aunque cambies de ángulo.',
    generator: { engine: 'MATH_APPLIED', templateId: 'TRIG1_CATETOS_HIPOTENUSA' }
  },
  {
    id: 'tema-mat-trig-radianes',
    campId: 'camp-mat-trigonometria',
    order: 2,
    title: 'Grados y Radianes',
    subtitle: 'Conversión rápida con π = 180°',
    prerequisiteTopicId: 'tema-mat-trig-lados',
    unlockThresholdPct: 70,
    microLessonSummary: 'Media vuelta son $180^\\circ$ y equivale exactamente a $\\pi$ radianes.',
    goldenRule: '$\\text{rad} = \\text{grados} \\cdot \\frac{\\pi}{180^\\circ}$.',
    mashalAnalogy: 'Grados y radianes son dos monedas para medir el mismo giro.',
    workedExample: '$60^\\circ = 60 \\cdot \\frac{\\pi}{180} = \\frac{\\pi}{3}\\text{ rad}$.',
    topTrapWarning: 'Pensar que $\\pi$ radianes son $360^\\circ$. ¡$360^\\circ$ es $2\\pi$; $\\pi$ es $180^\\circ$!',
    generator: { engine: 'MATH', templateId: 'TRIGONOMETRIA_GRADOS_RADIANES' }
  },
  {
    id: 'tema-mat-trig-sohcahtoa',
    campId: 'camp-mat-trigonometria',
    order: 3,
    title: 'Razones Trigonométricas (SOHCAHTOA)',
    subtitle: 'Seno, Coseno y Tangente en triángulos rectángulos',
    prerequisiteTopicId: 'tema-mat-trig-radianes',
    unlockThresholdPct: 70,
    microLessonSummary: 'Identifica el cateto opuesto, el adyacente y la hipotenusa antes de dividir.',
    goldenRule: '$\\sin\\theta = \\frac{CO}{H},\\; \\cos\\theta = \\frac{CA}{H},\\; \\tan\\theta = \\frac{CO}{CA}$.',
    mashalAnalogy: 'El seno mira al frente (opuesto) y el coseno se apoya al costado (adyacente).',
    workedExample: 'Si $CO = 3$ y $H = 5$, entonces $\\sin\\theta = \\frac{3}{5} = 0.6$.',
    topTrapWarning: 'Intercambiar cateto opuesto con adyacente al cambiar el ángulo de referencia.',
    generator: { engine: 'MATH', templateId: 'TRIGONOMETRIA_RAZONES_TRIANGULO' }
  },
  {
    id: 'tema-mat-trigonometria',
    campId: 'camp-mat-trigonometria',
    order: 4,
    title: 'Ángulos Notables (30°, 45°, 60°)',
    subtitle: 'Valores exactos sin calculadora',
    prerequisiteTopicId: 'tema-mat-trig-sohcahtoa',
    unlockThresholdPct: 70,
    microLessonSummary: 'Domina la tabla de 30°, 45° y 60°: aparece en casi todos los exámenes de colegio y universidad.',
    goldenRule: '$\\sin 30^\\circ = \\frac{1}{2},\\; \\sin 45^\\circ = \\frac{\\sqrt{2}}{2},\\; \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$.',
    mashalAnalogy: 'Son los tres ángulos estrella que resuelves de memoria sin tocar calculadora.',
    workedExample: 'Truco de raíces para seno: $\\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}$ para $30^\\circ, 45^\\circ, 60^\\circ$.',
    topTrapWarning: 'Confundir $\\sin 30^\\circ = 1/2$ con $\\cos 30^\\circ = \\sqrt{3}/2$.',
    generator: { engine: 'MATH', templateId: 'TRIGONOMETRIA_ANGULOS_NOTABLES' }
  },
  {
    id: 'tema-mat-trig-cuadrantes',
    campId: 'camp-mat-trigonometria',
    order: 5,
    title: 'Signos en los 4 Cuadrantes ("Todas Sin TaCos")',
    subtitle: 'Círculo unitario y signos de sen, cos y tan de 0° a 360°',
    prerequisiteTopicId: 'tema-mat-trigonometria',
    unlockThresholdPct: 70,
    microLessonSummary: 'En el círculo trigonométrico, el seno es la coordenada vertical ($y$) y el coseno es la horizontal ($x$). Por eso cambian de signo según el cuadrante.',
    goldenRule: 'Positivos por cuadrante: I = Todas · II = Seno · III = Tangente · IV = Coseno.',
    mashalAnalogy: 'Memoriza la frase "Todas Sin TaCos" recorriendo los cuadrantes I → II → III → IV.',
    workedExample: 'En el Cuadrante II ($120^\\circ$): $\\sin(120^\\circ) > 0$ pero $\\cos(120^\\circ) < 0$.',
    topTrapWarning: 'Olvidar el signo negativo del coseno en los cuadrantes II y III.',
    generator: { engine: 'MATH_APPLIED', templateId: 'TRIG1_SIGNOS_CUADRANTES' }
  },

  // ---- CAMPAMENTO 17: TRIGONOMETRÍA 2 (4 LECCIONES) ----
  {
    id: 'tema-mat-trig2-identidad',
    campId: 'camp-mat-trig-2',
    order: 1,
    title: 'Identidad Pitagórica (sen² + cos² = 1)',
    subtitle: 'Hallar seno o coseno conociendo el otro',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'La identidad madre de la trigonometría viene directo de Pitágoras en un círculo de radio 1: $\\sin^2\\theta + \\cos^2\\theta = 1$.',
    goldenRule: '$\\cos\\theta = \\sqrt{1 - \\sin^2\\theta}$ · $\\sin\\theta = \\sqrt{1 - \\cos^2\\theta}$.',
    mashalAnalogy: 'Es Pitágoras disfrazado de trigonometría: las ternas 3-4-5 y 5-12-13 te dan la respuesta al instante.',
    workedExample: 'Si $\\sin\\theta = 3/5$, entonces $\\cos\\theta = \\sqrt{1 - 9/25} = \\sqrt{16/25} = 4/5$.',
    topTrapWarning: 'Restar $1 - 3/5 = 2/5$ sin elevar al cuadrado ni sacar raíz.',
    generator: { engine: 'MATH_APPLIED', templateId: 'TRIG2_IDENTIDAD_PITAGORICA' }
  },
  {
    id: 'tema-mat-trig2-ley-senos',
    campId: 'camp-mat-trig-2',
    order: 2,
    title: 'Ley de Senos en Triángulos',
    subtitle: 'Resolución de triángulos oblicuángulos',
    prerequisiteTopicId: 'tema-mat-trig2-identidad',
    unlockThresholdPct: 70,
    microLessonSummary: 'En CUALQUIER triángulo (no solo rectángulos), cada lado dividido entre el seno de su ángulo opuesto da siempre la misma proporción.',
    goldenRule: '$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$.',
    mashalAnalogy: 'A ángulo más grande, lado opuesto más largo: siempre guardan la misma proporción.',
    workedExample: 'Si $a=8, A=30^\\circ, B=90^\\circ$: $\\frac{8}{0.5} = \\frac{b}{1} \\Rightarrow b = 16$.',
    topTrapWarning: 'Emparejar un lado con un ángulo adyacente en vez de su ángulo OPUESTO.',
    generator: { engine: 'MATH_APPLIED', templateId: 'TRIG2_LEY_SENOS' }
  },
  {
    id: 'tema-mat-trig2-ley-cosenos',
    campId: 'camp-mat-trig-2',
    order: 3,
    title: 'Ley de Cosenos (Pitágoras Generalizado)',
    subtitle: 'Hallar el tercer lado conociendo 2 lados y el ángulo entre ellos',
    prerequisiteTopicId: 'tema-mat-trig2-ley-senos',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cuando conoces dos lados y el ángulo que forman entre sí (LAL), usa la Ley de Cosenos para hallar el lado opuesto.',
    goldenRule: '$c^2 = a^2 + b^2 - 2ab\\cos C$ (si $C=90^\\circ$, vuelve a ser Pitágoras).',
    mashalAnalogy: 'Es el Teorema de Pitágoras con un ajuste extra ($-2ab\\cos C$) cuando el ángulo no es de $90^\\circ$.',
    workedExample: '$a=3, b=8, C=60^\\circ$: $c^2 = 9 + 64 - 2(3)(8)(0.5) = 49 \\Rightarrow c = 7$.',
    topTrapWarning: 'Olvidar sacar la raíz cuadrada al final o equivocarse con el signo de $\\cos(120^\\circ) = -1/2$.',
    generator: { engine: 'MATH_APPLIED', templateId: 'TRIG2_LEY_COSENOS' }
  },
  {
    id: 'tema-mat-trig2-alturas',
    campId: 'camp-mat-trig-2',
    order: 4,
    title: 'Problemas de Alturas y Elevación',
    subtitle: 'Medir edificios y árboles con tangente',
    prerequisiteTopicId: 'tema-mat-trig2-ley-cosenos',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cuando conoces la distancia horizontal al suelo y el ángulo de elevación hacia la cima, la tangente conecta directamente altura y distancia.',
    goldenRule: '$\\tan(\\theta) = \\frac{\\text{altura}}{\\text{distancia}} \\Rightarrow h = d \\cdot \\tan(\\theta)$.',
    mashalAnalogy: 'A $45^\\circ$ exactos, tu sombra y la altura del edificio miden exactamente lo mismo.',
    workedExample: 'Distancia $15\\text{ m}$ y ángulo $45^\\circ$: $h = 15 \\cdot \\tan(45^\\circ) = 15\\text{ m}$.',
    topTrapWarning: 'Usar seno o coseno cuando los datos son los dos catetos (horizontal y vertical = tangente).',
    generator: { engine: 'MATH_APPLIED', templateId: 'TRIG2_APLICACIONES_ALTURAS' }
  },
  {
    id: 'tema-mat-trig2-reciprocas',
    campId: 'camp-mat-trig-2',
    order: 5,
    title: 'Razones Recíprocas (csc, sec, cot) y Reducción',
    subtitle: 'Las parejas inversas y ángulos del II–IV cuadrante',
    prerequisiteTopicId: 'tema-mat-trig2-alturas',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cada razón básica tiene una pareja dada vuelta: cosecante (de seno), secante (de coseno) y cotangente (de tangente). Además reducimos ángulos mayores a 90° al primer cuadrante.',
    goldenRule: '$\\csc = \\frac{1}{\\sin}$ · $\\sec = \\frac{1}{\\cos}$ · $\\cot = \\frac{1}{\\tan}$.',
    mashalAnalogy: 'Son como los mismos amigos parados de cabeza: conservan su signo, solo giran la fracción.',
    workedExample: 'Si $\\sin(\\theta) = \\frac{3}{5}$, entonces $\\csc(\\theta) = \\frac{5}{3}$.',
    topTrapWarning: 'Confundir $\\sec$ con el inverso del seno (¡$\\sec$ va con $\\cos$ y $\\csc$ con $\\sin$!).',
    generator: { engine: 'MATH_APPLIED', templateId: 'TRIG2_RECIPROCAS_REDUCCION' }
  },

  // ---- CAMPAMENTO 14: ESTADÍSTICA Y PROBABILIDAD ----
  {
    id: 'tema-mat-est-media',
    campId: 'camp-mat-estadistica',
    order: 1,
    title: 'Media Aritmética (Promedio)',
    subtitle: 'Cómo calcular tu nota promedio en 2 pasos',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'El promedio reparte la suma total en partes iguales entre todos los datos.',
    goldenRule: '$\\bar{x} = \\frac{\\text{Suma de datos}}{\\text{Cantidad de datos}}$.',
    mashalAnalogy: 'Si 4 amigos ponen sus monedas en una bolsa y las reparten en partes iguales, eso es el promedio.',
    workedExample: 'Notas $70, 80, 90, 100$: suma = $340$, entre 4 = $85$.',
    topTrapWarning: 'Sumar todas las notas y olvidar dividir entre la cantidad de exámenes.',
    generator: { engine: 'MATH_APPLIED', templateId: 'EST_MEDIA_PROMEDIO' }
  },
  {
    id: 'tema-mat-est-mediana-moda',
    campId: 'camp-mat-estadistica',
    order: 2,
    title: 'Mediana y Moda',
    subtitle: 'Dato central ordenado vs. dato más repetido',
    prerequisiteTopicId: 'tema-mat-est-media',
    unlockThresholdPct: 70,
    microLessonSummary: 'La Moda es el valor que más se repite. La Mediana es el valor que queda justo al medio DESPUÉS de ordenar la lista de menor a mayor.',
    goldenRule: 'Moda = más repetido · Mediana = centro de la lista ordenada.',
    mashalAnalogy: 'Para saber quién tiene la estatura mediana del curso, primero los formas en fila del más bajo al más alto.',
    workedExample: 'Datos $18, 12, 25, 14, 20$ → ordenados $12, 14, \\mathbf{18}, 20, 25$ → Mediana = $18$.',
    topTrapWarning: 'Elegir el número del medio SIN haber ordenado la lista primero.',
    generator: { engine: 'MATH_APPLIED', templateId: 'EST_MEDIANA_MODA' }
  },
  {
    id: 'tema-mat-est-prob',
    campId: 'camp-mat-estadistica',
    order: 3,
    title: 'Probabilidad Clásica (Laplace)',
    subtitle: 'Dados, monedas y extracción sin mirar',
    prerequisiteTopicId: 'tema-mat-est-mediana-moda',
    unlockThresholdPct: 70,
    microLessonSummary: 'La probabilidad mide qué tan posible es un evento dividiendo los casos favorables entre todos los casos posibles.',
    goldenRule: '$P(A) = \\frac{\\text{Casos Favorables}}{\\text{Casos Totales}}$ (siempre entre 0 y 1).',
    mashalAnalogy: 'Si en una bolsa hay 3 bolitas rojas y 5 azules (8 en total), tu chance de sacar roja es 3 de 8 ($3/8$).',
    workedExample: 'Dado de 6 caras, sacar par (2, 4, 6): $P = 3/6 = 1/2 = 50\\%$.',
    topTrapWarning: 'Poner en el denominador solo los otros colores (3/5) en vez del TOTAL (3/8).',
    generator: { engine: 'MATH_APPLIED', templateId: 'EST_PROBABILIDAD_BASICA' }
  },
  {
    id: 'tema-mat-est-frecuencias',
    campId: 'camp-mat-estadistica',
    order: 4,
    title: 'Tablas de Frecuencia (%) y Rango de Datos',
    subtitle: 'Frecuencia relativa porcentual y amplitud (Máximo − Mínimo)',
    prerequisiteTopicId: 'tema-mat-est-prob',
    unlockThresholdPct: 70,
    microLessonSummary: 'Una tabla de frecuencias resume encuestas convirtiendo conteos en porcentajes ($f/N \\times 100\\%$). El Rango mide qué tan dispersos están los datos.',
    goldenRule: 'Frecuencia % = $\\frac{f}{N}\\times 100\\%$ · Rango = $\\text{Máximo} - \\text{Mínimo}$.',
    mashalAnalogy: 'El rango es la distancia entre el alumno más alto y el más bajito de la fila.',
    workedExample: '5 de 20 estudiantes = $\\frac{5}{20} = 25\\%$. Datos 12 a 24 → Rango = $24 - 12 = 12$.',
    topTrapWarning: 'Confundir frecuencia absoluta (5 alumnos) con frecuencia relativa en porcentaje (25%).',
    generator: { engine: 'MATH_APPLIED', templateId: 'EST_FRECUENCIAS_RANGO' }
  },

  // ---- CAMPAMENTO 18: FUNCIONES Y LOGARITMOS (5 LECCIONES) ----
  {
    id: 'tema-mat-fun-dominio',
    campId: 'camp-mat-funciones-log',
    order: 1,
    title: 'Evaluación f(x) y Dominio de Funciones',
    subtitle: 'Sustituir valores y reglas de denominador ≠ 0 y raíz ≥ 0',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Una función $f(x)$ transforma cada entrada $x$ en una salida única. Su Dominio son todos los valores permitidos de $x$ sin romper las 2 leyes prohibidas: dividir entre 0 o raíz par de negativo.',
    goldenRule: 'Dominio: Denominador $\\neq 0$ · Dentro de raíz cuadrada $\\ge 0$.',
    mashalAnalogy: 'El dominio son las monedas válidas que acepta una máquina expendedora; el resto queda rechazado.',
    workedExample: 'En $f(x) = \\frac{5}{x - 4}$, $x = 4$ está prohibido porque haría $5/0$.',
    topTrapWarning: 'Evaluar $2(3^2)$ multiplicando primero $2\\times 3 = 6$ antes de elevar al cuadrado.',
    generator: { engine: 'MATH_APPLIED', templateId: 'FUN_DOMINIO_EVALUACION' }
  },
  {
    id: 'tema-mat-fun-recta',
    campId: 'camp-mat-funciones-log',
    order: 2,
    title: 'Función Lineal y Pendiente (y = mx + b)',
    subtitle: 'Lectura rápida de inclinación y corte vertical',
    prerequisiteTopicId: 'tema-mat-fun-dominio',
    unlockThresholdPct: 70,
    microLessonSummary: 'Toda línea recta se escribe como $y = mx + b$. El número $m$ indica qué tan empinada sube o baja, y $b$ indica dónde cruza el eje vertical $Y$.',
    goldenRule: '$y = mx + b$: $m$ = pendiente · $b$ = corte con el eje $Y$.',
    mashalAnalogy: 'En un taxi, $b$ es la tarifa base al subir y $m$ es lo que sube por cada kilómetro.',
    workedExample: 'En $y = 3x - 2$: pendiente $m = 3$, corte vertical $b = -2$.',
    topTrapWarning: 'Intercambiar $m$ y $b$ cuando la ecuación está escrita al revés ($y = 5 - 2x \\Rightarrow m = -2$).',
    generator: { engine: 'MATH_APPLIED', templateId: 'FUN_RECTA_PENDIENTE' }
  },
  {
    id: 'tema-mat-fun-parabola',
    campId: 'camp-mat-funciones-log',
    order: 3,
    title: 'Parábola y Vértice V(h, k)',
    subtitle: 'Punto máximo o mínimo de una cuadrática',
    prerequisiteTopicId: 'tema-mat-fun-recta',
    unlockThresholdPct: 70,
    microLessonSummary: 'En forma canónica $y = a(x - h)^2 + k$, el vértice se lee al instante: cambias el signo al número dentro del paréntesis ($h$) y mantienes el de afuera ($k$).',
    goldenRule: '$y = (x - h)^2 + k \\Rightarrow V(h, k)$.',
    mashalAnalogy: 'El vértice es el punto más alto de un tiro de básquet o el punto más bajo de una hamaca.',
    workedExample: '$y = (x - 2)^2 - 4 \\Rightarrow V(2, -4)$.',
    topTrapWarning: 'No cambiar el signo de $h$ dentro del paréntesis.',
    generator: { engine: 'MATH_APPLIED', templateId: 'FUN_PARABOLA_VERTICE' }
  },
  {
    id: 'tema-mat-fun-exponencial',
    campId: 'camp-mat-funciones-log',
    order: 4,
    title: 'Función Exponencial y Crecimiento Rápido',
    subtitle: 'Cuando la incógnita x vive en el exponente (f(x) = bˣ)',
    prerequisiteTopicId: 'tema-mat-fun-parabola',
    unlockThresholdPct: 70,
    microLessonSummary: 'En una función exponencial, la variable $x$ está arriba en el exponente. Sirve para modelar ahorros, poblaciones o bacterias que se duplican.',
    goldenRule: '$f(x) = b^x$ (si $x = 0$, siempre $b^0 = 1$).',
    mashalAnalogy: 'Si doblas una hoja o ahorras duplicando monedas cada día, creces de forma exponencial.',
    workedExample: '$f(x) = 2^x \\implies f(3) = 2^3 = 8$.',
    topTrapWarning: 'Multiplicar la base por $x$ ($2 \\times 3 = 6$) en vez de elevarla ($2^3 = 8$).',
    generator: { engine: 'MATH_APPLIED', templateId: 'FUN_EXPONENCIAL' }
  },
  // ---- CAMPAMENTO 20: LOGARITMOS Y ECUACIONES LOGARÍTMICAS ----
  {
    id: 'tema-mat-logaritmos',
    campId: 'camp-mat-logaritmos',
    order: 1,
    title: 'Logaritmos Básicos',
    subtitle: 'Definición exponencial inversa (5°–6° Sec.)',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'El logaritmo responde a una pregunta simple: ¿a qué exponente debo elevar la base para obtener el argumento?',
    goldenRule: '$\\log_b(N) = x \\iff b^x = N$.',
    mashalAnalogy: 'El logaritmo es el buscador de exponentes.',
    workedExample: '$\\log_2(8) = 3$ porque $2^3 = 8$.',
    topTrapWarning: 'Dividir $8 \\div 2 = 4$ en lugar de buscar el exponente ($2^3 = 8$).',
    generator: { engine: 'MATH', templateId: 'ALGEBRA_LOGARITMOS_BASICOS' }
  },
  {
    id: 'tema-mat-log-propiedades',
    campId: 'camp-mat-logaritmos',
    order: 2,
    title: 'Propiedades de los Logaritmos (Producto, Cociente y Potencia)',
    subtitle: 'Juntar y separar logaritmos de igual base',
    prerequisiteTopicId: 'tema-mat-logaritmos',
    unlockThresholdPct: 70,
    microLessonSummary: 'Los logaritmos transforman multiplicaciones en sumas, divisiones en restas y potencias en multiplicaciones simples.',
    goldenRule: '$\\log(A\\cdot B) = \\log A + \\log B$ · $\\log(A/B) = \\log A - \\log B$ · $\\log(A^n) = n\\log A$.',
    mashalAnalogy: 'Un logaritmo baja cada operación un escalón de dificultad: multiplicar baja a sumar, elevar baja a multiplicar.',
    workedExample: '$\\log_2(4) + \\log_2(2) = \\log_2(4\\times 2) = \\log_2(8) = 3$.',
    topTrapWarning: 'Sumar los argumentos en $\\log_2(4) + \\log_2(2)$ y escribir $\\log_2(6)$ en vez de $\\log_2(8)$.',
    generator: { engine: 'MATH_APPLIED', templateId: 'FUN_PROPIEDADES_LOGARITMOS' }
  },
  {
    id: 'tema-mat-log-cambio-base',
    campId: 'camp-mat-logaritmos',
    order: 3,
    title: 'Cambio de Base, log Decimal y ln Natural',
    subtitle: 'Cómo pasar cualquier logaritmo a base 10 o base e',
    prerequisiteTopicId: 'tema-mat-log-propiedades',
    unlockThresholdPct: 70,
    microLessonSummary: 'Si no ves número en la base de $\\log$, es base 10; $\\ln$ es base $e$. Y con la fórmula de cambio de base puedes calcular cualquier base en segundos.',
    goldenRule: '$\\log_b(N) = \\frac{\\log(N)}{\\log(b)}$.',
    mashalAnalogy: 'La base es el cimiento: siempre se queda ABAJO en la fracción.',
    workedExample: '$\\log_2(8) = \\frac{\\log(8)}{\\log(2)} = 3$.',
    topTrapWarning: 'Voltear la fracción poniendo la base arriba y el argumento abajo.',
    generator: { engine: 'MATH_APPLIED', templateId: 'LOG_CAMBIO_BASE' }
  },
  {
    id: 'tema-mat-log-ecuaciones',
    campId: 'camp-mat-logaritmos',
    order: 4,
    title: 'Ecuaciones Logarítmicas y Exponenciales',
    subtitle: 'Despejar x convirtiendo entre potencia y logaritmo',
    prerequisiteTopicId: 'tema-mat-log-cambio-base',
    unlockThresholdPct: 70,
    microLessonSummary: 'Para resolver $\\log_b(x) = y$, pasa a forma exponencial $x = b^y$ y comprueba siempre que el argumento final sea positivo ($x > 0$).',
    goldenRule: '$\\log_b(x) = y \\iff x = b^y$ (siempre verifica $x > 0$).',
    mashalAnalogy: 'Es abrir una caja fuerte usando la llave inversa: la base empuja al exponente.',
    workedExample: '$\\log_3(x) = 2 \\implies x = 3^2 = 9$.',
    topTrapWarning: 'Aceptar soluciones negativas o cero dentro de un logaritmo (no existen en los reales).',
    generator: { engine: 'MATH_APPLIED', templateId: 'LOG_ECUACIONES' }
  },

  // ---- CAMPAMENTO 19: EDUCACIÓN FINANCIERA ESCOLAR ----
  {
    id: 'tema-mat-fin-ahorro',
    campId: 'camp-mat-finanzas',
    order: 1,
    title: 'Presupuesto y Ahorro Semanal (Bs.)',
    subtitle: 'Ingresos, gastos y metas de ahorro',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Ahorrar no es guardar lo que sobra por suerte: es calcular Ingresos − Gastos cada semana y multiplicarlo para alcanzar una meta.',
    goldenRule: 'Ahorro = Ingresos − Gastos · Meta = Ahorro semanal × Semanas.',
    mashalAnalogy: 'Tu alcancía crece rápido cuando separas tu ahorro apenas recibes tu mesada.',
    workedExample: 'Recibes Bs. 100, gastas Bs. 40 → ahorras Bs. 60/sem → en 4 semanas tienes Bs. 240.',
    topTrapWarning: 'Multiplicar todo el ingreso sin restar primero los gastos semanales.',
    generator: { engine: 'MATH_APPLIED', templateId: 'FIN_PRESUPUESTO_AHORRO' }
  },
  {
    id: 'tema-mat-fin-ofertas',
    campId: 'camp-mat-finanzas',
    order: 2,
    title: 'Comparar Ofertas (Precio Unitario)',
    subtitle: 'Cómo saber qué paquete conviene más en el mercado',
    prerequisiteTopicId: 'tema-mat-fin-ahorro',
    unlockThresholdPct: 70,
    microLessonSummary: 'El paquete más barato en total no siempre es la mejor oferta. Divide el precio entre la cantidad para ver cuánto cuesta 1 unidad.',
    goldenRule: '$\\text{Precio Unitario} = \\frac{\\text{Precio Total}}{\\text{Cantidad}}$.',
    mashalAnalogy: 'Si 3 jugos cuestan Bs. 24 (Bs. 8 c/u) y 5 jugos cuestan Bs. 35 (Bs. 7 c/u), el pack de 5 es más inteligente.',
    workedExample: '$24 \\div 3 = 8$ Bs vs. $35 \\div 5 = 7$ Bs → conviene la oferta de Bs. 7 c/u.',
    topTrapWarning: 'Elegir solo por el precio más bajo sin dividir entre la cantidad de unidades.',
    generator: { engine: 'MATH_APPLIED', templateId: 'FIN_COMPARAR_OFERTAS' }
  },
  {
    id: 'tema-mat-fin-interes',
    campId: 'camp-mat-finanzas',
    order: 3,
    title: 'Interés Simple Escolar',
    subtitle: 'Cómo crece el dinero ahorrado con el tiempo',
    prerequisiteTopicId: 'tema-mat-fin-ofertas',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cuando ahorras dinero en una cuenta que paga interés anual, ganas un porcentaje extra cada año sobre tu capital inicial.',
    goldenRule: '$I = \\frac{C \\cdot r \\cdot t}{100}$ (Capital × Tasa% × Años ÷ 100).',
    mashalAnalogy: 'El interés es como la "renta" que el banco te paga por guardar tu dinero con ellos.',
    workedExample: 'Bs. 500 al $10\\%$ anual durante 2 años → $I = \\frac{500 \\times 10 \\times 2}{100} = 100$ Bs extra.',
    topTrapWarning: 'Responder el capital + interés cuando la pregunta pide solo el interés ganado.',
    generator: { engine: 'MATH_APPLIED', templateId: 'FIN_INTERES_SIMPLE' }
  },

  // ---- FÍSICA CAMPAMENTO 1: MEDIDAS DE LONGITUD Y TIEMPO (4 LECCIONES) ----
  {
    id: 'tema-niv-fis-magnitudes',
    campId: 'camp-fis-magnitudes',
    order: 1,
    title: 'Longitud: Kilómetros y Metros (1 km = 1000 m)',
    subtitle: 'Medir distancias largas de calles y carreteras',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Para distancias largas entre barrios o ciudades usamos kilómetros (km). En Física la unidad oficial es el metro (m): 1 km equivale exactamente a 1000 metros.',
    goldenRule: '$1\\text{ km} = 1000\\text{ m}$ (de km a m multiplicas por $1000$).',
    mashalAnalogy: 'Pasar de kilómetros a metros es como cambiar un billete grande de Bs. a monedas.',
    workedExample: 'Convertir $3.5\\text{ km}$ a metros:\n$$3.5 \\times 1000 = 3500\\text{ m}$$',
    topTrapWarning: 'Multiplicar por 100 en lugar de 1000 al pasar de kilómetros a metros.',
    generator: { engine: 'PHYSICS', templateId: 'FISICA_CONVERSION_UNIDADES_SI' }
  },
  {
    id: 'tema-niv-fis-longitud-cm',
    campId: 'camp-fis-magnitudes',
    order: 2,
    title: 'Longitud Pequeña: Metros, Centímetros y Milímetros',
    subtitle: 'Medir cuadernos, lápices y estaturas (× 100 y × 10)',
    prerequisiteTopicId: 'tema-niv-fis-magnitudes',
    unlockThresholdPct: 70,
    microLessonSummary: 'Para cosas pequeñas usamos la regla escolar: 1 metro tiene 100 centímetros (cm), y cada centímetro tiene 10 milímetros (mm).',
    goldenRule: '$1\\text{ m} = 100\\text{ cm}$ · $1\\text{ cm} = 10\\text{ mm}$.',
    mashalAnalogy: 'Un metro es como 1 boliviano partido en 100 centavos: cada centavo es 1 centímetro.',
    workedExample: 'Convertir $2.4\\text{ m}$ a centímetros:\n$$2.4 \\times 100 = 240\\text{ cm}$$',
    topTrapWarning: 'Multiplicar metros por 1000 (eso es para km a m, no para m a cm).',
    generator: { engine: 'PHYSICS', templateId: 'FIS_LONGITUD_CM' }
  },
  {
    id: 'tema-niv-fis-tiempo',
    campId: 'camp-fis-magnitudes',
    order: 3,
    title: 'Tiempo: Minutos y Segundos (1 min = 60 s)',
    subtitle: 'Por qué el reloj cuenta de 60 en 60 y no de 100 en 100',
    prerequisiteTopicId: 'tema-niv-fis-longitud-cm',
    unlockThresholdPct: 70,
    microLessonSummary: 'El tiempo en Física se mide en segundos (s). Como el reloj funciona de 60 en 60, cada minuto tiene exactamente 60 segundos.',
    goldenRule: '$1\\text{ min} = 60\\text{ s}$ (de min a s multiplicas por $60$).',
    mashalAnalogy: 'Cada minuto que pasa en el reloj, el segundero da 60 pasitos.',
    workedExample: 'Convertir $3\\text{ min}$ a segundos:\n$$3 \\times 60 = 180\\text{ s}$$',
    topTrapWarning: 'Multiplicar minutos por 100 en lugar de 60.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_TIEMPO' }
  },
  {
    id: 'tema-niv-fis-tiempo-horas',
    campId: 'camp-fis-magnitudes',
    order: 4,
    title: 'Tiempo: Horas a Minutos y Segundos (1 h = 3600 s)',
    subtitle: 'Pasar de horas del reloj al segundo oficial de Física',
    prerequisiteTopicId: 'tema-niv-fis-tiempo',
    unlockThresholdPct: 70,
    microLessonSummary: 'Una hora tiene 60 minutos, y cada minuto tiene 60 segundos. Si multiplicas 60 × 60 obtienes que 1 hora tiene 3600 segundos.',
    goldenRule: '$1\\text{ h} = 60\\text{ min} = 3600\\text{ s}$.',
    mashalAnalogy: 'Si 1 hora son 60 cajas y cada caja tiene 60 segundos, en total hay 3600 segundos.',
    workedExample: 'Convertir $2\\text{ h}$ a segundos:\n$$2 \\times 3600 = 7200\\text{ s}$$',
    topTrapWarning: 'Multiplicar horas por 60 creyendo que ya están en segundos (60 da minutos, 3600 da segundos).',
    generator: { engine: 'PHYSICS', templateId: 'FIS_TIEMPO_HORAS' }
  },

  // ---- FÍSICA CAMPAMENTO 2: MEDIDAS DE MASA Y VOLUMEN (4 LECCIONES) ----
  {
    id: 'tema-niv-fis-masa',
    campId: 'camp-fis-masa-volumen',
    order: 1,
    title: 'Masa: Kilogramos y Gramos (1 kg = 1000 g)',
    subtitle: 'Cuánta materia pesa la balanza del mercado',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'La masa mide cuánta materia tiene algo. La unidad oficial es el kilogramo (kg), que equivale a 1000 gramos (g).',
    goldenRule: '$1\\text{ kg} = 1000\\text{ g}$ (de kg a g multiplicas por $1000$).',
    mashalAnalogy: 'Un kilo de arroz del mercado son 1000 granitos de a 1 gramo juntos en la bolsa.',
    workedExample: 'Convertir $2.5\\text{ kg}$ a gramos:\n$$2.5 \\times 1000 = 2500\\text{ g}$$',
    topTrapWarning: 'Multiplicar por 100 en lugar de 1000 al pasar de kg a gramos.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_MASA_SOLO' }
  },
  {
    id: 'tema-niv-fis-masa-tonelada',
    campId: 'camp-fis-masa-volumen',
    order: 2,
    title: 'Masa Grande: Toneladas y Kilogramos (1 t = 1000 kg)',
    subtitle: 'Pesar camiones, elefantes y cargas pesadas',
    prerequisiteTopicId: 'tema-niv-fis-masa',
    unlockThresholdPct: 70,
    microLessonSummary: 'Para cosas gigantes como un camión o una ballena usamos la Tonelada (t). Una tonelada equivale a 1000 kilogramos.',
    goldenRule: '$1\\text{ t} = 1000\\text{ kg}$ (de toneladas a kg multiplicas por $1000$).',
    mashalAnalogy: 'Un camión de 3 toneladas carga lo mismo que 3000 bolsas de arroz de 1 kilo.',
    workedExample: 'Un camión lleva $4\\text{ t}$:\n$$4 \\times 1000 = 4000\\text{ kg}$$',
    topTrapWarning: 'Confundir 1 tonelada con 100 kg (es 1000 kg).',
    generator: { engine: 'PHYSICS', templateId: 'FIS_MASA_TONELADA' }
  },
  {
    id: 'tema-niv-fis-masa-volumen',
    campId: 'camp-fis-masa-volumen',
    order: 3,
    title: 'Volumen Cotidiano: Litros y Mililitros (1 L = 1000 mL)',
    subtitle: 'Cuánto líquido cabe en una botella, vaso o jeringa',
    prerequisiteTopicId: 'tema-niv-fis-masa-tonelada',
    unlockThresholdPct: 70,
    microLessonSummary: 'El volumen mide el espacio que ocupa un líquido. Una botella de 1 Litro (L) tiene exactamente 1000 mililitros (mL), que es lo mismo que 1000 cm³.',
    goldenRule: '$1\\text{ L} = 1000\\text{ mL} = 1000\\text{ cm}^3$.',
    mashalAnalogy: 'Una botella de refresco de 2 Litros llena 2000 mililitros (o 2000 cubitos chiquitos de 1 cm³).',
    workedExample: 'Una botella de $2\\text{ L}$ tiene:\n$$2 \\times 1000 = 2000\\text{ mL} = 2000\\text{ cm}^3$$',
    topTrapWarning: 'Multiplicar Litros por 100 en vez de 1000.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_MASA_VOLUMEN' }
  },
  {
    id: 'tema-niv-fis-volumen-m3',
    campId: 'camp-fis-masa-volumen',
    order: 4,
    title: 'Volumen Grande: Metros Cúbicos y Litros (1 m³ = 1000 L)',
    subtitle: 'Medir tanques de agua, piscinas y cisternas',
    prerequisiteTopicId: 'tema-niv-fis-masa-volumen',
    unlockThresholdPct: 70,
    microLessonSummary: 'Para tanques de agua grandes usamos el metro cúbico (m³): imagina una caja gigante de 1 metro de ancho, 1 metro de largo y 1 metro de alto. ¡Ahí caben 1000 Litros!',
    goldenRule: '$1\\text{ m}^3 = 1000\\text{ L}$ (de m³ a Litros multiplicas por $1000$).',
    mashalAnalogy: 'Un tanque cúbico de 1 metro por lado en el techo de tu casa guarda 1000 botellas de 1 Litro.',
    workedExample: 'Un tanque de $3\\text{ m}^3$ guarda:\n$$3 \\times 1000 = 3000\\text{ L}$$',
    topTrapWarning: 'Creer que 1 m³ es igual a 1 Litro (en 1 m³ caben 1000 Litros).',
    generator: { engine: 'PHYSICS', templateId: 'FIS_VOLUMEN_M3' }
  },

  // ---- FÍSICA CAMPAMENTO 3: MASA VS. PESO, NOTACIÓN Y DESPEJES (4 LECCIONES) ----
  {
    id: 'tema-niv-fis-masa-vs-peso',
    campId: 'camp-fis-despejes-notacion',
    order: 1,
    title: 'Masa vs. Peso (¿Cambias si vas a la Luna?)',
    subtitle: 'Por qué tu masa en kg no cambia pero tu peso en Newtons sí',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Tu masa (kg) es la cantidad de materia de tu cuerpo y es igual en cualquier planeta. Tu peso (Newtons) es la fuerza con que la gravedad te jala hacia abajo.',
    goldenRule: 'Peso $= m \\cdot g$ (en la Tierra $g \\approx 10\\text{ m/s}^2$).',
    mashalAnalogy: 'Si viajas a la Luna sigues teniendo los mismos huesos y músculos (misma masa en kg), pero la Luna jala 6 veces menos suave (menos peso en N).',
    workedExample: 'Un niño tiene masa $m = 40\\text{ kg}$ en la Tierra ($g = 10\\text{ m/s}^2$):\n$$W = 40 \\times 10 = 400\\text{ N}$$',
    topTrapWarning: 'Decir "peso 40 kg" en Física: 40 kg es tu MASA; tu peso se mide en Newtons (400 N).',
    generator: { engine: 'PHYSICS', templateId: 'FIS_MASA_VS_PESO' }
  },
  {
    id: 'tema-niv-fis-notacion-cientifica',
    campId: 'camp-fis-despejes-notacion',
    order: 2,
    title: 'Notación Científica: Números Gigantes (10⁺ⁿ)',
    subtitle: 'Escribir miles y millones con potencias positivas de 10',
    prerequisiteTopicId: 'tema-niv-fis-masa-vs-peso',
    unlockThresholdPct: 70,
    microLessonSummary: 'Para no escribir tantos ceros en números gigantes (como la distancia al Sol), usamos potencias positivas de 10: el exponente cuenta cuántos lugares saltó la coma.',
    goldenRule: '$a \\times 10^{+n}$ (para números grandes $\\ge 10$, con $1 \\le a < 10$).',
    mashalAnalogy: 'El exponente positivo es como contar cuántos ceros acompañan al número principal.',
    workedExample: '$300\\,000\\text{ m} = 3 \\times 10^5\\text{ m}$',
    topTrapWarning: 'Dejar un número $\\ge 10$ delante (como $30 \\times 10^4$) o poner exponente negativo.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_NOTACION_CIENTIFICA' }
  },
  {
    id: 'tema-niv-fis-notacion-negativa',
    campId: 'camp-fis-despejes-notacion',
    order: 3,
    title: 'Notación Científica: Números Diminutos (10⁻ⁿ)',
    subtitle: 'Escribir cosas microscópicas como 0.004 con exponente negativo',
    prerequisiteTopicId: 'tema-niv-fis-notacion-cientifica',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cuando un número empieza con cero coma algo ($0.004$), es súper chiquito. Saltamos la coma hacia la derecha hasta pasar el primer dígito y usamos exponente negativo.',
    goldenRule: '$a \\times 10^{-n}$ (para números menores que $1$, como $0.004 = 4 \\times 10^{-3}$).',
    mashalAnalogy: 'Un exponente negativo significa algo diminuto, como el grosor de un cabello o una bacteria.',
    workedExample: '$0.004\\text{ m} = 4 \\times 10^{-3}\\text{ m}$',
    topTrapWarning: 'Olvidar el signo menos en el exponente o contar solo los ceros después de la coma.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_NOTACION_NEGATIVA' }
  },
  {
    id: 'tema-niv-fis-notacion-despeje',
    campId: 'camp-fis-despejes-notacion',
    order: 4,
    title: 'Despeje de Fórmulas Paso a Paso',
    subtitle: 'El juego de la balanza para dejar sola a cualquier letra',
    prerequisiteTopicId: 'tema-niv-fis-notacion-negativa',
    unlockThresholdPct: 70,
    microLessonSummary: 'No necesitas memorizar 3 fórmulas para lo mismo. Aprende a mover letras al otro lado del igual con su operación contraria.',
    goldenRule: 'Si divide pasa multiplicando; si multiplica pasa dividiendo.',
    mashalAnalogy: 'Despejar es como dejar sola a una persona en un cuarto: lo que está dividiendo abajo cruza el puente multiplicando.',
    workedExample: 'De $v = \\frac{d}{t}$, despejar $t$:\n$$v \\cdot t = d$$\n$$t = \\frac{d}{v}$$',
    topTrapWarning: 'Pasar una variable que está dividiendo abajo hacia arriba multiplicando al revés ($t = v / d$).',
    generator: { engine: 'PHYSICS', templateId: 'FIS_NOTACION_DESPEJE' }
  },

  // ---- FÍSICA CAMPAMENTO 4: VECTORES DESDE CERO (4 LECCIONES) ----
  {
    id: 'tema-niv-fis-vec-1d',
    campId: 'camp-fis-vectores',
    order: 1,
    title: 'Escalares vs. Vectores y Suma en 1D',
    subtitle: 'Magnitudes con dirección y resultante colineal (+ / −)',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Un escalar solo necesita un número (masa, tiempo); un vector necesita dirección y sentido (fuerza, velocidad). En la misma línea, igual sentido suma y opuesto resta.',
    goldenRule: 'Mismo sentido: $R = A + B$ · Sentidos opuestos: $R = |A - B|$.',
    mashalAnalogy: 'En el juego de jalar la cuerda, tu equipo suma fuerzas y el equipo rival las resta.',
    workedExample: '$15\\text{ N}$ a la derecha y $6\\text{ N}$ a la izquierda:\n$$R = 15 - 6 = 9\\text{ N}$$ hacia la derecha.',
    topTrapWarning: 'Sumar dos fuerzas que empujan en sentidos opuestos.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_VECTORES_1D_ESCALARES' }
  },
  {
    id: 'tema-niv-fis-vectores',
    campId: 'camp-fis-vectores',
    order: 2,
    title: 'Vectores Perpendiculares (Resultante 2D)',
    subtitle: 'Módulo resultante por Teorema de Pitágoras',
    prerequisiteTopicId: 'tema-niv-fis-vec-1d',
    unlockThresholdPct: 70,
    microLessonSummary: 'Dos vectores perpendiculares (90°) se combinan exactamente con el Teorema de Pitágoras.',
    goldenRule: '$R = \\sqrt{F_x^2 + F_y^2}$.',
    mashalAnalogy: 'Caminar al este y luego al norte te deja a una distancia diagonal más corta que la suma.',
    workedExample: 'Fuerzas perpendiculares de $3\\text{ N}$ y $4\\text{ N}$:\n$$R = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5\\text{ N}$$',
    topTrapWarning: 'Sumar directo $3 + 4 = 7\\text{ N}$ sin aplicar Pitágoras cuando son perpendiculares (90°).',
    generator: { engine: 'PHYSICS', templateId: 'FISICA_VECTORES_RESULTANTE' }
  },
  {
    id: 'tema-niv-fis-vec-comp',
    campId: 'camp-fis-vectores',
    order: 3,
    title: 'Descomposición Rectangular (Fx y Fy)',
    subtitle: 'Proyección de vectores inclinados con cos y sen',
    prerequisiteTopicId: 'tema-niv-fis-vectores',
    unlockThresholdPct: 70,
    microLessonSummary: 'Todo vector inclinado con ángulo $\\theta$ respecto a la horizontal se separa en dos componentes perpendiculares: horizontal ($F_x$) y vertical ($F_y$).',
    goldenRule: '$F_x = F\\cos\\theta$ · $F_y = F\\sin\\theta$.',
    mashalAnalogy: 'Descomponer un vector es medir su sombra en el piso ($F_x$) y su sombra en la pared ($F_y$).',
    workedExample: 'Fuerza $F = 20\\text{ N}$ a $60^\\circ$:\n$$F_x = 20 \\cdot \\cos(60^\\circ) = 20(0.5) = 10\\text{ N}$$',
    topTrapWarning: 'Intercambiar seno y coseno: el cateto pegado al ángulo siempre usa COSENO.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_VECTORES_COMPONENTES' }
  },
  {
    id: 'tema-niv-fis-vec-suma-analitica',
    campId: 'camp-fis-vectores',
    order: 4,
    title: 'Suma de Vectores por Componentes',
    subtitle: 'Método analítico: sumar ejes X e Y por separado y cerrar con Pitágoras',
    prerequisiteTopicId: 'tema-niv-fis-vec-comp',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cuando varios vectores apuntan en distintas direcciones, primero sumas todas las $F_x$, luego todas las $F_y$, y al final aplicas Pitágoras.',
    goldenRule: '$R_x = \\sum F_x$, $R_y = \\sum F_y$, $R = \\sqrt{R_x^2 + R_y^2}$.',
    mashalAnalogy: 'Es como ordenar billetes de Bs. 10 en una pila y monedas de Bs. 1 en otra antes de contar el total.',
    workedExample: 'Si $R_x = 6\\text{ N}$ y $R_y = 8\\text{ N}$:\n$$R = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\text{ N}$$',
    topTrapWarning: 'Mezclar componentes horizontales ($X$) con verticales ($Y$) en la misma suma.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_VECTORES_SUMA_ANALITICA' }
  },

  // ---- FÍSICA CAMPAMENTO 5: CINEMÁTICA I — MRU (4 LECCIONES) ----
  {
    id: 'tema-niv-fis-dist-desp',
    campId: 'camp-fis-cinematica',
    order: 1,
    title: 'Posición, Distancia vs. Desplazamiento',
    subtitle: 'Trayectoria recorrida vs. cambio neto de posición',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'La distancia suma todo el camino recorrido por tus pasos; el desplazamiento solo mira la línea recta desde el punto inicial hasta el punto final.',
    goldenRule: 'Distancia = suma de tramos ($+$) · Desplazamiento = $x_f - x_i$.',
    mashalAnalogy: 'Si das una vuelta completa a una cancha de 400 m, tu distancia es 400 m pero tu desplazamiento es 0 m.',
    workedExample: 'Avanzas $50\\text{ m}$ al este y regresas $20\\text{ m}$ al oeste:\nDistancia = $70\\text{ m}$\nDesplazamiento = $30\\text{ m}$',
    topTrapWarning: 'Confundir distancia recorrida con desplazamiento neto cuando el móvil regresa.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_DISTANCIA_DESPLAZAMIENTO' }
  },
  {
    id: 'tema-niv-fis-mru-basico',
    campId: 'camp-fis-cinematica',
    order: 2,
    title: 'MRU: Calcular la Distancia (d = v · t)',
    subtitle: 'Avanzar siempre al mismo ritmo multiplicando velocidad por tiempo',
    prerequisiteTopicId: 'tema-niv-fis-dist-desp',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cuando un móvil avanza siempre a la misma velocidad constante, para saber qué tan lejos llegó solo multiplicas su velocidad por el tiempo.',
    goldenRule: '$d = v \\cdot t$ (en metros).',
    mashalAnalogy: 'Si caminas 2 metros cada segundo, en 5 segundos avanzas 10 metros sin cambiar de ritmo.',
    workedExample: 'A $v = 15\\text{ m/s}$ durante $t = 4\\text{ s}$:\n$$d = 15 \\times 4 = 60\\text{ m}$$',
    topTrapWarning: 'Dividir o sumar en lugar de multiplicar $v \\cdot t$.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_MRU_BASICO' }
  },
  {
    id: 'tema-niv-fis-mru-velocidad-tiempo',
    campId: 'camp-fis-cinematica',
    order: 3,
    title: 'MRU: Calcular Velocidad (v = d/t) y Tiempo (t = d/v)',
    subtitle: 'Usar el triángulo mágico d-v-t para despejar sin memorizar',
    prerequisiteTopicId: 'tema-niv-fis-mru-basico',
    unlockThresholdPct: 70,
    microLessonSummary: 'Si ya sabes la distancia que recorrió el auto, puedes descubrir qué tan rápido iba ($v = d/t$) o cuánto tiempo tardó ($t = d/v$).',
    goldenRule: '$v = \\frac{d}{t}$ · $t = \\frac{d}{v}$.',
    mashalAnalogy: 'En el triángulo mágico, tapa con tu dedo la letra que buscas y mira si te queda multiplicar o dividir.',
    workedExample: 'Recorre $d = 120\\text{ m}$ en $t = 6\\text{ s}$:\n$$v = \\frac{120}{6} = 20\\text{ m/s}$$',
    topTrapWarning: 'Dividir al revés ($t / d$ en lugar de $d / t$).',
    generator: { engine: 'PHYSICS', templateId: 'FIS_MRU_VEL_TIEMPO' }
  },
  {
    id: 'tema-niv-fis-cinematica',
    campId: 'camp-fis-cinematica',
    order: 4,
    title: 'MRU con Conversión (km/h ↔ m/s)',
    subtitle: 'El factor mágico 3.6 para mezclar kilómetros/hora con segundos',
    prerequisiteTopicId: 'tema-niv-fis-mru-velocidad-tiempo',
    unlockThresholdPct: 70,
    microLessonSummary: 'Si el velocímetro marca en km/h pero el reloj mide en segundos, primero divide la velocidad entre 3.6 para pasar a m/s y recién aplica $d = v \\cdot t$.',
    goldenRule: '$1\\text{ m/s} = 3.6\\text{ km/h}$ · $\\text{km/h} \\div 3.6 = \\text{m/s}$.',
    mashalAnalogy: 'No puedes sumar metros con kilómetros hasta hablar el mismo idioma: el factor 3.6 es el traductor instantáneo.',
    workedExample: '$72\\text{ km/h} \\div 3.6 = 20\\text{ m/s}$\nEn $5\\text{ s}$: $$d = 20 \\times 5 = 100\\text{ m}$$',
    topTrapWarning: 'Mezclar velocidad en km/h con tiempo en segundos sin convertir primero a m/s.',
    generator: { engine: 'PHYSICS', templateId: 'FISICA_MRU_CONVERSION' }
  },

  // ---- FÍSICA CAMPAMENTO 6: CINEMÁTICA II — MRUV (4 LECCIONES) ----
  {
    id: 'tema-niv-fis-acel-concepto',
    campId: 'camp-fis-mruv',
    order: 1,
    title: '¿Qué es la Aceleración? (a = Δv / t)',
    subtitle: 'Cuánto cambia la velocidad en cada segundo',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'La aceleración mide qué tan rápido cambia tu velocidad. Si un auto acelera a 3 m/s², significa que cada segundo su velocidad aumenta en 3 m/s.',
    goldenRule: '$a = \\frac{v_f - v_0}{t}$ (en $\\text{m/s}^2$).',
    mashalAnalogy: 'Acelerar es como subir el volumen de 2 en 2 cada segundo: 0, 2, 4, 6...',
    workedExample: 'Pasa de $0\\text{ m/s}$ a $12\\text{ m/s}$ en $3\\text{ s}$:\n$$a = \\frac{12 - 0}{3} = 4\\text{ m/s}^2$$',
    topTrapWarning: 'Confundir velocidad ($\text{m/s}$) con aceleración ($\text{m/s}^2$).',
    generator: { engine: 'PHYSICS', templateId: 'FIS_ACEL_CONCEPTO' }
  },
  {
    id: 'tema-niv-fis-mruv',
    campId: 'camp-fis-mruv',
    order: 2,
    title: 'MRUV: Velocidad Final (vf = v0 + a·t)',
    subtitle: 'Saber a qué velocidad termina un móvil después de acelerar',
    prerequisiteTopicId: 'tema-niv-fis-acel-concepto',
    unlockThresholdPct: 70,
    microLessonSummary: 'Para hallar la velocidad final, tomas la velocidad con la que empezó ($v_0$) y le sumas el salto de velocidad que ganó ($a \\cdot t$).',
    goldenRule: '$v_f = v_0 + a \\cdot t$.',
    mashalAnalogy: 'Es como tu alcancía: empiezas con $v_0$ bolivianos y cada segundo metes $a$ bolivianos más.',
    workedExample: 'Parte del reposo ($v_0=0$) con $a = 4\\text{ m/s}^2$ por $3\\text{ s}$:\n$$v_f = 0 + 4(3) = 12\\text{ m/s}$$',
    topTrapWarning: 'Olvidar sumar $v_0$ cuando el móvil no parte del reposo.',
    generator: { engine: 'PHYSICS', templateId: 'FISICA_MRUV_ACELERACION' }
  },
  {
    id: 'tema-niv-fis-mruv-distancia',
    campId: 'camp-fis-mruv',
    order: 3,
    title: 'MRUV: Distancia Acelerada (d = v0·t + ½·a·t²)',
    subtitle: 'Cómo calcular cuántos metros avanza mientras acelera',
    prerequisiteTopicId: 'tema-niv-fis-mruv',
    unlockThresholdPct: 70,
    microLessonSummary: 'Como la velocidad va subiendo cada segundo, no podemos usar $d = v\\cdot t$. Usamos la fórmula con $\\frac{1}{2}at^2$, y si parte del reposo ($v_0 = 0$) queda súper corta.',
    goldenRule: '$d = v_0 t + \\frac{1}{2} a t^2$ (si $v_0 = 0$: $d = \\frac{1}{2} a t^2$).',
    mashalAnalogy: 'Cada segundo que aceleras das pasos más grandes que en el segundo anterior.',
    workedExample: 'Parte del reposo ($v_0 = 0$) con $a = 4\\text{ m/s}^2$ por $3\\text{ s}$:\n$$d = \\frac{1}{2}(4)(3^2) = 2 \\times 9 = 18\\text{ m}$$',
    topTrapWarning: 'Olvidar dividir entre 2 o olvidar elevar el tiempo al cuadrado ($t^2$).',
    generator: { engine: 'PHYSICS', templateId: 'FIS_MRUV_DISTANCIA' }
  },
  {
    id: 'tema-niv-fis-mruv-frenado',
    campId: 'camp-fis-mruv',
    order: 4,
    title: 'MRUV: Frenado y Desaceleración',
    subtitle: 'Cuando el móvil frena hasta detenerse (vf = 0)',
    prerequisiteTopicId: 'tema-niv-fis-mruv-distancia',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cuando un auto frena, la aceleración va en contra del movimiento (signo negativo) y su velocidad baja segundo a segundo hasta llegar a $v_f = 0$.',
    goldenRule: '$v_f = v_0 - a \\cdot t$ · Tiempo de frenado: $t = \\frac{v_0}{a}$.',
    mashalAnalogy: 'Si vas a 20 m/s y frenas quitando 5 m/s cada segundo, en 4 segundos te detienes por completo.',
    workedExample: 'Auto a $v_0 = 20\\text{ m/s}$ frena con $a = 5\\text{ m/s}^2$:\n$$t = \\frac{20}{5} = 4\\text{ s}$$',
    topTrapWarning: 'Sumar la aceleración al frenar en lugar de restarla.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_MRUV_FRENADO' }
  },

  // ---- FÍSICA CAMPAMENTO 7: CINEMÁTICA III — CAÍDA LIBRE Y TIRO VERTICAL (3 LECCIONES) ----
  {
    id: 'tema-niv-fis-caida-libre',
    campId: 'camp-fis-parabolico',
    order: 1,
    title: 'Caída Libre (g = 10 m/s²)',
    subtitle: 'Soltar desde reposo: altura (h = 5t²) y velocidad de impacto',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'La caída libre es un MRUV vertical donde la aceleración siempre es la gravedad $g = 10\\text{ m/s}^2$.',
    goldenRule: '$v_f = g \\cdot t$ · $h = \\frac{1}{2} g t^2 = 5t^2$.',
    mashalAnalogy: 'Al soltar una pelota, la Tierra le regala +10 m/s extra de velocidad cada segundo.',
    workedExample: 'Cae durante $3\\text{ s}$:\n$$h = 5(3^2) = 45\\text{ m}$$\n$$v_f = 10(3) = 30\\text{ m/s}$$',
    topTrapWarning: 'Usar $h = g \\cdot t$ en lugar de $h = \\frac{1}{2} g t^2$ (olvidando dividir entre 2 y elevar $t^2$).',
    generator: { engine: 'PHYSICS', templateId: 'FISICA_CAIDA_LIBRE' }
  },
  {
    id: 'tema-niv-fis-tiro-vert',
    campId: 'camp-fis-parabolico',
    order: 2,
    title: 'Tiro Vertical: Tiempo de Subida y Vuelo',
    subtitle: 'Cuánto tarda en llegar a la cima (v = 0) y volver al suelo',
    prerequisiteTopicId: 'tema-niv-fis-caida-libre',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cuando lanzas una pelota hacia arriba, la gravedad le quita 10 m/s cada segundo hasta que se frena en la cima. Lo que tarda en subir es igual a lo que tarda en bajar.',
    goldenRule: '$t_s = \\frac{v_0}{g}$ · $t_{\\text{vuelo}} = 2 \\cdot t_s$.',
    mashalAnalogy: 'Subir cuesta peaje de −10 m/s cada segundo; cuando se acaba la velocidad, comienza la bajada simétrica.',
    workedExample: 'Lanzado con $v_0 = 30\\text{ m/s}$:\n$$t_s = \\frac{30}{10} = 3\\text{ s}$$\n$$t_{\\text{vuelo}} = 2 \\times 3 = 6\\text{ s}$$',
    topTrapWarning: 'Confundir tiempo de subida ($t_s$) con tiempo total de vuelo ($2 t_s$).',
    generator: { engine: 'PHYSICS', templateId: 'FIS_TIRO_VERTICAL_PARABOLICO' }
  },
  {
    id: 'tema-niv-fis-tiro-altura',
    campId: 'camp-fis-parabolico',
    order: 3,
    title: 'Tiro Vertical: Altura Máxima (h máx = v₀² / 2g)',
    subtitle: 'Hasta qué altura sube una pelota lanzada hacia arriba',
    prerequisiteTopicId: 'tema-niv-fis-tiro-vert',
    unlockThresholdPct: 70,
    microLessonSummary: 'Para saber qué tan alto llega una pelota lanzada hacia arriba, elevas su velocidad inicial al cuadrado y la divides entre el doble de la gravedad ($2g = 20$).',
    goldenRule: '$h_{\\max} = \\frac{v_0^2}{2g} = \\frac{v_0^2}{20}$.',
    mashalAnalogy: 'Mientras más fuerte pateas el balón hacia el cielo, mucho más alto sube porque la velocidad va al cuadrado.',
    workedExample: 'Lanzado con $v_0 = 30\\text{ m/s}$:\n$$h_{\\max} = \\frac{30^2}{20} = \\frac{900}{20} = 45\\text{ m}$$',
    topTrapWarning: 'Olvidar elevar $v_0$ al cuadrado o dividir entre $10$ en lugar de $20$.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_TIRO_ALTURA' }
  },

  // ---- FÍSICA CAMPAMENTO 8: CINEMÁTICA IV — MOVIMIENTO PARABÓLICO (2 LECCIONES) ----
  {
    id: 'tema-niv-fis-parabolico',
    campId: 'camp-fis-tiro-parabolico',
    order: 1,
    title: 'Tiro Horizontal (Desde una Mesa o Avión)',
    subtitle: 'Eje X es MRU (sin gravedad) y Eje Y es Caída Libre',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Si una pelota rueda fuera de una mesa, hace dos cosas a la vez: hacia adelante avanza parejo (MRU) y hacia abajo cae por la gravedad.',
    goldenRule: 'Eje $X$: $x = v_x \\cdot t$ · Eje $Y$: $h = 5t^2$.',
    mashalAnalogy: 'Es como caminar mirando al frente mientras sueltas una moneda: cae al suelo mientras avanza.',
    workedExample: 'Sale horizontalmente a $v_x = 15\\text{ m/s}$ y cae $t = 2\\text{ s}$:\n$$x = 15 \\times 2 = 30\\text{ m}$$',
    topTrapWarning: 'Meter la gravedad $g$ en el movimiento horizontal $X$ (en $X$ la aceleración es $0$).',
    generator: { engine: 'PHYSICS', templateId: 'FIS_TIRO_PARABOLICO' }
  },
  {
    id: 'tema-niv-fis-parabolico-oblicuo',
    campId: 'camp-fis-tiro-parabolico',
    order: 2,
    title: 'Tiro Parabólico Oblicuo (Con Ángulo θ)',
    subtitle: 'Separar la velocidad inicial en vx (cos) y vy (sen)',
    prerequisiteTopicId: 'tema-niv-fis-parabolico',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cuando pateas un balón inclinado con un ángulo $\\theta$, primero separas la velocidad en $v_x = v_0\\cos\\theta$ (para la distancia) y $v_y = v_0\\sin\\theta$ (para el tiempo y la altura).',
    goldenRule: '$v_x = v_0 \\cos\\theta$ (MRU) · $v_y = v_0 \\sin\\theta$ (Tiro Vertical).',
    mashalAnalogy: 'La patada inclinada se divide en dos: una parte empuja hacia la cancha ($v_x$) y otra hacia el cielo ($v_y$).',
    workedExample: 'Patada de $v_0 = 20\\text{ m/s}$ a $30^\\circ$ ($\sin 30^\\circ = 0.5$):\n$$v_y = 20(0.5) = 10\\text{ m/s} \\Rightarrow t_s = 1\\text{ s}$$',
    topTrapWarning: 'Usar la velocidad total $v_0$ sin sacar $v_x$ y $v_y$ con coseno y seno.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_PARABOLICO_OBLICUO' }
  },

  // ---- FÍSICA CAMPAMENTO 9: ESTÁTICA, NEWTON Y PLANO INCLINADO (4 LECCIONES) ----
  {
    id: 'tema-niv-fis-estatica',
    campId: 'camp-fis-dinamica',
    order: 1,
    title: 'Estática, Peso y Equilibrio (ΣF = 0)',
    subtitle: 'Masa vs. peso (W = m·g), Normal y tensión',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'En equilibrio, fuerzas hacia arriba = fuerzas hacia abajo y fuerzas a la derecha = fuerzas a la izquierda.',
    goldenRule: '$W = m \\cdot g$ y $\\sum F = 0$.',
    mashalAnalogy: 'Una cuerda quieta jala hacia arriba con la misma fuerza con la que el peso jala hacia abajo.',
    workedExample: 'Bloque de masa $m = 6\\text{ kg}$ colgando en reposo ($g=10$):\n$$W = 6 \\times 10 = 60\\text{ N} \\Rightarrow T = 60\\text{ N}$$',
    topTrapWarning: 'Responder la masa en kg (6) cuando la pregunta pide el peso o la tensión en Newtons (60 N).',
    generator: { engine: 'PHYSICS', templateId: 'FISICA_ESTATICA_EQUILIBRIO' }
  },
  {
    id: 'tema-niv-fis-dinamica',
    campId: 'camp-fis-dinamica',
    order: 2,
    title: 'Segunda Ley de Newton (F = m·a)',
    subtitle: 'Fuerza neta, masa y aceleración',
    prerequisiteTopicId: 'tema-niv-fis-estatica',
    unlockThresholdPct: 70,
    microLessonSummary: 'A mayor fuerza neta, mayor aceleración; a mayor masa, más cuesta acelerar.',
    goldenRule: '$F_{\\text{neta}} = m \\cdot a$.',
    mashalAnalogy: 'Empujar un carrito vacío acelera mucho más rápido que empujar uno lleno.',
    workedExample: 'Fuerza neta $24\\text{ N}$ sobre $m = 4\\text{ kg}$:\n$$a = \\frac{24}{4} = 6\\text{ m/s}^2$$',
    topTrapWarning: 'Multiplicar fuerza por masa en vez de dividir $a = F / m$.',
    generator: { engine: 'PHYSICS', templateId: 'FISICA_DINAMICA_NEWTON' }
  },
  {
    id: 'tema-niv-fis-rozamiento',
    campId: 'camp-fis-dinamica',
    order: 3,
    title: 'Fuerza de Rozamiento (Fricción)',
    subtitle: 'Coeficiente μ y fuerza Normal (fr = μ·N)',
    prerequisiteTopicId: 'tema-niv-fis-dinamica',
    unlockThresholdPct: 70,
    microLessonSummary: 'El rozamiento se opone siempre al deslizamiento y se calcula multiplicando el coeficiente de aspereza ($\\mu$) por la fuerza Normal ($N$).',
    goldenRule: '$f_r = \\mu \\cdot N$ (en superficie horizontal: $N = m \\cdot g$).',
    mashalAnalogy: 'El rozamiento es el freno invisible entre la caja y el piso.',
    workedExample: 'Caja de $5\\text{ kg}$ ($N = 50\\text{ N}$) con $\\mu = 0.3$:\n$$f_r = 0.3 \\times 50 = 15\\text{ N}$$',
    topTrapWarning: 'Multiplicar $\\mu$ por la masa en kg ($5$) sin multiplicar primero por $g = 10$.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_ROZAMIENTO_FRICCION' }
  },
  {
    id: 'tema-niv-fis-plano-inclinado',
    campId: 'camp-fis-dinamica',
    order: 4,
    title: 'Plano Inclinado (Descomposición del Peso)',
    subtitle: 'Componente que desliza (mg·sen θ) y Normal (mg·cos θ)',
    prerequisiteTopicId: 'tema-niv-fis-rozamiento',
    unlockThresholdPct: 70,
    microLessonSummary: 'En una rampa inclinada ángulo $\\theta$, el peso se divide en dos: una parte jala hacia abajo de la rampa ($W\\sin\\theta$) y otra presiona contra la rampa ($N = W\\cos\\theta$).',
    goldenRule: 'Desliza: $W_x = mg\\sin\\theta$ · Normal: $N = mg\\cos\\theta$.',
    mashalAnalogy: 'Mientras más empinada es una resbaladilla en el parque, más parte de tu peso te empuja hacia abajo.',
    workedExample: 'Bloque de $4\\text{ kg}$ ($W = 40\\text{ N}$) en rampa de $30^\\circ$:\n$$W_x = 40 \\cdot \\sin(30^\\circ) = 40(0.5) = 20\\text{ N}$$',
    topTrapWarning: 'Usar coseno para la componente que desliza por la rampa (en plano inclinado, desliza con SENO).',
    generator: { engine: 'PHYSICS', templateId: 'FIS_PLANO_INCLINADO' }
  },

  // ---- FÍSICA CAMPAMENTO 10: TRABAJO, POTENCIA Y ENERGÍA (4 LECCIONES) ----
  {
    id: 'tema-niv-fis-trabajo-pot',
    campId: 'camp-fis-energia',
    order: 1,
    title: 'Trabajo Mecánico (W = F · d en Joules)',
    subtitle: 'Cuánta energía gastas al empujar o mover un objeto',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'En Física realizas trabajo mecánico cuando aplicas una fuerza y logras mover el objeto una distancia ($W = F \\cdot d$). Se mide en Joules (J).',
    goldenRule: '$W = F \\cdot d$ (Joules = $\\text{N} \\cdot \\text{m}$).',
    mashalAnalogy: 'Si empujas una pared y no se mueve ($d = 0$), por más que te canses tu trabajo físico es cero.',
    workedExample: 'Fuerza $30\\text{ N}$ empuja una caja $4\\text{ m}$:\n$$W = 30 \\times 4 = 120\\text{ J}$$',
    topTrapWarning: 'Dividir fuerza entre distancia en lugar de multiplicar $F \\cdot d$.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_TRABAJO_POTENCIA' }
  },
  {
    id: 'tema-niv-fis-potencia-mec',
    campId: 'camp-fis-energia',
    order: 2,
    title: 'Potencia Mecánica (P = W / t en Watts)',
    subtitle: 'Qué tan rápido realizas un trabajo',
    prerequisiteTopicId: 'tema-niv-fis-trabajo-pot',
    unlockThresholdPct: 70,
    microLessonSummary: 'La potencia mide qué tan rápido haces un trabajo: divides el trabajo ($W$ en Joules) entre el tiempo ($t$ en segundos). Se mide en Watts (W).',
    goldenRule: '$P = \\frac{W}{t}$ (Watts = $\\text{J/s}$).',
    mashalAnalogy: 'Subir 10 cajas en 1 minuto requiere 10 veces más potencia que subirlas en 10 minutos.',
    workedExample: 'Un motor hace $W = 120\\text{ J}$ en $t = 4\\text{ s}$:\n$$P = \\frac{120}{4} = 30\\text{ W}$$',
    topTrapWarning: 'Multiplicar trabajo por tiempo en lugar de dividir $W / t$.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_POTENCIA_MEC' }
  },
  {
    id: 'tema-niv-fis-energia',
    campId: 'camp-fis-energia',
    order: 3,
    title: 'Energía Cinética y Potencial (Ec y Ep)',
    subtitle: 'Energía de movimiento y energía de altura',
    prerequisiteTopicId: 'tema-niv-fis-potencia-mec',
    unlockThresholdPct: 70,
    microLessonSummary: 'La energía cinética depende de la velocidad al cuadrado; la potencial depende de la altura.',
    goldenRule: '$E_c = \\frac{1}{2}mv^2$ · $E_p = mgh$.',
    mashalAnalogy: 'En una montaña rusa, la altura arriba ($E_p$) es energía almacenada lista para volverse velocidad ($E_c$).',
    workedExample: 'Objeto de $2\\text{ kg}$ a $v = 6\\text{ m/s}$:\n$$E_c = \\frac{1}{2}(2)(6^2) = 36\\text{ J}$$',
    topTrapWarning: 'Olvidar elevar al cuadrado la velocidad ($v^2$) o dividir entre 2 en la energía cinética.',
    generator: { engine: 'PHYSICS', templateId: 'FISICA_TRABAJO_ENERGIA' }
  },
  {
    id: 'tema-niv-fis-conservacion',
    campId: 'camp-fis-energia',
    order: 4,
    title: 'Conservación de la Energía Mecánica',
    subtitle: 'Transformación Ep ↔ Ec sin fricción (v = √2gh)',
    prerequisiteTopicId: 'tema-niv-fis-energia',
    unlockThresholdPct: 70,
    microLessonSummary: 'Sin rozamiento, la energía mecánica total se conserva: toda la energía potencial arriba se convierte en energía cinética abajo.',
    goldenRule: '$mgh = \\frac{1}{2}mv^2 \\Rightarrow v = \\sqrt{2gh}$ (la masa se cancela).',
    mashalAnalogy: 'La energía es como dinero que cambia de bolsillo ($E_p \\to E_c$) sin perder ni un boliviano.',
    workedExample: 'Cae desde $h = 20\\text{ m}$ ($g = 10$):\n$$v = \\sqrt{2(10)(20)} = \\sqrt{400} = 20\\text{ m/s}$$',
    topTrapWarning: 'Olvidar sacar la raíz cuadrada al final o pensar que falta el dato de la masa.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_CONSERVACION_ENERGIA' }
  },

  // ---- FÍSICA CAMPAMENTO 11: FLUIDOS (4 LECCIONES) ----
  {
    id: 'tema-niv-fis-dens-pres',
    campId: 'camp-fis-fluidos-termo',
    order: 1,
    title: 'Densidad (ρ = m/V): ¿Por qué flota o se hunde?',
    subtitle: 'Cuánta masa cabe apretada en cada pedacito de volumen',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'La densidad te dice qué tan apretada está la masa dentro de un volumen. Si es menos denso que el agua, flota; si es más denso, se hunde.',
    goldenRule: '$\\rho = \\frac{m}{V}$ (agua pura: $1\\text{ g/cm}^3 = 1000\\text{ kg/m}^3$).',
    mashalAnalogy: 'Un kilo de plomo y un kilo de algodón tienen la misma masa, pero el plomo está súper apretado en un cubito chiquito (alta densidad).',
    workedExample: 'Masa $20\\text{ g}$ en $4\\text{ cm}^3$:\n$$\\rho = \\frac{20}{4} = 5\\text{ g/cm}^3$$',
    topTrapWarning: 'Multiplicar masa por volumen en lugar de dividir $m / V$.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_DENSIDAD_PRESION_SOLIDA' }
  },
  {
    id: 'tema-niv-fis-presion-solida',
    campId: 'camp-fis-fluidos-termo',
    order: 2,
    title: 'Presión en Sólidos (P = F/A)',
    subtitle: 'Por qué una aguja pincha y una tabla ancha no',
    prerequisiteTopicId: 'tema-niv-fis-dens-pres',
    unlockThresholdPct: 70,
    microLessonSummary: 'La presión mide qué tan concentrada está una fuerza sobre una superficie. A menor área, mayor presión.',
    goldenRule: '$P = \\frac{F}{A}$ (Pascales = $\\text{N/m}^2$).',
    mashalAnalogy: 'Si pisas la nieve con zapatillas te hundes, pero con raquetas anchas repartes tu peso y no te hundes.',
    workedExample: 'Fuerza $100\\text{ N}$ sobre área $2\\text{ m}^2$:\n$$P = \\frac{100}{2} = 50\\text{ Pa}$$',
    topTrapWarning: 'Multiplicar fuerza por área en lugar de dividir $F / A$.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_PRESION_SOLIDA' }
  },
  {
    id: 'tema-niv-fis-fluidos',
    campId: 'camp-fis-fluidos-termo',
    order: 3,
    title: 'Presión Hidrostática en Líquidos (P = ρgh)',
    subtitle: 'Cómo aumenta la presión con la profundidad',
    prerequisiteTopicId: 'tema-niv-fis-presion-solida',
    unlockThresholdPct: 70,
    microLessonSummary: 'En agua pura, cada metro de profundidad aumenta la presión en 10 kPa.',
    goldenRule: '$P = \\rho \\cdot g \\cdot h$.',
    mashalAnalogy: 'Cuanto más hondo buceas en el Lago Titicaca, más columna de agua cargas encima.',
    workedExample: 'A $h = 4\\text{ m}$ en agua ($\\rho = 1000\\text{ kg/m}^3, g = 10$):\n$$P = 1000 \\times 10 \\times 4 = 40\\,000\\text{ Pa} = 40\\text{ kPa}$$',
    topTrapWarning: 'Confundir Pascales (Pa) con kiloPascales (1 kPa = 1000 Pa).',
    generator: { engine: 'PHYSICS', templateId: 'FISICA_HIDROSTATICA_PRESION' }
  },
  {
    id: 'tema-niv-fis-pascal',
    campId: 'camp-fis-fluidos-termo',
    order: 4,
    title: 'Principio de Pascal y Empuje de Arquímedes',
    subtitle: 'Prensa hidráulica (F₁/A₁ = F₂/A₂) y flotación',
    prerequisiteTopicId: 'tema-niv-fis-fluidos',
    unlockThresholdPct: 70,
    microLessonSummary: 'La presión aplicada a un líquido encerrado se transmite por igual en todas direcciones, permitiendo multiplicar fuerzas en una prensa hidráulica.',
    goldenRule: 'Pascal: $\\frac{F_1}{A_1} = \\frac{F_2}{A_2}$ · Arquímedes: $E = \\rho_{\\text{liq}} g V_{\\text{sum}}$.',
    mashalAnalogy: 'Una prensa hidráulica es una palanca hecha de líquido que multiplica tu fuerza según el tamaño del pistón.',
    workedExample: '$F_1 = 20\\text{ N}$ en $A_1 = 2\\text{ cm}^2$, con $A_2 = 10\\text{ cm}^2$ (5× mayor):\n$$F_2 = 20 \\times 5 = 100\\text{ N}$$',
    topTrapWarning: 'Sumar la diferencia de áreas en lugar de multiplicar por el cociente $A_2 / A_1$.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_PASCAL_ARQUIMEDES' }
  },

  // ---- FÍSICA CAMPAMENTO 12: CALOR, TEMPERATURA Y GASES (3 LECCIONES) ----
  {
    id: 'tema-niv-fis-termodinamica',
    campId: 'camp-fis-termodinamica',
    order: 1,
    title: 'Escalas Térmicas (Celsius ↔ Kelvin)',
    subtitle: 'Temperatura absoluta en Termodinámica',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'La escala Kelvin siempre es 273 unidades mayor que la escala Celsius.',
    goldenRule: '$T(\\text{K}) = T(^\\circ\\text{C}) + 273$.',
    mashalAnalogy: 'Kelvin arranca 273 escalones abajo del cero de Celsius.',
    workedExample: '$27^\\circ\\text{C}$ a Kelvin:\n$$T = 27 + 273 = 300\\text{ K}$$',
    topTrapWarning: 'Restar 273 cuando pasas de °C a K (de °C a K siempre se SUMA 273).',
    generator: { engine: 'PHYSICS', templateId: 'FISICA_TERMODINAMICA_CALOR' }
  },
  {
    id: 'tema-niv-fis-calor-sens',
    campId: 'camp-fis-termodinamica',
    order: 2,
    title: 'Calor Sensible (Q = m·c·ΔT)',
    subtitle: 'Calorías necesarias para cambiar la temperatura',
    prerequisiteTopicId: 'tema-niv-fis-termodinamica',
    unlockThresholdPct: 70,
    microLessonSummary: 'Para calcular el calor absorbido o cedido, multiplica masa por calor específico por el cambio de temperatura ($\\Delta T = T_f - T_i$).',
    goldenRule: '$Q = m \\cdot c \\cdot (T_f - T_i)$ · Agua: $c = 1\\text{ cal/g}\\cdot^\\circ\\text{C}$.',
    mashalAnalogy: 'Calentar el doble de agua para un mate o subir el doble de grados requiere exactamente el doble de calorías.',
    workedExample: '$100\\text{ g}$ de agua de $20^\\circ\\text{C}$ a $50^\\circ\\text{C}$ ($\\Delta T = 30$):\n$$Q = 100 \\times 1 \\times 30 = 3000\\text{ cal}$$',
    topTrapWarning: 'Usar la temperatura final ($T_f$) en vez de la diferencia $\\Delta T = T_f - T_i$.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_CALOR_SENSIBLE' }
  },
  {
    id: 'tema-niv-fis-gases-ideales',
    campId: 'camp-fis-termodinamica',
    order: 3,
    title: 'Leyes de los Gases Ideales (Boyle y Charles)',
    subtitle: 'Relación entre Presión, Volumen y Temperatura absoluta (K)',
    prerequisiteTopicId: 'tema-niv-fis-calor-sens',
    unlockThresholdPct: 70,
    microLessonSummary: 'En un gas encerrado, si aprietas el volumen (a temperatura constante) la presión sube; si calientas el gas (en Kelvin) el volumen o presión suben.',
    goldenRule: '$\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}$ (¡$T$ SIEMPRE en Kelvin!).',
    mashalAnalogy: 'Como una llanta de bicicleta: si la aplastas a la mitad de volumen, la presión adentro se duplica.',
    workedExample: 'Gas a $P_1 = 2\\text{ atm}$ y $V_1 = 6\\text{ L}$ se comprime a $V_2 = 3\\text{ L}$ ($T$ constante):\n$$P_2 = \\frac{2 \\times 6}{3} = 4\\text{ atm}$$',
    topTrapWarning: 'Meter la temperatura en grados Celsius ($^\\circ\\text{C}$) en lugar de convertir primero a Kelvin (+ 273).',
    generator: { engine: 'PHYSICS', templateId: 'FIS_GASES_IDEALES' }
  },

  // ---- FÍSICA CAMPAMENTO 13: ELECTRICIDAD Y CIRCUITOS (4 LECCIONES) ----
  {
    id: 'tema-niv-fis-coulomb',
    campId: 'camp-fis-fluidos-elec',
    order: 1,
    title: 'Carga Eléctrica y Ley de Coulomb',
    subtitle: 'Atracción/repulsión y ley inversa del cuadrado (1/r²)',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Cargas de igual signo se repelen y opuestas se atraen. La fuerza eléctrica disminuye con el CUADRADO de la distancia que las separa.',
    goldenRule: '$F = k\\frac{|q_1 q_2|}{r^2}$ (si $r$ se duplica, $F$ se divide entre $4$).',
    mashalAnalogy: 'Al alejar dos imanes al doble de distancia, su fuerza cae 4 veces más rápido.',
    workedExample: 'Si $F = 20\\text{ N}$ y se duplica la distancia ($2r$):\n$$F_{\\text{nueva}} = \\frac{20}{2^2} = \\frac{20}{4} = 5\\text{ N}$$',
    topTrapWarning: 'Dividir entre 2 en lugar de $2^2 = 4$ cuando se duplica la distancia.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_ELECTROSTATICA_COULOMB' }
  },
  {
    id: 'tema-niv-fis-electricidad',
    campId: 'camp-fis-fluidos-elec',
    order: 2,
    title: 'Ley de Ohm (V = I·R)',
    subtitle: 'Voltaje (V), corriente (A) y resistencia (Ω)',
    prerequisiteTopicId: 'tema-niv-fis-coulomb',
    unlockThresholdPct: 70,
    microLessonSummary: 'El triángulo V-I-R te permite despejar voltaje, corriente o resistencia en 2 segundos.',
    goldenRule: '$V = I \\cdot R \\iff I = \\frac{V}{R}$.',
    mashalAnalogy: 'El voltaje es la presión del agua, la corriente es el caudal y la resistencia es lo angosto de la tubería.',
    workedExample: 'Voltaje $V = 12\\text{ V}$ y resistencia $R = 4\\,\\Omega$:\n$$I = \\frac{12}{4} = 3\\text{ A}$$',
    topTrapWarning: 'Multiplicar $V \\times R$ al despejar la corriente $I$ (recuerda: $I = V / R$).',
    generator: { engine: 'PHYSICS', templateId: 'FISICA_LEY_DE_OHM' }
  },
  {
    id: 'tema-niv-fis-circuitos',
    campId: 'camp-fis-fluidos-elec',
    order: 3,
    title: 'Circuitos en Serie y Paralelo (Req)',
    subtitle: 'Cómo combinar resistencias en ambos tipos de conexión',
    prerequisiteTopicId: 'tema-niv-fis-electricidad',
    unlockThresholdPct: 70,
    microLessonSummary: 'En SERIE las resistencias se suman directo ($R_1 + R_2$). En PARALELO abren caminos alternos y la resistencia total disminuye ($\\frac{R_1 R_2}{R_1 + R_2}$).',
    goldenRule: 'Serie: $R_{\\text{eq}} = R_1 + R_2$ · Paralelo: $R_{\\text{eq}} = \\frac{R_1 R_2}{R_1 + R_2}$.',
    mashalAnalogy: 'Dos peajes seguidos (serie) suman freno; dos carriles en paralelo alivian el tráfico.',
    workedExample: '$6\\,\\Omega$ y $3\\,\\Omega$ en paralelo:\n$$R_{\\text{eq}} = \\frac{6 \\times 3}{6 + 3} = \\frac{18}{9} = 2\\,\\Omega$$',
    topTrapWarning: 'Sumar las resistencias cuando el circuito está conectado en PARALELO.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_CIRCUITOS_SERIE_PARALELO' }
  },
  {
    id: 'tema-niv-fis-pot-opt',
    campId: 'camp-fis-fluidos-elec',
    order: 4,
    title: 'Potencia Eléctrica (P = V·I) y Consumo en Bs.',
    subtitle: 'Consumo en Watts, energía en kWh y factura de luz',
    prerequisiteTopicId: 'tema-niv-fis-circuitos',
    unlockThresholdPct: 70,
    microLessonSummary: 'La potencia eléctrica en Watts es voltaje por corriente ($P = V\\cdot I$). Para saber cuánto pagas en Bs. en tu factura de luz, multiplicas los kWh por el precio del kWh.',
    goldenRule: 'Potencia: $P = V \\cdot I$ (W) · Energía: $E(\\text{kWh}) = P(\\text{kW}) \\cdot t(\\text{h})$.',
    mashalAnalogy: 'La potencia es qué tan rápido gasta electricidad un aparato; el medidor cobra los kWh acumulados al mes en Bolivianos.',
    workedExample: 'Foco de $220\\text{ V}$ y $2\\text{ A}$:\n$$P = 220 \\times 2 = 440\\text{ W}$$\nDucha de $2\\text{ kW}$ por $3\\text{ h}$ a $\\text{Bs. } 1/\\text{kWh}$: $$\\text{Bs. } 6$$',
    topTrapWarning: 'Dividir $V / I$ (resistencia) en lugar de multiplicar $V \\cdot I$ para la potencia eléctrica.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_POTENCIA_ELEC_OPTICA' }
  },

  // ---- FÍSICA CAMPAMENTO 14: ONDAS, SONIDO Y ÓPTICA (2 LECCIONES) ----
  {
    id: 'tema-niv-fis-ondas',
    campId: 'camp-fis-ondas-optica',
    order: 1,
    title: 'Ondas y Sonido (v = λ · f)',
    subtitle: 'Longitud de onda, frecuencia en Hertz y velocidad',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Una onda viaja llevando energía sin llevar materia. Su velocidad depende de qué tan largas son las olas ($\\lambda$) y cuántas pasan por segundo ($f$).',
    goldenRule: '$v = \\lambda \\cdot f$ (en $\\text{m/s}$, con $\\lambda$ en metros y $f$ en Hz).',
    mashalAnalogy: 'Si das 5 pasos por segundo ($f = 5\\text{ Hz}$) y cada paso mide 2 metros ($\\lambda = 2\\text{ m}$), avanzas a 10 m/s.',
    workedExample: 'Onda con $\\lambda = 2\\text{ m}$ y $f = 5\\text{ Hz}$:\n$$v = 2 \\times 5 = 10\\text{ m/s}$$',
    topTrapWarning: 'Dividir frecuencia entre longitud de onda en vez de multiplicar $\\lambda \\cdot f$.',
    generator: { engine: 'PHYSICS', templateId: 'FIS_ONDAS_SONIDO' }
  },
  {
    id: 'tema-niv-fis-ondas-optica',
    campId: 'camp-fis-ondas-optica',
    order: 2,
    title: 'Óptica Geométrica: Espejos y Reflexión',
    subtitle: 'Ley de Reflexión (θi = θr) medida desde la Normal',
    prerequisiteTopicId: 'tema-niv-fis-ondas',
    unlockThresholdPct: 70,
    microLessonSummary: 'En óptica geométrica, todo rayo de luz que rebota en un espejo plano sale con el mismo ángulo con el que entró ($\theta_i = \theta_r$) medido desde la línea normal.',
    goldenRule: 'Reflexión: $\\theta_i = \\theta_r$.',
    mashalAnalogy: 'La luz rebota en un espejo con el mismo ángulo que una bola de billar en la banda.',
    workedExample: 'Rayo incide a $35^\\circ$ respecto a la normal $\\Rightarrow$ refleja a $35^\\circ$.',
    topTrapWarning: 'Medir el ángulo desde la superficie del espejo en vez de medirlo desde la línea normal (perpendicular).',
    generator: { engine: 'PHYSICS', templateId: 'FIS_ONDAS_OPTICA' }
  },

  // ---- QUÍMICA CAMPAMENTO 1: MATERIA, MEZCLAS Y CAMBIOS DE ESTADO (3 LECCIONES) ----
  {
    id: 'tema-niv-qui-materia',
    campId: 'camp-qui-atomo',
    order: 1,
    title: 'Sustancias Puras vs. Mezclas (Homogéneas y Heterogéneas)',
    subtitle: 'Distinguir si ves una sola fase o varias capas en el vaso',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Una mezcla homogénea se ve uniforme (1 sola fase, como agua con azúcar disuelta). Una mezcla heterogénea deja ver sus partes (2+ fases, como agua con aceite).',
    goldenRule: 'Homogénea = 1 fase uniforme · Heterogénea = 2 o más fases visibles.',
    mashalAnalogy: 'Un té dulce bien mezclado es homogéneo (todo sabe igual); una sopa de fideo es heterogénea (ves el fideo y el caldo por separado).',
    workedExample: 'Agua + sal disuelta = mezcla homogénea.\nAgua + arena = mezcla heterogénea.',
    topTrapWarning: 'Llamar "sustancia pura" al agua con sal o al aire solo porque se ven transparentes.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_MATERIA_MEZCLAS' }
  },
  {
    id: 'tema-niv-qui-estados',
    campId: 'camp-qui-atomo',
    order: 2,
    title: 'Estados de la Materia y Cambios de Estado',
    subtitle: 'Fusión, vaporización, condensación, solidificación y sublimación',
    prerequisiteTopicId: 'tema-niv-qui-materia',
    unlockThresholdPct: 70,
    microLessonSummary: 'La materia puede estar sólida, líquida o gaseosa. Al calentar o enfriar cambia de estado sin dejar de ser la misma sustancia.',
    goldenRule: 'Sólido → Líquido = Fusión · Líquido → Gas = Vaporización · Sólido → Gas = Sublimación.',
    mashalAnalogy: 'Un cubito de hielo que se derrite en tu refresco sigue siendo agua, solo cambió de sólido a líquido (fusión).',
    workedExample: 'Hielo seco pasando directo de sólido a gas:\n$$\\text{Sólido} \\longrightarrow \\text{Gas} = \\text{Sublimación}$$',
    topTrapWarning: 'Confundir evaporación (líquido a gas) con sublimación (sólido directo a gas).',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_ESTADOS_MATERIA' }
  },
  {
    id: 'tema-niv-qui-cambios',
    campId: 'camp-qui-atomo',
    order: 3,
    title: 'Cambios Físicos vs. Cambios Químicos',
    subtitle: 'Cuándo sigue siendo la misma sustancia y cuándo nace una nueva',
    prerequisiteTopicId: 'tema-niv-qui-estados',
    unlockThresholdPct: 70,
    microLessonSummary: 'En un cambio físico cambia la forma o el estado, pero la sustancia sigue siendo la misma. En un cambio químico se forman sustancias nuevas (hay reacción).',
    goldenRule: 'Físico = misma sustancia (derretir, cortar). Químico = sustancia nueva (quemar, oxidar).',
    mashalAnalogy: 'Doblar una hoja de papel es un cambio físico (sigue siendo papel); quemarla es un cambio químico (se vuelve ceniza y humo).',
    workedExample: 'Hervir agua = cambio físico.\nOxidar un clavo o quemar madera = cambio químico.',
    topTrapWarning: 'Creer que hervir agua es un cambio químico porque salen burbujas.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_CAMBIOS_FIS_QUIM' }
  },

  // ---- QUÍMICA CAMPAMENTO 2: EL ÁTOMO, TABLA PERIÓDICA Y ENLACES (4 LECCIONES) ----
  {
    id: 'tema-niv-quim-atomo',
    campId: 'camp-qui-estructura-tabla',
    order: 1,
    title: 'Estructura Atómica (Z, A y Neutrones)',
    subtitle: 'Protones, neutrones y electrones en el átomo',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'El número atómico $Z$ indica los protones; los neutrones se hallan restando $A - Z$.',
    goldenRule: '$A = Z + N \\Rightarrow N = A - Z$.',
    mashalAnalogy: '$Z$ es el carnet de identidad del elemento: nunca cambia para el mismo átomo.',
    workedExample: 'Átomo con $Z = 11$ y $A = 23$:\n$p^+ = 11$\n$e^- = 11$\n$n^0 = 23 - 11 = 12$',
    topTrapWarning: 'Sumar $A + Z$ en vez de restar $A - Z$ para hallar los neutrones.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUIMICA_ESTRUCTURA_ATOMICA' }
  },
  {
    id: 'tema-niv-qui-tabla',
    campId: 'camp-qui-estructura-tabla',
    order: 2,
    title: 'Tabla Periódica: Grupos, Periodos y Metales',
    subtitle: 'Filas (periodos), columnas (grupos) y familias químicas',
    prerequisiteTopicId: 'tema-niv-quim-atomo',
    unlockThresholdPct: 70,
    microLessonSummary: 'La Tabla Periódica ordena los elementos por su número atómico Z. Las filas horizontales son Periodos y las columnas verticales son Grupos.',
    goldenRule: 'Periodo = fila horizontal (capas) · Grupo = columna vertical (familia).',
    mashalAnalogy: 'La Tabla Periódica es un edificio: cada piso es una capa y cada columna una familia con el mismo comportamiento.',
    workedExample: 'El Sodio (Na) está en el Grupo 1 (alcalinos): es un metal muy reactivo.',
    topTrapWarning: 'Confundir filas horizontales (periodos) con columnas verticales (grupos).',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_TABLA_PERIODICA_VALENCIA' }
  },
  {
    id: 'tema-niv-qui-octeto',
    campId: 'camp-qui-estructura-tabla',
    order: 3,
    title: 'Electrones de Valencia y Regla del Octeto',
    subtitle: 'Por qué los átomos buscan completar 8 electrones en su última capa',
    prerequisiteTopicId: 'tema-niv-qui-tabla',
    unlockThresholdPct: 70,
    microLessonSummary: 'Los electrones de la última capa (valencia) deciden cómo se combina un átomo. Casi todos los átomos buscan llegar a 8 electrones en su capa externa para estar estables.',
    goldenRule: 'Octeto = 8 electrones de valencia (como los Gases Nobles del Grupo 18).',
    mashalAnalogy: 'Un átomo con 7 electrones es como alguien al que le falta 1 figurita para llenar su álbum de 8: está desesperado por conseguirla.',
    workedExample: 'El Cloro (Grupo VIIA) tiene $7$ electrones de valencia: le falta $1$ para completar el octeto ($8$).',
    topTrapWarning: 'Confundir el número atómico total Z con los electrones de la última capa.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_OCTETO_VALENCIA' }
  },
  {
    id: 'tema-niv-qui-enlaces',
    campId: 'camp-qui-estructura-tabla',
    order: 4,
    title: 'Enlaces Químicos (Iónico, Covalente e Iones)',
    subtitle: 'Transferir vs. compartir electrones, cationes y aniones',
    prerequisiteTopicId: 'tema-niv-qui-octeto',
    unlockThresholdPct: 70,
    microLessonSummary: 'Un Metal + No Metal transfieren electrones formando un Enlace Iónico ($\\text{NaCl}$). Dos No Metales comparten electrones formando un Enlace Covalente ($\\text{H}_2\\text{O}$).',
    goldenRule: 'Metal + No Metal = Iónico · No Metal + No Metal = Covalente · Catión (+) pierde e⁻.',
    mashalAnalogy: 'Enlace iónico es regalar una moneda; enlace covalente es juntar dinero entre amigos.',
    workedExample: '$\\text{Na}$ (metal) + $\\text{Cl}$ (no metal) → Enlace Iónico ($\\text{Na}^+\\text{Cl}^-$).',
    topTrapWarning: 'Creer que perder electrones deja carga negativa (los electrones son negativos: perderlos da carga positiva +).',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_ENLACES_QUIMICOS' }
  },

  // ---- QUÍMICA CAMPAMENTO 3: NOMENCLATURA I — VALENCIAS, ÓXIDOS Y BASES (4 LECCIONES) ----
  {
    id: 'tema-niv-qui-oxidacion',
    campId: 'camp-qui-inorganica',
    order: 1,
    title: 'Estados de Oxidación (Valencias) y Regla del Cero',
    subtitle: 'Cómo hallar la carga de cualquier elemento en una fórmula',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'En toda molécula neutra la suma de cargas es cero. El Hidrógeno casi siempre vale $+1$ y el Oxígeno $-2$.',
    goldenRule: '$\\sum \\text{Estados de Oxidación} = 0$ ($H = +1$, $O = -2$).',
    mashalAnalogy: 'La fórmula química es una cuenta bancaria que debe cerrar en Bs. 0 exactos: los positivos pagan la deuda de los negativos.',
    workedExample: 'En $\\text{H}_2\\text{SO}_4$:\n$2(+1) + x + 4(-2) = 0$\n$2 + x - 8 = 0 \\Rightarrow x = +6$',
    topTrapWarning: 'Olvidar multiplicar la valencia por el subíndice (por ejemplo el $4$ del oxígeno).',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_ESTADOS_OXIDACION' }
  },
  {
    id: 'tema-niv-quim-nomenclatura',
    campId: 'camp-qui-inorganica',
    order: 2,
    title: 'Óxidos Básicos (Metal + Oxígeno)',
    subtitle: 'Cómo se forman y nombran los óxidos metálicos (-oso / -ico)',
    prerequisiteTopicId: 'tema-niv-qui-oxidacion',
    unlockThresholdPct: 70,
    microLessonSummary: 'Un Metal unido al Oxígeno ($-2$) forma un Óxido Básico. Se cruzan las valencias y se simplifican si ambos son pares.',
    goldenRule: 'Metal + Oxígeno ($-2$) = Óxido Básico (menor valencia: -oso; mayor: -ico).',
    mashalAnalogy: 'Cuando un clavo de hierro se oxida al aire, el metal se casa con el oxígeno formando un óxido básico.',
    workedExample: 'Hierro ($+3$) + Oxígeno ($-2$):\n$$\\text{Fe}_2\\text{O}_3 = \\text{Óxido férrico}$$',
    topTrapWarning: 'Olvidar simplificar cuando ambos subíndices son pares (ej. $\\text{Ca}_2\\text{O}_2 \\to \\text{CaO}$).',
    generator: { engine: 'CHEMISTRY', templateId: 'QUIMICA_NOMENCLATURA_INORGANICA' }
  },
  {
    id: 'tema-niv-qui-anhidridos',
    campId: 'camp-qui-inorganica',
    order: 3,
    title: 'Óxidos Ácidos / Anhídridos (No Metal + Oxígeno)',
    subtitle: 'Compuestos de no metales con oxígeno (CO₂, SO₃)',
    prerequisiteTopicId: 'tema-niv-quim-nomenclatura',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cuando un No Metal (como Carbono o Azufre) se une al Oxígeno forma un Óxido Ácido o Anhídrido.',
    goldenRule: 'No Metal + Oxígeno ($-2$) = Anhídrido (u Óxido Ácido).',
    mashalAnalogy: 'El gas que sale cuando exhalas o en las gaseosas ($\\text{CO}_2$) es un anhídrido: Carbono (no metal) + Oxígeno.',
    workedExample: 'Carbono ($+4$) + Oxígeno ($-2$) $\\to \\text{C}_2\\text{O}_4 \\to \\text{CO}_2$ (Dióxido de carbono).',
    topTrapWarning: 'Llamar "óxido básico" a un compuesto hecho con No Metal como $\\text{CO}_2$ o $\\text{SO}_3$.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_ANHIDRIDOS' }
  },
  {
    id: 'tema-niv-qui-hidroxidos',
    campId: 'camp-qui-inorganica',
    order: 4,
    title: 'Hidróxidos o Bases (Metal + Grupo −OH)',
    subtitle: 'Identificar el grupo oxidrilo (−OH) con carga −1',
    prerequisiteTopicId: 'tema-niv-qui-anhidridos',
    unlockThresholdPct: 70,
    microLessonSummary: 'Los hidróxidos se reconocen al instante porque terminan en el grupo $(OH)^-$ (hidróxido). Se forman al unir un óxido básico con agua.',
    goldenRule: 'Metal$^+$ + $(\\text{OH})^-$ = Hidróxido (ej. $\\text{NaOH}$, $\\text{Ca(OH)}_2$).',
    mashalAnalogy: 'El grupo $(OH)$ es el uniforme de las bases: donde veas $(OH)$ al final junto a un metal, es un hidróxido.',
    workedExample: 'Calcio ($+2$) con $(\\text{OH})^{-1}$:\n$$\\text{Ca(OH)}_2 = \\text{Hidróxido de calcio}$$',
    topTrapWarning: 'Olvidar el paréntesis cuando el metal tiene valencia 2 o más (escribir $\\text{CaOH}_2$ en vez de $\\text{Ca(OH)}_2$).',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_HIDROXIDOS' }
  },

  // ---- QUÍMICA CAMPAMENTO 4: NOMENCLATURA II — ÁCIDOS Y SALES (3 LECCIONES) ----
  {
    id: 'tema-niv-qui-hidracidos',
    campId: 'camp-qui-acidos-sales',
    order: 1,
    title: 'Ácidos Hidrácidos (H + No Metal sin Oxígeno)',
    subtitle: 'Ácidos sencillos terminados en -hídrico (HCl, H₂S)',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Los ácidos hidrácidos son súper fáciles: llevan Hidrógeno ($+1$) adelante y un No Metal (como Cloro o Azufre) atrás, ¡sin oxígeno!',
    goldenRule: '$\\text{H}^+$ + No Metal$^-$ = Ácido Hidrácido (terminación "-hídrico").',
    mashalAnalogy: 'El ácido del estómago ($\\text{HCl}$) es un hidrácido: solo tiene Hidrógeno + Cloro, nada de oxígeno.',
    workedExample: '$\\text{H}^{+1} + \\text{Cl}^{-1} \\to \\text{HCl}$ (Ácido clorhídrico).',
    topTrapWarning: 'Confundir $\\text{HCl}$ (hidrácido, sin oxígeno) con $\\text{HClO}_3$ (oxácido, con oxígeno).',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_HIDRACIDOS' }
  },
  {
    id: 'tema-niv-qui-acidos-sales',
    campId: 'camp-qui-acidos-sales',
    order: 2,
    title: 'Ácidos Oxácidos (H + No Metal + Oxígeno)',
    subtitle: 'Ácidos ternarios con oxígeno (H₂SO₄, HNO₃)',
    prerequisiteTopicId: 'tema-niv-qui-hidracidos',
    unlockThresholdPct: 70,
    microLessonSummary: 'Los ácidos oxácidos tienen 3 elementos: Hidrógeno adelante, un No Metal en el medio y Oxígeno al final (se forman sumando Anhídrido + Agua).',
    goldenRule: '$\\text{H}$ + No Metal + $\\text{O}$ = Ácido Oxácido (terminación -oso / -ico).',
    mashalAnalogy: 'Si al anhídrido le echas agua, nace un ácido oxácido: $\\text{SO}_3 + \\text{H}_2\\text{O} \\to \\text{H}_2\\text{SO}_4$.',
    workedExample: '$\\text{H}_2\\text{SO}_4$ = Ácido sulfúrico.\n$\\text{HNO}_3$ = Ácido nítrico.',
    topTrapWarning: 'Olvidar que los oxácidos siempre llevan oxígeno al final.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_ACIDOS_SALES' }
  },
  {
    id: 'tema-niv-qui-sales',
    campId: 'camp-qui-acidos-sales',
    order: 3,
    title: 'Sales Binarias y Oxisales (NaCl, CaCO₃)',
    subtitle: 'El resultado de neutralizar un ácido con una base',
    prerequisiteTopicId: 'tema-niv-qui-acidos-sales',
    unlockThresholdPct: 70,
    microLessonSummary: 'Las sales nacen cuando el metal reemplaza al hidrógeno de un ácido. Si no tienen oxígeno son Sales Binarias ($\\text{NaCl}$, terminan en "-uro"); si tienen oxígeno son Oxisales ($\\text{CaCO}_3$, terminan en "-ito/-ato").',
    goldenRule: 'Sal Binaria = Metal + No Metal (-uro) · Oxisal = Metal + No Metal + O (-ito/-ato).',
    mashalAnalogy: 'La sal de mesa ($\\text{NaCl}$) es una sal binaria; el mármol o tiza ($\\text{CaCO}_3$) es una oxisal.',
    workedExample: '$\\text{NaCl}$ = Cloruro de sodio (Sal binaria).\n$\\text{Na}_2\\text{SO}_4$ = Sulfato de sodio (Oxisal).',
    topTrapWarning: 'Confundir la terminación "-uro" (sin oxígeno) con "-ato" (con oxígeno).',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_SALES' }
  },

  // ---- QUÍMICA CAMPAMENTO 5: REACCIONES Y BALANCEO QUÍMICO (3 LECCIONES) ----
  {
    id: 'tema-niv-qui-reacciones',
    campId: 'camp-qui-reacciones',
    order: 1,
    title: 'Tipos de Reacciones Químicas',
    subtitle: 'Síntesis, descomposición y combustión completa',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Síntesis une dos cosas en una ($A+B\\to AB$); descomposición rompe una en varias ($AB\\to A+B$); combustión quema con $\\text{O}_2$ dando $\\text{CO}_2 + \\text{H}_2\\text{O}$.',
    goldenRule: 'Síntesis = juntar · Descomposición = romper · Combustión = $+\\text{O}_2 \\to \\text{CO}_2 + \\text{H}_2\\text{O}$.',
    mashalAnalogy: 'Síntesis es armar un sándwich (pan + queso); descomposición es desarmarlo.',
    workedExample: '$2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$ es una reacción de Síntesis.',
    topTrapWarning: 'Confundir combustión con síntesis solo porque participa oxígeno.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_TIPOS_REACCIONES' }
  },
  {
    id: 'tema-niv-quim-balanceo',
    campId: 'camp-qui-reacciones',
    order: 2,
    title: 'Balanceo de Ecuaciones Químicas por Tanteo',
    subtitle: 'Igualar átomos a ambos lados sin tocar los subíndices',
    prerequisiteTopicId: 'tema-niv-qui-reacciones',
    unlockThresholdPct: 70,
    microLessonSummary: 'Para igualar átomos a la izquierda y derecha SOLO cambias los coeficientes grandes de adelante (nunca los subíndices).',
    goldenRule: 'Orden recomendado: Metales $\\to$ No Metales $\\to$ Hidrógeno $\\to$ Oxígeno.',
    mashalAnalogy: 'No puedes cambiar la receta de la empanada (subíndices), solo cuántas empanadas preparas (coeficientes grandes).',
    workedExample: 'Balancear $\\text{H}_2 + \\text{O}_2 \\to \\text{H}_2\\text{O}$:\n$$2\\text{H}_2 + \\text{O}_2 \\longrightarrow 2\\text{H}_2\\text{O}$$',
    topTrapWarning: 'Cambiar el subíndice de la fórmula (convertir $\\text{H}_2\\text{O}$ en $\\text{H}_2\\text{O}_2$) para igualar oxígenos.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUIMICA_BALANCEO_ECUACIONES' }
  },
  {
    id: 'tema-niv-qui-conservacion-masa',
    campId: 'camp-qui-reacciones',
    order: 3,
    title: 'Ley de Conservación de la Masa (Lavoisier)',
    subtitle: 'La masa de los reactivos siempre es igual a la de los productos',
    prerequisiteTopicId: 'tema-niv-quim-balanceo',
    unlockThresholdPct: 70,
    microLessonSummary: 'En una reacción química cerrada, la materia no se crea ni se destruye: si reaccionan 12 g de carbono con 32 g de oxígeno, obtienes exactamente 44 g de CO₂.',
    goldenRule: '$\\text{Masa Reactivos} = \\text{Masa Productos}$.',
    mashalAnalogy: 'Si armas un robot con 20 piezas de Lego que pesan 100 gramos, el robot armado sigue pesando exactamente 100 gramos.',
    workedExample: '$4\\text{ g}$ de Hidrógeno + $32\\text{ g}$ de Oxígeno:\n$$4 + 32 = 36\\text{ g de agua}$$',
    topTrapWarning: 'Restar en lugar de sumar las masas de los reactivos.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_CONSERVACION_MASA' }
  },

  // ---- QUÍMICA CAMPAMENTO 6: ESTEQUIOMETRÍA I — MASA MOLAR, MOLES Y AVOGADRO (4 LECCIONES) ----
  {
    id: 'tema-niv-quim-estequiometria',
    campId: 'camp-qui-estequiometria',
    order: 1,
    title: 'Masa Molar de Compuestos (g/mol)',
    subtitle: 'Suma de masas atómicas multiplicadas por subíndices',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Multiplica la masa atómica de cada elemento por su subíndice y suma los resultados.',
    goldenRule: '$M = \\sum (\\text{subíndice} \\times \\text{masa atómica})$.',
    mashalAnalogy: 'Es como calcular el costo de una canasta en Bs.: 2 panes × Bs. 1 + 1 leche × Bs. 6.',
    workedExample: 'Para $\\text{H}_2\\text{O}$ ($H=1$, $O=16$):\n$$M = 2(1) + 1(16) = 18\\text{ g/mol}$$',
    topTrapWarning: 'Olvidar multiplicar por el subíndice de cada átomo.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUIMICA_MASA_MOLAR' }
  },
  {
    id: 'tema-niv-quim-moles',
    campId: 'camp-qui-estequiometria',
    order: 2,
    title: 'De Gramos a Moles (n = m / M)',
    subtitle: 'Pasar de la balanza (gramos) a moles dividiendo entre la Masa Molar',
    prerequisiteTopicId: 'tema-niv-quim-estequiometria',
    unlockThresholdPct: 70,
    microLessonSummary: 'Para saber cuántos moles hay en una muestra en gramos, divides la masa ($m$) entre su Masa Molar ($M$).',
    goldenRule: '$n = \\frac{m}{M}$ (en moles).',
    mashalAnalogy: 'Si 1 docena de empanadas pesa 18 g, entonces 36 g son exactamente $36 \\div 18 = 2$ docenas (2 moles).',
    workedExample: '¿Cuántos moles hay en $36\\text{ g}$ de agua ($M = 18\\text{ g/mol}$)?\n$$n = \\frac{36}{18} = 2\\text{ mol}$$',
    topTrapWarning: 'Multiplicar gramos por masa molar en lugar de dividir $m / M$.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUIMICA_MOLES_GRAMOS' }
  },
  {
    id: 'tema-niv-qui-moles-a-gramos',
    campId: 'camp-qui-estequiometria',
    order: 3,
    title: 'De Moles a Gramos (m = n · M)',
    subtitle: 'Calcular cuánto pesa una cantidad dada de moles',
    prerequisiteTopicId: 'tema-niv-quim-moles',
    unlockThresholdPct: 70,
    microLessonSummary: 'Si ya conoces cuántos moles tienes ($n$) y quieres saber cuántos gramos pesan en la balanza, multiplicas los moles por la Masa Molar ($M$).',
    goldenRule: '$m = n \\cdot M$ (en gramos).',
    mashalAnalogy: 'Si 1 mol de agua pesa 18 g, entonces 3 moles pesan $3 \\times 18 = 54$ gramos.',
    workedExample: '¿Cuánto pesan $3\\text{ mol}$ de $\\text{H}_2\\text{O}$ ($M = 18\\text{ g/mol}$)?\n$$m = 3 \\times 18 = 54\\text{ g}$$',
    topTrapWarning: 'Dividir los moles entre la masa molar en vez de multiplicar.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_MOLES_A_GRAMOS' }
  },
  {
    id: 'tema-niv-qui-avogadro',
    campId: 'camp-qui-estequiometria',
    order: 4,
    title: 'Número de Avogadro (6.02 × 10²³ Partículas)',
    subtitle: 'Cuántos átomos o moléculas caben en 1 mol',
    prerequisiteTopicId: 'tema-niv-qui-moles-a-gramos',
    unlockThresholdPct: 70,
    microLessonSummary: 'Así como 1 docena siempre tiene 12 cosas, 1 mol siempre tiene $6.02 \\times 10^{23}$ partículas (átomos o moléculas).',
    goldenRule: '$1\\text{ mol} = 6.02 \\times 10^{23}\\text{ partículas}$.',
    mashalAnalogy: 'El mol es la "docena gigante" de los químicos: 1 mol de agua y 1 mol de hierro tienen el mismo número de partículas.',
    workedExample: 'En $2\\text{ moles}$ de moléculas:\n$$2 \\times 6.02 \\times 10^{23} = 1.204 \\times 10^{24}\\text{ moléculas}$$',
    topTrapWarning: 'Creer que el número de Avogadro cambia según el elemento.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_AVOGADRO' }
  },

  // ---- QUÍMICA CAMPAMENTO 7: ESTEQUIOMETRÍA II — REACCIONES Y LIMITANTE (3 LECCIONES) ----
  {
    id: 'tema-niv-qui-mol-mol',
    campId: 'camp-qui-estequiometria-reacciones',
    order: 1,
    title: 'Relaciones Estequiométricas Mol–Mol',
    subtitle: 'Proporción directa usando los coeficientes balanceados',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Los coeficientes grandes de una ecuación balanceada indican la proporción exacta en moles.',
    goldenRule: 'Aplica regla de tres directa usando los coeficientes de la ecuación balanceada.',
    mashalAnalogy: 'Si la receta dice 2 huevos para 1 torta, con 6 huevos haces exactamente 3 tortas.',
    workedExample: 'En $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$:\n$4\\text{ mol}$ de $\\text{H}_2$ producen $4\\text{ mol}$ de $\\text{H}_2\\text{O}$.',
    topTrapWarning: 'Usar coeficientes sin verificar primero que la ecuación esté balanceada.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_ESTEQUIOMETRIA_MOL_MOL' }
  },
  {
    id: 'tema-niv-qui-masa-masa',
    campId: 'camp-qui-estequiometria-reacciones',
    order: 2,
    title: 'Estequiometría Gramo–Gramo (Masa–Masa)',
    subtitle: 'El puente completo: gramos A → moles A → moles B → gramos B',
    prerequisiteTopicId: 'tema-niv-qui-mol-mol',
    unlockThresholdPct: 70,
    microLessonSummary: 'Nunca compares gramos directo con coeficientes. Sigue 3 pasos verticales: 1) pasa gramos A a moles A, 2) usa la proporción mol–mol, 3) pasa moles B a gramos B.',
    goldenRule: '$\\text{g A} \\xrightarrow{\\div M_A} \\text{mol A} \\xrightarrow{\\text{coef}} \\text{mol B} \\xrightarrow{\\times M_B} \\text{g B}$.',
    mashalAnalogy: 'Para cambiar dinero de un país lejano pasas primero por una moneda puente (moles) antes de llegar a la moneda final.',
    workedExample: 'En $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$:\n$4\\text{ g H}_2$ ($2\\text{ mol}$) dan $2\\text{ mol H}_2\\text{O} = 36\\text{ g}$.',
    topTrapWarning: 'Multiplicar los gramos directamente por los coeficientes de la ecuación sin pasar por moles.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_MASA_MASA' }
  },
  {
    id: 'tema-niv-qui-reactivo-limitante',
    campId: 'camp-qui-estequiometria-reacciones',
    order: 3,
    title: 'Reactivo Limitante y Reactivo en Exceso',
    subtitle: 'Descubrir qué ingrediente se acaba primero en la reacción',
    prerequisiteTopicId: 'tema-niv-qui-masa-masa',
    unlockThresholdPct: 70,
    microLessonSummary: 'El reactivo limitante es el que se acaba primero y detiene la reacción (decide cuánto producto se forma). El que sobra es el reactivo en exceso.',
    goldenRule: 'Divide los moles disponibles entre su coeficiente; el resultado MENOR es el Reactivo Limitante.',
    mashalAnalogy: 'Si tienes 10 panes y solo 3 salchichas para hacer hot dogs, solo haces 3 hot dogs (las salchichas son el limitante y sobran 7 panes).',
    workedExample: 'En $2\\text{H}_2 + 1\\text{O}_2 \\to 2\\text{H}_2\\text{O}$, si tienes $2\\text{ mol H}_2$ y $5\\text{ mol O}_2$:\n$\\text{H}_2$ alcanza para $1$ receta; $\\text{O}_2$ para $5$. El limitante es $\\text{H}_2$.',
    topTrapWarning: 'Creer que el reactivo con menor número de moles siempre es el limitante sin dividir entre su coeficiente.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_REACTIVO_LIMITANTE' }
  },
  {
    id: 'tema-niv-qui-volumen-molar',
    campId: 'camp-qui-estequiometria-reacciones',
    order: 4,
    title: 'Volumen Molar de Gases en CNPT (22.4 L/mol)',
    subtitle: 'Convertir moles de cualquier gas a litros en condiciones normales',
    prerequisiteTopicId: 'tema-niv-qui-reactivo-limitante',
    unlockThresholdPct: 70,
    microLessonSummary: 'En Condiciones Normales de Presión y Temperatura (0 °C y 1 atm), exactamente 1 mol de cualquier gas ocupa 22.4 Litros.',
    goldenRule: '$V(\\text{CNPT}) = n \\times 22.4\\text{ L/mol}$.',
    mashalAnalogy: 'No importa si el globo lleva aire, oxígeno o helio: 1 mol siempre mide 22.4 L en CNPT.',
    workedExample: '2 moles de $\\text{O}_2$ en CNPT ocupan $2 \\times 22.4 = 44.8\\text{ L}$.',
    topTrapWarning: 'Aplicar 22.4 L/mol a líquidos o sólidos (¡solo vale para gases en CNPT!).',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_VOLUMEN_MOLAR' }
  },
  {
    id: 'tema-niv-qui-rendimiento-pureza',
    campId: 'camp-qui-estequiometria-reacciones',
    order: 5,
    title: 'Rendimiento Porcentual y Pureza de Reactivos',
    subtitle: 'Comparar lo que salió en el laboratorio vs. lo que decía la teoría',
    prerequisiteTopicId: 'tema-niv-qui-volumen-molar',
    unlockThresholdPct: 70,
    microLessonSummary: 'En la vida real casi nunca se obtiene el 100% teórico por pérdidas. El rendimiento porcentual mide qué tan eficiente fue tu reacción.',
    goldenRule: '$\\%R = \\frac{\\text{Masa real}}{\\text{Masa teórica}} \\times 100$.',
    mashalAnalogy: 'Si tu receta alcanza para 20 empanadas pero solo salieron 16 enteras, lograste 80% de rendimiento.',
    workedExample: 'Teoría: $20\\text{ g}$, real: $16\\text{ g}$ → $\\%R = (16 \\div 20) \\times 100 = 80\\%$.',
    topTrapWarning: 'Poner la masa teórica arriba y la real abajo (el rendimiento nunca supera 100%).',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_RENDIMIENTO_PUREZA' }
  },

  // ---- QUÍMICA CAMPAMENTO 6: SOLUCIONES, PORCENTAJE Y MOLARIDAD (3 LECCIONES) ----
  {
    id: 'tema-niv-qui-soluto-solvente',
    campId: 'camp-qui-soluciones',
    order: 1,
    title: 'Soluto, Solvente y Porcentaje en Masa (% m/m)',
    subtitle: 'Distinguir qué se disuelve y calcular el porcentaje de mezcla',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'El soluto es lo que está en menor cantidad y se disuelve (como el azúcar); el solvente es el que disuelve (como el agua). El % m/m compara masa de soluto entre masa total de solución.',
    goldenRule: '$\\%\\text{ m/m} = \\frac{m_{\\text{soluto}}}{m_{\\text{solución}}} \\times 100$ (donde $m_{\\text{solución}} = m_{\\text{soluto}} + m_{\\text{solvente}}$).',
    mashalAnalogy: 'Si mezclas 20 g de sal en 80 g de agua, la solución total pesa 100 g, así que hay 20% de sal.',
    workedExample: '$20\\text{ g}$ de sal + $80\\text{ g}$ de agua ($100\\text{ g}$ total):\n$$\\%\\text{ m/m} = \\frac{20}{100} \\times 100 = 20\\%$$',
    topTrapWarning: 'Dividir entre la masa del agua sola ($80$) en lugar de la masa TOTAL ($20 + 80 = 100$).',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_SOLUTO_SOLVENTE' }
  },
  {
    id: 'tema-niv-quim-soluciones',
    campId: 'camp-qui-soluciones',
    order: 2,
    title: 'Concentración Molar / Molaridad (M = n / V)',
    subtitle: 'Moles de soluto disueltos por cada Litro de solución',
    prerequisiteTopicId: 'tema-niv-qui-soluto-solvente',
    unlockThresholdPct: 70,
    microLessonSummary: 'Para hallar la molaridad divide los moles de soluto entre los Litros de solución. Si el volumen está en mL, divide entre 1000 primero.',
    goldenRule: '$M = \\frac{n}{V(\\text{L})}$ ($1000\\text{ mL} = 1\\text{ L}$).',
    mashalAnalogy: 'Es medir qué tan "cargado" está un café: más cucharadas (moles) en la misma taza (Litros) = más concentración.',
    workedExample: '$2\\text{ mol}$ en $500\\text{ mL}$ ($0.5\\text{ L}$):\n$$M = \\frac{2}{0.5} = 4\\text{ M}$$',
    topTrapWarning: 'Usar mililitros ($500$) directamente en la fórmula sin convertir a Litros ($0.5$).',
    generator: { engine: 'CHEMISTRY', templateId: 'QUIMICA_SOLUCIONES_MOLARIDAD' }
  },
  {
    id: 'tema-niv-qui-diluciones',
    campId: 'camp-qui-soluciones',
    order: 3,
    title: 'Diluciones (C₁ · V₁ = C₂ · V₂)',
    subtitle: 'Agregar agua para bajar la concentración sin perder soluto',
    prerequisiteTopicId: 'tema-niv-quim-soluciones',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cuando agregas agua a un jugo concentrado, la cantidad de azúcar (soluto) no cambia; solo aumenta el volumen total y baja la concentración.',
    goldenRule: '$C_1 \\cdot V_1 = C_2 \\cdot V_2$.',
    mashalAnalogy: 'Si duplicas el volumen de un refresco agregando agua, su sabor (concentración) baja a la mitad.',
    workedExample: '$2\\text{ L}$ de solución $6\\text{ M}$ se diluyen hasta $4\\text{ L}$:\n$$C_2 = \\frac{6 \\times 2}{4} = 3\\text{ M}$$',
    topTrapWarning: 'Hacer subir la concentración cuando se agrega más agua.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_DILUCIONES' }
  },

  // ---- QUÍMICA CAMPAMENTO 7: LEYES DE LOS GASES IDEALES (3 LECCIONES) ----
  {
    id: 'tema-niv-qui-boyle',
    campId: 'camp-qui-gases-ph',
    order: 1,
    title: 'Ley de Boyle (P₁ · V₁ = P₂ · V₂)',
    subtitle: 'Relación inversa entre Presión y Volumen a temperatura constante',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Si aprietas el volumen de un gas a la mitad (manteniendo temperatura fija), la presión se duplica.',
    goldenRule: '$P_1 \\cdot V_1 = P_2 \\cdot V_2$ (a $T$ constante).',
    mashalAnalogy: 'Como una jeringa tapada: mientras más empujas el émbolo reduciendo el espacio, más fuerza hace el aire por salir.',
    workedExample: '$P_1 = 2\\text{ atm}$ y $V_1 = 6\\text{ L}$ se comprime a $V_2 = 3\\text{ L}$:\n$$P_2 = \\frac{2 \\times 6}{3} = 4\\text{ atm}$$',
    topTrapWarning: 'Aplicar regla de tres directa y hacer bajar la presión al comprimir el gas.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_LEYES_BOYLE_CHARLES' }
  },
  {
    id: 'tema-niv-qui-charles',
    campId: 'camp-qui-gases-ph',
    order: 2,
    title: 'Ley de Charles (V₁ / T₁ = V₂ / T₂ en Kelvin)',
    subtitle: 'Al calentar un gas se expande (proporción directa en Kelvin)',
    prerequisiteTopicId: 'tema-niv-qui-boyle',
    unlockThresholdPct: 70,
    microLessonSummary: 'A presión constante, si calientas un gas (sube su temperatura en Kelvin), su volumen aumenta en la misma proporción.',
    goldenRule: '$\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$ (¡$T$ SIEMPRE en Kelvin: $^\\circ\\text{C} + 273$!).',
    mashalAnalogy: 'Un globo inflado al sol se agranda porque el calor hace que las moléculas se muevan más rápido y pidan más espacio.',
    workedExample: '$V_1 = 4\\text{ L}$ a $T_1 = 300\\text{ K}$ se calienta a $T_2 = 600\\text{ K}$:\n$$V_2 = \\frac{4 \\times 600}{300} = 8\\text{ L}$$',
    topTrapWarning: 'Usar grados Celsius sin sumar $273$ para pasar a Kelvin.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_LEY_CHARLES' }
  },
  {
    id: 'tema-niv-quim-gases',
    campId: 'camp-qui-gases-ph',
    order: 3,
    title: 'Ecuación General de Gases Ideales (PV = nRT)',
    subtitle: 'Unir Presión, Volumen, Moles y Temperatura en Kelvin',
    prerequisiteTopicId: 'tema-niv-qui-charles',
    unlockThresholdPct: 70,
    microLessonSummary: 'La ecuación $PV = nRT$ relaciona presión, volumen, moles y temperatura absoluta ($T$ en Kelvin, con $R = 0.082$).',
    goldenRule: '$P \\cdot V = n \\cdot R \\cdot T$ ($T(\\text{K}) = ^\\circ\\text{C} + 273$).',
    mashalAnalogy: 'Es la fórmula maestra que junta presión, espacio, cantidad de gas y temperatura.',
    workedExample: '$n = 2\\text{ mol}$ a $T = 300\\text{ K}$ en $V = 24.6\\text{ L}$ ($R=0.082$):\n$$P = \\frac{2 \\times 0.082 \\times 300}{24.6} = 2\\text{ atm}$$',
    topTrapWarning: 'Olvidar sumar $273$ a los grados Celsius antes de multiplicar.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUIMICA_GASES_IDEALES' }
  },

  // ---- QUÍMICA CAMPAMENTO 8: ÁCIDOS, BASES, pH Y NEUTRALIZACIÓN (3 LECCIONES) ----
  {
    id: 'tema-niv-quim-acidos-bases',
    campId: 'camp-qui-acidos-ph',
    order: 1,
    title: 'Escala de pH (0 a 14): Ácidos, Neutros y Bases',
    subtitle: 'Identificar si una sustancia es ácida, neutra o básica',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'La escala de pH va de 0 a 14: menor que 7 es ÁCIDO (como el limón), exactamente 7 es NEUTRO (agua pura) y mayor que 7 es BASE o alcalino (como el jabón).',
    goldenRule: '$\\text{pH} < 7 = \\text{Ácido}$ · $\\text{pH} = 7 = \\text{Neutro}$ · $\\text{pH} > 7 = \\text{Base}$.',
    mashalAnalogy: 'El número 7 es el punto medio de la balanza: abajo de 7 pica ácido como el limón; arriba de 7 es resbaloso como el jabón.',
    workedExample: 'Jugo de limón ($\\text{pH} = 2$) = Ácido.\nAgua pura ($\\text{pH} = 7$) = Neutra.\nLavandina ($\\text{pH} = 12$) = Base.',
    topTrapWarning: 'Creer que un pH mayor (ej. 12) significa "más ácido" (es al revés: menor pH = más ácido).',
    generator: { engine: 'CHEMISTRY', templateId: 'QUIMICA_PH_ACIDOS_BASES' }
  },
  {
    id: 'tema-niv-qui-poh',
    campId: 'camp-qui-acidos-ph',
    order: 2,
    title: 'Cálculo de pH y pOH (pH + pOH = 14)',
    subtitle: 'La suma mágica que siempre da 14',
    prerequisiteTopicId: 'tema-niv-quim-acidos-bases',
    unlockThresholdPct: 70,
    microLessonSummary: 'El pH y el pOH son dos caras de la misma moneda: juntos siempre suman exactamente 14.',
    goldenRule: '$\\text{pH} + \\text{pOH} = 14$.',
    mashalAnalogy: 'Si tienes Bs. 14 en total entre dos bolsillos y en uno hay Bs. 3 (pH = 3), en el otro bolsillo hay exactamente Bs. 11 (pOH = 11).',
    workedExample: 'Si $\\text{pH} = 3$:\n$$\\text{pOH} = 14 - 3 = 11$$',
    topTrapWarning: 'Restar de 10 o de 7 en lugar de restar de 14.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_PH_POH' }
  },
  {
    id: 'tema-niv-qui-neutralizacion',
    campId: 'camp-qui-acidos-ph',
    order: 3,
    title: 'Neutralización Ácido–Base',
    subtitle: 'Ácido + Base → Sal + Agua',
    prerequisiteTopicId: 'tema-niv-qui-poh',
    unlockThresholdPct: 70,
    microLessonSummary: 'Al mezclar un ácido con una base se neutralizan entre sí, formando siempre una Sal y Agua.',
    goldenRule: '$\\text{Ácido} + \\text{Base} \\longrightarrow \\text{Sal} + \\text{Agua}$.',
    mashalAnalogy: 'Es como cuando te arde el estómago por acidez y tomas un antiácido (base): ambos se cancelan y calman el ardor.',
    workedExample: '$\\text{HCl} + \\text{NaOH} \\longrightarrow \\text{NaCl} + \\text{H}_2\\text{O}$',
    topTrapWarning: 'Pensar que ácido + base produce gas $\\text{CO}_2$ en lugar de Sal + Agua.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_NEUTRALIZACION_ACIDO_BASE' }
  },

  // ---- QUÍMICA CAMPAMENTO 9: QUÍMICA ORGÁNICA — CARBONO E HIDROCARBUROS (4 LECCIONES) ----
  {
    id: 'tema-niv-qui-carbono',
    campId: 'camp-qui-organica-fisico',
    order: 1,
    title: 'El Carbono (4 Enlaces) y Prefijos IUPAC',
    subtitle: 'Tetravalencia y prefijos Met, Et, Prop, But, Pent',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'El Carbono siempre forma 4 enlaces (tetravalencia). Los nombres empiezan según el número de carbonos: 1=Met, 2=Et, 3=Prop, 4=But, 5=Pent.',
    goldenRule: 'Carbono = 4 enlaces · 1=Met, 2=Et, 3=Prop, 4=But, 5=Pent.',
    mashalAnalogy: 'El Carbono es una pieza de Lego con exactamente 4 brazos listos para conectarse.',
    workedExample: 'Propano tiene prefijo **Prop** = $3$ carbonos.',
    topTrapWarning: 'Confundir el orden de los primeros 4 prefijos (Met, Et, Prop, But).',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_CARBONO_PREFIJOS' }
  },
  {
    id: 'tema-niv-quim-organica',
    campId: 'camp-qui-organica-fisico',
    order: 2,
    title: 'Alcanos (CₙH₂ₙ₊₂): Enlaces Simples',
    subtitle: 'Hidrocarburos saturados terminados en -ano',
    prerequisiteTopicId: 'tema-niv-qui-carbono',
    unlockThresholdPct: 70,
    microLessonSummary: 'Los Alcanos tienen solo enlaces simples y terminan en "-ano". Para saber cuántos hidrógenos tienen, multiplicas los carbonos por 2 y sumas 2.',
    goldenRule: 'Alcanos (-ano): $\\text{C}_n\\text{H}_{2n+2}$.',
    mashalAnalogy: 'Como en el butano ($n=4$): el doble de 4 es 8, más 2 de las puntas = 10 hidrógenos ($\\text{C}_4\\text{H}_{10}$).',
    workedExample: 'Propano ($n=3$):\n$$H = 2(3) + 2 = 8 \\Rightarrow \\text{C}_3\\text{H}_8$$',
    topTrapWarning: 'Olvidar sumar el $+2$ al final de $2n+2$.',
    generator: { engine: 'CHEMISTRY', templateId: 'QUIMICA_ORGANICA_HIDROCARBUROS' }
  },
  {
    id: 'tema-niv-qui-alquenos-alquinos',
    campId: 'camp-qui-organica-fisico',
    order: 3,
    title: 'Alquenos (CₙH₂ₙ) y Alquinos (CₙH₂ₙ₋₂)',
    subtitle: 'Enlaces dobles (-eno) y enlaces triples (-ino)',
    prerequisiteTopicId: 'tema-niv-quim-organica',
    unlockThresholdPct: 70,
    microLessonSummary: 'Los Alquenos tienen al menos un enlace DOBLE y usan $\\text{C}_n\\text{H}_{2n}$. Los Alquinos tienen un enlace TRIPLE y usan $\\text{C}_n\\text{H}_{2n-2}$.',
    goldenRule: 'Alqueno (-eno) = $\\text{C}_n\\text{H}_{2n}$ · Alquino (-ino) = $\\text{C}_n\\text{H}_{2n-2}$.',
    mashalAnalogy: 'Cada enlace extra entre carbonos les quita 2 hidrógenos: Alc**a**no ($+2$) $\\to$ Alqu**e**no ($0$) $\\to$ Alqu**i**no ($-2$).',
    workedExample: 'Propeno ($n=3$, alqueno): $\\text{C}_3\\text{H}_6$.\nPropino ($n=3$, alquino): $\\text{C}_3\\text{H}_4$.',
    topTrapWarning: 'Confundir la fórmula de alquenos ($2n$) con la de alquinos ($2n-2$).',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_ALQUENOS_ALQUINOS' }
  },
  {
    id: 'tema-niv-qui-isomeria',
    campId: 'camp-qui-organica-fisico',
    order: 4,
    title: 'Fórmulas Moleculares vs. Semidesarrolladas',
    subtitle: 'Contar los 4 enlaces de cada carbono en cadenas reales',
    prerequisiteTopicId: 'tema-niv-qui-alquenos-alquinos',
    unlockThresholdPct: 70,
    microLessonSummary: 'En una cadena semidesarrollada ($\\text{CH}_3 - \\text{CH}_2 - \\text{CH}_3$), cada carbono completa sus 4 enlaces sumando los guiones que lo rodean más sus hidrógenos.',
    goldenRule: 'Enlaces de C + Hidrógenos pegados = $4$ siempre.',
    mashalAnalogy: 'Las puntas de la cadena solo tienen 1 vecino, así que llevan $\\text{CH}_3$; los del medio tienen 2 vecinos, así que llevan $\\text{CH}_2$.',
    workedExample: 'Etano: $\\text{CH}_3 - \\text{CH}_3$ (fórmula molecular $\\text{C}_2\\text{H}_6$).',
    topTrapWarning: 'Poner $\\text{CH}_3$ en el medio de una cadena simple (se pasaría a 5 enlaces).',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_ISOMERIA_FORMULAS' }
  },

  // ---- QUÍMICA CAMPAMENTO 12: GRUPOS FUNCIONALES Y BIOMOLÉCULAS (4 LECCIONES) ----
  {
    id: 'tema-niv-qui-grupos',
    campId: 'camp-qui-grupos-bio',
    order: 1,
    title: 'Alcoholes (−OH) y Éteres (−O−)',
    subtitle: 'Identificar la familia por el grupo oxigenado simple',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Un Alcohol lleva el grupo $-\\text{OH}$ pegado a un carbono y su nombre termina en "-ol" (como el Etanol). Un Éter tiene un oxígeno puente en el medio ($-\\text{O}-$).',
    goldenRule: '$-\\text{OH}$ = Alcohol (-ol) · $\\text{R}-\\text{O}-\\text{R}$ = Éter.',
    mashalAnalogy: 'El alcohol medicinal de la farmacia (etanol) es una cadena de 2 carbonos con un grupo $-\\text{OH}$ en la punta.',
    workedExample: '$\\text{CH}_3 - \\text{CH}_2 - \\text{OH}$ = Etanol (Alcohol).',
    topTrapWarning: 'Confundir un alcohol orgánico ($\\text{CH}_3\\text{OH}$) con un hidróxido inorgánico ($\\text{NaOH}$).',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_GRUPOS_FUNCIONALES' }
  },
  {
    id: 'tema-niv-qui-carbonilo',
    campId: 'camp-qui-grupos-bio',
    order: 2,
    title: 'Aldehídos (−CHO) y Cetonas (−CO−)',
    subtitle: 'Grupo carbonilo C=O en la punta o en el medio',
    prerequisiteTopicId: 'tema-niv-qui-grupos',
    unlockThresholdPct: 70,
    microLessonSummary: 'Los Aldehídos llevan $-\\text{CHO}$ en la punta (-al) y las Cetonas llevan $-\\text{CO}-$ en el medio de la cadena (-ona, como la acetona).',
    goldenRule: '$-\\text{CHO}$ = Aldehído (-al) · $-\\text{CO}-$ = Cetona (-ona).',
    mashalAnalogy: 'La acetona para quitar el esmalte de uñas tiene el grupo $-\\text{CO}-$ justo en el medio de 3 carbonos.',
    workedExample: '$\\text{CH}_3 - \\text{CO} - \\text{CH}_3$ = Propanona (Acetona).',
    topTrapWarning: 'Confundir aldehído ($-\\text{CHO}$) con cetona ($-\\text{CO}-$).',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_CARBONILO_ACIDOS' }
  },
  {
    id: 'tema-niv-qui-acidos-carboxilicos',
    campId: 'camp-qui-grupos-bio',
    order: 3,
    title: 'Ácidos Carboxílicos (−COOH) y Ésteres',
    subtitle: 'Ácidos orgánicos como el vinagre y aromas frutales',
    prerequisiteTopicId: 'tema-niv-qui-carbonilo',
    unlockThresholdPct: 70,
    microLessonSummary: 'Los Ácidos Carboxílicos llevan $-\\text{COOH}$ al final (-oico, como el vinagre). Al reaccionar con alcoholes forman Ésteres ($-\\text{COO}-$), que dan el olor a frutas.',
    goldenRule: '$-\\text{COOH}$ = Ácido Carboxílico (-oico) · $-\\text{COO}-$ = Éster (-oato).',
    mashalAnalogy: 'El ácido acético ($\\text{CH}_3\\text{COOH}$) le da el sabor agrio al vinagre; los ésteres dan olor a piña y manzana.',
    workedExample: '$\\text{CH}_3 - \\text{COOH}$ = Ácido etanoico (acético).',
    topTrapWarning: 'Confundir $-\\text{COOH}$ (2 oxígenos) con $-\\text{CHO}$ (1 oxígeno).',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_ACIDOS_CARBOXILICOS' }
  },
  {
    id: 'tema-niv-qui-biomoleculas',
    campId: 'camp-qui-grupos-bio',
    order: 4,
    title: 'Biomoléculas Orgánicas (Glúcidos, Lípidos y Proteínas)',
    subtitle: 'Monómeros y funciones en los seres vivos',
    prerequisiteTopicId: 'tema-niv-qui-acidos-carboxilicos',
    unlockThresholdPct: 70,
    microLessonSummary: 'Glúcidos dan energía rápida (glucosa); Lípidos dan reserva energética (ácidos grasos); Proteínas forman tejidos y enzimas (aminoácidos).',
    goldenRule: 'Glúcidos $\\to$ monosacáridos · Proteínas $\\to$ aminoácidos · ADN $\\to$ nucleótidos.',
    mashalAnalogy: 'Las proteínas son collares hechos de perlas llamadas aminoácidos.',
    workedExample: 'La unidad básica (monómero) de una proteína es el **aminoácido**.',
    topTrapWarning: 'Confundir aminoácidos (proteínas) con monosacáridos (carbohidratos).',
    generator: { engine: 'CHEMISTRY', templateId: 'QUI_BIOMOLECULAS_BASICAS' }
  },

  // ---- BIOLOGÍA CAMPAMENTO 1: ECOLOGÍA, TAXONOMÍA Y EVOLUCIÓN (4 LECCIONES) ----
  {
    id: 'tema-niv-bio-niveles',
    campId: 'camp-bio-ecologia',
    order: 1,
    title: 'Niveles de Organización Biológica',
    subtitle: 'De la célula al organismo, población, comunidad y ecosistema',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'La vida se organiza jerárquicamente desde lo microscópico hasta lo global: Célula → Tejido → Órgano → Sistema → Organismo → Población → Comunidad → Ecosistema.',
    goldenRule: 'Célula → Tejido → Órgano → Sistema → Organismo · Población (1 especie) → Comunidad (varias).',
    mashalAnalogy: 'Ladrillo (célula) → pared (tejido) → cuarto (órgano) → casa (organismo).',
    workedExample: 'Un rebaño de llamas en el Altiplano es una **Población** (misma especie); llamas + paja brava + zorros = **Comunidad**.',
    topTrapWarning: 'Confundir Población (una sola especie) con Comunidad (todas las especies juntas).',
    generator: { engine: 'BIOLOGY', templateId: 'BIO_NIVELES_ORGANIZACION' }
  },
  {
    id: 'tema-niv-bio-ecologia',
    campId: 'camp-bio-ecologia',
    order: 2,
    title: 'Ecología y Cadenas Tróficas',
    subtitle: 'Productores, consumidores y descomponedores',
    prerequisiteTopicId: 'tema-niv-bio-niveles',
    unlockThresholdPct: 70,
    microLessonSummary: 'Toda cadena comienza en los productores (plantas) y se cierra con los descomponedores (hongos y bacterias).',
    goldenRule: 'Productores (autótrofos) → Consumidores → Descomponedores.',
    mashalAnalogy: 'Plantas = cocina, animales = comensales, hongos = reciclaje.',
    workedExample: 'Pasto (productor) → Conejo (consumidor primario) → Zorro (secundario) → Hongos (descomponedores).',
    topTrapWarning: 'Confundir autótrofos (fabrican su propio alimento) con heterótrofos (necesitan comer a otros).',
    generator: { engine: 'BIOLOGY', templateId: 'BIOLOGIA_ECOLOGIA_ECOSISTEMAS' }
  },
  {
    id: 'tema-niv-bio-taxonomia',
    campId: 'camp-bio-ecologia',
    order: 3,
    title: 'Taxonomía y los 5 Reinos de la Vida',
    subtitle: 'Monera, Protista, Fungi, Plantae, Animalia y nomenclatura binomial',
    prerequisiteTopicId: 'tema-niv-bio-ecologia',
    unlockThresholdPct: 70,
    microLessonSummary: 'Los seres vivos se clasifican en 5 reinos según su tipo de célula y nutrición, y cada especie tiene un nombre científico binomial (*Género especie*).',
    goldenRule: '5 Reinos: Monera · Protista · Fungi (hongos) · Plantae · Animalia. Nombre = *Género especie*.',
    mashalAnalogy: 'El nombre científico es como apellido (Género en mayúscula) + nombre propio (especie en minúscula).',
    workedExample: 'En *Homo sapiens*, *Homo* es el Género y *sapiens* la especie. Los champiñones pertenecen al Reino **Fungi**.',
    topTrapWarning: 'Clasificar a los hongos dentro del Reino Plantae (los hongos NO hacen fotosíntesis).',
    generator: { engine: 'BIOLOGY', templateId: 'BIO_TAXONOMIA_REINOS' }
  },
  {
    id: 'tema-niv-bio-evolucion',
    campId: 'camp-bio-ecologia',
    order: 4,
    title: 'Evolución y Selección Natural (Darwin)',
    subtitle: 'Adaptación heredable y órganos homólogos vs. análogos',
    prerequisiteTopicId: 'tema-niv-bio-taxonomia',
    unlockThresholdPct: 70,
    microLessonSummary: 'La Selección Natural favorece la supervivencia y reproducción de los individuos con variaciones heredables mejor adaptadas a su entorno.',
    goldenRule: 'Selección Natural = variabilidad heredable + adaptación al ambiente · Homólogos = mismo ancestro.',
    mashalAnalogy: 'El ambiente es un filtro natural que deja pasar con más éxito a quienes tienen el rasgo adecuado.',
    workedExample: 'Ala de murciélago y aleta de ballena (mismos huesos de mamífero) = órganos **homólogos**.',
    topTrapWarning: 'Creer que "el más apto" significa "el más fuerte" (significa el mejor adaptado al ambiente).',
    generator: { engine: 'BIOLOGY', templateId: 'BIO_EVOLUCION_DARWIN' }
  },

  // ---- BIOLOGÍA CAMPAMENTO 2: BIOLOGÍA CELULAR Y BIOENERGÉTICA (4 LECCIONES) ----
  {
    id: 'tema-niv-bio-proeu',
    campId: 'camp-bio-escolar',
    order: 1,
    title: 'Célula Procariota vs. Eucariota (Animal y Vegetal)',
    subtitle: 'Con núcleo vs. sin núcleo, pared celular y cloroplastos',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Las células procariotas (bacterias) no tienen núcleo definido; las eucariotas (animales, plantas, hongos) sí guardan su ADN dentro de un núcleo con membrana.',
    goldenRule: 'Procariota = SIN núcleo definido · Eucariota = CON núcleo · Vegetal = + pared celular + cloroplastos.',
    mashalAnalogy: 'Procariota = cuarto único sin divisiones; Eucariota = casa con oficina cerrada (núcleo).',
    workedExample: 'Bacteria = procariota; célula de hoja = eucariota vegetal (con cloroplastos, pared celular y mitocondrias).',
    topTrapWarning: 'Creer que las células vegetales no tienen mitocondrias o que las bacterias no tienen ADN.',
    generator: { engine: 'BIOLOGY', templateId: 'BIO_PROCARIOTA_EUCARIOTA' }
  },
  {
    id: 'tema-niv-bio-celula',
    campId: 'camp-bio-escolar',
    order: 2,
    title: 'La Célula y sus Organelos',
    subtitle: 'Mitocondria, ribosomas, núcleo y membrana',
    prerequisiteTopicId: 'tema-niv-bio-proeu',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cada organelo cumple un oficio único: mitocondria produce ATP, ribosoma fabrica proteínas.',
    goldenRule: 'Mitocondria = energía (ATP); Ribosoma = proteínas; Núcleo = ADN.',
    mashalAnalogy: 'La célula funciona como una ciudad en miniatura con central eléctrica y fábricas.',
    workedExample: '¿Qué organelo sintetiza proteínas? → Ribosoma. ¿Cuál genera ATP? → Mitocondria.',
    topTrapWarning: 'Confundir pared celular (solo en plantas/hongos/bacterias) con membrana plasmática (en TODAS las células).',
    generator: { engine: 'BIOLOGY', templateId: 'BIOLOGIA_CELULA_ORGANELOS' }
  },
  {
    id: 'tema-niv-bio-membrana',
    campId: 'camp-bio-escolar',
    order: 3,
    title: 'Membrana Celular y Transporte (Pasivo vs. Activo)',
    subtitle: 'Cómo entran y salen agua y nutrientes de la célula',
    prerequisiteTopicId: 'tema-niv-bio-celula',
    unlockThresholdPct: 70,
    microLessonSummary: 'La membrana celular regula lo que entra y sale. El transporte pasivo (difusión y ósmosis) NO gasta ATP; el transporte activo SÍ gasta ATP para ir contra corriente.',
    goldenRule: 'Pasivo (ósmosis) = sin ATP (de más a menos) · Activo = usa ATP (de menos a más).',
    mashalAnalogy: 'Es como bajar en bicicleta por una cuesta (pasivo) vs. pedalear cuesta arriba (activo con ATP).',
    workedExample: 'El paso del agua por la membrana se llama **ósmosis** y no gasta energía ATP.',
    topTrapWarning: 'Confundir ósmosis (agua, pasivo) con transporte activo (bomba de iones, requiere ATP).',
    generator: { engine: 'BIOLOGY', templateId: 'BIO_MEMBRANA_TRANSPORTE' }
  },
  {
    id: 'tema-niv-bio-energia',
    campId: 'camp-bio-escolar',
    order: 4,
    title: 'Bioenergética (Fotosíntesis y ATP)',
    subtitle: 'Cómo obtienen energía plantas y animales',
    prerequisiteTopicId: 'tema-niv-bio-membrana',
    unlockThresholdPct: 70,
    microLessonSummary: 'La fotosíntesis guarda energía solar en glucosa (cloroplasto); la respiración libera ATP (mitocondria).',
    goldenRule: 'Cloroplasto = fotosíntesis; Mitocondria = respiración celular (ATP).',
    mashalAnalogy: 'El ATP es la batería recargable universal de todas las células.',
    workedExample: 'Fotosíntesis consume $\\text{CO}_2 + \\text{H}_2\\text{O} + \\text{luz}$ y libera glucosa + $\\text{O}_2$.',
    topTrapWarning: 'Creer que las plantas solo hacen fotosíntesis: ¡las plantas TAMBIÉN hacen respiración celular en sus mitocondrias!',
    generator: { engine: 'BIOLOGY', templateId: 'BIOLOGIA_BIOENERGETICA' }
  },
  // ---- BIOLOGÍA CAMPAMENTO 3: DIVISIÓN CELULAR Y REPRODUCCIÓN (3 LECCIONES) ----
  {
    id: 'tema-niv-bio-mitosis',
    campId: 'camp-bio-reproduccion',
    order: 1,
    title: 'Mitosis: División de Células del Cuerpo',
    subtitle: 'De 1 célula (2n) a 2 células hijas idénticas (2n)',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'La mitosis permite crecer y reparar heridas: 1 célula madre (46 cromosomas) se divide en 2 células hijas idénticas (46 cromosomas cada una).',
    goldenRule: 'Mitosis = 2 células hijas idénticas y diploides ($2n = 46$).',
    mashalAnalogy: 'Mitosis es fotocopiar un libro entero para tener dos copias exactamente iguales.',
    workedExample: 'Al rasparte la rodilla, las células de la piel hacen mitosis para cerrar la herida.',
    topTrapWarning: 'Confundir mitosis (cuerpo, 2 células iguales) con meiosis (gametos, 4 células distintas).',
    generator: { engine: 'BIOLOGY', templateId: 'BIOLOGIA_MITOSIS_MEIOSIS' }
  },
  {
    id: 'tema-niv-bio-meiosis',
    campId: 'camp-bio-reproduccion',
    order: 2,
    title: 'Meiosis y Gametos (2n → n)',
    subtitle: 'Cómo se forman óvulos y espermatozoides con la mitad de cromosomas',
    prerequisiteTopicId: 'tema-niv-bio-mitosis',
    unlockThresholdPct: 70,
    microLessonSummary: 'La meiosis realiza 2 divisiones seguidas para producir 4 gametos haploides ($n = 23$) con variabilidad genética.',
    goldenRule: 'Meiosis = 4 gametos distintos y haploides ($n = 23$).',
    mashalAnalogy: 'Si padre y madre entregan 23 cromosomas cada uno ($23 + 23$), el bebé vuelve a tener 46 exactos.',
    workedExample: 'Una célula germinal humana ($46$) produce por meiosis 4 gametos de $23$ cromosomas.',
    topTrapWarning: 'Responder que la meiosis produce células diploides ($46$ cromosomas).',
    generator: { engine: 'BIOLOGY', templateId: 'BIO_MEIOSIS_GAMETOS' }
  },
  {
    id: 'tema-niv-bio-reproduccion',
    campId: 'camp-bio-reproduccion',
    order: 3,
    title: 'Reproducción Asexual vs. Sexual',
    subtitle: 'Clones rápidos vs. variabilidad genética',
    prerequisiteTopicId: 'tema-niv-bio-meiosis',
    unlockThresholdPct: 70,
    microLessonSummary: 'En la reproducción asexual interviene 1 solo progenitor creando clones; en la sexual se unen dos gametos ($n + n = 2n$) dando variabilidad.',
    goldenRule: 'Asexual = 1 padre (clones) · Sexual = 2 gametos (variabilidad genética).',
    mashalAnalogy: 'La asexual es sacar copias del mismo molde; la sexual es combinar dos recetas distintas.',
    workedExample: 'Las bacterias se reproducen por bipartición (asexual); los mamíferos y flores lo hacen de forma sexual.',
    topTrapWarning: 'Pensar que las plantas solo se reproducen asexualmente (las flores hacen reproducción sexual).',
    generator: { engine: 'BIOLOGY', templateId: 'BIO_REPRODUCCION_TIPOS' }
  },

  // ---- BIOLOGÍA CAMPAMENTO 3: GENÉTICA Y BIOLOGÍA MOLECULAR (4 LECCIONES) ----
  {
    id: 'tema-niv-bio-adn-base',
    campId: 'camp-bio-genetica-anat',
    order: 1,
    title: 'ADN, Genes y Cromosomas (2n vs. n)',
    subtitle: 'Base molecular de la herencia antes de Punnett',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'El ADN guarda la información genética organizado en genes y cromosomas. Las células del cuerpo son diploides ($2n = 46$) y los gametos son haploides ($n = 23$).',
    goldenRule: 'Nucleótido → Gen → Cromosoma · Humano: $2n = 46$, gameto $n = 23$.',
    mashalAnalogy: 'El ADN es la biblioteca, cada cromosoma es un tomo y cada gen es una receta específica.',
    workedExample: 'Célula de la piel = 46 cromosomas ($2n$); óvulo o espermatozoide = 23 cromosomas ($n$).',
    topTrapWarning: 'Invertir los números y decir que un gameto tiene 46 cromosomas.',
    generator: { engine: 'BIOLOGY', templateId: 'BIO_ADN_CROMOSOMAS_BASE' }
  },
  {
    id: 'tema-niv-bio-adn',
    campId: 'camp-bio-genetica-anat',
    order: 2,
    title: 'ADN y Transcripción a ARN',
    subtitle: 'Bases nitrogenadas (A-T / A-U, C-G)',
    prerequisiteTopicId: 'tema-niv-bio-adn-base',
    unlockThresholdPct: 70,
    microLessonSummary: 'En el ARN no existe Timina (T): siempre se reemplaza por Uracilo (U).',
    goldenRule: 'ADN: A↔T, C↔G | ARN: A→U, T→A, C↔G.',
    mashalAnalogy: 'Transcribir ADN a ARN es copiar una receta del libro maestro para llevarla a la cocina (ribosoma).',
    workedExample: 'Cadena molde de ADN `ATG-C` se transcribe a ARN mensajero como `UAC-G`.',
    topTrapWarning: 'Escribir Timina (T) en una cadena de ARN: el ARN siempre usa Uracilo (U).',
    generator: { engine: 'BIOLOGY', templateId: 'BIOLOGIA_ADN_TRANSCRIPCION' }
  },
  {
    id: 'tema-niv-bio-genetica',
    campId: 'camp-bio-genetica-anat',
    order: 3,
    title: 'Genética Mendeliana (Cuadro de Punnett)',
    subtitle: 'Alelos dominantes, recesivos y proporciones',
    prerequisiteTopicId: 'tema-niv-bio-adn',
    unlockThresholdPct: 70,
    microLessonSummary: 'Un alelo dominante (A) se expresa incluso en heterocigotos (Aa); el recesivo solo en (aa).',
    goldenRule: 'Cruce $Aa \\times Aa$ produce $25\\% AA : 50\\% Aa : 25\\% aa$.',
    mashalAnalogy: 'El cuadro de Punnett es una tabla de multiplicar para predecir rasgos heredados.',
    workedExample: 'Cruce $Aa \\times Aa$: 3 de 4 ($75\\%$) muestran el rasgo dominante y 1 de 4 ($25\\%$) es homocigoto recesivo $aa$.',
    topTrapWarning: 'Confundir genotipo (las letras $AA, Aa, aa$) con fenotipo (el rasgo visible).',
    generator: { engine: 'BIOLOGY', templateId: 'BIOLOGIA_GENETICA_PUNNETT' }
  },
  {
    id: 'tema-niv-bio-herencia',
    campId: 'camp-bio-genetica-anat',
    order: 4,
    title: 'Herencia Humana: Grupos ABO y Cromosomas Sexuales',
    subtitle: 'Codominancia (AB) y determinación XX / XY',
    prerequisiteTopicId: 'tema-niv-bio-genetica',
    unlockThresholdPct: 70,
    microLessonSummary: 'No toda herencia es dominante/recesiva simple: en el grupo sanguíneo AB ambos alelos se expresan juntos (codominancia), y el par XX/XY define el sexo biológico.',
    goldenRule: 'AB = codominancia ($I^A I^B$) · O = recesivo ($ii$) · XX = mujer, XY = varón.',
    mashalAnalogy: 'Codominancia es como una bandera con dos colores igualmente visibles al mismo tiempo.',
    workedExample: 'Grupo AB expresa antígenos A y B a la vez; el espermatozoide (X o Y) determina el sexo del bebé.',
    topTrapWarning: 'Creer que el grupo O es dominante (en realidad es el alelo recesivo $ii$).',
    generator: { engine: 'BIOLOGY', templateId: 'BIO_HERENCIA_MUTACIONES' }
  },

  // ---- BIOLOGÍA CAMPAMENTO 4: ANATOMÍA Y FISIOLOGÍA HUMANA (4 LECCIONES) ----
  {
    id: 'tema-niv-bio-huesos',
    campId: 'camp-bio-anatomia',
    order: 1,
    title: 'Sistema Osteomuscular (Huesos Clave)',
    subtitle: 'Cráneo, columna, fémur, húmero y estructura ósea',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'El esqueleto humano adulto tiene 206 huesos que protegen órganos vitales, sostienen el cuerpo y permiten el movimiento junto a los músculos.',
    goldenRule: 'Esqueleto adulto = 206 huesos · Hueso más largo = Fémur · Columna = 7 cervicales, 12 torácicas, 5 lumbares.',
    mashalAnalogy: 'Los huesos son las vigas de acero de un edificio y los músculos son los cables que lo mueven.',
    workedExample: 'Fémur (muslo), húmero (brazo), esternón y costillas (protegen corazón y pulmones).',
    topTrapWarning: 'Confundir el húmero (brazo) con el fémur (muslo) o la tibia con el radio.',
    generator: { engine: 'BIOLOGY', templateId: 'BIOLOGIA_OSTEOLOGIA_HUESOS' }
  },
  {
    id: 'tema-niv-bio-anatomia',
    campId: 'camp-bio-anatomia',
    order: 2,
    title: 'Sistemas Circulatorio y Respiratorio',
    subtitle: 'Corazón, arterias/venas y alvéolos pulmonares',
    prerequisiteTopicId: 'tema-niv-bio-huesos',
    unlockThresholdPct: 70,
    microLessonSummary: 'El sistema respiratorio capta oxígeno en los alvéolos y el circulatorio lo bombea mediante el corazón a todas las células del cuerpo.',
    goldenRule: 'Arterias = salen del corazón · Venas = regresan al corazón · Alvéolos = intercambio $\\text{O}_2/\\text{CO}_2$.',
    mashalAnalogy: 'Los pulmones son la estación de carga de oxígeno y las arterias son las autopistas de reparto.',
    workedExample: 'El intercambio gaseoso ocurre en los **alvéolos**; la arteria aorta saca sangre oxigenada del ventrículo izquierdo.',
    topTrapWarning: 'Confundir arterias (salen del corazón) con venas (regresan al corazón).',
    generator: { engine: 'BIOLOGY', templateId: 'BIOLOGIA_ANATOMIA_FISIOLOGIA' }
  },
  {
    id: 'tema-niv-bio-dig-exc',
    campId: 'camp-bio-anatomia',
    order: 3,
    title: 'Sistemas Digestivo y Excretor',
    subtitle: 'Absorción intestinal y filtración renal (Nefrona)',
    prerequisiteTopicId: 'tema-niv-bio-anatomia',
    unlockThresholdPct: 70,
    microLessonSummary: 'El intestino delgado absorbe los nutrientes hacia la sangre y los riñones (mediante millones de nefronas) filtran los desechos formando la orina.',
    goldenRule: 'Intestino delgado = absorción de nutrientes · Grueso = agua · Riñón = Nefrona.',
    mashalAnalogy: 'El intestino delgado es una esponja de nutrientes y la nefrona es el colador fino de la sangre.',
    workedExample: '¿Dónde se absorbe la mayoría de nutrientes? → Intestino delgado. ¿Unidad del riñón? → Nefrona.',
    topTrapWarning: 'Confundir Nefrona (riñón) con Neurona (sistema nervioso).',
    generator: { engine: 'BIOLOGY', templateId: 'BIO_DIGESTIVO_EXCRETOR' }
  },
  {
    id: 'tema-niv-bio-musculos',
    campId: 'camp-bio-anatomia',
    order: 4,
    title: 'Sistema Muscular y Articulaciones',
    subtitle: 'Actina, miosina, sarcómero, tendones y ligamentos',
    prerequisiteTopicId: 'tema-niv-bio-dig-exc',
    unlockThresholdPct: 70,
    microLessonSummary: 'Los músculos esqueléticos mueven los huesos mediante tendones gracias al deslizamiento de actina y miosina en el sarcómero; los ligamentos estabilizan hueso con hueso.',
    goldenRule: 'Tendón = músculo-hueso · Ligamento = hueso-hueso · Sarcómero = actina + miosina.',
    mashalAnalogy: 'Los tendones son las cuerdas que tiran de las vigas (huesos) y los ligamentos son las bisagras.',
    workedExample: 'Al doblar el brazo, el bíceps se contrae (actina + miosina) y jala el radio mediante su tendón.',
    topTrapWarning: 'Confundir tendón (músculo-hueso) con ligamento (hueso-hueso).',
    generator: { engine: 'BIOLOGY', templateId: 'BIO_MUSCULAR_ARTICULAR' }
  },
  // ---- BIOLOGÍA CAMPAMENTO 6: CONTROL NERVIOSO, ENDOCRINO E INMUNE (3 LECCIONES) ----
  {
    id: 'tema-niv-bio-nerv-end',
    campId: 'camp-bio-sistemas-control',
    order: 1,
    title: 'Sistema Nervioso: Neurona y Sinapsis',
    subtitle: 'El cableado eléctrico ultrarrápido del cuerpo',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'La neurona recibe señales por las dendritas, las conduce por el axón y las transmite a otra neurona mediante la sinapsis.',
    goldenRule: 'Dendritas (reciben) → Soma → Axón (envía) → Sinapsis (comunica).',
    mashalAnalogy: 'Es como un mensajero instantáneo que viaja por cables de fibra óptica dentro de tu cuerpo.',
    workedExample: 'Al tocar algo caliente, la señal nerviosa viaja al instante para que retires la mano.',
    topTrapWarning: 'Confundir Neurona (sistema nervioso) con Nefrona (riñón).',
    generator: { engine: 'BIOLOGY', templateId: 'BIO_NERVIOSO_ENDOCRINO' }
  },
  {
    id: 'tema-niv-bio-endocrino',
    campId: 'camp-bio-sistemas-control',
    order: 2,
    title: 'Sistema Endocrino: Glándulas y Hormonas',
    subtitle: 'Mensajeros químicos que regulan azúcar, crecimiento y energía',
    prerequisiteTopicId: 'tema-niv-bio-nerv-end',
    unlockThresholdPct: 70,
    microLessonSummary: 'Las glándulas endocrinas liberan hormonas a la sangre: el páncreas produce insulina (baja el azúcar), la tiroides produce tiroxina y las suprarrenales adrenalina.',
    goldenRule: 'Páncreas → Insulina · Tiroides → Tiroxina · Suprarrenal → Adrenalina.',
    mashalAnalogy: 'Son cartas químicas enviadas por el río de la sangre hacia órganos específicos.',
    workedExample: 'Después de almorzar, el páncreas libera insulina para que la glucosa entre a las células.',
    topTrapWarning: 'Confundir insulina (hormona) con hemoglobina (proteína transportadora de oxígeno).',
    generator: { engine: 'BIOLOGY', templateId: 'BIO_SISTEMA_ENDOCRINO' }
  },
  {
    id: 'tema-niv-bio-inmune',
    campId: 'camp-bio-sistemas-control',
    order: 3,
    title: 'Sistema Inmunológico: Anticuerpos y Vacunas',
    subtitle: 'El escudo protector creado en nuestro cuerpo',
    prerequisiteTopicId: 'tema-niv-bio-endocrino',
    unlockThresholdPct: 70,
    microLessonSummary: 'Los glóbulos blancos (linfocitos) reconocen antígenos invasores y fabrican anticuerpos. Las vacunas entrenan la memoria inmunitaria sin enfermarnos.',
    goldenRule: 'Antígeno = invasor · Anticuerpo = defensa específica · Vacuna = entrenamiento de memoria.',
    mashalAnalogy: 'Las vacunas son como un simulacro de bomberos: el cuerpo aprende cómo apagar el fuego antes de que ocurra.',
    workedExample: 'Los linfocitos B fabrican anticuerpos que neutralizan virus y bacterias.',
    topTrapWarning: 'Creer que los antibióticos matan virus (solo atacan bacterias).',
    generator: { engine: 'BIOLOGY', templateId: 'BIO_SISTEMA_INMUNE' }
  },

  // ---- BIOLOGÍA CAMPAMENTO 7: BOTÁNICA, HONGOS Y MICROBIOLOGÍA (4 LECCIONES) ----
  {
    id: 'tema-bio-botanica-partes',
    campId: 'camp-bio-botanica-micro',
    order: 1,
    title: 'Botánica: Raíz, Hoja, Xilema y Floema',
    subtitle: 'Cómo viajan el agua y la glucosa dentro de la planta',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Las plantas transportan agua y sales minerales desde la raíz hacia las hojas por el Xilema, y reparten la glucosa fabricada en las hojas por el Floema.',
    goldenRule: 'Xilema = agua y minerales (sube) · Floema = glucosa (reparte) · Estomas = gases.',
    mashalAnalogy: 'El xilema es la cañería de agua potable y el floema el reparto de alimento.',
    workedExample: 'Los estomas en las hojas dejan entrar $\\text{CO}_2$ y salir $\\text{O}_2$; el xilema sube agua desde la raíz.',
    topTrapWarning: 'Invertir xilema (agua) con floema (azúcares).',
    generator: { engine: 'BIOLOGY', templateId: 'BIO_BOTANICA_PLANTAS' }
  },
  {
    id: 'tema-bio-flores-semillas',
    campId: 'camp-bio-botanica-micro',
    order: 2,
    title: 'Reproducción Vegetal: Flor, Polinización y Fruto',
    subtitle: 'Estambres (polen), pistilo (óvulos) y formación de semilla',
    prerequisiteTopicId: 'tema-bio-botanica-partes',
    unlockThresholdPct: 70,
    microLessonSummary: 'En la flor, el estambre produce el polen y el pistilo guarda los óvulos. Tras la polinización y fecundación, el óvulo forma la semilla y el ovario el fruto.',
    goldenRule: 'Estambre = masculino (polen) · Pistilo = femenino (óvulo) · Ovario → fruto.',
    mashalAnalogy: 'El fruto es la maleta protectora que ayuda a la semilla a viajar lejos.',
    workedExample: 'Las abejas realizan polinización llevando polen de la antera al estigma.',
    topTrapWarning: 'Confundir el óvulo (se vuelve semilla) con el ovario (se vuelve fruto).',
    generator: { engine: 'BIOLOGY', templateId: 'BIO_FLORES_POLINIZACION' }
  },
  {
    id: 'tema-bio-hongos-protistas',
    campId: 'camp-bio-botanica-micro',
    order: 3,
    title: 'Reino Fungi y Protistas (Algas y Protozoos)',
    subtitle: 'Hifas, quitina, levaduras vs. amebas y algas',
    prerequisiteTopicId: 'tema-bio-flores-semillas',
    unlockThresholdPct: 70,
    microLessonSummary: 'Los hongos son heterótrofos con pared de quitina formados por hifas (o unicelulares como la levadura). Los protistas son eucariotas simples (amebas, algas).',
    goldenRule: 'Fungi = heterótrofos con quitina (hifas) · Protista = protozoos y algas.',
    mashalAnalogy: 'Aunque crecen en el suelo, los hongos son recicladores sin clorofila, no plantas.',
    workedExample: 'La levadura fermenta el pan (Fungi); las amebas pertenecen al Reino Protista.',
    topTrapWarning: 'Creer que la pared celular de los hongos es de celulosa (es de quitina).',
    generator: { engine: 'BIOLOGY', templateId: 'BIO_HONGOS_PROTISTAS' }
  },
  {
    id: 'tema-bio-virus-bacterias',
    campId: 'camp-bio-botanica-micro',
    order: 4,
    title: 'Microbiología: Virus vs. Bacterias y Antibióticos',
    subtitle: 'Por qué los antibióticos matan bacterias pero NO virus',
    prerequisiteTopicId: 'tema-bio-hongos-protistas',
    unlockThresholdPct: 70,
    microLessonSummary: 'Las bacterias son células procariotas vivas sensibles a antibióticos. Los virus son partículas acelulares (ADN/ARN + cápside) que requieren célula huésped y se previenen con vacunas.',
    goldenRule: 'Bacteria = célula viva (antibiótico) · Virus = acelular (vacuna).',
    mashalAnalogy: 'Un virus es como un USB con código que necesita enchufarse a una computadora (célula huésped).',
    workedExample: 'La gripe es viral (no responde a antibióticos); una faringitis bacteriana sí se trata con antibióticos.',
    topTrapWarning: 'Tomar antibióticos para curar un resfriado común o gripe viral.',
    generator: { engine: 'BIOLOGY', templateId: 'BIO_VIRUS_VS_BACTERIAS' }
  },

  // ---- BIOLOGÍA CAMPAMENTO 8: BIOQUÍMICA, BIOTECNOLOGÍA Y SALUD (4 LECCIONES) ----
  {
    id: 'tema-bio-biomoleculas',
    campId: 'camp-bio-bioquimica-salud',
    order: 1,
    title: 'Biomoléculas: Carbohidratos, Lípidos, Proteínas y Enzimas',
    subtitle: 'Los ladrillos químicos de la vida y biocatalizadores',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Las cuatro biomoléculas orgánicas tienen monómeros propios: monosacáridos (carbohidratos), ácidos grasos (lípidos), aminoácidos (proteínas/enzimas) y nucleótidos (ADN/ARN).',
    goldenRule: 'Carbohidrato = energía rápida · Lípido = membrana/reserva · Proteína = aminoácidos · Enzima = catalizador.',
    mashalAnalogy: 'Las enzimas son llaves maestras que aceleran las reacciones de la célula sin gastarse.',
    workedExample: 'Los aminoácidos forman proteínas; los fosfolípidos forman la bicapa de la membrana celular.',
    topTrapWarning: 'Confundir aminoácidos (proteínas) con nucleótidos (ADN/ARN).',
    generator: { engine: 'BIOLOGY', templateId: 'BIO_BIOMOLECULAS_VIDA' }
  },
  {
    id: 'tema-bio-ciclo-celular',
    campId: 'camp-bio-bioquimica-salud',
    order: 2,
    title: 'Ciclo Celular (Fase S) y Traducción de Proteínas',
    subtitle: 'Replicación del ADN, codones (AUG) y ribosomas',
    prerequisiteTopicId: 'tema-bio-biomoleculas',
    unlockThresholdPct: 70,
    microLessonSummary: 'En la Fase S de la interfase se duplica el ADN. Luego el ARNm sale al ribosoma, donde cada triplete (codón, iniciando en AUG) se traduce en un aminoácido.',
    goldenRule: 'Fase S = duplica ADN · Traducción = ARNm → Proteína en ribosoma · Inicio = AUG.',
    mashalAnalogy: 'Cada codón de 3 letras en el ARN es una instrucción que el ribosoma lee para ensamblar la proteína.',
    workedExample: 'ADN → (Transcripción) → ARNm → (Traducción en ribosoma) → Proteína.',
    topTrapWarning: 'Confundir Transcripción (hacer ARN) con Traducción (hacer proteína).',
    generator: { engine: 'BIOLOGY', templateId: 'BIO_CICLO_CELULAR_SINTESIS' }
  },
  {
    id: 'tema-bio-biotecnologia',
    campId: 'camp-bio-bioquimica-salud',
    order: 3,
    title: 'Biotecnología: PCR, Transgénicos y CRISPR',
    subtitle: 'Fotocopiar ADN, producir insulina y editar genes',
    prerequisiteTopicId: 'tema-bio-ciclo-celular',
    unlockThresholdPct: 70,
    microLessonSummary: 'La PCR multiplica millones de copias de ADN; los transgénicos portan genes de otra especie (ej. bacterias que producen insulina); y CRISPR-Cas9 edita genes con precisión.',
    goldenRule: 'PCR = amplifica ADN · CRISPR = edita ADN · Célula madre = origina distintos tejidos.',
    mashalAnalogy: 'La PCR es la fotocopiadora de ADN y CRISPR son las tijeras moleculares del editor.',
    workedExample: 'La insulina humana se fabrica en bacterias transgénicas; la PCR amplifica muestras forenses.',
    topTrapWarning: 'Confundir clonación (copiar un organismo) con transgénesis (introducir un gen externo).',
    generator: { engine: 'BIOLOGY', templateId: 'BIO_BIOTECNOLOGIA_CRISPR' }
  },
  {
    id: 'tema-bio-salud-enfermedades',
    campId: 'camp-bio-bioquimica-salud',
    order: 4,
    title: 'Salud Pública: Vectores, Nutrición y Vacunas vs. Sueros',
    subtitle: 'Dengue (Aedes), Chagas (vinchuca), Vitamina D y sueros',
    prerequisiteTopicId: 'tema-bio-biotecnologia',
    unlockThresholdPct: 70,
    microLessonSummary: 'Conoce los vectores clave (Aedes aegypti → dengue; vinchuca → Chagas), deficiencias nutricionales (hierro → anemia; sol → vitamina D) y vacuna (activa) vs. suero (pasiva).',
    goldenRule: 'Dengue = Aedes aegypti · Chagas = Vinchuca · Vacuna = memoria activa · Suero = anticuerpos listos.',
    mashalAnalogy: 'La vacuna es entrenar a tus propios guardias; el suero es llamar refuerzos listos en una emergencia.',
    workedExample: 'Ante mordedura de serpiente se aplica suero (anticuerpos inmediatos); para prevenir sarampión, vacuna.',
    topTrapWarning: 'Confundir el mosquito del dengue (Aedes) con el vector del Chagas (vinchuca).',
    generator: { engine: 'BIOLOGY', templateId: 'BIO_SALUD_ENFERMEDADES' }
  },

  // ---- LENGUAJE CAMPAMENTO 1: SÍLABAS, TILDACIÓN Y DIACRÍTICA (4 temas) ----
  {
    id: 'tema-leng-silabas-diptongo',
    campId: 'camp-leng-ortografia',
    order: 1,
    title: 'Sílabas, Diptongo, Triptongo e Hiato',
    subtitle: 'Separar palabras correctamente antes de tildar',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Las vocales se dividen en abiertas (a, e, o) y cerradas (i, u). El diptongo y el triptongo las mantienen unidas en una sílaba; el hiato las separa en sílabas distintas.',
    goldenRule: 'Abiertas (a, e, o) + Abiertas = Hiato · Cerrada tónica (í, ú) + Abierta = Hiato acentual · Cerrada + Abierta (sin fuerza en cerrada) = Diptongo.',
    mashalAnalogy: 'Dos vocales fuertes (a, e, o) nunca caben en el mismo asiento y se separan; una fuerte y una débil comparten asiento (diptongo).',
    workedExample: 'cie-lo (diptongo) · U-ru-guay (triptongo) · te-a-tro (hiato simple) · Ma-rí-a (hiato acentual).',
    topTrapWarning: 'Separar mal "cielo" en tres sílabas o olvidar la tilde de ruptura en "día", "país" y "baúl".',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_SILABAS_DIPTONGO_HIATO' }
  },
  {
    id: 'tema-leng-acentuacion',
    campId: 'camp-leng-ortografia',
    order: 2,
    title: 'Agudas, Graves, Esdrújulas y Sobresdrújulas',
    subtitle: 'Reglas generales de acentuación en español',
    prerequisiteTopicId: 'tema-leng-silabas-diptongo',
    unlockThresholdPct: 70,
    microLessonSummary: 'Identifica primero la sílaba con mayor fuerza (tónica) de derecha a izquierda: última = aguda, penúltima = grave, antepenúltima = esdrújula, anterior = sobresdrújula.',
    goldenRule: 'Agudas: tilde si terminan en n, s o vocal. Graves: tilde si NO terminan en n, s o vocal. Esdrújulas y sobresdrújulas: SIEMPRE.',
    mashalAnalogy: 'Las reglas de agudas y graves son exactamente espejos opuestos: lo que activa una, apaga la otra.',
    workedExample: 'Palabra "examen": e-xa-men (grave) y termina en "n" → NO lleva tilde. Plural "exámenes" (esdrújula) → SÍ lleva tilde.',
    topTrapWarning: 'Poner tilde a "examen", "joven" o "imagen", o olvidar la tilde en "árbol" y "lápiz".',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_ACENTUACION_REGLAS' }
  },
  {
    id: 'tema-leng-hiato-diptongo-tilde',
    campId: 'camp-leng-ortografia',
    order: 3,
    title: 'Tildación Especial: Hiato, Monosílabos y -mente',
    subtitle: 'Casos que rompen la regla general y palabras compuestas',
    prerequisiteTopicId: 'tema-leng-acentuacion',
    unlockThresholdPct: 70,
    microLessonSummary: 'El hiato acentual (í/ú junto a a/e/o) siempre lleva tilde. Los monosílabos (fue, fui, dio, vio, fe) nunca llevan tilde salvo los diacríticos. Los adverbios en -mente conservan la tilde del adjetivo original.',
    goldenRule: 'Hiato acentual = tilde siempre · Monosílabos = SIN tilde (fue, vio, dio, ti) · -mente = respeta la tilde del adjetivo.',
    mashalAnalogy: 'El adverbio en "-mente" es como pegarle un remolque a un auto: si el auto llevaba tilde ("fácil"), la conserva ("fácilmente").',
    workedExample: '"fácil" + "-mente" = fácilmente (con tilde) · "rápida" + "-mente" = rápidamente · "fue", "vio", "ti" (sin tilde).',
    topTrapWarning: 'Tildar "fue", "fui", "vio", "dio", "ti" o quitar la tilde a "país", "baúl" y "frío".',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_TILDACION_ESPECIAL' }
  },
  {
    id: 'tema-leng-diacritica',
    campId: 'camp-leng-ortografia',
    order: 4,
    title: 'Tilde Diacrítica (tú/tu, él/el, sí/si, aún/aun, qué/que)',
    subtitle: 'Diferenciar palabras idénticas según su función',
    prerequisiteTopicId: 'tema-leng-hiato-diptongo-tilde',
    unlockThresholdPct: 70,
    microLessonSummary: 'La tilde diacrítica distingue palabras que se escriben igual pero cumplen funciones gramaticales distintas, incluidos interrogativos/exclamativos (qué, quién, cuándo, dónde, cómo).',
    goldenRule: 'Pronombres (tú, él, mí), afirmación (sí), bebida (té), cantidad (más) y "aún" (= todavía) llevan tilde.',
    mashalAnalogy: 'La tilde diacrítica es una credencial VIP para distinguir gemelos idénticos en la oración.',
    workedExample: '"Tu libro cuesta 30 Bs, pero tú aún no lo lees" → "Tu" (posesivo, sin tilde), "tú" (persona, con tilde), "aún" (= todavía, con tilde).',
    topTrapWarning: 'Confundir "más" (cantidad) con "mas" (= pero), o escribir "¿que quieres?" sin tilde.',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_TILDE_DIACRITICA' }
  },

  // ---- LENGUAJE CAMPAMENTO 2: ORTOGRAFÍA DE LETRAS Y HOMÓFONOS (5 temas) ----
  {
    id: 'tema-leng-grafemas-bv',
    campId: 'camp-leng-grafemas-puntuacion',
    order: 1,
    title: 'Uso de B y V (mb/nv, -aba, -bilidad, estuve/tuve)',
    subtitle: 'Reglas infalibles para no dudar jamás entre B y V',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Se escribe B después de M (cambio), antes de consonante (brazo, blanco), en terminaciones -aba del pasado (cantaba) y -bilidad (amabilidad). Se escribe V después de N (invierno), en -ívoro y en pretéritos estuve, anduve, tuve.',
    goldenRule: 'mb / bl / br / -aba / -bilidad → B · nv / -ívoro / estuve-anduve-tuve → V.',
    mashalAnalogy: 'La M siempre camina del brazo con la B ("cambio"), y la N siempre viaja con la V ("invierno").',
    workedExample: '"Estuve en el campo comprando pan por 10 Bs mientras cantaba" → estuve (V), campo (mp), cantaba (-aba con B).',
    topTrapWarning: 'Escribir "estubimos", "tubo" (del verbo tener = tuvo) o "mobimiento" (es movimiento).',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_GRAFEMAS_BV' }
  },
  {
    id: 'tema-leng-grafemas',
    campId: 'camp-leng-grafemas-puntuacion',
    order: 2,
    title: 'Uso de C, S, Z y X (-ción/-sión, -ez/-eza, plurales)',
    subtitle: 'Familias léxicas y terminaciones exactas',
    prerequisiteTopicId: 'tema-leng-grafemas-bv',
    unlockThresholdPct: 70,
    microLessonSummary: 'Si una palabra deriva de otra con -to/-tor/-do/-dor lleva -ción (canción/cantor); si deriva de -so/-sor/-sivo lleva -sión (decisión/decisivo). Las palabras terminadas en Z cambian a C en plural (lápiz → lápices).',
    goldenRule: '-to/-do → -ción · -so/-sor/-sivo → -sión · Plural de -z → -ces · -ez/-eza (sustantivos abstractos) → Z.',
    mashalAnalogy: 'La familia de palabras es una prueba de ADN: "decisivo" tiene S, así que "decisión" hereda esa S.',
    workedExample: 'decisivo → decisión (S) · editor → edición (C) · pez → peces (Z cambia a C) · belleza (-eza con Z).',
    topTrapWarning: 'Escribir "desición" o "ocación" (es ocasión, de ocaso), o poner Z delante de E/I ("lápizes").',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_GRAFEMAS_BV_CSZ' }
  },
  {
    id: 'tema-leng-grafemas-gjh',
    campId: 'camp-leng-grafemas-puntuacion',
    order: 3,
    title: 'Uso de G, J, H, LL/Y y R/RR',
    subtitle: 'Dominar las consonantes con sonido parecido o mudo',
    prerequisiteTopicId: 'tema-leng-grafemas',
    unlockThresholdPct: 70,
    microLessonSummary: 'Verbos en -ger/-gir llevan G (proteger, dirigir; excepto tejer/crujir). Terminaciones -aje/-eje llevan J (viaje, garaje). Llevan H los inicios hie-, hue-, hum- (hielo, huevo, humo). Se escribe RR solo entre vocales para sonido fuerte (perro vs. pero).',
    goldenRule: '-ger/-gir → G · -aje/-eje → J · hie-/hue- → H · RR solo entre vocales (nunca al inicio ni tras consonante).',
    mashalAnalogy: 'La RR es un motor doble: solo se enciende entre dos vocales ("carro"); al inicio de palabra ("ratón") o tras L/N/S ("alrededor") basta una R.',
    workedExample: 'proteger (G) · garaje (J) · huevo (H) · alrededor (una R tras L) · ferrocarril (RR entre vocales).',
    topTrapWarning: 'Escribir "protejer", "garaje" con G, "alrrededor" con doble R, o "yave" por llave.',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_GRAFEMAS_GJH_RRR' }
  },
  {
    id: 'tema-leng-homofonos',
    campId: 'camp-leng-grafemas-puntuacion',
    order: 4,
    title: 'Homófonos Trampa (hay/ahí/ay, a ver/haber, has/haz, vaya/valla)',
    subtitle: 'Palabras que suenan igual pero significan distinto',
    prerequisiteTopicId: 'tema-leng-grafemas-gjh',
    unlockThresholdPct: 70,
    microLessonSummary: 'Reemplaza la palabra por su equivalente: "hay" = existe, "ahí" = allí, "a ver" = a mirar, "haber" = existir/auxiliar, "has" = tú hiciste (tener), "haz" = orden de hacer o manojo, "vaya" = verbo ir, "valla" = cerco/cartel.',
    goldenRule: 'Hay (haber) | Ahí (lugar) | ¡Ay! (dolor) · A ver (mirar) | Haber (existir) · Halla (encuentra) | Haya (haber/árbol).',
    mashalAnalogy: 'Son palabras disfrazadas con el mismo sonido: solo el contexto revela quién es quién.',
    workedExample: '"Voy a ver si hay cuadernos de 15 Bs ahí" → a mirar (a ver) + existen (hay) + en ese lugar (ahí).',
    topTrapWarning: 'Escribir "haber qué pasa" cuando significa "a ver qué pasa", o "oímos que hubieron" / "halla venido".',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_HOMOFONOS_TRAMPA' }
  },
  {
    id: 'tema-leng-porque-sino',
    campId: 'camp-leng-grafemas-puntuacion',
    order: 5,
    title: 'Palabras Juntas o Separadas (porque/por qué/porqué, sino/si no)',
    subtitle: 'Evita el error #1 en redacción y exámenes de admisión',
    prerequisiteTopicId: 'tema-leng-homofonos',
    unlockThresholdPct: 70,
    microLessonSummary: '"Por qué" pregunta; "porque" responde/explica; "el porqué" es sustantivo (= el motivo); "por que" equivale a "por el cual". "Sino" une ideas opuestas (= pero sí); "si no" expresa condición negativa.',
    goldenRule: '¿Por qué? (pregunta) · porque (causa) · el porqué (el motivo) · sino (contraste) · si no (condición: si + no).',
    mashalAnalogy: 'Si puedes meter "acaso" o una palabra en medio ("si acaso no vienes"), va separado: "si no".',
    workedExample: '"¿Por qué ahorraste 50 Bs?" — "Porque si no ahorro, no compro el libro, sino solo cuadernos."',
    topTrapWarning: 'Escribir "¿Porque no viniste?" en pregunta o "Sino estudias, reprobarás" en lugar de "Si no estudias".',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_PORQUE_SINO' }
  },

  // ---- LENGUAJE CAMPAMENTO 3: PUNTUACIÓN, MAYÚSCULAS Y ABREVIATURAS (4 temas) ----
  {
    id: 'tema-leng-puntuacion',
    campId: 'camp-leng-puntuacion-estilo',
    order: 1,
    title: 'Coma, Punto y Punto y Coma',
    subtitle: 'Pausas claras para que tu texto se entienda al primer intento',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'La coma separa enumeraciones, vocativos (llamar a alguien) y aclaraciones (entre dos comas). El punto y coma separa elementos largos que ya tienen comas o ideas muy ligadas. El punto cierra oraciones y párrafos.',
    goldenRule: 'PROHIBIDO poner coma entre el Sujeto y el Verbo. El vocativo ("Mateo, ven") SIEMPRE va aislado con coma.',
    mashalAnalogy: 'Los signos de puntuación son las señales de tránsito de una lectura: una coma mal puesta cambia quién paga la cuenta.',
    workedExample: '"Mateo, trae pan, queso y leche." (coma tras vocativo Mateo; NO hay coma antes de "y" en lista simple).',
    topTrapWarning: 'Escribir "Los estudiantes de Bolivia, aprobaron" (coma criminal entre sujeto y verbo) o olvidar la coma del vocativo.',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_SIGNOS_PUNTUACION' }
  },
  {
    id: 'tema-leng-dos-puntos-comillas',
    campId: 'camp-leng-puntuacion-estilo',
    order: 2,
    title: 'Dos Puntos, Comillas, Paréntesis y Raya',
    subtitle: 'Citas textuales, enumeraciones, aclaraciones y diálogos',
    prerequisiteTopicId: 'tema-leng-puntuacion',
    unlockThresholdPct: 70,
    microLessonSummary: 'Los dos puntos anuncian una lista, cita textual o explicación (tras saludo de carta: "Querida mamá:"). Las comillas encierran citas exactas, apodos o ironías. Los paréntesis añaden datos aclaratorios (fechas, siglas). La raya (—) abre diálogos.',
    goldenRule: 'Después de dos puntos en saludo de carta o cita va mayúscula; en una lista común va minúscula. Nunca uses coma tras dos puntos.',
    mashalAnalogy: 'Los dos puntos son como abrir el telón del escenario: anuncian lo que viene justo después.',
    workedExample: 'La profesora dijo: "El pasaje cuesta 2 Bs". · Compré tres frutas: manzana, plátano y papaya.',
    topTrapWarning: 'Poner dos puntos después de una preposición o verbo sin pausa ("Compré: pan y queso" es incorrecto; usa "Compré pan y queso" o "Compré dos cosas: pan y queso").',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_DOS_PUNTOS_COMILLAS' }
  },
  {
    id: 'tema-leng-mayusculas',
    campId: 'camp-leng-puntuacion-estilo',
    order: 3,
    title: 'Mayúsculas, Minúsculas y Signos ¿? ¡!',
    subtitle: 'Uso formal en nombres propios, días, meses y preguntas',
    prerequisiteTopicId: 'tema-leng-dos-puntos-comillas',
    unlockThresholdPct: 70,
    microLessonSummary: 'Llevan mayúscula los nombres propios (Bolivia, La Paz, Mateo), instituciones y el inicio de oración. Van en minúscula los días de la semana, meses, estaciones, gentilicios e idiomas. En español siempre se abren ¿ y ¡.',
    goldenRule: 'Nombres propios = Mayúscula · Días, meses, estaciones y gentilicios (boliviano) = minúscula · Siempre abrir ¿ y ¡.',
    mashalAnalogy: 'En español abrimos y cerramos la puerta de las preguntas con ¿ y ?; dejarla sin abrir es como hablar a medias.',
    workedExample: 'Hoy es **lunes** 4 de **mayo** en **Cochabamba, Bolivia**. ¿Cuánto cuesta? ¡Solo 10 Bs!',
    topTrapWarning: 'Escribir "Lunes", "Mayo", "Invierno" o "Boliviano" con mayúscula en medio de la oración (error por influencia del inglés).',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_MAYUSCULAS_SIGNOS' }
  },
  {
    id: 'tema-leng-siglas-numeros',
    campId: 'camp-leng-puntuacion-estilo',
    order: 4,
    title: 'Abreviaturas, Siglas, Acrónimos y Números',
    subtitle: 'Cómo escribir Bs, ONU, Ud., y cifras sin faltas',
    prerequisiteTopicId: 'tema-leng-mayusculas',
    unlockThresholdPct: 70,
    microLessonSummary: 'Las abreviaturas llevan punto y tilde si conservan la vocal tónica (pág., Ud., Atte.). Los símbolos (Bs, km, kg, h) NO llevan punto ni plural. Las siglas van en mayúsculas sin puntos (ONU, UMSA) y no llevan plural gráfico ("las ONG", no "las ONGs").',
    goldenRule: 'Abreviatura = con punto (Dr., pág.) · Símbolo = sin punto ni s (50 Bs, 10 km) · Sigla = sin puntos ni plural -s (las ONG).',
    mashalAnalogy: 'Un símbolo internacional como "km" o "Bs" es una etiqueta matemática: no le pongas punto final ni "s" de plural.',
    workedExample: 'El libro del Dr. Pérez cuesta 45 Bs (correcto) · NO "45 Bss." ni "las ONGs".',
    topTrapWarning: 'Escribir "50 Bss.", "10 kms." o "las ONGs" con "s" minúscula al final.',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_SIGLAS_NUMEROS' }
  },

  // ---- LENGUAJE CAMPAMENTO 4: GRAMÁTICA I: SUSTANTIVO, ADJETIVO Y PRONOMBRE (4 temas) ----
  {
    id: 'tema-leng-categorias',
    campId: 'camp-leng-gramatica',
    order: 1,
    title: 'Sustantivo y Artículo (Género, Número y Tipos)',
    subtitle: 'Los nombres del mundo real y sus acompañantes exactos',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'El sustantivo nombra personas, lugares, objetos o ideas (propio, común, concreto, abstracto, colectivo). El artículo (el, la, los, las, un, una) lo presenta y concuerda con él. Sustantivos femeninos que empiezan con "a" tónica usan "el" en singular ("el agua fría").',
    goldenRule: 'Sustantivo = nombra · Colectivo = singular que agrupa varios (bandada, rebaño) · "el agua" sigue siendo femenino ("el agua limpia").',
    mashalAnalogy: 'El sustantivo es el protagonista de la foto y el artículo es el marco que dice si es uno o varios.',
    workedExample: '"El águila blanca" (femenino con "el" para evitar choque de sonidos a-á, pero adjetivo en femenino "blanca").',
    topTrapWarning: 'Escribir "el agua frío" o creer que "gente" o "cardumen" son plurales gramaticales.',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_CATEGORIAS_GRAMATICALES' }
  },
  {
    id: 'tema-leng-adjetivo-pronombre',
    campId: 'camp-leng-gramatica',
    order: 2,
    title: 'El Adjetivo Calificativo, Grados y Apócope',
    subtitle: 'Cómo describir cualidades y comparar sin errores',
    prerequisiteTopicId: 'tema-leng-categorias',
    unlockThresholdPct: 70,
    microLessonSummary: 'El adjetivo califica al sustantivo y concuerda con él en género y número. Tiene tres grados: positivo ("alto"), comparativo ("más alto que") y superlativo ("altísimo / muy alto"). Algunos se acortan (apócope) delante de un sustantivo masculino singular: "buen día", "gran libro".',
    goldenRule: 'Adjetivo concuerda con el sustantivo · Superlativo culto: óptimo, pésimo, máximo, mínimo (no digas "más mejor").',
    mashalAnalogy: 'El adjetivo es el traje del sustantivo: si el sustantivo es femenino plural, el traje se ajusta igual.',
    workedExample: '"Un gran cuaderno de 25 Bs es mejor que dos cuadernos baratos" (gran = apócope de grande; mejor = comparativo de bueno).',
    topTrapWarning: 'Decir "más mejor", "más peor", "más mayor" o "la primer vez" (debe ser "la primera vez").',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_ADJETIVO_PRONOMBRE' }
  },
  {
    id: 'tema-leng-determinantes',
    campId: 'camp-leng-gramatica',
    order: 3,
    title: 'Determinantes: Demostrativos, Posesivos y Numerales',
    subtitle: 'Señalan distancia, pertenencia o cantidad exacta junto al sustantivo',
    prerequisiteTopicId: 'tema-leng-adjetivo-pronombre',
    unlockThresholdPct: 70,
    microLessonSummary: 'Los determinantes SIEMPRE acompañan a un sustantivo: demostrativos (este, ese, aquel), posesivos (mi, tu, su, nuestro), indefinidos (algún, mucho, varios) y numerales: cardinales (uno, dos), ordinales (primero, undécimo) y partitivos/fraccionarios (onceavo = 1/11).',
    goldenRule: 'Determinante SIEMPRE acompaña al sustantivo · Ordinal = orden (11° = undécimo/decimoprimero) · Partitivo = fracción (1/11 = onceavo).',
    mashalAnalogy: 'No confundas el piso del edificio (ordinal: decimosegundo piso) con una tajada de pizza (partitivo: doceavo).',
    workedExample: '"Esta mochila mía cuesta 80 Bs y quedé en decimoprimer lugar" (no "onceavo lugar").',
    topTrapWarning: 'Usar partitivos ("onceavo", "doceavo") para indicar orden en lugar de ordinales ("undécimo", "duodécimo").',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_DETERMINANTES' }
  },
  {
    id: 'tema-leng-pronombres',
    campId: 'camp-leng-gramatica',
    order: 4,
    title: 'Pronombres Personales, Posesivos y Relativos',
    subtitle: 'Reemplazan al sustantivo para no repetirlo en el texto',
    prerequisiteTopicId: 'tema-leng-determinantes',
    unlockThresholdPct: 70,
    microLessonSummary: 'El pronombre sustituye al sustantivo: personales tónicos (yo, tú, él, nosotros, conmigo, contigo, consigo) y átonos (me, te, se, lo, la, le, nos), posesivos ("el mío"), demostrativos ("eso es justo"). Ojo: "mí" y "tú" pronombre llevan tilde; "ti" nunca.',
    goldenRule: 'Pronombre = reemplaza al sustantivo · "Con + mí = conmigo", "con + ti = contigo" · "Detrás de mí" (no "detrás mío").',
    mashalAnalogy: 'El pronombre es el doble de acción: entra a escena cuando el sustantivo ya fue mencionado.',
    workedExample: '"Ven conmigo al quiosco; ese refresco de 5 Bs es para ti, el mío está aquí."',
    topTrapWarning: 'Decir "detrás mío", "cerca tuyo" o "delante suyo" (lo correcto es "detrás de mí", "cerca de ti", "delante de él").',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_PRONOMBRES' }
  },

  // ---- LENGUAJE CAMPAMENTO 5: GRAMÁTICA II: EL VERBO, ADVERBIO Y NEXOS (5 temas) ----
  {
    id: 'tema-leng-verbo-tiempos',
    campId: 'camp-leng-verbos',
    order: 1,
    title: 'El Verbo: Persona, Número y Tiempos Verbales',
    subtitle: 'Raíz, desinencia y cuándo usar cada pasado, presente o futuro',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'El verbo tiene raíz (lexema) y desinencia (persona, número, tiempo). Distingue tiempos simples (canto, canté, cantaba, cantaré, cantaría) y compuestos con "haber" (he cantado, había cantado). El pretérito perfecto simple ("canté") indica acción terminada; el imperfecto ("cantaba") indica acción habitual o en curso.',
    goldenRule: 'Pretérito perfecto simple ("ahorré 10 Bs") = acción cerrada · Imperfecto ("ahorraba") = costumbre · Compuesto = haber + participio.',
    mashalAnalogy: 'El pretérito simple es una foto instantánea ("llegó"); el imperfecto es un video en proceso ("llegaba").',
    workedExample: '"Ayer compré (simple) un libro, mientras caminaba (imperfecto) hacia la plaza."',
    topTrapWarning: 'Añadir "-s" al final de la 2.ª persona del pretérito perfecto simple: decir "vinistes" o "comistes" (es "viniste", "comiste").',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_VERBO_TIEMPOS_MODOS' }
  },
  {
    id: 'tema-leng-modos-verbales',
    campId: 'camp-leng-verbos',
    order: 2,
    title: 'Modos Verbales (Indicativo, Subjuntivo, Imperativo) e Irregulares',
    subtitle: 'Realidad, deseo u orden y verbos que cambian su raíz',
    prerequisiteTopicId: 'tema-leng-verbo-tiempos',
    unlockThresholdPct: 70,
    microLessonSummary: 'Indicativo expresa hechos reales ("estudia"); Subjuntivo expresa deseo o duda ("ojalá estudie"); Imperativo da órdenes ("¡estudia!"). Los verbos irregulares cambian su raíz o terminación al conjugarse (caber → quepo, satisfacer → satisfizo, andar → anduve).',
    goldenRule: 'Indicativo = realidad · Subjuntivo = deseo/duda ("ojalá...") · Imperativo = orden · "Satisfizo" (de hacer), "quepo" (de caber).',
    mashalAnalogy: 'Los verbos irregulares como "satisfacer" siguen el molde de su padre "hacer": si dices "hizo", di "satisfizo" (jamás "satisfació").',
    workedExample: '"Ojalá quepan (subjuntivo) todos los libros y que el resultado te satisfaga."',
    topTrapWarning: 'Decir "satisfació", "andó", "cabo" (en lugar de "quepo") o "preveyó" (es "previó").',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_MODOS_IRREGULARES' }
  },
  {
    id: 'tema-leng-verboides-adverbio',
    campId: 'camp-leng-verbos',
    order: 3,
    title: 'Los Verboides: Infinitivo, Gerundio y Participio',
    subtitle: 'Formas no personales del verbo y cómo evitar el gerundio mal usado',
    prerequisiteTopicId: 'tema-leng-modos-verbales',
    unlockThresholdPct: 70,
    microLessonSummary: 'Los verboides NO tienen persona ni tiempo: Infinitivo (-ar, -er, -ir, funciona como sustantivo: "leer es bueno"), Gerundio (-ando, -iendo, indica acción simultánea o previa) y Participio (-ado, -ido, -to, -so, -cho, funciona como adjetivo o forma tiempos compuestos).',
    goldenRule: 'Verboides (-ar, -ando, -ado) NO están conjugados · Prohibido el gerundio de posterioridad ("cayó muriendo después" ❌).',
    mashalAnalogy: 'El gerundio es como ir escuchando música mientras caminas (acciones al mismo tiempo), nunca algo que ocurre horas después.',
    workedExample: '"Llegó cantando" (simultáneo ✅) · "Impreso" y "frito" son participios irregulares válidos.',
    topTrapWarning: 'Usar el infinitivo como orden general sin "a" ("¡Callar!" ❌ → "¡Callad! / ¡Cállense!" ✅) o gerundio posterior.',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_VERBOIDES_ADVERBIO' }
  },
  {
    id: 'tema-leng-adverbios',
    campId: 'camp-leng-verbos',
    order: 4,
    title: 'El Adverbio (Lugar, Tiempo, Modo, Cantidad, Duda)',
    subtitle: 'Palabras 100% invariables que modifican al verbo o adjetivo',
    prerequisiteTopicId: 'tema-leng-verboides-adverbio',
    unlockThresholdPct: 70,
    microLessonSummary: 'El adverbio modifica a un verbo, adjetivo u otro adverbio y NUNCA cambia de género ni número. Clases: lugar (aquí, lejos), tiempo (hoy, aún), modo (bien, rápido, así), cantidad (muy, bastante, medio, poco), afirmación/negación (sí, jamás) y duda (quizás, tal vez).',
    goldenRule: 'Adverbio = invariable (sin plural ni femenino): "están medio cansadas", "corren rápido", "bastante contentos".',
    mashalAnalogy: 'El adverbio es un bloque de metal: aunque cambies a las personas de singular a plural, el adverbio no se dobla.',
    workedExample: '"Las estudiantes llegaron medio agotadas pero corrieron muy rápido."',
    topTrapWarning: 'Pluralizar adverbios ("están medios cansados", "bastantes buenas", "puros errores" cuando significa "solamente").',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_ADVERBIOS' }
  },
  {
    id: 'tema-leng-preposiciones-conjunciones',
    campId: 'camp-leng-verbos',
    order: 5,
    title: 'Preposiciones, Conjunciones e Interjecciones',
    subtitle: 'Los enlaces exactos entre palabras y oraciones',
    prerequisiteTopicId: 'tema-leng-adverbios',
    unlockThresholdPct: 70,
    microLessonSummary: 'Las preposiciones (a, ante, bajo, con, contra, de, desde, durante, en, entre, hacia, hasta, mediante, para, por, según, sin, sobre, tras) subordinan términos. Las conjunciones (y/e, ni, o/u, pero, porque, aunque) unen palabras u oraciones. Usa "e" ante "i/hi" ("padre e hijo") y "u" ante "o/ho" ("siete u ocho").',
    goldenRule: 'Preposición = enlace subordinante · "y → e" ante i/hi · "o → u" ante o/ho · Di "con base en" y "de acuerdo con" (no "en base a").',
    mashalAnalogy: 'Cambiar "y" por "e" en "Sofía e Ignacio" evita que dos vocales iguales choquen al hablar.',
    workedExample: '"Pagamos 7 u 8 Bs con base en la lista de útiles de Sofía e Inés."',
    topTrapWarning: 'Decir "en base a", "de acuerdo a" (con cosas es "de acuerdo con"), "agua y hielo" (es "y hielo" porque "hie-" suena /ye/, no /i/) o "siete o ocho".',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_PREPOSICIONES_CONJUNCIONES' }
  },

  // ---- LENGUAJE CAMPAMENTO 6: GRAMÁTICA III: CONCORDANCIA Y ORACIÓN SIMPLE (4 temas) ----
  {
    id: 'tema-leng-concordancia-gramatical',
    campId: 'camp-leng-sintaxis-base',
    order: 1,
    title: 'Concordancia Nominal y Verbal (Casos Trampa)',
    subtitle: 'Evita errores con "haber", "hacer" y sujetos colectivos',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'El verbo "haber" como impersonal (existencia) SIEMPRE va en singular: "hubo muchos errores", "habrá premios" (jamás "hubieron" ni "habrán"). Igual "hacer" con tiempo o clima ("hace dos años", no "hacen"). Con un sustantivo colectivo singular ("la gente", "el grupo"), el verbo va en singular.',
    goldenRule: 'Haber (existir) = SIEMPRE singular (hay, hubo, habrá, había) · Hacer (tiempo) = singular ("hace años") · Colectivo = singular.',
    mashalAnalogy: 'El verbo impersonal "haber" es un solo guardia en la puerta: no importa cuántas personas entren ("hubo 50 personas"), el guardia sigue siendo uno.',
    workedExample: '"Hubo muchas ofertas de 10 Bs en la feria y la gente aplaudió."',
    topTrapWarning: 'Decir "hubieron fiestas", "habrán problemas", "hacen tres meses" o "la gente aplaudieron".',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_CONCORDANCIA_GRAMATICAL' }
  },
  {
    id: 'tema-leng-sujeto-predicado',
    campId: 'camp-leng-sintaxis-base',
    order: 2,
    title: 'Sujeto (Expreso, Tácito, Compuesto) y Predicado',
    subtitle: 'Cómo hallar quién realiza la acción sin fallar aunque esté al final',
    prerequisiteTopicId: 'tema-leng-concordancia-gramatical',
    unlockThresholdPct: 70,
    microLessonSummary: 'Ubica primero el verbo conjugado y pregunta "¿Quién o quiénes?". El sujeto puede estar escrito (expreso), sobrentendido (tácito: "Comimos salteñas" → Nosotros) o tener dos o más núcleos (compuesto: "Mateo y Sofía estudian").',
    goldenRule: '1° Ubica el verbo conjugado → 2° Pregunta ¿Quién(es)? → 3° Verifica que concuerde en número y persona.',
    mashalAnalogy: 'El sujeto es el capitán del equipo (aunque entre por la puerta trasera al final de la oración) y el predicado es todo lo que hace.',
    workedExample: 'En "Llegaron temprano los estudiantes de Sucre": verbo = llegaron → ¿Quiénes? = "los estudiantes de Sucre" (sujeto al final).',
    topTrapWarning: 'Creer que la primera palabra de la oración siempre es el sujeto ("Ayer llovió" → "Ayer" es adverbio, no sujeto).',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_SUJETO_PREDICADO' }
  },
  {
    id: 'tema-leng-predicado-nominal-verbal',
    campId: 'camp-leng-sintaxis-base',
    order: 3,
    title: 'Predicado Nominal vs. Verbal y Voz Pasiva',
    subtitle: 'Verbos copulativos (ser, estar, parecer) y quién recibe la acción',
    prerequisiteTopicId: 'tema-leng-sujeto-predicado',
    unlockThresholdPct: 70,
    microLessonSummary: 'El Predicado Nominal usa un verbo copulativo (ser, estar, parecer) + un Atributo ("Mateo es estudioso"). El Predicado Verbal usa cualquier otro verbo con acción ("Mateo lee un libro"). En Voz Activa el sujeto realiza la acción; en Voz Pasiva el sujeto la recibe ("El libro fue leído por Mateo").',
    goldenRule: 'Ser / Estar / Parecer + cualidad = Predicado Nominal (Atributo) · Voz Pasiva = ser + participio + (por + agente).',
    mashalAnalogy: 'En voz activa el delantero patea el balón; en voz pasiva el balón "fue pateado" por el delantero.',
    workedExample: '"La entrada es barata" (Predicado Nominal) · "Las entradas fueron vendidas por el comité" (Voz Pasiva).',
    topTrapWarning: 'Confundir el Atributo (con ser/estar/parecer) con un Objeto Directo ("Mateo lo es" reemplaza al atributo, no es OD).',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_PREDICADO_VOZ' }
  },
  {
    id: 'tema-leng-complementos-verbo',
    campId: 'camp-leng-sintaxis-base',
    order: 4,
    title: 'Complementos del Verbo: OD, OI y Circunstanciales',
    subtitle: 'Qué recibe la acción, quién se beneficia y dónde/cuándo ocurre',
    prerequisiteTopicId: 'tema-leng-predicado-nominal-verbal',
    unlockThresholdPct: 70,
    microLessonSummary: 'El Objeto Directo (OD) recibe directamente la acción (se reemplaza por lo, la, los, las). El Objeto Indirecto (OI) indica el destinatario (se reemplaza por le, les). Los Complementos Circunstanciales (CC) responden a dónde, cuándo, cómo, cuánto.',
    goldenRule: 'OD = ¿Qué? + lo/la/los/las · OI = ¿A quién / Para quién? + le/les · CC = lugar, tiempo, modo, cantidad.',
    mashalAnalogy: 'En "Mateo regaló un libro a Sofía ayer": "un libro" es el paquete (OD), "a Sofía" es quien lo recibe (OI) y "ayer" es el reloj (CC de tiempo).',
    workedExample: '"Compré empanadas para mi hermana en la plaza" → OD: empanadas (las compré) · OI: para mi hermana (le compré) · CC Lugar: en la plaza.',
    topTrapWarning: 'Confundir el sujeto con el OD en oraciones con verbo al inicio o usar "le" en lugar de "lo/la" con cosas.',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_COMPLEMENTOS_VERBO' }
  },

  // ---- LENGUAJE CAMPAMENTO 7: GRAMÁTICA IV: ORACIÓN COMPUESTA Y SUBORDINACIÓN (4 temas) ----
  {
    id: 'tema-leng-oracion-compuesta',
    campId: 'camp-leng-sintaxis',
    order: 1,
    title: 'Oración Simple vs. Compuesta Coordinada',
    subtitle: 'Cuenta los verbos conjugados y reconoce copulativas, adversativas y disyuntivas',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Una oración simple tiene 1 verbo conjugado. Una compuesta coordinada une 2 o más verbos independientes mediante nexos: copulativos (y, e, ni), adversativos (pero, mas, sin embargo) o disyuntivos (o, u).',
    goldenRule: '1 verbo conjugado = Simple · 2+ verbos conjugados independientes unidos por y/pero/o = Compuesta Coordinada.',
    mashalAnalogy: 'Simple = un vagón; Compuesta coordinada = dos vagones del mismo tamaño enganchados por un nexo.',
    workedExample: '"Estudié mucho y aprobé el examen" → 2 verbos conjugados (estudié, aprobé) unidos por "y" → Coordinada copulativa.',
    topTrapWarning: 'Contar infinitivos (-ar, -er, -ir) como verbos principales conjugados ("Quiero estudiar" tiene 1 solo verbo conjugado: "quiero" → Simple).',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_ORACION_COMPUESTA' }
  },
  {
    id: 'tema-leng-yuxtapuestas',
    campId: 'camp-leng-sintaxis',
    order: 2,
    title: 'Oraciones Yuxtapuestas (Sin Nexo, con Puntuación)',
    subtitle: 'Dos proposiciones independientes unidas por coma, punto y coma o dos puntos',
    prerequisiteTopicId: 'tema-leng-oracion-compuesta',
    unlockThresholdPct: 70,
    microLessonSummary: 'La oración compuesta yuxtapuesta une dos o más proposiciones con igual jerarquía SIN usar palabras de enlace (como "y", "pero" o "porque"), separándolas únicamente por coma (,), punto y coma (;) o dos puntos (:).',
    goldenRule: '2+ verbos conjugados + SIN palabra nexo + unidos por , / ; / : = Oración Yuxtapuesta.',
    mashalAnalogy: 'La yuxtaposición es como estacionar dos autos uno al lado del otro sin barra de remolque: la coma o el punto y coma marcan la separación.',
    workedExample: '"Llegué al quiosco, pagué 5 Bs, recogí mi salteña" → 3 verbos unidos solo por comas = Yuxtapuesta.',
    topTrapWarning: 'Confundir una enumeración de sustantivos ("Compré pan, queso y leche") con una oración yuxtapuesta (solo tiene 1 verbo).',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_YUXTAPUESTAS' }
  },
  {
    id: 'tema-leng-subordinacion',
    campId: 'camp-leng-sintaxis',
    order: 3,
    title: 'Oración Subordinada Sustantiva y Adjetiva (Relativos)',
    subtitle: 'Cuando una proposición depende de otra y uso correcto de "cuyo"',
    prerequisiteTopicId: 'tema-leng-yuxtapuestas',
    unlockThresholdPct: 70,
    microLessonSummary: 'En la subordinada sustantiva una proposición funciona como sujeto u objeto ("Quiero [que vengas]" = "Quiero ESO"). En la subordinada adjetiva funciona como adjetivo introducida por relativos (que, quien, el cual, cuyo): "El libro [que compré] es genial". "Cuyo/cuya" indica posesión.',
    goldenRule: 'Subordinada sustantiva equivale a "ESO" · Subordinada adjetiva describe un sustantivo · "Cuyo" = posesión (nunca "que su").',
    mashalAnalogy: 'En la subordinación hay un árbol principal y una rama que nace de él: la rama no sobrevive suelta.',
    workedExample: '"Leí el libro cuyo autor nació en Oruro" (correcto) · NO "que su autor".',
    topTrapWarning: 'Usar "que su" en lugar de "cuyo" o "quien" para objetos en vez de personas.',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_ORACION_SUBORDINADA' }
  },
  {
    id: 'tema-leng-subordinadas-adverbiales',
    campId: 'camp-leng-sintaxis',
    order: 4,
    title: 'Oración Subordinada Adverbial (Causa, Condición, Concesión)',
    subtitle: 'Cómo expresar motivos, requisitos, obstáculos y propósitos',
    prerequisiteTopicId: 'tema-leng-subordinacion',
    unlockThresholdPct: 70,
    microLessonSummary: 'Las subordinadas adverbiales cumplen la función de un adverbio o circunstancial respecto al verbo principal: causales ("porque", "ya que"), condicionales ("si ahorras..."), concesivas ("aunque llueva..." = obstáculo que no impide) y finales ("para que aprendas").',
    goldenRule: 'Causal = motivo (porque) · Condicional = requisito (si...) · Concesiva = obstáculo superado (aunque) · Final = propósito (para que).',
    mashalAnalogy: 'La concesiva ("Aunque hacía frío, salimos") es un obstáculo que saltas sin detenerte.',
    workedExample: '"Si ahorras 10 Bs diarios (condicional), comprarás el diccionario para que estudies mejor (final)."',
    topTrapWarning: 'Confundir "aunque" (concesiva: sí ocurre la acción principal) con "porque" (causal) o usar subjuntivo/indicativo erróneo tras "si".',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_SUBORDINADAS_ADVERBIALES' }
  },

  // ---- LENGUAJE CAMPAMENTO 8: REDACCIÓN, VICIOS Y COMPRENSIÓN LECTORA (4 temas) ----
  {
    id: 'tema-leng-conectores',
    campId: 'camp-leng-conectores',
    order: 1,
    title: 'Conectores Lógicos y Cohesión del Párrafo',
    subtitle: 'Unir ideas con precisión: causa, contraste, consecuencia y adición',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Para redactar un párrafo fluido, lee las dos ideas por separado y determina su relación lógica: contraste (sin embargo, no obstante), causa (porque, ya que), consecuencia (por lo tanto, así que) o adición (además, asimismo).',
    goldenRule: 'Contraste: sin embargo / aunque | Consecuencia: por lo tanto | Causa: debido a que | Adición: además.',
    mashalAnalogy: 'Los conectores son las bisagras que unen dos puertas: según la bisagra, el párrafo gira hacia el contraste o hacia la consecuencia.',
    workedExample: '"Estudió poco; sin embargo, aprobó" → hay oposición entre poco estudio y aprobar → conector de contraste.',
    topTrapWarning: 'Usar "por lo tanto" (consecuencia) cuando las dos ideas se oponen entre sí.',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_CONECTORES_LOGICOS' }
  },
  {
    id: 'tema-leng-vicios-redaccion',
    campId: 'camp-leng-conectores',
    order: 2,
    title: 'Vicios de Redacción (Redundancia, Dequeísmo y Cosismo)',
    subtitle: 'Limpia tus textos de errores comunes en colegio y universidad',
    prerequisiteTopicId: 'tema-leng-conectores',
    unlockThresholdPct: 70,
    microLessonSummary: 'Evita la redundancia/pleonasmo ("subir arriba", "salir afuera", "lapso de tiempo"), el dequeísmo ("pienso de que" → prueba con "¿qué pienso?": "pienso eso", NO "pienso de eso") y el cosismo (abusar de "cosa" en lugar de objeto, tema, asunto).',
    goldenRule: 'Prueba del Dequeísmo: reemplaza la frase por "ESO". Si suena bien "ESO", va "QUE"; si suena "DE ESO", va "DE QUE".',
    mashalAnalogy: 'La prueba de "ESO" es un detector de metales para el "de que": "Dijo ESO" → "Dijo que vendría" (sin "de").',
    workedExample: '"Me alegro DE ESO" → "Me alegro de que hayas llegado" (correcto) · "Pienso ESO" → "Pienso que es justo" (sin "de").',
    topTrapWarning: 'Escribir "subir arriba", "ver con mis propios ojos", "pienso de que" o "a grosso modo" (es "grosso modo", sin "a").',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_VICIOS_REDACCION' }
  },
  {
    id: 'tema-leng-analogias',
    campId: 'camp-leng-conectores',
    order: 3,
    title: 'Sinónimos, Antónimos, Polisemia y Analogías Verbales',
    subtitle: 'Precisión léxica y relaciones lógicas',
    prerequisiteTopicId: 'tema-leng-vicios-redaccion',
    unlockThresholdPct: 70,
    microLessonSummary: 'En toda analogía formula una frase puente exacta con el primer par (ej. "El MÉDICO trabaja en el HOSPITAL") y aplícala en el mismo orden al segundo par. Cuida también palabras polisémicas (un vocablo con varios significados según contexto).',
    goldenRule: 'Identifica la relación y el ORDEN (Agente-Lugar, Parte-Todo, Causa-Efecto, Intensidad) antes de mirar las opciones.',
    mashalAnalogy: 'Una analogía es una proporción matemática hecha con palabras: si inviertes el orden, la proporción se rompe.',
    workedExample: 'EFÍMERO significa pasajero/breve. Descarta de inmediato "eterno" porque es el antónimo trampa.',
    topTrapWarning: 'Elegir una analogía con el orden invertido (Hospital : Médico) o caer en el antónimo trampa en preguntas de sinónimos.',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_SINONIMOS_ANALOGIAS' }
  },
  {
    id: 'tema-leng-comprension-lectora',
    campId: 'camp-leng-conectores',
    order: 4,
    title: 'Comprensión Lectora: Idea Principal, Tipos de Texto e Inferencia',
    subtitle: 'Leer entre líneas y distinguir narrativo, expositivo y argumentativo',
    prerequisiteTopicId: 'tema-leng-analogias',
    unlockThresholdPct: 70,
    microLessonSummary: 'La idea principal resume todo el párrafo; el texto narrativo cuenta hechos, el expositivo informa datos objetivos y el argumentativo defiende una tesis con razones. Una pregunta literal se lee directo; una inferencia deduce algo implícito.',
    goldenRule: 'Literal = está escrito · Inferencia = pista del texto + deducción lógica · Argumentativo = tesis + argumentos.',
    mashalAnalogy: 'Si el texto dice "llevó paraguas y botas", infieres que va a llover aunque no esté escrita la palabra lluvia.',
    workedExample: 'Idea principal = qué dice el autor sobre el tema central en una sola oración, sin detalles secundarios.',
    topTrapWarning: 'Confundir un ejemplo o cifra secundaria con la idea principal, o inventar datos que el texto no respalda.',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_COMPRENSION_INFERENCIA' }
  },

  // ---- IDIOMAS CAMPAMENTO 1: INGLÉS A1 DESDE CERO ----
  {
    id: 'tema-eng-a1-tobe',
    campId: 'camp-eng-a1',
    order: 1,
    title: 'Verb To Be & Pronouns (🔊 Audio)',
    subtitle: 'am / is / are, edad y presentaciones',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'El verbo To Be significa "ser o estar", pero en inglés también se usa para expresar tu edad y cómo te sientes.',
    goldenRule: 'I am | You / We / They are | He / She / It is.',
    mashalAnalogy: 'To Be es el verbo comodín que sostiene casi todas las presentaciones en inglés.',
    workedExample: '"I am 15 years old" (Tengo 15 años) · "My sister and I are from Bolivia" (We → are).',
    topTrapWarning: 'Nunca digas "I have 15 years": en inglés la edad SIEMPRE va con To Be ("I am 15").',
    generator: { engine: 'ENGLISH', templateId: 'ENG_A1_VERB_TO_BE' }
  },
  {
    id: 'tema-eng-a1-articles',
    campId: 'camp-eng-a1',
    order: 2,
    title: 'Articles A / An / The & Plurals (🔊 Audio)',
    subtitle: 'Sonido consonante vs. sonido vocal y plurales regulares',
    prerequisiteTopicId: 'tema-eng-a1-tobe',
    unlockThresholdPct: 70,
    microLessonSummary: 'Usa "a" antes de sonido consonante y "an" antes de sonido vocal (an apple, an hour). Para plurales agrega -s/-es/-ies.',
    goldenRule: 'a + sonido consonante · an + sonido vocal · the = específico.',
    mashalAnalogy: '"an" agrega una "n" de puente para no chocar dos vocales seguidas.',
    workedExample: '"a book", "an apple", "an hour" (la h es muda).',
    topTrapWarning: 'Escribir "a orange" o "an university" (university empieza con sonido "yu").',
    generator: { engine: 'ENGLISH', templateId: 'ENG_A1_ARTICLES_PLURALS' }
  },
  {
    id: 'tema-eng-a1-present',
    campId: 'camp-eng-a1',
    order: 3,
    title: 'Present Simple & Do / Does (🔊 Audio)',
    subtitle: 'Rutinas diarias y tercera persona (-s/-ies)',
    prerequisiteTopicId: 'tema-eng-a1-articles',
    unlockThresholdPct: 70,
    microLessonSummary: 'Para rutinas con He/She/It agrega -s/-es/-ies al verbo en afirmativo, y usa "Does" para preguntar.',
    goldenRule: 'Afirmativo He/She/It: verbo + s/ies | Pregunta: Do (I/you/we/they) · Does (he/she/it) + verbo base.',
    mashalAnalogy: 'La "-s" en tercera persona es una etiqueta que solo usan He, She e It.',
    workedExample: '"She studies every day" (study → studies) · "Does your brother like soccer?"',
    topTrapWarning: 'Olvidar la "-s" con She/He, o poner "Is" en lugar de "Does" antes de un verbo de acción.',
    generator: { engine: 'ENGLISH', templateId: 'ENG_A1_PRESENT_SIMPLE_DO_DOES' }
  },
  {
    id: 'tema-eng-a1-vocab',
    campId: 'camp-eng-a1',
    order: 4,
    title: 'Vocabulario Esencial & Listening A1 (🔊)',
    subtitle: 'Escucha activa y falsos amigos frecuentes',
    prerequisiteTopicId: 'tema-eng-a1-present',
    unlockThresholdPct: 70,
    microLessonSummary: 'Usa el botón 🔊 en cada ejercicio para entrenar tu oído con pronunciación real en inglés.',
    goldenRule: 'Falsos amigos clave: Library = Biblioteca (NO librería) | Actually = En realidad.',
    mashalAnalogy: 'Los falsos amigos se visten como palabras del español, pero significan otra cosa.',
    workedExample: '"I study at the library" = Estudio en la biblioteca (librería es "bookstore").',
    topTrapWarning: 'Traducir "library" como librería o "actually" como actualmente.',
    generator: { engine: 'ENGLISH', templateId: 'ENG_VOCAB_LISTENING_A1_A2' }
  },
  {
    id: 'tema-eng-a1-frequency',
    campId: 'camp-eng-a1',
    order: 5,
    title: 'Have / Has & Adverbios de Frecuencia (🔊)',
    subtitle: 'Posesión (have/has) y always, usually, sometimes, never',
    prerequisiteTopicId: 'tema-eng-a1-vocab',
    unlockThresholdPct: 70,
    microLessonSummary: 'Usa have/has para posesión y familia (nunca para edad). Los adverbios de frecuencia van antes del verbo principal, pero después de To Be.',
    goldenRule: 'I/You/We/They have · He/She/It has | She always studies · She is always happy.',
    mashalAnalogy: 'El adverbio de frecuencia se sienta delante del verbo de acción, pero cede el asiento si está el rey To Be.',
    workedExample: '"My brother has a bike" · "She always arrives on time".',
    topTrapWarning: 'Escribir "He have" o poner el adverbio después del verbo principal ("She arrives always").',
    generator: { engine: 'ENGLISH', templateId: 'ENG_A1_HAVE_FREQUENCY' }
  },

  // ---- IDIOMAS CAMPAMENTO 2: INGLÉS A1+ ----
  {
    id: 'tema-eng-a1-continuous',
    campId: 'camp-eng-a1-plus',
    order: 1,
    title: 'Present Continuous (-ing) (🔊 Audio)',
    subtitle: 'Lo que estás haciendo AHORA MISMO',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Para acciones que ocurren en este momento usa: sujeto + am/is/are + verbo terminado en -ing.',
    goldenRule: 'Now / Right now → am / is / are + verb-ING.',
    mashalAnalogy: 'Present Simple es tu foto de rutina; Present Continuous es un video en vivo.',
    workedExample: '"I am studying right now" (estoy estudiando ahora mismo).',
    topTrapWarning: 'Olvidar el verbo To Be y decir "I studying" en lugar de "I am studying".',
    generator: { engine: 'ENGLISH', templateId: 'ENG_A1_PRESENT_CONTINUOUS' }
  },
  {
    id: 'tema-eng-a1-there-is',
    campId: 'camp-eng-a1-plus',
    order: 2,
    title: 'There is / There are & Countables (🔊 Audio)',
    subtitle: 'Cómo decir "hay" en singular, plural e incontables',
    prerequisiteTopicId: 'tema-eng-a1-continuous',
    unlockThresholdPct: 70,
    microLessonSummary: 'Usa "There is" para 1 cosa o incontables (water, milk), y "There are" para 2 o más cosas contables.',
    goldenRule: 'There is + singular/incontable · There are + plural.',
    mashalAnalogy: 'En inglés "hay" tiene dos tallas: pequeña (is) y grande (are).',
    workedExample: '"There is a book" · "There are 3 books" · "How much water?" / "How many apples?".',
    topTrapWarning: 'Traducir literal "have 3 books" cuando quieres decir "There are 3 books".',
    generator: { engine: 'ENGLISH', templateId: 'ENG_A1_THERE_IS_ARE' }
  },
  {
    id: 'tema-eng-a1-wh',
    campId: 'camp-eng-a1-plus',
    order: 3,
    title: 'Wh-Questions & Possessives (🔊 Audio)',
    subtitle: 'Who, What, Where, When, Why + my/your/his/her',
    prerequisiteTopicId: 'tema-eng-a1-there-is',
    unlockThresholdPct: 70,
    microLessonSummary: 'Las preguntas Wh- van siempre al inicio seguidas del auxiliar (do/does/is/are). Y los posesivos concuerdan con el dueño.',
    goldenRule: 'Who (persona) · Where (lugar) · When (tiempo) · Why (razón).',
    mashalAnalogy: 'Las palabras Wh- son las 5 preguntas de todo detective.',
    workedExample: '"Where do you live?" · "He is washing his bike" (his = de él, her = de ella).',
    topTrapWarning: 'Confundir "Where" (dónde) con "When" (cuándo).',
    generator: { engine: 'ENGLISH', templateId: 'ENG_A1_WH_QUESTIONS' }
  },
  {
    id: 'tema-eng-a1-can-time',
    campId: 'camp-eng-a1-plus',
    order: 4,
    title: 'Can / Can\'t & Telling the Time (🔊 Audio)',
    subtitle: 'Habilidades sin "to" y horas (o\'clock, half past, quarter)',
    prerequisiteTopicId: 'tema-eng-a1-wh',
    unlockThresholdPct: 70,
    microLessonSummary: 'Usa can / can\'t + verbo base para habilidades (sin "to" ni "-s"). Para la hora usa o\'clock (:00), quarter past (:15), half past (:30) y quarter to (:45).',
    goldenRule: 'can / can\'t + verbo base | 3:30 = It is half past three.',
    mashalAnalogy: 'En el reloj inglés primero miras cuánto pasó (:15, :30) y luego la hora.',
    workedExample: '"She can swim fast" (NO "can to swim") · "It is half past three" (3:30).',
    topTrapWarning: 'Escribir "can to swim" o traducir 3:30 como "three and half".',
    generator: { engine: 'ENGLISH', templateId: 'ENG_A1_CAN_AND_TIME' }
  },

  // ---- IDIOMAS CAMPAMENTO 3: INGLÉS A2 ----
  {
    id: 'tema-eng-a2-was-were',
    campId: 'camp-eng-a2',
    order: 1,
    title: 'Past Simple: Was / Were & Regular (-ed) (🔊)',
    subtitle: 'El puente al pasado antes de los verbos irregulares',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Empieza el pasado dominando el To Be en pasado (was/were) y los verbos regulares que solo agregan -ed (o -ied si terminan en consonante + y).',
    goldenRule: 'I/He/She/It was · You/We/They were | Regulares: worked, studied.',
    mashalAnalogy: 'Was/Were y -ed son el escalón firme antes de memorizar irregulares.',
    workedExample: '"Yesterday they were at school" · "I studied for the test".',
    topTrapWarning: 'Escribir "studyed" en vez de "studied", o usar "did" con was/were.',
    generator: { engine: 'ENGLISH', templateId: 'ENG_A2_WAS_WERE_REGULAR_PAST' }
  },
  {
    id: 'tema-eng-a2-past',
    campId: 'camp-eng-a2',
    order: 2,
    title: 'Past Simple & Verbos Irregulares (🔊)',
    subtitle: 'go→went, negación con didn\'t + verbo base',
    prerequisiteTopicId: 'tema-eng-a2-was-were',
    unlockThresholdPct: 70,
    microLessonSummary: 'Los verbos irregulares cambian su forma en pasado afirmativo (go → went), pero con "didn\'t" vuelven a su forma base.',
    goldenRule: 'Afirmativo: went / ate / saw | Negativo: didn\'t + VERBO BASE (didn\'t know).',
    mashalAnalogy: '"didn\'t" ya lleva el traje de pasado, así que el verbo principal va ligero en forma base.',
    workedExample: '"Yesterday we went to the library" · "She didn\'t know the answer" (NO "didn\'t knew").',
    topTrapWarning: 'Escribir "goed" o poner doble pasado como "didn\'t knew".',
    generator: { engine: 'ENGLISH', templateId: 'ENG_A2_PAST_SIMPLE_IRREGULAR' }
  },
  {
    id: 'tema-eng-a2-prep',
    campId: 'camp-eng-a2',
    order: 3,
    title: 'Preposiciones IN / ON / AT (🔊)',
    subtitle: 'La pirámide del tiempo y lugar sin confusiones',
    prerequisiteTopicId: 'tema-eng-a2-past',
    unlockThresholdPct: 70,
    microLessonSummary: 'Visualiza una pirámide de lo más grande a lo más exacto: IN (años/meses) → ON (días/fechas) → AT (horas exactas).',
    goldenRule: 'IN (in July, in 2026) | ON (on Monday, on July 15) | AT (at 8:00 AM).',
    mashalAnalogy: 'IN es la base ancha, ON es el nivel medio y AT es la punta exacta del reloj.',
    workedExample: '"The exam starts at 8:00 AM" (hora exacta → at) · "My birthday is in July" (mes → in).',
    topTrapWarning: 'Traducir "a las 8" como "to 8:00" en vez de "at 8:00".',
    generator: { engine: 'ENGLISH', templateId: 'ENG_A2_PREPOSITIONS_IN_ON_AT' }
  },
  {
    id: 'tema-eng-a2-future',
    campId: 'camp-eng-a2',
    order: 4,
    title: 'Future: Going to vs. Will (🔊 Audio)',
    subtitle: 'Planes decididos vs. promesas y decisiones al instante',
    prerequisiteTopicId: 'tema-eng-a2-prep',
    unlockThresholdPct: 70,
    microLessonSummary: 'Usa "going to" cuando ya tienes un plan decidido; usa "will" para decisiones espontáneas, promesas u ofrecimientos.',
    goldenRule: 'Plan → am/is/are going to + verbo · Promesa/instante → will + verbo base.',
    mashalAnalogy: '"Going to" ya está anotado en tu agenda; "will" nace en ese mismo segundo.',
    workedExample: '"I am going to study tomorrow" (plan) · "I will help you!" (promesa).',
    topTrapWarning: 'Decir "I going to" olvidando el verbo To Be (I am going to).',
    generator: { engine: 'ENGLISH', templateId: 'ENG_A2_FUTURE_WILL_GOING_TO' }
  },

  // ---- IDIOMAS CAMPAMENTO 4: INGLÉS B1 ----
  {
    id: 'tema-eng-b1-modals',
    campId: 'camp-eng-b1',
    order: 1,
    title: 'Modal Verbs: Should, Must, Can (🔊)',
    subtitle: 'Consejos, obligaciones y habilidades',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Los verbos modales expresan intención (consejo, deber, permiso) y siempre van seguidos del verbo en forma base sin "to".',
    goldenRule: 'Modal + verbo base (sin "to" y sin "-s"): You should sleep more.',
    mashalAnalogy: 'Los modales son como imanes que repelen la palabra "to": jamás van pegados a "to".',
    workedExample: '"You look tired. You should sleep more" (deberías dormir más).',
    topTrapWarning: 'Escribir "should to sleep" o "must to study" (traducción literal del español).',
    generator: { engine: 'ENGLISH', templateId: 'ENG_B1_MODAL_VERBS' }
  },
  {
    id: 'tema-eng-b1-comparatives',
    campId: 'camp-eng-b1',
    order: 2,
    title: 'Comparatives & Superlatives (🔊 Audio)',
    subtitle: '-er / more than y -est / the most + irregulares',
    prerequisiteTopicId: 'tema-eng-b1-modals',
    unlockThresholdPct: 70,
    microLessonSummary: 'Adjetivos cortos (1 sílaba) agregan -er / -est (taller, tallest); adjetivos largos usan more / the most (more interesting).',
    goldenRule: 'Corto: -er than / the -est · Largo: more ... than / the most ... · Irreg.: good → better → best.',
    mashalAnalogy: 'No mezcles dos motores: nunca digas "more taller".',
    workedExample: '"La Paz is colder than Santa Cruz" · "This is the best day".',
    topTrapWarning: 'Escribir "more better" o "more taller" (doble comparativo).',
    generator: { engine: 'ENGLISH', templateId: 'ENG_B1_COMPARATIVES_SUPERLATIVES' }
  },
  {
    id: 'tema-eng-b1-false-friends',
    campId: 'camp-eng-b1',
    order: 3,
    title: 'Falsos Amigos & Listening B1 (🔊)',
    subtitle: 'Actually, embarrassed, sensible, succeed y bookstore',
    prerequisiteTopicId: 'tema-eng-b1-comparatives',
    unlockThresholdPct: 70,
    microLessonSummary: 'Los falsos amigos (false cognates) parecen palabras del español pero significan algo muy distinto. Escucha cada oración con 🔊 y dedúcelo por contexto.',
    goldenRule: 'Actually = En realidad | Embarrassed = Avergonzado | Sensible = Sensato | Succeed = Tener éxito.',
    mashalAnalogy: 'Son gemelos tramposos entre español e inglés: nunca confíes solo en cómo se ven.',
    workedExample: '"Actually, I live in Cochabamba" = En realidad, vivo en Cochabamba (NO "actualmente").',
    topTrapWarning: 'Traducir "actually" como "actualmente" o "embarrassed" como "embarazada".',
    generator: { engine: 'ENGLISH', templateId: 'ENG_B1_FALSE_FRIENDS_LISTENING' }
  },
  {
    id: 'tema-eng-b1-present-perfect',
    campId: 'camp-eng-b1',
    order: 4,
    title: 'Present Perfect: Have / Has + Participio (🔊)',
    subtitle: 'Experiencias, ever/never y for vs. since',
    prerequisiteTopicId: 'tema-eng-b1-false-friends',
    unlockThresholdPct: 70,
    microLessonSummary: 'Conecta el pasado con el presente usando have/has + participio pasado. Usa "since" para el punto de inicio y "for" para la duración.',
    goldenRule: 'have / has + Past Participle | since + inicio (2020) · for + duración (3 years).',
    mashalAnalogy: 'El Past Simple es una foto cerrada del pasado; el Present Perfect es un puente hasta hoy.',
    workedExample: '"She has been to La Paz" · "We have lived here since 2020".',
    topTrapWarning: 'Usar pasado simple después de have/has ("She has went") o confundir for/since.',
    generator: { engine: 'ENGLISH', templateId: 'ENG_B1_PRESENT_PERFECT' }
  },
  {
    id: 'tema-eng-b1-conditionals',
    campId: 'camp-eng-b1',
    order: 5,
    title: 'Conditionals: Zero & First Conditional (🔊)',
    subtitle: 'Hechos reales y futuro con If + Present, will',
    prerequisiteTopicId: 'tema-eng-b1-present-perfect',
    unlockThresholdPct: 70,
    microLessonSummary: 'Zero Conditional expresa verdades generales (Present + Present). First Conditional expresa consecuencias reales futuras (If + Present, will + verbo).',
    goldenRule: 'Zero: If + Present, Present | First: If + Present, will + verbo base.',
    mashalAnalogy: 'Después de "If" el "will" tiene prohibida la entrada: siempre va en la segunda parte.',
    workedExample: '"If you heat ice, it melts" · "If it rains tomorrow, we will stay at home".',
    topTrapWarning: 'Poner "will" dentro de la cláusula con "If" ("If it will rain...").',
    generator: { engine: 'ENGLISH', templateId: 'ENG_B1_CONDITIONALS' }
  },

  // ---- IDIOMAS CAMPAMENTO 5: INGLÉS B1+ ----
  {
    id: 'tema-eng-b1p-passive',
    campId: 'camp-eng-b1-plus',
    order: 1,
    title: 'Passive Voice: Present & Past (🔊 Audio)',
    subtitle: 'is spoken / was built + by (cuando importa la acción)',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Usa la Voz Pasiva cuando el objeto que recibe la acción es más importante que quien la hace: To Be (am/is/are o was/were) + participio pasado.',
    goldenRule: 'Present: is/are + participio | Past: was/were + participio | Autor: by.',
    mashalAnalogy: 'En la voz activa la cámara apunta al autor; en la pasiva apunta al resultado.',
    workedExample: '"Spanish is spoken in Bolivia" · "Machu Picchu was built by the Incas".',
    topTrapWarning: 'Olvidar el participio pasado ("was build" en vez de "was built") o usar "for" en lugar de "by".',
    generator: { engine: 'ENGLISH', templateId: 'ENG_B1P_PASSIVE_VOICE' }
  },
  {
    id: 'tema-eng-b1p-phrasal',
    campId: 'camp-eng-b1-plus',
    order: 2,
    title: 'Phrasal Verbs Esenciales (🔊 Audio)',
    subtitle: 'give up, look for, look after, turn on, run into',
    prerequisiteTopicId: 'tema-eng-b1p-passive',
    unlockThresholdPct: 70,
    microLessonSummary: 'Un phrasal verb une un verbo + preposición creando un significado nuevo que no se traduce literalmente palabra por palabra.',
    goldenRule: 'give up = rendirse · look for = buscar · look after = cuidar · turn on = encender.',
    mashalAnalogy: 'Son como ingredientes que al mezclarse crean un sabor totalmente nuevo.',
    workedExample: '"Never give up!" · "My aunt looks after my little brother".',
    topTrapWarning: 'Traducir literalmente "give up" como "dar arriba" o usar "open the light" en vez de "turn on".',
    generator: { engine: 'ENGLISH', templateId: 'ENG_B1P_PHRASAL_VERBS' }
  },
  {
    id: 'tema-eng-b1p-connectors',
    campId: 'camp-eng-b1-plus',
    order: 3,
    title: 'Conectores: Although, Despite, Because, So (🔊)',
    subtitle: 'Causa, contraste y consecuencia sin errores de estructura',
    prerequisiteTopicId: 'tema-eng-b1p-phrasal',
    unlockThresholdPct: 70,
    microLessonSummary: 'Although + sujeto + verbo; Despite + sustantivo/-ing (nunca "despite of"); Because (causa) vs. So (consecuencia).',
    goldenRule: 'Although + oración | Despite + sustantivo | However, + oración | because vs. so.',
    mashalAnalogy: 'Although y Despite dicen lo mismo ("aunque / a pesar de"), pero usan enchufes gramaticales distintos.',
    workedExample: '"Although it rained, we played" · "Despite the rain, we played".',
    topTrapWarning: 'Escribir "Despite of the rain" o "Despite it rained".',
    generator: { engine: 'ENGLISH', templateId: 'ENG_B1P_CONNECTORS' }
  },
  {
    id: 'tema-eng-b1p-relatives',
    campId: 'camp-eng-b1-plus',
    order: 4,
    title: 'Relative Clauses: Who, Which, Where, Whose (🔊)',
    subtitle: 'Conectar ideas sobre personas, cosas, lugares y posesión',
    prerequisiteTopicId: 'tema-eng-b1p-connectors',
    unlockThresholdPct: 70,
    microLessonSummary: 'Usa who para personas, which para cosas, where para lugares, when para tiempo y whose para posesión ("cuyo/cuya").',
    goldenRule: 'who (personas) · which (cosas) · where (lugares) · whose (posesión).',
    mashalAnalogy: 'Cada pronombre relativo es una llave exacta para el tipo de sustantivo que describe.',
    workedExample: '"The teacher who lives in Sucre" · "The school where my mom studied".',
    topTrapWarning: 'Usar "which" para personas o usar "what" en lugar de "which/that".',
    generator: { engine: 'ENGLISH', templateId: 'ENG_B1P_RELATIVE_CLAUSES' }
  },

  // ---- IDIOMAS CAMPAMENTO 6: INGLÉS B2 ----
  {
    id: 'tema-eng-b2-second-cond',
    campId: 'camp-eng-b2',
    order: 1,
    title: 'Second Conditional: Hipótesis e Imaginación (🔊)',
    subtitle: 'If + Past Simple, would / could + verbo base',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Para situaciones imaginarias o poco probables en el presente/futuro usa: If + Past Simple (o "were"), ... would/could + verbo base.',
    goldenRule: 'If + Past Simple, ... would + verbo base | Expresión fija: If I were you...',
    mashalAnalogy: 'El pasado después de "If" aquí no significa ayer, sino distancia de la realidad (imaginación).',
    workedExample: '"If I had a million dollars, I would travel" · "If I were you, I would accept".',
    topTrapWarning: 'Poner "would" justo después de "If" ("If I would have...").',
    generator: { engine: 'ENGLISH', templateId: 'ENG_B2_SECOND_CONDITIONAL' }
  },
  {
    id: 'tema-eng-b2-used-to',
    campId: 'camp-eng-b2',
    order: 2,
    title: 'Used to vs. Gerund (-ing) & Infinitive (to) (🔊)',
    subtitle: 'Hábitos pasados y qué verbo pide -ing o to',
    prerequisiteTopicId: 'tema-eng-b2-second-cond',
    unlockThresholdPct: 70,
    microLessonSummary: 'Used to + verbo (solía, negativo: didn\'t use to). Además: enjoy/finish/preposición + -ing; decide/want/plan + to.',
    goldenRule: 'used to / didn\'t use to | enjoy + -ing · decide + to · preposición + -ing.',
    mashalAnalogy: 'Algunos verbos son imanes de "-ing" (enjoy, good at) y otros de "to" (decide, want).',
    workedExample: '"I used to play outside" · "I enjoy listening" · "They decided to leave".',
    topTrapWarning: 'Escribir "didn\'t used to" o "enjoy to listen".',
    generator: { engine: 'ENGLISH', templateId: 'ENG_B2_USED_TO_GERUND' }
  },
  {
    id: 'tema-eng-b2-reported',
    campId: 'camp-eng-b2',
    order: 3,
    title: 'Reported Speech: Said / Told & Backshift (🔊)',
    subtitle: 'Contar lo que otra persona dijo sin errores',
    prerequisiteTopicId: 'tema-eng-b2-used-to',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cuando reportas en pasado (said / told me), los tiempos retroceden un paso: am/is → was, will → would, can → could. Y órdenes usan told + persona + to.',
    goldenRule: 'told + persona (sin "to") · said (sin persona) | will → would · can → could.',
    mashalAnalogy: 'Reported Speech es como dar un paso atrás en la línea del tiempo al contar un chisme.',
    workedExample: '"Ana said she was tired" · "Carlos told me he lived in Tarija".',
    topTrapWarning: 'Escribir "said me" o "told to me", o olvidar retroceder el tiempo.',
    generator: { engine: 'ENGLISH', templateId: 'ENG_B2_REPORTED_SPEECH' }
  },
  {
    id: 'tema-eng-b2-reading',
    campId: 'camp-eng-b2',
    order: 4,
    title: 'Reading & Academic Inference B2 (🔊 Audio)',
    subtitle: 'Deducción por contexto, conectores y vocabulario B2',
    prerequisiteTopicId: 'tema-eng-b2-reported',
    unlockThresholdPct: 70,
    microLessonSummary: 'Aprende a deducir palabras nuevas (worthwhile, outgoing, enhance) usando pistas de contraste (Although, Unlike, yet) y causa-efecto (Consequently).',
    goldenRule: 'Lee conectores primero: Unlike/Although = opuesto · Consequently = efecto.',
    mashalAnalogy: 'Los conectores son las señales de tránsito del texto: te dicen si la idea sigue o da la vuelta.',
    workedExample: '"Unlike his outgoing sister, Daniel prefers quiet afternoons" → outgoing = sociable.',
    topTrapWarning: 'Elegir opciones con datos inventados que el texto nunca menciona.',
    generator: { engine: 'ENGLISH', templateId: 'ENG_B2_READING_INFERENCE' }
  },

  // ---- HEBREO CAMPAMENTO 1: ALEF-BET Y LETRAS SOFIT ----
  {
    id: 'tema-heb-alefbet',
    campId: 'camp-heb-alefbet',
    order: 1,
    title: 'El Alef-Bet: Leer de Derecha a Izquierda (🔊)',
    subtitle: 'Letras esenciales: Alef (א), Shin (שׁ), Lamed (ל)',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'El hebreo tiene 22 consonantes y se lee siempre de DERECHA a IZQUIERDA. Alef (א) y Ayin (ע) son silenciosas y adoptan la vocal que llevan.',
    goldenRule: 'Lectura → de derecha a izquierda | שׁ (punto derecha = Sh) · שׂ (punto izquierda = S).',
    mashalAnalogy: 'Leer hebreo es abrir el libro al revés: empiezas por la derecha igual que el punto de Shin (שׁ).',
    workedExample: 'א (Alef = silenciosa) · שׁ (Shin = Sh) · ל (Lamed = L, la letra más alta del renglón).',
    topTrapWarning: 'Confundir el punto de שׁ (derecha = Sh) con שׂ (izquierda = S).',
    generator: { engine: 'HEBREW', templateId: 'HEB_ALEFBET_LETRAS' }
  },
  {
    id: 'tema-heb-sofit',
    campId: 'camp-heb-alefbet',
    order: 2,
    title: 'Las 5 Letras Sofit y Trampas Visuales (🔊)',
    subtitle: 'Formas finales (ך ם ן ף ץ) y pares parecidos (ב/כ, ה/ח)',
    prerequisiteTopicId: 'tema-heb-alefbet',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cinco letras cambian de forma cuando cierran una palabra (Sofit): כ→ך, מ→ם, נ→ן, פ→ף, צ→ץ.',
    goldenRule: 'Talón derecho = Bet (ב) · Curva = Kaf (כ) | Abierta arriba = He (ה) · Cerrada = Jet (ח).',
    mashalAnalogy: 'Las letras Sofit son como ponerse saco largo para despedir la palabra al final.',
    workedExample: 'En שָׁלוֹם (Shalom), la última letra a la izquierda es ם (Mem Sofit, cuadrada), distinta de ס (Samej, redonda).',
    topTrapWarning: 'Confundir ם (Mem Sofit = M, cuadrada) con ס (Samej = S, redonda) o ה (abierta) con ח (cerrada).',
    generator: { engine: 'HEBREW', templateId: 'HEB_SOFIT_Y_TRAMPAS' }
  },

  {
    id: 'tema-heb-begadkefat',
    campId: 'camp-heb-alefbet',
    order: 3,
    title: 'Letras Begadkefat y Punto Dagesh (🔊)',
    subtitle: 'Cuándo una letra suena fuerte (B/K/P) o suave (V/J/F)',
    prerequisiteTopicId: 'tema-heb-sofit',
    unlockThresholdPct: 70,
    microLessonSummary: 'Las letras ב (Bet), כ (Kaf) y פ (Pe) cambian de sonido según lleven o no el puntito Dagesh en su barriga.',
    goldenRule: 'Con Dagesh: בּ = B · כּ = K · פּ = P | Sin Dagesh: ב = V · כ = J · פ = F.',
    mashalAnalogy: 'El punto Dagesh es como una vitamina que le da fuerza a la consonante.',
    workedExample: 'בּ (Bet fuerte) vs. ב (Vet suave) · כּ (Kaf = K) vs. כ (Jaf = J).',
    topTrapWarning: 'Confundir el Dagesh (adentro) con la vocal Jolam (arriba).',
    generator: { engine: 'HEBREW', templateId: 'HEB_BEGADKEFAT_DAGESH' }
  },
  {
    id: 'tema-heb-letras-1-7',
    campId: 'camp-heb-alefbet',
    order: 4,
    title: 'Letra por Letra (1–7): א ב ג ד ה ו ז (🔊)',
    subtitle: 'De Alef (1) a Zayin (7): sonido, trazo, Gematria y raíz bíblica',
    prerequisiteTopicId: 'tema-heb-begadkefat',
    unlockThresholdPct: 70,
    microLessonSummary: 'Domina las primeras 7 letras del Alef-Bet bíblico: א (1, muda), ב (2, B/V), ג (3, G), ד (4, D), ה (5, H), ו (6, V/O/U) y ז (7, Z).',
    goldenRule: 'א(1) ב(2) ג(3) ד(4) ה(5) ו(6) ז(7) · ד tiene esquina recta, ר es curva.',
    mashalAnalogy: 'Cada letra tiene su propio uniforme y número: conocerlas una por una te abre el Tanaj.',
    workedExample: 'דָּוִד (David) · הַשָּׁמַיִם (HaShamayim) · טוֹב (Tov) · זָכַר (Zajar = recordar).',
    topTrapWarning: 'Confundir ד (Dálet) con ר (Resh) o ה (abierta) con ח (cerrada).',
    generator: { engine: 'HEBREW', templateId: 'HEB_LETRAS_1_7' }
  },
  {
    id: 'tema-heb-letras-8-14',
    campId: 'camp-heb-alefbet',
    order: 5,
    title: 'Letra por Letra (8–14): ח ט י כ ל מ נ (🔊)',
    subtitle: 'De Jet (8) a Nun (50): Yod, Kaf/Sofit, Lamed, Mem y Nun',
    prerequisiteTopicId: 'tema-heb-letras-1-7',
    unlockThresholdPct: 70,
    microLessonSummary: 'Domina el segundo bloque bíblico: ח (8, J), ט (9, T), י (10, Y), כ/ך (20, K/J), ל (30, L), מ/ם (40, M) y נ/ן (50, N).',
    goldenRule: 'י (10) es la más pequeña · ל (30) sube del renglón · מֶלֶךְ (Melej = Rey).',
    mashalAnalogy: 'Yod es la semilla mínima y Lamed es la torre alta que guía la vista en cada línea.',
    workedExample: 'טוֹב (Tov) · יִשְׂרָאֵל (Israel) · לֵב (Lev = corazón) · מֶלֶךְ (Melej = rey).',
    topTrapWarning: 'Confundir ט (T) con מ (M) o י (Yod corta) con ו (Vav larga).',
    generator: { engine: 'HEBREW', templateId: 'HEB_LETRAS_8_14' }
  },
  {
    id: 'tema-heb-letras-15-22',
    campId: 'camp-heb-alefbet',
    order: 6,
    title: 'Letra por Letra (15–22): ס ע פ צ ק ר ש ת (🔊)',
    subtitle: 'De Samej (60) a Tav (400): las 22 letras completas del Tanaj',
    prerequisiteTopicId: 'tema-heb-letras-8-14',
    unlockThresholdPct: 70,
    microLessonSummary: 'Completa las 22 letras del Alef-Bet bíblico: ס (60, S), ע (70, gutural), פ/ף (80, P/F), צ/ץ (90, Tz), ק (100, K), ר (200, R), שׁ/שׂ (300, Sh/S) y ת (400, T).',
    goldenRule: 'אֱמֶת (Emet = Verdad) une 1ª (א), medio (מ) y última (ת).',
    mashalAnalogy: 'Con estas 8 últimas letras completas el teclado completo de la lengua de la Torá.',
    workedExample: 'עוֹלָם (Olam) · צֶדֶק (Tzedek) · קָדוֹשׁ (Kadosh) · שָׁלוֹם (Shalom) · אֱמֶת (Emet).',
    topTrapWarning: 'Confundir ס (Samej, redonda = S) con ם (Mem Sofit, cuadrada = M).',
    generator: { engine: 'HEBREW', templateId: 'HEB_LETRAS_15_22' }
  },

  // ---- HEBREO CAMPAMENTO 2: NIQQUD, SHEVÁ Y LECTURA REAL ----
  {
    id: 'tema-heb-niqqud',
    campId: 'camp-heb-niqqud',
    order: 1,
    title: 'Vocales (Niqqud) y Punto Dagesh (🔊)',
    subtitle: 'A (ָ/ַ), E (ֵ/ֶ), I (ִ), O (ֹ) y sonidos fuertes (בּ/ב)',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Las vocales en hebreo son puntos y rayitas (Niqqud) colocados debajo o arriba de cada consonante. El punto adentro (Dagesh) endurece la letra.',
    goldenRule: 'A = ָ / ַ | E = ֵ / ֶ | I = ִ | O = ֹ · Dagesh: בּ=B / ב=V, כּ=K / כ=J, פּ=P / פ=F.',
    mashalAnalogy: 'Las consonantes son el esqueleto de la palabra y los puntos Niqqud son la música que les da voz.',
    workedExample: 'בַּיִת (Bayit = casa) empieza con בּ (con punto = B) + rayita Pataj (A) = "Ba...".',
    topTrapWarning: 'Confundir el Dagesh (punto adentro que endurece בּ = B) con Jolam (punto arriba que suena O).',
    generator: { engine: 'HEBREW', templateId: 'HEB_NIQQUD_VOCALES' }
  },
  {
    id: 'tema-heb-sheva',
    campId: 'camp-heb-niqqud',
    order: 2,
    title: 'Sílabas Hebreas y el Shevá (אְ) (🔊)',
    subtitle: 'Cuándo los dos puntos verticales suenan "e" o guardan silencio',
    prerequisiteTopicId: 'tema-heb-niqqud',
    unlockThresholdPct: 70,
    microLessonSummary: 'El Shevá son dos puntos verticales debajo de una letra. Al inicio de la palabra suena como una "e" muy corta (Shevá vocal); al cerrar sílaba es mudo (Shevá naj).',
    goldenRule: 'Inicio de palabra → suena "e" corta (בְּרֵאשִׁית = Be-reshit) · Final de sílaba → mudo.',
    mashalAnalogy: 'Es una pausa rápida para respirar entre dos consonantes.',
    workedExample: 'שְׁמַע (She-má = Escucha): la Shin lleva Shevá vocal al inicio.',
    topTrapWarning: 'Confundir el Shevá (2 puntos verticales) con Tzere (2 puntos horizontales = sonido E).',
    generator: { engine: 'HEBREW', templateId: 'HEB_SILABAS_SHEVA' }
  },
  {
    id: 'tema-heb-lectura',
    campId: 'camp-heb-niqqud',
    order: 3,
    title: 'Lectura de Palabras Reales (Shalom, Selah, Emet) (🔊)',
    subtitle: 'Unir consonante + vocal de derecha a izquierda',
    prerequisiteTopicId: 'tema-heb-sheva',
    unlockThresholdPct: 70,
    microLessonSummary: 'Lee en parejas: consonante + su vocal, avanzando siempre de derecha a izquierda.',
    goldenRule: 'שָׁ-לוֹ-ם = Sha-lo-m (Paz) · סֶ-לָ-ה = Se-la-h (Pausa reflexiva) · אֱ-מֶ-ת = E-me-t (Verdad).',
    mashalAnalogy: 'Cada consonante con su vocal es una sílaba completa; al juntar 2 o 3 ya lees hebreo real.',
    workedExample: 'סֶ (Se) + לָ (la) + ה (muda) = סֶלָה (Selah).',
    topTrapWarning: 'Intentar leer de izquierda a derecha por costumbre del español.',
    generator: { engine: 'HEBREW', templateId: 'HEB_LECTURA_PALABRAS' }
  },
  {
    id: 'tema-heb-kamatz-dagesh',
    campId: 'camp-heb-niqqud',
    order: 4,
    title: 'Daat Mikrá: Kamatz Katan (o), Maqqef y Dagesh Jazak (🔊)',
    subtitle: 'Cómo leer el texto masorético sin confundir "A" con "O"',
    prerequisiteTopicId: 'tema-heb-lectura',
    unlockThresholdPct: 70,
    microLessonSummary: 'En ediciones masoréticas como Daat Mikrá, el Kamatz (ָ) en sílaba cerrada átona suena "O" breve (Kamatz Katan: כָּל־ = Kol, חָכְמָה = Jojmá). El Maqqef (־) une palabras.',
    goldenRule: 'Sílaba cerrada átona con ָ → suena "O" (Kol, Jojmá) · Maqqef (־) une el acento.',
    mashalAnalogy: 'El Maqqef es un puente que quita el acento a la palabra corta y transforma su "A" en "O".',
    workedExample: 'כָּל־הָאָרֶץ (Kol-HaAretz) · חָכְמָה (Jojmá) · הַשָּׁמַיִם (Dagesh Jazak en שּׁ).',
    topTrapWarning: 'Leer כָּל־ como "Kal" en lugar de "Kol" o חָכְמָה como "Jajmá".',
    generator: { engine: 'HEBREW', templateId: 'HEB_KAMATZ_KATAN_MAQQEF' }
  },

  // ---- HEBREO CAMPAMENTO 3: VOCABULARIO, PREFIJOS Y PLURALES ----
  {
    id: 'tema-heb-vocab',
    campId: 'camp-heb-vocab',
    order: 1,
    title: 'Vocabulario Bíblico y Hebreo Moderno (🔊)',
    subtitle: 'Boker Tov, Todá Rabá, Bereshit y Ruaj',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'El Hebreo Moderno reutiliza las mismas raíces del Hebreo Bíblico: בֹּקֶר (mañana) + טוֹב (bueno) = "Buenos días".',
    goldenRule: 'Boker Tov (Buenos días) · Todá Rabá (Muchas gracias) · Bereshit (En el principio) · Ruaj (Espíritu/Viento).',
    mashalAnalogy: 'El Hebreo Moderno es un árbol vivo que florece desde las mismas raíces bíblicas de hace 3.000 años.',
    workedExample: 'בֹּקֶר טוֹב (Boker Tov): en hebreo el adjetivo "bueno" (Tov) siempre va DESPUÉS del sustantivo.',
    topTrapWarning: 'Invertir el orden de sustantivo + adjetivo o confundir Todá (gracias) con Bevakashá (por favor).',
    generator: { engine: 'HEBREW', templateId: 'HEB_VOCAB_MODERNO_BIBLICO' }
  },
  {
    id: 'tema-heb-prefijos',
    campId: 'camp-heb-vocab',
    order: 2,
    title: 'Los 4 Prefijos Inseparables (הַ / וְ / בְּ / לְ) (🔊)',
    subtitle: 'Cómo decir "el/la", "y", "en" y "para" en 1 letra',
    prerequisiteTopicId: 'tema-heb-vocab',
    unlockThresholdPct: 70,
    microLessonSummary: 'En hebreo (bíblico y moderno), palabras cortas como "el", "y", "en" y "a/para" se pegan directamente al inicio de la palabra.',
    goldenRule: 'הַ־ (el/la) · וְ־ (y) · בְּ־ (en) · לְ־ (a/para).',
    mashalAnalogy: 'Son vagones delanteros que se enganchan directo a cualquier sustantivo.',
    workedExample: 'סֵפֶר (sefer = libro) → הַסֵּפֶר (hasefer = el libro) · בַּיִת (casa) → בְּבַיִת (en una casa).',
    topTrapWarning: 'Buscar el artículo "el" como palabra separada cuando en hebreo siempre va pegado (הַ־).',
    generator: { engine: 'HEBREW', templateId: 'HEB_PREFIJOS_INSEPARABLES' }
  },
  {
    id: 'tema-heb-plurales',
    campId: 'camp-heb-vocab',
    order: 3,
    title: 'Género y Plurales (-im / -ot) (🔊)',
    subtitle: 'Cómo pasar palabras al plural en hebreo',
    prerequisiteTopicId: 'tema-heb-prefijos',
    unlockThresholdPct: 70,
    microLessonSummary: 'En hebreo el plural masculino suele terminar en -im (־ִים) y el plural femenino en -ot (־וֹת).',
    goldenRule: 'Masculino plural = -im (־ִים) · Femenino plural = -ot (־וֹת).',
    mashalAnalogy: 'En vez de agregar una sola "-s" como en español, el hebreo pone "-im" para ellos y "-ot" para ellas.',
    workedExample: 'סֵפֶר (libro) → סְפָרִים (sefarim = libros) · תּוֹרָה (Torá) → תּוֹרוֹת (torot).',
    topTrapWarning: 'Asumir que todo plural lleva "-im" (algunas palabras son excepciones clásicas como אָבוֹת = padres).',
    generator: { engine: 'HEBREW', templateId: 'HEB_GENERO_PLURALES' }
  },

  // ---- HEBREO CAMPAMENTO 4: RAÍCES (SHORESH), NÚMEROS Y BERAJOT ----
  {
    id: 'tema-heb-shoresh',
    campId: 'camp-heb-raices',
    order: 1,
    title: 'Raíces de 3 Letras (Shoresh) (🔊)',
    subtitle: 'El código secreto para multiplicar tu vocabulario',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Casi todas las palabras hebreas nacen de una raíz (Shoresh) de 3 consonantes. Si reconoces la raíz, entiendes toda la familia de palabras.',
    goldenRule: 'ש-ל-ם = paz/completitud · כ-ת-ב = escribir · מ-ל-ך = reinar.',
    mashalAnalogy: 'El Shoresh es una semilla: de 3 letritas crece un árbol lleno de palabras parientes.',
    workedExample: 'De ש-ל-ם salen שָׁלוֹם (Shalom = paz), שָׁלֵם (Shalem = completo) y יְרוּשָׁלַיִם (Jerusalén).',
    topTrapWarning: 'Ignorar las 3 consonantes centrales al ver una palabra con prefijos o vocales distintas.',
    generator: { engine: 'HEBREW', templateId: 'HEB_SHORESH_RAICES' }
  },
  {
    id: 'tema-heb-numeros',
    campId: 'camp-heb-raices',
    order: 2,
    title: 'Números (1–10) y Saludos Cotidianos (🔊)',
    subtitle: 'Contar en hebreo y recordar el Shemá',
    prerequisiteTopicId: 'tema-heb-shoresh',
    unlockThresholdPct: 70,
    microLessonSummary: 'Aprende los primeros números del hebreo y conéctalos con el Shemá (Adonai Ejad = Uno).',
    goldenRule: '1 Ejad · 2 Shnayim · 3 Shalosh · 4 Arba · 5 Jamesh.',
    mashalAnalogy: 'En el Shemá repetimos "Ejad" (אֶחָד) cada día: ¡el número 1 más famoso de la Biblia!',
    workedExample: 'שָׁלוֹם = hola/paz · תּוֹדָה = gracias · סְלִיחָה (Slijá) = disculpa.',
    topTrapWarning: 'Confundir Ejad (1) con Ajar (otro).',
    generator: { engine: 'HEBREW', templateId: 'HEB_NUMEROS_SALUDOS' }
  },
  {
    id: 'tema-heb-bendiciones',
    campId: 'camp-heb-raices',
    order: 3,
    title: 'Berajot (Bendiciones) y Frases de la Torá (🔊)',
    subtitle: 'Shabat Shalom, Jazak Ve’ematz y Baruj HaShem',
    prerequisiteTopicId: 'tema-heb-numeros',
    unlockThresholdPct: 70,
    microLessonSummary: 'Las berajot (bendiciones) comienzan con "Baruj Atá Adonai" (Bendito eres Tú, Señor) y nos enseñan a agradecer con gozo cada día.',
    goldenRule: 'Baruj HaShem (Bendito sea el Nombre) · Jazak Ve’ematz (¡Esfuérzate y sé valiente!).',
    mashalAnalogy: 'Las bendiciones son el "gracias" cantado de la familia mesiánica al empezar y terminar cada día.',
    workedExample: 'שַׁבָּת שָׁלוֹם (Shabat Shalom) · חֲזַק וֶאֱמָץ (Jazak Ve’ematz, Josué 1:9).',
    topTrapWarning: 'Pronunciar la "J" en Jazak suavemente: en hebreo suena fuerte como la "j" de "joya".',
    generator: { engine: 'HEBREW', templateId: 'HEB_BERAJOT_TORA' }
  },

  // ---- HEBREO CAMPAMENTO 5: HEBREO BÍBLICO I (VAV CONVERSIVO, SMIJUT Y TIEMPOS) ----
  {
    id: 'tema-heb-bib-vav-hipuj',
    campId: 'camp-heb-biblico-tiempos',
    order: 1,
    title: 'Vav HaHipuj: וַיֹּאמֶר y וְהָיָה en la Narrativa Bíblica (🔊)',
    subtitle: 'El secreto del "Vav conversivo" que invierte el tiempo verbal',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'En hebreo bíblico, וַ + Imperfecto (וַיֹּאמֶר = "Y dijo") narra pasado continuo, mientras וְ + Perfecto (וְאָהַבְתָּ = "Y amarás") expresa futuro o mandato.',
    goldenRule: 'וַיֹּאמֶר = Y dijo · וַיַּרְא = Y vio · וַיְהִי = Y fue · וְהָיָה = Y sucederá.',
    mashalAnalogy: 'El Vav HaHipuj es una máquina del tiempo narrativa exclusiva del hebreo bíblico.',
    workedExample: 'Génesis 1:3: וַיֹּאמֶר אֱלֹהִים (Y dijo Dios) · Deut. 6:5: וְאָהַבְתָּ (Y amarás).',
    topTrapWarning: 'Traducir וַיֹּאמֶר en futuro ("y dirá") cuando significa pasado ("y dijo").',
    generator: { engine: 'HEBREW', templateId: 'HEB_BIB_VAV_HIPUJ' }
  },
  {
    id: 'tema-heb-bib-sufijos',
    campId: 'camp-heb-biblico-tiempos',
    order: 2,
    title: 'Sufijos Posesivos: שְׁמוֹ, רֹעִי, עַמְּךָ, אֱלֹהֵינוּ (🔊)',
    subtitle: 'Cómo decir "mi, tu, su, nuestro" pegados al final del sustantivo',
    prerequisiteTopicId: 'tema-heb-bib-vav-hipuj',
    unlockThresholdPct: 70,
    microLessonSummary: 'El hebreo bíblico expresa posesión pegando sufijos al sustantivo: יִ- (-i = mi), ךָ- (-já = tu), וֹ- (-ó = su de él), נוּ- (-nu = nuestro).',
    goldenRule: 'רֹעִי (mi pastor) · עַמְּךָ (tu pueblo) · שְׁמוֹ (su nombre) · אֱלֹהֵינוּ (nuestro Dios).',
    mashalAnalogy: 'Los sufijos posesivos son mochilas pequeñas al final de la palabra que dicen de quién es.',
    workedExample: 'Salmo 23:1: ה׳ רֹעִי (El Señor es mi pastor) · שְׁמוֹ (su nombre).',
    topTrapWarning: 'Confundir el sufijo posesivo יִ- ("mi") con el plural ים- ("-im").',
    generator: { engine: 'HEBREW', templateId: 'HEB_BIB_SUFIJOS_POSESIVOS' }
  },
  {
    id: 'tema-heb-bib-smijut',
    campId: 'camp-heb-biblico-tiempos',
    order: 3,
    title: 'Estado Constructo (Smijut): בֵּית אֵל, בֵּית לֶחֶם, תּוֹרַת ה׳ (🔊)',
    subtitle: 'Cómo expresar "X de Y" acortando el primer sustantivo',
    prerequisiteTopicId: 'tema-heb-bib-sufijos',
    unlockThresholdPct: 70,
    microLessonSummary: 'En el Smijut, dos sustantivos seguidos significan "A de B": el primero acorta su vocal (בַּיִת→בֵּית, תּוֹרָה→תּוֹרַת) y el artículo הַ va solo en el segundo.',
    goldenRule: 'בֵּית לֶחֶם (Casa del pan) · תּוֹרַת ה׳ (Torá del Señor) · הַ solo en el 2° término.',
    mashalAnalogy: 'El primer sustantivo se inclina y acorta para apoyarse en el segundo.',
    workedExample: 'בֶּן־הַמֶּלֶךְ (el hijo del rey): הַ va solo en הַמֶּלֶךְ.',
    topTrapWarning: 'Poner el artículo הַ en la primera palabra del Smijut.',
    generator: { engine: 'HEBREW', templateId: 'HEB_BIB_SMIJUT' }
  },
  {
    id: 'tema-heb-bib-perfecto-imperfecto',
    campId: 'camp-heb-biblico-tiempos',
    order: 4,
    title: 'Tiempos Bíblicos: Qatal (Pasado) vs. Yiqtol (Futuro) (🔊)',
    subtitle: 'Sufijos de Qatal (-תי, -תָּ, -נוּ) y prefijos Eitan (א י ת נ)',
    prerequisiteTopicId: 'tema-heb-bib-smijut',
    unlockThresholdPct: 70,
    microLessonSummary: 'Qatal marca acción completa (pasado) mediante sufijos al final (שָׁמַרְתִּי = yo guardé). Yiqtol marca acción incompleta (futuro) con prefijos א-י-ת-נ al inicio (אֶשְׁמֹר, יִשְׁמֹר).',
    goldenRule: 'Qatal (sufijos) = pasado/completo · Yiqtol (prefijos איתן) = futuro/incompleto.',
    mashalAnalogy: 'Qatal mira hacia atrás (sufijo atrás); Yiqtol mira hacia adelante (prefijo adelante).',
    workedExample: 'בָּרָא (creó, Qatal) · יִשְׁמֹר (guardará, Yiqtol) · אֶקְרָא (clamaré, 1ª pers.).',
    topTrapWarning: 'Confundir el prefijo א (yo) con י (él) o נ (nosotros).',
    generator: { engine: 'HEBREW', templateId: 'HEB_BIB_QATAL_YIQTOL' }
  },

  // ---- HEBREO CAMPAMENTO 6: LOS 7 BINYANIM DEL VERBO BÍBLICO ----
  {
    id: 'tema-heb-binyan-qal-nifal',
    campId: 'camp-heb-binyanim',
    order: 1,
    title: 'Binyanim Simples: Pa’al (Qal) Activo vs. Nif’al Pasivo (🔊)',
    subtitle: 'כָּתַב (escribió) vs. נִכְתַּב (fue escrito) y נִבְרְאוּ (fueron creados)',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Los 7 Binyanim son patrones verbales sobre la misma raíz de 3 letras. Pa’al (Qal) es activo simple; Nif’al (con prefijo נִ-) es su pasivo simple.',
    goldenRule: 'Pa’al (Qal) = activo simple (בָּרָא creó) · Nif’al (נִ-) = pasivo simple (נִבְרְאוּ fueron creados).',
    mashalAnalogy: 'La raíz es la familia y cada Binyan es un edificio distinto donde vive el verbo.',
    workedExample: 'כָּתַב (escribió) → נִכְתַּב (fue escrito) · שָׁמַע (oyó) → נִשְׁמַע (fue oído).',
    topTrapWarning: 'Confundir el prefijo נִ- de Nif’al con el prefijo נִ- de 1ª plural futuro.',
    generator: { engine: 'HEBREW', templateId: 'HEB_BINYAN_QAL_NIFAL' }
  },
  {
    id: 'tema-heb-binyan-piel-hifil',
    campId: 'camp-heb-binyanim',
    order: 2,
    title: 'Binyanim Intensivo y Causativo: Pi’el vs. Hif’il (🔊)',
    subtitle: 'דִּבֶּר (habló), לִמֵּד (enseñó) y הִבְדִּיל (hizo separación)',
    prerequisiteTopicId: 'tema-heb-binyan-qal-nifal',
    unlockThresholdPct: 70,
    microLessonSummary: 'Pi’el (patrón i-e + Dagesh medio: דִּבֶּר, לִמֵּד) expresa acción intensiva/transitiva. Hif’il (הִ--ִי-: הִבְדִּיל, הִזְכִּיר) expresa acción causativa ("hacer que...").',
    goldenRule: 'Pi’el = i-e + Dagesh medio (לִמֵּד enseñó) · Hif’il = הִ--ִי- causativo (הִבְדִּיל separó).',
    mashalAnalogy: 'En Qal aprendes (לָמַד); en Pi’el enseñas (לִמֵּד); en Hif’il haces que otros recuerden (הִזְכִּיר).',
    workedExample: 'וַיְדַבֵּר (y habló, Pi’el) · הִבְדִּיל (distinguió/separó, Hif’il → Havdalá).',
    topTrapWarning: 'Confundir Hif’il (activo causativo) con Pu’al/Huf’al (pasivos).',
    generator: { engine: 'HEBREW', templateId: 'HEB_BINYAN_PIEL_HIFIL' }
  },
  {
    id: 'tema-heb-binyan-hitpael',
    campId: 'camp-heb-binyanim',
    order: 3,
    title: 'Binyan Reflexivo: Hitpa’el (הִתְפַּעֵל) en el Tanaj (🔊)',
    subtitle: 'הִתְפַּלֵּל (orar), הִתְהַלֵּךְ (andar con Dios) y הִתְקַדֵּשׁ (santificarse)',
    prerequisiteTopicId: 'tema-heb-binyan-piel-hifil',
    unlockThresholdPct: 70,
    microLessonSummary: 'El prefijo הִתְ- (Hit-) identifica al Binyan Hitpa’el, que indica una acción reflexiva sobre uno mismo o continua/recíproca.',
    goldenRule: 'Hitpa’el = prefijo הִתְ- (הִתְפַּלֵּל orar · הִתְהַלֵּךְ andar · הִתְקַדֵּשׁ santificarse).',
    mashalAnalogy: 'Hitpa’el es un espejo: la acción de la raíz vuelve hacia quien la realiza.',
    workedExample: 'Génesis 5:22: וַיִּתְהַלֵּךְ חֲנוֹךְ אֶת־הָאֱלֹהִים (y caminó Enoc con Dios).',
    topTrapWarning: 'Confundir Pi’el (santificar algo: קִדֵּשׁ) con Hitpa’el (santificarse a sí mismo: הִתְקַדֵּשׁ).',
    generator: { engine: 'HEBREW', templateId: 'HEB_BINYAN_HITPAEL' }
  },

  // ---- HEBREO CAMPAMENTO 7: LECTURA DAAT MIKRÁ (TEAMIM, PARALELISMO Y TANAJ) ----
  {
    id: 'tema-heb-dm-teamim',
    campId: 'camp-heb-daat-mikra',
    order: 1,
    title: 'Teamim (Acentos Masoréticos): Etnajtá y Sof Pasuk (🔊)',
    subtitle: 'Sílaba tónica, sintaxis y melodía según Daat Mikrá',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Como enseña Daat Mikrá, los Teamim cumplen 3 funciones: marcan la sílaba tónica, dividen la sintaxis del versículo (Etnajtá ֑ al centro, Sof Pasuk ׃ al final) y guían la melodía.',
    goldenRule: 'Etnajtá (֑) = divisor central del versículo · Sof Pasuk (׃) = fin del versículo.',
    mashalAnalogy: 'Los Teamim son los signos de puntuación y partitura musical que protegen el sentido exacto del versículo.',
    workedExample: 'En Génesis 1:1, Etnajtá bajo אֱלֹהִ֑ים separa "En el principio creó Dios" de "los cielos y la tierra".',
    topTrapWarning: 'Creer que el Sefer Torá ritual lleva Teamim (solo los llevan los libros impresos/Tanaj masorético).',
    generator: { engine: 'HEBREW', templateId: 'HEB_DM_TEAMIM' }
  },
  {
    id: 'tema-heb-dm-paralelismo',
    campId: 'camp-heb-daat-mikra',
    order: 2,
    title: 'Daat Mikrá: Paralelismo Poético en Tehilim y Mishlei (🔊)',
    subtitle: 'Paralelismo sinónimo (Salmo 19 / 119) y antitético (Proverbios)',
    prerequisiteTopicId: 'tema-heb-dm-teamim',
    unlockThresholdPct: 70,
    microLessonSummary: 'La poesía bíblica rima con ideas: en el paralelismo sinónimo la segunda línea amplifica la primera (Salmo 19:2, 119:105); en el antitético la contrasta (Proverbios 10:1).',
    goldenRule: 'Paralelismo Sinónimo (refuerza A // B) · Antitético (contrasta A vs. B).',
    mashalAnalogy: 'Cada versículo poético del Tanaj es un espejo de dos mitades que se iluminan entre sí.',
    workedExample: 'נֵר־לְרַגְלִי דְבָרֶךָ // וְאוֹר לִנְתִיבָתִי (Lámpara // Luz; pie // senda).',
    topTrapWarning: 'Leer la segunda mitad de un salmo como si hablara de un tema totalmente desconectado.',
    generator: { engine: 'HEBREW', templateId: 'HEB_DM_PARALELISMO' }
  },
  {
    id: 'tema-heb-dm-semantica',
    campId: 'camp-heb-daat-mikra',
    order: 3,
    title: 'Semántica Bíblica Daat Mikrá: Jésed, Emet, Tzedek, Berit (🔊)',
    subtitle: 'El sentido profundo de los términos clave de pacto y ética',
    prerequisiteTopicId: 'tema-heb-dm-paralelismo',
    unlockThresholdPct: 70,
    microLessonSummary: 'Daat Mikrá analiza pares teológicos clave: חֶסֶד וֶאֱמֶת (amor leal de pacto y fidelidad), מִשְׁפָּט וּצְדָקָה (justicia y rectitud solidaria), קָדוֹשׁ (apartado/consagrado) y בְּרִית (pacto).',
    goldenRule: 'Jésed (bondad leal) + Emet (fidelidad) · Mishpat (justicia) + Tzedaká (rectitud) · Berit (pacto).',
    mashalAnalogy: 'Traducir Jésed solo como "favor" es ver en blanco y negro lo que el hebreo pinta a todo color.',
    workedExample: 'Éxodo 34:6: רַב־חֶסֶד וֶאֱמֶת · Génesis 18:19: צְדָקָה וּמִשְׁפָּט.',
    topTrapWarning: 'Reducir Kadosh o Jésed a sinónimos superficiales del español moderno.',
    generator: { engine: 'HEBREW', templateId: 'HEB_DM_SEMANTICA' }
  },
  {
    id: 'tema-heb-dm-lectura-tanaj',
    campId: 'camp-heb-daat-mikra',
    order: 4,
    title: 'Lectura Guiada del Tanaj: Bereshit 1:1, Shemá y Tehilim (🔊)',
    subtitle: 'Integra letras, Niqqud, Vav conversivo, sufijos y Teamim en versículos reales',
    prerequisiteTopicId: 'tema-heb-dm-semantica',
    unlockThresholdPct: 70,
    microLessonSummary: 'Aplica todo lo aprendido leyendo versículos completos del Tanaj: Génesis 1:1 (אֵת marcador de objeto), Deuteronomio 6:4 (שְׁמַע imperativo), Salmo 23:1 (לֹא אֶחְסָר) y Salmo 121:1.',
    goldenRule: 'אֵת = objeto directo · שְׁמַע = ¡Escucha! · לֹא אֶחְסָר = Nada me faltará.',
    mashalAnalogy: 'Es el momento de leer directamente en la fuente original sin depender solo de traducciones.',
    workedExample: 'בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ · ה׳ רֹעִי לֹא אֶחְסָר.',
    topTrapWarning: 'Traducir la partícula gramatical אֵת como "y" o confundir לֹא אֶחְסָר con לֹא אִירָא.',
    generator: { engine: 'HEBREW', templateId: 'HEB_DM_LECTURA_TANAJ' }
  }
];

const BOOK_TO_CAMP_ID: Record<TorahBookId, string> = {
  bereshit: 'camp-parasha-bereshit',
  shemot: 'camp-parasha-shemot',
  vayikra: 'camp-parasha-vayikra',
  bamidbar: 'camp-parasha-bamidbar',
  devarim: 'camp-parasha-devarim'
};

// Generar automáticamente los 54 nodos secuenciales de la Escuela de Parashá
const PARASHA_54_TOPIC_NODES: ReadonlyArray<CampTopicDefinition> = (() => {
  const nodes: CampTopicDefinition[] = [];
  const books: ReadonlyArray<TorahBookId> = ['bereshit', 'shemot', 'vayikra', 'bamidbar', 'devarim'];
  for (const book of books) {
    const bookParashot = ALL_54_PARASHOT.filter(p => p.bookId === book);
    bookParashot.forEach((p, idx) => {
      nodes.push({
        id: p.id,
        campId: BOOK_TO_CAMP_ID[book],
        order: idx + 1,
        title: `Parashá #${p.number}: ${p.nameEs} (${p.nameHe})`,
        subtitle: `"${p.meaningEs}" • ${p.torahRef}`,
        // Todas las 54 Parashot y sus 378 Aliyot permanecen abiertas siempre para estudio libre semanal
        prerequisiteTopicId: null,
        unlockThresholdPct: 70,
        microLessonSummary: p.centralTheme,
        goldenRule: `Torá: ${p.torahRef} · Haftará: ${p.haftaraRef} · Brit Hadashá: ${p.britHadashaRef}`,
        mashalAnalogy: p.messianicConnection,
        parashaMeta: p,
        generator: { engine: 'PARASHA', parashaId: p.id }
      });
    });
  }
  return nodes;
})();

const ALL_CAMP_TOPICS: ReadonlyArray<CampTopicDefinition> = [
  ...CAMP_TOPICS_CATALOG,
  ...PARASHA_54_TOPIC_NODES
];

const PROGRESS_STORAGE_KEY = 'selah_camps_topic_progress_v1';
const ACTIVE_CAMP_STORAGE_KEY = 'selah_active_camp_id_v1';
const memoryTopicProgress = new Map<string, Record<string, SequentialTopicProgress>>();

export class CampsCurriculumService {
  public static getSchools(): ReadonlyArray<CampSchoolInfo> {
    if (SHOW_PARASHA_SCHOOL) return CAMP_SCHOOLS;
    return CAMP_SCHOOLS.filter(s => s.id !== 'ESC_PARASHA');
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
    const lessonDefs = ALL_CAMP_TOPICS.filter(t => t.campId === campId).sort(
      (a, b) => a.order - b.order
    );
    const labBlueprints = getGameLabBlueprintsForCamp(campId);

    // Intercalar nodos GAME_LAB después del orden de lección indicado sin alterar IDs existentes
    const mergedDefs: CampTopicDefinition[] = [];
    lessonDefs.forEach(lesson => {
      mergedDefs.push({ ...lesson, nodeKind: 'LESSON' });
      const matchingLabs = labBlueprints.filter(b => b.insertAfterLessonOrder === lesson.order);
      matchingLabs.forEach(lab => {
        mergedDefs.push({
          id: lab.id,
          campId: lab.campId,
          order: lesson.order,
          title: lab.title,
          subtitle: lab.subtitle,
          prerequisiteTopicId: lesson.id,
          unlockThresholdPct: 70,
          microLessonSummary: lab.config.goalPrompt,
          goldenRule: lab.config.goalPrompt,
          mashalAnalogy: lab.subtitle,
          nodeKind: 'GAME_LAB',
          gameLabConfig: lab.config,
          generator: lesson.generator
        });
      });
    });

    // Renumerar orden secuencial limpio (1, 2, 3...) y encadenar prerrequisitos
    const normalizedDefs: CampTopicDefinition[] = mergedDefs.map((def, idx) => ({
      ...def,
      order: idx + 1,
      prerequisiteTopicId: idx === 0 ? null : mergedDefs[idx - 1].id
    }));

    const progressMap = this.getProgressMap();

    return normalizedDefs.map(def => {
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
    const targetCount = Math.max(1, count);
    const unique: CampPracticeQuestion[] = [];
    const seenPrompts = new Set<string>();
    const maxAttempts = targetCount > 5 ? 4 : 3;

    for (let attempt = 0; attempt < maxAttempts && unique.length < targetCount; attempt++) {
      const askCount = Math.min(40, Math.max(targetCount, (targetCount - unique.length) * 2));
      const rawBatch = this.generateRawPracticeBatch(topic, askCount);
      for (const q of rawBatch) {
        const norm = q.questionLatex.trim();
        if (!seenPrompts.has(norm)) {
          seenPrompts.add(norm);
          unique.push(q);
          if (unique.length >= targetCount) break;
        }
      }
    }

    if (unique.length < targetCount) {
      const fallback = this.generateRawPracticeBatch(topic, targetCount - unique.length);
      for (const q of fallback) {
        unique.push(q);
        if (unique.length >= targetCount) break;
      }
    }

    return unique;
  }

  private static generateRawPracticeBatch(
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
    if (gen.engine === 'MATH_APPLIED') {
      return MathAppliedCampGeneratorService.generateBatch({
        templateIds: [gen.templateId],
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
    if (gen.engine === 'LANGUAGE') {
      return LanguageLevelingGeneratorService.generateBatch({
        subjectId: 'leng',
        templateIds: [gen.templateId],
        count
      }).map(q => ({
        id: q.id,
        questionLatex: q.questionLatex,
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
    if (gen.engine === 'ENGLISH') {
      return EnglishLevelingGeneratorService.generateBatch({
        subjectId: 'eng',
        templateIds: [gen.templateId],
        count
      }).map(q => ({
        id: q.id,
        questionLatex: q.questionLatex,
        audioTextEn: q.audioTextEn,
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
    if (gen.engine === 'HEBREW') {
      return HebrewLevelingGeneratorService.generateBatch({
        subjectId: 'heb',
        templateIds: [gen.templateId],
        count
      }).map(q => ({
        id: q.id,
        questionLatex: q.questionLatex,
        audioTextHe: q.audioTextHe,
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
    if (gen.engine === 'PARASHA') {
      return ParashaLevelingGeneratorService.generateQuestionsForParasha(gen.parashaId, count).map(q => ({
        id: q.id,
        questionLatex: q.questionLatex,
        audioTextHe: q.audioTextHe,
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

  /**
   * Genera 5 preguntas específicas para una Aliyá (1..7) de una Parashá dada.
   */
  public static generateAliyaPracticeQuestions(
    parashaId: string,
    aliyaNumber: number,
    count: number = 5
  ): ReadonlyArray<CampPracticeQuestion> {
    return ParashaLevelingGeneratorService.generateQuestionsForAliya(parashaId, aliyaNumber, count).map(q => ({
      id: q.id,
      questionLatex: q.questionLatex,
      audioTextHe: q.audioTextHe,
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
