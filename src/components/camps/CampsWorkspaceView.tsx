import React, { useEffect, useMemo, useState } from 'react';
import {
  CampsCurriculumService,
  ResolvedCampTopicNode
} from '../../domain/services/campsCurriculumService';
import { CampDiplomaPdfService } from '../../domain/services/campDiplomaPdfService';
import {
  CampScheduleService,
  GRADE_BAND_LABELS,
  StudentCampScheduleConfig,
  WeekdayIndex
} from '../../domain/services/campScheduleService';
import { StudyToolId } from '../../domain/services/studyToolsRegistryService';
import { CampSchoolId } from '../../types/camps';
import { CampTopicPracticeModal } from './CampTopicPracticeModal';
import { CampPlacementQuizModal } from './CampPlacementQuizModal';
import { CampFinalChallengeModal } from './CampFinalChallengeModal';
import {
  CheckCircle2,
  Lock,
  Play,
  Sparkles,
  Compass,
  Zap,
  Award,
  ChevronRight,
  Layers,
  Share2,
  Calendar,
  Download,
  Gamepad2,
  Trophy,
  ArrowRight,
  Target
} from 'lucide-react';

export type CampsSubView = 'CAMINO' | 'HORARIO' | 'ESCUELAS';

interface CampsWorkspaceViewProps {
  readonly initialSubView?: CampsSubView;
  readonly onSubViewChange?: (sub: CampsSubView) => void;
  readonly studentName?: string;
  readonly onOpenStudyTool?: (toolId: StudyToolId) => void;
}

