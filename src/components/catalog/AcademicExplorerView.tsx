import React, { useState, useMemo } from 'react';
import { 
  Search, 
  School, 
  GraduationCap, 
  Shield, 
  Award, 
  CheckCircle2, 
  ChevronRight, 
  Clock, 
  SlidersHorizontal,
  Flame,
  Sparkles,
  Plus,
  BookmarkCheck,
  Check,
  ArrowLeft,
  Building2,
  Users,
  Trash2
} from 'lucide-react';
import { 
  InstitutionCategory, 
  BolivianInstitution, 
  SelectedCareerTarget,
  CareerAdmissionTarget
} from '../../types/admissions';
import { AcademicSearchService } from '../../domain/services/academicSearchService';
import { CareerDetailWorkspaceView } from './CareerDetailWorkspaceView';

interface AcademicExplorerViewProps {
  readonly savedCareersList: ReadonlyArray<SelectedCareerTarget>;
  readonly activeCareerId: string;
  readonly onToggleSaveCareer: (target: SelectedCareerTarget) => void;
  readonly onRemoveCareer?: (careerId: string) => void;
  readonly onRequestDeleteCareer?: (target: SelectedCareerTarget) => void;
  readonly onSelectAndOpenCareer?: (target: SelectedCareerTarget) => void;
  readonly onSetActiveCareer: (careerId: string) => void;
  readonly onGoToSimulator?: () => void;
  readonly onGoToStudyJourney?: () => void;
  readonly initialCategory?: InstitutionCategory | 'ALL';
}

// Catálogo de Fotos Reales de Profesiones y Facultades
const FACULTY_COVER_PHOTOS: Record<string, string> = {
  // Salud / Medicina
  'medicina': 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80',
  'odontologia': 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&auto=format&fit=crop&q=80',
  'bioquimica': 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&auto=format&fit=crop&q=80',

  // Ingeniería / Tecnología
  'ingenieria': 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80',
  'tecnologia': 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=800&auto=format&fit=crop&q=80',
  'geologia': 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80',

  // Ciencias Puras / Informática
  'puras': 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
  'informatica': 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',

  // Ciencias Jurídicas / Sociales
  'derecho': 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&auto=format&fit=crop&q=80',
  'sociales': 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=800&auto=format&fit=crop&q=80',

  // Economía / Finanzas
  'economicas': 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&auto=format&fit=crop&q=80',

  // Arquitectura / Diseño
  'arquitectura': 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&auto=format&fit=crop&q=80',

  // Humanidades / Educación
  'humanidades': 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&auto=format&fit=crop&q=80',
  'agronomia': 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=800&auto=format&fit=crop&q=80',

  // Militar / Policía / Normales
  'militar': 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800&auto=format&fit=crop&q=80',
  'policia': 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&auto=format&fit=crop&q=80',
  'normal': 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&auto=format&fit=crop&q=80',
  'default': 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&auto=format&fit=crop&q=80'
};

function getPhotoForFaculty(facultyName: string): string {
  const lower = facultyName.toLowerCase();
  if (lower.includes('medicina') || lower.includes('nutrición') || lower.includes('enfermería')) return FACULTY_COVER_PHOTOS['medicina'];
  if (lower.includes('odontología')) return FACULTY_COVER_PHOTOS['odontologia'];
  if (lower.includes('bioquímica') || lower.includes('farmacia')) return FACULTY_COVER_PHOTOS['bioquimica'];
  if (lower.includes('ingeniería')) return FACULTY_COVER_PHOTOS['ingenieria'];
  if (lower.includes('puras') || lower.includes('fcpn') || lower.includes('informática')) return FACULTY_COVER_PHOTOS['puras'];
  if (lower.includes('derecho') || lower.includes('política')) return FACULTY_COVER_PHOTOS['derecho'];
  if (lower.includes('económica') || lower.includes('financiera') || lower.includes('administración')) return FACULTY_COVER_PHOTOS['economicas'];
  if (lower.includes('arquitectura') || lower.includes('diseño') || lower.includes('arte')) return FACULTY_COVER_PHOTOS['arquitectura'];
  if (lower.includes('sociales') || lower.includes('comunicación')) return FACULTY_COVER_PHOTOS['sociales'];
  if (lower.includes('humanidades') || lower.includes('educación') || lower.includes('psicología')) return FACULTY_COVER_PHOTOS['humanidades'];
  if (lower.includes('tecnología')) return FACULTY_COVER_PHOTOS['tecnologia'];
  if (lower.includes('agronomía')) return FACULTY_COVER_PHOTOS['agronomia'];
  if (lower.includes('geología')) return FACULTY_COVER_PHOTOS['geologia'];
  if (lower.includes('militar') || lower.includes('naval') || lower.includes('aviación')) return FACULTY_COVER_PHOTOS['militar'];
  if (lower.includes('policía') || lower.includes('anapol')) return FACULTY_COVER_PHOTOS['policia'];
  if (lower.includes('normal') || lower.includes('maestros')) return FACULTY_COVER_PHOTOS['normal'];
  return FACULTY_COVER_PHOTOS['default'];
}

