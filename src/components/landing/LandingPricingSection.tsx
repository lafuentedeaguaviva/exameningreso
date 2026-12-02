import React from 'react';
import { Check, Sparkles, QrCode, CalendarClock } from 'lucide-react';
import { PlanCatalogService, SubscriptionPlanDefinition } from '../../domain/services/planCatalogService';
import { PlanCode } from '../../types/auth';
import { DesignTokens } from '../../styles/designTokens';

interface LandingPricingSectionProps {
  readonly onSelectPlan: (planCode: PlanCode) => void;
}

export const LandingPricingSection: React.FC<LandingPricingSectionProps> = ({ onSelectPlan }) => {
  const plans = PlanCatalogService.getAllPlans();
  const daysLeft = PlanCatalogService.getDaysRemainingUntilFebruaryEnd();

  return (
    <section id="planes" className="py-14 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-10 sm:mb-12">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30">
          <QrCode className="w-3.5 h-3.5" />
          <span>Pago por QR en Bolivia · Activación inmediata</span>
        </span>
        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Planes simples, hechos para la temporada de ingreso
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Empieza gratis o asegura tu preparación completa hasta los exámenes de febrero con un solo pago único.
        </p>
        {daysLeft > 0 && (
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs font-bold">
            <CalendarClock className="w-4 h-4 shrink-0" />
            <span>Te quedan {daysLeft} días de acceso cubiertos hasta el 28 de febrero</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
        {plans.map((plan: SubscriptionPlanDefinition) => (
          <div
            key={plan.code}
            className={`relative rounded-3xl p-6 flex flex-col justify-between transition-all ${
              plan.isFeatured
                ? 'bg-gradient-to-b from-slate-900 to-slate-950 text-white border-2 border-cyan-400 shadow-2xl shadow-cyan-500/20 lg:-translate-y-2'
                : `${DesignTokens.surface.card}`
            }`}
          >
            {plan.badge && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-3.5 py-1 rounded-full bg-gradient-to-r from-cyan-400 to-teal-300 text-slate-950 text-[11px] font-black uppercase tracking-wide shadow-md flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                <span>{plan.badge}</span>
              </div>
            )}

            <div className="space-y-5">
              <div>
                <h3
                  className={`text-lg font-black ${
                    plan.isFeatured ? 'text-white' : 'text-slate-900 dark:text-white'
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-xs mt-1 ${
                    plan.isFeatured ? 'text-slate-300' : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {plan.tagline}
                </p>
              </div>

              <div className="flex items-baseline gap-1.5">
                <span className="text-xs font-bold opacity-75">Bs.</span>
                <span
                  className={`text-4xl font-black tracking-tight ${
                    plan.isFeatured ? 'text-cyan-300' : 'text-slate-900 dark:text-white'
                  }`}
                >
                  {plan.priceBob}
                </span>
                <span
                  className={`text-xs font-semibold ${
                    plan.isFeatured ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  / {plan.billingLabel}
                </span>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm">
                {plan.features.map(feat => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span
                      className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                        plan.isFeatured
                          ? 'bg-cyan-400/20 text-cyan-300'
                          : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                      }`}
                    >
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span className={plan.isFeatured ? 'text-slate-200' : 'text-slate-700 dark:text-slate-300'}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectPlan(plan.code)}
              className={`mt-7 w-full min-h-[48px] py-3 px-4 rounded-2xl text-sm font-black transition-all active:scale-[0.98] ${
                plan.isFeatured
                  ? DesignTokens.button.primaryCyan
                  : DesignTokens.button.secondary
              }`}
            >
              {plan.ctaLabel}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};
