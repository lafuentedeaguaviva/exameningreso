import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  Trophy,
  X,
  XCircle
} from 'lucide-react';
import {
  CampPracticeQuestion,
  CampsCurriculumService,
  ResolvedCampTopicNode
} from '../../domain/services/campsCurriculumService';
import { CampScheduleService } from '../../domain/services/campScheduleService';
import { MathRenderer } from '../socratic/MathRenderer';
import { QuestionDiagramImage } from '../shared/QuestionDiagramImage';

interface CampFinalChallengeModalProps {
  readonly isOpen: boolean;
  readonly campId: string;
  readonly campName: string;
  readonly topics: ReadonlyArray<ResolvedCampTopicNode>;
  readonly onClose: () => void;
  readonly onPassed: (scorePct: number) => void;
}

const PASSING_THRESHOLD_PCT = 75;
const TOTAL_FINAL_QUESTIONS = 8;

export const CampFinalChallengeModal: React.FC<CampFinalChallengeModalProps> = ({
  isOpen,
  campId,
  campName,
  topics,
  onClose,
  onPassed
}) => {
  const [seedNonce, setSeedNonce] = useState<number>(0);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [finishedScorePct, setFinishedScorePct] = useState<number | null>(null);

  const questions: ReadonlyArray<CampPracticeQuestion> = useMemo(() => {
    if (!isOpen || topics.length === 0) return [];
    const mixed: CampPracticeQuestion[] = [];
    for (let i = 0; i < TOTAL_FINAL_QUESTIONS; i++) {
      const topic = topics[i % topics.length];
      const batch = CampsCurriculumService.generatePracticeQuestions(topic, 1);
      if (batch[0]) {
        mixed.push({
          ...batch[0],
          id: `${batch[0].id}-final-${seedNonce}-${i}`
        });
      }
    }
    return mixed;
  }, [isOpen, topics, seedNonce]);

  if (!isOpen) return null;

  const currentQ = questions[currentIdx];
  const passed = finishedScorePct !== null && finishedScorePct >= PASSING_THRESHOLD_PCT;

  const handleSelectOption = (optionId: string, isCorrect: boolean) => {
    if (selectedOptionId) return;
    setSelectedOptionId(optionId);
    if (isCorrect) setCorrectCount(prev => prev + 1);
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOptionId(null);
      return;
    }
    const total = Math.max(1, questions.length);
    const pct = Math.round((correctCount / total) * 100);
    setFinishedScorePct(pct);
    if (pct >= PASSING_THRESHOLD_PCT) {
      CampScheduleService.recordFinalChallengePassed(campId, pct);
      onPassed(pct);
    }
  };

  const handleRetry = () => {
    setSeedNonce(prev => prev + 1);
    setCurrentIdx(0);
    setSelectedOptionId(null);
    setCorrectCount(0);
    setFinishedScorePct(null);
  };

  const content = (
    <div
      className="fixed inset-0 z-[110] bg-slate-950/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="w-full sm:max-w-xl max-h-[92vh] flex flex-col bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
      >
        <div className="px-4 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <Trophy className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-black uppercase text-amber-600 dark:text-amber-400 block">
                Reto Final del Diploma (Meta ≥ {PASSING_THRESHOLD_PCT}%)
              </span>
              <h2 className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                {campName}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500"
            aria-label="Cerrar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {finishedScorePct === null && currentQ ? (
            <>
              <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                <span>
                  Pregunta {currentIdx + 1} de {questions.length} (temas mezclados)
                </span>
                <span className="text-emerald-600 dark:text-emerald-400">
                  Aciertos: {correctCount}
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-emerald-500 transition-all"
                  style={{ width: `${Math.round(((currentIdx + 1) / questions.length) * 100)}%` }}
                />
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-relaxed overflow-x-auto">
                  <MathRenderer text={currentQ.questionLatex} />
                </div>
                {currentQ.diagramImageUrl && (
                  <div className="max-w-[300px] mx-auto">
                    <QuestionDiagramImage src={currentQ.diagramImageUrl} alt={campName} />
                  </div>
                )}
              </div>

              <div className="space-y-2">
                {currentQ.options.map(opt => {
                  const isPicked = selectedOptionId === opt.id;
                  const showState = Boolean(selectedOptionId);
                  let styleClass =
                    'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-amber-400 text-slate-900 dark:text-white';
                  if (showState) {
                    if (opt.isCorrect) {
                      styleClass =
                        'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-950 dark:text-emerald-200';
                    } else if (isPicked) {
                      styleClass =
                        'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-950 dark:text-rose-200';
                    } else {
                      styleClass = 'bg-slate-50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 opacity-55';
                    }
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={showState}
                      onClick={() => handleSelectOption(opt.id, opt.isCorrect)}
                      className={`w-full min-h-[46px] px-3.5 py-3 rounded-2xl border-2 text-left flex items-center gap-3 transition-all ${styleClass}`}
                    >
                      <span className="w-7 h-7 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-black flex items-center justify-center shrink-0">
                        {opt.label}
                      </span>
                      <div className="flex-1 text-sm font-semibold overflow-x-auto">
                        <MathRenderer text={opt.textLatex} />
                      </div>
                      {showState && opt.isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                      )}
                      {showState && isPicked && !opt.isCorrect && (
                        <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="py-4 text-center space-y-4">
              <div
                className={`w-16 h-16 mx-auto rounded-3xl flex items-center justify-center shadow-lg ${
                  passed
                    ? 'bg-gradient-to-tr from-amber-400 to-emerald-400 text-slate-950'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Award className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  {passed ? '¡Diploma PDF Verificable Desbloqueado! 🏅' : '¡Casi lo logras! Intenta otra vez'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  Puntaje del Reto Final: <strong>{finishedScorePct}%</strong> ({correctCount}/{questions.length} correctas). Meta: <strong>{PASSING_THRESHOLD_PCT}%</strong>.
                </p>
              </div>
              {!passed && (
                <button
                  type="button"
                  onClick={handleRetry}
                  className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reintentar Reto Final con preguntas nuevas</span>
                </button>
              )}
            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/90 shrink-0">
          {finishedScorePct === null ? (
            <button
              type="button"
              disabled={!selectedOptionId}
              onClick={handleNext}
              className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-400 to-emerald-400 disabled:opacity-40 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg"
            >
              <span>
                {currentIdx < questions.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultado del Reto Final'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3.5 px-5 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-black text-sm"
            >
              {passed ? 'Volver para Descargar mi Diploma PDF' : 'Volver al Campamento'}
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(content, document.body) : content;
};
