import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Sparkles, CheckCircle2, Compass } from 'lucide-react';
import type { CampIntroGuideContent } from '../../types/campIntroGuide';
import { SpeakTextButton } from '../common/SpeakTextButton';

interface CampIntroGuideCardProps {
  readonly guide: CampIntroGuideContent | undefined;
  readonly defaultExpanded?: boolean;
}

/**
 * Tarjeta educativa de bienvenida al campamento:
 * explica de forma clara, visual y amigable para niños y jóvenes
 * qué van a aprender, por qué sirve y cómo se conectan los temas.
 */
export const CampIntroGuideCard: React.FC<CampIntroGuideCardProps> = ({
  guide,
  defaultExpanded = false
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(defaultExpanded);

  if (!guide) {
    return null;
  }

  const fullSpeechText = [
    guide.welcomeTitle,
    guide.kidFriendlyHook,
    guide.bigIdeaTitle,
    guide.bigIdeaExplanation,
    `Lo que ya sabes: ${guide.whatYouAlreadyKnow.join('. ')}`,
    `Recuerda: ${guide.goldenMindset}`
  ].join('. ');

  return (
    <section className="rounded-3xl bg-gradient-to-br from-sky-50/90 via-white to-emerald-50/70 dark:from-sky-950/35 dark:via-slate-900 dark:to-emerald-950/25 border border-sky-200/90 dark:border-sky-800/60 shadow-sm overflow-hidden">
      <div className="p-4 sm:p-5 flex items-start sm:items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setIsExpanded(prev => !prev)}
          className="flex-1 text-left flex items-start sm:items-center gap-3 group"
        >
          <div className="w-10 h-10 rounded-2xl bg-sky-500/15 dark:bg-sky-400/20 text-sky-700 dark:text-sky-300 flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div className="min-w-0 space-y-0.5">
            <span className="text-[10px] font-black uppercase tracking-wider text-sky-700 dark:text-sky-300 block">
              📖 Explicación de Inicio del Campamento
            </span>
            <h2 className="text-sm sm:text-base font-black text-slate-900 dark:text-white leading-snug group-hover:text-sky-700 dark:group-hover:text-sky-300 transition-colors">
              {guide.welcomeTitle}
            </h2>
            {!isExpanded && (
              <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-1">
                Toca aquí para leer qué vas a aprender, para qué sirve y cómo empezar sin miedo.
              </p>
            )}
          </div>
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <SpeakTextButton
            speechKey={`camp-intro-${guide.campId}`}
            text={fullSpeechText}
            labelIdle="Escuchar"
            labelActive="Pausar"
          />
          <button
            type="button"
            onClick={() => setIsExpanded(prev => !prev)}
            className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-black inline-flex items-center gap-1 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            aria-expanded={isExpanded}
          >
            <span>{isExpanded ? 'Ocultar' : 'Leer guía'}</span>
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="px-4 sm:px-5 pb-5 pt-1 space-y-4 border-t border-sky-200/70 dark:border-sky-800/50 animate-fadeIn">
          <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 leading-relaxed pt-2">
            {guide.kidFriendlyHook}
          </p>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-amber-50/90 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 space-y-1.5">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 dark:text-amber-300 inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{guide.bigIdeaTitle}</span>
            </span>
            <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed font-medium">
              {guide.bigIdeaExplanation}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 space-y-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block">
                🌎 ¿Dónde lo usas en tu vida?
              </span>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                {guide.realLifeExamples.map((example, idx) => (
                  <li key={idx}>{example}</li>
                ))}
              </ul>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 space-y-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-indigo-700 dark:text-indigo-400 block">
                🎒 Lo único que ya necesitas saber
              </span>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                {guide.whatYouAlreadyKnow.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 space-y-2.5">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-600 dark:text-slate-300 inline-flex items-center gap-1">
              <Compass className="w-3.5 h-3.5 text-emerald-500" />
              <span>Tu camino paso a paso en este campamento</span>
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {guide.roadmapSteps.map(step => (
                <div
                  key={step.order}
                  className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 space-y-1"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-500 text-slate-950 text-[10px] font-black flex items-center justify-center shrink-0">
                      {step.order}
                    </span>
                    <strong className="text-xs font-black text-slate-900 dark:text-white leading-tight">
                      {step.title}
                    </strong>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                    {step.kidSummary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-semibold text-emerald-900 dark:text-emerald-200 leading-relaxed">
            💚 <strong>Recuerda antes de empezar:</strong> {guide.goldenMindset}
          </div>
        </div>
      )}
    </section>
  );
};
