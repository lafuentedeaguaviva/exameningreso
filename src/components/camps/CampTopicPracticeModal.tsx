import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  CampPracticeQuestion,
  CampsCurriculumService,
  ResolvedCampTopicNode
} from '../../domain/services/campsCurriculumService';
import { MathRenderer } from '../socratic/MathRenderer';
import { QuestionDiagramImage } from '../shared/QuestionDiagramImage';
import { TouchScratchpadCanvas } from '../tools/TouchScratchpadCanvas';
import { LessonComicStrip } from './LessonComicStrip';
import { StepByStepRevealExample } from './StepByStepRevealExample';
import {
  InlineVerticalMathExercise,
  InlineVerticalOp
} from './InlineVerticalMathExercise';
import { loadRichCampLesson, type RichCampLessonContent } from '../../data/richCampLessonLoader';
import { speechSynthesisWrapper } from '../../infrastructure/speech/speechSynthesisWrapper';
import { StudyToolId } from '../../domain/services/studyToolsRegistryService';
import { resolveInteractiveToolForCampTopic } from '../../domain/services/campTopicToolMapper';
import { CampProgressHistoryService } from '../../domain/services/campProgressHistoryService';
import { CampWorksheetModal } from './CampWorksheetModal';
import { SpeakTextButton } from '../common/SpeakTextButton';
import { InteractiveBorrowSubtractionBoard } from './InteractiveBorrowSubtractionBoard';
import { InteractiveTopicStepBoard } from './InteractiveTopicStepBoard';
import {
  X,
  CheckCircle2,
  XCircle,
  Lightbulb,
  ArrowRight,
  RotateCcw,
  Award,
  Zap,
  Volume2,
  ShieldAlert,
  PenTool,
  BookOpen,
  Printer,
  Flame
} from 'lucide-react';

interface CampTopicPracticeModalProps {
  readonly topic: ResolvedCampTopicNode | null;
  readonly campName?: string;
  readonly studentName?: string;
  readonly isSufficiencyBypass: boolean;
  readonly onOpenStudyTool?: (toolId: StudyToolId) => void;
  readonly onClose: () => void;
  readonly onFinished: (result: { readonly mastered: boolean; readonly scorePct: number }) => void;
}

