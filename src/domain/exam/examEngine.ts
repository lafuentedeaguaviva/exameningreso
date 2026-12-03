import { CareerAdmissionTarget } from '../../types/admissions';
import { QuestionCanonical, ErrorDimension } from '../../types/questions';
import {
  ExamSessionState,
  ExamAnswerRecord,
  CompletedExamSummary,
  QuestionGradingResult,
  FatigueSegmentMetric
} from '../../types/exam';
import { GOLDEN_SEED_QUESTIONS } from '../../data/seedQuestions';
import { AdmissionGapCalculator } from '../services/admissionGapCalculator';
import { SubjectScoreInput } from '../../types/gap';
import { ErrorClassifier } from '../services/errorClassifier';
import { DetectedTrapEntry, TrapNotebookService } from '../services/trapNotebookService';
import { GapDiagnosticService } from '../services/gapDiagnosticService';
import { QuestionBankService } from '../services/questionBankService';
import { CANONICAL_QUESTIONS_BANK } from '../../data/bancoPreguntasMaterias';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { resolveRealReadingContent } from '../../data/esfmReadingPassages';

const LOCAL_STORAGE_KEY = 'SELAH_ACTIVE_EXAM_SESSION_V1';

export class ExamEngine {
  /**
   * Consulta preguntas oficiales directamente desde Supabase para las materias de la carrera,
   * mezcladas al azar por materia respetando la ponderación oficial.
   */
  public static async fetchOfficialQuestionsFromDb(
    career: CareerAdmissionTarget,
    maxTotalQuestions: number = 60
  ): Promise<ReadonlyArray<QuestionCanonical>> {
    if (!supabaseWrapper.hasActiveConnection()) return [];
    const client = supabaseWrapper.getClient();
    if (!client) return [];

    const subjectIds = Array.from(new Set(career.subjectWeights.map(s => s.subjectId).filter(Boolean)));
    if (subjectIds.length === 0) return [];

    const subjectMap = new Map(career.subjectWeights.map(s => [s.subjectId, s]));
    const validLetters = ['A', 'B', 'C', 'D'];

    try {
      // Resolver el examen_admision_id exacto de esta carrera para no mezclar preguntas de otros exámenes
      let resolvedExamId: string | null = null;
      const { data: careerRow } = await client
        .from('carreras_programas')
        .select('examen_admision_id')
        .eq('id', career.id)
        .maybeSingle();
      if (careerRow?.examen_admision_id) {
        resolvedExamId = String(careerRow.examen_admision_id);
      }

      const runOfficialQuery = async (strictExamFilters: boolean) => {
        const selectCols: string = strictExamFilters
          ? 'id, materia_id, lectura_id, dificultad, uso_pedagogico, examen_admision_id, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, solucion_paso_a_paso, tip_examen, analogia_mashal, regla_de_oro, fuente_bibliografica, opciones_pregunta(id, letra, texto_latex, es_correcta, explicacion_latex), materias(nombre), temas_materia(nombre), subtemas_materia(nombre), lecturas_base(id, titulo, contenido_markdown, autor_o_fuente, pagina_referencia)'
          : 'id, materia_id, lectura_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, solucion_paso_a_paso, tip_examen, analogia_mashal, regla_de_oro, fuente_bibliografica, opciones_pregunta(id, letra, texto_latex, es_correcta, explicacion_latex), materias(nombre), temas_materia(nombre), lecturas_base(id, titulo, contenido_markdown, autor_o_fuente, pagina_referencia)';

        let query = client
          .from('preguntas_banco_canonico')
          .select(selectCols)
          .eq('activo', true)
          .eq('estado', 'APROBADA')
          .in('materia_id', subjectIds);

        if (strictExamFilters) {
          query = query.eq('uso_pedagogico', 'EXAMEN_OFICIAL');
          if (resolvedExamId) {
            query = query.eq('examen_admision_id', resolvedExamId);
          }
        }

        return query.limit(300);
      };

      let { data, error } = await runOfficialQuery(true);
      if (error && String(error.code) === '42703') {
        const fallback = await runOfficialQuery(false);
        data = fallback.data;
        error = fallback.error;
      }

      if (error || !data || data.length === 0) return [];

      const bySubject = new Map<string, QuestionCanonical[]>();
      for (const row of data as any[]) {
        const rawOpts = Array.isArray(row.opciones_pregunta) ? row.opciones_pregunta : [];
        if (rawOpts.length < 2) continue;
        const sortedOpts = [...rawOpts]
          .sort((a, b) => String(a.letra || '').localeCompare(String(b.letra || '')))
          .slice(0, 4);

        const sub = subjectMap.get(String(row.materia_id));
        const lecturaRaw = Array.isArray(row.lecturas_base) ? row.lecturas_base[0] : row.lecturas_base;
        const readingTitle = lecturaRaw?.titulo ? String(lecturaRaw.titulo) : undefined;
        const readingContentMarkdown = lecturaRaw
          ? resolveRealReadingContent(readingTitle || '', lecturaRaw.contenido_markdown)
          : undefined;
        const difNum = Number(row.dificultad) || 3;
        const validDif: 1 | 2 | 3 | 4 | 5 = difNum >= 1 && difNum <= 5 ? (difNum as 1 | 2 | 3 | 4 | 5) : 3;

        const mapped: QuestionCanonical = {
          id: String(row.id),
          institutionId: career.id,
          careerId: career.id,
          subjectCode: String(row.materia_id),
          subjectName: sub?.name || row.materias?.nombre || String(row.materia_id),
          topic: row.temas_materia?.nombre || sub?.name || 'Tema Oficial',
          difficultyLevel: validDif,
          estimatedSeconds: Number(row.tiempo_estimado_segundos) || 90,
          questionLatex: String(row.pregunta_latex || ''),
          trapAnalysis: row.analisis_trampa ? String(row.analisis_trampa) : undefined,
          stepByStepSolution: row.solucion_paso_a_paso ? String(row.solucion_paso_a_paso) : undefined,
          examTip: row.tip_examen ? String(row.tip_examen) : undefined,
          mashalAnalogy: row.analogia_mashal ? String(row.analogia_mashal) : undefined,
          goldenRule: row.regla_de_oro ? String(row.regla_de_oro) : undefined,
          bibliographicSource: row.fuente_bibliografica ? String(row.fuente_bibliografica) : undefined,
          readingId: row.lectura_id ? String(row.lectura_id) : lecturaRaw?.id ? String(lecturaRaw.id) : undefined,
          readingTitle,
          readingContentMarkdown: readingContentMarkdown || undefined,
          readingSource: lecturaRaw?.autor_o_fuente ? String(lecturaRaw.autor_o_fuente) : undefined,
          readingPage: lecturaRaw?.pagina_referencia ? String(lecturaRaw.pagina_referencia) : undefined,
          options: sortedOpts.map((opt: any, idx: number) => ({
            id: String(opt.id || `${row.id}-${validLetters[idx] || 'A'}`),
            label: String(opt.letra || validLetters[idx] || 'A'),
            textLatex: String(opt.texto_latex || ''),
            isCorrect: Boolean(opt.es_correcta),
            explanationLatex: opt.explicacion_latex ? String(opt.explicacion_latex) : undefined
          }))
        };

        const list = bySubject.get(mapped.subjectCode) || [];
        list.push(mapped);
        bySubject.set(mapped.subjectCode, list);
      }

      const selected: QuestionCanonical[] = [];
      career.subjectWeights.forEach(sub => {
        const pool = [...(bySubject.get(sub.subjectId) || [])];
        for (let i = pool.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        const target = Math.max(
          1,
          Math.round((sub.weightPercentage / 100) * maxTotalQuestions)
        );
        selected.push(...pool.slice(0, target));
      });

      return selected;
    } catch {
      return [];
    }
  }

  /**
   * Crea una nueva sesión de simulacro oficial cargando EXCLUSIVAMENTE preguntas desde Supabase
   * cuando hay conexión activa.
   */
  public static async createSessionFromDb(
    career: CareerAdmissionTarget,
    mode: 'DIGITAL' | 'HOJA_OMR_IMPRESA' = 'DIGITAL'
  ): Promise<ExamSessionState> {
    if (!supabaseWrapper.hasActiveConnection()) {
      return mode === 'HOJA_OMR_IMPRESA'
        ? this.createOmrPaperSession(career, GOLDEN_SEED_QUESTIONS, `OMR-${Date.now()}`)
        : this.createSession(career);
    }

    const dbQuestions = await this.fetchOfficialQuestionsFromDb(career, 60);
    const totalSeconds = career.typicalExamDurationMinutes * 60;
    const initialAnswers: Record<string, ExamAnswerRecord> = {};

    dbQuestions.forEach(q => {
      initialAnswers[q.id] = {
        questionId: q.id,
        selectedOptionId: null,
        selectedOptionLabel: null,
        isFlaggedForReview: false,
        secondsSpent: 0
      };
    });

    const session: ExamSessionState = {
      sessionId: `${mode === 'HOJA_OMR_IMPRESA' ? 'omr' : 'sim'}-db-${Date.now()}`,
      mode,
      career,
      questions: dbQuestions,
      currentQuestionIndex: 0,
      answers: initialAnswers,
      timeRemainingSeconds: totalSeconds,
      totalDurationSeconds: totalSeconds,
      isCompleted: false,
      startedAt: new Date().toISOString()
    };

    this.saveToStorage(session);
    return session;
  }

  /**
   * Crea una nueva sesión de simulacro de examen
   */
  public static createSession(
    career: CareerAdmissionTarget,
    allQuestions: ReadonlyArray<QuestionCanonical> = GOLDEN_SEED_QUESTIONS
  ): ExamSessionState {
    const isEsfmCareer = career.id.startsWith('esfm') || career.id.startsWith('ua-');
    const careerSubjectFamilies = new Set(
      career.subjectWeights.map(sw => QuestionBankService.mapSubjectId(sw.subjectId, sw.name))
    );

    const combinedPool = [...allQuestions, ...CANONICAL_QUESTIONS_BANK.slice(0, 350)];
    let selectedQuestions = combinedPool.filter(q => {
      const qFamily = QuestionBankService.mapSubjectId(q.subjectCode, q.subjectName);
      if (!isEsfmCareer && qFamily === 'ley070') return false;
      return careerSubjectFamilies.has(qFamily);
    });

    if (selectedQuestions.length === 0) {
      selectedQuestions = combinedPool.filter(q =>
        isEsfmCareer ? true : QuestionBankService.mapSubjectId(q.subjectCode, q.subjectName) !== 'ley070'
      );
    }
    selectedQuestions = selectedQuestions.slice(0, 40);

    const totalSeconds = career.typicalExamDurationMinutes * 60;
    const initialAnswers: Record<string, ExamAnswerRecord> = {};

    selectedQuestions.forEach(q => {
      initialAnswers[q.id] = {
        questionId: q.id,
        selectedOptionId: null,
        selectedOptionLabel: null,
        isFlaggedForReview: false,
        secondsSpent: 0
      };
    });

    const session: ExamSessionState = {
      sessionId: `sim-${Date.now()}`,
      mode: 'DIGITAL',
      career,
      questions: selectedQuestions,
      currentQuestionIndex: 0,
      answers: initialAnswers,
      timeRemainingSeconds: totalSeconds,
      totalDurationSeconds: totalSeconds,
      isCompleted: false,
      startedAt: new Date().toISOString()
    };

    this.saveToStorage(session);
    return session;
  }

  /**
   * Crea una sesión oficial en Modo Papel + Hoja de Burbujas OMR para resolver a mano
   * con reloj de pared y luego transcribir rápidamente las burbujas A-B-C-D.
   */
  public static createOmrPaperSession(
    career: CareerAdmissionTarget,
    allQuestions: ReadonlyArray<QuestionCanonical> = GOLDEN_SEED_QUESTIONS,
    omrSheetCode: string
  ): ExamSessionState {
    const baseSession = this.createSession(career, allQuestions);
    const omrSession: ExamSessionState = {
      ...baseSession,
      sessionId: `omr-${Date.now()}`,
      mode: 'HOJA_OMR_IMPRESA',
      omrSheetCode
    };
    this.saveToStorage(omrSession);
    return omrSession;
  }

  /**
   * Crea un Simulacro de Revancha compuesto por las preguntas donde el estudiante cayó en trampas
   */
  public static createRevanchaSession(
    career: CareerAdmissionTarget,
    traps: ReadonlyArray<DetectedTrapEntry>,
    fallbackQuestions: ReadonlyArray<QuestionCanonical> = GOLDEN_SEED_QUESTIONS
  ): ExamSessionState {
    const revanchaQuestions: QuestionCanonical[] = traps.map((trap, idx) => {
      // Construir 4 incisos mezclando la respuesta correcta y el distractor donde cayó
      const slots = ['A', 'B', 'C', 'D'];
      const correctSlotIdx = idx % 4;
      const trapSlotIdx = (idx + 1) % 4;

      const options = slots.map((letter, sIdx) => {
        if (sIdx === correctSlotIdx) {
          return {
            id: `${trap.id}-opt-${letter}`,
            label: letter,
            textLatex: trap.correctOptionText,
            isCorrect: true,
            explanationLatex: trap.ruleOfGold || trap.trapExplanation
          };
        }
        if (sIdx === trapSlotIdx) {
          return {
            id: `${trap.id}-opt-${letter}`,
            label: letter,
            textLatex: trap.chosenOptionText,
            isCorrect: false,
            cognitiveTrapType: 'TRAMPA_PREVIA_DETECTADA',
            explanationLatex: trap.trapExplanation
          };
        }
        return {
          id: `${trap.id}-opt-${letter}`,
          label: letter,
          textLatex:
            sIdx % 2 === 0
              ? 'Ninguna de las afirmaciones planteadas satisface la condición.'
              : 'Los datos del enunciado son insuficientes para deducir la relación.',
          isCorrect: false,
          explanationLatex: 'Distractor complementario de verificación.'
        };
      });

      return {
        id: `revancha-${trap.id}`,
        institutionId: career.id.split('-')[0] || 'general',
        careerId: career.id,
        subjectCode: trap.subjectCode,
        subjectName: trap.subjectName,
        topic: trap.challengeTitle,
        difficultyLevel: 4,
        estimatedSeconds: 90,
        questionLatex: trap.questionLatex,
        options,
        trapAnalysis: trap.trapExplanation,
        goldenRule: trap.ruleOfGold
      };
    });

    const finalQuestions =
      revanchaQuestions.length > 0 ? revanchaQuestions : [...fallbackQuestions.slice(0, 10)];
    const totalSeconds = Math.max(300, finalQuestions.length * 90);
    const initialAnswers: Record<string, ExamAnswerRecord> = {};

    finalQuestions.forEach(q => {
      initialAnswers[q.id] = {
        questionId: q.id,
        selectedOptionId: null,
        selectedOptionLabel: null,
        isFlaggedForReview: false,
        secondsSpent: 0
      };
    });

    const session: ExamSessionState = {
      sessionId: `revancha-${Date.now()}`,
      mode: 'REVANCHA_TRAMPAS',
      career,
      questions: finalQuestions,
      currentQuestionIndex: 0,
      answers: initialAnswers,
      timeRemainingSeconds: totalSeconds,
      totalDurationSeconds: totalSeconds,
      isCompleted: false,
      startedAt: new Date().toISOString()
    };

    this.saveToStorage(session);
    return session;
  }

  /**
   * Califica y genera el reporte completo de la sesión con análisis de fatiga por tramos de 10 min
   */
  public static gradeSession(session: ExamSessionState): CompletedExamSummary {
    const questionResults: QuestionGradingResult[] = [];
    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;
    let impulsiveAnswersCount = 0;
    let blockedQuestionsCount = 0;

    const subjectStatsMap: Record<
      string,
      { correct: number; total: number; seconds: number; conceptualErrors: number }
    > = {};

    // Agrupación de fatiga por tramos de 10 minutos (600s)
    const segmentMap = new Map<
      number,
      { answered: number; correct: number; totalSeconds: number }
    >();

    session.questions.forEach((q, idx) => {
      const ans = session.answers[q.id] || {
        questionId: q.id,
        selectedOptionId: null,
        selectedOptionLabel: null,
        isFlaggedForReview: false,
        secondsSpent: 0
      };

      if (ans.secondsSpent >= 90) {
        blockedQuestionsCount += 1;
      }

      if (!subjectStatsMap[q.subjectCode]) {
        subjectStatsMap[q.subjectCode] = { correct: 0, total: 0, seconds: 0, conceptualErrors: 0 };
      }
      subjectStatsMap[q.subjectCode].total += 1;
      subjectStatsMap[q.subjectCode].seconds += ans.secondsSpent;

      const selectedOpt = q.options.find(o => o.id === ans.selectedOptionId);
      const isCorrect = selectedOpt ? selectedOpt.isCorrect : false;

      if (selectedOpt && ans.secondsSpent > 0 && ans.secondsSpent < 10) {
        impulsiveAnswersCount += 1;
      }

      if (selectedOpt) {
        const elapsedStamp =
          ans.answeredAtElapsedSeconds !== undefined
            ? ans.answeredAtElapsedSeconds
            : idx * 60;
        const bucketIdx = Math.floor(Math.max(0, elapsedStamp) / 600);
        const bucket = segmentMap.get(bucketIdx) || {
          answered: 0,
          correct: 0,
          totalSeconds: 0
        };
        bucket.answered += 1;
        if (isCorrect) bucket.correct += 1;
        bucket.totalSeconds += ans.secondsSpent || 45;
        segmentMap.set(bucketIdx, bucket);
      }

      let errorType: ErrorDimension = 'CORRECTA' as any;
      if (!selectedOpt) {
        unansweredCount += 1;
        errorType = 'DESGASTE_TIEMPO';
      } else if (isCorrect) {
        correctCount += 1;
        subjectStatsMap[q.subjectCode].correct += 1;
        errorType = 'CORRECTA' as any;
      } else {
        incorrectCount += 1;
        const diag = ErrorClassifier.classify({
          question: q,
          selectedOption: selectedOpt,
          secondsSpent: ans.secondsSpent || 75
        });
        errorType = diag.diagnosedError;
        if (errorType === 'VACIO_CONCEPTUAL') {
          subjectStatsMap[q.subjectCode].conceptualErrors += 1;
        }

        // Registrar automáticamente el distractor fallado en el Cuaderno de Trampas (Digital u Hoja OMR)
        const correctOpt = q.options.find(o => o.isCorrect);
        if (correctOpt && session.mode !== 'REVANCHA_TRAMPAS') {
          TrapNotebookService.recordTrapFall({
            challengeId: q.id,
            challengeTitle: q.topic || q.subjectName,
            familyConceptId: q.conceptFamilyId,
            subjectCode: q.subjectCode,
            subjectName: q.subjectName,
            questionLatex: q.questionLatex,
            chosenOptionId: selectedOpt.label,
            chosenOptionText: selectedOpt.textLatex,
            correctOptionId: correctOpt.label,
            correctOptionText: correctOpt.textLatex,
            trapExplanation:
              selectedOpt.explanationLatex ||
              q.trapAnalysis ||
              'Distractor diseñado para confundir un paso intermedio o lectura rápida.',
            ruleOfGold:
              q.goldenRule ||
              q.examTip ||
              'Verifica unidades, signos y condiciones del enunciado antes de marcar la burbuja.'
          });
        }
      }

      questionResults.push({
        question: q,
        answerRecord: ans,
        isCorrect,
        diagnosedErrorType: errorType
      });
    });

    const fatigueSegments: FatigueSegmentMetric[] = Array.from(segmentMap.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([bucketIdx, data]) => {
        const startMin = bucketIdx * 10;
        const endMin = startMin + 10;
        return {
          label: `${startMin}–${endMin} min`,
          answeredCount: data.answered,
          correctCount: data.correct,
          accuracyPercentage:
            data.answered > 0 ? Math.round((data.correct / data.answered) * 100) : 0,
          averageSecondsPerQuestion:
            data.answered > 0 ? Math.round(data.totalSeconds / data.answered) : 0
        };
      });

    const totalQuestions = session.questions.length;
    const rawScorePercentage = totalQuestions > 0 ? (correctCount / totalQuestions) * 100 : 0;
    const totalTimeSpent = session.totalDurationSeconds - session.timeRemainingSeconds;

    const subjectInputs: SubjectScoreInput[] = session.career.subjectWeights.map(w => {
      const stats = subjectStatsMap[w.subjectId] || {
        correct: 0,
        total: 1,
        seconds: 0,
        conceptualErrors: 0
      };
      const avgSec = stats.total > 0 ? stats.seconds / stats.total : 85;

      return {
        subjectId: w.subjectId,
        subjectName: w.name,
        weightPercentage: w.weightPercentage,
        correctCount: stats.correct,
        totalQuestions: stats.total,
        averageSecondsPerQuestion: avgSec > 0 ? avgSec : 85,
        conceptualErrorsCount: stats.conceptualErrors
      };
    });

    const gapResult = AdmissionGapCalculator.calculate(session.career, subjectInputs);

    // Si es un Simulacro Oficial Completo (Digital o en Hoja de Burbujas OMR), actualizar Nota Actual y Brecha Real
    if (session.mode !== 'REVANCHA_TRAMPAS') {
      GapDiagnosticService.recordOfficialSimulatorEvaluation(
        session.career.id,
        session.career.careerName,
        session.career.historicalCutoffScore,
        subjectInputs.map(si => ({
          subjectId: si.subjectId,
          subjectName: si.subjectName,
          weightPercentage: si.weightPercentage,
          correctQuestions: si.correctCount,
          totalQuestions: si.totalQuestions
        }))
      );
    }

    this.clearStorage();

    return {
      sessionId: session.sessionId,
      mode: session.mode || 'DIGITAL',
      omrSheetCode: session.omrSheetCode,
      career: session.career,
      totalQuestions,
      correctCount,
      incorrectCount,
      unansweredCount,
      rawScorePercentage: Number(rawScorePercentage.toFixed(1)),
      totalTimeSpentSeconds: totalTimeSpent,
      impulsiveAnswersCount,
      blockedQuestionsCount,
      fatigueSegments,
      gapResult,
      questionResults
    };
  }

  public static saveToStorage(session: ExamSessionState): void {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(session));
    } catch {
      // Ignorar si localStorage está deshabilitado
    }
  }

  public static loadFromStorage(): ExamSessionState | null {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  public static clearStorage(): void {
    try {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    } catch {
      // ignore
    }
  }
}
