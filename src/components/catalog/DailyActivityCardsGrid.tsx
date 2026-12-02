import React, { useState } from 'react';
import { CareerAdmissionTarget } from '../../types/admissions';
import { StudentStudyPlan } from '../../types/settings';
import {
  DailyStudyPlanSummary,
  DailyTimeBreakdown
} from '../../domain/services/studyPlanOrchestrator';
import { StudyChallenge } from '../../types/challenges';
import {
  Sparkles,
  Zap,
  FileCheck2,
  Play,
  ChevronDown,
  ChevronUp,
  Swords,
  CheckCircle2,
  Layers,
  BookOpen,
  CalendarClock
} from 'lucide-react';

interface DailyActivityCardsGridProps {
  readonly career: CareerAdmissionTarget;
  readonly studyPlan: StudentStudyPlan;
  readonly dailyPlanSummary: DailyStudyPlanSummary;
  readonly timeBreakdown: DailyTimeBreakdown;
  readonly mashalGoal: number;
  readonly microQuestionsGoal: number;
  readonly todayChallenges: ReadonlyArray<StudyChallenge>;
  readonly allChallenges: ReadonlyArray<StudyChallenge>;
  readonly nextPendingMashal: StudyChallenge | undefined;
  readonly trapCount: number;
  readonly onOpenFlashcards: () => void;
  readonly onOpenTrapNotebook: () => void;
  readonly onLaunchMashal: (challenge?: StudyChallenge) => void;
  readonly onLaunchMicroSprint: (subjectId: string) => void;
  readonly onLaunchRevanchaSim?: () => void;
  readonly onLaunchOfficialSim: () => void;
}

