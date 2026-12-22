/**
 * Servicio persistente de Historial de Calificaciones y Evolución por Campamento.
 * Registra cada intento de lección (nota + ejercicios) y cada intento de Examen Final
 * para mostrar evolución real (nota anterior -> nota actual) al estudiante y a los papás.
 */

export interface TopicAttemptHistoryEntry {
  readonly topicId: string;
  readonly scorePct: number;
  readonly exerciseCount: number;
  readonly timestampIso: string;
}

export interface FinalExamAttemptEntry {
  readonly campId: string;
  readonly scorePct: number;
  readonly correctCount: number;
  readonly totalCount: number;
  readonly passed: boolean;
  readonly timestampIso: string;
}

interface StoredCampHistory {
  readonly topicAttempts: Record<string, TopicAttemptHistoryEntry[]>;
  readonly examAttempts: Record<string, FinalExamAttemptEntry[]>;
}

const HISTORY_STORAGE_KEY = 'selah_camp_grades_history_v1';

function readStore(): StoredCampHistory {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return { topicAttempts: {}, examAttempts: {} };
    const parsed = JSON.parse(raw);
    return {
      topicAttempts: parsed?.topicAttempts || {},
      examAttempts: parsed?.examAttempts || {}
    };
  } catch {
    return { topicAttempts: {}, examAttempts: {} };
  }
}

function writeStore(store: StoredCampHistory): void {
  try {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignorar errores de cuota
  }
}

export class CampProgressHistoryService {
  public static recordTopicAttempt(
    topicId: string,
    scorePct: number,
    exerciseCount: number
  ): void {
    const store = readStore();
    const list = store.topicAttempts[topicId] ? [...store.topicAttempts[topicId]] : [];
    list.push({
      topicId,
      scorePct: Math.round(scorePct),
      exerciseCount: Math.max(1, exerciseCount),
      timestampIso: new Date().toISOString()
    });
    store.topicAttempts[topicId] = list.slice(-20);
    writeStore(store);
  }

  public static recordFinalExamAttempt(
    campId: string,
    scorePct: number,
    correctCount: number,
    totalCount: number,
    passed: boolean
  ): void {
    const store = readStore();
    const list = store.examAttempts[campId] ? [...store.examAttempts[campId]] : [];
    list.push({
      campId,
      scorePct: Math.round(scorePct),
      correctCount,
      totalCount,
      passed,
      timestampIso: new Date().toISOString()
    });
    store.examAttempts[campId] = list.slice(-15);
    writeStore(store);
  }

  public static getTopicAttempts(topicId: string): ReadonlyArray<TopicAttemptHistoryEntry> {
    return readStore().topicAttempts[topicId] || [];
  }

  public static getFinalExamAttempts(campId: string): ReadonlyArray<FinalExamAttemptEntry> {
    return readStore().examAttempts[campId] || [];
  }

  public static getTopicEvolutionSummary(topicId: string): {
    readonly attemptsCount: number;
    readonly totalExercises: number;
    readonly latestScorePct: number | null;
    readonly previousScorePct: number | null;
    readonly deltaPct: number | null;
  } {
    const list = this.getTopicAttempts(topicId);
    if (list.length === 0) {
      return {
        attemptsCount: 0,
        totalExercises: 0,
        latestScorePct: null,
        previousScorePct: null,
        deltaPct: null
      };
    }
    const totalExercises = list.reduce((acc, a) => acc + a.exerciseCount, 0);
    const latest = list[list.length - 1].scorePct;
    const prev = list.length >= 2 ? list[list.length - 2].scorePct : null;
    return {
      attemptsCount: list.length,
      totalExercises,
      latestScorePct: latest,
      previousScorePct: prev,
      deltaPct: prev !== null ? latest - prev : null
    };
  }
}
