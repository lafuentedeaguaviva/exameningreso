import React, { useState } from 'react';
import { Bot, Sparkles } from 'lucide-react';
import {
  GeneratedSocraticChallengeItem,
  GeneratedTutorFaqItem
} from '../../types/ingestionPedagogy';

interface PedagogicalPreviewTabProps {
  readonly challenges: ReadonlyArray<GeneratedSocraticChallengeItem>;
  readonly faqs: ReadonlyArray<GeneratedTutorFaqItem>;
  readonly onGoToAiTab: () => void;
}

export const PedagogicalPreviewTab: React.FC<PedagogicalPreviewTabProps> = ({
  challenges,
  faqs,
  onGoToAiTab
}) => {
  const [section, setSection] = useState<'CHALLENGES' | 'FAQS'>(
    challenges.length > 0 ? 'CHALLENGES' : 'FAQS'
  );

  if (challenges.length === 0 && faqs.length === 0) {
    return (
      <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-950/60 border border-dashed border-slate-300 dark:border-slate-700 text-center space-y-3">
        <Sparkles className="w-8 h-8 text-cyan-500 mx-auto" />
        <h3 className="text-sm font-black text-slate-900 dark:text-white">
          Todavía no hay Retos Mashal ni Dudas de Isa generados para este ámbito
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          Ve a la pestaña <strong>1. Procesar con IA</strong>, marca los pasos B y C y presiona <strong>Ejecutar pendientes</strong>.
        </p>
        <button
          type="button"
          onClick={onGoToAiTab}
          className="px-4 py-2 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-black shadow-xs"
        >
          Ir a 1. Procesar con IA
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 flex-wrap">
        <button
          type="button"
          onClick={() => setSection('CHALLENGES')}
          className={`px-3.5 py-2 rounded-2xl text-xs font-black flex items-center gap-1.5 transition-all ${
            section === 'CHALLENGES'
              ? 'bg-amber-400 text-slate-950 shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Ejercicios Gemelos / Retos Mashal ({challenges.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setSection('FAQS')}
          className={`px-3.5 py-2 rounded-2xl text-xs font-black flex items-center gap-1.5 transition-all ${
            section === 'FAQS'
              ? 'bg-cyan-500 text-slate-950 shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          <Bot className="w-3.5 h-3.5" />
          <span>Dudas Frecuentes Tutor IA "Isa" ({faqs.length})</span>
        </button>
      </div>

      {section === 'CHALLENGES' ? (
        challenges.length === 0 ? (
          <p className="text-xs text-slate-500 py-6 text-center">
            No hay retos generados aún para esta materia.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[560px] overflow-y-auto pr-1">
            {challenges.map(ch => (
              <div
                key={ch.id}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-2 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-black text-slate-900 dark:text-white truncate">
                    {ch.esRetoPrincipal ? '🏛️ Principal' : `♊ Gemelo #${ch.ordenEnFamilia - 1}`} • {ch.titulo}
                  </span>
                  <span className="px-2 py-0.5 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-black text-[10px] shrink-0">
                    Clave: {ch.opcionCorrecta}
                  </span>
                </div>
                <p className="text-[11px] text-slate-700 dark:text-slate-200 leading-relaxed">
                  {ch.enunciadoProblema}
                </p>
                <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                  {ch.opciones.map(o => (
                    <div
                      key={o.id}
                      className={`px-2 py-1 rounded-lg border truncate ${
                        o.id === ch.opcionCorrecta
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-300 font-bold'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500'
                      }`}
                    >
                      {o.id}) {o.texto}
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-amber-800 dark:text-amber-300 bg-amber-500/10 p-2 rounded-xl">
                  <strong>Analogía Mashal:</strong> {ch.analogiaMashal}
                </p>
              </div>
            ))}
          </div>
        )
      ) : faqs.length === 0 ? (
        <p className="text-xs text-slate-500 py-6 text-center">
          No hay dudas frecuentes de Isa generadas aún para esta materia.
        </p>
      ) : (
        <div className="space-y-2.5 max-h-[560px] overflow-y-auto pr-1">
          {faqs.map(faq => (
            <div
              key={faq.id}
              className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-2 text-xs"
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <strong className="text-slate-900 dark:text-white">
                  {faq.preguntaFrecuente}
                </strong>
                <span className="px-2 py-0.5 rounded-lg bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 text-[10px] font-black">
                  {faq.categoria}
                  {faq.opcionTrampaLetra ? ` • Opción ${faq.opcionTrampaLetra}` : ''}
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-[11px] text-indigo-900 dark:text-indigo-200 space-y-1">
                <div>
                  <strong>🧭 Modo Guía (antes de responder, sin spoiler):</strong> {faq.pistaSocraticaSinSpoiler}
                </div>
                {faq.pasosGuiaSocratica.length > 0 && (
                  <ol className="list-decimal list-inside space-y-0.5 text-[10px] opacity-90">
                    {faq.pasosGuiaSocratica.map(p => (
                      <li key={p.paso}>{p.pregunta}</li>
                    ))}
                  </ol>
                )}
              </div>
              <p className="text-[11px] text-slate-700 dark:text-slate-300 whitespace-pre-line">
                <strong>💬 Respuesta Isa (después de responder):</strong> {faq.respuestaIsaMarkdown}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
