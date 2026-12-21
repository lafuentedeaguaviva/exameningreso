import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, CheckCircle2, RotateCcw, Scale, Sparkles, Trophy, X } from 'lucide-react';

interface EquationBalanceGameModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly onBackToHub?: () => void;
}

interface BalanceLevel {
  readonly id: number;
  readonly initialA: number; // coef de x
  readonly initialB: number; // término constante en lado izquierdo
  readonly initialC: number; // lado derecho
  readonly solutionX: number;
  readonly hint: string;
}

const BALANCE_LEVELS: ReadonlyArray<BalanceLevel> = [
  { id: 1, initialA: 1, initialB: 4, initialC: 9, solutionX: 5, hint: 'Quita 4 de ambos lados para dejar sola a la x.' },
  { id: 2, initialA: 2, initialB: 3, initialC: 11, solutionX: 4, hint: 'Primero quita 3 de ambos lados, luego divide ambos lados entre 2.' },
  { id: 3, initialA: 3, initialB: -6, initialC: 9, solutionX: 5, hint: 'Suma 6 a ambos lados para eliminar el -6, luego divide entre 3.' },
  { id: 4, initialA: 4, initialB: 2, initialC: 18, solutionX: 4, hint: 'Resta 2 en ambos lados y después divide entre 4.' },
  { id: 5, initialA: 5, initialB: -10, initialC: 15, solutionX: 5, hint: 'Suma 10 a ambos lados y luego divide entre 5.' }
];

function formatLeftSide(a: number, b: number): string {
  const xPart = a === 1 ? 'x' : `${a}x`;
  if (b === 0) return xPart;
  return b > 0 ? `${xPart} + ${b}` : `${xPart} - ${Math.abs(b)}`;
}

