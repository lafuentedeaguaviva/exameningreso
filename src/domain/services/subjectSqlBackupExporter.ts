import { SubjectRecord, SubtopicRecord, TopicRecord } from '../../types/adminSchema';
import { QuestionCanonical } from '../../types/questions';
import { ReadingBaseRecord } from './questionReviewService';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { fetchAllSupabaseRows } from '../../infrastructure/supabase/supabasePagination';

function sqlJsonb(value: unknown, fallbackJson: string = '[]'): string {
  try {
    const serialized = JSON.stringify(value ?? JSON.parse(fallbackJson));
    return `'${escapeSql(serialized)}'::jsonb`;
  } catch {
    return `'${fallbackJson}'::jsonb`;
  }
}

function sqlTextArray(values: unknown): string {
  if (!Array.isArray(values) || values.length === 0) return `ARRAY[]::text[]`;
  const items = values.map(v => `'${escapeSql(String(v))}'`).join(', ');
  return `ARRAY[${items}]::text[]`;
}

function escapeSql(value?: string | null): string {
  if (!value) return '';
  return String(value).replace(/'/g, "''");
}

function sqlNullableText(value?: string | null): string {
  const clean = (value || '').trim();
  return clean ? `'${escapeSql(clean)}'` : 'NULL';
}

function sanitizeFileSlug(raw: string): string {
  return (raw || 'materia')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 42);
}

export interface SubjectSqlBackupParams {
  readonly subject: SubjectRecord;
  readonly topics: ReadonlyArray<TopicRecord>;
  readonly subtopics: ReadonlyArray<SubtopicRecord>;
  readonly readings: ReadonlyArray<ReadingBaseRecord>;
  readonly questions: ReadonlyArray<QuestionCanonical>;
  readonly reviewerName?: string;
  readonly books?: ReadonlyArray<any>;
  readonly socraticChallenges?: ReadonlyArray<any>;
  readonly tutorFaqs?: ReadonlyArray<any>;
}

