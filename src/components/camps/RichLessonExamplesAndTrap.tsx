import React, { useState } from 'react';
import {
  RichLessonVideo,
  RichTrapComparison,
  RichWorkedExample
} from '../../types/richLesson';
import { MathRenderer } from '../socratic/MathRenderer';
import { CheckCircle2, Eye, PlayCircle, XCircle } from 'lucide-react';

/**
 * Garantiza que expresiones LaTeX puras sin delimitadores `$...$`
 * (por ejemplo `268 + 157 \rightarrow 31115`) se rendericen como fórmula
 * y no como texto crudo.
 */
function ensureMathDelimiters(text: string): string {
  const trimmed = text.trim();
  if (!trimmed || trimmed.includes('$')) return text;
  if (/\\[a-zA-Z]+/.test(trimmed)) {
    return `$${trimmed}$`;
  }
  return text;
}

interface ProgressiveExampleCardProps {
  readonly example: RichWorkedExample;
}

const ProgressiveExampleCard: React.FC<ProgressiveExampleCardProps> = ({ example }) => {
  const [revealedCount, setRevealedCount] = useState<number>(1);
  const totalSteps = example.stepsLatex.length;
  const allRevealed = revealedCount >= totalSteps;
  const isExam = example.level === 'EXAMEN';

  return (
    <div
      className={`p-4 rounded-2xl border space-y-2.5 ${
        isExam
          ? 'bg-indigo-50/60 dark:bg-indigo-950/25 border-indigo-200 dark:border-indigo-800/70'
          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
            isExam
              ? 'bg-indigo-600 text-white'
              : 'bg-emerald-600 text-white'
          }`}
        >
          {isExam ? '🎯 Ejemplo Nivel Examen' : '🧩 Ejemplo Básico Paso a Paso'}
        </span>
        <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
          {example.title}
        </span>
      </div>

      <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-xs sm:text-sm font-black text-slate-900 dark:text-white overflow-x-auto leading-relaxed">
        <MathRenderer text={ensureMathDelimiters(example.problemLatex)} />
      </div>

      <div className="space-y-1.5">
        {example.stepsLatex.slice(0, revealedCount).map((step, idx) => (
          <div
            key={idx}
            className="p-2.5 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-200/70 dark:border-slate-800 flex items-start gap-2 animate-fadeIn"
          >
            <span className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5">
              {idx + 1}
            </span>
            <div className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed overflow-x-auto">
              <MathRenderer text={ensureMathDelimiters(step)} />
            </div>
          </div>
        ))}
      </div>

      {!allRevealed ? (
        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => setRevealedCount(prev => Math.min(totalSteps, prev + 1))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black transition-all active:scale-95"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>
              Destapar paso {revealedCount + 1} de {totalSteps}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setRevealedCount(totalSteps)}
            className="px-2.5 py-1.5 rounded-xl text-[11px] font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
          >
            Ver todo
          </button>
        </div>
      ) : (
        <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-xs font-black text-emerald-900 dark:text-emerald-200 overflow-x-auto">
          ✅ Respuesta final: <MathRenderer text={ensureMathDelimiters(example.finalAnswerLatex)} />
        </div>
      )}
    </div>
  );
};

function resolveEmbedVideoUrl(rawUrl: string): { readonly kind: 'IFRAME' | 'VIDEO'; readonly src: string } | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed)) {
    return { kind: 'VIDEO', src: trimmed };
  }
  const ytMatch = trimmed.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{6,})/);
  if (ytMatch) {
    return { kind: 'IFRAME', src: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0` };
  }
  return { kind: 'IFRAME', src: trimmed };
}

export const RichLessonVideoPlayer: React.FC<{ readonly video: RichLessonVideo }> = ({ video }) => {
  const resolved = resolveEmbedVideoUrl(video.url);
  if (!resolved) return null;

  return (
    <div className="p-3.5 rounded-2xl bg-slate-900 text-white border border-slate-700 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-amber-400">
          <PlayCircle className="w-4 h-4" />
          <span>{video.title || 'Video Explicativo del Tema'}</span>
        </span>
        {video.durationLabel && (
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
            {video.durationLabel}
          </span>
        )}
      </div>
      {resolved.kind === 'VIDEO' ? (
        <video
          controls
          playsInline
          preload="metadata"
          className="w-full rounded-xl bg-black max-h-64"
          src={resolved.src}
        />
      ) : (
        <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
          <iframe
            src={resolved.src}
            title={video.title || 'Video Explicativo'}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}
    </div>
  );
};

export const RichLessonTrapComparisonCard: React.FC<{ readonly trap: RichTrapComparison }> = ({ trap }) => (
  <div className="p-4 rounded-2xl bg-rose-50/70 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-800/60 space-y-3">
    <span className="text-[10px] font-black uppercase tracking-wider text-rose-700 dark:text-rose-300 block">
      🚨 Contraste Anti-Trampa: Qué NO hacer vs. Qué SÍ hacer
    </span>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border-2 border-rose-300 dark:border-rose-800 space-y-1">
        <div className="flex items-center gap-1.5 text-[11px] font-black text-rose-700 dark:text-rose-400">
          <XCircle className="w-4 h-4 shrink-0" />
          <span>{trap.wrongTitle}</span>
        </div>
        <div className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed overflow-x-auto">
          <MathRenderer text={ensureMathDelimiters(trap.wrongLatex)} />
        </div>
      </div>
      <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border-2 border-emerald-300 dark:border-emerald-800 space-y-1">
        <div className="flex items-center gap-1.5 text-[11px] font-black text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{trap.rightTitle}</span>
        </div>
        <div className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed overflow-x-auto">
          <MathRenderer text={ensureMathDelimiters(trap.rightLatex)} />
        </div>
      </div>
    </div>
    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 leading-relaxed">
      💡 <strong className="font-black">Por qué pasa:</strong>{' '}
      <MathRenderer text={trap.whyItHappens} />
    </p>
  </div>
);

export const RichLessonProgressiveExamples: React.FC<{
  readonly examples: ReadonlyArray<RichWorkedExample>;
}> = ({ examples }) => (
  <div className="space-y-3">
    {examples.map((ex, idx) => (
      <ProgressiveExampleCard key={`${ex.level}-${idx}`} example={ex} />
    ))}
  </div>
);
