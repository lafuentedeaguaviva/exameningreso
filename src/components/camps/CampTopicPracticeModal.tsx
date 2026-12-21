import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  CampPracticeQuestion,
  CampsCurriculumService,
  ResolvedCampTopicNode
} from '../../domain/services/campsCurriculumService';
import { MathRenderer } from '../socratic/MathRenderer';
import { QuestionDiagramImage } from '../shared/QuestionDiagramImage';
import { TouchScratchpadCanvas } from '../tools/TouchScratchpadCanvas';
import { speechSynthesisWrapper } from '../../infrastructure/speech/speechSynthesisWrapper';
import {
  X,
  CheckCircle2,
  XCircle,
  Lightbulb,
  ArrowRight,
  Sparkles,
  RotateCcw,
  Award,
  Zap,
  Volume2,
  ShieldAlert,
  PenTool
} from 'lucide-react';

interface CampTopicPracticeModalProps {
  readonly topic: ResolvedCampTopicNode | null;
  readonly isSufficiencyBypass: boolean;
  readonly onClose: () => void;
  readonly onFinished: (result: { readonly mastered: boolean; readonly scorePct: number }) => void;
}

export const CampTopicPracticeModal: React.FC<CampTopicPracticeModalProps> = ({
  topic,
  isSufficiencyBypass,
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
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [finalScorePct, setFinalScorePct] = useState<number>(0);
  const [didMaster, setDidMaster] = useState<boolean>(false);

  const questions: ReadonlyArray<CampPracticeQuestion> = useMemo(() => {
    if (!topic) return [];
    return CampsCurriculumService.generatePracticeQuestions(topic, 5);
  }, [topic, seedNonce]);

  if (!topic) return null;

  const currentQ = questions[currentIdx];
  const thresholdPct = isSufficiencyBypass ? 80 : topic.unlockThresholdPct;
  const selectedOpt = currentQ?.options.find(o => o.id === selectedOptionId) || null;

  const handleSelectOption = (optionId: string, isCorrect: boolean) => {
    if (selectedOptionId) return;
    setSelectedOptionId(optionId);
    if (isCorrect) {
      setCorrectCount(prev => prev + 1);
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
    setPhase('PRACTICE');
  };

  const modalContent = (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="w-full sm:max-w-xl max-h-[92vh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-white dark:bg-slate-900 border-t sm:border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        {/* Header táctil móvil */}
        <div className="px-4 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 shrink-0">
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
            className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white flex items-center justify-center shrink-0"
            aria-label="Cerrar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Indicador visual simple de 3 pasos: 1. Aprende -> 2. Practica -> 3. ¡Listo! */}
        <div className="px-4 py-2 bg-slate-50/90 dark:bg-slate-950/90 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-[11px] font-black shrink-0">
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

        {/* Cuerpo scrollable */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {phase === 'MICRO_LESSON' && (
            <div className="space-y-4">
              {/* Guía Semanal de Parashá (Torá + 7 Aliyot + Haftará + Brit Hadashá) */}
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
                          className="px-3 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-900 dark:text-amber-200 text-xs font-black inline-flex items-center gap-1.5"
                        >
                          <Volume2 className="w-4 h-4" />
                          <span>🔊 Escuchar</span>
                        </button>
                      )}
                    </div>

                    {/* 3 Lecturas Oficiales: Torá, Haftará y Brit Hadashá */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                      <div className="p-2.5 rounded-xl bg-white/90 dark:bg-slate-950/80 border border-amber-200 dark:border-amber-800/50">
                        <span className="text-[10px] font-black uppercase text-amber-700 dark:text-amber-400 block">
                          📜 Torá
                        </span>
                        <strong className="text-xs text-slate-900 dark:text-white">
                          {topic.parashaMeta.torahRef}
                        </strong>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white/90 dark:bg-slate-950/80 border border-indigo-200 dark:border-indigo-800/50">
                        <span className="text-[10px] font-black uppercase text-indigo-700 dark:text-indigo-400 block">
                          📖 Haftará (Profetas)
                        </span>
                        <strong className="text-xs text-slate-900 dark:text-white">
                          {topic.parashaMeta.haftaraRef}
                        </strong>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white/90 dark:bg-slate-950/80 border border-emerald-200 dark:border-emerald-800/50">
                        <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-400 block">
                          ✨ Brit Hadashá
                        </span>
                        <strong className="text-xs text-slate-900 dark:text-white">
                          {topic.parashaMeta.britHadashaRef}
                        </strong>
                      </div>
                    </div>
                  </div>

                  {/* Las 7 Aliyot Diarias (Domingo a Shabat) */}
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                      🗓️ Las 7 Aliyot (Lectura Diaria: Domingo a Shabat)
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                      {topic.parashaMeta.aliyot.map((aliyaRef, aIdx) => {
                        const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Shabat'];
                        return (
                          <div
                            key={aIdx}
                            className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2"
                          >
                            <span className="font-black text-amber-700 dark:text-amber-400">
                              {aIdx + 1}ª Aliyá ({dayNames[aIdx]})
                            </span>
                            <span className="font-semibold text-slate-800 dark:text-slate-200">
                              {aliyaRef}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50/70 dark:from-emerald-950/40 dark:to-teal-950/30 border border-emerald-200 dark:border-emerald-800/60 space-y-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Micro-Lección (60 segundos)</span>
                </span>
                <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                  {topic.microLessonSummary}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 space-y-1.5">
                <span className="text-[10px] font-black uppercase text-amber-800 dark:text-amber-300 block">
                  ⭐ Regla de Oro
                </span>
                <div className="text-sm font-bold text-slate-900 dark:text-white overflow-x-auto">
                  <MathRenderer text={topic.goldenRule} />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-cyan-50/80 dark:bg-cyan-950/30 border border-cyan-200 dark:border-cyan-800/50 space-y-1.5">
                <span className="text-[10px] font-black uppercase text-cyan-800 dark:text-cyan-300 block">
                  💡 Analogía para recordarlo siempre
                </span>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {topic.mashalAnalogy}
                </p>
              </div>

              {/* Ejemplo Resuelto Paso a Paso (Micro-Lección v2.0) */}
              {(topic.workedExample || questions[0]?.stepByStepSolution) && (
                <div className="p-4 rounded-2xl bg-indigo-50/80 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/50 space-y-1.5">
                  <span className="text-[10px] font-black uppercase text-indigo-800 dark:text-indigo-300 block">
                    🧩 Ejemplo Resuelto Paso a Paso
                  </span>
                  <div className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed overflow-x-auto whitespace-pre-line">
                    <MathRenderer text={topic.workedExample || questions[0].stepByStepSolution} />
                  </div>
                </div>
              )}

              {/* Alerta de Trampa #1 */}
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
          )}

          {phase === 'PRACTICE' && currentQ && (
            <div className="space-y-4">
              {/* Barra de progreso */}
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
                <span>
                  Ejercicio {currentIdx + 1} de {questions.length}
                </span>
                <span className="text-emerald-600 dark:text-emerald-400">
                  Aciertos: {correctCount}
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all"
                  style={{ width: `${Math.round(((currentIdx + 1) / questions.length) * 100)}%` }}
                />
              </div>

              {/* Enunciado KaTeX + Audio Inglés + SVG responsivo */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-relaxed overflow-x-auto">
                  <MathRenderer text={currentQ.questionLatex} />
                </div>
                {currentQ.audioTextEn && speechSynthesisWrapper.isSupported() && (
                  <button
                    type="button"
                    onClick={() =>
                      speechSynthesisWrapper.toggleSpeakEnglish(`camp-en-${currentQ.id}`, currentQ.audioTextEn!)
                    }
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/35 text-sky-800 dark:text-sky-300 text-xs font-black transition-all active:scale-95"
                  >
                    <Volume2 className="w-4 h-4" />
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

              {/* Pista opcional + Cuaderno Borrador táctil para hacer cuentas con el dedo */}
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

              {/* Opciones táctiles >= 48px */}
              <div className="space-y-2.5">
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
                      className={`w-full min-h-[48px] px-3.5 py-3 rounded-2xl border-2 text-left flex items-center gap-3 transition-all active:scale-[0.99] ${styleClass}`}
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

              {/* Explicación inmediata */}
              {selectedOpt && (
                <div
                  className={`p-3.5 rounded-2xl border text-xs space-y-1.5 ${
                    selectedOpt.isCorrect
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-200'
                      : 'bg-rose-50 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800 text-rose-950 dark:text-rose-200'
                  }`}
                >
                  <strong className="block font-black">
                    {selectedOpt.isCorrect ? '¡Excelente!' : '¡Ojo con la trampa!'}
                  </strong>
                  <div className="leading-relaxed overflow-x-auto">
                    <MathRenderer text={selectedOpt.explanationLatex} />
                  </div>
                </div>
              )}
            </div>
          )}

          {phase === 'SUMMARY' && (
            <div className="py-4 text-center space-y-4">
              <div
                className={`w-16 h-16 mx-auto rounded-3xl flex items-center justify-center shadow-lg ${
                  didMaster
                    ? 'bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950'
                    : 'bg-gradient-to-tr from-amber-400 to-orange-400 text-slate-950'
                }`}
              >
                {didMaster ? <Award className="w-8 h-8" /> : <Zap className="w-8 h-8" />}
              </div>
              <div className="space-y-1">
                <h4 className="text-xl font-black text-slate-900 dark:text-white">
                  {didMaster ? '¡Tema Dominado y Siguiente Desbloqueado!' : '¡Buen intento! Sigue practicando'}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  Obtuviste <strong>{finalScorePct}%</strong> ({correctCount}/{questions.length} correctas). Meta: <strong>{thresholdPct}%</strong>.
                </p>
              </div>
              {!didMaster && (
                <button
                  type="button"
                  onClick={handleRetryFreshTwins}
                  className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-md"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Practicar 5 ejercicios nuevos (Gemelos)</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Footer fijo para el pulgar */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/90 shrink-0">
          {phase === 'MICRO_LESSON' && (
            <button
              type="button"
              onClick={() => setPhase('PRACTICE')}
              className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg"
            >
              <span>¡Entendido! Empezar Práctica (5 ejercicios)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
          {phase === 'PRACTICE' && (
            <button
              type="button"
              disabled={!selectedOptionId}
              onClick={handleNext}
              className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 disabled:opacity-40 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg"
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
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : modalContent;
};
