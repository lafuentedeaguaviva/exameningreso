import { ESFM_NORMALES_RAW_ROWS, EsfmRawRow } from '../../data/esfmNormalesRaw';
import {
  findOfficialReadingPassage,
  resolveRealReadingContent
} from '../../data/esfmReadingPassages';
import { SubjectRecord } from '../../types/adminSchema';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import {
  READING_COMPREHENSION_PEDAGOGY_PROMPT_GUIDE,
  ReadingComprehensionHelperService
} from './readingComprehensionHelperService';
import { LogicReasoningHelperService } from './logicReasoningHelperService';
import {
  GeneratedSocraticChallengeItem,
  GeneratedTutorFaqItem,
  OfficialBookMetadata
} from '../../types/ingestionPedagogy';
import { PedagogicalBatchGeneratorService } from './pedagogicalBatchGeneratorService';
import {
  inferDiagramRecipeFromQuestionText,
  sanitizeAiDiagramUrl,
  SVG_DIAGRAM_RECIPES_PROMPT_GUIDE
} from './svgDiagramResolver';

export interface DeepSeekConfig {
  readonly apiKey: string;
  readonly model: 'deepseek-chat' | 'deepseek-reasoner';
  readonly baseUrl: string;
}

export const DEFAULT_DEEPSEEK_CONFIG: DeepSeekConfig = {
  apiKey: (typeof import.meta !== 'undefined' && import.meta.env?.VITE_DEEPSEEK_API_KEY) || '',
  model: 'deepseek-chat',
  baseUrl: 'https://api.deepseek.com'
};

export const STORAGE_DEEPSEEK_KEY = 'SELAH_DEEPSEEK_CONFIG_V1';
export const STORAGE_INGESTION_SESSION_KEY = 'SELAH_INGESTION_SESSION_V2';
export const STORAGE_SUBJECT_EQUIVALENCES_KEY = 'SELAH_SUBJECT_EQUIVALENCES_V1';
export const STORAGE_AUDIT_BATCHES_KEY = 'SELAH_INGESTION_AUDIT_BATCHES_V1';

export type IngestionQuestionStatus = 'BORRADOR' | 'EN_REVISION' | 'APROBADA';

export interface IngestedOption {
  readonly id: string;
  label: 'A' | 'B' | 'C' | 'D';
  textLatex: string;
  isCorrect: boolean;
  cognitiveTrapType: string;
  explanationLatex: string;
}

export interface ReadingContextItem {
  readonly id: string;
  subjectId: string;
  titulo: string;
  contenidoMarkdown: string;
  autorOFuente?: string;
  paginaReferencia?: string;
  tiempoLecturaSegundos?: number;
}

export interface IngestedQuestionItem {
  readonly id: string;
  subjectId: string;
  subjectName: string;
  topicId: string;
  topicName: string;
  subtopicId?: string;
  subtopicName?: string;
  conceptFamilyId?: string;
  isPrimaryQuestion?: boolean;
  variantNumber?: number;
  citationLegal?: string;
  examOriginSession?: string;
  readingContextTitle?: string;
  readingContextId?: string;
  originalNumber?: string;
  pageReference?: string;
  imageUrl?: string;
  originSubjectRawName?: string;
  originSourceReference?: string;
  difficultyLevel: 1 | 2 | 3 | 4 | 5;
  estimatedSeconds: number;
  questionLatex: string;
  options: IngestedOption[];
  stepByStepSolution: string;
  trapAnalysis: string;
  examTip: string;
  mashalAnalogy: string;
  goldenRule: string;
  lifelineHint: string;
  status: IngestionQuestionStatus;
  isAiEnriched: boolean;
  alreadyInSupabase?: boolean;
}

export interface IngestionSubjectMapping {
  readonly rawComponentName: string;
  readonly sourceReference?: string;
  targetMode: 'EXISTING' | 'NEW';
  existingSubjectId: string;
  newSubjectName: string;
  newSubjectCode: string;
  newSubjectArea: 'HUMANIDADES' | 'CIENCIAS_EXACTAS' | 'CIENCIAS_SALUD' | 'NORMATIVA';
  newSubjectColor: string;
}

export interface DetectedSubjectItem {
  readonly id: string;
  readonly rawName: string;
  readonly sourceReference: string;
  readonly estimatedQuestionsCount: number;
  readonly sampleTopics: string[];
}

export interface CurricularSubtopicItem {
  readonly id: string;
  nombre: string;
  codigoSubtema: string;
  formulaLatex?: string;
  flashcardFrente?: string;
  flashcardReverso?: string;
}

export interface CurricularTopicItem {
  readonly id: string;
  subjectId: string;
  nombre: string;
  codigoTema: string;
  orden: number;
  subtopics: CurricularSubtopicItem[];
}

export interface IngestionAuditBatch {
  readonly id: string;
  readonly folderName: string;
  readonly sqlFileName: string;
  readonly rollbackSqlFileName?: string;
  readonly createdAtIso: string;
  readonly institutionId: string;
  readonly institutionName: string;
  readonly sourceDocumentName: string;
  readonly targetSubjectName?: string;
  creatorUser: string;
  reviewerUser: string;
  reviewStatus: 'BORRADOR' | 'REVISADO' | 'APROBADO_PRODUCCION';
  reviewNotes: string;
  readonly counts: {
    readonly subjects: number;
    readonly topics: number;
    readonly subtopics: number;
    readonly questions: number;
    readonly options: number;
    readonly socraticGuides: number;
    readonly questionsWithEquations?: number;
    readonly questionsWithImages?: number;
    readonly questionsWithContext?: number;
  };
  readonly sqlContent: string;
  readonly rollbackSqlContent?: string;
}

export interface IngestionSessionState {
  institutionId: string;
  examId: string;
  questions: IngestedQuestionItem[];
  subjectMappings: IngestionSubjectMapping[];
  curricularTopics?: CurricularTopicItem[];
  totalTokensUsed: number;
  estimatedCostUsd: number;
  lastUpdatedIso: string;
}

