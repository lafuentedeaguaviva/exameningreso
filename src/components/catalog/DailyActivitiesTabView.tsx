import React, { useState, useMemo } from 'react';
import { CareerAdmissionTarget } from '../../types/admissions';
import { StudentStudyPlan } from '../../types/settings';
import { CareerGapDiagnosticRecord } from '../../domain/services/gapDiagnosticService';
import {
  StudyPlanOrchestrator,
  DailyStudyPlanSummary,
  OrderedSocraticChallenge,
  OrderedMicroSprintItem
} from '../../domain/services/studyPlanOrchestrator';
import { StudyChallenge } from '../../types/challenges';
import {
  Sparkles,
  Zap,
  Clock,
  CheckCircle2,
  Play,
  Calendar,
  Flag,
  ListChecks,
  Lock,
  BookOpen,
  Swords
} from 'lucide-react';
import { TrapNotebookModal } from '../challenges/TrapNotebookModal';
import { TrapNotebookService } from '../../domain/services/trapNotebookService';
import { FormulaAndFlashcardModal } from '../challenges/FormulaAndFlashcardModal';
import { FormulaAndFlashcardDeckService } from '../../domain/services/formulaAndFlashcardDeckService';
import { DailyActivityCardsGrid } from './DailyActivityCardsGrid';

interface DailyActivitiesTabViewProps {
  readonly career: CareerAdmissionTarget;
  readonly studyPlan: StudentStudyPlan;
  readonly gapRecord: CareerGapDiagnosticRecord | null;
  readonly dailyPlanSummary: DailyStudyPlanSummary;
  readonly orderedChallenges: ReadonlyArray<OrderedSocraticChallenge>;
  readonly orderedMicroSprints: ReadonlyArray<OrderedMicroSprintItem>;
  readonly nextPendingMashal: StudyChallenge | undefined;
  readonly onLaunchInitialDiagnostic: () => void;
  readonly onLaunchMashal: (challenge?: StudyChallenge) => void;
  readonly onLaunchMicroSprint: (subjectId: string) => void;
  readonly onLaunchOfficialSim: () => void;
  readonly onLaunchRevanchaSim?: () => void;
  readonly onFlashcardsCompleted?: (reviewedCount: number) => void;
  readonly onToggleSabbath: () => void;
  readonly onGoToPlanTab: () => void;
}

