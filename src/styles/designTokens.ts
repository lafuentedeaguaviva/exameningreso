/**
 * SISTEMA DE TOKENS SEMÁNTICOS DE DISEÑO (Atomic Vibe - Selah)
 * Garantiza paridad absoluta entre Modo Claro (Día/Estudio) y Modo Oscuro (Noche).
 */
export const DesignTokens = {
  surface: {
    page: 'bg-slate-50 dark:bg-[#060B19] text-slate-900 dark:text-slate-100',
    card: 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl',
    cardElevated: 'bg-white dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700/80 shadow-md dark:shadow-2xl',
    inset: 'bg-slate-100/90 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800',
    interactive: 'bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/60 dark:hover:border-cyan-500/60',
    modalBackdrop: 'fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn',
    modalContainer: 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-2xl'
  },
  text: {
    primary: 'text-slate-900 dark:text-white',
    secondary: 'text-slate-600 dark:text-slate-300',
    muted: 'text-slate-500 dark:text-slate-400',
    accent: 'text-cyan-700 dark:text-cyan-400',
    gold: 'text-amber-700 dark:text-amber-300',
    success: 'text-emerald-700 dark:text-emerald-400',
    danger: 'text-rose-700 dark:text-rose-400'
  },
  badge: {
    gold: 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700/60',
    cyan: 'bg-cyan-100 dark:bg-cyan-950/80 text-cyan-800 dark:text-cyan-300 border border-cyan-300 dark:border-cyan-700/60',
    emerald: 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700/60',
    rose: 'bg-rose-100 dark:bg-rose-950/80 text-rose-800 dark:text-rose-300 border border-rose-300 dark:border-rose-700/60',
    neutral: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
  },
  button: {
    primaryCyan: 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 font-bold hover:brightness-110 shadow-md shadow-cyan-500/20',
    primaryAmber: 'bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-bold hover:brightness-110 shadow-md shadow-amber-500/20',
    secondary: 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-semibold'
  }
} as const;
