import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { fetchAllSupabaseRows } from '../../infrastructure/supabase/supabasePagination';
import type {
  IngestedOption,
  IngestedQuestionItem,
  ReadingContextItem
} from './deepseekIngestionService';
import {
  DuplicateBookMatch,
  GeneratedSocraticChallengeItem,
  GeneratedTutorFaqItem,
  OfficialBookMetadata
} from '../../types/ingestionPedagogy';

export interface HydratedBookWorkspace {
  readonly questions: IngestedQuestionItem[];
  readonly readingContexts: ReadingContextItem[];
  readonly socraticChallenges: GeneratedSocraticChallengeItem[];
  readonly tutorFaqs: GeneratedTutorFaqItem[];
  readonly officialBookPatch: Partial<OfficialBookMetadata>;
}

export interface DeltaCheckResult {
  readonly questions: IngestedQuestionItem[];
  readonly existingCount: number;
  readonly newCount: number;
}

function normalizeForMatch(text: string | null | undefined): string {
  return (text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function bytesToHex(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let hex = '';
  for (let i = 0; i < bytes.length; i++) {
    hex += bytes[i].toString(16).padStart(2, '0');
  }
  return hex;
}

/**
 * Servicio dedicado a prevenir recargas duplicadas de libros/archivos (SHA-256)
 * y activar el modo Delta / Incremental contra Supabase para ahorrar tokens.
 */
export class BookDeduplicationService {
  /**
   * Calcula la huella digital SHA-256 de un archivo en el navegador (<20 ms).
   */
  public static async computeFileSha256(file: File): Promise<string> {
    const buffer = await file.arrayBuffer();
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const digest = await crypto.subtle.digest('SHA-256', buffer);
      return bytesToHex(digest);
    }
    // Fallback determinístico si el entorno no expone crypto.subtle (HTTP no seguro)
    return `fallback-${file.name}-${file.size}-${file.lastModified}`;
  }

  /**
   * Calcula huella digital SHA-256 para texto libre o datasets cargados.
   */
  public static async computeTextSha256(content: string): Promise<string> {
    const normalized = content.trim();
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const encoder = new TextEncoder();
      const digest = await crypto.subtle.digest('SHA-256', encoder.encode(normalized));
      return bytesToHex(digest);
    }
    let hash = 0;
    for (let i = 0; i < Math.min(normalized.length, 4096); i++) {
      hash = (hash * 31 + normalized.charCodeAt(i)) | 0;
    }
    return `fallback-text-${normalized.length}-${Math.abs(hash)}`;
  }

  /**
   * Verifica en Supabase si un libro/archivo ya fue cargado anteriormente
   * por huella SHA-256 exacta o por coincidencia de título + institución + edición.
   */
  public static async checkExistingBookInSupabase(params: {
    institutionId: string;
    fileSha256Hash?: string;
    title?: string;
    editionYear?: string;
  }): Promise<DuplicateBookMatch | null> {
    const client = supabaseWrapper.getClient();
    if (!client || !supabaseWrapper.hasActiveConnection()) {
      return null;
    }

    try {
      const { data: allBooks, error } = await client
        .from('libros_bibliografia_oficial')
        .select('*')
        .order('fecha_creacion', { ascending: false })
        .limit(200);

      if (error || !Array.isArray(allBooks) || allBooks.length === 0) {
        return null;
      }

      let matchedBook: any = null;
      let matchReason: 'SHA256_EXACT' | 'TITLE_AND_EDITION' = 'TITLE_AND_EDITION';

      // 1. Coincidencia exacta por huella SHA-256
      if (params.fileSha256Hash) {
        const byHash = allBooks.find(
          (b: any) => b.archivo_hash && b.archivo_hash === params.fileSha256Hash
        );
        if (byHash) {
          matchedBook = byHash;
          matchReason = 'SHA256_EXACT';
        }
      }

      // 2. Coincidencia por título normalizado + institución (+ año si existe)
      if (!matchedBook && params.title && params.title.trim().length >= 4) {
        const targetTitle = normalizeForMatch(params.title);
        const targetYear = normalizeForMatch(params.editionYear);
        const targetInst = (params.institutionId || '').toLowerCase();

        const byTitle = allBooks.find((b: any) => {
          const bTitle = normalizeForMatch(b.titulo_libro);
          if (!bTitle || bTitle !== targetTitle) return false;
          const bInst = (b.institucion_id || '').toLowerCase();
          const sameInst = !bInst || !targetInst || bInst === targetInst;
          if (!sameInst) return false;
          if (targetYear && b.edicion_anio) {
            return normalizeForMatch(b.edicion_anio) === targetYear;
          }
          return true;
        });

        if (byTitle) {
          matchedBook = byTitle;
          matchReason = 'TITLE_AND_EDITION';
        }
      }

      if (!matchedBook) return null;

      // Consultar conteos reales en Supabase para mostrar el estado exacto al Admin
      const bookId = String(matchedBook.id);
      const bookTitle = String(matchedBook.titulo_libro || '');
      const instId = matchedBook.institucion_id || params.institutionId;

      const [pregByBookResp, lectByBookResp] = await Promise.all([
        fetchAllSupabaseRows(
          (from, to) =>
            client
              .from('preguntas_banco_canonico')
              .select('id, familia_concepto_id, analogia_mashal, analisis_trampa, libro_id, fuente_bibliografica')
              .or(`libro_id.eq.${bookId},fuente_bibliografica.ilike.%${bookTitle.slice(0, 40)}%`)
              .range(from, to),
          { maxRows: 10000 }
        ),
        fetchAllSupabaseRows(
          (from, to) =>
            client
              .from('lecturas_base')
              .select('id')
              .eq('libro_id', bookId)
              .range(from, to),
          { maxRows: 4000 }
        )
      ]);

      const matchedQuestions = (pregByBookResp.data || []) as any[];
      const familyIds = Array.from(
        new Set(matchedQuestions.map(q => q.familia_concepto_id).filter(Boolean))
      );

      let socraticChallengesCount = 0;
      let tutorFaqsCount = 0;

      if (familyIds.length > 0) {
        const [retosResp, faqsResp] = await Promise.all([
          client
            .from('catalogo_retos_socraticos')
            .select('id', { count: 'exact', head: true })
            .in('familia_concepto_id', familyIds.slice(0, 150)),
          client
            .from('consultas_frecuentes_tutor')
            .select('id', { count: 'exact', head: true })
            .in('familia_concepto_id', familyIds.slice(0, 150))
        ]);
        socraticChallengesCount = retosResp.count || 0;
        tutorFaqsCount = faqsResp.count || 0;
      } else if (instId) {
        const faqsResp = await client
          .from('consultas_frecuentes_tutor')
          .select('id', { count: 'exact', head: true })
          .eq('institucion_id', instId);
        tutorFaqsCount = faqsResp.count || 0;
      }

      const explainedQuestions = matchedQuestions.filter(
        q =>
          Boolean(q.analogia_mashal && String(q.analogia_mashal).length > 35) &&
          Boolean(q.analisis_trampa && String(q.analisis_trampa).length > 30)
      ).length;

      return {
        bookId,
        tituloLibro: bookTitle,
        autorOEditorial: matchedBook.autor_o_editorial || null,
        edicionAnio: matchedBook.edicion_anio || null,
        institucionId: instId || null,
        fechaCreacion: matchedBook.fecha_creacion || null,
        matchReason,
        existingCounts: {
          questions: matchedQuestions.length,
          explainedQuestions,
          readings: (lectByBookResp.data || []).length,
          socraticChallenges: socraticChallengesCount,
          tutorFaqs: tutorFaqsCount
        }
      };
    } catch (err) {
      console.warn('Error verificando libro duplicado en Supabase:', err);
      return null;
    }
  }

  /**
   * Hidrata el espacio de trabajo del Paso 4 directamente desde Supabase
   * para un libro ya existente ("Continuar solo lo faltante" a 0 tokens).
   */
  public static async hydrateExistingBookFromSupabase(
    match: DuplicateBookMatch
  ): Promise<HydratedBookWorkspace> {
    const client = supabaseWrapper.getClient();
    if (!client || !supabaseWrapper.hasActiveConnection()) {
      return {
        questions: [],
        readingContexts: [],
        socraticChallenges: [],
        tutorFaqs: [],
        officialBookPatch: {}
      };
    }

    const [bookResp, pregResp, lectResp] = await Promise.all([
      client
        .from('libros_bibliografia_oficial')
        .select('*')
        .eq('id', match.bookId)
        .maybeSingle(),
      client
        .from('preguntas_banco_canonico')
        .select('*')
        .or(`libro_id.eq.${match.bookId},fuente_bibliografica.ilike.%${match.tituloLibro.slice(0, 40)}%`)
        .limit(800),
      client
        .from('lecturas_base')
        .select('*')
        .eq('libro_id', match.bookId)
        .limit(500)
    ]);

    const rawQuestions = (pregResp.data || []) as any[];
    const questionIds = rawQuestions.map(q => q.id);

    // Traer opciones de las preguntas hidratadas
    const optionsByQuestion = new Map<string, IngestedOption[]>();
    for (let i = 0; i < questionIds.length; i += 100) {
      const chunkIds = questionIds.slice(i, i + 100);
      const { data: opts } = await client
        .from('opciones_pregunta')
        .select('*')
        .in('pregunta_id', chunkIds);
      (opts || []).forEach((o: any) => {
        const list = optionsByQuestion.get(o.pregunta_id) || [];
        const label = String(o.letra || 'A').toUpperCase().slice(0, 1) as 'A' | 'B' | 'C' | 'D';
        list.push({
          id: o.id,
          label: ['A', 'B', 'C', 'D'].includes(label) ? label : 'A',
          textLatex: o.texto_latex || '',
          isCorrect: Boolean(o.es_correcta),
          cognitiveTrapType: o.tipo_trampa_cognitiva || 'LECTURA_APRESURADA',
          explanationLatex: o.explicacion_latex || ''
        });
        optionsByQuestion.set(o.pregunta_id, list);
      });
    }

    const questions: IngestedQuestionItem[] = rawQuestions.map((q: any, idx: number) => {
      const opts = (optionsByQuestion.get(q.id) || []).sort((a, b) =>
        a.label.localeCompare(b.label)
      );
      const hasRichPedagogy =
        Boolean(q.analogia_mashal && String(q.analogia_mashal).length > 35) &&
        Boolean(q.analisis_trampa && String(q.analisis_trampa).length > 30);

      return {
        id: q.id,
        subjectId: q.materia_id || 'leng',
        subjectName: q.materia_id || 'Materia Oficial',
        topicId: q.tema_id || 'tema-general',
        topicName: q.tema_id || 'Tema Oficial',
        subtopicId: q.subtema_id || `${q.tema_id || 'tema-general'}-sub1`,
        subtopicName: q.subtema_id || 'Subtema Oficial',
        conceptFamilyId: q.familia_concepto_id || undefined,
        isPrimaryQuestion: q.es_pregunta_principal ?? true,
        variantNumber: Number(q.variante_num || 1),
        citationLegal: q.cita_norma_legal || undefined,
        examOriginSession: q.gestion_examen_origen || undefined,
        readingContextId: q.lectura_id || undefined,
        originalNumber: String(idx + 1),
        pageReference: q.pagina_referencia || undefined,
        imageUrl: q.imagen_url || undefined,
        originSourceReference: q.fuente_bibliografica || match.tituloLibro,
        difficultyLevel: (Math.min(5, Math.max(1, Number(q.dificultad || 3))) as 1 | 2 | 3 | 4 | 5),
        estimatedSeconds: Number(q.tiempo_estimado_segundos || 90),
        questionLatex: q.pregunta_latex || '',
        options:
          opts.length > 0
            ? opts
            : [
                { id: `${q.id}-opt-a`, label: 'A', textLatex: 'Opción A', isCorrect: true, cognitiveTrapType: 'RESPUESTA_CORRECTA', explanationLatex: '' },
                { id: `${q.id}-opt-b`, label: 'B', textLatex: 'Opción B', isCorrect: false, cognitiveTrapType: 'LECTURA_APRESURADA', explanationLatex: '' },
                { id: `${q.id}-opt-c`, label: 'C', textLatex: 'Opción C', isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: '' },
                { id: `${q.id}-opt-d`, label: 'D', textLatex: 'Opción D', isCorrect: false, cognitiveTrapType: 'EXTRAPOLACION', explanationLatex: '' }
              ],
        stepByStepSolution: q.solucion_paso_a_paso || '',
        trapAnalysis: q.analisis_trampa || '',
        examTip: q.tip_examen || '',
        mashalAnalogy: q.analogia_mashal || '',
        goldenRule: q.regla_de_oro || '',
        lifelineHint: q.pista_salvavidas || '',
        status: (q.estado || 'APROBADA') as any,
        isAiEnriched: hasRichPedagogy,
        alreadyInSupabase: true
      };
    });

    const readingContexts: ReadingContextItem[] = ((lectResp.data || []) as any[]).map(r => ({
      id: r.id,
      subjectId: r.materia_id || 'leng',
      titulo: r.titulo || 'Lectura Base',
      contenidoMarkdown: r.contenido_markdown || '',
      autorOFuente: r.autor_o_fuente || match.tituloLibro,
      paginaReferencia: r.pagina_referencia || undefined,
      tiempoLecturaSegundos: Number(r.tiempo_lectura_segundos || 180)
    }));

    // Hidratar retos socráticos y consultas frecuentes de Isa ya existentes para estas familias
    const familyIds = Array.from(
      new Set(questions.map(q => q.conceptFamilyId).filter(Boolean) as string[])
    );

    let socraticChallenges: GeneratedSocraticChallengeItem[] = [];
    let tutorFaqs: GeneratedTutorFaqItem[] = [];

    if (familyIds.length > 0) {
      const [retosResp, faqsResp] = await Promise.all([
        client
          .from('catalogo_retos_socraticos')
          .select('*')
          .in('familia_concepto_id', familyIds.slice(0, 150)),
        client
          .from('consultas_frecuentes_tutor')
          .select('*')
          .in('familia_concepto_id', familyIds.slice(0, 150))
      ]);

      socraticChallenges = ((retosResp.data || []) as any[]).map(c => ({
        id: c.id,
        materiaId: c.materia_id,
        temaId: c.tema_id || 'tema-general',
        subtemaId: c.subtema_id || 'subtema-general',
        familiaConceptoId: c.familia_concepto_id,
        retoPadreId: c.reto_padre_id || null,
        esRetoPrincipal: Boolean(c.es_reto_principal),
        ordenEnFamilia: Number(c.orden_en_familia || 1),
        titulo: String(c.titulo || 'Reto')
        .replace(/\bReto\s+Mashal\s*:/gi, 'Reto:')
        .replace(/\bReto\s+Mashal\b/gi, 'Reto')
        .trim(),
        enunciadoProblema: c.enunciado_problema || '',
        opciones: Array.isArray(c.opciones) ? c.opciones : [],
        opcionCorrecta: (c.opcion_correcta || 'A') as 'A' | 'B' | 'C' | 'D',
        trampaTipica: c.trampa_tipica || '',
        solucionPasoAPaso: c.solucion_paso_a_paso || '',
        tipExamen: c.tip_examen || '',
        reglaDeOro: c.regla_de_oro || '',
        analogiaMashal: c.analogia_mashal || '',
        dificultad: (c.dificultad || 'INTERMEDIO') as 'BASICO' | 'INTERMEDIO' | 'AVANZADO'
      }));

      tutorFaqs = ((faqsResp.data || []) as any[]).map(f => ({
        id: f.id,
        institucionId: f.institucion_id || match.institucionId || 'esfm',
        materiaId: f.materia_id,
        temaId: f.tema_id || 'tema-general',
        subtemaId: f.subtema_id || 'subtema-general',
        preguntaId: f.pregunta_id || null,
        familiaConceptoId: f.familia_concepto_id || '',
        opcionTrampaLetra: f.opcion_trampa_letra || null,
        preguntaFrecuente: f.pregunta_frecuente || '',
        palabrasClave: Array.isArray(f.palabras_clave) ? f.palabras_clave : [],
        pistaSocraticaSinSpoiler: f.pista_socratica_sin_spoiler || '',
        pasosGuiaSocratica: Array.isArray(f.pasos_guia_socratica) ? f.pasos_guia_socratica : [],
        respuestaIsaMarkdown: f.respuesta_isa_markdown || '',
        analogiaDidactica: f.analogia_didactica || '',
        tipOroExamen: f.tip_oro_examen || '',
        categoria: (f.categoria || 'ACADEMICA') as any,
        orden: Number(f.orden || 1)
      }));
    }

    const bookRow = bookResp.data as any;
    const officialBookPatch: Partial<OfficialBookMetadata> = bookRow
      ? {
          isOfficial: bookRow.es_oficial !== false,
          bookId: bookRow.id,
          title: bookRow.titulo_libro || match.tituloLibro,
          authorOrEditorial: bookRow.autor_o_editorial || '',
          editionYear: bookRow.edicion_anio || '',
          documentType: bookRow.tipo_documento || 'TEXTO_GUIA_OFICIAL',
          showAsOfficialMaterialButton: Boolean(bookRow.mostrar_como_material_oficial),
          pdfUrl: bookRow.pdf_url || '',
          fileSha256Hash: bookRow.archivo_hash || undefined,
          originalFileName: bookRow.nombre_archivo_original || undefined
        }
      : {};

    return {
      questions,
      readingContexts,
      socraticChallenges,
      tutorFaqs,
      officialBookPatch
    };
  }

  /**
   * Idea 4 (Modo Delta / Incremental):
   * Compara un lote de preguntas recién extraídas contra Supabase por ID y texto normalizado.
   * Las preguntas que ya existen se marcan con `alreadyInSupabase: true` y (si ya tenían IA)
   * con `isAiEnriched: true` para no gastar tokens repetidos.
   */
  public static async markExistingQuestionsDelta(
    questions: ReadonlyArray<IngestedQuestionItem>,
    institutionId: string
  ): Promise<DeltaCheckResult> {
    const client = supabaseWrapper.getClient();
    if (!client || !supabaseWrapper.hasActiveConnection() || questions.length === 0) {
      return {
        questions: [...questions],
        existingCount: 0,
        newCount: questions.length
      };
    }

    try {
      const subjectIds = Array.from(new Set(questions.map(q => q.subjectId).filter(Boolean)));
      const { data: remoteRows, error } = await fetchAllSupabaseRows(
        (from, to) => {
          let query = client
            .from('preguntas_banco_canonico')
            .select('id, pregunta_latex, analogia_mashal, analisis_trampa, solucion_paso_a_paso, tip_examen, regla_de_oro, pista_salvavidas');

          if (subjectIds.length > 0 && subjectIds.length <= 12) {
            query = query.in('materia_id', subjectIds);
          } else if (institutionId) {
            query = query.eq('institucion_origen_id', institutionId);
          }

          return query.range(from, to);
        },
        { maxRows: 10000 }
      );
      if (error || !Array.isArray(remoteRows) || remoteRows.length === 0) {
        return {
          questions: [...questions],
          existingCount: 0,
          newCount: questions.length
        };
      }

      const byId = new Map<string, any>();
      const byNormalizedText = new Map<string, any>();

      remoteRows.forEach((r: any) => {
        if (r.id) byId.set(String(r.id), r);
        const norm = normalizeForMatch(r.pregunta_latex);
        if (norm.length >= 25) {
          byNormalizedText.set(norm, r);
        }
      });

      let existingCount = 0;
      const marked = questions.map(q => {
        const match = byId.get(q.id) || byNormalizedText.get(normalizeForMatch(q.questionLatex));
        if (!match) {
          return { ...q, alreadyInSupabase: false };
        }

        existingCount++;
        const remoteHasRichAi =
          Boolean(match.analogia_mashal && String(match.analogia_mashal).length > 35) &&
          Boolean(match.analisis_trampa && String(match.analisis_trampa).length > 30);

        return {
          ...q,
          alreadyInSupabase: true,
          isAiEnriched: q.isAiEnriched || remoteHasRichAi,
          trapAnalysis: remoteHasRichAi ? match.analisis_trampa : q.trapAnalysis,
          stepByStepSolution: remoteHasRichAi && match.solucion_paso_a_paso ? match.solucion_paso_a_paso : q.stepByStepSolution,
          examTip: remoteHasRichAi && match.tip_examen ? match.tip_examen : q.examTip,
          mashalAnalogy: remoteHasRichAi ? match.analogia_mashal : q.mashalAnalogy,
          goldenRule: remoteHasRichAi && match.regla_de_oro ? match.regla_de_oro : q.goldenRule,
          lifelineHint: remoteHasRichAi && match.pista_salvavidas ? match.pista_salvavidas : q.lifelineHint
        };
      });

      return {
        questions: marked,
        existingCount,
        newCount: questions.length - existingCount
      };
    } catch (err) {
      console.warn('Error en verificación Delta contra Supabase:', err);
      return {
        questions: [...questions],
        existingCount: 0,
        newCount: questions.length
      };
    }
  }

  /**
   * Auto-guardado compacto en localStorage de las preguntas ya explicadas con IA (Paso A).
   * Guarda únicamente los campos enriquecidos indexados por ID para evitar llenar la cuota.
   */
  public static saveEnrichedQuestionsDraft(questions: ReadonlyArray<IngestedQuestionItem>): void {
    try {
      const storageKey = 'SELAH_INGESTION_QUESTIONS_ENRICHED_DRAFT_V1';
      let existingMap: Record<string, any> = {};
      const rawPrev = localStorage.getItem(storageKey);
      if (rawPrev) {
        try {
          existingMap = JSON.parse(rawPrev) || {};
        } catch {
          existingMap = {};
        }
      }

      let updatedAny = false;
      questions.forEach(q => {
        if (!q.isAiEnriched) return;
        existingMap[q.id] = {
          trapAnalysis: q.trapAnalysis,
          stepByStepSolution: q.stepByStepSolution,
          examTip: q.examTip,
          mashalAnalogy: q.mashalAnalogy,
          goldenRule: q.goldenRule,
          lifelineHint: q.lifelineHint,
          status: q.status,
          optionsMeta: q.options.map(o => ({
            label: o.label,
            cognitiveTrapType: o.cognitiveTrapType,
            explanationLatex: o.explanationLatex
          }))
        };
        updatedAny = true;
      });

      if (updatedAny) {
        localStorage.setItem(storageKey, JSON.stringify(existingMap));
      }
    } catch {
      // Ignorar si excede cuota de localStorage
    }
  }

  /**
   * Rehidrata en memoria cualquier pregunta del Paso A guardada localmente antes de recargar.
   */
  public static applyEnrichedQuestionsDraft(
    questions: ReadonlyArray<IngestedQuestionItem>
  ): { questions: IngestedQuestionItem[]; restoredCount: number } {
    try {
      const raw = localStorage.getItem('SELAH_INGESTION_QUESTIONS_ENRICHED_DRAFT_V1');
      if (!raw) return { questions: [...questions], restoredCount: 0 };
      const draftMap = JSON.parse(raw) as Record<string, any>;
      if (!draftMap || typeof draftMap !== 'object') {
        return { questions: [...questions], restoredCount: 0 };
      }

      let restoredCount = 0;
      const merged = questions.map(q => {
        const saved = draftMap[q.id];
        if (!saved) return q;
        restoredCount++;

        const savedOpts = Array.isArray(saved.optionsMeta) ? saved.optionsMeta : [];
        const mergedOptions = q.options.map(opt => {
          const matchOpt = savedOpts.find((so: any) => so.label === opt.label);
          if (!matchOpt) return opt;
          return {
            ...opt,
            cognitiveTrapType: matchOpt.cognitiveTrapType || opt.cognitiveTrapType,
            explanationLatex: matchOpt.explanationLatex || opt.explanationLatex
          };
        });

        return {
          ...q,
          isAiEnriched: true,
          trapAnalysis: saved.trapAnalysis || q.trapAnalysis,
          stepByStepSolution: saved.stepByStepSolution || q.stepByStepSolution,
          examTip: saved.examTip || q.examTip,
          mashalAnalogy: saved.mashalAnalogy || q.mashalAnalogy,
          goldenRule: saved.goldenRule || q.goldenRule,
          lifelineHint: saved.lifelineHint || q.lifelineHint,
          status: saved.status || q.status,
          options: mergedOptions
        };
      });

      return { questions: merged, restoredCount };
    } catch {
      return { questions: [...questions], restoredCount: 0 };
    }
  }

  /**
   * Consulta en Supabase los Retos Socráticos (Capa 8) y Consultas de Isa (Capa 9)
   * ya guardados para las familias activas, mostrando el progreso real al abrir la ventana.
   */
  public static async fetchExistingPedagogyForFamilies(
    familyIds: ReadonlyArray<string>,
    fallbackInstitutionId: string
  ): Promise<{
    socraticChallenges: GeneratedSocraticChallengeItem[];
    tutorFaqs: GeneratedTutorFaqItem[];
  }> {
    const client = supabaseWrapper.getClient();
    if (!client || !supabaseWrapper.hasActiveConnection() || familyIds.length === 0) {
      return { socraticChallenges: [], tutorFaqs: [] };
    }

    try {
      const sliceIds = Array.from(new Set(familyIds.filter(Boolean))).slice(0, 180);
      if (sliceIds.length === 0) return { socraticChallenges: [], tutorFaqs: [] };

      const [retosResp, faqsResp] = await Promise.all([
        client
          .from('catalogo_retos_socraticos')
          .select('*')
          .in('familia_concepto_id', sliceIds)
          .limit(800),
        client
          .from('consultas_frecuentes_tutor')
          .select('*')
          .in('familia_concepto_id', sliceIds)
          .limit(800)
      ]);

      const socraticChallenges: GeneratedSocraticChallengeItem[] = ((retosResp.data || []) as any[]).map(c => ({
        id: c.id,
        materiaId: c.materia_id,
        temaId: c.tema_id || 'tema-general',
        subtemaId: c.subtema_id || 'subtema-general',
        familiaConceptoId: c.familia_concepto_id,
        retoPadreId: c.reto_padre_id || null,
        esRetoPrincipal: Boolean(c.es_reto_principal),
        ordenEnFamilia: Number(c.orden_en_familia || 1),
        titulo: String(c.titulo || 'Reto')
        .replace(/\bReto\s+Mashal\s*:/gi, 'Reto:')
        .replace(/\bReto\s+Mashal\b/gi, 'Reto')
        .trim(),
        enunciadoProblema: c.enunciado_problema || '',
        opciones: Array.isArray(c.opciones) ? c.opciones : [],
        opcionCorrecta: (c.opcion_correcta || 'A') as 'A' | 'B' | 'C' | 'D',
        trampaTipica: c.trampa_tipica || '',
        solucionPasoAPaso: c.solucion_paso_a_paso || '',
        tipExamen: c.tip_examen || '',
        reglaDeOro: c.regla_de_oro || '',
        analogiaMashal: c.analogia_mashal || '',
        dificultad: (c.dificultad || 'INTERMEDIO') as 'BASICO' | 'INTERMEDIO' | 'AVANZADO'
      }));

      const tutorFaqs: GeneratedTutorFaqItem[] = ((faqsResp.data || []) as any[]).map(f => ({
        id: f.id,
        institucionId: f.institucion_id || fallbackInstitutionId || 'esfm',
        materiaId: f.materia_id,
        temaId: f.tema_id || 'tema-general',
        subtemaId: f.subtema_id || 'subtema-general',
        preguntaId: f.pregunta_id || null,
        familiaConceptoId: f.familia_concepto_id || '',
        opcionTrampaLetra: f.opcion_trampa_letra || null,
        preguntaFrecuente: f.pregunta_frecuente || '',
        palabrasClave: Array.isArray(f.palabras_clave) ? f.palabras_clave : [],
        pistaSocraticaSinSpoiler: f.pista_socratica_sin_spoiler || '',
        pasosGuiaSocratica: Array.isArray(f.pasos_guia_socratica) ? f.pasos_guia_socratica : [],
        respuestaIsaMarkdown: f.respuesta_isa_markdown || '',
        analogiaDidactica: f.analogia_didactica || '',
        tipOroExamen: f.tip_oro_examen || '',
        categoria: (f.categoria || 'ACADEMICA') as any,
        orden: Number(f.orden || 1)
      }));

      return { socraticChallenges, tutorFaqs };
    } catch (err) {
      console.warn('Error consultando Retos e Isa existentes en Supabase:', err);
      return { socraticChallenges: [], tutorFaqs: [] };
    }
  }
}
