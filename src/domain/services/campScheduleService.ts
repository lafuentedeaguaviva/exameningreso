import { CampSchoolId } from '../../types/camps';
import { SHOW_PARASHA_SCHOOL } from './campsCurriculumService';
import { StudyToolId } from './studyToolsRegistryService';
import { scopedUserKey } from './userSessionScope';

export type StudentGradeBand = '4_5_PRIM' | '6_PRIM' | '1_2_SEC' | '3_4_SEC' | '5_6_SEC';

export type WeeklySchedulePresetId =
  | 'COMBO_ESCOLAR'
  | 'MATEMATICAS_BASE'
  | 'CIENCIAS_EXACTAS'
  | 'RAICES_IDIOMAS'
  | 'PERSONALIZADO';

export type WeekdayIndex = 1 | 2 | 3 | 4 | 5 | 6 | 0; // 1=Lun ... 6=Sáb, 0=Dom

export interface WeeklyScheduleSlot {
  readonly dayIndex: WeekdayIndex;
  readonly dayShort: string;
  readonly dayName: string;
  readonly mode: 'CAMP_TOPIC' | 'TOOL_PLAY' | 'REST';
  readonly campId: string | null;
  readonly isPriorityDay?: boolean;
  readonly suggestedToolId: StudyToolId | null;
  readonly toolPlayPrompt: string;
}

export interface StudentCampScheduleConfig {
  readonly gradeBand: StudentGradeBand;
  readonly presetId: WeeklySchedulePresetId;
  readonly selectedSchoolIds: ReadonlyArray<CampSchoolId>;
  readonly selectedCampIds: ReadonlyArray<string>;
  readonly priorityCampId: string | null;
  readonly onboardingCompleted: boolean;
  readonly updatedAtIso: string;
}

const SCHEDULE_STORAGE_KEY = 'selah_camp_weekly_schedule_v2';
const FINAL_CHALLENGE_STORAGE_KEY = 'selah_camp_final_challenge_v1';

export const GRADE_BAND_LABELS: Record<StudentGradeBand, string> = {
  '4_5_PRIM': '4° a 5° de Primaria (9–11 años)',
  '6_PRIM': '6° de Primaria (11–12 años)',
  '1_2_SEC': '1° a 2° Secundaria (12–14 años)',
  '3_4_SEC': '3° a 4° Secundaria (14–16 años)',
  '5_6_SEC': '5° a 6° Secundaria (16–18 años)'
};

const WEEKDAYS_ORDERED: ReadonlyArray<{
  readonly dayIndex: WeekdayIndex;
  readonly dayShort: string;
  readonly dayName: string;
}> = [
  { dayIndex: 1, dayShort: 'L', dayName: 'Lunes' },
  { dayIndex: 2, dayShort: 'M', dayName: 'Martes' },
  { dayIndex: 3, dayShort: 'X', dayName: 'Miércoles' },
  { dayIndex: 4, dayShort: 'J', dayName: 'Jueves' },
  { dayIndex: 5, dayShort: 'V', dayName: 'Viernes' },
  { dayIndex: 6, dayShort: 'S', dayName: 'Sábado' },
  { dayIndex: 0, dayShort: 'D', dayName: 'Domingo' }
];

/**
 * Orden natural de progresión de campamentos dentro de cada escuela
 * para sugerir automáticamente el siguiente escalón al completar un campamento al 100%.
 */
