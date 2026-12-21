import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, CheckCircle2, Palette, RotateCcw, Sparkles, Trophy, X } from 'lucide-react';

interface FractionDecimalPainterModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly onBackToHub?: () => void;
}

type PainterTab = 'GRID_100' | 'FRACTION_BAR';

interface PainterChallenge {
  readonly mode: PainterTab;
  readonly prompt: string;
  readonly targetCount: number;
  readonly denominator: number;
}

const CHALLENGES: ReadonlyArray<PainterChallenge> = [
  { mode: 'GRID_100', prompt: 'Pinta el decimal 0.35 en el tablero', targetCount: 35, denominator: 100 },
  { mode: 'GRID_100', prompt: 'Pinta el 25% (un cuarto) del tablero', targetCount: 25, denominator: 100 },
  { mode: 'GRID_100', prompt: 'Pinta 0.60 (seis décimas) en el tablero', targetCount: 60, denominator: 100 },
  { mode: 'FRACTION_BAR', prompt: 'Pinta la fracción 3/4 en la barra', targetCount: 3, denominator: 4 },
  { mode: 'FRACTION_BAR', prompt: 'Pinta la fracción 2/5 en la barra', targetCount: 2, denominator: 5 },
  { mode: 'FRACTION_BAR', prompt: 'Pinta la fracción 5/8 en la barra', targetCount: 5, denominator: 8 }
];

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export const FractionDecimalPainterModal: React.FC<FractionDecimalPainterModalProps> = ({
  isOpen,
  onClose,
  onBackToHub
}) => {
  const [tab, setTab] = useState<PainterTab>('GRID_100');
  const [gridCells, setGridCells] = useState<ReadonlyArray<boolean>>(() => Array(100).fill(false));
  const [barDenominator, setBarDenominator] = useState<number>(4);
  const [barCells, setBarCells] = useState<ReadonlyArray<boolean>>(() => Array(4).fill(false));
  const [challengeIdx, setChallengeIdx] = useState<number | null>(null);
  const [paintColor, setPaintColor] = useState<string>('#10b981');

  const activeChallenge = challengeIdx !== null ? CHALLENGES[challengeIdx] : null;

  const filledCount = useMemo(
    () => (tab === 'GRID_100' ? gridCells.filter(Boolean).length : barCells.filter(Boolean).length),
    [tab, gridCells, barCells]
  );

  const totalParts = tab === 'GRID_100' ? 100 : barDenominator;
  const decimalValue = (filledCount / totalParts).toFixed(2);
  const percentValue = Math.round((filledCount / totalParts) * 1000) / 10;
  const divisor = gcd(filledCount, totalParts);
  const simplifiedFraction = filledCount === 0 ? '0' : `${filledCount / divisor}/${totalParts / divisor}`;

  const isChallengeSolved =
    activeChallenge !== null &&
    activeChallenge.mode === tab &&
    (tab === 'GRID_100'
      ? filledCount === activeChallenge.targetCount
      : barDenominator === activeChallenge.denominator && filledCount === activeChallenge.targetCount);

  if (!isOpen) return null;

  const toggleGridCell = (idx: number) => {
    setGridCells(prev => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const paintGridRow = (rowIndex: number) => {
    const start = rowIndex * 10;
    const end = start + 10;
    const allFilled = gridCells.slice(start, end).every(Boolean);
    setGridCells(prev => prev.map((v, i) => (i >= start && i < end ? !allFilled : v)));
  };

  const handleChangeBarDenominator = (nextDen: number) => {
    setBarDenominator(nextDen);
    setBarCells(Array(nextDen).fill(false));
  };

  const toggleBarCell = (idx: number) => {
    setBarCells(prev => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const handleStartNextChallenge = () => {
    const nextIdx = challengeIdx === null ? 0 : (challengeIdx + 1) % CHALLENGES.length;
    const ch = CHALLENGES[nextIdx];
    setChallengeIdx(nextIdx);
    setTab(ch.mode);
    if (ch.mode === 'GRID_100') {
      setGridCells(Array(100).fill(false));
    } else {
      setBarDenominator(ch.denominator);
      setBarCells(Array(ch.denominator).fill(false));
    }
  };

  const handleReset = () => {
    if (tab === 'GRID_100') {
      setGridCells(Array(100).fill(false));
    } else {
      setBarCells(Array(barDenominator).fill(false));
    }
  };

  const content = (
    <div
      className="fixed inset-0 z-[110] bg-slate-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="w-full sm:max-w-xl max-h-[92vh] flex flex-col bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
      >
        {/* Cabecera */}
        <div className="px-4 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            {onBackToHub && (
              <button
                type="button"
                onClick={onBackToHub}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                aria-label="Volver a herramientas"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Palette className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                Pintador de Fracciones y Decimales
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Toca para pintar y ver equivalencias en vivo (Fracción = Decimal = %)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500"
            aria-label="Cerrar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {/* Selector de Modo + Modo Reto */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex p-1 rounded-2xl bg-slate-100 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => {
                  setTab('GRID_100');
                  setChallengeIdx(null);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
                  tab === 'GRID_100'
                    ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Cuadrícula 10×10
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab('FRACTION_BAR');
                  setChallengeIdx(null);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
                  tab === 'FRACTION_BAR'
                    ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Barra de Fracciones
              </button>
            </div>

            <button
              type="button"
              onClick={handleStartNextChallenge}
              className="px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-800 dark:text-amber-300 text-xs font-black inline-flex items-center gap-1.5"
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>{activeChallenge ? 'Otro Reto' : 'Modo Reto'}</span>
            </button>
          </div>

          {/* Banner de Reto Activo */}
          {activeChallenge && (
            <div
              className={`p-3 rounded-2xl border flex items-center justify-between gap-2 ${
                isChallengeSolved
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-900 dark:text-emerald-200'
                  : 'bg-amber-50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-black">
                {isChallengeSolved ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                ) : (
                  <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                )}
                <span>
                  {isChallengeSolved ? '¡Excelente! Reto completado 🎉' : activeChallenge.prompt}
                </span>
              </div>
              {isChallengeSolved && (
                <button
                  type="button"
                  onClick={handleStartNextChallenge}
                  className="px-2.5 py-1 rounded-lg bg-emerald-500 text-slate-950 text-[11px] font-black shrink-0"
                >
                  Siguiente →
                </button>
              )}
            </div>
          )}

          {/* Panel de Equivalencias en Vivo */}
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center">
              <span className="text-[10px] font-black uppercase text-slate-500 block">Fracción</span>
              <strong className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                {filledCount}/{totalParts}
              </strong>
              {simplifiedFraction !== `${filledCount}/${totalParts}` && filledCount > 0 && (
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 block">
                  = {simplifiedFraction}
                </span>
              )}
            </div>
            <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center">
              <span className="text-[10px] font-black uppercase text-slate-500 block">Decimal</span>
              <strong className="text-base sm:text-lg font-black text-emerald-600 dark:text-emerald-400">
                {decimalValue}
              </strong>
            </div>
            <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center">
              <span className="text-[10px] font-black uppercase text-slate-500 block">Porcentaje</span>
              <strong className="text-base sm:text-lg font-black text-amber-600 dark:text-amber-400">
                {percentValue}%
              </strong>
            </div>
          </div>

          {/* Selector de color + Limpiar */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-bold text-slate-500">Color:</span>
              {['#10b981', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6'].map(hex => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => setPaintColor(hex)}
                  aria-label={`Pintar con ${hex}`}
                  className={`w-6 h-6 rounded-full border-2 ${
                    paintColor === hex ? 'scale-110 border-slate-900 dark:border-white' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-[11px] font-black inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Limpiar</span>
            </button>
          </div>

          {/* LIENZO INTERACTIVO */}
          {tab === 'GRID_100' ? (
            <div className="space-y-2">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Toca cada cuadrito (0.01) o toca el botón <strong>+0.10</strong> a la izquierda para pintar una fila completa:
              </p>
              <div className="space-y-1">
                {Array.from({ length: 10 }).map((_, rowIdx) => (
                  <div key={rowIdx} className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => paintGridRow(rowIdx)}
                      className="w-11 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-emerald-500/20 text-[10px] font-black text-slate-600 dark:text-slate-300 shrink-0"
                      title="Pintar o despintar fila de 10 (1 décima)"
                    >
                      +0.10
                    </button>
                    <div className="flex-1 grid grid-cols-10 gap-1">
                      {Array.from({ length: 10 }).map((__, colIdx) => {
                        const idx = rowIdx * 10 + colIdx;
                        const active = gridCells[idx];
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => toggleGridCell(idx)}
                            className="h-7 rounded-md border transition-all active:scale-90"
                            style={{
                              backgroundColor: active ? paintColor : undefined,
                              borderColor: active ? paintColor : '#cbd5e1'
                            }}
                            aria-label={`Cuadrito ${idx + 1}`}
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-black text-slate-600 dark:text-slate-300 mr-1">
                  Dividir barra en:
                </span>
                {[2, 3, 4, 5, 6, 8, 10, 12].map(den => (
                  <button
                    key={den}
                    type="button"
                    onClick={() => handleChangeBarDenominator(den)}
                    className={`w-9 h-9 rounded-xl text-xs font-black border transition-all ${
                      barDenominator === den
                        ? 'bg-emerald-500 text-slate-950 border-emerald-500'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {den}
                  </button>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                <span className="text-[11px] font-bold text-slate-500 block">
                  Toca las piezas para pintar {barDenominator === 4 ? 'cuartos' : `${barDenominator} partes iguales`}:
                </span>
                <div
                  className="grid gap-1.5"
                  style={{ gridTemplateColumns: `repeat(${barDenominator}, minmax(0, 1fr))` }}
                >
                  {barCells.map((active, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => toggleBarCell(idx)}
                      className="h-20 sm:h-24 rounded-xl border-2 flex items-center justify-center font-black text-xs transition-all active:scale-95"
                      style={{
                        backgroundColor: active ? paintColor : undefined,
                        borderColor: active ? paintColor : '#94a3b8',
                        color: active ? '#ffffff' : '#64748b'
                      }}
                    >
                      1/{barDenominator}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(content, document.body) : content;
};
