import { CareerAdmissionTarget } from '../../types/admissions';
import { DrillQuestion, EXTENDED_QUESTION_BANK } from '../../data/extendedQuestionBank';
import { ESFM_OFFICIAL_QUESTIONS } from '../../data/esfmData';
import { resolveRealReadingContent } from '../../data/esfmReadingPassages';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { AdaptiveQuestionEngineService } from './adaptiveQuestionEngineService';

function shuffleArray<T>(items: ReadonlyArray<T>): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export interface ExamPackage {
  readonly title: string;
  readonly mode: 'DIAGNOSTICO_CORTO' | 'REFORZAMIENTO' | 'OFICIAL_COMPLETO';
  readonly questions: ReadonlyArray<DrillQuestion>;
  readonly durationMinutes: number;
  readonly subjectMeta: ReadonlyArray<{
    readonly subjectId: string;
    readonly subjectName: string;
    readonly weightPercentage: number;
    readonly questionCount: number;
  }>;
}

let cachedCanonicalDrills: ReadonlyArray<DrillQuestion> | null = null;

export class QuestionBankService {
  private static getESFMAdaptedQuestions(): ReadonlyArray<DrillQuestion> {
    return ESFM_OFFICIAL_QUESTIONS.map(q => {
      let diff: 'BASICO' | 'INTERMEDIO' | 'AVANZADO' = 'INTERMEDIO';
      if (q.id.includes('001')) diff = 'BASICO';
      if (q.id.includes('003') || q.id.includes('004')) diff = 'AVANZADO';

      return {
        id: q.id,
        subjectId: q.area,
        subjectName: q.areaTitle,
        difficulty: diff,
        topic: q.areaTitle,
        questionText: q.enunciado,
        options: q.opciones.map(opt => ({
          id: opt.id as 'A' | 'B' | 'C' | 'D',
          text: opt.texto
        })),
        correctOptionId: q.correcta as 'A' | 'B' | 'C' | 'D',
        justification: q.justificacion,
        trapExplanation: q.trampaTipica,
        officialReference: q.fuenteOficial
      };
    });
  }

  /**
   * Adapta el Banco Canónico Oficial (1.318 reactivos: Historia, Geografía, Cívica,
   * Matemática, Física, Química, Biología, Lenguaje) para que ninguna carrera universitaria,
   * policial o militar mezcle preguntas de la Normal (ESFM).
   */
  private static isCanonicalLoading = false;

  private static getCanonicalAdaptedQuestions(): ReadonlyArray<DrillQuestion> {
    if (cachedCanonicalDrills) return cachedCanonicalDrills;

    if (!this.isCanonicalLoading && !supabaseWrapper.hasActiveConnection()) {
      this.isCanonicalLoading = true;
      import('../../data/bancoPreguntasMaterias')
        .then(({ CANONICAL_QUESTIONS_BANK }) => {
          cachedCanonicalDrills = CANONICAL_QUESTIONS_BANK.slice(0, 500).map(q => {
            const validLetters: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
            const mappedOpts = q.options.slice(0, 4).map((opt, idx) => ({
              id: validLetters[idx] || 'A',
              text: opt.textLatex
            }));
            const correctIdx = q.options.slice(0, 4).findIndex(o => o.isCorrect);
            const correctLetter = validLetters[correctIdx >= 0 ? correctIdx : 0];
            const correctOpt = q.options[correctIdx >= 0 ? correctIdx : 0];

            return {
              id: q.id,
              subjectId: q.subjectCode,
              subjectName: q.subjectName,
              difficulty:
                q.difficultyLevel <= 2
                  ? 'BASICO'
                  : q.difficultyLevel >= 4
                  ? 'AVANZADO'
                  : 'INTERMEDIO',
              topic: q.topic || q.subjectName,
              questionText: q.questionLatex,
              options: mappedOpts,
              correctOptionId: correctLetter,
              justification:
                q.stepByStepSolution ||
                correctOpt?.explanationLatex ||
                q.goldenRule ||
                'Resolución verificada en el banco oficial de admisión.',
              trapExplanation:
                q.trapAnalysis ||
                'Descarta distractores con fechas cruzadas, unidades sin convertir o afirmaciones extremas.',
              officialReference: q.bibliographicSource || q.institutionId.toUpperCase(),
              readingId: q.readingId,
              readingTitle: q.readingTitle,
              readingContent:
                q.readingTitle || q.readingContentMarkdown
                  ? resolveRealReadingContent(q.readingTitle || '', q.readingContentMarkdown)
                  : undefined,
              readingSource: q.readingSource,
              readingPage: q.readingPage
            };
          });
        })
        .catch(() => {
          // ignore lazy fallback failure
        });
    }

    return [];
  }

