import React, { useEffect, useState } from 'react';
import {
  QrCode,
  Check,
  Sparkles,
  Copy,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Download,
  CalendarClock,
  ShieldCheck,
  X,
  Gift,
  Users,
  GraduationCap,
  Tent
} from 'lucide-react';
import { AuthenticatedUser, PlanCode } from '../../types/auth';
import {
  PlanCatalogService,
  PlanCategory,
  SubscriptionPlanDefinition
} from '../../domain/services/planCatalogService';
import {
  QrPaymentConfig,
  QrPaymentOrder,
  QrPaymentVerificationService
} from '../../domain/services/qrPaymentVerificationService';
import {
  SiblingCouponRecord,
  SiblingCouponService
} from '../../domain/services/siblingCouponService';
import { DesignTokens } from '../../styles/designTokens';

interface PlansAndQrCheckoutViewProps {
  readonly currentUser: AuthenticatedUser;
  readonly initialPlanToCheckout?: PlanCode | null;
  readonly onPlanActivated: (planCode: PlanCode, expiresAt: string | null) => void;
}

export const PlansAndQrCheckoutView: React.FC<PlansAndQrCheckoutViewProps> = ({
  currentUser,
  initialPlanToCheckout = null,
  onPlanActivated
}) => {
  const [selectedCategory, setSelectedCategory] = useState<PlanCategory>(() =>
    initialPlanToCheckout &&
    PlanCatalogService.getPlanByCode(initialPlanToCheckout).category === 'CAMPAMENTOS'
      ? 'CAMPAMENTOS'
      : 'CAMPAMENTOS'
  );
  const plans = PlanCatalogService.getPlansByCategory(selectedCategory);
  const daysLeft = PlanCatalogService.getDaysRemainingUntilFebruaryEnd();

  const [qrConfig, setQrConfig] = useState<QrPaymentConfig | null>(null);
  const [activeOrder, setActiveOrder] = useState<QrPaymentOrder | null>(null);
  const [isCreatingOrder, setIsCreatingOrder] = useState<boolean>(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [manualSent, setManualSent] = useState<boolean>(false);
  const [paidSuccessMessage, setPaidSuccessMessage] = useState<string | null>(null);

  // Plan Hermanos: cupones emitidos por el comprador + canje por Hermano 2
  const [issuedCoupons, setIssuedCoupons] = useState<ReadonlyArray<SiblingCouponRecord>>([]);
  const [couponInput, setCouponInput] = useState<string>('');
  const [isRedeemingCoupon, setIsRedeemingCoupon] = useState<boolean>(false);
  const [couponFeedback, setCouponFeedback] = useState<{
    readonly ok: boolean;
    readonly text: string;
  } | null>(null);

  useEffect(() => {
    QrPaymentVerificationService.getConfig().then(setQrConfig);
    SiblingCouponService.getCouponsIssuedByUser(currentUser).then(setIssuedCoupons);
  }, [currentUser]);

  useEffect(() => {
    if (
      initialPlanToCheckout &&
      initialPlanToCheckout !== 'GRATIS' &&
      initialPlanToCheckout !== currentUser.planCode &&
      !activeOrder
    ) {
      handleStartQrCheckout(initialPlanToCheckout);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPlanToCheckout]);

  // Polling automático cada 5s mientras hay una orden pendiente esperando el webhook Android
  useEffect(() => {
    if (!activeOrder || activeOrder.status === 'PAGADO' || activeOrder.status === 'RECHAZADO') {
      return;
    }

    const interval = window.setInterval(async () => {
      const latest = await QrPaymentVerificationService.getOrderStatus(activeOrder.id);
      if (latest && latest.status === 'PAGADO') {
        const planDef = PlanCatalogService.getPlanByCode(latest.planCode);
        const expiresAt = PlanCatalogService.computeExpiresAtIso(latest.planCode);
        setActiveOrder(latest);
        if (planDef.grantsSiblingCoupon) {
          const coupon = await SiblingCouponService.issueCouponForBuyer(currentUser, latest.id);
          setIssuedCoupons(prev => [coupon, ...prev.filter(c => c.code !== coupon.code)]);
          setPaidSuccessMessage(
            `¡Plan Hermanos confirmado! Tu cuenta ya está activa y generamos el cupón ${coupon.code} para la cuenta independiente de tu hermano/a.`
          );
        } else {
          setPaidSuccessMessage(`¡Pago confirmado automáticamente! Tu ${planDef.name} ya está activo.`);
        }
        onPlanActivated(latest.planCode, expiresAt);
      }
    }, 5000);

    return () => window.clearInterval(interval);
  }, [activeOrder, onPlanActivated]);

  const handleStartQrCheckout = async (planCode: PlanCode) => {
    if (planCode === 'GRATIS') return;
    setIsCreatingOrder(true);
    setManualSent(false);
    setPaidSuccessMessage(null);
    const order = await QrPaymentVerificationService.createOrder({
      userId: currentUser.id,
      userEmail: currentUser.email,
      userName: currentUser.fullName,
      planCode
    });
    setActiveOrder(order);
    setIsCreatingOrder(false);
  };

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // ignore clipboard errors on restricted browsers
    }
  };

  const handleManualFallback = async () => {
    if (!activeOrder || !qrConfig) return;
    await QrPaymentVerificationService.markForManualReview(
      activeOrder.id,
      `Enviado por WhatsApp desde celular (${currentUser.email})`
    );
    setManualSent(true);
    const waUrl = QrPaymentVerificationService.buildWhatsAppProofUrl(qrConfig, activeOrder);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleRedeemSiblingCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim() || isRedeemingCoupon) return;
    setIsRedeemingCoupon(true);
    setCouponFeedback(null);
    const res = await SiblingCouponService.redeemCoupon(couponInput, currentUser);
    setCouponFeedback({ ok: res.ok, text: res.message });
    setIsRedeemingCoupon(false);
    if (res.ok) {
      setCouponInput('');
      onPlanActivated('CAMPAMENTO_VERANO_69', res.expiresAtIso || null);
    }
  };

  const currentPlanDef = PlanCatalogService.getPlanByCode(currentUser.planCode);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Cabecera estado del plan actual */}
      <div className={`${DesignTokens.surface.card} rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Mi Suscripción · proyectoedu.cloud</span>
          </span>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            Plan actual: {currentPlanDef.name}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            {currentUser.planExpiresAt
              ? `Acceso vigente hasta el ${new Date(currentUser.planExpiresAt).toLocaleDateString('es-BO', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}.`
              : 'Cuenta activa. Puedes subir al Pase hasta Febrero con un solo pago único por QR.'}
          </p>
        </div>

        {daysLeft > 0 && currentUser.planCode !== 'PASE_FEBRERO_79' && (
          <div className="px-4 py-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs font-extrabold flex items-center gap-2 shrink-0">
            <CalendarClock className="w-4 h-4 shrink-0" />
            <span>{daysLeft} días hasta el 28 de febrero</span>
          </div>
        )}
      </div>

      {paidSuccessMessage && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200 text-sm font-bold flex items-center gap-2.5">
          <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-500" />
          <span>{paidSuccessMessage}</span>
        </div>
      )}

      {/* Switcher de Módulo: Campamentos & Hermanos vs. Ingreso Universitario */}
      <div className="p-1.5 rounded-2xl bg-slate-200/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 grid grid-cols-2 gap-1.5 max-w-xl">
        <button
          type="button"
          onClick={() => setSelectedCategory('CAMPAMENTOS')}
          className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-2 transition-all ${
            selectedCategory === 'CAMPAMENTOS'
              ? 'bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Tent className="w-4 h-4" />
          <span>Campamentos y Hermanos</span>
        </button>
        <button
          type="button"
          onClick={() => setSelectedCategory('INGRESO')}
          className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-2 transition-all ${
            selectedCategory === 'INGRESO'
              ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          <span>Ingreso Universitario</span>
        </button>
      </div>

      {/* Cupones de Plan Hermanos emitidos por el comprador (para enviar al Hermano 2) */}
      {issuedCoupons.length > 0 && (
        <div className="p-4 sm:p-5 rounded-3xl bg-emerald-50 dark:bg-emerald-950/35 border-2 border-emerald-400/70 space-y-3">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <div>
              <h3 className="text-sm font-black text-slate-900 dark:text-white">
                Tus Cupones de Plan Hermanos (Cuenta Independiente)
              </h3>
              <p className="text-[11px] text-slate-600 dark:text-slate-300">
                Envía este código a tu hermano/a para que lo canjee en su PROPIA cuenta sin mezclar avances.
              </p>
            </div>
          </div>
          <div className="space-y-2">
            {issuedCoupons.map(c => (
              <div
                key={c.code}
                className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-black text-emerald-700 dark:text-emerald-300">
                      {c.code}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                        c.status === 'DISPONIBLE'
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                      }`}
                    >
                      {c.status === 'DISPONIBLE' ? 'Disponible (1 uso)' : `Canjeado${c.redeemedByEmail ? ` por ${c.redeemedByEmail}` : ''}`}
                    </span>
                  </div>
                </div>
                {c.status === 'DISPONIBLE' && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(`coupon-${c.code}`, c.code)}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-black text-slate-700 dark:text-slate-200 inline-flex items-center gap-1"
                    >
                      {copiedField === `coupon-${c.code}` ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedField === `coupon-${c.code}` ? 'Copiado' : 'Copiar'}</span>
                    </button>
                    <a
                      href={SiblingCouponService.buildWhatsAppShareUrl(c.code, currentUser.fullName)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-black inline-flex items-center gap-1"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Enviar por WhatsApp</span>
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Grid de Planes */}
      <div className={`grid grid-cols-1 ${plans.length >= 4 ? 'md:grid-cols-2' : 'lg:grid-cols-3'} gap-5 items-stretch`}>
        {plans.map((plan: SubscriptionPlanDefinition) => {
          const isCurrent = currentUser.planCode === plan.code;
          return (
            <div
              key={plan.code}
              className={`relative rounded-3xl p-5 sm:p-6 flex flex-col justify-between ${
                plan.isFeatured
                  ? 'bg-gradient-to-b from-slate-900 to-slate-950 text-white border-2 border-cyan-400 shadow-xl'
                  : DesignTokens.surface.card
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-5 px-3 py-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-teal-300 text-slate-950 text-[10px] font-black uppercase tracking-wide flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>{plan.badge}</span>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <h2 className={`text-lg font-black ${plan.isFeatured ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                    {plan.name}
                  </h2>
                  <p className={`text-xs mt-1 ${plan.isFeatured ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'}`}>
                    {plan.tagline}
                  </p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-xs font-bold opacity-75">Bs.</span>
                  <span className={`text-3xl sm:text-4xl font-black ${plan.isFeatured ? 'text-cyan-300' : 'text-slate-900 dark:text-white'}`}>
                    {plan.priceBob}
                  </span>
                  <span className={`text-xs ${plan.isFeatured ? 'text-slate-300' : 'text-slate-500'}`}>
                    / {plan.billingLabel}
                  </span>
                </div>

                <ul className="space-y-2 text-xs sm:text-sm">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 ${plan.isFeatured ? 'text-cyan-300' : 'text-emerald-500'}`} />
                      <span className={plan.isFeatured ? 'text-slate-200' : 'text-slate-700 dark:text-slate-300'}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                disabled={isCurrent || plan.code === 'GRATIS' || isCreatingOrder}
                onClick={() => handleStartQrCheckout(plan.code)}
                className={`mt-6 w-full min-h-[48px] py-3 px-4 rounded-2xl text-xs sm:text-sm font-black flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-60 ${
                  isCurrent
                    ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40'
                    : plan.isFeatured
                    ? DesignTokens.button.primaryCyan
                    : DesignTokens.button.secondary
                }`}
              >
                {isCurrent ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Plan Activo</span>
                  </>
                ) : (
                  <>
                    <QrCode className="w-4 h-4" />
                    <span>{plan.ctaLabel}</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Tarjeta de Canje de Cupón Plan Hermanos (para la cuenta propia del Hermano 2) */}
      <div className={`${DesignTokens.surface.card} rounded-3xl p-5 sm:p-6 space-y-3`}>
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
            <Gift className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
              ¿Tienes un Cupón de Plan Hermanos?
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Si tu papá/mamá o hermano compró el Plan Hermanos, pega aquí tu código único para activar <strong>tu propia cuenta separada</strong> (90 días de Campamentos).
            </p>
          </div>
        </div>

        <form onSubmit={handleRedeemSiblingCoupon} className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={couponInput}
            onChange={e => setCouponInput(e.target.value.toUpperCase())}
            placeholder="Ej: SELAH-H2-7X9K2M"
            className="flex-1 min-h-[44px] px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm font-mono font-bold text-slate-900 dark:text-white uppercase"
          />
          <button
            type="submit"
            disabled={isRedeemingCoupon || !couponInput.trim()}
            className="min-h-[44px] px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-black text-xs sm:text-sm disabled:opacity-50 shrink-0"
          >
            {isRedeemingCoupon ? 'Validando...' : 'Canjear en mi cuenta'}
          </button>
        </form>

        {couponFeedback && (
          <div
            className={`p-3 rounded-2xl text-xs font-bold border ${
              couponFeedback.ok
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200'
                : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-700 text-rose-800 dark:text-rose-200'
            }`}
          >
            {couponFeedback.text}
          </div>
        )}
      </div>

      {/* Modal / Hoja Móvil de Pago QR con Centavos Únicos */}
      {activeOrder && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto animate-fadeIn">
          <div className="w-full sm:max-w-md bg-white dark:bg-slate-900 border-t sm:border border-slate-200 dark:border-slate-800 rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[94vh] flex flex-col overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <QrCode className="w-4 h-4 text-cyan-500" />
                  <span>Pago QR · Verificación Automática</span>
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {qrConfig?.bankName || 'Banca Móvil / Yape Bolivia'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveOrder(null)}
                className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 overflow-y-auto">
              {/* Monto exacto con centavos únicos */}
              <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-center space-y-1.5">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-cyan-800 dark:text-cyan-300">
                  Transfiere este monto EXACTO (incluye centavos de verificación)
                </span>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-3xl font-black text-slate-900 dark:text-white">
                    Bs. {activeOrder.expectedAmountBob.toFixed(2)}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy('monto', activeOrder.expectedAmountBob.toFixed(2))}
                    className="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                    title="Copiar monto exacto"
                  >
                    {copiedField === 'monto' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <div className="flex items-center justify-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                  <span>Glosa opcional: <strong>{activeOrder.referenceCode}</strong></span>
                  <button
                    type="button"
                    onClick={() => handleCopy('ref', activeOrder.referenceCode)}
                    className="text-cyan-700 dark:text-cyan-400 font-bold underline"
                  >
                    {copiedField === 'ref' ? 'Copiado' : 'Copiar'}
                  </button>
                </div>
              </div>

              {/* Imagen del QR */}
              <div className="flex flex-col items-center gap-2.5 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                {qrConfig?.qrImageUrl ? (
                  <>
                    <img
                      src={qrConfig.qrImageUrl}
                      alt="Código QR de pago proyectoedu.cloud"
                      className="w-52 h-52 object-contain rounded-2xl bg-white p-2 border border-slate-200"
                    />
                    <a
                      href={qrConfig.qrImageUrl}
                      download={`QR-proyectoedu-${activeOrder.referenceCode}.png`}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-cyan-700 dark:text-cyan-400 hover:underline"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Guardar imagen QR en mi celular</span>
                    </a>
                  </>
                ) : (
                  <div className="py-6 text-center space-y-2">
                    <QrCode className="w-16 h-16 mx-auto text-slate-400" />
                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs">
                      El administrador aún no cargó la imagen del QR en <strong>Panel Admin → Pagos QR</strong>.
                    </p>
                  </div>
                )}
                {qrConfig?.accountHolderName && (
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Titular: {qrConfig.accountHolderName}
                  </span>
                )}
              </div>

              {/* Estado de escucha automática */}
              {activeOrder.status === 'PAGADO' ? (
                <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 text-xs font-black flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>¡Pago verificado! Plan activado correctamente.</span>
                </div>
              ) : (
                <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800/70 text-xs text-slate-600 dark:text-slate-300 flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-cyan-500 shrink-0" />
                  <span>Esperando notificación bancaria automática...</span>
                </div>
              )}

              {/* Respaldo manual WhatsApp */}
              {activeOrder.status !== 'PAGADO' && (
                <button
                  type="button"
                  onClick={handleManualFallback}
                  className="w-full min-h-[46px] py-2.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-black flex items-center justify-center gap-2 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>
                    {manualSent
                      ? 'Comprobante enviado · Reabrir WhatsApp'
                      : 'Ya pagué · Enviar comprobante por WhatsApp'}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