const SCHOOL_PROGRESSION_CHAINS: ReadonlyArray<ReadonlyArray<string>> = [
  [
    'camp-mat-basicas',
    'camp-mat-mult-div',
    'camp-mat-fracciones',
    'camp-mat-decimales',
    'camp-mat-porcentajes',
    'camp-mat-unidades',
    'camp-mat-regla-tres',
    'camp-mat-aritmetica',
    'camp-mat-algebra',
    'camp-mat-factorizacion',
    'camp-mat-factorizacion-2',
    'camp-mat-ecuaciones',
    'camp-mat-sistemas',
    'camp-mat-geometria',
    'camp-mat-geo-espacio',
    'camp-mat-estadistica',
    'camp-mat-trigonometria',
    'camp-mat-trig-2',
    'camp-mat-funciones-log',
    'camp-mat-logaritmos',
    'camp-mat-finanzas'
  ],
  [
    'camp-fis-magnitudes',
    'camp-fis-masa-volumen',
    'camp-fis-despejes-notacion',
    'camp-fis-vectores',
    'camp-fis-cinematica',
    'camp-fis-mruv',
    'camp-fis-parabolico',
    'camp-fis-tiro-parabolico',
    'camp-fis-dinamica',
    'camp-fis-energia',
    'camp-fis-fluidos-termo',
    'camp-fis-termodinamica',
    'camp-fis-fluidos-elec',
    'camp-fis-ondas-optica'
  ],
  [
    'camp-qui-atomo',
    'camp-qui-estructura-tabla',
    'camp-qui-inorganica',
    'camp-qui-acidos-sales',
    'camp-qui-reacciones',
    'camp-qui-estequiometria',
    'camp-qui-estequiometria-reacciones',
    'camp-qui-soluciones',
    'camp-qui-gases-ph',
    'camp-qui-acidos-ph',
    'camp-qui-organica-fisico',
    'camp-qui-grupos-bio'
  ],
  ['camp-bio-ecologia', 'camp-bio-escolar', 'camp-bio-reproduccion', 'camp-bio-genetica-anat', 'camp-bio-anatomia', 'camp-bio-sistemas-control'],
  ['camp-leng-ortografia', 'camp-leng-grafemas-puntuacion', 'camp-leng-puntuacion-estilo', 'camp-leng-gramatica', 'camp-leng-verbos', 'camp-leng-sintaxis-base', 'camp-leng-sintaxis', 'camp-leng-conectores'],
  ['camp-eng-a1', 'camp-eng-a1-plus', 'camp-eng-a2', 'camp-eng-b1'],
  ['camp-heb-alefbet', 'camp-heb-niqqud', 'camp-heb-vocab', 'camp-heb-raices'],
  [
    'camp-parasha-bereshit',
    'camp-parasha-shemot',
    'camp-parasha-vayikra',
    'camp-parasha-bamidbar',
    'camp-parasha-devarim'
  ]
];

export function getDefaultSchoolsForGrade(gradeBand: StudentGradeBand): ReadonlyArray<CampSchoolId> {
  if (gradeBand === '4_5_PRIM' || gradeBand === '6_PRIM' || gradeBand === '1_2_SEC') {
    return ['ESC_MATEMATICAS', 'ESC_LENGUAJE', 'ESC_IDIOMAS'];
  }
  return ['ESC_MATEMATICAS', 'ESC_FISICA', 'ESC_LENGUAJE', 'ESC_IDIOMAS'];
}

