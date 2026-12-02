export interface AppSettings {
  // Simulador & Examen
  readonly soundAlertsEnabled: boolean;
  readonly shuffleQuestions: boolean;
  readonly negativeMarkingEnabled: boolean;
  readonly autoAdvanceOnAnswer: boolean;

  // Metas de Estudio & Racha
  readonly dailyQuestionGoal: number;
  readonly studyReminderTime: string;
  readonly studyReminderEnabled: boolean;

  // Interfaz & Accesibilidad
  readonly highContrastMonochrome: boolean;
  readonly questionFontSize: 'normal' | 'large' | 'xlarge';
}

export const DEFAULT_APP_SETTINGS: AppSettings = {
  soundAlertsEnabled: true,
  shuffleQuestions: true,
  negativeMarkingEnabled: false,
  autoAdvanceOnAnswer: false,
  dailyQuestionGoal: 15,
  studyReminderTime: '20:00',
  studyReminderEnabled: true,
  highContrastMonochrome: false,
  questionFontSize: 'normal'
};

export type StudyStrategyType =
  | 'ALTO_ROI_PONDERADO'
  | 'SOCRATICA_MICRO'
  | 'SIMULACRO_OFICIAL'
  | 'AREAS_CRITICAS'
  | 'SIMULACROS_INTENSIVOS'
  | 'EQUILIBRADO';

export type StudyTimeSlot = 'MANANA' | 'TARDE' | 'NOCHE';

export interface StudentStudyPlan {
  readonly careerId: string;
  readonly careerName: string;
  readonly targetScore: number;

  // Parámetros de Calendario Real
  readonly targetExamDate: string; // Formato YYYY-MM-DD
  readonly calculatedDaysRemaining: number;
  readonly calculatedWeeksRemaining: number;
  readonly weeksRemaining: number; // Retrocompatibilidad

  // Dedicación Flexible en Minutos y Horas
  readonly dailyStudyMinutes: number; // 30, 45, 60, 90, 120, 180
  readonly dailyStudyHours: number; // Retrocompatibilidad (minutos / 60)
  readonly daysPerWeek: number;
  readonly activeDays: ReadonlyArray<string>;

  // Estrategia Conectada al Sistema
  readonly studyStrategy: StudyStrategyType;
  readonly dailyQuestionGoal: number; // 5, 10, 15, 20 preguntas diarias de Micro-Simulacro
  readonly dailyMashalGoal: number; // Mínimo 5 retos Mashal por día (5, 6, 8, 10)
  readonly dailyFlashcardGoal?: number; // Flashcards 5s diarias (5 min bloque fijo)
  readonly revanchaEnabled?: boolean; // Simulacro de Revancha activo previo al oficial
  readonly officialSimIntervalDays: number; // Cada cuántos días rendir Simulador Oficial (ej. 5, 7, 10, 14) - evita Sábado por defecto
  readonly preferredStudyTimeSlot: StudyTimeSlot;
  readonly prioritizedSubjects: ReadonlyArray<string>;

  // Compromiso y Auditoría
  readonly personalCommitment: string;
  readonly acceptedCommitment?: boolean;
  readonly isPlanConfirmed?: boolean;
  readonly lastUpdatedIso: string;
}

export function getDefaultExamDate(weeksAhead: number = 8): string {
  const d = new Date();
  d.setDate(d.getDate() + (weeksAhead * 7));
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function calculateDaysAndWeeks(targetDateStr: string): { daysRemaining: number; weeksRemaining: number } {
  try {
    const target = new Date(targetDateStr + 'T00:00:00');
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const diffMs = target.getTime() - now.getTime();
    const days = Math.max(1, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
    const weeks = Math.max(0.1, Number((days / 7).toFixed(1)));
    return { daysRemaining: days, weeksRemaining: weeks };
  } catch {
    return { daysRemaining: 56, weeksRemaining: 8 };
  }
}

export function createDefaultStudyPlan(
  careerId: string = 'umsa-medicina',
  careerName: string = 'Medicina',
  cutoffScore: number = 74.0,
  defaultDate?: string
): StudentStudyPlan {
  const examDate = defaultDate || getDefaultExamDate(8);
  const { daysRemaining, weeksRemaining } = calculateDaysAndWeeks(examDate);

  return {
    careerId,
    careerName,
    targetScore: Math.min(100, Math.round(cutoffScore + 5)),
    targetExamDate: examDate,
    calculatedDaysRemaining: daysRemaining,
    calculatedWeeksRemaining: weeksRemaining,
    weeksRemaining: Math.round(weeksRemaining),
    dailyStudyMinutes: 53,
    dailyStudyHours: 0.9,
    daysPerWeek: 6,
    activeDays: ['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Dom'], // Por defecto guardamos Shabat (Sab desactivado, opcional para el usuario)
    studyStrategy: 'ALTO_ROI_PONDERADO',
    dailyQuestionGoal: 15,
    dailyMashalGoal: 5,
    dailyFlashcardGoal: 10,
    revanchaEnabled: true,
    officialSimIntervalDays: 7,
    preferredStudyTimeSlot: 'NOCHE',
    prioritizedSubjects: [],
    personalCommitment: 'Completar al menos 5 retos diarios, mis micro-simulacros de 10 preguntas y analizar con Azriel cada falla.',
    acceptedCommitment: false,
    isPlanConfirmed: false,
    lastUpdatedIso: new Date().toISOString()
  };
}