export const CampsWorkspaceView: React.FC<CampsWorkspaceViewProps> = ({
  initialSubView = 'CAMINO',
  onSubViewChange,
  studentName = 'Estudiante Selah',
  onOpenStudyTool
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
  const [practiceModal, setPracticeModal] = useState<{
    readonly topic: ResolvedCampTopicNode;
    readonly isSufficiencyBypass: boolean;
  } | null>(null);

  useEffect(() => {
    setSubView(initialSubView);
  }, [initialSubView]);

  useEffect(() => {
    let mounted = true;
    CampsCurriculumService.hydrateTopicProgressFromDb().then(() => {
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

  const schools = CampsCurriculumService.getSchools();
  const schoolCamps = useMemo(() => {
    const all = CampsCurriculumService.getCampRoutes(selectedSchoolId);
    if (gradeFilter === 'TODOS') return all;
    return all.filter(c => {
      const g = c.suggestedGrade.toLowerCase();
      if (gradeFilter === 'BASICA') return g.includes('6° prim') || g.includes('1°') || g.includes('2°');
      if (gradeFilter === 'MEDIA') return g.includes('3°') || g.includes('4°');
      return g.includes('5°') || g.includes('6° sec');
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

  const nextNaturalCampId = useMemo(
    () => CampScheduleService.getNextNaturalCampId(activeCampId),
    [activeCampId]
  );

  const nextNaturalCamp = useMemo(
    () => (nextNaturalCampId ? CampsCurriculumService.getCampById(nextNaturalCampId) : null),
    [nextNaturalCampId]
  );

  const handleDownloadDiploma = async () => {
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
        campId: activeCamp.id
      });
    } finally {
      setIsDownloadingPdf(false);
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

  return (
    <div className="space-y-4 max-w-4xl mx-auto pb-12 animate-fadeIn">
      {/* Navegación limpia de 3 pestañas: Hoy · Mi Horario · Escuelas */}
      <div className="p-1.5 rounded-2xl bg-slate-200/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 grid grid-cols-3 gap-1">
        <button
          type="button"
          onClick={() => switchSubView('CAMINO')}
          className={`py-2.5 px-2 rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 transition-all ${
            subView === 'CAMINO'
              ? 'bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Target className="w-4 h-4 shrink-0" />
          <span>Hoy</span>
        </button>

        <button
          type="button"
          onClick={() => switchSubView('HORARIO')}
          className={`py-2.5 px-2 rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 transition-all ${
            subView === 'HORARIO'
              ? 'bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Calendar className="w-4 h-4 shrink-0" />
          <span>Mi Horario</span>
        </button>

        <button
          type="button"
          onClick={() => switchSubView('ESCUELAS')}
          className={`py-2.5 px-2 rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 transition-all ${
            subView === 'ESCUELAS'
              ? 'bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Layers className="w-4 h-4 shrink-0" />
          <span>Escuelas</span>
        </button>
      </div>

      {/* =================================================================== */}
      {/* PESTAÑA 1: HOY (1 SOLA ACCIÓN PRINCIPAL + RUTA DE TEMAS LIMPIA)     */}
      {/* =================================================================== */}
      {subView === 'CAMINO' && (
        <div className="space-y-4">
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
                  🎯 {todaySlot.dayName} • Tu meta de hoy (15 min)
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
                      onClick={handleDownloadDiploma}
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
                    onClick={() => setIsFinalChallengeOpen(true)}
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
                    onClick={() =>
                      setPracticeModal({
                        topic: nextActiveNode,
                        isSufficiencyBypass: false
                      })
                    }
                    className="w-full py-4 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:brightness-105 text-slate-950 font-black text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-[0.99] transition-all"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Empezar Paso {nextActiveNode.order}: {nextActiveNode.title}</span>
                  </button>
                )
              )}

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

          {/* LISTA LIMPIA DE TEMAS SECUENCIALES */}
          <div className="space-y-2.5">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 px-1">
              Tus {sequentialNodes.length} pasos en este campamento
            </h2>

            {sequentialNodes.map((node, index) => {
              const isMastered = node.status === 'DOMINADO';
              const isAvailable = node.status === 'DISPONIBLE' || node.status === 'EN_PROGRESO';
              const isLocked = node.status === 'BLOQUEADO';

              return (
                <div key={node.id} className="relative">
                  {index < sequentialNodes.length - 1 && (
                    <div
                      className={`absolute left-6 top-12 bottom-[-12px] w-0.5 ${
                        isMastered ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-800'
                      }`}
                    />
                  )}

                  <div
                    className={`relative p-3.5 rounded-2xl border-2 transition-all flex items-center justify-between gap-3 ${
                      isMastered
                        ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-400/60 dark:border-emerald-800'
                        : isAvailable
                          ? 'bg-white dark:bg-slate-900 border-emerald-500 shadow-sm'
                          : 'bg-slate-50/70 dark:bg-slate-950/50 border-slate-200/80 dark:border-slate-800/80 opacity-75'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm shrink-0 ${
                          isMastered
                            ? 'bg-emerald-500 text-slate-950'
                            : isAvailable
                              ? 'bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950'
                              : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                        }`}
                      >
                        {isMastered ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : isLocked ? (
                          <Lock className="w-4 h-4" />
                        ) : (
                          node.order
                        )}
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-sm font-black text-slate-900 dark:text-white leading-snug truncate">
                          {node.title}
                        </h3>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {isMastered
                            ? `✓ Dominado (${node.bestScorePct}%)`
                            : isAvailable
                              ? 'Listo para hoy • 15 min'
                              : `Se abre al completar el paso ${node.order - 1}`}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0">
                      {!isLocked ? (
                        <button
                          type="button"
                          onClick={() =>
                            setPracticeModal({
                              topic: node,
                              isSufficiencyBypass: false
                            })
                          }
                          className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-black inline-flex items-center gap-1.5 ${
                            isMastered
                              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                              : 'bg-emerald-500 text-slate-950 shadow-sm'
                          }`}
                        >
                          {isMastered ? <Award className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                          <span>{isMastered ? 'Repasar' : 'Ir'}</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setPracticeModal({
                              topic: node,
                              isSufficiencyBypass: true
                            })
                          }
                          className="text-[11px] font-bold text-slate-500 hover:text-amber-600 dark:hover:text-amber-400 inline-flex items-center gap-1 px-2 py-1.5"
                          title="Rinde 5 preguntas (≥80%) para saltar este tema"
                        >
                          <Zap className="w-3.5 h-3.5 text-amber-500" />
                          <span>Ya sé esto</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* PESTAÑA 2: MI HORARIO (CALENDARIO LIMPIO LUN–DOM + REPORTE PADRES)  */}
      {/* =================================================================== */}
      {subView === 'HORARIO' && (
        <div className="space-y-4">
          <div className="p-4 sm:p-5 rounded-3xl selah-card flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                📅 Tu Horario Liviano (15 min al día)
              </span>
              <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                {GRADE_BAND_LABELS[scheduleConfig.gradeBand]}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Solo 1 materia por día y cero tareas acumuladas si faltas un día.
              </p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setIsPlacementOpen(true)}
                className="px-3.5 py-2 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-800 dark:text-amber-300 text-xs font-black inline-flex items-center gap-1.5"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Cambiar Plan / Radiografía</span>
              </button>
              <button
                type="button"
                onClick={handleShareWhatsAppParents}
                className="px-3.5 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-800 dark:text-emerald-300 text-xs font-black inline-flex items-center gap-1.5"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Reporte Papás</span>
              </button>
            </div>
          </div>

          {/* Lista clara Lunes a Domingo */}
          <div className="space-y-2">
            {weeklySlots.map(slot => {
              const isToday = slot.dayIndex === todayJs;
              const camp = slot.campId ? CampsCurriculumService.getCampById(slot.campId) : null;
              return (
                <div
                  key={slot.dayIndex}
                  className={`p-3.5 rounded-2xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                    isToday
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-500 shadow-sm'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-11 h-11 rounded-xl flex flex-col items-center justify-center shrink-0 font-black ${
                        isToday
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span className="text-xs">{slot.dayShort}</span>
                      <span className="text-[9px] opacity-80">
                        {slot.mode === 'CAMP_TOPIC' ? '15m' : slot.mode === 'TOOL_PLAY' ? '🎮' : '🌿'}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-black text-slate-900 dark:text-white">
                          {slot.dayName}
                        </span>
                        {isToday && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 text-[9px] font-black uppercase">
                            Hoy
                          </span>
                        )}
                        {slot.isPriorityDay && (
                          <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-800 dark:text-amber-300 text-[9px] font-black">
                            ⭐ Prioridad
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 truncate">
                        {camp ? camp.name : slot.toolPlayPrompt}
                      </p>
                      {camp && (
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 block truncate">
                          🎮 {slot.toolPlayPrompt}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pl-14 sm:pl-0 shrink-0">
                    {camp && (
                      <button
                        type="button"
                        onClick={() => handleSelectCamp(camp.id)}
                        className="px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 text-xs font-black inline-flex items-center gap-1"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>Estudiar</span>
                      </button>
                    )}
                    {slot.suggestedToolId && onOpenStudyTool && (
                      <button
                        type="button"
                        onClick={() => onOpenStudyTool(slot.suggestedToolId!)}
                        className="px-3 py-1.5 rounded-xl bg-blue-500/15 text-blue-700 dark:text-blue-300 text-xs font-black inline-flex items-center gap-1"
                      >
                        <Gamepad2 className="w-3.5 h-3.5" />
                        <span>Herramienta</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* PESTAÑA 3: ESCUELAS (BARRA HORIZONTAL COMPACTA + CAMPAMENTOS YA)    */}
      {/* =================================================================== */}
      {subView === 'ESCUELAS' && (
        <div className="space-y-4">
          {/* Barra horizontal deslizable de las 8 Escuelas (visible sin scroll largo) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1">
            {schools.map(school => {
              const isSelected = selectedSchoolId === school.id;
              return (
                <button
                  key={school.id}
                  type="button"
                  onClick={() => setSelectedSchoolId(school.id)}
                  className={`px-3.5 py-2.5 rounded-2xl border-2 text-xs font-black inline-flex items-center gap-1.5 shrink-0 transition-all ${
                    isSelected
                      ? 'bg-emerald-500 text-slate-950 border-emerald-500 shadow-sm'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <span>{school.emoji}</span>
                  <span>{school.name.replace('Escuela de ', '')}</span>
                </button>
              );
            })}
          </div>

          {/* Filtro compacto por curso */}
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-black text-slate-700 dark:text-slate-200">
              {schoolCamps.length} campamento(s) disponibles
            </span>
            <div className="flex items-center gap-1">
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
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-black transition-all ${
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
      />

      {/* Modal de Práctica Secuencial */}
      <CampTopicPracticeModal
        key={practiceModal ? `${practiceModal.topic.id}-${practiceModal.isSufficiencyBypass}` : 'closed'}
        topic={practiceModal?.topic || null}
        isSufficiencyBypass={Boolean(practiceModal?.isSufficiencyBypass)}
        onClose={() => setPracticeModal(null)}
        onFinished={() => {
          setRefreshNonce(prev => prev + 1);
        }}
      />
    </div>
  );
};