export const EquationBalanceGameModal: React.FC<EquationBalanceGameModalProps> = ({
  isOpen,
  onClose,
  onBackToHub
}) => {
  const [levelIdx, setLevelIdx] = useState<number>(0);
  const level = BALANCE_LEVELS[levelIdx];

  const [a, setA] = useState<number>(level.initialA);
  const [b, setB] = useState<number>(level.initialB);
  const [c, setC] = useState<number>(level.initialC);
  const [stepsLog, setStepsLog] = useState<ReadonlyArray<string>>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [solvedCount, setSolvedCount] = useState<number>(0);

  if (!isOpen) return null;

  const isSolved = a === 1 && b === 0 && c === level.solutionX;

  const loadLevel = (nextIdx: number) => {
    const lvl = BALANCE_LEVELS[nextIdx];
    setLevelIdx(nextIdx);
    setA(lvl.initialA);
    setB(lvl.initialB);
    setC(lvl.initialC);
    setStepsLog([]);
    setFeedback(null);
  };

  const applyAddBoth = (delta: number) => {
    if (isSolved) return;
    const nextB = b + delta;
    const nextC = c + delta;
    const opLabel = delta >= 0 ? `Sumar +${delta} en ambos lados` : `Restar ${delta} en ambos lados`;
    setB(nextB);
    setC(nextC);
    setStepsLog(prev => [...prev, `${opLabel} → ${formatLeftSide(a, nextB)} = ${nextC}`]);
    if (a === 1 && nextB === 0 && nextC === level.solutionX) {
      setSolvedCount(prev => prev + 1);
      setFeedback('¡Balanza perfecta! Dejaste la x sola manteniendo el equilibrio.');
    } else if (nextB === 0) {
      setFeedback(`¡Bien! Ya eliminaste el número suelto. Ahora divide ambos lados entre ${a}.`);
    } else {
      setFeedback('La balanza sigue equilibrada, pero intenta dejar el número suelto en 0.');
    }
  };

  const applyDivideBoth = (divisor: number) => {
    if (isSolved || divisor <= 1) return;
    if (b !== 0) {
      setFeedback('Consejo: primero elimina el número suelto (+ o -) antes de dividir.');
      return;
    }
    if (a % divisor !== 0 || c % divisor !== 0) {
      setFeedback(`No divide de forma exacta. Intenta dividir entre ${a}.`);
      return;
    }
    const nextA = a / divisor;
    const nextC = c / divisor;
    setA(nextA);
    setC(nextC);
    setStepsLog(prev => [...prev, `Dividir ambos lados ÷ ${divisor} → ${formatLeftSide(nextA, 0)} = ${nextC}`]);
    if (nextA === 1 && nextC === level.solutionX) {
      setSolvedCount(prev => prev + 1);
      setFeedback(`¡Excelente! Descubriste que x = ${nextC} sin adivinar.`);
    }
  };

  const actionButtons: Array<{ label: string; onClick: () => void; accent: string }> = [];
  if (b !== 0) {
    actionButtons.push({
      label: b > 0 ? `Restar ${b} a ambos lados (−${b})` : `Sumar ${Math.abs(b)} a ambos lados (+${Math.abs(b)})`,
      onClick: () => applyAddBoth(-b),
      accent: 'bg-amber-500 text-slate-950'
    });
    actionButtons.push({
      label: b > 0 ? `Sumar ${b} a ambos lados (+${b})` : `Restar ${Math.abs(b)} a ambos lados (−${Math.abs(b)})`,
      onClick: () => applyAddBoth(b),
      accent: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
    });
  }
  if (a > 1) {
    actionButtons.push({
      label: `Dividir ambos lados entre ${a} (÷ ${a})`,
      onClick: () => applyDivideBoth(a),
      accent: b === 0 ? 'bg-emerald-500 text-slate-950' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
    });
  }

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
            <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <Scale className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                Balanza Interactiva de Ecuaciones
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Nivel {level.id} de {BALANCE_LEVELS.length} • Resueltas: {solvedCount}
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
          {/* Selector rápido de niveles */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {BALANCE_LEVELS.map((lvl, idx) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => loadLevel(idx)}
                  className={`w-8 h-8 rounded-xl text-xs font-black border transition-all ${
                    idx === levelIdx
                      ? 'bg-amber-500 text-slate-950 border-amber-500'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-transparent'
                  }`}
                >
                  {lvl.id}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => loadLevel(levelIdx)}
              className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-[11px] font-black inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reiniciar</span>
            </button>
          </div>

          {/* Balanza Visual SVG */}
          <div className="p-4 rounded-3xl bg-gradient-to-b from-slate-50 to-amber-50/40 dark:from-slate-950 dark:to-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="text-center">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
                Ecuación actual en equilibrio
              </span>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-wide mt-0.5">
                {formatLeftSide(a, b)} <span className="text-emerald-500">=</span> {c}
              </div>
            </div>

            <svg viewBox="0 0 360 135" className="w-full max-w-[360px] mx-auto">
              {/* Base y soporte central */}
              <polygon points="155,128 205,128 180,86" fill="#334155" />
              {/* Viga equilibrada */}
              <rect x="44" y="80" width="272" height="7" rx="3.5" fill={isSolved ? '#10b981' : '#f59e0b'} />
              <circle cx="180" cy="83.5" r="6" fill="#0f172a" />

              {/* Platillo izquierdo (ax + b) */}
              <rect x="34" y="34" width="122" height="42" rx="10" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
              <text x="95" y="61" textAnchor="middle" fontFamily="system-ui, sans-serif" fontSize="18" fontWeight="900" fill="#92400e">
                {formatLeftSide(a, b)}
              </text>

              {/* Platillo derecho (c) */}
              <rect x="204" y="34" width="122" height="42" rx="10" fill="#ecfdf5" stroke="#10b981" strokeWidth="2" />
              <text x="265" y="61" textAnchor="middle" fontFamily="system-ui, sans-serif" fontSize="18" fontWeight="900" fill="#065f46">
                {c}
              </text>

              {/* Signo = central */}
              <text x="180" y="61" textAnchor="middle" fontFamily="system-ui, sans-serif" fontSize="22" fontWeight="900" fill="#10b981">
                =
              </text>
            </svg>
          </div>

          {/* Botones de operación en ambos lados */}
          {!isSolved ? (
            <div className="space-y-2">
              <span className="text-[11px] font-black uppercase text-slate-500 block">
                ¿Qué operación aplicas en AMBOS platillos para dejar sola a la x?
              </span>
              <div className="grid grid-cols-1 gap-2">
                {actionButtons.map(btn => (
                  <button
                    key={btn.label}
                    type="button"
                    onClick={btn.onClick}
                    className={`w-full min-h-[46px] px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition-all active:scale-[0.99] shadow-sm ${btn.accent}`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border-2 border-emerald-400 text-center space-y-3">
              <div className="flex items-center justify-center gap-2 text-emerald-700 dark:text-emerald-300 font-black text-base">
                <Trophy className="w-5 h-5" />
                <span>¡Resuelto! x = {level.solutionX}</span>
              </div>
              <button
                type="button"
                onClick={() => loadLevel((levelIdx + 1) % BALANCE_LEVELS.length)}
                className="w-full py-3 px-4 rounded-2xl bg-emerald-500 text-slate-950 font-black text-sm inline-flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" />
                <span>
                  {levelIdx < BALANCE_LEVELS.length - 1 ? 'Siguiente Nivel →' : 'Jugar desde Nivel 1'}
                </span>
              </button>
            </div>
          )}

          {feedback && (
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>{feedback}</span>
            </div>
          )}

          {stepsLog.length > 0 && (
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
              <span className="text-[10px] font-black uppercase text-slate-500 block">
                Tus pasos de despeje:
              </span>
              {stepsLog.map((line, i) => (
                <div key={i} className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {i + 1}. {line}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(content, document.body) : content;
};