export const CampTopicPracticeModal: React.FC<CampTopicPracticeModalProps> = ({
  topic,
  campName = 'Campamento SELAH',
  studentName,
  isSufficiencyBypass,
  onOpenStudyTool,
  onClose,
  onFinished
}) => {
  const [phase, setPhase] = useState<'MICRO_LESSON' | 'PRACTICE' | 'SUMMARY'>(() =>
    isSufficiencyBypass ? 'PRACTICE' : 'MICRO_LESSON'
  );
  const [seedNonce, setSeedNonce] = useState<number>(0);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [showScratchpad, setShowScratchpad] = useState<boolean>(false);
  const [showLessonCheatSheet, setShowLessonCheatSheet] = useState<boolean>(false);
  const [miniCheckPick, setMiniCheckPick] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [comboStreak, setComboStreak] = useState<number>(0);
  const [earnedXp, setEarnedXp] = useState<number>(0);
  const [worksheetModalState, setWorksheetModalState] = useState<{
    readonly open: boolean;
    readonly tab: 'PRINT' | 'CHECK';
    readonly count: number;
  }>({ open: false, tab: 'PRINT', count: 10 });
  const [finalScorePct, setFinalScorePct] = useState<number>(0);
  const [didMaster, setDidMaster] = useState<boolean>(false);
  const [selectedAliyaNumber, setSelectedAliyaNumber] = useState<number | null>(null);
  const [richLesson, setRichLesson] = useState<RichCampLessonContent | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    if (!topic?.id) {
      setRichLesson(undefined);
      return;
    }
    loadRichCampLesson(topic.id)
      .then(loaded => {
        if (!cancelled) setRichLesson(loaded);
      })
      .catch(() => {
        if (!cancelled) setRichLesson(undefined);
      });
    return () => {
      cancelled = true;
    };
  }, [topic?.id]);

  const questions: ReadonlyArray<CampPracticeQuestion> = useMemo(() => {
    if (!topic) return [];
    if (topic.parashaMeta && selectedAliyaNumber !== null) {
      return CampsCurriculumService.generateAliyaPracticeQuestions(
        topic.parashaMeta.id,
        selectedAliyaNumber,
        5
      );
    }
    return CampsCurriculumService.generatePracticeQuestions(topic, 5);
  }, [topic, seedNonce, selectedAliyaNumber]);

  if (!topic) return null;

  const currentQ = questions[currentIdx];
  const inlineVerticalOp: InlineVerticalOp | null =
    topic.id === 'tema-mat-bas-suma'
      ? 'SUM'
      : topic.id === 'tema-mat-bas-resta' || topic.id === 'tema-mat-bas-resta-prestamo'
        ? 'SUB'
        : topic.id === 'tema-mat-bas-mult'
          ? 'MUL'
          : topic.id === 'tema-mat-bas-div'
            ? 'DIV'
            : null;
  const thresholdPct = isSufficiencyBypass ? 80 : topic.unlockThresholdPct;
  const selectedOpt = currentQ?.options.find(o => o.id === selectedOptionId) || null;

  const handleSelectOption = (optionId: string, isCorrect: boolean) => {
    if (selectedOptionId) return;
    setSelectedOptionId(optionId);
    if (isCorrect) {
      setCorrectCount(prev => prev + 1);
      setComboStreak(prev => {
        const nextStreak = prev + 1;
        setEarnedXp(xp => xp + 20 + (nextStreak > 1 ? (nextStreak - 1) * 10 : 0));
        return nextStreak;
      });
    } else {
      setComboStreak(0);
    }
  };

  const handleNext = async () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOptionId(null);
      setShowHint(false);
      return;
    }

    const total = Math.max(1, questions.length);
    const scorePct = Math.round((correctCount / total) * 100);
    CampProgressHistoryService.recordTopicAttempt(topic.id, scorePct, total, topic.campId);
    const res = await CampsCurriculumService.recordTopicAttempt(topic.id, scorePct, {
      isSufficiencyBypass,
      unlockThresholdPct: topic.unlockThresholdPct
    });
    setFinalScorePct(scorePct);
    setDidMaster(res.mastered);
    setPhase('SUMMARY');
    onFinished({ mastered: res.mastered, scorePct });
  };

  const handleRetryFreshTwins = () => {
    setSeedNonce(prev => prev + 1);
    setCurrentIdx(0);
    setSelectedOptionId(null);
    setShowHint(false);
    setCorrectCount(0);
    setComboStreak(0);
    setEarnedXp(0);
    setPhase('PRACTICE');
  };

  const modalContent = (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div
        className={`w-full ${
          phase === 'MICRO_LESSON' ? 'sm:max-w-3xl' : 'sm:max-w-xl'
        } max-h-[96vh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-white dark:bg-slate-900 border-t sm:border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden transition-all`}
      >
        {/* Header táctil compacto */}
        <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 shrink-0">
          <div className="min-w-0">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block">
              {isSufficiencyBypass
                ? `⚡ Prueba Rápida de Suficiencia (Meta ≥ ${thresholdPct}%)`
                : `Paso ${topic.order} • Meta para desbloquear: ${thresholdPct}%`}
            </span>
            <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
              {topic.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white flex items-center justify-center shrink-0"
            aria-label="Cerrar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Indicador visual simple de 3 pasos: 1. Aprende -> 2. Practica -> 3. ¡Listo! */}
        <div className="px-4 py-1.5 bg-slate-50/90 dark:bg-slate-950/90 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-[11px] font-black shrink-0">
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <span
              className={`px-2 py-0.5 rounded-full ${
                phase === 'MICRO_LESSON'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
              }`}
            >
              1. Aprende
            </span>
            <span className="text-slate-400">→</span>
            <span
              className={`px-2 py-0.5 rounded-full ${
                phase === 'PRACTICE'
                  ? 'bg-emerald-500 text-slate-950'
                  : phase === 'SUMMARY'
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
              }`}
            >
              2. Practica (5 ej.)
            </span>
            <span className="text-slate-400">→</span>
            <span
              className={`px-2 py-0.5 rounded-full ${
                phase === 'SUMMARY'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
              }`}
            >
              3. ¡Listo!
            </span>
          </div>
          {phase === 'MICRO_LESSON' && (
            <button
              type="button"
              onClick={() => setPhase('PRACTICE')}
              className="text-amber-600 dark:text-amber-400 hover:underline inline-flex items-center gap-1 shrink-0"
            >
              <Zap className="w-3 h-3" />
              <span>Ya sé, practicar</span>
            </button>
          )}
        </div>

        {/* Cuerpo compacto en modo práctica para caber en 1 pantalla sin scroll */}
        <div
          className={`flex-1 overflow-y-auto ${
            phase === 'PRACTICE' ? 'p-3 sm:p-4 space-y-2.5' : 'p-4 sm:p-5 space-y-4'
          }`}
        >
          {phase === 'MICRO_LESSON' && (
            <div className="space-y-4">
              {/* Cabecera de Explicación Completa + Audio */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200/80 dark:border-slate-800">
                <span className="text-[11px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  📖 Explicación Completa del Tema (Paso a paso, cero saltos)
                </span>
                <SpeakTextButton
                  speechKey={`lesson-full-${topic.id}`}
                  text={[
                    topic.title,
                    richLesson?.realWorldHook || '',
                    ...(richLesson?.deepExplanation?.paragraphs || []),
                    topic.microLessonSummary,
                    `Regla de oro: ${topic.goldenRule}`,
                    ...(richLesson?.detailedSteps.map(s => `${s.title}. ${s.detail}`) || [])
                  ].join('. ')}
                  labelIdle="Escuchar explicación"
                  labelActive="Pausar audio"
                />
              </div>

              {/* 1. ¿QUÉ ES? + EXPLICACIÓN PROFUNDA + PIZARRA INTERACTIVA + DIBUJO */}
              <div className="space-y-3.5 animate-fadeIn">
                  {topic.parashaMeta && (
                    <div className="space-y-3">
                      <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-50 to-yellow-50/70 dark:from-amber-950/40 dark:to-slate-900 border border-amber-300/80 dark:border-amber-700/60 space-y-2.5">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <div>
                            <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 dark:text-amber-300 block">
                              📜 Parashá #{topic.parashaMeta.number} • {topic.parashaMeta.bookName}
                            </span>
                            <h4 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                              <span>{topic.parashaMeta.nameEs}</span>
                              <span dir="rtl" className="text-xl text-amber-700 dark:text-amber-300 font-bold">
                                {topic.parashaMeta.nameHe}
                              </span>
                            </h4>
                            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                              Significado literal: <strong>"{topic.parashaMeta.meaningEs}"</strong>
                            </span>
                          </div>
                          {speechSynthesisWrapper.isSupported() && (
                            <button
                              type="button"
                              onClick={() =>
                                speechSynthesisWrapper.toggleSpeakHebrew(
                                  `parasha-title-${topic.parashaMeta!.id}`,
                                  topic.parashaMeta!.nameHe
                                )
                              }
                              className="w-full sm:w-auto min-h-[42px] px-3.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-900 dark:text-amber-200 text-xs font-black inline-flex items-center justify-center gap-1.5"
                            >
                              <Volume2 className="w-4 h-4 shrink-0" />
                              <span>🔊 Escuchar</span>
                            </button>
                          )}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                          <div className="p-2.5 rounded-xl bg-white/90 dark:bg-slate-950/80 border border-amber-200 dark:border-amber-800/50">
                            <span className="text-[10px] font-black uppercase text-amber-700 dark:text-amber-400 block">📜 Torá</span>
                            <strong className="text-xs text-slate-900 dark:text-white">{topic.parashaMeta.torahRef}</strong>
                          </div>
                          <div className="p-2.5 rounded-xl bg-white/90 dark:bg-slate-950/80 border border-indigo-200 dark:border-indigo-800/50">
                            <span className="text-[10px] font-black uppercase text-indigo-700 dark:text-indigo-400 block">📖 Haftará</span>
                            <strong className="text-xs text-slate-900 dark:text-white">{topic.parashaMeta.haftaraRef}</strong>
                          </div>
                          <div className="p-2.5 rounded-xl bg-white/90 dark:bg-slate-950/80 border border-emerald-200 dark:border-emerald-800/50">
                            <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-400 block">✨ Brit Hadashá</span>
                            <strong className="text-xs text-slate-900 dark:text-white">{topic.parashaMeta.britHadashaRef}</strong>
                          </div>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                          <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
                            🗓️ Las 7 Aliyot (Domingo a Shabat) — Toca una Aliyá para practicarla
                          </span>
                          {selectedAliyaNumber !== null && (
                            <button
                              type="button"
                              onClick={() => setSelectedAliyaNumber(null)}
                              className="self-start sm:self-auto px-2.5 py-1 rounded-lg bg-slate-200/80 dark:bg-slate-800 text-[11px] font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
                            >
                              Ver Parashá completa
                            </button>
                          )}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                          {topic.parashaMeta.aliyot.map((aliyaRef, aIdx) => {
                            const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Shabat'];
                            const aliyaNum = aIdx + 1;
                            const isSelected = selectedAliyaNumber === aliyaNum;
                            return (
                              <button
                                key={aIdx}
                                type="button"
                                onClick={() => setSelectedAliyaNumber(aliyaNum)}
                                className={`min-h-[44px] px-3 py-2 rounded-xl border flex items-center justify-between gap-2 text-left transition-all ${
                                  isSelected
                                    ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-500 ring-2 ring-amber-400/40'
                                    : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-amber-400'
                                }`}
                              >
                                <span className="font-black text-amber-700 dark:text-amber-400">
                                  {aliyaNum}ª Aliyá ({dayNames[aIdx]})
                                </span>
                                <span className="font-semibold text-slate-800 dark:text-slate-200">{aliyaRef}</span>
                              </button>
                            );
                          })}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              const targetAliya = selectedAliyaNumber ?? 1;
                              setSelectedAliyaNumber(targetAliya);
                              setCurrentIdx(0);
                              setSelectedOptionId(null);
                              setShowHint(false);
                              setCorrectCount(0);
                              setComboStreak(0);
                              setEarnedXp(0);
                              setSeedNonce((prev) => prev + 1);
                              setPhase('PRACTICE');
                            }}
                            className="min-h-[44px] w-full px-3 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-black text-xs shadow-sm transition-colors"
                          >
                            {selectedAliyaNumber !== null
                              ? `Practicar ${selectedAliyaNumber}ª Aliyá (5 preguntas)`
                              : 'Practicar 1ª Aliyá (5 preguntas)'}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedAliyaNumber(null);
                              setCurrentIdx(0);
                              setSelectedOptionId(null);
                              setShowHint(false);
                              setCorrectCount(0);
                              setComboStreak(0);
                              setEarnedXp(0);
                              setSeedNonce((prev) => prev + 1);
                              setPhase('PRACTICE');
                            }}
                            className="min-h-[44px] w-full px-3 py-2 rounded-xl bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 text-white font-bold text-xs shadow-sm transition-colors"
                          >
                            Practicar Parashá Completa
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  <LessonComicStrip
                    topicId={topic.id}
                    topicTitle={topic.title}
                    microLessonSummary={topic.microLessonSummary}
                    goldenRule={topic.goldenRule}
                    mashalAnalogy={topic.mashalAnalogy}
                    topTrapWarning={topic.topTrapWarning}
                    customComic={richLesson?.comic}
                  />

                  {richLesson?.realWorldHook && (
                    <div className="p-3.5 rounded-2xl bg-sky-50/90 dark:bg-sky-950/35 border border-sky-200 dark:border-sky-800/70 space-y-1">
                      <span className="text-[10px] font-black uppercase tracking-wider text-sky-700 dark:text-sky-300 block">
                        🌎 ¿Para qué te sirve esto en la vida real?
                      </span>
                      <div className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
                        <MathRenderer text={richLesson.realWorldHook} />
                      </div>
                    </div>
                  )}

                  {richLesson?.deepExplanation ? (
                    <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-800/60 space-y-2.5">
                      <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300 block">
                        🧠 {richLesson.deepExplanation.title}
                      </span>
                      <div className="space-y-2 text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                        {richLesson.deepExplanation.paragraphs.map((paragraph, pIdx) => (
                          <p key={pIdx}>
                            <MathRenderer text={paragraph} />
                          </p>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-800/60 space-y-2.5">
                      <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300 block">
                        🧠 ¿Por qué funciona esto y cómo pensarlo desde cero?
                      </span>
                      <div className="space-y-2 text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                        <p>
                          <MathRenderer text={topic.microLessonSummary} />
                        </p>
                        {topic.mashalAnalogy && (
                          <p>
                            <MathRenderer text={`**Imagínalo así:** ${topic.mashalAnalogy}`} />
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {richLesson?.interactiveVisualKey === 'BORROW_SUBTRACTION' ? (
                    <InteractiveBorrowSubtractionBoard />
                  ) : (
                    richLesson?.detailedSteps &&
                    richLesson.detailedSteps.length > 0 && (
                      <InteractiveTopicStepBoard
                        key={`board-${topic.id}`}
                        topicTitle={topic.title}
                        goldenRule={topic.goldenRule}
                        steps={richLesson.detailedSteps}
                        workedExample={richLesson.progressiveExamples?.[0]}
                      />
                    )
                  )}

                  {(richLesson?.visualDiagramUrl || questions[0]?.diagramImageUrl) && (
                    <div className="p-3 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5">
                      <span className="text-[10px] font-black uppercase text-slate-500 block text-center">
                        👀 Míralo en dibujo paso a paso
                      </span>
                      <div className="max-w-[330px] mx-auto">
                        <QuestionDiagramImage
                          src={richLesson?.visualDiagramUrl || questions[0].diagramImageUrl!}
                          alt={topic.title}
                        />
                      </div>
                      {richLesson?.visualDiagramCaption && (
                        <p className="text-[11px] font-bold text-center text-slate-600 dark:text-slate-300">
                          {richLesson.visualDiagramCaption}
                        </p>
                      )}
                    </div>
                  )}
              </div>

              {/* 2. LA RECETA Y REGLA DE ORO */}
              <div className="space-y-3.5">
                  <div className="p-5 rounded-2xl bg-amber-50/90 dark:bg-amber-950/35 border-2 border-amber-300 dark:border-amber-700 space-y-2">
                    <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 dark:text-amber-300 block">
                      ⭐ Regla de Oro (Memoriza solo esto)
                    </span>
                    <div className="text-base sm:text-lg font-black text-slate-900 dark:text-white overflow-x-auto leading-relaxed">
                      <MathRenderer text={topic.goldenRule} />
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
                      🧭 Cómo resolverlo paso a paso
                    </span>
                    {richLesson?.detailedSteps ? (
                      <div className="space-y-2">
                        {richLesson.detailedSteps.map((st, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-0.5"
                          >
                            <span className="text-[10px] font-black uppercase text-emerald-600 dark:text-emerald-400 block">
                              {st.badge}
                            </span>
                            <strong className="text-xs sm:text-sm font-black text-slate-900 dark:text-white block overflow-x-auto">
                              <MathRenderer text={st.title} />
                            </strong>
                            <div className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed overflow-x-auto">
                              <MathRenderer text={st.detail} />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-0.5">
                          <span className="text-[10px] font-black uppercase text-emerald-600 dark:text-emerald-400 block">
                            Paso 1 • Entiende la idea
                          </span>
                          <div className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed overflow-x-auto">
                            <MathRenderer text={topic.microLessonSummary} />
                          </div>
                        </div>
                        {topic.workedExample && (
                          <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-0.5">
                            <span className="text-[10px] font-black uppercase text-sky-600 dark:text-sky-400 block">
                              Paso 2 • Mira cómo se aplica
                            </span>
                            <div className="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-relaxed overflow-x-auto">
                              <MathRenderer text={topic.workedExample} />
                            </div>
                          </div>
                        )}
                        {topic.topTrapWarning && (
                          <div className="p-3 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/60 space-y-0.5">
                            <span className="text-[10px] font-black uppercase text-rose-600 dark:text-rose-400 block">
                              Paso 3 • Ojo con este error típico
                            </span>
                            <div className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed overflow-x-auto">
                              <MathRenderer text={topic.topTrapWarning} />
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Mini-Check interactivo (calentamiento sin nota antes de practicar) */}
                  {richLesson?.miniCheck && (
                    <div className="p-4 rounded-2xl bg-violet-50/80 dark:bg-violet-950/30 border-2 border-violet-300 dark:border-violet-800 space-y-2.5">
                      <div className="text-xs sm:text-sm font-black text-slate-900 dark:text-white overflow-x-auto">
                        <MathRenderer text={richLesson.miniCheck.prompt} />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {richLesson.miniCheck.options.map((opt, idx) => {
                          const picked = miniCheckPick === idx;
                          const isRight = idx === richLesson.miniCheck.correctIndex;
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setMiniCheckPick(idx)}
                              className={`py-2 px-3 rounded-xl border-2 text-xs font-black transition-all ${
                                miniCheckPick === null
                                  ? 'bg-white dark:bg-slate-900 border-violet-200 dark:border-violet-800 hover:border-violet-500 text-slate-800 dark:text-slate-100'
                                  : isRight
                                    ? 'bg-emerald-500 text-slate-950 border-emerald-600'
                                    : picked
                                      ? 'bg-rose-100 dark:bg-rose-950/50 border-rose-400 text-rose-800 dark:text-rose-200'
                                      : 'bg-white/60 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 opacity-60'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {miniCheckPick !== null && (
                        <p
                          className={`text-xs font-bold ${
                            miniCheckPick === richLesson.miniCheck.correctIndex
                              ? 'text-emerald-700 dark:text-emerald-300'
                              : 'text-amber-800 dark:text-amber-300'
                          }`}
                        >
                          {miniCheckPick === richLesson.miniCheck.correctIndex
                            ? `🎉 ${richLesson.miniCheck.successFeedback}`
                            : `💡 ${richLesson.miniCheck.retryFeedback}`}
                        </p>
                      )}
                    </div>
                  )}
                </div>

              {/* 3. EJEMPLO DESTAPABLE PASO A PASO + LA TRAMPA #1 + MINI-CHECK */}
              <div className="space-y-3.5">
                  {inlineVerticalOp && richLesson?.visualDiagramUrl && (
                    <div className="p-3 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5">
                      <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-400 block text-center">
                        📓 Ejemplo Vertical Completo
                      </span>
                      <div className="max-w-[330px] mx-auto">
                        <QuestionDiagramImage src={richLesson.visualDiagramUrl} alt={topic.title} />
                      </div>
                    </div>
                  )}

                  <StepByStepRevealExample
                    key={`worked-${topic.id}`}
                    title="🧩 Ejemplo Resuelto (destapa paso a paso)"
                    solutionText={topic.workedExample || questions[0]?.stepByStepSolution || topic.goldenRule}
                  />

                  {!inlineVerticalOp && questions[0] && (
                    <StepByStepRevealExample
                      key={`live-${questions[0].id}`}
                      title="🔎 Cómo se resuelve un ejercicio real"
                      promptLatex={questions[0].questionLatex}
                      solutionText={questions[0].stepByStepSolution}
                    />
                  )}

                  {topic.topTrapWarning && (
                    <div className="p-3.5 rounded-2xl bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/50 flex items-start gap-2.5">
                      <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <div className="space-y-0.5 text-xs">
                        <strong className="text-rose-800 dark:text-rose-300 block font-black uppercase text-[10px]">
                          🚨 La Trampa #1 que debes evitar
                        </strong>
                        <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                          {topic.topTrapWarning}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
            </div>
          )}

          {phase === 'PRACTICE' && currentQ && (
            <div className="space-y-2.5">
              {/* Barra de progreso + Combo XP */}
              <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
                <span>
                  Ejercicio {currentIdx + 1} de {questions.length}
                </span>
                <div className="flex items-center gap-2">
                  {comboStreak >= 2 && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-700 dark:text-amber-300 text-[11px] font-black inline-flex items-center gap-1">
                      <Flame className="w-3 h-3" />
                      <span>Racha x{comboStreak}</span>
                    </span>
                  )}
                  {earnedXp > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-[11px] font-black">
                      +{earnedXp} XP
                    </span>
                  )}
                  <span className="text-emerald-600 dark:text-emerald-400">
                    Aciertos: {correctCount}
                  </span>
                </div>
              </div>
              <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all"
                  style={{ width: `${Math.round(((currentIdx + 1) / questions.length) * 100)}%` }}
                />
              </div>

              {/* MODO CUADERNO VERTICAL INTERACTIVO DIRECTO (para Suma, Resta, Mult y Div) */}
              {inlineVerticalOp ? (
                <InlineVerticalMathExercise
                  key={`${topic.id}-${currentIdx}-${seedNonce}`}
                  op={inlineVerticalOp}
                  levelIndex={currentIdx}
                  seedNonce={seedNonce}
                  onResolved={isCorrect => {
                    setSelectedOptionId(isCorrect ? 'vertical-ok' : 'vertical-wrong');
                    if (isCorrect) setCorrectCount(prev => prev + 1);
                  }}
                />
              ) : (
                <>
                  {/* Enunciado KaTeX + Audio + SVG compacto */}
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                    <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-relaxed overflow-x-auto">
                      <MathRenderer text={currentQ.questionLatex} />
                    </div>
                    {currentQ.audioTextEn && speechSynthesisWrapper.isSupported() && (
                      <button
                        type="button"
                        onClick={() =>
                          speechSynthesisWrapper.toggleSpeakEnglish(`camp-en-${currentQ.id}`, currentQ.audioTextEn!)
                        }
                        className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/35 text-sky-800 dark:text-sky-300 text-xs font-black transition-all active:scale-95"
                      >
                        <Volume2 className="w-4 h-4 shrink-0" />
                        <span>🔊 Escuchar pronunciación en Inglés</span>
                      </button>
                    )}
                    {currentQ.audioTextHe && speechSynthesisWrapper.isSupported() && (
                      <button
                        type="button"
                        onClick={() =>
                          speechSynthesisWrapper.toggleSpeakHebrew(`camp-he-${currentQ.id}`, currentQ.audioTextHe!)
                        }
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/35 text-indigo-800 dark:text-indigo-300 text-xs font-black transition-all active:scale-95"
                      >
                        <Volume2 className="w-4 h-4" />
                        <span>🔊 Escuchar pronunciación en Hebreo</span>
                      </button>
                    )}
                    {currentQ.diagramImageUrl && (
                      <div className="max-w-[320px] mx-auto">
                        <QuestionDiagramImage
                          src={currentQ.diagramImageUrl}
                          alt={topic.title}
                        />
                      </div>
                    )}
                  </div>

                  {/* Pista opcional + Ver lección + Cuaderno Borrador táctil */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {!selectedOptionId ? (
                      <button
                        type="button"
                        onClick={() => setShowHint(prev => !prev)}
                        className="text-xs font-bold text-amber-600 dark:text-amber-400 inline-flex items-center gap-1.5"
                      >
                        <Lightbulb className="w-3.5 h-3.5" />
                        <span>{showHint ? 'Ocultar pista' : 'Ver pista rápida'}</span>
                      </button>
                    ) : (
                      <span />
                    )}
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setShowLessonCheatSheet(prev => !prev)}
                        className={`px-2.5 py-1.5 rounded-xl text-[11px] font-black border inline-flex items-center gap-1.5 transition-all ${
                          showLessonCheatSheet
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                        }`}
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{showLessonCheatSheet ? 'Ocultar Lección' : '📖 Ver lección'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowScratchpad(prev => !prev)}
                        className={`px-2.5 py-1.5 rounded-xl text-[11px] font-black border inline-flex items-center gap-1.5 transition-all ${
                          showScratchpad
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800'
                        }`}
                      >
                        <PenTool className="w-3.5 h-3.5" />
                        <span>{showScratchpad ? 'Ocultar Borrador' : '✏️ Borrador'}</span>
                      </button>
                    </div>
                  </div>
                  {showLessonCheatSheet && (
                    <div className="p-3.5 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/35 border border-emerald-300 dark:border-emerald-800 space-y-2 text-xs">
                      <strong className="text-emerald-800 dark:text-emerald-300 block font-black uppercase text-[10px]">
                        ⭐ Regla de Oro y Ejemplo rápido
                      </strong>
                      <div className="font-bold text-slate-900 dark:text-white overflow-x-auto">
                        <MathRenderer text={topic.goldenRule} />
                      </div>
                      {topic.workedExample && (
                        <div className="text-slate-700 dark:text-slate-200 overflow-x-auto whitespace-pre-line">
                          <MathRenderer text={topic.workedExample} />
                        </div>
                      )}
                    </div>
                  )}
                  {showHint && !selectedOptionId && (
                    <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200">
                      {currentQ.lifelineHint}
                    </div>
                  )}
                  {showScratchpad && (
                    <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-blue-200 dark:border-blue-800/60">
                      <TouchScratchpadCanvas heightClass="h-44 sm:h-52" compact />
                    </div>
                  )}

                  {/* Opciones táctiles compactas en 1 pantalla */}
                  <div className="space-y-1.5">
                    {currentQ.options.map(opt => {
                      const isPicked = selectedOptionId === opt.id;
                      const showState = Boolean(selectedOptionId);
                      let styleClass =
                        'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-emerald-400 text-slate-900 dark:text-white';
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
                          className={`w-full min-h-[42px] px-3 py-2 rounded-xl border-2 text-left flex items-center gap-2.5 transition-all active:scale-[0.99] ${styleClass}`}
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

                  {/* Explicación inmediata divertida con Mateo celebrando o Mateo Oops */}
                  {selectedOpt && (
                    <div
                      className={`p-3.5 rounded-2xl border-2 text-xs flex items-start gap-3 animate-fadeIn ${
                        selectedOpt.isCorrect
                          ? 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-400 text-emerald-950 dark:text-emerald-200'
                          : 'bg-rose-50 dark:bg-rose-950/35 border-rose-400 text-rose-950 dark:text-rose-200'
                      }`}
                    >
                      <img
                        src={selectedOpt.isCorrect ? '/comic/mateo-aha.jpg' : '/comic/mateo-oops.jpg'}
                        alt={selectedOpt.isCorrect ? 'Mateo celebrando' : 'Mateo sorprendido'}
                        className={`w-14 h-14 rounded-2xl object-cover bg-white border-2 shrink-0 ${
                          selectedOpt.isCorrect ? 'border-emerald-400' : 'border-rose-400'
                        }`}
                      />
                      <div className="space-y-1 min-w-0 flex-1">
                        <strong className="block font-black text-sm">
                          {selectedOpt.isCorrect
                            ? richLesson?.funSuccessMessages[currentIdx % (richLesson.funSuccessMessages.length || 1)] ||
                              '¡Excelente! ¡Lo clavaste!'
                            : richLesson?.funErrorMessages[currentIdx % (richLesson.funErrorMessages.length || 1)] ||
                              '¡Ups! ¡Ojo con esta trampa!'}
                        </strong>
                        <div className="leading-relaxed overflow-x-auto">
                          <MathRenderer text={selectedOpt.explanationLatex} />
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {phase === 'SUMMARY' && (
            <div className="py-2 text-center space-y-3.5">
              <div
                className={`w-14 h-14 mx-auto rounded-2xl flex items-center justify-center shadow-lg ${
                  didMaster
                    ? 'bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950'
                    : 'bg-gradient-to-tr from-amber-400 to-orange-400 text-slate-950'
                }`}
              >
                {didMaster ? <Award className="w-7 h-7" /> : <Zap className="w-7 h-7" />}
              </div>
              <div className="space-y-1">
                {didMaster && (
                  <div className="text-2xl tracking-widest">
                    {finalScorePct >= 100 ? '⭐⭐⭐' : finalScorePct >= 85 ? '⭐⭐' : '⭐'}
                  </div>
                )}
                <h4 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                  {didMaster ? '¡Tema Dominado y Siguiente Desbloqueado!' : '¡Buen intento! Sigue practicando'}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  Obtuviste <strong>{finalScorePct}%</strong> ({correctCount}/{questions.length} correctas). Meta: <strong>{thresholdPct}%</strong>.
                  {earnedXp > 0 && (
                    <span className="ml-1.5 inline-block px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 font-black text-xs">
                      +{earnedXp} XP
                    </span>
                  )}
                </p>
              </div>

              {!didMaster && (
                <button
                  type="button"
                  onClick={handleRetryFreshTwins}
                  className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-md"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Practicar 5 ejercicios nuevos (Gemelos)</span>
                </button>
              )}

              {/* Tarjeta final estándar en TODOS los temas: Ejercicios para Imprimir + Cómo Verificar */}
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border-2 border-emerald-400/50 dark:border-emerald-800 text-left space-y-2.5">
                <div className="flex items-center gap-2">
                  <Printer className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <h5 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white">
                    🖨️ Ejercicios de este tema para imprimir (lápiz y papel)
                  </h5>
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  {[5, 10, 20].map(qty => (
                    <button
                      key={qty}
                      type="button"
                      onClick={() => setWorksheetModalState({ open: true, tab: 'PRINT', count: qty })}
                      className="py-2 px-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-800 dark:text-emerald-200 text-xs font-black"
                    >
                      PDF {qty} ej.
                    </button>
                  ))}
                </div>

                <div className="p-2.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-300/60 dark:border-amber-800/60 space-y-1 text-[11px] text-slate-700 dark:text-slate-200 leading-snug">
                  <strong className="text-amber-900 dark:text-amber-200 block font-black">
                    ✅ ¿Cómo verificar tu hoja impresa después?
                  </strong>
                  <p>1. Imprime tu hoja PDF: trae un código único (ej. <strong>HOJA-4821</strong>) arriba a la derecha.</p>
                  <p>2. Resuélvela con lápiz y papel sin pantallas.</p>
                  <p>3. Vuelve aquí o toca el botón <strong>🖨️</strong> del tema → pestaña <strong>Comprobar mi Hoja</strong>, escribe el código y te calificamos al instante.</p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setWorksheetModalState({ open: true, tab: 'PRINT', count: 15 })}
                    className="py-2 px-3 rounded-xl bg-emerald-500 text-slate-950 text-xs font-black"
                  >
                    Configurar PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => setWorksheetModalState({ open: true, tab: 'CHECK', count: 10 })}
                    className="py-2 px-3 rounded-xl bg-amber-400 text-slate-950 text-xs font-black"
                  >
                    ✅ Comprobar mi Hoja
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer compacto fijo para el pulgar */}
        <div className="p-2.5 sm:p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/90 shrink-0">
          {phase === 'MICRO_LESSON' && (
            <div className="space-y-2">
              {onOpenStudyTool && (() => {
                const campSubjectId = CampsCurriculumService.getCampById(topic.campId).subjectId;
                const rec = resolveInteractiveToolForCampTopic(topic.id, campSubjectId);
                return (
                  <button
                    type="button"
                    onClick={() => onOpenStudyTool(rec.toolId)}
                    className="w-full py-2 px-4 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-xs font-black flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>{rec.emoji}</span>
                    <span>{rec.buttonLabel}</span>
                  </button>
                );
              })()}
              <button
                type="button"
                onClick={() => setPhase('PRACTICE')}
                className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg hover:brightness-105 transition-all"
              >
                <span>✅ ¡Ya lo entendí! Empezar Práctica (5 ejercicios)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
          {phase === 'PRACTICE' && (
            <button
              type="button"
              disabled={!selectedOptionId}
              onClick={handleNext}
              className="w-full py-2.5 sm:py-3 px-5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 disabled:opacity-40 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg"
            >
              <span>{currentIdx < questions.length - 1 ? 'Siguiente Ejercicio' : 'Ver Resultado y Desbloquear'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
          {phase === 'SUMMARY' && (
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3.5 px-5 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-black text-sm"
            >
              Volver a Mi Camino Secuencial
            </button>
          )}
        </div>
      </div>
      <CampWorksheetModal
        key={`ws-${worksheetModalState.open}-${worksheetModalState.tab}-${worksheetModalState.count}`}
        isOpen={worksheetModalState.open}
        topic={topic}
        campName={campName}
        studentName={studentName}
        initialTab={worksheetModalState.tab}
        initialCount={worksheetModalState.count}
        onClose={() => setWorksheetModalState(prev => ({ ...prev, open: false }))}
      />
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : modalContent;
};
