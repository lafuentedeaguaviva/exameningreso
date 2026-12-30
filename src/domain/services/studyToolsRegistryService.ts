import { CareerAdmissionTarget } from '../../types/admissions';

export type PocketStudyToolId =
  | 'PHYSICS_FORMULAS'
  | 'MATH_TRIG'
  | 'LOGIC_SHORTCUTS'
  | 'BOLIVIA_HISTORY_LAW'
  | 'READING_RADAR';

export type StudyToolId =
  | PocketStudyToolId
  | 'PERIODIC_TABLE'
  | 'ANATOMY_ATLAS'
  | 'FRACTION_DECIMAL_PAINTER'
  | 'METRIC_STAIRS_INTERACTIVE'
  | 'SCRATCHPAD_WHITEBOARD'
  | 'EQUATION_BALANCE_GAME'
  | 'MATH_BLITZ_60_GAME'
  | 'VERTICAL_MATH_TRAINER'
  | 'GEOMETRY_VISUAL_CALCULATOR'
  | 'TRIG_UNIT_CIRCLE';

export interface StudyToolDefinition {
  readonly id: StudyToolId;
  readonly title: string;
  readonly shortSubtitle: string;
  readonly areaBadge: string;
  readonly emoji: string;
  readonly accentClass: string;
  readonly matchKeywords: ReadonlyArray<string>;
}

