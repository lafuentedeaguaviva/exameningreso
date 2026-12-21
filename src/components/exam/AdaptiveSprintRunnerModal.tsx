import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ExamPackage } from '../../domain/services/questionBankService';
import { GapDiagnosticService, CareerGapDiagnosticRecord } from '../../domain/services/gapDiagnosticService';
import { AdaptiveQuestionEngineService } from '../../domain/services/adaptiveQuestionEngineService';
import { ChallengeRoadmapEngine } from '../../domain/services/challengeRoadmapEngine';
import { CareerAdmissionTarget } from '../../types/admissions';
import { ReadingPassageBox } from './ReadingPassageBox';
import { MathRenderer } from '../socratic/MathRenderer';
import { QuestionDiagramImage } from '../shared/QuestionDiagramImage';
import {
  Clock,
  X,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  TrendingUp,
  BookOpen,
  Lightbulb
} from 'lucide-react';

export interface SprintCompletionInfo {
  readonly subjectId: string;
  readonly correctCount: number;
  readonly totalCount: number;
}

interface AdaptiveSprintRunnerModalProps {
  readonly isOpen: boolean;
  readonly examPackage: ExamPackage | null;
  readonly career: CareerAdmissionTarget;
  readonly onClose: () => void;
  readonly onCompleted: (updatedRecord: CareerGapDiagnosticRecord, sprintInfo?: SprintCompletionInfo) => void;
}

