import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  GraduationCap,
  Rocket,
  Sparkles,
  Tent
} from 'lucide-react';
import { AppModuleId } from '../../types/auth';
import { CampsSubView } from '../../types/camps';

export type OnboardingTrackChoice = 'CAMPAMENTOS' | 'NORMAL' | 'AMBOS';

export interface StudentOnboardingResult {
  readonly track: OnboardingTrackChoice;
  readonly studentName: string;
  readonly gradeLabel: string;
  readonly initialModule: AppModuleId;
  readonly campsAction: CampsSubView;
  readonly selectedCampId?: string;
}

interface StudentOnboardingWizardProps {
  readonly defaultName?: string;
  readonly onComplete: (result: StudentOnboardingResult) => void;
}

const GRADE_OPTIONS: ReadonlyArray<{ readonly id: string; readonly label: string; readonly tag: string }> = [
  { id: '4° Primaria', label: '4° Primaria', tag: 'Primaria' },
  { id: '5° Primaria', label: '5° Primaria', tag: 'Primaria' },
  { id: '6° Primaria', label: '6° Primaria', tag: 'Primaria' },
  { id: '1° Secundaria', label: '1° Secundaria', tag: 'Secundaria' },
  { id: '2° Secundaria', label: '2° Secundaria', tag: 'Secundaria' },
  { id: '3° Secundaria', label: '3° Secundaria', tag: 'Secundaria' },
  { id: '4° Secundaria', label: '4° Secundaria', tag: 'Secundaria' },
  { id: '5° Secundaria', label: '5° Secundaria', tag: 'Secundaria' },
  { id: '6° Secundaria', label: '6° Secundaria', tag: 'Pre-U' }
];

const STARTER_CAMPS_BY_STAGE: ReadonlyArray<{
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly emoji: string;
  readonly grades: ReadonlyArray<string>;
}> = [
  {
    id: 'camp-mat-basico',
    title: 'Suma y Resta desde Cero',
    subtitle: 'Bases sólidas y Truco Ninja -1',
    emoji: '➕',
    grades: ['4° Primaria', '5° Primaria']
  },
  {
    id: 'camp-mat-fracciones',
    title: 'Fracciones sin Miedo',
    subtitle: 'Equivalentes, suma, resta y problemas',
    emoji: '🍕',
    grades: ['5° Primaria', '6° Primaria', '1° Secundaria']
  },
  {
    id: 'camp-mat-decimales',
    title: 'Decimales y Porcentajes',
    subtitle: 'Alineación de coma y descuentos reales',
    emoji: '💯',
    grades: ['5° Primaria', '6° Primaria', '1° Secundaria', '2° Secundaria']
  },
  {
    id: 'camp-mat-algebra',
    title: 'Álgebra Inicial y Ecuaciones',
    subtitle: 'Polinomios, signos y despejes paso a paso',
    emoji: '✖️',
    grades: ['1° Secundaria', '2° Secundaria', '3° Secundaria', '4° Secundaria']
  },
  {
    id: 'camp-mat-trigonometria',
    title: 'Trigonometría y Funciones',
    subtitle: 'SOHCAHTOA, ángulos notables y nivel Pre-U',
    emoji: '📐',
    grades: ['4° Secundaria', '5° Secundaria', '6° Secundaria']
  }
];

