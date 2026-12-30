import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { DesignTokens } from '../../styles/designTokens';

interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

const FAQ_ITEMS: ReadonlyArray<FaqItem> = [
  {
    question: '¿Funciona bien en mi celular sin gastar muchos megas ni descargar apps pesadas?',
    answer:
      'Sí. proyectoedu.cloud está diseñada 100% mobile-first para celular Android y iPhone: carga rápido con datos móviles (Entel, Tigo o Viva), incluye pizarra táctil para hacer cuentas con el dedo y guarda tu progreso automáticamente en la nube.'
  },
  {
    question: '¿Qué incluyen los Campamentos Escolares (7 Escuelas) y el Plan Hermanos?',
    answer:
      'Incluyen una Radiografía inicial de 2 minutos para ubicar el nivel exacto de tu hijo (6° Primaria a 6° Secundaria), un horario liviano de 15 min al día en Matemáticas, Física, Química, Biología, Lenguaje, Inglés y Hebreo, juegos visuales y Diplomas PDF verificables. Con el Plan Hermanos (Bs. 89) pagas una vez y recibes 2 cuentas independientes para no mezclar avances.'
  },
  {
    question: '¿Cómo ayuda la plataforma a los postulantes de la ESFM (Normales)?',
    answer:
      'Realizas un diagnóstico inicial para medir tu brecha real frente a la nota mínima de ingreso, entrenas con simulacros cronometrados, detectas las trampas cognitivas de cada pregunta con el Tutor Socrático e incluso puedes imprimir cuadernillos con Hoja Óptica OMR idéntica al examen.'
  },
  {
    question: '¿Cómo funciona el pago por QR y cuánto tarda en activarse?',
    answer:
      'Al elegir tu plan te mostramos el QR y un monto exacto con centavos únicos (por ejemplo Bs. 79.17 o Bs. 89.24). Apenas realizas la transferencia desde tu banco o Yape Bolivia, el sistema la detecta automáticamente en segundos. También tienes botón directo a nuestro WhatsApp.'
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
