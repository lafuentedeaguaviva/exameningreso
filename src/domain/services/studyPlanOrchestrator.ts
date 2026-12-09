import { CareerAdmissionTarget } from '../../types/admissions';
import { StudentStudyPlan } from '../../types/settings';
import { StudyChallenge } from '../../types/challenges';
import { CareerGapDiagnosticRecord } from './gapDiagnosticService';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { getActiveCloudUserId, scopedUserCareerKey } from './userSessionScope';

export const FLASHCARD_DAILY_MINUTES = 5;
export const MASHAL_MINUTES_PER_ITEM = 5;
export const MICRO_MINUTES_PER_QUESTION = 1.5;
export const REVANCHA_MINUTES_PER_TRAP = 1.5;

export interface DailyTimeBreakdown {
  readonly flashcardsMinutes: number;
  readonly mashalMinutes: number;
  readonly microMinutes: number;
  readonly revanchaMinutes: number;
  readonly totalDailyMinutes: number;
}

export interface StudyPlanRecommendation {
  readonly baselineScore: number;
  readonly effectiveTargetScore: number;
  readonly pointsToRecover: number;
  readonly usefulSessionsRemaining: number;
  readonly pointsPerSessionNeeded: number;
  readonly suggestedMinMinutesPerDay: number;
  readonly suggestedFlashcardCountPerDay: number;
  readonly suggestedMashalCountPerDay: number;
  readonly suggestedMicroQuestionsPerDay: number;
  readonly suggestedMicroSprintsPerDay: number;
  readonly suggestedOfficialSimIntervalDays: number;
  readonly urgencyLevel: 'TRANQUILO' | 'MODERADO' | 'INTENSIVO' | 'CRITICO';
  readonly urgencyMessage: string;
  readonly isDailyMinutesSufficient: boolean;
}

export interface DailyRoutineProgress {
  readonly dateIso: string;
  readonly completedFlashcardsToday: boolean;
  readonly flashcardsReviewedToday: number;
  readonly completedMashalsToday: number;
  readonly completedMicroSprintToday: boolean;
  readonly completedRevanchaToday: boolean;
  readonly revanchaTrapsClearedToday: number;
  readonly completedOfficialSimToday: boolean;
  readonly minutesStudiedToday: number;
}

export interface DailyStudyPlanSummary {
  readonly recommendation: StudyPlanRecommendation;
  readonly isShabatToday: boolean;
  readonly isShabatRestActive: boolean;
  readonly prioritySubjectId: string;
  readonly prioritySubjectName: string;
  readonly prioritySubjectWeight: number;
  readonly nextOfficialSimDateStr: string;
  readonly daysUntilNextOfficialSim: number;
  readonly nextRevanchaDateStr: string;
  readonly daysUntilNextRevancha: number;
  readonly todayProgress: DailyRoutineProgress;
}

export interface CalendarDaySchedule {
  readonly dateIso: string; // YYYY-MM-DD
  readonly dayNumber: number;
  readonly dayCode: string; // 'Lun' | 'Mar' | 'Mie' | 'Jue' | 'Vie' | 'Sab' | 'Dom'
  readonly isCurrentMonth: boolean;
  readonly isToday: boolean;
  readonly isPast: boolean;
  readonly isExamDate: boolean;
  readonly isSabbath: boolean;
  readonly isActiveStudyDay: boolean;
  readonly isOfficialSimDay: boolean;
  readonly isRevanchaDay?: boolean;
  readonly assignedSubjectName: string | null;
  readonly assignedSubjectWeight: number | null;
  readonly mashalCount: number;
  readonly estimatedMinutes: number;
}

export interface OrderedSocraticChallenge {
  readonly challenge: StudyChallenge;
  readonly plannedDateIso: string;
  readonly completedAtIso: string | null;
}

export interface MicroSprintHistoryEntry {
  readonly lastCompletedAtIso: string;
  readonly lastCorrect: number;
  readonly lastTotal: number;
  readonly totalCompleted: number;
}

export interface OrderedMicroSprintItem {
  readonly subjectId: string;
  readonly subjectName: string;
  readonly weightPercentage: number;
  readonly plannedDateIso: string;
  readonly lastCompletedAtIso: string | null;
  readonly lastCorrect: number | null;
  readonly lastTotal: number | null;
  readonly totalCompleted: number;
}

export interface DailyAgendaEntry {
  readonly dateIso: string;
  readonly dateFormatted: string;
  readonly relativeLabel: string; // 'HOY' | 'MAÑANA' | 'En X días'
  readonly dayCode: string;
  readonly isToday: boolean;
  readonly isExamDate: boolean;
  readonly isSabbathRest: boolean;
  readonly isRestDay: boolean;
  readonly isOfficialSimDay: boolean;
  readonly isRevanchaDay?: boolean;
  readonly subjectId: string;
  readonly subjectName: string;
  readonly subjectWeight: number;
  readonly mashalCount: number;
  readonly microSprintQuestions: number;
  readonly estimatedMinutes: number;
  readonly assignedChallenge: StudyChallenge | null;
  readonly assignedChallenges: ReadonlyArray<StudyChallenge>;
  readonly microSprintCompletedAtIso: string | null;
}

const DAILY_PROGRESS_PREFIX = 'selah_daily_routine_v1_';
const MICRO_SPRINT_HISTORY_PREFIX = 'selah_micro_sprint_history_v1_';

function getTodayDateKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function computeRevanchaDatesBeforeOfficialSims(
  officialSimDates: ReadonlySet<string>,
  activeDays: ReadonlyArray<string>,
  todayIso: string
): Set<string> {
  const dayCodes = ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'];
  const effectiveActive = activeDays.length > 0 ? activeDays : ['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Dom'];
  const revanchaDates = new Set<string>();

  officialSimDates.forEach(simIso => {
    const base = new Date(`${simIso}T12:00:00`);
    for (let back = 1; back <= 4; back++) {
      const candidate = new Date(base);
      candidate.setDate(base.getDate() - back);
      const code = dayCodes[candidate.getDay()];
      const candIso = `${candidate.getFullYear()}-${String(candidate.getMonth() + 1).padStart(2, '0')}-${String(candidate.getDate()).padStart(2, '0')}`;
      if (candIso >= todayIso && effectiveActive.includes(code) && !officialSimDates.has(candIso)) {
        revanchaDates.add(candIso);
        break;
      }
    }
  });

  return revanchaDates;
}

/**
 * Motor de Orquestación Dinámica del Plan de Estudio.
 * Calcula el tiempo mínimo diario sugerido según fecha, diagnóstico y nota meta,
 * respeta Shabat (sábado) por defecto salvo que el usuario lo habilite,
 * y coordina la rutina diaria de Retos Mashal, Micro-Simulacros y Simulador Oficial.
 */
export class StudyPlanOrchestrator {
  /**
   * Calcula el desglose de tiempo diario realista bajo la regla oficial:
   * - Flashcards Relámpago (5s): 5 min diarios
   * - Retos Socráticos (Mashal): 5 min c/u
   * - Micro-Simulacro: 1.5 min por pregunta (ritmo real de examen)
   * - Simulacro de Revancha: 1.5 min por trampa (solo cuando hay trampas)
   */
  public static calculateDailyTimeBreakdown(
    mashalCount: number,
    microQuestionsCount: number,
    trapCount: number = 0,
    includeFlashcards: boolean = true
  ): DailyTimeBreakdown {
    const flashcardsMinutes = includeFlashcards ? FLASHCARD_DAILY_MINUTES : 0;
    const mashalMinutes = Math.max(5, mashalCount) * MASHAL_MINUTES_PER_ITEM;
    const microMinutes = Math.ceil(Math.max(5, microQuestionsCount) * MICRO_MINUTES_PER_QUESTION);
    const revanchaMinutes = trapCount > 0 ? Math.max(5, Math.ceil(trapCount * REVANCHA_MINUTES_PER_TRAP)) : 0;
    const totalDailyMinutes = flashcardsMinutes + mashalMinutes + microMinutes;

    return {
      flashcardsMinutes,
      mashalMinutes,
      microMinutes,
      revanchaMinutes,
      totalDailyMinutes
    };
  }

  /**
   * Calcula el tiempo diario exacto de la rutina obligatoria (Flashcards + Retos + Micro-Simulacro).
   */
  public static calculateDailyMinutesFromWorkload(
    mashalCount: number,
    microQuestionsCount: number,
    includeFlashcards: boolean = true
  ): number {
    return this.calculateDailyTimeBreakdown(mashalCount, microQuestionsCount, 0, includeFlashcards).totalDailyMinutes;
  }

