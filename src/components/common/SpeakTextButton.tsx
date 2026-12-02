import React, { useEffect, useState } from 'react';
import { Volume2, Square } from 'lucide-react';
import { speechSynthesisWrapper } from '../../infrastructure/speech/speechSynthesisWrapper';

interface SpeakTextButtonProps {
  readonly speechKey: string;
  readonly text: string;
  readonly labelIdle?: string;
  readonly labelActive?: string;
}

/**
 * Botón atómico reutilizable para narración en voz alta (Español es-BO / LATAM a $0 tokens).
 */
export const SpeakTextButton: React.FC<SpeakTextButtonProps> = ({
  speechKey,
  text,
  labelIdle = 'Escuchar',
  labelActive = 'Detener audio'
}) => {
  const [activeKey, setActiveKey] = useState<string | null>(() =>
    speechSynthesisWrapper.getActiveKey()
  );

  useEffect(() => {
    const unsubscribe = speechSynthesisWrapper.subscribe(setActiveKey);
    return () => {
      unsubscribe();
      if (speechSynthesisWrapper.getActiveKey() === speechKey) {
        speechSynthesisWrapper.stop();
      }
    };
  }, [speechKey]);

  if (!speechSynthesisWrapper.isSupported() || !text.trim()) {
    return null;
  }

  const isSpeakingThis = activeKey === speechKey;

  return (
    <button
      type="button"
      onClick={() => speechSynthesisWrapper.toggleSpeak(speechKey, text)}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all shrink-0 ${
        isSpeakingThis
          ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-sm animate-pulse'
          : 'bg-white/90 dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-cyan-700 dark:text-cyan-300 hover:border-cyan-400'
      }`}
      title="Narración por voz en español"
    >
      {isSpeakingThis ? (
        <>
          <Square className="w-3 h-3 fill-current" />
          <span>{labelActive}</span>
        </>
      ) : (
        <>
          <Volume2 className="w-3.5 h-3.5" />
          <span>{labelIdle}</span>
        </>
      )}
    </button>
  );
};
