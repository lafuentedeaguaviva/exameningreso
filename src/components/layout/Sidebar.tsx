import React, { useState } from 'react';
import { SelectedCareerTarget } from '../../types/admissions';
import {
  Compass,
  Calendar,
  Building2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Award,
  Layers,
  GraduationCap,
  Shield,
  ShieldCheck,
  School,
  Trophy,
  QrCode,
  LogOut,
  FileCheck2,
  LineChart,
  Wrench,
  BookOpen,
  BarChart3
} from 'lucide-react';
import { AppModuleId, PlanCode, UserRole } from '../../types/auth';
import { CampsSubView } from '../../types/camps';
import { APP_VERSION } from '../../config/appVersion';

export type ActiveNavView =
  | 'journey'
  | 'campamentos'
  | 'avance'
  | 'explorer'
  | 'exam'
  | 'gap'
  | 'arena'
  | 'calendar'
  | 'plans'
  | 'universidades'
  | 'normales'
  | 'policia'
  | 'militares'
  | 'admin';

export type WorkspaceTab = 'actividades' | 'brecha' | 'avance' | 'revancha' | 'simulador' | 'plan';

interface SidebarProps {
  readonly activeView: ActiveNavView;
  readonly onSelectView: (view: ActiveNavView) => void;
  readonly activeCareer?: SelectedCareerTarget;
  readonly activeWorkspaceTab?: WorkspaceTab;
  readonly onSelectWorkspaceTab?: (tab: WorkspaceTab) => void;
  readonly isCollapsed: boolean;
  readonly onToggleCollapse: () => void;
  readonly isOpenMobile: boolean;
  readonly onCloseMobile: () => void;
  readonly userRole?: UserRole;
  readonly planCode?: PlanCode;
  readonly onSignOut?: () => void;
  readonly onOpenStudyTools?: () => void;
  readonly recommendedToolsCount?: number;
  readonly activeModule?: AppModuleId;
  readonly enabledModules?: ReadonlyArray<AppModuleId>;
  readonly onSelectModule?: (mod: AppModuleId) => void;
  readonly campsSubView?: CampsSubView;
  readonly onSelectCampsSubView?: (sub: CampsSubView) => void;
  readonly pendingWorksheetsCount?: number;
  readonly activeCampSummary?: {
    readonly name: string;
    readonly percent: number;
    readonly masteredCount: number;
    readonly totalCount: number;
    readonly emoji?: string;
  };
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  onSelectView,
  activeCareer,
  activeWorkspaceTab = 'actividades',
  onSelectWorkspaceTab,
  isCollapsed,
  onToggleCollapse,
  isOpenMobile,
  onCloseMobile,
  userRole = 'ESTUDIANTE',
  planCode = 'GRATIS',
  onSignOut,
  onOpenStudyTools,
  recommendedToolsCount = 0,
  activeModule = 'INGRESO_UNIVERSITARIO',
  enabledModules = ['INGRESO_UNIVERSITARIO'],
  onSelectModule,
  campsSubView = 'CAMINO',
  onSelectCampsSubView,
  pendingWorksheetsCount = 0,
  activeCampSummary
}) => {
  const canSwitchModules = enabledModules.length > 1;
  const isCampsMode = activeModule === 'CAMPAMENTOS';
  const [isWorkspaceOpen, setIsWorkspaceOpen] = useState<boolean>(true);
  const [isExplorerOpen, setIsExplorerOpen] = useState<boolean>(false);

  const handleNavClick = (view: ActiveNavView) => {
    onSelectView(view);
    onCloseMobile();
  };

  const handleWorkspaceSubItemClick = (tab: WorkspaceTab) => {
    onSelectWorkspaceTab?.(tab);
    handleNavClick('journey');
  };

  const WORKSPACE_ITEMS: ReadonlyArray<{ readonly id: WorkspaceTab; readonly label: string }> = [
    { id: 'actividades', label: '⚡ 1. Actividades de Hoy' },
    { id: 'brecha', label: '📊 2. Brecha & Diagnóstico' },
    { id: 'revancha', label: '⚔️ 3. Revancha' },
    { id: 'simulador', label: '📝 4. Simulador Oficial' },
    { id: 'plan', label: '📋 5. Mi Plan & Temario' },
    { id: 'avance', label: '📈 6. Mi Avance' }
  ];

  return (
    <>
      {isOpenMobile && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden animate-fadeIn"
        />
      )}

      <aside
        className={`
          fixed top-0 bottom-0 left-0 z-50 bg-white/95 dark:bg-[#091126]/95 backdrop-blur-xl border-r border-slate-200/80 dark:border-slate-800/80 flex flex-col justify-between transition-all duration-300 ease-in-out
          ${isCollapsed ? 'w-20' : 'w-64'}
          ${isOpenMobile ? 'translate-x-0 !w-64 shadow-2xl' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="p-3.5 space-y-3 overflow-y-auto overflow-x-hidden flex-1">
          {/* Marca Minimalista Premium */}
          <div className="flex items-center justify-between px-1 py-1.5 border-b border-slate-200/70 dark:border-slate-800/80 pb-3.5">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo-proyectoedu.png"
                alt="Logo proyectoedu.cloud"
                className="w-9 h-9 rounded-2xl object-cover bg-white p-0.5 shadow-md shadow-cyan-500/15 border border-slate-200 dark:border-slate-700 shrink-0"
              />
              {!isCollapsed && (
                <div className="flex flex-col min-w-0">
                  <span className="font-black text-sm text-slate-900 dark:text-white tracking-tight truncate leading-tight">
                    proyectoedu.cloud
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500">
                    {APP_VERSION}
                  </span>
                </div>
              )}
            </div>

            <button
              onClick={onToggleCollapse}
              className="hidden lg:flex p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              title={isCollapsed ? 'Expandir menú' : 'Compactar menú'}
            >
              {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>

          {/* Switch de Módulo (Solo visible si el usuario tiene acceso a ambos módulos o es Admin/Revisor) */}
          {canSwitchModules && onSelectModule && !isCollapsed && (
            <div className="p-1 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 grid grid-cols-2 gap-1">
              <button
                type="button"
                onClick={() => {
                  onSelectModule('INGRESO_UNIVERSITARIO');
                  onCloseMobile();
                }}
                className={`py-1.5 px-2 rounded-xl text-[11px] font-black transition-all ${
                  !isCampsMode
                    ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                🎓 Ingreso
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectModule('CAMPAMENTOS');
                  onCloseMobile();
                }}
                className={`py-1.5 px-2 rounded-xl text-[11px] font-black transition-all ${
                  isCampsMode
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                ⛺ Campamentos
              </button>
            </div>
          )}

          {/* MODO CAMPAMENTOS (100% AISLADO SIN CARRERAS UNIVERSITARIAS) */}
          {isCampsMode ? (
            <div className="space-y-2 pt-0.5">
              {/* Tarjeta compacta de Escuela / Campamento Activo */}
              {activeCampSummary && !isCollapsed && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectCampsSubView?.('CAMINO');
                    handleNavClick('campamentos');
                  }}
                  className="w-full p-3 rounded-2xl text-left bg-gradient-to-br from-emerald-500/12 via-teal-500/8 to-transparent border border-emerald-500/30 hover:border-emerald-500/55 transition-all space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                      {activeCampSummary.emoji || '⛺'} En Curso
                    </span>
                    <span className="text-[10px] font-black text-emerald-700 dark:text-emerald-300">
                      {activeCampSummary.percent}%
                    </span>
                  </div>
                  <p className="text-xs font-black text-slate-900 dark:text-white leading-snug line-clamp-2">
                    {activeCampSummary.name}
                  </p>
                  <div className="space-y-1">
                    <div className="w-full h-1.5 rounded-full bg-slate-200/90 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300"
                        style={{ width: `${activeCampSummary.percent}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block">
                      {activeCampSummary.masteredCount}/{activeCampSummary.totalCount} pasos dominados
                    </span>
                  </div>
                </button>
              )}

              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    onSelectCampsSubView?.('CAMINO');
                    handleNavClick('campamentos');
                  }}
                  title="Hoy y Camino Secuencial"
                  className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} gap-2.5 p-2.5 rounded-xl text-left transition-all ${
                    activeView === 'campamentos' && campsSubView === 'CAMINO'
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black shadow-xs'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-200 font-bold'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Compass className="w-4 h-4 shrink-0" />
                    {!isCollapsed && <span className="text-xs truncate">🎯 Hoy</span>}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onSelectCampsSubView?.('CUADERNO');
                    handleNavClick('campamentos');
                  }}
                  title={
                    pendingWorksheetsCount > 0
                      ? `Mi Cuaderno (${pendingWorksheetsCount} por verificar)`
                      : 'Mi Cuaderno de Ejercicios'
                  }
                  className={`relative w-full flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} gap-2.5 p-2.5 rounded-xl text-left transition-all ${
                    activeView === 'campamentos' && campsSubView === 'CUADERNO'
                      ? 'bg-gradient-to-r from-amber-400 to-emerald-400 text-slate-950 font-black shadow-xs'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-200 font-bold'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <BookOpen className="w-4 h-4 shrink-0" />
                    {!isCollapsed && <span className="text-xs truncate">📓 Mi Cuaderno</span>}
                  </div>
                  {pendingWorksheetsCount > 0 &&
                    (!isCollapsed ? (
                      <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black shrink-0">
                        {pendingWorksheetsCount}
                      </span>
                    ) : (
                      <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-500" />
                    ))}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onSelectCampsSubView?.('HISTORIAL');
                    handleNavClick('campamentos');
                  }}
                  title="Historial y Boletín de Notas"
                  className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} gap-2.5 p-2.5 rounded-xl text-left transition-all ${
                    activeView === 'campamentos' && campsSubView === 'HISTORIAL'
                      ? 'bg-gradient-to-r from-indigo-500 to-violet-500 text-white font-black shadow-xs'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-200 font-bold'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <BarChart3 className="w-4 h-4 shrink-0" />
                    {!isCollapsed && <span className="text-xs truncate">📊 Historial y Notas</span>}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onSelectCampsSubView?.('HORARIO');
                    handleNavClick('campamentos');
                  }}
                  title="Mi Horario Semanal"
                  className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} gap-2.5 p-2.5 rounded-xl text-left transition-all ${
                    activeView === 'campamentos' && campsSubView === 'HORARIO'
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black shadow-xs'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-200 font-bold'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Calendar className="w-4 h-4 shrink-0" />
                    {!isCollapsed && <span className="text-xs truncate">📅 Mi Horario</span>}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onSelectCampsSubView?.('ESCUELAS');
                    handleNavClick('campamentos');
                  }}
                  title="Explorar Escuelas y Campamentos"
                  className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} gap-2.5 p-2.5 rounded-xl text-left transition-all ${
                    activeView === 'campamentos' && campsSubView === 'ESCUELAS'
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black shadow-xs'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-200 font-bold'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Layers className="w-4 h-4 shrink-0" />
                    {!isCollapsed && <span className="text-xs truncate">📚 Escuelas</span>}
                  </div>
                </button>
              </div>

              <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800/80 space-y-1">
                {onOpenStudyTools && (
                  <button
                    type="button"
                    onClick={() => {
                      onOpenStudyTools();
                      onCloseMobile();
                    }}
                    title="Herramientas interactivas"
                    className={`w-full flex items-center ${isCollapsed ? 'justify-center' : ''} gap-2.5 p-2.5 rounded-xl text-left transition-all hover:bg-emerald-500/10 text-slate-700 dark:text-slate-200 font-bold`}
                  >
                    <Wrench className="w-4 h-4 text-emerald-500 shrink-0" />
                    {!isCollapsed && <span className="text-xs truncate">🛠️ Herramientas</span>}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleNavClick('plans')}
                  title="Planes y suscripción"
                  className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} gap-2.5 p-2.5 rounded-xl text-left transition-all ${
                    activeView === 'plans'
                      ? 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 font-black border border-cyan-500/40'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-200 font-bold'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <QrCode className="w-4 h-4 text-cyan-500 shrink-0" />
                    {!isCollapsed && <span className="text-xs truncate">💳 Planes</span>}
                  </div>
                </button>
              </div>
            </div>
          ) : (
            <>
          {/* 1. MI ESTUDIO ACTUAL */}
          <div className="space-y-1 pt-0.5">
            {!isCollapsed ? (
              <div>
                <button
                  onClick={() => setIsWorkspaceOpen(!isWorkspaceOpen)}
                  className={`w-full flex items-center justify-between p-3 rounded-2xl text-left transition-all ${activeView === 'journey'
                      ? 'bg-gradient-to-r from-cyan-500/12 to-teal-500/10 border border-cyan-500/35 shadow-2xs'
                      : 'bg-slate-50/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-7 h-7 rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 flex items-center justify-center shrink-0">
                      <Compass className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] uppercase tracking-wider font-extrabold text-cyan-600 dark:text-cyan-400 block">
                        En Estudio
                      </span>
                      <span className="text-xs font-black text-slate-900 dark:text-white truncate block">
                        {activeCareer
                          ? `${activeCareer.institutionAcronym} • ${activeCareer.careerName}`
                          : 'Mi Espacio'}
                      </span>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 shrink-0 ${isWorkspaceOpen ? 'rotate-180' : ''
                      }`}
                  />
                </button>

                {isWorkspaceOpen && (
                  <div className="mt-1.5 ml-3.5 pl-2.5 border-l-2 border-cyan-500/20 space-y-1">
                    {WORKSPACE_ITEMS.map(item => {
                      const isCurr = activeView === 'journey' && activeWorkspaceTab === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleWorkspaceSubItemClick(item.id)}
                          className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs transition-all text-left ${isCurr
                              ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 font-black shadow-xs'
                              : 'font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                            }`}
                        >
                          <span className="truncate">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <div className="relative group flex justify-center">
                <button
                  onClick={() => handleNavClick('journey')}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${activeView === 'journey'
                      ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 shadow-md font-bold'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                >
                  <Compass className="w-5 h-5" />
                </button>
                <div className="absolute left-full ml-3 top-0 hidden group-hover:block z-50 w-52 p-2.5 rounded-2xl bg-slate-900 text-white border border-slate-700 shadow-2xl space-y-1">
                  <span className="text-[10px] text-cyan-400 font-black block uppercase">
                    {activeCareer?.institutionAcronym || 'ESTUDIO'} • {activeCareer?.careerName || 'Carrera'}
                  </span>
                  <div className="pt-1 border-t border-slate-700/80 space-y-1 text-[11px]">
                    {WORKSPACE_ITEMS.map(item => (
                      <div
                        key={item.id}
                        onClick={() => handleWorkspaceSubItemClick(item.id)}
                        className="hover:text-cyan-300 cursor-pointer py-0.5"
                      >
                        {item.label}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 1.5 ACCESO DIRECTO: MI AVANCE (HISTORIAL GRÁFICO POR FECHA) */}
          <div>
            {!isCollapsed ? (
              <button
                onClick={() => handleNavClick('avance')}
                className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all ${activeView === 'avance'
                    ? 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 font-black border border-emerald-500/40'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-200'
                  }`}
              >
                <div className="flex items-center gap-2">
                  <LineChart className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span className="text-xs font-bold">Mi Avance</span>
                </div>
                <span className="px-1.5 py-0.5 rounded text-[9px] font-black bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                  Gráfico
                </span>
              </button>
            ) : (
              <div className="flex justify-center">
                <button
                  onClick={() => handleNavClick('avance')}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${activeView === 'avance'
                      ? 'bg-emerald-500 text-slate-950 shadow-md'
                      : 'text-emerald-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  title="Mi Avance (Historial por Fecha)"
                >
                  <LineChart className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          {/* 1.6 HERRAMIENTAS DE BOLSILLO POR MATERIA (OCULTAS EN SIMULADOR OFICIAL) */}
          {activeView !== 'exam' && onOpenStudyTools && (
            <div>
              {!isCollapsed ? (
                <button
                  type="button"
                  onClick={() => {
                    onOpenStudyTools();
                    onCloseMobile();
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all hover:bg-cyan-500/10 text-slate-700 dark:text-slate-200 border border-transparent hover:border-cyan-500/30"
                  title="Herramientas de estudio por materia y repaso por tema"
                >
                  <div className="flex items-center gap-2">
                    <Wrench className="w-4 h-4 text-cyan-500 shrink-0" />
                    <span className="text-xs font-bold">Herramientas</span>
                  </div>
                  {recommendedToolsCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-black bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
                      {recommendedToolsCount} activas
                    </span>
                  )}
                </button>
              ) : (
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      onOpenStudyTools();
                      onCloseMobile();
                    }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all text-cyan-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                    title="Herramientas de estudio por materia"
                  >
                    <Wrench className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* 2. EXPLORADOR DE CARRERAS (SELECCIONAR / ELIMINAR CARRERAS) */}
          <div className="space-y-1">
            {!isCollapsed ? (
              <div>
                <button
                  onClick={() => setIsExplorerOpen(!isExplorerOpen)}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-colors ${activeView === 'explorer' ||
                      activeView === 'universidades' ||
                      activeView === 'normales' ||
                      activeView === 'policia' ||
                      activeView === 'militares'
                      ? 'bg-cyan-500/10 text-cyan-800 dark:text-cyan-300 font-bold border border-cyan-500/30'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-200'
                    }`}
                >
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                    <span className="text-xs font-bold">Elegir / Quitar Carreras</span>
                  </div>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${isExplorerOpen ? 'rotate-180' : ''
                      }`}
                  />
                </button>

                {isExplorerOpen && (
                  <div className="mt-1 ml-3 pl-2.5 border-l-2 border-slate-200 dark:border-slate-800 space-y-0.5">
                    <button
                      onClick={() => handleNavClick('explorer')}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>Todo el Catálogo</span>
                    </button>
                    <button
                      onClick={() => handleNavClick('universidades')}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50"
                    >
                      <GraduationCap className="w-3.5 h-3.5 text-cyan-500" />
                      <span>Universidades CEUB</span>
                    </button>
                    <button
                      onClick={() => handleNavClick('normales')}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50"
                    >
                      <School className="w-3.5 h-3.5 text-amber-500" />
                      <span>Normales ESFM</span>
                    </button>
                    <button
                      onClick={() => handleNavClick('policia')}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50"
                    >
                      <Shield className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Policía UNIPOL</span>
                    </button>
                    <button
                      onClick={() => handleNavClick('militares')}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50"
                    >
                      <Award className="w-3.5 h-3.5 text-amber-500" />
                      <span>Institutos FF.AA.</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="relative group flex justify-center">
                <button
                  onClick={() => handleNavClick('explorer')}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${activeView === 'explorer'
                      ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 shadow-md font-bold'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  title="Elegir o Quitar Carreras"
                >
                  <Building2 className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          {/* 3. ARENA COMPETITIVA (DOMINGOS 9:00 PM) */}
          <div>
            {!isCollapsed ? (
              <button
                onClick={() => handleNavClick('arena')}
                className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all ${activeView === 'arena'
                    ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300 font-black border border-amber-500/40'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-200'
                  }`}
              >
                <div className="flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-amber-500 shrink-0" />
                  <span className="text-xs font-bold">Arena Competitiva</span>
                </div>
                <span className="px-1.5 py-0.5 rounded text-[9px] font-black bg-amber-500/20 text-amber-700 dark:text-amber-300">
                  Dom 9PM
                </span>
              </button>
            ) : (
              <div className="flex justify-center">
                <button
                  onClick={() => handleNavClick('arena')}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${activeView === 'arena'
                      ? 'bg-amber-400 text-slate-950 shadow-md'
                      : 'text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  title="Arena Competitiva (Domingos 9:00 PM)"
                >
                  <Trophy className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          {/* 4. CALENDARIO DE CONVOCATORIAS */}
          <div>
            {!isCollapsed ? (
              <button
                onClick={() => handleNavClick('calendar')}
                className={`w-full flex items-center gap-2 p-2.5 rounded-xl text-left transition-colors ${activeView === 'calendar'
                    ? 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 font-bold border border-cyan-500/30'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-200'
                  }`}
              >
                <Calendar className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                <span className="text-xs font-bold">Convocatorias</span>
              </button>
            ) : (
              <div className="flex justify-center">
                <button
                  onClick={() => handleNavClick('calendar')}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${activeView === 'calendar'
                      ? 'bg-cyan-500 text-slate-950 shadow-md'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  title="Calendario de Convocatorias"
                >
                  <Calendar className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
          {/* 5. PLANES Y PASE HASTA FEBRERO */}
          <div>
            {!isCollapsed ? (
              <button
                onClick={() => handleNavClick('plans')}
                className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all ${activeView === 'plans'
                    ? 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 font-black border border-cyan-500/40'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-200'
                  }`}
              >
                <div className="flex items-center gap-2">
                  <QrCode className="w-4 h-4 text-cyan-500 shrink-0" />
                  <span className="text-xs font-bold">Planes & Pase Feb</span>
                </div>
                <span
                  className={`px-1.5 py-0.5 rounded text-[9px] font-black ${planCode === 'PASE_FEBRERO_79'
                      ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                      : 'bg-cyan-500/20 text-cyan-700 dark:text-cyan-300'
                    }`}
                >
                  {planCode === 'PASE_FEBRERO_79' ? 'Activo' : 'Bs. 79'}
                </span>
              </button>
            ) : (
              <div className="flex justify-center">
                <button
                  onClick={() => handleNavClick('plans')}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${activeView === 'plans'
                      ? 'bg-cyan-500 text-slate-950 shadow-md'
                      : 'text-cyan-600 dark:text-cyan-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  title="Planes y Pase hasta Febrero"
                >
                  <QrCode className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
          </>
          )}
        </div>

        {/* Pie Limpio: Panel según Rol (Admin / Revisor) + Cerrar Sesión */}
        <div className="p-3 border-t border-slate-200/80 dark:border-slate-800/80 space-y-1.5">
          {(userRole === 'ADMIN' || userRole === 'REVISOR') &&
            (!isCollapsed ? (
              <button
                onClick={() => handleNavClick('admin')}
                className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 text-slate-600 dark:text-slate-300 transition-colors"
              >
                <div className="flex items-center gap-2">
                  {userRole === 'REVISOR' ? (
                    <FileCheck2 className="w-4 h-4 text-amber-500 shrink-0" />
                  ) : (
                    <ShieldCheck className="w-4 h-4 text-rose-500 shrink-0" />
                  )}
                  <span className="text-xs font-bold">
                    {userRole === 'REVISOR' ? 'Panel Revisor' : 'Panel Administrador'}
                  </span>
                </div>
                <span
                  className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded ${userRole === 'REVISOR'
                      ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                      : 'bg-rose-500/15 text-rose-600 dark:text-rose-300'
                    }`}
                >
                  {userRole === 'REVISOR' ? 'Revisor' : 'Admin'}
                </span>
              </button>
            ) : (
              <div className="flex justify-center">
                <button
                  onClick={() => handleNavClick('admin')}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${userRole === 'REVISOR' ? 'text-amber-500' : 'text-rose-500'
                    }`}
                  title={userRole === 'REVISOR' ? 'Panel Revisor' : 'Panel Administrador'}
                >
                  {userRole === 'REVISOR' ? (
                    <FileCheck2 className="w-5 h-5" />
                  ) : (
                    <ShieldCheck className="w-5 h-5" />
                  )}
                </button>
              </div>
            ))}

          {onSignOut &&
            (!isCollapsed ? (
              <button
                onClick={() => {
                  onCloseMobile();
                  onSignOut();
                }}
                className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors text-xs font-bold"
              >
                <LogOut className="w-4 h-4 shrink-0" />
                <span>Cerrar sesión</span>
              </button>
            ) : (
              <div className="flex justify-center">
                <button
                  onClick={onSignOut}
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  title="Cerrar sesión"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ))}
        </div>
      </aside>
    </>
  );
};
