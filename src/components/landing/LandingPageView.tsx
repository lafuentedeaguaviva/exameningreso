import React, { useEffect, useState } from 'react';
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
  Award,
  PenTool,
  Target,
  Printer,
  CheckCircle2,
  Flame,
  MessageCircle,
  Compass,
  BookOpen,
  RotateCcw,
  Volume2
} from 'lucide-react';
import { useTheme } from '../../domain/theme/ThemeContext';
import { PlanCode } from '../../types/auth';
import { DesignTokens } from '../../styles/designTokens';
import { PlanCategory } from '../../domain/services/planCatalogService';
import { QrPaymentConfig, QrPaymentVerificationService } from '../../domain/services/qrPaymentVerificationService';
import { LandingPricingSection } from './LandingPricingSection';
import { LandingFaqSection } from './LandingFaqSection';
import { LandingProgressChartSection } from './LandingProgressChartSection';
import { LandingInteractiveQuizPreview } from './LandingInteractiveQuizPreview';
import { LandingStudentStoriesSection } from './LandingStudentStoriesSection';
import { LandingSchoolsShowcaseSection } from './LandingSchoolsShowcaseSection';
import { AuthModalMode } from '../auth/AuthModal';
import { APP_VERSION } from '../../config/appVersion';
import { getCrossPortalUrl, getSitePortalConfig } from '../../config/sitePortalConfig';

interface LandingPageViewProps {
  readonly onOpenAuth: (mode: AuthModalMode, intendedPlan?: PlanCode | null) => void;
}

