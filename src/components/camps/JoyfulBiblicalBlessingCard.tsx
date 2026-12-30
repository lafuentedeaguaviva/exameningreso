import React, { useEffect, useRef, useState } from 'react';
import { RefreshCw, Sparkles } from 'lucide-react';
import {
  getNextJoyfulBiblicalClosing,
  JoyfulBiblicalClosing,
  JoyfulBiblicalClosingService
} from '../../domain/services/joyfulBiblicalClosingService';

interface JoyfulBiblicalBlessingCardProps {
  readonly seedKey: string;
  readonly subtitle?: string;
}

export const JoyfulBiblicalBlessingCard: React.FC<JoyfulBiblicalBlessingCardProps> = ({
  seedKey,
  subtitle
}) => {
  const [closing, setClosing] = useState<JoyfulBiblicalClosing>(() =>
    getNextJoyfulBiblicalClosing()
  );
  const isFirstRender = useRef(true);

  useEffect(() => {
    void JoyfulBiblicalClosingService.syncFromCloud();
  }, []);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setClosing(prev => getNextJoyfulBiblicalClosing(prev.id));
  }, [seedKey]);

  return (
    <div className="p-3.5 rounded-2xl bg-gradient-to-br from-amber-50 via-yellow-50/80 to-emerald-50 dark:from-amber-950/35 dark:via-slate-900 dark:to-emerald-950/30 border border-amber-300/70 dark:border-amber-700/60 text-left space-y-2 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
          <span className="text-[11px] font-black uppercase tracking-wide text-amber-900 dark:text-amber-200 truncate">
            {subtitle || closing.hebrewCheer}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setClosing(prev => getNextJoyfulBiblicalClosing(prev.id))}
          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/80 dark:bg-slate-800/80 hover:bg-white dark:hover:bg-slate-800 border border-amber-300/60 dark:border-amber-700/60 text-[10px] font-black text-amber-800 dark:text-amber-200 shrink-0 transition-colors"
        >
          <RefreshCw className="w-3 h-3" />
          <span>Otra frase</span>
        </button>
      </div>

      <p className="text-xs sm:text-[13px] font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
        “{closing.quote}”
      </p>

      <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
        <span dir="rtl" className="truncate">
          {closing.hebrewCheer}
        </span>
        <span className="shrink-0 font-black text-amber-800 dark:text-amber-300">
          — {closing.verseRef}
        </span>
      </div>
    </div>
  );
};
