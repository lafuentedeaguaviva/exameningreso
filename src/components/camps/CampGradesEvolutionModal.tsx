import React, { useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Printer,
  Share2,
  TrendingUp,
  Trophy,
  X
} from 'lucide-react';
import { ResolvedCampTopicNode } from '../../domain/services/campsCurriculumService';
import { CampProgressHistoryService } from '../../domain/services/campProgressHistoryService';
import { CampWorksheetPdfService } from '../../domain/services/campWorksheetPdfService';

interface CampGradesEvolutionModalProps {
  readonly isOpen: boolean;
  readonly campId: string;
  readonly campName: string;
  readonly topics: ReadonlyArray<ResolvedCampTopicNode>;
  readonly onClose: () => void;
  readonly onOpenWorksheetCheck: (code: string, topic: ResolvedCampTopicNode | null) => void;
  readonly onOpenWorksheetPrint: (topic: ResolvedCampTopicNode) => void;
}

export const CampGradesEvolutionModal: React.FC<CampGradesEvolutionModalProps> = ({
  isOpen,
  campId,
  campName,
  topics,
  onClose,
  onOpenWorksheetCheck,
  onOpenWorksheetPrint
}) => {
  const allSheets = useMemo(
    () => (isOpen ? CampWorksheetPdfService.listAllHistory() : []),
    [isOpen]
  );

  const examHistory = useMemo(
    () => (isOpen ? CampProgressHistoryService.getFinalExamAttempts(campId) : []),
    [isOpen, campId]
  );

  const topicRows = useMemo(() => {
    if (!isOpen) return [];
    return topics.map(node => {
      const evo = CampProgressHistoryService.getTopicEvolutionSummary(node.id);
      const nodeSheets = allSheets.filter(s => s.topicId === node.id);
      const checkedSheets = nodeSheets.filter(s => s.lastScorePct !== undefined);
      const pendingSheets = nodeSheets.filter(s => s.lastScorePct === undefined);
      const paperExercises = checkedSheets.reduce((acc, s) => acc + s.items.length, 0);
      const lessonMastered = node.status === 'DOMINADO';

      let badgeStatus: 'COMPLETE_ALL' | 'PENDING_PAPER' | 'LESSON_ONLY' | 'NOT_STARTED' =
        'NOT_STARTED';
      if (lessonMastered && checkedSheets.length > 0) {
        badgeStatus = 'COMPLETE_ALL';
      } else if (pendingSheets.length > 0) {
        badgeStatus = 'PENDING_PAPER';
      } else if (lessonMastered || evo.attemptsCount > 0) {
        badgeStatus = 'LESSON_ONLY';
      }

      return {
        node,
        evo,
        nodeSheets,
        checkedSheets,
        pendingSheets,
        totalExercises: evo.totalExercises + paperExercises,
        badgeStatus
      };
    });
  }, [isOpen, topics, allSheets]);

  if (!isOpen) return null;

  const totalCampExercises = topicRows.reduce((acc, r) => acc + r.totalExercises, 0);
  const completedLessons = topicRows.filter(r => r.node.status === 'DOMINADO').length;
  const fullyClosedTopics = topicRows.filter(r => r.badgeStatus === 'COMPLETE_ALL').length;
  const latestExam = examHistory[examHistory.length - 1] || null;
  const prevExam = examHistory.length >= 2 ? examHistory[examHistory.length - 2] : null;
  const examDelta =
    latestExam && prevExam ? latestExam.scorePct - prevExam.scorePct : null;

  const handleShareWhatsApp = () => {
    const examLine = latestExam
      ? `🏆 Examen Final: ${latestExam.scorePct}% (${latestExam.correctCount}/${latestExam.totalCount})${
          examDelta !== null ? ` (${examDelta >= 0 ? '+' : ''}${examDelta}% vs anterior)` : ''
        }`
      : '🏆 Examen Final: Pendiente';
    const text =
      `📊 *Boletín y Evolución — ${campName}*\n` +
      `📘 Temas avanzados: ${completedLessons}/${topics.length}\n` +
      `✅ Temas 100% completos (lección + papel): ${fullyClosedTopics}/${topics.length}\n` +
      `✏️ Ejercicios resueltos: ${totalCampExercises}\n` +
      `${examLine}\n📱 proyectoedu.cloud`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const content = (
    <div
      className="fixed inset-0 z-[120] bg-slate-950/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="w-full sm:max-w-2xl max-h-[94vh] flex flex-col bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 shrink-0 bg-gradient-to-r from-indigo-500/10 via-emerald-500/10 to-amber-500/10">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-indigo-500 text-white flex items-center justify-center shrink-0">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-black uppercase tracking-wider text-indigo-700 dark:text-indigo-300 block">
                Boletín de Calificaciones y Evolución
              </span>
              <h2 className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                {campName}
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleShareWhatsApp}
              className="px-2.5 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 text-[11px] font-black inline-flex items-center gap-1"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Enviar a Papás</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 flex items-center justify-center"
              aria-label="Cerrar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* KPIs globales */}
          <div className="grid grid-cols-3 gap-2">
            <div className="p-3 rounded-2xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 text-center">
              <span className="text-[10px] font-black uppercase text-sky-700 dark:text-sky-300 block">
                Temas avanzados
              </span>
              <p className="text-lg font-black text-slate-900 dark:text-white">
                {completedLessons} / {topics.length}
              </p>
            </div>
            <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-center">
              <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-300 block">
                Ejercicios hechos
              </span>
              <p className="text-lg font-black text-slate-900 dark:text-white">
                {totalCampExercises}
              </p>
            </div>
            <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-center">
              <span className="text-[10px] font-black uppercase text-amber-800 dark:text-amber-300 block">
                100% Cumplidos
              </span>
              <p className="text-lg font-black text-slate-900 dark:text-white">
                {fullyClosedTopics} / {topics.length}
              </p>
            </div>
          </div>

          {/* Evolución en Examen Final */}
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-black text-slate-900 dark:text-white inline-flex items-center gap-1.5">
                <Trophy className="w-4 h-4 text-amber-500" />
                <span>Evolución en el Examen Final</span>
              </span>
              {examDelta !== null && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-black inline-flex items-center gap-1 ${
                    examDelta >= 0
                      ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                      : 'bg-rose-500/20 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  <TrendingUp className="w-3 h-3" />
                  <span>
                    {examDelta >= 0 ? `+${examDelta}%` : `${examDelta}%`} vs intento anterior
                  </span>
                </span>
              )}
            </div>

            {examHistory.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Aún no has rendido el Examen Final de este campamento. Cada intento quedará registrado aquí para ver tu evolución.
              </p>
            ) : (
              <div className="space-y-1.5">
                {examHistory.map((ex, idx) => {
                  const dt = new Date(ex.timestampIso).toLocaleDateString('es-BO', {
                    day: '2-digit',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit'
                  });
                  const prev = idx > 0 ? examHistory[idx - 1].scorePct : null;
                  const diff = prev !== null ? ex.scorePct - prev : null;
                  return (
                    <div
                      key={`${ex.timestampIso}-${idx}`}
                      className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 font-black text-[10px]">
                          Intento #{idx + 1}
                        </span>
                        <span className="text-slate-500 text-[11px]">{dt}</span>
                      </div>
                      <div className="flex items-center gap-2 font-black">
                        {diff !== null && (
                          <span
                            className={`text-[10px] ${
                              diff >= 0 ? 'text-emerald-600' : 'text-rose-600'
                            }`}
                          >
                            ({diff >= 0 ? `+${diff}%` : `${diff}%`})
                          </span>
                        )}
                        <span
                          className={
                            ex.passed
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-amber-600 dark:text-amber-400'
                          }
                        >
                          {ex.scorePct}% ({ex.correctCount}/{ex.totalCount})
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Tabla de Evolución por Tema */}
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                Detalle por Tema y Hojas PDF
              </h3>
              <span className="text-[10px] font-bold text-slate-500">
                🔵 Lección · 🟡 PDF pendiente · 🟢 Todo cumplido
              </span>
            </div>

            {topicRows.map(row => {
              const statusStyle =
                row.badgeStatus === 'COMPLETE_ALL'
                  ? 'border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/20'
                  : row.badgeStatus === 'PENDING_PAPER'
                    ? 'border-amber-400 bg-amber-50/50 dark:bg-amber-950/20'
                    : row.badgeStatus === 'LESSON_ONLY'
                      ? 'border-sky-400 bg-sky-50/50 dark:bg-sky-950/20'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950';

              const statusLabel =
                row.badgeStatus === 'COMPLETE_ALL'
                  ? '🟢 Todo cumplido'
                  : row.badgeStatus === 'PENDING_PAPER'
                    ? '🟡 Hoja PDF por verificar'
                    : row.badgeStatus === 'LESSON_ONLY'
                      ? '🔵 Lección hecha'
                      : '⚪ Pendiente';

              return (
                <div key={row.node.id} className={`p-3 rounded-2xl border-2 space-y-2 ${statusStyle}`}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className="text-[10px] font-black block text-slate-600 dark:text-slate-300">
                        {statusLabel} • {row.totalExercises} ejercicios resueltos
                      </span>
                      <h4 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white truncate">
                        {row.node.order}. {row.node.title}
                      </h4>
                    </div>

                    <div className="text-right shrink-0">
                      {row.evo.latestScorePct !== null ? (
                        <div className="text-xs font-black text-slate-900 dark:text-white">
                          {row.evo.previousScorePct !== null ? (
                            <span>
                              <span className="text-slate-400 line-through mr-1">
                                {row.evo.previousScorePct}%
                              </span>
                              → <span className="text-emerald-600 dark:text-emerald-400">{row.evo.latestScorePct}%</span>
                            </span>
                          ) : (
                            <span>Nota: {row.evo.latestScorePct}%</span>
                          )}
                        </div>
                      ) : row.node.bestScorePct > 0 ? (
                        <span className="text-xs font-black text-emerald-600 dark:text-emerald-400">
                          Mejor: {row.node.bestScorePct}%
                        </span>
                      ) : (
                        <span className="text-[11px] font-bold text-slate-400">Sin nota</span>
                      )}
                    </div>
                  </div>

                  {/* Hojas PDF asociadas a este tema */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {row.nodeSheets.map(sheet => (
                      <button
                        key={sheet.code}
                        type="button"
                        onClick={() => onOpenWorksheetCheck(sheet.code, row.node)}
                        className={`px-2 py-1 rounded-lg text-[10px] font-black inline-flex items-center gap-1 border ${
                          sheet.lastScorePct !== undefined
                            ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-800 dark:text-emerald-200'
                            : 'bg-amber-400/20 border-amber-400 text-amber-900 dark:text-amber-200'
                        }`}
                      >
                        {sheet.lastScorePct !== undefined ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : (
                          <ClipboardCheck className="w-3 h-3" />
                        )}
                        <span>
                          {sheet.code} ({sheet.items.length} ej.) ·{' '}
                          {sheet.lastScorePct !== undefined ? `${sheet.lastScorePct}%` : 'Verificar'}
                        </span>
                      </button>
                    ))}
                    {row.node.nodeKind !== 'GAME_LAB' && (
                      <button
                        type="button"
                        onClick={() => onOpenWorksheetPrint(row.node)}
                        className="px-2 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-[10px] font-black inline-flex items-center gap-1"
                      >
                        <Printer className="w-3 h-3" />
                        <span>+ Hoja PDF</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-black text-sm"
          >
            Cerrar Boletín
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(content, document.body);
};
