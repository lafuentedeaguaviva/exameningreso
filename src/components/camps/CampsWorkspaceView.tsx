import React, { useEffect, useMemo, useState } from 'react';
import {
  CampsCurriculumService,
  ResolvedCampTopicNode
} from '../../domain/services/campsCurriculumService';
import { CampDiplomaPdfService } from '../../domain/services/campDiplomaPdfService';
import { CampSchedulePdfService } from '../../domain/services/campSchedulePdfService';
import {
  CampScheduleService,
  GRADE_BAND_LABELS,
  StudentCampScheduleConfig,
  WeekdayIndex
} from '../../domain/services/campScheduleService';
import { StudyToolId } from '../../domain/services/studyToolsRegistryService';
import { CampTopicPracticeModal } from './CampTopicPracticeModal';
import { CampPlacementQuizModal } from './CampPlacementQuizModal';
import { CampFinalChallengeModal } from './CampFinalChallengeModal';
import { CampWorksheetModal } from './CampWorksheetModal';
import { CampGameLabMissionModal } from './CampGameLabMissionModal';
import { CampGradesEvolutionModal } from './CampGradesEvolutionModal';
import { CampNotebookView } from './CampNotebookView';
import { CampHistoryView } from './CampHistoryView';
import { CampIntroGuideCard } from './CampIntroGuideCard';
import { CAMP_INTRO_GUIDES } from '../../data/campIntroGuides';
import { CampWorksheetPdfService } from '../../domain/services/campWorksheetPdfService';
import { CampProgressHistoryService } from '../../domain/services/campProgressHistoryService';
import {
  FREE_CAMP_LESSONS_LIMIT,
  FreemiumAccessService,
  PaywallTriggerReason
} from '../../domain/services/freemiumAccessService';
import { AuthenticatedUser, PlanCode } from '../../types/auth';
import { CampSchoolId, CampsSubView } from '../../types/camps';
import {
  CheckCircle2,
  Lock,
  Unlock,
  Play,
  Sparkles,
  Compass,
  Zap,
  Award,
  ChevronRight,
  Share2,
  Download,
  Gamepad2,
  Trophy,
  ArrowRight,
  Printer,
  BarChart3,
  ClipboardCheck,
  Gift,
  QrCode
} from 'lucide-react';

const REVIEW_UNLOCK_STORAGE_KEY = 'selah_camps_review_unlock_all';

interface CampsWorkspaceViewProps {
  readonly initialSubView?: CampsSubView;
  readonly onSubViewChange?: (sub: CampsSubView) => void;
  readonly studentName?: string;
  readonly onOpenStudyTool?: (toolId: StudyToolId) => void;
  readonly onDataChanged?: () => void;
  readonly currentUser?: AuthenticatedUser | null;
  readonly isImpersonating?: boolean;
  readonly onRequirePaywall?: (reason: PaywallTriggerReason) => void;
  readonly onOpenPlansAndQr?: (planCode?: PlanCode) => void;
}

