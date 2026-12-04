import React, { useMemo, useState } from 'react';
import { CompletedExamSummary, QuestionGradingResult } from '../../types/exam';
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
  AlertTriangle,
  Lightbulb,
  Compass,
  Trophy,
  LifeBuoy,
  BookOpen,
  Scale,
  FileText,
  ChevronLeft,
  ChevronRight,
  ListChecks
} from 'lucide-react';

interface ExamResultsViewProps {
  readonly summary: CompletedExamSummary;
  readonly onRestartExam: () => void;
  readonly onLaunchSocraticTutor?: (questionId: string) => void;
}

type ReviewFilter = 'ALL' | 'WRONG' | 'CORRECT';
type ReviewDisplayMode = 'MASHAL_STEP' | 'MASHAL_LIST';

export const ExamResultsView: React.FC<ExamResultsViewProps> = ({ summary, onRestartExam }) => {
  const { gapResult, career } = summary;

  const [reviewMode, setReviewMode] = useState<ReviewDisplayMode>('MASHAL_STEP');
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('ALL');
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);

  const filteredResults = useMemo(() => {
    if (reviewFilter === 'WRONG') {
      return summary.questionResults.filter(r => !r.isCorrect);
    }
    if (reviewFilter === 'CORRECT') {
      return summary.questionResults.filter(r => r.isCorrect);
    }
    return summary.questionResults;
  }, [summary.questionResults, reviewFilter]);

  const safeStepIdx = Math.min(currentStepIdx, Math.max(0, filteredResults.length - 1));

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

  const renderFullMashalCard = (result: QuestionGradingResult, displayNumber: number) => {
    const { question, answerRecord, isCorrect, diagnosedErrorType } = result;
    const selectedOpt = question.options.find(o => o.id === answerRecord.selectedOptionId);
    const hasReading = Boolean(
      question.readingContentMarkdown && question.readingContentMarkdown.trim().length > 0
    );

    const mashalSpeechText = [
      question.mashalAnalogy ? `Analogía Mashal: ${question.mashalAnalogy}.` : '',
      question.stepByStepSolution ? `Solución paso a paso: ${question.stepByStepSolution}.` : '',
      question.goldenRule ? `Regla de oro: ${question.goldenRule}.` : '',
      question.examTip ? `Tip de examen: ${question.examTip}.` : ''
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <article
        key={question.id}
        className={`p-4 sm:p-6 rounded-3xl selah-card space-y-4 transition-all ${
          isCorrect ? 'border-emerald-500/30' : 'border-rose-400/45 dark:border-rose-500/40'
        }`}
      >
        {/* Cabecera de la pregunta */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800 text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-1 rounded-xl bg-slate-900 dark:bg-slate-800 text-white font-black text-xs">
              Pregunta #{displayNumber}
            </span>
            <span className="font-black text-cyan-700 dark:text-cyan-400">
              {question.subjectName}
            </span>
            {question.topic && (
              <>
                <span className="text-slate-400">›</span>
                <span className="text-slate-600 dark:text-slate-300 font-semibold">
                  {question.topic}
                </span>
              </>
            )}
            {question.pageReference && (
              <span className="px-2 py-0.5 rounded-lg bg-amber-500/15 text-amber-700 dark:text-amber-300 font-bold text-[10px]">
                📖 Pág. {question.pageReference}
              </span>
            )}
            {answerRecord.secondsSpent > 0 && (
              <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                ⏱️ {answerRecord.secondsSpent}s
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {isCorrect ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-black">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Acierto (+1.0)</span>
              </span>
            ) : (
              <>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-300 font-black">
                  <XCircle className="w-3.5 h-3.5" />
                  <span>{selectedOpt ? 'Fallo' : 'Sin responder'}</span>
                </span>
                <Badge
                  text={getErrorBadge(diagnosedErrorType).text}
                  variant={getErrorBadge(diagnosedErrorType).variant}
                />
              </>
            )}
          </div>
        </div>

        {/* Lectura Base si existe */}
        {hasReading && (
          <div className="rounded-2xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-500/30 p-3.5 space-y-1.5">
            <span className="text-[10px] font-black uppercase tracking-wider text-sky-700 dark:text-sky-300 inline-flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" />
              {question.readingTitle || 'Lectura Base de Referencia'}
            </span>
            <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line max-h-48 overflow-y-auto">
              {question.readingContentMarkdown}
            </p>
          </div>
        )}

        {/* Enunciado + Gráfico SVG */}
        <div className="space-y-3">
          <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-relaxed">
            <MathRenderer text={question.questionLatex} />
          </div>

          {question.diagramImageUrl && (
            <div className="flex justify-center py-1">
              <QuestionDiagramImage
                src={question.diagramImageUrl}
                alt={`Gráfico de ${question.topic || 'pregunta'}`}
                className="max-h-56 w-auto rounded-2xl bg-white p-2 border border-slate-200 dark:border-slate-700 shadow-xs"
              />
            </div>
          )}
        </div>

        {/* Todas las opciones A..D con Tu Respuesta, Clave Correcta y Diagnóstico de Trampas */}
        <div className="space-y-2">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
            Todas las Opciones y Análisis de Distractores
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {question.options.map(opt => {
              const isSelected = opt.id === answerRecord.selectedOptionId;
              const isWrongSelected = isSelected && !opt.isCorrect;

              return (
                <div
                  key={opt.id}
                  className={`p-3.5 rounded-2xl border space-y-1.5 ${
                    opt.isCorrect
                      ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-500/60 ring-1 ring-emerald-500/25'
                      : isWrongSelected
                      ? 'bg-rose-50 dark:bg-rose-500/10 border-rose-500/55 ring-1 ring-rose-500/25'
                      : 'bg-slate-50 dark:bg-slate-900/70 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      className={`w-7 h-7 rounded-xl text-xs font-black flex items-center justify-center shrink-0 ${
                        opt.isCorrect
                          ? 'bg-emerald-500 text-slate-950'
                          : isWrongSelected
                          ? 'bg-rose-500 text-white'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {opt.label}
                    </span>

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-start justify-between gap-2 flex-wrap">
                        <div
                          className={`text-xs sm:text-sm leading-snug ${
                            opt.isCorrect
                              ? 'font-bold text-emerald-900 dark:text-emerald-100'
                              : isWrongSelected
                              ? 'font-bold text-rose-900 dark:text-rose-100'
                              : 'text-slate-700 dark:text-slate-200'
                          }`}
                        >
                          <MathRenderer text={opt.textLatex} />
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          {isSelected && (
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                                opt.isCorrect
                                  ? 'bg-emerald-500/20 text-emerald-800 dark:text-emerald-200'
                                  : 'bg-rose-500/20 text-rose-800 dark:text-rose-200'
                              }`}
                            >
                              Tu respuesta
                            </span>
                          )}
                          {opt.isCorrect && (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 text-[10px] font-black">
                              ✓ Correcta
                            </span>
                          )}
                        </div>
                      </div>

                      {!opt.isCorrect && opt.cognitiveTrapType && (
                        <span className="inline-block px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-700 dark:text-rose-300 text-[10px] font-bold">
                          Trampa: {opt.cognitiveTrapType}
                        </span>
                      )}

                      {opt.explanationLatex && (
                        <div className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed pt-1 border-t border-slate-200/70 dark:border-slate-800">
                          <MathRenderer text={opt.explanationLatex} />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* BLOQUE COMPLETO DEL MÉTODO MASHAL */}
        <div className="rounded-2xl bg-slate-50 dark:bg-slate-950/85 border border-amber-500/30 p-4 space-y-3.5">
          <div className="flex items-center justify-between gap-2 flex-wrap border-b border-slate-200 dark:border-slate-800 pb-2">
            <span className="text-xs font-black uppercase tracking-wider text-amber-700 dark:text-amber-300 inline-flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              <span>Revisión Completa · Método Mashal</span>
            </span>

            {mashalSpeechText && (
              <SpeakTextButton
                speechKey={`mashal-rev-${summary.sessionId}-${question.id}`}
                text={mashalSpeechText}
                labelIdle="Escuchar explicación Mashal"
              />
            )}
          </div>

          {/* Solución Paso a Paso + Regla de Oro */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            {question.stepByStepSolution && (
              <div className="lg:col-span-2 p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                  📘 Solución Paso a Paso
                </span>
                <div className="text-xs sm:text-[13px] text-slate-800 dark:text-slate-100 leading-relaxed whitespace-pre-line">
                  <MathRenderer text={question.stepByStepSolution} />
                </div>
              </div>
            )}

            {question.goldenRule && (
              <div className="p-3.5 rounded-xl bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-300/60 dark:border-cyan-500/30 space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-cyan-700 dark:text-cyan-300 inline-flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>Regla de Oro</span>
                </span>
                <div className="text-xs sm:text-[13px] text-slate-900 dark:text-slate-100 font-semibold leading-relaxed">
                  <MathRenderer text={question.goldenRule} />
                </div>
              </div>
            )}
          </div>

          {/* 4 Dimensiones Mashal (Analogía, Trampa, Tip <60s, Pista 90s) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
            {question.mashalAnalogy && (
              <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-slate-900 border border-amber-300/60 dark:border-slate-800 border-l-4 border-l-amber-400 space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-400 inline-flex items-center gap-1.5">
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>Analogía Mashal (Ejemplo de la vida real)</span>
                </span>
                <div className="text-slate-800 dark:text-slate-100 italic leading-relaxed">
                  <MathRenderer text={question.mashalAnalogy} />
                </div>
              </div>
            )}

            {question.trapAnalysis && (
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-rose-600 dark:text-rose-400 inline-flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Análisis de la Trampa</span>
                </span>
                <div className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  <MathRenderer text={question.trapAnalysis} />
                </div>
              </div>
            )}

            {question.examTip && (
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Tip de Examen (&lt; 60s)</span>
                </span>
                <div className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  <MathRenderer text={question.examTip} />
                </div>
              </div>
            )}

            {question.lifelineHint && (
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-indigo-700 dark:text-indigo-400 inline-flex items-center gap-1.5">
                  <LifeBuoy className="w-3.5 h-3.5" />
                  <span>Pista Salvavidas (90s)</span>
                </span>
                <div className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  <MathRenderer text={question.lifelineHint} />
                </div>
              </div>
            )}
          </div>

          {/* Trazabilidad bibliográfica / legal */}
          {(question.bibliographicSource || question.legalCitation || question.pageReference) && (
            <div className="flex items-center gap-3 flex-wrap pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
              {question.bibliographicSource && (
                <span className="inline-flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5 text-amber-500" />
                  {question.bibliographicSource}
                </span>
              )}
              {question.pageReference && <span>• Pág. {question.pageReference}</span>}
              {question.legalCitation && (
                <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                  <Scale className="w-3.5 h-3.5" />
                  {question.legalCitation}
                </span>
              )}
            </div>
          )}
        </div>
      </article>
    );
  };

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
            className={`p-4 rounded-xl border ${
              gapResult.isAdmitted
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-500/50'
                : 'bg-white/80 dark:bg-slate-900/60 border-slate-300 dark:border-slate-700/60'
            }`}
          >
            <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 block">
              Distancia a la Nota Mínima
            </span>
            <span
              className={`text-2xl font-black ${
                gapResult.isAdmitted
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

        {/* Análisis de Fatiga */}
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
                      className={`text-base font-black ${
                        seg.accuracyPercentage >= 65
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

      {/* ===================================================================== */}
      {/* REVISIÓN COMPLETA DEL SIMULACRO EN FORMATO MASHAL                     */}
      {/* ===================================================================== */}
      <section className="space-y-4">
        <div className="p-4 rounded-3xl selah-card space-y-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                <Target className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                <span>Revisión del Simulacro en Formato Mashal ({summary.questionResults.length} preguntas)</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Repasa cada pregunta con gráficos SVG, explicación de las 4 opciones, solución paso a paso, regla de oro y analogía Mashal.
              </p>
            </div>

            {/* Selector de Modo: Paso a Paso vs Lista Completa */}
            <div className="flex items-center p-1 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs shrink-0">
              <button
                type="button"
                onClick={() => setReviewMode('MASHAL_STEP')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-black transition-all ${
                  reviewMode === 'MASHAL_STEP'
                    ? 'bg-amber-400 text-slate-950 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Paso a Paso Mashal</span>
              </button>
              <button
                type="button"
                onClick={() => setReviewMode('MASHAL_LIST')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-black transition-all ${
                  reviewMode === 'MASHAL_LIST'
                    ? 'bg-cyan-500 text-slate-950 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <ListChecks className="w-3.5 h-3.5" />
                <span>Ver Todas Juntas</span>
              </button>
            </div>
          </div>

          {/* Filtros rápidos */}
          <div className="flex items-center gap-2 flex-wrap text-xs">
            {[
              { id: 'ALL' as const, label: `Todas (${summary.questionResults.length})` },
              {
                id: 'WRONG' as const,
                label: `❌ Solo Fallos y Sin Responder (${summary.incorrectCount + summary.unansweredCount})`
              },
              { id: 'CORRECT' as const, label: `✅ Solo Aciertos (${summary.correctCount})` }
            ].map(f => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setReviewFilter(f.id);
                  setCurrentStepIdx(0);
                }}
                className={`px-3 py-1.5 rounded-xl border font-bold transition-all ${
                  reviewFilter === f.id
                    ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-700 dark:text-cyan-300'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Mapa interactivo de preguntas en modo Paso a Paso */}
          {reviewMode === 'MASHAL_STEP' && filteredResults.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap pt-2 border-t border-slate-200 dark:border-slate-800">
              {filteredResults.map((res, idx) => {
                const isActive = idx === safeStepIdx;
                const baseColor = res.isCorrect
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40'
                  : res.answerRecord.selectedOptionId
                  ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/40'
                  : 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/40';
                return (
                  <button
                    key={res.question.id}
                    type="button"
                    onClick={() => setCurrentStepIdx(idx)}
                    className={`w-8 h-8 rounded-xl border text-xs font-black transition-all ${baseColor} ${
                      isActive ? 'ring-2 ring-cyan-500 scale-105' : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Contenido de la Revisión Mashal */}
        {filteredResults.length === 0 ? (
          <div className="p-8 rounded-3xl selah-card text-center text-sm font-bold text-slate-500">
            No hay preguntas en este filtro. Cambia el filtro arriba para ver el resto del simulacro.
          </div>
        ) : reviewMode === 'MASHAL_STEP' ? (
          <div className="space-y-3">
            {renderFullMashalCard(
              filteredResults[safeStepIdx],
              summary.questionResults.findIndex(
                r => r.question.id === filteredResults[safeStepIdx].question.id
              ) + 1
            )}

            {/* Navegación Anterior / Siguiente */}
            <div className="flex items-center justify-between gap-3 p-3 rounded-2xl selah-card">
              <button
                type="button"
                disabled={safeStepIdx <= 0}
                onClick={() => setCurrentStepIdx(i => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 disabled:opacity-40 text-xs font-black text-slate-800 dark:text-white"
              >
                <ChevronLeft className="w-4 h-4" />
                Anterior
              </button>

              <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400">
                Revisando <strong className="text-slate-900 dark:text-white">{safeStepIdx + 1}</strong> de{' '}
                <strong className="text-cyan-600 dark:text-cyan-400">{filteredResults.length}</strong>
              </span>

              <button
                type="button"
                disabled={safeStepIdx >= filteredResults.length - 1}
                onClick={() => setCurrentStepIdx(i => Math.min(filteredResults.length - 1, i + 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-400 disabled:opacity-40 text-xs font-black text-slate-950"
              >
                Siguiente
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredResults.map(res =>
              renderFullMashalCard(
                res,
                summary.questionResults.findIndex(r => r.question.id === res.question.id) + 1
              )
            )}
          </div>
        )}
      </section>
    </div>
  );
};
