import React from 'react';
import { ShieldCheck, FileCheck2, GraduationCap, Eye, ArrowLeft } from 'lucide-react';
import { AuthenticatedUser, UserRole } from '../../types/auth';

interface RoleViewSwitcherBarProps {
  readonly realRole: UserRole;
  readonly activeRoleView: UserRole;
  readonly onSwitchRoleView: (nextRole: UserRole) => void;
  readonly impersonatedUser?: AuthenticatedUser | null;
  readonly onExitImpersonation?: () => void;
}

const ROLE_OPTIONS: ReadonlyArray<{
  readonly role: UserRole;
  readonly label: string;
  readonly shortLabel: string;
  readonly icon: React.ComponentType<{ className?: string }>;
}> = [
  { role: 'ADMIN', label: 'Administrador', shortLabel: 'Admin', icon: ShieldCheck },
  { role: 'REVISOR', label: 'Revisor', shortLabel: 'Revisor', icon: FileCheck2 },
  { role: 'ESTUDIANTE', label: 'Estudiante', shortLabel: 'Estud.', icon: GraduationCap }
];

export const RoleViewSwitcherBar: React.FC<RoleViewSwitcherBarProps> = ({
  realRole,
  activeRoleView,
  onSwitchRoleView,
  impersonatedUser = null,
  onExitImpersonation
}) => {
  const allowedRoles: ReadonlyArray<UserRole> =
    realRole === 'ADMIN'
      ? ['ADMIN', 'REVISOR', 'ESTUDIANTE']
      : realRole === 'REVISOR'
      ? ['REVISOR', 'ESTUDIANTE']
      : [];

  if (allowedRoles.length === 0 && !impersonatedUser) {
    return null;
  }

  return (
    <div className="space-y-2">
      {/* Banner de Impersonación (cuando el Admin entra en la cuenta de un usuario específico) */}
      {impersonatedUser && realRole === 'ADMIN' && (
        <div className="px-3.5 py-2.5 rounded-2xl bg-amber-500/15 border border-amber-500/40 text-amber-900 dark:text-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <Eye className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span className="truncate">
              <strong>Modo Soporte:</strong> Viendo cuenta de{' '}
              <strong className="underline">{impersonatedUser.fullName}</strong> ({impersonatedUser.email}) · Plan{' '}
              <strong>{impersonatedUser.planCode}</strong>
            </span>
          </div>
          {onExitImpersonation && (
            <button
              type="button"
              onClick={onExitImpersonation}
              className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[11px] inline-flex items-center gap-1.5 shrink-0 self-start sm:self-auto"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Volver a Admin</span>
            </button>
          )}
        </div>
      )}

      {/* Selector de Rol para Admin (3 roles) y Revisor (2 roles) */}
      {allowedRoles.length > 0 && !impersonatedUser && (
        <div className="inline-flex items-center gap-1 p-1 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          {ROLE_OPTIONS.filter(opt => allowedRoles.includes(opt.role)).map(opt => {
            const Icon = opt.icon;
            const isActive = activeRoleView === opt.role;
            return (
              <button
                key={opt.role}
                type="button"
                onClick={() => onSwitchRoleView(opt.role)}
                className={`px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold inline-flex items-center gap-1.5 transition-all ${
                  isActive
                    ? opt.role === 'ADMIN'
                      ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-xs'
                      : opt.role === 'REVISOR'
                      ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 shadow-xs'
                      : 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
                title={`Ver plataforma como ${opt.label}`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">{opt.label}</span>
                <span className="sm:hidden">{opt.shortLabel}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
