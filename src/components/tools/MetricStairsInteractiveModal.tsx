import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowDownRight, ArrowLeft, ArrowUpLeft, Ruler, X } from 'lucide-react';

interface MetricStairsInteractiveModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly onBackToHub?: () => void;
}

type MetricFamily = 'length' | 'mass' | 'capacity';

const FAMILY_UNITS: Record<MetricFamily, ReadonlyArray<string>> = {
  length: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'],
  mass: ['kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'],
  capacity: ['kL', 'hL', 'daL', 'L', 'dL', 'cL', 'mL']
};

export const MetricStairsInteractiveModal: React.FC<MetricStairsInteractiveModalProps> = ({
  isOpen,
  onClose,
  onBackToHub
}) => {
  const [family, setFamily] = useState<MetricFamily>('length');
  const [rawValue, setRawValue] = useState<string>('2.5');
  const [fromIdx, setFromIdx] = useState<number>(0); // km
  const [toIdx, setToIdx] = useState<number>(3); // m
  const [pickMode, setPickMode] = useState<'FROM' | 'TO'>('TO');

  const units = FAMILY_UNITS[family];
  const numericValue = Number(rawValue.replace(',', '.'));
  const isValidNum = Number.isFinite(numericValue);

  const calculation = useMemo(() => {
    const diff = toIdx - fromIdx; // > 0 bajar (multiplicar), < 0 subir (dividir)
    const steps = Math.abs(diff);
    const factor = Math.pow(10, steps);
    const result = isValidNum
      ? diff >= 0
        ? numericValue * factor
        : numericValue / factor
      : 0;
    const formattedResult = Number(result.toPrecision(10)).toString();
    return {
      diff,
      steps,
      factor,
      isDown: diff >= 0,
      formattedResult
    };
  }, [fromIdx, toIdx, numericValue, isValidNum]);

  if (!isOpen) return null;

  const handleStepClick = (idx: number) => {
    if (pickMode === 'FROM') {
      setFromIdx(idx);
      setPickMode('TO');
    } else {
      setToIdx(idx);
      setPickMode('FROM');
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
              <Ruler className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                Escalera Métrica Interactiva
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Toca el escalón de salida (naranja) y el de llegada (verde)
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
          {/* Selector de familia */}
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800">
            {(
              [
                { id: 'length', label: '📏 Longitud (m)' },
                { id: 'mass', label: '⚖️ Masa (g)' },
                { id: 'capacity', label: '🧴 Litros (L)' }
              ] as const
            ).map(item => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFamily(item.id)}
                className={`py-2 px-2 rounded-xl text-xs font-black transition-all ${
                  family === item.id
                    ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Entrada numérica y selector Origen / Destino */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <label className="text-[10px] font-black uppercase text-slate-500 block mb-1">
                Valor a convertir ({units[fromIdx]})
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={rawValue}
                onChange={e => setRawValue(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-base font-black text-slate-900 dark:text-white"
                placeholder="Ej: 2.5"
              />
            </div>

            <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 flex flex-col justify-center">
              <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-300">
                Resultado en {units[toIdx]}
              </span>
              <strong className="text-xl sm:text-2xl font-black text-emerald-700 dark:text-emerald-300 break-all">
                {isValidNum ? `${calculation.formattedResult} ${units[toIdx]}` : '—'}
              </strong>
            </div>
          </div>

          {/* Explicación del salto */}
          <div
            className={`p-3 rounded-2xl border flex items-center justify-between gap-2 text-xs font-black ${
              calculation.isDown
                ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                : 'bg-indigo-50 dark:bg-indigo-950/30 border-indigo-300 dark:border-indigo-800 text-indigo-900 dark:text-indigo-200'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              {calculation.isDown ? (
                <ArrowDownRight className="w-4 h-4 shrink-0" />
              ) : (
                <ArrowUpLeft className="w-4 h-4 shrink-0" />
              )}
              {calculation.steps === 0
                ? 'Misma unidad (0 escalones)'
                : calculation.isDown
                  ? `Bajas ${calculation.steps} escalón(es): multiplica × ${calculation.factor.toLocaleString('es-BO')} (coma a la derecha)`
                  : `Subes ${calculation.steps} escalón(es): divide ÷ ${calculation.factor.toLocaleString('es-BO')} (coma a la izquierda)`}
            </span>
          </div>

          {/* Escalera Visual Interactiva */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
              <span>
                Siguiente toque elige:{' '}
                <strong className={pickMode === 'FROM' ? 'text-amber-600' : 'text-emerald-600'}>
                  {pickMode === 'FROM' ? 'Salida (Naranja)' : 'Llegada (Verde)'}
                </strong>
              </span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setPickMode('FROM')}
                  className={`px-2 py-0.5 rounded-lg text-[10px] font-black ${
                    pickMode === 'FROM' ? 'bg-amber-500 text-white' : 'bg-slate-100 dark:bg-slate-800'
                  }`}
                >
                  Salida: {units[fromIdx]}
                </button>
                <button
                  type="button"
                  onClick={() => setPickMode('TO')}
                  className={`px-2 py-0.5 rounded-lg text-[10px] font-black ${
                    pickMode === 'TO' ? 'bg-emerald-500 text-white' : 'bg-slate-100 dark:bg-slate-800'
                  }`}
                >
                  Llegada: {units[toIdx]}
                </button>
              </div>
            </div>

            <div className="space-y-1.5 pt-1">
              {units.map((u, idx) => {
                const isFrom = idx === fromIdx;
                const isTo = idx === toIdx;
                const inRange =
                  idx >= Math.min(fromIdx, toIdx) && idx <= Math.max(fromIdx, toIdx);
                return (
                  <div
                    key={u}
                    className="flex items-center"
                    style={{ paddingLeft: `${idx * 11}%` }}
                  >
                    <button
                      type="button"
                      onClick={() => handleStepClick(idx)}
                      className={`w-28 sm:w-32 py-2 px-3 rounded-xl border-2 text-xs font-black flex items-center justify-between transition-all active:scale-95 ${
                        isFrom
                          ? 'bg-amber-500 text-white border-amber-600 shadow-md'
                          : isTo
                            ? 'bg-emerald-500 text-white border-emerald-600 shadow-md'
                            : inRange
                              ? 'bg-cyan-50 dark:bg-cyan-950/40 text-cyan-800 dark:text-cyan-200 border-cyan-300 dark:border-cyan-700'
                              : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <span>{u}</span>
                      <span className="text-[10px] opacity-85">
                        {isFrom ? 'SALIDA' : isTo ? 'META' : idx < 3 ? '×10' : idx > 3 ? '÷10' : 'BASE'}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(content, document.body) : content;
};
