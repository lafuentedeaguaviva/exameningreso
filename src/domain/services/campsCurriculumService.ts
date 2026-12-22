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
    description: 'Sumas con llevadas, restas con préstamo y ceros (500−168) y problemas de compras.',
    suggestedGrade: '3° a 6° Prim.',
    durationWeeks: 2,
    isSequential: true,
    icon: 'PlusCircle',
    colorHex: '#FB923C',
    visualOrder: 5
  },
  {
    id: 'camp-mat-mult-div',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_basicas',
    name: '2. Multiplicación y División',
    description: 'Tablas, multiplicación ágil, división exacta y con residuo, y problemas de 4 operaciones.',
    suggestedGrade: '4° Prim. a 1° Sec.',
    durationWeeks: 2,
    isSequential: true,
    icon: 'Divide',
    colorHex: '#F97316',
    visualOrder: 8
  },
  {
    id: 'camp-mat-fracciones',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_aritmetica',
    name: '3. Fracciones desde Cero',
    description: 'Fracciones equivalentes y simplificación, suma/resta (mariposa), multiplicación y división.',
    suggestedGrade: '5° Prim. a 2° Sec.',
    durationWeeks: 2,
    isSequential: true,
    icon: 'PieChart',
    colorHex: '#EA580C',
    visualOrder: 11
  },
  {
    id: 'camp-mat-decimales',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_decimales',
    name: '4. Decimales sin Errores',
    description: 'Cuadrículas decimales 10×10, suma/resta alineando la coma, multiplicación y división decimal.',
    suggestedGrade: '6° Prim. a 2° Sec.',
    durationWeeks: 2,
    isSequential: true,
    icon: 'Hash',
    colorHex: '#F59E0B',
    visualOrder: 14
  },
  {
    id: 'camp-mat-porcentajes',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_decimales',
    name: '5. Porcentajes y Vida Real',
    description: 'Conversión Fracción ↔ Decimal ↔ %, cálculo mental de porcentajes, descuentos e IVA.',
    suggestedGrade: '6° Prim. a 3° Sec.',
    durationWeeks: 2,
    isSequential: true,
    icon: 'Percent',
    colorHex: '#D97706',
    visualOrder: 17
  },
  {
    id: 'camp-mat-unidades',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_unidades',
    name: '6. Sistemas de Unidades',
    description: 'Escalera métrica (km a mm), masa, litros, tiempo en base 60, áreas/volúmenes y velocidad.',
    suggestedGrade: '1° a 4° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Ruler',
    colorHex: '#EAB308',
    visualOrder: 20
  },
  {
    id: 'camp-mat-regla-tres',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_regla_tres',
    name: '7. Regla de Tres y Proporcionalidad',
    description: 'Razones, regla de tres directa, inversa, compuesta, repartos proporcionales y escalas.',
    suggestedGrade: '1° a 4° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Scale',
    colorHex: '#CA8A04',
    visualOrder: 25
  },
  {
    id: 'camp-mat-aritmetica',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_aritmetica',
    name: '8. Aritmética de Secundaria',
    description: 'Números enteros y ley de signos (+/−), jerarquía PEMDAS, MCM/MCD y notación científica.',
    suggestedGrade: '1° a 2° Sec.',
    durationWeeks: 3,
    isSequential: true,
    icon: 'Calculator',
    colorHex: '#B45309',
    visualOrder: 30
  },
  {
    id: 'camp-mat-algebra',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_algebra',
    name: '9. Álgebra Básica y Polinomios',
    description: 'Términos semejantes, valor numérico de polinomios y leyes de exponentes.',
    suggestedGrade: '2° a 3° Sec.',
    durationWeeks: 2,
    isSequential: true,
    icon: 'Variable',
    colorHex: '#EA580C',
    visualOrder: 35
  },
  {
    id: 'camp-mat-factorizacion',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_algebra',
    name: '10. Factorización y Productos Notables',
    description: 'Binomio al cuadrado, diferencia de cuadrados y factorización de trinomios x² + bx + c.',
    suggestedGrade: '2° a 5° Sec.',
    durationWeeks: 2,
    isSequential: true,
    icon: 'Grid',
    colorHex: '#C2410C',
    visualOrder: 40
  },
  {
    id: 'camp-mat-ecuaciones',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_algebra',
    name: '11. Ecuaciones (1° y 2° Grado)',
    description: 'Ecuaciones lineales en balanza, ecuaciones con fracciones y cuadráticas por fórmula/raíces.',
    suggestedGrade: '2° a 5° Sec.',
    durationWeeks: 2,
    isSequential: true,
    icon: 'Equal',
    colorHex: '#9A3412',
    visualOrder: 45
  },
  {
    id: 'camp-mat-sistemas',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_algebra',
    name: '12. Sistemas de Ecuaciones 2×2',
    description: 'Método de reducción, despeje rápido y problemas reales con dos incógnitas.',
    suggestedGrade: '3° a 5° Sec.',
    durationWeeks: 2,
    isSequential: true,
    icon: 'Layers',
    colorHex: '#7C2D12',
    visualOrder: 50
  },
  {
    id: 'camp-mat-geometria',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_geometria',
    name: '13. Geometría Plana',
    description: 'Áreas y ángulos de triángulos, Teorema de Pitágoras y circunferencia (radio vs. diámetro).',
    suggestedGrade: '3° a 5° Sec.',
    durationWeeks: 2,
    isSequential: true,
    icon: 'Shapes',
    colorHex: '#D97706',
    visualOrder: 55
  },
  {
    id: 'camp-mat-estadistica',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_razonamiento',
    name: '14. Estadística y Probabilidad',
    description: 'Promedio (media), mediana, moda y probabilidad clásica con dados y eventos reales.',
    suggestedGrade: '3° a 6° Sec.',
    durationWeeks: 2,
    isSequential: true,
    icon: 'BarChart3',
    colorHex: '#EAB308',
    visualOrder: 58
  },
  {
    id: 'camp-mat-geo-espacio',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_geometria',
    name: '15. Geometría del Espacio (3D)',
    description: 'Volumen de cubos y prismas, cilindros y cuerpos en punta (conos y pirámides).',
    suggestedGrade: '4° a 6° Sec.',
    durationWeeks: 2,
    isSequential: true,
    icon: 'Box',
    colorHex: '#B45309',
    visualOrder: 60
  },
  {
    id: 'camp-mat-trigonometria',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_trigonometria',
    name: '16. Trigonometría 1: Fundamentos',
    description: 'Grados y radianes (π = 180°), razones SOHCAHTOA y ángulos notables (30°, 45°, 60°).',
    suggestedGrade: '4° a 5° Sec.',
    durationWeeks: 2,
    isSequential: true,
    icon: 'Triangle',
    colorHex: '#92400E',
    visualOrder: 65
  },
  {
    id: 'camp-mat-trig-2',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_trigonometria',
    name: '17. Trigonometría 2: Identidades y Leyes',
    description: 'Identidad pitagórica (sen² + cos² = 1), Ley de Senos y cálculo de alturas con ángulos.',
    suggestedGrade: '5° a 6° Sec.',
    durationWeeks: 2,
    isSequential: true,
    icon: 'Compass',
    colorHex: '#78350F',
    visualOrder: 70
  },
  {
    id: 'camp-mat-funciones-log',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_funciones',
    name: '18. Funciones y Logaritmos',
    description: 'Recta en el plano (y = mx + b), vértice de parábolas y logaritmos básicos (pre-universitario).',
    suggestedGrade: '5° a 6° Sec.',
    durationWeeks: 2,
    isSequential: true,
    icon: 'TrendingUp',
    colorHex: '#CA8A04',
    visualOrder: 75
  },
  {
    id: 'camp-mat-finanzas',
    schoolId: 'ESC_MATEMATICAS',
    subjectId: 'mat_decimales',
    name: '19. Educación Financiera Escolar',
    description: 'Presupuesto y ahorro en Bs., comparar ofertas por precio unitario e interés simple.',
    suggestedGrade: '5° Prim. a 4° Sec.',
    durationWeeks: 2,
    isSequential: true,
    icon: 'Wallet',
    colorHex: '#10B981',
    visualOrder: 80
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
  },

  // ---- ESCUELA DE LENGUAJE Y ORTOGRAFÍA (2 Campamentos detallados) ----
  {
    id: 'camp-leng-ortografia',
    schoolId: 'ESC_LENGUAJE',
    subjectId: 'leng_ortografia',
    name: 'Ortografía y Tildación sin Errores',
    description: 'Agudas, graves, esdrújulas, tilde diacrítica, homófonos trampa (hay/ahí/ay) y reglas B/V/C/S/Z/G/J.',
    suggestedGrade: '1° a 4° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'PenTool',
    colorHex: '#3B82F6',
    visualOrder: 10
  },
  {
    id: 'camp-leng-conectores',
    schoolId: 'ESC_LENGUAJE',
    subjectId: 'leng_razonamiento_verbal',
    name: 'Redacción, Conectores y Razonamiento Verbal',
    description: 'Conectores lógicos de causa/contraste/consecuencia, sinónimos de precisión y analogías verbales.',
    suggestedGrade: '3° a 6° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'MessageSquare',
    colorHex: '#2563EB',
    visualOrder: 20
  },

  // ---- ESCUELA DE IDIOMAS: INGLÉS A1-B1 CON AUDIO 🔊 (3 Campamentos) ----
  {
    id: 'camp-eng-a1',
    schoolId: 'ESC_IDIOMAS',
    subjectId: 'eng_a1',
    name: 'Inglés A1: Desde Cero (con Audio 🔊)',
    description: 'Verb To Be, pronombres, rutinas en Present Simple (do/does) y vocabulario esencial con audio.',
    suggestedGrade: '1° a 3° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Volume2',
    colorHex: '#0EA5E9',
    visualOrder: 10
  },
  {
    id: 'camp-eng-a2',
    schoolId: 'ESC_IDIOMAS',
    subjectId: 'eng_a2',
    name: 'Inglés A2: Pasado y Preposiciones (Audio 🔊)',
    description: 'Verbos irregulares en Past Simple, negaciones con didn\'t y la pirámide de preposiciones in/on/at.',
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
    name: 'Inglés B1: Modales y Listening (Audio 🔊)',
    description: 'Verbos modales (should, must, can), falsos amigos (library vs. bookstore) y escucha activa.',
    suggestedGrade: '5° a 6° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Globe',
    colorHex: '#0369A1',
    visualOrder: 30
  },

  // ---- ESCUELA DE HEBREO Y PARASHÁ CON AUDIO 🔊 (4 Campamentos) ----
  {
    id: 'camp-heb-alefbet',
    schoolId: 'ESC_HEBREO',
    subjectId: 'heb_alefbet',
    name: 'Hebreo 1: Alef-Bet y Letras Sofit (Audio 🔊)',
    description: 'Las 22 letras de derecha a izquierda, las 5 letras finales (Sofit) y trampas visuales (ב/כ, ה/ח).',
    suggestedGrade: '1° a 6° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Sparkles',
    colorHex: '#6366F1',
    visualOrder: 10
  },
  {
    id: 'camp-heb-niqqud',
    schoolId: 'ESC_HEBREO',
    subjectId: 'heb_niqqud',
    name: 'Hebreo 2: Niqqud y Lectura Real (Audio 🔊)',
    description: 'Vocales (Niqqud), Dagesh y lectura de palabras reales: Shalom (שָׁלוֹם), Selah (סֶלָה) y Emet (אֱמֶת).',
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
    name: 'Hebreo 3: Bíblico, Moderno y Prefijos (Audio 🔊)',
    description: 'Saludos modernos (Boker Tov, Todá Rabá), palabras bíblicas (Bereshit, Ruaj) y prefijos הַ/וְ/בְּ/לְ.',
    suggestedGrade: '2° a 6° Sec.',
    durationWeeks: 4,
    isSequential: true,
    icon: 'Volume2',
    colorHex: '#4338CA',
    visualOrder: 30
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
  readonly lifelineHint: string;
}

