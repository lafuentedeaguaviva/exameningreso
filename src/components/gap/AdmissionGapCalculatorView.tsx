import React, { useState, useMemo, useEffect } from 'react';
import { BOLIVIAN_INSTITUTIONS_CATALOG } from '../../data/catalog';
import { CareerAdmissionTarget, BolivianInstitution } from '../../types/admissions';
import { SubjectScoreInput } from '../../types/gap';
import { AdmissionGapCalculator } from '../../domain/services/admissionGapCalculator';
import { Badge, BadgeVariant } from '../common/Badge';
import {
  Calculator,
  Target,
  TrendingUp,
  Zap,
  Clock
} from 'lucide-react';

interface AdmissionGapCalculatorViewProps {
  readonly initialCareerId?: string;
  readonly hideCareerSelector?: boolean;
}

export const AdmissionGapCalculatorView: React.FC<AdmissionGapCalculatorViewProps> = ({
  initialCareerId,
  hideCareerSelector = false
}) => {
  const initialResolvedInst = useMemo(() => {
    if (!initialCareerId) return 'umsa-la-paz';
    const found = BOLIVIAN_INSTITUTIONS_CATALOG.find(i => i.careers.some(c => c.id === initialCareerId));
    return found?.id || 'umsa-la-paz';
  }, [initialCareerId]);

  // Selector de Institución y Carrera
  const [selectedInstId, setSelectedInstId] = useState<string>(initialResolvedInst);
  const [selectedCareerId, setSelectedCareerId] = useState<string>(initialCareerId || 'umsa-medicina');

  useEffect(() => {
    if (initialCareerId) {
      setSelectedCareerId(initialCareerId);
      const found = BOLIVIAN_INSTITUTIONS_CATALOG.find(i => i.careers.some(c => c.id === initialCareerId));
      if (found) setSelectedInstId(found.id);
    }
  }, [initialCareerId]);

  const currentInstitution = useMemo<BolivianInstitution>(() => {
    return BOLIVIAN_INSTITUTIONS_CATALOG.find(i => i.id === selectedInstId) || BOLIVIAN_INSTITUTIONS_CATALOG[0];
  }, [selectedInstId]);

  const currentCareer = useMemo<CareerAdmissionTarget>(() => {
    return currentInstitution.careers.find(c => c.id === selectedCareerId) || currentInstitution.careers[0];
  }, [currentInstitution, selectedCareerId]);

  // Estado de respuestas por materia
  const [subjectScores, setSubjectScores] = useState<Record<string, number>>({
    bio: 24, // 24 aciertos de 35 (68%)
    qui: 18, // 18 de 30 (60%)
    fis: 11, // 11 de 20 (55%)
    len: 12  // 12 de 15 (80%)
  });

  const [avgTimeSeconds, setAvgTimeSeconds] = useState<number>(85);

  const handleScoreChange = (subjectId: string, val: number, maxCount: number) => {
    const clamped = Math.max(0, Math.min(maxCount, val));
    setSubjectScores(prev => ({
      ...prev,
      [subjectId]: clamped
    }));
  };

  // Convertir a SubjectScoreInput para el motor AGI
  const inputs: ReadonlyArray<SubjectScoreInput> = useMemo(() => {
    return currentCareer.subjectWeights.map(w => {
      const correct = subjectScores[w.subjectId] ?? Math.round(w.defaultQuestionCount * 0.65);
      return {
        subjectId: w.subjectId,
        subjectName: w.name,
        weightPercentage: w.weightPercentage,
        correctCount: correct,
        totalQuestions: w.defaultQuestionCount,
        averageSecondsPerQuestion: avgTimeSeconds,
        conceptualErrorsCount: Math.round((w.defaultQuestionCount - correct) * 0.6)
      };
    });
  }, [currentCareer, subjectScores, avgTimeSeconds]);

  // Cálculo AGI instantáneo
  const gapResult = useMemo(() => {
    return AdmissionGapCalculator.calculate(currentCareer, inputs);
  }, [currentCareer, inputs]);

  const getPriorityBadge = (priority: string): { text: string; variant: BadgeVariant } => {
    switch (priority) {
      case 'URGENTE':
        return { text: 'Urgente (+pts)', variant: 'red' };
      case 'ALTA':
        return { text: 'Alta Prioridad', variant: 'gold' };
      case 'MODERADA':
        return { text: 'En Rango', variant: 'cyan' };
      default:
        return { text: 'Dominada', variant: 'green' };
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fadeIn">
      {/* Encabezado Unificado Selah */}
      <header className="relative overflow-hidden p-4 sm:p-7 rounded-3xl selah-card space-y-4">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400" />
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-cyan-400/10 blur-3xl pointer-events-none" />

        <div className="relative space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-800 dark:text-cyan-300 text-[11px] font-black uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
            <span>Algoritmo AGI (Admission Gap Index)</span>
          </div>
          <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Calculadora de Brecha de Aprobación
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm max-w-3xl leading-relaxed">
            Simula tus aciertos por materia y conoce la distancia matemática exacta respecto a la <strong>nota mínima histórica de referencia</strong> de tu carrera objetivo en Bolivia.
          </p>
        </div>
      </header>

      {/* Selectores de Universidad y Carrera */}
      {hideCareerSelector ? (
        <section className="p-4 sm:p-5 rounded-3xl selah-card flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400 block">
              Meta Calibrada:
            </span>
            <span className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white truncate block">
              {currentCareer.careerName} ({currentInstitution.acronym})
            </span>
          </div>
          <div className="text-left sm:text-right shrink-0">
            <span className="text-xs font-black text-amber-700 dark:text-amber-400 block">
              Nota Mínima de Referencia: {currentCareer.historicalCutoffScore} pts
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              {currentCareer.subjectWeights.length} materias ponderadas
            </span>
          </div>
        </section>
      ) : (
        <section className="p-4 sm:p-5 rounded-3xl selah-card grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="min-w-0">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1.5">
              1. Selecciona la Universidad / Instituto:
            </label>
            <select
              value={selectedInstId}
              onChange={(e) => {
                setSelectedInstId(e.target.value);
                const inst = BOLIVIAN_INSTITUTIONS_CATALOG.find(i => i.id === e.target.value);
                if (inst && inst.careers[0]) {
                  setSelectedCareerId(inst.careers[0].id);
                }
              }}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-xs sm:text-sm rounded-2xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 font-medium"
            >
              {BOLIVIAN_INSTITUTIONS_CATALOG.map(i => (
                <option key={i.id} value={i.id}>
                  {i.acronym} — {i.fullName} ({i.headquartersCity})
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1.5">
              2. Carrera Objetivo:
            </label>
            <select
              value={selectedCareerId}
              onChange={(e) => setSelectedCareerId(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-xs sm:text-sm rounded-2xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 font-medium"
            >
              {currentInstitution.careers.map(c => (
                <option key={c.id} value={c.id}>
                  {c.careerName} (Nota Mínima Histórica: {c.historicalCutoffScore} pts)
                </option>
              ))}
            </select>
          </div>
        </section>
      )}

      {/* Tacómetro / Resumen de la Brecha */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Tarjeta de Brecha Principal */}
        <div className={`p-5 sm:p-6 rounded-3xl border flex flex-col justify-between transition-all ${gapResult.isAdmitted
          ? 'bg-emerald-500/10 border-emerald-500/40 shadow-sm'
          : 'selah-card'
          }`}>
          <div>
            <span className="text-[11px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400 block">
              Distancia a la Nota Mínima
            </span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className={`text-3xl sm:text-5xl font-black tracking-tight ${gapResult.isAdmitted ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                }`}>
                {gapResult.gapScore > 0 ? `+${gapResult.gapScore}` : gapResult.gapScore}
              </span>
              <span className="text-slate-500 dark:text-slate-400 font-bold text-xs sm:text-sm">puntos</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Frente a la nota mínima de referencia de <strong className="text-slate-700 dark:text-slate-200">{gapResult.historicalCutoffScore} pts</strong> en {currentCareer.careerName}.
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400 font-medium">Proyección:</span>
            <Badge
              text={gapResult.isAdmitted ? 'Perfil Competitivo' : 'Bajo la Nota Mínima'}
              variant={gapResult.isAdmitted ? 'green' : 'red'}
            />
          </div>
        </div>

        {/* Probabilidad de Aprobación */}
        <div className="p-5 sm:p-6 rounded-3xl selah-card flex flex-col justify-between">
          <div>
            <span className="text-[11px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400 block">
              Probabilidad de Admisión Estimada
            </span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-3xl sm:text-5xl font-black text-cyan-600 dark:text-cyan-400 tracking-tight">
                {gapResult.admissionProbabilityPercentage}%
              </span>
              <span className="text-slate-500 dark:text-slate-400 font-bold text-xs sm:text-sm">estimación</span>
            </div>
            {/* Barra de progreso */}
            <div className="w-full bg-slate-100 dark:bg-slate-900 rounded-full h-2.5 mt-3 overflow-hidden border border-slate-200 dark:border-slate-800">
              <div
                className={`h-full transition-all duration-500 ${gapResult.admissionProbabilityPercentage > 75
                  ? 'bg-emerald-500'
                  : gapResult.admissionProbabilityPercentage > 45
                    ? 'bg-cyan-500'
                    : 'bg-rose-500'
                  }`}
                style={{ width: `${gapResult.admissionProbabilityPercentage}%` }}
              />
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Nota Ponderada Real:</span>
            <strong className="text-slate-700 dark:text-slate-200 font-bold">{gapResult.studentWeightedScore} / 100</strong>
          </div>
        </div>

        {/* Velocidad / Eficiencia de Tiempo */}
        <div className="p-5 sm:p-6 rounded-3xl selah-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400">
                Ritmo con el Reloj
              </span>
              <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            </div>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
                {avgTimeSeconds}s
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">promedio por pregunta</span>
            </div>
            <input
              type="range"
              min={45}
              max={150}
              step={5}
              value={avgTimeSeconds}
              onChange={(e) => setAvgTimeSeconds(Number(e.target.value))}
              className="w-full mt-3 accent-cyan-500 cursor-pointer"
            />
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between">
            <span>Agilidad Mental:</span>
            <strong className={gapResult.timeEfficiencyFactor < 1 ? 'text-amber-700 dark:text-amber-400' : 'text-emerald-700 dark:text-emerald-400'}>
              {(gapResult.timeEfficiencyFactor * 100).toFixed(0)}% retención bajo presión
            </strong>
          </div>
        </div>
      </section>

      {/* Plan de Mejora Rápida */}
      <section className="p-4 sm:p-6 selah-card rounded-3xl space-y-3 relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 to-teal-400" />
        <div className="flex items-center gap-2 text-cyan-800 dark:text-cyan-300 font-bold text-xs sm:text-sm">
          <Zap className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
          <span>Estrategia proyectoedu.cloud de Mejora Rápida</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
          {gapResult.prescriptiveRecommendation}
        </p>

        {!gapResult.isAdmitted && (
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300 bg-slate-50/90 dark:bg-slate-950/70 p-3 sm:p-3.5 rounded-2xl border border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center gap-1.5 font-bold text-amber-800 dark:text-amber-300 shrink-0">
              <Target className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>Ruta Sugerida:</span>
            </div>
            <span>
              Acierta aproximadamente <strong className="text-slate-900 dark:text-white font-bold">{gapResult.fastTrackPointsRecovery.requiredExtraHits} preguntas extra</strong> en{' '}
              <strong className="text-cyan-700 dark:text-cyan-300">{gapResult.fastTrackPointsRecovery.targetSubjects.join(' y ')}</strong> para proyectar tu distancia a la nota mínima a{' '}
              <strong className="text-emerald-700 dark:text-emerald-400 font-bold">+{Math.max(0, gapResult.fastTrackPointsRecovery.projectedNewGap)} pts</strong>.
            </span>
          </div>
        )}
      </section>

      {/* Ajuste de Desempeño por Materia */}
      <section className="p-4 sm:p-6 rounded-3xl selah-card space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-200/80 dark:border-slate-800">
          <div>
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              <span>Simulación de Aciertos por Materia Oficial</span>
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Ponderaciones oficiales de la {currentCareer.facultyName}
            </span>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Total Preguntas: <strong className="text-slate-700 dark:text-slate-200">{currentCareer.subjectWeights.reduce((a: number, b: any) => a + b.defaultQuestionCount, 0)}</strong>
          </span>
        </div>

        <div className="space-y-3.5">
          {currentCareer.subjectWeights.map(w => {
            const currentHits = subjectScores[w.subjectId] ?? Math.round(w.defaultQuestionCount * 0.65);
            const breakdown = gapResult.subjectsBreakdown.find(b => b.subjectId === w.subjectId);

            return (
              <div
                key={w.subjectId}
                className="p-3.5 sm:p-4 rounded-2xl bg-slate-50/90 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 space-y-2.5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">{w.name}</span>
                      <span className="text-[10px] sm:text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-800 dark:text-cyan-300 font-semibold border border-cyan-500/25">
                        Ponderación: {w.weightPercentage}%
                      </span>
                      {breakdown && (
                        <Badge
                          text={getPriorityBadge(breakdown.priorityLevel).text}
                          variant={getPriorityBadge(breakdown.priorityLevel).variant}
                        />
                      )}
                    </div>
                    {breakdown && (
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 block">
                        Aporte Ponderado: <strong className="text-slate-700 dark:text-slate-200 font-semibold">{breakdown.weightedScoreContribution} pts</strong> • Margen de rescate: <strong className="text-cyan-600 dark:text-cyan-400 font-semibold">+{breakdown.potentialPointsToRecover} pts</strong>
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                    <span className="text-xs text-slate-500 dark:text-slate-400">Aciertos:</span>
                    <input
                      type="number"
                      min={0}
                      max={w.defaultQuestionCount}
                      value={currentHits}
                      onChange={(e) => handleScoreChange(w.subjectId, Number(e.target.value), w.defaultQuestionCount)}
                      className="w-16 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-center text-xs sm:text-sm font-bold text-cyan-800 dark:text-cyan-300 rounded-xl py-1 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                    />
                    <span className="text-xs text-slate-500 font-bold">/ {w.defaultQuestionCount}</span>
                  </div>
                </div>

                {/* Slider */}
                <input
                  type="range"
                  min={0}
                  max={w.defaultQuestionCount}
                  value={currentHits}
                  onChange={(e) => handleScoreChange(w.subjectId, Number(e.target.value), w.defaultQuestionCount)}
                  className="w-full accent-cyan-500 cursor-pointer h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg"
                />
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