export class DeepSeekIngestionService {
  public static getConfig(): DeepSeekConfig {
    if (typeof window === 'undefined') return DEFAULT_DEEPSEEK_CONFIG;
    try {
      const raw = localStorage.getItem(STORAGE_DEEPSEEK_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          apiKey: (parsed.apiKey && parsed.apiKey.trim()) || DEFAULT_DEEPSEEK_CONFIG.apiKey,
          model: parsed.model === 'deepseek-reasoner' ? 'deepseek-reasoner' : 'deepseek-chat',
          baseUrl: parsed.baseUrl || 'https://api.deepseek.com'
        };
      }
    } catch {
      // fallback
    }
    return DEFAULT_DEEPSEEK_CONFIG;
  }

  public static saveConfig(cfg: DeepSeekConfig): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_DEEPSEEK_KEY, JSON.stringify(cfg));
    } catch {
      // quota
    }
  }

  public static async testConnection(config: DeepSeekConfig): Promise<{
    readonly success: boolean;
    readonly message: string;
    readonly latencyMs: number;
  }> {
    if (!config.apiKey.trim()) {
      return { success: false, message: 'La API Key de DeepSeek está vacía.', latencyMs: 0 };
    }

    const t0 = performance.now();
    try {
      const endpoint = `${config.baseUrl.replace(/\/+$/, '')}/chat/completions`;
      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${config.apiKey.trim()}`
        },
        body: JSON.stringify({
          model: config.model,
          messages: [
            { role: 'system', content: 'Responde únicamente con la palabra OK.' },
            { role: 'user', content: 'ping' }
          ],
          max_tokens: 5,
          temperature: 0.1
        })
      });

      const elapsed = Math.round(performance.now() - t0);

      if (!resp.ok) {
        const errText = await resp.text();
        return {
          success: false,
          message: `Error HTTP ${resp.status}: ${errText.slice(0, 180)}`,
          latencyMs: elapsed
        };
      }

      return {
        success: true,
        message: `Conexión exitosa con DeepSeek (${config.model}) en ${elapsed} ms.`,
        latencyMs: elapsed
      };
    } catch (err: any) {
      return {
        success: false,
        message: `Error de red o CORS: ${err?.message || 'No se pudo conectar al endpoint'}`,
        latencyMs: Math.round(performance.now() - t0)
      };
    }
  }

  /**
   * Genera campos pedagógicos del Método Mashal calibrados según la materia y contenido
   * para cumplir estrictamente con PROMPT_MAESTRO_GENERACION_CONTENIDO_Y_TUTOR_IA.md.
   */
  public static generateMashalPedagogicalData(
    componente: string,
    enunciado: string,
    sustento: string,
    correctOptionText: string,
    correctLetter: 'A' | 'B' | 'C' | 'D'
  ): {
    trapAnalysis: string;
    stepByStepSolution: string;
    examTip: string;
    mashalAnalogy: string;
    goldenRule: string;
    lifelineHint: string;
  } {
    const compLower = `${componente || ''} ${enunciado || ''}`.toLowerCase();

    // 1. Comprensión Lectora y Verbal
    if (compLower.includes('lector') || compLower.includes('verbal') || compLower.includes('lengu')) {
      return {
        trapAnalysis: 'Trampa de extrapolación semántica o lectura superficial. Los distractores suelen utilizar palabras textuales del párrafo pero desvirtúan la intención global del autor.',
        stepByStepSolution: sustento
          ? `Fundamentación del texto oficial: ${sustento}. El inciso ${correctLetter} sintetiza fielmente la tesis central sin agregados infundados.`
          : `Al contrastar las opciones con la lectura oficial, se verifica que '${correctOptionText}' refleja exactamente la idea postulada por el autor, mientras los otros incisos extrapolan datos no presentes en el texto.`,
        examTip: 'Aplica la técnica del escaneo focalizado: subraya el sujeto y el verbo rector de la pregunta y busca su correspondencia semántica directa en el párrafo.',
        mashalAnalogy: 'Como un perito forense que examina un documento: solo afirma lo que está escrito con tinta en el papel, jamás inventa intenciones ocultas que el autor no declaró.',
        goldenRule: 'La respuesta correcta está en el texto; lo que parece lógico en la vida real pero no figura en la lectura es un distractor trampa.',
        lifelineHint: 'Revisa las oraciones inmediatas a la cita clave; la respuesta gravita en el núcleo argumentativo central.'
      };
    }

    // 2. Razonamiento Lógico Matemático
    if (compLower.includes('lógic') || compLower.includes('matem') || compLower.includes('exacta') || compLower.includes('cálcul')) {
      return {
        trapAnalysis: 'Trampa de cálculo apresurado o inversión de relación proporcional. El distractor más frecuente surge de aplicar una regla directa a una magnitud inversamente proporcional.',
        stepByStepSolution: sustento
          ? `Demostración paso a paso: ${sustento}. Siguiendo la deducción formal se valida la solución única '${correctOptionText}'.`
          : `1) Identificar datos explícitos e incógnita. 2) Plantear la ecuación o relación canónica. 3) Despejar y simplificar: el resultado numérico/lógico corresponde al inciso ${correctLetter} ('${correctOptionText}').`,
        examTip: 'Regla de los 60 segundos: antes de operar con números grandes, descarta las opciones cuyo orden de magnitud o paridad sea matemáticamente absurdo.',
        mashalAnalogy: 'Como una balanza de dos platillos: cualquier operación que realices en un miembro de la igualdad debe replicarse exactamente en el otro para conservar el equilibrio.',
        goldenRule: 'En razones, proporciones y álgebra, comprueba siempre si la relación es directa o inversa antes de multiplicar en cruz.',
        lifelineHint: 'Prueba sustituir valores pequeños y verifica la coherencia del enunciado antes de despejar variables complejas.'
      };
    }

    // 3. Conocimientos Generales, SEP, Ley 070, CPE, Historia
    if (compLower.includes('conocimiento') || compLower.includes('sep') || compLower.includes('070') || compLower.includes('cpe') || compLower.includes('historia')) {
      return {
        trapAnalysis: 'Trampa de confusión terminológica normativa. Se intercambian principios de normativas derogadas o se altera una sola palabra técnica en los incisos falsos.',
        stepByStepSolution: sustento
          ? `Fundamentación normativa oficial: ${sustento}. Se ratifica el postulado del inciso ${correctLetter} conforme al marco vigente.`
          : `El marco legal e histórico oficial establece taxativamente que '${correctOptionText}' es el postulado verídico correspondiente al precepto consultado.`,
        examTip: 'Asociación nemotécnica rápida: vincula la palabra clave del enunciado (descolonizadora, comunitaria, subsistema) con los fines supremos del Estado y la educación.',
        mashalAnalogy: 'Como los planos estructurales de una catedral: la normativa no se inventa en el camino; cada artículo encaja como una columna fija que da sustento a todo el orden institucional.',
        goldenRule: 'En preguntas normativas e históricas de Bolivia, memoriza los verbos rectores de cada artículo; los distractores siempre cambian el alcance de la ley.',
        lifelineHint: 'Recuerda las 4 dimensiones (Ser, Saber, Hacer, Decidir) o los principios rectores de descolonización e intraculturalidad.'
      };
    }

    // 4. Habilidades Socioemocionales y Vocación Docente
    if (compLower.includes('socioemoc') || compLower.includes('vocac') || compLower.includes('psico') || compLower.includes('juicio')) {
      return {
        trapAnalysis: 'Trampa de reacción punitiva o delegación evasiva. Los distractores proponen sanciones arbitrarias inmediatas o transferir el problema sin escuchar ni mediar.',
        stepByStepSolution: sustento
          ? `Criterio ético-pedagógico oficial: ${sustento}. La conducta docente adecuada es la del inciso ${correctLetter}, priorizando la empatía y la resolución restaurativa.`
          : `La vocación formativa exige contención socioemocional, escucha activa y mediación dialógica antes que medidas punitivas ciegas. La opción correcta es '${correctOptionText}'.`,
        examTip: 'Brújula del educador vocacional: la respuesta correcta SIEMPRE es la que preserva la dignidad del estudiante, abre el diálogo y busca una solución colaborativa con la comunidad.',
        mashalAnalogy: 'Como un médico frente a una herida abierta: no culpa al paciente ni le grita por sangrar, sino que limpia con serenidad, desinfecta con paciencia y cuida el proceso de cicatrización.',
        goldenRule: 'Jamás elijas un inciso que humille al estudiante en público o descargue la responsabilidad del maestro en terceras personas.',
        lifelineHint: 'Pregúntate: ¿cuál de las opciones repara el conflicto mediante el diálogo formativo en lugar de imponer castigos ciegos?'
      };
    }

    // 5. Ciencias Naturales / Salud / Ciencias Generales
    return {
      trapAnalysis: 'Confusión entre concepto riguroso y lenguaje coloquial. Los distractores suelen enunciar un hecho biológico o físico verdadero pero que no responde a la pregunta planteada.',
      stepByStepSolution: sustento
        ? `Sustento científico oficial: ${sustento}.`
        : `De acuerdo con los principios canónicos del área, se verifica que '${correctOptionText}' cumple estrictamente las leyes descritas.`,
      examTip: 'Análisis conceptual preventivo: descarta de inmediato los incisos que contradigan leyes de conservación o principios fundamentales.',
      mashalAnalogy: 'Como un compás náutico en medio de la tormenta: las leyes de la ciencia no cambian según la marea; marcan siempre el polo fijo de la verdad experimental.',
      goldenRule: 'Distingue siempre entre causa, efecto y correlación antes de marcar el inciso.',
      lifelineHint: 'Enfócate en la relación directa entre la premisa del enunciado y sus condiciones de validez científica.'
    };
  }

  /**
   * Extractor y reparador ultra-robusto de respuestas JSON emitidas por LLMs.
   * Maneja bloques markdown, texto introductorio, respuestas envueltas en objetos y JSON truncado.
   */
  public static extractJsonFromLlmResponse(raw: string): any[] {
    if (!raw || typeof raw !== 'string') return [];

    let cleaned = raw.trim();

    // 1. Si viene envuelto en bloque ```json ... ```
    const fenceMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenceMatch && fenceMatch[1]) {
      cleaned = fenceMatch[1].trim();
    }

    // 2. Intentar parsear directamente
    try {
      const parsed = JSON.parse(cleaned);
      if (Array.isArray(parsed)) return parsed;
      if (parsed && typeof parsed === 'object') {
        // Puede venir como { "preguntas": [...] } o { "data": [...] }
        const candidateArray = Object.values(parsed).find(v => Array.isArray(v));
        if (candidateArray) return candidateArray as any[];
        return [parsed];
      }
    } catch {
      // Continuar con extracción por expresiones regulares
    }

    // 3. Buscar el array delimitado por [ ... ]
    const arrayStart = cleaned.indexOf('[');
    const arrayEnd = cleaned.lastIndexOf(']');

    if (arrayStart !== -1 && arrayEnd !== -1 && arrayEnd > arrayStart) {
      const candidateSub = cleaned.slice(arrayStart, arrayEnd + 1);
      try {
        const parsedSub = JSON.parse(candidateSub);
        if (Array.isArray(parsedSub)) return parsedSub;
      } catch {
        // Posible JSON truncado por límite de tokens
      }
    }

    // 4. Intento de reparación de JSON truncado (cierra llaves y corchetes abiertos)
    if (arrayStart !== -1) {
      let partial = cleaned.slice(arrayStart);
      // Buscar el último cierre de objeto válido '}'
      const lastObjClose = partial.lastIndexOf('}');
      if (lastObjClose !== -1) {
        const repaired = partial.slice(0, lastObjClose + 1) + ']';
        try {
          const parsedRepaired = JSON.parse(repaired);
          if (Array.isArray(parsedRepaired)) return parsedRepaired;
        } catch {
          // continuar
        }
      }
    }

    return [];
  }

  /**
   * Baraja las opciones para que las respuestas correctas queden balanceadas (~25% en A, B, C, D).
   * En el CSV original todas venían en A; aquí se rotan de forma cíclica y determinista.
   */
  public static balanceAndShuffleRawRow(
    raw: EsfmRawRow,
    index: number,
    subjectId: string,
    subjectName: string
  ): IngestedQuestionItem {
    const letters: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
    const targetCorrectLetter = letters[index % 4];

    // En el CSV de Normales, la respuesta correcta original está en opcionA
    const rawCorrectText = raw.opcionA;
    const rawDistractors = [raw.opcionB, raw.opcionC, raw.opcionD].filter(Boolean);

    let distractorIdx = 0;
    const options: IngestedOption[] = letters.map(letra => {
      const isCorrect = letra === targetCorrectLetter;
      const text = isCorrect ? rawCorrectText : rawDistractors[distractorIdx++] || 'Opción no especificada';

      const fallbackTrap = isCorrect
        ? 'RESPUESTA_CORRECTA'
        : [
          'LECTURA_APRESURADA',
          'CONCEPTO_CRUZADO',
          'ERROR_CALCULO',
          'EXTRAPOLACION',
          'REACCION_PUNITIVA_O_EVASIVA',
          'DEFINICION_INCOMPLETA'
        ][(index + letra.charCodeAt(0)) % 6];

      return {
        id: `${raw.id}-opt-${letra.toLowerCase()}`,
        label: letra,
        textLatex: text,
        isCorrect,
        cognitiveTrapType: fallbackTrap,
        explanationLatex: isCorrect
          ? 'Opción correcta fundamentada en la bibliografía oficial.'
          : `Distractor de tipo ${fallbackTrap}: no cumple con los criterios técnicos del texto.`
      };
    });

    const slugTopic = raw.subcomponente
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    // Generar pedagogía socrática Mashal contextual
    const mashalData = this.generateMashalPedagogicalData(
      raw.componente,
      raw.enunciado,
      raw.sustento,
      rawCorrectText,
      targetCorrectLetter
    );

    return {
      id: raw.id,
      subjectId,
      subjectName,
      topicId: `tema-${slugTopic || 'general'}`,
      topicName: raw.subcomponente || 'General',
      subtopicId: `subtema-${slugTopic || 'general'}-1`,
      subtopicName: raw.subcomponente || 'Conceptos Fundamentales',
      readingContextTitle: raw.contextoLectura || undefined,
      readingContextId: raw.contextoLectura
        ? this.buildReadingContextId(raw.contextoLectura)
        : undefined,
      originalNumber: raw.numeroOriginal,
      pageReference: raw.pagina || undefined,
      conceptFamilyId: `fam-${slugTopic || 'general'}-01`,
      isPrimaryQuestion: true,
      variantNumber: 1,
      citationLegal: raw.sustento && (raw.sustento.toLowerCase().includes('art') || raw.sustento.toLowerCase().includes('ley')) ? raw.sustento : undefined,
      examOriginSession: 'ESFM Admisión 2024',
      originSubjectRawName: raw.componente,
      originSourceReference: 'Repositorio Oficial Normales ESFM 2024',
      difficultyLevel: 3,
      estimatedSeconds: 90,
      questionLatex: raw.enunciado,
      imageUrl: ReadingComprehensionHelperService.isReadingSubjectOrContext({
        subjectId,
        subjectName,
        hasReadingContext: Boolean(raw.contextoLectura)
      })
        ? undefined
        : inferDiagramRecipeFromQuestionText(raw.enunciado, subjectName),
      options,
      stepByStepSolution: mashalData.stepByStepSolution,
      trapAnalysis: mashalData.trapAnalysis,
      examTip: mashalData.examTip,
      mashalAnalogy: mashalData.mashalAnalogy,
      goldenRule: mashalData.goldenRule,
      lifelineHint: mashalData.lifelineHint,
      status: 'BORRADOR', // Pendiente de revisión y aprobación humana en el Panel Admin
      isAiEnriched: false
    };
  }

  /**
   * Carga todo el repositorio oficial de Normales (359 preguntas) ya balanceado.
   */
  public static loadOfficialEsfmDataset(
    existingSubjects: ReadonlyArray<SubjectRecord>
  ): {
    questions: IngestedQuestionItem[];
    mappings: IngestionSubjectMapping[];
    curricularTopics: CurricularTopicItem[];
    readingContexts: ReadingContextItem[];
  } {
    // Definir mapeos predeterminados por componente oficial
    const componentToSubjectMap: Record<string, { name: string; code: string; area: any; color: string }> = {
      'Comprensión Lectora': {
        name: 'Comprensión Lectora y Razonamiento Verbal',
        code: 'CL-ESFM',
        area: 'HUMANIDADES',
        color: '#06b6d4'
      },
      'Razonamiento Lógico': {
        name: 'Razonamiento Lógico Matemático',
        code: 'RL-ESFM',
        area: 'CIENCIAS_EXACTAS',
        color: '#f59e0b'
      },
      'Conocimientos Generales': {
        name: 'Conocimientos Generales de la Realidad y del SEP',
        code: 'CG-ESFM',
        area: 'HUMANIDADES',
        color: '#10b981'
      },
      'Habilidades Socioemocionales': {
        name: 'Habilidades Socioemocionales y Vocación Docente',
        code: 'HS-ESFM',
        area: 'HUMANIDADES',
        color: '#8b5cf6'
      }
    };

    // Catálogo canónico de materias básicas oficiales para Normales (ESFM)
    const ESFM_CANONICAL_TARGETS: Record<string, { id: string; name: string; code: string; area: any; color: string }> = {
      'Comprensión Lectora': {
        id: 'esfm_comprension_lectora',
        name: 'Comprensión Lectora (ESFM)',
        code: 'CL-ESFM',
        area: 'HUMANIDADES',
        color: '#3B82F6'
      },
      'Razonamiento Lógico': {
        id: 'esfm_razonamiento_logico',
        name: 'Razonamiento Lógico Matemático (ESFM)',
        code: 'RL-ESFM',
        area: 'CIENCIAS_EXACTAS',
        color: '#F59E0B'
      },
      'Conocimientos Generales': {
        id: 'esfm_conocimientos_generales',
        name: 'Conocimientos Generales de la Realidad y Ciencias (ESFM)',
        code: 'CG-ESFM',
        area: 'HUMANIDADES',
        color: '#10B981'
      },
      'Habilidades Socioemocionales': {
        id: 'esfm_habilidades_socioemocionales',
        name: 'Habilidades Socioemocionales y Juicio Situacional (ESFM)',
        code: 'HS-ESFM',
        area: 'NORMATIVA',
        color: '#8B5CF6'
      }
    };

    const uniqueComponents = Array.from(new Set(ESFM_NORMALES_RAW_ROWS.map(r => r.componente)));
    const mappings: IngestionSubjectMapping[] = uniqueComponents.map(comp => {
      const canonicalTarget = ESFM_CANONICAL_TARGETS[comp] || componentToSubjectMap[comp] || {
        id: 'esfm_conocimientos_generales',
        name: comp,
        code: comp.slice(0, 4).toUpperCase(),
        area: 'HUMANIDADES',
        color: '#3B82F6'
      };

      // Vincular con la materia básica correspondiente, asegurando que conserve el nombre oficial del componente
      const exactMatched = existingSubjects.find(s => s.id === canonicalTarget.id || s.codigo === canonicalTarget.code);
      const matched = exactMatched || existingSubjects.find(s =>
        s.nombre.toLowerCase().includes(comp.toLowerCase().slice(0, 10))
      );

      const targetId = matched ? matched.id : canonicalTarget.id;
      const targetName = canonicalTarget.name;
      const targetCode = matched?.codigo || canonicalTarget.code;

      return {
        rawComponentName: comp,
        sourceReference: 'Repositorio Oficial Normales ESFM 2024',
        targetMode: 'EXISTING',
        existingSubjectId: targetId,
        newSubjectName: targetName,
        newSubjectCode: targetCode,
        newSubjectArea: canonicalTarget.area,
        newSubjectColor: canonicalTarget.color
      };
    });

    const questions: IngestedQuestionItem[] = ESFM_NORMALES_RAW_ROWS.map((row, idx) => {
      const map = mappings.find(m => m.rawComponentName === row.componente);
      const subjectId = map?.existingSubjectId || 'esfm_conocimientos_generales';
      const subjectName = map?.newSubjectName || row.componente;

      return this.balanceAndShuffleRawRow(row, idx, subjectId, subjectName);
    });

    // Generar malla curricular oficial exhaustiva con alta densidad de subtemas
    const curricularTopics: CurricularTopicItem[] = [];
    mappings.forEach(m => {
      const subName = m.targetMode === 'EXISTING' && m.existingSubjectId
        ? existingSubjects.find(s => s.id === m.existingSubjectId)?.nombre || m.rawComponentName
        : m.newSubjectName;
      const subCode = m.targetMode === 'EXISTING' && m.existingSubjectId
        ? existingSubjects.find(s => s.id === m.existingSubjectId)?.codigo || 'MAT'
        : m.newSubjectCode;
      curricularTopics.push(...this.heuristicCurricularTopics(subName, subCode));
    });

    // Extraer lecturas extensas de contexto únicas para comprensión lectora
    const readingContexts: ReadingContextItem[] = [];
    const readSet = new Set<string>();
    ESFM_NORMALES_RAW_ROWS.forEach(r => {
      if (r.contextoLectura && !readSet.has(r.contextoLectura)) {
        readSet.add(r.contextoLectura);
        const map = mappings.find(m => m.rawComponentName === r.componente);
        const subId =
          map?.targetMode === 'EXISTING' && map.existingSubjectId
            ? map.existingSubjectId
            : `materia-${r.componente.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

        const officialPassage = findOfficialReadingPassage(r.contextoLectura);
        readingContexts.push({
          id: this.buildReadingContextId(r.contextoLectura),
          subjectId: subId,
          titulo: r.contextoLectura,
          contenidoMarkdown:
            officialPassage?.contentMarkdown ||
            `Fragmento y texto de lectura oficial para el análisis de las preguntas asociadas en el examen de admisión oficial. Cita de origen: ${r.componente}, ${r.pagina || 'Página oficial'}.`,
          autorOFuente: 'Repositorio Académico Oficial ESFM',
          paginaReferencia: officialPassage?.pageReference || r.pagina || undefined,
          tiempoLecturaSegundos: 180
        });
      }
    });

    return { questions, mappings, curricularTopics, readingContexts };
  }

  /**
   * Enriquecimiento con DeepSeek por lotes (de 5 a 10 preguntas).
   * Genera tipos de trampas cognitivas, explicaciones, pista 90s, analogía Mashal y regla de oro.
   */
  public static async enrichBatchWithDeepSeek(
    questionsBatch: IngestedQuestionItem[],
    config: DeepSeekConfig,
    readingContexts?: ReadonlyArray<ReadingContextItem>,
    allowSingleRetry: boolean = true
  ): Promise<{
    enriched: IngestedQuestionItem[];
    tokensUsed: number;
    costUsd: number;
  }> {
    if (!config.apiKey.trim() || questionsBatch.length === 0) {
      return { enriched: questionsBatch, tokensUsed: 0, costUsd: 0 };
    }

    const readingById = new Map<string, ReadingContextItem>();
    const readingByTitle = new Map<string, ReadingContextItem>();
    (readingContexts || []).forEach(r => {
      if (r.id) readingById.set(r.id, r);
      if (r.titulo) readingByTitle.set(r.titulo.trim().toLowerCase(), r);
    });

    const isQuestionReading = (q: IngestedQuestionItem) =>
      ReadingComprehensionHelperService.isReadingSubjectOrContext({
        subjectId: q.subjectId,
        subjectName: q.subjectName,
        hasReadingContext: Boolean(q.readingContextId || q.readingContextTitle)
      });

    const isOptionPlaceholder = (txt: string) => {
      const clean = (txt || '').trim();
      return (
        !clean ||
        /^Opci[oó]n\s+[A-D]$/i.test(clean) ||
        /^Opci[oó]n\s+no\s+especificada$/i.test(clean) ||
        /^Pendiente/i.test(clean)
      );
    };

    const hasReadingQuestions = questionsBatch.some(isQuestionReading);
    const allReadingQuestions = questionsBatch.every(isQuestionReading);
    const hasQuestionsNeedingOptions = questionsBatch.some(q =>
      q.options.some(o => isOptionPlaceholder(o.textLatex))
    );

    // Deduplicar lecturas en el lote: enviar cada lectura 1 sola vez (ahorra ~65% de tokens y evita cortes)
    const uniqueReadingsInBatch: Record<string, string> = {};
    const preguntasPayload = questionsBatch.map(q => {
      const readingObj =
        (q.readingContextId ? readingById.get(q.readingContextId) : undefined) ||
        (q.readingContextTitle ? readingByTitle.get(q.readingContextTitle.trim().toLowerCase()) : undefined);
      const readingKey = q.readingContextTitle || readingObj?.titulo;
      if (readingKey && readingObj?.contenidoMarkdown && !uniqueReadingsInBatch[readingKey]) {
        // Enviar el artículo completo (los artículos ESFM miden ~9.500 chars; 16.000 cubre el 100% sin recortar el final)
        uniqueReadingsInBatch[readingKey] = readingObj.contenidoMarkdown.slice(0, 16000);
      }
      const needsOptions = q.options.some(o => isOptionPlaceholder(o.textLatex));

      return {
        id: q.id,
        materia: q.subjectName,
        tema: q.topicName,
        esComprensionLectora: isQuestionReading(q),
        ...(readingKey ? { tituloLectura: readingKey } : {}),
        ...(needsOptions ? { requiereRedactarOpciones: true } : {}),
        enunciado: q.questionLatex,
        opciones: q.options.map(o => ({ letra: o.label, texto: o.textLatex, esCorrecta: o.isCorrect })),
        sustentoOriginal: q.stepByStepSolution
      };
    });

    const userContentPayload =
      Object.keys(uniqueReadingsInBatch).length > 0
        ? { lecturasReferencia: uniqueReadingsInBatch, preguntas: preguntasPayload }
        : preguntasPayload;

    const optionsGenerationGuide = hasQuestionsNeedingOptions
      ? `
REGLA PARA PREGUNTAS CON "requiereRedactarOpciones": true (preguntas abiertas del PDF oficial con Sustento):
- Redacta los 4 incisos (A, B, C, D) en "textoLatex" de forma rigurosa y plausible para examen oficial de admisión.
- Respeta OBLIGATORIAMENTE cuál letra ya viene marcada con "esCorrecta": true: ese inciso debe expresar con exactitud la idea del "sustentoOriginal", y los otros 3 deben ser distractores realistas (inversión de datos, extrapolación, concepto cruzado o absoluto extremo).`
      : '';

    const systemPrompt = `Actúa como Psicómetra y Docente Experto en Exámenes de Admisión de Bolivia para la plataforma educativa Selah.
Recibirás un lote de preguntas de opción múltiple escaneadas de un examen con su respuesta correcta ya identificada.
Para CADA pregunta, debes generar un objeto JSON con la siguiente estructura estricta:
{
  "id": "string",
  "enunciadoLatex": "Opcional: si el enunciado escaneado tiene fórmulas matemáticas, físicas o químicas en texto plano (ej. H2SO4 + 2NaOH -> Na2SO4 + 2H2O, x^2 - 4 = 0, m/s^2, 30°), devuélvelo limpio con LaTeX ($...$) y mhchem ($\\ce{...}$) SIN cambiar los datos ni el sentido; si es Comprensión Lectora o no tiene fórmulas, deja cadena vacía \"\"",
  "analisisTrampa": "1 o 2 oraciones explicando la trampa conceptual o lectora principal del ejercicio",
  "solucionPasoAPaso": "Demostración clara paso a paso acorde a la materia (en Comprensión Lectora: ubicación en el texto, evidencia textual y descarte de distractores; en Ciencias Exactas: desarrollo matemático/científico con LaTeX cuando aplique)",
  "tipExamen": "Atajo mental ÚNICO y ESPECÍFICO para resolver ESTE ejercicio exacto en menos de 60 segundos sin calculadora (PROHIBIDO repetir el mismo tip entre preguntas o usar tips genéricos)",
  "analogiaMashal": "Una analogía de la vida cotidiana acorde a la materia que fije el concepto en la memoria",
  "reglaDeOro": "Regla mnemotécnica o principio transferible inviolable en 1 línea (NUNCA repitas simplemente la respuesta de este ejercicio)",
  "pistaSalvavidas": "Pista breve que orienta sin regalar la respuesta (para alerta de 90 segundos)",
  "imagenUrl": "Receta svg://... solo si es Matemática, Física, Química o Biología y se beneficia de un gráfico; en Comprensión Lectora deja siempre \"\"",
  "opciones": [
    {
      "letra": "A",
      "textoLatex": "Obligatorio si requiereRedactarOpciones es true; de lo contrario opcional solo si tiene fórmulas matemáticas/físicas/químicas en texto plano para formatear con $...$ o $\\ce{...}$",
      "tipoTrampaCognitiva": "Uno de: LECTURA_APRESURADA | CONCEPTO_CRUZADO | ERROR_CALCULO | ERROR_SIGNO | CONVERSION_UNIDADES | EXTRAPOLACION | REACCION_PUNITIVA_O_EVASIVA | DEFINICION_INCOMPLETA | RESPUESTA_CORRECTA",
      "explicacion": "Frase clara y concisa de por qué es falso o por qué es verdadero"
    }
  ]
}
${optionsGenerationGuide}
${hasReadingQuestions ? READING_COMPREHENSION_PEDAGOGY_PROMPT_GUIDE : ''}
${
  allReadingQuestions
    ? ''
    : `REGLAS DE ECUACIONES Y QUÍMICA:
- Usa $...$ para ecuaciones matemáticas/físicas (fracciones \\frac{a}{b}, potencias, raíces, unidades \\text{m/s}^2).
- Usa $\\ce{...}$ para fórmulas y reacciones químicas (ej. $\\ce{H2SO4}$, $\\ce{2H2 + O2 -> 2H2O}$, $\\ce{SO4^{2-}}$).
${SVG_DIAGRAM_RECIPES_PROMPT_GUIDE}`
}
Responde ÚNICAMENTE con un array JSON de estos objetos. Sin texto introductorio ni markdown adicional.`;

    const endpoint = `${config.baseUrl.replace(/\/+$/, '')}/chat/completions`;
    let tokens = 0;
    let cost = 0;
    let parsedList: any[] = [];

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${config.apiKey.trim()}`
        },
        body: JSON.stringify({
          model: config.model,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: JSON.stringify(userContentPayload) }
          ],
          temperature: 0.2,
          max_tokens: 6000
        })
      });

      if (!response.ok) {
        throw new Error(`DeepSeek API error: ${response.status} ${await response.text()}`);
      }

      const data = await response.json();
      const rawContent = data.choices?.[0]?.message?.content || '[]';
      tokens = Number(data.usage?.total_tokens || 1000);
      cost = (tokens / 1_000_000) * 0.20;
      parsedList = this.extractJsonFromLlmResponse(rawContent);
    } catch (batchErr) {
      // Rescate automático 1 por 1 si falló el lote completo de múltiples preguntas
      if (allowSingleRetry && questionsBatch.length > 1) {
        const rescued: IngestedQuestionItem[] = [];
        let totalTokens = tokens;
        let totalCost = cost;
        for (const singleQ of questionsBatch) {
          try {
            const singleRes = await this.enrichBatchWithDeepSeek([singleQ], config, readingContexts, false);
            rescued.push(...singleRes.enriched);
            totalTokens += singleRes.tokensUsed;
            totalCost += singleRes.costUsd;
          } catch {
            rescued.push(singleQ);
          }
        }
        return { enriched: rescued, tokensUsed: totalTokens, costUsd: totalCost };
      }
      throw batchErr;
    }

    const resultMap = new Map<string, any>();
    if (Array.isArray(parsedList)) {
      parsedList.forEach(item => {
        if (item?.id) resultMap.set(item.id, item);
      });
    }

    // Si alguna pregunta del lote no volvió en el JSON (por corte o respuesta parcial), rescatarla 1 por 1
    if (allowSingleRetry && questionsBatch.length > 1 && resultMap.size < questionsBatch.length) {
      const missingItems = questionsBatch.filter(q => !resultMap.has(q.id));
      for (const missingQ of missingItems) {
        try {
          const singleRes = await this.enrichBatchWithDeepSeek([missingQ], config, readingContexts, false);
          tokens += singleRes.tokensUsed;
          cost += singleRes.costUsd;
          const rescuedItem = singleRes.enriched[0];
          if (rescuedItem && rescuedItem.isAiEnriched) {
            resultMap.set(missingQ.id, { __alreadyEnriched: rescuedItem });
          }
        } catch {
          // conservar item original si falla incluso en individual
        }
      }
    }

    if (resultMap.size === 0) {
      return { enriched: questionsBatch, tokensUsed: tokens, costUsd: cost };
    }

    const enriched = questionsBatch.map(q => {
      const ai = resultMap.get(q.id);
      if (!ai) return q;
      if (ai.__alreadyEnriched) return ai.__alreadyEnriched as IngestedQuestionItem;

      const aiOptionsMap = new Map<string, any>();
      if (Array.isArray(ai.opciones)) {
        ai.opciones.forEach((opt: any) => aiOptionsMap.set(opt.letra, opt));
      }

      const updatedOptions = q.options.map(opt => {
        const aiOpt = aiOptionsMap.get(opt.label);
        if (!aiOpt) return opt;
        return {
          ...opt,
          textLatex:
            typeof aiOpt.textoLatex === 'string' && aiOpt.textoLatex.trim().length > 0
              ? aiOpt.textoLatex.trim()
              : opt.textLatex,
          cognitiveTrapType: aiOpt.tipoTrampaCognitiva || opt.cognitiveTrapType,
          explanationLatex: aiOpt.explicacion || opt.explanationLatex
        };
      });

      const readingQuestion = isQuestionReading(q);
      const candidateLatex =
        typeof ai.enunciadoLatex === 'string' ? ai.enunciadoLatex.trim() : '';
      // Blindaje: nunca permitir que DeepSeek recorte o reemplace un enunciado completo por solo una fórmula (ej. CL-DEF-012)
      const isSafeQuestionRewrite =
        !readingQuestion &&
        candidateLatex.length > 0 &&
        candidateLatex.length >= Math.floor(q.questionLatex.trim().length * 0.65);

      const normalizedQuestionLatex = isSafeQuestionRewrite
        ? candidateLatex
        : q.questionLatex;

      return {
        ...q,
        questionLatex: normalizedQuestionLatex,
        imageUrl: readingQuestion
          ? q.imageUrl
          : q.imageUrl ||
            sanitizeAiDiagramUrl(ai.imagenUrl ?? ai.imageUrl) ||
            inferDiagramRecipeFromQuestionText(normalizedQuestionLatex, q.subjectName),
        options: updatedOptions,
        trapAnalysis: ai.analisisTrampa || q.trapAnalysis,
        stepByStepSolution: ai.solucionPasoAPaso || q.stepByStepSolution,
        examTip: LogicReasoningHelperService.resolveSafeExamTip({
          subjectId: q.subjectId,
          subjectName: q.subjectName,
          topicName: q.topicName,
          questionLatex: normalizedQuestionLatex,
          currentTip: ai.tipExamen || q.examTip
        }),
        mashalAnalogy: ai.analogiaMashal || q.mashalAnalogy,
        goldenRule: ai.reglaDeOro || q.goldenRule,
        lifelineHint: ai.pistaSalvavidas || q.lifelineHint,
        isAiEnriched: true
      };
    });

    return { enriched, tokensUsed: tokens, costUsd: cost };
  }

  /**
   * Genera N preguntas nuevas oficiales para un subtema específico con DeepSeek.
   * Incluye 4 opciones balanceadas al 25% (A, B, C, D) y todos los campos socráticos.
   */
  public static async generateNewQuestionsForSubtopic(params: {
    subjectName: string;
    subjectCode: string;
    topicName: string;
    topicId: string;
    subtopicName: string;
    subtopicId: string;
    count: number;
    contextText?: string;
    config: DeepSeekConfig;
  }): Promise<IngestedQuestionItem[]> {
    const letters: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
    const count = Math.max(1, Math.min(15, params.count || 4));
    const isReadingSubject = ReadingComprehensionHelperService.isReadingSubjectOrContext({
      subjectId: params.subjectCode,
      subjectName: params.subjectName
    });

    if (params.config.apiKey.trim()) {
      try {
        const endpoint = `${params.config.baseUrl.replace(/\/+$/, '')}/chat/completions`;
        const prompt = `Genera ${count} preguntas oficiales de opción múltiple para examen de admisión.
Materia: "${params.subjectName}" (${params.subjectCode})
Tema: "${params.topicName}"
Subtema específico: "${params.subtopicName}"
${params.contextText ? `Contexto o fragmento bibliográfico:\n"""\n${params.contextText.slice(0, 3000)}\n"""` : ''}

REGLAS DE ORO OBLIGATORIAS:
1. BALANCEO EXACTO DE RESPUESTAS AL 25%: En el lote de preguntas, distribuye equitativamente la respuesta correcta entre los incisos 'A', 'B', 'C' y 'D'.
2. CALIDAD SOCRÁTICA SELAH: Para cada pregunta, incluye:
   - "enunciado": Pregunta rigurosa con KaTeX si es matemático/científico.
   - "opciones": Exactamente 4 opciones (A, B, C, D), una correcta y tres distractores con su tipo de trampa cognitiva.
   - "analisisTrampa": La trampa conceptual o lectora principal.
   - "solucionPasoAPaso": Explicación pedagógica paso a paso acorde a la materia.
   - "tipExamen": Atajo mental ÚNICO y ESPECÍFICO para resolver ESTE ejercicio exacto en menos de 60 segundos sin calculadora (nunca repitas tips genéricos).
   - "analogiaMashal": Analogía cotidiana memorable acorde a la materia.
   - "reglaDeOro": Principio transferible en una sola línea (nunca repitas solo los datos de la respuesta).
   - "pistaSalvavidas": Pista que guía sin hacer spoiler.
${isReadingSubject ? READING_COMPREHENSION_PEDAGOGY_PROMPT_GUIDE : ''}
Devuelve ÚNICAMENTE un array JSON con esta estructura exacta:
[
  {
    "enunciado": "Texto de la pregunta...",
    "incisoCorrecto": "A",
    "opciones": [
      { "letra": "A", "texto": "Opción A...", "esCorrecta": true, "tipoTrampa": "RESPUESTA_CORRECTA", "explicacion": "..." },
      { "letra": "B", "texto": "Opción B...", "esCorrecta": false, "tipoTrampa": "LECTURA_APRESURADA", "explicacion": "..." },
      { "letra": "C", "texto": "Opción C...", "esCorrecta": false, "tipoTrampa": "ERROR_CALCULO", "explicacion": "..." },
      { "letra": "D", "texto": "Opción D...", "esCorrecta": false, "tipoTrampa": "CONCEPTO_CRUZADO", "explicacion": "..." }
    ],
    "analisisTrampa": "...",
    "solucionPasoAPaso": "...",
    "tipExamen": "...",
    "analogiaMashal": "...",
    "reglaDeOro": "...",
    "pistaSalvavidas": "...",
    "imagenUrl": ""
  }
]
${
  isReadingSubject
    ? ''
    : `REGLAS DE ECUACIONES: Usa LaTeX ($...$) para matemática/física y $\\ce{...}$ para fórmulas y reacciones químicas.
${SVG_DIAGRAM_RECIPES_PROMPT_GUIDE}`
}`;

        const resp = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${params.config.apiKey.trim()}`
          },
          body: JSON.stringify({
            model: params.config.model,
            messages: [
              {
                role: 'system',
                content:
                  'Eres un docente y psicómetra oficial de exámenes de admisión. Generas preguntas calibradas con distractores clasificados y balanceo estricto 25% A-B-C-D. Devuelve solo el array JSON.'
              },
              { role: 'user', content: prompt }
            ],
            temperature: 0.3,
            max_tokens: 3500
          })
        });

        if (resp.ok) {
          const data = await resp.json();
          const content = data?.choices?.[0]?.message?.content || '[]';
          const parsed = this.extractJsonFromLlmResponse(content);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed.map((item: any, qIdx: number) => {
              const qId = `preg-ia-${params.subtopicId}-${Date.now().toString().slice(-4)}-${qIdx + 1}`;
              const targetCorrect = letters[qIdx % 4];

              const opts: IngestedOption[] = letters.map(letra => {
                const rawOpt = Array.isArray(item.opciones)
                  ? item.opciones.find((o: any) => o.letra === letra)
                  : null;
                const isCorr = letra === targetCorrect;
                return {
                  id: `${qId}-opt-${letra.toLowerCase()}`,
                  label: letra,
                  textLatex: rawOpt?.texto || (isCorr ? 'Opción correcta' : 'Distractor alternativo'),
                  isCorrect: isCorr,
                  cognitiveTrapType: isCorr ? 'RESPUESTA_CORRECTA' : (rawOpt?.tipoTrampa || 'LECTURA_APRESURADA'),
                  explanationLatex: rawOpt?.explicacion || (isCorr ? 'Respuesta correcta.' : 'Distractor no válido.')
                };
              });

              return {
                id: qId,
                subjectId: params.subjectCode,
                subjectName: params.subjectName,
                topicId: params.topicId,
                topicName: params.topicName,
                subtopicId: params.subtopicId,
                subtopicName: params.subtopicName,
                conceptFamilyId: `fam-${params.subtopicId.replace(/^subtema-/, '')}-01`,
                isPrimaryQuestion: qIdx === 0,
                variantNumber: qIdx + 1,
                examOriginSession: 'Simulador Selah DeepSeek',
                difficultyLevel: 3,
                estimatedSeconds: 90,
                questionLatex: item.enunciado || `Pregunta sobre ${params.subtopicName}`,
                imageUrl: isReadingSubject
                  ? undefined
                  : sanitizeAiDiagramUrl(item.imagenUrl ?? item.imageUrl) ||
                    inferDiagramRecipeFromQuestionText(
                      item.enunciado || params.subtopicName,
                      params.subjectName
                    ),
                options: opts,
                stepByStepSolution: item.solucionPasoAPaso || 'Demostración paso a paso basada en el prospecto oficial.',
                trapAnalysis: item.analisisTrampa || 'Confusión común entre términos similares o lectura veloz.',
                examTip: LogicReasoningHelperService.resolveSafeExamTip({
                  subjectId: params.subjectCode,
                  subjectName: params.subjectName,
                  topicName: params.topicName,
                  questionLatex: item.enunciado || params.subtopicName,
                  currentTip: item.tipExamen || ''
                }),
                mashalAnalogy: item.analogiaMashal || 'Como un faro que guía la nave en aguas turbulentas.',
                goldenRule: item.reglaDeOro || 'Aplica la regla de oro del tema antes de operar.',
                lifelineHint: item.pistaSalvavidas || 'Recuerda las definiciones esenciales del subtema.',
                status: 'BORRADOR',
                isAiEnriched: true
              };
            });
          }
        }
      } catch (err) {
        console.warn('Error en generateNewQuestionsForSubtopic:', err);
      }
    }

    // Fallback template de preguntas socráticas calibradas si no hay API key o hay error
    return Array.from({ length: count }).map((_, idx) => {
      const qId = `preg-gen-${params.subtopicId}-${Date.now().toString().slice(-4)}-${idx + 1}`;
      const correctLetter = letters[idx % 4];

      const opts: IngestedOption[] = letters.map(letra => {
        const isCorr = letra === correctLetter;
        return {
          id: `${qId}-opt-${letra.toLowerCase()}`,
          label: letra,
          textLatex: isCorr
            ? `Postulado canónico y verdadero correspondiente a ${params.subtopicName}.`
            : `Distractor de tipo conceptual con generalización apresurada sobre ${params.subtopicName}.`,
          isCorrect: isCorr,
          cognitiveTrapType: isCorr ? 'RESPUESTA_CORRECTA' : 'LECTURA_APRESURADA',
          explanationLatex: isCorr
            ? 'Respuesta correcta respaldada en el prospecto oficial.'
            : 'Distractor que no satisface la premisa técnica planteada.'
        };
      });

      return {
        id: qId,
        subjectId: params.subjectCode,
        subjectName: params.subjectName,
        topicId: params.topicId,
        topicName: params.topicName,
        subtopicId: params.subtopicId,
        subtopicName: params.subtopicName,
        conceptFamilyId: `fam-${params.subtopicId.replace(/^subtema-/, '')}-01`,
        isPrimaryQuestion: idx === 0,
        variantNumber: idx + 1,
        examOriginSession: 'Simulador Selah DeepSeek',
        difficultyLevel: 3,
        estimatedSeconds: 90,
        questionLatex: `¿Cuál de las siguientes afirmaciones describe de manera precisa el principio fundamental de **${params.subtopicName}** en el examen de admisión?`,
        options: opts,
        stepByStepSolution: `Analizando el concepto de ${params.subtopicName}, se comprueba la regla técnica oficial.`,
        trapAnalysis: 'Lectura apresurada de términos o confusión entre causa y efecto.',
        examTip: 'Descarta primero las opciones que utilicen términos absolutistas como siempre o nunca.',
        mashalAnalogy: 'Como los cimientos de una casa que deben ser sólidos antes de levantar los muros.',
        goldenRule: 'Verifica la definición canónica del subtema antes de elegir la respuesta.',
        lifelineHint: 'Enfócate en la relación directa entre el concepto y sus condiciones de aplicación.',
        status: 'BORRADOR',
        isAiEnriched: false
      };
    });
  }

  /**
   * Genera 3 ejercicios gemelos progresivos (Nivel 2 Base, Nivel 3–4 Espejo Oficial, Nivel 5 Trampa Revancha)
   * dentro de la misma familia conceptual a partir de una pregunta oficial.
   */
  public static async generateProgressiveTwinsForQuestion(params: {
    readonly source: IngestedQuestionItem;
    readonly existingVariantCount: number;
    readonly config: DeepSeekConfig;
  }): Promise<{
    readonly twins: IngestedQuestionItem[];
    readonly tokensUsed: number;
    readonly costUsd: number;
  }> {
    const { source, config } = params;
    const famId = source.conceptFamilyId || `fam-${source.topicId.replace(/^tema-/, '')}-01`;
    const targetLevels: ReadonlyArray<2 | 4 | 5> = [2, 4, 5];
    const letters: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];

    if (!config.apiKey.trim()) {
      return { twins: [], tokensUsed: 0, costUsd: 0 };
    }

    const isReadingSource = ReadingComprehensionHelperService.isReadingSubjectOrContext({
      subjectId: source.subjectId,
      subjectName: source.subjectName,
      hasReadingContext: Boolean(source.readingContextId || source.readingContextTitle)
    });

    const endpoint = `${config.baseUrl.replace(/\/+$/, '')}/chat/completions`;
    const prompt = `A partir de la siguiente pregunta oficial de "${source.subjectName}" (tema "${source.topicName}"), genera EXACTAMENTE 3 ejercicios gemelos isomórficos con dificultad progresiva dentro de la misma familia conceptual:
1) Gemelo 1 (nivel 2): números/caso más accesible para practicar la mecánica sin perder rigor.
2) Gemelo 2 (nivel 4): espejo fiel de examen oficial de admisión con otros datos.
3) Gemelo 3 (nivel 5): variante avanzada con trampa cognitiva fuerte para Simulacro de Revancha.

PREGUNTA BASE:
${source.questionLatex}
OPCIONES BASE:
${source.options.map(o => `${o.label}) ${o.textLatex}${o.isCorrect ? ' [CORRECTA]' : ''}`).join('\n')}
SOLUCIÓN BASE:
${source.stepByStepSolution}

REGLAS OBLIGATORIAS:
- Distribuye la letra correcta entre distintos incisos ('A', 'B', 'C', 'D').
- Genera un "tipExamen" ÚNICO y ESPECÍFICO para cada gemelo (no repitas el mismo texto genérico).
${
  isReadingSource
    ? READING_COMPREHENSION_PEDAGOGY_PROMPT_GUIDE
    : `- Usa LaTeX ($...$) para fórmulas matemáticas/físicas y $\\ce{...}$ para química.
