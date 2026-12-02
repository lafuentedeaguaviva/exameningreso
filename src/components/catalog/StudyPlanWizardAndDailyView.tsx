import React, { useState, useEffect } from 'react';
import { CareerAdmissionTarget, BolivianInstitution } from '../../types/admissions';
import { StudentStudyPlan, calculateDaysAndWeeks } from '../../types/settings';
import { GapDiagnosticService, CareerGapDiagnosticRecord } from '../../domain/services/gapDiagnosticService';
import { QuestionBankService } from '../../domain/services/questionBankService';
import { DailyStudyPlanSummary, StudyPlanOrchestrator } from '../../domain/services/studyPlanOrchestrator';
import { StudyChallenge } from '../../types/challenges';
import { StudyPlanCalendar } from './StudyPlanCalendar';
import {
  Sparkles,
  Play,
  ArrowRight,
  ArrowLeft,
  CalendarDays,
  FileDown,
  Save,
  CheckCircle2,
  TrendingUp,
  RotateCcw,
  Lock
} from 'lucide-react';

interface StudyPlanWizardAndDailyViewProps {
  readonly career: CareerAdmissionTarget;
  readonly institution: BolivianInstitution;
  readonly studyPlan: StudentStudyPlan;
  readonly gapRecord: CareerGapDiagnosticRecord | null;
  readonly dailyPlanSummary: DailyStudyPlanSummary;
  readonly nextPendingMashal: StudyChallenge | undefined;
  readonly planSavedNotice: boolean;
  readonly justFinishedDiagnostic: boolean;
  readonly onClearJustFinishedDiagnostic: () => void;
  readonly onLaunchInitialDiagnostic: () => void;
  readonly onUpdateDraftPlan: (updated: StudentStudyPlan) => void;
  readonly onSavePlanToDb: (updated: StudentStudyPlan) => void;
  readonly onToggleStudyDay: (day: string) => void;
  readonly onDownloadPdf: () => void;
  readonly onLaunchMashal: (challenge?: StudyChallenge) => void;
  readonly onLaunchMicroSprint: (subjectId: string) => void;
  readonly onLaunchOfficialSim: () => void;
  readonly onLaunchRevanchaSim?: () => void;
  readonly onGoToActivitiesTab?: () => void;
}

