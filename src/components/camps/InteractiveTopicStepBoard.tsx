import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, Eye } from 'lucide-react';
import { MathRenderer } from '../socratic/MathRenderer';
import type { RichLessonStep, RichWorkedExample } from '../../types/richLesson';

interface InteractiveTopicStepBoardProps {
  readonly topicTitle: string;
  readonly goldenRule: string;
  readonly steps: ReadonlyArray<RichLessonStep>;
  readonly workedExample?: RichWorkedExample;
}

/**
 * Pizarra visual interactiva universal paso a paso para cualquier tema:
 * permite avanzar paso a paso por la lógica del tema sin saturar la vista.
 */
export const InteractiveTopicStepBoard: React.FC<InteractiveTopicStepBoardProps> = ({
  topicTitle,
  goldenRule,
  steps,
  workedExample
}) => {
  const [stepIdx, setStepIdx] = useState<number>(0);

  if (steps.length === 0) {
    return null;
  }

  const totalSteps = steps.length + (workedExample ? 1 : 0);
  const isWorkedStep = workedExample !== undefined && stepIdx === steps.length;
  const currentStep = !isWorkedStep ? steps[stepIdx] : null;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-indigo-50/90 via-white to-sky-50/90 dark:from-indigo-950/35 dark:via-slate-900 dark:to-sky-950/25 border-2 border-indigo-200 dark:border-indigo-800/70 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-black uppercase tracking-wider text-indigo-700 dark:text-indigo-300 inline-flex items-center gap-1.5">
          <Eye className="w-4 h-4" />
          <span>Pizarra Paso a Paso: {topicTitle}</span>
        </span>
        <span className="text-[11px] font-black text-indigo-700 dark:text-indigo-300">
          Paso {stepIdx + 1} de {totalSteps}
        </span>
      </div>

      {/* Barra de progreso */}
      <div className="w-full h-1.5 rounded-full bg-indigo-100 dark:bg-indigo-950 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-300"
          style={{ width: `${Math.round(((stepIdx + 1) / totalSteps) * 100)}%` }}
        />
      </div>

      {/* Pills de navegación rápida */}
      <div className="flex flex-wrap gap-1.5">
        {steps.map((st, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setStepIdx(idx)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-black transition-all ${
              idx === stepIdx
                ? 'bg-emerald-500 text-slate-950 shadow-sm'
                : idx < stepIdx
                  ? 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
                  : 'bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            {st.badge || `Paso ${idx + 1}`}
          </button>
        ))}
        {workedExample && (
          <button
            type="button"
            onClick={() => setStepIdx(steps.length)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-black transition-all ${
              isWorkedStep
                ? 'bg-emerald-500 text-slate-950 shadow-sm'
                : 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
            }`}
          >
            🧩 Ejemplo en acción
          </button>
        )}
      </div>

      {/* Contenido del paso activo */}
      {currentStep && (
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-950 border border-indigo-200/80 dark:border-indigo-800/60 space-y-2 animate-fadeIn">
          <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block">
            {currentStep.badge}
          </span>
          <div className="text-sm sm:text-base font-black text-slate-900 dark:text-white overflow-x-auto">
            <MathRenderer text={currentStep.title} />
          </div>
          <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed overflow-x-auto">
            <MathRenderer text={currentStep.detail} />
          </div>
        </div>
      )}

      {isWorkedStep && workedExample && (
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-950 border border-amber-300/80 dark:border-amber-700/60 space-y-2.5 animate-fadeIn">
          <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300 block">
            🧩 {workedExample.title}
          </span>
          <div className="p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 text-xs sm:text-sm font-black text-slate-900 dark:text-white overflow-x-auto">
            <MathRenderer text={workedExample.problemLatex} />
          </div>
          <div className="space-y-1.5">
            {workedExample.stepsLatex.map((st, sIdx) => (
              <div
                key={sIdx}
                className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed flex items-start gap-2"
              >
                <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5">
                  {sIdx + 1}
                </span>
                <div className="overflow-x-auto">
                  <MathRenderer text={st} />
                </div>
              </div>
            ))}
          </div>
          <div className="pt-1 text-xs sm:text-sm font-black text-emerald-700 dark:text-emerald-300 overflow-x-auto">
            Respuesta: <MathRenderer text={workedExample.finalAnswerLatex} />
          </div>
        </div>
      )}

      {/* Recordatorio breve de Regla de Oro */}
      <div className="px-3 py-2 rounded-xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-800/50 text-[11px] font-semibold text-amber-900 dark:text-amber-200 overflow-x-auto">
        ⭐ <strong>Recuerda:</strong> <MathRenderer text={goldenRule} />
      </div>

      {/* Controles Anterior / Reiniciar / Siguiente */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          disabled={stepIdx === 0}
          onClick={() => setStepIdx(prev => Math.max(0, prev - 1))}
          className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-black text-slate-700 dark:text-slate-200 disabled:opacity-40 inline-flex items-center gap-1"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Anterior</span>
        </button>

        <button
          type="button"
          onClick={() => setStepIdx(0)}
          className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-600 dark:text-slate-300 inline-flex items-center gap-1"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Inicio</span>
        </button>

        <button
          type="button"
          disabled={stepIdx >= totalSteps - 1}
          onClick={() => setStepIdx(prev => Math.min(totalSteps - 1, prev + 1))}
          className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs font-black inline-flex items-center gap-1 shadow-sm"
        >
          <span>Siguiente paso</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
