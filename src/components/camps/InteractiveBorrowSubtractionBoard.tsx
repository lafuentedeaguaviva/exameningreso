import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, Eye } from 'lucide-react';

interface BorrowStep {
  readonly label: string;
  readonly explanation: string;
  readonly hundredsTop: number;
  readonly hundredsCrossed?: number;
  readonly tensTop: number;
  readonly tensCrossed?: number;
  readonly unitsTop: number;
  readonly unitsCrossed?: number;
  readonly ansHundreds: string;
  readonly ansTens: string;
  readonly ansUnits: string;
  readonly activeCol: 'NONE' | 'U' | 'D' | 'C';
  readonly bills100: number;
  readonly bills10: number;
  readonly coins1: number;
  readonly highlightTransfer?: 'D_TO_U' | 'C_TO_D';
}

interface BoardScenario {
  readonly id: 'EASY' | 'CHALLENGE';
  readonly label: string;
  readonly title: string;
  readonly hasHundreds: boolean;
  readonly subHundreds: number;
  readonly subTens: number;
  readonly subUnits: number;
  readonly steps: ReadonlyArray<BorrowStep>;
}

const SCENARIOS: Record<'EASY' | 'CHALLENGE', BoardScenario> = {
  EASY: {
    id: 'EASY',
    label: 'Ejemplo 1 (Fácil): 52 − 27',
    title: 'Tienes Bs. 52 (5 billetes de Bs. 10 y 2 monedas de Bs. 1) y quieres pagar Bs. 27',
    hasHundreds: false,
    subHundreds: 0,
    subTens: 2,
    subUnits: 7,
    steps: [
      {
        label: 'Inicio',
        explanation:
          'Miramos la columna de las Unidades (derecha): arriba hay 2 monedas y abajo nos piden 7. ¡Con 2 monedas no alcanza para pagar 7!',
        hundredsTop: 0,
        tensTop: 5,
        unitsTop: 2,
        ansHundreds: '',
        ansTens: '?',
        ansUnits: '?',
        activeCol: 'U',
        bills100: 0,
        bills10: 5,
        coins1: 2
      },
      {
        label: 'Paso 1: Pedir prestado',
        explanation:
          'Le pedimos 1 billete de Bs. 10 al vecino (las Decenas). El 5 baja a 4 billetes, y ese billete se cambia por 10 monedas sueltas. ¡Ahora tenemos 10 + 2 = 12 monedas!',
        hundredsTop: 0,
        tensTop: 4,
        tensCrossed: 5,
        unitsTop: 12,
        unitsCrossed: 2,
        ansHundreds: '',
        ansTens: '?',
        ansUnits: '?',
        activeCol: 'U',
        bills100: 0,
        bills10: 4,
        coins1: 12,
        highlightTransfer: 'D_TO_U'
      },
      {
        label: 'Paso 2: Restar Unidades',
        explanation:
          'Ahora sí alcanza: 12 monedas menos 7 monedas = 5 monedas. Escribimos 5 abajo en las Unidades.',
        hundredsTop: 0,
        tensTop: 4,
        tensCrossed: 5,
        unitsTop: 12,
        unitsCrossed: 2,
        ansHundreds: '',
        ansTens: '?',
        ansUnits: '5',
        activeCol: 'U',
        bills100: 0,
        bills10: 4,
        coins1: 5
      },
      {
        label: 'Paso 3: Restar Decenas',
        explanation:
          'Vamos a las Decenas: nos quedaron 4 billetes de Bs. 10 y pagamos 2. 4 − 2 = 2. ¡Resultado final: 25! (Comprueba: 25 + 27 = 52).',
        hundredsTop: 0,
        tensTop: 4,
        tensCrossed: 5,
        unitsTop: 12,
        unitsCrossed: 2,
        ansHundreds: '',
        ansTens: '2',
        ansUnits: '5',
        activeCol: 'D',
        bills100: 0,
        bills10: 2,
        coins1: 5
      }
    ]
  },
  CHALLENGE: {
    id: 'CHALLENGE',
    label: 'Ejemplo 2 (Doble préstamo): 432 − 158',
    title: 'Tienes Bs. 432 y quieres pagar Bs. 158 (¡aquí pedimos prestado dos veces!)',
    hasHundreds: true,
    subHundreds: 1,
    subTens: 5,
    subUnits: 8,
    steps: [
      {
        label: 'Inicio',
        explanation:
          'Empezamos siempre por la derecha (Unidades): queremos hacer 2 − 8. Como 2 es menor que 8, no alcanza.',
        hundredsTop: 4,
        tensTop: 3,
        unitsTop: 2,
        ansHundreds: '?',
        ansTens: '?',
        ansUnits: '?',
        activeCol: 'U',
        bills100: 4,
        bills10: 3,
        coins1: 2
      },
      {
        label: 'Paso 1: Préstamo a Unidades',
        explanation:
          'El 3 de las Decenas presta 1 billete de Bs. 10 (baja a 2) y el 2 de las Unidades recibe +10 (sube a 12). Ahora 12 − 8 = 4.',
        hundredsTop: 4,
        tensTop: 2,
        tensCrossed: 3,
        unitsTop: 12,
        unitsCrossed: 2,
        ansHundreds: '?',
        ansTens: '?',
        ansUnits: '4',
        activeCol: 'U',
        bills100: 4,
        bills10: 2,
        coins1: 4,
        highlightTransfer: 'D_TO_U'
      },
      {
        label: 'Paso 2: Préstamo a Decenas',
        explanation:
          'Pasamos a las Decenas: nos quedó 2, y abajo hay 5. Como 2 < 5, ¡el 4 de las Centenas presta 1! El 4 baja a 3 y el 2 sube a 12.',
        hundredsTop: 3,
        hundredsCrossed: 4,
        tensTop: 12,
        tensCrossed: 3,
        unitsTop: 12,
        unitsCrossed: 2,
        ansHundreds: '?',
        ansTens: '?',
        ansUnits: '4',
        activeCol: 'D',
        bills100: 3,
        bills10: 12,
        coins1: 4,
        highlightTransfer: 'C_TO_D'
      },
      {
        label: 'Paso 3: Restar Decenas y Centenas',
        explanation:
          'En Decenas: 12 − 5 = 7. En Centenas: nos quedó 3, así que 3 − 1 = 2. ¡Resultado final: 274! (Comprueba: 274 + 158 = 432).',
        hundredsTop: 3,
        hundredsCrossed: 4,
        tensTop: 12,
        tensCrossed: 3,
        unitsTop: 12,
        unitsCrossed: 2,
        ansHundreds: '2',
        ansTens: '7',
        ansUnits: '4',
        activeCol: 'C',
        bills100: 2,
        bills10: 7,
        coins1: 4
      }
    ]
  }
};

