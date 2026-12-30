import { StudyChallenge } from '../../types/challenges';
import { QuestionCanonical, QuestionOption } from '../../types/questions';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { getActiveCloudUserId } from './userSessionScope';
import { getLocalMathCampAzrielFaqs } from '../../data/mathCampAzrielFaqs';
import { getLocalPhysicsCampAzrielFaqs } from '../../data/physicsCampAzrielFaqs';
import { getLocalChemistryCampAzrielFaqs } from '../../data/chemistryCampAzrielFaqs';
import { getLocalBiologyCampAzrielFaqs } from '../../data/biologyCampAzrielFaqs';
import { getLocalLanguageCampAzrielFaqs } from '../../data/languageCampAzrielFaqs';
import { getLocalEnglishCampAzrielFaqs } from '../../data/englishCampAzrielFaqs';
import { getLocalHebrewCampAzrielFaqs } from '../../data/hebrewCampAzrielFaqs';
import { getLocalParashaCampAzrielFaqs } from '../../data/parashaCampAzrielFaqs';

export interface PredefinedTutorQuestion {
  readonly id: string;
  readonly label: string;
  readonly category: 'ERROR_ELEGIDO' | 'SOLUCION' | 'ANALOGIA' | 'TRUCO' | 'LECTURA' | 'BD_FAQ';
  readonly answerMarkdown: string;
  readonly tipText?: string;
  readonly sourceFaqId?: string;
  readonly keywords?: ReadonlyArray<string>;
}

export interface FreeTextTutorMatch {
  readonly matched: boolean;
  readonly replyMarkdown: string;
  readonly tipText?: string;
  readonly matchedPredefinedId?: string;
}

export interface StudentDoubtInboxItem {
  readonly id: string;
  readonly materiaId: string | null;
  readonly preguntaId: string | null;
  readonly familiaConceptoId: string | null;
  readonly textoConsultaEstudiante: string;
  readonly contextoPantalla: string | null;
  readonly frecuenciaReportada: number;
  readonly estado: 'PENDIENTE' | 'CURADA_PUBLICADA' | 'DESCARTADA';
  readonly faqCreadaId: string | null;
  readonly fechaCreacion: string;
  readonly ultimaAparicion: string;
}

const SPANISH_STOPWORDS = new Set([
  'para', 'como', 'cual', 'cuales', 'donde', 'cuando', 'quien', 'quienes',
  'porque', 'pero', 'sino', 'sobre', 'entre', 'desde', 'hasta', 'hacia',
  'este', 'esta', 'estos', 'estas', 'esto', 'esos', 'esas', 'aqui', 'alla',
  'tiene', 'tienen', 'puede', 'pueden', 'debe', 'deben', 'hacer', 'hace',
  'algo', 'todo', 'toda', 'todos', 'todas', 'nada', 'mucho', 'poco', 'mas',
  'menos', 'muy', 'bien', 'mal', 'solo', 'tambien', 'entonces', 'pues',
  'quiero', 'saber', 'dime', 'favor', 'ayuda', 'duda', 'pregunta', 'respuesta'
]);

function normalizeForMatch(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\b(xq|pq|porq|xque|pque)\b/g, 'porque')
    .replace(/\b(q|qe|k|ke)\b/g, 'que')
    .replace(/\b(ej|ejem)\b/g, 'ejemplo')
    .replace(/\b(opc|op)\b/g, 'opcion')
    .replace(/\b(resp|rpta)\b/g, 'respuesta')
    .replace(/\b(tb|tmb)\b/g, 'tambien')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractMeaningfulTokens(normalizedText: string): string[] {
  return Array.from(
    new Set(
      normalizedText
        .split(' ')
        .filter(w => w.length >= 3 && !SPANISH_STOPWORDS.has(w))
    )
  );
}

/**
 * Distancia de Levenshtein rápida con corte temprano (máximo 1 error para tolerar typos).
 */
