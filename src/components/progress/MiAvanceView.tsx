import React, { useEffect, useMemo, useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Calendar,
  Award,
  Target,
  Cloud,
  CloudOff,
  RefreshCw,
  Clock,
  CheckCircle2,
  Play,
  Sparkles,
  BarChart3
} from 'lucide-react';
import { DesignTokens } from '../../styles/designTokens';
import { ProgressHistoryService } from '../../domain/services/progressHistoryService';
import {
  ProgressActivityType,
  ProgressDateRange,
  ProgressHistoryEntry
} from '../../types/progressHistory';

interface MiAvanceViewProps {
  readonly careerId: string;
  readonly careerName: string;
  readonly institutionAcronym: string;
  readonly cutoffScore: number;
  readonly refreshNonce?: number;
  readonly inspectUserId?: string | null;
  readonly onLaunchSimulator?: () => void;
  readonly onLaunchDiagnostic?: () => void;
}

const ACTIVITY_META: Readonly<
  Record<ProgressActivityType, { readonly label: string; readonly badgeClass: string }>
> = {
  SIMULACRO: {
    label: 'Simulacro',
    badgeClass: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30'
  },
  DIAGNOSTICO: {
    label: 'Diagnóstico',
    badgeClass: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30'
  },
  SPRINT: {
    label: 'Sprint',
    badgeClass: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
  },
  REVANCHA: {
    label: 'Revancha',
    badgeClass: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30'
  },
  ARENA: {
    label: 'Arena 9PM',
    badgeClass: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30'
  }
};

const DATE_RANGES: ReadonlyArray<{ readonly id: ProgressDateRange; readonly label: string }> = [
  { id: '7D', label: '7 días' },
  { id: '30D', label: '30 días' },
  { id: 'ALL', label: 'Todo' }
];

function formatShortDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('es-BO', {
      day: '2-digit',
      month: 'short'
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

function formatFullDateTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat('es-BO', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function formatDuration(seconds: number): string {
  if (!seconds || seconds <= 0) return '—';
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs}s`;
  return secs > 0 ? `${mins}m ${secs}s` : `${mins} min`;
}

export const MiAvanceView: React.FC<MiAvanceViewProps> = ({
  careerId,
  careerName,
  institutionAcronym,
  cutoffScore,
  refreshNonce = 0,
  inspectUserId = null,
  onLaunchSimulator,
  onLaunchDiagnostic
}) => {
  const [entries, setEntries] = useState<ReadonlyArray<ProgressHistoryEntry>>(() =>
    inspectUserId ? [] : ProgressHistoryService.getLocalEntriesForCareer(careerId)
  );
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [dataSource, setDataSource] = useState<'SUPABASE' | 'LOCAL_CACHE'>('LOCAL_CACHE');
  const [syncError, setSyncError] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState<ProgressDateRange>('30D');
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(null);

  const loadHistory = async () => {
    setIsLoading(true);
    setSyncError(null);
    const result = await ProgressHistoryService.fetchHistoryForCareer(careerId, inspectUserId);
    setEntries(result.entries);
    setDataSource(result.source);
    setSyncError(result.errorMessage ?? null);
    setIsLoading(false);
  };

  useEffect(() => {
    setEntries(inspectUserId ? [] : ProgressHistoryService.getLocalEntriesForCareer(careerId));
    setSelectedSubject(null);
    setSelectedEntryId(null);
    loadHistory();
  }, [careerId, refreshNonce, inspectUserId]);

  const filteredEntries = useMemo(
    () => ProgressHistoryService.filterEntries(entries, dateRange, selectedSubject),
    [entries, dateRange, selectedSubject]
  );

  const summary = useMemo(
    () =>
      ProgressHistoryService.computeImprovementSummary(
        entries,
        filteredEntries,
        cutoffScore,
        selectedSubject
      ),
    [entries, filteredEntries, cutoffScore, selectedSubject]
  );

  // Punto activo seleccionado en el gráfico (por defecto el más reciente)
  const activeEntry = useMemo(() => {
    if (filteredEntries.length === 0) return null;
    if (selectedEntryId) {
      const found = filteredEntries.find(e => e.id === selectedEntryId);
      if (found) return found;
    }
    return filteredEntries[filteredEntries.length - 1];
  }, [filteredEntries, selectedEntryId]);

  // Geometría del gráfico SVG responsivo
  const chartGeometry = useMemo(() => {
    const width = 640;
    const height = 220;
    const padLeft = 36;
    const padRight = 20;
    const padTop = 18;
    const padBottom = 30;
    const usableW = width - padLeft - padRight;
    const usableH = height - padTop - padBottom;

    const toY = (val: number) => padTop + (1 - Math.max(0, Math.min(100, val)) / 100) * usableH;

    const points = filteredEntries.map((entry, idx) => {
      const score = ProgressHistoryService.getScoreForEntry(entry, selectedSubject);
      const x =
        filteredEntries.length === 1
          ? padLeft + usableW / 2
          : padLeft + (idx / (filteredEntries.length - 1)) * usableW;
      const y = toY(score);
      return { entry, score: Math.round(score), x, y };
    });

    const polyline = points.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const baselineY = padTop + usableH;
    const areaPath =
      points.length >= 2
        ? `M ${points[0].x.toFixed(1)},${baselineY.toFixed(1)} L ${points
            .map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
            .join(' L ')} L ${points[points.length - 1].x.toFixed(1)},${baselineY.toFixed(1)} Z`
        : '';

    return {
      width,
      height,
      padLeft,
      padRight,
      padTop,
      padBottom,
      baselineY,
      cutoffY: toY(cutoffScore),
      gridLines: [0, 25, 50, 75, 100].map(v => ({ value: v, y: toY(v) })),
      points,
      polyline,
      areaPath
    };
  }, [filteredEntries, selectedSubject, cutoffScore]);

  // Historial en orden inverso (más reciente primero) con delta respecto al anterior
  const timelineItems = useMemo(() => {
    return filteredEntries
      .map((entry, idx) => {
        const currentScore = Math.round(
          ProgressHistoryService.getScoreForEntry(entry, selectedSubject)
        );
        const prevScore =
          idx > 0
            ? Math.round(
                ProgressHistoryService.getScoreForEntry(filteredEntries[idx - 1], selectedSubject)
              )
            : null;
        const delta = prevScore !== null ? currentScore - prevScore : null;
        return { entry, currentScore, delta };
      })
      .reverse();
  }, [filteredEntries, selectedSubject]);

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Encabezado y estado de sincronización con Base de Datos */}
      <div className={`${DesignTokens.surface.card} rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3`}>
        <div className="min-w-0 space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30">
              <TrendingUp className="w-3 h-3" />
              <span>Mi Avance · {institutionAcronym}</span>
            </span>
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                dataSource === 'SUPABASE'
                  ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
            >
              {dataSource === 'SUPABASE' ? (
                <>
                  <Cloud className="w-3 h-3" />
                  <span>Guardado en base de datos</span>
                </>
              ) : (
                <>
                  <CloudOff className="w-3 h-3" />
                  <span>Caché local</span>
                </>
              )}
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white truncate">
            Historial y mejora en {careerName}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Cada simulacro, diagnóstico, sprint o revancha queda registrado por fecha para medir tu progreso real.
          </p>
        </div>

        <button
          type="button"
          onClick={loadHistory}
          disabled={isLoading}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 ${DesignTokens.button.secondary}`}
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          <span>{isLoading ? 'Sincronizando...' : 'Actualizar'}</span>
        </button>
      </div>

      {syncError && (
        <div className="px-4 py-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs font-semibold">
          Mostrando tu historial local mientras se restablece la sincronización en la nube ({syncError}).
        </div>
      )}

      {/* Estado Vacío */}
      {!isLoading && entries.length === 0 ? (
        <div className={`${DesignTokens.surface.card} rounded-3xl p-7 sm:p-10 text-center space-y-4`}>
          <div className="w-14 h-14 mx-auto rounded-2xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
            <BarChart3 className="w-7 h-7" />
          </div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
              Aún no tienes registros en tu historial
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Completa tu primer diagnóstico, sprint diario o simulacro oficial para trazar tu curva de mejora por fecha y comparar tus resultados con la nota de corte (~{cutoffScore} pts).
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-1">
            {onLaunchDiagnostic && (
              <button
                type="button"
                onClick={onLaunchDiagnostic}
                className={`w-full sm:w-auto px-5 py-3 rounded-2xl text-xs sm:text-sm inline-flex items-center justify-center gap-2 ${DesignTokens.button.primaryCyan}`}
              >
                <Sparkles className="w-4 h-4" />
                <span>Hacer diagnóstico rápido</span>
              </button>
            )}
            {onLaunchSimulator && (
              <button
                type="button"
                onClick={onLaunchSimulator}
                className={`w-full sm:w-auto px-5 py-3 rounded-2xl text-xs sm:text-sm inline-flex items-center justify-center gap-2 ${DesignTokens.button.secondary}`}
              >
                <Play className="w-4 h-4" />
                <span>Ir al Simulador Oficial</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          {/* Tarjetas KPI de Mejora */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className={`${DesignTokens.surface.card} rounded-2xl p-4 space-y-1`}>
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5 text-cyan-500" />
                <span>Mejora acumulada</span>
              </span>
              <div className="flex items-baseline gap-1.5">
                <span
                  className={`text-2xl font-black ${
                    summary.deltaPts > 0
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : summary.deltaPts < 0
                      ? 'text-rose-600 dark:text-rose-400'
                      : 'text-slate-800 dark:text-slate-200'
                  }`}
                >
                  {summary.totalSessions < 2
                    ? 'Base'
                    : summary.deltaPts > 0
                    ? `+${summary.deltaPts} pts`
                    : `${summary.deltaPts} pts`}
                </span>
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block truncate">
                {summary.totalSessions >= 2 && summary.firstScore !== null && summary.latestScore !== null
                  ? `De ${summary.firstScore}% a ${summary.latestScore}%`
                  : 'Registra 2+ sesiones'}
              </span>
            </div>

            <div className={`${DesignTokens.surface.card} rounded-2xl p-4 space-y-1`}>
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-amber-500" />
                <span>Mejor puntaje</span>
              </span>
              <span className="text-2xl font-black text-slate-900 dark:text-white block">
                {summary.bestScore !== null ? `${summary.bestScore}%` : '—'}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block truncate">
                {summary.totalSessions} {summary.totalSessions === 1 ? 'sesión' : 'sesiones'} en rango
              </span>
            </div>

            <div className={`${DesignTokens.surface.card} rounded-2xl p-4 space-y-1`}>
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <Target className="w-3.5 h-3.5 text-emerald-500" />
                <span>Vs. Meta (~{cutoffScore} pts)</span>
              </span>
              <span
                className={`text-2xl font-black block ${
                  summary.distanceToCutoff === null
                    ? 'text-slate-500'
                    : summary.distanceToCutoff >= 0
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                {summary.distanceToCutoff === null
                  ? '—'
                  : summary.distanceToCutoff >= 0
                  ? `+${summary.distanceToCutoff} pts`
                  : `${summary.distanceToCutoff} pts`}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block truncate">
                {summary.distanceToCutoff !== null && summary.distanceToCutoff >= 0
                  ? 'Por encima del corte'
                  : 'Brecha por cerrar'}
              </span>
            </div>

            <div className={`${DesignTokens.surface.card} rounded-2xl p-4 space-y-1`}>
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-violet-500" />
                <span>Promedio 7 días</span>
              </span>
              <span className="text-2xl font-black text-slate-900 dark:text-white block">
                {summary.recent7dAverage !== null ? `${summary.recent7dAverage}%` : '—'}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block truncate">
                {summary.topImprovedSubject
                  ? `Top: ${summary.topImprovedSubject.subjectName} (+${summary.topImprovedSubject.deltaPct}%)`
                  : 'Consistencia semanal'}
              </span>
            </div>
          </div>

          {/* Gráfico Principal de Evolución por Fecha */}
          <div className={`${DesignTokens.surface.card} rounded-3xl p-4 sm:p-6 space-y-4`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
                  Curva de avance por fecha
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Toca cualquier punto para ver el detalle exacto de esa fecha.
                </p>
              </div>

              {/* Filtros de rango */}
              <div className="inline-flex p-1 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 self-start">
                {DATE_RANGES.map(r => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setDateRange(r.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                      dateRange === r.id
                        ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Filtro por materia (si hay desglose registrado) */}
            {summary.availableSubjects.length > 0 && (
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                <button
                  type="button"
                  onClick={() => setSelectedSubject(null)}
                  className={`px-3 py-1 rounded-full text-[11px] font-extrabold shrink-0 border transition-all ${
                    selectedSubject === null
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-transparent'
                      : 'bg-slate-100 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  Puntaje General
                </button>
                {summary.availableSubjects.map(sub => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSelectedSubject(sub)}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold shrink-0 border transition-all ${
                      selectedSubject === sub
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-black'
                        : 'bg-slate-100 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-cyan-500/50'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            )}

            {filteredEntries.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
                No hay registros en este rango de fechas. Prueba seleccionar <strong>Todo</strong>.
              </div>
            ) : (
              <div className="space-y-4">
                {/* SVG Responsivo */}
                <div className="w-full overflow-x-auto">
                  <svg
                    viewBox={`0 0 ${chartGeometry.width} ${chartGeometry.height}`}
                    className="w-full min-w-[320px] h-auto select-none"
                    role="img"
                    aria-label="Gráfico de avance por fecha"
                  >
                    <defs>
                      <linearGradient id="selahAvanceAreaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>

                    {/* Líneas horizontales de guía */}
                    {chartGeometry.gridLines.map(gl => (
                      <g key={gl.value}>
                        <line
                          x1={chartGeometry.padLeft}
                          y1={gl.y}
                          x2={chartGeometry.width - chartGeometry.padRight}
                          y2={gl.y}
                          stroke="currentColor"
                          className="text-slate-200 dark:text-slate-800"
                          strokeWidth="1"
                        />
                        <text
                          x={chartGeometry.padLeft - 8}
                          y={gl.y + 3.5}
                          textAnchor="end"
                          className="fill-slate-400 text-[10px] font-bold"
                        >
                          {gl.value}
                        </text>
                      </g>
                    ))}

                    {/* Línea de meta / puntaje de corte */}
                    <line
                      x1={chartGeometry.padLeft}
                      y1={chartGeometry.cutoffY}
                      x2={chartGeometry.width - chartGeometry.padRight}
                      y2={chartGeometry.cutoffY}
                      stroke="#10b981"
                      strokeDasharray="5 4"
                      strokeWidth="1.5"
                    />
                    <text
                      x={chartGeometry.width - chartGeometry.padRight}
                      y={Math.max(12, chartGeometry.cutoffY - 5)}
                      textAnchor="end"
                      className="fill-emerald-600 dark:fill-emerald-400 text-[10px] font-black"
                    >
                      Meta {cutoffScore} pts
                    </text>

                    {/* Área y curva */}
                    {chartGeometry.areaPath && (
                      <path d={chartGeometry.areaPath} fill="url(#selahAvanceAreaGrad)" />
                    )}
                    {chartGeometry.points.length >= 2 && (
                      <polyline
                        fill="none"
                        stroke="#06b6d4"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={chartGeometry.polyline}
                      />
                    )}

                    {/* Puntos interactivos */}
                    {chartGeometry.points.map((pt, idx) => {
                      const isSelected = activeEntry?.id === pt.entry.id;
                      const showLabel =
                        chartGeometry.points.length <= 7 ||
                        idx === 0 ||
                        idx === chartGeometry.points.length - 1 ||
                        idx % Math.ceil(chartGeometry.points.length / 6) === 0;

                      return (
                        <g
                          key={pt.entry.id}
                          onClick={() => setSelectedEntryId(pt.entry.id)}
                          className="cursor-pointer"
                        >
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={isSelected ? 11 : 8}
                            fill="#06b6d4"
                            fillOpacity={isSelected ? 0.25 : 0}
                          />
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={isSelected ? 5.5 : 4}
                            className={
                              isSelected
                                ? 'fill-cyan-400 stroke-slate-950 dark:stroke-white'
                                : 'fill-white dark:fill-slate-950 stroke-cyan-500'
                            }
                            strokeWidth="2.5"
                          />
                          {showLabel && (
                            <text
                              x={pt.x}
                              y={chartGeometry.height - 8}
                              textAnchor="middle"
                              className="fill-slate-500 dark:fill-slate-400 text-[10px] font-bold"
                            >
                              {formatShortDate(pt.entry.recordedAt)}
                            </text>
                          )}
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Detalle del punto seleccionado */}
                {activeEntry && (
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border ${
                          ACTIVITY_META[activeEntry.activityType].badgeClass
                        }`}
                      >
                        {ACTIVITY_META[activeEntry.activityType].label}
                      </span>
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                        {formatFullDateTime(activeEntry.recordedAt)}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-bold text-slate-600 dark:text-slate-300 flex-wrap">
                      <span className="text-cyan-700 dark:text-cyan-300 font-black text-sm">
                        {Math.round(
                          ProgressHistoryService.getScoreForEntry(activeEntry, selectedSubject)
                        )}
                        %
                      </span>
                      {activeEntry.totalQuestions > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                          {activeEntry.correctAnswers}/{activeEntry.totalQuestions} aciertos
                        </span>
                      )}
                      {activeEntry.durationSeconds > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {formatDuration(activeEntry.durationSeconds)}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {filteredEntries.length === 1 && (
                  <p className="text-[11px] text-center text-slate-500 dark:text-slate-400">
                    Este es tu punto de partida. Completa una sesión más para ver tu línea de progreso y cuánto subiste.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Comparativa Antes vs. Ahora por Materia */}
          {summary.subjectDeltas.length > 0 && (
            <div className={`${DesignTokens.surface.card} rounded-3xl p-4 sm:p-6 space-y-4`}>
              <div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
                  Mejora por materia (Inicio vs. Último)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Compara tu primer resultado registrado con el más reciente en cada materia.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {summary.subjectDeltas.map(sub => (
                  <div
                    key={sub.subjectName}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
                        {sub.subjectName}
                      </span>
                      <span
                        className={`text-xs font-black shrink-0 ${
                          sub.deltaPct > 0
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : sub.deltaPct < 0
                            ? 'text-rose-600 dark:text-rose-400'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {sub.sessionsCount < 2
                          ? `${sub.latestPct}%`
                          : sub.deltaPct > 0
                          ? `+${sub.deltaPct}% (${sub.latestPct}%)`
                          : `${sub.deltaPct}% (${sub.latestPct}%)`}
                      </span>
                    </div>

                    <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden relative">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-teal-400 transition-all duration-500"
                        style={{ width: `${sub.latestPct}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span>Inicio: {sub.firstPct}%</span>
                      <span>
                        {sub.sessionsCount} {sub.sessionsCount === 1 ? 'registro' : 'registros'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Línea de Tiempo de Sesiones */}
          <div className={`${DesignTokens.surface.card} rounded-3xl p-4 sm:p-6 space-y-4`}>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
                Historial detallado por fecha
              </h3>
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {timelineItems.length} {timelineItems.length === 1 ? 'registro' : 'registros'}
              </span>
            </div>

            <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
              {timelineItems.map(({ entry, currentScore, delta }) => {
                const meta = ACTIVITY_META[entry.activityType];
                const isSelected = activeEntry?.id === entry.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setSelectedEntryId(entry.id)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-cyan-500/10 border-cyan-500/40'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-cyan-500/30'
                    }`}
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-black border ${meta.badgeClass}`}
                        >
                          {meta.label}
                        </span>
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                          {formatFullDateTime(entry.recordedAt)}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400 flex-wrap">
                        {entry.totalQuestions > 0 && (
                          <span>
                            {entry.correctAnswers}/{entry.totalQuestions} correctas
                          </span>
                        )}
                        {entry.durationSeconds > 0 && (
                          <span>{formatDuration(entry.durationSeconds)}</span>
                        )}
                        <span>
                          {entry.syncStatus === 'SYNCED' ? 'En la nube' : 'Pendiente de sincronizar'}
                        </span>
                      </div>
                    </div>

                    <div className="text-right shrink-0 space-y-0.5">
                      <span className="text-base font-black text-slate-900 dark:text-white block">
                        {currentScore}%
                      </span>
                      {delta !== null && (
                        <span
                          className={`inline-flex items-center gap-0.5 text-[11px] font-black ${
                            delta > 0
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : delta < 0
                              ? 'text-rose-600 dark:text-rose-400'
                              : 'text-slate-400'
                          }`}
                        >
                          {delta > 0 ? (
                            <TrendingUp className="w-3 h-3" />
                          ) : delta < 0 ? (
                            <TrendingDown className="w-3 h-3" />
                          ) : (
                            <Minus className="w-3 h-3" />
                          )}
                          <span>{delta > 0 ? `+${delta}` : delta} pts</span>
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