  /**
   * Mapea cualquier subjectId de Supabase o catálogo local a una familia limpia de asignatura.
   * IMPORTANTE: 'ley070' queda reservado EXCLUSIVAMENTE para ESFM (Normales).
   */
  public static mapSubjectId(subId: string, subName: string = ''): string {
    const s = `${subId} ${subName}`.toLowerCase();
    if (s.includes('esfm') || s.includes('ley070') || s.includes('070') || s.includes('socioemocional')) {
      if (s.includes('lect') || s.includes('verb')) return 'verbal';
      if (s.includes('log') || s.includes('mat')) return 'logico';
      return 'ley070';
    }
    if (s.includes('his') || s.includes('historia')) return 'his_bol';
    if (s.includes('geo') || s.includes('geograf')) return 'geo';
    if (s.includes('civ') || s.includes('constituc') || s.includes('derecho')) return 'civ';
    if (s.includes('bio') || s.includes('salud') || s.includes('anat') || s.includes('morfo')) return 'bio';
    if (s.includes('qui')) return 'qui';
    if (s.includes('fis')) return 'fis';
    if (s.includes('mat') || s.includes('log') || s.includes('arit') || s.includes('alg') || s.includes('geom') || s.includes('calc') || s.includes('eco')) return 'logico';
    if (s.includes('verb') || s.includes('leng') || s.includes('lect') || s.includes('lit') || s.includes('comun')) return 'verbal';
    return 'his_bol';
  }

  /**
   * Obtiene el universo de preguntas excluyendo preguntas exclusivas ESFM si la carrera NO es ESFM
   */
  public static getAllQuestions(includeEsfm = true): ReadonlyArray<DrillQuestion> {
    const canonical = this.getCanonicalAdaptedQuestions();
    if (!includeEsfm) {
      return [...EXTENDED_QUESTION_BANK.filter(q => this.mapSubjectId(q.subjectId) !== 'ley070'), ...canonical];
    }
    return [...EXTENDED_QUESTION_BANK, ...canonical, ...this.getESFMAdaptedQuestions()];
  }

  public static getQuestionsForSubject(
    subjectId: string,
    subjectName: string = '',
    isEsfmCareer = false
  ): ReadonlyArray<DrillQuestion> {
    const targetKey = this.mapSubjectId(subjectId, subjectName);
    const universe = this.getAllQuestions(isEsfmCareer || targetKey === 'ley070');
    const exact = universe.filter(q => this.mapSubjectId(q.subjectId, q.subjectName) === targetKey);
    if (exact.length > 0) return exact;

    // Respaldo secundario para humanidades (Historia / Cívica / Geografía comparten tronco social, nunca Ley 070)
    if (targetKey === 'geo' || targetKey === 'civ') {
      const humanities = universe.filter(q => this.mapSubjectId(q.subjectId, q.subjectName) === 'his_bol');
      if (humanities.length > 0) return humanities;
    }
    return universe;
  }

