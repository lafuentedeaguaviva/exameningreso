import React, { useState, useMemo, useEffect } from 'react';
import { SelectedCareerTarget } from '../../types/admissions';
import { AcademicSearchService } from '../../domain/services/academicSearchService';
import { ChallengeRoadmapEngine } from '../../domain/services/challengeRoadmapEngine';
import { StudyChallenge } from '../../types/challenges';
import { InteractiveChallengeModal } from '../challenges/InteractiveChallengeModal';
import { ExamRunnerView } from '../exam/ExamRunnerView';
import { ExamResultsView } from '../exam/ExamResultsView';
import { RevanchaExamView } from '../exam/RevanchaExamView';
import { QuestionBankService, ExamPackage } from '../../domain/services/questionBankService';
import { GapDiagnosticService, CareerGapDiagnosticRecord } from '../../domain/services/gapDiagnosticService';
import { AdaptiveSprintRunnerModal, SprintCompletionInfo } from '../exam/AdaptiveSprintRunnerModal';
import { CompletedExamSummary } from '../../types/exam';
import { SettingsService } from '../../domain/services/settingsService';
import { StudentStudyPlan } from '../../types/settings';
import { PdfPlanExportService } from '../../domain/services/pdfPlanExportService';
import { StudyPlanOrchestrator } from '../../domain/services/studyPlanOrchestrator';
import { StudyPlanWizardAndDailyView } from './StudyPlanWizardAndDailyView';
import { DailyActivitiesTabView } from './DailyActivitiesTabView';
import { OfficialMaterialModal } from './OfficialMaterialModal';
import { MiAvanceView } from '../progress/MiAvanceView';
import { ProgressHistoryService } from '../../domain/services/progressHistoryService';
import { DayOneTrialBanner } from '../subscription/DayOneTrialBannerAndPaywallModal';
import {
  FreemiumAccessService,
  PaywallTriggerReason
} from '../../domain/services/freemiumAccessService';
import { AuthenticatedUser, PlanCode } from '../../types/auth';
import { TrapNotebookService } from '../../domain/services/trapNotebookService';
import { FormulaAndFlashcardDeckService } from '../../domain/services/formulaAndFlashcardDeckService';
import { WorkspaceTab } from '../layout/Sidebar';
import {
  Play,
  FileCheck2,
  Zap,
  TrendingUp,
  RotateCcw,
  Sparkles,
  School,
  Search,
  MapPin,
  ClipboardList,
  Swords,
  ChevronDown,
  ChevronUp,
  BookMarked,
  LineChart
} from 'lucide-react';
import { ESFM_NATIONAL_DIRECTORY } from '../../data/esfmData';

export type { WorkspaceTab };

interface CareerDetailWorkspaceViewProps {
  readonly careerId: string;
  readonly onBack: () => void;
  readonly savedCareersList: ReadonlyArray<SelectedCareerTarget>;
  readonly activeCareerId: string;
  readonly onToggleSaveCareer: (target: SelectedCareerTarget) => void;
  readonly onSetActiveCareer: (careerId: string) => void;
  readonly onGoToSimulator?: () => void;
  readonly initialTab?: WorkspaceTab;
  readonly onTabChanged?: (tab: WorkspaceTab) => void;
  readonly currentUser?: AuthenticatedUser | null;
  readonly isImpersonating?: boolean;
  readonly onFreeDiagnosticCompleted?: (careerId: string) => void;
  readonly onRequirePaywall?: (
    reason: PaywallTriggerReason,
    score?: number | null,
    cutoff?: number | null
  ) => void;
  readonly onOpenPlansAndQr?: (planCode?: PlanCode) => void;
}

