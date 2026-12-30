import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, CheckCircle2, Target, X, XCircle } from 'lucide-react';

interface TrigUnitCircleModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly onBackToHub?: () => void;
}

interface NotableAngleMeta {
  readonly deg: number;
  readonly rad: string;
  readonly sinExact: string;
  readonly cosExact: string;
  readonly tanExact: string;
}

const NOTABLE_ANGLES: ReadonlyArray<NotableAngleMeta> = [
  { deg: 0, rad: '0', sinExact: '0', cosExact: '1', tanExact: '0' },
  { deg: 30, rad: 'π/6', sinExact: '1/2', cosExact: '√3/2', tanExact: '√3/3' },
  { deg: 45, rad: 'π/4', sinExact: '√2/2', cosExact: '√2/2', tanExact: '1' },
  { deg: 60, rad: 'π/3', sinExact: '√3/2', cosExact: '1/2', tanExact: '√3' },
  { deg: 90, rad: 'π/2', sinExact: '1', cosExact: '0', tanExact: 'Indef.' },
  { deg: 120, rad: '2π/3', sinExact: '√3/2', cosExact: '-1/2', tanExact: '-√3' },
  { deg: 135, rad: '3π/4', sinExact: '√2/2', cosExact: '-√2/2', tanExact: '-1' },
  { deg: 150, rad: '5π/6', sinExact: '1/2', cosExact: '-√3/2', tanExact: '-√3/3' },
  { deg: 180, rad: 'π', sinExact: '0', cosExact: '-1', tanExact: '0' },
  { deg: 270, rad: '3π/2', sinExact: '-1', cosExact: '0', tanExact: 'Indef.' },
  { deg: 360, rad: '2π', sinExact: '0', cosExact: '1', tanExact: '0' }
];

const QUIZ_POOL = [
  { q: '¿Cuánto vale sen(30°)?', opts: ['1/2', '√2/2', '√3/2', '1'], ans: '1/2' },
  { q: '¿Cuánto vale cos(60°)?', opts: ['√3/2', '1/2', '0', '√2/2'], ans: '1/2' },
  { q: '¿Cuánto vale tan(45°)?', opts: ['0', '1/2', '1', '√3'], ans: '1' },
  { q: '¿Cuánto vale sen(90°)?', opts: ['0', '1/2', '1', '-1'], ans: '1' },
  { q: '¿Cuánto vale cos(0°)?', opts: ['0', '1', '-1', '1/2'], ans: '1' },
  { q: '¿Cuánto vale sen(45°)?', opts: ['1/2', '√2/2', '√3/2', '1'], ans: '√2/2' }
] as const;

