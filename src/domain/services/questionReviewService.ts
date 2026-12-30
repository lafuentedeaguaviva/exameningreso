import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { inferDiagramRecipeFromQuestionText } from './svgDiagramResolver';
import { ReadingComprehensionHelperService } from './readingComprehensionHelperService';
import { QuestionCanonical, QuestionOption } from '../../types/questions';
import { AuthenticatedUser } from '../../types/auth';

export type QuestionReviewStatus = 'BORRADOR' | 'REVISION' | 'APROBADA' | 'OBSOLETA';

export function formatAuthenticatedActorLabel(user?: AuthenticatedUser | null): string {
  if (!user) return '';
  const name = (user.fullName || '').trim();
  const email = (user.email || '').trim();
  if (name && email && name.toLowerCase() !== email.toLowerCase()) {
    return `${name} (${email})`;
  }
  return email || name;
}

export interface ReadingBaseRecord {
  readonly id: string;
  readonly materia_id?: string;
  readonly institucion_id?: string | null;
  readonly titulo: string;
  readonly contenido_markdown: string;
  readonly autor_o_fuente?: string | null;
  readonly pagina_referencia?: string | null;
  readonly tiempo_lectura_segundos?: number | null;
}

export const PLACEHOLDER_READING_PREFIX =
  'Fragmento y texto de lectura oficial para el análisis de las preguntas asociadas';

export const isPlaceholderReadingText = (text?: string | null): boolean => {
  if (!text) return false;
  return text.trim().startsWith(PLACEHOLDER_READING_PREFIX);
};

const REVIEWER_NAME_STORAGE_KEY = 'SELAH_ACTIVE_REVIEWER_NAME_V1';

export class QuestionReviewService {
  public static getSavedReviewerName(authenticatedUser?: AuthenticatedUser | null): string {
    const authLabel = formatAuthenticatedActorLabel(authenticatedUser);
    if (authLabel) return authLabel;
    try {
      return localStorage.getItem(REVIEWER_NAME_STORAGE_KEY) || 'Revisor Selah';
    } catch {
      return 'Revisor Selah';
    }
  }

  public static saveReviewerName(name: string): void {
    try {
      const clean = name.trim();
      if (clean) localStorage.setItem(REVIEWER_NAME_STORAGE_KEY, clean);
    } catch {
      // ignore
    }
  }

  /**
   * Actualiza estado, revisor, fecha_revision y notas_auditoria directamente en Supabase.
   */
  public static async updateReviewDecision(params: {
    question: QuestionCanonical;
    status: QuestionReviewStatus;
    reviewerName: string;
    auditNotes?: string;
  }): Promise<{ success: boolean; updated: QuestionCanonical; error?: string }> {
    const nowIso = new Date().toISOString();
    const cleanReviewer = params.reviewerName.trim() || this.getSavedReviewerName();
    this.saveReviewerName(cleanReviewer);

    const nextNotes =
      params.auditNotes !== undefined ? params.auditNotes.trim() : params.question.auditNotes || '';

    const updated: QuestionCanonical = {
      ...params.question,
      status: params.status,
      reviewedBy: cleanReviewer,
      reviewDate: nowIso,
      auditNotes: nextNotes || undefined
    };

    const client = supabaseWrapper.getClient();
    if (!client || !supabaseWrapper.hasActiveConnection()) {
      return {
        success: false,
        updated,
        error: 'No hay conexión activa con Supabase para registrar el cambio.'
      };
    }

    const { error } = await client
      .from('preguntas_banco_canonico')
      .update({
        estado: params.status,
        nombre_revisor: cleanReviewer,
        fecha_revision: nowIso,
        notas_auditoria: nextNotes || null
      })
      .eq('id', params.question.id);

    if (error) {
      return { success: false, updated: params.question, error: error.message };
    }

    return { success: true, updated };
  }