export const StudyPlanWizardAndDailyView: React.FC<StudyPlanWizardAndDailyViewProps> = ({
  career,
  institution,
  studyPlan,
  gapRecord,
  dailyPlanSummary,
  planSavedNotice,
  justFinishedDiagnostic,
  onClearJustFinishedDiagnostic,
  onLaunchInitialDiagnostic,
  onUpdateDraftPlan,
  onSavePlanToDb,
  onToggleStudyDay,
  onDownloadPdf,
  onLaunchOfficialSim,
  onLaunchRevanchaSim,
  onGoToActivitiesTab
}) => {
  const hasDiagnostic = Boolean(gapRecord && gapRecord.hasTakenDiagnostic);
  const [wizardStep, setWizardStep] = useState<1 | 2 | 3 | 4 | 5 | 6>(() =>
    studyPlan.isPlanConfirmed ? 5 : 1
  );
  const [acceptedCheckbox, setAcceptedCheckbox] = useState<boolean>(Boolean(studyPlan.acceptedCommitment));
  const [hasDownloadedPdfOnce, setHasDownloadedPdfOnce] = useState<boolean>(false);

  // Cuando termina recién el diagnóstico obligatorio, abrir el asistente en el Paso 1 (Resultados por materia)
  useEffect(() => {
    if (justFinishedDiagnostic && hasDiagnostic) {
      setWizardStep(1);
      onClearJustFinishedDiagnostic();
    }
  }, [justFinishedDiagnostic, hasDiagnostic, onClearJustFinishedDiagnostic]);

  // Sincronizar cuando cambia de carrera
  useEffect(() => {
    setAcceptedCheckbox(Boolean(studyPlan.acceptedCommitment));
    setWizardStep(studyPlan.isPlanConfirmed ? 5 : 1);
  }, [career.id]);

  const diagBreakdown = QuestionBankService.getDiagnosticBreakdown(career);
  const totalQuestionsInDiagnostic = diagBreakdown.totalDiagnosticQuestions;

  // ===========================================================================
  // FASE 0: CANDADO OBLIGATORIO — EXAMEN DIAGNÓSTICO DE ENTRADA ("SÍ O SÍ")
  // ===========================================================================
  if (!hasDiagnostic || !gapRecord) {
    return (
      <div className="relative overflow-hidden w-full max-w-3xl mx-auto p-5 sm:p-8 rounded-3xl selah-card text-center space-y-5 animate-fadeIn">
        {/* Luz ambiental superior */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-40 bg-gradient-to-r from-cyan-400/20 via-amber-400/20 to-teal-400/20 blur-3xl pointer-events-none" />

        <div className="relative w-14 h-14 sm:w-16 sm:h-16 mx-auto rounded-3xl bg-gradient-to-tr from-amber-400 to-orange-400 flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/25">
          <Sparkles className="w-7 h-7 sm:w-8 sm:h-8" />
        </div>

        <div className="relative space-y-2 max-w-xl mx-auto">
          <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-[11px] font-black uppercase tracking-wider inline-block">
            Paso 1 • Diagnóstico Oficial (20%)
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-tight">
            Descubre tu nivel actual en {career.careerName}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Con este breve diagnóstico calibrado a <strong>{institution.acronym}</strong> armaremos tu plan diario, tus retos y tu brecha exacta por materia.
          </p>
        </div>

        {/* 3 Métricas Rápidas */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3 max-w-lg mx-auto">
          <div className="p-2.5 sm:p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800">
            <strong className="text-base sm:text-lg font-black text-slate-900 dark:text-white block">
              {totalQuestionsInDiagnostic}
            </strong>
            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase">
              Preguntas
            </span>
          </div>
          <div className="p-2.5 sm:p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800">
            <strong className="text-base sm:text-lg font-black text-cyan-600 dark:text-cyan-400 block">
              {diagBreakdown.diagnosticDurationMinutes} min
            </strong>
            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase">
              Duración
            </span>
          </div>
          <div className="p-2.5 sm:p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800">
            <strong className="text-base sm:text-lg font-black text-amber-600 dark:text-amber-400 block">
              {diagBreakdown.subjects.length}
            </strong>
            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase">
              Materias
            </span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50/90 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 text-left text-xs space-y-2.5">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
            Distribución Oficial por Materia:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {diagBreakdown.subjects.map((sub) => (
              <div
                key={sub.subjectId}
                className="px-3 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-800 dark:text-slate-200 truncate">
                    {sub.subjectName}
                  </span>
                  <span className="text-[11px] font-black text-cyan-600 dark:text-cyan-400 shrink-0">
                    {sub.weightPercentage}% • {sub.diagnosticQuestionCount} preg.
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-teal-400"
                    style={{ width: `${Math.min(100, sub.weightPercentage)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onLaunchInitialDiagnostic}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 hover:brightness-105 text-slate-950 font-black text-sm flex items-center justify-center gap-2 selah-glow-btn transition-all active:scale-[0.99]"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>Iniciar Diagnóstico Ahora ({totalQuestionsInDiagnostic} preg. • {diagBreakdown.diagnosticDurationMinutes} min)</span>
        </button>
      </div>
    );
  }

  // ===========================================================================
  // FASE 1: MI PLAN DE ESTUDIO EN 6 PASOS LIMPIOS (SIN DUPLICAR ACTIVIDADES DIARIAS)
  // ===========================================================================
  const rec = dailyPlanSummary.recommendation;
  const pointsToGoal = Math.max(0, Number((studyPlan.targetScore - gapRecord.currentScore).toFixed(1)));
  const marginAboveMin = Number((studyPlan.targetScore - career.historicalCutoffScore).toFixed(1));
  const attemptsUsed = GapDiagnosticService.getAttemptsUsed(gapRecord);
  const canRetakeDiagnostic = GapDiagnosticService.canRetakeDiagnostic(gapRecord);
  const attemptsLeft = Math.max(0, GapDiagnosticService.MAX_DIAGNOSTIC_ATTEMPTS - attemptsUsed);

  const WIZARD_STEPS: ReadonlyArray<{ readonly step: 1 | 2 | 3 | 4 | 5 | 6; readonly label: string }> = [
    { step: 1, label: '1. Diagnóstico' },
    { step: 2, label: '2. Fecha y Días' },
    { step: 3, label: '3. Mi Meta' },
    { step: 4, label: '4. Rutina' },
    { step: 5, label: '5. Calendario' },
    { step: 6, label: '6. Compromiso' }
  ];

  const activeMashalGoal = Math.max(5, studyPlan.dailyMashalGoal || 5);
  const activeQuestionGoal = [5, 10, 15, 20].includes(studyPlan.dailyQuestionGoal)
    ? studyPlan.dailyQuestionGoal
    : 15;
  const exactDailyMinutes = StudyPlanOrchestrator.calculateDailyMinutesFromWorkload(
    activeMashalGoal,
    activeQuestionGoal,
    true
  );

  return (
    <div className="w-full max-w-5xl xl:max-w-6xl mx-auto space-y-5 animate-fadeIn">
      {/* Barra Compacta de Referencia Permanente + Acceso Rápido a PDF y Actividades Diarias */}
      <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 flex-1">
          <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Tu Nota Actual</span>
            <strong className="text-base font-black text-slate-900 dark:text-white">
              {gapRecord.currentScore} pts
            </strong>
          </div>
          <div className="p-2.5 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60">
            <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400 uppercase block">Nota Mínima</span>
            <strong className="text-base font-black text-amber-600 dark:text-amber-400">
              ~{career.historicalCutoffScore} pts
            </strong>
          </div>
          <div className="p-2.5 rounded-2xl bg-cyan-50/70 dark:bg-cyan-950/40 border border-cyan-300 dark:border-cyan-700">
            <span className="text-[10px] font-bold text-cyan-700 dark:text-cyan-300 uppercase block">Nota Aspirada</span>
            <strong className="text-base font-black text-cyan-600 dark:text-cyan-300">
              {studyPlan.targetScore} pts
            </strong>
          </div>
          <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Examen ({exactDailyMinutes}m/día)</span>
            <strong className="text-xs sm:text-sm font-black text-slate-900 dark:text-white block truncate">
              {studyPlan.targetExamDate} ({studyPlan.calculatedDaysRemaining}d)
            </strong>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onDownloadPdf}
            className="px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-1.5"
          >
            <FileDown className="w-4 h-4 text-rose-500" />
            <span>Bajar PDF</span>
          </button>
          {onGoToActivitiesTab && (
            <button
              type="button"
              onClick={onGoToActivitiesTab}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-110 text-slate-950 text-xs font-black flex items-center gap-1.5 shadow-sm"
            >
              <span>Ir a Actividades Diarias</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {planSavedNotice && (
        <div className="p-3 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>¡Tu Plan y Compromiso están guardados y sincronizados en la Base de Datos!</span>
        </div>
      )}

      {/* Barra Superior con los 6 Botones de Navegación del Plan Siempre Visibles */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-black text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">
            Paso {wizardStep} de 6 • Configuración y Calendario de Mi Plan
          </span>
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
            {studyPlan.isPlanConfirmed ? '✓ Plan Confirmado (Toca cualquier paso para revisar o ajustar)' : 'Completa los 6 pasos para guardar tu plan'}
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {WIZARD_STEPS.map((item) => {
            const isCurrent = item.step === wizardStep;
            const isPassed = item.step < wizardStep || studyPlan.isPlanConfirmed;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setWizardStep(item.step)}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all text-center whitespace-nowrap ${isCurrent
                  ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 border-cyan-400 font-black shadow-sm'
                  : isPassed
                    ? 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/40 hover:bg-cyan-500/25'
                    : 'bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-slate-400'
                  }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* PASO 1: RESULTADOS DEL DIAGNÓSTICO Y BRECHA REAL POR MATERIA        */}
      {/* ------------------------------------------------------------------- */}
      {wizardStep === 1 && (
        <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-5">
          <div className="space-y-1">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-black uppercase">
              1. Diagnóstico Completado
            </span>
            <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
              Tus Resultados por Materia y Brecha Real
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Este es tu punto de partida real antes de elegir tu fecha y meta de nota.
            </p>
          </div>

          {/* Resumen General en 3 Cajas Simples */}
          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] font-bold text-slate-400 uppercase block">Tu Nota Hoy</span>
              <strong className="text-lg sm:text-xl font-black text-cyan-600 dark:text-cyan-400">
                {gapRecord.currentScore} pts
              </strong>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] font-bold text-slate-400 uppercase block">Nota Mínima</span>
              <strong className="text-lg sm:text-xl font-black text-amber-600 dark:text-amber-400">
                ~{career.historicalCutoffScore} pts
              </strong>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] font-bold text-slate-400 uppercase block">Brecha Real</span>
              <strong className={`text-lg sm:text-xl font-black ${gapRecord.realGap >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                }`}>
                {gapRecord.realGap > 0 ? `+${gapRecord.realGap}` : gapRecord.realGap} pts
              </strong>
            </div>
          </div>

          {/* Lista Simple de Resultados por Materia */}
          <div className="space-y-2.5">
            <span className="text-xs font-black text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-cyan-500" />
              <span>Desglose por Materia Evaluada:</span>
            </span>

            <div className="space-y-2">
              {gapRecord.subjectBreakdown.map((sub) => {
                const isCritical = sub.masteryLevel === 'CRITICO';
                const isDominated = sub.masteryLevel === 'DOMINADO';
                const pct = sub.maxScore > 0 ? Math.min(100, Math.round((sub.scoreObtained / sub.maxScore) * 100)) : 0;

                return (
                  <div
                    key={sub.subjectId}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {sub.subjectName} ({sub.weightPercentage}%)
                      </span>
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded-full shrink-0 ${isCritical
                        ? 'bg-rose-100 dark:bg-rose-900/70 text-rose-800 dark:text-rose-300'
                        : isDominated
                          ? 'bg-emerald-100 dark:bg-emerald-900/70 text-emerald-800 dark:text-emerald-300'
                          : 'bg-amber-100 dark:bg-amber-900/70 text-amber-800 dark:text-amber-300'
                        }`}>
                        {sub.correctQuestions}/{sub.totalQuestions} aciertos • {sub.scoreObtained}/{sub.maxScore} pts
                      </span>
                    </div>

                    <div className="w-full bg-slate-200 dark:bg-slate-900 h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${isCritical ? 'bg-rose-500' : isDominated ? 'bg-emerald-500' : 'bg-amber-400'
                          }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Control de Reintento del Examen Diagnóstico (Máximo 3 Veces con Otras Preguntas) */}
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5 text-xs">
              <span className="font-black text-slate-800 dark:text-slate-200 block">
                Intentos de Diagnóstico: {attemptsUsed} de {GapDiagnosticService.MAX_DIAGNOSTIC_ATTEMPTS} realizados
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                {canRetakeDiagnostic
                  ? `Puedes volver a dar el diagnóstico con otras preguntas (${attemptsLeft} intento(s) disponible(s)).`
                  : 'Ya utilizaste los 3 intentos máximos permitidos. Ya no es posible volver a dar el examen diagnóstico.'}
              </span>
            </div>

            {canRetakeDiagnostic ? (
              <button
                type="button"
                onClick={onLaunchInitialDiagnostic}
                className="px-3.5 py-2 rounded-xl bg-amber-100 dark:bg-amber-950/70 hover:bg-amber-400 hover:text-slate-950 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700 text-xs font-black flex items-center gap-1.5 shrink-0 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Volver a dar Diagnóstico (Intento {attemptsUsed + 1}/3)</span>
              </button>
            ) : (
              <span className="px-3 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs font-bold flex items-center gap-1.5 shrink-0">
                <Lock className="w-3.5 h-3.5" />
                <span>Máximo 3/3 alcanzado</span>
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => setWizardStep(2)}
            className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-110 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
          >
            <span>Continuar: Fecha de Examen y Días</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* PASO 2: FECHA OFICIAL DEL EXAMEN Y DÍAS ACTIVOS (SHABAT OPCIONAL)   */}
      {/* ------------------------------------------------------------------- */}
      {wizardStep === 2 && (
        <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-5">
          <div className="space-y-1">
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 text-[10px] font-black uppercase">
              2. Calendario de Postulación
            </span>
            <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
              ¿Quieres mantener la fecha oficial del examen o cambiarla?
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Cargamos la fecha estimada para {institution.acronym}. Si tu convocatoria tiene otra fecha, ajústala aquí.
            </p>
          </div>

          {/* Input Fecha Oficial */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <CalendarDays className="w-4 h-4 text-cyan-500" />
                <span>Fecha de tu Examen:</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-black text-xs">
                ⏱ Faltan {studyPlan.calculatedDaysRemaining} días ({studyPlan.calculatedWeeksRemaining} sem)
              </span>
            </div>
            <input
              type="date"
              value={studyPlan.targetExamDate}
              onChange={(e) => {
                const newDate = e.target.value;
                const { daysRemaining, weeksRemaining } = calculateDaysAndWeeks(newDate);
                onUpdateDraftPlan({
                  ...studyPlan,
                  targetExamDate: newDate,
                  calculatedDaysRemaining: daysRemaining,
                  calculatedWeeksRemaining: weeksRemaining,
                  weeksRemaining: Math.round(weeksRemaining)
                });
              }}
              className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white font-black focus:outline-none focus:border-cyan-500"
            />
          </div>

          {/* Selección de Días Activos */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-800 dark:text-slate-200">
                Marca los días que estudiarás ({studyPlan.activeDays.length} días/sem):
              </span>
              <span className="text-[11px] text-indigo-600 dark:text-indigo-400 font-bold">
                {studyPlan.activeDays.includes('Sab') ? 'Sábado activo' : '🕊️ Guardamos Shabat'}
              </span>
            </div>

            <div className="grid grid-cols-7 gap-1.5">
              {['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab', 'Dom'].map((d) => {
                const isSelected = studyPlan.activeDays.includes(d);
                const isSabbath = d === 'Sab';
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => onToggleStudyDay(d)}
                    className={`py-3 rounded-xl text-xs font-bold border transition-all ${isSelected
                      ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-black shadow-sm'
                      : isSabbath
                        ? 'bg-indigo-50/70 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800 text-indigo-500 dark:text-indigo-300'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-400'
                      }`}
                  >
                    <span className="block">{d}</span>
                    {isSabbath && <span className="text-[8px] block opacity-85">Shabat</span>}
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-slate-400">
              El sábado (Shabat) viene libre por defecto, pero puedes tocarlo si deseas estudiar ese día.
            </p>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setWizardStep(1)}
              className="px-4 py-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Atrás</span>
            </button>
            <button
              type="button"
              onClick={() => setWizardStep(3)}
              className="flex-1 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-110 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
            >
              <span>Continuar: Nota Mínima y Tu Meta</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* PASO 3: NOTA MÍNIMA FIJA VS. "¿A QUÉ NOTA ASPIRAS?"                 */}
      {/* ------------------------------------------------------------------- */}
      {wizardStep === 3 && (
        <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-5">
          <div className="space-y-1">
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 text-[10px] font-black uppercase">
              3. Meta de Admisión
            </span>
            <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
              ¿A qué nota aspiras llegar en tu examen?
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Guardaremos tu nota aspirada sin perder nunca de vista el puntaje mínimo de referencia oficial.
            </p>
          </div>

          {/* Comparativa Fija: Mínimo Oficial vs. Nota a la que Aspiras */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-700/60 text-center">
              <span className="text-[10px] font-black uppercase text-amber-800 dark:text-amber-300 block">
                Puntaje Mínimo de Referencia
              </span>
              <strong className="text-2xl sm:text-3xl font-black text-amber-600 dark:text-amber-400 block mt-1">
                ~{career.historicalCutoffScore} pts
              </strong>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Valor oficial fijo ({institution.acronym})
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-cyan-50/80 dark:bg-cyan-950/40 border-2 border-cyan-500 text-center">
              <span className="text-[10px] font-black uppercase text-cyan-800 dark:text-cyan-300 block">
                Nota a la que Aspiras
              </span>
              <strong className="text-2xl sm:text-3xl font-black text-cyan-600 dark:text-cyan-300 block mt-1">
                {studyPlan.targetScore} pts
              </strong>
              <span className="text-[11px] text-cyan-700 dark:text-cyan-400 font-bold">
                {marginAboveMin >= 0 ? `+${marginAboveMin} pts sobre el mínimo` : `${marginAboveMin} pts bajo el mínimo`}
              </span>
            </div>
          </div>

          {/* Control Deslizable y Botones Rápidos */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex justify-between text-xs">
              <span className="font-bold text-slate-700 dark:text-slate-300">Ajusta tu nota objetivo:</span>
              <span className="font-black text-cyan-600 dark:text-cyan-400">
                Subir +{pointsToGoal} pts desde tus {gapRecord.currentScore} pts actuales
              </span>
            </div>

            <input
              type="range"
              min="50"
              max="100"
              step="1"
              value={studyPlan.targetScore}
              onChange={(e) => {
                const val = parseInt(e.target.value, 10) || Math.round(career.historicalCutoffScore + 5);
                onUpdateDraftPlan({ ...studyPlan, targetScore: val });
              }}
              className="w-full accent-cyan-500 cursor-pointer h-2"
            />

            <div className="grid grid-cols-3 gap-2 pt-1">
              {[
                {
                  label: `Mínimo +3 (${Math.min(100, Math.round(career.historicalCutoffScore + 3))} pts)`,
                  score: Math.min(100, Math.round(career.historicalCutoffScore + 3))
                },
                {
                  label: `Seguro +8 (${Math.min(100, Math.round(career.historicalCutoffScore + 8))} pts)`,
                  score: Math.min(100, Math.round(career.historicalCutoffScore + 8))
                },
                {
                  label: 'Excelencia (90 pts)',
                  score: 90
                }
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => onUpdateDraftPlan({ ...studyPlan, targetScore: preset.score })}
                  className={`py-2 px-2 rounded-xl text-[11px] font-bold border transition-all ${studyPlan.targetScore === preset.score
                    ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-black'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setWizardStep(2)}
              className="px-4 py-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Atrás</span>
            </button>
            <button
              type="button"
              onClick={() => {
                // Al pasar al paso 4, aplicar automáticamente la propuesta lógica según los puntos que le faltan
                const autoMinutes = StudyPlanOrchestrator.calculateDailyMinutesFromWorkload(
                  rec.suggestedMashalCountPerDay,
                  rec.suggestedMicroQuestionsPerDay,
                  true
                );
                onUpdateDraftPlan({
                  ...studyPlan,
                  dailyFlashcardGoal: rec.suggestedFlashcardCountPerDay,
                  dailyMashalGoal: rec.suggestedMashalCountPerDay,
                  dailyQuestionGoal: rec.suggestedMicroQuestionsPerDay,
                  officialSimIntervalDays: rec.suggestedOfficialSimIntervalDays,
                  revanchaEnabled: true,
                  dailyStudyMinutes: autoMinutes,
                  dailyStudyHours: Number((autoMinutes / 60).toFixed(1))
                });
                setWizardStep(4);
              }}
              className="flex-1 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-110 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
            >
              <span>Continuar: Ver Propuesta de Rutina</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* PASO 4: PROPUESTA LÓGICA SEGÚN PUNTOS FALTANTES (5 MIN POR ÍTEM)    */}
      {/* ------------------------------------------------------------------- */}
      {wizardStep === 4 && (
        <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="space-y-1">
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 text-[10px] font-black uppercase">
                4. Propuesta Calculada según tus Puntos Faltantes (+{rec.pointsToRecover} pts)
              </span>
              <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                Tu Rutina Propuesta para Alcanzar {studyPlan.targetScore} pts
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Te faltan <strong>{rec.pointsToRecover} pts</strong> en <strong>{rec.usefulSessionsRemaining} sesiones útiles</strong> ({studyPlan.calculatedDaysRemaining} días). Tiempos reales: <strong>5 min Flashcards</strong> + <strong>5 min/reto</strong> + <strong>1.5 min/pregunta</strong>:
              </p>
            </div>

            {(studyPlan.dailyMashalGoal !== rec.suggestedMashalCountPerDay ||
              studyPlan.dailyQuestionGoal !== rec.suggestedMicroQuestionsPerDay ||
              studyPlan.officialSimIntervalDays !== rec.suggestedOfficialSimIntervalDays) && (
                <button
                  type="button"
                  onClick={() => {
                    const autoMinutes = StudyPlanOrchestrator.calculateDailyMinutesFromWorkload(
                      rec.suggestedMashalCountPerDay,
                      rec.suggestedMicroQuestionsPerDay,
                      true
                    );
                    onUpdateDraftPlan({
                      ...studyPlan,
                      dailyFlashcardGoal: rec.suggestedFlashcardCountPerDay,
                      dailyMashalGoal: rec.suggestedMashalCountPerDay,
                      dailyQuestionGoal: rec.suggestedMicroQuestionsPerDay,
                      officialSimIntervalDays: rec.suggestedOfficialSimIntervalDays,
                      revanchaEnabled: true,
                      dailyStudyMinutes: autoMinutes,
                      dailyStudyHours: Number((autoMinutes / 60).toFixed(1))
                    });
                  }}
                  className="px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black shrink-0 shadow-sm"
                >
                  ⚡ Restaurar Sugerido
                </button>
              )}
          </div>

          {/* 1. Retos de Entrenamiento por Día (Problema + Solución + Tip) */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-black text-slate-900 dark:text-white">
                💡 1. Retos de Entrenamiento Diario (5 min c/u):
              </span>
              <span className="text-cyan-600 dark:text-cyan-400 font-black">
                Sugerido por tus puntos: {rec.suggestedMashalCountPerDay} retos ({rec.suggestedMashalCountPerDay * 5} min)
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[5, 6, 8, 10].map((m) => {
                const currentQ = [5, 10, 15, 20].includes(studyPlan.dailyQuestionGoal) ? studyPlan.dailyQuestionGoal : 15;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      const newMinutes = StudyPlanOrchestrator.calculateDailyMinutesFromWorkload(m, currentQ, true);
                      onUpdateDraftPlan({
                        ...studyPlan,
                        dailyFlashcardGoal: m,
                        dailyMashalGoal: m,
                        dailyQuestionGoal: currentQ,
                        dailyStudyMinutes: newMinutes,
                        dailyStudyHours: Number((newMinutes / 60).toFixed(1))
                      });
                    }}
                    className={`py-2.5 rounded-xl text-xs font-bold border transition-all ${Math.max(5, studyPlan.dailyMashalGoal || 5) === m
                      ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-black shadow-sm'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                  >
                    <span className="block">{m} Retos</span>
                    <span className="text-[10px] opacity-80 block font-semibold">{m * 5} min</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Cantidad de Micro-Simulacros / Preguntas por Día (5 min por pregunta) */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-black text-slate-900 dark:text-white">
                ⚡ 2. Micro-Simulacros Diarios por Materia (1.5 min/preg.):
              </span>
              <span className="text-amber-600 dark:text-amber-400 font-black">
                Sugerido: {rec.suggestedMicroSprintsPerDay} Micro ({rec.suggestedMicroQuestionsPerDay} preg. • {Math.ceil(rec.suggestedMicroQuestionsPerDay * 1.5)} min)
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { q: 5, sprints: 1, label: '1 Micro (5 preg.)' },
                { q: 10, sprints: 2, label: '2 Micros (10 preg.)' },
                { q: 15, sprints: 3, label: '3 Micros (15 preg.)' },
                { q: 20, sprints: 4, label: '4 Micros (20 preg.)' }
              ].map((item) => {
                const currentM = Math.max(5, studyPlan.dailyMashalGoal || 5);
                return (
                  <button
                    key={item.q}
                    type="button"
                    onClick={() => {
                      const newMinutes = StudyPlanOrchestrator.calculateDailyMinutesFromWorkload(currentM, item.q, true);
                      onUpdateDraftPlan({
                        ...studyPlan,
                        dailyQuestionGoal: item.q,
                        dailyStudyMinutes: newMinutes,
                        dailyStudyHours: Number((newMinutes / 60).toFixed(1))
                      });
                    }}
                    className={`py-2.5 rounded-xl text-xs font-bold border transition-all ${studyPlan.dailyQuestionGoal === item.q
                      ? 'bg-amber-500 text-slate-950 border-amber-400 font-black shadow-sm'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                  >
                    <span className="block">{item.label}</span>
                    <span className="text-[10px] opacity-80 block font-semibold">{Math.ceil(item.q * 1.5)} min</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Frecuencia del Simulador Oficial Completo (Según tus puntos faltantes) */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-black text-slate-900 dark:text-white">
                📝 3. Simulador Oficial Completo Cada:
              </span>
              <span className="text-emerald-600 dark:text-emerald-400 font-black text-[11px]">
                Sugerido por tus puntos: Cada {rec.suggestedOfficialSimIntervalDays} días (Sin Sábado)
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[5, 7, 10, 14].map((days) => (
                <button
                  key={days}
                  type="button"
                  onClick={() => onUpdateDraftPlan({ ...studyPlan, officialSimIntervalDays: days })}
                  className={`py-2.5 rounded-xl text-xs font-bold border transition-all ${(studyPlan.officialSimIntervalDays || 7) === days
                    ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-black shadow-sm'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                >
                  Cada {days}d
                </button>
              ))}
            </div>
          </div>

          {/* 3.5. Sistema Integrado en tu Plan: Flashcards 5s + Cuaderno de Trampas + Día de Revancha */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-50 via-rose-50/60 to-cyan-50/60 dark:from-slate-950 dark:via-rose-950/20 dark:to-cyan-950/25 border border-amber-300/80 dark:border-amber-500/40 space-y-2.5 text-xs">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="font-black text-slate-900 dark:text-white uppercase tracking-wide">
                🛡️ Blindaje Anti-Olvido Integrado Automáticamente en tu Plan:
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-300 text-[10px] font-black">
                Incluido en tus sesiones
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="p-3 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-amber-200 dark:border-amber-800/60 space-y-1">
                <strong className="text-amber-800 dark:text-amber-300 block">
                  🃏 1. Flashcards 5s + Formulario
                </strong>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                  Cada reto diario desbloquea su fórmula y activa una ráfaga de 40s antes de tu Micro-Simulacro.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-rose-200 dark:border-rose-800/60 space-y-1">
                <strong className="text-rose-700 dark:text-rose-300 block">
                  📓 2. Cuaderno de Trampas Vivo
                </strong>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                  Todo inciso trampa donde caigas en retos o simulacros queda guardado con su regla de descarte.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-emerald-200 dark:border-emerald-800/60 space-y-1">
                <strong className="text-emerald-700 dark:text-emerald-300 block">
                  ⚔️ 3. Revancha 1 Día Antes del Oficial
                </strong>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                  Tu calendario agenda un <strong>Simulacro de Revancha</strong> el día hábil previo a cada Simulador Oficial.
                </p>
              </div>
            </div>
          </div>

          {/* 4. Tiempo Diario Aproximado (5m Flashcards + 5m/reto + 1.5m/pregunta) */}
          {(() => {
            const activeMashal = Math.max(5, studyPlan.dailyMashalGoal || 5);
            const activeQuestions = [5, 10, 15, 20].includes(studyPlan.dailyQuestionGoal)
              ? studyPlan.dailyQuestionGoal
              : 15;
            const breakdown = StudyPlanOrchestrator.calculateDailyTimeBreakdown(
              activeMashal,
              activeQuestions,
              0,
              true
            );
            const totalCalculatedHrs = (breakdown.totalDailyMinutes / 60).toFixed(1);

            return (
              <div className="p-4 rounded-2xl bg-slate-900 text-white border border-cyan-500/40 space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
                  <span className="font-black text-cyan-400 uppercase tracking-wider">
                    ⏱️ 4. Tiempo Diario Calculado Automáticamente
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-black">
                    5m/reto → 5m Flashcards → 1.5m/preg.
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">1. Retos</span>
                    <strong className="text-sm font-black text-cyan-300">
                      {activeMashal} retos × 5 min = {breakdown.mashalMinutes} min
                    </strong>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">2. Flashcards (15s)</span>
                    <strong className="text-sm font-black text-violet-300">
                      Fijación = {breakdown.flashcardsMinutes} min
                    </strong>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">3. Micro-Simulacro</span>
                    <strong className="text-sm font-black text-amber-300">
                      {activeQuestions} preg. × 1.5m = {breakdown.microMinutes} min
                    </strong>
                  </div>
                  <div className="p-3 rounded-xl bg-cyan-950/60 border border-cyan-500/50">
                    <span className="text-cyan-300 block text-[10px] uppercase font-bold">Total Diario</span>
                    <strong className="text-base font-black text-white">
                      {breakdown.totalDailyMinutes} min/día ({totalCalculatedHrs} h)
                    </strong>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Explicación Clara de la Estrategia */}
          <div className="p-4 rounded-2xl bg-cyan-50/70 dark:bg-cyan-950/30 border border-cyan-300 dark:border-cyan-800/70 space-y-1 text-xs">
            <span className="font-black text-cyan-800 dark:text-cyan-300 block">
              🎯 Explicación de tu Estrategia Personalizada:
            </span>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              {rec.urgencyMessage} Priorizaremos <strong>{dailyPlanSummary.prioritySubjectName} ({dailyPlanSummary.prioritySubjectWeight}%)</strong> con analogías Mashal para que entiendas cada tema sin memorizar mecánicamente.
            </p>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setWizardStep(3)}
              className="px-4 py-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Atrás</span>
            </button>
            <button
              type="button"
              onClick={() => setWizardStep(5)}
              className="flex-1 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-110 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
            >
              <span>Continuar: 5. Calendario Visual</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* PASO 5: CALENDARIO VISUAL MENSUAL LIMPIO                            */}
      {/* ------------------------------------------------------------------- */}
      {wizardStep === 5 && (
        <div className="space-y-4">
          <StudyPlanCalendar
            studyPlan={studyPlan}
            career={career}
            gapRecord={gapRecord}
            hideUpcomingStrip={true}
            onSelectExamDate={(newDateIso) => {
              const { daysRemaining, weeksRemaining } = calculateDaysAndWeeks(newDateIso);
              onUpdateDraftPlan({
                ...studyPlan,
                targetExamDate: newDateIso,
                calculatedDaysRemaining: daysRemaining,
                calculatedWeeksRemaining: weeksRemaining,
                weeksRemaining: Math.round(weeksRemaining)
              });
            }}
            onToggleSabbath={() => onToggleStudyDay('Sab')}
            onLaunchOfficialSim={onLaunchOfficialSim}
            onLaunchRevanchaSim={onLaunchRevanchaSim}
          />

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setWizardStep(4)}
              className="px-4 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Atrás: 4. Rutina</span>
            </button>
            <button
              type="button"
              onClick={() => setWizardStep(6)}
              className="flex-1 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-110 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
            >
              <span>Continuar: 6. Compromiso y Guardar</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* PASO 6: COMPROMISO ESCRITO (PDF) + ACEPTO Y GUARDAR                 */}
      {/* ------------------------------------------------------------------- */}
      {wizardStep === 6 && (
        <div className="space-y-5">
          {/* Tarjeta de Compromiso Escrito, Descarga PDF, "Acepto" y Guardar */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border-2 border-cyan-500/50 shadow-xl space-y-5">
            <div className="space-y-1">
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 text-[10px] font-black uppercase">
                6. Paso Final • Compromiso Oficial
              </span>
              <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                Descarga tu Compromiso Escrito, Acepta y Guarda tu Plan
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Tu plan tiene programadas <strong>{rec.usefulSessionsRemaining} sesiones útiles</strong> hasta el <strong>{studyPlan.targetExamDate}</strong> para subir de <strong>{gapRecord.currentScore} pts</strong> a <strong>{studyPlan.targetScore} pts</strong> (Mínimo oficial: ~{career.historicalCutoffScore} pts).
              </p>
            </div>

            {/* Texto de Compromiso Escrito */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                Tu Compromiso Escrito de Estudio:
              </label>
              <textarea
                rows={2}
                value={studyPlan.personalCommitment}
                onChange={(e) => onUpdateDraftPlan({ ...studyPlan, personalCommitment: e.target.value })}
                className="w-full p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 resize-none"
              />
            </div>

            {/* Acción 1: Bajar el Compromiso Escrito en PDF */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <span className="text-xs font-black text-slate-900 dark:text-white block">
                  Paso A: Descarga tu Compromiso Escrito (PDF)
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                  Incluye tus fechas, nota mínima, nota aspirada, estrategia y firma.
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setHasDownloadedPdfOnce(true);
                  onDownloadPdf();
                }}
                className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black flex items-center justify-center gap-2 shrink-0 shadow-md"
              >
                <FileDown className="w-4 h-4" />
                <span>{hasDownloadedPdfOnce ? '✓ PDF Descargado (Volver a bajar)' : '1. Bajar Compromiso en PDF'}</span>
              </button>
            </div>

            {/* Acción 2: Casilla "Acepto en el Sistema" */}
            <label className="p-4 rounded-2xl bg-cyan-50/60 dark:bg-cyan-950/30 border border-cyan-300 dark:border-cyan-800 flex items-start gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={acceptedCheckbox}
                onChange={(e) => setAcceptedCheckbox(e.target.checked)}
                className="mt-0.5 w-5 h-5 accent-cyan-500 rounded cursor-pointer shrink-0"
              />
              <span className="text-xs font-bold text-slate-800 dark:text-slate-100 leading-relaxed">
                <strong>Acepto mi compromiso en el sistema:</strong> Me comprometo a cumplir mis {Math.max(5, studyPlan.dailyMashalGoal || 5)} Retos diarios, mis Micro-Simulacros y mis Simuladores Oficiales cada {studyPlan.officialSimIntervalDays || 7} días para alcanzar mi meta de <strong>{studyPlan.targetScore} puntos</strong>.
              </span>
            </label>

            {/* Botones Finales */}
            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setWizardStep(5)}
                className="px-4 py-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Atrás: 5. Calendario</span>
              </button>

              <button
                type="button"
                disabled={!acceptedCheckbox}
                onClick={() => {
                  const confirmedPlan: StudentStudyPlan = {
                    ...studyPlan,
                    dailyStudyMinutes: exactDailyMinutes,
                    dailyStudyHours: Number((exactDailyMinutes / 60).toFixed(1)),
                    acceptedCommitment: true,
                    isPlanConfirmed: true
                  };
                  onSavePlanToDb(confirmedPlan);
                  if (onGoToActivitiesTab) {
                    onGoToActivitiesTab();
                  }
                }}
                className="flex-1 py-4 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:brightness-110 disabled:opacity-40 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20 transition-all"
              >
                <Save className="w-4 h-4" />
                <span>2. Guardar Mi Plan e Ir a Mis Actividades de Hoy →</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