export const StudentOnboardingWizard: React.FC<StudentOnboardingWizardProps> = ({
  defaultName = '',
  onComplete
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [track, setTrack] = useState<OnboardingTrackChoice>('CAMPAMENTOS');
  const [studentName, setStudentName] = useState<string>(defaultName);
  const [gradeLabel, setGradeLabel] = useState<string>('5° Primaria');

  const recommendedCamps = useMemo(() => {
    const matched = STARTER_CAMPS_BY_STAGE.filter(c => c.grades.includes(gradeLabel));
    return matched.length > 0 ? matched : STARTER_CAMPS_BY_STAGE.slice(0, 3);
  }, [gradeLabel]);

  const finishWizard = (campsAction: CampsSubView, selectedCampId?: string) => {
    const cleanName = studentName.trim() || defaultName.trim() || 'Estudiante';
    const initialModule: AppModuleId =
      track === 'NORMAL' ? 'INGRESO_UNIVERSITARIO' : 'CAMPAMENTOS';

    onComplete({
      track,
      studentName: cleanName,
      gradeLabel,
      initialModule,
      campsAction,
      selectedCampId
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-2xl rounded-3xl bg-slate-900/95 border border-slate-800 shadow-2xl p-6 sm:p-8 space-y-6">
        {/* Barra superior de progreso */}
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />3 días gratis de prueba
          </span>
          <span className="text-xs font-bold text-slate-400">Paso {step} de 3</span>
        </div>

        <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        {step === 1 && (
          <div className="space-y-5">
            <div className="space-y-1.5">
              <h1 className="text-2xl sm:text-3xl font-black text-white">
                ¡Bienvenido! ¿Qué quieres practicar hoy?
              </h1>
              <p className="text-sm text-slate-400">
                Elige tu camino para mostrarte solo lo que necesitas, paso a paso y sin enredos.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {[
                {
                  id: 'CAMPAMENTOS' as const,
                  icon: Tent,
                  title: 'Campamentos Escolares',
                  desc: 'Refuerzo guiado paso a paso (4° Primaria a 6° Secundaria).',
                  accent: 'border-emerald-500 bg-emerald-500/10'
                },
                {
                  id: 'NORMAL' as const,
                  icon: GraduationCap,
                  title: 'Normal / Universidad (ESFM, UMSA...)',
                  desc: 'Simulacros oficiales y preparación para examen de ingreso.',
                  accent: 'border-cyan-500 bg-cyan-500/10'
                },
                {
                  id: 'AMBOS' as const,
                  icon: Rocket,
                  title: 'Ambos (Campamentos + Admisión)',
                  desc: 'Quiero nivelarme en campamentos y practicar admisión.',
                  accent: 'border-violet-500 bg-violet-500/10'
                }
              ].map(opt => {
                const Icon = opt.icon;
                const selected = track === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTrack(opt.id)}
                    className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center gap-4 ${
                      selected
                        ? opt.accent
                        : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center shrink-0 text-emerald-400">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-black text-base text-white">{opt.title}</div>
                      <div className="text-xs sm:text-sm text-slate-400">{opt.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm transition-all active:scale-95"
              >
                Siguiente <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div className="space-y-1.5">
              <h2 className="text-2xl font-black text-white">Cuéntanos un poquito de ti</h2>
              <p className="text-sm text-slate-400">
                Así preparamos tu ruta ideal desde el primer minuto.
              </p>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                ¿Cómo te llamas?
              </label>
              <input
                type="text"
                value={studentName}
                onChange={e => setStudentName(e.target.value)}
                placeholder="Ej. Mateo"
                className="w-full px-4 py-3 rounded-2xl bg-slate-950 border border-slate-700 focus:border-emerald-500 focus:outline-none text-white font-semibold"
              />
            </div>

            {track !== 'NORMAL' && (
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                  ¿En qué grado estás?
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {GRADE_OPTIONS.map(g => {
                    const active = gradeLabel === g.id;
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setGradeLabel(g.id)}
                        className={`p-2.5 rounded-xl border text-center transition-all ${
                          active
                            ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300 font-black'
                            : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700 font-semibold'
                        }`}
                      >
                        <div className="text-xs sm:text-sm">{g.label}</div>
                        <div className="text-[10px] text-slate-500">{g.tag}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-slate-300 hover:bg-slate-800 text-sm font-bold"
              >
                <ArrowLeft className="w-4 h-4" /> Atrás
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm transition-all active:scale-95"
              >
                Siguiente <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            {track === 'NORMAL' ? (
              <>
                <div className="space-y-1.5">
                  <h2 className="text-2xl font-black text-white">
                    ¡Listo, {studentName.trim() || 'Postulante'}!
                  </h2>
                  <p className="text-sm text-slate-400">
                    Tienes <strong>3 días de prueba gratis</strong> para explorar carreras y hacer tu diagnóstico inicial.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => finishWizard('CAMINO')}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 font-black text-base flex items-center justify-center gap-2 shadow-lg"
                >
                  <GraduationCap className="w-5 h-5" /> Empezar mi preparación ahora
                </button>
              </>
            ) : (
              <>
                <div className="space-y-1.5">
                  <h2 className="text-2xl font-black text-white">
                    ¡Genial, {studentName.trim() || 'Campeón'}! ¿Por dónde empezamos?
                  </h2>
                  <p className="text-sm text-slate-400">
                    Tienes <strong>3 días gratis</strong> sin tarjeta. Si no sabes cuál elegir, haz el diagnóstico rápido.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => finishWizard('CAMINO', recommendedCamps[0]?.id)}
                  className="w-full p-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 text-left flex items-center gap-4 shadow-lg active:scale-[0.99] transition-transform"
                >
                  <div className="w-12 h-12 rounded-2xl bg-slate-950/15 flex items-center justify-center shrink-0">
                    <Compass className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="font-black text-base">
                      No sé por dónde empezar (Diagnóstico rápido)
                    </div>
                    <div className="text-xs font-semibold text-slate-900/80">
                      Recomendado · En 5-10 minutos te ubicamos en el campamento exacto para {gradeLabel}.
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 shrink-0" />
                </button>

                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" /> O elige un campamento para {gradeLabel}:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {recommendedCamps.map(c => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => finishWizard('CAMINO', c.id)}
                        className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 hover:border-emerald-500 text-left flex items-center gap-3 transition-all"
                      >
                        <span className="text-2xl shrink-0">{c.emoji}</span>
                        <div className="min-w-0">
                          <div className="font-black text-sm text-white truncate">{c.title}</div>
                          <div className="text-[11px] text-slate-400 truncate">{c.subtitle}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            <div className="flex justify-start pt-1">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-slate-400 hover:text-white text-sm font-bold"
              >
                <ArrowLeft className="w-4 h-4" /> Atrás
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
