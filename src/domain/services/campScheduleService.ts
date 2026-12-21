import { StudyToolId } from './studyToolsRegistryService';
import { scopedUserKey } from './userSessionScope';

export type StudentGradeBand = '6_PRIM' | '1_2_SEC' | '3_4_SEC' | '5_6_SEC';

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
  readonly suggestedToolId: StudyToolId | null;
  readonly toolPlayPrompt: string;
}

export interface StudentCampScheduleConfig {
  readonly gradeBand: StudentGradeBand;
  readonly presetId: WeeklySchedulePresetId;
  readonly selectedCampIds: ReadonlyArray<string>;
  readonly updatedAtIso: string;
}

const SCHEDULE_STORAGE_KEY = 'selah_camp_weekly_schedule_v1';

export const GRADE_BAND_LABELS: Record<StudentGradeBand, string> = {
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
 * Mapea cada Campamento a la Herramienta Visual/Lúdica ideal para "jugar 3–5 min" ese día.
 */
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
  if (campId === 'camp-mat-decimales' || campId === 'camp-mat-aritmetica') {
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

/**
 * Devuelve la lista recomendada de Campamentos según Curso/Edad y Preset,
 * garantizando un horario liviano (máx. 5 materias rotativas, 1 al día).
 */
export function getRecommendedCampsForProfile(
  gradeBand: StudentGradeBand,
  presetId: WeeklySchedulePresetId
): ReadonlyArray<string> {
  if (presetId === 'MATEMATICAS_BASE') {
    if (gradeBand === '6_PRIM' || gradeBand === '1_2_SEC') {
      return ['camp-mat-decimales', 'camp-mat-regla-tres', 'camp-mat-unidades', 'camp-mat-aritmetica'];
    }
    return ['camp-mat-algebra', 'camp-mat-geometria', 'camp-mat-trigonometria', 'camp-mat-regla-tres'];
  }

  if (presetId === 'CIENCIAS_EXACTAS') {
    if (gradeBand === '6_PRIM' || gradeBand === '1_2_SEC') {
      return ['camp-mat-unidades', 'camp-mat-decimales', 'camp-bio-escolar'];
    }
    if (gradeBand === '3_4_SEC') {
      return ['camp-mat-algebra', 'camp-fis-cinematica', 'camp-qui-inorganica', 'camp-mat-unidades'];
    }
    return ['camp-mat-trigonometria', 'camp-fis-dinamica', 'camp-qui-estequiometria', 'camp-fis-fluidos-elec'];
  }

  if (presetId === 'RAICES_IDIOMAS') {
    return ['camp-hebreo-alefbet', 'camp-parasha-bereshit', 'camp-eng-a1-fundamentos', 'camp-leng-ortografia'];
  }

  // COMBO_ESCOLAR (balanceado por edad/curso)
  if (gradeBand === '6_PRIM') {
    return ['camp-mat-decimales', 'camp-leng-ortografia', 'camp-eng-a1-fundamentos', 'camp-mat-unidades'];
  }
  if (gradeBand === '1_2_SEC') {
    return ['camp-mat-decimales', 'camp-leng-ortografia', 'camp-mat-regla-tres', 'camp-eng-a1-fundamentos', 'camp-bio-escolar'];
  }
  if (gradeBand === '3_4_SEC') {
    return ['camp-mat-algebra', 'camp-fis-cinematica', 'camp-leng-razonamiento', 'camp-qui-inorganica', 'camp-eng-a2-comunicacion'];
  }
  return ['camp-mat-trigonometria', 'camp-fis-dinamica', 'camp-qui-estequiometria', 'camp-leng-razonamiento', 'camp-eng-b1-fluidez'];
}

export class CampScheduleService {
  public static getConfig(): StudentCampScheduleConfig {
    const key = scopedUserKey(SCHEDULE_STORAGE_KEY);
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw) as StudentCampScheduleConfig;
        if (parsed && Array.isArray(parsed.selectedCampIds) && parsed.selectedCampIds.length > 0) {
          return parsed;
        }
      }
    } catch {
      // fallback default
    }
    const defaultGrade: StudentGradeBand = '1_2_SEC';
    return {
      gradeBand: defaultGrade,
      presetId: 'COMBO_ESCOLAR',
      selectedCampIds: getRecommendedCampsForProfile(defaultGrade, 'COMBO_ESCOLAR'),
      updatedAtIso: new Date().toISOString()
    };
  }

  public static saveConfig(config: Omit<StudentCampScheduleConfig, 'updatedAtIso'>): StudentCampScheduleConfig {
    const cleanCamps = config.selectedCampIds.slice(0, 5);
    const next: StudentCampScheduleConfig = {
      ...config,
      selectedCampIds: cleanCamps.length > 0 ? cleanCamps : ['camp-mat-decimales'],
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
   * Construye el Horario Semanal Liviano (Lun–Dom):
   * - Lunes a Viernes: 1 solo campamento por día (15 min) + herramienta lúdica sugerida.
   * - Sábado: Día liviano de "Juego con Herramienta Visual" (5 min) o Parashá si está en su combo.
   * - Domingo: Descanso libre (o repaso voluntario), sin acumular atrasos.
   */
  public static buildWeeklySlots(config: StudentCampScheduleConfig): ReadonlyArray<WeeklyScheduleSlot> {
    const camps = config.selectedCampIds.length > 0 ? config.selectedCampIds : ['camp-mat-decimales'];
    const hasParasha = camps.find(id => id.startsWith('camp-parasha-')) || null;
    const weekdayCamps = camps.filter(id => !id.startsWith('camp-parasha-'));
    const rotPool = weekdayCamps.length > 0 ? weekdayCamps : camps;

    return WEEKDAYS_ORDERED.map((day, idx) => {
      // Domingo: Descanso sin culpa
      if (day.dayIndex === 0) {
        return {
          dayIndex: day.dayIndex,
          dayShort: day.dayShort,
          dayName: day.dayName,
          mode: 'REST',
          campId: null,
          suggestedToolId: 'FRACTION_DECIMAL_PAINTER',
          toolPlayPrompt: 'Día de descanso libre (o juega 3 min en el Pintador si quieres)'
        };
      }

      // Sábado: Parashá si la eligió, o Día de Juego con Herramientas Visuales
      if (day.dayIndex === 6) {
        if (hasParasha) {
          return {
            dayIndex: day.dayIndex,
            dayShort: day.dayShort,
            dayName: day.dayName,
            mode: 'CAMP_TOPIC',
            campId: hasParasha,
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
          toolPlayPrompt: '🎮 Día liviano: juega 5 min con el Pintador de Fracciones o la Escalera Métrica'
        };
      }

      // Lunes a Viernes (idx 0..4): 1 sola materia rotativa al día
      const assignedCampId = rotPool[idx % rotPool.length];
      const toolHint = resolveSuggestedToolForCamp(assignedCampId);
      return {
        dayIndex: day.dayIndex,
        dayShort: day.dayShort,
        dayName: day.dayName,
        mode: 'CAMP_TOPIC',
        campId: assignedCampId,
        suggestedToolId: toolHint.toolId,
        toolPlayPrompt: toolHint.prompt
      };
    });
  }

  public static getTodaySlot(config: StudentCampScheduleConfig): WeeklyScheduleSlot {
    const slots = this.buildWeeklySlots(config);
    const todayJs = new Date().getDay() as WeekdayIndex;
    return slots.find(s => s.dayIndex === todayJs) || slots[0];
  }
}