export const CampsWorkspaceView: React.FC<CampsWorkspaceViewProps> = ({
  initialSubView = 'CAMINO',
  onSubViewChange,
  studentName = 'Estudiante Selah',
  onOpenStudyTool,
  onDataChanged,
  currentUser = null,
  isImpersonating = false,
  onRequirePaywall,
  onOpenPlansAndQr
}) => {
  const [subView, setSubView] = useState<CampsSubView>(initialSubView);
  const [activeCampId, setActiveCampId] = useState<string>(() =>
    CampsCurriculumService.getActiveCampId()
  );
  const [selectedSchoolId, setSelectedSchoolId] = useState<CampSchoolId>('ESC_MATEMATICAS');
  const [gradeFilter, setGradeFilter] = useState<'TODOS' | 'BASICA' | 'MEDIA' | 'SUPERIOR'>('TODOS');
  const [refreshNonce, setRefreshNonce] = useState<number>(0);
  const [scheduleConfig, setScheduleConfig] = useState<StudentCampScheduleConfig>(() =>
    CampScheduleService.getConfig()
  );
  const [isPlacementOpen, setIsPlacementOpen] = useState<boolean>(false);
  const [isFinalChallengeOpen, setIsFinalChallengeOpen] = useState<boolean>(false);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState<boolean>(false);
  const [isDownloadingSchedulePdf, setIsDownloadingSchedulePdf] = useState<boolean>(false);
  const isStaffReviewer =
    !isImpersonating && (currentUser?.role === 'ADMIN' || currentUser?.role === 'REVISOR');

  const [reviewUnlockAll, setReviewUnlockAll] = useState<boolean>(() => {
    if (!isStaffReviewer) return false;
    try {
      const saved = localStorage.getItem(REVIEW_UNLOCK_STORAGE_KEY);
      return saved === 'true';
    } catch {
      return false;
    }
  });
  const [practiceModal, setPracticeModal] = useState<{
    readonly topic: ResolvedCampTopicNode;
    readonly isSufficiencyBypass: boolean;
  } | null>(null);
  const [gameLabTopic, setGameLabTopic] = useState<ResolvedCampTopicNode | null>(null);
  const [worksheetModal, setWorksheetModal] = useState<{
    readonly open: boolean;
    readonly topic: ResolvedCampTopicNode | null;
    readonly tab: 'PRINT' | 'CHECK' | 'HISTORY';
    readonly checkCode?: string;
  }>({ open: false, topic: null, tab: 'PRINT' });
  const [isGradesModalOpen, setIsGradesModalOpen] = useState<boolean>(false);

  useEffect(() => {
    setSubView(initialSubView);
  }, [initialSubView]);

  useEffect(() => {
    let mounted = true;
    Promise.all([
      CampsCurriculumService.hydrateTopicProgressFromDb(),
      CampWorksheetPdfService.hydrateFromCloud(),
      CampProgressHistoryService.hydrateFromCloud()
    ]).then(() => {
      if (mounted) setRefreshNonce(prev => prev + 1);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const switchSubView = (next: CampsSubView) => {
    setSubView(next);
    onSubViewChange?.(next);
  };

  const activeCamp = useMemo(
    () => CampsCurriculumService.getCampById(activeCampId),
    [activeCampId]
  );

  const sequentialNodes = useMemo(
    () => CampsCurriculumService.getSequentialNodesForCamp(activeCampId),
    [activeCampId, refreshNonce]
  );

  const completion = useMemo(
    () => CampsCurriculumService.getCampCompletionStats(activeCampId),
    [activeCampId, refreshNonce]
  );

  const nextActiveNode = useMemo(
    () =>
      sequentialNodes.find(n => n.status === 'DISPONIBLE' || n.status === 'EN_PROGRESO') ||
      sequentialNodes[sequentialNodes.length - 1],
    [sequentialNodes]
  );

  const hasCampPremium = FreemiumAccessService.hasCampamentosAccess(currentUser, isImpersonating);
  const remainingFreeLessons = FreemiumAccessService.getRemainingFreeCampLessons(
    currentUser,
    isImpersonating
  );

  const openTopicWithTrialGuard = (
    topic: ResolvedCampTopicNode,
    isSufficiencyBypass: boolean
  ) => {
    if (!FreemiumAccessService.canAccessCampLesson(topic.id, currentUser, isImpersonating)) {
      onRequirePaywall?.('CAMPAMENTO_LIMITE_2_LECCIONES');
      return;
    }
    FreemiumAccessService.recordFreeCampLessonUsed(topic.id, currentUser, isImpersonating);
    setRefreshNonce(prev => prev + 1);
    onDataChanged?.();
    if (topic.nodeKind === 'GAME_LAB') {
      setGameLabTopic(topic);
    } else {
      setPracticeModal({ topic, isSufficiencyBypass });
    }
  };

  const openFinalChallengeWithGuard = () => {
    if (!hasCampPremium) {
      onRequirePaywall?.('CAMPAMENTO_LIMITE_2_LECCIONES');
      return;
    }
    setIsFinalChallengeOpen(true);
  };

  const schools = CampsCurriculumService.getSchools();
  const schoolCamps = useMemo(() => {
    const all = CampsCurriculumService.getCampRoutes(selectedSchoolId);
    if (gradeFilter === 'TODOS') return all;
    return all.filter(c => {
      const g = c.suggestedGrade.toLowerCase();
      if (gradeFilter === 'BASICA') {
        return (
          g.includes('4° a 5° prim') ||
          g.includes('4° a 6° prim') ||
          g.includes('5° prim') ||
          g.includes('6° prim') ||
          g.includes('1°') ||
          g.includes('2°')
        );
      }
      if (gradeFilter === 'MEDIA') {
        return g.includes('3°') || (g.includes('4°') && !g.includes('prim'));
      }
      return (g.includes('5°') && !g.includes('prim')) || g.includes('6° sec') || g.includes('preu');
    });
  }, [selectedSchoolId, gradeFilter]);

  const weeklySlots = useMemo(
    () => CampScheduleService.buildWeeklySlots(scheduleConfig),
    [scheduleConfig]
  );

  const todayJs = new Date().getDay() as WeekdayIndex;
  const todaySlot = useMemo(
    () => weeklySlots.find(s => s.dayIndex === todayJs) || weeklySlots[0],
    [weeklySlots, todayJs]
  );

  const averageMasteryPct = useMemo(() => {
    const scores = sequentialNodes.map(n => n.bestScorePct).filter(s => s > 0);
    if (scores.length === 0) return 0;
    return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  }, [sequentialNodes]);

  const finalChallengePassed = useMemo(
    () => CampScheduleService.hasPassedFinalChallenge(activeCampId),
    [activeCampId, refreshNonce]
  );

  const allSavedWorksheets = useMemo(
    () => CampWorksheetPdfService.listAllHistory(),
    [refreshNonce]
  );

  const nextNaturalCampId = useMemo(
    () => CampScheduleService.getNextNaturalCampId(activeCampId),
    [activeCampId]
  );

  const nextNaturalCamp = useMemo(
    () => (nextNaturalCampId ? CampsCurriculumService.getCampById(nextNaturalCampId) : null),
    [nextNaturalCampId]
  );

  const handleDownloadDiploma = async (finalExamScoreOverride?: number) => {
    if (!hasCampPremium) {
      onRequirePaywall?.('CAMPAMENTO_LIMITE_2_LECCIONES');
      return;
    }
    if (isDownloadingPdf) return;
    setIsDownloadingPdf(true);
    try {
      const campSchool = schools.find(s => s.id === activeCamp.schoolId);
      await CampDiplomaPdfService.downloadCampDiplomaPdf({
        studentName,
        campName: activeCamp.name,
        schoolName: campSchool?.name || 'Escuela SELAH',
        suggestedGrade: activeCamp.suggestedGrade,
        masteredCount: completion.masteredCount,
        totalCount: completion.totalCount,
        averageScorePct: averageMasteryPct || 100,
        finalExamScorePct: finalExamScoreOverride,
        campId: activeCamp.id
      });
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  const handleDownloadSchedulePdf = async () => {
    if (isDownloadingSchedulePdf) return;
    setIsDownloadingSchedulePdf(true);
    try {
      await CampSchedulePdfService.downloadWeeklySchedulePdf({
        studentName,
        config: scheduleConfig,
        slots: weeklySlots
      });
    } finally {
      setIsDownloadingSchedulePdf(false);
    }
  };

  const handleShareWhatsAppParents = () => {
    const text = `⛺ *Reporte de Avance — ${activeCamp.name}*\n✅ Temas dominados: ${completion.masteredCount} de ${completion.totalCount} (${completion.percent}%)\n🎯 Próximo tema: ${nextActiveNode?.title || '¡Ruta completada!'}\n📱 Plataforma: proyectoedu.cloud`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSelectCamp = (campId: string) => {
    CampsCurriculumService.setActiveCampId(campId);
    setActiveCampId(campId);
    switchSubView('CAMINO');
  };

  const toggleReviewUnlockAll = () => {
    setReviewUnlockAll(prev => {
      const next = !prev;
      try {
        localStorage.setItem(REVIEW_UNLOCK_STORAGE_KEY, String(next));
      } catch {
        // Ignorar errores de almacenamiento local
      }
      return next;
    });
  };

  return (
    <div className="space-y-4 max-w-3xl mx-auto pb-28 lg:pb-12 animate-fadeIn">
      {/* =================================================================== */}
      {/* PESTAÑA 1: HOY (1 SOLA ACCIÓN PRINCIPAL + RUTA DE TEMAS LIMPIA)     */}
      {/* =================================================================== */}
      {subView === 'CAMINO' && (
        <div className="space-y-4">
          {/* Banner de Prueba Gratuita (2 lecciones gratis) */}
          {!hasCampPremium && (
            <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 via-emerald-500/10 to-cyan-500/15 border border-amber-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex items-start sm:items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
                  <Gift className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-black text-slate-900 dark:text-white">
                    {remainingFreeLessons > 0
                      ? `🎁 Prueba Gratuita: Te ${remainingFreeLessons === 1 ? 'queda' : 'quedan'} ${remainingFreeLessons} de ${FREE_CAMP_LESSONS_LIMIT} lecciones gratis`
                      : '🔒 Completaste tus 2 lecciones gratis de muestra'}
                  </p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300">
                    {remainingFreeLessons > 0
                      ? 'Explora cualquier escuela. Luego activa tu Pase Campamento por QR desde Bs. 49.'
                      : 'Activa tu Pase Campamento por QR para desbloquear todas las escuelas y diplomas.'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenPlansAndQr?.('CAMPAMENTO_4_SEMANAS_49')}
                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 text-xs font-black inline-flex items-center justify-center gap-1.5 shrink-0 shadow-xs"
              >
                <QrCode className="w-3.5 h-3.5" />
                <span>Ver Planes QR</span>
              </button>
            </div>
          )}

          {/* Bienvenida simple solo la primera vez */}
          {!scheduleConfig.onboardingCompleted && (
            <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-amber-500/15 border-2 border-emerald-400/60 space-y-3">
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  👋 ¿Primera vez aquí?
                </span>
                <h2 className="text-base font-black text-slate-900 dark:text-white">
                  Arma tu plan liviano de 15 min al día en 2 minutos
                </h2>
                <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-bold text-slate-700 dark:text-slate-200">
                  <span className="px-2.5 py-1 rounded-full bg-white/80 dark:bg-slate-900/80">1. Elige tu curso</span>
                  <span className="px-2.5 py-1 rounded-full bg-white/80 dark:bg-slate-900/80">2. Prueba rápida</span>
                  <span className="px-2.5 py-1 rounded-full bg-white/80 dark:bg-slate-900/80">3. Recibe tu horario</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsPlacementOpen(true)}
                className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-md"
              >
                <Compass className="w-4 h-4" />
                <span>Armar mi plan ahora (2 min)</span>
              </button>
            </div>
          )}

          {/* TARJETA PROTAGONISTA DE HOY (1 FOCO ÚNICO) */}
          <div className="relative overflow-hidden p-5 rounded-3xl selah-card space-y-4">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400" />

            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <span className="text-[11px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block">
                  {todaySlot.mode === 'REST'
                    ? `🌿 ${todaySlot.dayName} • Descanso oficial (adelanta si quieres)`
                    : todaySlot.mode === 'TOOL_PLAY'
                      ? `🎮 ${todaySlot.dayName} • Día lúdico (5 min de juego o avanza)`
                      : `🎯 ${todaySlot.dayName} • Tu meta de hoy (15 min)`}
                </span>
                <h1 className="text-lg sm:text-2xl font-black text-slate-900 dark:text-white leading-tight">
                  {activeCamp.name}
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {completion.masteredCount} de {completion.totalCount} temas completados ({completion.percent}%)
                </p>
              </div>
              <button
                type="button"
                onClick={() => switchSubView('ESCUELAS')}
                className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-[11px] font-extrabold shrink-0"
              >
                Cambiar
              </button>
            </div>

            {/* Barra de progreso limpia */}
            <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500"
                style={{ width: `${completion.percent}%` }}
              />
            </div>

            {/* 1 SOLO BOTÓN PRINCIPAL GRANDE */}
            <div className="space-y-2.5">
              {completion.percent === 100 ? (
                finalChallengePassed ? (
                  <div className="space-y-2">
                    <button
                      type="button"
                      disabled={isDownloadingPdf}
                      onClick={() => handleDownloadDiploma()}
                      className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg disabled:opacity-60"
                    >
                      <Download className="w-4 h-4" />
                      <span>
                        {isDownloadingPdf
                          ? 'Generando Diploma PDF...'
                          : '🏅 Descargar mi Diploma PDF Verificable'}
                      </span>
                    </button>
                    {nextNaturalCamp && (
                      <button
                        type="button"
                        onClick={() => {
                          const updated = CampScheduleService.replaceCampInSchedule(
                            activeCamp.id,
                            nextNaturalCamp.id
                          );
                          setScheduleConfig(updated);
                          handleSelectCamp(nextNaturalCamp.id);
                        }}
                        className="w-full py-3 px-4 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2"
                      >
                        <span>Pasar al siguiente: {nextNaturalCamp.name}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={openFinalChallengeWithGuard}
                    className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg"
                  >
                    <Trophy className="w-4 h-4" />
                    <span>🏆 Hacer Reto Final (8 preg.) para tu Diploma PDF</span>
                  </button>
                )
              ) : (
                nextActiveNode && (
                  <button
                    type="button"
                    onClick={() => openTopicWithTrialGuard(nextActiveNode, false)}
                    className={`w-full py-4 px-5 rounded-2xl hover:brightness-105 font-black text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg active:scale-[0.99] transition-all ${
                      nextActiveNode.nodeKind === 'GAME_LAB'
                        ? 'bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-400 text-white shadow-indigo-500/20'
                        : 'bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 shadow-emerald-500/20'
                    }`}
                  >
                    {nextActiveNode.nodeKind === 'GAME_LAB' ? (
                      <Gamepad2 className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4 fill-current" />
                    )}
                    <span>
                      {nextActiveNode.nodeKind === 'GAME_LAB'
                        ? `🎮 Jugar Paso ${nextActiveNode.order}: ${nextActiveNode.title}`
                        : `Empezar Paso ${nextActiveNode.order}: ${nextActiveNode.title}`}
                    </span>
                  </button>
                )
              )}

              {/* Accesos rápidos visibles al inicio: Nueva Hoja PDF, Comprobar y Boletín */}
              <div className="grid grid-cols-3 sm:flex sm:flex-wrap items-stretch sm:items-center gap-1.5 sm:gap-2 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    setWorksheetModal({
                      open: true,
                      topic: nextActiveNode || sequentialNodes[0] || null,
                      tab: 'PRINT'
                    })
                  }
                  className="px-2 sm:px-3 py-2 sm:py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-800 dark:text-emerald-200 text-[10px] sm:text-[11px] font-black flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 text-center leading-tight min-h-[44px] sm:min-h-0"
                >
                  <Printer className="w-3.5 h-3.5 shrink-0" />
                  <span>Nueva Hoja PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setWorksheetModal({
                      open: true,
                      topic: nextActiveNode || sequentialNodes[0] || null,
                      tab: 'CHECK'
                    })
                  }
                  className="px-2 sm:px-3 py-2 sm:py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-900 dark:text-amber-200 text-[10px] sm:text-[11px] font-black flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 text-center leading-tight min-h-[44px] sm:min-h-0"
                >
                  <ClipboardCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>Comprobar Hoja</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsGradesModalOpen(true)}
                  className="px-2 sm:px-3 py-2 sm:py-1.5 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/35 text-indigo-800 dark:text-indigo-200 text-[10px] sm:text-[11px] font-black flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 text-center leading-tight min-h-[44px] sm:min-h-0"
                >
                  <BarChart3 className="w-3.5 h-3.5 shrink-0" />
                  <span>Boletín y Notas</span>
                </button>
              </div>

              {/* Extra lúdico discreto (no compite con el botón verde) */}
              {todaySlot.suggestedToolId && onOpenStudyTool && (
                <div className="flex items-center justify-between gap-2 pt-1 text-xs">
                  <button
                    type="button"
                    onClick={() => onOpenStudyTool(todaySlot.suggestedToolId!)}
                    className="text-blue-600 dark:text-blue-400 hover:underline font-bold inline-flex items-center gap-1.5"
                  >
                    <Gamepad2 className="w-4 h-4 shrink-0" />
                    <span>🎮 {todaySlot.toolPlayPrompt}</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* GUÍA DE INICIO DETALLADA DEL CAMPAMENTO */}
          <CampIntroGuideCard
            key={`intro-${activeCamp.id}`}
            guide={CAMP_INTRO_GUIDES[activeCamp.id]}
            defaultExpanded={completion.masteredCount === 0}
          />

          {/* LISTA LIMPIA DE TEMAS SECUENCIALES */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <h2 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Tus {sequentialNodes.length} pasos en este campamento
              </h2>
              {isStaffReviewer && (
                <button
                  type="button"
                  onClick={toggleReviewUnlockAll}
                  className={`px-3 py-1 rounded-full text-[11px] font-black inline-flex items-center gap-1.5 border transition-colors ${
                    reviewUnlockAll
                      ? 'bg-amber-500/15 border-amber-500/40 text-amber-800 dark:text-amber-300'
                      : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                  title="Alterna entre modo revisión (todos los temas abiertos) y modo secuencial normal"
                >
                  {reviewUnlockAll ? (
                    <>
                      <Unlock className="w-3.5 h-3.5" />
                      <span>Modo Revisión: Todo habilitado</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5" />
                      <span>Modo Secuencial normal</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {sequentialNodes.map(node => {
              const isMastered = node.status === 'DOMINADO';
              const isAvailable = node.status === 'DISPONIBLE' || node.status === 'EN_PROGRESO';
              const isLocked = node.status === 'BLOQUEADO';
              const isEffectivelyLocked = isLocked && !reviewUnlockAll;
              const isGameLab = node.nodeKind === 'GAME_LAB';

              // Semáforo de cumplimiento (lección + hojas PDF generadas/comprobadas)
              const nodeSheets = allSavedWorksheets.filter(s => s.topicId === node.id);
              const checkedSheets = nodeSheets.filter(s => s.lastScorePct !== undefined);
              const pendingSheets = nodeSheets.filter(s => s.lastScorePct === undefined);
              const isFullyCompleteAll = isMastered && (isGameLab || checkedSheets.length > 0);
              const hasPendingWorksheet = pendingSheets.length > 0;
              const isLessonDoneOnly = isMastered && !isGameLab && checkedSheets.length === 0;

              return (
                <div key={node.id} className="relative">
                  <div
                    className={`absolute left-6 top-12 bottom-[-12px] w-0.5 ${
                      isFullyCompleteAll
                        ? 'bg-emerald-500'
                        : isLessonDoneOnly
                          ? 'bg-sky-400'
                          : 'bg-slate-200 dark:bg-slate-800'
                    }`}
                  />

                  <div
                    className={`relative p-3.5 rounded-2xl border-2 transition-all space-y-2 ${
                      isFullyCompleteAll
                        ? 'bg-emerald-50/75 dark:bg-emerald-950/25 border-emerald-500 shadow-sm'
                        : hasPendingWorksheet
                          ? 'bg-amber-50/70 dark:bg-amber-950/20 border-amber-400 shadow-sm'
                          : isLessonDoneOnly
                            ? 'bg-sky-50/70 dark:bg-sky-950/25 border-sky-400 shadow-sm'
                            : isGameLab && !isEffectivelyLocked
                              ? 'bg-gradient-to-r from-indigo-50/80 via-violet-50/60 to-white dark:from-indigo-950/35 dark:via-violet-950/20 dark:to-slate-900 border-indigo-400 dark:border-indigo-700 shadow-sm'
                              : isAvailable
                                ? 'bg-white dark:bg-slate-900 border-emerald-500 shadow-sm'
                                : !isEffectivelyLocked
                                  ? 'bg-white dark:bg-slate-900 border-slate-300/80 dark:border-slate-700'
                                  : 'bg-slate-50/70 dark:bg-slate-950/50 border-slate-200/80 dark:border-slate-800/80 opacity-75'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
                      <div className="flex items-start sm:items-center gap-3 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm shrink-0 ${
                            isFullyCompleteAll
                              ? 'bg-emerald-500 text-slate-950'
                              : hasPendingWorksheet
                                ? 'bg-amber-400 text-slate-950'
                                : isLessonDoneOnly
                                  ? 'bg-sky-500 text-white'
                                  : isGameLab && !isEffectivelyLocked
                                    ? 'bg-gradient-to-tr from-indigo-500 to-violet-500 text-white'
                                    : isAvailable
                                      ? 'bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950'
                                      : !isEffectivelyLocked
                                        ? 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                                        : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                          }`}
                        >
                          {isFullyCompleteAll ? (
                            <CheckCircle2 className="w-5 h-5" />
                          ) : isLessonDoneOnly ? (
                            <Award className="w-5 h-5" />
                          ) : isEffectivelyLocked ? (
                            <Lock className="w-4 h-4" />
                          ) : isGameLab ? (
                            <Gamepad2 className="w-5 h-5" />
                          ) : (
                            node.order
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {isGameLab && (
                              <span className="px-1.5 py-0.5 rounded-md bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-[9px] font-black uppercase shrink-0">
                                🎮 Juego
                              </span>
                            )}
                            {isFullyCompleteAll && !isGameLab && (
                              <span className="px-1.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 text-[9px] font-black uppercase shrink-0">
                                🏆 Todo cumplido
                              </span>
                            )}
                            {isLessonDoneOnly && (
                              <span className="px-1.5 py-0.5 rounded-md bg-sky-500/20 text-sky-800 dark:text-sky-200 text-[9px] font-black uppercase shrink-0">
                                📘 Lección hecha
                              </span>
                            )}
                            <h3 className="text-sm font-black text-slate-900 dark:text-white leading-snug line-clamp-2 sm:line-clamp-1">
                              {node.title}
                            </h3>
                          </div>
                          <p className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2 sm:truncate mt-0.5">
                            {isFullyCompleteAll
                              ? `${
                                  node.bestScorePct >= 100
                                    ? '⭐⭐⭐'
                                    : node.bestScorePct >= 85
                                      ? '⭐⭐'
                                      : '⭐'
                                } Lección (${node.bestScorePct}%)${
                                  checkedSheets[0] ? ` • Hoja PDF (${checkedSheets[0].lastScorePct}%)` : ''
                                }`
                              : isLessonDoneOnly
                                ? `✅ Lección dominada (${node.bestScorePct}%) • Falta practicar hoja PDF`
                                : hasPendingWorksheet
                                  ? `⏳ Tienes ${pendingSheets.length} hoja(s) PDF lista(s) para verificar`
                                  : isGameLab
                                    ? isEffectivelyLocked
                                      ? `Se abre al completar el paso ${node.order - 1}`
                                      : `Misión interactiva • ${node.gameLabConfig?.targetWins ?? 3} retos • 3 min`
                                    : isAvailable
                                      ? 'Listo para hoy • 15 min'
                                      : !isEffectivelyLocked
                                        ? '🔓 Abierto para revisión • 15 min'
                                        : `Se abre al completar el paso ${node.order - 1}`}
                          </p>
                        </div>
                      </div>

                      <div className="w-full sm:w-auto shrink-0 flex items-center gap-2 pl-0 sm:pl-2">
                        {!isGameLab && (
                          <button
                            type="button"
                            onClick={() =>
                              setWorksheetModal({ open: true, topic: node, tab: 'PRINT' })
                            }
                            className="min-h-[40px] px-3 sm:px-0 sm:w-10 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-500/15 text-slate-700 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-300 flex items-center justify-center gap-1.5 text-xs font-black transition-colors shrink-0"
                            title="Generar o comprobar hoja de ejercicios PDF"
                            aria-label="Imprimir hoja PDF"
                          >
                            <Printer className="w-4 h-4 shrink-0" />
                            <span className="sm:hidden">Hoja PDF</span>
                          </button>
                        )}
                        {!isEffectivelyLocked ? (
                          <button
                            type="button"
                            onClick={() => openTopicWithTrialGuard(node, false)}
                            className={`flex-1 sm:flex-initial min-h-[40px] px-4 py-2 rounded-xl text-xs font-black inline-flex items-center justify-center gap-1.5 ${
                              isFullyCompleteAll
                                ? 'bg-emerald-500/20 text-emerald-800 dark:text-emerald-200'
                                : isLessonDoneOnly
                                  ? 'bg-sky-500/20 text-sky-800 dark:text-sky-200'
                                  : isGameLab
                                    ? 'bg-indigo-500 text-white shadow-sm'
                                    : isAvailable
                                      ? 'bg-emerald-500 text-slate-950 shadow-sm'
                                      : 'bg-amber-500/20 text-amber-900 dark:text-amber-200 border border-amber-500/40'
                            }`}
                          >
                            {isMastered ? (
                              <Award className="w-3.5 h-3.5" />
                            ) : isGameLab ? (
                              <Gamepad2 className="w-3.5 h-3.5" />
                            ) : (
                              <Play className="w-3.5 h-3.5 fill-current" />
                            )}
                            <span>
                              {isMastered ? 'Repasar' : isGameLab ? 'Jugar' : isAvailable ? 'Empezar' : 'Revisar'}
                            </span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openTopicWithTrialGuard(node, true)}
                            className="flex-1 sm:flex-initial min-h-[40px] px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs font-black text-amber-800 dark:text-amber-300 inline-flex items-center justify-center gap-1.5"
                            title="Rinde 5 preguntas (≥80%) para saltar este tema"
                          >
                            <Zap className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                            <span>Ya sé esto</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Chips visibles de Hojas PDF generadas para este tema (1 clic directo a comprobar) */}
                    {nodeSheets.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pl-0 sm:pl-[52px]">
                        {nodeSheets.slice(0, 4).map(sheet => (
                          <button
                            key={sheet.code}
                            type="button"
                            onClick={() =>
                              setWorksheetModal({
                                open: true,
                                topic: node,
                                tab: 'CHECK',
                                checkCode: sheet.code
                              })
                            }
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-black inline-flex items-center gap-1 border transition-all ${
                              sheet.lastScorePct !== undefined
                                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-800 dark:text-emerald-200'
                                : 'bg-amber-400/25 border-amber-500/60 text-amber-950 dark:text-amber-200 animate-pulse'
                            }`}
                          >
                            {sheet.lastScorePct !== undefined ? (
                              <CheckCircle2 className="w-3 h-3" />
                            ) : (
                              <ClipboardCheck className="w-3 h-3" />
                            )}
                            <span>
                              {sheet.code} ({sheet.items.length} ej.) ·{' '}
                              {sheet.lastScorePct !== undefined
                                ? `✅ ${sheet.lastScorePct}%`
                                : '⏳ Verificar ahora'}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* PELDAÑO FINAL VISIBLE: EXAMEN DE CERTIFICACIÓN + DIPLOMA PDF */}
            <div className="relative">
              <div
                className={`p-4 rounded-2xl border-2 transition-all flex flex-wrap items-center justify-between gap-3 ${
                  finalChallengePassed
                    ? 'bg-gradient-to-r from-amber-50 via-yellow-50 to-emerald-50 dark:from-amber-950/30 dark:to-emerald-950/30 border-amber-400'
                    : completion.percent === 100 || reviewUnlockAll
                      ? 'bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-emerald-500/10 border-amber-400/70'
                      : 'bg-slate-50/70 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 opacity-75'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      finalChallengePassed || completion.percent === 100 || reviewUnlockAll
                        ? 'bg-gradient-to-tr from-amber-400 to-orange-400 text-slate-950 shadow-sm'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                    }`}
                  >
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300 block">
                      🏆 Meta Final del Campamento
                    </span>
                    <h3 className="text-sm font-black text-slate-900 dark:text-white leading-snug">
                      Examen Final de Certificación + Diploma PDF
                    </h3>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300">
                      {finalChallengePassed
                        ? '✅ Certificado — Ya puedes descargar tu Diploma PDF oficial'
                        : completion.percent === 100 || reviewUnlockAll
                          ? '10 preguntas integradoras • Medalla 🥉 Plata 🥈 Oro 🥇'
                          : 'Se desbloquea al completar todos los pasos anteriores'}
                    </p>
                  </div>
                </div>

                <div className="w-full sm:w-auto flex items-center gap-2 shrink-0">
                  {(completion.percent === 100 || reviewUnlockAll) && (
                    <button
                      type="button"
                      onClick={openFinalChallengeWithGuard}
                      className="flex-1 sm:flex-initial min-h-[42px] px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 text-xs font-black inline-flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <Trophy className="w-3.5 h-3.5" />
                      <span>{finalChallengePassed ? 'Mejorar Nota' : 'Rendir Examen'}</span>
                    </button>
                  )}
                  {(finalChallengePassed || reviewUnlockAll) && (
                    <button
                      type="button"
                      disabled={isDownloadingPdf}
                      onClick={() => handleDownloadDiploma()}
                      className="flex-1 sm:flex-initial min-h-[42px] px-3 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-black inline-flex items-center justify-center gap-1.5 disabled:opacity-60"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{isDownloadingPdf ? '...' : 'Diploma'}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* PESTAÑA 2: MI HORARIO (TABLERO ESCOLAR COLORIDO + PDF IMPRIMIBLE)   */}
      {/* =================================================================== */}
      {subView === 'HORARIO' && (
        <div className="space-y-4">
          <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-amber-500/15 border-2 border-emerald-400/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                🏫 Mi Horario Escolar (15 min al día)
              </span>
              <h2 className="text-base sm:text-xl font-black text-slate-900 dark:text-white">
                {GRADE_BAND_LABELS[scheduleConfig.gradeBand]}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                1 materia al día con colores por escuela · Sin tareas acumuladas.
              </p>
            </div>
            <div className="grid grid-cols-3 sm:flex sm:items-center gap-1.5 sm:gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setIsPlacementOpen(true)}
                className="min-h-[40px] px-2 sm:px-3 py-2 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-900 dark:text-amber-200 text-[11px] sm:text-xs font-black inline-flex items-center justify-center gap-1"
              >
                <Compass className="w-3.5 h-3.5 shrink-0" />
                <span>Radiografía</span>
              </button>
              <button
                type="button"
                disabled={isDownloadingSchedulePdf}
                onClick={handleDownloadSchedulePdf}
                className="min-h-[40px] px-2 sm:px-3 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-[11px] sm:text-xs font-black inline-flex items-center justify-center gap-1 disabled:opacity-60"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>{isDownloadingSchedulePdf ? '...' : 'Horario PDF'}</span>
              </button>
              <button
                type="button"
                onClick={handleShareWhatsAppParents}
                className="min-h-[40px] px-2 sm:px-3 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-800 dark:text-emerald-300 text-[11px] sm:text-xs font-black inline-flex items-center justify-center gap-1"
              >
                <Share2 className="w-3.5 h-3.5 shrink-0" />
                <span>Papás</span>
              </button>
            </div>
          </div>

          {/* Tablero visual de Colegio: Lunes a Sábado en tarjetas de color */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {weeklySlots
              .filter(s => s.dayIndex !== 0)
              .map(slot => {
                const isToday = slot.dayIndex === todayJs;
                const camp = slot.campId ? CampsCurriculumService.getCampById(slot.campId) : null;
                const campSchool = camp ? schools.find(sc => sc.id === camp.schoolId) : null;
                const headerGradient = campSchool?.accentClass || 'from-amber-500 to-orange-500';
                const campStats = camp ? CampsCurriculumService.getCampCompletionStats(camp.id) : null;

                return (
                  <div
                    key={slot.dayIndex}
                    className={`rounded-3xl overflow-hidden border-2 bg-white dark:bg-slate-900 flex flex-col justify-between transition-all ${
                      isToday
                        ? 'border-emerald-500 shadow-lg shadow-emerald-500/15 ring-2 ring-emerald-400/30'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    {/* Cabecera de color estilo horario escolar */}
                    <div className={`px-4 py-2.5 bg-gradient-to-r ${headerGradient} text-white flex items-center justify-between gap-2`}>
                      <div className="flex items-center gap-1.5">
                        <span className="text-base">{campSchool?.emoji || '🎮'}</span>
                        <span className="text-xs font-black uppercase tracking-wider">
                          {slot.dayName}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        {isToday && (
                          <span className="px-2 py-0.5 rounded-full bg-white text-slate-950 text-[9px] font-black uppercase">
                            HOY
                          </span>
                        )}
                        <span className="px-2 py-0.5 rounded-full bg-black/20 text-white text-[10px] font-black">
                          {slot.mode === 'CAMP_TOPIC' ? '15 min' : '5 min'}
                        </span>
                      </div>
                    </div>

                    {/* Cuerpo de la materia */}
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-1.5">
                        {slot.isPriorityDay && (
                          <span className="inline-block px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 text-[10px] font-black">
                            ⭐ Prioridad de la semana
                          </span>
                        )}
                        <h3 className="text-sm font-black text-slate-900 dark:text-white leading-snug">
                          {camp ? camp.name : 'Día Lúdico de Herramientas'}
                        </h3>
                        {campStats && (
                          <div className="space-y-1">
                            <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                              <div
                                className="h-full bg-emerald-500"
                                style={{ width: `${campStats.percent}%` }}
                              />
                            </div>
                            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                              {campStats.masteredCount}/{campStats.totalCount} temas dominados
                            </span>
                          </div>
                        )}
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                          🎮 {slot.toolPlayPrompt}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        {camp && (
                          <button
                            type="button"
                            onClick={() => handleSelectCamp(camp.id)}
                            className="flex-1 py-2 px-3 rounded-xl bg-emerald-500 hover:brightness-105 text-slate-950 text-xs font-black inline-flex items-center justify-center gap-1"
                          >
                            <Play className="w-3 h-3 fill-current" />
                            <span>Estudiar</span>
                          </button>
                        )}
                        {slot.suggestedToolId && onOpenStudyTool && (
                          <button
                            type="button"
                            onClick={() => onOpenStudyTool(slot.suggestedToolId!)}
                            className={`${camp ? '' : 'flex-1'} py-2 px-3 rounded-xl bg-blue-500/15 text-blue-700 dark:text-blue-300 text-xs font-black inline-flex items-center justify-center gap-1`}
                          >
                            <Gamepad2 className="w-3.5 h-3.5" />
                            <span>Juego</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>

          {/* Banda inferior: Domingo Descanso Oficial */}
          <div className="p-4 rounded-3xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl">🌿</span>
              <div>
                <strong className="text-xs sm:text-sm font-black text-emerald-900 dark:text-emerald-200 block">
                  Domingo — Descanso Oficial
                </strong>
                <span className="text-[11px] text-emerald-800/80 dark:text-emerald-300/80">
                  Sin tareas obligatorias y sin romper tu racha. Recarga energías para el lunes.
                </span>
              </div>
            </div>
            {onOpenStudyTool && (
              <button
                type="button"
                onClick={() => onOpenStudyTool('FRACTION_DECIMAL_PAINTER')}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 text-xs font-black shrink-0"
              >
                🎨 Jugar libre (opcional)
              </button>
            )}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* PESTAÑA 3: ESCUELAS (TODAS A LA VISTA EN CUADRÍCULA COMPACTA)       */}
      {/* =================================================================== */}
      {subView === 'ESCUELAS' && (
        <div className="space-y-4">
          {/* Cuadrícula compacta con las 8 Escuelas visibles al mismo tiempo */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {schools.map(school => {
              const isSelected = selectedSchoolId === school.id;
              return (
                <button
                  key={school.id}
                  type="button"
                  onClick={() => setSelectedSchoolId(school.id)}
                  className={`min-h-[44px] px-2.5 py-2 rounded-2xl border-2 text-[11px] sm:text-xs font-black inline-flex items-center justify-center gap-1.5 text-center leading-tight transition-all ${
                    isSelected
                      ? 'bg-emerald-500 text-slate-950 border-emerald-500 shadow-sm'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <span className="shrink-0">{school.emoji}</span>
                  <span className="line-clamp-2">{school.name.replace('Escuela de ', '')}</span>
                </button>
              );
            })}
          </div>

          {/* Filtro compacto por curso */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-xs font-black text-slate-700 dark:text-slate-200">
              {schoolCamps.length} campamento(s) disponibles
            </span>
            <div className="grid grid-cols-4 sm:flex items-center gap-1 w-full sm:w-auto">
              {(
                [
                  { id: 'TODOS', label: 'Todos' },
                  { id: 'BASICA', label: '6°P–2°S' },
                  { id: 'MEDIA', label: '3°–4°S' },
                  { id: 'SUPERIOR', label: '5°–6°S' }
                ] as const
              ).map(f => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setGradeFilter(f.id)}
                  className={`min-h-[36px] px-2 sm:px-2.5 py-1.5 rounded-xl text-[11px] font-black transition-all text-center ${
                    gradeFilter === f.id
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tarjetas limpias de Campamentos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {schoolCamps.map(camp => {
              const stats = CampsCurriculumService.getCampCompletionStats(camp.id);
              const isCurrent = camp.id === activeCampId;
              return (
                <div
                  key={camp.id}
                  className={`p-4 rounded-3xl border-2 flex flex-col justify-between gap-3 transition-all ${
                    isCurrent
                      ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-500 shadow-sm'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-emerald-400/60'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-black">
                        {camp.suggestedGrade}
                      </span>
                      <span className="text-[11px] font-black text-emerald-600 dark:text-emerald-400">
                        {stats.masteredCount}/{stats.totalCount} temas
                      </span>
                    </div>
                    <h4 className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
                      {camp.name}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {camp.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectCamp(camp.id)}
                    className={`w-full min-h-[42px] py-2 px-4 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all ${
                      isCurrent
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-slate-900 dark:bg-white text-white dark:text-slate-950'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{isCurrent ? 'Continuar ahora' : 'Empezar este campamento'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* PESTAÑA: MI CUADERNO DE HOJAS PDF                                   */}
      {/* =================================================================== */}
      {subView === 'CUADERNO' && (
        <CampNotebookView
          campName={activeCamp.name}
          studentName={studentName}
          topics={sequentialNodes}
          refreshNonce={refreshNonce}
          onHistoryChanged={() => {
            setRefreshNonce(prev => prev + 1);
            onDataChanged?.();
          }}
          onGoToPath={() => switchSubView('CAMINO')}
        />
      )}

      {/* =================================================================== */}
      {/* PESTAÑA: HISTORIAL Y BOLETÍN DE NOTAS                               */}
      {/* =================================================================== */}
      {subView === 'HISTORIAL' && (
        <CampHistoryView
          campId={activeCamp.id}
          campName={activeCamp.name}
          topics={sequentialNodes}
          refreshNonce={refreshNonce}
          onPracticeTopicDirect={topic => openTopicWithTrialGuard(topic, false)}
          onOpenLessonTopic={topic => openTopicWithTrialGuard(topic, false)}
          onOpenWorksheetInNotebook={code =>
            setWorksheetModal({
              open: true,
              topic: sequentialNodes[0] || null,
              tab: 'CHECK',
              checkCode: code
            })
          }
          onCreateWorksheetForTopic={topic =>
            setWorksheetModal({
              open: true,
              topic,
              tab: 'PRINT'
            })
          }
        />
      )}

      {/* Modal de Radiografía Rápida Adaptativa */}
      <CampPlacementQuizModal
        isOpen={isPlacementOpen}
        onClose={() => setIsPlacementOpen(false)}
        onApplyRecommendation={({
          gradeBand,
          selectedSchoolIds,
          recommendedCampId,
          selectedCampIds,
          priorityCampId
        }) => {
          const saved = CampScheduleService.saveConfig({
            gradeBand,
            presetId: 'PERSONALIZADO',
            selectedSchoolIds,
            selectedCampIds,
            priorityCampId,
            onboardingCompleted: true
          });
          setScheduleConfig(saved);
          handleSelectCamp(recommendedCampId);
        }}
      />

      {/* Modal de Reto Final Integrador -> Diploma PDF */}
      <CampFinalChallengeModal
        isOpen={isFinalChallengeOpen}
        campId={activeCamp.id}
        campName={activeCamp.name}
        topics={sequentialNodes}
        onClose={() => setIsFinalChallengeOpen(false)}
        onPassed={() => setRefreshNonce(prev => prev + 1)}
        onDownloadDiploma={scorePct => {
          handleDownloadDiploma(scorePct);
        }}
      />

      {/* Modal de Práctica Secuencial */}
      <CampTopicPracticeModal
        key={practiceModal ? `${practiceModal.topic.id}-${practiceModal.isSufficiencyBypass}` : 'closed'}
        topic={practiceModal?.topic || null}
        campName={activeCamp.name}
        studentName={studentName}
        isSufficiencyBypass={Boolean(practiceModal?.isSufficiencyBypass)}
        onOpenStudyTool={onOpenStudyTool}
        onClose={() => setPracticeModal(null)}
        onFinished={() => {
          setRefreshNonce(prev => prev + 1);
          onDataChanged?.();
        }}
      />

      {/* Modal de Hojas PDF Imprimibles, Comprobador y Cuaderno Historial */}
      <CampWorksheetModal
        key={`main-ws-${worksheetModal.open}-${worksheetModal.tab}-${worksheetModal.topic?.id || 'any'}-${worksheetModal.checkCode || ''}`}
        isOpen={worksheetModal.open}
        topic={worksheetModal.topic}
        availableTopics={sequentialNodes}
        campName={activeCamp.name}
        studentName={studentName}
        initialTab={worksheetModal.tab}
        initialCheckCode={worksheetModal.checkCode}
        onHistoryChanged={() => {
          setRefreshNonce(prev => prev + 1);
          onDataChanged?.();
        }}
        onClose={() => setWorksheetModal(prev => ({ ...prev, open: false }))}
      />

      {/* Modal de Boletín de Calificaciones y Evolución */}
      <CampGradesEvolutionModal
        isOpen={isGradesModalOpen}
        campId={activeCamp.id}
        campName={activeCamp.name}
        topics={sequentialNodes}
        onClose={() => setIsGradesModalOpen(false)}
        onOpenWorksheetCheck={(code, topic) => {
          setIsGradesModalOpen(false);
          setWorksheetModal({
            open: true,
            topic,
            tab: 'CHECK',
            checkCode: code
          });
        }}
        onOpenWorksheetPrint={topic => {
          setIsGradesModalOpen(false);
          setWorksheetModal({
            open: true,
            topic,
            tab: 'PRINT'
          });
        }}
      />

      {/* Modal de Paso Gamificado Intercalado (GAME_LAB) */}
      <CampGameLabMissionModal
        key={gameLabTopic ? gameLabTopic.id : 'no-lab'}
        topic={gameLabTopic}
        onOpenStudyTool={onOpenStudyTool}
        onClose={() => setGameLabTopic(null)}
        onCompleted={() => {
          setRefreshNonce(prev => prev + 1);
          onDataChanged?.();
        }}
      />
    </div>
  );
};
