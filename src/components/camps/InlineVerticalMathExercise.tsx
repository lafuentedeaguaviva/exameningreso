import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Delete, Sparkles } from 'lucide-react';

export type InlineVerticalOp = 'SUM' | 'SUB' | 'MUL' | 'DIV';

interface InlineVerticalMathExerciseProps {
  readonly op: InlineVerticalOp;
  readonly levelIndex: number; // 0=1 cifra, 1=2 cifras, 2=2 cifras llevada, 3=3 cifras, 4=reto 4 cifras
  readonly seedNonce: number;
  readonly onResolved: (isCorrect: boolean) => void;
}

interface GeneratedProgressiveVertical {
  readonly a: number;
  readonly b: number;
  readonly answer: number;
  readonly remainder?: number;
  readonly levelLabel: string;
  readonly supportsNinjaTrick?: boolean;
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function buildProgressiveProblem(
  op: InlineVerticalOp,
  levelIndex: number
): GeneratedProgressiveVertical {
  const lvl = Math.max(0, Math.min(4, levelIndex));

  if (op === 'SUM') {
    if (lvl === 0) {
      const a = randInt(4, 9);
      const b = randInt(3, 8);
      return { a, b, answer: a + b, levelLabel: '⭐ Nivel 1 • 1 cifra (calentamiento)' };
    }
    if (lvl === 1) {
      const a = randInt(12, 44);
      const b = randInt(11, 35);
      return { a, b, answer: a + b, levelLabel: '⭐⭐ Nivel 2 • 2 cifras' };
    }
    if (lvl === 2) {
      const a = randInt(46, 89);
      const b = randInt(37, 78);
      return { a, b, answer: a + b, levelLabel: '⭐⭐⭐ Nivel 3 • 2 cifras con llevada' };
    }
    if (lvl === 3) {
      const a = randInt(148, 489);
      const b = randInt(157, 398);
      return { a, b, answer: a + b, levelLabel: '🔥 Nivel 4 • 3 cifras con llevada' };
    }
    const a = randInt(1148, 2489);
    const b = randInt(657, 1398);
    return { a, b, answer: a + b, levelLabel: '🏆 Nivel 5 • Reto 4 cifras' };
  }

  if (op === 'SUB') {
    if (lvl === 0) {
      const a = randInt(7, 9);
      const b = randInt(2, a - 1);
      return { a, b, answer: a - b, levelLabel: '⭐ Nivel 1 • 1 cifra (calentamiento)' };
    }
    if (lvl === 1) {
      const a = randInt(35, 89);
      const b = randInt(12, Math.min(34, a - 11));
      return { a, b, answer: a - b, levelLabel: '⭐⭐ Nivel 2 • 2 cifras' };
    }
    if (lvl === 2) {
      const a = 100;
      const b = randInt(24, 78);
      return {
        a,
        b,
        answer: a - b,
        levelLabel: '⭐⭐⭐ Nivel 3 • Resta a 100 (con ceros)',
        supportsNinjaTrick: true
      };
    }
    if (lvl === 3) {
      const a = [400, 500, 600, 700][randInt(0, 3)];
      const b = randInt(124, a - 115);
      return {
        a,
        b,
        answer: a - b,
        levelLabel: '🔥 Nivel 4 • 3 cifras con ceros',
        supportsNinjaTrick: true
      };
    }
    const a = 1000;
    const b = randInt(234, 789);
    return {
      a,
      b,
      answer: a - b,
      levelLabel: '🏆 Nivel 5 • Reto 1000 con ceros',
      supportsNinjaTrick: true
    };
  }

  if (op === 'MUL') {
    if (lvl === 0) {
      const a = randInt(3, 9);
      const b = randInt(2, 6);
      return { a, b, answer: a * b, levelLabel: '⭐ Nivel 1 • Tablas (1 cifra)' };
    }
    if (lvl === 1) {
      const a = randInt(12, 23);
      const b = randInt(2, 4);
      return { a, b, answer: a * b, levelLabel: '⭐⭐ Nivel 2 • 2 cifras × 1 cifra' };
    }
    if (lvl === 2) {
      const a = randInt(24, 48);
      const b = randInt(4, 7);
      return { a, b, answer: a * b, levelLabel: '⭐⭐⭐ Nivel 3 • 2 cifras con llevada' };
    }
    if (lvl === 3) {
      const a = randInt(52, 89);
      const b = randInt(6, 9);
      return { a, b, answer: a * b, levelLabel: '🔥 Nivel 4 • 2 cifras altas' };
    }
    const a = randInt(114, 248);
    const b = randInt(3, 6);
    return { a, b, answer: a * b, levelLabel: '🏆 Nivel 5 • Reto 3 cifras × 1 cifra' };
  }

  // DIV
  const divisor = lvl <= 1 ? randInt(2, 5) : randInt(4, 9);
  const quotient = lvl === 0 ? randInt(2, 5) : lvl === 1 ? randInt(4, 8) : lvl === 2 ? randInt(6, 11) : randInt(9, 15);
  const remainder = lvl === 0 ? 0 : randInt(0, divisor - 1);
  return {
    a: divisor * quotient + remainder,
    b: divisor,
    answer: quotient,
    remainder,
    levelLabel:
      lvl === 0
        ? '⭐ Nivel 1 • División exacta simple'
        : lvl === 1
          ? '⭐⭐ Nivel 2 • Reparto con residuo'
          : lvl === 2
            ? '⭐⭐⭐ Nivel 3 • 2 cifras ÷ 1 cifra'
            : lvl === 3
              ? '🔥 Nivel 4 • División intermedia'
              : '🏆 Nivel 5 • Reto división completa'
  };
}

export const InlineVerticalMathExercise: React.FC<InlineVerticalMathExerciseProps> = ({
  op,
  levelIndex,
  seedNonce,
  onResolved
}) => {
  const problem = useMemo(
    () => buildProgressiveProblem(op, levelIndex),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [op, levelIndex, seedNonce]
  );

  const [useNinjaTrick, setUseNinjaTrick] = useState<boolean>(false);
  const [enteredDigits, setEnteredDigits] = useState<Record<number, string>>({});
  const [activeColFromRight, setActiveColFromRight] = useState<number>(0);

  // Para DIV
  const [divFocus, setDivFocus] = useState<'QUOTIENT' | 'REMAINDER'>('QUOTIENT');
  const [quotientInput, setQuotientInput] = useState<string>('');
  const [remainderInput, setRemainderInput] = useState<string>('');

  const [resolvedState, setResolvedState] = useState<'IDLE' | 'CORRECT' | 'WRONG'>('IDLE');
  const [feedbackMsg, setFeedbackMsg] = useState<string>('');

  const displayA = op === 'SUB' && useNinjaTrick ? problem.a - 1 : problem.a;
  const displayB = op === 'SUB' && useNinjaTrick ? problem.b - 1 : problem.b;

  const expectedStr = String(problem.answer);
  const totalCols = Math.max(
    String(displayA).length,
    String(displayB).length,
    expectedStr.length
  );
  const aPadded = String(displayA).padStart(totalCols, ' ');
  const bPadded = String(displayB).padStart(totalCols, ' ');

  const colHeaders =
    totalCols === 1
      ? ['U']
      : totalCols === 2
        ? ['D', 'U']
        : totalCols === 3
          ? ['C', 'D', 'U']
          : ['UM', 'C', 'D', 'U'];

  const carryForCol = (colFromRight: number): number => {
    if (colFromRight === 0) return 0;
    if (op === 'SUM') {
      let carry = 0;
      for (let c = 0; c < colFromRight; c++) {
        const da = Math.floor(displayA / Math.pow(10, c)) % 10;
        const db = Math.floor(displayB / Math.pow(10, c)) % 10;
        carry = Math.floor((da + db + carry) / 10);
      }
      return carry;
    }
    if (op === 'MUL' && displayB < 10) {
      let carry = 0;
      for (let c = 0; c < colFromRight; c++) {
        const da = Math.floor(displayA / Math.pow(10, c)) % 10;
        carry = Math.floor((da * displayB + carry) / 10);
      }
      return carry;
    }
    if (op === 'SUB') {
      let borrow = 0;
      for (let c = 0; c < colFromRight; c++) {
        const da = Math.floor(displayA / Math.pow(10, c)) % 10 - borrow;
        const db = Math.floor(displayB / Math.pow(10, c)) % 10;
        borrow = da < db ? 1 : 0;
      }
      return borrow;
    }
    return 0;
  };

  const handleDigitTap = (digit: string) => {
    if (resolvedState !== 'IDLE') return;
    if (op === 'DIV') {
      if (divFocus === 'QUOTIENT') {
        if (quotientInput.length < 3) setQuotientInput(prev => prev + digit);
      } else {
        if (remainderInput.length < 2) setRemainderInput(prev => prev + digit);
      }
      return;
    }

    const nextDigits = { ...enteredDigits, [activeColFromRight]: digit };
    setEnteredDigits(nextDigits);
    if (activeColFromRight < totalCols - 1) {
      setActiveColFromRight(prev => prev + 1);
    }
  };

  const handleBackspace = () => {
    if (resolvedState !== 'IDLE') return;
    if (op === 'DIV') {
      if (divFocus === 'QUOTIENT') setQuotientInput(prev => prev.slice(0, -1));
      else setRemainderInput(prev => prev.slice(0, -1));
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

  const handleVerify = () => {
    if (resolvedState !== 'IDLE') return;

    if (op === 'DIV') {
      const qVal = Number(quotientInput || '0');
      const rVal = Number(remainderInput || '0');
      const ok = qVal === problem.answer && rVal === (problem.remainder ?? 0);
      setResolvedState(ok ? 'CORRECT' : 'WRONG');
      setFeedbackMsg(
        ok
          ? `¡Excelente! Comprobación: ${problem.b} × ${problem.answer} + ${problem.remainder ?? 0} = ${problem.a}.`
          : `¡Casi! La respuesta correcta es Cociente ${problem.answer} y Residuo ${problem.remainder ?? 0} (${problem.b} × ${problem.answer} + ${problem.remainder ?? 0} = ${problem.a}).`
      );
      onResolved(ok);
      return;
    }

    let built = '';
    for (let c = totalCols - 1; c >= 0; c--) {
      built += enteredDigits[c] ?? '';
    }
    const ok = built.length > 0 && Number(built) === problem.answer;
    setResolvedState(ok ? 'CORRECT' : 'WRONG');
    setFeedbackMsg(
      ok
        ? `¡Perfecto! ${displayA} ${op === 'SUM' ? '+' : op === 'SUB' ? '−' : '×'} ${displayB} = ${problem.answer}.`
        : `¡Ups! La respuesta correcta era ${problem.answer} (${displayA} ${op === 'SUM' ? '+' : op === 'SUB' ? '−' : '×'} ${displayB} = ${problem.answer}).`
    );
    onResolved(ok);
  };

  const hasAnyInput =
    op === 'DIV' ? quotientInput.length > 0 : Object.keys(enteredDigits).length > 0;

  // Soporte de teclado físico (0-9, Backspace, Enter, Tab en división)
  useEffect(() => {
    if (resolvedState !== 'IDLE') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        handleDigitTap(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === 'Enter' && hasAnyInput) {
        e.preventDefault();
        handleVerify();
      } else if (e.key === 'Tab' && op === 'DIV') {
        e.preventDefault();
        setDivFocus(prev => (prev === 'QUOTIENT' ? 'REMAINDER' : 'QUOTIENT'));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className="space-y-2">
      {/* Nivel progresivo */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 text-[11px] font-black">
          {problem.levelLabel}
        </span>
        {op !== 'DIV' && (
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
            De derecha (U) a izquierda
          </span>
        )}
      </div>

      {/* Truco Ninja opcional solo en restas con ceros */}
      {op === 'SUB' && problem.supportsNinjaTrick && resolvedState === 'IDLE' && (
        <button
          type="button"
          onClick={() => setUseNinjaTrick(prev => !prev)}
          className={`w-full py-1.5 px-3 rounded-xl border text-[11px] font-black flex items-center justify-center gap-1.5 transition-all ${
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

      {/* HOJA VERTICAL INTERACTIVA (compacta para caber en 1 pantalla sin scroll) */}
      {op !== 'DIV' ? (
        <div className="p-2.5 sm:p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 space-y-1">
          {/* Cabeceras UM / C / D / U */}
          <div className="flex items-center justify-center gap-2">
            <div className="w-6" />
            {colHeaders.map((h, i) => {
              const colFromRight = totalCols - 1 - i;
              const isActiveCol = activeColFromRight === colFromRight && resolvedState === 'IDLE';
              return (
                <div
                  key={h}
                  className={`w-11 py-0.5 rounded-md text-center text-[10px] font-black ${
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

          {/* Llevadas (+N) en Suma/Multiplicación o Préstamos (−1) en Resta */}
          {totalCols > 1 && (
            <div className="flex items-center justify-center gap-2 h-4">
              <div className="w-6" />
              {Array.from({ length: totalCols }).map((_, i) => {
                const colFromRight = totalCols - 1 - i;
                const carry = carryForCol(colFromRight);
                const prevFilled = colFromRight > 0 && Boolean(enteredDigits[colFromRight - 1]);
                return (
                  <div key={i} className="w-11 flex justify-center">
                    {carry > 0 && prevFilled && (
                      <span
                        className={`px-1.5 rounded-full text-white text-[9px] font-black leading-4 ${
                          op === 'SUB' ? 'bg-amber-500' : 'bg-rose-500'
                        }`}
                      >
                        {op === 'SUB' ? '−1' : `+${carry}`}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Fila superior */}
          <div className="flex items-center justify-center gap-2">
            <div className="w-6" />
            {Array.from({ length: totalCols }).map((_, i) => (
              <div key={i} className="w-11 text-center font-mono text-2xl font-black leading-tight text-slate-900 dark:text-white">
                {aPadded[i] === ' ' ? '' : aPadded[i]}
              </div>
            ))}
          </div>

          {/* Signo + Fila inferior */}
          <div className="flex items-center justify-center gap-2">
            <div className="w-6 text-center font-mono text-xl font-black leading-tight text-emerald-600 dark:text-emerald-400">
              {op === 'SUM' ? '+' : op === 'SUB' ? '−' : '×'}
            </div>
            {Array.from({ length: totalCols }).map((_, i) => (
              <div key={i} className="w-11 text-center font-mono text-2xl font-black leading-tight text-slate-900 dark:text-white">
                {bPadded[i] === ' ' ? '' : bPadded[i]}
              </div>
            ))}
          </div>

          <div className="max-w-[220px] mx-auto border-b-[3px] border-slate-800 dark:border-slate-200 my-0.5" />

          {/* Casillas de respuesta */}
          <div className="flex items-center justify-center gap-2 pt-0.5">
            <div className="w-6" />
            {Array.from({ length: totalCols }).map((_, i) => {
              const colFromRight = totalCols - 1 - i;
              const val = enteredDigits[colFromRight] ?? '';
              const isActiveCol = activeColFromRight === colFromRight && resolvedState === 'IDLE';
              return (
                <button
                  key={i}
                  type="button"
                  disabled={resolvedState !== 'IDLE'}
                  onClick={() => setActiveColFromRight(colFromRight)}
                  className={`w-11 h-11 rounded-xl border-2 font-mono text-xl font-black flex items-center justify-center transition-all ${
                    resolvedState === 'CORRECT'
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-700 dark:text-emerald-300'
                      : resolvedState === 'WRONG'
                        ? 'bg-rose-500/15 border-rose-400 text-rose-700 dark:text-rose-300'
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
        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 space-y-2 text-center">
          <div className="text-2xl font-mono font-black text-slate-900 dark:text-white">
            {problem.a} <span className="text-emerald-500">÷</span> {problem.b}
          </div>
          <div className="grid grid-cols-2 gap-2.5 max-w-xs mx-auto">
            <button
              type="button"
              disabled={resolvedState !== 'IDLE'}
              onClick={() => setDivFocus('QUOTIENT')}
              className={`p-2 rounded-xl border-2 text-center ${
                divFocus === 'QUOTIENT' && resolvedState === 'IDLE'
                  ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-500'
                  : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
              }`}
            >
              <span className="text-[10px] font-black uppercase text-slate-500 block">Cociente</span>
              <strong className="text-xl font-mono font-black text-slate-900 dark:text-white">
                {quotientInput || '?'}
              </strong>
            </button>
            <button
              type="button"
              disabled={resolvedState !== 'IDLE'}
              onClick={() => setDivFocus('REMAINDER')}
              className={`p-2 rounded-xl border-2 text-center ${
                divFocus === 'REMAINDER' && resolvedState === 'IDLE'
                  ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-500'
                  : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
              }`}
            >
              <span className="text-[10px] font-black uppercase text-slate-500 block">Residuo</span>
              <strong className="text-xl font-mono font-black text-slate-900 dark:text-white">
                {remainderInput === '' ? '0' : remainderInput}
              </strong>
            </button>
          </div>
        </div>
      )}

      {/* Reacción ilustrada de Mateo */}
      {resolvedState !== 'IDLE' && (
        <div
          className={`p-2.5 rounded-2xl border-2 flex items-center gap-2.5 animate-fadeIn ${
            resolvedState === 'CORRECT'
              ? 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-400 text-emerald-950 dark:text-emerald-200'
              : 'bg-rose-50 dark:bg-rose-950/35 border-rose-400 text-rose-950 dark:text-rose-200'
          }`}
        >
          <img
            src={resolvedState === 'CORRECT' ? '/comic/mateo-aha.jpg' : '/comic/mateo-oops.jpg'}
            alt="Mateo"
            className="w-10 h-10 rounded-xl object-cover bg-white border-2 border-white shrink-0"
          />
          <p className="text-xs font-bold flex-1">{feedbackMsg}</p>
        </div>
      )}

      {/* Teclado numérico táctil compacto (cabe completo sin scroll) */}
      {resolvedState === 'IDLE' && (
        <div className="space-y-1.5">
          <div className="grid grid-cols-5 gap-1.5">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map(d => (
              <button
                key={d}
                type="button"
                onClick={() => handleDigitTap(d)}
                className="h-9 sm:h-10 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-500/20 active:scale-95 text-base font-black text-slate-900 dark:text-white transition-all"
              >
                {d}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleBackspace}
              className="py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-black flex items-center justify-center gap-1.5"
            >
              <Delete className="w-3.5 h-3.5" />
              <span>Borrar</span>
            </button>
            <button
              type="button"
              disabled={!hasAnyInput}
              onClick={handleVerify}
              className="py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 disabled:opacity-40 text-slate-950 text-xs font-black flex items-center justify-center gap-1.5 shadow-md"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Comprobar respuesta</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
