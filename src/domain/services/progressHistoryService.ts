import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { scopedUserKey } from './userSessionScope';
import { AdaptiveQuestionEngineService } from './adaptiveQuestionEngineService';
import { CompletedExamSummary } from '../../types/exam';
import {
  ProgressActivityType,
  ProgressDateRange,
  ProgressFetchResult,
  ProgressHistoryEntry,
  ProgressImprovementSummary,
  RecordProgressInput,
  SubjectProgressDelta
} from '../../types/progressHistory';

const LOCAL_STORAGE_KEY = 'selah_student_progress_history_v1';

interface SupabaseProgressRow {
  id: string;
  usuario_id: string;
  carrera_id: string;
  institucion_id: string | null;
  tipo_actividad: ProgressActivityType;
  puntaje_porcentaje: number | string;
  puntaje_corte: number | string | null;
  respuestas_correctas: number;
  total_preguntas: number;
  duracion_segundos: number;
  desglose_materias: Record<string, number> | null;
  notas: string | null;
  registrado_en: string;
}

function clampPercentage(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value * 100) / 100));
}

function createEntryId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `prog_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function readAllLocalEntries(): ReadonlyArray<ProgressHistoryEntry> {
  try {
    const raw = localStorage.getItem(scopedUserKey(LOCAL_STORAGE_KEY));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as ProgressHistoryEntry[];
  } catch {
    return [];
  }
}

function writeAllLocalEntries(entries: ReadonlyArray<ProgressHistoryEntry>): void {
  try {
    const sorted = [...entries].sort(
      (a, b) => new Date(b.recordedAt).getTime() - new Date(a.recordedAt).getTime()
    );
    localStorage.setItem(scopedUserKey(LOCAL_STORAGE_KEY), JSON.stringify(sorted.slice(0, 500)));
  } catch {
    // Ignorar error de cuota de almacenamiento local
  }
}

function mapRowToEntry(row: SupabaseProgressRow): ProgressHistoryEntry {
  return {
    id: row.id,
    careerId: row.carrera_id,
    institutionId: row.institucion_id,
    activityType: row.tipo_actividad,
    scorePct: clampPercentage(Number(row.puntaje_porcentaje)),
    cutoffScore: row.puntaje_corte !== null ? Number(row.puntaje_corte) : null,
    correctAnswers: Number(row.respuestas_correctas || 0),
    totalQuestions: Number(row.total_preguntas || 0),
    durationSeconds: Number(row.duracion_segundos || 0),
    subjectBreakdown: row.desglose_materias && typeof row.desglose_materias === 'object'
      ? row.desglose_materias
      : {},
    notes: row.notas,
    recordedAt: row.registrado_en,
    syncStatus: 'SYNCED'
  };
}

function normalizeSubjectBreakdown(
  breakdown?: Readonly<Record<string, number>>
): Readonly<Record<string, number>> {
  if (!breakdown) return {};
  const result: Record<string, number> = {};
  for (const [key, val] of Object.entries(breakdown)) {
    const cleanKey = key.trim();
    if (!cleanKey) continue;
    result[cleanKey] = clampPercentage(Number(val));
  }
  return result;
}

export const ProgressHistoryService = {
  /**
   * Lee entradas locales inmediatamente (útil para renderizado instantáneo antes de sincronizar).
   */
  getLocalEntriesForCareer(careerId: string): ReadonlyArray<ProgressHistoryEntry> {
    return readAllLocalEntries()
      .filter(e => e.careerId === careerId)
      .sort((a, b) => new Date(a.recordedAt).getTime() - new Date(b.recordedAt).getTime());
  },

  /**
   * Guarda una nueva sesión de avance en caché local y la persiste en Supabase si hay sesión activa.
   */
  async recordEntry(input: RecordProgressInput): Promise<ProgressHistoryEntry> {
    const recordedAt = input.recordedAt || new Date().toISOString();
    const localEntry: ProgressHistoryEntry = {
      id: createEntryId(),
      careerId: input.careerId,
      institutionId: input.institutionId ?? null,
      activityType: input.activityType,
      scorePct: clampPercentage(input.scorePct),
      cutoffScore: input.cutoffScore ?? null,
      correctAnswers: Math.max(0, Math.round(input.correctAnswers)),
      totalQuestions: Math.max(0, Math.round(input.totalQuestions)),
      durationSeconds: Math.max(0, Math.round(input.durationSeconds)),
      subjectBreakdown: normalizeSubjectBreakdown(input.subjectBreakdown),
      notes: input.notes ?? null,
      recordedAt,
      syncStatus: 'LOCAL_PENDING'
    };

    const existing = readAllLocalEntries();
    writeAllLocalEntries([localEntry, ...existing]);

    const client = supabaseWrapper.getClient();
    if (!client) return localEntry;

    try {
      const { data: userData } = await client.auth.getUser();
      const userId = userData?.user?.id;
      if (!userId) return localEntry;

      const { data, error } = await client
        .from('historial_avance_estudiante')
        .insert({
          id: localEntry.id,
          usuario_id: userId,
          carrera_id: localEntry.careerId,
          institucion_id: localEntry.institutionId,
          tipo_actividad: localEntry.activityType,
          puntaje_porcentaje: localEntry.scorePct,
          puntaje_corte: localEntry.cutoffScore,
          respuestas_correctas: localEntry.correctAnswers,
          total_preguntas: localEntry.totalQuestions,
          duracion_segundos: localEntry.durationSeconds,
          desglose_materias: localEntry.subjectBreakdown,
          notas: localEntry.notes,
          registrado_en: localEntry.recordedAt
        })
        .select('*')
        .single();

      if (error || !data) {
        return localEntry;
      }

      const syncedEntry = mapRowToEntry(data as SupabaseProgressRow);
      const updatedList = readAllLocalEntries().map(e =>
        e.id === localEntry.id ? syncedEntry : e
      );
      writeAllLocalEntries(updatedList);
      return syncedEntry;
    } catch {
      return localEntry;
    }
  },

  /**
   * Extrae automáticamente puntaje y desglose por materia desde un examen completado.
   */
  async recordFromExamSummary(
    summary: CompletedExamSummary,
    activityType: ProgressActivityType = 'SIMULACRO',
    institutionId: string | null = null
  ): Promise<ProgressHistoryEntry> {
    const subjectStats = new Map<string, { correct: number; total: number }>();

    for (const qr of summary.questionResults) {
      const subjectLabel = (qr.question.subjectName || 'General').trim();
      const curr = subjectStats.get(subjectLabel) || { correct: 0, total: 0 };
      subjectStats.set(subjectLabel, {
        correct: curr.correct + (qr.isCorrect ? 1 : 0),
        total: curr.total + 1
      });
    }

    const subjectBreakdown: Record<string, number> = {};
    for (const [subject, stat] of subjectStats.entries()) {
      if (stat.total > 0) {
        subjectBreakdown[subject] = clampPercentage((stat.correct / stat.total) * 100);
      }
    }

    // Alimentar también la memoria anti-repetición y escalera de temas por cada pregunta respondida
    const adaptiveEvents = summary.questionResults.map(qr => ({
      questionId: qr.question.id,
      subjectId: qr.question.subjectCode,
      subjectName: qr.question.subjectName || qr.question.subjectCode,
      topicId: qr.question.topicId,
      topicName: qr.question.topic || qr.question.subjectName || 'General',
      subtopicId: qr.question.subtopicId,
      subtopicName: qr.question.subtopic,
      difficulty: qr.question.difficultyLevel || 3,
      isCorrect: qr.isCorrect
    }));
    void AdaptiveQuestionEngineService.recordAnswersBatch(summary.career.id, adaptiveEvents);

    return this.recordEntry({
      careerId: summary.career.id,
      institutionId,
      activityType,
      scorePct: summary.rawScorePercentage,
      cutoffScore: summary.career.historicalCutoffScore,
      correctAnswers: summary.correctCount,
      totalQuestions: summary.totalQuestions,
      durationSeconds: summary.totalTimeSpentSeconds,
      subjectBreakdown
    });
  },

  /**
   * Sincroniza entradas locales pendientes y consulta el historial oficial en Supabase.
   */
  async fetchHistoryForCareer(
    careerId: string,
    overrideUserId?: string | null
  ): Promise<ProgressFetchResult> {
    const isInspectingOtherUser = Boolean(overrideUserId);
    const localEntries = isInspectingOtherUser ? [] : this.getLocalEntriesForCareer(careerId);
    const client = supabaseWrapper.getClient();

    if (!client) {
      return {
        entries: localEntries,
        source: 'LOCAL_CACHE',
        syncedPendingCount: 0
      };
    }

    try {
      const { data: userData } = await client.auth.getUser();
      const authUserId = userData?.user?.id;
      const targetUserId = overrideUserId || authUserId;
      if (!targetUserId) {
        return {
          entries: localEntries,
          source: 'LOCAL_CACHE',
          syncedPendingCount: 0
        };
      }

      // 1. Subir entradas pendientes locales de esta carrera (solo si es el usuario propio)
      const pendingLocal = isInspectingOtherUser
        ? []
        : localEntries.filter(e => e.syncStatus === 'LOCAL_PENDING');
      let syncedPendingCount = 0;

      if (pendingLocal.length > 0 && authUserId) {
        const rowsToUpsert = pendingLocal.map(e => ({
          id: e.id,
          usuario_id: authUserId,
          carrera_id: e.careerId,
          institucion_id: e.institutionId ?? null,
          tipo_actividad: e.activityType,
          puntaje_porcentaje: e.scorePct,
          puntaje_corte: e.cutoffScore ?? null,
          respuestas_correctas: e.correctAnswers,
          total_preguntas: e.totalQuestions,
          duracion_segundos: e.durationSeconds,
          desglose_materias: e.subjectBreakdown,
          notas: e.notes ?? null,
          registrado_en: e.recordedAt
        }));

        const { error: upsertErr } = await client
          .from('historial_avance_estudiante')
          .upsert(rowsToUpsert, { onConflict: 'id' });

        if (!upsertErr) {
          syncedPendingCount = pendingLocal.length;
        }
      }

      // 2. Descargar historial completo de la carrera desde Supabase
      const { data, error } = await client
        .from('historial_avance_estudiante')
        .select('*')
        .eq('usuario_id', targetUserId)
        .eq('carrera_id', careerId)
        .order('registrado_en', { ascending: true })
        .limit(200);

      if (error || !data) {
        return {
          entries: localEntries,
          source: 'LOCAL_CACHE',
          syncedPendingCount,
          errorMessage: error?.message
        };
      }

      const remoteEntries = (data as SupabaseProgressRow[]).map(mapRowToEntry);

      if (isInspectingOtherUser) {
        return {
          entries: remoteEntries,
          source: 'SUPABASE',
          syncedPendingCount: 0
        };
      }

      // Mezclar caché local de otras carreras + remoto actualizado de esta carrera
      const remoteIds = new Set(remoteEntries.map(e => e.id));
      const stillPending = pendingLocal.filter(e => !remoteIds.has(e.id));
      const mergedCareerEntries = [...remoteEntries, ...stillPending].sort(
        (a, b) => new Date(a.recordedAt).getTime() - new Date(b.recordedAt).getTime()
      );

      const otherCareersLocal = readAllLocalEntries().filter(e => e.careerId !== careerId);
      writeAllLocalEntries([...otherCareersLocal, ...mergedCareerEntries]);

      return {
        entries: mergedCareerEntries,
        source: 'SUPABASE',
        syncedPendingCount
      };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error de conexión con la base de datos';
      return {
        entries: localEntries,
        source: 'LOCAL_CACHE',
        syncedPendingCount: 0,
        errorMessage: msg
      };
    }
  },

  /**
   * Filtra entradas por rango de fechas y opcionalmente por materia.
   */
  filterEntries(
    entries: ReadonlyArray<ProgressHistoryEntry>,
    range: ProgressDateRange,
    subjectFilter: string | null
  ): ReadonlyArray<ProgressHistoryEntry> {
    const nowMs = Date.now();
    const cutoffMs =
      range === '7D'
        ? nowMs - 7 * 24 * 60 * 60 * 1000
        : range === '30D'
        ? nowMs - 30 * 24 * 60 * 60 * 1000
        : 0;

    return entries
      .filter(entry => {
        const entryMs = new Date(entry.recordedAt).getTime();
        if (cutoffMs > 0 && entryMs < cutoffMs) return false;
        if (subjectFilter && entry.subjectBreakdown[subjectFilter] === undefined) return false;
        return true;
      })
      .sort((a, b) => new Date(a.recordedAt).getTime() - new Date(b.recordedAt).getTime());
  },

  /**
   * Obtiene el valor numérico (global o de una materia) de una entrada.
   */
  getScoreForEntry(entry: ProgressHistoryEntry, subjectFilter: string | null): number {
    if (subjectFilter && entry.subjectBreakdown[subjectFilter] !== undefined) {
      return entry.subjectBreakdown[subjectFilter];
    }
    return entry.scorePct;
  },

  /**
   * Calcula KPIs de mejora real, deltas por materia y materia con mayor progreso.
   */
  computeImprovementSummary(
    allCareerEntries: ReadonlyArray<ProgressHistoryEntry>,
    filteredEntries: ReadonlyArray<ProgressHistoryEntry>,
    cutoffScore: number,
    subjectFilter: string | null
  ): ProgressImprovementSummary {
    const subjectSet = new Set<string>();
    const subjectSeries = new Map<string, number[]>();

    const sortedAll = [...allCareerEntries].sort(
      (a, b) => new Date(a.recordedAt).getTime() - new Date(b.recordedAt).getTime()
    );

    for (const entry of sortedAll) {
      for (const [subName, pct] of Object.entries(entry.subjectBreakdown)) {
        subjectSet.add(subName);
        const arr = subjectSeries.get(subName) || [];
        arr.push(pct);
        subjectSeries.set(subName, arr);
      }
    }

    const subjectDeltas: SubjectProgressDelta[] = Array.from(subjectSeries.entries())
      .map(([subjectName, values]) => {
        const firstPct = values[0];
        const latestPct = values[values.length - 1];
        return {
          subjectName,
          firstPct: Math.round(firstPct),
          latestPct: Math.round(latestPct),
          deltaPct: Math.round(latestPct - firstPct),
          sessionsCount: values.length
        };
      })
      .sort((a, b) => b.deltaPct - a.deltaPct);

    const topImprovedSubject =
      subjectDeltas.find(s => s.sessionsCount >= 2 && s.deltaPct > 0) || null;

    if (filteredEntries.length === 0) {
      return {
        totalSessions: 0,
        firstScore: null,
        latestScore: null,
        deltaPts: 0,
        bestScore: null,
        recent7dAverage: null,
        cutoffScore,
        distanceToCutoff: null,
        availableSubjects: Array.from(subjectSet).sort(),
        subjectDeltas,
        topImprovedSubject
      };
    }

    const scores = filteredEntries.map(e => this.getScoreForEntry(e, subjectFilter));
    const firstScore = Math.round(scores[0]);
    const latestScore = Math.round(scores[scores.length - 1]);
    const bestScore = Math.round(Math.max(...scores));
    const deltaPts = Math.round(latestScore - firstScore);

    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const recentScores = allCareerEntries
      .filter(e => new Date(e.recordedAt).getTime() >= sevenDaysAgo)
      .filter(e => !subjectFilter || e.subjectBreakdown[subjectFilter] !== undefined)
      .map(e => this.getScoreForEntry(e, subjectFilter));

    const recent7dAverage =
      recentScores.length > 0
        ? Math.round(recentScores.reduce((acc, s) => acc + s, 0) / recentScores.length)
        : null;

    return {
      totalSessions: filteredEntries.length,
      firstScore,
      latestScore,
      deltaPts,
      bestScore,
      recent7dAverage,
      cutoffScore,
      distanceToCutoff: Math.round(latestScore - cutoffScore),
      availableSubjects: Array.from(subjectSet).sort(),
      subjectDeltas,
      topImprovedSubject
    };
  },

  /**
   * Elimina los registros locales de una carrera (cuando el usuario purga una carrera).
   */
  purgeLocalEntriesForCareer(careerId: string): void {
    const remaining = readAllLocalEntries().filter(e => e.careerId !== careerId);
    writeAllLocalEntries(remaining);
  }
};