const CAMP_TOPICS_CATALOG: ReadonlyArray<CampTopicDefinition> = [
  // ---- CAMPAMENTO 1: SUMA Y RESTA ----
  {
    id: 'tema-mat-bas-suma',
    campId: 'camp-mat-basicas',
    order: 1,
    title: 'Sumas con Llevadas (Acarreo)',
    subtitle: 'Suma de 3 cifras alineando unidades, decenas y centenas',
    prerequisiteTopicId: null,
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
    order: 2,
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
    order: 3,
    title: 'Restas con Ceros (Truco Ninja −1)',
    subtitle: 'El truco infalible para restar a 500 o 1000 sin enredos',
    prerequisiteTopicId: 'tema-mat-bas-resta-prestamo',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cuando hay varios ceros seguidos arriba (como 500 o 1000), pedir prestado en cadena enreda. Mejor usa el Truco Ninja: bájale 1 a AMBOS números y resta directo sin prestar.',
    goldenRule: 'Truco de ceros: $500 - 168 = 499 - 167 = 332$ (¡cero préstamos!).',
    mashalAnalogy: 'Si ambos bajan un escalón juntos, la distancia entre los dos sigue siendo exactamente la misma.',
    workedExample: '$600 - 247$: bajamos 1 a ambos → $599 - 246 = 353$.',
    topTrapWarning: 'Bajarle 1 solo al número de arriba (500→499) y olvidar bajarle 1 al de abajo.',
    generator: { engine: 'MATH_APPLIED', templateId: 'BAS_RESTA_PRESTAMO' }
  },
  {
    id: 'tema-mat-bas-suma-resta-prob',
    campId: 'camp-mat-basicas',
    order: 4,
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

  // ---- CAMPAMENTO 10: FACTORIZACIÓN Y PRODUCTOS NOTABLES (5 CASOS CLÁSICOS) ----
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
    id: 'tema-mat-prod-notables',
    campId: 'camp-mat-factorizacion',
    order: 2,
    title: 'Productos Notables (Binomio al Cuadrado)',
    subtitle: 'Expansión rápida de (x + a)² sin olvidar el término central',
    prerequisiteTopicId: 'tema-mat-fac-comun',
    unlockThresholdPct: 70,
    microLessonSummary: 'Elevar un binomio al cuadrado siempre produce 3 términos: el primero al cuadrado, el DOBLE del primero por el segundo, y el segundo al cuadrado.',
    goldenRule: '$(a + b)^2 = a^2 + 2ab + b^2$.',
    mashalAnalogy: 'Imagina un cuadrado dividido en 4 piezas: siempre aparecen 2 rectángulos medianos ($2ab$).',
    workedExample: '$(x + 3)^2 = x^2 + 2(x)(3) + 3^2 = x^2 + 6x + 9$.',
    topTrapWarning: 'Escribir $(x + 3)^2 = x^2 + 9$ olvidando el término central $6x$.',
    generator: { engine: 'MATH_APPLIED', templateId: 'ALG_PRODUCTOS_NOTABLES' }
  },
  {
    id: 'tema-mat-dif-cuadrados',
    campId: 'camp-mat-factorizacion',
    order: 3,
    title: 'Caso IV: Diferencia de Cuadrados (a² − b²)',
    subtitle: 'Factorización relámpago en suma por diferencia',
    prerequisiteTopicId: 'tema-mat-prod-notables',
    unlockThresholdPct: 70,
    microLessonSummary: 'Cuando ves dos cuadrados separados por un signo MENOS, sacas ambas raíces y escribes suma por diferencia.',
    goldenRule: '$a^2 - b^2 = (a + b)(a - b)$.',
    mashalAnalogy: 'Es como abrir un cierre relámpago en dos mitades espejo: una con $+$ y otra con $-$.',
    workedExample: '$x^2 - 25 = (x + 5)(x - 5)$.',
    topTrapWarning: 'Intentar aplicar esta regla a una SUMA de cuadrados ($x^2 + 25$ no se factoriza así en reales).',
    generator: { engine: 'MATH_APPLIED', templateId: 'ALG_FACTOR_COMUN_DIF' }
  },
  {
    id: 'tema-mat-factorizacion',
    campId: 'camp-mat-factorizacion',
    order: 4,
    title: 'Caso VI: Trinomio x² + bx + c',
    subtitle: 'Dos números que sumen b y multipliquen c',
    prerequisiteTopicId: 'tema-mat-dif-cuadrados',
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
    campId: 'camp-mat-factorizacion',
    order: 5,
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

  // ---- CAMPAMENTO 16: TRIGONOMETRÍA 1 (4 LECCIONES) ----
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
    workedExample: '$60^\\circ = 60 \\cdot \\frac{\\pi}{180} = \\frac{\\pi}{3}\\text{ rad}$.',
    topTrapWarning: 'Pensar que $\\pi$ radianes son $360^\\circ$. ¡$360^\\circ$ es $2\\pi$; $\\pi$ es $180^\\circ$!',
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
    workedExample: 'Si $CO = 3$ y $H = 5$, entonces $\\sin\\theta = \\frac{3}{5} = 0.6$.',
    topTrapWarning: 'Intercambiar cateto opuesto con adyacente al cambiar el ángulo de referencia.',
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
    workedExample: 'Truco de raíces para seno: $\\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}$ para $30^\\circ, 45^\\circ, 60^\\circ$.',
    topTrapWarning: 'Confundir $\\sin 30^\\circ = 1/2$ con $\\cos 30^\\circ = \\sqrt{3}/2$.',
    generator: { engine: 'MATH', templateId: 'TRIGONOMETRIA_ANGULOS_NOTABLES' }
  },
  {
    id: 'tema-mat-trig-cuadrantes',
    campId: 'camp-mat-trigonometria',
    order: 4,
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
    id: 'tema-mat-logaritmos',
    campId: 'camp-mat-funciones-log',
    order: 4,
    title: 'Logaritmos Básicos',
    subtitle: 'Definición exponencial inversa (5°–6° Sec.)',
    prerequisiteTopicId: 'tema-mat-fun-parabola',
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
    campId: 'camp-mat-funciones-log',
    order: 5,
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
  },

  // ---- LENGUAJE CAMPAMENTO 1: ORTOGRAFÍA Y TILDACIÓN ----
  {
    id: 'tema-leng-acentuacion',
    campId: 'camp-leng-ortografia',
    order: 1,
    title: 'Agudas, Graves, Esdrújulas e Hiato',
    subtitle: 'Reglas maestras de acentuación en español',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Identifica primero la sílaba con mayor fuerza (tónica) de derecha a izquierda: última = aguda, penúltima = grave, antepenúltima = esdrújula.',
    goldenRule: 'Agudas: tilde en n/s/vocal. Graves: tilde si NO terminan en n/s/vocal. Esdrújulas: SIEMPRE.',
    mashalAnalogy: 'Las reglas de agudas y graves son exactamente espejos opuestos: lo que activa una, apaga la otra.',
    workedExample: 'Palabra "examen": se divide e-xa-men (grave) y termina en "n" → NO lleva tilde. Plural "exámenes" (esdrújula) → SÍ lleva tilde.',
    topTrapWarning: 'Nunca pongas tilde a "examen", "joven" ni a monosílabos como "fue", "fui", "dio", "vio".',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_ACENTUACION_REGLAS' }
  },
  {
    id: 'tema-leng-diacritica',
    campId: 'camp-leng-ortografia',
    order: 2,
    title: 'Tilde Diacrítica (tú/tu, él/el, sí/si)',
    subtitle: 'Diferenciar monosílabos idénticos por función',
    prerequisiteTopicId: 'tema-leng-acentuacion',
    unlockThresholdPct: 70,
    microLessonSummary: 'La tilde diacrítica distingue palabras que se escriben igual pero cumplen funciones gramaticales distintas.',
    goldenRule: 'Pronombres personales (tú, él, mí) y afirmación (sí) llevan tilde; posesivos/artículos (tu, el, mi) NO.',
    mashalAnalogy: 'La tilde diacrítica es una credencial VIP para distinguir gemelos idénticos.',
    workedExample: '"Tu libro es nuevo, pero tú no lo leíste" → 1° "Tu" acompaña a libro (posesivo, sin tilde); 2° "tú" es la persona (con tilde).',
    topTrapWarning: 'Confundir "más" (cantidad) con "mas" (sin tilde = "pero").',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_TILDE_DIACRITICA' }
  },
  {
    id: 'tema-leng-homofonos',
    campId: 'camp-leng-ortografia',
    order: 3,
    title: 'Homófonos Trampa (hay/ahí/ay, a ver/haber)',
    subtitle: 'Palabras que suenan igual pero significan distinto',
    prerequisiteTopicId: 'tema-leng-diacritica',
    unlockThresholdPct: 70,
    microLessonSummary: 'Antes de escribir, reemplaza la palabra mentalmente por un sinónimo: "ahí" = allí, "hay" = existe, "a ver" = a mirar.',
    goldenRule: 'Hay (haber) | Ahí (lugar) | ¡Ay! (dolor) · sino (contraste) | si no (condición).',
    mashalAnalogy: 'Son palabras disfrazadas con el mismo sonido: solo el contexto revela quién es quién.',
    workedExample: '"Voy a ver si hay sillas ahí" → a mirar (a ver) + existen (hay) + en ese lugar (ahí).',
    topTrapWarning: 'Escribir "haber" cuando quieres decir "a ver" ("Voy a ver qué pasó").',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_HOMOFONOS_TRAMPA' }
  },
  {
    id: 'tema-leng-grafemas',
    campId: 'camp-leng-ortografia',
    order: 4,
    title: 'Reglas de B/V, C/S/Z y G/J',
    subtitle: 'Ortografía segura en escritura académica',
    prerequisiteTopicId: 'tema-leng-homofonos',
    unlockThresholdPct: 70,
    microLessonSummary: 'Las familias léxicas y terminaciones (-aba, -bilidad, -ger/-gir, -aje) te resuelven el 90% de dudas ortográficas sin memorizar diccionarios.',
    goldenRule: '-aba / -bilidad → B | estuve/anduve/tuve → V | -ger/-gir → G | -aje/-eje → J.',
    mashalAnalogy: 'Las terminaciones son moldes de fábrica: si conoces el molde, sabes la letra al instante.',
    workedExample: '"decisivo" (C luego S) te confirma que se escribe "decisión" y jamás "desición".',
    topTrapWarning: 'Escribir "estubimos" con B o invertir las letras en "decisión".',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_GRAFEMAS_BV_CSZ' }
  },

  // ---- LENGUAJE CAMPAMENTO 2: CONECTORES Y RAZONAMIENTO VERBAL ----
  {
    id: 'tema-leng-conectores',
    campId: 'camp-leng-conectores',
    order: 1,
    title: 'Conectores Lógicos (Causa, Contraste, Efecto)',
    subtitle: 'Cohesión y lógica en párrafos',
    prerequisiteTopicId: null,
    unlockThresholdPct: 70,
    microLessonSummary: 'Lee las dos ideas por separado y pregúntate: ¿se oponen (sin embargo), una causa la otra (porque) o es consecuencia (por lo tanto)?',
    goldenRule: 'Contraste: sin embargo / aunque | Consecuencia: por lo tanto | Causa: debido a que.',
    mashalAnalogy: 'Los conectores son las bisagras que unen dos ideas y definen hacia dónde gira la puerta.',
    workedExample: '"Estudió poco; sin embargo, aprobó" → hay oposición entre poco estudio y aprobar → conector de contraste.',
    topTrapWarning: 'Usar "por lo tanto" (consecuencia) cuando las ideas se contradicen.',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_CONECTORES_LOGICOS' }
  },
  {
    id: 'tema-leng-analogias',
    campId: 'camp-leng-conectores',
    order: 2,
    title: 'Sinónimos y Analogías Verbales',
    subtitle: 'Precisión léxica y relaciones lógicas',
    prerequisiteTopicId: 'tema-leng-conectores',
    unlockThresholdPct: 70,
    microLessonSummary: 'En toda analogía formula una frase puente exacta con el primer par (ej. "El MÉDICO trabaja en el HOSPITAL") y aplícala al segundo par.',
    goldenRule: 'Identifica la relación (Agente-Lugar, Parte-Todo, Sinónimo-Antónimo) antes de mirar las opciones.',
    mashalAnalogy: 'Una analogía es una proporción matemática hecha con palabras.',
    workedExample: 'EFÍMERO significa pasajero/breve. Descarta de inmediato "eterno" porque es el antónimo trampa.',
    topTrapWarning: 'En sinónimos siempre ponen el antónimo entre las opciones para atrapar a quien lee rápido.',
    generator: { engine: 'LANGUAGE', templateId: 'LENG_SINONIMOS_ANALOGIAS' }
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
    id: 'tema-eng-a1-present',
    campId: 'camp-eng-a1',
    order: 2,
    title: 'Present Simple & Do / Does (🔊 Audio)',
    subtitle: 'Rutinas diarias y tercera persona (-s/-ies)',
    prerequisiteTopicId: 'tema-eng-a1-tobe',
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
    order: 3,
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

  // ---- IDIOMAS CAMPAMENTO 2: INGLÉS A2 ----
  {
    id: 'tema-eng-a2-past',
    campId: 'camp-eng-a2',
    order: 1,
    title: 'Past Simple & Verbos Irregulares (🔊)',
    subtitle: 'go→went, negación con didn\'t + verbo base',
    prerequisiteTopicId: null,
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
    order: 2,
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

  // ---- IDIOMAS CAMPAMENTO 3: INGLÉS B1 ----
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

  // ---- HEBREO CAMPAMENTO 2: NIQQUD Y LECTURA REAL ----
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
    id: 'tema-heb-lectura',
    campId: 'camp-heb-niqqud',
    order: 2,
    title: 'Lectura de Palabras Reales (Shalom, Selah, Emet) (🔊)',
    subtitle: 'Unir consonante + vocal de derecha a izquierda',
    prerequisiteTopicId: 'tema-heb-niqqud',
    unlockThresholdPct: 70,
    microLessonSummary: 'Lee en parejas: consonante + su vocal, avanzando siempre de derecha a izquierda.',
    goldenRule: 'שָׁ-לוֹ-ם = Sha-lo-m (Paz) · סֶ-לָ-ה = Se-la-h (Pausa reflexiva) · אֱ-מֶ-ת = E-me-t (Verdad).',
    mashalAnalogy: 'Cada consonante con su vocal es una sílaba completa; al juntar 2 o 3 ya lees hebreo real.',
    workedExample: 'סֶ (Se) + לָ (la) + ה (muda) = סֶלָה (Selah).',
    topTrapWarning: 'Intentar leer de izquierda a derecha por costumbre del español.',
    generator: { engine: 'HEBREW', templateId: 'HEB_LECTURA_PALABRAS' }
  },

  // ---- HEBREO CAMPAMENTO 3: VOCABULARIO BÍBLICO, MODERNO Y PREFIJOS ----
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
      const prev = idx > 0 ? bookParashot[idx - 1] : null;
      nodes.push({
        id: p.id,
        campId: BOOK_TO_CAMP_ID[book],
        order: idx + 1,
        title: `Parashá #${p.number}: ${p.nameEs} (${p.nameHe})`,
        subtitle: `"${p.meaningEs}" • ${p.torahRef}`,
        prerequisiteTopicId: prev ? prev.id : null,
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
}