const TRACK_CONTENT = {
  CAMPAMENTOS: {
    badge: 'Campamentos Escolares · 6° Primaria a 6° Secundaria',
    headlineStart: 'Refuerza el colegio sin peleas en ',
    headlineAccent: '15 minutos al día',
    headlineEnd: ' desde tu celular',
    subheadline:
      'Radiografía de 2 minutos, 7 Escuelas (Matemáticas, Física, Química, Biología, Lenguaje, Inglés y Hebreo), pizarra táctil, juegos visuales y Diplomas PDF verificables.',
    primaryCta: 'Hacer Radiografía gratis',
    secondaryCta: 'Ver Plan Hermanos (Bs. 89)',
    secondaryPlan: 'CAMPAMENTO_HERMANOS_89' as PlanCode,
    checkmarks: [
      'Radiografía inicial de 2 min gratis',
      'Horario anti-fatiga (1 materia al día)',
      'Plan Hermanos: 2 cuentas por Bs. 89'
    ],
    cardTag: 'CAMPAMENTOS · 7 ESCUELAS',
    cardMeta: '6° Prim. – 6° Sec.',
    cardStreak: '15 min/día',
    cardProgressLabel: 'Avance del Campamento · Fracciones',
    cardProgressValue: '88% · Casi Diploma',
    cardStats: [
      { label: 'Escuelas', value: '7 activas', highlight: 'text-white' },
      { label: '1 Mes', value: 'Bs. 49', highlight: 'text-cyan-300' },
      { label: 'Hermanos', value: '2 × Bs. 89', highlight: 'text-emerald-300' }
    ],
    trustTitle: '7 Escuelas incluidas en Campamentos',
    trustItems: [
      'Escuela de Matemáticas',
      'Escuela de Física',
      'Escuela de Química',
      'Biología y Vida',
      'Lenguaje y Ortografía',
      'Inglés A1–B1 🔊',
      'Hebreo 🔊',
      'Diplomas PDF'
    ],
    bentoTitle: 'Diseñado para que tu hijo aprenda solo y sin frustración',
    bentoSubtitle:
      'Olvídate de pagar Bs. 400 al mes en clases particulares. Campamentos convierte el celular en un hábito sano de 15 minutos.',
    features: [
      {
        icon: Compass,
        title: 'Radiografía de 2 minutos',
        description: 'Detectamos el nivel exacto de tu hijo en las escuelas que elija y armamos su mochila ideal sin sobrecargarlo.',
        accent: 'text-cyan-600 dark:text-cyan-400 bg-cyan-500/15'
      },
      {
        icon: Timer,
        title: '15 min al día · Cero fatiga',
        description: 'Regla de 1 sola materia diaria y domingo de descanso oficial. Sin tareas acumuladas ni peleas en casa.',
        accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/15'
      },
      {
        icon: PenTool,
        title: 'Pizarra Táctil y Juegos Visuales',
        description: 'Hace cuentas con el dedo en pantalla y practica con el Pintador 10×10, Escalera Métrica y Atlas interactivos.',
        accent: 'text-amber-600 dark:text-amber-400 bg-amber-500/15'
      },
      {
        icon: Brain,
        title: 'Micro-Lección + Ayudante Azriel',
        description: 'Explica cada tema desde cero con historietas y resuelve dudas paso a paso antes de pasar a la práctica.',
        accent: 'text-violet-600 dark:text-violet-400 bg-violet-500/15'
      },
      {
        icon: MessageCircle,
        title: 'Reporte por WhatsApp para Padres',
        description: 'Recibe el avance real y próximo tema de tu hijo con un toque, sin invadir su espacio de estudio.',
        accent: 'text-teal-600 dark:text-teal-400 bg-teal-500/15'
      },
      {
        icon: Award,
        title: 'Plan Hermanos + Diplomas PDF',
        description: 'Un solo pago de Bs. 89 activa 2 cuentas independientes por 90 días, con diplomas verificables al terminar.',
        accent: 'text-rose-600 dark:text-rose-400 bg-rose-500/15'
      }
    ],
    stepsTitle: 'Tu hijo empieza en menos de 1 minuto',
    stepsSubtitle: 'Sin instalar apps pesadas ni usar tarjetas internacionales.',
    steps: [
      {
        step: '01',
        title: 'Crea su cuenta gratis',
        description: 'Ingresa con Google o correo y elige su grado (de 6° de Primaria a 6° de Secundaria).'
      },
      {
        step: '02',
        title: 'Hace la Radiografía de 2 min',
        description: 'La app celebra lo que ya domina y arma su horario liviano de 15 min/día.'
      },
      {
        step: '03',
        title: 'Practica, juega y gana su Diploma',
        description: 'Supera cada campamento con ejercicios gemelos, juegos visuales y descarga su Diploma PDF.'
      }
    ],
    ctaTitle: 'Dale a tus hijos 15 minutos al día que sí rinden',
    ctaSubtitle:
      'Haz la Radiografía gratis de 2 minutos ahora mismo o consúltanos directo por WhatsApp sobre el Plan Hermanos.',
    mobileBarSecondary: 'Hermanos · Bs. 89',
    waMessage: 'Hola! Quiero información sobre los Campamentos Escolares y el Plan Hermanos en proyectoedu.cloud.'
  },
  INGRESO: {
    badge: 'Examen de Ingreso ESFM · Normales de Bolivia',
    headlineStart: 'Asegura tu cupo en la ',
    headlineAccent: 'ESFM (Normales)',
    headlineEnd: ' entrenando sin trampas',
    subheadline:
      'Diagnóstico inicial de brecha real (ΔP), simulacros cronometrados con Hoja Óptica OMR, Modo Revancha y Tutor Socrático que te enseña a detectar distractores trampa.',
    primaryCta: 'Hacer Diagnóstico ESFM gratis',
    secondaryCta: 'Ver Pase ESFM (Bs. 79)',
    secondaryPlan: 'PASE_FEBRERO_79' as PlanCode,
    checkmarks: [
      'Diagnóstico de brecha real gratis',
      'Hoja Óptica OMR imprimible',
      'Pago único por QR (sin mensualidades)'
    ],
    cardTag: 'ESFM NORMALES · BOLIVIA',
    cardMeta: 'Meta: Ingreso 2027',
    cardStreak: 'Racha 7d',
    cardProgressLabel: 'Probabilidad actual de ingreso',
    cardProgressValue: '84% · En meta',
    cardStats: [
      { label: 'Cobertura', value: '9 Dptos.', highlight: 'text-white' },
      { label: 'Simulacro', value: 'Hoja OMR', highlight: 'text-cyan-300' },
      { label: 'Pase Feb', value: 'Bs. 79', highlight: 'text-emerald-300' }
    ],
    trustTitle: 'Entrenamiento alineado a la Prueba Académica ESFM',
    trustItems: [
      'Prueba Académica ESFM',
      'Razonamiento Lógico',
      'Matemáticas',
      'Comprensión Lectora',
      'Física y Química',
      'Biología',
      'Hoja Óptica OMR',
      'Modo Voz es-BO'
    ],
    bentoTitle: 'Deja de memorizar PDFs: entrena como el día del examen',
    bentoSubtitle:
      'Cada pregunta fallada se convierte en puntos ganados con análisis de trampas cognitivas y simulacros reales.',
    features: [
      {
        icon: Target,
        title: 'Brecha Real (ΔP) al instante',
        description: 'Calculamos tu nota actual frente a la nota mínima histórica de ingreso para que sepas cuánto te falta.',
        accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/15'
      },
      {
        icon: Timer,
        title: 'Simulacros Cronometrados ESFM',
        description: 'Entrena bajo presión real de tiempo con ponderaciones oficiales y sin ayudas ocultas durante el simulacro.',
        accent: 'text-cyan-600 dark:text-cyan-400 bg-cyan-500/15'
      },
      {
        icon: Brain,
        title: 'Tutor Socrático Anti-Trampas',
        description: 'Antes de rendirte te da pistas sin spoiler; si fallas, desarma exactamente el distractor trampa que elegiste.',
        accent: 'text-violet-600 dark:text-violet-400 bg-violet-500/15'
      },
      {
        icon: RotateCcw,
        title: 'Modo Revancha Inteligente',
        description: 'Agrupa todas las preguntas que fallaste para que las vuelvas a entrenar hasta llevar tu error a cero.',
        accent: 'text-amber-600 dark:text-amber-400 bg-amber-500/15'
      },
      {
        icon: Printer,
        title: 'Cuadernillos + Hoja OMR Real',
        description: 'Descarga exámenes en PDF a doble columna con Hoja Óptica de Burbujas OMR para practicar en papel.',
        accent: 'text-teal-600 dark:text-teal-400 bg-teal-500/15'
      },
      {
        icon: Volume2,
        title: 'Voz es-BO y Mínimo Consumo',
        description: 'Escucha las explicaciones en el minibús o estudia en provincia con megas limitados sin trabas.',
        accent: 'text-rose-600 dark:text-rose-400 bg-rose-500/15'
      }
    ],
    stepsTitle: 'Empieza tu preparación ESFM en 1 minuto',
    stepsSubtitle: 'Todo desde tu celular y con pago único por QR sin tarjeta.',
    steps: [
      {
        step: '01',
        title: 'Crea tu cuenta y elige ESFM',
        description: 'Entra con Google o correo en 15 segundos y selecciona tu especialidad y departamento.'
      },
      {
        step: '02',
        title: 'Mide tu brecha inicial',
        description: 'Resuelve tu Diagnóstico (20%) y descubre en qué materias estás perdiendo más puntos.'
      },
      {
        step: '03',
        title: 'Domina simulacros y llega listo',
        description: 'Sigue tu plan diario, limpia tus fallos en Modo Revancha y practica con hojas OMR.'
      }
    ],
    ctaTitle: 'Tu cupo en la ESFM se gana entrenando hoy',
    ctaSubtitle:
      'Haz tu diagnóstico gratis desde tu celular o escríbenos directo por WhatsApp para activar tu pase por QR.',
    mobileBarSecondary: 'Pase ESFM · Bs. 79',
    waMessage: 'Hola! Quiero información sobre la preparación para el examen ESFM en proyectoedu.cloud.'
  }
} as const;

