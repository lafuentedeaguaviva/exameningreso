import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, CheckCircle2, Compass, RotateCcw, Sparkles, X, XCircle } from 'lucide-react';

interface GeometryVisualCalculatorModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly onBackToHub?: () => void;
}

type ShapeId = 'RECTANGLE' | 'TRIANGLE' | 'CIRCLE' | 'CUBE' | 'CYLINDER' | 'SPHERE';

interface ShapeChallenge {
  readonly shape: ShapeId;
  readonly prompt: string;
  readonly targetValue: number;
  readonly unit: string;
}

const SHAPES: ReadonlyArray<{
  readonly id: ShapeId;
  readonly label: string;
  readonly group: '2D' | '3D';
  readonly emoji: string;
}> = [
  { id: 'RECTANGLE', label: 'Rectángulo', group: '2D', emoji: '▭' },
  { id: 'TRIANGLE', label: 'Triángulo', group: '2D', emoji: '△' },
  { id: 'CIRCLE', label: 'Círculo', group: '2D', emoji: '⭕' },
  { id: 'CUBE', label: 'Cubo', group: '3D', emoji: '🧊' },
  { id: 'CYLINDER', label: 'Cilindro', group: '3D', emoji: '🥫' },
  { id: 'SPHERE', label: 'Esfera', group: '3D', emoji: '⚽' }
];

function buildChallenge(): ShapeChallenge {
  const roll = Math.floor(Math.random() * 5);
  if (roll === 0) {
    const b = 4 + Math.floor(Math.random() * 8);
    const h = 3 + Math.floor(Math.random() * 7);
    return {
      shape: 'RECTANGLE',
      prompt: `Calcula el ÁREA de un rectángulo de base ${b} cm y altura ${h} cm`,
      targetValue: b * h,
      unit: 'cm²'
    };
  }
  if (roll === 1) {
    const b = (2 + Math.floor(Math.random() * 6)) * 2;
    const h = 3 + Math.floor(Math.random() * 7);
    return {
      shape: 'TRIANGLE',
      prompt: `Calcula el ÁREA de un triángulo de base ${b} cm y altura ${h} cm`,
      targetValue: (b * h) / 2,
      unit: 'cm²'
    };
  }
  if (roll === 2) {
    const a = 2 + Math.floor(Math.random() * 5);
    return {
      shape: 'CUBE',
      prompt: `Calcula el VOLUMEN de un cubo de arista ${a} cm`,
      targetValue: a * a * a,
      unit: 'cm³'
    };
  }
  if (roll === 3) {
    const b = 3 + Math.floor(Math.random() * 7);
    const h = 2 + Math.floor(Math.random() * 6);
    return {
      shape: 'RECTANGLE',
      prompt: `Calcula el PERÍMETRO de un rectángulo de base ${b} cm y altura ${h} cm`,
      targetValue: 2 * (b + h),
      unit: 'cm'
    };
  }
  const r = 2 + Math.floor(Math.random() * 4);
  return {
    shape: 'CIRCLE',
    prompt: `Calcula el ÁREA aproximada (usa π ≈ 3.14) de un círculo de radio ${r} cm`,
    targetValue: Number((3.14 * r * r).toFixed(2)),
    unit: 'cm²'
  };
}

