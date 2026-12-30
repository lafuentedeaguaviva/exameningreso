import React from 'react';
import { ActiveNavView } from './Sidebar';
import { AppModuleId } from '../../types/auth';
import { CampsSubView } from '../../types/camps';
import {
  Zap,
  LineChart,
  Building2,
  Trophy,
  Calendar,
  Compass,
  Layers,
  BookOpen,
  BarChart3
} from 'lucide-react';

interface MobileBottomNavProps {
  readonly activeView: ActiveNavView;
  readonly onSelectView: (view: ActiveNavView) => void;
  readonly activeModule?: AppModuleId;
  readonly campsSubView?: CampsSubView;
  readonly onSelectCampsSubView?: (sub: CampsSubView) => void;
  readonly onOpenStudyTools?: () => void;
  readonly pendingWorksheetsCount?: number;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeView,
  onSelectView,
  activeModule = 'INGRESO_UNIVERSITARIO',
  campsSubView = 'CAMINO',
  onSelectCampsSubView,
  pendingWorksheetsCount = 0
}) => {
  if (activeModule === 'CAMPAMENTOS') {
    const campItems = [
      {
        id: 'camino',
        label: 'Hoy',
        isActive: activeView === 'campamentos' && campsSubView === 'CAMINO',
        badge: 0,
        icon: <Compass className="w-4 h-4" />,
        onClick: () => {
          onSelectCampsSubView?.('CAMINO');
          onSelectView('campamentos');
        }
      },
      {
        id: 'cuaderno',
        label: 'Cuaderno',
        isActive: activeView === 'campamentos' && campsSubView === 'CUADERNO',
        badge: pendingWorksheetsCount,
        icon: <BookOpen className="w-4 h-4" />,
        onClick: () => {
          onSelectCampsSubView?.('CUADERNO');
          onSelectView('campamentos');
        }
      },
      {
        id: 'historial',
        label: 'Historial',
        isActive: activeView === 'campamentos' && campsSubView === 'HISTORIAL',
        badge: 0,
        icon: <BarChart3 className="w-4 h-4" />,
        onClick: () => {
          onSelectCampsSubView?.('HISTORIAL');
          onSelectView('campamentos');
        }
      },
      {
        id: 'horario',
        label: 'Horario',
        isActive: activeView === 'campamentos' && campsSubView === 'HORARIO',
        badge: 0,
        icon: <Calendar className="w-4 h-4" />,
        onClick: () => {
          onSelectCampsSubView?.('HORARIO');
          onSelectView('campamentos');
        }
      },
      {
        id: 'escuelas',
        label: 'Escuelas',
        isActive: activeView === 'campamentos' && campsSubView === 'ESCUELAS',
        badge: 0,
        icon: <Layers className="w-4 h-4" />,
        onClick: () => {
          onSelectCampsSubView?.('ESCUELAS');
          onSelectView('campamentos');
        }
      }
    ];

    return (
      <div className="lg:hidden fixed bottom-2.5 inset-x-3 z-40 pb-safe pointer-events-none">
        <nav className="pointer-events-auto max-w-md mx-auto p-1.5 rounded-3xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-slate-200/90 dark:border-slate-700/80 shadow-[0_12px_34px_-6px_rgba(15,23,42,0.22)] dark:shadow-[0_14px_36px_-6px_rgba(0,0,0,0.65)]">
          <div className="grid grid-cols-5 gap-1">
            {campItems.map(item => (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className={`relative py-2 px-1 rounded-2xl flex flex-col items-center justify-center gap-0.5 transition-all duration-200 active:scale-95 ${
                  item.isActive
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 shadow-md shadow-emerald-500/25 font-extrabold'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-semibold'
                }`}
              >
                {item.icon}
                <span className="text-[10px] leading-tight tracking-tight">{item.label}</span>
                {item.badge > 0 && (
                  <span className="absolute top-1 right-1.5 min-w-[15px] h-[15px] px-1 rounded-full bg-amber-500 text-slate-950 text-[9px] font-black flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </nav>
      </div>
    );
  }
  const isExplorerGroup =
    activeView === 'explorer' ||
    activeView === 'universidades' ||
    activeView === 'normales' ||
    activeView === 'policia' ||
    activeView === 'militares';

  const isStudyGroup = activeView === 'journey' || activeView === 'exam' || activeView === 'gap';

  const items: ReadonlyArray<{
    readonly id: ActiveNavView;
    readonly label: string;
    readonly isActive: boolean;
    readonly accentClass: string;
    readonly icon: React.ReactNode;
  }> = [
    {
      id: 'journey',
      label: 'Estudio',
      isActive: isStudyGroup,
      accentClass: 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 shadow-md shadow-cyan-500/25',
      icon: <Zap className="w-4 h-4" />
    },
    {
      id: 'avance',
      label: 'Mi Avance',
      isActive: activeView === 'avance',
      accentClass: 'bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 shadow-md shadow-emerald-500/25',
      icon: <LineChart className="w-4 h-4" />
    },
    {
      id: 'explorer',
      label: 'Carreras',
      isActive: isExplorerGroup,
      accentClass: 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 shadow-md shadow-cyan-500/25',
      icon: <Building2 className="w-4 h-4" />
    },
    {
      id: 'arena',
      label: 'Arena 9PM',
      isActive: activeView === 'arena',
      accentClass: 'bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 shadow-md shadow-amber-500/25',
      icon: <Trophy className="w-4 h-4" />
    },
    {
      id: 'calendar',
      label: 'Fechas',
      isActive: activeView === 'calendar',
      accentClass: 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 shadow-md shadow-cyan-500/25',
      icon: <Calendar className="w-4 h-4" />
    }
  ];

  return (
    <div className="lg:hidden fixed bottom-2.5 inset-x-3 z-40 pb-safe pointer-events-none">
      <nav className="pointer-events-auto max-w-md mx-auto p-1.5 rounded-3xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-slate-200/90 dark:border-slate-700/80 shadow-[0_12px_34px_-6px_rgba(15,23,42,0.22)] dark:shadow-[0_14px_36px_-6px_rgba(0,0,0,0.65)]">
        <div className="grid grid-cols-5 gap-1">
          {items.map(item => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectView(item.id)}
              className={`py-2 px-1 rounded-2xl flex flex-col items-center justify-center gap-0.5 transition-all duration-200 active:scale-95 ${
                item.isActive
                  ? `${item.accentClass} font-extrabold`
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-semibold'
              }`}
            >
              {item.icon}
              <span className="text-[10px] leading-tight tracking-tight">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
};
