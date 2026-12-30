import React, { useMemo } from 'react';
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  PenLine,
  Printer,
  Share2,
  TrendingUp,
  Trophy
} from 'lucide-react';
import { ResolvedCampTopicNode } from '../../domain/services/campsCurriculumService';
import { CampProgressHistoryService } from '../../domain/services/campProgressHistoryService';
import { CampWorksheetPdfService } from '../../domain/services/campWorksheetPdfService';

interface CampHistoryViewProps {
  readonly campId: string;
  readonly campName: string;
  readonly topics: ReadonlyArray<ResolvedCampTopicNode>;
  readonly refreshNonce: number;
  readonly onPracticeTopicDirect: (topic: ResolvedCampTopicNode) => void;
  readonly onOpenLessonTopic: (topic: ResolvedCampTopicNode) => void;
  readonly onOpenWorksheetInNotebook: (code: string) => void;
  readonly onCreateWorksheetForTopic: (topic: ResolvedCampTopicNode) => void;
}

interface TimelineEvent {
  readonly id: string;
  readonly kind: 'LESSON_PRACTICE' | 'WORKSHEET' | 'FINAL_EXAM';
  readonly title: string;
  readonly subtitle: string;
  readonly scorePct: number;
  readonly timestampIso: string;
  readonly actionCode?: string;
}