export const AdaptiveSprintRunnerModal: React.FC<AdaptiveSprintRunnerModalProps> = ({
  isOpen,
  examPackage,
  career,
  onClose,
  onCompleted
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [secondsRemaining, setSecondsRemaining] = useState<number>(() => (examPackage?.durationMinutes || 15) * 60);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [resultRecord, setResultRecord] = useState<CareerGapDiagnosticRecord | null>(null);

  // Reiniciar estado interno cuando se abre un nuevo paquete de examen
  useEffect(() => {
    if (!isOpen || !examPackage) return;
    setCurrentIndex(0);
    setSelectedAnswers({});
    setSecondsRemaining((examPackage.durationMinutes || 15) * 60);
    setIsFinished(false);
    setResultRecord(null);
  }, [isOpen, examPackage]);

  // Cronómetro regresivo
  useEffect(() => {
    if (!isOpen || !examPackage || isFinished) return;
    const timer = setInterval(() => {
      setSecondsRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleFinishExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, examPackage, isFinished]);

  if (!isOpen || !examPackage) return null;

  const currentQ = examPackage.questions[currentIndex];
  const totalQ = examPackage.questions.length;
  const progressPercent = totalQ > 0 ? Math.round(((currentIndex + 1) / totalQ) * 100) : 0;

  if (totalQ === 0 || !currentQ) {
    return createPortal(
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 text-center space-y-4 shadow-2xl">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-amber-100 dark:bg-amber-500/20 flex items-center justify-center text-amber-600 dark:text-amber-300">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-base font-black text-slate-900 dark:text-white">
            Sin preguntas cargadas en la Base de Datos
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Aún no existen preguntas activas en Supabase para las materias solicitadas en <strong>{career.careerName}</strong>. Carga preguntas en el panel de Administración para habilitar esta evaluación.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs"
          >
            Entendido
          </button>
        </div>
      </div>,
      document.body
    );
  }

  const handleSelectOption = (optionId: 'A' | 'B' | 'C' | 'D') => {
    if (isFinished) return;
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQ.id]: optionId
    }));
  };

  const handleFinishExam = () => {
    setIsFinished(true);

    // Registrar cada pregunta en el motor adaptativo (60/30/10, escalera 1->5 y anti-repetición)
    const adaptiveEvents = examPackage.questions.map(q => ({
      questionId: q.id,
      subjectId: q.subjectId,
      subjectName: q.subjectName,
      topicName: q.topic || q.subjectName || 'General',
      subtopicName: q.subtopic,
      difficulty:
        q.difficultyNumeric || (q.difficulty === 'BASICO' ? 2 : q.difficulty === 'AVANZADO' ? 4 : 3),
      isCorrect: selectedAnswers[q.id] === q.correctOptionId
    }));
    void AdaptiveQuestionEngineService.recordAnswersBatch(career.id, adaptiveEvents);

    // Calcular aciertos por materia
    const subjectStatsMap = new Map<string, { correct: number; total: number; subjectName: string; weightPercentage: number }>();

    career.subjectWeights.forEach(sub => {
      subjectStatsMap.set(sub.subjectId, {
        correct: 0,
        total: 0,
        subjectName: sub.name,
        weightPercentage: sub.weightPercentage
      });
    });

    examPackage.questions.forEach(q => {
      const stats = subjectStatsMap.get(q.subjectId);
      if (stats) {
        stats.total += 1;
        if (selectedAnswers[q.id] === q.correctOptionId) {
          stats.correct += 1;
        }
      }
    });

    if (examPackage.mode === 'DIAGNOSTICO_CORTO') {
      const subjectBreakdowns = Array.from(subjectStatsMap.entries()).map(([subjectId, data]) => ({
        subjectId,
        subjectName: data.subjectName,
        weightPercentage: data.weightPercentage,
        correctQuestions: data.correct,
        totalQuestions: data.total
      }));

      const record = GapDiagnosticService.recordInitialDiagnostic(
        career.id,
        career.careerName,
        career.historicalCutoffScore,
        subjectBreakdowns
      );
      setResultRecord(record);
      onCompleted(record);
    } else {
      // Micro-Reforzamiento
      const activeSubjectId = examPackage.subjectMeta[0]?.subjectId || examPackage.questions[0]?.subjectId || career.subjectWeights[0]?.subjectId || 'ley070';
      const stats = subjectStatsMap.get(activeSubjectId) || { correct: totalCorrect, total: totalQ };
      const diff = examPackage.questions[0]?.difficulty || 'INTERMEDIO';
      const difficultyMultiplier = diff === 'AVANZADO' ? 1.5 : diff === 'BASICO' ? 1.0 : 1.2;

      const record = GapDiagnosticService.applyReinforcementImprovement(
        career.id,
        activeSubjectId,
        stats.correct,
        stats.total,
        difficultyMultiplier
      ) || GapDiagnosticService.getDiagnosticRecord(career.id, career.historicalCutoffScore);

      if (record) {
        setResultRecord(record);
        onCompleted(record, {
          subjectId: activeSubjectId,
          correctCount: stats.correct,
          totalCount: stats.total
        });
      }
    }
  };

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins}:${remainder.toString().padStart(2, '0')}`;
  };

  const totalCorrect = examPackage.questions.filter(q => selectedAnswers[q.id] === q.correctOptionId).length;

  const modalContent = (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-5 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border-t sm:border border-slate-200 dark:border-slate-800 rounded-t-3xl sm:rounded-3xl max-w-3xl w-full max-h-[92dvh] flex flex-col shadow-2xl overflow-hidden text-slate-800 dark:text-slate-100 animate-sheetUp">

        {/* Cabecera del Simulador */}
        <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/80 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className={`p-2 rounded-xl text-xs font-black ${examPackage.mode === 'DIAGNOSTICO_CORTO'
                ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-500/40'
                : 'bg-cyan-100 dark:bg-cyan-500/20 text-cyan-800 dark:text-cyan-300 border border-cyan-300 dark:border-cyan-500/40'
              }`}>
              {examPackage.mode === 'DIAGNOSTICO_CORTO' ? 'Micro-Diagnóstico' : 'Micro-Reforzamiento'}
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white truncate max-w-sm">
                {examPackage.title}
              </h3>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {career.careerName} (Nota Mínima: {career.historicalCutoffScore} pts)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Cronómetro */}
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-mono font-black text-xs ${secondsRemaining <= 120
                ? 'bg-rose-100 dark:bg-rose-950/80 border-rose-400 dark:border-rose-500 text-rose-700 dark:text-rose-300 animate-pulse'
                : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-cyan-700 dark:text-cyan-300'
              }`}>
              <Clock className="w-3.5 h-3.5" />
              <span>{formatTimer(secondsRemaining)}</span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Barra de Progreso */}
        <div className="w-full bg-slate-200 dark:bg-slate-950 h-1.5 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 to-teal-400 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Cuerpo Principal */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          {!isFinished ? (
            /* ============================================================= */
            /* PANTALLA ACTIVA DE PREGUNTAS                                  */
            /* ============================================================= */
            <div className="space-y-6">
              {/* Info de la Pregunta */}
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-bold text-slate-700 dark:text-slate-200">
                  {currentQ.subjectName} • {currentQ.difficulty}
                </span>
                <span className="font-bold text-slate-700 dark:text-slate-300">
                  Pregunta {currentIndex + 1} de {totalQ}
                </span>
              </div>

              {/* Lectura Base Oficial (si la pregunta pertenece a Comprensión Lectora) */}
              {currentQ.readingContent && (
                <ReadingPassageBox
                  title={currentQ.readingTitle}
                  content={currentQ.readingContent}
                  source={currentQ.readingSource}
                  pageReference={currentQ.readingPage}
                />
              )}

              {/* Enunciado con LaTeX (KaTeX) y Gráfico SVG si existe */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm sm:text-base font-semibold leading-relaxed shadow-sm space-y-3">
                <MathRenderer text={currentQ.questionText} />
                {currentQ.diagramImageUrl && (
                  <div className="flex justify-center pt-1">
                    <QuestionDiagramImage
                      src={currentQ.diagramImageUrl}
                      alt={`Gráfico de ${currentQ.topic}`}
                      className="max-h-52 w-auto rounded-2xl bg-white p-2 border border-slate-200 dark:border-slate-700 shadow-xs"
                    />
                  </div>
                )}
              </div>

              {/* Opciones */}
              <div className="space-y-2.5">
                {currentQ.options.map((opt) => {
                  const isSelected = selectedAnswers[currentQ.id] === opt.id;

                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSelectOption(opt.id)}
                      className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start gap-3.5 text-xs sm:text-sm ${isSelected
                          ? 'bg-cyan-50 dark:bg-cyan-950/80 border-cyan-500 text-slate-900 dark:text-white shadow-md shadow-cyan-500/10'
                          : 'bg-slate-50/80 dark:bg-slate-900/90 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-800 dark:text-slate-200'
                        }`}
                    >
                      <span className={`w-7 h-7 rounded-xl flex items-center justify-center font-black text-xs shrink-0 transition-colors ${isSelected
                          ? 'bg-cyan-500 text-white'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-400'
                        }`}>
                        {opt.id}
                      </span>
                      <span className="leading-snug pt-0.5">
                        <MathRenderer text={opt.text} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            /* ============================================================= */
            /* PANTALLA DE RESULTADOS & ACTUALIZACIÓN DE BRECHA EN VIVO       */
            /* ============================================================= */
            <div className="space-y-6 animate-fadeIn">
              {/* Tarjeta de Resumen Principal */}
              <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-cyan-200 dark:border-cyan-500/40 text-center space-y-4 shadow-xl">
                <div className="w-16 h-16 mx-auto rounded-full bg-cyan-100 dark:bg-cyan-500/20 border border-cyan-300 dark:border-cyan-500/50 flex items-center justify-center text-cyan-600 dark:text-cyan-300">
                  <TrendingUp className="w-8 h-8" />
                </div>

                <div>
                  <span className="text-xs uppercase font-extrabold tracking-wider text-cyan-600 dark:text-cyan-400 block mb-1">
                    {examPackage.mode === 'DIAGNOSTICO_CORTO'
                      ? '¡Diagnóstico Inicial Completado!'
                      : '¡Micro-Simulacro de Práctica Completado!'}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                    {examPackage.mode === 'DIAGNOSTICO_CORTO'
                      ? `Tu Brecha Real es de ${resultRecord?.realGap ?? 0} pts`
                      : `Resultado de Práctica: ${totalCorrect} de ${totalQ} aciertos`}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 max-w-lg mx-auto">
                    {examPackage.mode === 'DIAGNOSTICO_CORTO'
                      ? `Obtuviste ${totalCorrect} de ${totalQ} respuestas correctas. Este es tu puntaje base de diagnóstico.`
                      : `Obtuviste ${totalCorrect} de ${totalQ} respuestas correctas. Los Micro-Simulacros entrenan tu dominio diario y registran tu avance en el plan, pero no modifican tu puntaje oficial (tu nota solo cambia al rendir el Simulador Oficial Completo).`}
                  </p>
                </div>

                {/* Métricas Clave */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs">
                  <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <span className="text-slate-500 dark:text-slate-400 block">Tu Puntaje Actual:</span>
                    <strong className="text-lg font-black text-cyan-600 dark:text-cyan-300">
                      {resultRecord?.currentScore ?? 0} / 100
                    </strong>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <span className="text-slate-500 dark:text-slate-400 block">Nota Mínima:</span>
                    <strong className="text-lg font-black text-amber-600 dark:text-amber-400">
                      {career.historicalCutoffScore} pts
                    </strong>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <span className="text-slate-500 dark:text-slate-400 block">Distancia a la Mínima:</span>
                    <strong className={`text-lg font-black ${(resultRecord?.realGap ?? 0) >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                      }`}>
                      {(resultRecord?.realGap ?? 0) > 0 ? `+${resultRecord?.realGap}` : `${resultRecord?.realGap}`} pts
                    </strong>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <span className="text-slate-500 dark:text-slate-400 block">Probabilidad:</span>
                    <strong className="text-lg font-black text-emerald-600 dark:text-emerald-400">
                      {resultRecord?.admissionProbability ?? 50}%
                    </strong>
                  </div>
                </div>
              </div>

              {/* Respuestas Correctas e Incorrectas Directas (Sin Tutor Socrático) */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-cyan-500 dark:text-cyan-400" />
                  <span>
                    Revisión de Respuestas Correctas e Incorrectas ({totalCorrect} aciertos de {totalQ})
                  </span>
                </h4>

                <div className="space-y-3">
                  {examPackage.questions.map((q, idx) => {
                    const userChoice = selectedAnswers[q.id];
                    const isRight = userChoice === q.correctOptionId;
                    const userOptionText = q.options.find(o => o.id === userChoice)?.text;
                    const correctOptionText = q.options.find(o => o.id === q.correctOptionId)?.text;
                    const mashalCapsule = examPackage.mode === 'REFORZAMIENTO'
                      ? ChallengeRoadmapEngine.getMashalCapsuleForSubject(q.subjectId, q.subjectName)
                      : null;

                    return (
                      <div
                        key={q.id}
                        className={`p-4 rounded-2xl border text-xs space-y-2.5 ${isRight
                            ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-500/30'
                            : 'bg-rose-50 dark:bg-rose-950/20 border-rose-300 dark:border-rose-500/30'
                          }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-700 dark:text-slate-300">
                            #{idx + 1} • {q.subjectName}
                          </span>
                          <span className={`font-bold px-2 py-0.5 rounded ${isRight
                              ? 'bg-emerald-200 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-300'
                              : 'bg-rose-200 dark:bg-rose-900 text-rose-900 dark:text-rose-300'
                            }`}>
                            {isRight ? 'Correcta ✓' : `Incorrecta ✗ (Marcaste ${userChoice || 'Sin responder'})`}
                          </span>
                        </div>

                        <div className="text-slate-800 dark:text-slate-200 font-medium space-y-2">
                          <MathRenderer text={q.questionText} />
                          {q.diagramImageUrl && (
                            <div className="pt-1">
                              <QuestionDiagramImage
                                src={q.diagramImageUrl}
                                alt={`Gráfico de ${q.topic}`}
                                className="max-h-40 w-auto rounded-xl bg-white p-1.5 border border-slate-200 dark:border-slate-700"
                              />
                            </div>
                          )}
                        </div>

                        <div className="p-3 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 space-y-1.5">
                          {!isRight && (
                            <div className="text-rose-600 dark:text-rose-400 font-bold flex items-start gap-1 flex-wrap">
                              <span>Tu Respuesta:</span>
                              {userChoice ? (
                                <span className="inline-flex items-center gap-1">
                                  <span>{userChoice})</span>
                                  <MathRenderer text={userOptionText || ''} />
                                </span>
                              ) : (
                                <span>Sin responder</span>
                              )}
                            </div>
                          )}
                          <div className="text-emerald-700 dark:text-emerald-300 font-bold flex items-start gap-1 flex-wrap">
                            <span>Respuesta Correcta: {q.correctOptionId})</span>
                            <MathRenderer text={correctOptionText || ''} />
                          </div>

                          {examPackage.mode !== 'DIAGNOSTICO_CORTO' && (
                            <>
                              <div className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                <strong>Justificación:</strong> <MathRenderer text={q.justification} />
                              </div>
                              {q.trapExplanation && (
                                <div className="text-amber-600 dark:text-amber-400/90 pt-0.5">
                                  ⚠️ <strong>Trampa típica de examen:</strong> <MathRenderer text={q.trapExplanation} />
                                </div>
                              )}
                            </>
                          )}

                          {mashalCapsule && (
                            <div className="mt-2 p-3 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-300/70 dark:border-amber-700/50 space-y-1">
                              <div className="flex items-center gap-1.5 text-amber-800 dark:text-amber-300 font-black text-[11px] uppercase tracking-wider">
                                <Lightbulb className="w-3.5 h-3.5" />
                                <span>💡 Tip de Examen y Truco Clave ({q.subjectName})</span>
                              </div>
                              <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                                <strong>Ejemplo / Analogía:</strong> {mashalCapsule.analogia}
                              </p>
                              <p className="text-cyan-700 dark:text-cyan-300 leading-relaxed">
                                <strong>Truco Rápido:</strong> {mashalCapsule.truco}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer con Acciones de Navegación */}
        <div className="p-4 sm:p-5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/90 flex items-center justify-between gap-3 shrink-0">
          {!isFinished ? (
            <>
              <button
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white disabled:opacity-40 transition-colors"
              >
                &larr; Anterior
              </button>

              <div className="flex items-center gap-2">
                {currentIndex < totalQ - 1 ? (
                  <button
                    onClick={() => setCurrentIndex(prev => Math.min(totalQ - 1, prev + 1))}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 flex items-center gap-1.5 shadow-md shadow-cyan-500/20"
                  >
                    <span>Siguiente</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleFinishExam}
                    className="px-6 py-2.5 rounded-xl text-xs font-black bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 animate-bounce"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Finalizar y Calcular Brecha</span>
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center justify-between w-full">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                Respuestas registradas en tu perfil de estudio
              </span>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 flex items-center gap-1.5 shadow-md shadow-cyan-500/20 hover:scale-[1.02] transition-transform"
              >
                <span>Cerrar y Ver Mi Espacio</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : modalContent;
};
