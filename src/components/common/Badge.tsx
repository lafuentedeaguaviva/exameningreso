import React from 'react';

export type BadgeVariant = 'cyan' | 'gold' | 'red' | 'green' | 'teal' | 'gray';

interface BadgeProps {
  readonly text: string;
  readonly variant?: BadgeVariant;
  readonly icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ text, variant = 'teal', icon }) => {
  const getVariantStyles = (v: BadgeVariant): string => {
    switch (v) {
      case 'cyan':
        return 'bg-cyan-50 dark:bg-cyan-950/70 text-cyan-800 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800/60';
      case 'gold':
        return 'bg-amber-50 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800/60';
      case 'red':
        return 'bg-rose-50 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300 border-rose-200 dark:border-rose-800/60';
      case 'green':
        return 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60';
      case 'teal':
        return 'bg-teal-50 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 border-teal-200 dark:border-teal-800/60';
      case 'gray':
      default:
        return 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700';
    }
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${getVariantStyles(variant)}`}>
      {icon}
      <span>{text}</span>
    </span>
  );
};
