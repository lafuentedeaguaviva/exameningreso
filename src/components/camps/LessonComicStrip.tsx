import React, { useState } from 'react';
import { MathRenderer } from '../socratic/MathRenderer';
import { RICH_CAMP_LESSONS } from '../../data/richCampLessons';

interface ComicPanelDialogue {
  readonly mateoAsk: string;
  readonly profeExplain: string;
  readonly mateoAha: string;
}

interface LessonComicStripProps {
  readonly topicId: string;
  readonly topicTitle: string;
  readonly microLessonSummary: string;
  readonly goldenRule: string;
  readonly mashalAnalogy: string;
  readonly topTrapWarning?: string;
}

/**
 * Guiones artesanales para los temas estrella (y generador inteligente para los 131 temas).
 */
const CUSTOM_COMIC_SCRIPTS: Record<string, ComicPanelDialogue> = {
  'tema-mat-bas-resta': {
    mateoAsk: 'Profe, siempre me enredo prestando cuando resto 500 − 168 con tantos ceros…',
    profeExplain: '¡Usa el truco ninja! Réstale 1 a ambos números: 499 − 167. ¡Ya no hay ningún cero y da exactamente lo mismo (332)!',
    mateoAha: '¡Qué trucazo! Bajar 1 a ambos números elimina los ceros para siempre.'
  },
  'tema-mat-bas-div': {
    mateoAsk: 'Repartí 26 caramelos entre 4 amigos: le di 5 a cada uno y me sobraron 6… ¿está bien?',
    profeExplain: '¡Fíjate! Si te sobran 6 caramelos y son 4 amigos, ¡todavía puedes dar 1 caramelo más a cada uno! El residuo siempre debe ser menor que 4.',
    mateoAha: '¡Cierto! Son 6 para cada uno (24) y solo sobran 2.'
  },
  'tema-mat-dec-valor': {
    mateoAsk: 'Profe, ¿0.7 y 0.07 no son casi lo mismo? ¡Los dos tienen un 7!',
    profeExplain: '¡Buena pregunta! Imagina 1 boliviano en 100 centavos: 0.7 son 70 centavos, pero 0.07 son solo 7 centavos.',
    mateoAha: '¡Ahhh! ¡El cero después de la coma cambia 10 veces el valor!'
  },
  'tema-mat-dec-suma-resta': {
    mateoAsk: 'Para sumar 12.5 + 3.25, ¿alineo todo a la derecha como en primaria?',
    profeExplain: '¡Nunca! En decimales la COMA manda: alinea coma debajo de coma y rellena con ceros: 12.50 + 3.25.',
    mateoAha: '¡Clarísimo! Es como sumar billetes con billetes y centavos con centavos.'
  },
  'tema-mat-uni-longitud': {
    mateoAsk: 'Siempre me confundo: para pasar de km a metros, ¿multiplico o divido?',
    profeExplain: 'Usa la Escalera Métrica: bajar escalones (km → m) da impulso = MULTIPLICAS ×10 por escalón. Subir = DIVIDES.',
    mateoAha: '¡Genial! De km a m bajo 3 escalones, así que multiplico por 1000.'
  },
  'tema-mat-r3-inversa': {
    mateoAsk: 'Si 4 obreros pintan en 6 días, entonces 8 obreros tardan 12 días… ¿no?',
    profeExplain: '¡Alto ahí! Si hay el DOBLE de amigos ayudando, ¿tardan más o MENOS días? ¡Tardan la MITAD (3 días)!',
    mateoAha: '¡Verdad! Cuando uno sube y el otro baja es INVERSA: multiplico recto, nunca en cruz.'
  },
  'tema-mat-r3-directa': {
    mateoAsk: '¿Cómo sé cuándo sí debo multiplicar en cruz en una Regla de Tres?',
    profeExplain: 'Pregúntate: si compro el DOBLE de cuadernos, ¿pago el DOBLE? ¡Sí! Ambos suben juntos → Directa (en cruz).',
    mateoAha: '¡Fácil! Más con más = en cruz. Más con menos = recto.'
  },
  'tema-mat-ecuaciones-lineales': {
    mateoAsk: '¿Por qué un número que suma "pasa restando" al otro lado?',
    profeExplain: 'Imagina una balanza equilibrada: para mantener el equilibrio, lo que quitas de un lado lo quitas del otro.',
    mateoAha: '¡Ahora sí tiene lógica! No es magia, es mantener la balanza en equilibrio.'
  },
  'tema-mat-ari-pemdas': {
    mateoAsk: 'Profe, en 4 + 3 × 5 yo sumé 4 + 3 = 7 y luego × 5 = 35… ¿por qué salió mal?',
    profeExplain: 'Porque × y ÷ tienen pase VIP antes que + y −. Primero haces 3 × 5 = 15, y recién sumas 4 = 19.',
    mateoAha: '¡Anotado! Multiplicación y división siempre van antes que suma y resta.'
  },
  'tema-mat-pitagoras': {
    mateoAsk: 'En un triángulo con lados 3 y 4, hice 3² + 4² = 25… ¿entonces la hipotenusa mide 25?',
    profeExplain: '¡Casi! 25 es c² (al cuadrado). Falta el toque final: sacar la raíz √25 = 5.',
    mateoAha: '¡Nunca más me olvido de la raíz cuadrada al final!'
  },
  'tema-mat-trigonometria': {
    mateoAsk: '¿De verdad tengo que memorizar sen(30°), sen(45°) y sen(60°) sin calculadora?',
    profeExplain: '¡Usa el truco de las raíces! Solo cuenta 1, 2, 3 con raíz arriba y divide entre 2: √1/2, √2/2 y √3/2.',
    mateoAha: '¡Qué truco tan fácil! 30° = 1/2, 45° = √2/2, 60° = √3/2.'
  }
};

