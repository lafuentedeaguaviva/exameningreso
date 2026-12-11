import React from 'react';
import {
  Bot,
  CheckCircle2,
  Circle,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trash2,
  Wand2
} from 'lucide-react';

export interface UnifiedPipelineSelection {
  readonly runExplainQuestions: boolean; // Paso A
  readonly runSocraticTwins: boolean;    // Paso B
  readonly runTutorFaqs: boolean;        // Paso C
}

export interface UnifiedPipelineStatus {
  readonly activeStage: 'IDLE' | 'A_EXPLAIN' | 'B_CHALLENGES' | 'C_TUTOR_FAQS';
  readonly completedUnits: number;
  readonly totalUnits: number;
  readonly message: string;
  readonly tokensUsed: number;
  readonly tokensSavedEstimate: number;
  readonly costUsd: number;
}

interface PedagogicalGeneratorsPanelProps {
  readonly scopeLabel: string;
  readonly totalQuestionsInScope: number;
  readonly explainedQuestionsCount: number;
  readonly familiesCount: number;
  readonly generatedChallengesCount: number;
  readonly generatedFaqsCount: number;
  readonly twinsPerFamily: number;
  readonly onChangeTwinsPerFamily: (val: number) => void;
  readonly forceReprocessAll?: boolean;
  readonly onToggleForceReprocessAll?: (val: boolean) => void;
  readonly selection: UnifiedPipelineSelection;
  readonly onChangeSelection: (next: UnifiedPipelineSelection) => void;
  readonly isRunning: boolean;
  readonly status: UnifiedPipelineStatus;
  readonly onRunPipeline: () => void;
  readonly onPausePipeline: () => void;
  readonly hasSavedCheckpoint: boolean;
  readonly onRestoreCheckpoint: () => void;
  readonly onClearGeneratedPedagogy: () => void;
  readonly onOpenPreviewTab: () => void;
}

