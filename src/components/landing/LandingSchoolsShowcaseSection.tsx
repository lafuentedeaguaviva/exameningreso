import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Layers, Sparkles } from 'lucide-react';
import { CampsCurriculumService } from '../../domain/services/campsCurriculumService';
import { DesignTokens } from '../../styles/designTokens';
import { CampSchoolId } from '../../types/camps';

interface LandingSchoolsShowcaseSectionProps {
  readonly onStartFree: () => void;
}

export const LandingSchoolsShowcaseSection: React.FC<LandingSchoolsShowcaseSectionProps> = ({
  onStartFree
}) => {
  const schools = useMemo(() => CampsCurriculumService.getSchools(), []);
  const [selectedSchoolId, setSelectedSchoolId] = useState<CampSchoolId>(
    schools[0]?.id ?? 'ESC_MATEMATICAS'
  );

  const selectedSchool =
    schools.find(s => s.id === selectedSchoolId) ?? schools[0];
  const campRoutes = useMemo(
    () => (selectedSchool ? CampsCurriculumService.getCampRoutes(selectedSchool.id) : []),
    [selectedSchool]
  );

  if (!selectedSchool) return null;

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Explora las {schools.length} Escuelas paso a paso</span>
        </span>
        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Desde Matemáticas desde cero hasta Física, Química e Idiomas
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Toca una escuela para ver sus campamentos ordenados por nivel, con micro-lecciones, pizarra táctil y Diploma PDF.
        </p>
      </div>

      {/* Selector de las 7 Escuelas */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
        {schools.map(school => {
          const isActive = school.id === selectedSchool.id;
          return (
            <button
              key={school.id}
              type="button"
              onClick={() => setSelectedSchoolId(school.id)}
              className={`px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-black flex items-center gap-2 transition-all ${
                isActive
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 shadow-lg scale-[1.02]'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-cyan-500/50'
              }`}
            >
              <span className="text-base leading-none">{school.emoji}</span>
              <span>{school.name.replace('Escuela de ', '')}</span>
            </button>
          );
        })}
      </div>

      {/* Tarjeta de detalle de la escuela seleccionada */}
      <div className={`${DesignTokens.surface.card} rounded-3xl overflow-hidden border-2 border-slate-200/90 dark:border-slate-800`}>
        <div className={`h-2 w-full bg-gradient-to-r ${selectedSchool.accentClass}`} />

        <div className="p-5 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl sm:text-3xl">{selectedSchool.emoji}</span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  {selectedSchool.name}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {selectedSchool.tagline}
              </p>
            </div>

            <button
              type="button"
              onClick={onStartFree}
              className={`shrink-0 min-h-[44px] px-5 py-2.5 rounded-2xl text-xs sm:text-sm flex items-center justify-center gap-2 ${DesignTokens.button.primaryCyan}`}
            >
              <span>Probar {selectedSchool.name.replace('Escuela de ', '')} gratis</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {campRoutes.map(route => (
              <div
                key={route.id}
                className="rounded-2xl p-4 bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between gap-2.5"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-lg bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
                      {route.suggestedGrade}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
                      <Layers className="w-3 h-3" />
                      {route.durationWeeks} sem
                    </span>
                  </div>
                  <h4 className="text-sm font-black text-slate-900 dark:text-white leading-snug">
                    {route.name}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                    {route.description}
                  </p>
                </div>

                <div className="pt-1 flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                  <BookOpen className="w-3.5 h-3.5 shrink-0" />
                  <span>Micro-lección + Práctica + Diploma PDF</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
