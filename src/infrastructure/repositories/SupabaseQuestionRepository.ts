import { IQuestionRepository } from '../../domain/repositories/IQuestionRepository';
import { QuestionCanonical, QuestionFilterCriteria } from '../../types/questions';
import { supabaseWrapper } from '../supabase/supabaseClient';
import { GOLDEN_SEED_QUESTIONS, loadFullQuestionBank } from '../../data/seedQuestions';
import { resolveRealReadingContent } from '../../data/esfmReadingPassages';

/**
 * Repositorio de preguntas híbrido con tolerancia a fallos (Esquema Selah v5.0.0 Español).
 * Si Supabase está conectado, consulta `preguntas_banco_canonico` y `opciones_pregunta`.
 * Si no hay conexión o se trabaja offline, carga diferidamente el banco canónico local (1,318+ reactivos).
 */
export class SupabaseQuestionRepository implements IQuestionRepository {
  private inMemoryQuestions: QuestionCanonical[] = [...GOLDEN_SEED_QUESTIONS];
  private isFullBankLoaded = false;

  private async ensureLocalBankLoaded(): Promise<void> {
    if (!this.isFullBankLoaded) {
      const fullBank = await loadFullQuestionBank();
      this.inMemoryQuestions = [...fullBank];
      this.isFullBankLoaded = true;
    }
  }

  public async getById(id: string): Promise<QuestionCanonical | null> {
    if (supabaseWrapper.hasActiveConnection()) {
      const client = supabaseWrapper.getClient();
      if (client) {
        const { data, error } = await client
          .from('preguntas_banco_canonico')
          .select('*, opciones_pregunta(*), materias(nombre), temas_materia(nombre), lecturas_base(id, titulo, contenido_markdown, autor_o_fuente, pagina_referencia)')
          .eq('id', id)
          .single();

        if (!error && data) {
          return this.mapSupabaseRowToDomain(data);
        }
      }
    }

    await this.ensureLocalBankLoaded();
    const localMatch = this.inMemoryQuestions.find(q => q.id === id);
    return localMatch || null;
  }

  public async query(criteria: QuestionFilterCriteria): Promise<ReadonlyArray<QuestionCanonical>> {
    if (supabaseWrapper.hasActiveConnection()) {
      const client = supabaseWrapper.getClient();
      if (client) {
        let builder = client
          .from('preguntas_banco_canonico')
          .select('*, opciones_pregunta(*), materias(nombre), temas_materia(nombre), lecturas_base(id, titulo, contenido_markdown, autor_o_fuente, pagina_referencia)')
          .eq('activo', true);

        if (criteria.institutionId) {
          builder = builder.eq('institucion_origen_id', criteria.institutionId);
        }
        if (criteria.subjectCode) {
          builder = builder.eq('materia_id', criteria.subjectCode);
        }
        if (criteria.difficultyLevel) {
          builder = builder.eq('dificultad', criteria.difficultyLevel);
        }
        if (criteria.limit) {
          builder = builder.limit(criteria.limit);
        }

        const { data, error } = await builder;
        if (!error && data && data.length > 0) {
          return data.map(row => this.mapSupabaseRowToDomain(row));
        }
      }
    }

    await this.ensureLocalBankLoaded();
    return this.inMemoryQuestions.filter(q => {
      if (criteria.institutionId && q.institutionId !== criteria.institutionId) {
        return false;
      }
      if (criteria.careerId && q.careerId !== criteria.careerId) {
        return false;
      }
      if (criteria.subjectCode && q.subjectCode !== criteria.subjectCode) {
        return false;
      }
      if (criteria.difficultyLevel && q.difficultyLevel !== criteria.difficultyLevel) {
        return false;
      }
      return true;
    }).slice(0, criteria.limit || 50);
  }

  public async save(question: QuestionCanonical): Promise<void> {
    if (supabaseWrapper.hasActiveConnection()) {
      const client = supabaseWrapper.getClient();
      if (client) {
        await client.from('preguntas_banco_canonico').upsert({
          id: question.id,
          materia_id: question.subjectCode,
          institucion_origen_id: question.institutionId,
          dificultad: question.difficultyLevel,
          tiempo_estimado_segundos: question.estimatedSeconds,
          pregunta_latex: question.questionLatex,
          analisis_trampa: question.trapAnalysis,
          estado: 'APROBADA',
          activo: true
        });

        for (const opt of question.options) {
          await client.from('opciones_pregunta').upsert({
            id: opt.id,
            pregunta_id: question.id,
            letra: opt.label,
            texto_latex: opt.textLatex,
            es_correcta: opt.isCorrect,
            explicacion_latex: opt.explanationLatex
          });
        }
      }
    }

    const index = this.inMemoryQuestions.findIndex(q => q.id === question.id);
    if (index >= 0) {
      this.inMemoryQuestions[index] = question;
    } else {
      this.inMemoryQuestions.push(question);
    }
  }

  public async saveBatch(questions: ReadonlyArray<QuestionCanonical>): Promise<void> {
    for (const q of questions) {
      await this.save(q);
    }
  }

  private mapSupabaseRowToDomain(row: any): QuestionCanonical {
    const dif = Number(row.dificultad);
    const validDif: 1 | 2 | 3 | 4 | 5 =
      dif >= 1 && dif <= 5 ? (dif as 1 | 2 | 3 | 4 | 5) : 3;

    const lecturaRaw = Array.isArray(row.lecturas_base) ? row.lecturas_base[0] : row.lecturas_base;
    const readingTitle = lecturaRaw?.titulo ? String(lecturaRaw.titulo) : undefined;
    const readingContentMarkdown = lecturaRaw
      ? resolveRealReadingContent(readingTitle || '', lecturaRaw.contenido_markdown)
      : undefined;

    return {
      id: row.id,
      institutionId: row.institucion_origen_id || 'selah-bolivia',
      subjectCode: row.materia_id,
      subjectName: row.materias?.nombre || row.materia_id,
      topic: row.temas_materia?.nombre || 'Tema General',
      difficultyLevel: validDif,
      estimatedSeconds: row.tiempo_estimado_segundos || 90,
      questionLatex: row.pregunta_latex,
      trapAnalysis: row.analisis_trampa || undefined,
      readingId: row.lectura_id || lecturaRaw?.id || undefined,
      readingTitle,
      readingContentMarkdown: readingContentMarkdown || undefined,
      readingSource: lecturaRaw?.autor_o_fuente || undefined,
      readingPage: lecturaRaw?.pagina_referencia || undefined,
      options: (row.opciones_pregunta || []).map((opt: any) => ({
        id: opt.id,
        label: opt.letra,
        textLatex: opt.texto_latex,
        isCorrect: Boolean(opt.es_correcta),
        explanationLatex: opt.explicacion_latex || undefined
      }))
    };
  }
}

export const defaultQuestionRepository = new SupabaseQuestionRepository();
