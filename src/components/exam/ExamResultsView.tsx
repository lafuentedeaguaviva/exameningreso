import React from 'react';
import { CompletedExamSummary } from '../../types/exam';
import { MathRenderer } from '../socratic/MathRenderer';
import { QuestionDiagramImage } from '../shared/QuestionDiagramImage';
import { Badge, BadgeVariant } from '../common/Badge';
import { SpeakTextButton } from '../common/SpeakTextButton';
import {
  RotateCcw,
  CheckCircle2,
  XCircle,
  Target,
  Sparkles,
  Activity,
  Zap,
  AlertTriangle
} from 'lucide-react';

interface ExamResultsViewProps {
  readonly summary: CompletedExamSummary;
  readonly onRestartExam: () => void;
  readonly onLaunchSocraticTutor?: (questionId: string) => void;
}

export const ExamResultsView: React.FC<ExamResultsViewProps> = ({ summary, onRestartExam }) => {
  const { gapResult, career } = summary;

  const getErrorBadge = (dim: string): { text: string; variant: BadgeVariant } => {
    switch (dim) {
      case 'VACIO_CONCEPTUAL':
        return { text: 'Faltó repasar teoría', variant: 'red' };
      case 'FALLA_CALCULO':
        return { text: 'Ojo con el cálculo / signo', variant: 'gold' };
      case 'DESGASTE_TIEMPO':
        return { text: 'El reloj te ganó', variant: 'gold' };
      case 'DISTRACTOR_SEMANTICO':
        return { text: '¡Caíste en la trampa!', variant: 'cyan' };
      default:
        return { text: '¡Acierto!', variant: 'green' };
    }
  };

  const avgSecondsPerQ =
    summary.totalQuestions > 0
      ? Math.round(summary.totalTimeSpentSeconds / summary.totalQuestions)
      : 0;

  return (
    <div className="space-y-5 max-w-5xl mx-auto animate-fadeIn">
      {/* Header Banner */}
      <header className="relative overflow-hidden selah-card rounded-3xl p-4 sm:p-6 space-y-4">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="text-xs font-black uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                {summary.mode === 'REVANCHA_TRAMPAS'
                  ? 'Resultado Simulacro de Revancha'
                  : summary.mode === 'HOJA_OMR_IMPRESA'
                  ? `Resultado Hoja Óptica OMR (${summary.omrSheetCode || 'Papel 2B'})`
                  : 'Resultado Oficial del Simulacro'}
              </span>
              <Badge text={career.careerName} variant="cyan" />
            </div>
            <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Informe de Admisión, Ritmo y Brecha
            </h1>
          </div>

          <button
            onClick={onRestartExam}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-black bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-105 text-slate-950 transition-all self-start sm:self-auto shrink-0 shadow-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Nuevo Examen</span>
          </button>
        </div>

        {/* Score & Gap Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
          <div className="p-4 rounded-xl bg-white/80 dark:bg-slate-900/60 border border-slate-300 dark:border-slate-700/60">
            <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 block">
              Puntaje Obtenido
            </span>
            <span className="text-2xl font-black text-slate-900 dark:text-white">
              {summary.rawScorePercentage}%
            </span>
            <span className="text-xs text-slate-500 block mt-0.5">
              {summary.correctCount} de {summary.totalQuestions} aciertos
            </span>
          </div>

          <div
            className={`p-4 rounded-xl border ${gapResult.isAdmitted
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-500/50'
                : 'bg-white/80 dark:bg-slate-900/60 border-slate-300 dark:border-slate-700/60'
              }`}
          >
            <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 block">
              Distancia a la Nota Mínima
            </span>
            <span
              className={`text-2xl font-black ${gapResult.isAdmitted
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
                }`}
            >
              {gapResult.gapScore > 0 ? `+${gapResult.gapScore}` : gapResult.gapScore}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 block mt-0.5">
              nota mínima de referencia: {career.historicalCutoffScore} pts
            </span>
          </div>

          <div className="p-4 rounded-xl bg-white/80 dark:bg-slate-900/60 border border-slate-300 dark:border-slate-700/60">
            <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 block">
              Probabilidad de Admisión
            </span>
            <span className="text-2xl font-black text-cyan-600 dark:text-cyan-400">
              {gapResult.admissionProbabilityPercentage}%
            </span>
            <span className="text-xs text-slate-500 block mt-0.5">
              Estimación s/ nota mínima histórica
            </span>
          </div>

          <div className="p-4 rounded-xl bg-white/80 dark:bg-slate-900/60 border border-slate-300 dark:border-slate-700/60">
            <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 block">
              Tiempo Invertido
            </span>
            <span className="text-2xl font-black text-slate-700 dark:text-slate-200">
              {Math.floor(summary.totalTimeSpentSeconds / 60)}m{' '}
              {summary.totalTimeSpentSeconds % 60}s
            </span>
            <span className="text-xs text-slate-500 block mt-0.5">
              Promedio: {avgSecondsPerQ}s por pregunta
            </span>
          </div>
        </div>

        {/* Análisis de Fatiga por Tramos de 10 Minutos + Impulsividad / Bloqueos */}
        <div className="p-4 rounded-xl bg-white/90 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700/80 space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-black text-slate-900 dark:text-white flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-cyan-500" />
              <span>Análisis de Fatiga por Tramos de 10 Minutos & Control de Tiempo</span>
            </span>

            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-800 dark:text-amber-300 font-bold inline-flex items-center gap-1">
                <Zap className="w-3 h-3" />
                Respuestas impulsivas (&lt;10s): {summary.impulsiveAnswersCount || 0}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-800 dark:text-rose-300 font-bold inline-flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                Bloqueos (&gt;90s): {summary.blockedQuestionsCount || 0}
              </span>
            </div>
          </div>

          {summary.fatigueSegments && summary.fatigueSegments.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 pt-1">
              {summary.fatigueSegments.map(seg => (
                <div
                  key={seg.label}
                  className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1"
                >
                  <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 block">
                    {seg.label}
                  </span>
                  <div className="flex items-baseline justify-between">
                    <strong
                      className={`text-base font-black ${seg.accuracyPercentage >= 65
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : seg.accuracyPercentage >= 45
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}
                    >
                      {seg.accuracyPercentage}%
                    </strong>
                    <span className="text-[10px] text-slate-500">
                      {seg.correctCount}/{seg.answeredCount}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 block">
                    Media: {seg.averageSecondsPerQuestion}s/preg.
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Orientación Selah */}
        <div className="p-4 rounded-xl bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-800/50 space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 text-cyan-800 dark:text-cyan-300 font-bold">
              <Sparkles className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
              <span>Orientación proyectoedu.cloud:</span>
            </div>
            <SpeakTextButton
              speechKey={`res-rec-${summary.sessionId}`}
              text={gapResult.prescriptiveRecommendation}
              labelIdle="Escuchar diagnóstico"
            />
          </div>
          <p className="text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
            {gapResult.prescriptiveRecommendation}
          </p>
        </div>
      </header>

      {/* Question by Question Review */}
      <section className="space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 px-1">
          <Target className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
          <span>
            Revisión de Respuestas Correctas e Incorrectas ({summary.questionResults.length}{' '}
            reactivos)
          </span>
        </h3>

        <div className="space-y-3">
          {summary.questionResults.map((result, idx) => {
            const { question, answerRecord, isCorrect, diagnosedErrorType } = result;
            const selectedOpt = question.options.find(o => o.id === answerRecord.selectedOptionId);
            const correctOpt = question.options.find(o => o.isCorrect);

            return (
              <div
                key={question.id}
                className={`p-4 sm:p-5 rounded-3xl selah-card transition-all ${
                  isCorrect
                    ? 'opacity-95'
                    : 'border-rose-400/40 dark:border-rose-500/35'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-slate-300 dark:border-slate-700/50 text-xs">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="w-6 h-6 rounded-lg bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-bold flex items-center justify-center border border-slate-300 dark:border-slate-700">
                      #{idx + 1}
                    </span>
                    <span className="text-slate-600 dark:text-slate-300 font-semibold">
                      {question.subjectName}
                    </span>
                    {question.topic && (
                      <>
                        <span className="text-slate-500">•</span>
                        <span className="text-slate-500 dark:text-slate-400">{question.topic}</span>
                      </>
                    )}
                    {question.pageReference && (
                      <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 font-bold text-[10px]">
                        📖 Pág. {question.pageReference}
                      </span>
                    )}
                    {answerRecord.secondsSpent > 0 && (
                      <span className="font-mono text-[10px] text-slate-400">
                        ⏱️ {answerRecord.secondsSpent}s
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Acierto (+1.0)</span>
                      </span>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400 font-bold">
                          <XCircle className="w-4 h-4" />
                          <span>Fallo</span>
                        </span>
                        <Badge
                          text={getErrorBadge(diagnosedErrorType).text}
                          variant={getErrorBadge(diagnosedErrorType).variant}
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Question Statement */}
                <div className="text-sm text-slate-900 dark:text-slate-100 font-medium py-3 space-y-2.5">
                  <MathRenderer text={question.questionLatex} />
                  {question.diagramImageUrl && (
                    <div className="flex justify-center">
                      <QuestionDiagramImage
                        src={question.diagramImageUrl}
                        alt={`Gráfico de ${question.topic || 'pregunta'}`}
                        className="max-h-40 w-auto rounded-xl bg-white p-1.5 border border-slate-200 dark:border-slate-700"
                      />
                    </div>
                  )}
                </div>

                {/* Selected vs Correct */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs p-3 rounded-xl bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                  <div>
                    <span className="text-slate-500 dark:text-slate-400 block font-semibold">
                      Marcaste:
                    </span>
                    {selectedOpt ? (
                      <div
                        className={`mt-0.5 font-medium ${isCorrect
                            ? 'text-emerald-700 dark:text-emerald-300'
                            : 'text-rose-700 dark:text-rose-300'
                          }`}
                      >
                        [{selectedOpt.label}] <MathRenderer text={selectedOpt.textLatex} />
                      </div>
                    ) : (
                      <span className="text-amber-700 dark:text-amber-400 font-medium">
                        Sin responder (0 puntos)
                      </span>
                    )}
                  </div>

                  {correctOpt && (
                    <div className="sm:border-l sm:border-slate-700 sm:pl-3">
                      <span className="text-slate-500 dark:text-slate-400 block font-semibold">
                        Respuesta Correcta:
                      </span>
                      <div className="mt-0.5 text-emerald-700 dark:text-emerald-300 font-medium">
                        [{correctOpt.label}] <MathRenderer text={correctOpt.textLatex} />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