- NUNCA uses tips de Comprensión Lectora en preguntas de Razonamiento Lógico o Ciencias Exactas.`
}
- Devuelve ÚNICAMENTE un array JSON de 3 objetos con esta estructura:
[
  {
    "dificultad": 2,
    "enunciado": "...",
    "opciones": [
      { "letra": "A", "texto": "...", "esCorrecta": true, "tipoTrampa": "RESPUESTA_CORRECTA", "explicacion": "..." },
      { "letra": "B", "texto": "...", "esCorrecta": false, "tipoTrampa": "ERROR_CALCULO", "explicacion": "..." },
      { "letra": "C", "texto": "...", "esCorrecta": false, "tipoTrampa": "LECTURA_APRESURADA", "explicacion": "..." },
      { "letra": "D", "texto": "...", "esCorrecta": false, "tipoTrampa": "CONCEPTO_CRUZADO", "explicacion": "..." }
    ],
    "analisisTrampa": "...",
    "solucionPasoAPaso": "...",
    "tipExamen": "...",
    "analogiaMashal": "...",
    "reglaDeOro": "...",
    "pistaSalvavidas": "..."
  }
]`;

    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${config.apiKey.trim()}`
      },
      body: JSON.stringify({
        model: config.model,
        messages: [
          {
            role: 'system',
            content:
              'Eres un psicómetra experto en exámenes de admisión de Bolivia (ESFM, UMSA, UMSS, UAGRM). Generas 3 gemelos progresivos calibrados en niveles 2, 4 y 5. Responde únicamente con un array JSON válido.'
          },
          { role: 'user', content: prompt }
        ],
        temperature: 0.35,
        max_tokens: 3500
      })
    });

    if (!resp.ok) {
      throw new Error(`DeepSeek API error: ${resp.status}`);
    }

    const data = await resp.json();
    const rawContent = data?.choices?.[0]?.message?.content || '[]';
    const tokensUsed = Number(data?.usage?.total_tokens || 1200);
    const costUsd = (tokensUsed / 1_000_000) * 0.2;
    const parsed = this.extractJsonFromLlmResponse(rawContent);

    if (!Array.isArray(parsed) || parsed.length === 0) {
      return { twins: [], tokensUsed, costUsd };
    }

    const stamp = Date.now().toString().slice(-4);
    const twins: IngestedQuestionItem[] = parsed.slice(0, 3).map((item: any, idx: number) => {
      const targetDiff = targetLevels[idx] || 4;
      const nextVar = params.existingVariantCount + idx + 1;
      const twinId = `${source.id}-prog-n${targetDiff}-${stamp}-${idx + 1}`;
      const rawOpts = Array.isArray(item.opciones) ? item.opciones : [];
      const hasMarkedCorrect = rawOpts.some((o: any) => Boolean(o?.esCorrecta));
      const fallbackCorrectLetter = letters[(idx + 1) % 4];

      const opts: IngestedOption[] = letters.map(letra => {
        const found = rawOpts.find((o: any) => String(o?.letra || '').toUpperCase() === letra);
        const isCorr = hasMarkedCorrect ? Boolean(found?.esCorrecta) : letra === fallbackCorrectLetter;
        return {
          id: `${twinId}-opt-${letra.toLowerCase()}`,
          label: letra,
          textLatex: found?.texto || (isCorr ? 'Opción correcta' : 'Distractor alternativo'),
          isCorrect: isCorr,
          cognitiveTrapType: isCorr ? 'RESPUESTA_CORRECTA' : (found?.tipoTrampa || 'LECTURA_APRESURADA'),
          explanationLatex: found?.explicacion || (isCorr ? 'Respuesta correcta.' : 'Distractor no válido.')
        };
      });

      const questionLatex = item.enunciado || source.questionLatex;
      const safeTip = LogicReasoningHelperService.resolveSafeExamTip({
        subjectId: source.subjectId,
        subjectName: source.subjectName,
        topicName: source.topicName,
        questionLatex,
        currentTip: item.tipExamen || source.examTip
      });

      return {
        ...source,
        id: twinId,
        originalNumber: `${source.originalNumber || '1'}-G${nextVar}`,
        conceptFamilyId: famId,
        isPrimaryQuestion: false,
        variantNumber: nextVar,
        difficultyLevel: targetDiff,
        estimatedSeconds: targetDiff >= 4 ? 90 : 60,
        questionLatex,
        options: opts,
        trapAnalysis: item.analisisTrampa || source.trapAnalysis,
        stepByStepSolution: item.solucionPasoAPaso || source.stepByStepSolution,
        examTip: safeTip,
        mashalAnalogy: item.analogiaMashal || source.mashalAnalogy,
        goldenRule: item.reglaDeOro || source.goldenRule,
        lifelineHint: item.pistaSalvavidas || source.lifelineHint,
        status: 'EN_REVISION',
        isAiEnriched: true,
        alreadyInSupabase: false
      };
    });

    return { twins, tokensUsed, costUsd };
  }

  /**
   * Identifica y extrae automáticamente las materias de origen detectadas en un texto o PDF.
   * Utiliza DeepSeek si hay API Key disponible o un analizador semántico de reglas heurísticas.
   */
  public static async detectSubjectsFromText(
    rawText: string,
    sourceName: string,
    config: DeepSeekConfig,
    institutionId?: string
  ): Promise<DetectedSubjectItem[]> {
    if (!rawText.trim()) return [];

    const isEsfmContext = /(esfm|esfp|normal|maestr)/i.test(`${institutionId || ''} ${sourceName}`);

    // Fallback heurístico si no hay API Key o texto breve
    const sample = rawText.slice(0, 12000);
    if (!config.apiKey.trim()) {
      return this.heuristicSubjectDetection(sample, sourceName, institutionId);
    }

    try {
      const endpoint = `${config.baseUrl.replace(/\/+$/, '')}/chat/completions`;
      const esfmGuidance = isEsfmContext
        ? `
IMPORTANTE (ESFM / NORMALES DE BOLIVIA):
Este material pertenece al examen de admisión de las Normales (ESFM/ESFP), que tiene EXCLUSIVAMENTE 4 componentes oficiales:
1. "Comprensión Lectora"
2. "Razonamiento Lógico"
3. "Conocimientos Generales"
4. "Habilidades Socioemocionales"
Devuelve SOLO los componentes presentes entre esos 4 (máximo 4 elementos). PROHIBIDO separar o inventar materias como "Física Preuniversitaria", "Química General y Orgánica", "Biología", "Historia" o "Geografía" solo porque esas palabras aparezcan dentro de una lectura o pregunta de Conocimientos Generales.`
        : '';

      const prompt = `Analiza el siguiente texto extraído de un material oficial de admisión ("${sourceName}").
