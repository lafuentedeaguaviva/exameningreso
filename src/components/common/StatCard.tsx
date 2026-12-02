import React from 'react';

interface StatCardProps {
  readonly title: string;
  readonly value: string | number;
  readonly subtitle?: string;
  readonly icon: React.ReactNode;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, subtitle, icon }) => {
  return (
    <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 rounded-xl p-4 flex items-center justify-between shadow-sm">
      <div className="space-y-1">
        <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">{title}</p>
        <p className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">{value}</p>
        {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>}
      </div>
      <div className="p-3 bg-cyan-50 dark:bg-slate-700/40 rounded-lg text-cyan-600 dark:text-cyan-400 border border-cyan-200 dark:border-slate-600/30">
        {icon}
      </div>
    </div>
  );
};
