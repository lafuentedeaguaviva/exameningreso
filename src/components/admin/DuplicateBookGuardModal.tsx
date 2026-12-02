import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  CloudDownload,
  Loader2,
  RefreshCw,
  ShieldAlert,
  XCircle
} from 'lucide-react';
import { DuplicateBookMatch } from '../../types/ingestionPedagogy';

interface DuplicateBookGuardModalProps {
  readonly match: DuplicateBookMatch | null;
  readonly isHydrating: boolean;
  readonly onContinueFromSupabase: () => void;
  readonly onForceReloadDelta: () => void;
  readonly onCancel: () => void;
}

export const DuplicateBookGuardModal: React.FC<DuplicateBookGuardModalProps> = ({
  match,
  isHydrating,
  onContinueFromSupabase,
  onForceReloadDelta,
  onCancel
}) => {
  if (!match) return null;

  const formattedDate = match.fechaCreacion
    ? new Date(match.fechaCreacion).toLocaleDateString('es-BO', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    : 'anteriormente';

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-xl rounded-3xl bg-white dark:bg-slate-900 border border-amber-400/50 shadow-2xl overflow-hidden animate-fadeIn">
        {/* Cabecera de Alerta */}
        <div className="p-5 bg-amber-500/10 border-b border-amber-400/30 flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div className="min-w-0 space-y-1">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-400 block">
              Protección Anti-Duplicados • {match.matchReason === 'SHA256_EXACT' ? 'Huella SHA-256 Idéntica' : 'Libro y Edición Ya Registrados'}
            </span>
            <h3 className="text-base font-black text-slate-900 dark:text-white leading-snug">
              Este libro ya fue cargado ({formattedDate})
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              <strong>{match.tituloLibro}</strong>
              {match.autorOEditorial ? ` — ${match.autorOEditorial}` : ''}
              {match.edicionAnio ? ` (${match.edicionAnio})` : ''}
            </p>
          </div>
        </div>

        {/* Estado Real en Supabase */}
        <div className="p-5 space-y-4">
          <div className="space-y-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
              Lo que ya existe en Supabase para este libro:
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
              <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <span className="text-lg font-black text-slate-900 dark:text-white block">
                  {match.existingCounts.questions}
                </span>
                <span className="text-[10px] font-bold text-slate-500">Preguntas</span>
              </div>
              <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <span className="text-lg font-black text-cyan-600 dark:text-cyan-400 block">
                  {match.existingCounts.readings}
                </span>
                <span className="text-[10px] font-bold text-slate-500">Lecturas Base</span>
              </div>
              <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <span className="text-lg font-black text-amber-600 dark:text-amber-400 block">
                  {match.existingCounts.socraticChallenges}
                </span>
                <span className="text-[10px] font-bold text-slate-500">Retos Mashal</span>
              </div>
              <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <span className="text-lg font-black text-indigo-600 dark:text-indigo-400 block">
                  {match.existingCounts.tutorFaqs}
                </span>
                <span className="text-[10px] font-bold text-slate-500">Dudas Isa</span>
              </div>
            </div>

            {match.existingCounts.questions > 0 && (
              <p className="text-[11px] text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5 pt-1">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {match.existingCounts.explainedQuestions} de {match.existingCounts.questions} preguntas ya tienen explicación Mashal completa en la nube.
                </span>
              </p>
            )}
          </div>

          <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/25 text-xs text-cyan-900 dark:text-cyan-200 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
            <span>
              Si eliges <strong>Continuar desde Supabase</strong>, no volveremos a leer el PDF ni gastar tokens en lo que ya existe: irás directo al Paso 4 para generar solo lo que falte (por ejemplo Retos Mashal o Dudas de Isa).
            </span>
          </div>

          {/* 3 Botones Claros */}
          <div className="space-y-2 pt-1">
            <button
              type="button"
              disabled={isHydrating}
              onClick={onContinueFromSupabase}
              className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:brightness-105 disabled:opacity-60 text-slate-950 text-xs sm:text-sm font-black shadow-md shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all"
            >
              {isHydrating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Cargando progreso desde Supabase...</span>
                </>
              ) : (
                <>
                  <CloudDownload className="w-4 h-4" />
                  <span>Continuar desde Supabase (Solo lo que falta • 0 tokens repetidos)</span>
                </>
              )}
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                disabled={isHydrating}
                onClick={onForceReloadDelta}
                className="py-2.5 px-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-amber-500/15 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5 text-amber-500" />
                <span>Cargar como nueva versión (Modo Delta)</span>
              </button>

              <button
                type="button"
                disabled={isHydrating}
                onClick={onCancel}
                className="py-2.5 px-3 rounded-2xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-500/25 text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <XCircle className="w-3.5 h-3.5" />
                <span>Cancelar (No duplicar)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