export const STUDY_TOOLS_CATALOG: ReadonlyArray<StudyToolDefinition> = [
  {
    id: 'VERTICAL_MATH_TRAINER',
    title: 'Cuaderno Vertical Interactivo (+, −, ×, ÷)',
    shortSubtitle: 'Resuelve sumas con llevadas, restas con Truco Ninja, multiplicación y división columna por columna',
    areaBadge: 'Juego de Operaciones',
    emoji: '📓',
    accentClass: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300',
    matchKeywords: ['matematic', 'aritmetic', 'basica', 'esfm', 'logico', 'exacta']
  },
  {
    id: 'SCRATCHPAD_WHITEBOARD',
    title: 'Cuaderno Borrador Táctil (Pizarra)',
    shortSubtitle: 'Dibuja y resuelve operaciones a mano con el dedo en hoja cuadriculada',
    areaBadge: 'Pizarra Interactiva',
    emoji: '✏️',
    accentClass: 'bg-blue-500/10 border-blue-500/30 text-blue-700 dark:text-blue-300',
    matchKeywords: ['matematic', 'fisic', 'quimic', 'algebr', 'ingenier', 'econom', 'logico', 'esfm', 'medicin']
  },
  {
    id: 'FRACTION_DECIMAL_PAINTER',
    title: 'Pintador de Fracciones y Decimales',
    shortSubtitle: 'Pinta cuadrículas 10×10 y barras de fracciones con equivalencias y Modo Reto',
    areaBadge: 'Matemática Visual',
    emoji: '🎨',
    accentClass: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300',
    matchKeywords: ['matematic', 'algebr', 'aritmetic', 'econom', 'contad', 'esfm', 'logico', 'exacta']
  },
  {
    id: 'METRIC_STAIRS_INTERACTIVE',
    title: 'Escalera Métrica Interactiva',
    shortSubtitle: 'Toca origen y destino (km–mm, kg–mg, kL–mL) y mira el salto de la coma en vivo',
    areaBadge: 'Unidades y Conversiones',
    emoji: '🪜',
    accentClass: 'bg-amber-500/10 border-amber-500/30 text-amber-800 dark:text-amber-300',
    matchKeywords: ['matematic', 'fisic', 'quimic', 'ingenier', 'arquitect', 'medicin', 'agronom', 'exacta']
  },
  {
    id: 'EQUATION_BALANCE_GAME',
    title: 'Balanza Interactiva de Ecuaciones',
    shortSubtitle: 'Juego visual de Álgebra: equilibra ambos platillos para despejar x sin memorizar',
    areaBadge: 'Juego de Álgebra',
    emoji: '⚖️',
    accentClass: 'bg-orange-500/10 border-orange-500/30 text-orange-800 dark:text-orange-300',
    matchKeywords: ['matematic', 'algebr', 'ingenier', 'econom', 'exacta']
  },
  {
    id: 'MATH_BLITZ_60_GAME',
    title: 'Reto Relámpago 60s (Combos)',
    shortSubtitle: 'Juego rápido de Aritmética, Decimales y Regla de Tres con multiplicador x2/x3/x4',
    areaBadge: 'Juego de Agilidad Mental',
    emoji: '⚔️',
    accentClass: 'bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300',
    matchKeywords: ['matematic', 'aritmetic', 'logico', 'esfm', 'anapol', 'colmil', 'exacta']
  },
  {
    id: 'GEOMETRY_VISUAL_CALCULATOR',
    title: 'Calculadora Visual de Geometría 2D y 3D',
    shortSubtitle: 'Mueve base, altura y radio para ver áreas, perímetros y volúmenes en vivo + Modo Reto',
    areaBadge: 'Geometría Interactiva',
    emoji: '📐',
    accentClass: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300',
    matchKeywords: ['matematic', 'geometr', 'arquitect', 'ingenier', 'exacta']
  },
  {
    id: 'TRIG_UNIT_CIRCLE',
    title: 'Círculo Trigonométrico Táctil (0°–360°)',
    shortSubtitle: 'Desliza el ángulo y mira sen(θ), cos(θ) y tan(θ) en vivo + Reto de ángulos notables',
    areaBadge: 'Trigonometría Visual',
    emoji: '🎯',
    accentClass: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-700 dark:text-indigo-300',
    matchKeywords: ['matematic', 'trigonometr', 'fisic', 'ingenier', 'exacta']
  },
  {
    id: 'PERIODIC_TABLE',
    title: 'Tabla Periódica de Bolsillo + 5s',
    shortSubtitle: 'Valencias, número atómico Z, masa, grupos y flashcards 5s',
    areaBadge: 'Química',
    emoji: '🧪',
    accentClass: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300',
    matchKeywords: ['quimic', 'bioquim', 'farmac', 'medicin', 'ingenier', 'agronom']
  },
  {
    id: 'ANATOMY_ATLAS',
    title: 'Atlas Óseo + Mnemotecnias Médicas 5s',
    shortSubtitle: 'Cráneo, columna 7-12-5, hueso largo SVG, 12 pares craneales y ABO/Rh',
    areaBadge: 'Biología / Medicina',
    emoji: '🦴',
    accentClass: 'bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300',
    matchKeywords: ['biolog', 'anatom', 'medicin', 'enfermer', 'odontolog', 'salud', 'bioquim', 'farmac']
  },
  {
    id: 'PHYSICS_FORMULAS',
    title: 'Formulario de Física + Conversor Rápido',
    shortSubtitle: 'MRU/MRUV, g=10 m/s², Newton, Energía, Ley de Ohm y conversor km/h ↔ m/s',
    areaBadge: 'Física',
    emoji: '⚡',
    accentClass: 'bg-amber-500/10 border-amber-500/30 text-amber-800 dark:text-amber-300',
    matchKeywords: ['fisic', 'ingenier', 'medicin', 'arquitect', 'electr', 'mecan', 'civil', 'industrial']
  },
  {
    id: 'MATH_TRIG',
    title: 'Trigonometría, Álgebra y Fórmulas 5s',
    shortSubtitle: 'Ángulos notables (0°–90°) sin calculadora, productos notables y logaritmos',
    areaBadge: 'Matemática',
    emoji: '📐',
    accentClass: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-700 dark:text-indigo-300',
    matchKeywords: ['matematic', 'algebr', 'calcul', 'trigonometr', 'ingenier', 'econom', 'arquitect', 'contad', 'financ', 'exacta']
  },
  {
    id: 'LOGIC_SHORTCUTS',
    title: 'Atajos de Razonamiento Lógico (<60s)',
    shortSubtitle: 'Regla de tres inversa, descuentos sucesivos, series alternadas y silogismos',
    areaBadge: 'Razonamiento Lógico',
    emoji: '🧠',
    accentClass: 'bg-violet-500/10 border-violet-500/30 text-violet-700 dark:text-violet-300',
    matchKeywords: ['logico', 'logica', 'razonamiento', 'esfm', 'normal', 'anapol', 'colmil', 'psicotecn', 'aptitud']
  },
  {
    id: 'BOLIVIA_HISTORY_LAW',
    title: 'Línea de Tiempo & Normativa Bolivia',
    shortSubtitle: 'Fechas clave (Warisata, Pacífico, Chaco, 1952), CPE y Ley 070 Avelino Siñani',
    areaBadge: 'Historia / Cívica / CPE',
    emoji: '🇧🇴',
    accentClass: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-700 dark:text-cyan-300',
    matchKeywords: ['historia', 'civica', 'geograf', 'normativ', 'derecho', 'esfm', 'normal', 'anapol', 'colmil', 'conocimientos generales', 'social', 'socioemocional']
  },
  {
    id: 'READING_RADAR',
    title: 'Radar de Trampas y Conectores',
    shortSubtitle: 'Conectores lógicos, palabras absolutas trampa y reglas de acentuación',
    areaBadge: 'Comprensión Lectora',
    emoji: '📖',
    accentClass: 'bg-sky-500/10 border-sky-500/30 text-sky-700 dark:text-sky-300',
    matchKeywords: ['lect', 'lenguaje', 'comunicacion', 'comprension', 'literatura', 'esfm', 'normal', 'derecho', 'humanidad']
  }
];