export const SubjectSqlBackupExporter = {
  /**
   * Consulta en Supabase las capas extra (Libros Oficiales, Retos Socráticos y FAQs de Isa)
   * de la materia seleccionada y construye el respaldo SQL completo de las 9 capas.
   */
  async buildFullCorrectedSubjectSqlFromSupabase(
    params: Omit<SubjectSqlBackupParams, 'books' | 'socraticChallenges' | 'tutorFaqs'>
  ) {
    let books: any[] = [];
    let socraticChallenges: any[] = [];
    let tutorFaqs: any[] = [];

    const client = supabaseWrapper.getClient();
    if (client && supabaseWrapper.hasActiveConnection()) {
      const [booksRes, retosRes, faqsRes] = await Promise.all([
        fetchAllSupabaseRows(
          (from, to) =>
            client
              .from('libros_bibliografia_oficial')
              .select('*')
              .eq('materia_id', params.subject.id)
              .range(from, to),
          { maxRows: 2000 }
        ),
        fetchAllSupabaseRows(
          (from, to) =>
            client
              .from('catalogo_retos_socraticos')
              .select('*')
              .eq('materia_id', params.subject.id)
              .range(from, to),
          { maxRows: 10000 }
        ),
        fetchAllSupabaseRows(
          (from, to) =>
            client
              .from('consultas_frecuentes_tutor')
              .select('*')
              .eq('materia_id', params.subject.id)
              .range(from, to),
          { maxRows: 15000 }
        )
      ]);

      if (!booksRes.error && Array.isArray(booksRes.data)) books = booksRes.data;
      if (!retosRes.error && Array.isArray(retosRes.data)) socraticChallenges = retosRes.data;
      if (!faqsRes.error && Array.isArray(faqsRes.data)) tutorFaqs = faqsRes.data;
    }

    return this.buildCorrectedSubjectSql({
      ...params,
      books,
      socraticChallenges,
      tutorFaqs
    });
  },

  /**
   * Genera un script SQL PostgreSQL (Supabase) 100% idempotente (BEGIN ... ON CONFLICT DO UPDATE ... COMMIT)
   * con las 9 capas completas de una materia: materia, temas, subtemas, libros oficiales, lecturas base,
   * preguntas canónicas, opciones, retos socráticos y consultas frecuentes de Isa.
   */
  buildCorrectedSubjectSql(params: SubjectSqlBackupParams): {
    readonly filename: string;
    readonly sql: string;
    readonly counts: {
      readonly topics: number;
      readonly subtopics: number;
      readonly books: number;
      readonly readings: number;
      readonly questions: number;
      readonly options: number;
      readonly challenges: number;
      readonly tutorFaqs: number;
    };
  } {
    const {
      subject,
      topics,
      subtopics,
      readings,
      questions,
      reviewerName,
      books = [],
      socraticChallenges = [],
      tutorFaqs = []
    } = params;
    const todayIso = new Date().toISOString().slice(0, 10);
    const filename = `SQL_CORREGIDO_${sanitizeFileSlug(subject.id || subject.nombre)}_${todayIso}.sql`;

    const subjectTopics = topics.filter(t => t.materia_id === subject.id);
    const topicIds = new Set(subjectTopics.map(t => t.id));
    const subjectSubtopics = subtopics.filter(st => topicIds.has(st.tema_id));

    const referencedReadingIds = new Set(
      questions.map(q => q.readingId).filter((id): id is string => Boolean(id && id.trim()))
    );
    const subjectReadingsMap = new Map<string, ReadingBaseRecord>();
    readings.forEach(r => {
      if (r.materia_id === subject.id || referencedReadingIds.has(r.id)) {
        subjectReadingsMap.set(r.id, r);
      }
    });
    // Incorporar cualquier lectura editada/creada en las preguntas que no estuviera aún en `readings`
    questions.forEach(q => {
      if (q.readingId && q.readingContentMarkdown && !subjectReadingsMap.has(q.readingId)) {
        subjectReadingsMap.set(q.readingId, {
          id: q.readingId,
          materia_id: subject.id,
          institucion_id: q.institutionId && q.institutionId !== 'general' ? q.institutionId : null,
          titulo: q.readingTitle || 'Lectura de Referencia',
          contenido_markdown: q.readingContentMarkdown,
          autor_o_fuente: q.readingSource || null,
          pagina_referencia: q.readingPage || null,
          tiempo_lectura_segundos: 180
        });
      }
    });
    const subjectReadings = Array.from(subjectReadingsMap.values());

    let totalOptions = 0;
    const lines: string[] = [
      '-- ============================================================================',
      `-- RESPALDO SQL CORREGIDO POR MATERIA — proyectoedu.cloud (Esquema v7.0.0)`,
      `-- Materia: ${subject.nombre} (${subject.id})`,
      `-- Exportado: ${new Date().toISOString()} · Revisor: ${reviewerName || 'Administrador'}`,
      `-- Resumen: ${subjectTopics.length} temas · ${subjectSubtopics.length} subtemas · ${books.length} libros · ${subjectReadings.length} lecturas · ${questions.length} preguntas · ${socraticChallenges.length} retos · ${tutorFaqs.length} FAQs Isa`,
      '-- Seguro para re-ejecutar en Supabase SQL Editor (ON CONFLICT DO UPDATE)',
      '-- ============================================================================',
      'BEGIN;',
      '',
      '-- 1. MATERIA CANÓNICA',
      `INSERT INTO public.materias (id, nombre, codigo, area_conocimiento, descripcion, color_hex, icono) VALUES (` +
        `'${escapeSql(subject.id)}', '${escapeSql(subject.nombre)}', '${escapeSql(subject.codigo)}', ` +
        `'${escapeSql(subject.area_conocimiento || 'HUMANIDADES')}', ${sqlNullableText(subject.descripcion)}, ` +
        `'${escapeSql(subject.color_hex || '#3B82F6')}', '${escapeSql(subject.icono || 'BookOpen')}'` +
        `) ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre, codigo = EXCLUDED.codigo, area_conocimiento = EXCLUDED.area_conocimiento, color_hex = EXCLUDED.color_hex;`,
      ''
    ];

    if (subjectTopics.length > 0) {
      lines.push('-- 2. TEMAS OFICIALES');
      subjectTopics.forEach((t, idx) => {
        lines.push(
          `INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden) VALUES (` +
            `'${escapeSql(t.id)}', '${escapeSql(subject.id)}', '${escapeSql(t.nombre)}', ` +
            `'${escapeSql(t.codigo_tema || `T-${String(idx + 1).padStart(2, '0')}`)}', ${t.orden || idx + 1}` +
            `) ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre, codigo_tema = EXCLUDED.codigo_tema, orden = EXCLUDED.orden;`
        );
      });
      lines.push('');
    }

    if (subjectSubtopics.length > 0) {
      lines.push('-- 3. SUBTEMAS, FÓRMULAS DE BOLSILLO Y FLASHCARDS 5s');
      subjectSubtopics.forEach((st, idx) => {
        lines.push(
          `INSERT INTO public.subtemas_materia (id, tema_id, nombre, codigo_subtema, formula_o_resumen_latex, dato_flashcard_frente, dato_flashcard_reverso, orden) VALUES (` +
            `'${escapeSql(st.id)}', '${escapeSql(st.tema_id)}', '${escapeSql(st.nombre)}', ` +
            `'${escapeSql(st.codigo_subtema || `ST-${String(idx + 1).padStart(2, '0')}`)}', ` +
            `${sqlNullableText(st.formula_o_resumen_latex)}, ${sqlNullableText(st.dato_flashcard_frente)}, ${sqlNullableText(st.dato_flashcard_reverso)}, ${st.orden || idx + 1}` +
            `) ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre, formula_o_resumen_latex = EXCLUDED.formula_o_resumen_latex, dato_flashcard_frente = EXCLUDED.dato_flashcard_frente, dato_flashcard_reverso = EXCLUDED.dato_flashcard_reverso;`
        );
      });
      lines.push('');
    }

    if (books.length > 0) {
      lines.push('-- 3.5. LIBROS Y BIBLIOGRAFÍA OFICIAL (public.libros_bibliografia_oficial)');
      books.forEach((b: any) => {
        lines.push(
          `INSERT INTO public.libros_bibliografia_oficial (id, materia_id, institucion_id, examen_admision_id, titulo_libro, autor_o_editorial, edicion_anio, tipo_documento, pdf_url) VALUES (` +
            `'${escapeSql(b.id)}', ${sqlNullableText(b.materia_id || subject.id)}, ${sqlNullableText(b.institucion_id)}, ${sqlNullableText(b.examen_admision_id)}, ` +
            `'${escapeSql(b.titulo_libro || 'Material Oficial')}', ${sqlNullableText(b.autor_o_editorial)}, ${sqlNullableText(b.edicion_anio)}, ` +
            `'${escapeSql(b.tipo_documento || 'TEXTO_GUIA_OFICIAL')}', ${sqlNullableText(b.pdf_url)}` +
            `) ON CONFLICT (id) DO UPDATE SET titulo_libro = EXCLUDED.titulo_libro, autor_o_editorial = EXCLUDED.autor_o_editorial, edicion_anio = EXCLUDED.edicion_anio, tipo_documento = EXCLUDED.tipo_documento, pdf_url = EXCLUDED.pdf_url;`
        );
      });
      lines.push('');
    }

    if (subjectReadings.length > 0) {
      lines.push('-- 4. LECTURAS BASE CORREGIDAS (public.lecturas_base)');
      subjectReadings.forEach(r => {
        lines.push(
          `INSERT INTO public.lecturas_base (id, materia_id, institucion_id, titulo, contenido_markdown, autor_o_fuente, pagina_referencia, tiempo_lectura_segundos) VALUES (` +
            `'${escapeSql(r.id)}', '${escapeSql(r.materia_id || subject.id)}', ${sqlNullableText(r.institucion_id)}, ` +
            `'${escapeSql(r.titulo)}', '${escapeSql(r.contenido_markdown)}', ${sqlNullableText(r.autor_o_fuente)}, ` +
            `${sqlNullableText(r.pagina_referencia)}, ${r.tiempo_lectura_segundos || 180}` +
            `) ON CONFLICT (id) DO UPDATE SET titulo = EXCLUDED.titulo, contenido_markdown = EXCLUDED.contenido_markdown, autor_o_fuente = EXCLUDED.autor_o_fuente, pagina_referencia = EXCLUDED.pagina_referencia;`
        );
      });
      lines.push('');
    }

    if (questions.length > 0) {
      lines.push('-- 5. PREGUNTAS CORREGIDAS (public.preguntas_banco_canonico)');
      questions.forEach(q => {
        const instVal =
          q.institutionId && q.institutionId !== 'general'
            ? `'${escapeSql(q.institutionId)}'`
            : 'NULL';
        const isPrimary = q.isMainQuestion ?? true ? 'true' : 'false';
        const varNum = Math.min(10, Math.max(1, Number(q.variantNumber) || 1));
        const estado = q.status || 'REVISION';
        const uso = q.pedagogicalUse || 'EXAMEN_OFICIAL';

        lines.push(
          `INSERT INTO public.preguntas_banco_canonico (` +
            `id, materia_id, tema_id, subtema_id, lectura_id, familia_concepto_id, es_pregunta_principal, variante_num, ` +
            `institucion_origen_id, gestion_examen_origen, fuente_bibliografica, pagina_referencia, cita_norma_legal, ` +
            `dificultad, tiempo_estimado_segundos, pregunta_latex, imagen_url, analisis_trampa, solucion_paso_a_paso, ` +
            `tip_examen, analogia_mashal, regla_de_oro, pista_salvavidas, estado, uso_pedagogico, examen_admision_id, nombre_revisor, notas_auditoria` +
            `) VALUES (` +
            `'${escapeSql(q.id)}', '${escapeSql(subject.id)}', ${sqlNullableText(q.topicId)}, ${sqlNullableText(q.subtopicId)}, ` +
            `${sqlNullableText(q.readingId)}, ${sqlNullableText(q.conceptFamilyId)}, ${isPrimary}, ${varNum}, ` +
            `${instVal}, ${sqlNullableText(q.examSessionOrigin)}, ${sqlNullableText(q.bibliographicSource)}, ${sqlNullableText(q.pageReference)}, ${sqlNullableText(q.legalCitation)}, ` +
            `${q.difficultyLevel || 3}, ${q.estimatedSeconds || 90}, '${escapeSql(q.questionLatex)}', ${sqlNullableText(q.diagramImageUrl)}, ` +
            `${sqlNullableText(q.trapAnalysis)}, ${sqlNullableText(q.stepByStepSolution)}, ${sqlNullableText(q.examTip)}, ` +
            `${sqlNullableText(q.mashalAnalogy)}, ${sqlNullableText(q.goldenRule)}, ${sqlNullableText(q.lifelineHint)}, ` +
            `'${escapeSql(estado)}', '${escapeSql(uso)}', ${sqlNullableText(q.examId)}, ${sqlNullableText(q.reviewedBy || reviewerName)}, ${sqlNullableText(q.auditNotes)}` +
            `) ON CONFLICT (id) DO UPDATE SET ` +
            `tema_id = EXCLUDED.tema_id, subtema_id = EXCLUDED.subtema_id, lectura_id = EXCLUDED.lectura_id, ` +
            `familia_concepto_id = EXCLUDED.familia_concepto_id, es_pregunta_principal = EXCLUDED.es_pregunta_principal, variante_num = EXCLUDED.variante_num, ` +
            `pagina_referencia = EXCLUDED.pagina_referencia, cita_norma_legal = EXCLUDED.cita_norma_legal, fuente_bibliografica = EXCLUDED.fuente_bibliografica, ` +
            `dificultad = EXCLUDED.dificultad, tiempo_estimado_segundos = EXCLUDED.tiempo_estimado_segundos, pregunta_latex = EXCLUDED.pregunta_latex, ` +
            `imagen_url = EXCLUDED.imagen_url, analisis_trampa = EXCLUDED.analisis_trampa, solucion_paso_a_paso = EXCLUDED.solucion_paso_a_paso, ` +
            `tip_examen = EXCLUDED.tip_examen, analogia_mashal = EXCLUDED.analogia_mashal, regla_de_oro = EXCLUDED.regla_de_oro, ` +
            `pista_salvavidas = EXCLUDED.pista_salvavidas, estado = EXCLUDED.estado, uso_pedagogico = EXCLUDED.uso_pedagogico, ` +
            `examen_admision_id = EXCLUDED.examen_admision_id, nombre_revisor = EXCLUDED.nombre_revisor, notas_auditoria = EXCLUDED.notas_auditoria;`
        );
      });
      lines.push('');

      lines.push('-- 6. OPCIONES CORREGIDAS (public.opciones_pregunta)');
      questions.forEach(q => {
        (q.options || []).forEach(opt => {
          totalOptions += 1;
          lines.push(
            `INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta, tipo_trampa_cognitiva, explicacion_latex) VALUES (` +
              `'${escapeSql(opt.id)}', '${escapeSql(q.id)}', '${escapeSql(opt.label)}', '${escapeSql(opt.textLatex)}', ` +
              `${opt.isCorrect ? 'true' : 'false'}, ${sqlNullableText(opt.cognitiveTrapType)}, ${sqlNullableText(opt.explanationLatex)}` +
              `) ON CONFLICT (id) DO UPDATE SET letra = EXCLUDED.letra, texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta, tipo_trampa_cognitiva = EXCLUDED.tipo_trampa_cognitiva, explicacion_latex = EXCLUDED.explicacion_latex;`
          );
        });
      });
      lines.push('');
    }

    if (socraticChallenges.length > 0) {
      lines.push('-- 7. RETOS SOCRÁTICOS MASHAL Y GEMELOS (public.catalogo_retos_socraticos)');
      // Ordenar principales primero para respetar la FK autoreferencial reto_padre_id
      const orderedChallenges = [...socraticChallenges].sort((a: any, b: any) => {
        const aPrim = a.es_reto_principal ? 0 : 1;
        const bPrim = b.es_reto_principal ? 0 : 1;
        if (aPrim !== bPrim) return aPrim - bPrim;
        return (Number(a.orden_en_familia) || 1) - (Number(b.orden_en_familia) || 1);
      });
      orderedChallenges.forEach((r: any) => {
        lines.push(
          `INSERT INTO public.catalogo_retos_socraticos (` +
            `id, materia_id, tema_id, subtema_id, familia_concepto_id, reto_padre_id, es_reto_principal, orden_en_familia, ` +
            `titulo, enunciado_problema, opciones, opcion_correcta, trampa_tipica, solucion_paso_a_paso, tip_examen, regla_de_oro, analogia_mashal, dificultad` +
            `) VALUES (` +
            `'${escapeSql(r.id)}', '${escapeSql(r.materia_id || subject.id)}', ${sqlNullableText(r.tema_id)}, ${sqlNullableText(r.subtema_id)}, ` +
            `${sqlNullableText(r.familia_concepto_id)}, ${sqlNullableText(r.reto_padre_id)}, ${r.es_reto_principal ? 'true' : 'false'}, ${Number(r.orden_en_familia) || 1}, ` +
            `'${escapeSql(r.titulo || 'Reto Socrático')}', '${escapeSql(r.enunciado_problema || '')}', ${sqlJsonb(r.opciones, '[]')}, '${escapeSql(r.opcion_correcta || 'A')}', ` +
            `${sqlNullableText(r.trampa_tipica)}, ${sqlNullableText(r.solucion_paso_a_paso)}, ${sqlNullableText(r.tip_examen)}, ${sqlNullableText(r.regla_de_oro)}, ${sqlNullableText(r.analogia_mashal)}, ` +
            `'${escapeSql(r.dificultad || 'INTERMEDIO')}'` +
            `) ON CONFLICT (id) DO UPDATE SET titulo = EXCLUDED.titulo, enunciado_problema = EXCLUDED.enunciado_problema, opciones = EXCLUDED.opciones, opcion_correcta = EXCLUDED.opcion_correcta, solucion_paso_a_paso = EXCLUDED.solucion_paso_a_paso, tip_examen = EXCLUDED.tip_examen, regla_de_oro = EXCLUDED.regla_de_oro, analogia_mashal = EXCLUDED.analogia_mashal, dificultad = EXCLUDED.dificultad;`
        );
      });
      lines.push('');
    }

    if (tutorFaqs.length > 0) {
      lines.push('-- 8. CONSULTAS FRECUENTES TUTOR IA "ISA" (public.consultas_frecuentes_tutor)');
      tutorFaqs.forEach((f: any) => {
        lines.push(
          `INSERT INTO public.consultas_frecuentes_tutor (` +
            `id, institucion_id, examen_admision_id, carrera_id, materia_id, tema_id, subtema_id, pregunta_id, familia_concepto_id, opcion_trampa_letra, ` +
            `pregunta_frecuente, palabras_clave, pista_socratica_sin_spoiler, pasos_guia_socratica, respuesta_isa_markdown, analogia_didactica, tip_oro_examen, categoria, orden` +
            `) VALUES (` +
            `'${escapeSql(f.id)}', ${sqlNullableText(f.institucion_id)}, ${sqlNullableText(f.examen_admision_id)}, ${sqlNullableText(f.carrera_id)}, ` +
            `'${escapeSql(f.materia_id || subject.id)}', ${sqlNullableText(f.tema_id)}, ${sqlNullableText(f.subtema_id)}, ${sqlNullableText(f.pregunta_id)}, ` +
            `${sqlNullableText(f.familia_concepto_id)}, ${sqlNullableText(f.opcion_trampa_letra)}, '${escapeSql(f.pregunta_frecuente || '')}', ${sqlTextArray(f.palabras_clave)}, ` +
            `${sqlNullableText(f.pista_socratica_sin_spoiler)}, ${sqlJsonb(f.pasos_guia_socratica, '[]')}, ${sqlNullableText(f.respuesta_isa_markdown)}, ` +
            `${sqlNullableText(f.analogia_didactica)}, ${sqlNullableText(f.tip_oro_examen)}, '${escapeSql(f.categoria || 'ACADEMICA')}', ${Number(f.orden) || 1}` +
            `) ON CONFLICT (id) DO UPDATE SET pregunta_frecuente = EXCLUDED.pregunta_frecuente, palabras_clave = EXCLUDED.palabras_clave, pista_socratica_sin_spoiler = EXCLUDED.pista_socratica_sin_spoiler, pasos_guia_socratica = EXCLUDED.pasos_guia_socratica, respuesta_isa_markdown = EXCLUDED.respuesta_isa_markdown, analogia_didactica = EXCLUDED.analogia_didactica, tip_oro_examen = EXCLUDED.tip_oro_examen;`
        );
      });
      lines.push('');
    }

    lines.push('COMMIT;');

    return {
      filename,
      sql: lines.join('\n'),
      counts: {
        topics: subjectTopics.length,
        subtopics: subjectSubtopics.length,
        books: books.length,
        readings: subjectReadings.length,
        questions: questions.length,
        options: totalOptions,
        challenges: socraticChallenges.length,
        tutorFaqs: tutorFaqs.length
      }
    };
  },

  downloadSqlFile(filename: string, sqlContent: string): void {
    if (typeof window === 'undefined') return;
    const blob = new Blob([sqlContent], { type: 'text/sql;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
};