export const LandingPageView: React.FC<LandingPageViewProps> = ({ onOpenAuth }) => {
  const portalConfig = getSitePortalConfig();
  const { isDark, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [activeTrack, setActiveTrack] = useState<PlanCategory>(portalConfig.defaultTrack);
  const [qrConfig, setQrConfig] = useState<QrPaymentConfig | null>(null);

  useEffect(() => {
    let active = true;
    QrPaymentVerificationService.getConfig()
      .then(cfg => {
        if (active) setQrConfig(cfg);
      })
      .catch(() => {
        // Mantiene fallback
      });
    return () => {
      active = false;
    };
  }, []);

  const effectiveTrack: PlanCategory = portalConfig.isDedicatedPortal
    ? portalConfig.defaultTrack
    : activeTrack;
  const currentTrack = TRACK_CONTENT[effectiveTrack];
  const whatsappUrl = qrConfig
    ? QrPaymentVerificationService.buildWhatsAppSupportUrl(qrConfig, currentTrack.waMessage)
    : `https://wa.me/59170000000?text=${encodeURIComponent(currentTrack.waMessage)}`;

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
              {portalConfig.portalBadge && (
                <span
                  className={`px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-wider ${
                    effectiveTrack === 'CAMPAMENTOS'
                      ? 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30'
                      : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                  }`}
                >
                  {portalConfig.portalBadge}
                </span>
              )}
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

      {/* 2. HERO SECTION CON SELECTOR SEPARADO: CAMPAMENTOS VS INGRESO ESFM */}
      <section className="relative pt-8 pb-14 sm:pt-12 sm:pb-20 px-4 sm:px-6 overflow-hidden">
        {/* Selector de Producto Principal (oculto en subdominios dedicados) */}
        {!portalConfig.isDedicatedPortal && (
          <div className="max-w-6xl mx-auto mb-8 sm:mb-10 flex flex-col items-center gap-2.5">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Elige lo que estás buscando hoy
            </span>
            <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-slate-200/80 dark:bg-slate-900 border border-slate-300/70 dark:border-slate-800 w-full max-w-xl">
              <button
                type="button"
                onClick={() => setActiveTrack('CAMPAMENTOS')}
                className={`px-3 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-2 transition-all ${
                  activeTrack === 'CAMPAMENTOS'
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-md ring-1 ring-cyan-500/40'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Compass className="w-4 h-4 text-cyan-500 shrink-0" />
                <div className="text-left leading-tight">
                  <span className="block">Campamentos</span>
                  <span className="text-[10px] font-semibold opacity-75 hidden sm:block">Colegio · 6° Prim a 6° Sec</span>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setActiveTrack('INGRESO')}
                className={`px-3 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-2 transition-all ${
                  activeTrack === 'INGRESO'
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-md ring-1 ring-emerald-500/40'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <GraduationCap className="w-4 h-4 text-emerald-500 shrink-0" />
                <div className="text-left leading-tight">
                  <span className="block">Examen ESFM</span>
                  <span className="text-[10px] font-semibold opacity-75 hidden sm:block">Normales de Bolivia</span>
                </div>
              </button>
            </div>
          </div>
        )}

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-800 dark:text-cyan-300 text-xs font-extrabold">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>{currentTrack.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.12]">
              {currentTrack.headlineStart}
              <span className="bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
                {currentTrack.headlineAccent}
              </span>
              {currentTrack.headlineEnd}
            </h1>

            <p className="text-sm sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {currentTrack.subheadline}
            </p>

            {/* CTAs en Zona del Pulgar */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenAuth('register')}
                className={`w-full sm:w-auto min-h-[52px] px-6 py-3.5 rounded-2xl text-sm sm:text-base flex items-center justify-center gap-2 active:scale-[0.98] transition-all ${DesignTokens.button.primaryCyan}`}
              >
                <span>{currentTrack.primaryCta}</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>

              <button
                type="button"
                onClick={() => onOpenAuth('register', currentTrack.secondaryPlan)}
                className={`w-full sm:w-auto min-h-[52px] px-6 py-3.5 rounded-2xl text-sm sm:text-base flex items-center justify-center gap-2 active:scale-[0.98] transition-all ${DesignTokens.button.secondary}`}
              >
                <span>{currentTrack.secondaryCta}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 pt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {currentTrack.checkmarks.map(item => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> {item}
                </span>
              ))}
            </div>
          </div>

          {/* Imagen Editorial Hero + Tarjeta Flotante Específica del Track */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="rounded-[2rem] overflow-hidden border-2 border-slate-200 dark:border-slate-800 shadow-2xl shadow-cyan-500/15 bg-slate-900">
                <img
                  src="/images/landing/hero-students-bolivia.jpg"
                  alt="Estudiantes preparándose con proyectoedu.cloud"
                  className="w-full aspect-[16/10] object-cover"
                />

                {/* Panel integrado debajo de la foto */}
                <div className="bg-slate-950 text-white p-4 sm:p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="px-2.5 py-1 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 text-[10px] font-black flex items-center gap-1 shrink-0">
                        {effectiveTrack === 'CAMPAMENTOS' ? (
                          <BookOpen className="w-3.5 h-3.5" />
                        ) : (
                          <GraduationCap className="w-3.5 h-3.5" />
                        )}
                        {currentTrack.cardTag}
                      </span>
                      <span className="text-xs font-bold text-slate-200 truncate">
                        {currentTrack.cardMeta}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-black text-amber-400 shrink-0">
                      <Flame className="w-3.5 h-3.5 fill-amber-400" /> {currentTrack.cardStreak}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400 font-semibold">{currentTrack.cardProgressLabel}</span>
                      <span className="text-emerald-400 font-black">{currentTrack.cardProgressValue}</span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full w-[86%] rounded-full bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400" />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                    {currentTrack.cardStats.map(stat => (
                      <div key={stat.label} className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                        <span className="text-[10px] text-slate-400 block">{stat.label}</span>
                        <span className={`text-xs font-black ${stat.highlight}`}>{stat.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BARRA DE ÁREAS CUBIERTAS POR TRACK */}
      <section className="py-6 border-y border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-slate-900/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="text-center text-[11px] font-extrabold uppercase tracking-widest text-slate-400 mb-4">
            {currentTrack.trustTitle}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {currentTrack.trustItems.map(inst => (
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

      {/* 3.2 EXPLORADOR INTERACTIVO DE LAS 7 ESCUELAS (SOLO EN CAMPAMENTOS) */}
      {effectiveTrack === 'CAMPAMENTOS' && (
        <LandingSchoolsShowcaseSection onStartFree={() => onOpenAuth('register')} />
      )}

      {/* 3.5 GRÁFICOS INTERACTIVOS DE EVOLUCIÓN Y DOMINIO POR MATERIA */}
      <LandingProgressChartSection />

      {/* 3.6 MINI-SIMULACRO INTERACTIVO EN VIVO */}
      <LandingInteractiveQuizPreview onTryMoreClick={() => onOpenAuth('register')} />

      {/* 4. BENTO GRID DE BENEFICIOS DEL TRACK ACTIVO */}
      <section id="beneficios" className="py-14 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            {currentTrack.bentoTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {currentTrack.bentoSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {currentTrack.features.map(feat => {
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

      {/* 5. CÓMO FUNCIONA (3 PASOS DEL TRACK ACTIVO) */}
      <section id="como-funciona" className="py-14 sm:py-20 px-4 sm:px-6 bg-slate-100/70 dark:bg-slate-900/50 border-y border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto space-y-2 mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              {currentTrack.stepsTitle}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {currentTrack.stepsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {currentTrack.steps.map(item => (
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

      {/* 6. PLANES SINCRONIZADOS CON EL TRACK ACTIVO */}
      <LandingPricingSection
        activeCategory={effectiveTrack}
        onCategoryChange={setActiveTrack}
        isDedicatedPortal={portalConfig.isDedicatedPortal}
        onSelectPlan={planCode => onOpenAuth('register', planCode)}
      />

      {/* 7. FAQ */}
      <LandingFaqSection />

      {/* 8. CTA FINAL & FOOTER */}
      <section className="px-4 sm:px-6 pb-14 max-w-5xl mx-auto w-full">
        <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950 border border-cyan-500/30 p-7 sm:p-10 text-center space-y-4 text-white shadow-2xl">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            {currentTrack.ctaTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            {currentTrack.ctaSubtitle}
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
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-2xl text-sm font-black bg-emerald-500 hover:bg-emerald-400 text-slate-950 flex items-center justify-center gap-2 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Consultar por WhatsApp</span>
            </a>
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
            <span>{portalConfig.footerDescription}</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {portalConfig.isDedicatedPortal && (
              <a
                href={getCrossPortalUrl(effectiveTrack === 'CAMPAMENTOS' ? 'INGRESO' : 'CAMPAMENTOS')}
                className="hover:text-cyan-600 dark:hover:text-cyan-400 underline underline-offset-2 transition-colors font-semibold"
              >
                {effectiveTrack === 'CAMPAMENTOS'
                  ? '¿Postulas a la ESFM? Ir a Examen ESFM'
                  : '¿Buscas refuerzo escolar? Ir a Campamentos'}
              </a>
            )}
            <a
              href="/privacidad"
              className="hover:text-emerald-600 dark:hover:text-emerald-400 underline underline-offset-2 transition-colors"
            >
              Política de Privacidad
            </a>
            <a
              href="/terminos"
              className="hover:text-emerald-600 dark:hover:text-emerald-400 underline underline-offset-2 transition-colors"
            >
              Términos del Servicio
            </a>
            <span>© {new Date().getFullYear()} proyectoedu.cloud · {APP_VERSION} · Optimizada para celular.</span>
          </div>
        </div>
      </footer>

      {/* Botón flotante de WhatsApp */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Consultar por WhatsApp"
        className="fixed right-4 bottom-20 md:bottom-6 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs shadow-xl shadow-emerald-500/30 transition-all active:scale-95"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      {/* Barra Flotante Inferior Exclusiva para Celular (Thumb Zone) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 p-3 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onOpenAuth('register', currentTrack.secondaryPlan)}
          className={`flex-1 min-h-[44px] px-3 py-2 rounded-2xl text-xs font-extrabold ${DesignTokens.button.secondary}`}
        >
          {currentTrack.mobileBarSecondary}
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