export const DailyActivitiesTabView: React.FC<DailyActivitiesTabViewProps> = ({
  career,
  studyPlan,
  gapRecord,
  dailyPlanSummary,
  orderedChallenges,
  orderedMicroSprints,
  nextPendingMashal,
  onLaunchInitialDiagnostic,
  onLaunchMashal,
  onLaunchMicroSprint,
  onLaunchOfficialSim,
  onLaunchRevanchaSim,
  onFlashcardsCompleted,
  onToggleSabbath,
  onGoToPlanTab
}) => {
  const hasDiagnostic = Boolean(gapRecord && gapRecord.hasTakenDiagnostic);

  if (!hasDiagnostic || !gapRecord) {
    return (
      <div className="max-w-xl mx-auto p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border-2 border-amber-400 dark:border-amber-500/50 shadow-xl text-center space-y-4 animate-fadeIn">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-100 dark:bg-amber-500/20 flex items-center justify-center text-amber-600 dark:text-amber-300">
          <Sparkles className="w-7 h-7" />
        </div>
        <h3 className="text-xl font-black text-slate-900 dark:text-white">
          Primero Rinde tu Examen Diagnóstico (20% Oficial)
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          Para generar tu lista de Actividades Diarias personalizadas por materia y fecha, inicia primero el examen diagnóstico obligatorio.
        </p>
        <button
          type="button"
          onClick={onLaunchInitialDiagnostic}
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>Iniciar Examen Diagnóstico Ahora</span>
        </button>
      </div>
    );
  }

  const [activeSubView, setActiveSubView] = useState<'AGENDA_14D' | 'HISTORIAL_PLAN_HECHO'>('AGENDA_14D');
  const [isTrapNotebookOpen, setIsTrapNotebookOpen] = useState<boolean>(false);
  const [formulaModalState, setFormulaModalState] = useState<{
    isOpen: boolean;
    tab: 'FLASHCARDS_5S' | 'FORMULARIO_VIVO';
    scope: 'TODAY' | 'UNLOCKED' | 'ALL';
  }>({
    isOpen: false,
    tab: 'FORMULARIO_VIVO',
    scope: 'TODAY'
  });

  const trapCount = useMemo(() => TrapNotebookService.getAllTraps().length, [isTrapNotebookOpen]);

  const allChallenges = orderedChallenges.map(c => c.challenge);
  const dailyAgenda = StudyPlanOrchestrator.generateUpcomingDailyAgenda(
    studyPlan,
    career,
    gapRecord,
    allChallenges,
    14
  );

  const mashalGoal = Math.max(5, studyPlan.dailyMashalGoal || 5);

  const todayChallenges = useMemo(() => {
    const todayEntry = dailyAgenda.find(d => d.isToday);
    if (todayEntry && todayEntry.assignedChallenges && todayEntry.assignedChallenges.length > 0) {
      return todayEntry.assignedChallenges;
    }
    const prioritySubId = dailyPlanSummary.prioritySubjectId;
    const sameSub = allChallenges.filter(
      c => c.subjectCode === prioritySubId || c.subjectName.toLowerCase().includes(dailyPlanSummary.prioritySubjectName.toLowerCase())
    );
    if (sameSub.length >= mashalGoal) {
      return sameSub.slice(0, mashalGoal);
    }
    return [...sameSub, ...allChallenges.filter(
      c => c.subjectCode !== prioritySubId && !c.subjectName.toLowerCase().includes(dailyPlanSummary.prioritySubjectName.toLowerCase())
    )].slice(0, mashalGoal);
  }, [dailyAgenda, allChallenges, dailyPlanSummary.prioritySubjectId, dailyPlanSummary.prioritySubjectName, mashalGoal]);
  const microQuestionsGoal = [5, 10, 15, 20].includes(studyPlan.dailyQuestionGoal)
    ? studyPlan.dailyQuestionGoal
    : 15;
  const timeBreakdown = StudyPlanOrchestrator.calculateDailyTimeBreakdown(
    mashalGoal,
    microQuestionsGoal,
    trapCount,
    true
  );
  const microMinutes = timeBreakdown.microMinutes;
  const exactDailyMinutes = timeBreakdown.totalDailyMinutes;

  const flashcardsDoneToday = dailyPlanSummary.todayProgress.completedFlashcardsToday;
  const mashalDoneToday = dailyPlanSummary.todayProgress.completedMashalsToday;
  const microDoneToday = dailyPlanSummary.todayProgress.completedMicroSprintToday;
  const isTodayCompleted = flashcardsDoneToday && mashalDoneToday >= mashalGoal && microDoneToday;

  const todayChallengeIds = useMemo(() => todayChallenges.map(c => c.id), [todayChallenges]);
  const formulaDeckStats = useMemo(() => {
    const deck = FormulaAndFlashcardDeckService.buildDeckForCareer(career, todayChallengeIds);
    return {
      unlocked: deck.filter(d => d.isUnlocked).length,
      total: deck.length
    };
  }, [career, todayChallengeIds, mashalDoneToday, formulaModalState.isOpen]);

  // Secuencia pedagógica estricta:
  // - Hoy siempre activo.
  // - Si el estudiante completa su meta de hoy (Retos + Micro-Simulacro), se desbloquea mañana para adelantar en orden.
  // - Si adelanta mañana y lo concluye, se desbloquea pasado mañana, sucesivamente.
  const unlockedDaysMap = useMemo(() => {
    const map = new Map<string, { isUnlocked: boolean; isAdvance: boolean; reason?: string }>();

    // Hoy siempre desbloqueado
    const today = dailyAgenda.find(d => d.isToday);
    if (today) {
      map.set(today.dateIso, { isUnlocked: true, isAdvance: false });
    }

    // Cascada secuencial para los días siguientes:
    let canAdvanceNext = isTodayCompleted;

    for (const day of dailyAgenda) {
      if (day.isToday) continue;
      if (day.isExamDate || day.isSabbathRest || day.isRestDay) {
        continue;
      }

      if (canAdvanceNext) {
        map.set(day.dateIso, { isUnlocked: true, isAdvance: true });
        const challengeDone = day.assignedChallenge?.status === 'COMPLETADO';
        const microDone = Boolean(day.microSprintCompletedAtIso);
        canAdvanceNext = Boolean(challengeDone && microDone);
      } else {
        map.set(day.dateIso, {
          isUnlocked: false,
          isAdvance: false,
          reason: day.relativeLabel === 'MAÑANA'
            ? 'Completa los Retos y Micro-Simulacro de Hoy para desbloquear'
            : 'Completa los días previos en orden para desbloquear'
        });
      }
    }

    return map;
  }, [dailyAgenda, isTodayCompleted]);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* ===================================================================== */}
      {/* 1. PANEL PRINCIPAL EXCLUSIVO: TUS MISIONES DE HOY (5 MIN/ÍTEM)        */}
      {/* ===================================================================== */}
      <div className="relative overflow-hidden p-4 sm:p-6 rounded-3xl selah-card text-slate-900 dark:text-white space-y-5">
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-cyan-400/10 blur-3xl pointer-events-none" />

        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200/80 dark:border-slate-800 pb-4">
          <div className="space-y-1">
            <span className="px-3 py-0.5 rounded-full bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 border border-cyan-500/30 text-[10px] font-black uppercase tracking-wider inline-block">
              ⚡ Misión de Hoy • Meta: {studyPlan.targetScore} pts (Corte ~{career.historicalCutoffScore})
            </span>
            <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              Actividades de Hoy — {career.careerName}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Duración estimada: <strong>{exactDailyMinutes} min</strong> • Foco hoy:{' '}
              <strong className="text-cyan-700 dark:text-cyan-300">
                {dailyPlanSummary.prioritySubjectName} ({dailyPlanSummary.prioritySubjectWeight}%)
              </strong>
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap shrink-0 self-start sm:self-center">
            <button
              type="button"
              onClick={() =>
                setFormulaModalState({
                  isOpen: true,
                  tab: 'FORMULARIO_VIVO',
                  scope: 'UNLOCKED'
                })
              }
              className="px-3 py-2 rounded-2xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-800 dark:text-amber-200 border border-amber-400/35 text-xs font-bold shrink-0 flex items-center gap-1.5 transition-all active:scale-95"
            >
              <Zap className="w-3.5 h-3.5 text-amber-500 fill-current" />
              <span>
                Formulario ({formulaDeckStats.unlocked}/{formulaDeckStats.total})
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsTrapNotebookOpen(true)}
              className="px-3 py-2 rounded-2xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-800 dark:text-rose-200 border border-rose-400/35 text-xs font-bold shrink-0 flex items-center gap-1.5 transition-all active:scale-95"
            >
              <BookOpen className="w-3.5 h-3.5 text-rose-500" />
              <span>Trampas ({trapCount})</span>
            </button>

            <button
              type="button"
              onClick={onGoToPlanTab}
              className="px-3 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold shrink-0 transition-all active:scale-95"
            >
              Calendario →
            </button>
          </div>
        </div>

        {dailyPlanSummary.isShabatRestActive ? (
          <div className="p-5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-400/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-black text-indigo-900 dark:text-indigo-300 uppercase block">
                🕊️ Hoy es Shabat (Sábado) — Día de Descanso Guardado
              </span>
              <p className="text-xs text-slate-700 dark:text-slate-200">
                No tienes actividades obligatorias programadas para hoy. Si deseas estudiar de forma voluntaria, puedes habilitar el sábado.
              </p>
            </div>
            <button
              type="button"
              onClick={onToggleSabbath}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shrink-0 shadow-sm"
            >
              Activar Sábado y Estudiar Hoy
            </button>
          </div>
        ) : (
          <DailyActivityCardsGrid
            career={career}
            studyPlan={studyPlan}
            dailyPlanSummary={dailyPlanSummary}
            timeBreakdown={timeBreakdown}
            mashalGoal={mashalGoal}
            microQuestionsGoal={microQuestionsGoal}
            todayChallenges={todayChallenges}
            allChallenges={allChallenges}
            nextPendingMashal={nextPendingMashal}
            trapCount={trapCount}
            onOpenFlashcards={() => {
              setFormulaModalState({
                isOpen: true,
                tab: 'FLASHCARDS_5S',
                scope: 'TODAY'
              });
            }}
            onOpenTrapNotebook={() => setIsTrapNotebookOpen(true)}
            onLaunchMashal={onLaunchMashal}
            onLaunchMicroSprint={onLaunchMicroSprint}
            onLaunchRevanchaSim={onLaunchRevanchaSim}
            onLaunchOfficialSim={onLaunchOfficialSim}
          />
        )}
      </div>

      {/* ===================================================================== */}
      {/* SELECTOR DE SUB-PESTAÑAS PARA EVITAR SCROLL INFINITO                  */}
      {/* ===================================================================== */}
      <div className="flex items-center justify-between flex-wrap gap-3 bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveSubView('AGENDA_14D')}
            className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-2 transition-all ${activeSubView === 'AGENDA_14D'
              ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 shadow-sm'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
          >
            <Calendar className="w-4 h-4" />
            <span>1. Agenda Día por Día (Próximos 14 Días)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSubView('HISTORIAL_PLAN_HECHO')}
            className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-2 transition-all ${activeSubView === 'HISTORIAL_PLAN_HECHO'
              ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 shadow-sm'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
          >
            <ListChecks className="w-4 h-4" />
            <span>2. Historial Plan vs. Hecho (Retos y Micros)</span>
          </button>
        </div>

        <span className="text-xs font-bold text-amber-600 dark:text-amber-400 px-2">
          Examen: {studyPlan.targetExamDate} (Faltan {studyPlan.calculatedDaysRemaining}d)
        </span>
      </div>

      {/* ===================================================================== */}
      {/* 2. SUB-VISTA 1: AGENDA DÍA POR DÍA (PRÓXIMOS 14 DÍAS)                 */}
      {/* ===================================================================== */}
      {activeSubView === 'AGENDA_14D' && (
        <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-cyan-600 dark:text-cyan-400 block">
                Cronograma Explícito Día por Día (5m Flashcards + 5m/reto + 1.5m/preg.)
              </span>
              <h3 className="text-lg font-black text-slate-900 dark:text-white">
                Tu Agenda de Actividades de los Próximos 14 Días
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Cada tarjeta muestra claramente qué materia, cuántos Retos, cuántos Micro-Simulacros y cuántos minutos te tocan en cada fecha.
              </p>
            </div>
          </div>

          {/* Banner de Estado de Avance Secuencial */}
          {isTodayCompleted ? (
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-cyan-500/15 border border-emerald-400/50 text-emerald-900 dark:text-emerald-300 text-xs font-bold flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>🎉 <strong>¡Misiones de Hoy completadas al 100%!</strong> Has desbloqueado las tareas de Mañana para que puedas adelantar tu preparación en orden.</span>
              </div>
              <span className="px-3 py-1 rounded-xl bg-emerald-500 text-slate-950 font-black text-[10px] uppercase shrink-0 self-start sm:self-center shadow-sm">
                ⚡ Avance Habilitado
              </span>
            </div>
          ) : (
            <div className="p-3 rounded-2xl bg-cyan-50/70 dark:bg-cyan-950/20 border border-cyan-200 dark:border-cyan-800 text-xs flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <Clock className="w-4 h-4 text-cyan-500 shrink-0" />
                <span>
                  <strong>Avance Secuencial en Orden:</strong> Completa hoy tus Flashcards ({flashcardsDoneToday ? '✓' : '⏳'}), tus {mashalGoal} Retos ({mashalDoneToday}/{mashalGoal}) y tu Micro-Simulacro ({microDoneToday ? '✓ Hecho' : '⏳ Pendiente'}) para desbloquear la tarea de mañana.
                </span>
              </div>
            </div>
          )}

          <div className="space-y-3">
            {dailyAgenda.map((day) => {
              if (day.isExamDate) {
                return (
                  <div
                    key={day.dateIso}
                    className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border-2 border-amber-400 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black uppercase inline-block">
                        🎯 {day.relativeLabel} • DÍA DEL EXAMEN OFICIAL
                      </span>
                      <h4 className="text-sm font-black text-slate-900 dark:text-white capitalize">
                        {day.dateFormatted} ({day.dateIso})
                      </h4>
                    </div>
                    <div className="text-xs font-black text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                      <Flag className="w-4 h-4" />
                      <span>Meta: {studyPlan.targetScore} pts</span>
                    </div>
                  </div>
                );
              }

              if (day.isSabbathRest || day.isRestDay) {
                return (
                  <div
                    key={day.dateIso}
                    className="p-3.5 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200/70 dark:border-indigo-900/50 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-base">{day.isSabbathRest ? '🕊️' : '🧘'}</span>
                      <div>
                        <span className="text-xs font-black text-slate-800 dark:text-slate-200 capitalize block">
                          {day.dateFormatted} • {day.relativeLabel}
                        </span>
                        <span className="text-[11px] text-indigo-600 dark:text-indigo-300 font-semibold">
                          {day.isSabbathRest ? 'Shabat — Día de Descanso Guardado (Sin actividades obligatorias)' : 'Día libre de descanso'}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              }

              const unlockInfo = unlockedDaysMap.get(day.dateIso) || { isUnlocked: false, isAdvance: false };
              const isUnlocked = day.isToday || unlockInfo.isUnlocked;
              const isAdvance = unlockInfo.isAdvance;

              return (
                <div
                  key={day.dateIso}
                  className={`p-4 rounded-2xl border transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${day.isToday
                    ? 'bg-cyan-50/70 dark:bg-cyan-950/30 border-2 border-cyan-500 shadow-md'
                    : isAdvance
                      ? 'bg-emerald-50/50 dark:bg-emerald-950/25 border-2 border-emerald-400 shadow-sm'
                      : day.isOfficialSimDay
                        ? 'bg-emerald-50/50 dark:bg-emerald-950/25 border-emerald-400/70'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                    }`}
                >
                  {/* Fecha y Materia del Día */}
                  <div className="space-y-1 min-w-[210px]">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase flex items-center gap-1 ${day.isToday
                        ? 'bg-cyan-500 text-slate-950'
                        : isAdvance
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}>
                        {day.isToday ? 'HOY' : isAdvance ? `🔓 ${day.relativeLabel} (DESBLOQUEADO)` : `🔒 ${day.relativeLabel}`}
                      </span>
                      <span className="text-xs font-black text-slate-900 dark:text-white capitalize">
                        {day.dateFormatted}
                      </span>
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
                      <span>Materia Foco: <strong>{day.subjectName} ({day.subjectWeight}%)</strong></span>
                    </div>
                  </div>

                  {/* Lista Explícita de Actividades del Día (1. Retos → 2. Flashcards → 3. Micro → 4. Hito/Tiempo) */}
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2 text-xs">
                    {/* Chip 1: Retos con los Indicadores Visuales */}
                    <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <span className="text-[10px] font-black text-cyan-600 dark:text-cyan-400 uppercase block truncate">
                            💡 1. {day.mashalCount} Retos ({day.mashalCount * 5}m)
                          </span>
                          <strong className="text-slate-900 dark:text-white truncate block text-xs">
                            Materia: {day.subjectName}
                          </strong>
                        </div>
                        {isUnlocked ? (
                          <button
                            type="button"
                            onClick={() => onLaunchMashal(day.assignedChallenge || nextPendingMashal)}
                            className="px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-110 text-slate-950 font-black text-[11px] shrink-0 shadow-sm flex items-center gap-1"
                          >
                            <Play className="w-3 h-3 fill-current" />
                            <span>{day.isToday ? 'Iniciar Retos' : 'Adelantar'}</span>
                          </button>
                        ) : (
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold flex items-center gap-1 shrink-0">
                            <Lock className="w-3 h-3 text-slate-400" />
                            <span>En orden</span>
                          </span>
                        )}
                      </div>

                      {/* Fila de Cápsulas Visuales de los Retos */}
                      <div className="space-y-1 pt-0.5">
                        <div className="flex items-center justify-between text-[9px] font-bold text-slate-500 dark:text-slate-400">
                          <span>{day.isToday ? `${mashalDoneToday} de ${day.mashalCount} completados` : `${day.mashalCount} retos de ${day.subjectName}`}</span>
                          <span className="text-cyan-600 dark:text-cyan-400 font-black">
                            {day.isToday ? `${Math.round((mashalDoneToday / day.mashalCount) * 100)}%` : 'Programado'}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 flex-wrap">
                          {Array.from({ length: day.mashalCount }).map((_, rIdx) => {
                            const isDone = day.isToday ? rIdx < mashalDoneToday : false;
                            const isCurrent = day.isToday ? rIdx === mashalDoneToday : false;
                            const challengeItem = day.assignedChallenges?.[rIdx];
                            return (
                              <span
                                key={rIdx}
                                title={challengeItem ? `Reto #${rIdx + 1}: ${challengeItem.title}` : `Reto #${rIdx + 1}`}
                                className={`w-5 h-5 rounded-md text-[10px] font-black flex items-center justify-center border transition-all ${isDone
                                  ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-xs'
                                  : isCurrent
                                    ? 'bg-cyan-500 text-slate-950 border-cyan-300 ring-2 ring-cyan-400/50 shadow-sm animate-pulse'
                                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                                  }`}
                              >
                                {isDone ? '✓' : rIdx + 1}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Chip 2: Flashcards de Fijación (Puente antes del Micro-Simulacro) */}
                    <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-violet-200/80 dark:border-violet-800/60 space-y-2 flex flex-col justify-between">
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <span className="text-[10px] font-black text-violet-600 dark:text-violet-400 uppercase block truncate">
                            🃏 2. Flashcards 15s (5m)
                          </span>
                          <strong className="text-slate-900 dark:text-white truncate block text-xs">
                            {day.mashalCount} tarjetas • {day.subjectName}
                          </strong>
                        </div>
                        {isUnlocked ? (
                          <button
                            type="button"
                            onClick={() =>
                              setFormulaModalState({
                                isOpen: true,
                                tab: 'FLASHCARDS_5S',
                                scope: 'TODAY'
                              })
                            }
                            className="px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-violet-500 to-indigo-500 hover:brightness-110 text-white font-black text-[11px] shrink-0 shadow-sm flex items-center gap-1"
                          >
                            <Sparkles className="w-3 h-3" />
                            <span>{day.isToday ? (flashcardsDoneToday ? 'Repasar' : 'Iniciar') : 'Adelantar'}</span>
                          </button>
                        ) : (
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold flex items-center gap-1 shrink-0">
                            <Lock className="w-3 h-3 text-slate-400" />
                            <span>En orden</span>
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-1 pt-0.5">
                        <CheckCircle2 className={`w-3 h-3 shrink-0 ${day.isToday && flashcardsDoneToday ? 'text-emerald-500' : 'text-violet-500'}`} />
                        <span className="truncate">
                          {day.isToday && flashcardsDoneToday ? 'Completadas hoy' : 'Fija fórmulas antes del Micro'}
                        </span>
                      </div>
                    </div>

                    {/* Chip 2: Micro-Simulacro 100% de la Materia del Día */}
                    <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <span className="text-[10px] font-black text-amber-600 dark:text-amber-400 uppercase block truncate">
                            ⚡ Micro-Simulacro de {day.subjectName}
                          </span>
                          <strong className="text-slate-900 dark:text-white truncate block text-xs">
                            {day.microSprintQuestions} preguntas de {day.subjectName}
                          </strong>
                        </div>
                        {isUnlocked ? (
                          <button
                            type="button"
                            onClick={() => onLaunchMicroSprint(day.subjectId)}
                            className="px-2.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-[11px] shrink-0 shadow-sm flex items-center gap-1"
                          >
                            <Zap className="w-3 h-3 fill-current" />
                            <span>{day.isToday ? 'Iniciar Micro' : 'Adelantar'}</span>
                          </button>
                        ) : (
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold flex items-center gap-1 shrink-0">
                            <Lock className="w-3 h-3 text-slate-400" />
                            <span>En orden</span>
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-1 pt-0.5">
                        <CheckCircle2 className="w-3 h-3 text-amber-500 shrink-0" />
                        <span className="truncate">100% {day.subjectName} • Prueba los tips</span>
                      </div>
                    </div>

                    {/* Chip 3: Revancha, Simulador Oficial o Dedicación Real */}
                    {day.isOfficialSimDay ? (
                      <div className="p-2.5 rounded-xl bg-emerald-100/80 dark:bg-emerald-950/60 border border-emerald-400 dark:border-emerald-700 flex items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-black text-emerald-800 dark:text-emerald-300 uppercase block">
                            📝 Hito Oficial
                          </span>
                          <strong className="text-emerald-950 dark:text-emerald-200">
                            Simulador Completo ({career.typicalExamDurationMinutes}m)
                          </strong>
                        </div>
                        <button
                          type="button"
                          onClick={onLaunchOfficialSim}
                          className="px-2.5 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-black text-[11px] shrink-0"
                        >
                          Rendir
                        </button>
                      </div>
                    ) : day.isRevanchaDay ? (
                      <div className="p-2.5 rounded-xl bg-rose-100/80 dark:bg-rose-950/50 border border-rose-300 dark:border-rose-700 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <span className="text-[10px] font-black text-rose-800 dark:text-rose-300 uppercase block truncate">
                            ⚔️ Simulacro de Revancha
                          </span>
                          <strong className="text-rose-950 dark:text-rose-200 block text-xs capitalize truncate">
                            {day.dateFormatted}
                          </strong>
                          <span className="text-[10px] text-rose-700 dark:text-rose-300 block">
                            Trampas ({timeBreakdown.revanchaMinutes || 10}m) • Previo al Oficial
                          </span>
                        </div>
                        {onLaunchRevanchaSim && (
                          <button
                            type="button"
                            onClick={onLaunchRevanchaSim}
                            className="px-2.5 py-1.5 rounded-lg bg-rose-500 text-white font-black text-[11px] shrink-0 flex items-center gap-1"
                          >
                            <Swords className="w-3 h-3" />
                            <span>Ir</span>
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-center gap-1">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-cyan-500" />
                            <span>Dedicación:</span>
                          </span>
                          <strong className="text-slate-900 dark:text-white">{exactDailyMinutes} min</strong>
                        </div>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400">
                          🃏 5m Flashcards • 💡 {day.mashalCount * 5}m Retos • ⚡ {microMinutes}m Micro
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 3. SUB-VISTA 2: HISTORIAL DE CUMPLIMIENTO (PLAN VS. DE HECHO)         */}
      {/* ===================================================================== */}
      {activeSubView === 'HISTORIAL_PLAN_HECHO' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Próximos Retos Mashal con Fecha Plan vs Hecho */}
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg space-y-3">
            <h4 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-500" />
              <span>Estado de Retos de Entrenamiento (Plan vs. Hecho)</span>
            </h4>
            <div className="space-y-2">
              {orderedChallenges.map((item) => {
                const isDone = item.challenge.status === 'COMPLETADO';
                const planStr = new Date(`${item.plannedDateIso}T12:00:00`).toLocaleDateString('es-BO', {
                  day: 'numeric',
                  month: 'short'
                });
                const doneStr = item.completedAtIso
                  ? new Date(item.completedAtIso).toLocaleDateString('es-BO', { day: 'numeric', month: 'short' })
                  : null;
                return (
                  <div
                    key={item.challenge.id}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <strong className="text-slate-900 dark:text-white block truncate">
                        {item.challenge.title}
                      </strong>
                      <div className="flex items-center gap-2 text-[11px] mt-0.5">
                        <span className="text-cyan-600 dark:text-cyan-400 font-bold">📅 Plan: {planStr}</span>
                        {doneStr ? (
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-0.5">
                            <CheckCircle2 className="w-3 h-3" /> Hecho: {doneStr}
                          </span>
                        ) : (
                          <span className="text-slate-400">⏳ Pendiente</span>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onLaunchMashal(item.challenge)}
                      className="px-3 py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500 hover:text-slate-950 text-cyan-700 dark:text-cyan-300 font-black shrink-0 transition-colors"
                    >
                      {isDone ? 'Repasar' : 'Iniciar'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Micro-Simulacros por Materia con Fecha Plan vs Hecho */}
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg space-y-3">
            <h4 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500" />
              <span>Estado de Micro-Simulacros por Materia (Plan vs. Hecho)</span>
            </h4>
            <div className="space-y-2">
              {orderedMicroSprints.map((item) => {
                const planStr = new Date(`${item.plannedDateIso}T12:00:00`).toLocaleDateString('es-BO', {
                  day: 'numeric',
                  month: 'short'
                });
                const doneStr = item.lastCompletedAtIso
                  ? new Date(item.lastCompletedAtIso).toLocaleDateString('es-BO', { day: 'numeric', month: 'short' })
                  : null;
                return (
                  <div
                    key={item.subjectId}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <strong className="text-slate-900 dark:text-white block truncate">
                        {item.subjectName} ({item.weightPercentage}% peso)
                      </strong>
                      <div className="flex items-center gap-2 text-[11px] mt-0.5">
                        <span className="text-cyan-600 dark:text-cyan-400 font-bold">📅 Plan: {planStr}</span>
                        {doneStr ? (
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                            ✅ Hecho: {doneStr} ({item.lastCorrect}/{item.lastTotal})
                          </span>
                        ) : (
                          <span className="text-slate-400">⏳ Pendiente</span>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onLaunchMicroSprint(item.subjectId)}
                      className="px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-400 hover:text-slate-950 text-amber-700 dark:text-amber-300 font-black shrink-0 transition-colors"
                    >
                      {doneStr ? 'Repetir' : 'Iniciar'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Modal de Cuaderno Inteligente de Trampas */}
      <TrapNotebookModal
        isOpen={isTrapNotebookOpen}
        onClose={() => setIsTrapNotebookOpen(false)}
        defaultSubjectCode={career.subjectWeights[0]?.subjectId}
      />

      {/* Modal de Mi Formulario Vivo & Flashcards 5s */}
      <FormulaAndFlashcardModal
        isOpen={formulaModalState.isOpen}
        onClose={() => {
          if (formulaModalState.tab === 'FLASHCARDS_5S' && onFlashcardsCompleted) {
            onFlashcardsCompleted(Math.max(todayChallenges.length, studyPlan.dailyFlashcardGoal || mashalGoal));
          }
          setFormulaModalState(prev => ({ ...prev, isOpen: false }));
        }}
        career={career}
        todayChallengeIds={todayChallengeIds}
        initialTab={formulaModalState.tab}
        initialScope={formulaModalState.scope}
        initialSubjectFilter={dailyPlanSummary.prioritySubjectName}
      />
    </div>
  );
};
