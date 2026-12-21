import React, { useMemo, useState } from 'react';
import { ChevronDown, Eye, Sparkles } from 'lucide-react';
import { MathRenderer } from '../socratic/MathRenderer';

interface StepByStepRevealExampleProps {
  readonly title: string;
  readonly promptLatex?: string;
  readonly solutionText: string;
}

function splitIntoSteps(raw: string): ReadonlyArray<string> {
  const cleaned = (raw || '').trim();
  if (!cleaned) return [];

  // 1. Si viene separado por saltos de línea, usarlos
  const byLines = cleaned
    .split(/\n+/)
    .map(s => s.trim())
    .filter(Boolean);
  if (byLines.length >= 2) return byLines;

  // 2. Si viene separado por flechas (→) o puntos seguidos, dividir en pasos cortos
  const byArrows = cleaned
    .split(/\s*→\s*/)
    .map(s => s.trim())
    .filter(Boolean);
  if (byArrows.length >= 2) return byArrows;

  const bySentences = cleaned
    .split(/(?<=\.)\s+(?=[A-ZÁÉÍÓÚÑ0-9$])/)
    .map(s => s.trim())
    .filter(Boolean);
  return bySentences.length > 0 ? bySentences : [cleaned];
}

export const StepByStepRevealExample: React.FC<StepByStepRevealExampleProps> = ({
  title,
  promptLatex,
  solutionText
}) => {
  const steps = useMemo(() => splitIntoSteps(solutionText), [solutionText]);
  const [revealedCount, setRevealedCount] = useState<number>(1);

  if (steps.length === 0) return null;

  const allRevealed = revealedCount >= steps.length;

  return (
    <div className="p-4 rounded-2xl bg-indigo-50/80 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/60 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-black uppercase tracking-wider text-indigo-800 dark:text-indigo-300 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{title}</span>
        </span>
        {!allRevealed && steps.length > 1 && (
          <button
            type="button"
            onClick={() => setRevealedCount(steps.length)}
            className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
          >
            <Eye className="w-3 h-3" />
            <span>Ver todos</span>
          </button>
        )}
      </div>

      {promptLatex && (
        <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-indigo-200/80 dark:border-indigo-800/50 text-xs sm:text-sm font-bold text-slate-900 dark:text-white overflow-x-auto">
          <MathRenderer text={promptLatex} />
        </div>
      )}

      <div className="space-y-2">
        {steps.slice(0, revealedCount).map((stepText, idx) => (
          <div
            key={idx}
            className="p-2.5 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-indigo-200/70 dark:border-indigo-800/40 flex items-start gap-2.5 animate-fadeIn"
          >
            <span className="w-5 h-5 rounded-md bg-indigo-500 text-white text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5">
              {idx + 1}
            </span>
            <div className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed overflow-x-auto flex-1">
              <MathRenderer text={stepText.replace(/^\d+\.\s*/, '')} />
            </div>
          </div>
        ))}
      </div>

      {!allRevealed && (
        <button
          type="button"
          onClick={() => setRevealedCount(prev => Math.min(steps.length, prev + 1))}
          className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black flex items-center justify-center gap-1.5 transition-all active:scale-[0.99]"
        >
          <ChevronDown className="w-4 h-4" />
          <span>
            Destapar Paso {revealedCount + 1} de {steps.length}
          </span>
        </button>
      )}
    </div>
  );
};
