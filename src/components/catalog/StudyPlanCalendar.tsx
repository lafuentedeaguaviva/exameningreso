import React, { useState, useMemo } from 'react';
import { CareerAdmissionTarget } from '../../types/admissions';
import { StudentStudyPlan } from '../../types/settings';
import { CareerGapDiagnosticRecord } from '../../domain/services/gapDiagnosticService';
import { StudyPlanOrchestrator, CalendarDaySchedule } from '../../domain/services/studyPlanOrchestrator';
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Flag,
  FileCheck2,
  Sparkles,
  Clock,
  Swords,
  Zap
} from 'lucide-react';

interface StudyPlanCalendarProps {
  readonly studyPlan: StudentStudyPlan;
  readonly career: CareerAdmissionTarget;
  readonly gapRecord: CareerGapDiagnosticRecord | null;
  readonly onSelectExamDate: (newDateIso: string) => void;
  readonly onToggleSabbath: () => void;
  readonly onLaunchOfficialSim?: () => void;
  readonly onLaunchRevanchaSim?: () => void;
  readonly hideUpcomingStrip?: boolean;
}

const MONTH_NAMES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

const WEEKDAY_HEADERS = [
  { short: 'L', medium: 'Lun' },
  { short: 'M', medium: 'Mar' },
  { short: 'X', medium: 'Mié' },
  { short: 'J', medium: 'Jue' },
  { short: 'V', medium: 'Vie' },
  { short: 'Sáb', medium: 'Sáb (Shabat)' },
  { short: 'D', medium: 'Dom' }
];

