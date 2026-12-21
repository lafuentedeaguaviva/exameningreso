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
  ArrowRight
} from 'lucide-react';

export type CampsSubView = 'CAMINO' | 'ESCUELAS';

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
  const [selectedDayIdx, setSelectedDayIdx] = useState<WeekdayIndex>(
    () => new Date().getDay() as WeekdayIndex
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
  const selectedSchool = useMemo(
    () => schools.find(s => s.id === selectedSchoolId) || schools[0],
    [schools, selectedSchoolId]
  );
  const schoolCamps = useMemo(() => {
    const all = CampsCurriculumService.getCampRoutes(selectedSchoolId);
    if (gradeFilter === 'TODOS') return all;
    return all.filter(c => {
      const g = c.suggestedGrade.toLowerCase();
      if (gradeFilter === 'BASICA') return g.includes('1°') || g.includes('2°');
      if (gradeFilter === 'MEDIA') return g.includes('3°') || g.includes('4°');
      return g.includes('5°') || g.includes('6°');
    });
  }, [selectedSchoolId, gradeFilter]);

  const weeklySlots = useMemo(
    () => CampScheduleService.buildWeeklySlots(scheduleConfig),
    [scheduleConfig]
  );

  const selectedSlot = useMemo(
    () => weeklySlots.find(s => s.dayIndex === selectedDayIdx) || weeklySlots[0],
    [weeklySlots, selectedDayIdx]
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
    <div className="space-y-5 max-w-4xl mx-auto pb-12 animate-fadeIn">
      {/* Switcher superior móvil: Mi Camino (1 Foco) vs. Explorar Escuelas (Estilo Platzi) */}
      <div className="p-1.5 rounded-2xl bg-slate-200/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 grid grid-cols-2 gap-1.5">
        <button
          type="button"
          onClick={() => switchSubView('CAMINO')}
          className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-2 transition-all ${
            subView === 'CAMINO'
              ? 'bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>Mi Camino (En Foco)</span>
        </button>

        <button
          type="button"
          onClick={() => switchSubView('ESCUELAS')}
          className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-2 transition-all ${
            subView === 'ESCUELAS'
              ? 'bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Explorar Escuelas</span>
        </button>
      </div>

      {/* =================================================================== */}
      {/* SUB-VISTA 1: MI CAMINO SECUENCIAL (1 FOCO EN PANTALLA - MÓVIL)      */}
      {/* =================================================================== */}
      {subView === 'CAMINO' && (
        <div className="space-y-5">
          {/* Bienvenida guiada Día 0 (si aún no armó su Mochila y Horario con la Radiografía) */}
          {!scheduleConfig.onboardingCompleted && (
            <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-amber-500/15 border-2 border-emerald-400/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300 block">
                  🎒 Bienvenido a Campamentos • Paso Inicial Recomendado
                </span>
                <h2 className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
                  Arma tu Mochila y Horario Vacacional en 2 minutos
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Elige tu curso y las escuelas que quieres llevar; haremos 2 preguntas rápidas por escuela para ubicarte en tu nivel exacto sin saturarte (15 min/día).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsPlacementOpen(true)}
                className="px-4 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-md shrink-0"
              >
                <Compass className="w-4 h-4" />
                <span>Empezar Mapa de Superpoderes</span>
              </button>
            </div>
          )}

          {/* Horario Semanal Liviano (1 micro-misión de 15 min al día + Herramienta lúdica) */}
          <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Calendar className="w-4 h-4 text-emerald-500 shrink-0" />
                <div className="min-w-0">
                  <h2 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white truncate">
                    Horario Semanal Liviano (15 min/día)
                  </h2>
                  <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block truncate">
                    {GRADE_BAND_LABELS[scheduleConfig.gradeBand]} • 1 sola materia al día, cero atrasos
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsPlacementOpen(true)}
                className="px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 text-amber-800 dark:text-amber-300 text-[11px] font-black inline-flex items-center gap-1.5 shrink-0"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Radiografía (2 min)</span>
              </button>
            </div>

            {/* Tira táctil de 7 días (L M X J V S D) */}
            <div className="grid grid-cols-7 gap-1.5">
              {weeklySlots.map(slot => {
                const isSelected = slot.dayIndex === selectedDayIdx;
                const isToday = slot.dayIndex === (new Date().getDay() as WeekdayIndex);
                return (
                  <button
                    key={slot.dayIndex}
                    type="button"
                    onClick={() => setSelectedDayIdx(slot.dayIndex)}
                    className={`py-2 rounded-xl border text-center transition-all flex flex-col items-center justify-center ${
                      isSelected
                        ? 'bg-emerald-500 text-slate-950 border-emerald-500 font-black shadow-sm'
                        : isToday
                          ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700 font-black'
                          : 'bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 font-bold'
                    }`}
                  >
                    <span className="text-xs">{slot.dayShort}</span>
                    <span className="text-[9px] opacity-80">
                      {slot.mode === 'CAMP_TOPIC' ? '15m' : slot.mode === 'TOOL_PLAY' ? '🎮' : '🌿'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Detalle liviano del día seleccionado */}
            {selectedSlot && (
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="space-y-0.5 min-w-0">
                  <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-400 block">
                    {selectedSlot.dayName} •{' '}
                    {selectedSlot.mode === 'CAMP_TOPIC'
                      ? 'Misión liviana (1 tema • 15 min)'
                      : selectedSlot.mode === 'TOOL_PLAY'
                        ? 'Día lúdico con Herramientas (5 min)'
                        : 'Descanso libre (cero estrés)'}
                  </span>
                  <p className="text-xs font-black text-slate-900 dark:text-white truncate">
                    {selectedSlot.campId
                      ? CampsCurriculumService.getCampById(selectedSlot.campId).name
                      : selectedSlot.toolPlayPrompt}
                  </p>
                  {selectedSlot.campId && (
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 block truncate">
                      🎮 Extra opcional: {selectedSlot.toolPlayPrompt}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                  {selectedSlot.campId && selectedSlot.campId !== activeCampId && (
                    <button
                      type="button"
                      onClick={() => handleSelectCamp(selectedSlot.campId!)}
                      className="px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 text-[11px] font-black inline-flex items-center gap-1"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Ir a este tema</span>
                    </button>
                  )}
                  {selectedSlot.suggestedToolId && onOpenStudyTool && (
                    <button
                      type="button"
                      onClick={() => onOpenStudyTool(selectedSlot.suggestedToolId!)}
                      className="px-3 py-1.5 rounded-xl bg-blue-500/15 hover:bg-blue-500/25 border border-blue-500/35 text-blue-700 dark:text-blue-300 text-[11px] font-black inline-flex items-center gap-1.5"
                    >
                      <Gamepad2 className="w-3.5 h-3.5" />
                      <span>Jugar con Herramienta</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Tarjeta del Campamento Activo */}
          <div className="relative overflow-hidden p-5 rounded-3xl selah-card space-y-4">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400" />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-[10px] font-black uppercase tracking-wider inline-block">
                  ⛺ Campamento Secuencial • {activeCamp.suggestedGrade} • {activeCamp.durationWeeks} semanas
                </span>
                <h1 className="text-lg sm:text-2xl font-black text-slate-900 dark:text-white leading-tight">
                  {activeCamp.name}
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  {activeCamp.description}
                </p>
              </div>
              <div className="flex items-center gap-2 flex-wrap shrink-0 self-start sm:self-center">
                <button
                  type="button"
                  onClick={handleShareWhatsAppParents}
                  className="px-3 py-2 rounded-2xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-800 dark:text-emerald-300 text-xs font-extrabold inline-flex items-center gap-1.5"
                  title="Enviar resumen de avance por WhatsApp a padres o tutores"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Reporte Padres</span>
                </button>
                <button
                  type="button"
                  onClick={() => switchSubView('ESCUELAS')}
                  className="px-3.5 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-extrabold"
                >
                  Cambiar Campamento →
                </button>
              </div>
            </div>

            {/* Progreso global de la ruta */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-600 dark:text-slate-300">
                  Avance secuencial: <strong>{completion.masteredCount}/{completion.totalCount} temas dominados</strong>
                </span>
                <span className="text-emerald-600 dark:text-emerald-400 font-black">
                  {completion.percent}%
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500"
                  style={{ width: `${completion.percent}%` }}
                />
              </div>
            </div>

            {/* CTA principal 1-toque + Reto Final + Diploma PDF Verificable al 100% */}
            <div className="space-y-2.5">
              {completion.percent === 100 ? (
                finalChallengePassed ? (
                  <div className="space-y-2">
                    <button
                      type="button"
                      disabled={isDownloadingPdf}
                      onClick={handleDownloadDiploma}
                      className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-400 hover:brightness-105 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg active:scale-[0.99] transition-all disabled:opacity-60"
                    >
                      <Download className="w-4 h-4" />
                      <span>
                        {isDownloadingPdf
                          ? 'Generando Diploma PDF...'
                          : '🏅 Descargar Diploma PDF Verificable (Reto Final Aprobado)'}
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
                        <span>Evolucionar mi horario al siguiente escalón: {nextNaturalCamp.name}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsFinalChallengeOpen(true)}
                    className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 hover:brightness-105 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg active:scale-[0.99] transition-all"
                  >
                    <Trophy className="w-4 h-4" />
                    <span>🏆 Rendir Reto Final (8 preg. mezcladas) para liberar tu Diploma PDF</span>
                  </button>
                )
              ) : (
                <div className="px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/40 text-[11px] font-bold text-amber-800 dark:text-amber-300 flex items-center justify-between gap-2">
                  <span>🏅 Al dominar el 100% + Reto Final desbloqueas tu Diploma PDF Verificable</span>
                  <span className="font-black shrink-0">{completion.percent}%</span>
                </div>
              )}

              {nextActiveNode && (
                <button
                  type="button"
                  onClick={() =>
                    setPracticeModal({
                      topic: nextActiveNode,
                      isSufficiencyBypass: false
                    })
                  }
                  className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:brightness-105 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-[0.99] transition-all"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>
                    {completion.percent === 100
                      ? `Repasar: ${nextActiveNode.title}`
                      : `Continuar Paso ${nextActiveNode.order}: ${nextActiveNode.title}`}
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Camino Vertical de Nodos Secuenciales (Diseñado para 1 pulgar en celular) */}
          <div className="relative space-y-3">
            {sequentialNodes.map((node, index) => {
              const isMastered = node.status === 'DOMINADO';
              const isAvailable = node.status === 'DISPONIBLE' || node.status === 'EN_PROGRESO';
              const isLocked = node.status === 'BLOQUEADO';

              return (
                <div key={node.id} className="relative">
                  {/* Línea conectora vertical */}
                  {index < sequentialNodes.length - 1 && (
                    <div
                      className={`absolute left-7 top-14 bottom-[-14px] w-0.5 ${
                        isMastered
                          ? 'bg-emerald-500'
                          : 'bg-slate-200 dark:bg-slate-800'
                      }`}
                    />
                  )}

                  <div
                    className={`relative p-4 rounded-2xl border-2 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isMastered
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-400/70 dark:border-emerald-700'
                        : isAvailable
                        ? 'bg-white dark:bg-slate-900 border-emerald-500 shadow-md shadow-emerald-500/10'
                        : 'bg-slate-50/80 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 opacity-85'
                    }`}
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      {/* Nodo circular >= 48px */}
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-base shrink-0 ${
                          isMastered
                            ? 'bg-emerald-500 text-slate-950 shadow-sm'
                            : isAvailable
                            ? 'bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950 ring-4 ring-emerald-500/20'
                            : 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {isMastered ? (
                          <CheckCircle2 className="w-6 h-6" />
                        ) : isLocked ? (
                          <Lock className="w-5 h-5" />
                        ) : (
                          node.order
                        )}
                      </div>

                      <div className="min-w-0 space-y-0.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Tema {node.order} de {sequentialNodes.length}
                          </span>
                          {isMastered && (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-[10px] font-black">
                              ✓ Dominado ({node.bestScorePct}%)
                            </span>
                          )}
                          {isAvailable && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-800 dark:text-amber-300 text-[10px] font-black">
                              🔥 Activo hoy
                            </span>
                          )}
                          {isLocked && (
                            <span className="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-bold">
                              🔒 Requiere Tema {node.order - 1} (≥ {node.unlockThresholdPct}%)
                            </span>
                          )}
                        </div>
                        <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white leading-snug">
                          {node.title}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {node.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Acciones táctiles */}
                    <div className="flex items-center gap-2 sm:shrink-0 pl-14 sm:pl-0">
                      {!isLocked ? (
                        <button
                          type="button"
                          onClick={() =>
                            setPracticeModal({
                              topic: node,
                              isSufficiencyBypass: false
                            })
                          }
                          className={`flex-1 sm:flex-none min-h-[44px] px-4 py-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all active:scale-95 ${
                            isMastered
                              ? 'bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-800 dark:text-emerald-300'
                              : 'bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 shadow-sm'
                          }`}
                        >
                          {isMastered ? <Award className="w-4 h-4" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                          <span>{isMastered ? 'Repasar' : 'Estudiar'}</span>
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
                          className="flex-1 sm:flex-none min-h-[44px] px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 hover:bg-amber-50 dark:hover:bg-amber-950/30 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                          title="Rinde una prueba rápida de 5 preguntas (≥80%) si ya dominas este tema"
                        >
                          <Zap className="w-3.5 h-3.5 text-amber-500" />
                          <span>Ya sé este tema (Saltar)</span>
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
      {/* SUB-VISTA 2: EXPLORADOR DE ESCUELAS (ESTILO PLATZI)                 */}
      {/* =================================================================== */}
      {subView === 'ESCUELAS' && (
        <div className="space-y-5">
          {/* Selector de Escuelas (6 Escuelas Estilo Platzi) */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
            {schools.map(school => {
              const isSelected = selectedSchoolId === school.id;
              return (
                <button
                  key={school.id}
                  type="button"
                  onClick={() => setSelectedSchoolId(school.id)}
                  className={`p-4 rounded-2xl border-2 text-left transition-all active:scale-[0.99] space-y-1 ${
                    isSelected
                      ? 'bg-white dark:bg-slate-900 border-emerald-500 shadow-md shadow-emerald-500/15'
                      : 'bg-white/70 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{school.emoji}</span>
                    {isSelected && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-black">
                        Activa
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-black text-slate-900 dark:text-white">
                    {school.name}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                    {school.tagline}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Hero de la Escuela Seleccionada + Filtro por Grado */}
          <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950 text-white border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400 block">
                {selectedSchool.emoji} Ruta Guiada Estilo Platzi • Orden Secuencial
              </span>
              <h2 className="text-lg sm:text-xl font-black leading-tight">
                {selectedSchool.name}
              </h2>
              <p className="text-xs text-slate-300 max-w-xl">
                {selectedSchool.tagline}. Elige un campamento para desbloquear tema por tema con Micro-Lecciones de 60s y práctica ilimitada.
              </p>
            </div>
            <div className="flex items-center gap-1.5 flex-wrap shrink-0">
              {(
                [
                  { id: 'TODOS', label: 'Todos' },
                  { id: 'BASICA', label: '1°–2° Sec.' },
                  { id: 'MEDIA', label: '3°–4° Sec.' },
                  { id: 'SUPERIOR', label: '5°–6° Sec.' }
                ] as const
              ).map(f => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setGradeFilter(f.id)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-black transition-all ${
                    gradeFilter === f.id
                      ? 'bg-emerald-400 text-slate-950 shadow-sm'
                      : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Lista de Campamentos de la Escuela Seleccionada */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {schoolCamps.map(camp => {
              const stats = CampsCurriculumService.getCampCompletionStats(camp.id);
              const previewTopics = CampsCurriculumService.getSequentialNodesForCamp(camp.id);
              const isCurrent = camp.id === activeCampId;
              return (
                <div
                  key={camp.id}
                  className={`p-5 rounded-3xl border-2 flex flex-col justify-between gap-4 transition-all ${
                    isCurrent
                      ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-500 shadow-md'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-emerald-400/60'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-black uppercase">
                        {camp.suggestedGrade} • {camp.durationWeeks} sem.
                      </span>
                      <span className="text-xs font-black text-emerald-600 dark:text-emerald-400">
                        {stats.masteredCount}/{stats.totalCount} temas
                      </span>
                    </div>
                    <h4 className="text-base font-black text-slate-900 dark:text-white">
                      {camp.name}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {camp.description}
                    </p>

                    {/* Vista previa de la secuencia curricular */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {previewTopics.slice(0, 4).map(t => (
                        <span
                          key={t.id}
                          className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border ${
                            t.status === 'DOMINADO'
                              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-800 dark:text-emerald-300'
                              : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          {t.status === 'DOMINADO' ? '✓' : `${t.order}.`} {t.title.split('(')[0].trim()}
                        </span>
                      ))}
                      {previewTopics.length > 4 && (
                        <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-500">
                          +{previewTopics.length - 4} más
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-400"
                        style={{ width: `${stats.percent}%` }}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectCamp(camp.id)}
                      className={`w-full min-h-[44px] py-2.5 px-4 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all active:scale-[0.99] ${
                        isCurrent
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:opacity-90'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{isCurrent ? 'Continuar este Campamento' : 'Activar esta Ruta'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Modal de Radiografía Rápida Adaptativa (Mapa de Superpoderes) */}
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

      {/* Modal de Reto Final Integrador (8 preguntas mezcladas -> Diploma PDF) */}
      <CampFinalChallengeModal
        isOpen={isFinalChallengeOpen}
        campId={activeCamp.id}
        campName={activeCamp.name}
        topics={sequentialNodes}
        onClose={() => setIsFinalChallengeOpen(false)}
        onPassed={() => setRefreshNonce(prev => prev + 1)}
      />

      {/* Modal de Práctica Secuencial y Prueba Rápida de Suficiencia */}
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
