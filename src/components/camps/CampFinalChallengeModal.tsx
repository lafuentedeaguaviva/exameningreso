import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Download,
  Play,
  RotateCcw,
  ShieldCheck,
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
import { CampProgressHistoryService } from '../../domain/services/campProgressHistoryService';
import { MathRenderer } from '../socratic/MathRenderer';
import { QuestionDiagramImage } from '../shared/QuestionDiagramImage';
import { JoyfulBiblicalBlessingCard } from './JoyfulBiblicalBlessingCard';

interface CampFinalChallengeModalProps {
  readonly isOpen: boolean;
  readonly campId: string;
  readonly campName: string;
  readonly topics: ReadonlyArray<ResolvedCampTopicNode>;
  readonly onClose: () => void;
  readonly onPassed: (scorePct: number) => void;
  readonly onDownloadDiploma?: (finalExamScorePct: number) => void;
}

interface TaggedFinalQuestion {
  readonly topicId: string;
  readonly topicTitle: string;
  readonly question: CampPracticeQuestion;
}

const PASSING_THRESHOLD_PCT = 75;
const TOTAL_FINAL_QUESTIONS = 10;

function resolveMedal(scorePct: number): {
  readonly emoji: string;
  readonly label: string;
  readonly badgeClass: string;
} {
  if (scorePct >= 95) {
    return {
      emoji: '🥇',
      label: 'Medalla de Oro (Excelencia)',
      badgeClass: 'bg-amber-400/25 text-amber-800 dark:text-amber-200 border-amber-400'
    };
  }
  if (scorePct >= 85) {
    return {
      emoji: '🥈',
      label: 'Medalla de Plata (Destacado)',
      badgeClass: 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100 border-slate-400'
    };
  }
  if (scorePct >= PASSING_THRESHOLD_PCT) {
    return {
      emoji: '🥉',
      label: 'Medalla de Bronce (Certificado)',
      badgeClass: 'bg-orange-400/20 text-orange-800 dark:text-orange-200 border-orange-400'
    };
  }
  return {
    emoji: '💪',
    label: 'Aún sin certificar (Meta ≥ 75%)',
    badgeClass: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-400'
  };
}

