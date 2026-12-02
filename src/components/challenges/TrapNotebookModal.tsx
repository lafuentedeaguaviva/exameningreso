import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  BookOpen,
  AlertTriangle,
  CheckCircle2,
  Trash2,
  Sparkles,
  Check,
  Search
} from 'lucide-react';
import { TrapNotebookService, DetectedTrapEntry } from '../../domain/services/trapNotebookService';
import { MathRenderer } from '../socratic/MathRenderer';
import { SpeakTextButton } from '../common/SpeakTextButton';

interface TrapNotebookModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly defaultSubjectCode?: string;
}

export const TrapNotebookModal: React.FC<TrapNotebookModalProps> = ({
  isOpen,
  onClose,
  defaultSubjectCode
}) => {
  const [traps, setTraps] = useState<ReadonlyArray<DetectedTrapEntry>>([]);
  const [selectedSubject, setSelectedSubject] = useState<string>(defaultSubjectCode || 'ALL');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const loadTraps = () => {
    setTraps(TrapNotebookService.getAllTraps());
  };

  useEffect(() => {
    if (isOpen) {
      loadTraps();
      if (defaultSubjectCode) setSelectedSubject(defaultSubjectCode);
    }
  }, [isOpen, defaultSubjectCode]);

  if (!isOpen) return null;

  const subjects = Array.from(new Set(traps.map(t => t.subjectName)));

  const filteredTraps = traps.filter(t => {
    const matchSub = selectedSubject === 'ALL' || t.subjectName === selectedSubject || t.subjectCode === selectedSubject;
    const matchSearch = searchTerm.trim() === '' ||
      t.questionLatex.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.trapExplanation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.challengeTitle.toLowerCase().includes(searchTerm.toLowerCase());
    return matchSub && matchSearch;
  });

  const [confirmClearAll, setConfirmClearAll] = useState<boolean>(false);

  const handleMarkReviewed = (id: string) => {
    TrapNotebookService.markAsReviewed(id);
    loadTraps();
  };

  const handleClearAll = () => {
    TrapNotebookService.clearTraps();
    setConfirmClearAll(false);
    loadTraps();
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6 bg-slate-950/75 backdrop-blur-sm animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl max-h-[92dvh] bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl shadow-2xl border-t sm:border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden animate-sheetUp">

        {/* Cabecera */}
        <div className="p-4 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 bg-slate-50/80 dark:bg-slate-950/40">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-rose-500 to-amber-500 text-white flex items-center justify-center shadow-md shadow-rose-500/25 shrink-0">
              <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2 truncate">
                <span>📓 Cuaderno de Trampas Típicas</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-800 font-bold">
                  {traps.length} registradas
                </span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                Repasa tus distractores antes del examen oficial para no volver a caer.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {traps.length > 0 && !confirmClearAll && (
              <button
                type="button"
                onClick={() => setConfirmClearAll(true)}
                title="Vaciar cuaderno"
                className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            {confirmClearAll && (
              <div className="flex items-center gap-1.5 text-xs">
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="px-2.5 py-1 rounded-xl bg-rose-600 text-white font-black"
                >
                  Vaciar
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClearAll(false)}
                  className="px-2 py-1 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold"
                >
                  No
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filtros */}
        <div className="p-3 sm:p-4 border-b border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-900 flex flex-col sm:flex-row items-center gap-3 text-xs">
          {/* Buscador */}
          <div className="relative w-full sm:flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar en preguntas o trampas..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 text-xs"
            />
          </div>

          {/* Selector de Materias */}
          <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            <button
              type="button"
              onClick={() => setSelectedSubject('ALL')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all shrink-0 ${selectedSubject === 'ALL'
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
            >
              Todas ({traps.length})
            </button>
            {subjects.map((sub) => {
              const count = traps.filter(t => t.subjectName === sub).length;
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSelectedSubject(sub)}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-all shrink-0 ${selectedSubject === sub
                    ? 'bg-cyan-500 text-slate-950 shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                    }`}
                >
                  {sub} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Lista de Trampas */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {filteredTraps.length === 0 ? (
            <div className="p-8 text-center space-y-3 my-8">
              <div className="w-14 h-14 rounded-3xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                {traps.length === 0 ? '¡Tu Cuaderno de Trampas está limpio!' : 'No hay trampas que coincidan con el filtro'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                {traps.length === 0
                  ? 'Cada vez que elijas una opción engañosa en tus 8 Retos del día o en sus ejercicios similares, se guardará aquí con su análisis pedagógico para que puedas blindarte antes de tu examen oficial.'
                  : 'Prueba cambiando la materia seleccionada o el texto de búsqueda.'}
              </p>
            </div>
          ) : (
            filteredTraps.map((trap, idx) => (
              <div
                key={trap.id}
                className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3.5 hover:border-slate-300 dark:hover:border-slate-700 transition-all"
              >
                {/* Meta superior */}
                <div className="flex items-center justify-between flex-wrap gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 font-black text-[10px] uppercase border border-rose-200 dark:border-rose-900/40">
                      ⚠️ Trampa #{idx + 1} • {trap.subjectName}
                    </span>
                    <span className="font-bold text-slate-700 dark:text-slate-300 text-[11px]">
                      {trap.challengeTitle}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {trap.reviewedCount > 0 ? (
                      <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                        <Check className="w-3 h-3" />
                        <span>Repasada {trap.reviewedCount} {trap.reviewedCount === 1 ? 'vez' : 'veces'}</span>
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400">
                        ⏳ Pendiente de repaso
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => handleMarkReviewed(trap.id)}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-[10px] font-bold transition-colors"
                    >
                      Marcar como Repasada
                    </button>
                  </div>
                </div>

                {/* Pregunta */}
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 text-xs sm:text-sm text-slate-900 dark:text-white font-medium border border-slate-200 dark:border-slate-800/80 leading-relaxed">
                  <MathRenderer text={trap.questionLatex} />
                </div>

                {/* Comparativa: Opción Trampa vs Opción Correcta */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  {/* Opción Elegida (Distractor) */}
                  <div className="p-3 rounded-xl bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 space-y-1">
                    <span className="text-[10px] font-black uppercase text-rose-700 dark:text-rose-400 block flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>Distractor Trampa Elegido:</span>
                    </span>
                    <div className="text-slate-900 dark:text-slate-100 font-semibold">
                      <strong>[{trap.chosenOptionId}]</strong> <MathRenderer text={trap.chosenOptionText} />
                    </div>
                  </div>

                  {/* Opción Correcta */}
                  <div className="p-3 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-900/50 space-y-1">
                    <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-400 block flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Respuesta Oficial Correcta:</span>
                    </span>
                    <div className="text-slate-900 dark:text-slate-100 font-semibold">
                      <strong>[{trap.correctOptionId}]</strong> <MathRenderer text={trap.correctOptionText} />
                    </div>
                  </div>
                </div>

                {/* Análisis de la Trampa */}
                <div className="p-3 bg-amber-50/70 dark:bg-amber-950/20 rounded-xl border border-amber-200/80 dark:border-amber-900/40 text-xs text-slate-800 dark:text-slate-200 leading-relaxed flex items-start justify-between gap-2">
                  <div>
                    <strong className="text-amber-800 dark:text-amber-300">💡 Análisis Pedagógico:</strong> {trap.trapExplanation}
                  </div>
                  <SpeakTextButton
                    speechKey={`trap-${trap.id}`}
                    text={`Análisis de trampa: ${trap.trapExplanation}. ${trap.ruleOfGold ? `Regla de oro: ${trap.ruleOfGold}` : ''}`}
                    labelIdle="Escuchar"
                  />
                </div>

                {/* Regla de Oro */}
                {trap.ruleOfGold && (
                  <div className="p-2.5 bg-cyan-50/50 dark:bg-cyan-950/20 rounded-lg text-[11px] text-cyan-900 dark:text-cyan-200 flex items-start gap-1.5 border border-cyan-200/60 dark:border-cyan-800/40">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-500 shrink-0 mt-0.5" />
                    <div>
                      <strong>📌 Regla de Oro para el Examen:</strong> <MathRenderer text={trap.ruleOfGold} />
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-3 sm:p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex items-center justify-between text-xs">
          <span className="text-slate-500 dark:text-slate-400 text-[11px]">
            Consejo: Repasar este cuaderno 1 día antes del simulador oficial aumenta tu retención un 35%.
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold hover:brightness-110 transition-all text-xs"
          >
            Cerrar Cuaderno
          </button>
        </div>

      </div>
    </div>,
    document.body
  );
};