  /**
   * Calcula la recomendación matemática de flashcards, retos, micro-simulacros, revancha,
   * simulador oficial y tiempo diario realista según los puntos faltantes.
   */
  public static calculateRecommendation(
    plan: StudentStudyPlan,
    career: CareerAdmissionTarget,
    gapRecord: CareerGapDiagnosticRecord | null
  ): StudyPlanRecommendation {
    const hasDiag = Boolean(gapRecord && gapRecord.hasTakenDiagnostic);
    const baselineScore = hasDiag && gapRecord
      ? gapRecord.currentScore
      : Math.max(35, Number((career.historicalCutoffScore - 15).toFixed(1)));

    // El objetivo real es el mayor entre el reto personal del usuario y el mínimo de referencia
    const effectiveTargetScore = Math.max(plan.targetScore, career.historicalCutoffScore);
    const pointsToRecover = Math.max(0, Number((effectiveTargetScore - baselineScore).toFixed(1)));

    const activeDaysCount = Math.max(1, plan.activeDays.length);
    const usefulSessionsRemaining = Math.max(
      1,
      Math.round(plan.calculatedWeeksRemaining * activeDaysCount)
    );
    const pointsPerSessionNeeded = Number((pointsToRecover / usefulSessionsRemaining).toFixed(2));

    // Niveles según Puntos Faltantes y Esfuerzo por Sesión (Cada Reto = 5 min, Cada Pregunta = 5 min)
    let suggestedMashalCountPerDay = 5;
    let suggestedMicroQuestionsPerDay = 5; // 1 Micro-Simulacro (5 preg.)
    let suggestedOfficialSimIntervalDays = 14;
    let urgencyLevel: StudyPlanRecommendation['urgencyLevel'] = 'TRANQUILO';

    if (pointsToRecover > 35 || pointsPerSessionNeeded > 0.9 || (plan.calculatedDaysRemaining <= 21 && pointsToRecover > 15)) {
      // Nivel 4: Brecha Crítica (>35 pts)
      suggestedMashalCountPerDay = 10;
      suggestedMicroQuestionsPerDay = 20; // 4 Micro-Simulacros (20 preg.)
      suggestedOfficialSimIntervalDays = 5;
      urgencyLevel = 'CRITICO';
    } else if (pointsToRecover > 22 || pointsPerSessionNeeded > 0.6) {
      // Nivel 3: Brecha Alta (23 a 35 pts)
      suggestedMashalCountPerDay = 8;
      suggestedMicroQuestionsPerDay = 15; // 3 Micro-Simulacros (15 preg.)
      suggestedOfficialSimIntervalDays = 7;
      urgencyLevel = 'INTENSIVO';
    } else if (pointsToRecover > 10 || pointsPerSessionNeeded > 0.35) {
      // Nivel 2: Brecha Moderada (11 a 22 pts)
      suggestedMashalCountPerDay = 6;
      suggestedMicroQuestionsPerDay = 10; // 2 Micro-Simulacros (10 preg.)
      suggestedOfficialSimIntervalDays = 10;
      urgencyLevel = 'MODERADO';
    } else {
      // Nivel 1: Brecha Baja (0 a 10 pts)
      suggestedMashalCountPerDay = 5;
      suggestedMicroQuestionsPerDay = 5; // 1 Micro-Simulacro (5 preg.)
      suggestedOfficialSimIntervalDays = 14;
      urgencyLevel = 'TRANQUILO';
    }

    const suggestedMicroSprintsPerDay = Math.max(1, Math.round(suggestedMicroQuestionsPerDay / 5));
    const suggestedFlashcardCountPerDay = suggestedMashalCountPerDay;
    const breakdown = this.calculateDailyTimeBreakdown(
      suggestedMashalCountPerDay,
      suggestedMicroQuestionsPerDay,
      0,
      true
    );
    const suggestedMinMinutesPerDay = breakdown.totalDailyMinutes;

    let urgencyMessage = `Te faltan ${pointsToRecover} pts en ${usefulSessionsRemaining} sesiones útiles (${pointsPerSessionNeeded} pts/sesión). Propuesta lógica: ${suggestedFlashcardCountPerDay} Flashcards 15s (${breakdown.flashcardsMinutes} min) + ${suggestedMashalCountPerDay} Retos (${breakdown.mashalMinutes} min) + ${suggestedMicroSprintsPerDay} Micro-Simulacro(s) (${suggestedMicroQuestionsPerDay} preg. = ${breakdown.microMinutes} min) = ${suggestedMinMinutesPerDay} min/día, Revancha previa y Simulador Oficial cada ${suggestedOfficialSimIntervalDays} días.`;

    if (!hasDiag) {
      urgencyMessage = `Aún no rendiste el Diagnóstico Inicial. Estimamos una brecha base de ~${pointsToRecover} pts; realiza el diagnóstico para calibrar tus puntos exactos.`;
    }

    const isDailyMinutesSufficient = plan.dailyStudyMinutes >= suggestedMinMinutesPerDay;

    return {
      baselineScore,
      effectiveTargetScore,
      pointsToRecover,
      usefulSessionsRemaining,
      pointsPerSessionNeeded,
      suggestedMinMinutesPerDay,
      suggestedFlashcardCountPerDay,
      suggestedMashalCountPerDay,
      suggestedMicroQuestionsPerDay,
      suggestedMicroSprintsPerDay,
      suggestedOfficialSimIntervalDays,
      urgencyLevel,
      urgencyMessage,
      isDailyMinutesSufficient
    };
  }

