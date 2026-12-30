/**
 * Servicio persistente (Supabase-First por usuario + caché local por usuario)
 * de Historial de Calificaciones y Evolución por Campamento.
 */
import { getActiveCloudUserId, scopedUserKey } from './userSessionScope';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';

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
    const raw = localStorage.getItem(scopedUserKey(HISTORY_STORAGE_KEY));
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
    localStorage.setItem(scopedUserKey(HISTORY_STORAGE_KEY), JSON.stringify(store));
  } catch {
    // Ignorar errores de cuota
  }
}

export class CampProgressHistoryService {
  public static recordTopicAttempt(
    topicId: string,
    scorePct: number,
    exerciseCount: number,
    campId: string = 'camp'
  ): void {
    const nowIso = new Date().toISOString();
    const cleanScore = Math.round(scorePct);
    const cleanCount = Math.max(1, exerciseCount);

    const store = readStore();
    const list = store.topicAttempts[topicId] ? [...store.topicAttempts[topicId]] : [];
    list.push({
      topicId,
      scorePct: cleanScore,
      exerciseCount: cleanCount,
      timestampIso: nowIso
    });
    store.topicAttempts[topicId] = list.slice(-20);
    writeStore(store);

    const cloudUserId = getActiveCloudUserId();
    if (!cloudUserId || !supabaseWrapper.hasActiveConnection()) return;
    const client = supabaseWrapper.getClient();
    if (!client) return;

    void client
      .from('campamentos_historial_notas')
      .insert({
        usuario_id: cloudUserId,
        tipo: 'TEMA',
        campamento_id: campId,
        tema_id: topicId,
        nota_pct: cleanScore,
        aciertos: Math.round((cleanScore / 100) * cleanCount),
        total_ejercicios: cleanCount,
        aprobado: cleanScore >= 70,
        fecha_creacion: nowIso
      })
      .then(() => undefined, () => undefined);
  }

  public static recordFinalExamAttempt(
    campId: string,
    scorePct: number,
    correctCount: number,
    totalCount: number,
    passed: boolean
  ): void {
    const nowIso = new Date().toISOString();
    const cleanScore = Math.round(scorePct);

    const store = readStore();
    const list = store.examAttempts[campId] ? [...store.examAttempts[campId]] : [];
    list.push({
      campId,
      scorePct: cleanScore,
      correctCount,
      totalCount,
      passed,
      timestampIso: nowIso
    });
    store.examAttempts[campId] = list.slice(-15);
    writeStore(store);

    const cloudUserId = getActiveCloudUserId();
    if (!cloudUserId || !supabaseWrapper.hasActiveConnection()) return;
    const client = supabaseWrapper.getClient();
    if (!client) return;

    void client
      .from('campamentos_historial_notas')
      .insert({
        usuario_id: cloudUserId,
        tipo: 'EXAMEN_FINAL',
        campamento_id: campId,
        tema_id: null,
        nota_pct: cleanScore,
        aciertos: correctCount,
        total_ejercicios: totalCount,
        aprobado: passed,
        fecha_creacion: nowIso
      })
      .then(() => undefined, () => undefined);
  }

  public static async hydrateFromCloud(): Promise<boolean> {
    const cloudUserId = getActiveCloudUserId();
    if (!cloudUserId || !supabaseWrapper.hasActiveConnection()) return false;
    const client = supabaseWrapper.getClient();
    if (!client) return false;

    try {
      const { data, error } = await client
        .from('campamentos_historial_notas')
        .select('tipo, campamento_id, tema_id, nota_pct, aciertos, total_ejercicios, aprobado, fecha_creacion')
        .eq('usuario_id', cloudUserId)
        .order('fecha_creacion', { ascending: true })
        .limit(300);

      if (error || !Array.isArray(data) || data.length === 0) return false;

      const localStore = readStore();
      const topicAttempts: Record<string, TopicAttemptHistoryEntry[]> = {
        ...localStore.topicAttempts
      };
      const examAttempts: Record<string, FinalExamAttemptEntry[]> = {
        ...localStore.examAttempts
      };

      for (const row of data) {
        const ts = String(row.fecha_creacion || new Date().toISOString());
        if (row.tipo === 'TEMA' && row.tema_id) {
          const tid = String(row.tema_id);
          const list = topicAttempts[tid] ? [...topicAttempts[tid]] : [];
          if (!list.some(item => item.timestampIso === ts)) {
            list.push({
              topicId: tid,
              scorePct: Number(row.nota_pct || 0),
              exerciseCount: Number(row.total_ejercicios || 5),
              timestampIso: ts
            });
            list.sort(
              (a, b) => new Date(a.timestampIso).getTime() - new Date(b.timestampIso).getTime()
            );
            topicAttempts[tid] = list.slice(-20);
          }
        } else if (row.tipo === 'EXAMEN_FINAL' && row.campamento_id) {
          const cid = String(row.campamento_id);
          const list = examAttempts[cid] ? [...examAttempts[cid]] : [];
          if (!list.some(item => item.timestampIso === ts)) {
            list.push({
              campId: cid,
              scorePct: Number(row.nota_pct || 0),
              correctCount: Number(row.aciertos || 0),
              totalCount: Number(row.total_ejercicios || 10),
              passed: Boolean(row.aprobado),
              timestampIso: ts
            });
            list.sort(
              (a, b) => new Date(a.timestampIso).getTime() - new Date(b.timestampIso).getTime()
            );
            examAttempts[cid] = list.slice(-15);
          }
        }
      }

      writeStore({ topicAttempts, examAttempts });
      return true;
    } catch {
      return false;
    }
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