export const PedagogicalGeneratorsPanel: React.FC<PedagogicalGeneratorsPanelProps> = ({
  scopeLabel,
  totalQuestionsInScope,
  explainedQuestionsCount,
  familiesCount,
  generatedChallengesCount,
  generatedFaqsCount,
  twinsPerFamily,
  onChangeTwinsPerFamily,
  forceReprocessAll = false,
  onToggleForceReprocessAll,
  selection,
  onChangeSelection,
  isRunning,
  status,
  onRunPipeline,
  onPausePipeline,
  hasSavedCheckpoint,
  onRestoreCheckpoint,
  onClearGeneratedPedagogy,
  onOpenPreviewTab
}) => {
  const pendingExplainCount = forceReprocessAll
    ? totalQuestionsInScope
    : Math.max(0, totalQuestionsInScope - explainedQuestionsCount);
  const expectedChallengesTarget =
    twinsPerFamily <= 0 ? familiesCount : familiesCount * (1 + twinsPerFamily);
  const isStepADone = totalQuestionsInScope > 0 && pendingExplainCount === 0;
  const isStepBDone = familiesCount > 0 && generatedChallengesCount >= expectedChallengesTarget;
  const isStepCDone = familiesCount > 0 && generatedFaqsCount >= familiesCount * 3;

  const selectedStagesLabels: string[] = [];
  if (selection.runExplainQuestions && !isStepADone) selectedStagesLabels.push('A');
  if (selection.runSocraticTwins && !isStepBDone) selectedStagesLabels.push('B');
  if (selection.runTutorFaqs && !isStepCDone) selectedStagesLabels.push('C');

  const nothingPendingInSelection = selectedStagesLabels.length === 0;
  const progressPct =
    status.totalUnits > 0
      ? Math.min(100, Math.round((status.completedUnits / status.totalUnits) * 100))
      : 0;

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-slate-50/90 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-5">
      {/* Encabezado limpio con ámbito único */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200/80 dark:border-slate-800 pb-4">
        <div>
          <span className="text-[10px] font-black uppercase tracking-wider text-cyan-700 dark:text-cyan-400 block">
            Centro de Procesamiento IA • Ámbito Actual
          </span>
          <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
            {scopeLabel}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Marca qué pasos deseas ejecutar y presiona un solo botón. Lo que ya está listo se salta automáticamente a 0 tokens.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          {hasSavedCheckpoint && generatedChallengesCount === 0 && generatedFaqsCount === 0 && !isRunning && (
            <button
              type="button"
              onClick={onRestoreCheckpoint}
              className="px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs font-black flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Recuperar progreso guardado</span>
            </button>
          )}

          {(generatedChallengesCount > 0 || generatedFaqsCount > 0) && !isRunning && (
            <>
              <button
                type="button"
                onClick={onOpenPreviewTab}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold hover:border-cyan-400"
              >
                Ver resultados →
              </button>
              <button
                type="button"
                onClick={onClearGeneratedPedagogy}
                className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400"
                title="Reiniciar Retos e Isa generados"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Checklist Secuencial A -> B -> C */}
      <div className="space-y-2.5">
        {/* PASO A */}
        <label
          className={`p-3.5 sm:p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer transition-all ${
            status.activeStage === 'A_EXPLAIN'
              ? 'bg-amber-500/10 border-amber-400 ring-2 ring-amber-400/25'
              : selection.runExplainQuestions
              ? 'bg-white dark:bg-slate-900 border-cyan-500/35 shadow-2xs'
              : 'bg-white/60 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 opacity-75'
          }`}
        >
          <div className="flex items-start gap-3 min-w-0">
            <input
              type="checkbox"
              disabled={isRunning}
              checked={selection.runExplainQuestions}
              onChange={e =>
                onChangeSelection({ ...selection, runExplainQuestions: e.target.checked })
              }
              className="mt-1 w-4 h-4 accent-cyan-500 rounded cursor-pointer shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2 py-0.5 rounded-lg bg-amber-500/15 text-amber-800 dark:text-amber-300 text-[10px] font-black">
                  PASO A
                </span>
                <strong className="text-xs sm:text-sm font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Wand2 className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span>Explicar cada pregunta (trampa, solución, tip y analogía Mashal)</span>
                </strong>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                Completa las explicaciones pedagógicas de las preguntas que aún tienen plantilla básica.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap shrink-0 self-end sm:self-center">
            {onToggleForceReprocessAll && explainedQuestionsCount > 0 && (
              <label
                onClick={e => e.stopPropagation()}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[11px] font-bold cursor-pointer transition-colors ${
                  forceReprocessAll
                    ? 'bg-amber-500/20 border-amber-400 text-amber-900 dark:text-amber-200'
                    : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-amber-400/60'
                }`}
                title="Actívalo solo si deseas volver a generar con IA incluso las preguntas que ya existen en Supabase"
              >
                <input
                  type="checkbox"
                  disabled={isRunning}
                  checked={forceReprocessAll}
                  onChange={e => onToggleForceReprocessAll(e.target.checked)}
                  className="w-3.5 h-3.5 accent-amber-500 rounded cursor-pointer"
                />
                <span>Re-procesar todas ({totalQuestionsInScope})</span>
              </label>
            )}
            {isStepADone ? (
              <span className="px-2.5 py-1 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-black flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{explainedQuestionsCount}/{totalQuestionsInScope} listas</span>
              </span>
            ) : (
              <span className="px-2.5 py-1 rounded-xl bg-amber-500/15 text-amber-800 dark:text-amber-300 text-xs font-bold flex items-center gap-1">
                <Circle className="w-3 h-3" />
                <span>{pendingExplainCount} pendientes</span>
              </span>
            )}
          </div>
        </label>

        {/* PASO B */}
        <div
          className={`p-3.5 sm:p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all ${
            status.activeStage === 'B_CHALLENGES'
              ? 'bg-cyan-500/10 border-cyan-400 ring-2 ring-cyan-400/25'
              : selection.runSocraticTwins
              ? 'bg-white dark:bg-slate-900 border-cyan-500/35 shadow-2xs'
              : 'bg-white/60 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 opacity-75'
          }`}
        >
          <label className="flex items-start gap-3 min-w-0 flex-1 cursor-pointer">
            <input
              type="checkbox"
              disabled={isRunning}
              checked={selection.runSocraticTwins}
              onChange={e =>
                onChangeSelection({ ...selection, runSocraticTwins: e.target.checked })
              }
              className="mt-1 w-4 h-4 accent-cyan-500 rounded cursor-pointer shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2 py-0.5 rounded-lg bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 text-[10px] font-black">
                  PASO B
                </span>
                <strong className="text-xs sm:text-sm font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
                  <span>Crear ejercicios gemelos de práctica (Retos Mashal)</span>
                </strong>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                Agrupa las {totalQuestionsInScope} preguntas en <strong>{familiesCount} familias</strong>, reutiliza la principal a 0 tokens y crea variantes gemelas.
              </p>
            </div>
          </label>

          <div className="flex items-center gap-2 flex-wrap shrink-0 self-end sm:self-center">
            <select
              value={twinsPerFamily}
              disabled={isRunning}
              onChange={e => onChangeTwinsPerFamily(Number(e.target.value))}
              className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200"
              title="Controla si se usan solo preguntas reales del banco ($0 tokens) o si se completan gemelos con IA"
            >
              <option value={0}>Solo banco real ($0 — No inventar gemelos)</option>
              <option value={-1}>Inteligente (AUTO — No fuerza en Lectura/Teoría)</option>
              <option value={1}>Completar hasta +1 gemelo IA/familia</option>
              <option value={2}>Completar hasta +2 gemelos IA/familia</option>
              <option value={3}>Completar hasta +3 gemelos IA/familia</option>
              <option value={4}>Completar hasta +4 gemelos IA (5/5)</option>
            </select>

            {isStepBDone ? (
              <span className="px-2.5 py-1 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-black flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{generatedChallengesCount} listos</span>
              </span>
            ) : (
              <span className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold">
                {generatedChallengesCount}/{expectedChallengesTarget} retos
              </span>
            )}
          </div>
        </div>

        {/* PASO C */}
        <label
          className={`p-3.5 sm:p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer transition-all ${
            status.activeStage === 'C_TUTOR_FAQS'
              ? 'bg-indigo-500/10 border-indigo-400 ring-2 ring-indigo-400/25'
              : selection.runTutorFaqs
              ? 'bg-white dark:bg-slate-900 border-cyan-500/35 shadow-2xs'
              : 'bg-white/60 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 opacity-75'
          }`}
        >
          <div className="flex items-start gap-3 min-w-0">
            <input
              type="checkbox"
              disabled={isRunning}
              checked={selection.runTutorFaqs}
              onChange={e =>
                onChangeSelection({ ...selection, runTutorFaqs: e.target.checked })
              }
              className="mt-1 w-4 h-4 accent-cyan-500 rounded cursor-pointer shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2 py-0.5 rounded-lg bg-indigo-500/15 text-indigo-800 dark:text-indigo-300 text-[10px] font-black">
                  PASO C
                </span>
                <strong className="text-xs sm:text-sm font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Bot className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                  <span>Entrenar dudas frecuentes del Tutor IA "Isa"</span>
                </strong>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                Prepara 3 ayudas por familia (Modo Guía sin spoiler, por qué falla un distractor y atajo &lt;60s) para responder al estudiante sin gastar tokens.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
            {isStepCDone ? (
              <span className="px-2.5 py-1 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-black flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{generatedFaqsCount} listas</span>
              </span>
            ) : (
              <span className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold">
                {generatedFaqsCount}/{familiesCount * 3} dudas
              </span>
            )}
          </div>
        </label>
      </div>

      {/* UN SOLO BOTÓN MAESTRO + UN SOLO BOTÓN DE PAUSA */}
      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
          <span>
            Guarda checkpoint automático tras cada micro-lote: si pausas o se corta la red, continúas exactamente donde quedaste.
          </span>
        </div>

        <div className="shrink-0">
          {isRunning ? (
            <button
              type="button"
              onClick={onPausePipeline}
              className="w-full sm:w-auto px-5 py-2.5 rounded-2xl bg-rose-500 hover:bg-rose-400 text-white text-xs sm:text-sm font-black shadow-md shadow-rose-500/20 flex items-center justify-center gap-2 transition-all"
            >
              <Pause className="w-4 h-4 fill-current" />
              <span>Pausar ahora (guardar progreso)</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={totalQuestionsInScope === 0 || nothingPendingInSelection}
              onClick={onRunPipeline}
              className="w-full sm:w-auto px-5 py-2.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-105 disabled:opacity-50 text-slate-950 text-xs sm:text-sm font-black shadow-md shadow-cyan-500/20 flex items-center justify-center gap-2 transition-all"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>
                {nothingPendingInSelection
                  ? '✓ Todo lo seleccionado está listo'
                  : `Ejecutar pendientes (${selectedStagesLabels.join(' → ')})`}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Barra Única de Progreso en Vivo */}
      {(isRunning || status.message) && (
        <div className="p-3.5 rounded-2xl bg-slate-900 text-slate-100 space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="font-bold text-cyan-300 flex items-center gap-1.5">
              {isRunning && <Play className="w-3 h-3 fill-current animate-pulse" />}
              <span>{status.message}</span>
            </span>
            <span className="text-[11px] font-mono text-slate-300">
              {status.totalUnits > 0 ? `${status.completedUnits}/${status.totalUnits} (${progressPct}%)` : ''}
              {status.tokensSavedEstimate > 0
                ? ` • ~${status.tokensSavedEstimate.toLocaleString()} tokens ahorrados`
                : ''}
              {status.costUsd > 0 ? ` • $${status.costUsd.toFixed(4)} USD` : ''}
            </span>
          </div>
          {status.totalUnits > 0 && (
            <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