/**
 * Pizarra visual interactiva paso a paso para entender el préstamo en la resta
 * viendo cómo se tachan los números y cómo se cambian billetes por monedas.
 */
export const InteractiveBorrowSubtractionBoard: React.FC = () => {
  const [scenarioId, setScenarioId] = useState<'EASY' | 'CHALLENGE'>('EASY');
  const [stepIdx, setStepIdx] = useState<number>(0);

  const scenario = SCENARIOS[scenarioId];
  const step = scenario.steps[stepIdx] ?? scenario.steps[0];

  const handleChangeScenario = (nextId: 'EASY' | 'CHALLENGE') => {
    setScenarioId(nextId);
    setStepIdx(0);
  };

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-indigo-50/90 via-white to-sky-50/90 dark:from-indigo-950/35 dark:via-slate-900 dark:to-sky-950/25 border-2 border-indigo-200 dark:border-indigo-800/70 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-black uppercase tracking-wider text-indigo-700 dark:text-indigo-300 inline-flex items-center gap-1.5">
          <Eye className="w-4 h-4" />
          <span>Pizarra Interactiva: Mira cómo funciona el préstamo paso a paso</span>
        </span>
        <div className="flex flex-wrap gap-1.5">
          {(['EASY', 'CHALLENGE'] as const).map(id => (
            <button
              key={id}
              type="button"
              onClick={() => handleChangeScenario(id)}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-black border transition-all ${
                scenarioId === id
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
              }`}
            >
              {SCENARIOS[id].label}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs font-bold text-slate-700 dark:text-slate-200">{scenario.title}</p>

      {/* Selector rápido de pasos */}
      <div className="flex flex-wrap items-center gap-1.5">
        {scenario.steps.map((s, idx) => (
          <button
            key={s.label}
            type="button"
            onClick={() => setStepIdx(idx)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-black transition-all ${
              idx === stepIdx
                ? 'bg-emerald-500 text-slate-950 shadow-sm'
                : idx < stepIdx
                  ? 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
                  : 'bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Área visual: Operación en columnas + Billetes/Monedas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-stretch">
        {/* Columnas C D U */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center">
          <div className={`grid ${scenario.hasHundreds ? 'grid-cols-4' : 'grid-cols-3'} gap-2 text-center font-mono`}>
            <div />
            {scenario.hasHundreds && (
              <span className="text-[10px] font-sans font-black text-purple-600 dark:text-purple-400">C (100)</span>
            )}
            <span className="text-[10px] font-sans font-black text-sky-600 dark:text-sky-400">D (10)</span>
            <span className="text-[10px] font-sans font-black text-emerald-600 dark:text-emerald-400">U (1)</span>

            {/* Fila de números tachados y nuevos arriba */}
            <div />
            {scenario.hasHundreds && (
              <div
                className={`px-2 py-1 rounded-xl flex flex-col items-center ${
                  step.activeCol === 'C' ? 'bg-purple-500/15 ring-2 ring-purple-400' : ''
                }`}
              >
                {step.hundredsCrossed !== undefined && (
                  <span className="text-xs line-through text-rose-500 font-bold">{step.hundredsCrossed}</span>
                )}
                <span className="text-2xl font-black text-slate-900 dark:text-white">{step.hundredsTop}</span>
              </div>
            )}
            <div
              className={`px-2 py-1 rounded-xl flex flex-col items-center ${
                step.activeCol === 'D' ? 'bg-sky-500/15 ring-2 ring-sky-400' : ''
              }`}
            >
              {step.tensCrossed !== undefined && (
                <span className="text-xs line-through text-rose-500 font-bold">{step.tensCrossed}</span>
              )}
              <span className="text-2xl font-black text-slate-900 dark:text-white">{step.tensTop}</span>
            </div>
            <div
              className={`px-2 py-1 rounded-xl flex flex-col items-center ${
                step.activeCol === 'U' ? 'bg-emerald-500/15 ring-2 ring-emerald-400' : ''
              }`}
            >
              {step.unitsCrossed !== undefined && (
                <span className="text-xs line-through text-rose-500 font-bold">{step.unitsCrossed}</span>
              )}
              <span className="text-2xl font-black text-slate-900 dark:text-white">{step.unitsTop}</span>
            </div>

            {/* Fila del sustraendo */}
            <span className="text-2xl font-black text-rose-500 self-center">−</span>
            {scenario.hasHundreds && (
              <span className="text-2xl font-black text-slate-800 dark:text-slate-200 py-1">{scenario.subHundreds}</span>
            )}
            <span className="text-2xl font-black text-slate-800 dark:text-slate-200 py-1">{scenario.subTens}</span>
            <span className="text-2xl font-black text-slate-800 dark:text-slate-200 py-1">{scenario.subUnits}</span>

            {/* Línea de igual */}
            <div className={`${scenario.hasHundreds ? 'col-span-4' : 'col-span-3'} border-t-2 border-slate-900 dark:border-slate-200 my-0.5`} />

            {/* Fila de resultado */}
            <div />
            {scenario.hasHundreds && (
              <span
                className={`text-2xl font-black py-1 ${
                  step.ansHundreds === '?' ? 'text-slate-300 dark:text-slate-700' : 'text-emerald-600 dark:text-emerald-400'
                }`}
              >
                {step.ansHundreds}
              </span>
            )}
            <span
              className={`text-2xl font-black py-1 ${
                step.ansTens === '?' ? 'text-slate-300 dark:text-slate-700' : 'text-emerald-600 dark:text-emerald-400'
              }`}
            >
              {step.ansTens}
            </span>
            <span
              className={`text-2xl font-black py-1 ${
                step.ansUnits === '?' ? 'text-slate-300 dark:text-slate-700' : 'text-emerald-600 dark:text-emerald-400'
              }`}
            >
              {step.ansUnits}
            </span>
          </div>
        </div>

        {/* Billetes y monedas visuales */}
        <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5 flex flex-col justify-center">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
            💵 Así se ve con billetes y monedas arriba:
          </span>

          {scenario.hasHundreds && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-black text-purple-700 dark:text-purple-300 w-16 shrink-0">Bs. 100:</span>
              <div className="flex flex-wrap gap-1">
                {Array.from({ length: step.bills100 }).map((_, i) => (
                  <span
                    key={i}
                    className="px-1.5 py-0.5 rounded bg-purple-100 dark:bg-purple-900/50 border border-purple-300 dark:border-purple-700 text-[10px] font-black text-purple-800 dark:text-purple-200"
                  >
                    100
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-black text-sky-700 dark:text-sky-300 w-16 shrink-0">Bs. 10:</span>
            <div className="flex flex-wrap gap-1">
              {Array.from({ length: step.bills10 }).map((_, i) => (
                <span
                  key={i}
                  className="px-1.5 py-0.5 rounded bg-sky-100 dark:bg-sky-900/50 border border-sky-300 dark:border-sky-700 text-[10px] font-black text-sky-800 dark:text-sky-200"
                >
                  10
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-black text-emerald-700 dark:text-emerald-300 w-16 shrink-0">Bs. 1:</span>
            <div className="flex flex-wrap gap-1">
              {Array.from({ length: step.coins1 }).map((_, i) => (
                <span
                  key={i}
                  className="w-5 h-5 rounded-full bg-amber-100 dark:bg-amber-900/50 border border-amber-400 dark:border-amber-600 text-[10px] font-black text-amber-900 dark:text-amber-200 flex items-center justify-center"
                >
                  1
                </span>
              ))}
            </div>
          </div>

          {step.highlightTransfer === 'D_TO_U' && (
            <div className="px-2.5 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 text-[11px] font-bold text-amber-900 dark:text-amber-200">
              🔄 1 billete de Bs. 10 se cambió por 10 monedas de Bs. 1.
            </div>
          )}
          {step.highlightTransfer === 'C_TO_D' && (
            <div className="px-2.5 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 text-[11px] font-bold text-amber-900 dark:text-amber-200">
              🔄 1 billete de Bs. 100 se cambió por 10 billetes de Bs. 10.
            </div>
          )}
        </div>
      </div>

      {/* Explicación clara del paso actual */}
      <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800/60 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
        {step.explanation}
      </div>

      {/* Controles Anterior / Reiniciar / Siguiente */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          disabled={stepIdx === 0}
          onClick={() => setStepIdx(prev => Math.max(0, prev - 1))}
          className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-black text-slate-700 dark:text-slate-200 disabled:opacity-40 inline-flex items-center gap-1"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Anterior</span>
        </button>

        <button
          type="button"
          onClick={() => setStepIdx(0)}
          className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-600 dark:text-slate-300 inline-flex items-center gap-1"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reiniciar</span>
        </button>

        <button
          type="button"
          disabled={stepIdx >= scenario.steps.length - 1}
          onClick={() => setStepIdx(prev => Math.min(scenario.steps.length - 1, prev + 1))}
          className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs font-black inline-flex items-center gap-1 shadow-sm"
        >
          <span>Siguiente paso</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
