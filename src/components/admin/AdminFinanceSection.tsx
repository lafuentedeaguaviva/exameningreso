import React, { useEffect, useMemo, useState } from 'react';
import {
  Wallet,
  TrendingUp,
  Clock,
  Users,
  Download,
  RefreshCw,
  BarChart3
} from 'lucide-react';
import {
  AdminUsersAndFinanceService,
  FinanceDashboardSummary
} from '../../domain/services/adminUsersAndFinanceService';
import { DesignTokens } from '../../styles/designTokens';

export const AdminFinanceSection: React.FC = () => {
  const [summary, setSummary] = useState<FinanceDashboardSummary | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const loadFinance = async () => {
    setIsLoading(true);
    const { summary: computed } = await AdminUsersAndFinanceService.loadFinanceSummary();
    setSummary(computed);
    setIsLoading(false);
  };

  useEffect(() => {
    loadFinance();
  }, []);

  const maxMonthlyBob = useMemo(() => {
    if (!summary || summary.monthlyBuckets.length === 0) return 100;
    const maxVal = Math.max(...summary.monthlyBuckets.map(b => b.totalRevenueBob));
    return maxVal > 0 ? Math.ceil(maxVal / 50) * 50 : 100;
  }, [summary]);

  const handleExportCsv = () => {
    if (!summary) return;
    const csv = AdminUsersAndFinanceService.buildMonthlyRevenueCsv(summary.monthlyBuckets);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `selah_ingresos_mensuales_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (isLoading || !summary) {
    return (
      <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
        Calculando ingresos y reportes mensuales...
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Wallet className="w-5 h-5 text-emerald-500" />
            <span>Ingresos y Finanzas Mensuales (QR Bolivia)</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Cálculo automático en tiempo real de todas las órdenes pagadas por mes y tipo de plan.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportCsv}
            className={`px-3.5 py-2 rounded-2xl text-xs font-extrabold inline-flex items-center gap-1.5 ${DesignTokens.button.primaryCyan}`}
          >
            <Download className="w-3.5 h-3.5" />
            <span>Exportar CSV</span>
          </button>
          <button
            type="button"
            onClick={loadFinance}
            className={`px-3.5 py-2 rounded-2xl text-xs font-extrabold inline-flex items-center gap-1.5 ${DesignTokens.button.secondary}`}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Actualizar</span>
          </button>
        </div>
      </div>

      {/* KPIs Financieros */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className={`${DesignTokens.surface.card} rounded-2xl p-4 space-y-1`}>
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <Wallet className="w-3.5 h-3.5 text-emerald-500" />
            <span>Total Recaudado</span>
          </span>
          <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 block">
            Bs. {summary.totalRevenueBob.toFixed(2)}
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
            {summary.paidOrdersCount} pagos confirmados · Ticket Bs. {summary.averageTicketBob.toFixed(1)}
          </span>
        </div>

        <div className={`${DesignTokens.surface.card} rounded-2xl p-4 space-y-1`}>
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-cyan-500" />
            <span>Ingresos este mes</span>
          </span>
          <span className="text-2xl font-black text-slate-900 dark:text-white block">
            Bs. {summary.currentMonthRevenueBob.toFixed(2)}
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
            {summary.monthOverMonthPct !== null
              ? `${summary.monthOverMonthPct >= 0 ? '+' : ''}${summary.monthOverMonthPct}% vs. mes pasado`
              : `Mes anterior: Bs. ${summary.previousMonthRevenueBob.toFixed(2)}`}
          </span>
        </div>

        <div className={`${DesignTokens.surface.card} rounded-2xl p-4 space-y-1`}>
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-amber-500" />
            <span>Por verificar</span>
          </span>
          <span className="text-2xl font-black text-amber-600 dark:text-amber-400 block">
            Bs. {summary.pendingReviewBob.toFixed(2)}
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
            {summary.pendingReviewCount} órdenes pendientes/revisión
          </span>
        </div>

        <div className={`${DesignTokens.surface.card} rounded-2xl p-4 space-y-1`}>
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-violet-500" />
            <span>Conversión Gratis → Pago</span>
          </span>
          <span className="text-2xl font-black text-slate-900 dark:text-white block">
            {summary.conversionRatePct}%
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
            {summary.paidUsersCount} de {summary.totalUsersCount} cuentas activas
          </span>
        </div>
      </div>

      {/* Gráfico de Barras Mensuales (SVG Responsivo) */}
      <div className={`${DesignTokens.surface.card} rounded-3xl p-5 space-y-4`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-cyan-500" />
              <span>Ingresos recaudados por mes (Bs.)</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Comparativa mensual entre Plan Mensual (Bs. 35) y Pase hasta Febrero (Bs. 79).
            </p>
          </div>
          <div className="flex items-center gap-3 text-[11px] font-bold">
            <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" /> Pase Febrero
            </span>
            <span className="inline-flex items-center gap-1.5 text-cyan-700 dark:text-cyan-300">
              <span className="w-2.5 h-2.5 rounded-sm bg-cyan-500 inline-block" /> Plan Mensual
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 items-end h-52 pt-6 pb-2 px-2 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800">
          {summary.monthlyBuckets.slice(-6).map(bucket => {
            const totalHeightPct = Math.max(
              4,
              Math.round((bucket.totalRevenueBob / maxMonthlyBob) * 100)
            );
            const pasePct =
              bucket.totalRevenueBob > 0
                ? Math.round((bucket.paseFebreroRevenueBob / bucket.totalRevenueBob) * 100)
                : 0;
            const mensualPct = 100 - pasePct;

            return (
              <div key={bucket.monthKey} className="flex flex-col items-center justify-end h-full gap-1.5">
                <span className="text-[10px] font-black text-slate-700 dark:text-slate-200">
                  Bs. {bucket.totalRevenueBob.toFixed(0)}
                </span>
                <div className="w-full max-w-[44px] flex-1 flex items-end">
                  <div
                    className="w-full rounded-t-xl overflow-hidden flex flex-col justify-end transition-all duration-500 bg-slate-200 dark:bg-slate-800"
                    style={{ height: `${bucket.totalRevenueBob > 0 ? totalHeightPct : 4}%` }}
                    title={`${bucket.monthLabel}: Bs. ${bucket.totalRevenueBob.toFixed(2)} (${bucket.totalOrders} pagos)`}
                  >
                    {bucket.mensualRevenueBob > 0 && (
                      <div
                        className="w-full bg-cyan-500"
                        style={{ height: `${mensualPct}%` }}
                      />
                    )}
                    {bucket.paseFebreroRevenueBob > 0 && (
                      <div
                        className="w-full bg-emerald-500"
                        style={{ height: `${pasePct}%` }}
                      />
                    )}
                  </div>
                </div>
                <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                  {bucket.monthLabel}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tabla Resumen Mensual */}
      <div className={`${DesignTokens.surface.card} rounded-3xl p-5 space-y-3`}>
        <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
          Detalle mensual de ingresos
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                <th className="py-2.5 pr-3 font-extrabold">Mes</th>
                <th className="py-2.5 px-3 font-extrabold">Plan Mensual</th>
                <th className="py-2.5 px-3 font-extrabold">Pase Febrero</th>
                <th className="py-2.5 px-3 font-extrabold">Pagos</th>
                <th className="py-2.5 pl-3 font-extrabold text-right">Total (Bs.)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {[...summary.monthlyBuckets].reverse().map(b => (
                <tr key={b.monthKey} className="hover:bg-slate-50 dark:hover:bg-slate-900/50">
                  <td className="py-2.5 pr-3 font-black text-slate-900 dark:text-white">
                    {b.monthLabel}
                  </td>
                  <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300">
                    {b.mensualCount} (Bs. {b.mensualRevenueBob.toFixed(2)})
                  </td>
                  <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300">
                    {b.paseFebreroCount} (Bs. {b.paseFebreroRevenueBob.toFixed(2)})
                  </td>
                  <td className="py-2.5 px-3 font-bold text-slate-700 dark:text-slate-200">
                    {b.totalOrders}
                  </td>
                  <td className="py-2.5 pl-3 font-black text-right text-emerald-600 dark:text-emerald-400">
                    Bs. {b.totalRevenueBob.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