export const CampFinalChallengeModal: React.FC<CampFinalChallengeModalProps> = ({
  isOpen,
  campId,
  campName,
  topics,
  onClose,
  onPassed,
  onDownloadDiploma
}) => {
  const [phase, setPhase] = useState<'COVER' | 'EXAM' | 'RESULT'>('COVER');
  const [seedNonce, setSeedNonce] = useState<number>(0);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [answersRecord, setAnswersRecord] = useState<
    ReadonlyArray<{ readonly topicId: string; readonly topicTitle: string; readonly isCorrect: boolean }>
  >([]);
  const [finishedScorePct, setFinishedScorePct] = useState<number | null>(null);

  const lessonTopics = useMemo(
    () => topics.filter(t => t.nodeKind !== 'GAME_LAB'),
    [topics]
  );

  const questions: ReadonlyArray<TaggedFinalQuestion> = useMemo(() => {
    const sourceTopics = lessonTopics.length > 0 ? lessonTopics : topics;
    if (!isOpen || sourceTopics.length === 0) return [];
    const mixed: TaggedFinalQuestion[] = [];
    for (let i = 0; i < TOTAL_FINAL_QUESTIONS; i++) {
      const topic = sourceTopics[i % sourceTopics.length];
      const batch = CampsCurriculumService.generatePracticeQuestions(topic, 1);
      if (batch[0]) {
        mixed.push({
          topicId: topic.id,
          topicTitle: topic.title,
          question: {
            ...batch[0],
            id: `${batch[0].id}-final-${seedNonce}-${i}`
          }
        });
      }
    }
    return mixed;
  }, [isOpen, lessonTopics, topics, seedNonce]);

  const topicBreakdown = useMemo(() => {
    const map = new Map<string, { title: string; correct: number; total: number }>();
    answersRecord.forEach(item => {
      const prev = map.get(item.topicId) || { title: item.topicTitle, correct: 0, total: 0 };
      map.set(item.topicId, {
        title: item.topicTitle,
        correct: prev.correct + (item.isCorrect ? 1 : 0),
        total: prev.total + 1
      });
    });
    return Array.from(map.entries()).map(([id, data]) => ({
      topicId: id,
      ...data,
      pct: Math.round((data.correct / Math.max(1, data.total)) * 100)
    }));
  }, [answersRecord]);

  if (!isOpen) return null;

  const currentItem = questions[currentIdx];
  const currentQ = currentItem?.question;
  const correctCount = answersRecord.filter(a => a.isCorrect).length;
  const passed = finishedScorePct !== null && finishedScorePct >= PASSING_THRESHOLD_PCT;
  const medal = resolveMedal(finishedScorePct ?? 0);

  const handleSelectOption = (optionId: string, isCorrect: boolean) => {
    if (selectedOptionId || !currentItem) return;
    setSelectedOptionId(optionId);
    setAnswersRecord(prev => [
      ...prev,
      {
        topicId: currentItem.topicId,
        topicTitle: currentItem.topicTitle,
        isCorrect
      }
    ]);
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOptionId(null);
      return;
    }
    const total = Math.max(1, questions.length);
    const pct = Math.round((correctCount / total) * 100);
    const didPass = pct >= PASSING_THRESHOLD_PCT;
    CampProgressHistoryService.recordFinalExamAttempt(campId, pct, correctCount, total, didPass);
    setFinishedScorePct(pct);
    setPhase('RESULT');
    if (didPass) {
      CampScheduleService.recordFinalChallengePassed(campId, pct);
      onPassed(pct);
    }
  };

  const handleRetry = () => {
    setSeedNonce(prev => prev + 1);
    setCurrentIdx(0);
    setSelectedOptionId(null);
    setAnswersRecord([]);
    setFinishedScorePct(null);
    setPhase('EXAM');
  };

  const content = (
    <div
      className="fixed inset-0 z-[110] bg-slate-950/85 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="w-full sm:max-w-xl max-h-[96vh] flex flex-col bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="px-4 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 shrink-0 bg-gradient-to-r from-amber-500/10 via-transparent to-emerald-500/10">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <Trophy className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400 block">
                Examen Final de Certificación (Meta ≥ {PASSING_THRESHOLD_PCT}%)
              </span>
              <h2 className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                {campName}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 flex items-center justify-center shrink-0"
            aria-label="Cerrar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div
          className={`flex-1 overflow-y-auto ${
            phase === 'EXAM' ? 'p-3 sm:p-4 space-y-2.5' : 'p-4 sm:p-5 space-y-4'
          }`}
        >
          {phase === 'COVER' && (
            <div className="space-y-4 text-center py-2">
              <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-tr from-amber-400 via-yellow-300 to-emerald-400 text-slate-950 flex items-center justify-center shadow-lg">
                <ShieldCheck className="w-9 h-9" />
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  Demuestra tu dominio en {campName}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                  Responderás <strong>{TOTAL_FINAL_QUESTIONS} preguntas integradoras</strong> mezcladas de todos los temas del campamento para certificar tu Diploma PDF oficial.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2.5 rounded-2xl bg-orange-50 dark:bg-orange-950/25 border border-orange-300/60 dark:border-orange-800">
                  <div className="text-xl">🥉</div>
                  <div className="text-[11px] font-black text-slate-800 dark:text-slate-100">Bronce</div>
                  <div className="text-[10px] font-bold text-slate-500">75% – 84%</div>
                </div>
                <div className="p-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800/70 border border-slate-300 dark:border-slate-700">
                  <div className="text-xl">🥈</div>
                  <div className="text-[11px] font-black text-slate-800 dark:text-slate-100">Plata</div>
                  <div className="text-[10px] font-bold text-slate-500">85% – 94%</div>
                </div>
                <div className="p-2.5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-400/70 dark:border-amber-700">
                  <div className="text-xl">🥇</div>
                  <div className="text-[11px] font-black text-slate-800 dark:text-slate-100">Oro</div>
                  <div className="text-[10px] font-bold text-slate-500">95% – 100%</div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-left space-y-1.5">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
                  Temas evaluados en este examen:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {topics.map(t => (
                    <span
                      key={t.id}
                      className="px-2.5 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-700 dark:text-slate-200"
                    >
                      {t.order}. {t.title}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {phase === 'EXAM' && currentQ && currentItem && (
            <>
              <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-500">
                <span>
                  Pregunta {currentIdx + 1} de {questions.length}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-[10px] font-black truncate max-w-[190px]">
                  {currentItem.topicTitle}
                </span>
                <span className="text-emerald-600 dark:text-emerald-400 shrink-0">
                  ✓ {correctCount}
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-emerald-500 transition-all"
                  style={{ width: `${Math.round(((currentIdx + 1) / questions.length) * 100)}%` }}
                />
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-relaxed overflow-x-auto">
                  <MathRenderer text={currentQ.questionLatex} />
                </div>
                {currentQ.diagramImageUrl && (
                  <div className="max-w-[300px] mx-auto">
                    <QuestionDiagramImage src={currentQ.diagramImageUrl} alt={campName} />
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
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
                      styleClass =
                        'bg-slate-50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 opacity-55';
                    }
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={showState}
                      onClick={() => handleSelectOption(opt.id, opt.isCorrect)}
                      className={`w-full min-h-[42px] px-3 py-2 rounded-xl border-2 text-left flex items-center gap-2.5 transition-all ${styleClass}`}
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
          )}

          {phase === 'RESULT' && (
            <div className="py-2 text-center space-y-4">
              <div
                className={`w-16 h-16 mx-auto rounded-3xl flex items-center justify-center shadow-lg text-3xl ${
                  passed
                    ? 'bg-gradient-to-tr from-amber-400 to-emerald-400 text-slate-950'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {passed ? medal.emoji : <Award className="w-8 h-8" />}
              </div>

              <div className="space-y-1.5">
                <span
                  className={`inline-block px-3 py-1 rounded-full border text-xs font-black ${medal.badgeClass}`}
                >
                  {medal.emoji} {medal.label}
                </span>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  {passed ? '¡Certificación Aprobada!' : '¡Casi lo logras! Refuerza y reintenta'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  Nota Final: <strong>{finishedScorePct}%</strong> ({correctCount}/{questions.length} correctas). Meta: <strong>{PASSING_THRESHOLD_PCT}%</strong>.
                </p>
              </div>

              <JoyfulBiblicalBlessingCard seedKey={`${campId}-${finishedScorePct ?? 0}`} />

              {/* Desglose por tema */}
              {topicBreakdown.length > 0 && (
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-left space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
                    Desglose por tema del campamento:
                  </span>
                  {topicBreakdown.map(tb => (
                    <div key={tb.topicId} className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-slate-800 dark:text-slate-200 truncate pr-2">
                          {tb.title}
                        </span>
                        <span
                          className={
                            tb.pct >= 75
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-rose-600 dark:text-rose-400'
                          }
                        >
                          {tb.correct}/{tb.total} ({tb.pct}%)
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full ${tb.pct >= 75 ? 'bg-emerald-500' : 'bg-rose-500'}`}
                          style={{ width: `${tb.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {passed && onDownloadDiploma && finishedScorePct !== null && (
                <button
                  type="button"
                  onClick={() => onDownloadDiploma(finishedScorePct)}
                  className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg"
                >
                  <Download className="w-4 h-4" />
                  <span>Descargar Diploma PDF con Nota ({finishedScorePct}%)</span>
                </button>
              )}

              {!passed && (
                <button
                  type="button"
                  onClick={handleRetry}
                  className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reintentar Examen con preguntas nuevas</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-2.5 sm:p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/90 shrink-0">
          {phase === 'COVER' && (
            <button
              type="button"
              onClick={() => setPhase('EXAM')}
              className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-400 to-emerald-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Comenzar Examen de Certificación (10 preg.)</span>
            </button>
          )}
          {phase === 'EXAM' && (
            <button
              type="button"
              disabled={!selectedOptionId}
              onClick={handleNext}
              className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-400 to-emerald-400 disabled:opacity-40 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg"
            >
              <span>
                {currentIdx < questions.length - 1
                  ? 'Siguiente Pregunta'
                  : 'Finalizar y Ver Mi Medalla'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
          {phase === 'RESULT' && (
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3.5 px-5 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-black text-sm"
            >
              Volver al Campamento
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(content, document.body);
};