export const CampHistoryView: React.FC<CampHistoryViewProps> = ({
  campId,
  campName,
  topics,
  refreshNonce,
  onPracticeTopicDirect,
  onOpenLessonTopic,
  onOpenWorksheetInNotebook,
  onCreateWorksheetForTopic
}) => {
  const allSheets = useMemo(
    () => CampWorksheetPdfService.listAllHistory(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [refreshNonce]
  );

  const examHistory = useMemo(
    () => CampProgressHistoryService.getFinalExamAttempts(campId),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [campId, refreshNonce]
  );

  const topicRows = useMemo(() => {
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
  }, [topics, allSheets]);

  const timelineEvents: ReadonlyArray<TimelineEvent> = useMemo(() => {
    const events: TimelineEvent[] = [];

    topics.forEach(node => {
      const attempts = CampProgressHistoryService.getTopicAttempts(node.id);
      attempts.forEach((a, idx) => {
        events.push({
          id: `t-${node.id}-${idx}-${a.timestampIso}`,
          kind: 'LESSON_PRACTICE',
          title: `Práctica: ${node.title}`,
          subtitle: `${a.exerciseCount} ejercicios interactivos`,
          scorePct: a.scorePct,
          timestampIso: a.timestampIso
        });
      });
    });

    allSheets
      .filter(s => s.campName === campName && s.lastScorePct !== undefined)
      .forEach(s => {
        events.push({
          id: `w-${s.code}`,
          kind: 'WORKSHEET',
          title: `Cuaderno ${s.code}: ${s.topicTitle}`,
          subtitle: `${s.lastCorrectCount ?? 0}/${s.items.length} aciertos`,
          scorePct: s.lastScorePct ?? 0,
          timestampIso: s.lastCheckedAtIso || s.createdAtIso,
          actionCode: s.code
        });
      });

    examHistory.forEach((ex, idx) => {
      events.push({
        id: `e-${idx}-${ex.timestampIso}`,
        kind: 'FINAL_EXAM',
        title: `Examen Final — ${campName}`,
        subtitle: `${ex.correctCount}/${ex.totalCount} correctas`,
        scorePct: ex.scorePct,
        timestampIso: ex.timestampIso
      });
    });

    return events
      .sort((a, b) => new Date(b.timestampIso).getTime() - new Date(a.timestampIso).getTime())
      .slice(0, 12);
  }, [topics, allSheets, campName, examHistory]);

  const totalCampExercises = topicRows.reduce((acc, r) => acc + r.totalExercises, 0);
  const completedLessons = topicRows.filter(r => r.node.status === 'DOMINADO').length;
  const fullyClosedTopics = topicRows.filter(r => r.badgeStatus === 'COMPLETE_ALL').length;
  const latestExam = examHistory[examHistory.length - 1] || null;
  const prevExam = examHistory.length >= 2 ? examHistory[examHistory.length - 2] : null;
  const examDelta = latestExam && prevExam ? latestExam.scorePct - prevExam.scorePct : null;

  const handleShareWhatsApp = () => {
    const examLine = latestExam
      ? `🏆 Examen Final: ${latestExam.scorePct}% (${latestExam.correctCount}/${latestExam.totalCount})${
          examDelta !== null ? ` (${examDelta >= 0 ? '+' : ''}${examDelta}% vs anterior)` : ''
        }`
      : '🏆 Examen Final: Pendiente';
    const text =
      `📊 *Boletín y Evolución — ${campName}*\n` +
      `📘 Temas avanzados: ${completedLessons}/${topics.length}\n` +
      `✅ Temas 100% completos (lección + cuaderno): ${fullyClosedTopics}/${topics.length}\n` +
      `✏️ Ejercicios resueltos: ${totalCampExercises}\n` +
      `${examLine}\n📱 proyectoedu.cloud`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="space-y-4 animate-fadeIn">
      {/* Cabecera */}
      <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-indigo-500/15 via-emerald-500/10 to-amber-500/15 border-2 border-indigo-400/40 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-2xl bg-indigo-500 text-white flex items-center justify-center shrink-0 shadow-sm">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] font-black uppercase tracking-wider text-indigo-700 dark:text-indigo-300 block">
              📊 Historial y Boletín de Evolución
            </span>
            <h1 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white truncate">
              {campName}
            </h1>
          </div>
        </div>
        <button
          type="button"
          onClick={handleShareWhatsApp}
          className="px-3.5 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-black inline-flex items-center gap-1.5 shadow-xs"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Enviar Boletín a Papás</span>
        </button>
      </div>

      {/* KPIs globales */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="p-3.5 rounded-2xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 text-center">
          <span className="text-[10px] font-black uppercase text-sky-700 dark:text-sky-300 block">
            Temas dominados
          </span>
          <p className="text-xl font-black text-slate-900 dark:text-white">
            {completedLessons}/{topics.length}
          </p>
        </div>
        <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-center">
          <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-300 block">
            Ejercicios hechos
          </span>
          <p className="text-xl font-black text-slate-900 dark:text-white">
            {totalCampExercises}
          </p>
        </div>
        <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-center">
          <span className="text-[10px] font-black uppercase text-amber-800 dark:text-amber-300 block">
            100% Cumplidos
          </span>
          <p className="text-xl font-black text-slate-900 dark:text-white">
            {fullyClosedTopics}/{topics.length}
          </p>
        </div>
      </div>

      {/* Actividad Reciente (Línea de Tiempo) */}
      <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-black text-slate-900 dark:text-white inline-flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-indigo-500" />
            <span>Actividad Reciente</span>
          </span>
          <span className="text-[10px] font-bold text-slate-500">
            Últimos {timelineEvents.length} registros
          </span>
        </div>

        {timelineEvents.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400 py-2">
            Todavía no hay actividad registrada en este campamento. Cuando completes una práctica o verifiques una hoja del cuaderno, aparecerá aquí con fecha y nota.
          </p>
        ) : (
          <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
            {timelineEvents.map(ev => {
              const dt = new Date(ev.timestampIso).toLocaleDateString('es-BO', {
                day: '2-digit',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit'
              });
              return (
                <div
                  key={ev.id}
                  className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-black text-slate-900 dark:text-white truncate">
                      {ev.kind === 'FINAL_EXAM' ? '🏆 ' : ev.kind === 'WORKSHEET' ? '📓 ' : '✏️ '}
                      {ev.title}
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">
                      {ev.subtitle} • {dt}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-black ${
                        ev.scorePct >= 80
                          ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                          : 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                      }`}
                    >
                      {ev.scorePct}%
                    </span>
                    {ev.actionCode && (
                      <button
                        type="button"
                        onClick={() => onOpenWorksheetInNotebook(ev.actionCode!)}
                        className="px-2 py-1 rounded-lg bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-[10px] font-black"
                      >
                        Ver
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Evolución Examen Final */}
      {examHistory.length > 0 && (
        <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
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
                <span>{examDelta >= 0 ? `+${examDelta}%` : `${examDelta}%`}</span>
              </span>
            )}
          </div>
          <div className="space-y-1.5">
            {examHistory.map((ex, idx) => (
              <div
                key={`${ex.timestampIso}-${idx}`}
                className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs"
              >
                <span className="font-bold text-slate-700 dark:text-slate-200">
                  Intento #{idx + 1} ·{' '}
                  {new Date(ex.timestampIso).toLocaleDateString('es-BO', {
                    day: '2-digit',
                    month: 'short'
                  })}
                </span>
                <span
                  className={`font-black ${
                    ex.passed ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600'
                  }`}
                >
                  {ex.scorePct}% ({ex.correctCount}/{ex.totalCount})
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Detalle por Tema */}
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1 flex-wrap gap-1">
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-500">
            Progreso por Tema y Cuaderno
          </h2>
          <span className="text-[10px] font-bold text-slate-500">
            🔵 Lección · 🟡 Hoja pendiente · 🟢 Todo cumplido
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
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900';

          const statusLabel =
            row.badgeStatus === 'COMPLETE_ALL'
              ? '🟢 Todo cumplido'
              : row.badgeStatus === 'PENDING_PAPER'
                ? '🟡 Hoja por verificar'
                : row.badgeStatus === 'LESSON_ONLY'
                  ? '🔵 Lección hecha'
                  : '⚪ Pendiente';

          return (
            <div key={row.node.id} className={`p-3.5 rounded-2xl border-2 space-y-2.5 ${statusStyle}`}>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-[10px] font-black block text-slate-600 dark:text-slate-300">
                    {statusLabel} • {row.totalExercises} ejercicios resueltos
                  </span>
                  <h3 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white truncate">
                    {row.node.order}. {row.node.title}
                  </h3>
                </div>
                <div className="text-right shrink-0">
                  {row.evo.latestScorePct !== null ? (
                    <span className="text-xs font-black text-emerald-600 dark:text-emerald-400">
                      {row.evo.previousScorePct !== null && (
                        <span className="text-slate-400 line-through mr-1">
                          {row.evo.previousScorePct}%
                        </span>
                      )}
                      {row.evo.latestScorePct}%
                    </span>
                  ) : row.node.bestScorePct > 0 ? (
                    <span className="text-xs font-black text-emerald-600 dark:text-emerald-400">
                      {row.node.bestScorePct}%
                    </span>
                  ) : (
                    <span className="text-[11px] font-bold text-slate-400">Sin nota</span>
                  )}
                </div>
              </div>

              {/* Acciones directas por tema + chips de cuaderno */}
              <div className="flex flex-wrap items-center gap-1.5">
                {row.node.nodeKind !== 'GAME_LAB' && (
                  <>
                    <button
                      type="button"
                      onClick={() => onPracticeTopicDirect(row.node)}
                      className="px-2.5 py-1 rounded-lg bg-emerald-500 text-slate-950 text-[10px] font-black inline-flex items-center gap-1"
                    >
                      <PenLine className="w-3 h-3" />
                      <span>Ejercicios</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenLessonTopic(row.node)}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-[10px] font-black inline-flex items-center gap-1"
                    >
                      <BookOpen className="w-3 h-3" />
                      <span>Lección</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onCreateWorksheetForTopic(row.node)}
                      className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-[10px] font-black inline-flex items-center gap-1"
                    >
                      <Printer className="w-3 h-3" />
                      <span>+ Hoja</span>
                    </button>
                  </>
                )}

                {row.nodeSheets.map(sheet => (
                  <button
                    key={sheet.code}
                    type="button"
                    onClick={() => onOpenWorksheetInNotebook(sheet.code)}
                    className={`px-2 py-1 rounded-lg text-[10px] font-black inline-flex items-center gap-1 border ${
                      sheet.lastScorePct !== undefined
                        ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-800 dark:text-emerald-200'
                        : 'bg-amber-400/25 border-amber-400 text-amber-900 dark:text-amber-200'
                    }`}
                  >
                    {sheet.lastScorePct !== undefined ? (
                      <CheckCircle2 className="w-3 h-3" />
                    ) : (
                      <ClipboardCheck className="w-3 h-3" />
                    )}
                    <span>
                      {sheet.code} ·{' '}
                      {sheet.lastScorePct !== undefined ? `${sheet.lastScorePct}%` : 'Verificar'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