Tu tarea es identificar las MATERIAS o ÁREAS DE CONOCIMIENTO presentes en el documento.${esfmGuidance}
Devuelve ÚNICAMENTE un array JSON válido con la siguiente estructura:
[
  {
    "id": "slug-materia",
    "rawName": "Nombre original en el texto (ej. Razonamiento Lógico)",
    "sourceReference": "${sourceName}",
    "estimatedQuestionsCount": 20,
    "sampleTopics": ["Tema 1", "Tema 2", "Tema 3"]
  }
]
Texto a analizar:
"""
${sample}
"""`;

      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${config.apiKey.trim()}`
        },
        body: JSON.stringify({
          model: config.model,
          messages: [
            { role: 'system', content: 'Eres un analista curricular experto. Devuelve estrictamente el JSON sin texto introductorio ni formato markdown extra.' },
            { role: 'user', content: prompt }
          ],
          temperature: 0.1,
          max_tokens: 1500
        })
      });

      if (!resp.ok) {
        return this.heuristicSubjectDetection(sample, sourceName, institutionId);
      }

      const data = await resp.json();
      const content = data?.choices?.[0]?.message?.content || '';
      const cleanJson = content.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanJson);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((item: any, idx: number) => ({
          id: item.id || `materia-det-${idx + 1}`,
          rawName: item.rawName || `Materia ${idx + 1}`,
          sourceReference: sourceName,
          estimatedQuestionsCount: item.estimatedQuestionsCount || 25,
          sampleTopics: Array.isArray(item.sampleTopics) ? item.sampleTopics : []
        }));
      }
    } catch (err) {
      console.warn('Fallo en detección DeepSeek, usando analizador heurístico:', err);
    }

    return this.heuristicSubjectDetection(sample, sourceName, institutionId);
  }

  private static heuristicSubjectDetection(
    sampleText: string,
    sourceName: string,
    institutionId?: string
  ): DetectedSubjectItem[] {
    const textLower = sampleText.toLowerCase();
    const isEsfmContext = /(esfm|esfp|normal|maestr)/i.test(`${institutionId || ''} ${sourceName}`);

    if (isEsfmContext) {
      const esfmCandidates = [
        {
          id: 'det-comprension-lectora',
          patterns: ['comprensión lectora', 'comprension lectora', 'lectura comprensiva', 'texto de lectura'],
          name: 'Comprensión Lectora',
          topics: ['Idea Principal', 'Inferencia Textual', 'Análisis Crítico']
        },
        {
          id: 'det-razonamiento-logico',
          patterns: ['razonamiento lógico', 'razonamiento logico', 'lógico matemático', 'logico matematico', 'series numéricas'],
          name: 'Razonamiento Lógico',
          topics: ['Patrones y Series', 'Deducción Lógica', 'Resolución de Problemas']
        },
        {
          id: 'det-conocimientos-generales',
          patterns: ['conocimientos generales', 'realidad nacional', 'ley 070', 'avelino siñani', 'constitución política'],
          name: 'Conocimientos Generales',
          topics: ['Ley 070 MESCP', 'Constitución Política', 'Realidad Nacional']
        },
        {
          id: 'det-habilidades-socioemocionales',
          patterns: ['habilidades socioemocionales', 'socioemocional', 'juicio situacional', 'convivencia escolar', 'educación inclusiva'],
          name: 'Habilidades Socioemocionales',
          topics: ['Convivencia Escolar', 'Ética Docente', 'Resolución Pacífica']
        }
      ];

      const detectedEsfm: DetectedSubjectItem[] = [];
      esfmCandidates.forEach(cand => {
        if (cand.patterns.some(p => textLower.includes(p))) {
          detectedEsfm.push({
            id: cand.id,
            rawName: cand.name,
            sourceReference: sourceName,
            estimatedQuestionsCount: 25,
            sampleTopics: cand.topics
          });
        }
      });

      if (detectedEsfm.length > 0) {
        return detectedEsfm;
      }

      // Si el archivo ESFM no tenía encabezados explícitos en el extracto, devolver los 4 componentes oficiales
      return esfmCandidates.map(cand => ({
        id: cand.id,
        rawName: cand.name,
        sourceReference: sourceName,
        estimatedQuestionsCount: 25,
        sampleTopics: cand.topics
      }));
    }

    const sanitizedText = textLower
      .replace(/educaci[oó]n f[ií]sica|actividad f[ií]sica|condici[oó]n f[ií]sica/g, ' ');

    const candidateKeywords = [
      { key: 'comprensión lectora', name: 'Comprensión Lectora y Razonamiento Verbal', topics: ['Idea Principal', 'Inferencia', 'Sinónimos y Antónimos'] },
      { key: 'matemática', name: 'Matemática y Razonamiento Numérico', topics: ['Aritmética', 'Álgebra', 'Ecuaciones'] },
      { key: 'razonamiento lógico', name: 'Razonamiento Lógico', topics: ['Patrones', 'Series', 'Deducción'] },
      { key: 'física', name: 'Física Preuniversitaria', topics: ['Cinemática', 'Dinámica', 'Vectores'] },
      { key: 'química', name: 'Química General y Orgánica', topics: ['Estequiometría', 'Gases', 'Nomenclatura'] },
      { key: 'biología', name: 'Biología Celular y Anatomía', topics: ['Célula', 'Genética', 'Sistemas Humanos'] },
      { key: 'historia', name: 'Historia de Bolivia y Cívica', topics: ['Guerra del Chaco', 'Revolución de 1952', 'Estado Plurinacional'] },
      { key: 'geografía', name: 'Geografía de Bolivia', topics: ['Orografía', 'Hidrografía', 'División Política'] },
      { key: 'conocimientos generales', name: 'Conocimientos Generales del SEP y Realidad', topics: ['Ley 070 Avelino Siñani', 'Constitución Política'] },
      { key: 'psicotécnico', name: 'Aptitud Psicotécnica y Espacial', topics: ['Analogías Visuales', 'Dominó y Matrices'] }
    ];

    const detected: DetectedSubjectItem[] = [];
    candidateKeywords.forEach((cand) => {
      if (sanitizedText.includes(cand.key)) {
        detected.push({
          id: `det-${cand.key.replace(/\s+/g, '-')}`,
          rawName: cand.name,
          sourceReference: sourceName,
          estimatedQuestionsCount: 20,
          sampleTopics: cand.topics
        });
      }
    });

    if (detected.length === 0) {
      detected.push({
        id: 'det-general',
        rawName: 'Contenido General del Examen',
        sourceReference: sourceName,
        estimatedQuestionsCount: 25,
        sampleTopics: ['Conceptos Fundamentales', 'Habilidades de Admisión']
      });
    }

    return detected;
  }

  /**
   * Genera temas y subtemas curriculares para una materia aprobada con ALTA GRANULARIDAD (4 a 7 subtemas por tema).
   */
  public static async generateCurricularTopics(
    subjectName: string,
    subjectCode: string,
    contextSnippet: string,
    config: DeepSeekConfig,
    minSubtopicsPerTopic: number = 4
  ): Promise<CurricularTopicItem[]> {
    if (!config.apiKey.trim()) {
      return this.heuristicCurricularTopics(subjectName, subjectCode);
    }

    try {
      const endpoint = `${config.baseUrl.replace(/\/+$/, '')}/chat/completions`;
      const prompt = `Diseña la malla curricular oficial de TEMAS y SUBTEMAS para la materia "${subjectName}" (${subjectCode}) con base en el siguiente contexto/material:
"""
${contextSnippet.slice(0, 8000)}
"""

REGLAS DE ORO DE ALTA GRANULARIDAD (OBLIGATORIAS):
1. PROFUNDIDAD EXHAUSTIVA: En exámenes de admisión oficiales (ESFM, Normales, UMSA, UAGRM, etc.), los temas NO deben tener solo 1 o 2 subtemas. Cada tema principal DEBE contener OBLIGATORIAMENTE entre ${minSubtopicsPerTopic} y ${minSubtopicsPerTopic + 3} SUBTEMAS específicos, delimitados y operables.
2. Genera entre 3 y 5 TEMAS PRINCIPALES para cubrir la materia en su totalidad.
3. Para CADA subtema genera obligatoriamente:
   - "codigoSubtema": "ST-01", "ST-02", etc.
   - "formulaLatex": fórmula matemática, ley física, principio normativo o regla sintáctica/conceptual clave en LaTeX.
   - "flashcardFrente": pregunta desafiante para memorización activa de 5 segundos (Flashcard 5s).
   - "flashcardReverso": respuesta técnica, directa y canónica.

Devuelve ÚNICAMENTE un JSON válido (array de temas) con esta estructura:
[
  {
    "id": "tema-${subjectCode.toLowerCase()}-1",
    "nombre": "Nombre del Tema Principal 1",
    "codigoTema": "T-01",
    "orden": 1,
    "subtopics": [
      {
        "id": "subtema-${subjectCode.toLowerCase()}-1-1",
        "nombre": "Subtema Específico 1",
        "codigoSubtema": "ST-01",
        "formulaLatex": "Fórmula o principio clave",
        "flashcardFrente": "¿Pregunta flashcard 5s?",
        "flashcardReverso": "Respuesta canónica"
      },
      {
        "id": "subtema-${subjectCode.toLowerCase()}-1-2",
        "nombre": "Subtema Específico 2",
        "codigoSubtema": "ST-02",
        "formulaLatex": "Fórmula o principio clave",
        "flashcardFrente": "¿Pregunta flashcard 5s?",
        "flashcardReverso": "Respuesta canónica"
      },
      {
        "id": "subtema-${subjectCode.toLowerCase()}-1-3",
        "nombre": "Subtema Específico 3",
        "codigoSubtema": "ST-03",
        "formulaLatex": "Fórmula o principio clave",
        "flashcardFrente": "¿Pregunta flashcard 5s?",
        "flashcardReverso": "Respuesta canónica"
      },
      {
        "id": "subtema-${subjectCode.toLowerCase()}-1-4",
        "nombre": "Subtema Específico 4",
        "codigoSubtema": "ST-04",
        "formulaLatex": "Fórmula o principio clave",
        "flashcardFrente": "¿Pregunta flashcard 5s?",
        "flashcardReverso": "Respuesta canónica"
      }
    ]
  }
]`;

      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${config.apiKey.trim()}`
        },
        body: JSON.stringify({
          model: config.model,
          messages: [
            {
              role: 'system',
              content:
                'Eres un experto diseñador curricular oficial preuniversitario y de escuelas de maestros. Generas estructuras curriculares exhaustivas y de alta granularidad con múltiples subtemas por tema. Devuelve únicamente el array JSON sin formato markdown ni explicaciones.'
            },
            { role: 'user', content: prompt }
          ],
          temperature: 0.25,
          max_tokens: 4500
        })
      });

      if (resp.ok) {
        const data = await resp.json();
        const content = data?.choices?.[0]?.message?.content || '';
        const clean = content.replace(/```json/g, '').replace(/```/g, '').trim();
        const parsed = JSON.parse(clean);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((t: any, idx: number) => ({
            id: t.id || `tema-${subjectCode.toLowerCase()}-${idx + 1}`,
            subjectId: subjectCode,
            nombre: t.nombre || `Tema ${idx + 1}`,
            codigoTema: t.codigoTema || `T-${String(idx + 1).padStart(2, '0')}`,
            orden: t.orden || idx + 1,
            subtopics: Array.isArray(t.subtopics)
              ? t.subtopics.map((st: any, sIdx: number) => ({
                id: st.id || `subtema-${subjectCode.toLowerCase()}-${idx + 1}-${sIdx + 1}`,
                nombre: st.nombre || `Subtema ${sIdx + 1}`,
                codigoSubtema: st.codigoSubtema || `ST-${String(sIdx + 1).padStart(2, '0')}`,
                formulaLatex: st.formulaLatex || 'Principio conceptual oficial',
                flashcardFrente: st.flashcardFrente || `¿Principio clave de ${st.nombre || 'este subtema'}?`,
                flashcardReverso: st.flashcardReverso || 'Respuesta canónica de la bibliografía oficial.'
              }))
              : []
          }));
        }
      }
    } catch (err) {
      console.warn('Error DeepSeek en temas curriculares, usando fallback heurístico:', err);
    }

    return this.heuristicCurricularTopics(subjectName, subjectCode);
  }

  public static heuristicCurricularTopics(subjectName: string, subjectCode: string): CurricularTopicItem[] {
    const lower = `${subjectName} ${subjectCode}`.toLowerCase();

    // 1. COMPRENSIÓN LECTORA / LENGUAJE / RAZONAMIENTO VERBAL
    if (lower.includes('lector') || lower.includes('lengua') || lower.includes('verbal') || lower.includes('literatura') || lower.includes('cl-')) {
      return [
        {
          id: `tema-${subjectCode.toLowerCase()}-1`,
          subjectId: subjectCode,
          nombre: 'Tipología Textual y Estructura Discursiva',
          codigoTema: 'T-01',
          orden: 1,
          subtopics: [
            {
              id: `subtema-${subjectCode.toLowerCase()}-1-1`,
              nombre: 'Textos Argumentativos, Tesis y Estructura Premisa-Conclusión',
              codigoSubtema: 'ST-01',
              formulaLatex: '\\text{Tesis} + \\text{Argumentos} \\rightarrow \\text{Conclusión}',
              flashcardFrente: '¿Cómo identificar la tesis en un texto argumentativo?',
              flashcardReverso: 'Es la postura u opinión central que el autor defiende o refuta.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-1-2`,
              nombre: 'Textos Expositivos, Científicos y Divulgativos',
              codigoSubtema: 'ST-02',
              formulaLatex: '\\text{Introducción} + \\text{Desarrollo Explicativo} + \\text{Síntesis}',
              flashcardFrente: '¿Qué caracteriza al texto expositivo?',
              flashcardReverso: 'La objetividad informativa y la ausencia de juicios valorativos subjetivos.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-1-3`,
              nombre: 'Textos Narrativos y Recursos Retóricos',
              codigoSubtema: 'ST-03',
              formulaLatex: '\\text{Planteamiento} + \\text{Nudo} + \\text{Desenlace}',
              flashcardFrente: '¿Cuál es el rol del punto de vista del narrador?',
              flashcardReverso: 'Determina el alcance, fiabilidad y perspectiva de la información relatada.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-1-4`,
              nombre: 'Textos Continuos vs Discontinuos (Infografías y Tablas)',
              codigoSubtema: 'ST-04',
              formulaLatex: '\\text{Lectura Icono-Verbal} = \\text{Datos} + \\text{Relaciones Visuales}',
              flashcardFrente: '¿Qué se evalúa en un texto discontinuo?',
              flashcardReverso: 'La integración coherente de datos gráficos con el sentido global del texto.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-1-5`,
              nombre: 'Intencionalidad del Autor y Tono del Discurso',
              codigoSubtema: 'ST-05',
              formulaLatex: '\\text{Tono} \\in \\{\\text{Irónico, Reflexivo, Crítico, Didáctico, Polémico}\\}',
              flashcardFrente: '¿Cómo se deduce el tono del autor?',
              flashcardReverso: 'A través de la adjetivación y los modalizadores deónticos/epistémicos empleados.'
            }
          ]
        },
        {
          id: `tema-${subjectCode.toLowerCase()}-2`,
          subjectId: subjectCode,
          nombre: 'Niveles de Comprensión Lectora e Inferencia',
          codigoTema: 'T-02',
          orden: 2,
          subtopics: [
            {
              id: `subtema-${subjectCode.toLowerCase()}-2-1`,
              nombre: 'Nivel Literal: Localización de Datos y Cifras Explícitas',
              codigoSubtema: 'ST-01',
              formulaLatex: '\\text{Respuesta} = \\text{Dato Textual Exacto o Paráfrasis Inmediata}',
              flashcardFrente: '¿Qué trampa es común en preguntas de nivel literal?',
              flashcardReverso: 'Opciones que extrapolan o añaden conclusiones no mencionadas por el autor.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-2-2`,
              nombre: 'Nivel Inferencial: Deducción de Ideas Implícitas',
              codigoSubtema: 'ST-02',
              formulaLatex: '\\text{Pistas Textuales} + \\text{Premisas} \\rightarrow \\text{Inferencia Válida}',
              flashcardFrente: '¿Cuál es la diferencia entre inferir y suponer?',
              flashcardReverso: 'La inferencia está sustentada en premisas directas del texto; la suposición carece de sustento.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-2-3`,
              nombre: 'Determinación de la Idea Central y el Tema Global',
              codigoSubtema: 'ST-03',
              formulaLatex: '\\text{Tema} = \\text{¿De qué trata?} \\quad \\mid \\quad \\text{Idea Central} = \\text{¿Qué sostiene?}',
              flashcardFrente: '¿Cómo se formula la idea principal?',
              flashcardReverso: 'Como una oración bimembre con verbo conjugado que resume la tesis.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-2-4`,
              nombre: 'Nivel Crítico: Evaluación de Argumentos y Falacias',
              codigoSubtema: 'ST-04',
              formulaLatex: '\\text{Argumento Válido} \\neq \\text{Ad Hominem} \\mid \\text{Ad Verecundiam}',
              flashcardFrente: '¿Qué es una falacia argumentativa?',
              flashcardReverso: 'Un razonamiento que aparenta ser válido pero contiene un vicio lógico.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-2-5`,
              nombre: 'Síntesis, Resumen y Titulación de Párrafos',
              codigoSubtema: 'ST-05',
              formulaLatex: '\\text{Título} = \\text{Palabra Clave} + \\text{Aspecto Específico}',
              flashcardFrente: '¿Qué condición debe cumplir un buen título?',
              flashcardReverso: 'Ser conciso, englobar todo el texto y no enfocarse solo en un detalle secundario.'
            }
          ]
        },
        {
          id: `tema-${subjectCode.toLowerCase()}-3`,
          subjectId: subjectCode,
          nombre: 'Semántica, Léxico y Relaciones Léxicas',
          codigoTema: 'T-03',
          orden: 3,
          subtopics: [
            {
              id: `subtema-${subjectCode.toLowerCase()}-3-1`,
              nombre: 'Sinonimia y Antonimia Contextual',
              codigoSubtema: 'ST-01',
              formulaLatex: '\\text{Significado} = f(\\text{Contexto Oracional})',
              flashcardFrente: '¿Por qué importa el contexto en la sinonimia?',
              flashcardReverso: 'Porque las palabras son polisémicas y su valor denotativo varía según la oración.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-3-2`,
              nombre: 'Homonimia, Homofonía y Paronimia',
              codigoSubtema: 'ST-02',
              formulaLatex: '\\text{Homófonas: Igual Sonido} \\neq \\text{Diferente Grafía y Significado}',
              flashcardFrente: '¿Ejemplo de paronimia crítica en admisiones?',
              flashcardReverso: 'Afecto (cariño) vs Efecto (resultado).'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-3-3`,
              nombre: 'Conectores Lógicos y Cohesión Interpárrafo',
              codigoSubtema: 'ST-03',
              formulaLatex: '\\text{Causa} \\rightarrow \\text{Consecuencia} \\mid \\text{Concesión} \\mid \\text{Adición}',
              flashcardFrente: '¿Qué conector introduce una restricción sin anular la idea previa?',
              flashcardReverso: 'Conectores concesivos: aunque, a pesar de que, si bien.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-3-4`,
              nombre: 'Analogías Verbales y Método RON',
              codigoSubtema: 'ST-04',
              formulaLatex: 'A : B :: C : D \\quad (\\text{Relación, Orden, Naturaleza})',
              flashcardFrente: '¿Cuál es el método RON en analogías?',
              flashcardReverso: 'Identificar primero la Relación de base, luego el Orden de términos y finalmente la Naturaleza conceptual.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-3-5`,
              nombre: 'Precisión Léxica y Eliminación de Ambigüedades',
              codigoSubtema: 'ST-05',
              formulaLatex: '\\text{Término Preciso} \\succ \\text{Palabras Baúl (cosa, hacer, algo)}',
              flashcardFrente: '¿Qué es la cosificación léxica?',
              flashcardReverso: 'El uso vicioso de términos comodín en lugar del sustantivo exacto.'
            }
          ]
        },
        {
          id: `tema-${subjectCode.toLowerCase()}-4`,
          subjectId: subjectCode,
          nombre: 'Morfosintaxis y Normativa de la Lengua Española',
          codigoTema: 'T-04',
          orden: 4,
          subtopics: [
            {
              id: `subtema-${subjectCode.toLowerCase()}-4-1`,
              nombre: 'Acentuación General, Tildación Diacrítica y Enfática',
              codigoSubtema: 'ST-01',
              formulaLatex: '\\text{Agudas } (n, s, v), \\; \\text{Llanas } (\\neg n, \\neg s), \\; \\text{Esdrújulas } (\\forall)',
              flashcardFrente: '¿Cuándo lleva tilde diacrítica el monosílabo "dé"?',
              flashcardReverso: 'Cuando es forma verbal de dar; "de" preposición no lleva tilde.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-4-2`,
              nombre: 'Puntuación: Jerarquía de la Coma, Punto y Coma y Dos Puntos',
              codigoSubtema: 'ST-02',
              formulaLatex: '\\text{Coma Hiperbática, Vocativa, Elíptica, Incidental}',
              flashcardFrente: '¿Dónde está prohibida la coma?',
              flashcardReverso: 'Entre sujeto y verbo principal (coma criminal o asesina).'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-4-3`,
              nombre: 'Concordancia Nominal y Verbal',
              codigoSubtema: 'ST-03',
              formulaLatex: '\\text{Núcleo del Sujeto Plural} \\rightarrow \\text{Verbo Plural}',
              flashcardFrente: '¿Cómo concuerda el verbo impersonal "haber"?',
              flashcardReverso: 'Siempre en singular: "Hubo problemas", nunca "hubieron".'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-4-4`,
              nombre: 'Oraciones Compuestas: Coordinadas y Subordinadas',
              codigoSubtema: 'ST-04',
              formulaLatex: '\\text{Subordinada Sustantiva} = \\text{Sustituible por \"eso\"}',
              flashcardFrente: '¿Qué prueba sintáctica detecta una proposición subordinada sustantiva?',
              flashcardReverso: 'Reemplazar toda la cláusula por el pronombre demostrativo neutro "eso".'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-4-5`,
              nombre: 'Vicios de Dicción y Corrección Idiomática',
              codigoSubtema: 'ST-05',
              formulaLatex: '\\text{Evitar: Queísmo, Dequeísmo, Redundancia, Anfibología}',
              flashcardFrente: '¿Cómo detectar el dequeísmo?',
              flashcardReverso: 'Transformar la oración en pregunta: ¿De qué duda? (correcto) vs ¿Qué piensa? (sin de).'
            }
          ]
        }
      ];
    }

    // 2. RAZONAMIENTO LÓGICO MATEMÁTICO / MATEMÁTICA
    if (lower.includes('matem') || lower.includes('logic') || lower.includes('rl-') || lower.includes('arit') || lower.includes('algeb')) {
      return [
        {
          id: `tema-${subjectCode.toLowerCase()}-1`,
          subjectId: subjectCode,
          nombre: 'Aritmética Operativa y Proporcionalidad',
          codigoTema: 'T-01',
          orden: 1,
          subtopics: [
            {
              id: `subtema-${subjectCode.toLowerCase()}-1-1`,
              nombre: 'Jerarquía de Operaciones y Propiedades Numéricas',
              codigoSubtema: 'ST-01',
              formulaLatex: '\\text{PEMDAS: Paréntesis} \\rightarrow \\text{Exponentes} \\rightarrow \\times / \\div \\rightarrow + / -',
              flashcardFrente: '¿Cuál es el resultado de 8 - 2 * 3?',
              flashcardReverso: '2 (primero la multiplicación 2 * 3 = 6, luego 8 - 6 = 2).'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-1-2`,
              nombre: 'Razones, Proporciones y Reparto Proporcional',
              codigoSubtema: 'ST-02',
              formulaLatex: '\\frac{a}{b} = \\frac{c}{d} \\iff a \\cdot d = b \\cdot c',
              flashcardFrente: '¿Qué es una proporción directa?',
              flashcardReverso: 'Dos magnitudes donde su cociente constante se mantiene igual.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-1-3`,
              nombre: 'Regla de Tres Simple y Compuesta',
              codigoSubtema: 'ST-03',
              formulaLatex: 'x = \\frac{a_1 \\cdot b_2}{b_1} \\quad (\\text{Inversa: producto constante})',
              flashcardFrente: '¿Cuándo dos magnitudes son inversamente proporcionales?',
              flashcardReverso: 'Cuando al duplicar una, la otra se reduce a la mitad (ej. obreros y días).'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-1-4`,
              nombre: 'Porcentajes, Aumentos y Descuentos Sucesivos',
              codigoSubtema: 'ST-04',
              formulaLatex: 'D_{\\text{único}} = \\left(d_1 + d_2 - \\frac{d_1 \\cdot d_2}{100}\\right)\\%',
              flashcardFrente: '¿Dos descuentos sucesivos del 20% equivalen al 40%?',
              flashcardReverso: 'Falso: equivalen a 20 + 20 - 4 = 36%.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-1-5`,
              nombre: 'Fracciones y Problemas de Reducción a la Unidad',
              codigoSubtema: 'ST-05',
              formulaLatex: '\\frac{1}{T_{\\text{juntos}}} = \\frac{1}{t_1} + \\frac{1}{t_2}',
              flashcardFrente: '¿Fórmula para dos grifos llenando un tanque juntos?',
              flashcardReverso: 'La suma de las tasas inversas de tiempo: 1/T = 1/t1 + 1/t2.'
            }
          ]
        },
        {
          id: `tema-${subjectCode.toLowerCase()}-2`,
          subjectId: subjectCode,
          nombre: 'Álgebra, Polinomios y Ecuaciones',
          codigoTema: 'T-02',
          orden: 2,
          subtopics: [
            {
              id: `subtema-${subjectCode.toLowerCase()}-2-1`,
              nombre: 'Leyes de Exponentes y Radicales',
              codigoSubtema: 'ST-01',
              formulaLatex: 'a^m \\cdot a^n = a^{m+n}, \\quad (a^m)^n = a^{m \\cdot n}, \\quad a^{-n} = \\frac{1}{a^n}',
              flashcardFrente: '¿A qué es igual x^0 para todo x distinto de cero?',
              flashcardReverso: 'Es igual a 1.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-2-2`,
              nombre: 'Productos Notables y Factorización Canónica',
              codigoSubtema: 'ST-02',
              formulaLatex: '(a+b)^2 = a^2+2ab+b^2, \\quad a^2-b^2=(a-b)(a+b)',
              flashcardFrente: '¿Qué es una diferencia de cuadrados?',
              flashcardReverso: 'El producto de dos binomios conjugados: (a - b)(a + b).'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-2-3`,
              nombre: 'Fracciones Algebraicas y Simplificación',
              codigoSubtema: 'ST-03',
              formulaLatex: '\\frac{P(x)}{Q(x)} \\quad \\text{con } Q(x) \\neq 0',
              flashcardFrente: '¿Qué paso es obligatorio antes de simplificar una fracción algebraica?',
              flashcardReverso: 'Factorizar completamente el numerador y el denominador.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-2-4`,
              nombre: 'Ecuaciones Lineales y Sistemas 2x2',
              codigoSubtema: 'ST-04',
              formulaLatex: 'ax + b = 0 \\iff x = -\\frac{b}{a}',
              flashcardFrente: '¿Cuándo un sistema lineal 2x2 no tiene solución?',
              flashcardReverso: 'Cuando las rectas son paralelas (pendientes iguales, ordenadas distintas).'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-2-5`,
              nombre: 'Ecuaciones Cuadráticas y Discriminante',
              codigoSubtema: 'ST-05',
              formulaLatex: 'x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}, \\quad \\Delta = b^2-4ac',
              flashcardFrente: '¿Qué indica un discriminante positivo (Delta > 0)?',
              flashcardReverso: 'Que la ecuación cuadrática tiene dos raíces reales y diferentes.'
            }
          ]
        },
        {
          id: `tema-${subjectCode.toLowerCase()}-3`,
          subjectId: subjectCode,
          nombre: 'Geometría, Perímetros, Áreas y Volúmenes',
          codigoTema: 'T-03',
          orden: 3,
          subtopics: [
            {
              id: `subtema-${subjectCode.toLowerCase()}-3-1`,
              nombre: 'Ángulos, Triángulos y Teorema de Pitágoras',
              codigoSubtema: 'ST-01',
              formulaLatex: 'a^2 + b^2 = c^2, \\quad \\sum \\angle_{\\text{internos}} = 180^\\circ',
              flashcardFrente: '¿Cuánto suman los ángulos interiores de cualquier triángulo?',
              flashcardReverso: 'Siempre 180 grados sexagesimales.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-3-2`,
              nombre: 'Áreas de Figuras Planas y Regiones Sombreadas',
              codigoSubtema: 'ST-02',
              formulaLatex: 'A_{\\triangle} = \\frac{b \\cdot h}{2}, \\quad A_{\\bigcirc} = \\pi r^2',
              flashcardFrente: '¿Estrategia para áreas sombreadas complejas?',
              flashcardReverso: 'Restar el área no sombreada del área total de la figura envolvente.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-3-3`,
              nombre: 'Semejanza de Triángulos y Teorema de Tales',
              codigoSubtema: 'ST-03',
              formulaLatex: '\\frac{A_1}{A_2} = k^2, \\quad \\frac{L_1}{L_2} = k',
              flashcardFrente: '¿Si los lados de un polígono se duplican, cómo cambia su área?',
              flashcardReverso: 'Se cuadruplica (k^2 = 2^2 = 4 veces).'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-3-4`,
              nombre: 'Perímetros y Longitud de Circunferencia',
              codigoSubtema: 'ST-04',
              formulaLatex: 'P_{\\bigcirc} = 2\\pi r = \\pi d',
              flashcardFrente: '¿Cuál es la diferencia entre círculo y circunferencia?',
              flashcardReverso: 'La circunferencia es el borde perimetral; el círculo es la superficie encerrada.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-3-5`,
              nombre: 'Cuerpos Geométricos, Prismas y Cilindros',
              codigoSubtema: 'ST-05',
              formulaLatex: 'V_{\\text{cilindro}} = \\pi r^2 h, \\quad V_{\\text{esfera}} = \\frac{4}{3}\\pi r^3',
              flashcardFrente: '¿Qué fracción del volumen de un cilindro ocupa un cono de igual base y altura?',
              flashcardReverso: 'Exactamente un tercio (1/3).'
            }
          ]
        },
        {
          id: `tema-${subjectCode.toLowerCase()}-4`,
          subjectId: subjectCode,
          nombre: 'Series, Sucesiones y Razonamiento Psicotécnico',
          codigoTema: 'T-04',
          orden: 4,
          subtopics: [
            {
              id: `subtema-${subjectCode.toLowerCase()}-4-1`,
              nombre: 'Sucesiones Aritméticas y Sumatorias',
              codigoSubtema: 'ST-01',
              formulaLatex: 'a_n = a_1 + (n-1)d, \\quad S_n = \\frac{n(a_1+a_n)}{2}',
              flashcardFrente: '¿Fórmula para la suma de los primeros n números enteros naturales?',
              flashcardReverso: 'S = n(n + 1) / 2.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-4-2`,
              nombre: 'Sucesiones Alfanuméricas y Patrones Dobles',
              codigoSubtema: 'ST-02',
              formulaLatex: 'A=1, B=2, \\dots, Z=27',
              flashcardFrente: '¿Qué patrón sospechar si los términos suben y bajan sucesivamente?',
              flashcardReverso: 'Dos series entrelazadas en posiciones pares e impares.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-4-3`,
              nombre: 'Matrices Gráficas y Rotación Espacial',
              codigoSubtema: 'ST-03',
              formulaLatex: '\\text{Rotación } 45^\\circ / 90^\\circ, \\; \\text{Simetría Axial, Conteo de Elementos}',
              flashcardFrente: '¿Cómo analizar una matriz gráfica 3x3?',
              flashcardReverso: 'Verificar el patrón primero por filas y corroborar la regla por columnas.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-4-4`,
              nombre: 'Problemas sobre Edades y Relaciones Familiares',
              codigoSubtema: 'ST-04',
              formulaLatex: '\\Delta t_{\\text{edades}} = \\text{constante universal}',
              flashcardFrente: '¿Qué propiedad matemática no cambia entre dos personas con el paso del tiempo?',
              flashcardReverso: 'La diferencia de sus edades siempre se mantiene constante.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-4-5`,
              nombre: 'Certezas y Principio del Peor de los Casos',
              codigoSubtema: 'ST-05',
              formulaLatex: '\\text{Certeza} = \\text{Peor escenario posible} + 1',
              flashcardFrente: '¿Cuál es la regla de oro en problemas de certezas?',
              flashcardReverso: 'Asumir la peor suerte posible hasta que el evento sea matemáticamente inevitable.'
            }
          ]
        }
      ];
    }

    // 3. CONOCIMIENTOS GENERALES / SEP / LEY 070 / CPE / HISTORIA
    if (lower.includes('conocimiento') || lower.includes('cg-') || lower.includes('sep') || lower.includes('070') || lower.includes('cpe') || lower.includes('historia')) {
      return [
        {
          id: `tema-${subjectCode.toLowerCase()}-1`,
          subjectId: subjectCode,
          nombre: 'Sistema Educativo Plurinacional (Ley 070 Avelino Siñani - Elizardo Pérez)',
          codigoTema: 'T-01',
          orden: 1,
          subtopics: [
            {
              id: `subtema-${subjectCode.toLowerCase()}-1-1`,
              nombre: 'Bases, Fines y Objetivos de la Educación Boliviana',
              codigoSubtema: 'ST-01',
              formulaLatex: '\\text{Educación Descolonizadora, Comunitaria, Productiva e Intracultural}',
              flashcardFrente: '¿Cuáles son las bases fundamentales de la Ley 070?',
              flashcardReverso: 'Es descolonizadora, liberadora, comunitaria, productiva y plurilingüe.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-1-2`,
              nombre: 'Estructura del SEP: Subsistemas Regular, Alternativo y Superior',
              codigoSubtema: 'ST-02',
              formulaLatex: '\\text{SEP} = \\text{Regular} + \\text{Alternativa/Especial} + \\text{Superior (ESFM)}',
              flashcardFrente: '¿Qué institución forma a los maestros del SEP?',
              flashcardReverso: 'Las Escuelas Superiores de Formación de Maestras y Maestros (ESFM).'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-1-3`,
              nombre: 'Campos de Saberes y Conocimientos del Currículo Base',
              codigoSubtema: 'ST-03',
              formulaLatex: '\\text{Cosmos y Pensamiento, Vida Tierra Territorio, Comunidad y Sociedad, Ciencia Tecnología}',
              flashcardFrente: '¿Cuáles son los 4 campos de saberes en el MESCP?',
              flashcardReverso: 'Cosmos y Pensamiento; Vida Tierra Territorio; Comunidad y Sociedad; Ciencia, Tecnología y Producción.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-1-4`,
              nombre: 'Dimensiones del Ser Humano (Ser, Saber, Hacer, Decidir)',
              codigoSubtema: 'ST-04',
              formulaLatex: '\\text{Evaluación Holística} = \\text{Ser} + \\text{Saber} + \\text{Hacer} + \\text{Decidir}',
              flashcardFrente: '¿Qué evalúa la dimensión del Decidir en la Ley 070?',
              flashcardReverso: 'La capacidad de impacto social, liderazgo comunitario y transformación de la realidad.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-1-5`,
              nombre: 'Proyecto Sociocomunitario Productivo (PSP) y Currículo Regionalizado',
              codigoSubtema: 'ST-05',
              formulaLatex: '\\text{Currículo Base} + \\text{Regionalizado} + \\text{Diversificado}',
              flashcardFrente: '¿Cuál es la función del PSP en la escuela?',
              flashcardReverso: 'Vincular las áreas de aprendizaje con las necesidades y problemáticas de la comunidad.'
            }
          ]
        },
        {
          id: `tema-${subjectCode.toLowerCase()}-2`,
          subjectId: subjectCode,
          nombre: 'Constitución Política del Estado Plurinacional de Bolivia',
          codigoTema: 'T-02',
          orden: 2,
          subtopics: [
            {
              id: `subtema-${subjectCode.toLowerCase()}-2-1`,
              nombre: 'Bases Fundamentales y Principios Ético-Morales',
              codigoSubtema: 'ST-01',
              formulaLatex: '\\text{Ama Suwa, Ama Llulla, Ama Q\'illa} \\mid \\text{Suma Qamaña (Vivir Bien)}',
              flashcardFrente: '¿Qué significa "Suma Qamaña" en la CPE?',
              flashcardReverso: 'Vivir Bien en armonía con la Madre Tierra y la comunidad.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-2-2`,
              nombre: 'Derechos Civiles, Políticos y Educativos (Art. 77 CPE)',
              codigoSubtema: 'ST-02',
              formulaLatex: '\\text{Educación: Función Suprema y Primera Responsabilidad Financiera}',
              flashcardFrente: '¿Cómo define el Artículo 77 de la CPE a la educación boliviana?',
              flashcardReverso: 'Es una función suprema y primera responsabilidad financiera del Estado.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-2-3`,
              nombre: 'Estructura de Poder: Órganos del Estado Plurinacional',
              codigoSubtema: 'ST-03',
              formulaLatex: '\\text{Órganos: Legislativo, Ejecutivo, Judicial y Electoral Plurinacional}',
              flashcardFrente: '¿Cuáles son los 4 órganos de poder del Estado boliviano?',
              flashcardReverso: 'Legislativo, Ejecutivo, Judicial y Electoral.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-2-4`,
              nombre: 'Régimen de Autonomías y Descentralización',
              codigoSubtema: 'ST-04',
              formulaLatex: '\\text{Autonomías: Departamental, Regional, Municipal e Indígena}',
              flashcardFrente: '¿Qué tipos de autonomías reconoce la Constitución?',
              flashcardReverso: 'Departamental, regional, municipal e indígena originaria campesina.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-2-5`,
              nombre: 'Recursos Naturales Estratégicos y Medio Ambiente',
              codigoSubtema: 'ST-05',
              formulaLatex: '\\text{Recursos Naturales: Propiedad inalienable del pueblo boliviano}',
              flashcardFrente: '¿Cuál es el estatus constitucional de los hidrocarburos y el litio?',
              flashcardReverso: 'Son estratégicos y su administración corresponde con exclusividad al Estado.'
            }
          ]
        },
        {
          id: `tema-${subjectCode.toLowerCase()}-3`,
          subjectId: subjectCode,
          nombre: 'Historia Crítica y Realidad Contemporánea de Bolivia',
          codigoTema: 'T-03',
          orden: 3,
          subtopics: [
            {
              id: `subtema-${subjectCode.toLowerCase()}-3-1`,
              nombre: 'Movimientos Indígenas, Anticoloniales y Escuela de Warisata',
              codigoSubtema: 'ST-01',
              formulaLatex: '1931 \\rightarrow \\text{Escuela Ayllu de Warisata (Avelino Siñani y Elizardo Pérez)}',
              flashcardFrente: '¿Cuál fue el legado pedagógico de Warisata?',
              flashcardReverso: 'La primera escuela productiva comunitaria basada en el trabajo cooperativo y el ayllu.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-3-2`,
              nombre: 'Guerra del Pacífico (1879) y Pérdidas Territoriales',
              codigoSubtema: 'ST-02',
              formulaLatex: '14 \\text{ Feb } 1879 \\rightarrow \\text{Invasión a Antofagasta} \\mid \\text{Tratado de 1904}',
              flashcardFrente: '¿Qué puerto boliviano fue invadido el 14 de febrero de 1879?',
              flashcardReverso: 'El puerto de Antofagasta.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-3-3`,
              nombre: 'Guerra del Chaco (1932-1935) y Conciencia Nacional',
              codigoSubtema: 'ST-03',
              formulaLatex: '\\text{Boquerón, Km 7, Villamontes} \\rightarrow \\text{Generación del Chaco}',
              flashcardFrente: '¿Qué consecuencia social clave trajo la Guerra del Chaco?',
              flashcardReverso: 'El encuentro interétnico e interclase que gestó la conciencia nacional para 1952.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-3-4`,
              nombre: 'Revolución Nacional de 1952 y sus Cuatro Conquistas',
              codigoSubtema: 'ST-04',
              formulaLatex: '\\text{Voto Universal} + \\text{Reforma Agraria} + \\text{Nacionalización} + \\text{Código Educación}',
              flashcardFrente: '¿Cuáles fueron los 4 hitos de la Revolución del 52?',
              flashcardReverso: 'Voto universal, reforma agraria, nacionalización de las minas y código de la educación.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-3-5`,
              nombre: 'Recuperación de la Democracia (1982) y Época Plurinacional',
              codigoSubtema: 'ST-05',
              formulaLatex: '1982 \\rightarrow \\text{Retorno a la Democracia (Hernán Siles Zuazo)}',
              flashcardFrente: '¿Cuándo se fundó la República de Bolivia?',
              flashcardReverso: 'El 6 de agosto de 1825 en la Casa de la Libertad, Sucre.'
            }
          ]
        },
        {
          id: `tema-${subjectCode.toLowerCase()}-4`,
          subjectId: subjectCode,
          nombre: 'Geografía Económica, Diversidad Cultural y Población',
          codigoTema: 'T-04',
          orden: 4,
          subtopics: [
            {
              id: `subtema-${subjectCode.toLowerCase()}-4-1`,
              nombre: 'Regiones Fisiográficas y Cuencas Hidrográficas',
              codigoSubtema: 'ST-01',
              formulaLatex: '\\text{Altiplano } (28\\%) + \\text{Valles } (13\\%) + \\text{Llanos } (59\\%)',
              flashcardFrente: '¿Cuál es el departamento territorialmente más extenso de Bolivia?',
              flashcardReverso: 'Santa Cruz, seguido de Beni.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-4-2`,
              nombre: 'Cuencas Hidrográficas (Amazonas, Plata y Endorreica)',
              codigoSubtema: 'ST-02',
              formulaLatex: '\\text{Cuenca Amazonas: Mamoré, Beni, Madera}',
              flashcardFrente: '¿A qué cuenca hidrográfica desemboca el río Mamoré?',
              flashcardReverso: 'A la Cuenca del Amazonas.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-4-3`,
              nombre: '36 Naciones y Pueblos Indígena Originarios',
              codigoSubtema: 'ST-03',
              formulaLatex: '\\text{Idiomas Oficiales (Art. 5 CPE)}',
              flashcardFrente: '¿Cuáles son las tres lenguas indígenas más habladas en Bolivia?',
              flashcardReverso: 'Quechua, Aymara y Guaraní.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-4-4`,
              nombre: 'Eje Central, Demografía y Dinámica Urbana',
              codigoSubtema: 'ST-04',
              formulaLatex: '\\text{Eje Central: La Paz, Cochabamba, Santa Cruz}',
              flashcardFrente: '¿Qué departamentos concentran más del 70% de la población del país?',
              flashcardReverso: 'La Paz, Cochabamba y Santa Cruz.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-4-5`,
              nombre: 'Recursos Estratégicos: Litio, Gas e Hidrocarburos',
              codigoSubtema: 'ST-05',
              formulaLatex: '\\text{Salar de Uyuni: Mayor reserva de litio}',
              flashcardFrente: '¿Dónde se encuentra el mayor yacimiento de litio de Bolivia?',
              flashcardReverso: 'En el Salar de Uyuni, departamento de Potosí.'
            }
          ]
        }
      ];
    }

    // 4. HABILIDADES SOCIOEMOCIONALES Y VOCACIÓN DOCENTE
    if (lower.includes('socioemoc') || lower.includes('hs-') || lower.includes('vocac')) {
      return [
        {
          id: `tema-${subjectCode.toLowerCase()}-1`,
          subjectId: subjectCode,
          nombre: 'Vocación de Servicio y Compromiso Ético Comunitario',
          codigoTema: 'T-01',
          orden: 1,
          subtopics: [
            {
              id: `subtema-${subjectCode.toLowerCase()}-1-1`,
              nombre: 'Identidad, Sentido de Misión y Vocación Docente',
              codigoSubtema: 'ST-01',
              formulaLatex: '\\text{Vocación} = \\text{Pasión por Educar} + \\text{Ética Pública} + \\text{Compromiso Social}',
              flashcardFrente: '¿Qué distingue a la vocación docente de un empleo rutinario?',
              flashcardReverso: 'El compromiso ético con el desarrollo integral del estudiante y su entorno comunitario.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-1-2`,
              nombre: 'Empatía, Escucha Activa y Sensibilidad Social',
              codigoSubtema: 'ST-02',
              formulaLatex: '\\text{Escucha Activa} = \\text{Atención Plena} + \\text{Validación Emocional}',
              flashcardFrente: '¿Cómo actúa un docente empático ante una dificultad del estudiante?',
              flashcardReverso: 'Investiga el contexto familiar o emocional antes de aplicar sanciones punitivas.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-1-3`,
              nombre: 'Inclusión Educativa y No Discriminación',
              codigoSubtema: 'ST-03',
              formulaLatex: '\\text{Inclusión} = \\text{Equidad en Acceso, Trato y Respeto a la Diversidad}',
              flashcardFrente: '¿Cuál es la postura del docente ante la diversidad lingüística o cultural?',
              flashcardReverso: 'Cero discriminación y fomento del aprendizaje colaborativo intercultural.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-1-4`,
              nombre: 'Resiliencia Docente en Contextos Vulnerables',
              codigoSubtema: 'ST-04',
              formulaLatex: '\\text{Resiliencia} = \\text{Adaptación Creativa ante la Escasez de Recursos}',
              flashcardFrente: '¿Cómo afronta el maestro la carencia de materiales didácticos?',
              flashcardReverso: 'Aprovechando saberes comunitarios y recursos del entorno natural local.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-1-5`,
              nombre: 'Coherencia Ética y Rol Ejemplar en la Comunidad',
              codigoSubtema: 'ST-05',
              formulaLatex: '\\text{Coherencia} = \\text{Discurso Pedagógico} \\equiv \\text{Práctica Diaria}',
              flashcardFrente: '¿Por qué el maestro es un referente comunitario en Bolivia?',
              flashcardReverso: 'Porque sus valores y conducta modelan el comportamiento de niños y jóvenes.'
            }
          ]
        },
        {
          id: `tema-${subjectCode.toLowerCase()}-2`,
          subjectId: subjectCode,
          nombre: 'Gestión Socioemocional y Resolución de Conflictos Escolares',
          codigoTema: 'T-02',
          orden: 2,
          subtopics: [
            {
              id: `subtema-${subjectCode.toLowerCase()}-2-1`,
              nombre: 'Autorregulación Emocional y Control del Estrés en el Aula',
              codigoSubtema: 'ST-01',
              formulaLatex: '\\text{Pausa Consciente} \\rightarrow \\text{Respiración} \\rightarrow \\text{Respuesta Asertiva}',
              flashcardFrente: '¿Qué debe evitar un maestro ante un estudiante desafiante?',
              flashcardReverso: 'Reaccionar con ira, gritos o humillaciones públicas.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-2-2`,
              nombre: 'Mediación de Conflictos y Justicia Restaurativa',
              codigoSubtema: 'ST-02',
              formulaLatex: '\\text{Conflicto} = \\text{Oportunidad Pedagógica de Aprendizaje Comunitario}',
              flashcardFrente: '¿Cuál es el fin de la justicia restaurativa en el aula?',
              flashcardReverso: 'Reparar el daño y restablecer las relaciones antes que aplicar un castigo ciego.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-2-3`,
              nombre: 'Prevención e Intervención ante el Acoso Escolar (Bullying)',
              codigoSubtema: 'ST-03',
              formulaLatex: '\\text{Detección Temprana} + \\text{Protección a la Víctima} + \\text{Acompañamiento}',
              flashcardFrente: '¿Cuál es el mayor error al abordar el bullying?',
              flashcardReverso: 'Minimizarlo como un simple "juego de niños" o culpar a la víctima.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-2-4`,
              nombre: 'Comunicación Asertiva con Madres y Padres de Familia',
              codigoSubtema: 'ST-04',
              formulaLatex: '\\text{Asertividad} = \\text{Claridad Objetiva} + \\text{Respeto Mutuo}',
              flashcardFrente: '¿Cómo comunicar una debilidad pedagógica a los tutores?',
              flashcardReverso: 'Reconociendo primero logros y acordando metas conjuntas de mejora en el hogar.'
            },
            {
              id: `subtema-${subjectCode.toLowerCase()}-2-5`,
              nombre: 'Construcción de un Clima de Aula Seguro y Motivador',
              codigoSubtema: 'ST-05',
              formulaLatex: '\\text{Clima Positivo} \\rightarrow \\text{Menor Ansiedad} \\rightarrow \\text{Mayor Aprendizaje}',
              flashcardFrente: '¿Cómo se despierta la motivación intrínseca en los estudiantes?',
              flashcardReverso: 'Vinculando el contenido con sus proyectos de vida y reconociendo el esfuerzo.'
            }
          ]
        }
      ];
    }

    // 5. FALLBACK GENERAL DE ALTA GRANULARIDAD (Para cualquier otra materia)
    return [
      {
        id: `tema-${subjectCode.toLowerCase()}-1`,
        subjectId: subjectCode,
        nombre: 'Fundamentos Epistemológicos y Conceptos Nucleares',
        codigoTema: 'T-01',
        orden: 1,
        subtopics: [
          {
            id: `subtema-${subjectCode.toLowerCase()}-1-1`,
            nombre: 'Definiciones Clave y Nomenclatura Oficial',
            codigoSubtema: 'ST-01',
            formulaLatex: '\\text{Definición Canónica y Marco Teórico de } ' + subjectName,
            flashcardFrente: `¿Qué principio define formalmente a ${subjectName}?`,
            flashcardReverso: 'La base conceptual establecida en el prospecto oficial de admisión.'
          },
          {
            id: `subtema-${subjectCode.toLowerCase()}-1-2`,
            nombre: 'Principios Rectores y Leyes Fundamentales',
            codigoSubtema: 'ST-02',
            formulaLatex: '\\text{Principio General } A \\iff B',
            flashcardFrente: '¿Qué ley rectora rige los fenómenos de este tema?',
            flashcardReverso: 'El postulado canónico validado por la literatura oficial.'
          },
          {
            id: `subtema-${subjectCode.toLowerCase()}-1-3`,
            nombre: 'Clasificación Taxonómica y Categorías Primarias',
            codigoSubtema: 'ST-03',
            formulaLatex: '\\text{Categorías: Primaria, Secundaria y Complementaria}',
            flashcardFrente: '¿Cuáles son las divisiones esenciales en este tópico?',
            flashcardReverso: 'Los grupos taxonómicos formales del temario.'
          },
          {
            id: `subtema-${subjectCode.toLowerCase()}-1-4`,
            nombre: 'Variables, Parámetros y Factores Críticos',
            codigoSubtema: 'ST-04',
            formulaLatex: 'y = f(x_1, x_2, \\dots, x_n)',
            flashcardFrente: '¿Qué variable tiene mayor sensibilidad en los modelos de examen?',
            flashcardReverso: 'La variable independiente clave señalada en el texto.'
          }
        ]
      },
      {
        id: `tema-${subjectCode.toLowerCase()}-2`,
        subjectId: subjectCode,
        nombre: 'Aplicación Práctica, Métodos y Resolución de Problemas',
        codigoTema: 'T-02',
        orden: 2,
        subtopics: [
          {
            id: `subtema-${subjectCode.toLowerCase()}-2-1`,
            nombre: 'Modelos de Examen Típicos y Casos Recurrentes',
            codigoSubtema: 'ST-01',
            formulaLatex: '\\text{Algoritmo de Resolución en } < 90\\text{ segundos}',
            flashcardFrente: '¿Cuál es el distractor más común en preguntas prácticas?',
            flashcardReverso: 'Cálculos apresurados o confusión entre variables directas e inversas.'
          },
          {
            id: `subtema-${subjectCode.toLowerCase()}-2-2`,
            nombre: 'Técnicas de Descarte y Análisis de Incisos',
            codigoSubtema: 'ST-02',
            formulaLatex: '\\text{Descarte} = \\text{Identificar trampas por absolutismo (siempre, nunca)}',
            flashcardFrente: '¿Cómo descartar opciones trampa rápidamente?',
            flashcardReverso: 'Eliminando opciones con generalizaciones categóricas infundadas.'
          },
          {
            id: `subtema-${subjectCode.toLowerCase()}-2-3`,
            nombre: 'Ejercicios de Integración y Análisis Multivariable',
            codigoSubtema: 'ST-03',
            formulaLatex: '\\text{Síntesis Práctica Aplicada}',
            flashcardFrente: '¿Qué estrategia usar en problemas de múltiples pasos?',
            flashcardReverso: 'Resolver por etapas anotando los datos intermedios explícitamente.'
          },
          {
            id: `subtema-${subjectCode.toLowerCase()}-2-4`,
            nombre: 'Casos Frontera y Condiciones de Borde',
            codigoSubtema: 'ST-04',
            formulaLatex: '\\lim_{x \\to 0} f(x) \\quad \\mid \\quad \\text{Casos límite}',
            flashcardFrente: '¿Por qué se evalúan condiciones de borde en admisión?',
            flashcardReverso: 'Para comprobar si el estudiante comprende el límite de validez de la regla.'
          }
        ]
      },
      {
        id: `tema-${subjectCode.toLowerCase()}-3`,
        subjectId: subjectCode,
        nombre: 'Análisis Crítico, Síntesis y Evaluación de Evidencias',
        codigoTema: 'T-03',
        orden: 3,
        subtopics: [
          {
            id: `subtema-${subjectCode.toLowerCase()}-3-1`,
            nombre: 'Interpretación de Datos, Tablas y Gráficos Especializados',
            codigoSubtema: 'ST-01',
            formulaLatex: '\\text{Tendencia} = \\frac{\\Delta y}{\\Delta x}',
            flashcardFrente: '¿Qué verificar primero al leer un gráfico o tabla?',
            flashcardReverso: 'Las unidades de medida y las escalas en ambos ejes.'
          },
          {
            id: `subtema-${subjectCode.toLowerCase()}-3-2`,
            nombre: 'Deducción de Conclusiones y Tesis Justificadas',
            codigoSubtema: 'ST-02',
            formulaLatex: '\\text{Premisa Mayor} + \\text{Premisa Menor} \\rightarrow \\text{Conclusión}',
            flashcardFrente: '¿Cuándo una conclusión es formalmente válida?',
            flashcardReverso: 'Cuando se desprende lógicamente de las premisas sin añadir premisas ocultas.'
          },
          {
            id: `subtema-${subjectCode.toLowerCase()}-3-3`,
            nombre: 'Contraste de Teorías y Posiciones Contrapuestas',
            codigoSubtema: 'ST-03',
            formulaLatex: '\\text{Tesis} \\neq \\text{Antítesis} \\rightarrow \\text{Síntesis}',
            flashcardFrente: '¿Cuál es el valor del contraste de teorías?',
            flashcardReverso: 'Identificar fortalezas y limitaciones de cada enfoque según el problema.'
          },
          {
            id: `subtema-${subjectCode.toLowerCase()}-3-4`,
            nombre: 'Reglas de Oro Mnemotécnicas para el Día del Examen',
            codigoSubtema: 'ST-04',
            formulaLatex: '\\text{Regla de Oro: Lectura Precisa} \\succ \\text{Cálculo Veloz}',
            flashcardFrente: '¿Cuál es la regla de oro definitiva en este tema?',
            flashcardReverso: 'Comprender qué se pide con exactitud antes de lanzarse a responder.'
          }
        ]
      }
    ];
  }

  // =========================================================================
  // MEMORIA DE EQUIVALENCIAS DE MATERIAS
  // =========================================================================
  public static getSubjectEquivalences(): Record<string, IngestionSubjectMapping> {
    if (typeof window === 'undefined') return {};
    try {
      const raw = localStorage.getItem(STORAGE_SUBJECT_EQUIVALENCES_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  public static saveSubjectEquivalence(mapping: IngestionSubjectMapping): void {
    if (typeof window === 'undefined') return;
    try {
      const curr = this.getSubjectEquivalences();
      curr[mapping.rawComponentName.trim().toLowerCase()] = mapping;
      localStorage.setItem(STORAGE_SUBJECT_EQUIVALENCES_KEY, JSON.stringify(curr));
    } catch {
      // quota
    }
  }

  // =========================================================================
  // HISTORIAL Y AUDITORÍA DE LOTES DE INGESTA SQL (REVISOR, CREADOR Y FECHA)
  // =========================================================================
  public static getAuditBatches(): IngestionAuditBatch[] {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(STORAGE_AUDIT_BATCHES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  public static saveAuditBatch(batch: IngestionAuditBatch): void {
    if (typeof window === 'undefined') return;
    try {
      const list = this.getAuditBatches();
      const idx = list.findIndex(b => b.id === batch.id);
      if (idx >= 0) {
        list[idx] = batch;
      } else {
        list.unshift(batch);
      }
      localStorage.setItem(STORAGE_AUDIT_BATCHES_KEY, JSON.stringify(list.slice(0, 50)));
    } catch {
      // quota
    }
  }

  public static updateAuditBatch(batchId: string, updates: Partial<IngestionAuditBatch>): void {
    if (typeof window === 'undefined') return;
    try {
      const list = this.getAuditBatches();
      const updated = list.map(b => (b.id === batchId ? { ...b, ...updates } : b));
      localStorage.setItem(STORAGE_AUDIT_BATCHES_KEY, JSON.stringify(updated));
    } catch {
      // quota
    }
  }

  public static deleteAuditBatch(batchId: string): void {
    if (typeof window === 'undefined') return;
    try {
      const list = this.getAuditBatches().filter(b => b.id !== batchId);
      localStorage.setItem(STORAGE_AUDIT_BATCHES_KEY, JSON.stringify(list));
    } catch {
      // quota
    }
  }

  /**
   * Genera el script SQL definitivo (compatible con 01_ESTRUCTURA_SUPABASE_SELAH.sql).
   * Incluye cabecera de auditoría formal con Creador, Revisor, Carpeta y Fecha.
   */
  public static generatePostgreSqlScript(params: {
    institutionId: string;
    institutionName?: string;
    institutionSigla?: string;
    institutionType?: string;
    institutionDepartment?: string;
    institutionCity?: string;
    examId?: string;
    questions: IngestedQuestionItem[];
    mappings: IngestionSubjectMapping[];
    curricularTopics?: CurricularTopicItem[];
    readingContexts?: ReadingContextItem[];
    officialBook?: OfficialBookMetadata | null;
    socraticChallenges?: ReadonlyArray<GeneratedSocraticChallengeItem>;
    tutorFaqs?: ReadonlyArray<GeneratedTutorFaqItem>;
    auditMetadata?: {
      folderName?: string;
      sqlFileName?: string;
      creatorUser?: string;
      reviewerUser?: string;
      reviewStatus?: string;
      reviewNotes?: string;
      sourceDocumentName?: string;
    };
  }): string {
    const meta = params.auditMetadata || {};
    const folder = meta.folderName || `${new Date().toISOString().slice(0, 10)}_${params.institutionId}_ingesta`;
    const sqlFile = meta.sqlFileName || `INGESTA_${folder}.sql`;
    const creator = meta.creatorUser || 'Administrador Selah';
    const reviewer = meta.reviewerUser || 'Pendiente de Asignación';
    const status = meta.reviewStatus || 'BORRADOR';
    const sourceDoc = meta.sourceDocumentName || 'Repositorio Académico Oficial';

    const lines: string[] = [];
    lines.push('-- ============================================================================');
    lines.push('-- EXPEDIENTE AUDITABLE DE INGESTA CURRICULAR CANÓNICA — SELAH BOLIVIA');
    lines.push(`-- ARCHIVO SQL: ${sqlFile}`);
    lines.push(`-- CARPETA ASIGNADA: sql_ingestas/${folder}/`);
    lines.push(`-- FECHA Y HORA DE CREACIÓN: ${new Date().toISOString()}`);
    lines.push(`-- CREADO POR (USUARIO): ${creator}`);
    lines.push(`-- REVISADO POR (AUDITOR): ${reviewer}`);
    lines.push(`-- ESTADO DE AUDITORÍA: ${status}`);
    lines.push(`-- FUENTE OFICIAL DEL MATERIAL: ${sourceDoc}`);
    lines.push(`-- INSTITUCIÓN DESTINO: ${params.institutionName || params.institutionId}`);
    lines.push(`-- TOTAL PREGUNTAS APROBADAS: ${params.questions.length} (Opciones balanceadas 25% A-B-C-D)`);
    if (meta.reviewNotes) {
      lines.push(`-- NOTAS DE REVISIÓN: ${meta.reviewNotes.replace(/\n/g, ' ')}`);
    }
    lines.push('-- TRANSACCIÓN ATÓMICA IDEMPOTENTE COMPATIBLE CON 01_ESTRUCTURA_SUPABASE_SELAH.sql');
    lines.push('-- ============================================================================');
    lines.push('BEGIN;\n');

    lines.push('-- 0. GARANTIZAR TIPO DE INSTITUCIÓN E INSTITUCIÓN DESTINO (SI NO EXISTEN EN LA BD)');
    const instId = params.institutionId || 'esfm';
    const instName = params.institutionName || 'Dirección General de Formación de Maestros (27 ESFM + UA)';
    const instType = params.institutionType || (instId.startsWith('esfm') ? 'ESCUELA_NORMAL' : 'UNIVERSIDAD');
    const instSigla = params.institutionSigla || (instId.startsWith('esfm') ? 'ESFM' : instId.toUpperCase().slice(0, 10));
    const instDepto = params.institutionDepartment || 'NACIONAL';
    const instCiudad = params.institutionCity || 'Bolivia';

    lines.push(
      `INSERT INTO public.tipos_institucion (id, nombre, descripcion)` +
      ` VALUES ('${instType}', '${instType === 'ESCUELA_NORMAL' ? 'Escuela Normal (ESFM)' : 'Universidad'}', 'Institución de formación académica y profesional')` +
      ` ON CONFLICT (id) DO NOTHING;`
    );
    lines.push(
      `INSERT INTO public.instituciones (id, tipo_institucion, nombre, sigla, departamento, ciudad_o_municipio, activo)` +
      ` VALUES ('${instId}', '${instType}', '${escapeSql(instName)}', '${escapeSql(instSigla)}', '${instDepto}', '${escapeSql(instCiudad)}', true)` +
      ` ON CONFLICT (id) DO NOTHING;`
    );
    lines.push('');

    // 1. Catálogo de Materias Canónicas y Nuevas Materias
    lines.push('-- 1. CATÁLOGO DE MATERIAS (GARANTÍA DE INTEGRIDAD REFERENCIAL)');
    const KNOWN_SUBJECTS_META: Record<string, { nombre: string; codigo: string; area: string; color: string; icono: string }> = {
      esfm_comprension_lectora: { nombre: 'Comprensión Lectora (ESFM)', codigo: 'CL-ESFM', area: 'HUMANIDADES', color: '#3B82F6', icono: 'BookOpen' },
      esfm_razonamiento_logico: { nombre: 'Razonamiento Lógico Matemático (ESFM)', codigo: 'RL-ESFM', area: 'CIENCIAS_EXACTAS', color: '#F59E0B', icono: 'Cpu' },
      esfm_conocimientos_generales: { nombre: 'Conocimientos Generales de la Realidad y Ciencias (ESFM)', codigo: 'CG-ESFM', area: 'HUMANIDADES', color: '#10B981', icono: 'Globe' },
      esfm_habilidades_socioemocionales: { nombre: 'Habilidades Socioemocionales y Juicio Situacional (ESFM)', codigo: 'HS-ESFM', area: 'NORMATIVA', color: '#8B5CF6', icono: 'Brain' },
      mat: { nombre: 'Matemáticas y Razonamiento Lógico', codigo: 'MAT', area: 'CIENCIAS_EXACTAS', color: '#F59E0B', icono: 'Cpu' },
      fis: { nombre: 'Física Mecánica y Aplicada', codigo: 'FIS', area: 'CIENCIAS_EXACTAS', color: '#8B5CF6', icono: 'Zap' },
      qui: { nombre: 'Química General y Orgánica', codigo: 'QUI', area: 'CIENCIAS_SALUD', color: '#EC4899', icono: 'FlaskConical' },
      bio: { nombre: 'Biología Celular y Anatomía', codigo: 'BIO', area: 'CIENCIAS_SALUD', color: '#10B981', icono: 'Activity' },
      leng: { nombre: 'Lenguaje y Comprensión Lectora', codigo: 'LEN', area: 'HUMANIDADES', color: '#3B82F6', icono: 'BookOpen' },
      his_bol: { nombre: 'Historia de Bolivia, Cívica y Realidad Nacional', codigo: 'HIS', area: 'HUMANIDADES', color: '#EF4444', icono: 'Globe' },
      geo: { nombre: 'Geografía de Bolivia y Universal', codigo: 'GEO', area: 'HUMANIDADES', color: '#14B8A6', icono: 'Map' },
      psi: { nombre: 'Psicotécnico, Filosofía y Socioemocional', codigo: 'PSI', area: 'NORMATIVA', color: '#6366F1', icono: 'Brain' }
    };

    // Identificar todas las materias referenciadas en las preguntas, lecturas y temas del lote
    const referencedMateriaIds = new Set<string>();
    params.questions.forEach(q => {
      if (q.subjectId) referencedMateriaIds.add(q.subjectId);
    });
    if (params.readingContexts) {
      params.readingContexts.forEach(r => {
        if (r.subjectId) referencedMateriaIds.add(r.subjectId);
      });
    }
    if (params.curricularTopics) {
      params.curricularTopics.forEach(t => {
        if (t.subjectId) referencedMateriaIds.add(t.subjectId);
      });
    }

    referencedMateriaIds.forEach(mId => {
      const known = KNOWN_SUBJECTS_META[mId];
      const matchingQ = params.questions.find(q => q.subjectId === mId);
      const name = known?.nombre || matchingQ?.subjectName || mId;
      const code = known?.codigo || mId.toUpperCase().slice(0, 10);
      const area = known?.area || 'HUMANIDADES';
      const color = known?.color || '#3B82F6';
      const icono = known?.icono || 'BookOpen';

      lines.push(
        `INSERT INTO public.materias (id, nombre, codigo, area_conocimiento, descripcion, color_hex, icono)` +
        ` VALUES ('${mId}', '${escapeSql(name)}', '${code}', '${area}', 'Materia oficial para examen de admisión', '${color}', '${icono}')` +
        ` ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre, codigo = EXCLUDED.codigo, area_conocimiento = EXCLUDED.area_conocimiento;`
      );
    });

    const newSubjectsToInsert = params.mappings.filter(m => m.targetMode === 'NEW');
    if (newSubjectsToInsert.length > 0) {
      newSubjectsToInsert.forEach(m => {
        const subId = `materia-${m.newSubjectCode.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
        lines.push(
          `INSERT INTO public.materias (id, nombre, codigo, area_conocimiento, descripcion, color_hex, icono)` +
          ` VALUES ('${subId}', '${escapeSql(m.newSubjectName)}', '${escapeSql(m.newSubjectCode)}', '${m.newSubjectArea}', 'Materia oficial para examen de admisión', '${m.newSubjectColor || '#3B82F6'}', 'BookOpen')` +
          ` ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre, codigo = EXCLUDED.codigo, area_conocimiento = EXCLUDED.area_conocimiento, color_hex = EXCLUDED.color_hex;`
        );
      });
    }
    lines.push('');

    // 2. Temas Únicos (incorporando malla curricular estructurada)
    const topicsMap = new Map<string, { id: string; materia_id: string; nombre: string; codigo_tema?: string; orden?: number }>();
    if (params.curricularTopics && params.curricularTopics.length > 0) {
      params.curricularTopics.forEach(t => {
        topicsMap.set(t.id, {
          id: t.id,
          materia_id: t.subjectId,
          nombre: t.nombre,
          codigo_tema: t.codigoTema,
          orden: t.orden
        });
      });
    }

    params.questions.forEach(q => {
      if (!topicsMap.has(q.topicId)) {
        topicsMap.set(q.topicId, {
          id: q.topicId,
          materia_id: q.subjectId,
          nombre: q.topicName
        });
      }
    });

    lines.push('-- 2. TEMAS OFICIALES');
    let topicOrder = 1;
    topicsMap.forEach(t => {
      const code = t.codigo_tema || `T-${String(topicOrder).padStart(2, '0')}`;
      const ord = t.orden || topicOrder;
      lines.push(
        `INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)` +
        ` VALUES ('${t.id}', '${t.materia_id}', '${escapeSql(t.nombre)}', '${code}', ${ord})` +
        ` ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;`
      );
      topicOrder++;
    });
    lines.push('');

    // 3. Subtemas con Flashcards y Fórmulas
    const subtopicsMap = new Map<
      string,
      {
        id: string;
        tema_id: string;
        nombre: string;
        codigo_subtema?: string;
        formula?: string;
        flashFrente?: string;
        flashReverso?: string;
        orden?: number;
      }
    >();

    if (params.curricularTopics && params.curricularTopics.length > 0) {
      params.curricularTopics.forEach(t => {
        if (t.subtopics && Array.isArray(t.subtopics)) {
          t.subtopics.forEach((st, sIdx) => {
            subtopicsMap.set(st.id, {
              id: st.id,
              tema_id: t.id,
              nombre: st.nombre,
              codigo_subtema: st.codigoSubtema,
              formula: st.formulaLatex,
              flashFrente: st.flashcardFrente,
              flashReverso: st.flashcardReverso,
              orden: sIdx + 1
            });
          });
        }
      });
    }

    params.questions.forEach(q => {
      const subId = q.subtopicId || `${q.topicId}-sub1`;
      if (!subtopicsMap.has(subId)) {
        subtopicsMap.set(subId, {
          id: subId,
          tema_id: q.topicId,
          nombre: q.subtopicName || q.topicName,
          formula: 'Definición esencial y regla de oro para el examen',
          flashFrente: `¿Cuál es el principio clave de ${q.subtopicName || q.topicName}?`,
          flashReverso: 'Revisar la justificación técnica oficial.'
        });
      }
    });

    lines.push('-- 3. SUBTEMAS, FÓRMULAS DE BOLSILLO Y FLASHCARDS 5s');
    let subOrder = 1;
    subtopicsMap.forEach(st => {
      const code = st.codigo_subtema || `ST-${String(subOrder).padStart(2, '0')}`;
      const formula = escapeSql(st.formula || 'Fórmula o definición clave');
      const fFrente = escapeSql(st.flashFrente || `¿Principio clave de ${st.nombre}?`);
      const fReverso = escapeSql(st.flashReverso || 'Revisar la regla de oro oficial.');
      const ord = st.orden || subOrder;

      lines.push(
        `INSERT INTO public.subtemas_materia (id, tema_id, nombre, codigo_subtema, formula_o_resumen_latex, dato_flashcard_frente, dato_flashcard_reverso, orden)` +
        ` VALUES ('${st.id}', '${st.tema_id}', '${escapeSql(st.nombre)}', '${code}', '${formula}', '${fFrente}', '${fReverso}', ${ord})` +
        ` ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre, formula_o_resumen_latex = EXCLUDED.formula_o_resumen_latex;`
      );
      subOrder++;
    });
    lines.push('');

    // 3.2. Libro / Bibliografía Oficial (libros_bibliografia_oficial) — Solo si el usuario marcó el material como Oficial
    const primarySubjectId = params.questions[0]?.subjectId || Array.from(referencedMateriaIds)[0] || null;
    const officialBookLines = PedagogicalBatchGeneratorService.buildOfficialBookSqlLines({
      officialBook: params.officialBook,
      institutionId: params.institutionId,
      primarySubjectId
    });
    officialBookLines.forEach(l => lines.push(l));

    const activeOfficialBookId =
      params.officialBook?.isOfficial && params.officialBook.title.trim()
        ? params.officialBook.bookId
        : null;
    const bookIdSqlVal = activeOfficialBookId ? `'${escapeSql(activeOfficialBookId)}'` : 'NULL';
    const officialSourceLabel =
      params.officialBook?.isOfficial && params.officialBook.title.trim()
        ? `${params.officialBook.title.trim()}${params.officialBook.authorOrEditorial ? ` — ${params.officialBook.authorOrEditorial.trim()}` : ''}${params.officialBook.editionYear ? ` (${params.officialBook.editionYear.trim()})` : ''}`
        : null;

    // 3.5. Lecturas y Textos Extensos de Contexto (lecturas_base) — Formato compacto en el SQL principal
    // (El texto completo de lectura se exporta aparte en LECTURAS_<lote>.sql para mantener liviano este archivo)
    if (params.readingContexts && params.readingContexts.length > 0) {
      const referencedReadingIds = new Set(
        params.questions.map(q => q.readingContextId).filter((id): id is string => Boolean(id))
      );
      const scopedReadings =
        referencedReadingIds.size > 0
          ? params.readingContexts.filter(lb => referencedReadingIds.has(lb.id))
          : params.readingContexts;

      if (scopedReadings.length > 0) {
        lines.push('-- 3.5. LECTURAS BASE (REGISTRO COMPACTO — ACTUALIZAR TEXTO COMPLETO CON LECTURAS_*.sql)');
        scopedReadings.forEach(lb => {
          const pag = lb.paginaReferencia ? `'${escapeSql(lb.paginaReferencia)}'` : 'NULL';
          const autorFuente = escapeSql(lb.autorOFuente || officialSourceLabel || 'Fuente Oficial');
          const compactResumen =
            lb.contenidoMarkdown && lb.contenidoMarkdown.length <= 280
              ? lb.contenidoMarkdown
              : `Fragmento y texto de lectura oficial para el análisis de las preguntas asociadas. Ejecutar LECTURAS_*.sql para cargar el texto completo.`;
          lines.push(
            `INSERT INTO public.lecturas_base (id, materia_id, institucion_id, libro_id, titulo, contenido_markdown, autor_o_fuente, pagina_referencia, tiempo_lectura_segundos)` +
            ` VALUES ('${escapeSql(lb.id)}', '${escapeSql(lb.subjectId)}', '${escapeSql(params.institutionId)}', ${bookIdSqlVal}, '${escapeSql(lb.titulo)}', '${escapeSql(compactResumen)}', '${autorFuente}', ${pag}, ${lb.tiempoLecturaSegundos || 180})` +
            ` ON CONFLICT (id) DO UPDATE SET libro_id = EXCLUDED.libro_id, institucion_id = EXCLUDED.institucion_id, titulo = EXCLUDED.titulo, autor_o_fuente = EXCLUDED.autor_o_fuente, pagina_referencia = EXCLUDED.pagina_referencia;`
          );
        });
        lines.push('');
      }
    }

    // 4. Preguntas del Banco Canónico (agrupando Comprensión Lectora por Habilidad Lectora y unificando `tip_examen` por familia)
    const resolveEffectiveFamilyAndTip = (q: IngestedQuestionItem) => {
      const readingMatch = ReadingComprehensionHelperService.resolveReadingFamilyAndTip({
        subjectId: q.subjectId,
        subjectName: q.subjectName,
        questionLatex: q.questionLatex,
        hasReadingContext: Boolean(q.readingContextId || q.readingContextTitle),
        readingContextId: q.readingContextId,
        readingContextTitle: q.readingContextTitle
      });
      if (readingMatch) {
        return {
          familyId: readingMatch.familyId,
          universalTip: readingMatch.skillTip.universalTip
        };
      }
      return {
        familyId: q.conceptFamilyId?.trim() || null,
        universalTip: null
      };
    };

    const familyOfficialTipMap = new Map<string, string>();
    const familyVariantCounter = new Map<string, number>();
    params.questions.forEach(q => {
      const { familyId, universalTip } = resolveEffectiveFamilyAndTip(q);
      const tip = q.examTip?.trim() || universalTip;
      if (!familyId || !tip) return;
      const isPrimary = q.isPrimaryQuestion ?? (q.variantNumber === 1 || !q.variantNumber);
      if (isPrimary || !familyOfficialTipMap.has(familyId)) {
        familyOfficialTipMap.set(familyId, tip);
      }
    });

    lines.push('-- 4. PREGUNTAS DEL BANCO CANÓNICO UNIFICADO (CON IMÁGENES, BIBLIOGRAFÍA, LECTURAS Y TIP ESPECÍFICO POR PREGUNTA)');
    params.questions.forEach(q => {
      const { familyId: resolvedFamId, universalTip } = resolveEffectiveFamilyAndTip(q);
      const escapedEnunciado = escapeSql(q.questionLatex);
      const escapedTrampa = escapeSql(q.trapAnalysis);
      const escapedSolucion = escapeSql(q.stepByStepSolution);
      const unifiedTip = LogicReasoningHelperService.resolveSafeExamTip({
        subjectId: q.subjectId,
        subjectName: q.subjectName,
        topicName: q.topicName,
        questionLatex: q.questionLatex,
        currentTip:
          q.examTip?.trim() ||
          universalTip ||
          (resolvedFamId && familyOfficialTipMap.get(resolvedFamId)) ||
          ''
      });
      const escapedTip = escapeSql(unifiedTip);
      const escapedMashal = escapeSql(q.mashalAnalogy);
      const escapedRegla = escapeSql(q.goldenRule);
      const escapedPista = escapeSql(q.lifelineHint);
      const pag = q.pageReference ? `'${escapeSql(q.pageReference)}'` : 'NULL';
      const lecturaVal = q.readingContextId ? `'${escapeSql(q.readingContextId)}'` : 'NULL';
      const imgVal = q.imageUrl ? `'${escapeSql(q.imageUrl)}'` : 'NULL';
      const famIdVal = resolvedFamId ? `'${escapeSql(resolvedFamId)}'` : 'NULL';
      const nextVarNum = resolvedFamId ? (familyVariantCounter.get(resolvedFamId) || 0) + 1 : (q.variantNumber || 1);
      if (resolvedFamId) familyVariantCounter.set(resolvedFamId, nextVarNum);
      const isPrimaryVal = resolvedFamId
        ? (nextVarNum === 1 ? 'true' : 'false')
        : (q.isPrimaryQuestion ?? (q.variantNumber === 1 || !q.variantNumber)) ? 'true' : 'false';
      const variantNumVal = Math.min(10, nextVarNum);
      const citaVal = q.citationLegal ? `'${escapeSql(q.citationLegal)}'` : 'NULL';
      const gestionVal = q.examOriginSession ? `'${escapeSql(q.examOriginSession)}'` : `'Admisión Oficial'`;
      const fuenteVal = escapeSql(officialSourceLabel || q.originSourceReference || meta.sourceDocumentName || 'Repositorio Académico Oficial');

      const sqlEstado = q.status === 'EN_REVISION' ? 'REVISION' : (q.status || 'BORRADOR');

      lines.push(
        `INSERT INTO public.preguntas_banco_canonico (` +
        `id, materia_id, tema_id, subtema_id, lectura_id, libro_id, familia_concepto_id, es_pregunta_principal, variante_num, ` +
        `institucion_origen_id, gestion_examen_origen, fuente_bibliografica, pagina_referencia, cita_norma_legal, dificultad, tiempo_estimado_segundos, ` +
        `pregunta_latex, imagen_url, analisis_trampa, solucion_paso_a_paso, tip_examen, analogia_mashal, regla_de_oro, pista_salvavidas, estado` +
        `) VALUES (` +
        `'${q.id}', '${q.subjectId}', '${q.topicId}', '${q.subtopicId || q.topicId + '-sub1'}', ${lecturaVal}, ${bookIdSqlVal}, ${famIdVal}, ${isPrimaryVal}, ${variantNumVal}, ` +
        `'${params.institutionId}', ${gestionVal}, '${fuenteVal}', ${pag}, ${citaVal}, ${q.difficultyLevel}, ${q.estimatedSeconds}, ` +
        `'${escapedEnunciado}', ${imgVal}, '${escapedTrampa}', '${escapedSolucion}', '${escapedTip}', '${escapedMashal}', '${escapedRegla}', '${escapedPista}', '${sqlEstado}'` +
        `) ON CONFLICT (id) DO UPDATE SET ` +
        `pregunta_latex = EXCLUDED.pregunta_latex, lectura_id = EXCLUDED.lectura_id, libro_id = EXCLUDED.libro_id, familia_concepto_id = EXCLUDED.familia_concepto_id, ` +
        `es_pregunta_principal = EXCLUDED.es_pregunta_principal, variante_num = EXCLUDED.variante_num, cita_norma_legal = EXCLUDED.cita_norma_legal, ` +
        `gestion_examen_origen = EXCLUDED.gestion_examen_origen, imagen_url = EXCLUDED.imagen_url, solucion_paso_a_paso = EXCLUDED.solucion_paso_a_paso, ` +
        `analisis_trampa = EXCLUDED.analisis_trampa, tip_examen = EXCLUDED.tip_examen, analogia_mashal = EXCLUDED.analogia_mashal, ` +
        `regla_de_oro = EXCLUDED.regla_de_oro, pista_salvavidas = EXCLUDED.pista_salvavidas, pagina_referencia = EXCLUDED.pagina_referencia, ` +
        `fuente_bibliografica = EXCLUDED.fuente_bibliografica, dificultad = EXCLUDED.dificultad, tiempo_estimado_segundos = EXCLUDED.tiempo_estimado_segundos, estado = EXCLUDED.estado;`
      );

      // Incisos equilibrados
      q.options.forEach(opt => {
        const optText = escapeSql(opt.textLatex);
        const optExpl = escapeSql(opt.explanationLatex);
        lines.push(
          `INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta, tipo_trampa_cognitiva, explicacion_latex)` +
          ` VALUES ('${opt.id}', '${q.id}', '${opt.label}', '${optText}', ${opt.isCorrect}, '${opt.cognitiveTrapType}', '${optExpl}')` +
          ` ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta, tipo_trampa_cognitiva = EXCLUDED.tipo_trampa_cognitiva, explicacion_latex = EXCLUDED.explicacion_latex;`
        );
      });
    });

    // 8 & 9. Capas Pedagógicas Avanzadas (Retos Socráticos Mashal + Consultas Frecuentes Isa)
    lines.push('');
    const pedagogicalSqlLines = PedagogicalBatchGeneratorService.buildPedagogicalLayersSqlLines({
      socraticChallenges: params.socraticChallenges,
      tutorFaqs: params.tutorFaqs
    });
    pedagogicalSqlLines.forEach(l => lines.push(l));

    lines.push('COMMIT;\n');
    return lines.join('\n');
  }

  /**
   * Detecta características especiales de una pregunta: si posee ecuaciones matemáticas,
   * recursos gráficos/imágenes, o textos/archivos de lectura de contexto.
   */
  public static detectQuestionCharacteristics(q: IngestedQuestionItem): {
    hasEquation: boolean;
    hasGraphic: boolean;
    hasContextFile: boolean;
  } {
    const textAll = `${q.questionLatex} ${q.options.map(o => o.textLatex).join(' ')}`;
    const hasEquation = textAll.includes('$') ||
      /\\(ce|frac|sqrt|sum|int|cdot|times|pm|alpha|beta|pi|Delta|leq|geq|neq|approx|rightarrow)/.test(textAll) ||
      /[\^_{}=]/.test(q.questionLatex);

    const hasGraphic = Boolean(
      (q.imageUrl && q.imageUrl.trim().length > 0) ||
      /\b(imagen|gr[aá]fic[oa]|figura|diagrama|tabla|esquema|plano|mapa)\b/i.test(q.questionLatex) ||
      /\.(png|jpe?g|svg|webp)/i.test(q.questionLatex)
    );

    const hasContextFile = Boolean(
      q.readingContextId ||
      q.readingContextTitle ||
      (q.pageReference && q.pageReference.trim().length > 0)
    );

    return { hasEquation, hasGraphic, hasContextFile };
  }

  /**
   * Genera un ID determinístico sin colisiones para lecturas_base.
   */
  public static buildReadingContextId(title: string): string {
    const normalized = title
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
    if (normalized.startsWith('inteligencia artificial en la educacion')) {
      return 'lectura-inteligencia-artificial-educacion';
    }
    return `lectura-${title.slice(0, 24).toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  }

  /**
   * Genera un script SQL dedicado EXCLUSIVAMENTE a cargar/actualizar los fragmentos
   * completos de public.lecturas_base, manteniendo liviano el SQL principal de ingesta.
   */
  public static generateReadingsUpdateSqlScript(params: {
    institutionId: string;
    institutionName: string;
    questions: IngestedQuestionItem[];
    readingContexts: ReadingContextItem[];
    officialBook?: OfficialBookMetadata | null;
    auditMetadata?: {
      folderName?: string;
      readingsSqlFileName?: string;
      creatorUser?: string;
      reviewerUser?: string;
      sourceDocumentName?: string;
    };
  }): string {
    const escapeSql = (str?: string) => (str || '').replace(/'/g, "''");
    const meta = params.auditMetadata || {};
    const nowIso = new Date().toISOString();

    const referencedIds = new Set(
      params.questions.map(q => q.readingContextId).filter((id): id is string => Boolean(id))
    );
    const scopedReadings =
      referencedIds.size > 0
        ? params.readingContexts.filter(r => referencedIds.has(r.id))
        : params.readingContexts;

    const officialBookId =
      params.officialBook?.isOfficial && params.officialBook.title.trim()
        ? params.officialBook.bookId ||
        `libro-${params.institutionId}-${params.officialBook.title
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '')
          .slice(0, 36)}-${(params.officialBook.editionYear || '2024').replace(/[^0-9a-z]/gi, '')}`
        : null;
    const bookIdSqlVal = officialBookId ? `'${escapeSql(officialBookId)}'` : 'NULL';
    const officialSourceLabel =
      params.officialBook?.isOfficial && params.officialBook.title.trim()
        ? `${params.officialBook.title.trim()}${params.officialBook.authorOrEditorial
          ? ` — ${params.officialBook.authorOrEditorial.trim()}`
          : ''
        }`
        : null;

    const lines: string[] = [];
    lines.push('-- ============================================================================');
    lines.push('-- SCRIPT DEDICADO DE LECTURAS BASE (public.lecturas_base) — SELAH BOLIVIA');
    lines.push(`-- ARCHIVO SQL: ${meta.readingsSqlFileName || 'LECTURAS_BASE.sql'}`);
    lines.push(`-- FECHA DE GENERACIÓN: ${nowIso}`);
    lines.push(`-- INSTITUCIÓN: ${params.institutionName} (${params.institutionId})`);
    lines.push(`-- TOTAL LECTURAS EN ESTE LOTE: ${scopedReadings.length}`);
    lines.push('-- Ejecuta este archivo DESPUÉS del INGESTA_*.sql para cargar/actualizar los');
    lines.push('-- fragmentos completos de lectura sin recargar el SQL principal.');
    lines.push('-- ============================================================================');
    lines.push('BEGIN;');
    lines.push('');

    if (scopedReadings.length === 0) {
      lines.push('-- No hay lecturas base vinculadas a las preguntas de este lote.');
    } else {
      scopedReadings.forEach(lb => {
        const official = findOfficialReadingPassage(lb.titulo);
        const resolvedContent = resolveRealReadingContent(lb.titulo, lb.contenidoMarkdown);
        const resolvedPage = official?.pageReference || lb.paginaReferencia;
        const pag = resolvedPage ? `'${escapeSql(resolvedPage)}'` : 'NULL';
        const autorFuente = escapeSql(lb.autorOFuente || officialSourceLabel || 'Fuente Oficial');
        lines.push(`-- Lectura: ${lb.titulo} (${lb.id})`);
        lines.push(
          `INSERT INTO public.lecturas_base (id, materia_id, institucion_id, libro_id, titulo, contenido_markdown, autor_o_fuente, pagina_referencia, tiempo_lectura_segundos)` +
          ` VALUES ('${escapeSql(lb.id)}', '${escapeSql(lb.subjectId)}', '${escapeSql(params.institutionId)}', ${bookIdSqlVal}, '${escapeSql(lb.titulo)}', '${escapeSql(resolvedContent)}', '${autorFuente}', ${pag}, ${lb.tiempoLecturaSegundos || 180})` +
          ` ON CONFLICT (id) DO UPDATE SET libro_id = EXCLUDED.libro_id, institucion_id = EXCLUDED.institucion_id, titulo = EXCLUDED.titulo, contenido_markdown = EXCLUDED.contenido_markdown, autor_o_fuente = EXCLUDED.autor_o_fuente, pagina_referencia = EXCLUDED.pagina_referencia;`
        );
        lines.push('');
      });
    }

    lines.push('COMMIT;');
    return lines.join('\n');
  }

  /**
   * Genera el script SQL de Rollback / Eliminación segura para revertir atómicamente el lote de ingesta.
   * Elimina en orden inverso de llaves foráneas: opciones -> preguntas -> lecturas -> subtemas -> temas -> materias (si eran nuevas).
   */
  public static generateRollbackPostgreSqlScript(params: {
    institutionId: string;
    institutionName?: string;
    questions: IngestedQuestionItem[];
    mappings?: IngestionSubjectMapping[];
    curricularTopics?: CurricularTopicItem[];
    readingContexts?: ReadingContextItem[];
    officialBook?: OfficialBookMetadata | null;
    socraticChallenges?: ReadonlyArray<GeneratedSocraticChallengeItem>;
    tutorFaqs?: ReadonlyArray<GeneratedTutorFaqItem>;
    auditMetadata?: {
      folderName?: string;
      sqlFileName?: string;
      rollbackSqlFileName?: string;
      creatorUser?: string;
      reviewerUser?: string;
      reviewStatus?: string;
      reviewNotes?: string;
      sourceDocumentName?: string;
    };
  }): string {
    const meta = params.auditMetadata || {};
    const folder = meta.folderName || `${new Date().toISOString().slice(0, 10)}_${params.institutionId}_ingesta`;
    const rollbackFile = meta.rollbackSqlFileName || `ROLLBACK_${folder}.sql`;
    const creator = meta.creatorUser || 'Administrador Selah';
    const reviewer = meta.reviewerUser || 'Auditor Curricular';

    const lines: string[] = [];
    lines.push('-- ============================================================================');
    lines.push('-- SCRIPT TRANSACCIONAL DE ROLLBACK / ELIMINACIÓN SEGURA — SELAH BOLIVIA');
    lines.push(`-- ARCHIVO ROLLBACK: ${rollbackFile}`);
    lines.push(`-- CARPETA ASIGNADA: sql_ingestas/${folder}/`);
    lines.push(`-- FECHA DE CREACIÓN: ${new Date().toISOString()}`);
    lines.push(`-- GENERADO POR: ${creator}`);
    lines.push(`-- AUDITADO POR: ${reviewer}`);
    lines.push(`-- TOTAL PREGUNTAS A REVERTIR/ELIMINAR: ${params.questions.length}`);
    lines.push('-- ELIMINACIÓN EN ORDEN INVERSO ESTRICTO DE INTEGRIDAD REFERENCIAL');
    lines.push('-- ============================================================================');
    lines.push('BEGIN;\n');

    if (params.tutorFaqs && params.tutorFaqs.length > 0) {
      const faqIds = params.tutorFaqs.map(f => `'${escapeSql(f.id)}'`);
      lines.push('-- 0.1. ELIMINAR CONSULTAS FRECUENTES DEL TUTOR IA ISA DEL LOTE');
      lines.push(`DELETE FROM public.consultas_frecuentes_tutor WHERE id IN (\n  ${faqIds.join(',\n  ')}\n);\n`);
    }

    if (params.socraticChallenges && params.socraticChallenges.length > 0) {
      const challengeIds = params.socraticChallenges.map(c => `'${escapeSql(c.id)}'`);
      lines.push('-- 0.2. ELIMINAR RETOS SOCRÁTICOS MASHAL Y GEMELOS DEL LOTE');
      lines.push(`DELETE FROM public.catalogo_retos_socraticos WHERE id IN (\n  ${challengeIds.join(',\n  ')}\n);\n`);
    }

    const questionIds = params.questions.map(q => `'${q.id}'`);
    if (questionIds.length > 0) {
      lines.push('-- 1. ELIMINAR OPCIONES DE LAS PREGUNTAS DEL LOTE');
      lines.push(`DELETE FROM public.opciones_pregunta WHERE pregunta_id IN (\n  ${questionIds.join(',\n  ')}\n);\n`);

      lines.push('-- 2. ELIMINAR PREGUNTAS DEL BANCO CANÓNICO DEL LOTE');
      lines.push(`DELETE FROM public.preguntas_banco_canonico WHERE id IN (\n  ${questionIds.join(',\n  ')}\n);\n`);
    }

    if (params.readingContexts && params.readingContexts.length > 0) {
      const readingIds = params.readingContexts.map(r => `'${r.id}'`);
      lines.push('-- 3. ELIMINAR LECTURAS BASE DEL LOTE (SI YA NO TIENEN OTRAS PREGUNTAS ASOCIADAS)');
      lines.push(
        `DELETE FROM public.lecturas_base WHERE id IN (\n  ${readingIds.join(',\n  ')}\n)` +
        ` AND NOT EXISTS (SELECT 1 FROM public.preguntas_banco_canonico p WHERE p.lectura_id = public.lecturas_base.id);\n`
      );
    }

    if (params.officialBook?.isOfficial && params.officialBook.bookId) {
      lines.push('-- 3.5. ELIMINAR LIBRO DE BIBLIOGRAFÍA OFICIAL (SOLO SI NO TIENE PREGUNTAS NI LECTURAS ASOCIADAS)');
      lines.push(
        `DELETE FROM public.libros_bibliografia_oficial WHERE id = '${escapeSql(params.officialBook.bookId)}'` +
        ` AND NOT EXISTS (SELECT 1 FROM public.preguntas_banco_canonico p WHERE p.libro_id = public.libros_bibliografia_oficial.id)` +
        ` AND NOT EXISTS (SELECT 1 FROM public.lecturas_base l WHERE l.libro_id = public.libros_bibliografia_oficial.id);\n`
      );
    }

    const subtopicIds = Array.from(new Set(params.questions.map(q => q.subtopicId).filter(Boolean))).map(id => `'${id}'`);
    if (subtopicIds.length > 0) {
      lines.push('-- 4. ELIMINAR SUBTEMAS DEL LOTE (SOLO SI QUEDAN HUÉRFANOS SIN PREGUNTAS)');
      lines.push(
        `DELETE FROM public.subtemas_materia WHERE id IN (\n  ${subtopicIds.join(',\n  ')}\n)` +
        ` AND NOT EXISTS (SELECT 1 FROM public.preguntas_banco_canonico p WHERE p.subtema_id = public.subtemas_materia.id);\n`
      );
    }

    const topicIds = Array.from(new Set(params.questions.map(q => q.topicId).filter(Boolean))).map(id => `'${id}'`);
    if (topicIds.length > 0) {
      lines.push('-- 5. ELIMINAR TEMAS DEL LOTE (SOLO SI QUEDAN HUÉRFANOS SIN SUBTEMAS NI PREGUNTAS)');
      lines.push(
        `DELETE FROM public.temas_materia WHERE id IN (\n  ${topicIds.join(',\n  ')}\n)` +
        ` AND NOT EXISTS (SELECT 1 FROM public.subtemas_materia st WHERE st.tema_id = public.temas_materia.id);\n`
      );
    }

    if (params.mappings && params.mappings.length > 0) {
      const newSubjectIds = params.mappings
        .filter(m => m.targetMode === 'NEW')
        .map(m => `'materia-${m.newSubjectCode.toLowerCase().replace(/[^a-z0-9]+/g, '-')}'`);

      if (newSubjectIds.length > 0) {
        lines.push('-- 6. ELIMINAR NUEVAS MATERIAS CREADAS (SOLO SI YA NO TIENEN TEMAS DEPENDIENTES)');
        lines.push(
          `DELETE FROM public.materias WHERE id IN (\n  ${newSubjectIds.join(',\n  ')}\n)` +
          ` AND NOT EXISTS (SELECT 1 FROM public.temas_materia tm WHERE tm.materia_id = public.materias.id);\n`
        );
      }
    }

    lines.push('COMMIT;\n');
    return lines.join('\n');
  }

  /**
   * Sincroniza directamente a Supabase cuando hay conexión activa.
   */
  public static async syncDirectlyToSupabase(
    params: {
      institutionId: string;
      examId?: string | null;
      pedagogicalUse?: 'EXAMEN_OFICIAL' | 'NIVELACION' | 'AMBOS';
      institutionName?: string;
      institutionSigla?: string;
      institutionType?: string;
      institutionDepartment?: string;
      institutionCity?: string;
      questions: IngestedQuestionItem[];
      mappings: IngestionSubjectMapping[];
      curricularTopics?: CurricularTopicItem[];
      readingContexts?: ReadingContextItem[];
      officialBook?: OfficialBookMetadata | null;
      socraticChallenges?: ReadonlyArray<GeneratedSocraticChallengeItem>;
      tutorFaqs?: ReadonlyArray<GeneratedTutorFaqItem>;
    },
    onProgress?: (done: number, total: number) => void
  ): Promise<{ success: boolean; inserted: number; errors: string[] }> {
    const client = supabaseWrapper.getClient();
    if (!client || !supabaseWrapper.hasActiveConnection()) {
      return { success: false, inserted: 0, errors: ['No hay conexión activa con Supabase'] };
    }

    const errors: string[] = [];
    let inserted = 0;

    try {
      // 0. Garantizar tipo de institución e institución si no existieran (preservando las existentes)
      const instId = params.institutionId || 'esfm';
      const instName = params.institutionName || 'Dirección General de Formación de Maestros (27 ESFM + UA)';
      const instType = params.institutionType || (instId.startsWith('esfm') ? 'ESCUELA_NORMAL' : 'UNIVERSIDAD');
      const instSigla = params.institutionSigla || (instId.startsWith('esfm') ? 'ESFM' : instId.toUpperCase().slice(0, 10));
      const instDepto = params.institutionDepartment || 'NACIONAL';
      const instCiudad = params.institutionCity || 'Bolivia';

      await client.from('tipos_institucion').upsert(
        {
          id: instType,
          nombre: instType === 'ESCUELA_NORMAL' ? 'Escuela Normal (ESFM)' : 'Universidad',
          descripcion: 'Institución de formación académica y profesional',
          activo: true
        },
        { onConflict: 'id', ignoreDuplicates: true }
      );

      if (instId) {
        await client.from('instituciones').upsert(
          {
            id: instId,
            tipo_institucion: instType,
            nombre: instName,
            sigla: instSigla,
            departamento: instDepto,
            ciudad_o_municipio: instCiudad,
            activo: true
          },
          { onConflict: 'id', ignoreDuplicates: true }
        );
      }

      // 1. Catálogo de Materias (Garantizar todas las referenciadas)
      const KNOWN_SUBJECTS_META: Record<string, { nombre: string; codigo: string; area: string; color: string; icono: string }> = {
        esfm_comprension_lectora: { nombre: 'Comprensión Lectora (ESFM)', codigo: 'CL-ESFM', area: 'HUMANIDADES', color: '#3B82F6', icono: 'BookOpen' },
        esfm_razonamiento_logico: { nombre: 'Razonamiento Lógico Matemático (ESFM)', codigo: 'RL-ESFM', area: 'CIENCIAS_EXACTAS', color: '#F59E0B', icono: 'Cpu' },
        esfm_conocimientos_generales: { nombre: 'Conocimientos Generales de la Realidad y Ciencias (ESFM)', codigo: 'CG-ESFM', area: 'HUMANIDADES', color: '#10B981', icono: 'Globe' },
        esfm_habilidades_socioemocionales: { nombre: 'Habilidades Socioemocionales y Juicio Situacional (ESFM)', codigo: 'HS-ESFM', area: 'NORMATIVA', color: '#8B5CF6', icono: 'Brain' }
      };

      const referencedMateriaIds = new Set<string>();
      params.questions.forEach(q => {
        if (q.subjectId) referencedMateriaIds.add(q.subjectId);
      });
      if (params.readingContexts) {
        params.readingContexts.forEach(r => {
          if (r.subjectId) referencedMateriaIds.add(r.subjectId);
        });
      }
      if (params.curricularTopics) {
        params.curricularTopics.forEach(t => {
          if (t.subjectId) referencedMateriaIds.add(t.subjectId);
        });
      }

      for (const mId of Array.from(referencedMateriaIds)) {
        const known = KNOWN_SUBJECTS_META[mId];
        const matchingQ = params.questions.find(q => q.subjectId === mId);
        const name = known?.nombre || matchingQ?.subjectName || mId;
        const code = known?.codigo || mId.toUpperCase().slice(0, 10);
        const area = known?.area || 'HUMANIDADES';
        const color = known?.color || '#3B82F6';
        const icono = known?.icono || 'BookOpen';

        await client.from('materias').upsert(
          {
            id: mId,
            nombre: name,
            codigo: code,
            area_conocimiento: area,
            descripcion: 'Materia oficial para examen de admisión',
            color_hex: color,
            icono: icono
          },
          { onConflict: 'id' }
        );
      }

      // Materias nuevas adicionales definidas por mapeo
      const newSubjects = params.mappings.filter(m => m.targetMode === 'NEW');
      for (const m of newSubjects) {
        const subId = `materia-${m.newSubjectCode.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
        await client.from('materias').upsert(
          {
            id: subId,
            nombre: m.newSubjectName,
            codigo: m.newSubjectCode,
            area_conocimiento: m.newSubjectArea,
            descripcion: 'Materia oficial para examen de admisión',
            color_hex: m.newSubjectColor,
            icono: 'BookOpen'
          },
          { onConflict: 'id' }
        );
      }

      // 2. Temas (incorporando malla curricular estructurada del Paso 3)
      const topicsMap = new Map<string, any>();
      if (params.curricularTopics && params.curricularTopics.length > 0) {
        params.curricularTopics.forEach((t, idx) => {
          topicsMap.set(t.id, {
            id: t.id,
            materia_id: t.subjectId,
            nombre: t.nombre,
            codigo_tema: t.codigoTema || `T-${String(idx + 1).padStart(2, '0')}`,
            orden: t.orden || idx + 1
          });
        });
      }
      params.questions.forEach(q => {
        if (!topicsMap.has(q.topicId)) {
          topicsMap.set(q.topicId, {
            id: q.topicId,
            materia_id: q.subjectId,
            nombre: q.topicName,
            codigo_tema: q.topicId.replace(/^tema-/, 'T-').toUpperCase().slice(0, 10),
            orden: topicsMap.size + 1
          });
        }
      });
      const topicsList = Array.from(topicsMap.values());
      for (const t of topicsList) {
        await client.from('temas_materia').upsert(t, { onConflict: 'id' });
      }

      // 3. Subtemas (preservando fórmulas LaTeX de bolsillo y flashcards 5s del Paso 3)
      const subtopicsMap = new Map<string, any>();
      if (params.curricularTopics && params.curricularTopics.length > 0) {
        params.curricularTopics.forEach(t => {
          if (t.subtopics && Array.isArray(t.subtopics)) {
            t.subtopics.forEach((st, sIdx) => {
              subtopicsMap.set(st.id, {
                id: st.id,
                tema_id: t.id,
                nombre: st.nombre,
                codigo_subtema: st.codigoSubtema || `ST-${String(sIdx + 1).padStart(2, '0')}`,
                formula_o_resumen_latex: st.formulaLatex || 'Concepto fundamental y definición canónica',
                dato_flashcard_frente: st.flashcardFrente || `¿Cuál es el principio clave de ${st.nombre}?`,
                dato_flashcard_reverso: st.flashcardReverso || 'Revisar la regla de oro oficial.',
                orden: sIdx + 1
              });
            });
          }
        });
      }
      params.questions.forEach(q => {
        const sId = q.subtopicId || `${q.topicId}-sub1`;
        if (!subtopicsMap.has(sId)) {
          subtopicsMap.set(sId, {
            id: sId,
            tema_id: q.topicId,
            nombre: q.subtopicName || q.topicName,
            codigo_subtema: sId.replace(/^subtema-/, 'ST-').toUpperCase().slice(0, 10),
            formula_o_resumen_latex: 'Concepto fundamental y definición canónica',
            dato_flashcard_frente: `¿Cuál es el principio clave de ${q.subtopicName || q.topicName}?`,
            dato_flashcard_reverso: 'Revisar la regla de oro oficial.',
            orden: subtopicsMap.size + 1
          });
        }
      });
      const subtopicsList = Array.from(subtopicsMap.values());
      for (const st of subtopicsList) {
        await client.from('subtemas_materia').upsert(st, { onConflict: 'id' });
      }

      // 3.2. Libro / Bibliografía Oficial (antes de lecturas y preguntas para respetar FK libro_id)
      const primarySubjectId = params.questions[0]?.subjectId || null;
      let activeBookId: string | null = null;
      let officialSourceLabel: string | null = null;
      if (params.officialBook?.isOfficial && params.officialBook.title.trim()) {
        const bookSync = await PedagogicalBatchGeneratorService.syncPedagogicalLayersToSupabase({
          institutionId: params.institutionId,
          primarySubjectId,
          officialBook: params.officialBook
        });
        if (bookSync.errors.length > 0) {
          errors.push(...bookSync.errors);
        } else {
          activeBookId = params.officialBook.bookId;
          officialSourceLabel = `${params.officialBook.title.trim()}${params.officialBook.authorOrEditorial ? ` — ${params.officialBook.authorOrEditorial.trim()}` : ''}${params.officialBook.editionYear ? ` (${params.officialBook.editionYear.trim()})` : ''}`;
        }
      }

      // 3.5. Lecturas Base Extensas (lecturas_base) con referencia bibliográfica oficial
      if (params.readingContexts && params.readingContexts.length > 0) {
        for (const r of params.readingContexts) {
          await client.from('lecturas_base').upsert(
            {
              id: r.id,
              materia_id: r.subjectId,
              institucion_id: params.institutionId,
              libro_id: activeBookId,
              titulo: r.titulo,
              contenido_markdown: resolveRealReadingContent(r.titulo, r.contenidoMarkdown),
              autor_o_fuente: r.autorOFuente || officialSourceLabel || 'Repositorio Académico Oficial',
              pagina_referencia: findOfficialReadingPassage(r.titulo)?.pageReference || r.paginaReferencia || null,
              tiempo_lectura_segundos: r.tiempoLecturaSegundos || 180
            },
            { onConflict: 'id' }
          );
        }
      }

      // 4. Preguntas y Opciones en lotes de 20 (agrupando Comprensión Lectora por Habilidad Lectora y unificando `tip_examen`)
      const resolveEffectiveFamilyAndTipDb = (q: IngestedQuestionItem) => {
        const readingMatch = ReadingComprehensionHelperService.resolveReadingFamilyAndTip({
          subjectId: q.subjectId,
          subjectName: q.subjectName,
          questionLatex: q.questionLatex,
          hasReadingContext: Boolean(q.readingContextId || q.readingContextTitle),
          readingContextId: q.readingContextId,
          readingContextTitle: q.readingContextTitle
        });
        if (readingMatch) {
          return {
            familyId: readingMatch.familyId,
            universalTip: readingMatch.skillTip.universalTip
          };
        }
        return {
          familyId: q.conceptFamilyId?.trim() || null,
          universalTip: null
        };
      };

      const familyTipMapDb = new Map<string, string>();
      const familyVariantCounterDb = new Map<string, number>();
      params.questions.forEach(q => {
        const { familyId, universalTip } = resolveEffectiveFamilyAndTipDb(q);
        const tip = q.examTip?.trim() || universalTip;
        if (!familyId || !tip) return;
        const isPrimary = q.isPrimaryQuestion ?? (q.variantNumber === 1 || !q.variantNumber);
        if (isPrimary || !familyTipMapDb.has(familyId)) {
          familyTipMapDb.set(familyId, tip);
        }
      });

      const total = params.questions.length;
      for (let i = 0; i < total; i += 20) {
        const batch = params.questions.slice(i, i + 20);

        const preguntasRows = batch.map(q => {
          const { familyId: resolvedFamId, universalTip } = resolveEffectiveFamilyAndTipDb(q);
          const nextVarNum = resolvedFamId
            ? (familyVariantCounterDb.get(resolvedFamId) || 0) + 1
            : (q.variantNumber || 1);
          if (resolvedFamId) familyVariantCounterDb.set(resolvedFamId, nextVarNum);
          const isPrimaryResolved = resolvedFamId
            ? nextVarNum === 1
            : (q.isPrimaryQuestion ?? (q.variantNumber === 1 || !q.variantNumber));
          const unifiedTip = LogicReasoningHelperService.resolveSafeExamTip({
            subjectId: q.subjectId,
            subjectName: q.subjectName,
            topicName: q.topicName,
            questionLatex: q.questionLatex,
            currentTip:
              q.examTip?.trim() ||
              universalTip ||
              (resolvedFamId && familyTipMapDb.get(resolvedFamId)) ||
              ''
          });

          return {
            id: q.id,
            materia_id: q.subjectId,
            tema_id: q.topicId,
            subtema_id: q.subtopicId || `${q.topicId}-sub1`,
            lectura_id: q.readingContextId || null,
            libro_id: activeBookId,
            familia_concepto_id: resolvedFamId,
            es_pregunta_principal: isPrimaryResolved,
            variante_num: Math.min(10, nextVarNum),
            institucion_origen_id: params.institutionId,
            gestion_examen_origen: q.examOriginSession || 'Admisión Oficial',
            fuente_bibliografica: officialSourceLabel || q.originSourceReference || 'Repositorio Académico Oficial',
            cita_norma_legal: q.citationLegal || null,
            dificultad: q.difficultyLevel,
            tiempo_estimado_segundos: q.estimatedSeconds,
            pregunta_latex: q.questionLatex,
            imagen_url: q.imageUrl || null,
            analisis_trampa: q.trapAnalysis,
            solucion_paso_a_paso: q.stepByStepSolution,
            tip_examen: unifiedTip,
            analogia_mashal: q.mashalAnalogy,
            regla_de_oro: q.goldenRule,
            pista_salvavidas: q.lifelineHint,
            pagina_referencia: q.pageReference || null,
            estado: 'REVISION',
            uso_pedagogico: params.pedagogicalUse || 'EXAMEN_OFICIAL',
            examen_admision_id: params.examId || null
          };
        });

        let { error: pregErr } = await client.from('preguntas_banco_canonico').upsert(preguntasRows, {
          onConflict: 'id'
        });
        if (pregErr && String(pregErr.code) === '42703') {
          const fallbackRows = preguntasRows.map(({ uso_pedagogico: _u, examen_admision_id: _e, ...rest }) => rest);
          const retry = await client.from('preguntas_banco_canonico').upsert(fallbackRows, {
            onConflict: 'id'
          });
          pregErr = retry.error;
        }
        if (pregErr) {
          errors.push(`Error en lote preguntas ${i}: ${pregErr.message}`);
        }

        const opcionesRows: any[] = [];
        batch.forEach(q => {
          q.options.forEach(opt => {
            opcionesRows.push({
              id: opt.id,
              pregunta_id: q.id,
              letra: opt.label,
              texto_latex: opt.textLatex,
              es_correcta: opt.isCorrect,
              tipo_trampa_cognitiva: opt.cognitiveTrapType,
              explicacion_latex: opt.explanationLatex
            });
          });
        });

        const { error: optErr } = await client.from('opciones_pregunta').upsert(opcionesRows, {
          onConflict: 'id'
        });
        if (optErr) {
          errors.push(`Error en lote opciones ${i}: ${optErr.message}`);
        }

        inserted += batch.length;
        if (onProgress) onProgress(inserted, total);
      }

      // 8 & 9. Retos Socráticos Mashal y Consultas Frecuentes de Isa
      if (
        (params.socraticChallenges && params.socraticChallenges.length > 0) ||
        (params.tutorFaqs && params.tutorFaqs.length > 0)
      ) {
        const layersSync = await PedagogicalBatchGeneratorService.syncPedagogicalLayersToSupabase({
          institutionId: params.institutionId,
          primarySubjectId,
          socraticChallenges: params.socraticChallenges,
          tutorFaqs: params.tutorFaqs
        });
        if (layersSync.errors.length > 0) {
          errors.push(...layersSync.errors);
        }
      }

      return { success: errors.length === 0, inserted, errors };
    } catch (err: any) {
      return { success: false, inserted, errors: [err?.message || 'Error desconocido'] };
    }
  }

  /**
   * Re-enriquece con DeepSeek preguntas existentes de Comprensión Lectora en Supabase
   * usando la rúbrica pedagógica lectora (solución basada en evidencia textual, tip único,
   * regla de oro transferible y analogía lectora) y guarda los cambios directamente.
   */
  public static async reEnrichReadingQuestionsInSupabase(params: {
    readonly questions: ReadonlyArray<{
      readonly id: string;
      readonly subjectCode: string;
      readonly subjectName: string;
      readonly topicId?: string;
      readonly topic: string;
      readonly subtopicId?: string;
      readonly subtopicName?: string;
      readonly readingId?: string;
      readonly readingTitle?: string;
      readonly readingContentMarkdown?: string;
      readonly difficultyLevel: number;
      readonly estimatedSeconds: number;
      readonly questionLatex: string;
      readonly stepByStepSolution?: string;
      readonly trapAnalysis?: string;
      readonly examTip?: string;
      readonly mashalAnalogy?: string;
      readonly goldenRule?: string;
      readonly lifelineHint?: string;
      readonly options: ReadonlyArray<{
        readonly id: string;
        readonly label: string;
        readonly textLatex: string;
        readonly isCorrect: boolean;
        readonly cognitiveTrapType?: string;
        readonly explanationLatex?: string;
      }>;
    }>;
    readonly config?: DeepSeekConfig;
    readonly onProgress?: (done: number, total: number) => void;
    readonly onItemUpdated?: (item: IngestedQuestionItem) => void;
  }): Promise<{
    readonly updatedCount: number;
    readonly totalTokens: number;
    readonly totalCostUsd: number;
    readonly errors: string[];
  }> {
    const activeConfig = params.config || this.getConfig();
    if (!activeConfig.apiKey.trim()) {
      return {
        updatedCount: 0,
        totalTokens: 0,
        totalCostUsd: 0,
        errors: ['Configura tu API Key de DeepSeek en Ingesta IA o en .env.local para re-enriquecer Comprensión Lectora.']
      };
    }

    const client = supabaseWrapper.getClient();
    if (!client) {
      return {
        updatedCount: 0,
        totalTokens: 0,
        totalCostUsd: 0,
        errors: ['Supabase no está conectado.']
      };
    }

    const readingContextsMap = new Map<string, ReadingContextItem>();
    const ingestedBatch: IngestedQuestionItem[] = params.questions.map(q => {
      if (q.readingId && q.readingContentMarkdown && !readingContextsMap.has(q.readingId)) {
        readingContextsMap.set(q.readingId, {
          id: q.readingId,
          subjectId: q.subjectCode,
          titulo: q.readingTitle || 'Lectura Base',
          contenidoMarkdown: q.readingContentMarkdown
        });
      }
      const clampedDifficulty = Math.max(1, Math.min(5, Math.round(q.difficultyLevel || 3))) as 1 | 2 | 3 | 4 | 5;
      return {
        id: q.id,
        subjectId: q.subjectCode,
        subjectName: q.subjectName,
        topicId: q.topicId || 'tema-general',
        topicName: q.topic,
        subtopicId: q.subtopicId || 'subtema-general',
        subtopicName: q.subtopicName || q.topic,
        readingContextId: q.readingId,
        readingContextTitle: q.readingTitle,
        difficultyLevel: clampedDifficulty,
        estimatedSeconds: q.estimatedSeconds,
        questionLatex: q.questionLatex,
        options: q.options.map(o => ({
          id: o.id,
          label: (['A', 'B', 'C', 'D'].includes(o.label.toUpperCase())
            ? o.label.toUpperCase()
            : 'A') as 'A' | 'B' | 'C' | 'D',
          textLatex: o.textLatex,
          isCorrect: o.isCorrect,
          cognitiveTrapType: o.cognitiveTrapType || (o.isCorrect ? 'RESPUESTA_CORRECTA' : 'LECTURA_APRESURADA'),
          explanationLatex: o.explanationLatex || ''
        })),
        stepByStepSolution: q.stepByStepSolution || '',
        trapAnalysis: q.trapAnalysis || '',
        examTip: q.examTip || '',
        mashalAnalogy: q.mashalAnalogy || '',
        goldenRule: q.goldenRule || '',
        lifelineHint: q.lifelineHint || '',
        status: 'EN_REVISION',
        isAiEnriched: true
      };
    });

    const readingContexts = Array.from(readingContextsMap.values());
    const BATCH_SIZE = 4;
    let updatedCount = 0;
    let totalTokens = 0;
    let totalCostUsd = 0;
    const errors: string[] = [];

    for (let i = 0; i < ingestedBatch.length; i += BATCH_SIZE) {
      const slice = ingestedBatch.slice(i, i + BATCH_SIZE);
      try {
        const res = await this.enrichBatchWithDeepSeek(slice, activeConfig, readingContexts);
        totalTokens += res.tokensUsed;
        totalCostUsd += res.costUsd;

        for (const item of res.enriched) {
          const { error: qErr } = await client
            .from('preguntas_banco_canonico')
            .update({
              analisis_trampa: item.trapAnalysis,
              solucion_paso_a_paso: item.stepByStepSolution,
              tip_examen: item.examTip,
              analogia_mashal: item.mashalAnalogy,
              regla_de_oro: item.goldenRule,
              pista_salvavidas: item.lifelineHint
            })
            .eq('id', item.id);

          if (qErr) {
            errors.push(`Pregunta ${item.id}: ${qErr.message}`);
            continue;
          }

          for (const opt of item.options) {
            await client
              .from('opciones_pregunta')
              .update({
                tipo_trampa_cognitiva: opt.cognitiveTrapType,
                explicacion_latex: opt.explanationLatex
              })
              .eq('id', opt.id);
          }

          updatedCount += 1;
          params.onItemUpdated?.(item);
        }
      } catch (err: any) {
        errors.push(`Lote ${Math.floor(i / BATCH_SIZE) + 1}: ${err?.message || 'Error DeepSeek'}`);
      }
      params.onProgress?.(Math.min(i + slice.length, ingestedBatch.length), ingestedBatch.length);
    }

    return { updatedCount, totalTokens, totalCostUsd, errors };
  }
}

function escapeSql(text: string): string {
  if (!text) return '';
  return text.replace(/'/g, "''");
}