function normalize(value: string): string {
  return (value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export const StudyToolsRegistryService = {
  resolveToolsForCareer(career?: CareerAdmissionTarget | null): {
    readonly recommended: ReadonlyArray<StudyToolDefinition>;
    readonly other: ReadonlyArray<StudyToolDefinition>;
  } {
    if (!career) {
      return {
        recommended: STUDY_TOOLS_CATALOG,
        other: []
      };
    }

    const haystack = normalize(
      [
        career.careerName,
        career.facultyName,
        career.examName || '',
        career.subInstitutionType || '',
        ...(career.subjectWeights || []).map(sw => `${sw.subjectId} ${sw.name}`)
      ].join(' ')
    );

    const recommended: StudyToolDefinition[] = [];
    const other: StudyToolDefinition[] = [];

    STUDY_TOOLS_CATALOG.forEach(tool => {
      const matches = tool.matchKeywords.some(kw => haystack.includes(kw));
      if (matches) {
        recommended.push(tool);
      } else {
        other.push(tool);
      }
    });

    if (recommended.length === 0) {
      return { recommended: STUDY_TOOLS_CATALOG.slice(0, 4), other: STUDY_TOOLS_CATALOG.slice(4) };
    }

    return { recommended, other };
  },

  resolveToolsForCamp(camp?: {
    readonly name: string;
    readonly subjectId: string;
    readonly schoolId: string;
  } | null): {
    readonly recommended: ReadonlyArray<StudyToolDefinition>;
    readonly other: ReadonlyArray<StudyToolDefinition>;
  } {
    if (!camp) {
      return {
        recommended: STUDY_TOOLS_CATALOG,
        other: []
      };
    }

    const haystack = normalize(`${camp.name} ${camp.subjectId} ${camp.schoolId}`);
    const recommended: StudyToolDefinition[] = [];
    const other: StudyToolDefinition[] = [];

    STUDY_TOOLS_CATALOG.forEach(tool => {
      const matches = tool.matchKeywords.some(kw => haystack.includes(kw));
      if (matches) {
        recommended.push(tool);
      } else {
        other.push(tool);
      }
    });

    if (recommended.length === 0) {
      return { recommended: STUDY_TOOLS_CATALOG.slice(0, 4), other: STUDY_TOOLS_CATALOG.slice(4) };
    }

    return { recommended, other };
  }
};
