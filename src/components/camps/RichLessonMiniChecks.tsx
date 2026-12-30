import React, { useState } from 'react';
import { RichLessonMiniCheck } from '../../types/richLesson';
import { MathRenderer } from '../socratic/MathRenderer';

interface RichLessonMiniChecksProps {
  readonly primaryCheck: RichLessonMiniCheck;
  readonly extraChecks?: ReadonlyArray<RichLessonMiniCheck>;
}

const SingleMiniCheckCard: React.FC<{
  readonly check: RichLessonMiniCheck;
  readonly index: number;
  readonly total: number;
}> = ({ check, index, total }) => {
  const [pickedIndex, setPickedIndex] = useState<number | null>(null);

  return (
    <div className="p-4 rounded-2xl bg-violet-50/80 dark:bg-violet-950/30 border-2 border-violet-300 dark:border-violet-800 space-y-2.5">
      {total > 1 && (
        <span className="text-[10px] font-black uppercase tracking-wider text-violet-700 dark:text-violet-300 block">
          ⚡ Calentamiento {index + 1} de {total} (sin nota)
        </span>
      )}
      <div className="text-xs sm:text-sm font-black text-slate-900 dark:text-white overflow-x-auto leading-relaxed">
        <MathRenderer text={check.prompt} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {check.options.map((opt, idx) => {
          const picked = pickedIndex === idx;
          const isRight = idx === check.correctIndex;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setPickedIndex(idx)}
              className={`py-2 px-3 rounded-xl border-2 text-xs font-black transition-all text-left sm:text-center overflow-x-auto ${
                pickedIndex === null
                  ? 'bg-white dark:bg-slate-900 border-violet-200 dark:border-violet-800 hover:border-violet-500 text-slate-800 dark:text-slate-100'
                  : isRight
                    ? 'bg-emerald-500 text-slate-950 border-emerald-600'
                    : picked
                      ? 'bg-rose-100 dark:bg-rose-950/50 border-rose-400 text-rose-800 dark:text-rose-200'
                      : 'bg-white/60 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 opacity-60'
              }`}
            >
              <MathRenderer text={opt} />
            </button>
          );
        })}
      </div>
      {pickedIndex !== null && (
        <div
          className={`text-xs font-bold leading-relaxed ${
            pickedIndex === check.correctIndex
              ? 'text-emerald-700 dark:text-emerald-300'
              : 'text-amber-800 dark:text-amber-300'
          }`}
        >
          <MathRenderer
            text={
              pickedIndex === check.correctIndex
                ? `🎉 ${check.successFeedback}`
                : `💡 ${check.retryFeedback}`
            }
          />
        </div>
      )}
    </div>
  );
};

export const RichLessonMiniChecks: React.FC<RichLessonMiniChecksProps> = ({
  primaryCheck,
  extraChecks
}) => {
  const allChecks: ReadonlyArray<RichLessonMiniCheck> = [
    primaryCheck,
    ...(extraChecks ?? [])
  ];

  return (
    <div className="space-y-3">
      {allChecks.map((check, idx) => (
        <SingleMiniCheckCard
          key={`${idx}-${check.prompt.slice(0, 24)}`}
          check={check}
          index={idx}
          total={allChecks.length}
        />
      ))}
    </div>
  );
};