function getInstitutionPhoto(category: InstitutionCategory, acronym: string): string {
  if (acronym === 'UMSA') return 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&auto=format&fit=crop&q=80';
  if (category === 'INSTITUTO_MILITAR') return FACULTY_COVER_PHOTOS['militar'];
  if (category === 'SISTEMA_POLICIAL') return FACULTY_COVER_PHOTOS['policia'];
  if (category === 'NORMAL_DOCENTE') return FACULTY_COVER_PHOTOS['normal'];
  return 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop&q=80';
}

export const AcademicExplorerView: React.FC<AcademicExplorerViewProps> = ({
  savedCareersList,
  activeCareerId,
  onToggleSaveCareer,
  onRemoveCareer,
  onRequestDeleteCareer,
  onSelectAndOpenCareer,
  onSetActiveCareer,
  onGoToSimulator,
  onGoToStudyJourney,
  initialCategory = 'ALL'
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<InstitutionCategory | 'ALL'>(initialCategory);

  React.useEffect(() => {
    setSelectedCategory(initialCategory);
    setCurrentLevel('INSTITUTIONS');
  }, [initialCategory]);

  // NIVELES DE DRILL-DOWN:
  // 'INSTITUTIONS' = Vista de Casas de Estudio de Bolivia
  // 'EXAMS' = Al hacer click en una institución, INGRESAS a sus Exámenes Oficiales de Admisión
  // 'EXAM_DETAIL' = Al hacer click en un examen, INGRESAS a sus materias y las carreras habilitadas
  // 'CAREER_DETAIL' = Al hacer click en una carrera, INGRESAS DENTRO DE ELLA con simulador, brecha y retos
  const [currentLevel, setCurrentLevel] = useState<'INSTITUTIONS' | 'EXAMS' | 'EXAM_DETAIL' | 'CAREER_DETAIL'>('INSTITUTIONS');
  const [selectedInstitutionId, setSelectedInstitutionId] = useState<string>('umsa-la-paz');
  const [selectedExamId, setSelectedExamId] = useState<string | null>(null);
  const [selectedCareerDetailId, setSelectedCareerDetailId] = useState<string | null>(null);
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null);

  // Catálogo reactivo conectado a Supabase
  const [catalogList, setCatalogList] = useState<ReadonlyArray<BolivianInstitution>>(() => {
    return AcademicSearchService.getInstitutions(selectedCategory);
  });
  const [isLoadingCatalog, setIsLoadingCatalog] = useState<boolean>(true);

  // Sincronización en tiempo real desde Supabase al montar o cambiar categoría
  React.useEffect(() => {
    let active = true;
    setIsLoadingCatalog(true);
    AcademicSearchService.refreshCatalogFromSupabase().then(() => {
      if (!active) return;
      setCatalogList(AcademicSearchService.getInstitutions(selectedCategory));
      setIsLoadingCatalog(false);
    });
    return () => {
      active = false;
    };
  }, [selectedCategory]);

  // Instituciones filtradas por categoría
  const institutions = useMemo(() => {
    if (!selectedCategory || selectedCategory === 'ALL') {
      return catalogList;
    }
    return catalogList.filter(inst => inst.category === selectedCategory);
  }, [catalogList, selectedCategory]);

  const activeInstitution = useMemo(() => {
    return institutions.find(i => i.id === selectedInstitutionId) || institutions[0] || null;
  }, [institutions, selectedInstitutionId]);

  const examGroups = useMemo(() => {
    if (!activeInstitution) return [];
    return AcademicSearchService.groupCareersByExam(activeInstitution);
  }, [activeInstitution]);

  const currentExamGroup = useMemo(() => {
    if (!selectedExamId) return examGroups[0] || null;
    return examGroups.find(eg => eg.examId === selectedExamId) || examGroups[0] || null;
  }, [examGroups, selectedExamId]);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return AcademicSearchService.searchCrossCareers(searchQuery, selectedCategory);
  }, [searchQuery, selectedCategory]);

  const buildCareerTarget = (
    career: CareerAdmissionTarget,
    institution:
      | BolivianInstitution
      | {
          id: string;
          acronym: string;
          fullName: string;
          department: any;
          category: any;
          headquartersCity: string;
        }
  ): SelectedCareerTarget => ({
    careerId: career.id,
    careerName: career.careerName,
    facultyName: career.facultyName,
    institutionId: institution.id,
    institutionAcronym: institution.acronym,
    institutionName: institution.fullName,
    department: institution.department,
    cutoffScore: career.historicalCutoffScore,
    examDurationMinutes: career.typicalExamDurationMinutes,
    subjectWeights: career.subjectWeights,
    savedAtIso: new Date().toISOString()
  });

  // Al elegir una carrera: se coloca automáticamente en Mis Carreras y abre su espacio de estudio
  const handleChooseAndOpenCareer = (
    career: CareerAdmissionTarget,
    institution:
      | BolivianInstitution
      | {
          id: string;
          acronym: string;
          fullName: string;
          department: any;
          category: any;
          headquartersCity: string;
        }
  ) => {
    const target = buildCareerTarget(career, institution);
    setFeedbackToast(`¡${career.careerName} seleccionada!`);
    if (onSelectAndOpenCareer) {
      onSelectAndOpenCareer(target);
      return;
    }
    const isAlreadySaved = savedCareersList.some(c => c.careerId === career.id);
    if (!isAlreadySaved) {
      onToggleSaveCareer(target);
    }
    onSetActiveCareer(career.id);
    if (onGoToStudyJourney) {
      onGoToStudyJourney();
    } else {
      setSelectedCareerDetailId(career.id);
      setCurrentLevel('CAREER_DETAIL');
    }
  };

  // Al pedir eliminar una carrera: abre siempre la advertencia roja de pérdida total de avance
  const handleAskRemoveCareer = (target: SelectedCareerTarget) => {
    if (onRequestDeleteCareer) {
      onRequestDeleteCareer(target);
      return;
    }
    if (onRemoveCareer) {
      onRemoveCareer(target.careerId);
    } else {
      onToggleSaveCareer(target);
    }
  };

  // NIVEL 4: SI EL USUARIO INGRESÓ DENTRO DE UNA CARRERA
  if (currentLevel === 'CAREER_DETAIL' && selectedCareerDetailId) {
    return (
      <CareerDetailWorkspaceView
        careerId={selectedCareerDetailId}
        onBack={() => {
          if (selectedExamId) {
            setCurrentLevel('EXAM_DETAIL');
          } else {
            setCurrentLevel('INSTITUTIONS');
          }
        }}
        savedCareersList={savedCareersList}
        activeCareerId={activeCareerId}
        onToggleSaveCareer={onToggleSaveCareer}
        onSetActiveCareer={onSetActiveCareer}
      />
    );
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 transition-colors duration-200">
      {/* ========================================================================= */}
      {/* HERO BANNER & BREADCRUMBS: NAVEGACIÓN DENTRO DE VISTAS (NO DEBAJO)         */}
      {/* ========================================================================= */}
      <div className="p-4 sm:p-7 rounded-3xl selah-card relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gradient-to-br from-cyan-400/15 to-teal-400/10 blur-3xl pointer-events-none" />
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-cyan-100 dark:bg-cyan-950/80 text-cyan-800 dark:text-cyan-300 border border-cyan-300 dark:border-cyan-800/80">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Explorador Nacional de Exámenes y Carreras</span>
              </span>
            </div>

            <h1 className="text-xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              {currentLevel === 'INSTITUTIONS' && 'Casas de Estudio de Bolivia'}
              {currentLevel === 'EXAMS' && `Exámenes de Admisión de ${activeInstitution?.acronym || 'la Institución'}`}
              {currentLevel === 'EXAM_DETAIL' && (currentExamGroup?.examName || 'Detalle del Examen')}
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              Explora los exámenes oficiales con sus materias y ponderaciones, y elige la carrera a la que postulas.
            </p>
          </div>

          {/* Mis Carreras Seleccionadas con Acceso Directo y Eliminación Protegida */}
          <div className="space-y-2 shrink-0 w-full lg:w-auto">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <BookmarkCheck className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
              <span>Mis Carreras ({savedCareersList.length})</span>
            </span>

            <div className="flex items-center gap-2 overflow-x-auto sm:flex-wrap pb-1 sm:pb-0">
              {savedCareersList.length === 0 && (
                <span className="px-3 py-1.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs font-bold">
                  Ninguna carrera activa — elige una abajo
                </span>
              )}

              {savedCareersList.map((sc) => {
                const isActive = sc.careerId === activeCareerId;

                return (
                  <div
                    key={sc.careerId}
                    className={`inline-flex items-center rounded-2xl text-xs font-bold border shrink-0 transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 font-black border-cyan-400 shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onSetActiveCareer(sc.careerId);
                        onGoToStudyJourney?.();
                      }}
                      className="px-3 py-2 flex items-center gap-1.5"
                      title="Continuar estudio de esta carrera"
                    >
                      <span>{sc.institutionAcronym}</span>
                      <span>•</span>
                      <span className="truncate max-w-[130px] sm:max-w-[160px]">{sc.careerName}</span>
                      {isActive && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleAskRemoveCareer(sc)}
                      className={`px-2.5 py-2 border-l transition-colors hover:text-rose-600 ${
                        isActive
                          ? 'border-slate-900/15 text-slate-900/80'
                          : 'border-slate-200 dark:border-slate-800 text-rose-500/80'
                      }`}
                      title={`Eliminar ${sc.careerName} (se perderá su progreso)`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Breadcrumb de Navegación Clara para Ingresar / Retroceder */}
        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 flex-wrap">
          <button
            onClick={() => {
              setCurrentLevel('INSTITUTIONS');
              setSelectedExamId(null);
            }}
            className={`font-semibold hover:text-cyan-400 transition-colors flex items-center gap-1 ${
              currentLevel === 'INSTITUTIONS' ? 'text-cyan-600 dark:text-cyan-400 font-bold' : ''
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>1. Instituciones</span>
          </button>

          {currentLevel !== 'INSTITUTIONS' && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <button
                onClick={() => {
                  setCurrentLevel('EXAMS');
                  setSelectedExamId(null);
                }}
                className={`font-semibold hover:text-cyan-400 transition-colors ${
                  currentLevel === 'EXAMS' ? 'text-cyan-600 dark:text-cyan-400 font-bold' : ''
                }`}
              >
                <span>2. Exámenes de {activeInstitution?.acronym}</span>
              </button>
            </>
          )}

          {currentLevel === 'EXAM_DETAIL' && currentExamGroup && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-slate-900 dark:text-white font-bold truncate max-w-[240px]">
                3. {currentExamGroup.examName}
              </span>
            </>
          )}
        </div>

        {/* Feedback Toast */}
        {feedbackToast && (
          <div className="mt-4 p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/90 border border-emerald-300 dark:border-emerald-500/80 text-emerald-900 dark:text-emerald-200 text-xs flex items-center justify-between animate-fadeIn">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{feedbackToast}</span>
            </div>
            {onGoToSimulator && (
              <button
                onClick={onGoToSimulator}
                className="px-3 py-1 rounded-xl font-bold text-xs bg-emerald-400 text-slate-950 hover:bg-emerald-300 transition-colors"
              >
                Ir al Simulador &rarr;
              </button>
            )}
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* BARRA DE BÚSQUEDA                                                         */}
      {/* ========================================================================= */}
      <div className="relative">
        <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-cyan-600 dark:text-cyan-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar carrera o materia (ej: Medicina, Administración, Sistemas, Derecho)..."
          className="w-full pl-12 pr-14 py-3.5 rounded-2xl text-sm bg-white/95 dark:bg-slate-900/95 border border-slate-200/90 dark:border-slate-700/80 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/60 transition-all shadow-sm"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-2.5 py-1 bg-slate-100 dark:bg-slate-800 rounded-xl"
          >
            Limpiar
          </button>
        )}
      </div>

      {/* ========================================================================= */}
      {/* VISTA A: BÚSQUEDA TRANSVERSAL (Si el usuario busca por texto)              */}
      {/* ========================================================================= */}
      {searchQuery.trim().length > 0 ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-600 dark:text-slate-300 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              <span>Resultados para "{searchQuery}" ({searchResults.length} carreras encontradas)</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {searchResults.map((res) => {
              const savedEntry = savedCareersList.find(c => c.careerId === res.career.id);
              const isSaved = Boolean(savedEntry);
              const photo = getPhotoForFaculty(res.career.facultyName);

              return (
                <div
                  key={`${res.institution.id}-${res.career.id}`}
                  className={`rounded-3xl border overflow-hidden shadow-lg flex flex-col justify-between group transition-all ${
                    isSaved
                      ? 'border-emerald-400/80 dark:border-emerald-500/60 bg-white dark:bg-slate-900 ring-1 ring-emerald-400/30'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-cyan-500/50'
                  }`}
                >
                  {/* Foto de Portada con Overlay */}
                  <div
                    onClick={() => handleChooseAndOpenCareer(res.career, res.institution)}
                    className="h-32 sm:h-36 relative overflow-hidden cursor-pointer"
                  >
                    <img
                      src={photo}
                      alt={res.career.careerName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="px-2.5 py-0.5 rounded-lg bg-slate-100/90 dark:bg-slate-950/90 backdrop-blur border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-black text-xs">
                          {res.institution.acronym}
                        </span>
                        <span className="text-[11px] text-slate-200 drop-shadow">
                          {res.institution.headquartersCity}
                        </span>
                      </div>

                      {isSaved && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 text-[10px] font-black inline-flex items-center gap-1 shadow-xs">
                          <Check className="w-3 h-3 stroke-[3]" /> En Mis Carreras
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-3 left-3 right-3">
                      <h3 className="text-base sm:text-lg font-black text-white leading-tight drop-shadow">
                        {res.career.careerName}
                      </h3>
                      <p className="text-xs text-cyan-300 drop-shadow truncate">
                        {res.career.facultyName}
                      </p>
                    </div>
                  </div>

                  {/* Cuerpo con materias y nota mínima */}
                  <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-amber-600 dark:text-amber-400 font-bold">
                          Puntaje Mínimo: ~{res.career.historicalCutoffScore} pts
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">
                          {res.career.typicalExamDurationMinutes} min
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {res.career.subjectWeights.map(sub => (
                          <span
                            key={sub.subjectId}
                            className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                          >
                            {sub.name.split(' ')[0]} ({sub.weightPercentage}%)
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Acción Táctil Clara para Celular */}
                    <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
                      {!isSaved ? (
                        <button
                          type="button"
                          onClick={() => handleChooseAndOpenCareer(res.career, res.institution)}
                          className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-110 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 shadow-md shadow-cyan-500/15 transition-all"
                        >
                          <Plus className="w-4 h-4 stroke-[2.5]" />
                          <span>Elegir esta Carrera</span>
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => handleChooseAndOpenCareer(res.career, res.institution)}
                            className="flex-1 py-2.5 px-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 transition-all"
                          >
                            <span>Continuar Estudio →</span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleAskRemoveCareer(
                                savedEntry || buildCareerTarget(res.career, res.institution)
                              )
                            }
                            className="px-3 py-2.5 rounded-2xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800/70 transition-colors shrink-0 flex items-center gap-1 text-xs font-bold"
                            title="Eliminar de Mis Carreras (se perderá todo el avance)"
                          >
                            <Trash2 className="w-4 h-4" />
                            <span>Eliminar</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* ========================================================================= */
        /* VISTA B: DRILL-DOWN VISUAL (INGRESAS A LA VISTA, NO DEBAJO)                */
        /* ========================================================================= */
        <div>
          {/* ------------------------------------------------------------------- */}
          {/* NIVEL 1: PANTALLA PRINCIPAL DE INSTITUCIONES                        */}
          {/* ------------------------------------------------------------------- */}
          {currentLevel === 'INSTITUTIONS' && (
            <div className="space-y-6">
              {/* Filtros de Categorías */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
                <button
                  onClick={() => setSelectedCategory('ALL')}
                  className={`px-3.5 py-2 rounded-xl font-bold transition-all shrink-0 ${
                    selectedCategory === 'ALL'
                      ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-700'
                  }`}
                >
                  Todas las Instituciones
                </button>

                <button
                  onClick={() => setSelectedCategory('UNIVERSIDAD_PUBLICA')}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold transition-all shrink-0 ${
                    selectedCategory === 'UNIVERSIDAD_PUBLICA'
                      ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <School className="w-3.5 h-3.5" />
                  <span>Universidades CEUB</span>
                </button>

                <button
                  onClick={() => setSelectedCategory('NORMAL_DOCENTE')}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold transition-all shrink-0 ${
                    selectedCategory === 'NORMAL_DOCENTE'
                      ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Normales Maestros</span>
                </button>

                <button
                  onClick={() => setSelectedCategory('SISTEMA_POLICIAL')}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold transition-all shrink-0 ${
                    selectedCategory === 'SISTEMA_POLICIAL'
                      ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>Policía Boliviana</span>
                </button>

                <button
                  onClick={() => setSelectedCategory('INSTITUTO_MILITAR')}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold transition-all shrink-0 ${
                    selectedCategory === 'INSTITUTO_MILITAR'
                      ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>Fuerzas Armadas</span>
                </button>
              </div>

              {/* Grid de Tarjetas con Portadas de Fotos Reales o Estado Vacío */}
              {isLoadingCatalog ? (
                <div className="py-20 text-center space-y-3">
                  <div className="w-10 h-10 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin mx-auto" />
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    Consultando instituciones y exámenes directamente desde la base de datos...
                  </p>
                </div>
              ) : institutions.length === 0 ? (
                <div className="p-8 sm:p-14 text-center rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mx-auto text-cyan-500">
                    <Building2 className="w-7 h-7 stroke-[1.5]" />
                  </div>
                  <div className="space-y-1.5 max-w-lg mx-auto">
                    <h3 className="text-base font-black text-slate-900 dark:text-white">
                      Base de datos limpia (0 instituciones en Supabase)
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Tu conexión con Supabase está activa y leyendo en tiempo real. Para visualizar las instituciones de Bolivia (ESFM, UMSA, UAGRM, etc.) con sus exámenes de admisión oficiales, ejecuta el archivo <strong>02_SEMILLAS_CONFIGURACION_SELAH.sql</strong> en el SQL Editor de Supabase.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {institutions.map((inst) => {
                    const photo = getInstitutionPhoto(inst.category, inst.acronym);
                    const isUmsa = inst.acronym === 'UMSA';

                    return (
                      <div
                        key={inst.id}
                        onClick={() => {
                          setSelectedInstitutionId(inst.id);
                          setSelectedExamId(null);
                          setCurrentLevel('EXAMS');
                        }}
                        className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/90 overflow-hidden shadow-xl hover:border-cyan-400 cursor-pointer group transition-all duration-300 flex flex-col justify-between"
                      >
                        {/* Portada con Foto */}
                        <div className="h-44 relative overflow-hidden">
                          <img
                            src={photo}
                            alt={inst.fullName}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
                          
                          <div className="absolute top-3 left-3 flex items-center gap-2">
                            <span className="px-3 py-1 rounded-xl bg-slate-100/90 dark:bg-slate-950/90 backdrop-blur border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-black text-sm">
                              {inst.acronym}
                            </span>
                            {isUmsa && (
                              <span className="px-2 py-0.5 rounded-full bg-cyan-50 dark:bg-cyan-950/90 text-cyan-800 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800 text-[10px] font-black uppercase">
                                Exámenes Prefacultativos y PSA
                              </span>
                            )}
                          </div>

                          <div className="absolute bottom-3 left-3 right-3">
                            <span className="text-[11px] text-cyan-700 dark:text-cyan-300 font-bold uppercase tracking-wider block">
                              {inst.headquartersCity} • {inst.department}
                            </span>
                            <h3 className="text-lg font-black text-white leading-tight drop-shadow">
                              {inst.fullName}
                            </h3>
                          </div>
                        </div>

                        {/* Info y Botón Ingresar */}
                        <div className="p-4 space-y-3">
                          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                            <span>{AcademicSearchService.groupCareersByExam(inst).length} exámenes oficiales</span>
                          </div>

                          <button className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 group-hover:bg-cyan-500 group-hover:text-slate-950 text-slate-900 dark:text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-md">
                            <span>Ver Exámenes de Admisión</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ------------------------------------------------------------------- */}
          {/* NIVEL 2: AL INGRESAR A UNA INSTITUCIÓN (SUS EXÁMENES OFICIALES)     */}
          {/* ------------------------------------------------------------------- */}
          {currentLevel === 'EXAMS' && activeInstitution && (
            <div className="space-y-6">
              {/* Botón Volver y Header de la Institución */}
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setCurrentLevel('INSTITUTIONS')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-700 text-slate-900 dark:text-white text-xs font-bold transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Volver a Instituciones</span>
                </button>

                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {examGroups.length} Exámenes de Admisión oficiales en {activeInstitution.acronym}
                </span>
              </div>

              {/* Grid de Exámenes de Admisión con Ponderaciones y Carreras */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {examGroups.map((eg) => {
                  const photo = getPhotoForFaculty(eg.facultyName);

                  return (
                    <div
                      key={eg.examId}
                      onClick={() => {
                        setSelectedExamId(eg.examId);
                        setCurrentLevel('EXAM_DETAIL');
                      }}
                      className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xl hover:border-cyan-400 cursor-pointer group transition-all duration-300 flex flex-col justify-between"
                    >
                      {/* Portada */}
                      <div className="h-44 relative overflow-hidden">
                        <img
                          src={photo}
                          alt={eg.examName}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

                        <div className="absolute top-3 right-3">
                          <span className="px-2.5 py-1 rounded-xl bg-slate-100/90 dark:bg-slate-950/90 backdrop-blur border border-slate-300 dark:border-slate-700 text-cyan-300 font-extrabold text-xs">
                            {eg.careers.length} Carreras
                          </span>
                        </div>

                        <div className="absolute bottom-3 left-3 right-3">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 block truncate">
                            {eg.facultyName}
                          </span>
                          <h3 className="text-base sm:text-lg font-black text-white leading-tight drop-shadow line-clamp-2">
                            {eg.examName}
                          </h3>
                        </div>
                      </div>

                      {/* Cuerpo con materias y carreras cubiertas */}
                      <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-cyan-500" />
                              <span>{eg.durationMinutes} min</span>
                            </span>
                            <span className="font-semibold text-slate-600 dark:text-slate-300">
                              {eg.subjectWeights.length} materias evaluadas
                            </span>
                          </div>

                          {/* Chips de Materias de este examen */}
                          <div className="flex flex-wrap gap-1">
                            {eg.subjectWeights.map(sub => (
                              <span
                                key={sub.subjectId}
                                className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-medium"
                              >
                                {sub.name.split(' ')[0]} ({sub.weightPercentage}%)
                              </span>
                            ))}
                          </div>

                          {/* Preview de carreras */}
                          <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80">
                            <span className="text-[10px] font-bold text-slate-400 block mb-1">
                              Habilita para {eg.careers.length} carreras:
                            </span>
                            <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                              {eg.careers.map(c => c.careerName).join(' • ')}
                            </p>
                          </div>
                        </div>

                        <button className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 group-hover:bg-cyan-500 group-hover:text-slate-950 text-slate-900 dark:text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-md mt-2">
                          <span>Ver Carreras y Ponderaciones</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ------------------------------------------------------------------- */}
          {/* NIVEL 3: DETALLE DEL EXAMEN Y SUS CARRERAS HABILITADAS              */}
          {/* ------------------------------------------------------------------- */}
          {currentLevel === 'EXAM_DETAIL' && currentExamGroup && activeInstitution && (
            <div className="space-y-6">
              {/* Botón Volver a Exámenes */}
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setCurrentLevel('EXAMS')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-700 text-slate-900 dark:text-white text-xs font-bold transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Volver a Exámenes de {activeInstitution.acronym}</span>
                </button>
              </div>

              {/* Banner del Examen */}
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden shrink-0 border border-slate-300 dark:border-slate-700 shadow-lg">
                    <img
                      src={getPhotoForFaculty(currentExamGroup.facultyName)}
                      alt={currentExamGroup.examName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-black text-cyan-600 dark:text-cyan-400 uppercase tracking-wider block">
                      {activeInstitution.acronym} • {currentExamGroup.facultyName}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-tight">
                      {currentExamGroup.examName}
                    </h2>
                    <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 pt-1 flex-wrap">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-cyan-500" />
                        <span>{currentExamGroup.durationMinutes} minutos</span>
                      </span>
                      <span>•</span>
                      <span className="font-bold text-slate-700 dark:text-slate-300">
                        {currentExamGroup.careers.length} carreras / especialidades asociadas
                      </span>
                    </div>
                  </div>
                </div>

                {/* Materias y Ponderaciones del Examen */}
                <div className="shrink-0 bg-slate-50 dark:bg-slate-950/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2 min-w-[260px]">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                    Ponderación Oficial del Examen (100%):
                  </span>
                  <div className="space-y-1.5">
                    {currentExamGroup.subjectWeights.map(sub => (
                      <div key={sub.subjectId} className="flex items-center justify-between text-xs">
                        <span className="text-slate-700 dark:text-slate-300 font-medium truncate max-w-[170px]">
                          {sub.name}
                        </span>
                        <span className="font-black text-cyan-600 dark:text-cyan-400">
                          {sub.weightPercentage}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Título de Carreras Habilitadas */}
              <div className="flex items-center justify-between pt-2">
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white">
                    Carreras evaluadas por este examen ({currentExamGroup.careers.length})
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Elige la carrera a la que postulas para iniciar tu plan de estudio y simulacros calibrados.
                  </p>
                </div>
              </div>

              {/* Grid de Carreras de este Examen */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {currentExamGroup.careers.map((career) => {
                  const savedEntry = savedCareersList.find(c => c.careerId === career.id);
                  const isSaved = Boolean(savedEntry);

                  return (
                    <div
                      key={career.id}
                      className={`p-4 sm:p-5 rounded-3xl border transition-all flex flex-col justify-between ${
                        isSaved
                          ? 'bg-white dark:bg-slate-900 border-emerald-400 ring-2 ring-emerald-500/25 shadow-lg shadow-emerald-500/10'
                          : 'bg-white/95 dark:bg-slate-900/90 border-slate-200 dark:border-slate-800 hover:border-cyan-400'
                      }`}
                    >
                      <div
                        onClick={() => handleChooseAndOpenCareer(career, activeInstitution)}
                        className="space-y-3 cursor-pointer"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="space-y-1 min-w-0">
                            {isSaved && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-black">
                                <Check className="w-3 h-3 stroke-[3]" /> En Mis Carreras
                              </span>
                            )}
                            <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                              {career.careerName}
                            </h3>
                            {career.academicDegree && (
                              <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-medium">
                                Grado: {career.academicDegree}
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] font-black px-2 py-0.5 rounded-lg bg-amber-50 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-500/30 shrink-0">
                            Puntaje Mínimo: {career.historicalCutoffScore} pts
                          </span>
                        </div>

                        <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 flex-wrap">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                            <span>{career.typicalExamDurationMinutes} min</span>
                          </span>
                          <span className="flex items-center gap-1">
                            <Flame className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                            <span>{career.admissionDifficulty}</span>
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                            <span>{career.estimatedApplicantsPerSeat} post/cupo</span>
                          </span>
                        </div>
                      </div>

                      {/* Acción Táctil de 1 Toque o Eliminación con Advertencia */}
                      <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
                        {!isSaved ? (
                          <button
                            type="button"
                            onClick={() => handleChooseAndOpenCareer(career, activeInstitution)}
                            className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-110 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 shadow-md shadow-cyan-500/20 transition-all"
                          >
                            <Plus className="w-4 h-4 stroke-[2.5]" />
                            <span>Elegir esta Carrera</span>
                          </button>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => handleChooseAndOpenCareer(career, activeInstitution)}
                              className="flex-1 py-2.5 px-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs"
                            >
                              <span>Continuar Estudio →</span>
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleAskRemoveCareer(
                                  savedEntry || buildCareerTarget(career, activeInstitution)
                                )
                              }
                              className="px-3 py-2.5 rounded-2xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800/70 transition-colors shrink-0 flex items-center gap-1 text-xs font-bold"
                              title="Eliminar de Mis Carreras (se perderá todo el avance)"
                            >
                              <Trash2 className="w-4 h-4" />
                              <span>Eliminar</span>
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
