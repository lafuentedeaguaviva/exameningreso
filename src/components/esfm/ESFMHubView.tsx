import React, { useState, useMemo } from 'react';
import { 
  GraduationCap, 
  BookOpen,
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  AlertTriangle, 
  ChevronRight, 
  Check, 
  Lightbulb, 
  X, 
  Calendar,
  Sparkles,
  FileText,
  RotateCcw
} from 'lucide-react';
import { ESFMService, ESFMGapDiagnostic } from '../../domain/services/esfmService';
import { ESFMSpecialty, ESFMQuestion, ESFM_NATIONAL_DIRECTORY } from '../../data/esfmData';

interface ESFMHubViewProps {
  readonly onOpenCareerExplorer?: () => void;
}

export const ESFMHubView: React.FC<ESFMHubViewProps> = ({ onOpenCareerExplorer }) => {
  // Pestañas Principales
  const [activeTab, setActiveTab] = useState<'misiones' | 'simulador' | 'brecha' | 'convocatoria'>('misiones');

  // Especialidad Docente Activa
  const [specialties] = useState<ReadonlyArray<ESFMSpecialty>>(() => ESFMService.getSpecialties());
  const [activeSpecialty, setActiveSpecialty] = useState<ESFMSpecialty>(() => ESFMService.getActiveSpecialty());

  // Misiones Didácticas
  const allMissions = useMemo(() => ESFMService.getAllMissions(), []);
  const [activeNivelFilter, setActiveNivelFilter] = useState<number>(1);
  const [completedMissionDays, setCompletedMissionDays] = useState<number[]>(() => ESFMService.getCompletedMissionDays());

  // Modal de Misión Didáctica ("Método Mashal")
  const [activeMissionModal, setActiveMissionModal] = useState<any | null>(null);
  const [missionUserSelectedOption, setMissionUserSelectedOption] = useState<string | null>(null);
  const [missionShowSalvavidas, setMissionShowSalvavidas] = useState<boolean>(false);
  const [missionValidationFeedback, setMissionValidationFeedback] = useState<'CORRECT' | 'WRONG' | null>(null);

  // Diagnóstico Brecha AGI
  const gapDiagnostic: ESFMGapDiagnostic = useMemo(() => {
    return ESFMService.calculateESFMGapDiagnostic();
  }, [activeSpecialty]);

  // Filtro de Departamento para el Directorio de Normales
  const [selectedDeptFilter, setSelectedDeptFilter] = useState<string>('TODOS');

  // Estado del Simulador Oficial
  const [simulatorMode, setSimulatorMode] = useState<'SETUP' | 'TESTING' | 'RESULTS'>('SETUP');
  const [testTimeLeftSeconds, setTestTimeLeftSeconds] = useState<number>(120 * 60);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const officialQuestions: ReadonlyArray<ESFMQuestion> = useMemo(() => ESFMService.getOfficialQuestions(), []);

  // Cambiar Especialidad Docente
  const handleSelectSpecialty = (specialtyId: string) => {
    ESFMService.setActiveSpecialty(specialtyId);
    const found = specialties.find(s => s.id === specialtyId);
    if (found) {
      setActiveSpecialty(found);
    }
  };

  // Abrir Modal de Misión
  const handleOpenMission = (mision: any) => {
    setActiveMissionModal(mision);
    setMissionUserSelectedOption(null);
    setMissionShowSalvavidas(false);
    setMissionValidationFeedback(null);
  };

  // Validar ejercicio de la misión
  const handleValidateMission = () => {
    if (!activeMissionModal || !missionUserSelectedOption) return;

    if (missionUserSelectedOption === activeMissionModal.ejercicioPractica.correcta) {
      setMissionValidationFeedback('CORRECT');
      const updated = ESFMService.markMissionAsCompleted(activeMissionModal.dia);
      setCompletedMissionDays(updated);
    } else {
      setMissionValidationFeedback('WRONG');
      setMissionShowSalvavidas(true); // Se activa el salvavidas socrático
    }
  };

  // Iniciar Simulador
  const handleStartExam = () => {
    setSimulatorMode('TESTING');
    setTestTimeLeftSeconds(120 * 60);
    setCurrentQuestionIndex(0);
    setUserAnswers({});
  };

  const handleFinishExam = () => {
    setSimulatorMode('RESULTS');
  };

  // Cálculo de resultados del simulador
  const examScore = useMemo(() => {
    if (officialQuestions.length === 0) return 0;
    let correct = 0;
    officialQuestions.forEach(q => {
      if (userAnswers[q.id] === q.correcta) correct++;
    });
    return Math.round((correct / officialQuestions.length) * 100);
  }, [userAnswers, officialQuestions]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-14 transition-colors">
      {/* ========================================================================= */}
      {/* CABECERA MAESTRA: IDENTIDAD ESFM & EXAMEN ÚNICO NACIONAL                  */}
      {/* ========================================================================= */}
      <div className="p-4 sm:p-7 rounded-3xl selah-card relative overflow-hidden space-y-4">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-500" />
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 relative z-10">
          <div className="space-y-2 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/35">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Formación de Maestros • MinEdu Bolivia</span>
              </span>

              {onOpenCareerExplorer && (
                <button
                  onClick={onOpenCareerExplorer}
                  className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all"
                >
                  <span>Explorar Todas las Carreras</span>
                </button>
              )}
            </div>

            <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Maestros y Normales (ESFM / UA) • Examen Único Nacional
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium max-w-2xl leading-relaxed">
              📌 El Ministerio de Educación aplica un <strong>único Examen Centralizado Nacional</strong> para todas las 27 Escuelas Superiores de Formación de Maestros (ESFM) y 20 Unidades Académicas de Bolivia. Entrena aquí con la ruta unificada para todas las sedes y especialidades.
            </p>

            <div className="flex items-center gap-2 pt-1 flex-wrap text-xs">
              <span className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold">
                🏛️ Válido para las 27 ESFM y 20 UA (Los 9 Departamentos)
              </span>
              <button
                type="button"
                onClick={() => setActiveTab('convocatoria')}
                className="px-3 py-1 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-900 dark:text-amber-300 hover:bg-amber-500/25 font-bold transition-all"
              >
                Ver Ponderaciones, Normales y Fechas &rarr;
              </button>
            </div>
          </div>

          {/* Tarjeta de Meta Unificada del Examen Único Nacional */}
          <div className="p-4 rounded-2xl bg-slate-50/90 dark:bg-slate-950/80 border border-amber-500/40 shrink-0 text-left min-w-[240px]">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
              Examen Único Nacional MinEdu
            </span>
            <div className="flex items-center justify-between gap-2">
              <span className="text-lg font-black text-amber-800 dark:text-amber-300">
                72.0 – 78.5 pts
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                Nota Mínima Ref.
              </span>
            </div>
            <div className="mt-2 pt-2 border-t border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>100 Preguntas • 120 min</span>
              <span className="text-amber-700 dark:text-amber-400 font-bold">ÚNICO EXAMEN</span>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* NAVEGACIÓN POR LAS 4 PESTAÑAS MAESTRAS                                    */}
        {/* ========================================================================= */}
        <div className="flex items-center gap-2 mt-4 pt-3.5 border-t border-slate-200/80 dark:border-slate-800 overflow-x-auto pb-1 text-xs">
          <button
            onClick={() => setActiveTab('misiones')}
            className={`px-3.5 py-2 rounded-xl font-bold transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'misiones'
                ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>30 Misiones Didácticas ({completedMissionDays.length}/30)</span>
          </button>

          <button
            onClick={() => setActiveTab('simulador')}
            className={`px-3.5 py-2 rounded-xl font-bold transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'simulador'
                ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Simulador Oficial MinEdu (120 min)</span>
          </button>

          <button
            onClick={() => setActiveTab('brecha')}
            className={`px-3.5 py-2 rounded-xl font-bold transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'brecha'
                ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Diagnóstico Brecha AGI ({gapDiagnostic.netGap > 0 ? `-${gapDiagnostic.netGap} pts` : 'Superado'})</span>
          </button>

          <button
            onClick={() => setActiveTab('convocatoria')}
            className={`px-3.5 py-2 rounded-xl font-bold transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'convocatoria'
                ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Ponderaciones y Fechas</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* PESTAÑA 1: 30 MISIONES DIDÁCTICAS ("MÉTODO MASHAL")                       */}
      {/* ========================================================================= */}
      {activeTab === 'misiones' && (
        <div className="space-y-6">
          {/* Selector de Nivel (5 Niveles) */}
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h2 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                <span>Ruta Didáctica de 30 Misiones</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-500/30 font-bold">
                  Método proyectoedu.cloud • Contenido Oficial
                </span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Aprende 15 minutos al día: El Mashal (Analogía simple) ➔ El Truco de Examen ➔ Pizarra de trampas tachadas ➔ Tu turno con salvavidas.
              </p>
            </div>

            {/* Selector de Niveles 1 al 5 */}
            <div className="flex items-center gap-1.5 bg-white dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs">
              {[1, 2, 3, 4, 5].map(n => (
                <button
                  key={n}
                  onClick={() => setActiveNivelFilter(n)}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                    activeNivelFilter === n
                      ? 'bg-amber-500 text-slate-950 shadow-md'
                      : 'text-slate-500 dark:text-slate-400 hover:text-white'
                  }`}
                >
                  Nivel {n}
                </button>
              ))}
            </div>
          </div>

          {/* Grid de Misiones del Nivel Seleccionado */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {allMissions
              .filter(m => m.nivel === activeNivelFilter)
              .map((mision) => {
                const isCompleted = completedMissionDays.includes(mision.dia);

                return (
                  <div
                    key={mision.dia}
                    className={`p-5 rounded-3xl border flex flex-col justify-between transition-all ${
                      isCompleted 
                        ? 'bg-white/95 dark:bg-slate-900/90 border-emerald-500/50 shadow-md' 
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-amber-500/50'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-amber-300 border border-amber-500/30">
                          {mision.areaFoco}
                        </span>
                        <div className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                          <Clock className="w-3 h-3 text-cyan-400" />
                          <span>{mision.duracion}</span>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-base font-black text-slate-900 dark:text-white leading-tight">
                          {mision.titulo}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                          {mision.subtituloDidactico}
                        </p>
                      </div>

                      <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 text-xs space-y-1">
                        <span className="font-bold text-amber-800 dark:text-amber-300 block text-[11px]">
                          📜 Principio Mashal (Analogía Cotidiana):
                        </span>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2">
                          {mision.principioClave.analogia}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 mt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                      {isCompleted ? (
                        <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Misión Completada</span>
                        </span>
                      ) : (
                        <span className="text-xs text-slate-500">Pendiente</span>
                      )}

                      <button
                        onClick={() => handleOpenMission(mision)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                          isCompleted
                            ? 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-700'
                            : 'bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 shadow-md shadow-amber-500/20'
                        }`}
                      >
                        <span>{isCompleted ? 'Repasar' : 'Comenzar'}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* PESTAÑA 2: SIMULADOR OFICIAL MINEDU                                       */}
      {/* ========================================================================= */}
      {activeTab === 'simulador' && (
        <div className="space-y-6">
          {simulatorMode === 'SETUP' && (
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center max-w-2xl mx-auto space-y-5">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-500/20 border border-amber-300 dark:border-amber-500/40 text-amber-700 dark:text-amber-300 flex items-center justify-center mx-auto">
                <FileText className="w-7 h-7" />
              </div>

              <div className="space-y-2">
                <h2 className="text-xl font-black text-slate-900 dark:text-white">
                  Simulador de Examen de Admisión ESFM 2026
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  Basado en las pruebas centralizadas del Ministerio de Educación de Bolivia. Incluye las 4 áreas ponderadas con el solucionario oficial justificado al terminar.
                </p>
              </div>

              {/* Ponderaciones Oficiales (Convocatoria N° 001/2025: 30/30/20/20) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-left pt-2">
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs">
                  <span className="text-[10px] text-amber-700 dark:text-amber-400 block font-bold">30% • 30 preg.</span>
                  <span className="font-bold text-slate-900 dark:text-white block">Comprensión Lectora</span>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs">
                  <span className="text-[10px] text-amber-700 dark:text-amber-400 block font-bold">30% • 30 preg.</span>
                  <span className="font-bold text-slate-900 dark:text-white block">Razonamiento Lógico</span>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-bold">20% • 20 preg.</span>
                  <span className="font-bold text-slate-900 dark:text-white block">Conocimientos Generales</span>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-bold">20% • 20 preg.</span>
                  <span className="font-bold text-slate-900 dark:text-white block">Habilidades Socioemocionales</span>
                </div>
              </div>

              <button
                onClick={handleStartExam}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-sm shadow-xl shadow-amber-500/20 hover:brightness-110 transition-all"
              >
                Comenzar Simulador Oficial (120 min) &rarr;
              </button>
            </div>
          )}

          {simulatorMode === 'TESTING' && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-6">
              {/* Barra Superior del Examen con Cronómetro */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-xs font-bold text-amber-700 dark:text-amber-400">
                    Pregunta {currentQuestionIndex + 1} de {officialQuestions.length}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {officialQuestions[currentQuestionIndex]?.areaTitle}
                  </h3>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs font-mono font-bold text-amber-300">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    <span>
                      {Math.floor(testTimeLeftSeconds / 60)}:{(testTimeLeftSeconds % 60).toString().padStart(2, '0')}
                    </span>
                  </div>

                  <button
                    onClick={handleFinishExam}
                    className="px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950 border border-rose-300 dark:border-rose-700 text-rose-800 dark:text-rose-300 font-bold text-xs hover:bg-rose-100 dark:hover:bg-rose-900 transition-colors"
                  >
                    Entregar Examen
                  </button>
                </div>
              </div>

              {/* Pregunta Activa */}
              {officialQuestions[currentQuestionIndex] && (
                <div className="space-y-4">
                  <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
                    {officialQuestions[currentQuestionIndex].enunciado}
                  </p>

                  <div className="space-y-2">
                    {officialQuestions[currentQuestionIndex].opciones.map(opt => {
                      const isSelected = userAnswers[officialQuestions[currentQuestionIndex].id] === opt.id;

                      return (
                        <button
                          key={opt.id}
                          onClick={() => {
                            setUserAnswers(prev => ({
                              ...prev,
                              [officialQuestions[currentQuestionIndex].id]: opt.id
                            }));
                          }}
                          className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                            isSelected
                              ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-400 text-slate-900 dark:text-white ring-1 ring-amber-500/40'
                              : 'bg-slate-50 dark:bg-slate-950/70 border-slate-200 dark:border-slate-800 hover:border-slate-700 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          <span className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                            isSelected ? 'bg-amber-500 text-slate-950 font-black' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                          }`}>
                            {opt.id}
                          </span>
                          <span className="text-xs sm:text-sm">{opt.texto}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Navegación entre preguntas */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  disabled={currentQuestionIndex === 0}
                  onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-xs disabled:opacity-40"
                >
                  &larr; Anterior
                </button>

                {currentQuestionIndex < officialQuestions.length - 1 ? (
                  <button
                    onClick={() => setCurrentQuestionIndex(prev => prev + 1)}
                    className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 transition-colors"
                  >
                    Siguiente &rarr;
                  </button>
                ) : (
                  <button
                    onClick={handleFinishExam}
                    className="px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs hover:bg-emerald-400 transition-colors"
                  >
                    Finalizar y Ver Solucionario &rarr;
                  </button>
                )}
              </div>
            </div>
          )}

          {simulatorMode === 'RESULTS' && (
            <div className="space-y-6">
              {/* Resumen del Resultado */}
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                    Resultado del Examen Oficial ESFM
                  </span>
                  <div className="flex items-baseline gap-3 mt-1">
                    <span className="text-3xl font-black text-slate-900 dark:text-white">
                      {examScore} <span className="text-sm font-normal text-slate-500 dark:text-slate-400">/ 100 pts</span>
                    </span>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${
                      examScore >= activeSpecialty.cutoffScore
                        ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-600'
                        : 'bg-rose-50 dark:bg-rose-950 text-rose-800 dark:text-rose-300 border border-rose-300 dark:border-rose-600'
                    }`}>
                      {examScore >= activeSpecialty.cutoffScore ? '¡Superas la Nota Mínima!' : `A ${activeSpecialty.cutoffScore - examScore} pts de la mínima`}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setSimulatorMode('SETUP')}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-700 text-slate-900 dark:text-white font-bold text-xs transition-colors flex items-center gap-1.5 self-start"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Rendir Otro Simulacro</span>
                </button>
              </div>

              {/* Solucionario Justificado */}
              <div className="space-y-4">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Solucionario Oficial MinEdu con Justificación y Trampas
                </h3>

                <div className="space-y-3">
                  {officialQuestions.map((q) => {
                    const userAns = userAnswers[q.id];
                    const isCorrect = userAns === q.correcta;

                    return (
                      <div
                        key={q.id}
                        className={`p-4 rounded-2xl border text-xs space-y-2 ${
                          isCorrect ? 'bg-white/95 dark:bg-slate-900/90 border-emerald-500/50' : 'bg-white/95 dark:bg-slate-900/90 border-rose-500/50'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-bold text-slate-900 dark:text-white">
                            {q.enunciado}
                          </span>
                          <span className={`px-2 py-0.5 rounded font-black text-[10px] shrink-0 ${
                            isCorrect ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300' : 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300'
                          }`}>
                            {isCorrect ? 'Correcta' : 'Incorrecta'}
                          </span>
                        </div>

                        <div className="text-slate-600 dark:text-slate-300 space-y-1">
                          <p>
                            Tu respuesta: <strong>{userAns || 'No respondida'}</strong> • Respuesta oficial: <strong className="text-emerald-400">{q.correcta}</strong>
                          </p>
                          <p className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-300">
                            <strong>Justificación Oficial:</strong> {q.justificacion}
                          </p>
                          {q.trampaTipica && (
                            <p className="text-[11px] text-amber-800 dark:text-amber-300">
                              ⚠️ <strong>Trampa típica detectada:</strong> {q.trampaTipica}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* PESTAÑA 3: DIAGNÓSTICO DE BRECHA AGI PARA MAESTROS                        */}
      {/* ========================================================================= */}
      {activeTab === 'brecha' && (
        <div className="space-y-6">
          {/* Tarjeta de Resumen Clínico */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <span className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider block">
                  Radiografía de Brecha AGI • {activeSpecialty.name}
                </span>
                <h2 className="text-xl font-black text-slate-900 dark:text-white">
                  {gapDiagnostic.netGap > 0 
                    ? `Te faltan ${gapDiagnostic.netGap} puntos para alcanzar la nota mínima de referencia` 
                    : '¡Puntaje en Rango Competitivo de Referencia!'}
                </h2>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-right">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Probabilidad Estimada</span>
                <span className="text-2xl font-black text-amber-800 dark:text-amber-300">
                  {gapDiagnostic.admissionProbability}%
                </span>
              </div>
            </div>

            {/* Alerta de Prioridad Urgente */}
            <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-600/50 flex items-center gap-3 text-xs text-amber-900 dark:text-amber-200">
              <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>
                <strong>Área prioritaria de mayor fuga de puntos:</strong> {gapDiagnostic.urgentPriorityArea}. La mayoría de postulantes falla en las bases comunitarias de la Ley 070.
              </span>
            </div>
          </div>

          {/* Desglose Materia por Materia */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {gapDiagnostic.areas.map(area => (
              <div
                key={area.areaId}
                className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                      {area.areaName}
                    </span>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-lg border ${
                      area.status === 'SEGURO'
                        ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
                        : area.status === 'ALERTA'
                          ? 'bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 border-amber-300 dark:border-amber-700'
                          : 'bg-rose-50 dark:bg-rose-950 text-rose-800 dark:text-rose-300 border border-rose-300 dark:border-rose-700'
                    }`}>
                      {area.status === 'SEGURO' ? 'Seguro' : area.status === 'ALERTA' ? 'Alerta' : 'Zona Crítica'}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>Puntaje actual: <strong className="text-slate-900 dark:text-white">{area.currentScorePercent}%</strong></span>
                    <span>Meta segura: <strong className="text-amber-800 dark:text-amber-300">{area.targetScorePercent}%</strong></span>
                  </div>

                  <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        area.status === 'SEGURO' ? 'bg-emerald-400' : area.status === 'ALERTA' ? 'bg-amber-400' : 'bg-rose-500'
                      }`}
                      style={{ width: `${Math.min(100, area.currentScorePercent)}%` }}
                    />
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 pt-1">
                    {area.recommendedAction}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-800 dark:text-amber-300">
                    {area.questionsGap > 0 ? `Te faltan ~${area.questionsGap} preguntas acertadas` : 'Objetivo alcanzado'}
                  </span>

                  <button
                    onClick={() => {
                      setActiveTab('misiones');
                      const mission = allMissions.find(m => m.dia === area.recommendedMissionDay);
                      if (mission) {
                        handleOpenMission(mission);
                      }
                    }}
                    className="text-xs text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 font-bold flex items-center gap-1 hover:underline"
                  >
                    <span>Repasar Misión #{area.recommendedMissionDay}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* PESTAÑA 4: PONDERACIONES, NORMALES Y FECHAS OFICIALES MINEDU              */}
      {/* ========================================================================= */}
      {activeTab === 'convocatoria' && (
        <div className="space-y-6 max-w-5xl mx-auto animate-fadeIn">
          {/* Aviso de Examen Único Nacional */}
          <div className="p-5 rounded-3xl bg-gradient-to-r from-amber-50 via-white to-amber-50/40 dark:from-amber-950/60 dark:via-slate-900 dark:to-slate-900 border border-amber-300 dark:border-amber-500/40 space-y-2">
            <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              <span>Examen Único Nacional para todas las Normales (ESFM / UA)</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              En Bolivia, las <strong>27 Escuelas Superiores de Formación de Maestros (ESFM)</strong> y sus <strong>20 Unidades Académicas</strong> comparten <strong>un único Examen Centralizado Nacional</strong> organizado por la Dirección General de Formación de Maestros (DGFM) del Ministerio de Educación. No necesitas estudiar un examen diferente por cada Normal: el formato, las áreas y los criterios de evaluación son los mismos en todo el país.
            </p>
          </div>

          {/* Grid: Ponderaciones Oficiales + Fechas Clave */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Ponderaciones del Examen Único */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-cyan-400" />
                  <span>Ponderaciones Oficiales del Examen</span>
                </h3>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-700/50">
                  Total: 100 pts
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Ponderación vigente para <strong className="text-slate-900 dark:text-white">{activeSpecialty.name}</strong> (y estructura base del Examen Único Nacional):
              </p>

              <div className="space-y-3 pt-1">
                {activeSpecialty.subjectWeights.map((sw) => (
                  <div key={sw.id} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-700 dark:text-slate-200">{sw.name}</span>
                      <span className="font-black text-amber-700 dark:text-amber-400">{sw.weightPercentage}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-amber-400 to-cyan-400"
                        style={{ width: `${sw.weightPercentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Fechas y Pasos de Convocatoria */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
              <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>Fechas y Etapas de la Convocatoria 2026</span>
              </h3>

              <div className="space-y-2.5">
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400 uppercase">Etapa 1: Depósito Banco Unión</span>
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">Enero 2026</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Depósito de <strong>150 Bs.</strong> en cuenta fiscal del Banco Unión a nombre del Ministerio de Educación para derecho de prueba computarizada.
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-cyan-400 uppercase">Etapa 2: Inscripción DGFM en Línea</span>
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">Enero – Febrero</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Registro en <code>dgfm.minedu.gob.bo</code> eligiendo la Escuela Normal (ESFM) y la especialidad docente única.
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-emerald-400 uppercase">Etapa 3: Prueba Escrita Única Nacional</span>
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">Mediados de Febrero</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Examen presencial de <strong>100 preguntas</strong> (120 minutos) simultáneo en los 9 departamentos con Cédula de Identidad vigente.
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-purple-400 uppercase">Etapa 4: Publicación de Admitidos</span>
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">Fin de Febrero</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Asignación de cupos por orden de mérito estricto de acuerdo a la Nota Mínima Histórica y plazas por ESFM.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabla de Escuelas Normales (ESFM) y Notas Mínimas de Referencia */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-400" />
                <span>Escuelas Normales (ESFM), Especialidades y Notas Mínimas de Referencia</span>
              </h3>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Todas rinden el mismo Examen Único Nacional
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase text-[10px]">
                    <th className="py-2.5 px-3">Especialidad Docente</th>
                    <th className="py-2.5 px-3">Escuela Normal (Sede Referencial)</th>
                    <th className="py-2.5 px-3 text-center">Nota Mínima Histórica</th>
                    <th className="py-2.5 px-3 text-center">Postulantes / Cupo</th>
                    <th className="py-2.5 px-3 text-center">Competencia</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {specialties.map((s) => (
                    <tr
                      key={s.id}
                      onClick={() => handleSelectSpecialty(s.id)}
                      className={`cursor-pointer transition-colors ${
                        activeSpecialty.id === s.id
                          ? 'bg-amber-50 dark:bg-amber-950/30 text-slate-900 dark:text-white'
                          : 'hover:bg-slate-800/40 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">{s.name}</td>
                      <td className="py-3 px-3 text-slate-600 dark:text-slate-300">{s.normalName}</td>
                      <td className="py-3 px-3 text-center font-black text-amber-800 dark:text-amber-300">{s.cutoffScore} pts</td>
                      <td className="py-3 px-3 text-center text-slate-600 dark:text-slate-300">{s.applicantsPerSeat}x</td>
                      <td className="py-3 px-3 text-center">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          s.difficulty === 'EXTREMA'
                            ? 'bg-rose-50 dark:bg-rose-950 text-rose-800 dark:text-rose-300 border border-rose-300 dark:border-rose-700/50'
                            : s.difficulty === 'ALTA'
                            ? 'bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-700/50'
                            : 'bg-cyan-50 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-700/50'
                        }`}>
                          {s.difficulty}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Directorio Completo de Todas las Escuelas Normales (ESFM y UA) de Bolivia */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  <span>Listado Oficial de Todas las Normales de Bolivia (ESFM y Unidades Académicas)</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Las 27 ESFM y 20 Unidades Académicas en los 9 departamentos habilitadas en la convocatoria única nacional.
                </p>
              </div>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700/50 self-start sm:self-auto">
                9 Departamentos • Examen Único
              </span>
            </div>

            {/* Filtro por Departamento */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {['TODOS', 'La Paz', 'Cochabamba', 'Santa Cruz', 'Chuquisaca', 'Oruro', 'Potosí', 'Tarija', 'Beni', 'Pando'].map((dep) => (
                <button
                  key={dep}
                  type="button"
                  onClick={() => setSelectedDeptFilter(dep)}
                  className={`px-3 py-1 rounded-xl text-[11px] font-bold transition-all ${
                    selectedDeptFilter === dep
                      ? 'bg-amber-500 text-slate-950 shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-white'
                  }`}
                >
                  {dep === 'TODOS' ? 'Todos (Bolivia)' : dep}
                </button>
              ))}
            </div>

            {/* Grid de Escuelas Normales */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              {ESFM_NATIONAL_DIRECTORY.filter(
                (inst) => selectedDeptFilter === 'TODOS' || inst.departamento === selectedDeptFilter
              ).map((inst) => (
                <div
                  key={inst.id}
                  className="p-4 rounded-2xl bg-slate-100/90 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800 hover:border-amber-500/40 transition-all space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white leading-snug">
                      {inst.nombre}
                    </span>
                    <span className={`text-[9px] font-black px-2 py-0.5 rounded-md shrink-0 ${
                      inst.tipo === 'ESFM'
                        ? 'bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-700/50'
                        : 'bg-cyan-50 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-700/50'
                    }`}>
                      {inst.tipo}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="font-bold text-cyan-400">{inst.departamento}</span>
                    <span>•</span>
                    <span>{inst.municipioSede}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed pt-0.5">
                    <strong className="text-slate-500 dark:text-slate-400">Especialidades:</strong> {inst.especialidadesDestacadas}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL INTERACTIVO: CÁPSULA "MÉTODO MASHAL" (3 PASOS)                       */}
      {/* ========================================================================= */}
      {activeMissionModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-3xl max-w-2xl w-full p-6 space-y-5 shadow-2xl relative">
            <button
              onClick={() => setActiveMissionModal(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Cabecera del Modal */}
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 block mb-1">
                Misión {activeMissionModal.dia} • {activeMissionModal.areaFoco} • Método proyectoedu.cloud
              </span>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {activeMissionModal.titulo}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {activeMissionModal.subtituloDidactico}
              </p>
            </div>

            {/* PASO 1: El Mashal (Analogía Cotidiana) */}
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-600/40 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-800 dark:text-amber-300">
                <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>Paso 1: El Mashal • {activeMissionModal.principioClave.titulo}</span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                {activeMissionModal.principioClave.analogia}
              </p>
              <div className="p-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-[11px] text-amber-800 dark:text-amber-300 font-semibold">
                💡 <strong>El Truco de Examen:</strong> {activeMissionModal.principioClave.truco}
              </div>
            </div>

            {/* PASO 2: Pizarra de Trampas Tachadas */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
              <span className="text-xs font-extrabold text-slate-900 dark:text-white block">
                Paso 2: Pizarra de Trampas Típicas Tachadas
              </span>
              <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                "{activeMissionModal.ejemploPizarra.enunciado}"
              </p>

              <div className="space-y-1.5 pt-1">
                {activeMissionModal.ejemploPizarra.analisisOpciones.map((op: any, i: number) => (
                  <div
                    key={i}
                    className={`p-2.5 rounded-xl border text-xs flex items-start gap-2 ${
                      op.esTrampa ? 'bg-rose-50/50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/50 text-slate-700 dark:text-slate-300' : 'bg-emerald-50/50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800/50 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    <span className="font-bold shrink-0">{op.letra})</span>
                    <div className="space-y-0.5">
                      <span className={op.esTrampa ? 'line-through text-slate-500 dark:text-slate-400' : 'font-semibold text-slate-900 dark:text-white'}>
                        {op.texto}
                      </span>
                      <p className={`text-[11px] ${op.esTrampa ? 'text-rose-700 dark:text-rose-300' : 'text-emerald-700 dark:text-emerald-300'}`}>
                        {op.explicacion}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* PASO 3: Tu Turno con Salvavidas Socrático */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
              <span className="text-xs font-extrabold text-slate-900 dark:text-white block">
                Paso 3: Tu Turno • Aplica lo Aprendido
              </span>
              <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                {activeMissionModal.ejercicioPractica.enunciado}
              </p>

              {/* Salvavidas Socrático */}
              {missionShowSalvavidas && (
                <div className="p-3 rounded-xl bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-200 dark:border-cyan-600/50 text-xs text-cyan-900 dark:text-cyan-200 animate-fadeIn">
                  💡 <strong>Salvavidas Socrático:</strong> {activeMissionModal.ejercicioPractica.salvavidas}
                </div>
              )}

              {/* Opciones Interactivas */}
              <div className="space-y-1.5">
                {activeMissionModal.ejercicioPractica.opciones.map((opt: any) => {
                  const isSelected = missionUserSelectedOption === opt.id;

                  return (
                    <button
                      key={opt.id}
                      onClick={() => setMissionUserSelectedOption(opt.id)}
                      className={`w-full p-3 rounded-xl border text-left text-xs transition-all flex items-start gap-2 ${
                        isSelected
                          ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-400 text-slate-900 dark:text-white ring-1 ring-amber-500/40'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <span className={`w-5 h-5 rounded-md flex items-center justify-center font-bold text-xs shrink-0 ${
                        isSelected ? 'bg-amber-500 text-slate-950 font-black' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                      }`}>
                        {opt.id}
                      </span>
                      <span>{opt.texto}</span>
                    </button>
                  );
                })}
              </div>

              {/* Feedback de Validación */}
              {missionValidationFeedback === 'CORRECT' && (
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-500/80 text-emerald-900 dark:text-emerald-200 text-xs flex items-center gap-2 animate-fadeIn">
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span><strong>¡Correcto!</strong> {activeMissionModal.ejercicioPractica.explicacionFinal}</span>
                </div>
              )}

              {missionValidationFeedback === 'WRONG' && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/80 border border-rose-300 dark:border-rose-500/80 text-rose-900 dark:text-rose-200 text-xs animate-fadeIn">
                  ❌ Respuesta incorrecta. Revisa el salvavidas socrático arriba y vuelve a intentarlo.
                </div>
              )}

              {/* Botón de Comprobar */}
              <div className="pt-2 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setMissionShowSalvavidas(!missionShowSalvavidas)}
                  className="text-xs text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 font-semibold"
                >
                  {missionShowSalvavidas ? 'Ocultar Pista' : '💡 Pedir Salvavidas'}
                </button>

                <button
                  disabled={!missionUserSelectedOption}
                  onClick={handleValidateMission}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs disabled:opacity-40 transition-colors shadow-md shadow-amber-500/20"
                >
                  Validar Respuesta &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