export const CareerDetailWorkspaceView: React.FC<CareerDetailWorkspaceViewProps> = ({
  careerId,
  onGoToSimulator,
  initialTab = 'actividades',
  onTabChanged,
  currentUser = null,
  isImpersonating = false,
  onFreeDiagnosticCompleted,
  onRequirePaywall,
  onOpenPlansAndQr
}) => {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>(initialTab);
  const [examCompletedSummary, setExamCompletedSummary] = useState<CompletedExamSummary | null>(null);
  const [showEsfmDirectory, setShowEsfmDirectory] = useState<boolean>(false);
  const [esfmFilterDept, setEsfmFilterDept] = useState<string>('TODOS');
  const [esfmSearchQuery, setEsfmSearchQuery] = useState<string>('');
  const [isOfficialMaterialOpen, setIsOfficialMaterialOpen] = useState<boolean>(false);

  const switchTab = (next: WorkspaceTab) => {
    if (
      next === 'revancha' &&
      currentUser &&
      !FreemiumAccessService.canAccessRevancha(currentUser, isImpersonating)
    ) {
      onRequirePaywall?.('REVANCHA', gapRecord?.currentScore ?? null, career.historicalCutoffScore);
      return;
    }
    if (
      next === 'simulador' &&
      currentUser &&
      !FreemiumAccessService.canAccessOfficialSimulator(currentUser, isImpersonating)
    ) {
      onRequirePaywall?.(
        'SIMULADOR_OFICIAL',
        gapRecord?.currentScore ?? null,
        career.historicalCutoffScore
      );
      return;
    }
    setActiveTab(next);
    onTabChanged?.(next);
  };

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  // Resolución infalible desde Supabase / Catálogo Unificado (jamás cae en ESFM por error)
  const resolved = useMemo(() => {
    return AcademicSearchService.resolveCareerAndInstitution(careerId);
  }, [careerId]);

  const { institution, career } = resolved;
  const isEsfmCategory =
    institution.category === 'NORMAL_DOCENTE' ||
    career.id.startsWith('esfm') ||
    career.id.startsWith('ua-');

  const filteredEsfmDirectory = useMemo(() => {
    if (!isEsfmCategory) return [];
    return ESFM_NATIONAL_DIRECTORY.filter(item => {
      const matchDept = esfmFilterDept === 'TODOS' || item.departamento === esfmFilterDept;
      const matchQuery =
        !esfmSearchQuery.trim() ||
        item.nombre.toLowerCase().includes(esfmSearchQuery.toLowerCase()) ||
        item.municipioSede.toLowerCase().includes(esfmSearchQuery.toLowerCase()) ||
        item.especialidadesDestacadas.toLowerCase().includes(esfmSearchQuery.toLowerCase());
      return matchDept && matchQuery;
    });
  }, [isEsfmCategory, esfmFilterDept, esfmSearchQuery]);

  const [studyPlan, setStudyPlan] = useState<StudentStudyPlan>(() => {
    return SettingsService.getStudyPlan(career.id, career.careerName, career.historicalCutoffScore);
  });
  const [planSavedNotice, setPlanSavedNotice] = useState<boolean>(false);
  const [cloudSyncFeedback, setCloudSyncFeedback] = useState<{
    readonly type: 'success' | 'error';
    readonly message: string;
  } | null>(null);

  useEffect(() => {
    let active = true;
    setStudyPlan(
      SettingsService.getStudyPlan(career.id, career.careerName, career.historicalCutoffScore)
    );
    // Hidratar diagnóstico, plan y progreso diario desde Supabase si hay conexión activa
    GapDiagnosticService.hydrateDiagnosticFromDb(
      career.id,
      career.careerName,
      career.historicalCutoffScore
    ).then(hydratedDiag => {
      if (active && hydratedDiag) {
        setGapRecord(hydratedDiag);
      }
    });
    SettingsService.hydrateStudyPlanFromDb(
      career.id,
      career.careerName,
      career.historicalCutoffScore
    ).then(hydrated => {
      if (active && hydrated) {
        setStudyPlan(hydrated);
      }
    });
    StudyPlanOrchestrator.hydrateTodayProgressFromDb(career.id).then(hydratedProgress => {
      if (active && hydratedProgress) {
        setRefreshTrigger(prev => prev + 1);
      }
    });
    // Hidratar Retos, Progreso de Retos, Trampas y Flashcards desde Supabase
    Promise.all([
      ChallengeRoadmapEngine.hydrateCompletedChallengesFromDb().then(() =>
        ChallengeRoadmapEngine.fetchRoadmapFromDb(career)
      ),
      TrapNotebookService.hydrateTrapsFromDb(),
      FormulaAndFlashcardDeckService.hydrateDbFlashcards(career)
    ]).then(() => {
      if (active) {
        setRefreshTrigger(prev => prev + 1);
      }
    });
    return () => {
      active = false;
    };
  }, [career.id, career.careerName, career.historicalCutoffScore]);

  const handleSaveStudyPlan = async (updatedPlan: StudentStudyPlan) => {
    setStudyPlan(updatedPlan);
    const result = await SettingsService.saveStudyPlanToCloud(updatedPlan);
    setStudyPlan(result.plan);
    setPlanSavedNotice(true);
    setCloudSyncFeedback(
      result.savedToCloud
        ? { type: 'success', message: 'Plan de estudio guardado en Supabase.' }
        : {
            type: 'error',
            message: `Plan guardado solo en este dispositivo (Supabase: ${result.errorMessage || 'sin conexión'}).`
          }
    );
    setTimeout(() => setPlanSavedNotice(false), 2500);
    setTimeout(() => setCloudSyncFeedback(null), 6000);
  };

  const handleToggleStudyDay = (day: string) => {
    const currentDays = studyPlan.activeDays || [];
    const newDays = currentDays.includes(day)
      ? currentDays.filter(d => d !== day)
      : [...currentDays, day];
    const updated: StudentStudyPlan = {
      ...studyPlan,
      activeDays: newDays,
      daysPerWeek: newDays.length,
      lastUpdatedIso: new Date().toISOString()
    };
    setStudyPlan(updated);
    SettingsService.saveStudyPlan(updated);
  };

  const handleDownloadPlanPdf = () => {
    PdfPlanExportService.generatePlanPdf(studyPlan, career, institution);
    setPlanSavedNotice(true);
    setTimeout(() => setPlanSavedNotice(false), 2500);
  };

  const [gapRecord, setGapRecord] = useState<CareerGapDiagnosticRecord | null>(() => {
    return GapDiagnosticService.getDiagnosticRecord(career.id, career.historicalCutoffScore);
  });
  const [justFinishedDiagnostic, setJustFinishedDiagnostic] = useState<boolean>(false);

  const [activeSprintPackage, setActiveSprintPackage] = useState<ExamPackage | null>(null);
  const [isSprintModalOpen, setIsSprintModalOpen] = useState<boolean>(false);

  const [refreshTrigger, setRefreshTrigger] = useState<number>(0);
  const roadmap = useMemo(() => {
    return ChallengeRoadmapEngine.generateRoadmap(career);
  }, [career, refreshTrigger]);

  const dailyPlanSummary = useMemo(() => {
    return StudyPlanOrchestrator.getDailySummary(studyPlan, career, gapRecord);
  }, [studyPlan, career, gapRecord, refreshTrigger]);

  const nextPendingMashal = useMemo(() => {
    return roadmap.challenges.find(c => c.status !== 'COMPLETADO') || roadmap.challenges[0];
  }, [roadmap]);

  const orderedChallenges = useMemo(() => {
    const completedDates = ChallengeRoadmapEngine.getCompletedChallengeDates();
    return StudyPlanOrchestrator.getOrderedSocraticChallenges(
      roadmap.challenges,
      studyPlan,
      completedDates
    );
  }, [roadmap.challenges, studyPlan, refreshTrigger]);

  const orderedMicroSprints = useMemo(() => {
    return StudyPlanOrchestrator.getOrderedMicroSprints(studyPlan, career, gapRecord);
  }, [studyPlan, career, gapRecord, refreshTrigger]);

  const [activeChallenge, setActiveChallenge] = useState<StudyChallenge | null>(null);

  useEffect(() => {
    const fetched = GapDiagnosticService.getDiagnosticRecord(career.id, career.historicalCutoffScore);
    setGapRecord(prev => fetched || (prev && prev.careerId === career.id ? prev : null));
  }, [career.id, career.historicalCutoffScore, refreshTrigger]);

  const handleLaunchInitialDiagnostic = async () => {
    if (
      currentUser &&
      !FreemiumAccessService.canTakeFreeDiagnostic(currentUser, isImpersonating)
    ) {
      onRequirePaywall?.(
        'SEGUNDO_DIAGNOSTICO',
        gapRecord?.currentScore ?? null,
        career.historicalCutoffScore
      );
      return;
    }
    if (!GapDiagnosticService.canRetakeDiagnostic(gapRecord)) {
      return;
    }
    const nextAttempt = GapDiagnosticService.getAttemptsUsed(gapRecord) + 1;
    const pkg = await QuestionBankService.generateInitialDiagnosticFromDb(career, nextAttempt);
    setActiveSprintPackage(pkg);
    setIsSprintModalOpen(true);
  };

  const handleLaunchMicroSprint = async (subjectId: string) => {
    if (
      currentUser &&
      FreemiumAccessService.isDayOneTrialExpired(currentUser, isImpersonating)
    ) {
      onRequirePaywall?.(
        'DIA_2_PLAN',
        gapRecord?.currentScore ?? null,
        career.historicalCutoffScore
      );
      return;
    }
    const targetQuestions = [5, 10, 15, 20].includes(studyPlan.dailyQuestionGoal)
      ? studyPlan.dailyQuestionGoal
      : 15;
    const pkg = await QuestionBankService.generateReinforcementSprintFromDb(
      career,
      subjectId,
      'INTERMEDIO',
      targetQuestions
    );
    setActiveSprintPackage(pkg);
    setIsSprintModalOpen(true);
  };

  const handleSprintCompleted = (
    updatedRecord: CareerGapDiagnosticRecord,
    sprintInfo?: SprintCompletionInfo
  ) => {
    setGapRecord(updatedRecord);
    const subjectBreakdownMap: Record<string, number> = {};
    for (const sub of updatedRecord.subjectBreakdown) {
      if (sub.totalQuestions > 0) {
        subjectBreakdownMap[sub.subjectName] = Math.round(
          (sub.correctQuestions / sub.totalQuestions) * 100
        );
      } else if (sub.maxScore > 0) {
        subjectBreakdownMap[sub.subjectName] = Math.round((sub.scoreObtained / sub.maxScore) * 100);
      }
    }

    if (activeSprintPackage?.mode === 'DIAGNOSTICO_CORTO') {
      void ProgressHistoryService.recordEntry({
        careerId: career.id,
        institutionId: institution.id,
        activityType: 'DIAGNOSTICO',
        scorePct: updatedRecord.currentScore,
        cutoffScore: career.historicalCutoffScore,
        correctAnswers: sprintInfo?.correctCount ?? 0,
        totalQuestions: sprintInfo?.totalCount ?? activeSprintPackage.questions.length,
        durationSeconds: Math.max(60, (activeSprintPackage.durationMinutes || 15) * 60),
        subjectBreakdown: subjectBreakdownMap
      });
      onFreeDiagnosticCompleted?.(career.id);
      setJustFinishedDiagnostic(true);
      switchTab('plan');
      setRefreshTrigger(prev => prev + 1);
      void GapDiagnosticService.saveDiagnosticToCloud(updatedRecord).then(res => {
        setCloudSyncFeedback(
          res.savedToCloud
            ? { type: 'success', message: 'Diagnóstico guardado en Supabase.' }
            : {
                type: 'error',
                message: `Diagnóstico guardado solo localmente (Supabase: ${res.errorMessage || 'sin conexión'}).`
              }
        );
        setTimeout(() => setCloudSyncFeedback(null), 6000);
      });
    } else if (activeSprintPackage?.mode === 'REFORZAMIENTO') {
      const earnedMin = Math.ceil((sprintInfo?.totalCount || studyPlan.dailyQuestionGoal || 15) * 1.5);
      StudyPlanOrchestrator.recordMicroSprintCompletedToday(
        career.id,
        earnedMin,
        dailyPlanSummary.prioritySubjectName,
        Math.max(5, studyPlan.dailyMashalGoal || 5)
      );
      if (sprintInfo) {
        StudyPlanOrchestrator.recordMicroSprintHistory(
          career.id,
          sprintInfo.subjectId,
          sprintInfo.correctCount,
          sprintInfo.totalCount
        );
      }
      const sprintScorePct =
        sprintInfo && sprintInfo.totalCount > 0
          ? Math.round((sprintInfo.correctCount / sprintInfo.totalCount) * 100)
          : updatedRecord.currentScore;
      void ProgressHistoryService.recordEntry({
        careerId: career.id,
        institutionId: institution.id,
        activityType: 'SPRINT',
        scorePct: sprintScorePct,
        cutoffScore: career.historicalCutoffScore,
        correctAnswers: sprintInfo?.correctCount ?? 0,
        totalQuestions: sprintInfo?.totalCount ?? activeSprintPackage.questions.length,
        durationSeconds: earnedMin * 60,
        subjectBreakdown: subjectBreakdownMap
      });
      setRefreshTrigger(prev => prev + 1);
    }
  };

  const diagBreakdown = QuestionBankService.getDiagnosticBreakdown(career);
  const totalQuestionsInDiagnostic = diagBreakdown.totalDiagnosticQuestions;
  const hasReadyPlan = Boolean(gapRecord?.hasTakenDiagnostic && studyPlan.isPlanConfirmed);
  const trapCount = TrapNotebookService.getAllTraps().length;

  return (
    <div className="space-y-4 max-w-6xl mx-auto pb-12 animate-fadeIn">
      {/* ========================================================================= */}
      {/* 1. TARJETA EJECUTIVA REFINADA DE LA CARRERA ACTIVA                        */}
      {/* ========================================================================= */}
      <div className="relative overflow-hidden px-4 py-3.5 sm:px-5 sm:py-4 rounded-3xl selah-card flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Línea luminosa superior */}
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400" />

        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-cyan-500/15 to-teal-500/15 border border-cyan-500/25 text-cyan-800 dark:text-cyan-300 text-[10px] font-black uppercase tracking-wider">
              {institution.acronym} • {career.branchCityOrMunicipality || institution.headquartersCity}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {career.facultyName}
            </span>
          </div>
          <h1 className="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white truncate mt-1">
            {career.careerName}
          </h1>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5 text-xs shrink-0 flex-wrap">
          <button
            type="button"
            onClick={() => setIsOfficialMaterialOpen(true)}
            className="px-3 py-1.5 rounded-2xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/35 text-cyan-800 dark:text-cyan-200 font-black flex items-center gap-1.5 transition-all active:scale-[0.98]"
            title="Ver libros oficiales y lecturas base con referencia bibliográfica"
          >
            <BookMarked className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
            <span>Material Oficial</span>
          </button>
          <div className="px-3 py-1.5 rounded-2xl bg-amber-500/10 border border-amber-400/30 flex items-center gap-1.5">
            <span className="text-[11px] text-slate-500 dark:text-slate-400">Puntaje Mínimo:</span>
            <strong className="text-amber-700 dark:text-amber-300 font-black">
              ~{career.historicalCutoffScore} pts
            </strong>
          </div>
          <div className="px-3 py-1.5 rounded-2xl bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/70 flex items-center gap-1.5">
            <strong className="text-slate-800 dark:text-slate-200 font-bold">
              {career.typicalExamDurationMinutes} min • {career.subjectWeights.length} materias
            </strong>
          </div>
        </div>
      </div>

      {/* Confirmación / Alerta de Sincronización Real con Supabase */}
      {cloudSyncFeedback && (
        <div
          className={`px-4 py-2.5 rounded-2xl border text-xs font-bold flex items-center justify-between gap-2 animate-fadeIn ${
            cloudSyncFeedback.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-800 dark:text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/40 text-rose-800 dark:text-rose-300'
          }`}
        >
          <span>{cloudSyncFeedback.type === 'success' ? '☁️ ' : '⚠️ '}{cloudSyncFeedback.message}</span>
          <button
            type="button"
            onClick={() => setCloudSyncFeedback(null)}
            className="text-[11px] opacity-70 hover:opacity-100 font-black"
          >
            ✕
          </button>
        </div>
      )}

      {/* Anuncio de Plan de 1 Día Gratis / Acceso QR */}
      {onOpenPlansAndQr && (
        <DayOneTrialBanner
          user={currentUser}
          isImpersonating={isImpersonating}
          onOpenPlansAndQr={onOpenPlansAndQr}
        />
      )}

      {/* ========================================================================= */}
      {/* 2. CONTROL SEGMENTADO UNIFICADO DE 6 PESTAÑAS (ESTILO NATIVO MODERNO)     */}
      {/* ========================================================================= */}
      <div className="p-1.5 rounded-2xl sm:rounded-3xl bg-slate-200/75 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-inner grid grid-cols-6 gap-1 sm:flex sm:items-center sm:gap-1.5 sm:overflow-x-auto text-xs">
        <button
          onClick={() => switchTab('actividades')}
          className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-1.5 sm:px-4 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl font-bold transition-all duration-200 active:scale-[0.98] ${activeTab === 'actividades'
            ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 shadow-md shadow-cyan-500/20 font-black'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-800/60'
            }`}
        >
          <Sparkles className="w-4 h-4 shrink-0" />
          <span className="text-[10px] sm:hidden leading-tight">Hoy</span>
          <span className="hidden sm:inline">1. Actividades de Hoy</span>
          <span
            className={`hidden md:inline text-[10px] px-1.5 py-0.5 rounded-full font-black ${activeTab === 'actividades'
              ? 'bg-slate-950/15 text-slate-950'
              : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
              }`}
          >
            {dailyPlanSummary.todayProgress.completedMashalsToday}/
            {Math.max(5, studyPlan.dailyMashalGoal || 5)}
          </span>
        </button>

        <button
          onClick={() => switchTab('brecha')}
          className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-1.5 sm:px-4 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl font-bold transition-all duration-200 active:scale-[0.98] ${activeTab === 'brecha'
            ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 shadow-md shadow-cyan-500/20 font-black'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-800/60'
            }`}
        >
          <TrendingUp className="w-4 h-4 shrink-0" />
          <span className="text-[10px] sm:hidden leading-tight">Brecha</span>
          <span className="hidden sm:inline">2. Brecha</span>
          {gapRecord?.hasTakenDiagnostic && (
            <span
              className={`hidden md:inline text-[10px] px-1.5 py-0.5 rounded-full font-black ${activeTab === 'brecha'
                ? 'bg-slate-950/15 text-slate-950'
                : gapRecord.realGap >= 0
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                }`}
            >
              {gapRecord.realGap > 0 ? `+${gapRecord.realGap}` : `${gapRecord.realGap}`} pts
            </span>
          )}
        </button>

        <button
          onClick={() => switchTab('revancha')}
          className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-1.5 sm:px-4 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl font-bold transition-all duration-200 active:scale-[0.98] shrink-0 ${activeTab === 'revancha'
            ? 'bg-gradient-to-r from-rose-500 to-orange-400 text-white shadow-md shadow-rose-500/25 font-black'
            : 'text-rose-600 dark:text-rose-400 hover:bg-rose-500/10'
            }`}
        >
          <Swords className="w-4 h-4 shrink-0" />
          <span className="text-[10px] sm:hidden leading-tight">Revancha</span>
          <span className="hidden sm:inline">3. Revancha</span>
          {trapCount > 0 && (
            <span
              className={`hidden md:inline text-[10px] px-1.5 py-0.5 rounded-full font-black ${activeTab === 'revancha'
                ? 'bg-white/25 text-white'
                : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                }`}
            >
              {trapCount}
            </span>
          )}
        </button>

        <button
          onClick={() => {
            if (
              currentUser &&
              !FreemiumAccessService.canAccessOfficialSimulator(currentUser, isImpersonating)
            ) {
              onRequirePaywall?.(
                'SIMULADOR_OFICIAL',
                gapRecord?.currentScore ?? null,
                career.historicalCutoffScore
              );
              return;
            }
            if (onGoToSimulator) {
              onGoToSimulator();
            } else {
              switchTab('simulador');
            }
          }}
          className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-1.5 sm:px-4 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl font-bold transition-all duration-200 active:scale-[0.98] shrink-0 ${activeTab === 'simulador'
            ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 shadow-md shadow-cyan-500/20 font-black'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-800/60'
            }`}
        >
          <FileCheck2 className="w-4 h-4 shrink-0" />
          <span className="text-[10px] sm:hidden leading-tight">Examen</span>
          <span className="hidden sm:inline">4. Simulador</span>
        </button>

        <button
          onClick={() => switchTab('plan')}
          className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-1.5 sm:px-4 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl font-bold transition-all duration-200 active:scale-[0.98] shrink-0 ${activeTab === 'plan'
            ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 shadow-md shadow-cyan-500/20 font-black'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-800/60'
            }`}
        >
          <ClipboardList className="w-4 h-4 shrink-0" />
          <span className="text-[10px] sm:hidden leading-tight">Plan</span>
          <span className="hidden sm:inline">5. Mi Plan & Temario</span>
        </button>

        <button
          onClick={() => switchTab('avance')}
          className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-1.5 sm:px-4 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl font-bold transition-all duration-200 active:scale-[0.98] shrink-0 ${activeTab === 'avance'
            ? 'bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 shadow-md shadow-emerald-500/20 font-black'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-800/60'
            }`}
        >
          <LineChart className="w-4 h-4 shrink-0" />
          <span className="text-[10px] sm:hidden leading-tight">Avance</span>
          <span className="hidden sm:inline">6. Mi Avance</span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* PESTAÑA 1 (PRIMERA): ACTIVIDADES DE HOY (O CONFIGURAR CARRERA NUEVA)      */}
      {/* ========================================================================= */}
      {activeTab === 'actividades' && (
        <>
          {!hasReadyPlan ? (
            /* Si es una carrera recién seleccionada sin Diagnóstico o sin Plan confirmado, guiar directo a su Plan propio */
            <StudyPlanWizardAndDailyView
              career={career}
              institution={institution}
              studyPlan={studyPlan}
              gapRecord={gapRecord}
              dailyPlanSummary={dailyPlanSummary}
              nextPendingMashal={nextPendingMashal}
              planSavedNotice={planSavedNotice}
              justFinishedDiagnostic={justFinishedDiagnostic}
              onClearJustFinishedDiagnostic={() => setJustFinishedDiagnostic(false)}
              onLaunchInitialDiagnostic={handleLaunchInitialDiagnostic}
              onUpdateDraftPlan={updated => setStudyPlan(updated)}
              onSavePlanToDb={updated => handleSaveStudyPlan(updated)}
              onToggleStudyDay={handleToggleStudyDay}
              onDownloadPdf={handleDownloadPlanPdf}
              onLaunchMashal={challenge => {
                if (challenge) setActiveChallenge(challenge);
              }}
              onLaunchMicroSprint={handleLaunchMicroSprint}
              onLaunchOfficialSim={() => {
                if (onGoToSimulator) {
                  onGoToSimulator();
                } else {
                  switchTab('simulador');
                }
              }}
              onLaunchRevanchaSim={() => switchTab('revancha')}
              onGoToActivitiesTab={() => switchTab('actividades')}
            />
          ) : (
            <DailyActivitiesTabView
              career={career}
              studyPlan={studyPlan}
              gapRecord={gapRecord}
              dailyPlanSummary={dailyPlanSummary}
              orderedChallenges={orderedChallenges}
              orderedMicroSprints={orderedMicroSprints}
              nextPendingMashal={nextPendingMashal}
              onLaunchInitialDiagnostic={handleLaunchInitialDiagnostic}
              onLaunchMashal={challenge => {
                if (challenge) setActiveChallenge(challenge);
              }}
              onLaunchMicroSprint={handleLaunchMicroSprint}
              onLaunchOfficialSim={() => {
                if (onGoToSimulator) {
                  onGoToSimulator();
                } else {
                  switchTab('simulador');
                }
              }}
              onLaunchRevanchaSim={() => switchTab('revancha')}
              onToggleSabbath={() => handleToggleStudyDay('Sab')}
              onGoToPlanTab={() => switchTab('plan')}
            />
          )}
        </>
      )}

      {/* ========================================================================= */}
      {/* PESTAÑA 2: BRECHA & AVANCE POR MATERIA                                    */}
      {/* ========================================================================= */}
      {activeTab === 'brecha' && (
        <div className="space-y-5">
          {!gapRecord || !gapRecord.hasTakenDiagnostic ? (
            <div className="p-7 rounded-3xl bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-500/40 shadow-lg text-center space-y-4">
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                Calcula tu Brecha Real para {career.careerName} ({institution.acronym})
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
                Rinde el <strong>20% del Examen Oficial</strong> ({totalQuestionsInDiagnostic} preguntas en{' '}
                {diagBreakdown.diagnosticDurationMinutes} min) alineado a las {career.subjectWeights.length}{' '}
                materias oficiales de esta carrera.
              </p>
              <button
                onClick={handleLaunchInitialDiagnostic}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-black text-sm inline-flex items-center gap-2 shadow-md"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>
                  Iniciar Diagnóstico 20% ({totalQuestionsInDiagnostic} preg. •{' '}
                  {diagBreakdown.diagnosticDurationMinutes} min)
                </span>
              </button>
            </div>
          ) : (
            <div className="space-y-5 animate-fadeIn">
              <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="space-y-1.5">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase inline-block ${gapRecord.realGap >= 0
                      ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                      : 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300'
                      }`}
                  >
                    {gapRecord.realGap >= 0 ? '✓ Sobre el Corte Mínimo' : '⚠️ Brecha por Cerrar'}
                  </span>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white">
                    {gapRecord.realGap >= 0
                      ? `Superas la nota mínima por +${gapRecord.realGap} puntos`
                      : `Te faltan ${Math.abs(gapRecord.realGap)} puntos para la nota mínima`}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Puntaje actual: <strong>{gapRecord.currentScore} pts</strong> vs. Puntaje mínimo de referencia:{' '}
                    <strong>{gapRecord.cutoffScore} pts</strong>.
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <span className="text-[11px] text-slate-400 block">Probabilidad</span>
                    <span className="text-2xl font-black text-cyan-600 dark:text-cyan-400">
                      {gapRecord.admissionProbability}%
                    </span>
                  </div>

                  {GapDiagnosticService.canRetakeDiagnostic(gapRecord) && (
                    <button
                      onClick={handleLaunchInitialDiagnostic}
                      className="px-3.5 py-2 rounded-xl bg-amber-100 dark:bg-amber-950/70 hover:bg-amber-400 hover:text-slate-950 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700 text-xs font-black flex items-center gap-1.5 transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Repetir ({GapDiagnosticService.getAttemptsUsed(gapRecord)}/3)</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {gapRecord.subjectBreakdown.map(sub => {
                  const isCritical = sub.masteryLevel === 'CRITICO';
                  const isDominated = sub.masteryLevel === 'DOMINADO';

                  return (
                    <div
                      key={sub.subjectId}
                      className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-black text-slate-900 dark:text-white truncate">
                          {sub.subjectName} ({sub.weightPercentage}%)
                        </span>
                        <span className="text-xs font-bold text-slate-500">
                          {sub.scoreObtained} / {sub.maxScore} pts
                        </span>
                      </div>

                      <div className="w-full bg-slate-100 dark:bg-slate-950 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${isCritical
                            ? 'bg-rose-500'
                            : isDominated
                              ? 'bg-emerald-500'
                              : 'bg-amber-400'
                            }`}
                          style={{
                            width: `${Math.min(100, (sub.scoreObtained / Math.max(1, sub.maxScore)) * 100)}%`
                          }}
                        />
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[11px] text-slate-400">
                          {sub.correctQuestions}/{sub.totalQuestions} aciertos
                        </span>
                        <button
                          onClick={() => {
                            const pkg = QuestionBankService.generateReinforcementSprint(
                              career,
                              sub.subjectId,
                              'INTERMEDIO'
                            );
                            setActiveSprintPackage(pkg);
                            setIsSprintModalOpen(true);
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 text-cyan-700 dark:text-cyan-300 text-xs font-bold transition-colors"
                        >
                          <Zap className="w-3 h-3" />
                          <span>Reforzar</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* PESTAÑA 3: MI AVANCE (HISTORIAL GRÁFICO POR FECHA EN SUPABASE)            */}
      {/* ========================================================================= */}
      {activeTab === 'avance' && (
        <MiAvanceView
          careerId={career.id}
          careerName={career.careerName}
          institutionAcronym={institution.acronym}
          cutoffScore={career.historicalCutoffScore}
          refreshNonce={refreshTrigger}
          inspectUserId={isImpersonating ? currentUser?.id : null}
          onLaunchDiagnostic={handleLaunchInitialDiagnostic}
          onLaunchSimulator={() => {
            if (
              currentUser &&
              !FreemiumAccessService.canAccessOfficialSimulator(currentUser, isImpersonating)
            ) {
              onRequirePaywall?.(
                'SIMULADOR_OFICIAL',
                gapRecord?.currentScore ?? null,
                career.historicalCutoffScore
              );
              return;
            }
            if (onGoToSimulator) {
              onGoToSimulator();
            } else {
              switchTab('simulador');
            }
          }}
        />
      )}

      {/* ========================================================================= */}
      {/* PESTAÑA 4 (ANTES DEL OFICIAL): SIMULACRO DE REVANCHA                      */}
      {/* ========================================================================= */}
      {activeTab === 'revancha' && (
        <RevanchaExamView
          career={career}
          onRevanchaCompleted={(trapsCleared, minutesEarned) => {
            StudyPlanOrchestrator.recordRevanchaCompletedToday(
              career.id,
              trapsCleared,
              minutesEarned,
              dailyPlanSummary.prioritySubjectName,
              Math.max(5, studyPlan.dailyMashalGoal || 5)
            );
            setRefreshTrigger(prev => prev + 1);
          }}
          onGoToOfficialSimulator={() => {
            if (onGoToSimulator) {
              onGoToSimulator();
            } else {
              switchTab('simulador');
            }
          }}
        />
      )}

      {/* ========================================================================= */}
      {/* PESTAÑA 4: SIMULADOR OFICIAL COMPLETO                                     */}
      {/* ========================================================================= */}
      {activeTab === 'simulador' && (
        <div className="space-y-4">
          {examCompletedSummary ? (
            <ExamResultsView
              summary={examCompletedSummary}
              onRestartExam={() => setExamCompletedSummary(null)}
              onLaunchSocraticTutor={() => switchTab('actividades')}
            />
          ) : (
            <ExamRunnerView
              onExamFinished={summary => {
                setExamCompletedSummary(summary);
                void ProgressHistoryService.recordFromExamSummary(summary, 'SIMULACRO');
                StudyPlanOrchestrator.recordOfficialSimCompletedToday(
                  career.id,
                  career.typicalExamDurationMinutes || 120,
                  dailyPlanSummary.prioritySubjectName,
                  Math.max(5, studyPlan.dailyMashalGoal || 5)
                );
                setGapRecord(
                  GapDiagnosticService.getDiagnosticRecord(career.id, career.historicalCutoffScore)
                );
                setRefreshTrigger(prev => prev + 1);
              }}
              initialCareerId={career.id}
              hideCareerSelector={true}
            />
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* PESTAÑA 5 (AL FINAL): MI PLAN DE ESTUDIO & PONDERACIONES OFICIALES        */}
      {/* ========================================================================= */}
      {activeTab === 'plan' && (
        <div className="space-y-6">
          <StudyPlanWizardAndDailyView
            career={career}
            institution={institution}
            studyPlan={studyPlan}
            gapRecord={gapRecord}
            dailyPlanSummary={dailyPlanSummary}
            nextPendingMashal={nextPendingMashal}
            planSavedNotice={planSavedNotice}
            justFinishedDiagnostic={justFinishedDiagnostic}
            onClearJustFinishedDiagnostic={() => setJustFinishedDiagnostic(false)}
            onLaunchInitialDiagnostic={handleLaunchInitialDiagnostic}
            onUpdateDraftPlan={updated => setStudyPlan(updated)}
            onSavePlanToDb={updated => handleSaveStudyPlan(updated)}
            onToggleStudyDay={handleToggleStudyDay}
            onDownloadPdf={handleDownloadPlanPdf}
            onLaunchMashal={challenge => {
              if (challenge) {
                setActiveChallenge(challenge);
              } else {
                switchTab('actividades');
              }
            }}
            onLaunchMicroSprint={handleLaunchMicroSprint}
            onLaunchOfficialSim={() => {
              if (onGoToSimulator) {
                onGoToSimulator();
              } else {
                switchTab('simulador');
              }
            }}
            onLaunchRevanchaSim={() => switchTab('revancha')}
            onGoToActivitiesTab={() => switchTab('actividades')}
          />

          {/* Resumen Limpio de Ponderaciones Oficiales de la Carrera */}
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-cyan-600 dark:text-cyan-400 block">
                  Estructura Oficial del Examen • {institution.acronym}
                </span>
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  Ponderación de Materias para {career.careerName}
                </h3>
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Ciclo: {institution.calendar.cycleName}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {career.subjectWeights.map(sub => (
                <div
                  key={sub.subjectId}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {sub.name}
                    </span>
                    <span className="text-xs font-black text-cyan-600 dark:text-cyan-400">
                      {sub.weightPercentage}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-cyan-500 to-teal-400 h-full"
                      style={{ width: `${sub.weightPercentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Directorio de Sedes ESFM (Colapsado por defecto y SOLO si la carrera activa es ESFM) */}
            {isEsfmCategory && (
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <button
                  type="button"
                  onClick={() => setShowEsfmDirectory(!showEsfmDirectory)}
                  className="text-xs font-black text-amber-700 dark:text-amber-400 flex items-center gap-1.5"
                >
                  <School className="w-4 h-4" />
                  <span>
                    {showEsfmDirectory
                      ? 'Ocultar directorio nacional de 47 ESFM y UA'
                      : 'Ver directorio nacional de 47 ESFM y Unidades Académicas'}
                  </span>
                  {showEsfmDirectory ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>

                {showEsfmDirectory && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
                        {[
                          'TODOS',
                          'La Paz',
                          'Cochabamba',
                          'Santa Cruz',
                          'Chuquisaca',
                          'Oruro',
                          'Potosí',
                          'Tarija',
                          'Beni',
                          'Pando'
                        ].map(dept => (
                          <button
                            key={dept}
                            onClick={() => setEsfmFilterDept(dept)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0 ${esfmFilterDept === dept
                              ? 'bg-amber-500 text-slate-950'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                              }`}
                          >
                            {dept}
                          </button>
                        ))}
                      </div>

                      <div className="relative w-full sm:w-60 shrink-0">
                        <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          type="text"
                          placeholder="Buscar ESFM o municipio..."
                          value={esfmSearchQuery}
                          onChange={e => setEsfmSearchQuery(e.target.value)}
                          className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-72 overflow-y-auto pr-1">
                      {filteredEsfmDirectory.map(instItem => (
                        <div
                          key={instItem.id}
                          className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs space-y-1"
                        >
                          <strong className="block text-slate-900 dark:text-white">
                            {instItem.nombre}
                          </strong>
                          <span className="text-[11px] text-slate-500 flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {instItem.municipioSede} ({instItem.departamento})
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal de Reto Activo */}
      {activeChallenge && (
        <InteractiveChallengeModal
          challenge={activeChallenge}
          isOpen={true}
          onClose={() => setActiveChallenge(null)}
          dailyCompletedCount={dailyPlanSummary.todayProgress.completedMashalsToday}
          dailyGoalCount={Math.max(5, studyPlan.dailyMashalGoal || 5)}
          hasNextChallenge={roadmap.challenges.length > 1}
          onNextChallenge={() => {
            const currentIdx = roadmap.challenges.findIndex(c => c.id === activeChallenge.id);
            // Buscar el siguiente reto en orden secuencial (priorizando misma materia y no completados)
            const afterCurrent =
              currentIdx >= 0
                ? [...roadmap.challenges.slice(currentIdx + 1), ...roadmap.challenges.slice(0, currentIdx)]
                : roadmap.challenges;
            const nextSameSubPending = afterCurrent.find(
              c => c.subjectCode === activeChallenge.subjectCode && c.status !== 'COMPLETADO'
            );
            const nextAnyPending = afterCurrent.find(c => c.status !== 'COMPLETADO');
            const nextSequential = afterCurrent[0] || null;
            setActiveChallenge(nextSameSubPending || nextAnyPending || nextSequential);
          }}
          onCompleteChallenge={challengeId => {
            ChallengeRoadmapEngine.markChallengeCompleted(challengeId, {
              careerId: career.id,
              subjectId: activeChallenge?.subjectCode
            });
            StudyPlanOrchestrator.recordMashalCompletedToday(
              career.id,
              5,
              dailyPlanSummary.prioritySubjectName,
              Math.max(5, studyPlan.dailyMashalGoal || 5)
            );
            setRefreshTrigger(prev => prev + 1);
          }}
        />
      )}

      {/* Modal Runner para Micro-Simulaciones */}
      <AdaptiveSprintRunnerModal
        isOpen={isSprintModalOpen}
        examPackage={activeSprintPackage}
        career={career}
        onClose={() => {
          setIsSprintModalOpen(false);
          setActiveSprintPackage(null);
        }}
        onCompleted={handleSprintCompleted}
      />

      {/* Modal de Material Oficial (Libros Oficiales + Lecturas Base con Cita) */}
      <OfficialMaterialModal
        isOpen={isOfficialMaterialOpen}
        onClose={() => setIsOfficialMaterialOpen(false)}
        institutionId={institution.id}
        institutionName={institution.fullName}
        subjectIds={career.subjectWeights.map(s => s.subjectId)}
      />
    </div>
  );
};