export const StudyPlanCalendar: React.FC<StudyPlanCalendarProps> = ({
  studyPlan,
  career,
  gapRecord,
  onSelectExamDate,
  onToggleSabbath,
  onLaunchOfficialSim,
  onLaunchRevanchaSim,
  hideUpcomingStrip = false
}) => {
  const now = new Date();
  const [viewYear, setViewYear] = useState<number>(now.getFullYear());
  const [viewMonth, setViewMonth] = useState<number>(now.getMonth());
  const [selectedDayIso, setSelectedDayIso] = useState<string>(() => {
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  });

  const scheduleCells = useMemo(() => {
    return StudyPlanOrchestrator.generateMonthSchedule(
      viewYear,
      viewMonth,
      studyPlan,
      career,
      gapRecord
    );
  }, [viewYear, viewMonth, studyPlan, career, gapRecord]);

  const selectedDayDetail: CalendarDaySchedule | undefined = useMemo(() => {
    return scheduleCells.find(c => c.dateIso === selectedDayIso) || scheduleCells.find(c => c.isToday) || scheduleCells[0];
  }, [scheduleCells, selectedDayIso]);

  const upcomingAgenda = useMemo(() => {
    return StudyPlanOrchestrator.generateUpcomingDailyAgenda(
      studyPlan,
      career,
      gapRecord,
      [],
      7
    );
  }, [studyPlan, career, gapRecord]);

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(prev => prev - 1);
    } else {
      setViewMonth(prev => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(prev => prev + 1);
    } else {
      setViewMonth(prev => prev + 1);
    }
  };

  const handleGoToToday = () => {
    const today = new Date();
    setViewYear(today.getFullYear());
    setViewMonth(today.getMonth());
    const y = today.getFullYear();
    const m = String(today.getMonth() + 1).padStart(2, '0');
    const d = String(today.getDate()).padStart(2, '0');
    setSelectedDayIso(`${y}-${m}-${d}`);
  };

  const handleGoToExamMonth = () => {
    if (!studyPlan.targetExamDate) return;
    const parts = studyPlan.targetExamDate.split('-').map(Number);
    if (parts.length === 3 && !isNaN(parts[0]) && !isNaN(parts[1])) {
      setViewYear(parts[0]);
      setViewMonth(parts[1] - 1);
      setSelectedDayIso(studyPlan.targetExamDate);
    }
  };

  return (
    <div className="p-4 sm:p-6 rounded-3xl selah-card space-y-5">
      {/* Cabecera del Calendario */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-cyan-500" />
            <span>Calendario Visual de Preparación</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Visualiza qué materia, Retos y Simuladores Oficiales tocan cada día hasta tu examen.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={handleGoToToday}
            className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors"
          >
            Hoy
          </button>
          <button
            type="button"
            onClick={handleGoToExamMonth}
            className="px-2.5 py-1.5 rounded-xl bg-amber-100 dark:bg-amber-950/60 hover:bg-amber-200 dark:hover:bg-amber-900 text-xs font-bold text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700/60 transition-colors flex items-center gap-1"
          >
            <Flag className="w-3 h-3" />
            <span>Ir al Examen</span>
          </button>

          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-1">
            <button
              type="button"
              onClick={handlePrevMonth}
              className="p-1 rounded-lg hover:bg-white dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
              aria-label="Mes anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-black text-slate-900 dark:text-white px-2 min-w-[115px] text-center">
              {MONTH_NAMES[viewMonth]} {viewYear}
            </span>
            <button
              type="button"
              onClick={handleNextMonth}
              className="p-1 rounded-lg hover:bg-white dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
              aria-label="Mes siguiente"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Leyenda Rápida */}
      <div className="flex items-center gap-3 flex-wrap text-[11px] text-slate-600 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 inline-block" />
          <span>Estudio + 🃏 Flashcards 5s</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
          <span>⚔️ Revancha & Trampas (1d antes Sim.)</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
          <span>Simulador Oficial (c/{studyPlan.officialSimIntervalDays || 7}d)</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
          <span>Día del Examen Meta</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-indigo-400 inline-block" />
          <span>🕊️ Shabat ({studyPlan.activeDays.includes('Sab') ? 'Opcional Activo' : 'Descanso Guardado'})</span>
        </span>
      </div>

      {/* ===================================================================== */}
      {/* VISTA DESTACADA: ACTIVIDADES DE LA SEMANA (SIN PERDERSE EN CUADRITOS) */}
      {/* ===================================================================== */}
      {!hideUpcomingStrip && (
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-cyan-500/30 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
              📋 Actividades Programadas para tus Próximos 7 Días
            </span>
            <span className="text-[11px] text-slate-400">
              Toca cualquier día para verlo en el calendario
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {upcomingAgenda.map((item) => (
              <button
                key={item.dateIso}
                type="button"
                onClick={() => setSelectedDayIso(item.dateIso)}
                className={`p-3 rounded-xl border text-left transition-all ${selectedDayIso === item.dateIso
                  ? 'ring-2 ring-cyan-500 bg-white dark:bg-slate-900 border-cyan-500'
                  : item.isToday
                    ? 'bg-cyan-50/70 dark:bg-cyan-950/40 border-cyan-400'
                    : item.isSabbathRest || item.isRestDay
                      ? 'bg-indigo-50/40 dark:bg-indigo-950/20 border-indigo-200/60 dark:border-indigo-900/50'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                  }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="text-[10px] font-black uppercase px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
                    {item.relativeLabel}
                  </span>
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 capitalize truncate">
                    {item.dateFormatted}
                  </span>
                </div>

                {item.isSabbathRest || item.isRestDay ? (
                  <p className="text-xs font-bold text-indigo-600 dark:text-indigo-300">
                    {item.isSabbathRest ? '🕊️ Shabat — Día de Descanso' : '🧘 Día Libre'}
                  </p>
                ) : (
                  <div className="space-y-1 text-xs">
                    <p className="font-black text-slate-900 dark:text-white truncate">
                      📚 {item.subjectName} ({item.subjectWeight}%)
                    </p>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300">
                      💡 <strong>{item.mashalCount} Retos</strong> + 🃏 <strong>Flashcards 5s</strong> + ⚡ <strong>{item.microSprintQuestions} Micro</strong>
                    </p>
                    {item.isRevanchaDay && (
                      <p className="text-[11px] font-black text-rose-600 dark:text-rose-400">
                        ⚔️ + Simulacro de Revancha & Cuaderno de Trampas
                      </p>
                    )}
                    {item.isOfficialSimDay && (
                      <p className="text-[11px] font-black text-emerald-600 dark:text-emerald-400">
                        📝 + Simulador Oficial Completo
                      </p>
                    )}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Grilla Mensual (8 columnas) */}
        <div className="lg:col-span-8 min-w-0">
          <div className="grid grid-cols-7 gap-1 sm:gap-1.5 mb-1.5">
            {WEEKDAY_HEADERS.map((h, idx) => (
              <div
                key={h.medium}
                className={`text-center text-[10px] font-black uppercase tracking-wider py-1 rounded-lg truncate ${idx === 5
                  ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50/70 dark:bg-indigo-950/30'
                  : 'text-slate-500 dark:text-slate-400'
                  }`}
              >
                <span className="sm:hidden">{h.short}</span>
                <span className="hidden sm:inline">{h.medium}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
            {scheduleCells.map((cell) => {
              const isSelected = cell.dateIso === selectedDayIso;
              const isSabbathRest = cell.isSabbath && !cell.isActiveStudyDay;

              let cellBg = 'bg-slate-50 dark:bg-slate-950/70 border-slate-200 dark:border-slate-800/80';
              if (!cell.isCurrentMonth) {
                cellBg = 'bg-slate-100/50 dark:bg-slate-950/30 border-slate-200/50 dark:border-slate-900 opacity-45';
              } else if (cell.isExamDate) {
                cellBg = 'bg-amber-100 dark:bg-amber-950/60 border-amber-500 ring-1 ring-amber-400/50';
              } else if (cell.isOfficialSimDay) {
                cellBg = 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700';
              } else if (cell.isRevanchaDay) {
                cellBg = 'bg-rose-50 dark:bg-rose-950/35 border-rose-400 dark:border-rose-700';
              } else if (isSabbathRest) {
                cellBg = 'bg-indigo-50/60 dark:bg-indigo-950/25 border-indigo-200 dark:border-indigo-900/60';
              } else if (cell.isToday) {
                cellBg = 'bg-cyan-50 dark:bg-cyan-950/50 border-cyan-500 ring-1 ring-cyan-400/50';
              }

              return (
                <button
                  key={cell.dateIso}
                  type="button"
                  onClick={() => setSelectedDayIso(cell.dateIso)}
                  className={`min-h-[66px] sm:min-h-[74px] p-1.5 rounded-xl border text-left flex flex-col justify-between transition-all hover:scale-[1.02] ${cellBg} ${isSelected ? 'ring-2 ring-cyan-500 shadow-md' : ''
                    }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className={`text-xs font-black ${cell.isToday
                      ? 'text-cyan-600 dark:text-cyan-300'
                      : cell.isExamDate
                        ? 'text-amber-700 dark:text-amber-300'
                        : 'text-slate-700 dark:text-slate-200'
                      }`}>
                      {cell.dayNumber}
                    </span>

                    {cell.isExamDate && <Flag className="w-3 h-3 text-amber-500 shrink-0" />}
                    {!cell.isExamDate && cell.isOfficialSimDay && (
                      <FileCheck2 className="w-3 h-3 text-emerald-500 shrink-0" />
                    )}
                    {!cell.isExamDate && !cell.isOfficialSimDay && cell.isRevanchaDay && (
                      <Swords className="w-3 h-3 text-rose-500 shrink-0" />
                    )}
                    {!cell.isExamDate && !cell.isOfficialSimDay && isSabbathRest && cell.isCurrentMonth && (
                      <span className="text-[10px]">🕊️</span>
                    )}
                  </div>

                  {/* Chip de contenido del día */}
                  <div className="w-full space-y-0.5 overflow-hidden">
                    {cell.isExamDate ? (
                      <span className="block text-[9px] font-black text-amber-800 dark:text-amber-300 truncate">
                        EXAMEN
                      </span>
                    ) : cell.isOfficialSimDay ? (
                      <span className="block text-[9px] font-black text-emerald-700 dark:text-emerald-300 truncate">
                        Sim. Oficial
                      </span>
                    ) : cell.isRevanchaDay ? (
                      <span className="block text-[9px] font-black text-rose-700 dark:text-rose-300 truncate">
                        ⚔️ Revancha
                      </span>
                    ) : isSabbathRest && cell.isCurrentMonth ? (
                      <span className="block text-[9px] font-semibold text-indigo-500 dark:text-indigo-300 truncate">
                        Shabat
                      </span>
                    ) : cell.assignedSubjectName && !cell.isPast ? (
                      <>
                        <span className="block text-[9px] font-bold text-slate-700 dark:text-slate-300 truncate">
                          {cell.assignedSubjectName.split(' ')[0]}
                        </span>
                        <span className="block text-[8px] font-black text-cyan-600 dark:text-cyan-400">
                          {cell.mashalCount} Mashal
                        </span>
                      </>
                    ) : null}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Panel Detalle del Día Seleccionado (4 columnas) */}
        <div className="lg:col-span-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-4">
          {selectedDayDetail ? (
            <>
              <div className="space-y-1 border-b border-slate-200 dark:border-slate-800 pb-3">
                <span className="text-[10px] font-black uppercase tracking-wider text-cyan-600 dark:text-cyan-400 block">
                  {selectedDayDetail.isToday ? '📅 Jornada de Hoy' : '📅 Detalle del Día'}
                </span>
                <h4 className="text-sm font-black text-slate-900 dark:text-white capitalize">
                  {new Date(`${selectedDayDetail.dateIso}T12:00:00`).toLocaleDateString('es-BO', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}
                </h4>
              </div>

              {selectedDayDetail.isExamDate ? (
                <div className="p-3.5 rounded-xl bg-amber-100 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-700 space-y-1">
                  <span className="text-xs font-black text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                    <Flag className="w-4 h-4" />
                    <span>¡Día del Examen Oficial!</span>
                  </span>
                  <p className="text-[11px] text-amber-900/80 dark:text-amber-200/80">
                    Meta fijada: <strong>{studyPlan.targetScore} pts</strong> para {career.careerName}.
                  </p>
                </div>
              ) : selectedDayDetail.isSabbath && !selectedDayDetail.isActiveStudyDay ? (
                <div className="p-3.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 space-y-2.5">
                  <span className="text-xs font-black text-indigo-800 dark:text-indigo-300 block">
                    🕊️ Shabat — Día de Descanso Guardado
                  </span>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    Por defecto los sábados quedan libres de estudio y simulacros. Si decides estudiar los sábados, puedes habilitarlo abajo.
                  </p>
                  <button
                    type="button"
                    onClick={onToggleSabbath}
                    className="w-full py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors"
                  >
                    Habilitar Sábados en Mi Plan
                  </button>
                </div>
              ) : selectedDayDetail.isPast && !selectedDayDetail.isToday ? (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Fecha pasada. Selecciona hoy o un día futuro para ver tu carga asignada o fijarlo como fecha de examen.
                </p>
              ) : !selectedDayDetail.isActiveStudyDay ? (
                <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                    Día de Descanso Programado
                  </span>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    No marcaste "{selectedDayDetail.dayCode}" como día activo en tu semana.
                  </p>
                </div>
              ) : (
                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">
                      Materia Principal Asignada
                    </span>
                    <strong className="text-slate-900 dark:text-white block">
                      {selectedDayDetail.assignedSubjectName || career.subjectWeights[0]?.name}
                    </strong>
                    {selectedDayDetail.assignedSubjectWeight && (
                      <span className="text-[11px] text-cyan-600 dark:text-cyan-400 font-bold">
                        Ponderación oficial: {selectedDayDetail.assignedSubjectWeight}%
                      </span>
                    )}
                  </div>

                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-cyan-500" />
                        <span>Retos:</span>
                      </span>
                      <strong className="text-slate-900 dark:text-white">{selectedDayDetail.mashalCount} retos</strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                        <Zap className="w-3.5 h-3.5 text-amber-500" />
                        <span>Flashcards 5s + Formulario:</span>
                      </span>
                      <strong className="text-amber-600 dark:text-amber-400">Ráfaga 40s incluida</strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-amber-500" />
                        <span>Dedicación estimada:</span>
                      </span>
                      <strong className="text-slate-900 dark:text-white">{selectedDayDetail.estimatedMinutes} min</strong>
                    </div>
                  </div>

                  {selectedDayDetail.isRevanchaDay && (
                    <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-700 space-y-2">
                      <span className="text-xs font-black text-rose-800 dark:text-rose-300 flex items-center gap-1.5">
                        <Swords className="w-4 h-4" />
                        <span>⚔️ Día de Limpieza: Trampas & Revancha</span>
                      </span>
                      <p className="text-[11px] text-rose-900/85 dark:text-rose-200/85 leading-relaxed">
                        Programado 1 día hábil antes de tu Simulador Oficial para derrotar las trampas acumuladas en tu Cuaderno.
                      </p>
                      {onLaunchRevanchaSim && (
                        <button
                          type="button"
                          onClick={onLaunchRevanchaSim}
                          className="w-full py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black transition-colors"
                        >
                          Ir a Simulacro de Revancha →
                        </button>
                      )}
                    </div>
                  )}

                  {selectedDayDetail.isOfficialSimDay && (
                    <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700 space-y-2">
                      <span className="text-xs font-black text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                        <FileCheck2 className="w-4 h-4" />
                        <span>¡Toca Simulador Oficial!</span>
                      </span>
                      <p className="text-[11px] text-emerald-900/80 dark:text-emerald-200/80">
                        Evaluación cronometrada completa ({career.typicalExamDurationMinutes} min) para recalibrar tu brecha.
                      </p>
                      {onLaunchOfficialSim && selectedDayDetail.isToday && (
                        <button
                          type="button"
                          onClick={onLaunchOfficialSim}
                          className="w-full py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition-colors"
                        >
                          Rendir Simulador Hoy
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Acción Rápida: Fijar como Fecha del Examen */}
              {!selectedDayDetail.isPast && !selectedDayDetail.isExamDate && (
                <button
                  type="button"
                  onClick={() => onSelectExamDate(selectedDayDetail.dateIso)}
                  className="w-full py-2.5 px-3 rounded-xl bg-slate-200/80 dark:bg-slate-800 hover:bg-amber-400 hover:text-slate-950 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>Fijar este día como Fecha de Examen</span>
                </button>
              )}
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
};