  public static getDiagnosticBreakdown(career: CareerAdmissionTarget): {
    readonly totalDiagnosticQuestions: number;
    readonly totalOfficialQuestions: number;
    readonly diagnosticDurationMinutes: number;
    readonly subjects: ReadonlyArray<{
      readonly subjectId: string;
      readonly subjectName: string;
      readonly weightPercentage: number;
      readonly officialQuestionCount: number;
      readonly diagnosticQuestionCount: number;
    }>;
  } {
    const subjects = career.subjectWeights.map(sub => {
      const officialCount = sub.defaultQuestionCount > 0 ? sub.defaultQuestionCount : sub.weightPercentage;
      const diagnosticCount = Math.max(1, Math.round(officialCount * 0.2));
      return {
        subjectId: sub.subjectId,
        subjectName: sub.name,
        weightPercentage: sub.weightPercentage,
        officialQuestionCount: officialCount,
        diagnosticQuestionCount: diagnosticCount
      };
    });

    const totalOfficialQuestions = subjects.reduce((acc, s) => acc + s.officialQuestionCount, 0);
    const totalDiagnosticQuestions = subjects.reduce((acc, s) => acc + s.diagnosticQuestionCount, 0);
    const diagnosticDurationMinutes = Math.max(
      10,
      Math.round((career.typicalExamDurationMinutes || 90) * 0.2)
    );

    return {
      totalDiagnosticQuestions,
      totalOfficialQuestions,
      diagnosticDurationMinutes,
      subjects
    };
  }

  /**
   * Consulta preguntas activas desde Supabase (`preguntas_banco_canonico` + `opciones_pregunta`)
   * para una materia específica, devolviéndolas adaptadas a `DrillQuestion`.
   */
  private static async fetchDbQuestionsForSubject(
    subjectId: string,
    subjectName: string,
    limit: number = 80,
    options?: { readonly onlyOfficialExam?: boolean }
  ): Promise<ReadonlyArray<DrillQuestion>> {
    if (!supabaseWrapper.hasActiveConnection()) return [];
    const client = supabaseWrapper.getClient();
    if (!client) return [];

    const mappedKey = this.mapSubjectId(subjectId, subjectName);
    const candidateIds = Array.from(new Set([subjectId, mappedKey].filter(Boolean)));

    try {
      const runQuery = async (includeUsageColumn: boolean) => {
        const selectCols: string = includeUsageColumn
          ? 'id, materia_id, lectura_id, dificultad, uso_pedagogico, pregunta_latex, imagen_url, solucion_paso_a_paso, analisis_trampa, regla_de_oro, fuente_bibliografica, opciones_pregunta(letra, texto_latex, es_correcta, explicacion_latex), materias(nombre), temas_materia(nombre), subtemas_materia(nombre), lecturas_base(id, titulo, contenido_markdown, autor_o_fuente, pagina_referencia)'
          : 'id, materia_id, lectura_id, dificultad, pregunta_latex, imagen_url, solucion_paso_a_paso, analisis_trampa, regla_de_oro, fuente_bibliografica, opciones_pregunta(letra, texto_latex, es_correcta, explicacion_latex), materias(nombre), temas_materia(nombre), subtemas_materia(nombre), lecturas_base(id, titulo, contenido_markdown, autor_o_fuente, pagina_referencia)';

        let query = client
          .from('preguntas_banco_canonico')
          .select(selectCols)
          .eq('activo', true)
          .eq('estado', 'APROBADA')
          .in('materia_id', candidateIds);

        if (includeUsageColumn && options?.onlyOfficialExam) {
          query = query.eq('uso_pedagogico', 'EXAMEN_OFICIAL');
        }

        return query.limit(limit);
      };

      let { data, error } = await runQuery(true);
      if (error && String(error.code) === '42703') {
        const fallback = await runQuery(false);
        data = fallback.data;
        error = fallback.error;
      }

      if (error || !data || data.length === 0) return [];

      const validLetters: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
      const adapted: DrillQuestion[] = [];

      for (const row of data as any[]) {
        const rawOpts = Array.isArray(row.opciones_pregunta) ? row.opciones_pregunta : [];
        if (rawOpts.length < 2) continue;

        const sortedOpts = [...rawOpts]
          .sort((a, b) => String(a.letra || '').localeCompare(String(b.letra || '')))
          .slice(0, 4);

        const mappedOpts = sortedOpts.map((opt, idx) => ({
          id: validLetters[idx] || 'A',
          text: String(opt.texto_latex || '')
        }));

        const correctIdx = sortedOpts.findIndex(o => Boolean(o.es_correcta));
        const correctLetter = validLetters[correctIdx >= 0 ? correctIdx : 0];
        const correctOpt = sortedOpts[correctIdx >= 0 ? correctIdx : 0];
        const difNum = Number(row.dificultad) || 3;
        const pedUse: 'NIVELACION' | 'EXAMEN_OFICIAL' | 'AMBOS' =
          row.uso_pedagogico === 'NIVELACION' || row.uso_pedagogico === 'AMBOS'
            ? row.uso_pedagogico
            : 'EXAMEN_OFICIAL';

        const lecturaRaw = Array.isArray(row.lecturas_base) ? row.lecturas_base[0] : row.lecturas_base;
        const readingTitle = lecturaRaw?.titulo ? String(lecturaRaw.titulo) : undefined;
        const resolvedReadingContent = lecturaRaw
          ? resolveRealReadingContent(readingTitle || '', lecturaRaw.contenido_markdown)
          : undefined;

        adapted.push({
          id: String(row.id),
          subjectId,
          subjectName: subjectName || row.materias?.nombre || String(row.materia_id),
          difficulty: difNum <= 2 ? 'BASICO' : difNum >= 4 ? 'AVANZADO' : 'INTERMEDIO',
          difficultyNumeric: difNum,
          pedagogicalUse: pedUse,
          topic: row.temas_materia?.nombre || subjectName || 'Tema Oficial',
          subtopic: row.subtemas_materia?.nombre || undefined,
          questionText: String(row.pregunta_latex || ''),
          diagramImageUrl: row.imagen_url ? String(row.imagen_url) : undefined,
          options: mappedOpts,
          correctOptionId: correctLetter,
          justification:
            row.solucion_paso_a_paso ||
            correctOpt?.explicacion_latex ||
            row.regla_de_oro ||
            'Resolución verificada en el banco oficial de Supabase.',
          trapExplanation:
            row.analisis_trampa ||
            'Verifica bien las palabras clave y descarta distractores con afirmaciones extremas.',
          officialReference: row.fuente_bibliografica || 'BANCO OFICIAL SELAH (BD)',
          readingId: row.lectura_id ? String(row.lectura_id) : lecturaRaw?.id ? String(lecturaRaw.id) : undefined,
          readingTitle,
          readingContent: resolvedReadingContent || undefined,
          readingSource: lecturaRaw?.autor_o_fuente ? String(lecturaRaw.autor_o_fuente) : undefined,
          readingPage: lecturaRaw?.pagina_referencia ? String(lecturaRaw.pagina_referencia) : undefined
        });
      }

      return adapted;
    } catch {
      return [];
    }
  }

