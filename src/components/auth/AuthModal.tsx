import React, { useState } from 'react';
import {
  X,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { AuthService } from '../../infrastructure/supabase/authService';
import { AuthenticatedUser, PlanCode, UserRole } from '../../types/auth';
import { DesignTokens } from '../../styles/designTokens';

export type AuthModalMode = 'login' | 'register' | 'reset';

interface AuthModalProps {
  readonly isOpen: boolean;
  readonly initialMode?: AuthModalMode;
  readonly intendedPlan?: PlanCode | null;
  readonly onClose: () => void;
  readonly onAuthenticated: (user: AuthenticatedUser, intendedPlan?: PlanCode | null) => void;
}

const GoogleLogo: React.FC = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.29A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.57.38-2.29V6.61H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l4-3.1z"
    />
    <path
      fill="#EA4335"
      d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4 3.1C6.23 6.88 8.88 4.77 12 4.77z"
    />
  </svg>
);

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode = 'register',
  intendedPlan = null,
  onClose,
  onAuthenticated
}) => {
  const [mode, setMode] = useState<AuthModalMode>(initialMode);
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  React.useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setErrorMessage(null);
      setInfoMessage(null);
    }
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

  const isCloudReady = AuthService.isCloudAuthConfigured();

  const handleGoogleClick = async () => {
    setErrorMessage(null);
    setInfoMessage(null);
    setIsLoading(true);
    const result = await AuthService.signInWithGoogle();
    setIsLoading(false);
    if (!result.ok && result.message) {
      setErrorMessage(result.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setInfoMessage(null);
    setIsLoading(true);

    if (mode === 'reset') {
      const res = await AuthService.resetPassword(email);
      setIsLoading(false);
      if (!res.ok) {
        setErrorMessage(res.message || 'No se pudo enviar el correo.');
      } else {
        setInfoMessage(res.message || 'Revisa tu correo electrónico.');
      }
      return;
    }

    if (mode === 'register') {
      const res = await AuthService.signUpWithEmail({ email, password, fullName });
      setIsLoading(false);
      if (!res.ok) {
        setErrorMessage(res.message || 'Error al registrarse.');
        return;
      }
      if (res.requiresEmailConfirmation) {
        setInfoMessage(res.message || 'Confirma tu correo para continuar.');
        return;
      }
      if (res.user) {
        onAuthenticated(res.user, intendedPlan);
      }
      return;
    }

    const res = await AuthService.signInWithEmail(email, password);
    setIsLoading(false);
    if (!res.ok) {
      setErrorMessage(res.message || 'Error al iniciar sesión.');
      return;
    }
    if (res.user) {
      onAuthenticated(res.user, intendedPlan);
    }
  };

  const handleLocalDemoAccess = (role: UserRole) => {
    const demoUser = AuthService.signInLocalDemo(role, 'GRATIS');
    onAuthenticated(demoUser, intendedPlan);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto animate-fadeIn">
      <div className="w-full sm:max-w-md bg-white dark:bg-slate-900 border-t sm:border border-slate-200 dark:border-slate-800 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[94vh] flex flex-col">
        {/* Cabecera */}
        <div className="px-5 pt-5 pb-4 border-b border-slate-200/80 dark:border-slate-800 flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <img
              src="/logo-proyectoedu.png"
              alt="Logo proyectoedu.cloud"
              className="w-11 h-11 rounded-2xl object-cover bg-white p-0.5 shadow-sm border border-slate-200 dark:border-slate-700 shrink-0 mt-0.5"
            />
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 text-[11px] font-extrabold mb-1">
                <Sparkles className="w-3 h-3" />
                <span>proyectoedu.cloud</span>
              </div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
                {mode === 'register'
                  ? 'Crea tu cuenta gratis'
                  : mode === 'reset'
                  ? 'Recuperar contraseña'
                  : 'Bienvenido de vuelta'}
              </h2>
              {intendedPlan === 'PASE_FEBRERO_79' && (
                <p className="text-xs text-emerald-700 dark:text-emerald-300 font-semibold mt-0.5">
                  Al entrar podrás activar tu Pase hasta el 28 de Febrero por QR.
                </p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cuerpo scrolleable para celular */}
        <div className="p-5 space-y-4 overflow-y-auto">
          {mode !== 'reset' && (
            <>
              {/* Selector Iniciar / Crear cuenta */}
              <div className="grid grid-cols-2 p-1 rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    setErrorMessage(null);
                    setInfoMessage(null);
                  }}
                  className={`py-2.5 text-xs font-extrabold rounded-xl transition-all ${
                    mode === 'register'
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  Crear Cuenta
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setErrorMessage(null);
                    setInfoMessage(null);
                  }}
                  className={`py-2.5 text-xs font-extrabold rounded-xl transition-all ${
                    mode === 'login'
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  Iniciar Sesión
                </button>
              </div>

              {/* Botón Google OAuth */}
              <button
                type="button"
                onClick={handleGoogleClick}
                disabled={isLoading}
                className="w-full min-h-[48px] px-4 py-3 rounded-2xl bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white font-bold text-sm flex items-center justify-center gap-3 transition-all active:scale-[0.99] disabled:opacity-60"
              >
                <GoogleLogo />
                <span>Continuar con Google</span>
              </button>

              <div className="relative flex items-center py-0.5">
                <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
                <span className="shrink-0 px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  o con tu correo
                </span>
                <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
              </div>
            </>
          )}

          {errorMessage && (
            <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-semibold flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {infoMessage && (
            <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{infoMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Nombre completo
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    placeholder="Ej. María Quispe Mamani"
                    className="w-full min-h-[46px] pl-10 pr-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Correo electrónico
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="tucorreo@gmail.com"
                  className="w-full min-h-[46px] pl-10 pr-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            {mode !== 'reset' && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Contraseña
                  </label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => {
                        setMode('reset');
                        setErrorMessage(null);
                      }}
                      className="text-[11px] font-bold text-cyan-700 dark:text-cyan-400 hover:underline"
                    >
                      ¿Olvidaste tu contraseña?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="w-full min-h-[46px] pl-10 pr-11 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    aria-label="Mostrar u ocultar contraseña"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full min-h-[48px] py-3 px-4 rounded-2xl text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.99] disabled:opacity-60 ${DesignTokens.button.primaryCyan}`}
            >
              {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>
                {mode === 'register'
                  ? 'Crear cuenta gratis'
                  : mode === 'reset'
                  ? 'Enviar enlace de recuperación'
                  : 'Ingresar a proyectoedu.cloud'}
              </span>
            </button>

            {mode === 'reset' && (
              <button
                type="button"
                onClick={() => setMode('login')}
                className="w-full py-2 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              >
                Volver a iniciar sesión
              </button>
            )}
          </form>

          {/* Acceso de prueba local: visible ÚNICAMENTE en entorno de desarrollo (localhost) */}
          {import.meta.env.DEV && (
            <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-500" />
                  {isCloudReady ? 'Modo prueba local (solo localhost)' : 'Acceso local sin Supabase'}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => handleLocalDemoAccess('ESTUDIANTE')}
                  className="py-2 px-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-cyan-500/15 text-[11px] font-bold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-colors"
                >
                  Estudiante
                </button>
                <button
                  type="button"
                  onClick={() => handleLocalDemoAccess('REVISOR')}
                  className="py-2 px-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-[11px] font-bold text-amber-800 dark:text-amber-300 border border-amber-500/30 transition-colors"
                >
                  Revisor
                </button>
                <button
                  type="button"
                  onClick={() => handleLocalDemoAccess('ADMIN')}
                  className="py-2 px-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-[11px] font-bold text-rose-700 dark:text-rose-300 border border-rose-500/30 transition-colors"
                >
                  Admin
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
