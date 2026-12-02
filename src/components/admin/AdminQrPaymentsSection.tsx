import React, { useEffect, useState } from 'react';
import {
  QrCode,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Save,
  Smartphone,
  Upload,
  BellRing,
  Clock
} from 'lucide-react';
import {
  QrNotificationLog,
  QrPaymentConfig,
  QrPaymentOrder,
  QrPaymentVerificationService
} from '../../domain/services/qrPaymentVerificationService';
import { DesignTokens } from '../../styles/designTokens';

export const AdminQrPaymentsSection: React.FC = () => {
  const [config, setConfig] = useState<QrPaymentConfig | null>(null);
  const [orders, setOrders] = useState<ReadonlyArray<QrPaymentOrder>>([]);
  const [logs, setLogs] = useState<ReadonlyArray<QrNotificationLog>>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSavingConfig, setIsSavingConfig] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadAll = async () => {
    setIsLoading(true);
    const [cfg, ords, notifLogs] = await Promise.all([
      QrPaymentVerificationService.getConfig(),
      QrPaymentVerificationService.listAllOrders(),
      QrPaymentVerificationService.listNotificationLogs()
    ]);
    setConfig(cfg);
    setOrders(ords);
    setLogs(notifLogs);
    setIsLoading(false);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleQrImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !config) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setConfig({ ...config, qrImageUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveConfig = async () => {
    if (!config) return;
    setIsSavingConfig(true);
    const res = await QrPaymentVerificationService.saveConfig(config);
    setIsSavingConfig(false);
    setFeedback(res.message || (res.ok ? 'Guardado.' : 'Error al guardar.'));
  };

  const handleApprove = async (order: QrPaymentOrder) => {
    const res = await QrPaymentVerificationService.approveOrderManually(order);
    setFeedback(res.message || 'Orden actualizada.');
    await loadAll();
  };

  const handleReject = async (orderId: string) => {
    await QrPaymentVerificationService.rejectOrder(orderId);
    setFeedback('Orden rechazada.');
    await loadAll();
  };

  if (isLoading || !config) {
    return (
      <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
        Cargando módulo de Pagos QR sin NIT...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <QrCode className="w-5 h-5 text-cyan-500" />
            <span>Pagos QR sin NIT (Android Webhook + Aprobación 1 clic)</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Configura tu QR estático, revisa órdenes con centavos únicos y monitorea las notificaciones que envía tu celular Android.
          </p>
        </div>
        <button
          type="button"
          onClick={loadAll}
          className={`px-3.5 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 self-start ${DesignTokens.button.secondary}`}
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Actualizar</span>
        </button>
      </div>

      {feedback && (
        <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-800 dark:text-cyan-300 text-xs font-bold">
          {feedback}
        </div>
      )}

      {/* 1. Configuración de tu QR estático */}
      <div className={`${DesignTokens.surface.card} rounded-3xl p-5 space-y-4`}>
        <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Smartphone className="w-4 h-4 text-cyan-500" />
          <span>Configuración de tu QR de Cobro (Personal / Sin NIT)</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                Nombre del Titular
              </label>
              <input
                type="text"
                value={config.accountHolderName}
                onChange={e => setConfig({ ...config, accountHolderName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                Banco / Billetera que notifica en tu Android
              </label>
              <input
                type="text"
                value={config.bankName}
                onChange={e => setConfig({ ...config, bankName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                WhatsApp de respaldo (para comprobantes)
              </label>
              <input
                type="text"
                value={config.whatsappSupportE164}
                onChange={e => setConfig({ ...config, whatsappSupportE164: e.target.value })}
                placeholder="+59171234567"
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
              />
            </div>

            <button
              type="button"
              onClick={handleSaveConfig}
              disabled={isSavingConfig}
              className={`px-4 py-2.5 rounded-xl text-xs inline-flex items-center gap-2 ${DesignTokens.button.primaryCyan}`}
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSavingConfig ? 'Guardando...' : 'Guardar Configuración QR'}</span>
            </button>
          </div>

          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-600 dark:text-slate-300">
              Imagen de tu QR Bancario (sube captura desde celular o PC)
            </label>
            <div className="flex flex-col sm:flex-row items-center gap-4 p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-dashed border-slate-300 dark:border-slate-700">
              {config.qrImageUrl ? (
                <img
                  src={config.qrImageUrl}
                  alt="QR configurado"
                  className="w-32 h-32 object-contain rounded-xl bg-white p-1 border border-slate-200"
                />
              ) : (
                <div className="w-32 h-32 rounded-xl bg-slate-200/70 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                  <QrCode className="w-10 h-10" />
                </div>
              )}
              <div className="space-y-2 text-center sm:text-left">
                <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-bold cursor-pointer hover:opacity-90">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Subir imagen QR</span>
                  <input type="file" accept="image/*" onChange={handleQrImageFile} className="hidden" />
                </label>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Usa un QR sin monto fijo (monto abierto) para que el estudiante ingrese el monto exacto con centavos únicos (ej. Bs. 79.17).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Órdenes de Pago QR */}
      <div className={`${DesignTokens.surface.card} rounded-3xl p-5 space-y-4`}>
        <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Clock className="w-4 h-4 text-amber-500" />
          <span>Órdenes de Pago QR ({orders.length})</span>
        </h3>

        {orders.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400 py-4 text-center">
            Aún no hay órdenes de pago QR registradas.
          </p>
        ) : (
          <div className="space-y-2.5">
            {orders.map(order => (
              <div
                key={order.id}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-black text-slate-900 dark:text-white">
                      Bs. {order.expectedAmountBob.toFixed(2)}
                    </span>
                    <span className="px-2 py-0.5 rounded-lg bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 text-[10px] font-black">
                      {order.referenceCode}
                    </span>
                    <span className="px-2 py-0.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-bold">
                      {order.planCode}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-lg text-[10px] font-black ${
                        order.status === 'PAGADO'
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : order.status === 'REVISION_MANUAL'
                          ? 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                          : order.status === 'RECHAZADO'
                          ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 truncate">
                    {order.userName} ({order.userEmail})
                  </p>
                  {order.payerName && (
                    <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                      Remitente detectado por Android: {order.payerName}
                    </p>
                  )}
                  {order.receiptNote && (
                    <p className="text-[11px] text-amber-700 dark:text-amber-300">
                      Nota estudiante: {order.receiptNote}
                    </p>
                  )}
                </div>

                {order.status !== 'PAGADO' && order.status !== 'RECHAZADO' && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleApprove(order)}
                      className="px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black inline-flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Aprobar</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleReject(order.id)}
                      className="px-3 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-600 dark:text-rose-300 text-xs font-bold inline-flex items-center gap-1"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Rechazar</span>
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 3. Bitácora en vivo de notificaciones recibidas desde Android */}
      <div className={`${DesignTokens.surface.card} rounded-3xl p-5 space-y-3`}>
        <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
          <BellRing className="w-4 h-4 text-cyan-500" />
          <span>Notificaciones recibidas desde tu celular Android ({logs.length})</span>
        </h3>
        {logs.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Cuando conectes MacroDroid o NotificationForwarder a la Edge Function <code>verify-qr-payment</code>, aquí verás cada notificación bancaria que llegue a tu celular.
          </p>
        ) : (
          <div className="space-y-2 max-h-72 overflow-y-auto">
            {logs.map(log => (
              <div
                key={log.id}
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-900 dark:text-white">
                    {log.title || log.packageName || 'Notificación bancaria'}
                  </span>
                  <span className="text-[10px] font-black px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
                    {log.matchStatus}
                    {log.parsedAmountBob ? ` · Bs. ${log.parsedAmountBob.toFixed(2)}` : ''}
                  </span>
                </div>
                <p className="text-slate-600 dark:text-slate-300">{log.body}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