  /**
   * Genera el Primer Examen (Diagnóstico 20% Oficial) seleccionando preguntas AL AZAR por materia.
   * Si Supabase está conectado, usa EXCLUSIVAMENTE las preguntas de la Base de Datos (sin mezclar bancos locales).
   */
  public static async generateInitialDiagnosticFromDb(
    career: CareerAdmissionTarget,
    attemptNumber: number = 1
  ): Promise<ExamPackage> {
    const isConnected = supabaseWrapper.hasActiveConnection();
    const isEsfmCareer = career.id.startsWith('esfm') || career.id.startsWith('ua-');
    const breakdown = this.getDiagnosticBreakdown(career);
    const safeAttempt = Math.max(1, Math.min(3, attemptNumber));

    const selected: DrillQuestion[] = [];
    const subjectMeta: Array<{
      subjectId: string;
      subjectName: string;
      weightPercentage: number;
      questionCount: number;
    }> = [];

    const dbPools = isConnected
      ? await Promise.all(
          breakdown.subjects.map(sub =>
            this.fetchDbQuestionsForSubject(sub.subjectId, sub.subjectName, 120)
          )
        )
      : [];

    breakdown.subjects.forEach((sub, subIdx) => {
      const targetCount = sub.diagnosticQuestionCount;
      let pool: DrillQuestion[];

      if (isConnected) {
        // MODO BASE DE DATOS ESTRICTO: solo preguntas reales de Supabase
        pool = shuffleArray(dbPools[subIdx] || []);
      } else {
        // Modo offline sin Supabase configurado
        pool = shuffleArray(
          this.getQuestionsForSubject(sub.subjectId, sub.subjectName, isEsfmCareer)
        );
      }

      if (pool.length === 0) {
        subjectMeta.push({
          subjectId: sub.subjectId,
          subjectName: sub.subjectName,
          weightPercentage: sub.weightPercentage,
          questionCount: 0
        });
        return;
      }

      const actualCount = isConnected ? Math.min(targetCount, pool.length) : targetCount;
      const taken: DrillQuestion[] = [];
      for (let i = 0; i < actualCount; i++) {
        const sourceQ = pool[i % pool.length];
        taken.push({
          ...sourceQ,
          id: `${sourceQ.id}-diag20-a${safeAttempt}-${sub.subjectId}-${i}`,
          subjectId: sub.subjectId,
          subjectName: sub.subjectName
        });
      }

      selected.push(...taken);
      subjectMeta.push({
        subjectId: sub.subjectId,
        subjectName: sub.subjectName,
        weightPercentage: sub.weightPercentage,
        questionCount: taken.length
      });
    });

    return {
      title: `Examen Diagnóstico (Intento ${safeAttempt} de 3 • Aleatorio por Materia${isConnected ? ' • BD' : ''}) — ${career.careerName}`,
      mode: 'DIAGNOSTICO_CORTO',
      questions: selected,
      durationMinutes: breakdown.diagnosticDurationMinutes,
      subjectMeta
    };
  }