export const GeometryVisualCalculatorModal: React.FC<GeometryVisualCalculatorModalProps> = ({
  isOpen,
  onClose,
  onBackToHub
}) => {
  const [shape, setShape] = useState<ShapeId>('RECTANGLE');
  const [valA, setValA] = useState<number>(8); // base / radio / arista
  const [valB, setValB] = useState<number>(5); // altura
  const [mode, setMode] = useState<'EXPLORE' | 'CHALLENGE'>('EXPLORE');
  const [challenge, setChallenge] = useState<ShapeChallenge>(() => buildChallenge());
  const [answerInput, setAnswerInput] = useState<string>('');
  const [feedback, setFeedback] = useState<'IDLE' | 'OK' | 'WRONG'>('IDLE');
  const [streak, setStreak] = useState<number>(0);

  const metrics = useMemo(() => {
    const pi = 3.1416;
    switch (shape) {
      case 'RECTANGLE': {
        const area = valA * valB;
        const perim = 2 * (valA + valB);
        return {
          primaryLabel: 'Área',
          primaryFormula: `A = b × h = ${valA} × ${valB}`,
          primaryValue: `${area} cm²`,
          secondaryLabel: 'Perímetro',
          secondaryFormula: `P = 2(b + h) = 2(${valA} + ${valB})`,
          secondaryValue: `${perim} cm`
        };
      }
      case 'TRIANGLE': {
        const area = (valA * valB) / 2;
        const hyp = Math.sqrt((valA / 2) ** 2 + valB ** 2);
        const perim = valA + 2 * hyp;
        return {
          primaryLabel: 'Área',
          primaryFormula: `A = (b × h) / 2 = (${valA} × ${valB}) / 2`,
          primaryValue: `${area.toFixed(1).replace(/\.0$/, '')} cm²`,
          secondaryLabel: 'Perímetro (isósceles)',
          secondaryFormula: `P ≈ b + 2·lado`,
          secondaryValue: `${perim.toFixed(1)} cm`
        };
      }
      case 'CIRCLE': {
        const area = pi * valA * valA;
        const circ = 2 * pi * valA;
        return {
          primaryLabel: 'Área',
          primaryFormula: `A = π · r² = 3.1416 × ${valA}²`,
          primaryValue: `${area.toFixed(2)} cm²`,
          secondaryLabel: 'Circunferencia',
          secondaryFormula: `C = 2 · π · r = 2 × 3.1416 × ${valA}`,
          secondaryValue: `${circ.toFixed(2)} cm`
        };
      }
      case 'CUBE': {
        const vol = valA ** 3;
        const surf = 6 * valA * valA;
        return {
          primaryLabel: 'Volumen',
          primaryFormula: `V = a³ = ${valA} × ${valA} × ${valA}`,
          primaryValue: `${vol} cm³`,
          secondaryLabel: 'Área Total (6 caras)',
          secondaryFormula: `At = 6 · a² = 6 × ${valA}²`,
          secondaryValue: `${surf} cm²`
        };
      }
      case 'CYLINDER': {
        const vol = pi * valA * valA * valB;
        const surf = 2 * pi * valA * (valA + valB);
        return {
          primaryLabel: 'Volumen',
          primaryFormula: `V = π · r² · h = 3.1416 × ${valA}² × ${valB}`,
          primaryValue: `${vol.toFixed(2)} cm³`,
          secondaryLabel: 'Área Superficial',
          secondaryFormula: `At = 2πr(r + h)`,
          secondaryValue: `${surf.toFixed(2)} cm²`
        };
      }
      case 'SPHERE': {
        const vol = (4 / 3) * pi * valA ** 3;
        const surf = 4 * pi * valA * valA;
        return {
          primaryLabel: 'Volumen',
          primaryFormula: `V = (4/3) · π · r³ = (4/3) × 3.1416 × ${valA}³`,
          primaryValue: `${vol.toFixed(2)} cm³`,
          secondaryLabel: 'Área de la Esfera',
          secondaryFormula: `A = 4 · π · r²`,
          secondaryValue: `${surf.toFixed(2)} cm²`
        };
      }
    }
  }, [shape, valA, valB]);

  if (!isOpen) return null;

  const needsHeight = shape === 'RECTANGLE' || shape === 'TRIANGLE' || shape === 'CYLINDER';
  const labelA =
    shape === 'CIRCLE' || shape === 'CYLINDER' || shape === 'SPHERE'
      ? 'Radio (r)'
      : shape === 'CUBE'
        ? 'Arista (a)'
        : 'Base (b)';

  const handleCheckChallenge = () => {
    const parsed = Number(answerInput.replace(',', '.'));
    if (Number.isNaN(parsed)) return;
    if (Math.abs(parsed - challenge.targetValue) <= 0.15) {
      setFeedback('OK');
      setStreak(prev => prev + 1);
    } else {
      setFeedback('WRONG');
      setStreak(0);
    }
  };

  const handleNextChallenge = () => {
    setChallenge(buildChallenge());
    setAnswerInput('');
    setFeedback('IDLE');
  };

  const renderShapeSvg = () => {
    const w = 120 + (valA / 15) * 90;
    const h = 65 + (valB / 15) * 70;
    const r = 28 + (valA / 15) * 44;

    return (
      <svg viewBox="0 0 280 175" className="w-full h-44 mx-auto">
        <defs>
          <linearGradient id="geomGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        {shape === 'RECTANGLE' && (
          <g>
            <rect
              x={(280 - w) / 2}
              y={(175 - h) / 2}
              width={w}
              height={h}
              rx={4}
              fill="url(#geomGrad)"
              stroke="#10b981"
              strokeWidth="3"
            />
            <text x="140" y={(175 + h) / 2 + 16} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-300 text-xs font-black">
              b = {valA} cm
            </text>
            <text x={(280 + w) / 2 + 8} y="92" className="fill-sky-600 dark:fill-sky-300 text-xs font-black">
              h = {valB}
            </text>
          </g>
        )}

        {shape === 'TRIANGLE' && (
          <g>
            <polygon
              points={`140,${(175 - h) / 2} ${(280 - w) / 2},${(175 + h) / 2} ${(280 + w) / 2},${(175 + h) / 2}`}
              fill="url(#geomGrad)"
              stroke="#10b981"
              strokeWidth="3"
            />
            <line
              x1="140"
              y1={(175 - h) / 2}
              x2="140"
              y2={(175 + h) / 2}
              stroke="#f59e0b"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <text x="140" y={(175 + h) / 2 + 16} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-300 text-xs font-black">
              b = {valA} cm
            </text>
            <text x="147" y="96" className="fill-amber-600 dark:fill-amber-300 text-xs font-black">
              h = {valB}
            </text>
          </g>
        )}

        {shape === 'CIRCLE' && (
          <g>
            <circle cx="140" cy="88" r={r} fill="url(#geomGrad)" stroke="#10b981" strokeWidth="3" />
            <circle cx="140" cy="88" r="3.5" fill="#f59e0b" />
            <line x1="140" y1="88" x2={140 + r} y2="88" stroke="#f59e0b" strokeWidth="2.5" />
            <text x={140 + r / 2} y="80" textAnchor="middle" className="fill-amber-600 dark:fill-amber-300 text-xs font-black">
              r = {valA}
            </text>
          </g>
        )}

        {shape === 'CUBE' && (
          <g>
            {(() => {
              const s = 55 + (valA / 15) * 45;
              const off = s * 0.32;
              const x0 = 140 - s / 2 - off / 2;
              const y0 = 96 - s / 2 + off / 2;
              return (
                <>
                  <rect x={x0 + off} y={y0 - off} width={s} height={s} fill="none" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="4 3" />
                  <polygon
                    points={`${x0},${y0} ${x0 + off},${y0 - off} ${x0 + s + off},${y0 - off} ${x0 + s},${y0}`}
                    fill="#34d399"
                    fillOpacity="0.25"
                    stroke="#10b981"
                    strokeWidth="2.5"
                  />
                  <polygon
                    points={`${x0 + s},${y0} ${x0 + s + off},${y0 - off} ${x0 + s + off},${y0 + s - off} ${x0 + s},${y0 + s}`}
                    fill="#0ea5e9"
                    fillOpacity="0.25"
                    stroke="#10b981"
                    strokeWidth="2.5"
                  />
                  <rect x={x0} y={y0} width={s} height={s} fill="url(#geomGrad)" stroke="#10b981" strokeWidth="2.8" />
                  <text x={x0 + s / 2} y={y0 + s + 16} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-300 text-xs font-black">
                    a = {valA} cm
                  </text>
                </>
              );
            })()}
          </g>
        )}

        {shape === 'CYLINDER' && (
          <g>
            {(() => {
              const rx = 28 + (valA / 15) * 38;
              const ch = 55 + (valB / 15) * 55;
              const topY = 88 - ch / 2;
              const botY = 88 + ch / 2;
              return (
                <>
                  <path
                    d={`M ${140 - rx} ${topY} L ${140 - rx} ${botY} A ${rx} 14 0 0 0 ${140 + rx} ${botY} L ${140 + rx} ${topY} Z`}
                    fill="url(#geomGrad)"
                    stroke="#10b981"
                    strokeWidth="2.5"
                  />
                  <ellipse cx="140" cy={topY} rx={rx} ry={14} fill="#34d399" fillOpacity="0.35" stroke="#10b981" strokeWidth="2.5" />
                  <line x1="140" y1={topY} x2={140 + rx} y2={topY} stroke="#f59e0b" strokeWidth="2.2" />
                  <text x={140 + rx / 2} y={topY - 6} textAnchor="middle" className="fill-amber-600 dark:fill-amber-300 text-xs font-black">
                    r={valA}
                  </text>
                  <text x={140 + rx + 8} y="92" className="fill-sky-600 dark:fill-sky-300 text-xs font-black">
                    h={valB}
                  </text>
                </>
              );
            })()}
          </g>
        )}

        {shape === 'SPHERE' && (
          <g>
            <circle cx="140" cy="88" r={r} fill="url(#geomGrad)" stroke="#10b981" strokeWidth="3" />
            <ellipse cx="140" cy="88" rx={r} ry={r * 0.34} fill="none" stroke="#0ea5e9" strokeWidth="1.8" strokeDasharray="4 3" />
            <circle cx="140" cy="88" r="3.5" fill="#f59e0b" />
            <line x1="140" y1="88" x2={140 + r} y2="88" stroke="#f59e0b" strokeWidth="2.5" />
            <text x={140 + r / 2} y="79" textAnchor="middle" className="fill-amber-600 dark:fill-amber-300 text-xs font-black">
              r = {valA}
            </text>
          </g>
        )}
      </svg>
    );
  };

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
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-500/15 text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors shrink-0"
                title="Volver al menú de Herramientas"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block">
                Laboratorio Interactivo 2D y 3D
              </span>
              <h2 className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
                Calculadora Visual de Geometría y Volúmenes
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
            onClick={() => setMode('EXPLORE')}
            className={`flex-1 py-2 rounded-xl text-xs font-black ${
              mode === 'EXPLORE'
                ? 'bg-emerald-500 text-slate-950'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
            }`}
          >
            📐 Explorar Figuras
          </button>
          <button
            type="button"
            onClick={() => setMode('CHALLENGE')}
            className={`flex-1 py-2 rounded-xl text-xs font-black ${
              mode === 'CHALLENGE'
                ? 'bg-amber-400 text-slate-950'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
            }`}
          >
            🎯 Modo Reto {streak > 0 ? `(🔥 ${streak})` : ''}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {mode === 'EXPLORE' ? (
            <>
              <div className="grid grid-cols-3 gap-2">
                {SHAPES.map(item => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setShape(item.id)}
                    className={`py-2 px-2.5 rounded-xl border-2 text-xs font-black flex items-center justify-center gap-1.5 transition-all ${
                      shape === item.id
                        ? 'bg-emerald-500/15 border-emerald-500 text-emerald-800 dark:text-emerald-200'
                        : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <span>{item.emoji}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                {renderShapeSvg()}
              </div>

              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-black text-slate-700 dark:text-slate-200">
                    <span>{labelA}</span>
                    <span className="text-emerald-600 dark:text-emerald-400">{valA} cm</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={15}
                    value={valA}
                    onChange={e => setValA(Number(e.target.value))}
                    className="w-full accent-emerald-500"
                  />
                </div>

                {needsHeight && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-black text-slate-700 dark:text-slate-200">
                      <span>Altura (h)</span>
                      <span className="text-sky-600 dark:text-sky-400">{valB} cm</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={15}
                      value={valB}
                      onChange={e => setValB(Number(e.target.value))}
                      className="w-full accent-sky-500"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300/60 dark:border-emerald-800">
                  <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-300 block">
                    {metrics.primaryLabel}
                  </span>
                  <p className="text-lg font-black text-slate-900 dark:text-white">
                    {metrics.primaryValue}
                  </p>
                  <p className="text-[11px] font-mono text-emerald-800 dark:text-emerald-300 mt-0.5">
                    {metrics.primaryFormula}
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-sky-50 dark:bg-sky-950/30 border border-sky-300/60 dark:border-sky-800">
                  <span className="text-[10px] font-black uppercase text-sky-700 dark:text-sky-300 block">
                    {metrics.secondaryLabel}
                  </span>
                  <p className="text-lg font-black text-slate-900 dark:text-white">
                    {metrics.secondaryValue}
                  </p>
                  <p className="text-[11px] font-mono text-sky-800 dark:text-sky-300 mt-0.5">
                    {metrics.secondaryFormula}
                  </p>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border-2 border-amber-400/50 space-y-2">
                <span className="text-[10px] font-black uppercase text-amber-700 dark:text-amber-300 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Reto de Geometría</span>
                </span>
                <p className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
                  {challenge.prompt}
                </p>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  inputMode="decimal"
                  value={answerInput}
                  onChange={e => setAnswerInput(e.target.value)}
                  placeholder={`Tu respuesta (${challenge.unit})`}
                  className="flex-1 px-4 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 font-black text-base text-slate-900 dark:text-white"
                />
                <button
                  type="button"
                  onClick={handleCheckChallenge}
                  className="px-5 py-3 rounded-xl bg-emerald-500 text-slate-950 font-black text-sm"
                >
                  Comprobar
                </button>
              </div>

              {feedback === 'OK' && (
                <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-400 flex items-center justify-between gap-2">
                  <span className="text-xs font-black text-emerald-800 dark:text-emerald-200 inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    ¡Excelente! Respuesta exacta: {challenge.targetValue} {challenge.unit}
                  </span>
                  <button
                    type="button"
                    onClick={handleNextChallenge}
                    className="px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 text-xs font-black"
                  >
                    Otro reto →
                  </button>
                </div>
              )}

              {feedback === 'WRONG' && (
                <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-400 flex items-center justify-between gap-2">
                  <span className="text-xs font-black text-rose-800 dark:text-rose-200 inline-flex items-center gap-1.5">
                    <XCircle className="w-4 h-4" />
                    Casi: era {challenge.targetValue} {challenge.unit}
                  </span>
                  <button
                    type="button"
                    onClick={handleNextChallenge}
                    className="px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-black inline-flex items-center gap-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Nuevo</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
};
