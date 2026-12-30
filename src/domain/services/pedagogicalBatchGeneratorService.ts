import type {
  DeepSeekConfig,
  IngestedQuestionItem,
  ReadingContextItem
} from './deepseekIngestionService';
import {
  ChallengeOptionJson,
  GeneratedSocraticChallengeItem,
  GeneratedTutorFaqItem,
  OfficialBookMetadata,
  PedagogicalBatchProgress,
  SocraticGuideStep,
  TutorFaqCategory
} from '../../types/ingestionPedagogy';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { ReadingComprehensionHelperService } from './readingComprehensionHelperService';

const CHECKPOINT_STORAGE_KEY = 'SELAH_PEDAGOGY_CHECKPOINT_V1';

interface ConceptFamilyGroup {
  readonly familyId: string;
  readonly primaryQuestion: IngestedQuestionItem;
  readonly existingVariants: ReadonlyArray<IngestedQuestionItem>;
}

interface StoredCheckpoint {
  readonly signature: string;
  readonly updatedAtIso: string;
  readonly socraticChallenges: ReadonlyArray<GeneratedSocraticChallengeItem>;
  readonly tutorFaqs: ReadonlyArray<GeneratedTutorFaqItem>;
  readonly tokensUsed: number;
  readonly tokensSavedEstimate: number;
  readonly costUsd: number;
}

const VALID_LETTERS: ReadonlyArray<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];

const VALID_FAQ_CATEGORIES: ReadonlySet<TutorFaqCategory> = new Set([
  'ACADEMICA',
  'TRAMPA_DISTRACTOR',
  'ESTRATEGIA_TIEMPO',
  'CONVOCATORIA_ADMISION',
  'BLOQUEO_SOCIOEMOCIONAL',
  'METODO_ESTUDIO'
]);

function escapeSql(text: string | null | undefined): string {
  if (!text) return '';
  return String(text).replace(/'/g, "''");
}

function sanitizeSlug(input: string, maxLen: number = 36): string {
  return (input || 'item')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, maxLen) || 'item';
}

function normalizeKeyword(word: string): string {
  return word
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, '')
    .trim();
}

function mapDifficultyToLabel(level: number): 'BASICO' | 'INTERMEDIO' | 'AVANZADO' {
  if (level <= 2) return 'BASICO';
  if (level >= 4) return 'AVANZADO';
  return 'INTERMEDIO';
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function truncateForPrompt(text: string | undefined, maxChars: number): string {
  if (!text) return '';
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxChars) return cleaned;
  return `${cleaned.slice(0, maxChars - 1)}…`;
}

/**
 * Servicio dedicado a la generación optimizada en tokens y blindada contra cortes
 * de Retos Socráticos (catalogo_retos_socraticos) y Consultas Frecuentes de Isa
 * (consultas_frecuentes_tutor), más exportación SQL / Supabase para las capas 4, 8 y 9.
 */
export class PedagogicalBatchGeneratorService {
  /**
   * Construye el ID determinístico de un libro oficial.
   */
  public static buildBookId(institutionId: string, title: string, year?: string): string {
    const instSlug = sanitizeSlug(institutionId, 16);
    const titleSlug = sanitizeSlug(title, 32);
    const yearSlug = year ? `-${sanitizeSlug(year, 8)}` : '';
    return `libro-${instSlug}-${titleSlug}${yearSlug}`;
  }

  /**
   * Agrupa preguntas por familia conceptual para evitar gastar tokens en duplicados.
   */
  public static groupByConceptFamily(
    questions: ReadonlyArray<IngestedQuestionItem>
  ): ReadonlyArray<ConceptFamilyGroup> {
    const map = new Map<string, IngestedQuestionItem[]>();

    questions.forEach(q => {
      const readingFamily = ReadingComprehensionHelperService.resolveReadingFamilyAndTip({
        subjectId: q.subjectId,
        subjectName: q.subjectName,
        questionLatex: q.questionLatex,
        hasReadingContext: Boolean(q.readingContextId || q.readingContextTitle),
        readingContextId: q.readingContextId,
        readingContextTitle: q.readingContextTitle
      });

      const famId =
        readingFamily?.familyId ||
        (q.conceptFamilyId && q.conceptFamilyId.trim()) ||
        `fam-${sanitizeSlug(q.subtopicId || q.topicId, 34)}`;
      const list = map.get(famId) || [];
      list.push(q);
      map.set(famId, list);
    });

    const groups: ConceptFamilyGroup[] = [];
    map.forEach((items, familyId) => {
      const sorted = [...items].sort((a, b) => {
        if (a.isPrimaryQuestion && !b.isPrimaryQuestion) return -1;
        if (!a.isPrimaryQuestion && b.isPrimaryQuestion) return 1;
        return (a.variantNumber || 1) - (b.variantNumber || 1);
      });
      groups.push({
        familyId,
        primaryQuestion: sorted[0],
        existingVariants: sorted.slice(1)
      });
    });

    return groups;
  }

  /**
   * Firma única del conjunto de preguntas para reanudar checkpoints sin colisiones.
   */
  public static buildBatchSignature(
    institutionId: string,
    questions: ReadonlyArray<IngestedQuestionItem>
  ): string {
    const head = questions.slice(0, 5).map(q => q.id).join('|');
    return `${institutionId}::${questions.length}::${head}`;
  }

