import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { PedagogicalUse } from '../../types/questions';
import { scopedUserKey } from './userSessionScope';

const QUESTION_MEMORY_STORAGE_KEY = 'selah_adaptive_question_memory_v1';
const TOPIC_LADDER_STORAGE_KEY = 'selah_adaptive_topic_ladder_v1';

export type DifficultyLadderLevel = 1 | 2 | 3; // 1: Base (1-2), 2: Intermedio (3), 3: Examen Oficial (4-5)

export interface QuestionMemoryRecord {
  readonly questionId: string;
  readonly careerId: string;
  readonly subjectId: string;
  readonly topicName: string;
  readonly subtopicName?: string;
  readonly difficulty: number;
  readonly timesSeen: number;
  readonly timesCorrect: number;
  readonly lastCorrect: boolean;
  readonly lastSeenAt: string;
}

export interface TopicLadderRecord {
  readonly key: string; // careerId::subjectId::topicKey::subtopicKey
  readonly careerId: string;
  readonly subjectId: string;
  readonly subjectName: string;
  readonly topicId: string;
  readonly topicName: string;
  readonly subtopicId?: string;
  readonly subtopicName?: string;
  readonly ladderLevel: DifficultyLadderLevel;
  readonly masteryPct: number;
  readonly totalAttempts: number;
  readonly totalCorrect: number;
  readonly consecutiveCorrect: number;
  readonly consecutiveWrong: number;
  readonly lastPracticedAt: string;
}

export interface AdaptiveAnswerEvent {
  readonly questionId: string;
  readonly subjectId: string;
  readonly subjectName: string;
  readonly topicId?: string;
  readonly topicName: string;
  readonly subtopicId?: string;
  readonly subtopicName?: string;
  readonly difficulty: number;
  readonly isCorrect: boolean;
}

export interface AdaptiveCandidateQuestion {
  readonly id: string;
  readonly topic: string;
  readonly subtopic?: string;
  readonly difficultyNumeric: number; // 1..5
  readonly pedagogicalUse: PedagogicalUse;
}

function normalizeKey(value?: string | null): string {
  return (value || 'general')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '_');
}

function buildTopicKey(
  careerId: string,
  subjectId: string,
  topicIdOrName: string,
  subtopicIdOrName?: string
): string {
  return `${careerId}::${normalizeKey(subjectId)}::${normalizeKey(topicIdOrName)}::${normalizeKey(
    subtopicIdOrName || 'all'
  )}`;
}

function readLocalQuestionMemory(): Record<string, QuestionMemoryRecord> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(scopedUserKey(QUESTION_MEMORY_STORAGE_KEY));
    return raw ? (JSON.parse(raw) as Record<string, QuestionMemoryRecord>) : {};
  } catch {
    return {};
  }
}

function writeLocalQuestionMemory(map: Record<string, QuestionMemoryRecord>): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(scopedUserKey(QUESTION_MEMORY_STORAGE_KEY), JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

function readLocalTopicLadders(): Record<string, TopicLadderRecord> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(scopedUserKey(TOPIC_LADDER_STORAGE_KEY));
    return raw ? (JSON.parse(raw) as Record<string, TopicLadderRecord>) : {};
  } catch {
    return {};
  }
}

