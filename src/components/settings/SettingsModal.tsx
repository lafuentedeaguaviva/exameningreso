import React, { useState, useEffect } from 'react';
import { AppSettings, StudentStudyPlan } from '../../types/settings';
import { SettingsService } from '../../domain/services/settingsService';
import { SelectedCareerTarget } from '../../types/admissions';
import { useTheme } from '../../domain/theme/ThemeContext';
import {
  Settings,
  X,
  Clock,
  CheckCircle2,
  Volume2,
  Shuffle,
  AlertTriangle,
  Target,
  Sun,
  Moon,
  Type,
  CalendarCheck,
  Download,
  Flame
} from 'lucide-react';

interface SettingsModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly savedCareersList?: ReadonlyArray<SelectedCareerTarget>;
  readonly activeCareerId?: string;
}

const ALL_WEEK_DAYS = ['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab', 'Dom'];

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  savedCareersList = [],
  activeCareerId
}) => {
  const { isDark, toggleTheme } = useTheme();
  const [settings, setSettings] = useState<AppSettings>(() => SettingsService.getSettings());
  const [activeTab, setActiveTab] = useState<'plan' | 'simulador' | 'metas' | 'interfaz'>('plan');
  const [savedAlert, setSavedAlert] = useState<string | null>(null);

  // Carrera seleccionada para el Plan
  const defaultCareer = savedCareersList.find(c => c.careerId === activeCareerId) || savedCareersList[0];
  const [selectedPlanCareerId, setSelectedPlanCareerId] = useState<string>(() => defaultCareer?.careerId || 'umsa-medicina');

  // Estado del Plan de Estudio
  const [studyPlan, setStudyPlan] = useState<StudentStudyPlan>(() => {
    return SettingsService.getStudyPlan(
      selectedPlanCareerId,
      defaultCareer?.careerName || 'Medicina',
      defaultCareer?.cutoffScore || 74.0
    );
  });

  // Cuando cambia la carrera seleccionada para el plan, cargar su plan específico
  useEffect(() => {
    const cur = savedCareersList.find(c => c.careerId === selectedPlanCareerId) || defaultCareer;
    if (cur) {
      setStudyPlan(SettingsService.getStudyPlan(cur.careerId, cur.careerName, cur.cutoffScore));
    }
  }, [selectedPlanCareerId, defaultCareer, savedCareersList]);

  if (!isOpen) return null;

  const triggerSaveAlert = (msg: string) => {
    setSavedAlert(msg);
    setTimeout(() => setSavedAlert(null), 2500);
  };

  const handleUpdateSetting = <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    const updated = SettingsService.updateSettings({ [key]: value });
    setSettings(updated);
    triggerSaveAlert('Ajuste guardado');
  };

  const handleSavePlan = () => {
    const saved = SettingsService.saveStudyPlan(studyPlan);
    setStudyPlan(saved);
    triggerSaveAlert('¡Plan de estudio guardado con éxito!');
  };

  const handleToggleDay = (day: string) => {
    const active = studyPlan.activeDays || [];
    const updatedDays = active.includes(day)
      ? active.filter(d => d !== day)
      : [...active, day];

    // Al menos 1 día debe quedar seleccionado
    if (updatedDays.length > 0) {
      setStudyPlan({
        ...studyPlan,
        activeDays: updatedDays,
        daysPerWeek: updatedDays.length
      });
    }
  };

  const handleDownloadPlanSheet = () => {
    const weeklyHours = (studyPlan.dailyStudyHours || 2) * (studyPlan.activeDays?.length || 6);
    const totalHours = weeklyHours * (studyPlan.weeksRemaining || 8);

    const textContent = `=====================================================
SELAH BOLIVIA — FICHA OFICIAL DEL PLAN DE ESTUDIO
=====================================================
Carrera Objetivo: ${studyPlan.careerName}
Meta de Puntaje: ${studyPlan.targetScore} / 100 pts
Fecha de Planificación: ${new Date().toLocaleDateString('es-BO')}

PARÁMETROS DE DEDICACIÓN:
- Horas de estudio diario: ${studyPlan.dailyStudyHours} horas/día
- Días de estudio semanales: ${studyPlan.activeDays.join(', ')} (${studyPlan.activeDays.length} días)
- Semanas estimadas hasta el examen: ${studyPlan.weeksRemaining} semanas
- Horas de estudio semanales: ${weeklyHours} horas
- TOTAL ESTIMADO HASTA EL EXAMEN: ${totalHours} HORAS DE DEDICACIÓN

ESTRATEGIA PEDAGÓGICA SELECCIONADA:
${studyPlan.studyStrategy === 'AREAS_CRITICAS' ? '• Enfoque en Áreas Críticas: Priorizar materias con mayor peso en el examen y menor rendimiento actual.' : ''}
${studyPlan.studyStrategy === 'SIMULACROS_INTENSIVOS' ? '• Simulacros Intensivos: Resolver 1 examen cronometrado cada 2 días con análisis de justificaciones.' : ''}
${studyPlan.studyStrategy === 'EQUILIBRADO' ? '• Preparación Equilibrada: Repasar 1 materia diferente cada día con retos conceptuales.' : ''}

COMPROMISO PERSONAL DEL POSTULANTE:
"${studyPlan.personalCommitment}"

REGLAS DE ORO PARA EL DÍA DEL EXAMEN:
1. No memorizar respuestas, deducir conceptos.
2. Descansar 8 horas antes del examen oficial.
3. Llegar al recinto con 45 minutos de anticipación con C.I. y comprobante de inscripción.
=====================================================
Generado por proyectoedu.cloud • Tu Plataforma de Admisión
=====================================================`;

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `plan_estudio_selah_${studyPlan.careerName.toLowerCase().replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    triggerSaveAlert('Ficha del plan descargada');
  };

  const currentCareerMeta = savedCareersList.find(c => c.careerId === selectedPlanCareerId) || defaultCareer;
  const weeklyHoursTotal = (studyPlan.dailyStudyHours || 2) * (studyPlan.activeDays?.length || 6);
  const totalPrepEstimateHours = weeklyHoursTotal * (studyPlan.weeksRemaining || 8);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border-t sm:border border-slate-200 dark:border-slate-800 rounded-t-3xl sm:rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[92dvh] animate-sheetUp">

        {/* Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 dark:bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 flex items-center justify-center border border-cyan-500/30 shadow-sm">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-black text-slate-900 dark:text-white">
                Centro de Configuración & Plan de Estudio
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Ajustes permanentes del simulador, metas de admisión y preferencias
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {savedAlert && (
              <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 animate-fadeIn bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-xl border border-emerald-300 dark:border-emerald-800">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {savedAlert}
              </span>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center border-b border-slate-200 dark:border-slate-800 px-5 bg-slate-100/60 dark:bg-slate-950/40 text-xs overflow-x-auto">
          <button
            onClick={() => setActiveTab('plan')}
            className={`py-3 px-3 font-bold border-b-2 transition-all flex items-center gap-2 shrink-0 ${activeTab === 'plan'
              ? 'border-cyan-500 text-cyan-600 dark:text-cyan-400'
              : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
          >
            <CalendarCheck className="w-4 h-4" />
            <span>Plan de Estudio</span>
          </button>

          <button
            onClick={() => setActiveTab('simulador')}
            className={`py-3 px-3 font-bold border-b-2 transition-all flex items-center gap-2 shrink-0 ${activeTab === 'simulador'
              ? 'border-cyan-500 text-cyan-600 dark:text-cyan-400'
              : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
          >
            <Clock className="w-4 h-4" />
            <span>Simulador & Examen</span>
          </button>

          <button
            onClick={() => setActiveTab('metas')}
            className={`py-3 px-3 font-bold border-b-2 transition-all flex items-center gap-2 shrink-0 ${activeTab === 'metas'
              ? 'border-cyan-500 text-cyan-600 dark:text-cyan-400'
              : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
          >
            <Target className="w-4 h-4" />
            <span>Metas & Racha</span>
          </button>

          <button
            onClick={() => setActiveTab('interfaz')}
            className={`py-3 px-3 font-bold border-b-2 transition-all flex items-center gap-2 shrink-0 ${activeTab === 'interfaz'
              ? 'border-cyan-500 text-cyan-600 dark:text-cyan-400'
              : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
          >
            <Sun className="w-4 h-4" />
            <span>Tema & Lectura</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">

          {/* ================================================================= */}
          {/* TAB 0: PLAN DE ESTUDIO PERSONALIZADO (NUEVO & PERSISTENTE)        */}
          {/* ================================================================= */}
          {activeTab === 'plan' && (
            <div className="space-y-4">
              {/* Selector de Carrera a planificar */}
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block text-sm">
                      Carrera del Plan
                    </span>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Personaliza y guarda tu cronograma según las exigencias de tu postulación.
                    </p>
                  </div>

                  {savedCareersList.length > 0 && (
                    <select
                      value={selectedPlanCareerId}
                      onChange={(e) => setSelectedPlanCareerId(e.target.value)}
                      className="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-bold text-xs"
                    >
                      {savedCareersList.map(c => (
                        <option key={c.careerId} value={c.careerId}>
                          {c.institutionAcronym} • {c.careerName}
                        </option>
                      ))}
                    </select>
                  )}
                </div>

                {/* Meta de Puntaje */}
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block">Meta de Puntaje Objetivo</span>
                    <span className="text-[11px] text-slate-400">
                      Corte histórico: ~{currentCareerMeta?.cutoffScore || 70} pts
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={51}
                      max={100}
                      value={studyPlan.targetScore}
                      onChange={(e) => setStudyPlan({ ...studyPlan, targetScore: Number(e.target.value) })}
                      className="w-20 px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-black text-center text-sm"
                    />
                    <span className="font-bold text-slate-500">pts</span>
                  </div>
                </div>
              </div>

              {/* Horas y Semanas */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 space-y-2">
                  <span className="font-bold text-slate-900 dark:text-white block">Horas de Estudio al Día</span>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[1, 2, 3, 4].map(h => (
                      <button
                        key={h}
                        onClick={() => setStudyPlan({ ...studyPlan, dailyStudyHours: h })}
                        className={`py-1.5 rounded-xl font-bold text-xs transition-all border ${studyPlan.dailyStudyHours === h
                          ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-black'
                          : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800'
                          }`}
                      >
                        {h} h/día
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 space-y-2">
                  <span className="font-bold text-slate-900 dark:text-white block">Semanas Hasta el Examen</span>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[4, 6, 8, 12].map(w => (
                      <button
                        key={w}
                        onClick={() => setStudyPlan({ ...studyPlan, weeksRemaining: w })}
                        className={`py-1.5 rounded-xl font-bold text-xs transition-all border ${studyPlan.weeksRemaining === w
                          ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-black'
                          : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800'
                          }`}
                      >
                        {w} sem
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Días Activos de la Semana */}
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 dark:text-white">Días de Estudio Semanal</span>
                  <span className="text-[11px] text-cyan-600 dark:text-cyan-400 font-bold">
                    {studyPlan.activeDays?.length || 0} días seleccionados
                  </span>
                </div>
                <div className="grid grid-cols-7 gap-1.5">
                  {ALL_WEEK_DAYS.map(day => {
                    const isSelected = studyPlan.activeDays?.includes(day);
                    return (
                      <button
                        key={day}
                        onClick={() => handleToggleDay(day)}
                        className={`py-2 rounded-xl text-xs font-black transition-all border ${isSelected
                          ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 border-cyan-400 shadow-sm'
                          : 'bg-white dark:bg-slate-900 text-slate-400 border-slate-200 dark:border-slate-800 hover:text-slate-900'
                          }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Estrategia Pedagógica */}
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 space-y-2">
                <span className="font-bold text-slate-900 dark:text-white block">Estrategia de Preparación</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    onClick={() => setStudyPlan({ ...studyPlan, studyStrategy: 'AREAS_CRITICAS' })}
                    className={`p-2.5 rounded-xl border text-left transition-all ${studyPlan.studyStrategy === 'AREAS_CRITICAS'
                      ? 'bg-cyan-50/80 dark:bg-cyan-950/40 border-cyan-500 text-slate-900 dark:text-white font-bold'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                  >
                    <span className="block text-xs">🎯 Áreas Críticas</span>
                    <span className="text-[10px] text-slate-500 block">Mayor peso, menor nota</span>
                  </button>

                  <button
                    onClick={() => setStudyPlan({ ...studyPlan, studyStrategy: 'SIMULACROS_INTENSIVOS' })}
                    className={`p-2.5 rounded-xl border text-left transition-all ${studyPlan.studyStrategy === 'SIMULACROS_INTENSIVOS'
                      ? 'bg-cyan-50/80 dark:bg-cyan-950/40 border-cyan-500 text-slate-900 dark:text-white font-bold'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                  >
                    <span className="block text-xs">⚡ Simulacros</span>
                    <span className="text-[10px] text-slate-500 block">Exámenes cronometrados</span>
                  </button>

                  <button
                    onClick={() => setStudyPlan({ ...studyPlan, studyStrategy: 'EQUILIBRADO' })}
                    className={`p-2.5 rounded-xl border text-left transition-all ${studyPlan.studyStrategy === 'EQUILIBRADO'
                      ? 'bg-cyan-50/80 dark:bg-cyan-950/40 border-cyan-500 text-slate-900 dark:text-white font-bold'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                  >
                    <span className="block text-xs">⚖️ Equilibrado</span>
                    <span className="text-[10px] text-slate-500 block">Rotación diaria regular</span>
                  </button>
                </div>
              </div>

              {/* Compromiso Personal del Estudiante */}
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 space-y-1.5">
                <span className="font-bold text-slate-900 dark:text-white block">Mi Compromiso de Admisión</span>
                <textarea
                  rows={2}
                  value={studyPlan.personalCommitment}
                  onChange={(e) => setStudyPlan({ ...studyPlan, personalCommitment: e.target.value })}
                  placeholder="Ej: Repasar 20 minutos de comprensión lectora cada noche..."
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs"
                />
              </div>

              {/* Métricas Resumen & Acciones de Guardado */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-100 to-cyan-50/50 dark:from-slate-900 dark:to-cyan-950/30 border border-cyan-200 dark:border-cyan-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] text-cyan-600 dark:text-cyan-400 font-black uppercase tracking-wider block">
                    Resumen del Plan
                  </span>
                  <span className="text-sm font-black text-slate-900 dark:text-white">
                    {weeklyHoursTotal}h semanales • ~{totalPrepEstimateHours} horas totales estimadas
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleDownloadPlanSheet}
                    className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-slate-900 font-bold text-xs flex items-center gap-1.5"
                    title="Descargar Ficha para Imprimir"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Ficha</span>
                  </button>

                  <button
                    onClick={handleSavePlan}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-slate-950 font-black text-xs shadow-md transition-all flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Guardar Plan</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 1: SIMULADOR */}
          {activeTab === 'simulador' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40">
                <div className="space-y-0.5 pr-4">
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                    <span className="font-bold text-slate-900 dark:text-white">Aviso Sonoro de Tiempo</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Emite una alerta suave cuando quedan exactamente 10 minutos para concluir el examen oficial.
                  </p>
                </div>
                <button
                  onClick={() => handleUpdateSetting('soundAlertsEnabled', !settings.soundAlertsEnabled)}
                  className={`w-12 h-6 rounded-full transition-colors relative shrink-0 ${settings.soundAlertsEnabled ? 'bg-cyan-500' : 'bg-slate-300 dark:bg-slate-700'
                    }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${settings.soundAlertsEnabled ? 'translate-x-6' : 'translate-x-0.5'
                      }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40">
                <div className="space-y-0.5 pr-4">
                  <div className="flex items-center gap-2">
                    <Shuffle className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                    <span className="font-bold text-slate-900 dark:text-white">Barajar Preguntas Aleatoriamente</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Cambia el orden de preguntas y opciones cada vez que inicias un nuevo simulador.
                  </p>
                </div>
                <button
                  onClick={() => handleUpdateSetting('shuffleQuestions', !settings.shuffleQuestions)}
                  className={`w-12 h-6 rounded-full transition-colors relative shrink-0 ${settings.shuffleQuestions ? 'bg-cyan-500' : 'bg-slate-300 dark:bg-slate-700'
                    }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${settings.shuffleQuestions ? 'translate-x-6' : 'translate-x-0.5'
                      }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40">
                <div className="space-y-0.5 pr-4">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    <span className="font-bold text-slate-900 dark:text-white">Penalización por Error (-0.25 pts)</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Aplica la regla estricta de universidades como San Simón (UMSS) o Escuela Militar de Ingeniería (EMI).
                  </p>
                </div>
                <button
                  onClick={() => handleUpdateSetting('negativeMarkingEnabled', !settings.negativeMarkingEnabled)}
                  className={`w-12 h-6 rounded-full transition-colors relative shrink-0 ${settings.negativeMarkingEnabled ? 'bg-amber-500' : 'bg-slate-300 dark:bg-slate-700'
                    }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${settings.negativeMarkingEnabled ? 'translate-x-6' : 'translate-x-0.5'
                      }`}
                  />
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: METAS & RACHA */}
          {activeTab === 'metas' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 space-y-3">
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-amber-500" />
                  <span className="font-bold text-slate-900 dark:text-white block text-sm">
                    Meta Diaria de Preguntas
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Define cuántas preguntas deseas resolver por día para mantener viva tu racha de fuego.
                </p>

                <div className="grid grid-cols-4 gap-2 pt-1">
                  {[10, 15, 25, 40].map((goal) => (
                    <button
                      key={goal}
                      onClick={() => handleUpdateSetting('dailyQuestionGoal', goal)}
                      className={`py-2 rounded-xl font-black text-xs transition-all border ${settings.dailyQuestionGoal === goal
                        ? 'bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 border-amber-400 shadow-sm'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-400'
                        }`}
                    >
                      {goal} preguntas
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40">
                <div className="space-y-0.5 pr-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                    <span className="font-bold text-slate-900 dark:text-white">Recordatorio Diario de Estudio</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Hora fijada para recordarte repasar antes de que termine el día.
                  </p>
                </div>

                <input
                  type="time"
                  value={settings.studyReminderTime}
                  onChange={(e) => handleUpdateSetting('studyReminderTime', e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-bold text-xs"
                />
              </div>
            </div>
          )}

          {/* TAB 3: TEMA & LECTURA */}
          {activeTab === 'interfaz' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 space-y-3">
                <span className="font-bold text-slate-900 dark:text-white block text-sm">
                  Apariencia Visual
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => { if (isDark) toggleTheme(); }}
                    className={`p-3 rounded-2xl border text-left flex items-center gap-3 transition-all ${!isDark
                      ? 'border-cyan-500 ring-2 ring-cyan-500/30 bg-cyan-50/50 text-slate-900'
                      : 'border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500'
                      }`}
                  >
                    <Sun className="w-5 h-5 text-amber-500" />
                    <div>
                      <strong className="block text-xs font-bold text-slate-900 dark:text-white">Modo Claro</strong>
                      <span className="text-[10px] text-slate-500">Lectura diurna descansada</span>
                    </div>
                  </button>

                  <button
                    onClick={() => { if (!isDark) toggleTheme(); }}
                    className={`p-3 rounded-2xl border text-left flex items-center gap-3 transition-all ${isDark
                      ? 'border-cyan-500 ring-2 ring-cyan-500/30 bg-cyan-950/40 text-white'
                      : 'border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500'
                      }`}
                  >
                    <Moon className="w-5 h-5 text-indigo-400" />
                    <div>
                      <strong className="block text-xs font-bold text-slate-900 dark:text-white">Modo Oscuro</strong>
                      <span className="text-[10px] text-slate-400">Estudio nocturno universitario</span>
                    </div>
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 space-y-3">
                <div className="flex items-center gap-2">
                  <Type className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                  <span className="font-bold text-slate-900 dark:text-white block text-sm">
                    Tamaño de Letra en Simuladores
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(['normal', 'large', 'xlarge'] as const).map((size) => (
                    <button
                      key={size}
                      onClick={() => handleUpdateSetting('questionFontSize', size)}
                      className={`py-2 rounded-xl font-bold text-xs capitalize transition-all border ${settings.questionFontSize === size
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-black'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800'
                        }`}
                    >
                      {size === 'normal' ? 'Normal (14px)' : size === 'large' ? 'Grande (16px)' : 'Extra (18px)'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/80 flex items-center justify-between">
          <span className="text-[11px] text-slate-400">
            proyectoedu.cloud • Sistema Universitario & Normales
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-900 font-bold text-xs transition-colors"
          >
            Listo
          </button>
        </div>

      </div>
    </div>
  );
};