  /**
   * Guarda una corrección completa de la pregunta (enunciado, tema/subtema, opciones,
   * 6 campos Mashal y registro de auditoría) directamente en Supabase.
   */
  public static async saveFullQuestionCorrection(params: {
    question: QuestionCanonical;
    reviewerName: string;
    status: QuestionReviewStatus;
    auditNotes: string;
  }): Promise<{ success: boolean; updated: QuestionCanonical; error?: string }> {
    const nowIso = new Date().toISOString();
    const cleanReviewer = params.reviewerName.trim() || this.getSavedReviewerName();
    this.saveReviewerName(cleanReviewer);

    const q = params.question;
    const cleanNotes = params.auditNotes.trim();

    const updated: QuestionCanonical = {
      ...q,
      status: params.status,
      reviewedBy: cleanReviewer,
      reviewDate: nowIso,
      auditNotes: cleanNotes || undefined
    };

    const client = supabaseWrapper.getClient();
    if (!client || !supabaseWrapper.hasActiveConnection()) {
      return {
        success: false,
        updated,
        error: 'No hay conexión activa con Supabase.'
      };
    }

    const subjectSupportsReadings = ReadingComprehensionHelperService.supportsReadingPassages({
      subjectId: q.subjectCode,
      subjectName: q.subjectName
    });

    // 1. Guardar/crear primero public.lecturas_base (SOLO para Comprensión Lectora)
    if (subjectSupportsReadings && q.readingId && q.readingContentMarkdown !== undefined) {
      const readingSave = await this.saveReadingBase({
        id: q.readingId,
        materia_id: q.subjectCode,
        institucion_id:
          q.institutionId && q.institutionId !== 'general' ? q.institutionId : null,
        titulo: (q.readingTitle || 'Lectura de Referencia').trim(),
        contenido_markdown: q.readingContentMarkdown.trim(),
        autor_o_fuente: q.readingSource?.trim() || null,
        pagina_referencia: q.readingPage?.trim() || null
      });
      if (!readingSave.success) {
        return {
          success: false,
          updated: q,
          error: `Error actualizando la lectura base: ${readingSave.error}`
        };
      }
    }

    const basePayload = {
      tema_id: q.topicId || null,
      subtema_id: q.subtopicId || null,
      lectura_id: subjectSupportsReadings ? q.readingId?.trim() || null : null,
      institucion_origen_id:
        q.institutionId && q.institutionId !== 'general' ? q.institutionId : null,
      gestion_examen_origen: q.examSessionOrigin?.trim() || null,
      pagina_referencia: q.pageReference?.trim() || null,
      cita_norma_legal: q.legalCitation?.trim() || null,
      fuente_bibliografica: q.bibliographicSource?.trim() || null,
      familia_concepto_id: q.conceptFamilyId?.trim() || null,
      es_pregunta_principal: q.isMainQuestion ?? true,
      variante_num: Math.min(10, Math.max(1, Number(q.variantNumber) || 1)),
      dificultad: q.difficultyLevel,
      tiempo_estimado_segundos: q.estimatedSeconds,
      pregunta_latex: q.questionLatex.trim(),
      imagen_url: q.diagramImageUrl?.trim() || null,
      analisis_trampa: q.trapAnalysis?.trim() || null,
      solucion_paso_a_paso: q.stepByStepSolution?.trim() || null,
      tip_examen: q.examTip?.trim() || null,
      analogia_mashal: q.mashalAnalogy?.trim() || null,
      regla_de_oro: q.goldenRule?.trim() || null,
      pista_salvavidas: q.lifelineHint?.trim() || null,
      estado: params.status,
      nombre_revisor: cleanReviewer,
      fecha_revision: nowIso,
      notas_auditoria: cleanNotes || null
    };

    let { error: qErr } = await client
      .from('preguntas_banco_canonico')
      .update({
        ...basePayload,
        uso_pedagogico: q.pedagogicalUse || 'EXAMEN_OFICIAL',
        examen_admision_id: q.examId || null
      })
      .eq('id', q.id);

    if (qErr && String(qErr.code) === '42703') {
      const retry = await client
        .from('preguntas_banco_canonico')
        .update(basePayload)
        .eq('id', q.id);
      qErr = retry.error;
    }

    if (qErr) {
      return { success: false, updated: q, error: `Error actualizando pregunta: ${qErr.message}` };
    }

    // Actualizar las opciones en opciones_pregunta
    if (q.options && q.options.length > 0) {
      const optionRows = q.options.map((opt: QuestionOption) => ({
        id: opt.id,
        pregunta_id: q.id,
        letra: opt.label,
        texto_latex: opt.textLatex.trim(),
        es_correcta: Boolean(opt.isCorrect),
        tipo_trampa_cognitiva: opt.isCorrect
          ? 'RESPUESTA_CORRECTA'
          : opt.cognitiveTrapType || 'LECTURA_APRESURADA',
        explicacion_latex: opt.explanationLatex?.trim() || null
      }));

      const { error: optErr } = await client
        .from('opciones_pregunta')
        .upsert(optionRows, { onConflict: 'id' });

      if (optErr) {
        return {
          success: false,
          updated,
          error: `Pregunta guardada, pero hubo un error en opciones: ${optErr.message}`
        };
      }
    }

    return { success: true, updated };
  }