  public static generateInitialDiagnostic(
    career: CareerAdmissionTarget,
    attemptNumber: number = 1
  ): ExamPackage {
    const isEsfmCareer = career.id.startsWith('esfm') || career.id.startsWith('ua-');
    const breakdown = this.getDiagnosticBreakdown(career);
    const selected: DrillQuestion[] = [];
    const subjectMeta: Array<{
      subjectId: string;
      subjectName: string;
      weightPercentage: number;
      questionCount: number;
    }> = [];

    const safeAttempt = Math.max(1, Math.min(3, attemptNumber));

    breakdown.subjects.forEach((sub) => {
      const targetCount = sub.diagnosticQuestionCount;
      const randomPool = shuffleArray(
        this.getQuestionsForSubject(sub.subjectId, sub.subjectName, isEsfmCareer)
      );

      const taken: DrillQuestion[] = [];
      for (let i = 0; i < targetCount; i++) {
        const sourceQ = randomPool[i % Math.max(1, randomPool.length)];
        taken.push({
          ...sourceQ,
          id: `${sourceQ.id}-diag20-a${safeAttempt}-${sub.subjectId}-${i}`,
          subjectId: sub.subjectId,
          subjectName: sub.subjectName
        });
      }

      selected.push(...taken);
      subjectMeta.push({
        subjectId: sub.subjectId,
        subjectName: sub.subjectName,
        weightPercentage: sub.weightPercentage,
        questionCount: targetCount
      });
    });

    return {
      title: `Examen Diagnóstico (Intento ${safeAttempt} de 3 • Aleatorio por Materia) — ${career.careerName}`,
      mode: 'DIAGNOSTICO_CORTO',
      questions: selected,
      durationMinutes: breakdown.diagnosticDurationMinutes,
      subjectMeta
    };
  }

