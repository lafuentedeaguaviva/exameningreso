import React, { useEffect, useState } from 'react';
import { X, BookOpen, Zap, CheckCircle2, RotateCcw, Calculator } from 'lucide-react';
import { POCKET_STUDY_TOOLS_DATA } from '../../data/pocketStudyToolsData';
import { StudyToolId } from '../../domain/services/studyToolsRegistryService';
import { MathRenderer } from '../socratic/MathRenderer';
import { QuestionDiagramImage } from '../shared/QuestionDiagramImage';
import { DesignTokens } from '../../styles/designTokens';

interface SubjectPocketToolModalProps {
  readonly toolId: Exclude<StudyToolId, 'PERIODIC_TABLE' | 'ANATOMY_ATLAS'> | null;
  readonly onClose: () => void;
}

export const SubjectPocketToolModal: React.FC<SubjectPocketToolModalProps> = ({
  toolId,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'GUIA' | 'BLITZ_5S'>('GUIA');
  const [blitzIndex, setBlitzIndex] = useState<number>(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(5);
  const [isRevealed, setIsRevealed] = useState<boolean>(false);
  const [score, setScore] = useState<{ correct: number; total: number }>({ correct: 0, total: 0 });
  const [speedKmh, setSpeedKmh] = useState<string>('72');

  const dataset = toolId ? POCKET_STUDY_TOOLS_DATA[toolId] : null;

  useEffect(() => {
    setActiveTab('GUIA');
    setBlitzIndex(0);
    setSecondsLeft(5);
    setIsRevealed(false);
    setScore({ correct: 0, total: 0 });
  }, [toolId]);

  useEffect(() => {
    if (!toolId || activeTab !== 'BLITZ_5S' || isRevealed) return;
    if (secondsLeft <= 0) {
      setIsRevealed(true);
      return;
    }
    const timer = window.setTimeout(() => setSecondsLeft(prev => prev - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [toolId, activeTab, isRevealed, secondsLeft]);

  if (!toolId || !dataset) return null;

  const currentBlitz =
    dataset.blitzQuestions[blitzIndex % Math.max(1, dataset.blitzQuestions.length)];

  const parsedKmh = Number(speedKmh);
  const convertedMs = Number.isFinite(parsedKmh) ? (parsedKmh / 3.6).toFixed(2) : '0.00';

  const handleNextBlitz = (knewIt: boolean) => {
    setScore(prev => ({ correct: prev.correct + (knewIt ? 1 : 0), total: prev.total + 1 }));
    setBlitzIndex(prev => (prev + 1) % dataset.blitzQuestions.length);
    setSecondsLeft(5);
    setIsRevealed(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto animate-fadeIn">
      <div className="w-full max-w-4xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white truncate">
              {dataset.headerTitle}
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {dataset.headerSubtitle} · Oculto automáticamente en Simulador Oficial
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-2xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Cerrar herramienta"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-5 pt-3 pb-2 border-b border-slate-200/70 dark:border-slate-800/70 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('GUIA')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-black transition-colors ${
              activeTab === 'GUIA'
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Guía de Bolsillo ({dataset.cards.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('BLITZ_5S');
              setSecondsLeft(5);
              setIsRevealed(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-black transition-colors ${
              activeTab === 'BLITZ_5S'
                ? 'bg-amber-500 text-slate-950'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            Entrenador Relámpago 5s
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          {activeTab === 'GUIA' && (
            <>
              {dataset.supportsPhysicsConverter && (
                <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-black text-amber-900 dark:text-amber-200">
                    <Calculator className="w-4 h-4 shrink-0" />
                    <span>Conversor Rápido (÷ 3.6):</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <input
                      type="number"
                      value={speedKmh}
                      onChange={e => setSpeedKmh(e.target.value)}
                      className="w-24 px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-950 border border-amber-500/40 text-slate-900 dark:text-white font-black text-center"
                    />
                    <span className="text-slate-600 dark:text-slate-300">km/h =</span>
                    <span className="px-3 py-1.5 rounded-xl bg-slate-900 text-amber-300 font-black">
                      {convertedMs} m/s
                    </span>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {dataset.cards.map(card => (
                  <div
                    key={card.id}
                    className={`${DesignTokens.surface.card} rounded-3xl p-4 space-y-2.5 flex flex-col`}
                  >
                    <span className={`self-start px-2 py-0.5 rounded-full border text-[10px] font-black uppercase ${dataset.accentBgClass}`}>
                      {card.category}
                    </span>
                    <h3 className="text-sm font-black text-slate-900 dark:text-white">
                      <MathRenderer text={card.title} />
                    </h3>
                    <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs overflow-x-auto text-slate-900 dark:text-cyan-200">
                      <MathRenderer text={`$$${card.formulaLatex}$$`} />
                    </div>
                    {card.svgRecipe && (
                      <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 flex justify-center p-1.5">
                        <QuestionDiagramImage
                          src={card.svgRecipe}
                          alt={card.title}
                          className="max-h-40 w-auto object-contain"
                        />
                      </div>
                    )}
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed mt-auto">
                      <strong className="text-emerald-700 dark:text-emerald-400">🎯 Tip: </strong>
                      <MathRenderer text={card.examTip} />
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'BLITZ_5S' && currentBlitz && (
            <div className="max-w-xl mx-auto space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-600 dark:text-slate-300">
                  Dominadas: {score.correct}/{score.total}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-black ${
                    secondsLeft <= 2
                      ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                      : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                  }`}
                >
                  ⏱️ {isRevealed ? 'Tiempo cumplido' : `${secondsLeft}s`}
                </span>
              </div>

              <div className={`${DesignTokens.surface.card} rounded-3xl p-5 space-y-4 text-center`}>
                <p className="text-sm font-black text-slate-900 dark:text-white">
                  <MathRenderer text={currentBlitz.prompt} />
                </p>

                {isRevealed ? (
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-sm font-black text-emerald-800 dark:text-emerald-300">
                      <MathRenderer text={currentBlitz.answerLatex} />
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      <MathRenderer text={currentBlitz.explanation} />
                    </p>
                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => handleNextBlitz(false)}
                        className="py-2.5 px-4 rounded-2xl bg-slate-200 dark:bg-slate-800 text-xs font-black text-slate-800 dark:text-slate-200 inline-flex items-center justify-center gap-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Repasar luego
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNextBlitz(true)}
                        className="py-2.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-xs font-black text-white inline-flex items-center justify-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        ¡La supe en 5s!
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsRevealed(true)}
                    className={`w-full py-3 rounded-2xl text-xs font-black ${DesignTokens.button.primaryCyan}`}
                  >
                    Mostrar Respuesta Ahora
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
