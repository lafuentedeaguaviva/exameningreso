import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { DesignTokens } from '../../styles/designTokens';

interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

const FAQ_ITEMS: ReadonlyArray<FaqItem> = [
  {
    question: '¿Funciona bien en mi celular sin descargar una app pesada?',
    answer:
      'Sí. proyectoedu.cloud está diseñada 100% mobile-first para celular Android y iPhone: navega con una sola mano, resuelve simulacros cronometrados y guarda tu progreso en la nube desde Chrome o Safari.'
  },
  {
    question: '¿Cómo funciona el pago por QR y cuánto tarda en activarse?',
    answer:
      'Al elegir tu plan te mostramos el QR y un monto exacto con centavos únicos (por ejemplo Bs. 79.17). Apenas realizas la transferencia desde tu banco o Yape Bolivia, nuestro sistema detecta la confirmación automáticamente en segundos. También tienes respaldo directo por WhatsApp.'
  },
  {
    question: '¿El Pase hasta Febrero me cobra automáticamente después?',
    answer:
      'No. Es un único pago sin tarjeta y sin cobros recurrentes. Tu acceso premium queda activo hasta el 28 de febrero y luego vuelve al Plan Explorador gratuito sin cargos sorpresa.'
  },
  {
    question: '¿Qué instituciones y exámenes cubre proyectoedu.cloud?',
    answer:
      'Cubrimos 89 carreras y programas en Universidades Públicas (UMSA, UMSS, UAGRM, USFX y más), Normales Superiores (ESFM), Institutos Militares (COLMIL, EMI) y Sistema Policial (ANAPOL, FATESCIPOL).'
  }
];

export const LandingFaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-14 sm:py-20 px-4 sm:px-6 max-w-3xl mx-auto">
      <div className="text-center space-y-2 mb-8 sm:mb-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Preguntas frecuentes</span>
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Resolvemos tus dudas antes de empezar
        </h2>
      </div>

      <div className="space-y-3">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.question} className={`${DesignTokens.surface.card} rounded-2xl overflow-hidden`}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full px-4 sm:px-5 py-4 text-left flex items-center justify-between gap-3 min-h-[54px]"
                aria-expanded={isOpen}
              >
                <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-cyan-500' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-4 sm:px-5 pb-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/80 pt-3">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