function writeLocalTopicLadders(map: Record<string, TopicLadderRecord>): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(scopedUserKey(TOPIC_LADDER_STORAGE_KEY), JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

function computeNextLadderLevel(
  prevLevel: DifficultyLadderLevel,
  masteryPct: number,
  consecutiveCorrect: number,
  consecutiveWrong: number
): DifficultyLadderLevel {
  // Red de seguridad: si falla 2 seguidas en nivel alto, baja 1 peldaño para reforzar base
  if (consecutiveWrong >= 2 && prevLevel > 1) {
    return (prevLevel - 1) as DifficultyLadderLevel;
  }
  // Subida progresiva: Nivel 1 -> 2 al dominar >= 70% o 2 aciertos seguidos
  if (prevLevel === 1 && (masteryPct >= 70 || consecutiveCorrect >= 2)) {
    return 2;
  }
  // Subida progresiva: Nivel 2 -> 3 (Nivel Examen Oficial) al dominar >= 75% o 3 aciertos seguidos
  if (prevLevel === 2 && (masteryPct >= 75 || consecutiveCorrect >= 3)) {
    return 3;
  }
  return prevLevel;
}

function difficultyDistanceFromLadder(
  difficultyNumeric: number,
  pedagogicalUse: PedagogicalUse,
  ladderLevel: DifficultyLadderLevel
): number {
  if (ladderLevel === 1) {
    const targetDif = 1.5;
    const usePenalty = pedagogicalUse === 'NIVELACION' ? 0 : pedagogicalUse === 'AMBOS' ? 0.5 : 1.5;
    return Math.abs(difficultyNumeric - targetDif) + usePenalty;
  }
  if (ladderLevel === 2) {
    const targetDif = 3;
    const usePenalty = pedagogicalUse === 'AMBOS' ? 0 : 0.4;
    return Math.abs(difficultyNumeric - targetDif) + usePenalty;
  }
  // Nivel 3: priorizar preguntas EXAMEN_OFICIAL de dificultad 4-5
  const targetDif = 4.5;
  const usePenalty = pedagogicalUse === 'EXAMEN_OFICIAL' ? 0 : pedagogicalUse === 'AMBOS' ? 0.5 : 2;
  return Math.abs(difficultyNumeric - targetDif) + usePenalty;
}

export const AdaptiveQuestionEngineService = {
  /**
   * Hidrata la memoria anti-repetición y la escalera de temas desde Supabase.
   */
  async hydrateFromSupabase(careerId: string, subjectId?: string): Promise<void> {
    const client = supabaseWrapper.getClient();
    if (!client) return;

    try {
      const { data: userData } = await client.auth.getUser();
      const userId = userData?.user?.id;
      if (!userId) return;

      let qMemQuery = client
        .from('historial_preguntas_estudiante')
        .select('*')
        .eq('usuario_id', userId)
        .eq('carrera_id', careerId)
        .limit(500);

      if (subjectId) {
        qMemQuery = qMemQuery.eq('materia_id', subjectId);
      }

      const [qMemRes, topicRes] = await Promise.all([
        qMemQuery,
        client
          .from('dominio_temas_estudiante')
          .select('*')
          .eq('usuario_id', userId)
          .eq('carrera_id', careerId)
          .limit(300)
      ]);

      if (!qMemRes.error && Array.isArray(qMemRes.data)) {
        const localMem = readLocalQuestionMemory();
        for (const row of qMemRes.data as any[]) {
          localMem[row.pregunta_id] = {
            questionId: row.pregunta_id,
            careerId: row.carrera_id,
            subjectId: row.materia_id,
            topicName: row.tema_nombre || 'General',
            subtopicName: row.subtema_nombre || undefined,
            difficulty: Number(row.dificultad) || 3,
            timesSeen: Number(row.veces_vista) || 1,
            timesCorrect: Number(row.veces_acertada) || 0,
            lastCorrect: Boolean(row.ultimo_acierto),
            lastSeenAt: row.ultima_vez_en || new Date().toISOString()
          };
        }
        writeLocalQuestionMemory(localMem);
      }

      if (!topicRes.error && Array.isArray(topicRes.data)) {
        const localLadders = readLocalTopicLadders();
        for (const row of topicRes.data as any[]) {
          const key = buildTopicKey(
            row.carrera_id,
            row.materia_id,
            row.tema_id || row.tema_nombre,
            row.subtema_id || row.subtema_nombre
          );
          const existing = localLadders[key];
          localLadders[key] = {
            key,
            careerId: row.carrera_id,
            subjectId: row.materia_id,
            subjectName: row.materia_nombre || row.materia_id,
            topicId: row.tema_id || normalizeKey(row.tema_nombre),
            topicName: row.tema_nombre || 'Tema General',
            subtopicId: row.subtema_id || undefined,
            subtopicName: row.subtema_nombre || undefined,
            ladderLevel: (Math.max(1, Math.min(3, Number(row.nivel_escalera) || 1))) as DifficultyLadderLevel,
            masteryPct: Number(row.porcentaje_dominio) || 0,
            totalAttempts: Number(row.intentos_totales) || 0,
            totalCorrect: Number(row.aciertos_totales) || 0,
            consecutiveCorrect: existing?.consecutiveCorrect || 0,
            consecutiveWrong: existing?.consecutiveWrong || 0,
            lastPracticedAt: row.ultima_practica_en || new Date().toISOString()
          };
        }
        writeLocalTopicLadders(localLadders);
      }
    } catch {
      // Operar silenciosamente con caché local
    }
  },

  /**
   * Registra un lote de respuestas individuales para actualizar la memoria anti-repetición
   * y la escalera de dificultad (1 -> 2 -> 3) por tema/subtema en local y Supabase.
   */
  async recordAnswersBatch(
    careerId: string,
    events: ReadonlyArray<AdaptiveAnswerEvent>
  ): Promise<void> {
    if (events.length === 0) return;
    const nowIso = new Date().toISOString();
    const qMem = readLocalQuestionMemory();
    const ladders = readLocalTopicLadders();

    const updatedQuestionRecords: QuestionMemoryRecord[] = [];
    const updatedLadderRecords: TopicLadderRecord[] = [];

    for (const ev of events) {
      // 1. Memoria por pregunta (anti-repetición)
      const prevQ = qMem[ev.questionId];
      const nextQ: QuestionMemoryRecord = {
        questionId: ev.questionId,
        careerId,
        subjectId: ev.subjectId,
        topicName: ev.topicName || 'General',
        subtopicName: ev.subtopicName,
        difficulty: Math.max(1, Math.min(5, Math.round(ev.difficulty || 3))),
        timesSeen: (prevQ?.timesSeen || 0) + 1,
        timesCorrect: (prevQ?.timesCorrect || 0) + (ev.isCorrect ? 1 : 0),
        lastCorrect: ev.isCorrect,
        lastSeenAt: nowIso
      };
      qMem[ev.questionId] = nextQ;
      updatedQuestionRecords.push(nextQ);

      // 2. Escalera de dificultad por tema/subtema
      const topicId = ev.topicId || normalizeKey(ev.topicName);
      const subtopicId = ev.subtopicId || (ev.subtopicName ? normalizeKey(ev.subtopicName) : undefined);
      const tKey = buildTopicKey(careerId, ev.subjectId, topicId, subtopicId);
      const prevL = ladders[tKey];
      const totalAttempts = (prevL?.totalAttempts || 0) + 1;
      const totalCorrect = (prevL?.totalCorrect || 0) + (ev.isCorrect ? 1 : 0);
      const masteryPct = Math.round((totalCorrect / totalAttempts) * 100);
      const consecutiveCorrect = ev.isCorrect ? (prevL?.consecutiveCorrect || 0) + 1 : 0;
      const consecutiveWrong = !ev.isCorrect ? (prevL?.consecutiveWrong || 0) + 1 : 0;
      const nextLevel = computeNextLadderLevel(
        prevL?.ladderLevel || 1,
        masteryPct,
        consecutiveCorrect,
        consecutiveWrong
      );

      const nextL: TopicLadderRecord = {
        key: tKey,
        careerId,
        subjectId: ev.subjectId,
        subjectName: ev.subjectName || ev.subjectId,
        topicId,
        topicName: ev.topicName || 'Tema General',
        subtopicId,
        subtopicName: ev.subtopicName,
        ladderLevel: nextLevel,
        masteryPct,
        totalAttempts,
        totalCorrect,
        consecutiveCorrect,
        consecutiveWrong,
        lastPracticedAt: nowIso
      };
      ladders[tKey] = nextL;
      updatedLadderRecords.push(nextL);
    }

    writeLocalQuestionMemory(qMem);
    writeLocalTopicLadders(ladders);

    // Sincronizar con Supabase si hay usuario autenticado
    const client = supabaseWrapper.getClient();
    if (!client) return;

    try {
      const { data: userData } = await client.auth.getUser();
      const userId = userData?.user?.id;
      if (!userId) return;

      const uniqueQMap = new Map(updatedQuestionRecords.map(r => [r.questionId, r]));
      const qRows = Array.from(uniqueQMap.values()).map(r => ({
        usuario_id: userId,
        carrera_id: r.careerId,
        materia_id: r.subjectId,
        pregunta_id: r.questionId,
        tema_nombre: r.topicName,
        subtema_nombre: r.subtopicName ?? null,
        dificultad: r.difficulty,
        veces_vista: r.timesSeen,
        veces_acertada: r.timesCorrect,
        ultimo_acierto: r.lastCorrect,
        ultima_vez_en: r.lastSeenAt
      }));

      const uniqueLMap = new Map(updatedLadderRecords.map(r => [r.key, r]));
      const lRows = Array.from(uniqueLMap.values()).map(r => ({
        usuario_id: userId,
        carrera_id: r.careerId,
        materia_id: r.subjectId,
        materia_nombre: r.subjectName,
        tema_id: r.topicId,
        tema_nombre: r.topicName,
        subtema_id: r.subtopicId ?? '',
        subtema_nombre: r.subtopicName ?? null,
        nivel_escalera: r.ladderLevel,
        porcentaje_dominio: r.masteryPct,
        intentos_totales: r.totalAttempts,
        aciertos_totales: r.totalCorrect,
        ultima_practica_en: r.lastPracticedAt,
        fecha_actualizacion: nowIso
      }));

      await Promise.all([
        client
          .from('historial_preguntas_estudiante')
          .upsert(qRows, { onConflict: 'usuario_id,pregunta_id' }),
        client
          .from('dominio_temas_estudiante')
          .upsert(lRows, { onConflict: 'usuario_id,carrera_id,materia_id,tema_id,subtema_id' })
      ]);
    } catch {
      // Caché local ya guardada
    }
  },

  /**
   * Selecciona preguntas usando la cola adaptativa 60/30/10, escalera de dificultad (1 -> 5)
   * y memoria anti-repetición.
   */
  selectAdaptiveQuestions<T extends AdaptiveCandidateQuestion>(
    candidates: ReadonlyArray<T>,
    targetCount: number,
    careerId: string,
    subjectId: string
  ): ReadonlyArray<T> {
    if (candidates.length <= targetCount) {
      return [...candidates].sort((a, b) => a.difficultyNumeric - b.difficultyNumeric);
    }

    const qMem = readLocalQuestionMemory();
    const ladders = readLocalTopicLadders();

    const weakBucket: Array<{ item: T; score: number }> = [];
    const unseenBucket: Array<{ item: T; score: number }> = [];
    const reviewBucket: Array<{ item: T; score: number }> = [];

    for (const item of candidates) {
      const mem = qMem[item.id];
      const tKey = buildTopicKey(careerId, subjectId, item.topic, item.subtopic);
      const ladder = ladders[tKey];
      const targetLevel: DifficultyLadderLevel = ladder?.ladderLevel || 1;

      // Penalización anti-repetición: si ya la acertó >= 2 veces, va al fondo
      const repeatPenalty =
        mem && mem.timesCorrect >= 2
          ? 20 + mem.timesCorrect * 3
          : mem && mem.lastCorrect
          ? 8
          : 0;

      const difDist = difficultyDistanceFromLadder(
        item.difficultyNumeric,
        item.pedagogicalUse,
        targetLevel
      );

      const isFailedOrWeakTopic =
        (mem && !mem.lastCorrect) || (ladder && ladder.masteryPct < 70);
      const isNeverSeen = !mem || mem.timesSeen === 0;

      if (isFailedOrWeakTopic) {
        weakBucket.push({ item, score: difDist + repeatPenalty });
      } else if (isNeverSeen) {
        // Temas/preguntas nuevas: arrancar desde dificultad más baja (1 -> 5)
        unseenBucket.push({ item, score: item.difficultyNumeric + difDist * 0.5 });
      } else {
        reviewBucket.push({ item, score: difDist + repeatPenalty });
      }
    }

    weakBucket.sort((a, b) => a.score - b.score);
    unseenBucket.sort((a, b) => a.score - b.score);
    reviewBucket.sort((a, b) => a.score - b.score);

    const quotaWeak = Math.round(targetCount * 0.6);
    const quotaUnseen = Math.round(targetCount * 0.3);

    const pickedIds = new Set<string>();
    const selected: T[] = [];

    const takeFrom = (bucket: Array<{ item: T; score: number }>, limit: number) => {
      for (const entry of bucket) {
        if (selected.length >= targetCount || limit <= 0) break;
        if (pickedIds.has(entry.item.id)) continue;
        pickedIds.add(entry.item.id);
        selected.push(entry.item);
        limit -= 1;
      }
    };

    takeFrom(weakBucket, quotaWeak);
    takeFrom(unseenBucket, quotaUnseen);
    takeFrom(reviewBucket, targetCount - selected.length);

    // Completar si algún bucket tenía menos preguntas que su cuota
    if (selected.length < targetCount) {
      takeFrom(weakBucket, targetCount - selected.length);
      takeFrom(unseenBucket, targetCount - selected.length);
      takeFrom(reviewBucket, targetCount - selected.length);
    }

    // Ordenar el paquete final de menor a mayor dificultad (rampa progresiva 1 -> 5)
    return selected.sort((a, b) => a.difficultyNumeric - b.difficultyNumeric);
  },

  /**
   * Devuelve el peldaño actual de una materia/carrera para mostrar feedback visual opcional.
   */
  getLadderSummaryForCareer(careerId: string): ReadonlyArray<TopicLadderRecord> {
    const ladders = readLocalTopicLadders();
    return Object.values(ladders)
      .filter(l => l.careerId === careerId)
      .sort((a, b) => a.masteryPct - b.masteryPct);
  },

  /**
   * Evalúa si el desempeño real registrado sugiere re-calibrar la dificultad (1..5) de una pregunta.
   */
  getDifficultyCalibrationSuggestion(
    questionId: string,
    currentDifficulty: number
  ): {
    readonly suggestedDifficulty: 1 | 2 | 3 | 4 | 5;
    readonly accuracyPct: number;
    readonly totalAttempts: number;
    readonly reason: string;
  } | null {
    const memory = readLocalQuestionMemory();
    const records = Object.values(memory).filter(r => r.questionId === questionId);
    const totalAttempts = records.reduce((acc, r) => acc + r.timesSeen, 0);
    if (totalAttempts < 5) return null;

    const totalCorrect = records.reduce((acc, r) => acc + r.timesCorrect, 0);
    const accuracyPct = Math.round((totalCorrect / totalAttempts) * 100);

    if (accuracyPct < 35 && currentDifficulty <= 3) {
      const suggestedDifficulty = (currentDifficulty <= 2 ? 4 : 5) as 4 | 5;
      return {
        suggestedDifficulty,
        accuracyPct,
        totalAttempts,
        reason: `Solo ${accuracyPct}% de acierto en ${totalAttempts} intentos → sugerido subir a Nivel ${suggestedDifficulty}.`
      };
    }

    if (accuracyPct >= 85 && currentDifficulty >= 4) {
      const suggestedDifficulty = (currentDifficulty === 5 ? 3 : 2) as 2 | 3;
      return {
        suggestedDifficulty,
        accuracyPct,
        totalAttempts,
        reason: `${accuracyPct}% de acierto en ${totalAttempts} intentos → sugerido bajar a Nivel ${suggestedDifficulty}.`
      };
    }

    return null;
  }
};
