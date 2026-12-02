import { DepartmentCode, ExamModalityCode } from '../../types/adminSchema';

/**
 * Tokens semánticos de diseño para la Consola Administrativa (Regla III: Atomic Vibe)
 */
export const ADMIN_TOKENS = {
  shellBg: 'bg-slate-950 text-slate-100',
  sidebarBg: 'bg-slate-900 border-r border-slate-800',
  headerBg: 'bg-slate-900/90 border-b border-slate-800 backdrop-blur',
  cardSurface: 'bg-slate-900/90 border border-slate-800 rounded-2xl',
  cardElevated: 'bg-slate-900 border border-cyan-500/30 rounded-2xl shadow-lg',
  subSurface: 'bg-slate-950/80 border border-slate-800 rounded-xl',
  inputField:
    'w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-semibold text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors disabled:opacity-50',
  btnPrimary:
    'px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-400 hover:from-cyan-400 hover:to-teal-300 text-slate-950 font-black text-xs inline-flex items-center gap-1.5 shadow-md shadow-cyan-500/20 transition-all disabled:opacity-50',
  btnSecondary:
    'px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 hover:text-white font-bold text-xs inline-flex items-center gap-1.5 transition-colors disabled:opacity-50',
  btnAccent:
    'px-3 py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-300 font-bold text-xs inline-flex items-center gap-1.5 transition-colors',
  btnDanger:
    'px-2.5 py-1.5 rounded-xl bg-rose-950/50 hover:bg-rose-900/70 border border-rose-800/60 text-rose-300 font-bold text-xs inline-flex items-center gap-1 transition-colors',
  badgePrimary:
    'px-2 py-0.5 rounded-lg bg-cyan-950/70 border border-cyan-800/70 text-cyan-300 text-[10px] font-black uppercase tracking-wide',
  badgeSuccess:
    'px-2 py-0.5 rounded-lg bg-emerald-950/70 border border-emerald-800/70 text-emerald-300 text-[10px] font-black uppercase tracking-wide',
  badgeMuted:
    'px-2 py-0.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 text-[10px] font-bold',
  modalBackdrop:
    'fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto'
} as const;

export const BOLIVIAN_DEPARTMENTS: ReadonlyArray<{ readonly code: DepartmentCode; readonly label: string }> = [
  { code: 'LA_PAZ', label: 'La Paz' },
  { code: 'COCHABAMBA', label: 'Cochabamba' },
  { code: 'SANTA_CRUZ', label: 'Santa Cruz' },
  { code: 'ORURO', label: 'Oruro' },
  { code: 'POTOSI', label: 'Potosí' },
  { code: 'CHUQUISACA', label: 'Chuquisaca' },
  { code: 'TARIJA', label: 'Tarija' },
  { code: 'BENI', label: 'Beni' },
  { code: 'PANDO', label: 'Pando' },
  { code: 'NACIONAL', label: 'Nacional (Bolivia)' }
];

export const OFFICIAL_EXAM_MODALITIES: ReadonlyArray<{ readonly code: ExamModalityCode; readonly label: string }> = [
  { code: 'PSA_DIRECTO', label: 'PSA Directo (Prueba de Suficiencia Académica)' },
  { code: 'PREFACULTATIVO', label: 'Curso Prefacultativo (CPF / CUP)' },
  { code: 'EXAMEN_UNICO_FACULTAD', label: 'Examen Único Facultativo (Compartido por Facultad)' },
  { code: 'EXAMEN_UNICO_NACIONAL', label: 'Examen Único Nacional (ej. ESFM MinEdu)' },
  { code: 'EXAMEN_POR_CARRERA', label: 'Examen por Carrera' },
  { code: 'ADMISION_ESPECIAL', label: 'Admisión Especial / Excelencia' }
];

export const SUBJECT_AREAS: ReadonlyArray<{ readonly code: string; readonly label: string }> = [
  { code: 'CIENCIAS_EXACTAS', label: 'Ciencias Exactas y Razonamiento' },
  { code: 'CIENCIAS_SALUD', label: 'Ciencias de la Salud y Naturales' },
  { code: 'HUMANIDADES', label: 'Humanidades, Lenguaje y Sociales' },
  { code: 'NORMATIVA', label: 'Normativa, Psicotécnico y Pedagógica' }
];