  /**
   * Calcula la próxima fecha del Simulador Oficial Completo cada N días,
   * evitando Sábado (Shabat) automáticamente a menos que el usuario lo haya activado en activeDays.
   */
  public static getNextOfficialSimDate(
    intervalDays: number,
    activeDays: ReadonlyArray<string>
  ): { dateStr: string; daysUntil: number; targetDate: Date } {
    const safeInterval = Math.max(3, intervalDays || 7);
    const saturdayEnabled = activeDays.includes('Sab');

    const candidate = new Date();
    candidate.setDate(candidate.getDate() + safeInterval);

    // Si cae en Sábado (6) y el usuario guarda Shabat (no incluyó 'Sab'), mover al Domingo siguiente (+1 día)
    if (candidate.getDay() === 6 && !saturdayEnabled) {
      candidate.setDate(candidate.getDate() + 1);
    }

    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const targetMidnight = new Date(candidate);
    targetMidnight.setHours(0, 0, 0, 0);

    const daysUntil = Math.max(1, Math.round((targetMidnight.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
    const dateStr = candidate.toLocaleDateString('es-BO', {
      weekday: 'long',
      day: 'numeric',
      month: 'short'
    });

    return { dateStr, daysUntil, targetDate: targetMidnight };
  }

  /**
   * Calcula la fecha exacta del próximo Simulacro de Revancha:
   * el día hábil activo inmediatamente anterior al próximo Simulador Oficial.
   */
  public static getNextRevanchaDate(
    officialTargetDate: Date,
    activeDays: ReadonlyArray<string>
  ): { dateStr: string; daysUntil: number } {
    const dayCodes = ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'];
    const effectiveActive = activeDays.length > 0 ? activeDays : ['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Dom'];
    const now = new Date();
    now.setHours(0, 0, 0, 0);

    let chosen = new Date(officialTargetDate);
    chosen.setDate(chosen.getDate() - 1);

    for (let back = 1; back <= 4; back++) {
      const candidate = new Date(officialTargetDate);
      candidate.setDate(officialTargetDate.getDate() - back);
      candidate.setHours(0, 0, 0, 0);
      const code = dayCodes[candidate.getDay()];
      if (candidate >= now && effectiveActive.includes(code)) {
        chosen = candidate;
        break;
      }
    }

    if (chosen < now) {
      chosen = new Date(now);
    }

    const daysUntil = Math.max(0, Math.round((chosen.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
    const dateStr = chosen.toLocaleDateString('es-BO', {
      weekday: 'long',
      day: 'numeric',
      month: 'short'
    });

    return { dateStr, daysUntil };
  }

  /**
   * Obtiene el resumen completo de la rutina de hoy para el tablero del Plan.
   */
  public static getDailySummary(
    plan: StudentStudyPlan,
    career: CareerAdmissionTarget,
    gapRecord: CareerGapDiagnosticRecord | null
  ): DailyStudyPlanSummary {
    const recommendation = this.calculateRecommendation(plan, career, gapRecord);
    const isShabatToday = new Date().getDay() === 6;
    const isShabatRestActive = isShabatToday && !plan.activeDays.includes('Sab');

    // Elegir la materia prioritaria del día (menor % en diagnóstico o mayor ponderación)
    let prioritySub = career.subjectWeights[0];
    if (gapRecord && gapRecord.hasTakenDiagnostic && gapRecord.subjectBreakdown.length > 0) {
      const weakest = [...gapRecord.subjectBreakdown].sort((a, b) => {
        const pctA = a.maxScore > 0 ? a.scoreObtained / a.maxScore : 1;
        const pctB = b.maxScore > 0 ? b.scoreObtained / b.maxScore : 1;
        return pctA - pctB;
      })[0];
      const matched = career.subjectWeights.find(w => w.subjectId === weakest.subjectId);
      if (matched) prioritySub = matched;
    } else {
      // Ordenar por mayor ponderación
      prioritySub = [...career.subjectWeights].sort((a, b) => b.weightPercentage - a.weightPercentage)[0];
    }

    const nextSim = this.getNextOfficialSimDate(plan.officialSimIntervalDays || 7, plan.activeDays);
    const nextRevancha = this.getNextRevanchaDate(nextSim.targetDate, plan.activeDays);
    const todayProgress = this.getTodayProgress(career.id);

    return {
      recommendation,
      isShabatToday,
      isShabatRestActive,
      prioritySubjectId: prioritySub?.subjectId || 'bio',
      prioritySubjectName: prioritySub?.name || 'Materia Principal',
      prioritySubjectWeight: prioritySub?.weightPercentage || 25,
      nextOfficialSimDateStr: nextSim.dateStr,
      daysUntilNextOfficialSim: nextSim.daysUntil,
      nextRevanchaDateStr: nextRevancha.dateStr,
      daysUntilNextRevancha: nextRevancha.daysUntil,
      todayProgress
    };
  }

  public static getTodayProgress(careerId: string): DailyRoutineProgress {
    const dateKey = getTodayDateKey();
    const defaults: DailyRoutineProgress = {
      dateIso: dateKey,
      completedFlashcardsToday: false,
      flashcardsReviewedToday: 0,
      completedMashalsToday: 0,
      completedMicroSprintToday: false,
      completedRevanchaToday: false,
      revanchaTrapsClearedToday: 0,
      completedOfficialSimToday: false,
      minutesStudiedToday: 0
    };
    try {
      const raw = localStorage.getItem(scopedUserCareerKey(DAILY_PROGRESS_PREFIX, `${careerId}_${dateKey}`));
      if (raw) {
        return { ...defaults, ...JSON.parse(raw) };
      }
    } catch {
      // fallback
    }
    return defaults;
  }

  public static recordFlashcardsCompletedToday(
    careerId: string,
    reviewedCount: number = 10,
    minutesEarned: number = FLASHCARD_DAILY_MINUTES,
    subjectName?: string,
    mashalGoal?: number
  ): DailyRoutineProgress {
    const current = this.getTodayProgress(careerId);
    const addedMinutes = current.completedFlashcardsToday ? 0 : minutesEarned;
    const updated: DailyRoutineProgress = {
      ...current,
      completedFlashcardsToday: true,
      flashcardsReviewedToday: Math.max(current.flashcardsReviewedToday, reviewedCount),
      minutesStudiedToday: current.minutesStudiedToday + addedMinutes
    };
    this.saveTodayProgress(careerId, updated, subjectName, mashalGoal);
    return updated;
  }

  public static recordMashalCompletedToday(
    careerId: string,
    minutesEarned: number = MASHAL_MINUTES_PER_ITEM,
    subjectName?: string,
    mashalGoal?: number
  ): DailyRoutineProgress {
    const current = this.getTodayProgress(careerId);
    const updated: DailyRoutineProgress = {
      ...current,
      completedMashalsToday: current.completedMashalsToday + 1,
      minutesStudiedToday: current.minutesStudiedToday + minutesEarned
    };
    this.saveTodayProgress(careerId, updated, subjectName, mashalGoal);
    return updated;
  }

  public static recordMicroSprintCompletedToday(
    careerId: string,
    minutesEarned: number = 15,
    subjectName?: string,
    mashalGoal?: number
  ): DailyRoutineProgress {
    const current = this.getTodayProgress(careerId);
    const updated: DailyRoutineProgress = {
      ...current,
      completedMicroSprintToday: true,
      minutesStudiedToday: current.minutesStudiedToday + minutesEarned
    };
    this.saveTodayProgress(careerId, updated, subjectName, mashalGoal);
    return updated;
  }

  public static recordRevanchaCompletedToday(
    careerId: string,
    trapsCleared: number = 0,
    minutesEarned: number = 10,
    subjectName?: string,
    mashalGoal?: number
  ): DailyRoutineProgress {
    const current = this.getTodayProgress(careerId);
    const updated: DailyRoutineProgress = {
      ...current,
      completedRevanchaToday: true,
      revanchaTrapsClearedToday: current.revanchaTrapsClearedToday + Math.max(0, trapsCleared),
      minutesStudiedToday: current.minutesStudiedToday + minutesEarned
    };
    this.saveTodayProgress(careerId, updated, subjectName, mashalGoal);
    return updated;
  }

  public static recordOfficialSimCompletedToday(
    careerId: string,
    minutesEarned: number = 120,
    subjectName?: string,
    mashalGoal?: number
  ): DailyRoutineProgress {
    const current = this.getTodayProgress(careerId);
    const updated: DailyRoutineProgress = {
      ...current,
      completedOfficialSimToday: true,
      minutesStudiedToday: current.minutesStudiedToday + minutesEarned
    };
    this.saveTodayProgress(careerId, updated, subjectName, mashalGoal);
    return updated;
  }

  private static saveTodayProgress(
    careerId: string,
    progress: DailyRoutineProgress,
    subjectName: string = 'Materia Principal',
    mashalGoal: number = 8
  ): void {
    try {
      localStorage.setItem(scopedUserCareerKey(DAILY_PROGRESS_PREFIX, `${careerId}_${progress.dateIso}`), JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }

    // Sincronización automática con Supabase (actividades_diarias_progreso)
    if (supabaseWrapper.hasActiveConnection()) {
      const client = supabaseWrapper.getClient();
      if (client) {
        const safeGoal = Math.max(5, mashalGoal);
        const isDone =
          progress.completedFlashcardsToday &&
          progress.completedMashalsToday >= safeGoal &&
          progress.completedMicroSprintToday;
        const hasAnyProgress =
          progress.completedFlashcardsToday ||
          progress.completedMashalsToday > 0 ||
          progress.completedMicroSprintToday ||
          progress.completedRevanchaToday ||
          progress.completedOfficialSimToday;

        const cloudUserId = getActiveCloudUserId();
        if (!cloudUserId) return;
        const basePayload = {
          usuario_id: cloudUserId,
          carrera_id: careerId,
          fecha_iso: progress.dateIso,
          dia_indice: 1,
          materia_foco_nombre: subjectName,
          retos_objetivo: safeGoal,
          retos_completados: progress.completedMashalsToday,
          micro_simulacro_completado: progress.completedMicroSprintToday,
          minutos_estudiados: progress.minutesStudiedToday,
          desbloqueado: true,
          estado: isDone ? 'COMPLETADO' : hasAnyProgress ? 'EN_PROGRESO' : 'PENDIENTE',
          fecha_completado: isDone ? new Date().toISOString() : null,
          ultima_actualizacion: new Date().toISOString()
        };

        client.from('actividades_diarias_progreso').upsert({
          ...basePayload,
          flashcards_objetivo: safeGoal,
          flashcards_completadas: progress.completedFlashcardsToday,
          flashcards_repasadas: progress.flashcardsReviewedToday,
          revancha_completada: progress.completedRevanchaToday,
          revancha_trampas_resueltas: progress.revanchaTrapsClearedToday,
          simulacro_oficial_completado: progress.completedOfficialSimToday
        }, { onConflict: 'usuario_id,carrera_id,fecha_iso' }).then(({ error }) => {
          if (error) {
            // Fallback por si aún no se ejecutó 06_ACTUALIZAR_ACTIVIDADES_PLAN_SELAH.sql
            client.from('actividades_diarias_progreso')
              .upsert(basePayload, { onConflict: 'usuario_id,carrera_id,fecha_iso' })
              .then(({ error: fallbackErr }) => {
                if (fallbackErr) {
                  console.warn('Sync cloud de actividades diarias en espera:', fallbackErr.message);
                }
              });
          }
        });
      }
    }
  }

  /**
   * Hidrata el progreso diario de hoy desde Supabase si existe un registro en la nube.
   */
  public static async hydrateTodayProgressFromDb(careerId: string): Promise<DailyRoutineProgress | null> {
    const cloudUserId = getActiveCloudUserId();
    if (!supabaseWrapper.hasActiveConnection() || !cloudUserId) return null;
    const client = supabaseWrapper.getClient();
    if (!client) return null;

    const dateKey = getTodayDateKey();
    try {
      const { data, error } = await client
        .from('actividades_diarias_progreso')
        .select('*')
        .eq('usuario_id', cloudUserId)
        .eq('carrera_id', careerId)
        .eq('fecha_iso', dateKey)
        .maybeSingle();

      if (error || !data) return null;

      const local = this.getTodayProgress(careerId);
      const merged: DailyRoutineProgress = {
        dateIso: dateKey,
        completedFlashcardsToday: local.completedFlashcardsToday || Boolean(data.flashcards_completadas),
        flashcardsReviewedToday: Math.max(local.flashcardsReviewedToday, Number(data.flashcards_repasadas) || 0),
        completedMashalsToday: Math.max(local.completedMashalsToday, Number(data.retos_completados) || 0),
        completedMicroSprintToday: local.completedMicroSprintToday || Boolean(data.micro_simulacro_completado),
        completedRevanchaToday: local.completedRevanchaToday || Boolean(data.revancha_completada),
        revanchaTrapsClearedToday: Math.max(local.revanchaTrapsClearedToday, Number(data.revancha_trampas_resueltas) || 0),
        completedOfficialSimToday: local.completedOfficialSimToday || Boolean(data.simulacro_oficial_completado),
        minutesStudiedToday: Math.max(local.minutesStudiedToday, Number(data.minutos_estudiados) || 0)
      };

      try {
        localStorage.setItem(scopedUserCareerKey(DAILY_PROGRESS_PREFIX, `${careerId}_${dateKey}`), JSON.stringify(merged));
      } catch {
        // fallback
      }
      return merged;
    } catch {
      return null;
    }
  }

  /**
   * Genera la grilla mensual completa (42 celdas, Lunes a Domingo) con la asignación
   * diaria de materias, simuladores oficiales cada N días y respeto al Shabat.
   */
  public static generateMonthSchedule(
    year: number,
    monthZeroIndexed: number,
    plan: StudentStudyPlan,
    career: CareerAdmissionTarget,
    gapRecord: CareerGapDiagnosticRecord | null
  ): ReadonlyArray<CalendarDaySchedule> {
    const dayCodes = ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'];
    const todayIso = getTodayDateKey();
    const saturdayEnabled = plan.activeDays.includes('Sab');
    const safeInterval = Math.max(3, plan.officialSimIntervalDays || 7);

    // 1. Precalcular fechas de Simuladores Oficiales desde hoy hasta la fecha del examen
    const officialSimDates = new Set<string>();
    const simCursor = new Date();
    simCursor.setHours(0, 0, 0, 0);
    const examLimit = new Date(`${plan.targetExamDate}T00:00:00`);
    for (let step = 0; step < 30; step++) {
      simCursor.setDate(simCursor.getDate() + safeInterval);
      const checkDate = new Date(simCursor);
      if (checkDate.getDay() === 6 && !saturdayEnabled) {
        checkDate.setDate(checkDate.getDate() + 1);
      }
      if (checkDate > examLimit) break;
      const iso = `${checkDate.getFullYear()}-${String(checkDate.getMonth() + 1).padStart(2, '0')}-${String(checkDate.getDate()).padStart(2, '0')}`;
      officialSimDates.add(iso);
    }
    const revanchaDates = computeRevanchaDatesBeforeOfficialSims(
      officialSimDates,
      plan.activeDays,
      getTodayDateKey()
    );

    // 2. Ordenar materias por prioridad (menor rendimiento en diagnóstico o mayor peso)
    const prioritizedSubjects = [...career.subjectWeights].sort((a, b) => {
      if (gapRecord && gapRecord.hasTakenDiagnostic) {
        const diagA = gapRecord.subjectBreakdown.find(s => s.subjectId === a.subjectId);
        const diagB = gapRecord.subjectBreakdown.find(s => s.subjectId === b.subjectId);
        const pctA = diagA && diagA.maxScore > 0 ? diagA.scoreObtained / diagA.maxScore : 1;
        const pctB = diagB && diagB.maxScore > 0 ? diagB.scoreObtained / diagB.maxScore : 1;
        if (Math.abs(pctA - pctB) > 0.05) return pctA - pctB;
      }
      return b.weightPercentage - a.weightPercentage;
    });

    // 3. Construir grilla de 42 días comenzando en Lunes
    const firstDayOfMonth = new Date(year, monthZeroIndexed, 1);
    const startOffset = (firstDayOfMonth.getDay() + 6) % 7; // Lunes = 0, Domingo = 6
    const gridStart = new Date(year, monthZeroIndexed, 1 - startOffset);

    const cells: CalendarDaySchedule[] = [];
    let activeDayCounter = 0;

    for (let i = 0; i < 42; i++) {
      const d = new Date(gridStart);
      d.setDate(gridStart.getDate() + i);
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const dayOfWeek = d.getDay();
      const dayCode = dayCodes[dayOfWeek];
      const isCurrentMonth = d.getMonth() === monthZeroIndexed;
      const isToday = iso === todayIso;
      const isPast = iso < todayIso;
      const isExamDate = iso === plan.targetExamDate;
      const isSabbath = dayOfWeek === 6;
      const isActiveStudyDay = plan.activeDays.includes(dayCode) && iso <= plan.targetExamDate && !isPast;
      const isOfficialSimDay = officialSimDates.has(iso);
      const isRevanchaDay = !isExamDate && !isOfficialSimDay && revanchaDates.has(iso);

      let assignedSubjectName: string | null = null;
      let assignedSubjectWeight: number | null = null;

      if ((isActiveStudyDay || isToday) && prioritizedSubjects.length > 0) {
        const sub = prioritizedSubjects[activeDayCounter % prioritizedSubjects.length];
        assignedSubjectName = sub.name;
        assignedSubjectWeight = sub.weightPercentage;
        activeDayCounter++;
      }

      cells.push({
        dateIso: iso,
        dayNumber: d.getDate(),
        dayCode,
        isCurrentMonth,
        isToday,
        isPast,
        isExamDate,
        isSabbath,
        isActiveStudyDay: plan.activeDays.includes(dayCode),
        isOfficialSimDay,
        isRevanchaDay,
        assignedSubjectName,
        assignedSubjectWeight,
        mashalCount: Math.max(5, plan.dailyMashalGoal || 5),
        estimatedMinutes: plan.dailyStudyMinutes
      });
    }

    return cells;
  }

  /**
   * Genera las próximas N fechas activas de estudio respetando los días del plan (y Shabat).
   */
  private static getNextActiveStudyDates(plan: StudentStudyPlan, count: number): string[] {
    const dayCodes = ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'];
    const active = plan.activeDays.length > 0 ? plan.activeDays : ['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Dom'];
    const dates: string[] = [];
    const cursor = new Date();
    cursor.setHours(0, 0, 0, 0);

    for (let i = 0; i < 90 && dates.length < count; i++) {
      const check = new Date(cursor);
      check.setDate(cursor.getDate() + i);
      const code = dayCodes[check.getDay()];
      if (active.includes(code)) {
        const iso = `${check.getFullYear()}-${String(check.getMonth() + 1).padStart(2, '0')}-${String(check.getDate()).padStart(2, '0')}`;
        dates.push(iso);
      }
    }
    return dates;
  }

  /**
   * Ordena los Retos Socráticos asignándoles su Fecha Planificada según el Plan
   * y adjuntando la Fecha Realizada ("De Hecho") si ya fueron completados.
   */
  public static getOrderedSocraticChallenges(
    challenges: ReadonlyArray<StudyChallenge>,
    plan: StudentStudyPlan,
    completedDates: Record<string, string>
  ): ReadonlyArray<OrderedSocraticChallenge> {
    const sorted = [...challenges].sort((a, b) => {
      if (a.weekNumber !== b.weekNumber) return a.weekNumber - b.weekNumber;
      return a.orderIndex - b.orderIndex;
    });

    const activeDates = this.getNextActiveStudyDates(plan, sorted.length + 2);
    // Asignar el número real de retos por día según dailyMashalGoal
    const perDay = Math.max(1, plan.dailyMashalGoal || 5);

    return sorted.map((challenge, idx) => {
      const dateIndex = Math.min(activeDates.length - 1, Math.floor(idx / perDay));
      return {
        challenge,
        plannedDateIso: activeDates[dateIndex] || getTodayDateKey(),
        completedAtIso: completedDates[challenge.id] || null
      };
    });
  }

  public static recordMicroSprintHistory(
    careerId: string,
    subjectId: string,
    correctCount: number,
    totalCount: number
  ): void {
    const current = this.getMicroSprintHistory(careerId);
    const prev = current[subjectId];
    const updated: Record<string, MicroSprintHistoryEntry> = {
      ...current,
      [subjectId]: {
        lastCompletedAtIso: new Date().toISOString(),
        lastCorrect: correctCount,
        lastTotal: totalCount,
        totalCompleted: (prev?.totalCompleted || 0) + 1
      }
    };
    try {
      localStorage.setItem(scopedUserCareerKey(MICRO_SPRINT_HISTORY_PREFIX, careerId), JSON.stringify(updated));
    } catch {
      // ignore quota errors
    }
  }

  public static getMicroSprintHistory(careerId: string): Record<string, MicroSprintHistoryEntry> {
    try {
      const raw = localStorage.getItem(scopedUserCareerKey(MICRO_SPRINT_HISTORY_PREFIX, careerId));
      if (!raw) return {};
      return JSON.parse(raw);
    } catch {
      return {};
    }
  }

  /**
   * Ordena los Micro-Simulacros (10 preguntas por materia) con Fecha Planificada
   * y Fecha Realizada ("De Hecho"), priorizando materias débiles o de mayor peso.
   */
  public static getOrderedMicroSprints(
    plan: StudentStudyPlan,
    career: CareerAdmissionTarget,
    gapRecord: CareerGapDiagnosticRecord | null
  ): ReadonlyArray<OrderedMicroSprintItem> {
    const history = this.getMicroSprintHistory(career.id);
    const prioritizedSubjects = [...career.subjectWeights].sort((a, b) => {
      if (gapRecord && gapRecord.hasTakenDiagnostic) {
        const diagA = gapRecord.subjectBreakdown.find(s => s.subjectId === a.subjectId);
        const diagB = gapRecord.subjectBreakdown.find(s => s.subjectId === b.subjectId);
        const pctA = diagA && diagA.maxScore > 0 ? diagA.scoreObtained / diagA.maxScore : 1;
        const pctB = diagB && diagB.maxScore > 0 ? diagB.scoreObtained / diagB.maxScore : 1;
        if (Math.abs(pctA - pctB) > 0.05) return pctA - pctB;
      }
      return b.weightPercentage - a.weightPercentage;
    });

    const activeDates = this.getNextActiveStudyDates(plan, prioritizedSubjects.length + 1);

    return prioritizedSubjects.map((sub, idx) => {
      const entry = history[sub.subjectId];
      return {
        subjectId: sub.subjectId,
        subjectName: sub.name,
        weightPercentage: sub.weightPercentage,
        plannedDateIso: activeDates[idx] || getTodayDateKey(),
        lastCompletedAtIso: entry?.lastCompletedAtIso || null,
        lastCorrect: entry?.lastCorrect ?? null,
        lastTotal: entry?.lastTotal ?? null,
        totalCompleted: entry?.totalCompleted || 0
      };
    });
  }

  /**
   * Genera la Agenda Explícita Día por Día (próximos N días hasta el examen)
   * para que ninguna actividad se pierda en cuadritos pequeños de calendario.
   */
  public static generateUpcomingDailyAgenda(
    plan: StudentStudyPlan,
    career: CareerAdmissionTarget,
    gapRecord: CareerGapDiagnosticRecord | null,
    challenges: ReadonlyArray<StudyChallenge>,
    maxDays: number = 14
  ): ReadonlyArray<DailyAgendaEntry> {
    const dayCodes = ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'];
    const saturdayEnabled = plan.activeDays.includes('Sab');
    const safeInterval = Math.max(3, plan.officialSimIntervalDays || 7);
    const history = this.getMicroSprintHistory(career.id);

    // Fechas de Simuladores Oficiales
    const officialSimDates = new Set<string>();
    const simCursor = new Date();
    simCursor.setHours(0, 0, 0, 0);
    const examLimit = new Date(`${plan.targetExamDate}T00:00:00`);
    for (let step = 0; step < 30; step++) {
      simCursor.setDate(simCursor.getDate() + safeInterval);
      const checkDate = new Date(simCursor);
      if (checkDate.getDay() === 6 && !saturdayEnabled) {
        checkDate.setDate(checkDate.getDate() + 1);
      }
      if (checkDate > examLimit) break;
      const iso = `${checkDate.getFullYear()}-${String(checkDate.getMonth() + 1).padStart(2, '0')}-${String(checkDate.getDate()).padStart(2, '0')}`;
      officialSimDates.add(iso);
    }
    const revanchaDates = computeRevanchaDatesBeforeOfficialSims(
      officialSimDates,
      plan.activeDays,
      getTodayDateKey()
    );

    const prioritizedSubjects = [...career.subjectWeights].sort((a, b) => {
      if (gapRecord && gapRecord.hasTakenDiagnostic) {
        const diagA = gapRecord.subjectBreakdown.find(s => s.subjectId === a.subjectId);
        const diagB = gapRecord.subjectBreakdown.find(s => s.subjectId === b.subjectId);
        const pctA = diagA && diagA.maxScore > 0 ? diagA.scoreObtained / diagA.maxScore : 1;
        const pctB = diagB && diagB.maxScore > 0 ? diagB.scoreObtained / diagB.maxScore : 1;
        if (Math.abs(pctA - pctB) > 0.05) return pctA - pctB;
      }
      return b.weightPercentage - a.weightPercentage;
    });

    const entries: DailyAgendaEntry[] = [];
    const baseDate = new Date();
    baseDate.setHours(0, 0, 0, 0);
    let activeSessionIdx = 0;

    for (let offset = 0; offset < maxDays; offset++) {
      const d = new Date(baseDate);
      d.setDate(baseDate.getDate() + offset);
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const dayOfWeek = d.getDay();
      const dayCode = dayCodes[dayOfWeek];
      const isToday = offset === 0;
      const isExamDate = iso === plan.targetExamDate;
      const isSabbath = dayOfWeek === 6;
      const isActive = plan.activeDays.includes(dayCode);
      const isSabbathRest = isSabbath && !isActive;
      const isRestDay = !isActive;
      const isOfficialSimDay = officialSimDates.has(iso);
      const isRevanchaDay = !isExamDate && !isOfficialSimDay && revanchaDates.has(iso);

      const sub = prioritizedSubjects[activeSessionIdx % Math.max(1, prioritizedSubjects.length)] || career.subjectWeights[0];
      const goalCount = Math.max(5, plan.dailyMashalGoal || 5);
      const sameSubChallenges = challenges.filter(
        c => c.subjectCode === sub?.subjectId || (sub?.name && c.subjectName.toLowerCase().includes(sub.name.toLowerCase()))
      );
      const assignedChallengesForDay = sameSubChallenges.length >= goalCount
        ? sameSubChallenges.slice(0, goalCount)
        : sameSubChallenges.length > 0
        ? [...sameSubChallenges, ...challenges.filter(c => c.subjectCode !== sub?.subjectId)].slice(0, goalCount)
        : challenges.slice(0, goalCount);
      const ch = assignedChallengesForDay[0] || (challenges.length > 0 ? challenges[activeSessionIdx % challenges.length] : null);

      if (isActive) {
        activeSessionIdx++;
      }

      const dateFormatted = d.toLocaleDateString('es-BO', {
        weekday: 'long',
        day: 'numeric',
        month: 'long'
      });

      const relativeLabel = offset === 0 ? 'HOY' : offset === 1 ? 'MAÑANA' : `En ${offset} días`;

      entries.push({
        dateIso: iso,
        dateFormatted,
        relativeLabel,
        dayCode,
        isToday,
        isExamDate,
        isSabbathRest,
        isRestDay,
        isOfficialSimDay,
        isRevanchaDay,
        subjectId: sub?.subjectId || 'bio',
        subjectName: sub?.name || 'Materia Principal',
        subjectWeight: sub?.weightPercentage || 25,
        mashalCount: goalCount,
        microSprintQuestions: plan.dailyQuestionGoal || 10,
        estimatedMinutes: plan.dailyStudyMinutes,
        assignedChallenge: ch,
        assignedChallenges: assignedChallengesForDay,
        microSprintCompletedAtIso: history[sub?.subjectId || '']?.lastCompletedAtIso || null
      });

      if (isExamDate) break;
    }

    return entries;
  }
}