const ComicCharacterAvatar: React.FC<{
  readonly src: string;
  readonly alt: string;
  readonly borderClass: string;
  readonly fallback: React.ReactNode;
}> = ({ src, alt, borderClass, fallback }) => {
  const [failed, setFailed] = useState<boolean>(false);
  if (failed) return <>{fallback}</>;
  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover bg-white border-2 shadow-sm shrink-0 ${borderClass}`}
    />
  );
};

const MateoAvatarSvg: React.FC<{ readonly mood: 'curious' | 'happy' }> = ({ mood }) => (
  <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
    <circle cx="32" cy="32" r="30" fill={mood === 'happy' ? '#d1fae5' : '#fef3c7'} stroke={mood === 'happy' ? '#10b981' : '#f59e0b'} strokeWidth="2.5" />
    {/* Cabello */}
    <path d="M16 28 C16 14, 48 14, 48 28 C44 21, 20 21, 16 28 Z" fill="#1e293b" />
    {/* Cara */}
    <circle cx="32" cy="35" r="15" fill="#fde68a" />
    {/* Ojos */}
    <circle cx="26" cy="33" r="2.2" fill="#0f172a" />
    <circle cx="38" cy="33" r="2.2" fill="#0f172a" />
    {/* Expresión */}
    {mood === 'happy' ? (
      <path d="M25 40 Q32 47 39 40" fill="none" stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" />
    ) : (
      <>
        <path d="M27 42 Q32 39 37 42" fill="none" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
        <text x="48" y="18" fontSize="14" fontWeight="900" fill="#d97706">?</text>
      </>
    )}
  </svg>
);

const ProfeAvatarSvg: React.FC = () => (
  <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
    <circle cx="32" cy="32" r="30" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
    {/* Cabello + lentes */}
    <path d="M17 26 C18 14, 46 14, 47 26 C42 20, 22 20, 17 26 Z" fill="#334155" />
    <circle cx="32" cy="35" r="15" fill="#fed7aa" />
    <rect x="21" y="29" width="9" height="7" rx="3" fill="#ffffff" stroke="#0f172a" strokeWidth="1.8" />
    <rect x="34" y="29" width="9" height="7" rx="3" fill="#ffffff" stroke="#0f172a" strokeWidth="1.8" />
    <line x1="30" y1="32.5" x2="34" y2="32.5" stroke="#0f172a" strokeWidth="1.8" />
    <circle cx="25.5" cy="32.5" r="1.6" fill="#0f172a" />
    <circle cx="38.5" cy="32.5" r="1.6" fill="#0f172a" />
    <path d="M26 42 Q32 46 38 42" fill="none" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const LessonComicStrip: React.FC<LessonComicStripProps> = ({
  topicId,
  topicTitle,
  microLessonSummary,
  goldenRule,
  mashalAnalogy,
  topTrapWarning
}) => {
  const richLesson = RICH_CAMP_LESSONS[topicId];
  const custom = richLesson?.comic || CUSTOM_COMIC_SCRIPTS[topicId];

  const script: ComicPanelDialogue = custom || {
    mateoAsk: topTrapWarning
      ? `Profe, en "${topicTitle}" siempre me confundo con esto: ${topTrapWarning}`
      : `Profe, ¿cómo puedo entender "${topicTitle}" de forma fácil sin memorizar todo?`,
    profeExplain: `${microLessonSummary} 💡 ${mashalAnalogy}`,
    mateoAha: `¡Ahora sí lo entendí! Solo debo recordar la Regla de Oro:`
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">
          💬 Mini-Cómic Ilustrado (3 viñetas rápidas)
        </span>
      </div>

      {/* Viñeta 1: Duda de Mateo */}
      <div className="p-3 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border-2 border-amber-200 dark:border-amber-800/60 flex items-start gap-3">
        <ComicCharacterAvatar
          src="/comic/mateo-curious.jpg"
          alt="Mateo curioso"
          borderClass="border-amber-400"
          fallback={<MateoAvatarSvg mood="curious" />}
        />
        <div className="min-w-0 flex-1">
          <span className="text-[10px] font-black uppercase text-amber-800 dark:text-amber-300 block">
            Viñeta 1 • Mateo pregunta:
          </span>
          <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug mt-0.5">
            <MathRenderer text={`"${script.mateoAsk}"`} />
          </div>
        </div>
      </div>

      {/* Viñeta 2: Explicación de Profe Selah */}
      <div className="p-3 rounded-2xl bg-sky-50/80 dark:bg-sky-950/30 border-2 border-sky-200 dark:border-sky-800/60 flex items-start gap-3 flex-row-reverse">
        <ComicCharacterAvatar
          src="/comic/profe-explain.jpg"
          alt="Profe Selah explicando"
          borderClass="border-sky-400"
          fallback={<ProfeAvatarSvg />}
        />
        <div className="min-w-0 flex-1">
          <span className="text-[10px] font-black uppercase text-sky-800 dark:text-sky-300 block">
            Viñeta 2 • Profe Selah explica:
          </span>
          <div className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed mt-0.5">
            <MathRenderer text={script.profeExplain} />
          </div>
        </div>
      </div>

      {/* Viñeta 3: ¡Ajá! de Mateo + Regla de Oro */}
      <div className="p-3 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/30 border-2 border-emerald-300 dark:border-emerald-800/60 flex items-start gap-3">
        <ComicCharacterAvatar
          src="/comic/mateo-aha.jpg"
          alt="Mateo celebrando"
          borderClass="border-emerald-400"
          fallback={<MateoAvatarSvg mood="happy" />}
        />
        <div className="min-w-0 flex-1 space-y-1">
          <span className="text-[10px] font-black uppercase text-emerald-800 dark:text-emerald-300 block">
            Viñeta 3 • ¡Ajá! Truco inolvidable:
          </span>
          <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug">
            "{script.mateoAha}"
          </p>
          {!custom && (
            <div className="px-2.5 py-1.5 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-emerald-200 dark:border-emerald-800 text-xs font-black text-emerald-800 dark:text-emerald-300 overflow-x-auto">
              <MathRenderer text={goldenRule} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
