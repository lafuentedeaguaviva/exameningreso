import React, { useState } from 'react';
import {
  Menu,
  X,
  Sun,
  Moon,
  Sparkles,
  ArrowRight,
  GraduationCap,
  Brain,
  Timer,
  Trophy,
  RotateCcw,
  Target,
  Smartphone,
  CheckCircle2,
  Flame
} from 'lucide-react';
import { useTheme } from '../../domain/theme/ThemeContext';
import { PlanCode } from '../../types/auth';
import { DesignTokens } from '../../styles/designTokens';
import { LandingPricingSection } from './LandingPricingSection';
import { LandingFaqSection } from './LandingFaqSection';
import { LandingProgressChartSection } from './LandingProgressChartSection';
import { LandingInteractiveQuizPreview } from './LandingInteractiveQuizPreview';
import { LandingStudentStoriesSection } from './LandingStudentStoriesSection';
import { AuthModalMode } from '../auth/AuthModal';
import { APP_VERSION } from '../../config/appVersion';

interface LandingPageViewProps {
  readonly onOpenAuth: (mode: AuthModalMode, intendedPlan?: PlanCode | null) => void;
}

const INSTITUTIONS_TRUST = [
  'ESFM Normales',
  'UMSA La Paz',
  'UMSS Cochabamba',
  'UAGRM Santa Cruz',
  'COLMIL',
  'ANAPOL',
  'USFX Chuquisaca',
  'EMI'
] as const;

const BENTO_FEATURES = [
  {
    icon: Timer,
    title: 'Simulacros reales cronometrados',
    description: 'Practica con tiempos, ponderaciones y preguntas oficiales de tu institución exacta.',
    accent: 'text-cyan-600 dark:text-cyan-400 bg-cyan-500/15'
  },
  {
    icon: Brain,
    title: 'Tutor IA Socrático 24/7',
    description: 'No solo te da la respuesta: te guía paso a paso cuando te equivocas hasta que domines el tema.',
    accent: 'text-violet-600 dark:text-violet-400 bg-violet-500/15'
  },
  {
    icon: Target,
    title: 'Diagnóstico de Brecha (Gap)',
    description: 'Mide tu probabilidad real de ingreso por materia y enfoca tu estudio donde más puntos ganas.',
    accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/15'
  },
  {
    icon: Trophy,
    title: 'Arena Competitiva semanal',
    description: 'Mídete cada domingo 9:00 PM contra postulantes de toda Bolivia con avatares seguros.',
    accent: 'text-amber-600 dark:text-amber-400 bg-amber-500/15'
  },
  {
    icon: RotateCcw,
    title: 'Modo Revancha inteligente',
    description: 'Recupera y vuelve a entrenar exactamente las preguntas que fallaste hasta dominarlas al 100%.',
    accent: 'text-teal-600 dark:text-teal-400 bg-teal-500/15'
  },
  {
    icon: Smartphone,
    title: 'Diseñada para tu celular',
    description: 'Estudia 15 minutos en el micro o desde casa. Rápida, ligera y con modo claro/oscuro.',
    accent: 'text-rose-600 dark:text-rose-400 bg-rose-500/15'
  }
] as const;

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Crea tu cuenta en 15 segundos',
    description: 'Ingresa con tu cuenta de Google o correo electrónico desde tu celular.'
  },
  {
    step: '02',
    title: 'Elige tu carrera e institución',
    description: 'Seleccionamos automáticamente tus materias oficiales, ponderaciones y banco de preguntas.'
  },
  {
    step: '03',
    title: 'Entrena y asegura tu ingreso',
    description: 'Sigue tus actividades diarias, corrige tus fallos en Modo Revancha y llega listo a febrero.'
  }
] as const;