  public static async generateReinforcementSprintFromDb(
    career: CareerAdmissionTarget,
    subjectId: string,
    _difficulty: 'BASICO' | 'INTERMEDIO' | 'AVANZADO',
    questionCount: number = 10
  ): Promise<ExamPackage> {
    const safeCount = Math.max(5, Math.min(20, questionCount));
    const isConnected = supabaseWrapper.hasActiveConnection();
    const isEsfmCareer = career.id.startsWith('esfm') || career.id.startsWith('ua-');
    const subTarget =
      career.subjectWeights.find(s => s.subjectId === subjectId) || career.subjectWeights[0];

    let combined: DrillQuestion[];
    if (isConnected) {
      // MODO BASE DE DATOS ESTRICTO: solo preguntas APROBADAS de Supabase (Nivelación -> Examen Oficial)
      await AdaptiveQuestionEngineService.hydrateFromSupabase(career.id, subjectId);
      combined = [...(await this.fetchDbQuestionsForSubject(subjectId, subTarget?.name || '', 160))];
    } else {
      combined = shuffleArray(
        this.getQuestionsForSubject(subjectId, subTarget?.name || '', isEsfmCareer)
      );
    }

    // Selección inteligente 60% fallados / 30% no vistos / 10% repaso + escalera 1->5 + anti-repetición
    const adaptiveCandidates = combined.map(q => ({
      ...q,
      difficultyNumeric:
        q.difficultyNumeric || (q.difficulty === 'BASICO' ? 2 : q.difficulty === 'AVANZADO' ? 4 : 3),
      pedagogicalUse:
        q.pedagogicalUse || (q.difficulty === 'BASICO' ? 'NIVELACION' : 'EXAMEN_OFICIAL')
    }));

    const selectedAdaptive = AdaptiveQuestionEngineService.selectAdaptiveQuestions(
      adaptiveCandidates,
      safeCount,
      career.id,
      subjectId
    );

    const questions: DrillQuestion[] = selectedAdaptive.map(source => ({
      ...source,
      subjectId: subTarget?.subjectId || subjectId,
      subjectName: subTarget?.name || source.subjectName
    }));

    const durationMinutes = Math.max(5, Math.ceil(Math.max(1, questions.length) * 1.5));
    return {
      title: `Micro-Simulacro de Velocidad: ${subTarget?.name || 'Materia'} (${questions.length} preg.)`,
      mode: 'REFORZAMIENTO',
      questions,
      durationMinutes,
      subjectMeta: [
        {
          subjectId: subTarget?.subjectId || subjectId,
          subjectName: subTarget?.name || 'Materia Específica',
          weightPercentage: subTarget?.weightPercentage || 25,
          questionCount: questions.length
        }
      ]
    };
  }

  public static generateReinforcementSprint(
    career: CareerAdmissionTarget,
    subjectId: string,
    difficulty: 'BASICO' | 'INTERMEDIO' | 'AVANZADO',
    questionCount: number = 10
  ): ExamPackage {
    const safeCount = Math.max(5, Math.min(20, questionCount));
    const isEsfmCareer = career.id.startsWith('esfm') || career.id.startsWith('ua-');
    const subTarget =
      career.subjectWeights.find(s => s.subjectId === subjectId) || career.subjectWeights[0];
    const subjectPool = shuffleArray(
      this.getQuestionsForSubject(subjectId, subTarget?.name || '', isEsfmCareer)
    );

    let matches = subjectPool.filter(q => q.difficulty === difficulty);
    if (matches.length < safeCount) {
      matches = [
        ...matches,
        ...subjectPool.filter(q => !matches.some(m => m.id === q.id))
      ];
    }

    const questions: DrillQuestion[] = [];
    for (let i = 0; i < safeCount; i++) {
      const source = matches[i % Math.max(1, matches.length)];
      questions.push({
        ...source,
        id: i < matches.length ? source.id : `${source.id}-var-${i}`,
        subjectId: subTarget?.subjectId || subjectId,
        subjectName: subTarget?.name || source.subjectName
      });
    }

    const durationMinutes = Math.ceil(safeCount * 1.5);
    return {
      title: `Micro-Simulacro de Velocidad: ${subTarget?.name || 'Materia'} (${safeCount} preg.)`,
      mode: 'REFORZAMIENTO',
      questions,
      durationMinutes,
      subjectMeta: [
        {
          subjectId: subTarget?.subjectId || subjectId,
          subjectName: subTarget?.name || 'Materia Específica',
          weightPercentage: subTarget?.weightPercentage || 25,
          questionCount: safeCount
        }
      ]
    };
  }
}