  /**
   * Cambia el estado en lote (ej. APROBADA o BORRADOR) para un conjunto de preguntas en Supabase.
   */
  public static async bulkSetQuestionsStatus(params: {
    questionIds: ReadonlyArray<string>;
    status: QuestionReviewStatus;
    reviewerName: string;
    auditNote?: string;
  }): Promise<{ success: boolean; count: number; reviewedAtIso: string; error?: string }> {
    const nowIso = new Date().toISOString();
    const cleanReviewer = params.reviewerName.trim() || this.getSavedReviewerName();
    this.saveReviewerName(cleanReviewer);

    if (params.questionIds.length === 0) {
      return { success: true, count: 0, reviewedAtIso: nowIso };
    }

    const client = supabaseWrapper.getClient();
    if (!client || !supabaseWrapper.hasActiveConnection()) {
      return {
        success: false,
        count: 0,
        reviewedAtIso: nowIso,
        error: 'No hay conexión activa con Supabase.'
      };
    }

    const payload: Record<string, any> = {
      estado: params.status,
      nombre_revisor: cleanReviewer,
      fecha_revision: nowIso
    };
    if (params.auditNote !== undefined) {
      payload.notas_auditoria = params.auditNote.trim() || null;
    }

    let updatedCount = 0;
    for (let i = 0; i < params.questionIds.length; i += 80) {
      const chunk = params.questionIds.slice(i, i + 80);
      const { error } = await client
        .from('preguntas_banco_canonico')
        .update(payload)
        .in('id', chunk);

      if (error) {
        return { success: false, count: updatedCount, reviewedAtIso: nowIso, error: error.message };
      }
      updatedCount += chunk.length;
    }

    return { success: true, count: updatedCount, reviewedAtIso: nowIso };
  }

  /**
   * Crea o actualiza una lectura base (public.lecturas_base) directamente en Supabase.
   */
  public static async saveReadingBase(
    reading: ReadingBaseRecord
  ): Promise<{ success: boolean; reading: ReadingBaseRecord; error?: string }> {
    const client = supabaseWrapper.getClient();
    if (!client || !supabaseWrapper.hasActiveConnection()) {
      return {
        success: false,
        reading,
        error: 'No hay conexión activa con Supabase.'
      };
    }

    const payload: Record<string, any> = {
      id: reading.id.trim(),
      titulo: reading.titulo.trim(),
      contenido_markdown: reading.contenido_markdown.trim(),
      autor_o_fuente: reading.autor_o_fuente?.trim() || null,
      pagina_referencia: reading.pagina_referencia?.trim() || null
    };
    if (reading.materia_id) payload.materia_id = reading.materia_id;
    if (reading.institucion_id !== undefined) payload.institucion_id = reading.institucion_id;
    if (reading.tiempo_lectura_segundos) {
      payload.tiempo_lectura_segundos = reading.tiempo_lectura_segundos;
    }

    const { error } = await client
      .from('lecturas_base')
      .upsert(payload, { onConflict: 'id' });

    if (error) {
      return { success: false, reading, error: error.message };
    }

    return { success: true, reading };
  }

  /**
   * Asigna automáticamente gráficas vectoriales `svg://...` ($0 tokens) a las preguntas
   * sin `imagen_url` cuyo enunciado coincide con una receta geométrica, física, química o biológica,
   * y guarda el resultado directamente en Supabase.
   */
  public static async autoAssignSvgDiagramsInSupabase(
    questions: ReadonlyArray<QuestionCanonical>
  ): Promise<{
    readonly updated: ReadonlyArray<{ readonly id: string; readonly imageUrl: string }>;
    readonly scannedWithoutDiagram: number;
    readonly error?: string;
  }> {
    const client = supabaseWrapper.getClient();
    if (!client || !supabaseWrapper.hasActiveConnection()) {
      return {
        updated: [],
        scannedWithoutDiagram: 0,
        error: 'No hay conexión activa con Supabase.'
      };
    }

    const candidates = questions.filter(q => !q.diagramImageUrl || !q.diagramImageUrl.trim());
    const toUpdate: Array<{ readonly id: string; readonly imageUrl: string }> = [];

    for (const q of candidates) {
      const inferred = inferDiagramRecipeFromQuestionText(q.questionLatex, q.subjectName);
      if (inferred) {
        toUpdate.push({ id: q.id, imageUrl: inferred });
      }
    }

    const updated: Array<{ readonly id: string; readonly imageUrl: string }> = [];
    for (const item of toUpdate) {
      const { error } = await client
        .from('preguntas_banco_canonico')
        .update({ imagen_url: item.imageUrl })
        .eq('id', item.id);
      if (!error) {
        updated.push(item);
      }
    }

    return {
      updated,
      scannedWithoutDiagram: candidates.length
    };
  }

  /**
   * Aprueba en lote un conjunto de preguntas en Supabase registrando revisor y fecha.
   */
  public static async bulkApproveQuestions(params: {
    questionIds: ReadonlyArray<string>;
    reviewerName: string;
    auditNote?: string;
  }): Promise<{ success: boolean; count: number; reviewedAtIso: string; error?: string }> {
    return this.bulkSetQuestionsStatus({
      questionIds: params.questionIds,
      status: 'APROBADA',
      reviewerName: params.reviewerName,
      auditNote: params.auditNote
    });
  }
}
