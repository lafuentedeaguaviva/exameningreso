import React, { useMemo, useState } from 'react';
import { X, Wrench, Sparkles, ChevronRight, Layers } from 'lucide-react';
import { CareerAdmissionTarget } from '../../types/admissions';
import {
  StudyToolDefinition,
  StudyToolId,
  StudyToolsRegistryService
} from '../../domain/services/studyToolsRegistryService';
import { DesignTokens } from '../../styles/designTokens';

interface StudyToolkitHubModalProps {
  readonly isOpen: boolean;
  readonly activeCareer: CareerAdmissionTarget | null;
  readonly activeCampContext?: {
    readonly name: string;
    readonly subjectId: string;
    readonly schoolId: string;
  } | null;
  readonly onClose: () => void;
  readonly onSelectTool: (toolId: StudyToolId) => void;
}

export const StudyToolkitHubModal: React.FC<StudyToolkitHubModalProps> = ({
  isOpen,
  activeCareer,
  activeCampContext = null,
  onClose,
  onSelectTool
}) => {
  const [showAllTools, setShowAllTools] = useState<boolean>(false);

  const { recommended, other } = useMemo(
    () =>
      activeCampContext
        ? StudyToolsRegistryService.resolveToolsForCamp(activeCampContext)
        : StudyToolsRegistryService.resolveToolsForCareer(activeCareer),
    [activeCareer, activeCampContext]
  );

  if (!isOpen) return null;

  const renderToolCard = (tool: StudyToolDefinition) => (
    <button
      key={tool.id}
      type="button"
      onClick={() => onSelectTool(tool.id)}
      className={`${DesignTokens.surface.card} rounded-2xl p-3.5 text-left hover:border-cyan-500/50 hover:shadow-md transition-all flex items-start justify-between gap-3 group`}
    >
      <div className="flex items-start gap-3 min-w-0">
        <div
          className={`w-10 h-10 rounded-2xl border flex items-center justify-center text-lg shrink-0 ${tool.accentClass}`}
        >
          {tool.emoji}
        </div>
        <div className="min-w-0">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {tool.areaBadge}
          </span>
          <h3 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
            {tool.title}
          </h3>
          <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
            {tool.shortSubtitle}
          </p>
        </div>
      </div>
      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-500 shrink-0 mt-1 transition-colors" />
    </button>
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex justify-end animate-fadeIn"
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="w-full max-w-md bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl h-full flex flex-col"
      >
        {/* Cabecera */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-600 dark:text-cyan-400 flex items-center justify-center shrink-0">
              <Wrench className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white truncate">
                Herramientas de Bolsillo por Materia
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {activeCampContext
                  ? `Adaptadas a ${activeCampContext.name}`
                  : activeCareer
                    ? `Adaptadas a ${activeCareer.careerName} · Ocultas en Simulador Oficial`
                    : 'Ayudas visuales + Entrenador 5s · Ocultas en Simulador Oficial'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-2xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Cerrar herramientas"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Lista de herramientas */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                <Sparkles className="w-3.5 h-3.5" />
                {activeCampContext || activeCareer
                  ? `Para tus materias (${recommended.length})`
                  : `Todas las herramientas (${recommended.length})`}
              </span>
              {other.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowAllTools(prev => !prev)}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-cyan-600 dark:hover:text-cyan-400"
                >
                  <Layers className="w-3.5 h-3.5" />
                  {showAllTools ? 'Ocultar otras materias' : `Ver otras materias (+${other.length})`}
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-2.5">{recommended.map(renderToolCard)}</div>
          </div>

          {showAllTools && other.length > 0 && (
            <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
              <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                Otras áreas disponibles
              </span>
              <div className="grid grid-cols-1 gap-2.5">{other.map(renderToolCard)}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