function isWithinEditDistanceOne(a: string, b: string): boolean {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
    } else {
      edits++;
      if (edits > 1) return false;
      if (a.length > b.length) i++;
      else if (b.length > a.length) j++;
      else {
        i++;
        j++;
      }
    }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

function tokenMatchesWordList(token: string, words: ReadonlyArray<string>): boolean {
  const stem = token.length >= 5 ? token.slice(0, token.length - 1) : token;
  for (const w of words) {
    if (w === token) return true;
    if (token.length >= 4 && (w.startsWith(stem) || token.startsWith(w.length >= 5 ? w.slice(0, w.length - 1) : w))) {
      return true;
    }
    if (token.length >= 5 && w.length >= 5 && isWithinEditDistanceOne(token, w)) {
      return true;
    }
  }
  return false;
}

function findBestSentenceInReading(readingText: string, tokens: ReadonlyArray<string>): string | null {
  if (!readingText.trim() || tokens.length === 0) return null;
  const sentences = readingText
    .replace(/#+\s*/g, '')
    .replace(/\*\*/g, '')
    .split(/(?<=[.!?])\s+|\n+/)
    .map(s => s.trim())
    .filter(s => s.length >= 25);

  let bestSentence: string | null = null;
  let bestHits = 0;
  for (const sent of sentences) {
    const sentWords = extractMeaningfulTokens(normalizeForMatch(sent));
    let hits = 0;
    for (const t of tokens) {
      if (tokenMatchesWordList(t, sentWords)) hits++;
    }
    if (hits > bestHits) {
      bestHits = hits;
      bestSentence = sent;
    }
  }

  return bestHits >= Math.min(2, tokens.length) ? bestSentence : null;
}

export class SocraticFaqTutorService {
  /**
   * Construye las preguntas predefinidas exactas para el reto actual:
   * 1) Preguntas curadas desde Supabase (`consultas_frecuentes_tutor`) para la pregunta/familia/materia.
   * 2) Preguntas contextuales armadas estrictamente con los datos reales del reto (cero texto genérico).
   */
  public static async getPredefinedQuestionsForChallenge(params: {
    readonly challenge: StudyChallenge;
    readonly question: QuestionCanonical;
    readonly selectedOption: QuestionOption | null;
  }): Promise<ReadonlyArray<PredefinedTutorQuestion>> {
    const { challenge, question, selectedOption } = params;
    const items: PredefinedTutorQuestion[] = [];
    const correctOpt = question.options.find(o => o.isCorrect);

    // 1. Primero cargar preguntas predefinidas EXACTAS de la Base de Datos (`consultas_frecuentes_tutor`)
    // vinculadas específicamente a esta pregunta o familia conceptual (sin mezclar dudas de otros artículos)
    const seenLabels = new Set<string>();
    if (supabaseWrapper.hasActiveConnection()) {
      const client = supabaseWrapper.getClient();
      if (client) {
        try {
          const exactFilters: string[] = [];
          if (question.id) exactFilters.push(`pregunta_id.eq.${question.id}`);
          if (challenge.familyConceptId) exactFilters.push(`familia_concepto_id.eq.${challenge.familyConceptId}`);

          if (exactFilters.length > 0) {
            const { data, error } = await client
              .from('consultas_frecuentes_tutor')
              .select('id, pregunta_id, pregunta_frecuente, palabras_clave, respuesta_isa_markdown, analogia_didactica, tip_oro_examen, opcion_trampa_letra, categoria')
              .eq('activo', true)
              .or(exactFilters.join(','))
              .order('orden', { ascending: true })
              .limit(12);

            if (!error && Array.isArray(data)) {
              for (const row of data as any[]) {
                // No mezclar FAQs que pertenezcan específicamente a otro pregunta_id distinto
                if (row.pregunta_id && String(row.pregunta_id) !== String(question.id)) {
                  continue;
                }
                const rawLabel = String(row.pregunta_frecuente || '').trim();
                const faqAnswer = String(row.respuesta_isa_markdown || '').trim();
                if (!rawLabel || !faqAnswer) continue;

                const isGenericLabel = rawLabel.toLowerCase() === 'duda conceptual' || rawLabel.length < 10;
                const cleanLabel = isGenericLabel
                  ? row.opcion_trampa_letra
                    ? `Duda sobre la opción [${row.opcion_trampa_letra}] (${challenge.title})`
                    : `Duda conceptual sobre ${challenge.title}`
                  : rawLabel;

                const dedupKey = cleanLabel.toLowerCase();
                if (seenLabels.has(dedupKey)) continue;
                seenLabels.add(dedupKey);

                const extraAnalogy = row.analogia_didactica ? `\n\n**Analogía:** ${row.analogia_didactica}` : '';
                items.push({
                  id: `faq-${row.id}`,
                  label: cleanLabel,
                  category: 'BD_FAQ',
                  answerMarkdown: `${faqAnswer}${extraAnalogy}`,
                  tipText: row.tip_oro_examen ? String(row.tip_oro_examen) : undefined,
                  sourceFaqId: String(row.id),
                  keywords: Array.isArray(row.palabras_clave) ? row.palabras_clave.map(String) : undefined
                });
              }
            }
          }

          // Solo traer FAQs generales de la materia que NO pertenezcan a otra pregunta/familia distinta
          if (items.length < 3 && question.subjectCode) {
            const { data: generalData, error: generalErr } = await client
              .from('consultas_frecuentes_tutor')
              .select('id, pregunta_frecuente, respuesta_isa_markdown, analogia_didactica, tip_oro_examen')
              .eq('activo', true)
              .eq('materia_id', question.subjectCode)
              .is('pregunta_id', null)
              .is('familia_concepto_id', null)
              .order('orden', { ascending: true })
              .limit(4);

            if (!generalErr && Array.isArray(generalData)) {
              for (const row of generalData as any[]) {
                const rawLabel = String(row.pregunta_frecuente || '').trim();
                const faqAnswer = String(row.respuesta_isa_markdown || '').trim();
                if (!rawLabel || !faqAnswer || rawLabel.toLowerCase() === 'duda conceptual') continue;

                const dedupKey = rawLabel.toLowerCase();
                if (seenLabels.has(dedupKey)) continue;
                seenLabels.add(dedupKey);

                const extraAnalogy = row.analogia_didactica ? `\n\n**Analogía:** ${row.analogia_didactica}` : '';
                items.push({
                  id: `faq-gen-${row.id}`,
                  label: rawLabel,
                  category: 'BD_FAQ',
                  answerMarkdown: `${faqAnswer}${extraAnalogy}`,
                  tipText: row.tip_oro_examen ? String(row.tip_oro_examen) : undefined,
                  sourceFaqId: String(row.id)
                });
              }
            }
          }
        } catch {
          // Continuar con preguntas contextuales de la pregunta en BD
        }
      }
    }

    // 2. Complementar con FAQs locales curadas de Campamentos ($0 tokens, funciona incluso sin conexión)
    const pushIfNew = (item: PredefinedTutorQuestion) => {
      const key = item.label.toLowerCase();
      if (!seenLabels.has(key)) {
        seenLabels.add(key);
        items.push(item);
      }
    };

    if (question.institutionId === 'CAMPAMENTOS_SELAH') {
      const targetKey = question.topicId || challenge.familyConceptId || '';
      const localCampFaqs = [
        ...getLocalMathCampAzrielFaqs(targetKey),
        ...getLocalPhysicsCampAzrielFaqs(targetKey),
        ...getLocalChemistryCampAzrielFaqs(targetKey),
        ...getLocalBiologyCampAzrielFaqs(targetKey),
        ...getLocalLanguageCampAzrielFaqs(targetKey),
        ...getLocalEnglishCampAzrielFaqs(targetKey),
        ...getLocalHebrewCampAzrielFaqs(targetKey),
        ...getLocalParashaCampAzrielFaqs(targetKey)
      ];
      for (const faq of localCampFaqs) {
        pushIfNew(faq);
      }
    }

    if (selectedOption && !selectedOption.isCorrect) {
      const trapBody =
        selectedOption.explanationLatex ||
        question.trapAnalysis ||
        `La opción [${selectedOption.label}] es un distractor típico. Compárala con la respuesta correcta [${correctOpt?.label || ''}]: ${correctOpt?.textLatex || ''}`;

      pushIfNew({
        id: 'ctx-why-wrong',
        label: `¿Por qué mi opción [${selectedOption.label}] no es la correcta?`,
        category: 'ERROR_ELEGIDO',
        answerMarkdown: `Elegiste **[${selectedOption.label}] ${selectedOption.textLatex}**.\n\n**Análisis del error:** ${trapBody}`,
        tipText: question.trapAnalysis && question.trapAnalysis !== trapBody ? question.trapAnalysis : undefined
      });
    }

    const solutionText =
      question.stepByStepSolution ||
      correctOpt?.explanationLatex ||
      challenge.microLessonSummaryLatex ||
      `La respuesta correcta es [${correctOpt?.label || ''}]: ${correctOpt?.textLatex || ''}`;

    pushIfNew({
      id: 'ctx-step-by-step',
      label: `¿Por qué la respuesta correcta es [${correctOpt?.label || 'la clave'}]?`,
      category: 'SOLUCION',
      answerMarkdown: `**Respuesta correcta [${correctOpt?.label || ''}]:** ${correctOpt?.textLatex || ''}\n\n**Explicación paso a paso:** ${solutionText}`
    });

    const analogyText = challenge.mashalAnalogia || question.mashalAnalogy;
    if (analogyText) {
      pushIfNew({
        id: 'ctx-analogy',
        label: '¿Me lo explicas con un ejemplo o analogía sencilla?',
        category: 'ANALOGIA',
        answerMarkdown: `**Analogía práctica:** ${analogyText}`
      });
    }

    const tipText = challenge.trucoExamen || question.examTip || challenge.keyTakeaway || question.goldenRule;
    if (tipText) {
      pushIfNew({
        id: 'ctx-tip',
        label: '¿Cuál es el truco o regla de oro para no fallar en el examen?',
        category: 'TRUCO',
        answerMarkdown: `**Regla de Oro / Tip de Examen:** ${tipText}`
      });
    }

    if (question.readingTitle || question.bibliographicSource) {
      const refDetails = question.readingTitle
        ? `Esta pregunta se responde directamente con el texto **"${question.readingTitle}"**${question.readingPage ? ` (${question.readingPage})` : ''}. Vuelve al Paso 1 y revisa la caja **Lectura Base Oficial** para ubicar la frase exacta.`
        : `**Fuente oficial de referencia:** ${question.bibliographicSource}${question.pageReference ? ` (${question.pageReference})` : ''}.`;

      pushIfNew({
        id: 'ctx-reading',
        label: question.readingTitle
          ? '¿En qué parte del artículo encuentro esta respuesta?'
          : '¿Cuál es la fuente bibliográfica oficial de esta pregunta?',
        category: 'LECTURA',
        answerMarkdown: refDetails
      });
    }

    return items;
  }

  /**
   * Motor semántico local a $0 tokens: interpreta lo que escribe el estudiante en texto libre
   * buscando coincidencias con las opciones del reto, campos pedagógicos y FAQs de Supabase.
   */
  public static matchFreeTextToAnswer(params: {
    readonly inputText: string;
    readonly predefinedList: ReadonlyArray<PredefinedTutorQuestion>;
    readonly challenge: StudyChallenge;
    readonly question: QuestionCanonical;
    readonly studentFirstName: string;
  }): FreeTextTutorMatch {
    const { inputText, predefinedList, challenge, question, studentFirstName } = params;
    const norm = normalizeForMatch(inputText);
    const nameSuffix = studentFirstName ? `, ${studentFirstName}` : '';

    // 1. Saludos o agradecimientos naturales
    if (/^(hola|buenas|hey|buen dia|buenas tardes|buenas noches)\b/.test(norm) && norm.length <= 28) {
      return {
        matched: true,
        replyMarkdown: `¡Hola${nameSuffix}! 😊 Estoy aquí para ayudarte con **${challenge.title}**. Cuéntame qué opción te generó duda o elige una de las sugerencias rápidas abajo.`
      };
    }

    if (/^(gracias|muchas gracias|ok|listo|entendi|entendido|claro|perfecto|genial|super)\b/.test(norm) && norm.length <= 36) {
      return {
        matched: true,
        replyMarkdown: `¡Excelente${nameSuffix}! 💪 Cuando te sientas seguro, puedes pasar al **Paso 3 (Tip de Examen)** y luego probarlo en **Tu Turno**. Si surge otra duda, escríbeme aquí.`
      };
    }

    // 2. Pregunta directa sobre un inciso específico (ej. "por que no es la A", "opcion c", "inciso b", "y la d?")
    const optMatch = norm.match(/\b(?:opcion|inciso|letra|la|el)\s+([abcd])\b/) || (norm.length <= 3 ? norm.match(/^([abcd])$/) : null);
    if (optMatch) {
      const letter = optMatch[1].toUpperCase();
      const targetOpt = question.options.find(o => o.label.toUpperCase() === letter);
      const correctOpt = question.options.find(o => o.isCorrect);
      if (targetOpt) {
        if (targetOpt.isCorrect) {
          const detail =
            targetOpt.explanationLatex ||
            question.stepByStepSolution ||
            challenge.microLessonSummaryLatex;
          return {
            matched: true,
            replyMarkdown: `¡Justo esa es la clave${nameSuffix}! La opción **[${targetOpt.label}] ${targetOpt.textLatex}** es la **correcta**.\n\n${detail}`,
            tipText: challenge.trucoExamen || question.examTip
          };
        }
        const whyWrong =
          targetOpt.explanationLatex ||
          question.trapAnalysis ||
          `Se descarta frente a la respuesta correcta **[${correctOpt?.label || ''}] ${correctOpt?.textLatex || ''}**.`;
        return {
          matched: true,
          replyMarkdown: `¡Buen ojo al revisar la **[${targetOpt.label}]**${nameSuffix}! Esa opción dice *"${targetOpt.textLatex}"*, pero **no es correcta**.\n\n**Por qué se descarta:** ${whyWrong}`,
          tipText: question.trapAnalysis
        };
      }
    }

    const tokens = extractMeaningfulTokens(norm);

    // 2.5. Si el estudiante menciona términos específicos de uno de los incisos (ej. "microondas", "satelital", "fibra")
    if (tokens.length > 0) {
      let bestOpt: QuestionOption | null = null;
      let bestOptHits = 0;
      for (const opt of question.options) {
        const optWords = extractMeaningfulTokens(normalizeForMatch(opt.textLatex));
        let hits = 0;
        for (const t of tokens) {
          if (tokenMatchesWordList(t, optWords)) hits++;
        }
        if (hits > bestOptHits) {
          bestOptHits = hits;
          bestOpt = opt;
        }
      }

      if (bestOpt && bestOptHits >= 1 && (bestOptHits >= 2 || tokens.some(t => t.length >= 6))) {
        const correctOpt = question.options.find(o => o.isCorrect);
        if (bestOpt.isCorrect) {
          return {
            matched: true,
            replyMarkdown: `¡Sí${nameSuffix}! Lo que mencionas corresponde a la opción correcta **[${bestOpt.label}] ${bestOpt.textLatex}**.\n\n${bestOpt.explanationLatex || question.stepByStepSolution || challenge.microLessonSummaryLatex}`,
            tipText: challenge.trucoExamen || question.examTip
          };
        }
        return {
          matched: true,
          replyMarkdown: `¡Ojo con eso${nameSuffix}! Eso aparece en el distractor **[${bestOpt.label}] ${bestOpt.textLatex}**.\n\n**Por qué se descarta:** ${bestOpt.explanationLatex || question.trapAnalysis || `La respuesta correcta es **[${correctOpt?.label || ''}] ${correctOpt?.textLatex || ''}**.`}`,
          tipText: question.trapAnalysis
        };
      }
    }

    // 3. Coincidencia por intención directa (tolerante a typos y abreviaciones)
    const findByCat = (cat: PredefinedTutorQuestion['category']) =>
      predefinedList.find(item => item.category === cat);

    if (/\b(ejemplo|analogia|facil|sencillo|comparacion|como entender|ilustr|metafora)\b/.test(norm)) {
      const item = findByCat('ANALOGIA');
      if (item) {
        return {
          matched: true,
          replyMarkdown: `¡Te lo explico fácil${nameSuffix}!\n\n${item.answerMarkdown}`,
          tipText: item.tipText,
          matchedPredefinedId: item.id
        };
      }
    }

    if (/\b(truco|tip|regla|atajo|rapido|60s|velocidad|memorizar|clave|secreto)\b/.test(norm)) {
      const item = findByCat('TRUCO');
      if (item) {
        return {
          matched: true,
          replyMarkdown: `¡Este truco te va a ahorrar varios segundos en el examen${nameSuffix}!\n\n${item.answerMarkdown}`,
          tipText: item.tipText,
          matchedPredefinedId: item.id
        };
      }
    }

    if (/\b(articulo|lectura|texto|fuente|libro|pagina|donde dice|parrafo|cita)\b/.test(norm)) {
      const quote = question.readingContentMarkdown
        ? findBestSentenceInReading(question.readingContentMarkdown, tokens)
        : null;
      const item = findByCat('LECTURA');
      if (quote) {
        return {
          matched: true,
          replyMarkdown: `¡Mira lo que dice el artículo${nameSuffix}!\n\n> *"${quote}"*\n\n${item ? item.answerMarkdown : ''}`,
          tipText: item?.tipText,
          matchedPredefinedId: item?.id
        };
      }
      if (item) {
        return {
          matched: true,
          replyMarkdown: `¡Claro${nameSuffix}!\n\n${item.answerMarkdown}`,
          tipText: item.tipText,
          matchedPredefinedId: item.id
        };
      }
    }

    if (/\b(trampa|error|equivoque|falle|mal|incorrecta|distractor|confundi)\b/.test(norm)) {
      const item = findByCat('ERROR_ELEGIDO') || findByCat('SOLUCION');
      if (item) {
        return {
          matched: true,
          replyMarkdown: `¡Tranquilo${nameSuffix}, caer aquí ahora te salva el día del examen!\n\n${item.answerMarkdown}`,
          tipText: item.tipText,
          matchedPredefinedId: item.id
        };
      }
    }

    if (/\b(no entiendo|entiendo|explica|explicame|solucion|correcta|respuesta|porque|como se hace|resuelve|paso|resumen)\b/.test(norm)) {
      const item = findByCat('SOLUCION');
      if (item) {
        return {
          matched: true,
          replyMarkdown: `¡Vamos paso a paso${nameSuffix}!\n\n${item.answerMarkdown}`,
          tipText: item.tipText,
          matchedPredefinedId: item.id
        };
      }
    }

    // 4. Scoring ponderado con tolerancia a typos y prefijos contra FAQs de Supabase (`consultas_frecuentes_tutor`)
    if (tokens.length > 0) {
      let bestItem: PredefinedTutorQuestion | null = null;
      let bestScore = 0;

      for (const item of predefinedList) {
        const kwWords = extractMeaningfulTokens(normalizeForMatch((item.keywords || []).join(' ')));
        const labelWords = extractMeaningfulTokens(normalizeForMatch(item.label));
        const answerWords = extractMeaningfulTokens(normalizeForMatch(item.answerMarkdown));

        let score = 0;
        for (const t of tokens) {
          if (tokenMatchesWordList(t, kwWords)) score += 3;
          else if (tokenMatchesWordList(t, labelWords)) score += 2.5;
          else if (tokenMatchesWordList(t, answerWords)) score += 1.2;
        }

        if (score > bestScore) {
          bestScore = score;
          bestItem = item;
        }
      }

      if (bestItem && bestScore >= 2.2) {
        return {
          matched: true,
          replyMarkdown: `¡Buena pregunta${nameSuffix}!\n\n${bestItem.answerMarkdown}`,
          tipText: bestItem.tipText,
          matchedPredefinedId: bestItem.id
        };
      }

      // 5. Último rescate inteligente: buscar cita exacta dentro del artículo oficial si la pregunta tiene lectura
      if (question.readingContentMarkdown) {
        const quote = findBestSentenceInReading(question.readingContentMarkdown, tokens);
        if (quote) {
          return {
            matched: true,
            replyMarkdown: `¡Encontré justo esa parte en la lectura${nameSuffix}! Mira:\n\n> *"${quote}"*\n\nCon esa frase puedes verificar la respuesta correcta sin dudar.`,
            tipText: challenge.trucoExamen || question.examTip
          };
        }
      }
    }

    return {
      matched: false,
      replyMarkdown: ''
    };
  }

  /**
   * Registra una consulta nueva en `buzon_dudas_pendientes_ia` de Supabase para curación docente
   * (sin inventar respuestas con un mock).
   */
  public static async submitDoubtToInbox(params: {
    readonly questionText: string;
    readonly challenge: StudyChallenge;
    readonly question: QuestionCanonical;
  }): Promise<boolean> {
    const cleanText = params.questionText.trim();
    if (!cleanText || !supabaseWrapper.hasActiveConnection()) return false;

    const client = supabaseWrapper.getClient();
    if (!client) return false;

    try {
      const { error } = await client.from('buzon_dudas_pendientes_ia').insert({
        usuario_id: getActiveCloudUserId(),
        materia_id: params.question.subjectCode || null,
        familia_concepto_id: params.challenge.familyConceptId || null,
        texto_consulta_estudiante: cleanText,
        contexto_pantalla: `Reto: ${params.challenge.title} (${params.question.subjectName})`,
        estado: 'PENDIENTE'
      });
      return !error;
    } catch {
      return false;
    }
  }

  /**
   * Lista las dudas enviadas por estudiantes al Buzón Docente (`buzon_dudas_pendientes_ia`).
   */
  public static async fetchDoubtInbox(
    statusFilter: 'ALL' | 'PENDIENTE' | 'CURADA_PUBLICADA' | 'DESCARTADA' = 'ALL'
  ): Promise<ReadonlyArray<StudentDoubtInboxItem>> {
    if (!supabaseWrapper.hasActiveConnection()) return [];
    const client = supabaseWrapper.getClient();
    if (!client) return [];

    try {
      let query = client
        .from('buzon_dudas_pendientes_ia')
        .select('id, materia_id, pregunta_id, familia_concepto_id, texto_consulta_estudiante, contexto_pantalla, frecuencia_reportada, estado, faq_creada_id, fecha_creacion, ultima_aparicion')
        .order('ultima_aparicion', { ascending: false })
        .limit(100);

      if (statusFilter !== 'ALL') {
        query = query.eq('estado', statusFilter);
      }

      const { data, error } = await query;
      if (error || !Array.isArray(data)) return [];

      return (data as any[]).map(row => ({
        id: String(row.id),
        materiaId: row.materia_id ? String(row.materia_id) : null,
        preguntaId: row.pregunta_id ? String(row.pregunta_id) : null,
        familiaConceptoId: row.familia_concepto_id ? String(row.familia_concepto_id) : null,
        textoConsultaEstudiante: String(row.texto_consulta_estudiante || ''),
        contextoPantalla: row.contexto_pantalla ? String(row.contexto_pantalla) : null,
        frecuenciaReportada: Number(row.frecuencia_reportada) || 1,
        estado: (row.estado as StudentDoubtInboxItem['estado']) || 'PENDIENTE',
        faqCreadaId: row.faq_creada_id ? String(row.faq_creada_id) : null,
        fechaCreacion: String(row.fecha_creacion || ''),
        ultimaAparicion: String(row.ultima_aparicion || row.fecha_creacion || '')
      }));
    } catch {
      return [];
    }
  }

  /**
   * Publica la respuesta del administrador en `consultas_frecuentes_tutor` (para que Azriel
   * la responda al instante a $0 tokens) y marca la duda como `CURADA_PUBLICADA`.
   */
  public static async publishDoubtAsFaq(params: {
    readonly doubt: StudentDoubtInboxItem;
    readonly questionLabel: string;
    readonly answerMarkdown: string;
    readonly keywords: ReadonlyArray<string>;
    readonly analogy?: string;
    readonly examTip?: string;
  }): Promise<{ success: boolean; faqId?: string; errorMessage?: string }> {
    if (!supabaseWrapper.hasActiveConnection()) {
      return { success: false, errorMessage: 'Supabase no está conectado.' };
    }
    const client = supabaseWrapper.getClient();
    if (!client) {
      return { success: false, errorMessage: 'Cliente Supabase no disponible.' };
    }

    const cleanQuestion = params.questionLabel.trim();
    const cleanAnswer = params.answerMarkdown.trim();
    if (!cleanQuestion || !cleanAnswer) {
      return { success: false, errorMessage: 'Debes completar la pregunta y la respuesta.' };
    }

    const newFaqId = `faq-buzon-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const normalizedKeywords = params.keywords
      .map(k => normalizeForMatch(k))
      .filter(k => k.length >= 2);
    const finalKeywords =
      normalizedKeywords.length > 0
        ? normalizedKeywords
        : extractMeaningfulTokens(normalizeForMatch(cleanQuestion)).slice(0, 6);

    try {
      const { error: insertErr } = await client.from('consultas_frecuentes_tutor').insert({
        id: newFaqId,
        materia_id: params.doubt.materiaId || null,
        pregunta_id: params.doubt.preguntaId || null,
        familia_concepto_id: params.doubt.familiaConceptoId || null,
        pregunta_frecuente: cleanQuestion,
        palabras_clave: finalKeywords,
        respuesta_isa_markdown: cleanAnswer,
        analogia_didactica: params.analogy?.trim() || null,
        tip_oro_examen: params.examTip?.trim() || null,
        categoria: 'ACADEMICA',
        activo: true
      });

      if (insertErr) {
        return { success: false, errorMessage: insertErr.message };
      }

      const { error: updateErr } = await client
        .from('buzon_dudas_pendientes_ia')
        .update({
          estado: 'CURADA_PUBLICADA',
          faq_creada_id: newFaqId
        })
        .eq('id', params.doubt.id);

      if (updateErr) {
        return { success: false, errorMessage: updateErr.message };
      }

      return { success: true, faqId: newFaqId };
    } catch (err: any) {
      return { success: false, errorMessage: err?.message || 'Error al publicar respuesta.' };
    }
  }

  /**
   * Marca una duda del buzón como DESCARTADA.
   */
  public static async discardDoubt(doubtId: string): Promise<boolean> {
    if (!supabaseWrapper.hasActiveConnection()) return false;
    const client = supabaseWrapper.getClient();
    if (!client) return false;

    try {
      const { error } = await client
        .from('buzon_dudas_pendientes_ia')
        .update({ estado: 'DESCARTADA' })
        .eq('id', doubtId);
      return !error;
    } catch {
      return false;
    }
  }
}