export const DailyActivityCardsGrid: React.FC<DailyActivityCardsGridProps> = ({
  career,
  studyPlan,
  dailyPlanSummary,
  timeBreakdown,
  mashalGoal,
  microQuestionsGoal,
  todayChallenges,
  allChallenges,
  nextPendingMashal,
  trapCount,
  onOpenFlashcards,
  onOpenTrapNotebook,
  onLaunchMashal,
  onLaunchMicroSprint,
  onLaunchRevanchaSim,
  onLaunchOfficialSim
}) => {
  const [showAllTodayChallenges, setShowAllTodayChallenges] = useState<boolean>(false);

  const progress = dailyPlanSummary.todayProgress;
  const flashcardsDone = progress.completedFlashcardsToday;
  const mashalDoneToday = progress.completedMashalsToday;
  const mashalsCompleted = mashalDoneToday >= mashalGoal;
  const microDoneToday = progress.completedMicroSprintToday;
  const revanchaDoneToday = progress.completedRevanchaToday;
  const officialDoneToday = progress.completedOfficialSimToday;

  const dailyBlocksCompleted =
    (flashcardsDone ? 1 : 0) + (mashalsCompleted ? 1 : 0) + (microDoneToday ? 1 : 0);
  const mashalPct = Math.min(100, Math.round((mashalDoneToday / Math.max(1, mashalGoal)) * 100));
  const shortSubjectName = dailyPlanSummary.prioritySubjectName.split(' ')[0];
  const flashcardCount = Math.max(todayChallenges.length, studyPlan.dailyFlashcardGoal || mashalGoal);

  return (
    <div className="space-y-6">
      {/* ===================================================================== */}
      {/* BLOQUE 1: RUTINA DIARIA OBLIGATORIA (3 ACTIVIDADES INDEPENDIENTES)    */}
      {/* ===================================================================== */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-1 rounded-xl bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 border border-cyan-500/30 text-[11px] font-black uppercase tracking-wider">
              Bloque 1 • Rutina Diaria ({timeBreakdown.totalDailyMinutes} min)
            </span>
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              {timeBreakdown.mashalMinutes}m Retos → {timeBreakdown.flashcardsMinutes}m Flashcards → {timeBreakdown.microMinutes}m Micro-Simulacro
            </span>
          </div>
          <span className="text-xs font-black text-cyan-700 dark:text-cyan-300 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>{dailyBlocksCompleted} / 3 actividades hoy</span>
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* ACTIVIDAD 1: RETOS SOCRÁTICOS (MASHAL) */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-950/90 border border-cyan-200 dark:border-cyan-500/30 flex flex-col justify-between gap-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-cyan-100 dark:bg-cyan-500/20 text-cyan-800 dark:text-cyan-300 text-[10px] font-black uppercase tracking-wide whitespace-nowrap">
                  Actividad 1 • {timeBreakdown.mashalMinutes} min
                </span>
                <span className="text-xs font-black text-cyan-700 dark:text-cyan-300 whitespace-nowrap">
                  {mashalDoneToday}/{mashalGoal} ({mashalPct}%)
                </span>
              </div>

              <div className="space-y-1.5">
                <span className="inline-block px-2 py-0.5 rounded-md bg-cyan-50 dark:bg-cyan-950/60 text-cyan-900 dark:text-cyan-200 font-bold text-[10px] uppercase">
                  Materia Foco: {dailyPlanSummary.prioritySubjectName}
                </span>
                <h3 className="text-base font-black text-slate-900 dark:text-white leading-snug">
                  💡 {mashalGoal} Retos de Entrenamiento
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Aprende 1 concepto y 1 truco de examen en <strong>5 min</strong> por reto.
                </p>
              </div>

              {/* Pastillero limpio con chips cuadrados sin recortar texto */}
              <div className="space-y-2 pt-0.5">
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  <span>Progreso de hoy:</span>
                  <span className="text-cyan-600 dark:text-cyan-400 font-black">
                    {mashalsCompleted ? '¡Completados!' : `Toca Reto #${mashalDoneToday + 1}`}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {Array.from({ length: mashalGoal }).map((_, idx) => {
                    const challengeNum = idx + 1;
                    const isCompleted = challengeNum <= mashalDoneToday;
                    const isCurrent = challengeNum === mashalDoneToday + 1;
                    const isPending = challengeNum > mashalDoneToday + 1;
                    const ch = todayChallenges[idx] || allChallenges[idx % Math.max(1, allChallenges.length)];

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={isPending}
                        onClick={() => ch && onLaunchMashal(ch)}
                        title={
                          ch
                            ? `Reto #${challengeNum}: ${ch.title} (${isCompleted ? 'Completado' : isCurrent ? 'Toca resolver' : 'Bloqueado en orden'})`
                            : `Reto #${challengeNum}`
                        }
                        className={`w-9 h-9 rounded-xl text-xs font-black border flex items-center justify-center transition-all ${
                          isCompleted
                            ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/25 cursor-pointer'
                            : isCurrent
                              ? 'bg-gradient-to-b from-cyan-500 to-teal-400 text-slate-950 border-cyan-300 shadow-md shadow-cyan-500/30 ring-2 ring-cyan-400/50 cursor-pointer'
                              : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-600 opacity-65 cursor-not-allowed'
                        }`}
                      >
                        {isCompleted ? '✓' : isCurrent ? '▶' : challengeNum}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Acordeón dinámico con los temas de hoy */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowAllTodayChallenges(!showAllTodayChallenges)}
                  className="text-[11px] font-bold text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 flex items-center gap-1 transition-colors"
                >
                  {showAllTodayChallenges ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  <span>
                    {showAllTodayChallenges
                      ? `Ocultar temas de los ${mashalGoal} retos`
                      : `Ver temas de los ${mashalGoal} retos de hoy`}
                  </span>
                </button>

                {showAllTodayChallenges && (
                  <div className="mt-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5 max-h-44 overflow-y-auto animate-fadeIn">
                    {todayChallenges.map((tch, tIdx) => {
                      const isDone = tIdx < mashalDoneToday;
                      const isCurr = tIdx === mashalDoneToday;
                      return (
                        <div
                          key={tch.id}
                          className={`p-2 rounded-lg border flex items-center justify-between gap-2 text-xs ${
                            isDone
                              ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800 text-slate-700 dark:text-slate-300'
                              : isCurr
                                ? 'bg-cyan-50 dark:bg-cyan-950/40 border-cyan-400 text-cyan-950 dark:text-cyan-200 font-bold'
                                : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`w-5 h-5 rounded font-black text-[10px] flex items-center justify-center shrink-0 ${
                                isDone
                                  ? 'bg-emerald-500 text-slate-950'
                                  : isCurr
                                    ? 'bg-cyan-500 text-slate-950'
                                    : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                              }`}
                            >
                              {isDone ? '✓' : tIdx + 1}
                            </span>
                            <span className="truncate">{tch.title}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onLaunchMashal(tch)}
                            className={`px-2 py-1 rounded text-[10px] font-black shrink-0 ${
                              isDone
                                ? 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                                : isCurr
                                  ? 'bg-cyan-500 text-slate-950'
                                  : 'bg-slate-100 dark:bg-slate-900 text-slate-400'
                            }`}
                          >
                            {isDone ? 'Repasar' : isCurr ? 'Resolver' : 'Ver'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-teal-400 transition-all"
                  style={{ width: `${mashalPct}%` }}
                />
              </div>
              <button
                type="button"
                onClick={() => onLaunchMashal(nextPendingMashal)}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-110 text-slate-950 text-xs font-black flex items-center justify-center gap-1.5 shadow-md shadow-cyan-500/20 transition-all active:scale-[0.99]"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>
                  {mashalsCompleted
                    ? `¡Meta Lograda! Repasar ${shortSubjectName}`
                    : `Iniciar Reto #${mashalDoneToday + 1} de ${shortSubjectName} (5 min)`}
                </span>
              </button>
            </div>
          </div>

          {/* ACTIVIDAD 2: FLASHCARDS DE FIJACIÓN (PUENTE ANTES DEL MICRO-SIMULACRO) */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-950/90 border border-violet-200 dark:border-violet-500/30 flex flex-col justify-between gap-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-violet-100 dark:bg-violet-500/20 text-violet-800 dark:text-violet-300 text-[10px] font-black uppercase tracking-wide whitespace-nowrap">
                  Actividad 2 • {timeBreakdown.flashcardsMinutes} min
                </span>
                <span className={`text-xs font-black whitespace-nowrap ${flashcardsDone ? 'text-emerald-600 dark:text-emerald-400' : 'text-violet-600 dark:text-violet-400'}`}>
                  {flashcardsDone ? '✓ Repasadas' : '⏳ Pendiente'}
                </span>
              </div>

              <div className="space-y-1.5">
                <span className="inline-block px-2 py-0.5 rounded-md bg-violet-50 dark:bg-violet-950/60 text-violet-800 dark:text-violet-200 font-bold text-[10px] uppercase">
                  Puente de Fijación (15s/tarjeta)
                </span>
                <h3 className="text-base font-black text-slate-900 dark:text-white leading-snug">
                  🃏 {flashcardCount} Flashcards de Fijación
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Fija en memoria las fórmulas y reglas de oro de los retos recién vistos de <strong>{dailyPlanSummary.prioritySubjectName}</strong> antes de entrar al Micro-Simulacro.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-violet-50/70 dark:bg-violet-950/30 border border-violet-200/70 dark:border-violet-800/40 flex items-center justify-between text-xs">
                <span className="text-violet-900 dark:text-violet-200 font-bold flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-violet-500 shrink-0" />
                  <span>Reloj 10s / 15s / libre</span>
                </span>
                <strong className="text-violet-700 dark:text-violet-300 font-black">
                  {progress.flashcardsReviewedToday > 0 ? `${progress.flashcardsReviewedToday}/${flashcardCount}` : `${flashcardCount} tarjetas`}
                </strong>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenFlashcards}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 hover:brightness-110 text-white text-xs font-black flex items-center justify-center gap-1.5 shadow-md shadow-violet-500/20 transition-all active:scale-[0.99]"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{flashcardsDone ? `Repasar Flashcards de Hoy (${timeBreakdown.flashcardsMinutes} min)` : `Iniciar Flashcards (${timeBreakdown.flashcardsMinutes} min)`}</span>
            </button>
          </div>

          {/* ACTIVIDAD 3: MICRO-SIMULACRO DE VELOCIDAD */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-950/90 border border-amber-200 dark:border-amber-500/30 flex flex-col justify-between gap-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 text-[10px] font-black uppercase tracking-wide whitespace-nowrap">
                  Actividad 3 • {timeBreakdown.microMinutes} min
                </span>
                <span className={`text-xs font-black whitespace-nowrap ${microDoneToday ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
                  {microDoneToday ? '✓ Completado' : '⏳ Pendiente'}
                </span>
              </div>

              <div className="space-y-1.5">
                <span className="inline-block px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 font-bold text-[10px] uppercase">
                  Práctica Cronometrada • 1.5 min/preg.
                </span>
                <h3 className="text-base font-black text-slate-900 dark:text-white leading-snug">
                  ⚡ Micro-Simulacro ({microQuestionsGoal} preg.)
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Entrena tu velocidad real respondiendo <strong>{microQuestionsGoal} preguntas aleatorias</strong> de <strong>{dailyPlanSummary.prioritySubjectName}</strong> aplicando los tips de tus {mashalGoal} retos.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/40 text-xs space-y-1">
                <div className="font-bold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span className="truncate">
                    100% {dailyPlanSummary.prioritySubjectName} ({dailyPlanSummary.prioritySubjectWeight}% peso)
                  </span>
                </div>
                <span className="text-[11px] text-slate-600 dark:text-slate-300 block">
                  Preguntas mezcladas desde la Base de Datos para evitar memorización.
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onLaunchMicroSprint(dailyPlanSummary.prioritySubjectId)}
              className="w-full py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black flex items-center justify-center gap-1.5 shadow-md shadow-amber-400/20 transition-all active:scale-[0.99]"
            >
              <Zap className="w-3.5 h-3.5 fill-current" />
              <span>
                {microDoneToday
                  ? `Repetir Micro-Simulacro (${timeBreakdown.microMinutes} min)`
                  : `Iniciar Micro-Simulacro (${timeBreakdown.microMinutes} min)`}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* BLOQUE 2: EVALUACIONES DE CONSOLIDACIÓN (REVANCHA + OFICIAL)          */}
      {/* ===================================================================== */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-1 rounded-xl bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 text-[11px] font-black uppercase tracking-wider">
              Bloque 2 • Evaluaciones de Consolidación
            </span>
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Primero limpia tus trampas en Revancha y luego mide tu nota real en el Oficial
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* ACTIVIDAD 4: SIMULACRO DE REVANCHA */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-950/90 border border-rose-200 dark:border-rose-500/30 flex flex-col justify-between gap-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-rose-100 dark:bg-rose-500/20 text-rose-800 dark:text-rose-300 text-[10px] font-black uppercase tracking-wide whitespace-nowrap">
                  Actividad 4 • {timeBreakdown.revanchaMinutes > 0 ? `${timeBreakdown.revanchaMinutes} min` : 'Sin pendientes'}
                </span>
                <span className={`text-xs font-black whitespace-nowrap ${revanchaDoneToday || trapCount === 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                  {revanchaDoneToday ? '✓ Completada Hoy' : trapCount > 0 ? `${trapCount} trampas activas` : '✓ Cuaderno Limpio'}
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-base font-black text-slate-900 dark:text-white capitalize leading-snug">
                  ⚔️ Simulacro de Revancha — Próximo: {dailyPlanSummary.nextRevanchaDateStr}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {dailyPlanSummary.daysUntilNextRevancha === 0
                    ? `¡Te toca hoy! Paso previo a tu Simulador Oficial del ${dailyPlanSummary.nextOfficialSimDateStr}. `
                    : `Faltan ${dailyPlanSummary.daysUntilNextRevancha} día(s) (previo al Simulador Oficial del ${dailyPlanSummary.nextOfficialSimDateStr}). `}
                  {trapCount > 0
                    ? `Enfrenta tus ${trapCount} trampas registradas (1.5 min/trampa) para no volver a caer.`
                    : 'Aún no tienes trampas acumuladas; cualquier error en retos o simulacros aparecerá aquí.'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {onLaunchRevanchaSim && (
                <button
                  type="button"
                  onClick={onLaunchRevanchaSim}
                  className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 hover:brightness-110 text-white text-xs font-black flex items-center justify-center gap-1.5 shadow-md shadow-rose-500/20 transition-all active:scale-[0.99]"
                >
                  <Swords className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {trapCount > 0
                      ? `Iniciar Revancha (${trapCount} trampas • ${timeBreakdown.revanchaMinutes} min)`
                      : 'Abrir Sala de Revancha'}
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={onOpenTrapNotebook}
                className="py-3 px-3.5 rounded-xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-900/60 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs font-bold flex items-center gap-1.5 shrink-0 transition-colors"
                title="Revisar Cuaderno de Trampas"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Cuaderno</span>
              </button>
            </div>
          </div>

          {/* ACTIVIDAD 5: SIMULADOR OFICIAL COMPLETO */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-950/90 border border-emerald-200 dark:border-emerald-500/30 flex flex-col justify-between gap-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-[10px] font-black uppercase tracking-wide whitespace-nowrap">
                  Actividad 5 • {career.typicalExamDurationMinutes} min
                </span>
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1 whitespace-nowrap">
                  <CalendarClock className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Cada {studyPlan.officialSimIntervalDays || 7} días</span>
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-base font-black text-slate-900 dark:text-white capitalize leading-snug">
                  📝 Simulador Oficial — Próximo: {dailyPlanSummary.nextOfficialSimDateStr}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {officialDoneToday
                    ? '¡Excelente! Ya completaste un Simulador Oficial hoy y tu puntaje real fue actualizado.'
                    : `Faltan ${dailyPlanSummary.daysUntilNextOfficialSim} días para tu evaluación oficial completa. Es el único examen que actualiza tu puntaje real y brecha.`}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onLaunchOfficialSim}
              className="w-full py-3 px-4 rounded-xl bg-emerald-500/15 hover:bg-emerald-500 text-emerald-800 dark:text-emerald-300 hover:text-slate-950 border border-emerald-400/50 text-xs font-black flex items-center justify-center gap-1.5 transition-all shadow-sm active:scale-[0.99]"
            >
              <FileCheck2 className="w-3.5 h-3.5" />
              <span>Adelantar / Abrir Simulador Oficial ({career.typicalExamDurationMinutes} min)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
