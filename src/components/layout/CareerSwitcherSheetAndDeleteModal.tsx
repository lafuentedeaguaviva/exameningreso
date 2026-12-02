import React from 'react';
import { SelectedCareerTarget } from '../../types/admissions';
import { AcademicSearchService } from '../../domain/services/academicSearchService';
import {
  X,
  CheckCircle2,
  Trash2,
  Plus,
  AlertTriangle,
  ShieldCheck,
  GraduationCap,
  Sparkles
} from 'lucide-react';

interface CareerSwitcherModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly savedCareersList: ReadonlyArray<SelectedCareerTarget>;
  readonly activeCareerId: string;
  readonly onSelectCareer: (careerId: string) => void;
  readonly onRequestDeleteCareer: (career: SelectedCareerTarget) => void;
  readonly onGoToExplorer: () => void;
}

export const CareerSwitcherModal: React.FC<CareerSwitcherModalProps> = ({
  isOpen,
  onClose,
  savedCareersList,
  activeCareerId,
  onSelectCareer,
  onRequestDeleteCareer,
  onGoToExplorer
}) => {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
    >
      <div
        onClick={e => e.stopPropagation()}
        className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t sm:border border-slate-200/90 dark:border-slate-800 rounded-t-3xl sm:rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[86vh] animate-sheetUp"
      >
        {/* Indicador táctil móvil (Handle) */}
        <div className="pt-2.5 pb-1 flex justify-center sm:hidden">
          <span className="w-11 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
        </div>

        {/* Cabecera */}
        <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
                Mis Carreras Seleccionadas ({savedCareersList.length})
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Toca una carrera para abrir su estudio o añade otra postulación
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Lista Táctil de Mis Carreras */}
        <div className="p-4 space-y-2.5 overflow-y-auto flex-1">
          {savedCareersList.length === 0 && (
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-dashed border-slate-300 dark:border-slate-700 text-center space-y-1.5">
              <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                No tienes carreras seleccionadas en este momento.
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Toca el botón de abajo para elegir tu carrera en el Explorador.
              </p>
            </div>
          )}

          {savedCareersList.map(item => {
            const isActive = item.careerId === activeCareerId;
            const summary = AcademicSearchService.getCareerProgressSummary(
              item.careerId,
              item.cutoffScore
            );

            return (
              <div
                key={item.careerId}
                className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                  isActive
                    ? 'bg-cyan-50/90 dark:bg-cyan-950/40 border-cyan-500 ring-1 ring-cyan-400/40 shadow-xs'
                    : 'bg-slate-50 dark:bg-slate-950/70 border-slate-200 dark:border-slate-800 hover:border-slate-400'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectCareer(item.careerId);
                    onClose();
                  }}
                  className="flex-1 text-left min-w-0 space-y-1"
                >
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="px-2 py-0.5 rounded-md bg-slate-900 dark:bg-cyan-500 text-white dark:text-slate-950 text-[10px] font-black uppercase">
                      {item.institutionAcronym}
                    </span>
                    {isActive && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-black text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-3 h-3" /> En estudio activo
                      </span>
                    )}
                  </div>

                  <strong className="text-sm font-black text-slate-900 dark:text-white block truncate">
                    {item.careerName}
                  </strong>

                  <div className="flex items-center gap-2 flex-wrap text-[11px]">
                    {summary.hasDiagnostic ? (
                      <span className="text-cyan-700 dark:text-cyan-300 font-bold">
                        Nota actual: {summary.currentScore} pts (Corte ~{item.cutoffScore})
                      </span>
                    ) : (
                      <span className="text-amber-600 dark:text-amber-400 font-semibold flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Lista para Diagnóstico 20%
                      </span>
                    )}
                    {summary.completedChallengesCount > 0 && (
                      <span className="text-slate-500 dark:text-slate-400">
                        • {summary.completedChallengesCount} retos hechos
                      </span>
                    )}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={e => {
                    e.stopPropagation();
                    onClose();
                    onRequestDeleteCareer(item);
                  }}
                  className="px-3 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-900/60 border border-rose-200 dark:border-rose-800/70 text-rose-600 dark:text-rose-400 flex items-center gap-1.5 text-xs font-bold shrink-0 transition-colors"
                  title={`Eliminar ${item.careerName}`}
                >
                  <Trash2 className="w-4 h-4" />
                  <span className="hidden xs:inline">Eliminar</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Botón Inferior Grande para Celular */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60">
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToExplorer();
            }}
            className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-110 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Elegir Otra Carrera en el Explorador</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface ConfirmDeleteCareerModalProps {
  readonly careerToDelete: SelectedCareerTarget | null;
  readonly onCancel: () => void;
  readonly onConfirmPurge: (careerId: string) => void;
}

export const ConfirmDeleteCareerModal: React.FC<ConfirmDeleteCareerModalProps> = ({
  careerToDelete,
  onCancel,
  onConfirmPurge
}) => {
  if (!careerToDelete) return null;

  const summary = AcademicSearchService.getCareerProgressSummary(
    careerToDelete.careerId,
    careerToDelete.cutoffScore
  );

  return (
    <div
      onClick={onCancel}
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
    >
      <div
        onClick={e => e.stopPropagation()}
        className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t-2 sm:border-2 border-rose-500/70 rounded-t-3xl sm:rounded-3xl w-full max-w-md shadow-2xl p-5 sm:p-6 space-y-4 animate-sheetUp"
      >
        <div className="flex justify-center sm:hidden -mt-2 pb-1">
          <span className="w-11 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
        </div>

        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-950/80 border border-rose-300 dark:border-rose-700 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div className="space-y-1 min-w-0">
            <span className="text-[10px] font-black uppercase tracking-wider text-rose-600 dark:text-rose-400 block">
              Advertencia de Pérdida Total
            </span>
            <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white leading-snug">
              ¿Eliminar {careerToDelete.institutionAcronym} • {careerToDelete.careerName}?
            </h3>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-800/70 space-y-2 text-xs text-rose-950 dark:text-rose-100">
          <p className="font-bold leading-relaxed">
            Si quitas esta carrera de Mis Carreras, <span className="underline">SE PERDERÁ TODO TU AVANCE</span> en ella (tanto en tu celular/PC como en la base de datos):
          </p>
          <ul className="space-y-1 text-[11px] pl-4 list-disc text-rose-900 dark:text-rose-200">
            <li>
              <strong>Diagnóstico y Nota Actual:</strong>{' '}
              {summary.hasDiagnostic
                ? `${summary.currentScore} pts registrados (se borrarán)`
                : 'Se reiniciará desde cero'}
            </li>
            <li>
              <strong>Plan de Estudio y Calendario:</strong>{' '}
              {summary.isPlanConfirmed ? 'Plan confirmado activo (se eliminará)' : 'Configuración guardada'}
            </li>
            <li>
              <strong>Retos, Actividades Diarias y Simulacros:</strong>{' '}
              {summary.completedChallengesCount > 0
                ? `${summary.completedChallengesCount} retos completados se perderán`
                : 'Todo el historial de práctica de esta carrera'}
            </li>
          </ul>
        </div>

        {/* Botones Grandes Pensados para Pulgar Móvil */}
        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="w-full py-3.5 px-4 rounded-2xl bg-slate-900 dark:bg-emerald-500 hover:opacity-95 text-white dark:text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>No, conservar mi carrera y mi progreso</span>
          </button>

          <button
            type="button"
            onClick={() => onConfirmPurge(careerToDelete.careerId)}
            className="w-full py-3 px-4 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            <span>Sí, eliminar carrera y perder todo su avance</span>
          </button>
        </div>
      </div>
    </div>
  );
};