export const LandingPageView: React.FC<LandingPageViewProps> = ({ onOpenAuth }) => {
  const { isDark, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const handleNavJump = (id: string) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans overflow-x-hidden ${DesignTokens.surface.page}`}>
      {/* 1. NAVBAR STICKY MOBILE-FIRST */}
      <header className="sticky top-0 z-40 selah-glass border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo-proyectoedu.png"
              alt="Logo proyectoedu.cloud"
              className="w-9 h-9 rounded-2xl object-cover bg-white p-0.5 shadow-md shadow-cyan-500/15 border border-slate-200 dark:border-slate-700"
            />
            <div className="flex items-center gap-1.5">
              <span className="font-black text-base sm:text-lg tracking-tight text-slate-900 dark:text-white">
                proyectoedu.cloud
              </span>
            </div>
          </div>

          {/* Enlaces escritorio */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-bold text-slate-600 dark:text-slate-300">
            <button type="button" onClick={() => handleNavJump('progreso')} className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
              Resultados
            </button>
            <button type="button" onClick={() => handleNavJump('beneficios')} className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
              Beneficios
            </button>
            <button type="button" onClick={() => handleNavJump('planes')} className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
              Planes QR
            </button>
            <button type="button" onClick={() => handleNavJump('faq')} className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
              Preguntas
            </button>
          </nav>

          {/* Acciones derecha */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-amber-400"
              aria-label="Cambiar tema"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="hidden sm:inline-flex px-3.5 py-2 rounded-xl text-xs font-extrabold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Ingresar
            </button>

            <button
              type="button"
              onClick={() => onOpenAuth('register')}
              className={`hidden sm:inline-flex px-4 py-2 rounded-xl text-xs items-center gap-1.5 ${DesignTokens.button.primaryCyan}`}
            >
              <span>Empezar gratis</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-white/90 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200"
              aria-label="Abrir menú"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Menú desplegable móvil */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-4 space-y-2 animate-fadeIn">
            <button type="button" onClick={() => handleNavJump('beneficios')} className="block w-full text-left py-2.5 px-3 rounded-xl text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900">
              Beneficios
            </button>
            <button type="button" onClick={() => handleNavJump('como-funciona')} className="block w-full text-left py-2.5 px-3 rounded-xl text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900">
              Cómo funciona
            </button>
            <button type="button" onClick={() => handleNavJump('planes')} className="block w-full text-left py-2.5 px-3 rounded-xl text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900">
              Planes hasta Febrero
            </button>
            <button type="button" onClick={() => handleNavJump('faq')} className="block w-full text-left py-2.5 px-3 rounded-xl text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900">
              Preguntas frecuentes
            </button>
            <div className="pt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenAuth('login');
                }}
                className={`min-h-[44px] rounded-2xl text-xs font-extrabold ${DesignTokens.button.secondary}`}
              >
                Ingresar
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenAuth('register');
                }}
                className={`min-h-[44px] rounded-2xl text-xs font-black ${DesignTokens.button.primaryCyan}`}
              >
                Crear cuenta
              </button>
            </div>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION (MOBILE-FIRST THUMB ZONE) */}
      <section className="relative pt-10 pb-14 sm:pt-16 sm:pb-20 px-4 sm:px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-800 dark:text-cyan-300 text-xs font-extrabold">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>Preparación inteligente · Admisión 2026–2027 Bolivia</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.12]">
              Asegura tu ingreso a la{' '}
              <span className="bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
                ESFM, Universidad o Instituto
              </span>{' '}
              desde tu celular
            </h1>

            <p className="text-sm sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Simulacros oficiales cronometrados, Tutor IA paso a paso y plan diario inteligente. Estudia con método y mide tu probabilidad real antes del examen de febrero.
            </p>

            {/* CTAs en Zona del Pulgar */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenAuth('register')}
                className={`w-full sm:w-auto min-h-[52px] px-6 py-3.5 rounded-2xl text-sm sm:text-base flex items-center justify-center gap-2 active:scale-[0.98] transition-all ${DesignTokens.button.primaryCyan}`}
              >
                <span>Crear cuenta gratis</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>

              <button
                type="button"
                onClick={() => onOpenAuth('register', 'PASE_FEBRERO_79')}
                className={`w-full sm:w-auto min-h-[52px] px-6 py-3.5 rounded-2xl text-sm sm:text-base flex items-center justify-center gap-2 active:scale-[0.98] transition-all ${DesignTokens.button.secondary}`}
              >
                <span>Ver Pase hasta Febrero (Bs. 79)</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 pt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Registro con Google o correo
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Pago por QR sin tarjeta
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 89 carreras oficiales
              </span>
            </div>
          </div>

          {/* Imagen Editorial Hero + Tarjeta Flotante de Progreso Estudiantil */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="rounded-[2rem] overflow-hidden border-2 border-slate-200 dark:border-slate-800 shadow-2xl shadow-cyan-500/15 bg-slate-900">
                <img
                  src="/images/landing/hero-students-bolivia.jpg"
                  alt="Estudiantes bolivianos preparándose para el examen de ingreso con proyectoedu.cloud"
                  className="w-full aspect-[16/10] object-cover"
                />

                {/* Panel integrado debajo de la foto */}
                <div className="bg-slate-950 text-white p-4 sm:p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="px-2.5 py-1 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 text-[10px] font-black flex items-center gap-1 shrink-0">
                        <GraduationCap className="w-3.5 h-3.5" /> ESFM
                      </span>
                      <span className="text-xs font-bold text-slate-200 truncate">
                        Meta: Ingreso 2027
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-black text-amber-400 shrink-0">
                      <Flame className="w-3.5 h-3.5 fill-amber-400" /> Racha 7d
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400 font-semibold">Probabilidad actual de ingreso</span>
                      <span className="text-emerald-400 font-black">84% · En meta</span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full w-[84%] rounded-full bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400" />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                    <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                      <span className="text-[10px] text-slate-400 block">Preguntas</span>
                      <span className="text-xs font-black text-white">+4,200</span>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                      <span className="text-[10px] text-slate-400 block">Carreras</span>
                      <span className="text-xs font-black text-cyan-300">89 reales</span>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                      <span className="text-[10px] text-slate-400 block">Pase Feb</span>
                      <span className="text-xs font-black text-emerald-300">Bs. 79</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BARRA DE INSTITUCIONES CUBIERTAS */}
      <section className="py-6 border-y border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-slate-900/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="text-center text-[11px] font-extrabold uppercase tracking-widest text-slate-400 mb-4">
            Preparación alineada a exámenes oficiales de Bolivia
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {INSTITUTIONS_TRUST.map(inst => (
              <span
                key={inst}
                className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-xs font-extrabold text-slate-700 dark:text-slate-300"
              >
                {inst}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3.5 GRÁFICOS INTERACTIVOS DE EVOLUCIÓN Y DOMINIO POR MATERIA */}
      <LandingProgressChartSection />

      {/* 3.6 MINI-SIMULACRO INTERACTIVO EN VIVO */}
      <LandingInteractiveQuizPreview onTryMoreClick={() => onOpenAuth('register')} />

      {/* 4. BENTO GRID DE BENEFICIOS */}
      <section id="beneficios" className="py-14 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Todo lo que necesitas para ingresar a la primera
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Deja de estudiar con PDFs desordenados. proyectoedu.cloud convierte tu celular en un entrenador personal de admisión.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {BENTO_FEATURES.map(feat => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className={`${DesignTokens.surface.card} rounded-3xl p-5 sm:p-6 space-y-3 hover:border-cyan-500/50 transition-all`}
              >
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${feat.accent}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-black text-slate-900 dark:text-white">{feat.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. CÓMO FUNCIONA (3 PASOS) */}
      <section id="como-funciona" className="py-14 sm:py-20 px-4 sm:px-6 bg-slate-100/70 dark:bg-slate-900/50 border-y border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto space-y-2 mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Empieza en menos de 1 minuto
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Sin trámites ni tarjetas internacionales. Todo desde tu teléfono.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HOW_IT_WORKS.map(item => (
              <div key={item.step} className={`${DesignTokens.surface.card} rounded-3xl p-6 space-y-2.5`}>
                <span className="inline-block text-xs font-black px-2.5 py-1 rounded-xl bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
                  Paso {item.step}
                </span>
                <h3 className="text-base font-black text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5.5 GALERÍA VISUAL E HISTORIAS DE ESTUDIANTES */}
      <LandingStudentStoriesSection />

      {/* 6. PLANES (INCLUYE PASE HASTA FEBRERO) */}
      <LandingPricingSection
        onSelectPlan={planCode => onOpenAuth('register', planCode)}
      />

      {/* 7. FAQ */}
      <LandingFaqSection />

      {/* 8. CTA FINAL & FOOTER */}
      <section className="px-4 sm:px-6 pb-14 max-w-5xl mx-auto w-full">
        <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950 border border-cyan-500/30 p-7 sm:p-10 text-center space-y-4 text-white shadow-2xl">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            Tu examen de febrero empieza hoy
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Únete gratis con tu cuenta de Google o correo y realiza tu primer diagnóstico ahora mismo desde tu celular.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenAuth('register')}
              className={`w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-2xl text-sm flex items-center justify-center gap-2 ${DesignTokens.button.primaryCyan}`}
            >
              <span>Empezar gratis ahora</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-8 pb-24 md:pb-8 px-4 sm:px-6 text-center text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-bold text-slate-700 dark:text-slate-300">
            <img
              src="/logo-proyectoedu.png"
              alt="Logo proyectoedu.cloud"
              className="w-6 h-6 rounded-lg object-cover bg-white p-0.5 border border-slate-200 dark:border-slate-700 shrink-0"
            />
            <span>proyectoedu.cloud · Plataforma de Preparación Preuniversitaria y ESFM</span>
          </div>
          <span>© {new Date().getFullYear()} proyectoedu.cloud · {APP_VERSION} · Optimizada para celular.</span>
        </div>
      </footer>

      {/* Barra Flotante Inferior Exclusiva para Celular (Thumb Zone) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 p-3 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onOpenAuth('register', 'PASE_FEBRERO_79')}
          className={`flex-1 min-h-[44px] px-3 py-2 rounded-2xl text-xs font-extrabold ${DesignTokens.button.secondary}`}
        >
          Pase Feb · Bs. 79
        </button>
        <button
          type="button"
          onClick={() => onOpenAuth('register')}
          className={`flex-1 min-h-[44px] px-3 py-2 rounded-2xl text-xs font-black flex items-center justify-center gap-1 ${DesignTokens.button.primaryCyan}`}
        >
          <span>Empezar gratis</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
