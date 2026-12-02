import React, { useEffect, useMemo, useState } from 'react';
import {
  Users,
  Search,
  RefreshCw,
  Eye,
  ShieldCheck,
  FileCheck2,
  GraduationCap,
  Crown,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import {
  AdminUserAccount,
  AdminUsersAndFinanceService
} from '../../domain/services/adminUsersAndFinanceService';
import { AuthenticatedUser, PlanCode, UserRole } from '../../types/auth';
import { DesignTokens } from '../../styles/designTokens';

interface AdminUsersSectionProps {
  readonly onImpersonateUser?: (user: AuthenticatedUser) => void;
}

export const AdminUsersSection: React.FC<AdminUsersSectionProps> = ({
  onImpersonateUser
}) => {
  const [users, setUsers] = useState<ReadonlyArray<AdminUserAccount>>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [roleFilter, setRoleFilter] = useState<'TODOS' | UserRole>('TODOS');
  const [planFilter, setPlanFilter] = useState<'TODOS' | PlanCode>('TODOS');
  const [mutatingUserId, setMutatingUserId] = useState<string | null>(null);

  const loadUsers = async () => {
    setIsLoading(true);
    setErrorMsg(null);
    const res = await AdminUsersAndFinanceService.listAllUsers();
    setUsers(res.users);
    setErrorMsg(res.error ?? null);
    setIsLoading(false);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return users.filter(u => {
      if (roleFilter !== 'TODOS' && u.role !== roleFilter) return false;
      if (planFilter !== 'TODOS' && u.planCode !== planFilter) return false;
      if (!q) return true;
      return (
        u.fullName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
      );
    });
  }, [users, searchQuery, roleFilter, planFilter]);

  const handleRoleChange = async (userId: string, nextRole: UserRole) => {
    setMutatingUserId(userId);
    setFeedback(null);
    const res = await AdminUsersAndFinanceService.updateUserRole(userId, nextRole);
    setMutatingUserId(null);
    if (res.ok) {
      setFeedback(res.message || 'Rol actualizado.');
      await loadUsers();
    } else {
      setErrorMsg(res.message || 'No se pudo cambiar el rol.');
    }
  };

  const handlePlanChange = async (userId: string, nextPlan: PlanCode) => {
    setMutatingUserId(userId);
    setFeedback(null);
    const res = await AdminUsersAndFinanceService.updateUserPlan(userId, nextPlan);
    setMutatingUserId(null);
    if (res.ok) {
      setFeedback(res.message || 'Plan actualizado.');
      await loadUsers();
    } else {
      setErrorMsg(res.message || 'No se pudo cambiar el plan.');
    }
  };

  const stats = useMemo(() => {
    return {
      total: users.length,
      estudiantes: users.filter(u => u.role === 'ESTUDIANTE').length,
      revisores: users.filter(u => u.role === 'REVISOR').length,
      pagados: users.filter(u => u.planCode !== 'GRATIS').length
    };
  }, [users]);

  return (
    <div className="space-y-5 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-cyan-500" />
            <span>Gestión de Usuarios, Roles y Soporte</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Visualiza todas las cuentas registradas, cambia roles o planes y entra en la vista de cualquier usuario.
          </p>
        </div>

        <button
          type="button"
          onClick={loadUsers}
          disabled={isLoading}
          className={`px-3.5 py-2 rounded-2xl text-xs font-extrabold inline-flex items-center gap-1.5 self-start sm:self-auto ${DesignTokens.button.secondary}`}
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          <span>Actualizar</span>
        </button>
      </div>

      {/* KPIs rápidos */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className={`${DesignTokens.surface.card} rounded-2xl p-4`}>
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block">
            Total usuarios
          </span>
          <span className="text-2xl font-black text-slate-900 dark:text-white">{stats.total}</span>
        </div>
        <div className={`${DesignTokens.surface.card} rounded-2xl p-4`}>
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block">
            Estudiantes
          </span>
          <span className="text-2xl font-black text-cyan-600 dark:text-cyan-400">{stats.estudiantes}</span>
        </div>
        <div className={`${DesignTokens.surface.card} rounded-2xl p-4`}>
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block">
            Revisores
          </span>
          <span className="text-2xl font-black text-amber-600 dark:text-amber-400">{stats.revisores}</span>
        </div>
        <div className={`${DesignTokens.surface.card} rounded-2xl p-4`}>
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block">
            Planes pagados
          </span>
          <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">{stats.pagados}</span>
        </div>
      </div>

      {feedback && (
        <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs font-semibold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Barra de búsqueda y filtros */}
      <div className={`${DesignTokens.surface.card} rounded-3xl p-4 space-y-3`}>
        <div className="flex flex-col md:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Buscar por nombre o correo electrónico..."
              className="w-full pl-10 pr-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
            />
          </div>

          <select
            value={roleFilter}
            onChange={e => setRoleFilter(e.target.value as any)}
            className="px-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200"
          >
            <option value="TODOS">Todos los roles</option>
            <option value="ESTUDIANTE">Estudiante</option>
            <option value="REVISOR">Revisor</option>
            <option value="ADMIN">Administrador</option>
          </select>

          <select
            value={planFilter}
            onChange={e => setPlanFilter(e.target.value as any)}
            className="px-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200"
          >
            <option value="TODOS">Todos los planes</option>
            <option value="GRATIS">Gratis</option>
            <option value="MENSUAL_35">Mensual (Bs. 35)</option>
            <option value="PASE_FEBRERO_79">Pase Febrero (Bs. 79)</option>
          </select>
        </div>

        {/* Lista de usuarios */}
        {isLoading ? (
          <div className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
            Cargando usuarios desde Supabase...
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
            No se encontraron usuarios con esos filtros.
          </div>
        ) : (
          <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
            {filteredUsers.map(u => {
              const isBusy = mutatingUserId === u.id;
              return (
                <div
                  key={u.id}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-black text-slate-900 dark:text-white truncate">
                        {u.fullName}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-black inline-flex items-center gap-1 ${
                          u.role === 'ADMIN'
                            ? 'bg-violet-500/15 text-violet-700 dark:text-violet-300'
                            : u.role === 'REVISOR'
                            ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                            : 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                        }`}
                      >
                        {u.role === 'ADMIN' ? (
                          <ShieldCheck className="w-3 h-3" />
                        ) : u.role === 'REVISOR' ? (
                          <FileCheck2 className="w-3 h-3" />
                        ) : (
                          <GraduationCap className="w-3 h-3" />
                        )}
                        {u.role}
                      </span>
                      {u.planCode !== 'GRATIS' && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 inline-flex items-center gap-1">
                          <Crown className="w-3 h-3" />
                          {u.planCode === 'PASE_FEBRERO_79' ? 'Pase Febrero' : 'Mensual'}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {u.email} · Registro:{' '}
                      {new Date(u.createdAt).toLocaleDateString('es-BO')}
                      {u.diagnosticoGratisUsado ? ' · Diagnóstico gratis usado' : ''}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap shrink-0">
                    <select
                      disabled={isBusy}
                      value={u.role}
                      onChange={e => handleRoleChange(u.id, e.target.value as UserRole)}
                      className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200"
                      title="Cambiar rol"
                    >
                      <option value="ESTUDIANTE">Estudiante</option>
                      <option value="REVISOR">Revisor</option>
                      <option value="ADMIN">Admin</option>
                    </select>

                    <select
                      disabled={isBusy}
                      value={u.planCode}
                      onChange={e => handlePlanChange(u.id, e.target.value as PlanCode)}
                      className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200"
                      title="Cambiar plan"
                    >
                      <option value="GRATIS">Gratis</option>
                      <option value="MENSUAL_35">Mensual Bs.35</option>
                      <option value="PASE_FEBRERO_79">Pase Feb Bs.79</option>
                    </select>

                    {onImpersonateUser && (
                      <button
                        type="button"
                        onClick={() => onImpersonateUser(u)}
                        className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-105 text-slate-950 font-black text-[11px] inline-flex items-center gap-1.5 shadow-xs"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Entrar en su vista</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
