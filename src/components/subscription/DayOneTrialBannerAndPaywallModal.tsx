import React from 'react';
import {
  Gift,
  Lock,
  QrCode,
  Sparkles,
  Check,
  X,
  ArrowRight
} from 'lucide-react';
import { AuthenticatedUser, PlanCode } from '../../types/auth';
import {
  FreemiumAccessService,
  PaywallTriggerReason
} from '../../domain/services/freemiumAccessService';
import { PlanCatalogService } from '../../domain/services/planCatalogService';
import { DesignTokens } from '../../styles/designTokens';

interface DayOneTrialBannerProps {
  readonly user: AuthenticatedUser | null;
  readonly isImpersonating?: boolean;
  readonly onOpenPlansAndQr: (planCode?: PlanCode) => void;
}

export const DayOneTrialBanner: React.FC<DayOneTrialBannerProps> = ({
  user,
  isImpersonating = false,
  onOpenPlansAndQr
}) => {
  if (!user || FreemiumAccessService.hasPremiumAccess(user, isImpersonating)) {
    return null;
  }

  const isExpired = FreemiumAccessService.isDayOneTrialExpired(user, isImpersonating);
  const isDay1Active = FreemiumAccessService.isDayOneTrialActive(user, isImpersonating);

  if (isExpired) {
    return (
      <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-rose-500/15 border border-amber-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
            <Lock className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-black text-slate-900 dark:text-white">
              Finalizó tu Plan de 1 Día Gratis
            </p>
            <p className="text-[11px] sm:text-xs text-slate-700 dark:text-slate-300">
              Activa tu <strong>Pase hasta Febrero (Bs. 79)</strong> o <strong>Plan Mensual (Bs. 35)</strong> por QR para continuar al Día 2 y desbloquear simulacros oficiales.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onOpenPlansAndQr('PASE_FEBRERO_79')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black inline-flex items-center justify-center gap-1.5 shrink-0 ${DesignTokens.button.primaryCyan}`}
        >
          <QrCode className="w-4 h-4" />
          <span>Ver Planes y QR</span>
        </button>
      </div>
    );
  }

  if (isDay1Active) {
    return (
      <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-cyan-500/15 via-teal-500/10 to-emerald-500/15 border border-cyan-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 flex items-center justify-center shrink-0">
            <Gift className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-black text-slate-900 dark:text-white">
              🎁 Estás en tu Plan de 1 Día Gratis (Muestra completa de hoy)
            </p>
            <p className="text-[11px] sm:text-xs text-slate-700 dark:text-slate-300">
              Aprovecha tu diagnóstico y las actividades del Día 1. Al pasar al Día 2 o al Simulador Oficial podrás activar tu plan por QR en segundos.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onOpenPlansAndQr('PASE_FEBRERO_79')}
          className={`px-4 py-2 rounded-xl text-xs font-black inline-flex items-center justify-center gap-1.5 shrink-0 ${DesignTokens.button.primaryCyan}`}
        >
          <QrCode className="w-3.5 h-3.5" />
          <span>Activar Plan QR</span>
        </button>
      </div>
    );
  }

  // Antes de rendir el primer diagnóstico
  return (
    <div className="p-3 sm:p-3.5 rounded-2xl bg-slate-100/90 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
      <div className="flex items-center gap-2.5 min-w-0">
        <Sparkles className="w-4 h-4 text-cyan-500 shrink-0" />
        <p className="text-xs text-slate-700 dark:text-slate-300">
          <strong>Prueba Gratis activa:</strong> tienes <strong>1 Examen Diagnóstico</strong> de cualquier carrera + tu <strong>Plan de 1 Día</strong> sin costo.
        </p>
      </div>
      <button
        type="button"
        onClick={() => onOpenPlansAndQr('PASE_FEBRERO_79')}
        className="text-xs font-black text-cyan-700 dark:text-cyan-400 hover:underline shrink-0 self-start sm:self-auto"
      >
        Ver Planes QR →
      </button>
    </div>
  );
};

interface FreemiumPaywallModalProps {
  readonly isOpen: boolean;
  readonly reason: PaywallTriggerReason;
  readonly diagnosticScore?: number | null;
  readonly cutoffScore?: number | null;
  readonly onClose: () => void;
  readonly onSelectPlanToPay: (planCode: PlanCode) => void;
}

export const FreemiumPaywallModal: React.FC<FreemiumPaywallModalProps> = ({
  isOpen,
  reason,
  diagnosticScore = null,
  cutoffScore = null,
  onClose,
  onSelectPlanToPay
}) => {
  if (!isOpen) return null;

  const copy = FreemiumAccessService.getPaywallCopy(reason);
  const isCampsReason = reason === 'CAMPAMENTO_LIMITE_2_LECCIONES';
  const paidPlans = PlanCatalogService.getAllPlans().filter(p =>
    p.code !== 'GRATIS' && (isCampsReason ? p.category === 'CAMPAMENTOS' : p.category !== 'CAMPAMENTOS')
  );

  return (
    <div className="fixed inset-0 z-[130] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn overflow-y-auto">
      <div className={`${DesignTokens.surface.card} w-full max-w-2xl rounded-3xl p-5 sm:p-7 space-y-5 relative my-auto`}>
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Cerrar"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-2 pr-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30">
            <QrCode className="w-3.5 h-3.5" />
            <span>Desbloqueo inmediato con QR Bolivia</span>
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            {copy.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {copy.subtitle}
          </p>
        </div>

        {diagnosticScore !== null && cutoffScore !== null && (
          <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-900 dark:text-amber-200 font-semibold">
            Tu puntaje actual en diagnóstico es <strong>{Math.round(diagnosticScore)} pts</strong> y la nota de corte referencial es <strong>{cutoffScore} pts</strong>. Con entrenamiento diario y simulacros oficiales puedes cerrar esa brecha antes del examen.
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {paidPlans.map(plan => (
            <div
              key={plan.code}
              className={`rounded-2xl p-4 flex flex-col justify-between space-y-4 border ${
                plan.isFeatured
                  ? 'bg-slate-900 text-white border-cyan-400 shadow-lg shadow-cyan-500/15'
                  : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="space-y-3">
                <div>
                  {plan.badge && (
                    <span className="inline-block mb-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black bg-cyan-400 text-slate-950">
                      {plan.badge}
                    </span>
                  )}
                  <h3 className={`text-base font-black ${plan.isFeatured ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-xs font-bold opacity-75">Bs.</span>
                    <span className={`text-3xl font-black ${plan.isFeatured ? 'text-cyan-300' : 'text-slate-900 dark:text-white'}`}>
                      {plan.priceBob}
                    </span>
                    <span className="text-[11px] opacity-75">/ {plan.billingLabel}</span>
                  </div>
                </div>

                <ul className="space-y-1.5 text-xs">
                  {plan.features.slice(0, 4).map(feat => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span className={plan.isFeatured ? 'text-slate-200' : 'text-slate-700 dark:text-slate-300'}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlanToPay(plan.code)}
                className={`w-full py-2.5 px-4 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 ${
                  plan.isFeatured ? DesignTokens.button.primaryCyan : DesignTokens.button.secondary
                }`}
              >
                <span>Pagar con QR ahora</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