export const TrigUnitCircleModal: React.FC<TrigUnitCircleModalProps> = ({
  isOpen,
  onClose,
  onBackToHub
}) => {
  const [angleDeg, setAngleDeg] = useState<number>(30);
  const [mode, setMode] = useState<'CIRCLE' | 'QUIZ'>('CIRCLE');
  const [quizIdx, setQuizIdx] = useState<number>(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState<number>(0);

  if (!isOpen) return null;

  const rad = (angleDeg * Math.PI) / 180;
  const sinVal = Math.sin(rad);
  const cosVal = Math.cos(rad);
  const tanVal = Math.abs(cosVal) < 0.0001 ? null : sinVal / cosVal;
  const exactMeta = NOTABLE_ANGLES.find(a => a.deg === angleDeg);

  // Coordenadas SVG (centro 140, 110; radio 82)
  const cx = 140;
  const cy = 110;
  const R = 82;
  const px = cx + R * cosVal;
  const py = cy - R * sinVal;

  const quadrant =
    angleDeg === 0 || angleDeg === 90 || angleDeg === 180 || angleDeg === 270 || angleDeg === 360
      ? 'Eje'
      : angleDeg < 90
        ? 'Cuadrante I (+,+)'
        : angleDeg < 180
          ? 'Cuadrante II (−,+)'
          : angleDeg < 270
            ? 'Cuadrante III (−,−)'
            : 'Cuadrante IV (+,−)';

  const currentQuiz = QUIZ_POOL[quizIdx % QUIZ_POOL.length];

  const modal = (
    <div
      className="fixed inset-0 z-[125] bg-slate-950/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="w-full sm:max-w-xl max-h-[92vh] flex flex-col bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
      >
        <div className="px-4 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5">
            {onBackToHub && (
              <button
                type="button"
                onClick={onBackToHub}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-500/15 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors shrink-0"
                title="Volver al menú de Herramientas"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div className="w-9 h-9 rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-400 block">
                Trigonometría Visual Interactiva
              </span>
              <h2 className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
                Círculo Trigonométrico Táctil
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 flex items-center justify-center"
            aria-label="Cerrar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-4 pt-3 pb-2 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setMode('CIRCLE')}
            className={`flex-1 py-2 rounded-xl text-xs font-black ${
              mode === 'CIRCLE'
                ? 'bg-indigo-500 text-white'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
            }`}
          >
            🎯 Mover Ángulo (0°–360°)
          </button>
          <button
            type="button"
            onClick={() => setMode('QUIZ')}
            className={`flex-1 py-2 rounded-xl text-xs font-black ${
              mode === 'QUIZ'
                ? 'bg-amber-400 text-slate-950'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
            }`}
          >
            ⚡ Reto Notables ({score})
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {mode === 'CIRCLE' ? (
            <>
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <svg viewBox="0 0 280 220" className="w-full h-52 mx-auto">
                  {/* Ejes */}
                  <line x1="25" y1={cy} x2="255" y2={cy} stroke="#94a3b8" strokeWidth="1.2" />
                  <line x1={cx} y1="15" x2={cx} y2="205" stroke="#94a3b8" strokeWidth="1.2" />
                  {/* Círculo unitario */}
                  <circle cx={cx} cy={cy} r={R} fill="none" stroke="#6366f1" strokeWidth="2" strokeOpacity="0.4" />

                  {/* Coseno (horizontal azul) */}
                  <line x1={cx} y1={cy} x2={px} y2={cy} stroke="#0ea5e9" strokeWidth="4" strokeLinecap="round" />
                  {/* Seno (vertical verde) */}
                  <line x1={px} y1={cy} x2={px} y2={py} stroke="#10b981" strokeWidth="4" strokeLinecap="round" />
                  {/* Radio (hipotenusa ámbar) */}
                  <line x1={cx} y1={cy} x2={px} y2={py} stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
                  {/* Punto P(cos, sen) */}
                  <circle cx={px} cy={py} r="6" fill="#f59e0b" stroke="#0f172a" strokeWidth="2" />

                  {/* Etiquetas */}
                  <text x="242" y={cy - 6} className="fill-slate-400 text-[10px] font-bold">0°</text>
                  <text x={cx + 6} y="24" className="fill-slate-400 text-[10px] font-bold">90°</text>
                  <text x="24" y={cy - 6} className="fill-slate-400 text-[10px] font-bold">180°</text>
                  <text x={cx + 6} y="204" className="fill-slate-400 text-[10px] font-bold">270°</text>
                </svg>
                <div className="flex items-center justify-center gap-4 text-[11px] font-black pt-1">
                  <span className="text-emerald-600 dark:text-emerald-400">● Verde = sen(θ)</span>
                  <span className="text-sky-600 dark:text-sky-400">● Azul = cos(θ)</span>
                  <span className="text-amber-600 dark:text-amber-400">● Radio = 1</span>
                </div>
              </div>

              {/* Slider + Presets notables */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-black">
                  <span className="text-slate-700 dark:text-slate-200">
                    Ángulo θ = <span className="text-indigo-600 dark:text-indigo-400 text-base">{angleDeg}°</span>
                    {exactMeta ? ` (${exactMeta.rad} rad)` : ''}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px]">
                    {quadrant}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={360}
                  step={5}
                  value={angleDeg}
                  onChange={e => setAngleDeg(Number(e.target.value))}
                  className="w-full accent-indigo-500"
                />
                <div className="flex flex-wrap gap-1.5">
                  {[0, 30, 45, 60, 90, 120, 135, 150, 180, 270].map(deg => (
                    <button
                      key={deg}
                      type="button"
                      onClick={() => setAngleDeg(deg)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-black border ${
                        angleDeg === deg
                          ? 'bg-indigo-500 text-white border-indigo-500'
                          : 'bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      {deg}°
                    </button>
                  ))}
                </div>
              </div>

              {/* Valores en vivo */}
              <div className="grid grid-cols-3 gap-2">
                <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300/60 dark:border-emerald-800 text-center">
                  <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-300 block">
                    sen({angleDeg}°)
                  </span>
                  <p className="text-base font-black text-slate-900 dark:text-white">
                    {exactMeta ? exactMeta.sinExact : sinVal.toFixed(3)}
                  </p>
                  <span className="text-[10px] font-mono text-slate-500">≈ {sinVal.toFixed(2)}</span>
                </div>

                <div className="p-3 rounded-2xl bg-sky-50 dark:bg-sky-950/30 border border-sky-300/60 dark:border-sky-800 text-center">
                  <span className="text-[10px] font-black uppercase text-sky-700 dark:text-sky-300 block">
                    cos({angleDeg}°)
                  </span>
                  <p className="text-base font-black text-slate-900 dark:text-white">
                    {exactMeta ? exactMeta.cosExact : cosVal.toFixed(3)}
                  </p>
                  <span className="text-[10px] font-mono text-slate-500">≈ {cosVal.toFixed(2)}</span>
                </div>

                <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300/60 dark:border-amber-800 text-center">
                  <span className="text-[10px] font-black uppercase text-amber-700 dark:text-amber-300 block">
                    tan({angleDeg}°)
                  </span>
                  <p className="text-base font-black text-slate-900 dark:text-white">
                    {exactMeta ? exactMeta.tanExact : tanVal === null ? 'Indef.' : tanVal.toFixed(2)}
                  </p>
                  <span className="text-[10px] font-mono text-slate-500">
                    {tanVal === null ? '∞' : `≈ ${tanVal.toFixed(2)}`}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-300/60 dark:border-indigo-800 text-center">
                <p className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                  {currentQuiz.q}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {currentQuiz.opts.map(opt => {
                  const isRight = picked !== null && opt === currentQuiz.ans;
                  const isWrong = picked === opt && opt !== currentQuiz.ans;
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={picked !== null}
                      onClick={() => {
                        setPicked(opt);
                        if (opt === currentQuiz.ans) setScore(prev => prev + 1);
                      }}
                      className={`py-3.5 px-4 rounded-2xl border-2 font-black text-sm flex items-center justify-center gap-2 transition-all ${
                        isRight
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-800 dark:text-emerald-200'
                          : isWrong
                            ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-800 dark:text-rose-200'
                            : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white'
                      }`}
                    >
                      <span>{opt}</span>
                      {isRight && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                      {isWrong && <XCircle className="w-4 h-4 text-rose-500" />}
                    </button>
                  );
                })}
              </div>
              {picked !== null && (
                <button
                  type="button"
                  onClick={() => {
                    setPicked(null);
                    setQuizIdx(prev => prev + 1);
                  }}
                  className="w-full py-3 rounded-2xl bg-indigo-500 text-white font-black text-sm"
                >
                  Siguiente ángulo notable →
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
};
