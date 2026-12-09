import { SubjectRecord, SubtopicRecord, TopicRecord } from '../../types/adminSchema';
import { QuestionCanonical } from '../../types/questions';
import { ReadingBaseRecord } from './questionReviewService';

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
}

export const SubjectSqlBackupExporter = {
  /**
   * Genera un script SQL PostgreSQL (Supabase) 100% idempotente (BEGIN ... ON CONFLICT DO UPDATE ... COMMIT)
   * con el estado ACTUAL y CORREGIDO de una materia: materia, temas, subtemas, lecturas base,
   * preguntas canónicas (con dificultad, tip_examen, Mashal, uso_pedagogico, estado) y opciones.
   */
  buildCorrectedSubjectSql(params: SubjectSqlBackupParams): {
    readonly filename: string;
    readonly sql: string;
    readonly counts: {
      readonly topics: number;
      readonly subtopics: number;
      readonly readings: number;
      readonly questions: number;
      readonly options: number;
    };
  } {
    const { subject, topics, subtopics, readings, questions, reviewerName } = params;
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
      `-- Resumen: ${subjectTopics.length} temas · ${subjectSubtopics.length} subtemas · ${subjectReadings.length} lecturas · ${questions.length} preguntas`,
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

    lines.push('COMMIT;');

    return {
      filename,
      sql: lines.join('\n'),
      counts: {
        topics: subjectTopics.length,
        subtopics: subjectSubtopics.length,
        readings: subjectReadings.length,
        questions: questions.length,
        options: totalOptions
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