export function resolveSuggestedToolForCamp(campId: string | null): {
  readonly toolId: StudyToolId;
  readonly prompt: string;
} {
  if (!campId) {
    return {
      toolId: 'FRACTION_DECIMAL_PAINTER',
      prompt: 'Juega 5 min en el Pintador de Fracciones y Decimales (Modo Reto)'
    };
  }
  if (
    campId === 'camp-mat-decimales' ||
    campId === 'camp-mat-fracciones' ||
    campId === 'camp-mat-porcentajes'
  ) {
    return {
      toolId: 'FRACTION_DECIMAL_PAINTER',
      prompt: 'Juega 3 min en el Pintador de Fracciones y Decimales'
    };
  }
  if (campId === 'camp-mat-unidades') {
    return {
      toolId: 'METRIC_STAIRS_INTERACTIVE',
      prompt: 'Prueba 3 conversiones en la Escalera Métrica Interactiva'
    };
  }
  if (
    campId === 'camp-mat-algebra' ||
    campId === 'camp-mat-ecuaciones' ||
    campId === 'camp-mat-sistemas' ||
    campId === 'camp-mat-factorizacion'
  ) {
    return {
      toolId: 'EQUATION_BALANCE_GAME',
      prompt: 'Resuelve 2 niveles en la Balanza Interactiva de Ecuaciones'
    };
  }
  if (campId === 'camp-mat-basicas' || campId === 'camp-mat-mult-div') {
    return {
      toolId: 'VERTICAL_MATH_TRAINER',
      prompt: 'Resuelve 3 cuentas en el Cuaderno Vertical Interactivo (+, −, ×, ÷)'
    };
  }
  if (
    campId === 'camp-mat-aritmetica' ||
    campId === 'camp-mat-regla-tres'
  ) {
    return {
      toolId: 'MATH_BLITZ_60_GAME',
      prompt: 'Juega 1 ronda de 60s en el Reto Relámpago de Combos'
    };
  }
  if (campId === 'camp-mat-geometria' || campId === 'camp-mat-geo-espacio') {
    return {
      toolId: 'GEOMETRY_VISUAL_CALCULATOR',
      prompt: 'Practica áreas y volúmenes en el Simulador Visual de Geometría'
    };
  }
  if (campId === 'camp-mat-trigonometria' || campId === 'camp-mat-trig-2') {
    return {
      toolId: 'TRIG_UNIT_CIRCLE',
      prompt: 'Explora ángulos notables y cuadrantes en el Círculo Trigonométrico'
    };
  }
  if (campId.startsWith('camp-mat-')) {
    return {
      toolId: 'SCRATCHPAD_WHITEBOARD',
      prompt: 'Usa el Cuaderno Borrador Táctil para resolver a mano'
    };
  }
  if (campId.startsWith('camp-fis-')) {
    return {
      toolId: 'PHYSICS_FORMULAS',
      prompt: 'Practica 5s en el Formulario de Física y Conversor'
    };
  }
  if (campId.startsWith('camp-qui-')) {
    return {
      toolId: 'PERIODIC_TABLE',
      prompt: 'Explora valencias en la Tabla Periódica de Bolsillo'
    };
  }
  if (campId.startsWith('camp-bio-')) {
    return {
      toolId: 'ANATOMY_ATLAS',
      prompt: 'Explora el Atlas Óseo y Mnemotecnias 5s'
    };
  }
  if (campId.startsWith('camp-leng-')) {
    return {
      toolId: 'READING_RADAR',
      prompt: 'Revisa el Radar de Trampas y Conectores'
    };
  }
  return {
    toolId: 'SCRATCHPAD_WHITEBOARD',
    prompt: 'Practica tus trazos o notas en el Cuaderno Borrador'
  };
}

export function getRecommendedCampsForProfile(
  gradeBand: StudentGradeBand,
  presetId: WeeklySchedulePresetId
): ReadonlyArray<string> {
  if (presetId === 'MATEMATICAS_BASE') {
    if (gradeBand === '4_5_PRIM') {
      return ['camp-mat-basicas', 'camp-mat-mult-div', 'camp-mat-fracciones', 'camp-mat-decimales'];
    }
    if (gradeBand === '6_PRIM' || gradeBand === '1_2_SEC') {
      return ['camp-mat-fracciones', 'camp-mat-decimales', 'camp-mat-unidades', 'camp-mat-regla-tres'];
    }
    return ['camp-mat-algebra', 'camp-mat-ecuaciones', 'camp-mat-geometria', 'camp-mat-trigonometria'];
  }

  if (presetId === 'CIENCIAS_EXACTAS') {
    if (gradeBand === '4_5_PRIM' || gradeBand === '6_PRIM' || gradeBand === '1_2_SEC') {
      return ['camp-mat-unidades', 'camp-mat-decimales', 'camp-bio-escolar'];
    }
    if (gradeBand === '3_4_SEC') {
      return ['camp-mat-algebra', 'camp-fis-cinematica', 'camp-qui-inorganica', 'camp-mat-unidades'];
    }
    return ['camp-mat-funciones-log', 'camp-fis-dinamica', 'camp-qui-estequiometria', 'camp-fis-fluidos-elec'];
  }

  if (presetId === 'RAICES_IDIOMAS') {
    return SHOW_PARASHA_SCHOOL
      ? ['camp-heb-alefbet', 'camp-parasha-bereshit', 'camp-eng-a1', 'camp-leng-ortografia']
      : ['camp-heb-alefbet', 'camp-eng-a1', 'camp-leng-ortografia'];
  }

  if (gradeBand === '4_5_PRIM') {
    return ['camp-mat-basicas', 'camp-mat-mult-div', 'camp-leng-ortografia', 'camp-eng-a1'];
  }
  if (gradeBand === '6_PRIM') {
    return ['camp-mat-fracciones', 'camp-mat-decimales', 'camp-leng-ortografia', 'camp-eng-a1'];
  }
  if (gradeBand === '1_2_SEC') {
    return ['camp-mat-decimales', 'camp-leng-ortografia', 'camp-mat-regla-tres', 'camp-eng-a1'];
  }
  if (gradeBand === '3_4_SEC') {
    return ['camp-mat-algebra', 'camp-fis-cinematica', 'camp-leng-conectores', 'camp-eng-a2'];
  }
  return ['camp-mat-funciones-log', 'camp-fis-dinamica', 'camp-qui-estequiometria', 'camp-eng-b1'];
}

