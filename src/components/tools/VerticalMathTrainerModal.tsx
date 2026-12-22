import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Delete,
  NotebookPen,
  RefreshCw,
  Sparkles,
  Trophy,
  X
} from 'lucide-react';

interface VerticalMathTrainerModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly onBackToHub?: () => void;
}

type VerticalOp = 'SUM' | 'SUB' | 'MUL' | 'DIV';

interface VerticalProblem {
  readonly op: VerticalOp;
  readonly a: number;
  readonly b: number;
  readonly answer: number;
  readonly remainder?: number;
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateProblem(op: VerticalOp): VerticalProblem {
  if (op === 'SUM') {
    const a = randInt(125, 489);
    const b = randInt(136, 478);
    return { op, a, b, answer: a + b };
  }
  if (op === 'SUB') {
    const top = [400, 500, 600, 700, 800][randInt(0, 4)];
    const b = randInt(124, top - 115);
    return { op, a: top, b, answer: top - b };
  }
  if (op === 'MUL') {
    const a = randInt(14, 48);
    const b = randInt(3, 9);
    return { op, a, b, answer: a * b };
  }
  // DIV
  const divisor = randInt(3, 9);
  const quotient = randInt(5, 14);
  const remainder = randInt(0, divisor - 1);
  return {
    op,
    a: divisor * quotient + remainder,
    b: divisor,
    answer: quotient,
    remainder
  };
}

export const VerticalMathTrainerModal: React.FC<VerticalMathTrainerModalProps> = ({
  isOpen,
  onClose,
  onBackToHub
}) => {
  const [op, setOp] = useState<VerticalOp>('SUM');
  const [problem, setProblem] = useState<VerticalProblem>(() => generateProblem('SUM'));
  const [useNinjaTrick, setUseNinjaTrick] = useState<boolean>(false);

  // Para SUM / SUB / MUL: llenado columna por columna (derecha a izquierda: 0=U, 1=D, 2=C, 3=UM)
  const [enteredDigits, setEnteredDigits] = useState<Record<number, string>>({});
  const [activeColFromRight, setActiveColFromRight] = useState<number>(0);

  // Para DIV: cociente y residuo
  const [divFocus, setDivFocus] = useState<'QUOTIENT' | 'REMAINDER'>('QUOTIENT');
  const [quotientInput, setQuotientInput] = useState<string>('');
  const [remainderInput, setRemainderInput] = useState<string>('');

  const [status, setStatus] = useState<'IDLE' | 'CORRECT' | 'WRONG'>('IDLE');
  const [feedback, setFeedback] = useState<string>('');
  const [streak, setStreak] = useState<number>(0);

  if (!isOpen) return null;

  const displayA = op === 'SUB' && useNinjaTrick ? problem.a - 1 : problem.a;
  const displayB = op === 'SUB' && useNinjaTrick ? problem.b - 1 : problem.b;

  const expectedStr = String(problem.answer);
  const totalCols = Math.max(3, expectedStr.length);
  const aPadded = String(displayA).padStart(totalCols, ' ');
  const bPadded = String(displayB).padStart(totalCols, ' ');

  // Cálculo de llevadas visibles en suma cuando el alumno ya llenó la columna anterior
  const carryForCol = (colFromRight: number): number => {
    if (op !== 'SUM' || colFromRight === 0) return 0;
    let carry = 0;
    for (let c = 0; c < colFromRight; c++) {
      const da = Math.floor(displayA / Math.pow(10, c)) % 10;
      const db = Math.floor(displayB / Math.pow(10, c)) % 10;
      carry = Math.floor((da + db + carry) / 10);
    }
    return carry;
  };

  const resetForProblem = (nextOp: VerticalOp) => {
    setOp(nextOp);
    setProblem(generateProblem(nextOp));
    setUseNinjaTrick(false);
    setEnteredDigits({});
    setActiveColFromRight(0);
    setDivFocus('QUOTIENT');
    setQuotientInput('');
    setRemainderInput('');
    setStatus('IDLE');
    setFeedback('');
  };

  const handleDigitTap = (digit: string) => {
    if (status === 'CORRECT') return;
    setStatus('IDLE');
    setFeedback('');

    if (op === 'DIV') {
      if (divFocus === 'QUOTIENT') {
        if (quotientInput.length < 3) setQuotientInput(prev => prev + digit);
      } else {
        if (remainderInput.length < 2) setRemainderInput(prev => prev + digit);
      }
      return;
    }

    // Columna por columna (derecha -> izquierda)
    const nextDigits = { ...enteredDigits, [activeColFromRight]: digit };
    setEnteredDigits(nextDigits);
    if (activeColFromRight < totalCols - 1) {
      setActiveColFromRight(prev => prev + 1);
    }
  };

  const handleBackspace = () => {
    if (status === 'CORRECT') return;
    setStatus('IDLE');
    setFeedback('');

    if (op === 'DIV') {
      if (divFocus === 'QUOTIENT') {
        setQuotientInput(prev => prev.slice(0, -1));
      } else {
        setRemainderInput(prev => prev.slice(0, -1));
      }
      return;
    }

    if (enteredDigits[activeColFromRight]) {
      const copy = { ...enteredDigits };
      delete copy[activeColFromRight];
      setEnteredDigits(copy);
    } else if (activeColFromRight > 0) {
      const prevCol = activeColFromRight - 1;
      const copy = { ...enteredDigits };
      delete copy[prevCol];
      setEnteredDigits(copy);
      setActiveColFromRight(prevCol);
    }
  };

  const handleCheckAnswer = () => {
    if (op === 'DIV') {
      const qVal = Number(quotientInput || '0');
      const rVal = Number(remainderInput || '0');
      if (qVal === problem.answer && rVal === (problem.remainder ?? 0)) {
        setStatus('CORRECT');
        setStreak(prev => prev + 1);
        setFeedback(
          `¡Exacto! Comprobación: ${problem.b} × ${qVal} + ${rVal} = ${problem.a}.`
        );
      } else {
        setStatus('WRONG');
        setStreak(0);
        setFeedback(
          `¡Ups! Revisa: ${problem.b} × ${qVal} + ${rVal} = ${problem.b * qVal + rVal}, y debe dar ${problem.a} (con residuo menor a ${problem.b}).`
        );
      }
      return;
    }

    // Construir número ingresado
    let built = '';
    for (let c = totalCols - 1; c >= 0; c--) {
      built += enteredDigits[c] ?? '';
    }
    const userVal = Number(built);
    if (built.length > 0 && userVal === problem.answer) {
      setStatus('CORRECT');
      setStreak(prev => prev + 1);
      setFeedback(`¡Brutal! ${displayA} ${op === 'SUM' ? '+' : op === 'SUB' ? '−' : '×'} ${displayB} = ${problem.answer}.`);
    } else {
      setStatus('WRONG');
      setStreak(0);
      setFeedback(
        op === 'SUM'
          ? '¡Casi! Revisa las llevadas (+1 rojo) de derecha a izquierda.'
          : op === 'SUB'
            ? '¡Casi! Prueba activar el ✨ Truco Ninja (−1 a ambos) para eliminar los ceros.'
            : '¡Casi! Multiplica primero las unidades y suma lo que llevas a las decenas.'
      );
    }
  };

  const colHeaders = totalCols === 4 ? ['UM', 'C', 'D', 'U'] : ['C', 'D', 'U'];

  const content = (
    <div
      className="fixed inset-0 z-[110] bg-slate-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="w-full sm:max-w-lg max-h-[94vh] flex flex-col bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
      >
        {/* Cabecera */}
        <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            {onBackToHub && (
              <button
                type="button"
                onClick={onBackToHub}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                aria-label="Volver"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <NotebookPen className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                Cuaderno Vertical Interactivo
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Resuelve columna por columna • Racha: 🔥 {streak}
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

        <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
          {/* Selector de las 4 operaciones */}
          <div className="grid grid-cols-4 gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800">
            {(
              [
                { id: 'SUM', label: '➕ Suma' },
                { id: 'SUB', label: '➖ Resta' },
                { id: 'MUL', label: '✖️ Mult.' },
                { id: 'DIV', label: '➗ Div.' }
              ] as const
            ).map(item => (
              <button
                key={item.id}
                type="button"
                onClick={() => resetForProblem(item.id)}
                className={`py-2 rounded-xl text-xs font-black transition-all ${
                  op === item.id
                    ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Botón Truco Ninja en Resta */}
          {op === 'SUB' && (
            <button
              type="button"
              onClick={() => setUseNinjaTrick(prev => !prev)}
              className={`w-full py-2 px-3 rounded-xl border text-xs font-black flex items-center justify-center gap-1.5 transition-all ${
                useNinjaTrick
                  ? 'bg-emerald-500/15 border-emerald-500 text-emerald-800 dark:text-emerald-300'
                  : 'bg-amber-50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {useNinjaTrick
                  ? `✨ Truco Ninja activo (${problem.a}−${problem.b} → ${displayA}−${displayB})`
                  : '✨ Activar Truco Ninja (−1 a ambos para quitar ceros)'}
              </span>
            </button>
          )}

          {/* HOJA DE CUADERNO VERTICAL */}
          {op !== 'DIV' ? (
            <div className="p-4 rounded-3xl bg-slate-50 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-center gap-2">
                <div className="w-8" />
                {colHeaders.map((h, i) => {
                  const colFromRight = totalCols - 1 - i;
                  const isActiveCol = activeColFromRight === colFromRight && status !== 'CORRECT';
                  return (
                    <div
                      key={h}
                      className={`w-12 py-1 rounded-lg text-center text-[10px] font-black ${
                        isActiveCol
                          ? 'bg-amber-400 text-slate-950'
                          : 'bg-slate-200/80 dark:bg-slate-800 text-slate-500'
                      }`}
                    >
                      {h}
                    </div>
                  );
                })}
              </div>

              {/* Fila de llevadas +1 (en Suma, se muestra cuando la columna anterior ya tiene dígito) */}
              {op === 'SUM' && (
                <div className="flex items-center justify-center gap-2 h-6">
                  <div className="w-8" />
                  {Array.from({ length: totalCols }).map((_, i) => {
                    const colFromRight = totalCols - 1 - i;
                    const carry = carryForCol(colFromRight);
                    const prevFilled = colFromRight > 0 && Boolean(enteredDigits[colFromRight - 1]);
                    return (
                      <div key={i} className="w-12 flex justify-center">
                        {carry > 0 && prevFilled && (
                          <span className="px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-black animate-bounce">
                            +{carry}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Número superior */}
              <div className="flex items-center justify-center gap-2">
                <div className="w-8" />
                {Array.from({ length: totalCols }).map((_, i) => (
                  <div
                    key={i}
                    className="w-12 text-center font-mono text-3xl font-black text-slate-900 dark:text-white"
                  >
                    {aPadded[i] === ' ' ? '' : aPadded[i]}
                  </div>
                ))}
              </div>

              {/* Signo + Número inferior */}
              <div className="flex items-center justify-center gap-2">
                <div className="w-8 text-center font-mono text-2xl font-black text-emerald-600 dark:text-emerald-400">
                  {op === 'SUM' ? '+' : op === 'SUB' ? '−' : '×'}
                </div>
                {Array.from({ length: totalCols }).map((_, i) => (
                  <div
                    key={i}
                    className="w-12 text-center font-mono text-3xl font-black text-slate-900 dark:text-white"
                  >
                    {bPadded[i] === ' ' ? '' : bPadded[i]}
                  </div>
                ))}
              </div>

              {/* Línea horizontal */}
              <div className="max-w-[260px] mx-auto border-b-4 border-slate-800 dark:border-slate-200 my-1" />

              {/* Casillas interactivas de respuesta (toca cualquier columna para corregir) */}
              <div className="flex items-center justify-center gap-2 pt-1">
                <div className="w-8" />
                {Array.from({ length: totalCols }).map((_, i) => {
                  const colFromRight = totalCols - 1 - i;
                  const val = enteredDigits[colFromRight] ?? '';
                  const isActiveCol = activeColFromRight === colFromRight && status !== 'CORRECT';
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveColFromRight(colFromRight)}
                      className={`w-12 h-14 rounded-2xl border-2 font-mono text-2xl font-black flex items-center justify-center transition-all ${
                        status === 'CORRECT'
                          ? 'bg-emerald-500/20 border-emerald-500 text-emerald-700 dark:text-emerald-300'
                          : isActiveCol
                            ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-500 text-slate-900 dark:text-white ring-2 ring-amber-400/40'
                            : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white'
                      }`}
                    >
                      {val || (isActiveCol ? '?' : '')}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            /* DIVISIÓN INTERACTIVA (COCIENTE + RESIDUO) */
            <div className="p-4 rounded-3xl bg-slate-50 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 space-y-3 text-center">
              <div className="text-3xl font-mono font-black text-slate-900 dark:text-white">
                {problem.a} <span className="text-emerald-500">÷</span> {problem.b}
              </div>
              <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto">
                <button
                  type="button"
                  onClick={() => setDivFocus('QUOTIENT')}
                  className={`p-3 rounded-2xl border-2 text-center ${
                    divFocus === 'QUOTIENT'
                      ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-500'
                      : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
                  }`}
                >
                  <span className="text-[10px] font-black uppercase text-slate-500 block">
                    Cociente (a c/u)
                  </span>
                  <strong className="text-2xl font-mono font-black text-slate-900 dark:text-white">
                    {quotientInput || '?'}
                  </strong>
                </button>
                <button
                  type="button"
                  onClick={() => setDivFocus('REMAINDER')}
                  className={`p-3 rounded-2xl border-2 text-center ${
                    divFocus === 'REMAINDER'
                      ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-500'
                      : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
                  }`}
                >
                  <span className="text-[10px] font-black uppercase text-slate-500 block">
                    Residuo (sobra)
                  </span>
                  <strong className="text-2xl font-mono font-black text-slate-900 dark:text-white">
                    {remainderInput === '' ? '0' : remainderInput}
                  </strong>
                </button>
              </div>
            </div>
          )}

          {/* Reacción ilustrada de Mateo (acierto o error) */}
          {status !== 'IDLE' && (
            <div
              className={`p-3 rounded-2xl border-2 flex items-center gap-3 animate-fadeIn ${
                status === 'CORRECT'
                  ? 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-400 text-emerald-900 dark:text-emerald-200'
                  : 'bg-rose-50 dark:bg-rose-950/35 border-rose-400 text-rose-900 dark:text-rose-200'
              }`}
            >
              <img
                src={status === 'CORRECT' ? '/comic/mateo-aha.jpg' : '/comic/mateo-oops.jpg'}
                alt="Reacción de Mateo"
                className="w-12 h-12 rounded-xl object-cover bg-white border-2 border-white shrink-0"
              />
              <div className="text-xs font-bold flex-1">{feedback}</div>
            </div>
          )}

          {/* Teclado Numérico Táctil Grande (0–9) */}
          {status === 'CORRECT' ? (
            <button
              type="button"
              onClick={() => resetForProblem(op)}
              className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg"
            >
              <Trophy className="w-4 h-4" />
              <span>¡Otra cuenta vertical nueva! →</span>
            </button>
          ) : (
            <div className="space-y-2">
              <div className="grid grid-cols-5 gap-1.5">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map(d => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => handleDigitTap(d)}
                    className="h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-500/20 active:scale-95 text-lg font-black text-slate-900 dark:text-white transition-all"
                  >
                    {d}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={handleBackspace}
                  className="py-3 rounded-2xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-black flex items-center justify-center gap-1"
                >
                  <Delete className="w-4 h-4" />
                  <span>Borrar</span>
                </button>
                <button
                  type="button"
                  onClick={() => resetForProblem(op)}
                  className="py-3 rounded-2xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-black flex items-center justify-center gap-1"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Otra</span>
                </button>
                <button
                  type="button"
                  onClick={handleCheckAnswer}
                  className="py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 text-xs font-black flex items-center justify-center gap-1 shadow-md"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Comprobar</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(content, document.body) : content;
};
