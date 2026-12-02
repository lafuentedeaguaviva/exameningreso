import React, { useMemo, useState } from 'react';
import { BOLIVIAN_INSTITUTIONS_CATALOG } from '../../data/catalog';
import { CareerDetailWorkspaceView } from '../catalog/CareerDetailWorkspaceView';
import { AcademicSearchService } from '../../domain/services/academicSearchService';
import { SelectedCareerTarget } from '../../types/admissions';
import { School } from 'lucide-react';

interface StudentJourneyViewProps {
  readonly selectedCareerId: string;
  readonly onChangeCareer: (newCareerId: string) => void;
  readonly onLaunchFullSimulador?: () => void;
  readonly onLaunchBrechaView?: () => void;
  readonly onOpenNormalesHub?: () => void;
  readonly savedCareersList?: ReadonlyArray<SelectedCareerTarget>;
  readonly onToggleSaveCareer?: (target: SelectedCareerTarget) => void;
}

export const StudentJourneyView: React.FC<StudentJourneyViewProps> = ({
  selectedCareerId,
  onChangeCareer,
  savedCareersList: propSavedCareers,
  onToggleSaveCareer: propOnToggleSave
}) => {
  const [savedCareers, setSavedCareers] = useState<SelectedCareerTarget[]>(() => {
    return propSavedCareers ? [...propSavedCareers] : AcademicSearchService.getSavedCareersList();
  });

  const allCareers = useMemo(() => {
    return BOLIVIAN_INSTITUTIONS_CATALOG.flatMap(inst =>
      inst.careers.map(c => ({
        ...c,
        institutionAcronym: inst.acronym,
        city: inst.headquartersCity
      }))
    );
  }, []);

  const handleToggleSave = (target: SelectedCareerTarget) => {
    if (propOnToggleSave) {
      propOnToggleSave(target);
    } else {
      const isAlreadySaved = savedCareers.some(c => c.careerId === target.careerId);
      if (isAlreadySaved) {
        setSavedCareers(AcademicSearchService.removeCareerFromList(target.careerId));
      } else {
        setSavedCareers(AcademicSearchService.addCareerToList(target));
      }
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-fadeIn">
      {/* Selector Rápido de Meta / Carrera */}
      <section className="p-4 sm:p-5 rounded-3xl selah-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-2xl bg-cyan-500/15 text-cyan-700 dark:text-cyan-400 border border-cyan-500/30 flex items-center justify-center font-bold shrink-0">
            <School className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400 block">
              Tu Objetivo de Admisión Actual
            </span>
            <span className="text-sm font-extrabold text-slate-900 dark:text-white truncate block">
              Espacio de Estudio y Simulación Calibrada
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 min-w-0 w-full sm:w-auto">
          <select
            value={selectedCareerId}
            onChange={(e) => onChangeCareer(e.target.value)}
            className="w-full sm:w-auto bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-xs rounded-2xl px-3.5 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-cyan-500/50 cursor-pointer"
          >
            {allCareers.map(c => (
              <option key={c.id} value={c.id}>
                {c.institutionAcronym} — {c.careerName} ({c.city})
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Espacio Completo de la Carrera: Diagnóstico Brecha, Retos, Reforzamiento, Simulador Oficial */}
      <CareerDetailWorkspaceView
        careerId={selectedCareerId}
        onBack={() => {}}
        savedCareersList={savedCareers}
        activeCareerId={selectedCareerId}
        onToggleSaveCareer={handleToggleSave}
        onSetActiveCareer={onChangeCareer}
        initialTab="brecha"
      />
    </div>
  );
};