export class CampScheduleService {
  public static getConfig(): StudentCampScheduleConfig {
    const key = scopedUserKey(SCHEDULE_STORAGE_KEY);
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StudentCampScheduleConfig>;
        if (parsed && Array.isArray(parsed.selectedCampIds) && parsed.selectedCampIds.length > 0) {
          const gradeBand = parsed.gradeBand || '1_2_SEC';
          return {
            gradeBand,
            presetId: parsed.presetId || 'COMBO_ESCOLAR',
            selectedSchoolIds:
              Array.isArray(parsed.selectedSchoolIds) && parsed.selectedSchoolIds.length > 0
                ? parsed.selectedSchoolIds
                : getDefaultSchoolsForGrade(gradeBand),
            selectedCampIds: parsed.selectedCampIds,
            priorityCampId: parsed.priorityCampId ?? parsed.selectedCampIds[0] ?? null,
            onboardingCompleted: Boolean(parsed.onboardingCompleted),
            updatedAtIso: parsed.updatedAtIso || new Date().toISOString()
          };
        }
      }
    } catch {
      // fallback default
    }
    const defaultGrade: StudentGradeBand = '1_2_SEC';
    const defaultCamps = getRecommendedCampsForProfile(defaultGrade, 'COMBO_ESCOLAR');
    return {
      gradeBand: defaultGrade,
      presetId: 'COMBO_ESCOLAR',
      selectedSchoolIds: getDefaultSchoolsForGrade(defaultGrade),
      selectedCampIds: defaultCamps,
      priorityCampId: defaultCamps[0] || null,
      onboardingCompleted: false,
      updatedAtIso: new Date().toISOString()
    };
  }

  public static saveConfig(
    config: Omit<StudentCampScheduleConfig, 'updatedAtIso'>
  ): StudentCampScheduleConfig {
    const cleanCamps = Array.from(new Set(config.selectedCampIds)).slice(0, 6);
    const finalCamps = cleanCamps.length > 0 ? cleanCamps : ['camp-mat-decimales'];
    const next: StudentCampScheduleConfig = {
      ...config,
      selectedCampIds: finalCamps,
      priorityCampId:
        config.priorityCampId && finalCamps.includes(config.priorityCampId)
          ? config.priorityCampId
          : finalCamps[0],
      updatedAtIso: new Date().toISOString()
    };
    const key = scopedUserKey(SCHEDULE_STORAGE_KEY);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // ignore
    }
    return next;
  }

  /**
   * Evolución automática: sugiere el siguiente campamento natural en la misma escuela.
   */
  public static getNextNaturalCampId(completedCampId: string): string | null {
    for (const chain of SCHOOL_PROGRESSION_CHAINS) {
      const idx = chain.indexOf(completedCampId);
      if (idx !== -1 && idx < chain.length - 1) {
        return chain[idx + 1];
      }
    }
    return null;
  }

  /**
   * Reemplaza un campamento terminado por el siguiente escalón en el horario del estudiante.
   */
  public static replaceCampInSchedule(
    oldCampId: string,
    newCampId: string
  ): StudentCampScheduleConfig {
    const current = this.getConfig();
    const replaced = current.selectedCampIds.map(id => (id === oldCampId ? newCampId : id));
    const unique = replaced.includes(newCampId) ? replaced : [newCampId, ...replaced];
    return this.saveConfig({
      ...current,
      selectedCampIds: unique,
      priorityCampId: current.priorityCampId === oldCampId ? newCampId : current.priorityCampId,
      onboardingCompleted: true
    });
  }

  /**
   * Algoritmo de Horario Semanal Liviano Anti-Fatiga (1 materia de 15 min al día):
   * - Lunes y Miércoles: Prioridad #1 (donde tuvo mayor brecha → 2 veces/semana).
   * - Martes, Jueves y Viernes: Alterna las demás escuelas elegidas (1 vez/semana cada una).
   * - Sábado: Parashá Semanal (si la eligió) o Día Lúdico de Herramientas Visuales (5 min).
   * - Domingo: Descanso oficial (cero culpa, sin acumular atrasos).
   */
  public static buildWeeklySlots(
    config: StudentCampScheduleConfig
  ): ReadonlyArray<WeeklyScheduleSlot> {
    const allCamps =
      config.selectedCampIds.length > 0 ? config.selectedCampIds : ['camp-mat-decimales'];
    const parashaCamp = allCamps.find(id => id.startsWith('camp-parasha-')) || null;
    const weekdayCamps = allCamps.filter(id => !id.startsWith('camp-parasha-'));
    const priorityCamp =
      (config.priorityCampId && weekdayCamps.includes(config.priorityCampId)
        ? config.priorityCampId
        : weekdayCamps[0]) || allCamps[0];
    const secondaryCamps = weekdayCamps.filter(id => id !== priorityCamp);

    // Asignación Lun (0), Mar (1), Mié (2), Jue (3), Vie (4)
    const monToFri: string[] = [
      priorityCamp,
      secondaryCamps[0] || priorityCamp,
      priorityCamp,
      secondaryCamps[1] || secondaryCamps[0] || priorityCamp,
      secondaryCamps[2] || secondaryCamps[0] || priorityCamp
    ];

    return WEEKDAYS_ORDERED.map((day, idx) => {
      if (day.dayIndex === 0) {
        return {
          dayIndex: day.dayIndex,
          dayShort: day.dayShort,
          dayName: day.dayName,
          mode: 'REST',
          campId: null,
          suggestedToolId: 'FRACTION_DECIMAL_PAINTER',
          toolPlayPrompt: 'Descanso oficial (no rompe racha · o juega 3 min en el Pintador si quieres)'
        };
      }

      if (day.dayIndex === 6) {
        if (parashaCamp) {
          return {
            dayIndex: day.dayIndex,
            dayShort: day.dayShort,
            dayName: day.dayName,
            mode: 'CAMP_TOPIC',
            campId: parashaCamp,
            suggestedToolId: 'SCRATCHPAD_WHITEBOARD',
            toolPlayPrompt: 'Lectura semanal de Shabat (7 Aliyot + Haftará + Brit Hadashá)'
          };
        }
        return {
          dayIndex: day.dayIndex,
          dayShort: day.dayShort,
          dayName: day.dayName,
          mode: 'TOOL_PLAY',
          campId: null,
          suggestedToolId: 'FRACTION_DECIMAL_PAINTER',
          toolPlayPrompt: '🎮 Día liviano: juega 5 min en el Pintador 10×10 o Escalera Métrica'
        };
      }

      const assignedCampId = monToFri[idx] || priorityCamp;
      const toolHint = resolveSuggestedToolForCamp(assignedCampId);
      return {
        dayIndex: day.dayIndex,
        dayShort: day.dayShort,
        dayName: day.dayName,
        mode: 'CAMP_TOPIC',
        campId: assignedCampId,
        isPriorityDay: assignedCampId === priorityCamp,
        suggestedToolId: toolHint.toolId,
        toolPlayPrompt: toolHint.prompt
      };
    });
  }

  public static hasPassedFinalChallenge(campId: string): boolean {
    const key = scopedUserKey(FINAL_CHALLENGE_STORAGE_KEY);
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return false;
      const map = JSON.parse(raw) as Record<string, { passed: boolean; scorePct: number }>;
      return Boolean(map[campId]?.passed);
    } catch {
      return false;
    }
  }

  public static recordFinalChallengePassed(campId: string, scorePct: number): void {
    const key = scopedUserKey(FINAL_CHALLENGE_STORAGE_KEY);
    try {
      const raw = localStorage.getItem(key);
      const map = raw
        ? (JSON.parse(raw) as Record<string, { passed: boolean; scorePct: number; passedAt: string }>)
        : {};
      map[campId] = {
        passed: true,
        scorePct: Math.max(map[campId]?.scorePct || 0, Math.round(scorePct)),
        passedAt: new Date().toISOString()
      };
      localStorage.setItem(key, JSON.stringify(map));
    } catch {
      // ignore
    }
  }
}