  public static loadCheckpoint(signature: string): StoredCheckpoint | null {
    try {
      const raw = localStorage.getItem(CHECKPOINT_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as StoredCheckpoint;
      if (parsed.signature !== signature) return null;
      return parsed;
    } catch {
      return null;
    }
  }

  public static saveCheckpoint(checkpoint: StoredCheckpoint): void {
    try {
      localStorage.setItem(CHECKPOINT_STORAGE_KEY, JSON.stringify(checkpoint));
    } catch {
      // Ignorar si excede cuota de localStorage
    }
  }

  public static clearCheckpoint(): void {
    try {
      localStorage.removeItem(CHECKPOINT_STORAGE_KEY);
    } catch {
      // ignore
    }
  }

  /**
   * Rescata arrays u objetos JSON incluso si la respuesta del LLM se cortó a medias.
   */
  public static extractAndRepairJson<T = any>(rawText: string): { items: T[]; wasRepaired: boolean } {
    const cleaned = (rawText || '')
      .replace(/```json\s*/gi, '')
      .replace(/```\s*/g, '')
      .trim();

    if (!cleaned) return { items: [], wasRepaired: false };

    // Intento 1: Parseo directo
    try {
      const parsed = JSON.parse(cleaned);
      if (Array.isArray(parsed)) return { items: parsed, wasRepaired: false };
      if (parsed && Array.isArray(parsed.items)) return { items: parsed.items, wasRepaired: false };
      if (parsed && Array.isArray(parsed.retos)) return { items: parsed.retos, wasRepaired: false };
      if (parsed && Array.isArray(parsed.faqs)) return { items: parsed.faqs, wasRepaired: false };
    } catch {
      // Continuar a reparación progresiva
    }

    // Intento 2: Extraer array JSON completo entre corchetes
    const firstBracket = cleaned.indexOf('[');
    const lastBracket = cleaned.lastIndexOf(']');
    if (firstBracket !== -1 && lastBracket > firstBracket) {
      try {
        const parsed = JSON.parse(cleaned.slice(firstBracket, lastBracket + 1));
        if (Array.isArray(parsed)) return { items: parsed, wasRepaired: false };
      } catch {
        // Continuar a rescate objeto por objeto
      }
    }

    // Intento 3: Rescate anti-corte (extraer cada objeto completo {...} dentro del array truncado)
    if (firstBracket === -1) return { items: [], wasRepaired: true };

    const slice = cleaned.slice(firstBracket + 1);
    const recovered: T[] = [];
    let depth = 0;
    let inString = false;
    let escapeNext = false;
    let objStart = -1;

    for (let i = 0; i < slice.length; i++) {
      const ch = slice[i];
      if (escapeNext) {
        escapeNext = false;
        continue;
      }
      if (ch === '\\' && inString) {
        escapeNext = true;
        continue;
      }
      if (ch === '"') {
        inString = !inString;
        continue;
      }
      if (inString) continue;

      if (ch === '{') {
        if (depth === 0) objStart = i;
        depth++;
      } else if (ch === '}') {
        depth--;
        if (depth === 0 && objStart !== -1) {
          const candidate = slice.slice(objStart, i + 1);
          try {
            recovered.push(JSON.parse(candidate) as T);
          } catch {
            // Ignorar objeto corrupto individual
          }
          objStart = -1;
        }
      }
    }

    return { items: recovered, wasRepaired: true };
  }

  /**
   * Wrapper resiliente de llamada a DeepSeek con reintentos exponenciales,
   * detección de truncado (finish_reason === 'length') y timeout controlado.
   */
  private static async callDeepSeekResilient(params: {
    config: DeepSeekConfig;
    systemPrompt: string;
    userPayload: string;
    maxTokens: number;
    temperature?: number;
    onRetry?: () => void;
  }): Promise<{
    content: string;
    tokensUsed: number;
    costUsd: number;
    truncated: boolean;
  }> {
    const endpoint = `${params.config.baseUrl.replace(/\/+$/, '')}/chat/completions`;
    const maxAttempts = 3;
    let lastError: Error | null = null;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 55_000);

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          signal: controller.signal,
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${params.config.apiKey.trim()}`
          },
          body: JSON.stringify({
            model: params.config.model,
            messages: [
              { role: 'system', content: params.systemPrompt },
              { role: 'user', content: params.userPayload }
            ],
            response_format: { type: 'json_object' },
            temperature: params.temperature ?? 0.25,
            max_tokens: params.maxTokens
          })
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          const errText = await response.text().catch(() => '');
          // Reintentar en errores transitorios 429 / 5xx
          if ((response.status === 429 || response.status >= 500) && attempt < maxAttempts) {
            params.onRetry?.();
            await sleep(1200 * Math.pow(2, attempt - 1));
            continue;
          }
          throw new Error(`DeepSeek HTTP ${response.status}: ${errText.slice(0, 180)}`);
        }

        const data = await response.json();
        const choice = data?.choices?.[0];
        const content: string = choice?.message?.content || '{"items":[]}';
        const finishReason: string = choice?.finish_reason || 'stop';
        const promptTokens = Number(data?.usage?.prompt_tokens || 0);
        const completionTokens = Number(data?.usage?.completion_tokens || 0);
        const tokensUsed = Number(data?.usage?.total_tokens || promptTokens + completionTokens || 800);
        // Costo real DeepSeek chat (~$0.14/1M input + $0.28/1M output)
        const costUsd = (promptTokens / 1_000_000) * 0.14 + (completionTokens / 1_000_000) * 0.28;

        return {
          content,
          tokensUsed,
          costUsd: costUsd > 0 ? costUsd : (tokensUsed / 1_000_000) * 0.2,
          truncated: finishReason === 'length'
        };
      } catch (err: any) {
        clearTimeout(timeoutId);
        lastError = err instanceof Error ? err : new Error(String(err));
        if (attempt < maxAttempts) {
          params.onRetry?.();
          await sleep(1400 * Math.pow(2, attempt - 1));
          continue;
        }
      }
    }

    throw lastError || new Error('Error de red al conectar con DeepSeek');
  }

  /**
   * Convierte una pregunta ya existente en Reto Socrático a 0 tokens.
   */
  private static buildChallengeFromQuestion(
    q: IngestedQuestionItem,
    familyId: string,
    ordenEnFamilia: number,
    parentId: string | null
  ): GeneratedSocraticChallengeItem {
    const cleanFam = sanitizeSlug(familyId, 34);
    const id = `reto-${cleanFam}-${ordenEnFamilia}`;
    const correctOpt = q.options.find(o => o.isCorrect)?.label || 'A';
    const opciones: ChallengeOptionJson[] = VALID_LETTERS.map(letra => {
      const found = q.options.find(o => o.label === letra);
      return {
        id: letra,
        texto: found?.textLatex || `Alternativa ${letra}`
      };
    });

    const readingMatch = ReadingComprehensionHelperService.resolveReadingFamilyAndTip({
      subjectId: q.subjectId,
      subjectName: q.subjectName,
      questionLatex: q.questionLatex,
      hasReadingContext: Boolean(q.readingContextId || q.readingContextTitle),
      readingContextId: q.readingContextId,
      readingContextTitle: q.readingContextTitle
    });
    const readingShortTitle = q.readingContextTitle
      ? `${q.readingContextTitle.split(':')[0].trim().slice(0, 34)} · `
      : '';
    const displayLabel = readingMatch
      ? `📖 ${readingShortTitle}${readingMatch.skillTip.name}`
      : q.subtopicName || q.topicName;

    return {
      id,
      materiaId: q.subjectId,
      temaId: q.topicId,
      subtemaId: q.subtopicId || `${q.topicId}-sub1`,
      familiaConceptoId: familyId,
      retoPadreId: ordenEnFamilia === 1 ? null : parentId,
      esRetoPrincipal: ordenEnFamilia === 1,
      ordenEnFamilia,
      titulo:
        ordenEnFamilia === 1
          ? `Reto: ${displayLabel}`
          : `Gemelo #${ordenEnFamilia - 1}: ${displayLabel}`,
      enunciadoProblema: q.questionLatex,
      opciones,
      opcionCorrecta: VALID_LETTERS.includes(correctOpt as any) ? (correctOpt as 'A' | 'B' | 'C' | 'D') : 'A',
      trampaTipica: q.trapAnalysis || 'Lectura apresurada o confusión de términos clave.',
      solucionPasoAPaso: q.stepByStepSolution || 'Aplicar el principio oficial del subtema.',
      tipExamen:
        q.examTip?.trim() ||
        readingMatch?.skillTip.universalTip ||
        'Identifica el verbo rector y descarta distractores extremos.',
      reglaDeOro: q.goldenRule || 'Verifica las condiciones del enunciado antes de marcar.',
      analogiaMashal: q.mashalAnalogy || 'Como revisar el plano antes de construir cada muro.',
      dificultad: mapDifficultyToLabel(q.difficultyLevel),
      sourceQuestionId: q.id
    };
  }

  /**
   * Genera la tabla `catalogo_retos_socraticos` (Reto Principal a 0 tokens + Gemelos por micro-lotes).
   * Optimiza tokens reutilizando preguntas existentes, minificando claves JSON y guardando checkpoints.
   */
  public static async generateSocraticChallengesBatch(params: {
    institutionId: string;
    questions: ReadonlyArray<IngestedQuestionItem>;
    existingChallenges?: ReadonlyArray<GeneratedSocraticChallengeItem>;
    twinsPerFamily: number; // -1 = Automático (solo los necesarios, 0..3), 0 = solo banco actual, 1..4 = máximo N gemelos
    config: DeepSeekConfig;
    shouldStop: () => boolean;
    onProgress: (progress: PedagogicalBatchProgress, currentItems: GeneratedSocraticChallengeItem[]) => void;
  }): Promise<{
    challenges: GeneratedSocraticChallengeItem[];
    tokensUsed: number;
    tokensSavedEstimate: number;
    costUsd: number;
    wasPaused: boolean;
  }> {
    const families = this.groupByConceptFamily(params.questions);
    const isAutoMode = params.twinsPerFamily < 0;
    const maxTwinsCap = isAutoMode ? 3 : Math.min(4, Math.max(0, params.twinsPerFamily));
    const totalPerFamily = 1 + maxTwinsCap;
    const signature = this.buildBatchSignature(params.institutionId, params.questions);

    // Partir de retos ya generados para reanudación 0-desperdicio
    const byKey = new Map<string, GeneratedSocraticChallengeItem>();
    (params.existingChallenges || []).forEach(c => {
      byKey.set(`${c.familiaConceptoId}::${c.ordenEnFamilia}`, c);
    });

    let tokensUsed = 0;
    let tokensSavedEstimate = 0;
    let costUsd = 0;
    let retriesCount = 0;
    let completedFamilies = 0;
    let wasPaused = false;

    const existingCheckpoint = this.loadCheckpoint(signature);

    // 1. Fase Cero-Tokens: crear Reto Principal (orden 1) y variantes ya presentes en el banco
    const familiesNeedingAi: Array<{
      group: ConceptFamilyGroup;
      parentId: string;
      neededOrders: number[];
    }> = [];

    families.forEach(group => {
      const primary = this.buildChallengeFromQuestion(group.primaryQuestion, group.familyId, 1, null);
      const primaryKey = `${group.familyId}::1`;
      if (!byKey.has(primaryKey)) {
        byKey.set(primaryKey, primary);
        tokensSavedEstimate += 520; // ~520 tokens ahorrados al reutilizar pregunta principal ya enriquecida
      }

      // Reutilizar TODAS las variantes reales ya existentes en el banco (sin corte artificial en 5)
      group.existingVariants.forEach((variantQ, idx) => {
        const order = idx + 2;
        const vKey = `${group.familyId}::${order}`;
        if (!byKey.has(vKey)) {
          byKey.set(vKey, this.buildChallengeFromQuestion(variantQ, group.familyId, order, primary.id));
          tokensSavedEstimate += 500;
        }
      });

      const isNonProceduralSubject = (q: IngestedQuestionItem): boolean => {
        if (
          ReadingComprehensionHelperService.isReadingSubjectOrContext({
            subjectId: q.subjectId,
            subjectName: q.subjectName,
            hasReadingContext: Boolean(q.readingContextId || q.readingContextTitle)
          })
        ) {
          return true;
        }
        const norm = `${q.subjectId} ${q.subjectName}`
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '');
        return (
          norm.includes('conocimientos generales') ||
          norm.includes('socioemocional') ||
          norm.includes('juicio situacional') ||
          norm.includes('historia') ||
          norm.includes('geografia') ||
          norm.includes('ley 070') ||
          norm.includes('civica')
        );
      };

      const neededOrders: number[] = [];
      if (maxTwinsCap > 0) {
        const existingInFamily = Array.from(byKey.keys()).filter(k => k.startsWith(`${group.familyId}::`)).length;
        // En modo Automático: NUNCA forzar gemelos IA en Comprensión Lectora ni materias teóricas;
        // y en Ciencias/Lógica solo completar si la familia tiene apenas 1 pregunta real.
        const skipInAuto =
          isAutoMode && (isNonProceduralSubject(group.primaryQuestion) || existingInFamily >= 2);
        if (!skipInAuto) {
          const targetTotal = isAutoMode ? Math.min(3, totalPerFamily) : totalPerFamily;
          for (let ord = 2; ord <= targetTotal; ord++) {
            if (!byKey.has(`${group.familyId}::${ord}`)) {
              neededOrders.push(ord);
            }
          }
        }
      }

      if (neededOrders.length === 0) {
        completedFamilies++;
      } else {
        familiesNeedingAi.push({ group, parentId: primary.id, neededOrders });
      }
    });

    const emitState = (statusMessage: string) => {
      const sorted = this.sortChallengesForFk(Array.from(byKey.values()));
      params.onProgress(
        {
          phase: 'SOCRATIC_CHALLENGES',
          completedFamilies,
          totalFamilies: families.length,
          itemsGenerated: sorted.length,
          tokensUsed,
          tokensSavedEstimate,
          costUsd,
          statusMessage,
          retriesCount
        },
        sorted
      );
      this.saveCheckpoint({
        signature,
        updatedAtIso: new Date().toISOString(),
        socraticChallenges: sorted,
        tutorFaqs: existingCheckpoint?.tutorFaqs || [],
        tokensUsed,
        tokensSavedEstimate,
        costUsd
      });
    };

    emitState(
      `Retos principales reutilizados a 0 tokens (${tokensSavedEstimate.toLocaleString()} tokens ahorrados). Generando gemelos para ${familiesNeedingAi.length} familias...`
    );

    const hasApiKey = Boolean(params.config.apiKey.trim());

    // Micro-lotes de 1 familia a la vez para evitar 100% los cortes por longitud
    for (let idx = 0; idx < familiesNeedingAi.length; idx++) {
      if (params.shouldStop()) {
        wasPaused = true;
        emitState(`Pausado con checkpoint guardado (${completedFamilies}/${families.length} familias). Puedes reanudar sin perder tokens.`);
        break;
      }

      const task = familiesNeedingAi[idx];
      const { group, parentId, neededOrders } = task;
      const baseQ = group.primaryQuestion;

      emitState(
        `Generando ${neededOrders.length} gemelo(s) Mashal para familia ${idx + 1}/${familiesNeedingAi.length}: "${truncateForPrompt(baseQ.subtopicName || baseQ.topicName, 45)}"...`
      );

      if (!hasApiKey) {
        // En modo offline o sin API key: no forzar copias repetidas si es modo automático o 0
        if (!isAutoMode && maxTwinsCap > 0) {
          neededOrders.forEach((order, nIdx) => {
            const correctLetter = VALID_LETTERS[(order + nIdx) % 4];
            const fallbackItem: GeneratedSocraticChallengeItem = {
              id: `reto-${sanitizeSlug(group.familyId, 34)}-${order}`,
              materiaId: baseQ.subjectId,
              temaId: baseQ.topicId,
              subtemaId: baseQ.subtopicId || `${baseQ.topicId}-sub1`,
              familiaConceptoId: group.familyId,
              retoPadreId: parentId,
              esRetoPrincipal: false,
              ordenEnFamilia: order,
              titulo: `Gemelo #${order - 1}: ${baseQ.subtopicName || baseQ.topicName}`,
              enunciadoProblema: `[Variante Isomórfica ${order - 1}] ${baseQ.questionLatex}`,
              opciones: VALID_LETTERS.map(l => ({
                id: l,
                texto: baseQ.options.find(o => o.label === l)?.textLatex || `Opción ${l}`
              })),
              opcionCorrecta: correctLetter,
              trampaTipica: baseQ.trapAnalysis,
              solucionPasoAPaso: baseQ.stepByStepSolution,
              tipExamen: baseQ.examTip,
              reglaDeOro: baseQ.goldenRule,
              analogiaMashal: baseQ.mashalAnalogy,
              dificultad: mapDifficultyToLabel(baseQ.difficultyLevel)
            };
            byKey.set(`${group.familyId}::${order}`, fallbackItem);
          });
        }
        completedFamilies++;
        emitState(`Familia ${completedFamilies}/${families.length} procesada en modo offline.`);
        continue;
      }

      // En modo Automático, 1 sola llamada decide cuántos gemelos son realmente necesarios (0..3).
      // En modo tope fijo >2, dividir en bloques de 2 para evitar truncamiento.
      const subChunks: number[][] = isAutoMode ? [neededOrders] : [];
      if (!isAutoMode) {
        for (let c = 0; c < neededOrders.length; c += 2) {
          subChunks.push(neededOrders.slice(c, c + 2));
        }
      }

      const systemPrompt =
        `Eres psicómetra de Selah Bolivia. Evalúa si la pregunta base y su "tipFijo" admiten ejercicios GEMELOS ISOMÓRFICOS útiles (NO obligatorios). ` +
        `CRITERIO DE CALIDAD: ` +
        `1) Crea SOLO los gemelos realmente necesarios (de 0 hasta el máximo en "generar"): ` +
        `   - 0 gemelos ({"items":[]}) si es un dato literal único de lectura, fecha/nombre único o definición cerrada donde inventar variantes sería repetitivo o forzado. ` +
        `   - 1 o 2 gemelos si es un concepto, análisis o regla aplicable a otro escenario distinto. ` +
        `   - 2 o 3 gemelos si es razonamiento lógico/matemático/físico/químico con nuevos datos numéricos. ` +
        `2) Todo gemelo creado DEBE resolverse aplicando EXACTAMENTE el mismo "tipFijo" y "reglaFija" del reto principal (nunca otro principio). ` +
        `Responde SOLO JSON compacto: {"items":[{"ord":2,"t":"título corto","q":"enunciado","o":[{"id":"A","texto":"..."},{"id":"B","texto":"..."},{"id":"C","texto":"..."},{"id":"D","texto":"..."}],"ok":"B","tr":"trampa 1 frase","s":"solución breve aplicando tipFijo"}]}. ` +
        `Si no se necesitan gemelos, responde {"items":[]}. Usa la letra indicada en "targetOk" para cada ord que decidas crear.`;

      for (const ordersChunk of subChunks) {
        if (params.shouldStop()) {
          wasPaused = true;
          break;
        }

        const targets = ordersChunk.map(ord => ({
          ord,
          targetOk: VALID_LETTERS[(ord + idx) % 4]
        }));

        const compactPayload = JSON.stringify({
          tema: truncateForPrompt(baseQ.subtopicName || baseQ.topicName, 80),
          baseQ: truncateForPrompt(baseQ.questionLatex, 260),
          tipFijo: truncateForPrompt(baseQ.examTip, 180),
          reglaFija: truncateForPrompt(baseQ.goldenRule, 160),
          generar: targets
        });

        try {
          const res = await this.callDeepSeekResilient({
            config: params.config,
            systemPrompt,
            userPayload: compactPayload,
            maxTokens: 1600,
            temperature: 0.35,
            onRetry: () => {
              retriesCount++;
              emitState(`Reintentando conexión segura con DeepSeek (intento #${retriesCount})...`);
            }
          });

          tokensUsed += res.tokensUsed;
          costUsd += res.costUsd;

          const { items } = this.extractAndRepairJson<any>(res.content);
          ordersChunk.forEach((order, oIdx) => {
            const ai = items.find(it => Number(it.ord) === order) || items[oIdx];
            if (!ai || !ai.q) return;

            const rawCorrect = String(ai.ok || targets[oIdx].targetOk).toUpperCase().slice(0, 1);
            const safeCorrect = VALID_LETTERS.includes(rawCorrect as any)
              ? (rawCorrect as 'A' | 'B' | 'C' | 'D')
              : targets[oIdx].targetOk;

            const safeOpts: ChallengeOptionJson[] = VALID_LETTERS.map(l => {
              const found = Array.isArray(ai.o)
                ? ai.o.find((opt: any) => String(opt.id || opt.letra).toUpperCase() === l)
                : null;
              return {
                id: l,
                texto: found?.texto || found?.text || `Alternativa ${l}`
              };
            });

            // Herencia estricta de familia: todos los gemelos comparten exactamente el mismo Tip, Regla de Oro y Analogía que el reto principal
            const parentItem = byKey.get(`${group.familyId}::1`);
            const unifiedTip = parentItem?.tipExamen || baseQ.examTip || ai.tip || '';
            const unifiedRule = parentItem?.reglaDeOro || baseQ.goldenRule || ai.ro || '';
            const unifiedAnalogy = parentItem?.analogiaMashal || baseQ.mashalAnalogy || ai.m || '';

            const item: GeneratedSocraticChallengeItem = {
              id: `reto-${sanitizeSlug(group.familyId, 34)}-${order}`,
              materiaId: baseQ.subjectId,
              temaId: baseQ.topicId,
              subtemaId: baseQ.subtopicId || `${baseQ.topicId}-sub1`,
              familiaConceptoId: group.familyId,
              retoPadreId: parentId,
              esRetoPrincipal: false,
              ordenEnFamilia: order,
              titulo: ai.t || `Gemelo #${order - 1}: ${baseQ.subtopicName || baseQ.topicName}`,
              enunciadoProblema: ai.q,
              opciones: safeOpts,
              opcionCorrecta: safeCorrect,
              trampaTipica: ai.tr || baseQ.trapAnalysis,
              solucionPasoAPaso: ai.s || baseQ.stepByStepSolution,
              tipExamen: unifiedTip,
              reglaDeOro: unifiedRule,
              analogiaMashal: unifiedAnalogy,
              dificultad: mapDifficultyToLabel(baseQ.difficultyLevel),
              sourceQuestionId: baseQ.id
            };

            byKey.set(`${group.familyId}::${order}`, item);
          });
        } catch (err) {
          console.warn(`Error en micro-lote de retos (${group.familyId}):`, err);
        }
      }

      if (!wasPaused) {
        completedFamilies++;
        emitState(`Guardado checkpoint: ${completedFamilies}/${families.length} familias de Retos Socráticos completadas.`);
      }
    }

    const finalList = this.sortChallengesForFk(Array.from(byKey.values()));
    return {
      challenges: finalList,
      tokensUsed,
      tokensSavedEstimate,
      costUsd,
      wasPaused
    };
  }

  /**
   * Genera la tabla `consultas_frecuentes_tutor` (Tutor IA "Isa" a $0 tokens + Modo Guía sin spoiler).
   * Agrupa por familia conceptual y usa micro-lotes de 1 familia para eliminar truncados.
   */
  public static async generateTutorFaqsBatch(params: {
    institutionId: string;
    questions: ReadonlyArray<IngestedQuestionItem>;
    existingFaqs?: ReadonlyArray<GeneratedTutorFaqItem>;
    config: DeepSeekConfig;
    shouldStop: () => boolean;
    onProgress: (progress: PedagogicalBatchProgress, currentItems: GeneratedTutorFaqItem[]) => void;
  }): Promise<{
    faqs: GeneratedTutorFaqItem[];
    tokensUsed: number;
    tokensSavedEstimate: number;
    costUsd: number;
    wasPaused: boolean;
  }> {
    const families = this.groupByConceptFamily(params.questions);
    const signature = this.buildBatchSignature(params.institutionId, params.questions);

    const byId = new Map<string, GeneratedTutorFaqItem>();
    const doneFamilies = new Set<string>();
    (params.existingFaqs || []).forEach(f => {
      byId.set(f.id, f);
      if (f.familiaConceptoId) doneFamilies.add(f.familiaConceptoId);
    });

    const existingCheckpoint = this.loadCheckpoint(signature);

    let tokensUsed = 0;
    // Ahorro estimado por agrupar por familia en vez de repetir por pregunta
    const duplicatedQuestionsCount = Math.max(0, params.questions.length - families.length);
    const tokensSavedEstimate = duplicatedQuestionsCount * 750;
    let costUsd = 0;
    let retriesCount = 0;
    let completedFamilies = families.filter(g => doneFamilies.has(g.familyId)).length;
    let wasPaused = false;

    const emitState = (statusMessage: string) => {
      const list = Array.from(byId.values());
      params.onProgress(
        {
          phase: 'TUTOR_FAQS',
          completedFamilies,
          totalFamilies: families.length,
          itemsGenerated: list.length,
          tokensUsed,
          tokensSavedEstimate,
          costUsd,
          statusMessage,
          retriesCount
        },
        list
      );
      this.saveCheckpoint({
        signature,
        updatedAtIso: new Date().toISOString(),
        socraticChallenges: existingCheckpoint?.socraticChallenges || [],
        tutorFaqs: list,
        tokensUsed,
        tokensSavedEstimate,
        costUsd
      });
    };

    const pendingFamilies = families.filter(g => !doneFamilies.has(g.familyId));
    emitState(
      `Deduplicación por familia activada (~${tokensSavedEstimate.toLocaleString()} tokens ahorrados). Procesando ${pendingFamilies.length} familias para Tutor Isa...`
    );

    const hasApiKey = Boolean(params.config.apiKey.trim());

    const systemPrompt =
      `Eres "Azriel", ayudante de estudio alegre, cordial y juvenil de Selah Bolivia (cercano, motivador, claro y directo, como un buen compañero mayor que domina el examen). ` +
      `Para la familia recibida, genera 3 dudas frecuentes reales del estudiante en JSON compacto: ` +
      `{"items":[` +
      `{"c":"ACADEMICA","l":null,"pf":"¿Pregunta específica y natural del estudiante sobre este tema?","kw":["clave1","clave2","clave3","clave4","clave5"],"ps":"pista amigable SIN revelar inciso","pg":[{"paso":1,"pregunta":"..."},{"paso":2,"pregunta":"..."}],"r":"respuesta markdown clara en tono alegre, cordial y juvenil de Azriel","an":"analogía juvenil y cotidiana en 1 frase","to":"tip de oro directo en 1 frase"},` +
      `{"c":"TRAMPA_DISTRACTOR","l":"B","pf":"¿Por qué no es la opción B?","kw":["trampa","opcion b","distractor","clave1","clave2"],"ps":"pista cordial sin spoiler","pg":[{"paso":1,"pregunta":"..."},{"paso":2,"pregunta":"..."}],"r":"explicación cercana de por qué es trampa","an":"analogía cotidiana","to":"tip rápido"},` +
      `{"c":"ESTRATEGIA_TIEMPO","l":null,"pf":"¿Cómo resolverlo rápido en menos de 60s?","kw":["atajo","rapido","tiempo","truco","clave1"],"ps":"pista veloz sin spoiler","pg":[{"paso":1,"pregunta":"..."}],"r":"método rápido en tono cordial y juvenil","an":"analogía","to":"tip"}` +
      `]}. REGLAS ESTRICTAS: 1) En pf escribe SIEMPRE una pregunta natural y específica del tema (PROHIBIDO escribir "duda conceptual"). 2) ps y pg NUNCA revelan la letra correcta. 3) kw con 5 palabras clave en minúsculas sin tildes que un estudiante escribiría en el chat.`;

    for (let idx = 0; idx < pendingFamilies.length; idx++) {
      if (params.shouldStop()) {
        wasPaused = true;
        emitState(`Pausado con checkpoint guardado (${completedFamilies}/${families.length} familias Isa).`);
        break;
      }

      const group = pendingFamilies[idx];
      const baseQ = group.primaryQuestion;
      const trapOption = baseQ.options.find(o => !o.isCorrect) || baseQ.options[1] || baseQ.options[0];
      const trapLetter = (trapOption?.label || 'B') as 'A' | 'B' | 'C' | 'D';

      emitState(
        `Generando dudas frecuentes + Modo Guía Isa (${idx + 1}/${pendingFamilies.length}): "${truncateForPrompt(baseQ.subtopicName || baseQ.topicName, 45)}"...`
      );

      if (!hasApiKey) {
        const offlineFaqs = this.buildOfflineFaqsForFamily(params.institutionId, group, trapLetter);
        offlineFaqs.forEach(f => byId.set(f.id, f));
        completedFamilies++;
        emitState(`Familia ${completedFamilies}/${families.length} sintetizada en modo offline.`);
        continue;
      }

      const compactPayload = JSON.stringify({
        tema: truncateForPrompt(baseQ.subtopicName || baseQ.topicName, 75),
        q: truncateForPrompt(baseQ.questionLatex, 240),
        trampaLetra: trapLetter,
        trampaTxt: truncateForPrompt(trapOption?.textLatex, 110),
        trampaPorQue: truncateForPrompt(trapOption?.explanationLatex || baseQ.trapAnalysis, 140),
        tipFijo: truncateForPrompt(baseQ.examTip, 160),
        regla: truncateForPrompt(baseQ.goldenRule, 120)
      });

      try {
        const res = await this.callDeepSeekResilient({
          config: params.config,
          systemPrompt,
          userPayload: compactPayload,
          maxTokens: 1650,
          temperature: 0.25,
          onRetry: () => {
            retriesCount++;
            emitState(`Reintentando llamada segura a DeepSeek (intento #${retriesCount})...`);
          }
        });

        tokensUsed += res.tokensUsed;
        costUsd += res.costUsd;

        const { items } = this.extractAndRepairJson<any>(res.content);
        if (items.length === 0) {
          const fallback = this.buildOfflineFaqsForFamily(params.institutionId, group, trapLetter);
          fallback.forEach(f => byId.set(f.id, f));
        } else {
          items.slice(0, 4).forEach((ai: any, fIdx: number) => {
            const catCandidate = String(ai.c || 'ACADEMICA').toUpperCase() as TutorFaqCategory;
            const categoria: TutorFaqCategory = VALID_FAQ_CATEGORIES.has(catCandidate)
              ? catCandidate
              : 'ACADEMICA';

            const rawLetra = ai.l ? String(ai.l).toUpperCase().slice(0, 1) : null;
            const opcionTrampaLetra =
              categoria === 'TRAMPA_DISTRACTOR' && rawLetra && VALID_LETTERS.includes(rawLetra as any)
                ? (rawLetra as 'A' | 'B' | 'C' | 'D')
                : categoria === 'TRAMPA_DISTRACTOR'
                ? trapLetter
                : null;

            const kwRaw: string[] = Array.isArray(ai.kw) ? ai.kw : [];
            const palabrasClave = Array.from(
              new Set(
                [...kwRaw, baseQ.subtopicName || baseQ.topicName, baseQ.subjectName]
                  .map(w => normalizeKeyword(String(w)))
                  .filter(w => w.length >= 3)
              )
            ).slice(0, 6);

            const pasosGuiaSocratica: SocraticGuideStep[] = Array.isArray(ai.pg)
              ? ai.pg
                  .map((p: any, pIdx: number) => ({
                    paso: Number(p.paso || pIdx + 1),
                    pregunta: String(p.pregunta || p.q || '').trim()
                  }))
                  .filter((p: SocraticGuideStep) => p.pregunta.length > 0)
              : [
                  { paso: 1, pregunta: '¿Qué condición o dato central te impone el enunciado?' },
                  { paso: 2, pregunta: '¿Qué opciones contradicen directamente ese dato?' }
                ];

            const faqId = `faq-${sanitizeSlug(group.familyId, 32)}-${fIdx + 1}`;
            const faq: GeneratedTutorFaqItem = {
              id: faqId,
              institucionId: params.institutionId,
              examenAdmisionId: null,
              carreraId: null,
              materiaId: baseQ.subjectId,
              temaId: baseQ.topicId,
              subtemaId: baseQ.subtopicId || `${baseQ.topicId}-sub1`,
              preguntaId: baseQ.id,
              familiaConceptoId: group.familyId,
              opcionTrampaLetra,
              preguntaFrecuente: String(ai.pf || `¿Cómo resolver ejercicios de ${baseQ.subtopicName || baseQ.topicName}?`),
              palabrasClave,
              pistaSocraticaSinSpoiler: String(
                ai.ps || baseQ.lifelineHint || 'Identifica primero el principio rector antes de mirar los incisos.'
              ),
              pasosGuiaSocratica,
              respuestaIsaMarkdown: String(ai.r || baseQ.stepByStepSolution),
              analogiaDidactica: String(ai.an || baseQ.mashalAnalogy),
              tipOroExamen: String(ai.to || baseQ.examTip),
              categoria,
              orden: fIdx + 1
            };

            byId.set(faq.id, faq);
          });
        }
      } catch (err) {
        console.warn(`Error en micro-lote Isa (${group.familyId}), aplicando síntesis local:`, err);
        const fallback = this.buildOfflineFaqsForFamily(params.institutionId, group, trapLetter);
        fallback.forEach(f => byId.set(f.id, f));
      }

      completedFamilies++;
      emitState(`Checkpoint Isa guardado: ${completedFamilies}/${families.length} familias listas.`);
    }

    return {
      faqs: Array.from(byId.values()),
      tokensUsed,
      tokensSavedEstimate,
      costUsd,
      wasPaused
    };
  }

  private static buildOfflineFaqsForFamily(
    institutionId: string,
    group: ConceptFamilyGroup,
    trapLetter: 'A' | 'B' | 'C' | 'D'
  ): GeneratedTutorFaqItem[] {
    const q = group.primaryQuestion;
    const topicLabel = q.subtopicName || q.topicName;
    const baseKeywords = [normalizeKeyword(topicLabel), normalizeKeyword(q.subjectName)].filter(Boolean);

    return [
      {
        id: `faq-${sanitizeSlug(group.familyId, 32)}-1`,
        institucionId: institutionId,
        materiaId: q.subjectId,
        temaId: q.topicId,
        subtemaId: q.subtopicId || `${q.topicId}-sub1`,
        preguntaId: q.id,
        familiaConceptoId: group.familyId,
        opcionTrampaLetra: null,
        preguntaFrecuente: `¿Cómo entender y aplicar correctamente ${topicLabel}?`,
        palabrasClave: [...baseKeywords, 'concepto', 'guia'],
        pistaSocraticaSinSpoiler: q.lifelineHint || 'Ubica la condición principal del enunciado antes de evaluar alternativas.',
        pasosGuiaSocratica: [
          { paso: 1, pregunta: `¿Cuál es la palabra o dato rector del problema sobre ${topicLabel}?` },
          { paso: 2, pregunta: '¿Qué alternativas contradicen directamente la regla de oro del tema?' }
        ],
        respuestaIsaMarkdown: q.stepByStepSolution,
        analogiaDidactica: q.mashalAnalogy,
        tipOroExamen: q.examTip,
        categoria: 'ACADEMICA',
        orden: 1
      },
      {
        id: `faq-${sanitizeSlug(group.familyId, 32)}-2`,
        institucionId: institutionId,
        materiaId: q.subjectId,
        temaId: q.topicId,
        subtemaId: q.subtopicId || `${q.topicId}-sub1`,
        preguntaId: q.id,
        familiaConceptoId: group.familyId,
        opcionTrampaLetra: trapLetter,
        preguntaFrecuente: `¿Por qué la opción ${trapLetter} es una trampa en este tipo de ejercicios?`,
        palabrasClave: [...baseKeywords, 'trampa', 'distractor'],
        pistaSocraticaSinSpoiler: 'Compara si la opción agrega información no dicha o invierte la causa y el efecto.',
        pasosGuiaSocratica: [
          { paso: 1, pregunta: `Lee con lupa la opción ${trapLetter}: ¿cumple todas las condiciones del enunciado?` },
          { paso: 2, pregunta: '¿Qué sesgo cognitivo intenta activar ese distractor?' }
        ],
        respuestaIsaMarkdown: q.trapAnalysis,
        analogiaDidactica: q.mashalAnalogy,
        tipOroExamen: q.goldenRule,
        categoria: 'TRAMPA_DISTRACTOR',
        orden: 2
      },
      {
        id: `faq-${sanitizeSlug(group.familyId, 32)}-3`,
        institucionId: institutionId,
        materiaId: q.subjectId,
        temaId: q.topicId,
        subtemaId: q.subtopicId || `${q.topicId}-sub1`,
        preguntaId: q.id,
        familiaConceptoId: group.familyId,
        opcionTrampaLetra: null,
        preguntaFrecuente: `¿Cómo resolver ${topicLabel} en menos de 60 segundos sin bloquearme?`,
        palabrasClave: [...baseKeywords, 'tiempo', 'atajo', 'rapido'],
        pistaSocraticaSinSpoiler: 'Descarta primero 2 distractores extremos; casi siempre quedarás entre 2 opciones.',
        pasosGuiaSocratica: [
          { paso: 1, pregunta: '¿Cuáles son los 2 incisos que puedes tachar en 10 segundos por descarte lógico?' }
        ],
        respuestaIsaMarkdown: `**Atajo de examen:** ${q.examTip}\n\n**Regla de oro:** ${q.goldenRule}`,
        analogiaDidactica: q.mashalAnalogy,
        tipOroExamen: q.examTip,
        categoria: 'ESTRATEGIA_TIEMPO',
        orden: 3
      }
    ];
  }

  /**
   * Ordena retos poniendo siempre los principales (esRetoPrincipal = true) primero
   * para respetar la FK `reto_padre_id REFERENCES catalogo_retos_socraticos(id)`.
   */
  public static sortChallengesForFk(
    list: ReadonlyArray<GeneratedSocraticChallengeItem>
  ): GeneratedSocraticChallengeItem[] {
    return [...list].sort((a, b) => {
      if (a.esRetoPrincipal && !b.esRetoPrincipal) return -1;
      if (!a.esRetoPrincipal && b.esRetoPrincipal) return 1;
      if (a.familiaConceptoId !== b.familiaConceptoId) {
        return a.familiaConceptoId.localeCompare(b.familiaConceptoId);
      }
      return a.ordenEnFamilia - b.ordenEnFamilia;
    });
  }

  /**
   * Genera el bloque SQL para `libros_bibliografia_oficial` (solo si el documento es oficial).
   * Incluye ALTER TABLE idempotente por si el usuario aún no corrió las nuevas columnas.
   */
  public static buildOfficialBookSqlLines(params: {
    officialBook?: OfficialBookMetadata | null;
    institutionId: string;
    primarySubjectId: string | null;
  }): string[] {
    const book = params.officialBook;
    if (!book || !book.isOfficial || !book.title.trim()) {
      return [
        '-- 3.2. BIBLIOGRAFÍA OFICIAL: Documento marcado como NO oficial (resguardado únicamente en carpeta de lote).',
        ''
      ];
    }

    const lines: string[] = [];
    lines.push('-- 3.2. LIBRO / MATERIAL BIBLIOGRÁFICO OFICIAL (libros_bibliografia_oficial)');
    lines.push('ALTER TABLE public.libros_bibliografia_oficial ADD COLUMN IF NOT EXISTS es_oficial BOOLEAN NOT NULL DEFAULT true;');
    lines.push('ALTER TABLE public.libros_bibliografia_oficial ADD COLUMN IF NOT EXISTS mostrar_como_material_oficial BOOLEAN NOT NULL DEFAULT false;');
    lines.push('ALTER TABLE public.libros_bibliografia_oficial ADD COLUMN IF NOT EXISTS carpeta_respaldo TEXT;');
    lines.push('ALTER TABLE public.libros_bibliografia_oficial ADD COLUMN IF NOT EXISTS archivo_hash TEXT;');
    lines.push('ALTER TABLE public.libros_bibliografia_oficial ADD COLUMN IF NOT EXISTS nombre_archivo_original TEXT;');

    const materiaVal = params.primarySubjectId ? `'${escapeSql(params.primarySubjectId)}'` : 'NULL';
    const pdfVal = book.pdfUrl && book.pdfUrl.trim() ? `'${escapeSql(book.pdfUrl.trim())}'` : 'NULL';
    const folderVal = book.backupFolderPath ? `'${escapeSql(book.backupFolderPath)}'` : 'NULL';
    const hashVal = book.fileSha256Hash ? `'${escapeSql(book.fileSha256Hash)}'` : 'NULL';
    const origFileVal = book.originalFileName ? `'${escapeSql(book.originalFileName)}'` : 'NULL';

    lines.push(
      `INSERT INTO public.libros_bibliografia_oficial (` +
        `id, materia_id, institucion_id, titulo_libro, autor_o_editorial, edicion_anio, tipo_documento, pdf_url, es_oficial, mostrar_como_material_oficial, carpeta_respaldo, archivo_hash, nombre_archivo_original, activo` +
        `) VALUES (` +
        `'${escapeSql(book.bookId)}', ${materiaVal}, '${escapeSql(params.institutionId)}', '${escapeSql(book.title)}', ` +
        `'${escapeSql(book.authorOrEditorial || 'Autor Oficial')}', '${escapeSql(book.editionYear || 'Vigente')}', ` +
        `'${book.documentType}', ${pdfVal}, true, ${book.showAsOfficialMaterialButton ? 'true' : 'false'}, ${folderVal}, ${hashVal}, ${origFileVal}, true` +
        `) ON CONFLICT (id) DO UPDATE SET ` +
        `titulo_libro = EXCLUDED.titulo_libro, autor_o_editorial = EXCLUDED.autor_o_editorial, ` +
        `edicion_anio = EXCLUDED.edicion_anio, tipo_documento = EXCLUDED.tipo_documento, ` +
        `pdf_url = EXCLUDED.pdf_url, es_oficial = EXCLUDED.es_oficial, ` +
        `mostrar_como_material_oficial = EXCLUDED.mostrar_como_material_oficial, carpeta_respaldo = EXCLUDED.carpeta_respaldo, ` +
        `archivo_hash = COALESCE(EXCLUDED.archivo_hash, public.libros_bibliografia_oficial.archivo_hash), ` +
        `nombre_archivo_original = COALESCE(EXCLUDED.nombre_archivo_original, public.libros_bibliografia_oficial.nombre_archivo_original);`
    );
    lines.push('');
    return lines;
  }

  /**
   * Genera los bloques SQL de Capa 8 (`catalogo_retos_socraticos`) y Capa 9 (`consultas_frecuentes_tutor`).
   */
  public static buildPedagogicalLayersSqlLines(params: {
    socraticChallenges?: ReadonlyArray<GeneratedSocraticChallengeItem>;
    tutorFaqs?: ReadonlyArray<GeneratedTutorFaqItem>;
  }): string[] {
    const lines: string[] = [];

    if (params.socraticChallenges && params.socraticChallenges.length > 0) {
      lines.push('-- 8. CATÁLOGO DE RETOS SOCRÁTICOS MASHAL + EJERCICIOS GEMELOS (catalogo_retos_socraticos)');
      lines.push('ALTER TABLE public.catalogo_retos_socraticos DROP CONSTRAINT IF EXISTS catalogo_retos_socraticos_orden_en_familia_check;');
      lines.push('ALTER TABLE public.catalogo_retos_socraticos ADD CONSTRAINT catalogo_retos_socraticos_orden_en_familia_check CHECK (orden_en_familia >= 1);');
      const ordered = this.sortChallengesForFk(params.socraticChallenges);

      ordered.forEach(ch => {
        const parentVal = ch.retoPadreId ? `'${escapeSql(ch.retoPadreId)}'` : 'NULL';
        const opcionesJson = escapeSql(JSON.stringify(ch.opciones));

        lines.push(
          `INSERT INTO public.catalogo_retos_socraticos (` +
            `id, materia_id, tema_id, subtema_id, familia_concepto_id, reto_padre_id, es_reto_principal, orden_en_familia, ` +
            `titulo, enunciado_problema, opciones, opcion_correcta, trampa_tipica, solucion_paso_a_paso, tip_examen, regla_de_oro, analogia_mashal, dificultad` +
            `) VALUES (` +
            `'${escapeSql(ch.id)}', '${escapeSql(ch.materiaId)}', '${escapeSql(ch.temaId)}', '${escapeSql(ch.subtemaId)}', ` +
            `'${escapeSql(ch.familiaConceptoId)}', ${parentVal}, ${ch.esRetoPrincipal ? 'true' : 'false'}, ${ch.ordenEnFamilia}, ` +
            `'${escapeSql(ch.titulo)}', '${escapeSql(ch.enunciadoProblema)}', '${opcionesJson}'::jsonb, '${ch.opcionCorrecta}', ` +
            `'${escapeSql(ch.trampaTipica)}', '${escapeSql(ch.solucionPasoAPaso)}', '${escapeSql(ch.tipExamen)}', ` +
            `'${escapeSql(ch.reglaDeOro)}', '${escapeSql(ch.analogiaMashal)}', '${ch.dificultad}'` +
            `) ON CONFLICT (id) DO UPDATE SET ` +
            `titulo = EXCLUDED.titulo, enunciado_problema = EXCLUDED.enunciado_problema, opciones = EXCLUDED.opciones, ` +
            `opcion_correcta = EXCLUDED.opcion_correcta, trampa_tipica = EXCLUDED.trampa_tipica, ` +
            `solucion_paso_a_paso = EXCLUDED.solucion_paso_a_paso, tip_examen = EXCLUDED.tip_examen, ` +
            `regla_de_oro = EXCLUDED.regla_de_oro, analogia_mashal = EXCLUDED.analogia_mashal;`
        );
      });
      lines.push('');
    }

    if (params.tutorFaqs && params.tutorFaqs.length > 0) {
      lines.push('-- 9. CONSULTAS FRECUENTES TUTOR IA "ISA" + MODO GUÍA SIN SPOILER (consultas_frecuentes_tutor)');
      params.tutorFaqs.forEach(faq => {
        const pregVal = faq.preguntaId ? `'${escapeSql(faq.preguntaId)}'` : 'NULL';
        const trampaLetraVal = faq.opcionTrampaLetra ? `'${faq.opcionTrampaLetra}'` : 'NULL';
        const keywordsArr = `ARRAY[${faq.palabrasClave.map(k => `'${escapeSql(k)}'`).join(', ')}]::text[]`;
        const pasosJson = escapeSql(JSON.stringify(faq.pasosGuiaSocratica));

        lines.push(
          `INSERT INTO public.consultas_frecuentes_tutor (` +
            `id, institucion_id, materia_id, tema_id, subtema_id, pregunta_id, familia_concepto_id, opcion_trampa_letra, ` +
            `pregunta_frecuente, palabras_clave, pista_socratica_sin_spoiler, pasos_guia_socratica, respuesta_isa_markdown, ` +
            `analogia_didactica, tip_oro_examen, categoria, orden` +
            `) VALUES (` +
            `'${escapeSql(faq.id)}', '${escapeSql(faq.institucionId)}', '${escapeSql(faq.materiaId)}', '${escapeSql(faq.temaId)}', ` +
            `'${escapeSql(faq.subtemaId)}', ${pregVal}, '${escapeSql(faq.familiaConceptoId)}', ${trampaLetraVal}, ` +
            `'${escapeSql(faq.preguntaFrecuente)}', ${keywordsArr}, '${escapeSql(faq.pistaSocraticaSinSpoiler)}', ` +
            `'${pasosJson}'::jsonb, '${escapeSql(faq.respuestaIsaMarkdown)}', '${escapeSql(faq.analogiaDidactica)}', ` +
            `'${escapeSql(faq.tipOroExamen)}', '${faq.categoria}', ${faq.orden}` +
            `) ON CONFLICT (id) DO UPDATE SET ` +
            `pregunta_frecuente = EXCLUDED.pregunta_frecuente, palabras_clave = EXCLUDED.palabras_clave, ` +
            `pista_socratica_sin_spoiler = EXCLUDED.pista_socratica_sin_spoiler, pasos_guia_socratica = EXCLUDED.pasos_guia_socratica, ` +
            `respuesta_isa_markdown = EXCLUDED.respuesta_isa_markdown, analogia_didactica = EXCLUDED.analogia_didactica, ` +
            `tip_oro_examen = EXCLUDED.tip_oro_examen;`
        );
      });
      lines.push('');
    }

    return lines;
  }

  /**
   * Sincroniza directamente a Supabase el Libro Oficial, los Retos Socráticos y las Consultas de Isa.
   */
  public static async syncPedagogicalLayersToSupabase(params: {
    institutionId: string;
    primarySubjectId: string | null;
    officialBook?: OfficialBookMetadata | null;
    socraticChallenges?: ReadonlyArray<GeneratedSocraticChallengeItem>;
    tutorFaqs?: ReadonlyArray<GeneratedTutorFaqItem>;
  }): Promise<{ errors: string[]; syncedCounts: { book: number; challenges: number; faqs: number } }> {
    const errors: string[] = [];
    const syncedCounts = { book: 0, challenges: 0, faqs: 0 };
    const client = supabaseWrapper.getClient();
    if (!client || !supabaseWrapper.hasActiveConnection()) {
      return { errors: ['Supabase no conectado'], syncedCounts };
    }

    // 1. Libro Oficial
    const book = params.officialBook;
    if (book && book.isOfficial && book.title.trim()) {
      const payloadFull: Record<string, any> = {
        id: book.bookId,
        materia_id: params.primarySubjectId || null,
        institucion_id: params.institutionId,
        titulo_libro: book.title,
        autor_o_editorial: book.authorOrEditorial || 'Autor Oficial',
        edicion_anio: book.editionYear || 'Vigente',
        tipo_documento: book.documentType,
        pdf_url: book.pdfUrl?.trim() || null,
        es_oficial: true,
        mostrar_como_material_oficial: book.showAsOfficialMaterialButton,
        carpeta_respaldo: book.backupFolderPath || null,
        archivo_hash: book.fileSha256Hash || null,
        nombre_archivo_original: book.originalFileName || null,
        activo: true
      };

      const { error: bookErr } = await client
        .from('libros_bibliografia_oficial')
        .upsert(payloadFull, { onConflict: 'id' });

      if (bookErr) {
        // Fallback si el esquema remoto aún no tiene las 3 columnas nuevas
        const { error: fallbackErr } = await client.from('libros_bibliografia_oficial').upsert(
          {
            id: book.bookId,
            materia_id: params.primarySubjectId || null,
            institucion_id: params.institutionId,
            titulo_libro: book.title,
            autor_o_editorial: book.authorOrEditorial || 'Autor Oficial',
            edicion_anio: book.editionYear || 'Vigente',
            tipo_documento: book.documentType,
            pdf_url: book.pdfUrl?.trim() || null,
            activo: book.showAsOfficialMaterialButton
          },
          { onConflict: 'id' }
        );
        if (fallbackErr) {
          errors.push(`Error en libros_bibliografia_oficial: ${fallbackErr.message}`);
        } else {
          syncedCounts.book = 1;
        }
      } else {
        syncedCounts.book = 1;
      }
    }

    // 2. Retos Socráticos (principales primero por FK)
    if (params.socraticChallenges && params.socraticChallenges.length > 0) {
      const ordered = this.sortChallengesForFk(params.socraticChallenges);
      const primaries = ordered.filter(c => c.esRetoPrincipal);
      const twins = ordered.filter(c => !c.esRetoPrincipal);

      for (const group of [primaries, twins]) {
        for (let i = 0; i < group.length; i += 20) {
          const batch = group.slice(i, i + 20).map(ch => ({
            id: ch.id,
            materia_id: ch.materiaId,
            tema_id: ch.temaId,
            subtema_id: ch.subtemaId,
            familia_concepto_id: ch.familiaConceptoId,
            reto_padre_id: ch.retoPadreId,
            es_reto_principal: ch.esRetoPrincipal,
            orden_en_familia: ch.ordenEnFamilia,
            titulo: ch.titulo,
            enunciado_problema: ch.enunciadoProblema,
            opciones: ch.opciones,
            opcion_correcta: ch.opcionCorrecta,
            trampa_tipica: ch.trampaTipica,
            solucion_paso_a_paso: ch.solucionPasoAPaso,
            tip_examen: ch.tipExamen,
            regla_de_oro: ch.reglaDeOro,
            analogia_mashal: ch.analogiaMashal,
            dificultad: ch.dificultad
          }));

          const { error } = await client
            .from('catalogo_retos_socraticos')
            .upsert(batch, { onConflict: 'id' });
          if (error) {
            errors.push(`Error en catalogo_retos_socraticos: ${error.message}`);
          } else {
            syncedCounts.challenges += batch.length;
          }
        }
      }
    }

    // 3. Consultas Frecuentes de Isa
    if (params.tutorFaqs && params.tutorFaqs.length > 0) {
      for (let i = 0; i < params.tutorFaqs.length; i += 20) {
        const batch = params.tutorFaqs.slice(i, i + 20).map(faq => ({
          id: faq.id,
          institucion_id: faq.institucionId,
          materia_id: faq.materiaId,
          tema_id: faq.temaId,
          subtema_id: faq.subtemaId,
          pregunta_id: faq.preguntaId,
          familia_concepto_id: faq.familiaConceptoId,
          opcion_trampa_letra: faq.opcionTrampaLetra,
          pregunta_frecuente: faq.preguntaFrecuente,
          palabras_clave: [...faq.palabrasClave],
          pista_socratica_sin_spoiler: faq.pistaSocraticaSinSpoiler,
          pasos_guia_socratica: faq.pasosGuiaSocratica,
          respuesta_isa_markdown: faq.respuestaIsaMarkdown,
          analogia_didactica: faq.analogiaDidactica,
          tip_oro_examen: faq.tipOroExamen,
          categoria: faq.categoria,
          orden: faq.orden
        }));

        const { error } = await client
          .from('consultas_frecuentes_tutor')
          .upsert(batch, { onConflict: 'id' });
        if (error) {
          errors.push(`Error en consultas_frecuentes_tutor: ${error.message}`);
        } else {
          syncedCounts.faqs += batch.length;
        }
      }
    }

    return { errors, syncedCounts };
  }

  /**
   * Formatea la referencia bibliográfica oficial para mostrarla en cada lectura base.
   */
  public static formatReadingBibliographyCitation(
    reading: ReadingContextItem,
    officialBook?: OfficialBookMetadata | null
  ): string {
    const parts: string[] = [];
    if (officialBook?.isOfficial && officialBook.title.trim()) {
      parts.push(officialBook.title.trim());
      if (officialBook.authorOrEditorial.trim()) parts.push(officialBook.authorOrEditorial.trim());
      if (officialBook.editionYear.trim()) parts.push(`(${officialBook.editionYear.trim()})`);
    } else if (reading.autorOFuente) {
      parts.push(reading.autorOFuente);
    } else {
      parts.push('Material de Ingesta Interna');
    }

    if (reading.paginaReferencia) {
      parts.push(`• Pág. ${reading.paginaReferencia}`);
    }
    return parts.join(' — ');
  }
}
