import React, { useState, useMemo } from 'react';
import { BOLIVIAN_INSTITUTIONS_CATALOG } from '../../data/catalog';
import { CareerAdmissionTarget } from '../../types/admissions';
import {
  ParentSubscriptionProfile,
  SimpleQrPaymentPayload,
  ParentWeeklyMetrics
} from '../../types/subscription';
import { SimpleQrPaymentService } from '../../domain/services/simpleQrPaymentService';
import { ParentReportGenerator } from '../../domain/services/parentReportGenerator';
import { Badge } from '../common/Badge';
import {
  QrCode,
  MessageSquare,
  CheckCircle2,
  Send,
  ExternalLink,
  Smartphone
} from 'lucide-react';

export const ParentSubscriptionView: React.FC = () => {
  const [studentName, setStudentName] = useState<string>('Gabriel Mamani');
  const [parentName, setParentName] = useState<string>('Sra. Carmen');
  const [parentPhone, setParentPhone] = useState<string>('+591 71234567');
  const [selectedInstId, setSelectedInstId] = useState<string>('umsa-la-paz');
  const [selectedCareerId, setSelectedCareerId] = useState<string>('umsa-medicina');

  const [isSubscribed, setIsSubscribed] = useState<boolean>(false);
  const [activeQr, setActiveQr] = useState<SimpleQrPaymentPayload | null>(null);
  const [isQrModalOpen, setIsQrModalOpen] = useState<boolean>(false);

  const currentInstitution = useMemo(() => {
    return BOLIVIAN_INSTITUTIONS_CATALOG.find(i => i.id === selectedInstId) || BOLIVIAN_INSTITUTIONS_CATALOG[0];
  }, [selectedInstId]);

  const currentCareer = useMemo<CareerAdmissionTarget>(() => {
    return currentInstitution.careers.find(c => c.id === selectedCareerId) || currentInstitution.careers[0];
  }, [currentInstitution, selectedCareerId]);

  const profile: ParentSubscriptionProfile = useMemo(() => {
    return {
      id: 'sub-demo-01',
      studentName,
      parentName,
      parentPhoneE164: parentPhone,
      targetCareer: currentCareer,
      status: isSubscribed ? 'ACTIVA' : 'PENDIENTE_PAGO',
      monthlyFeeBOB: 35.0,
      paymentMethod: 'SIMPLE_QR',
      nextReportScheduledFor: 'Domingo, 19:00'
    };
  }, [studentName, parentName, parentPhone, currentCareer, isSubscribed]);

  // Métricas de ejemplo para el reporte semanal
  const simulatedMetrics: ParentWeeklyMetrics = {
    hoursStudiedThisWeek: 6.8,
    examsCompletedCount: 3,
    admissionProbabilityPercentage: 74,
    currentGapScore: -3.5,
    weakSubjectName: 'Química Orgánica',
    exercisesAssignedCount: 20
  };

  const whatsappReport = useMemo(() => {
    return ParentReportGenerator.generateWeeklyReport(profile, simulatedMetrics);
  }, [profile]);

  const handleGenerateQr = () => {
    const qr = SimpleQrPaymentService.generatePaymentQr(studentName, 35.0);
    setActiveQr(qr);
    setIsQrModalOpen(true);
  };

  const handleSimulatePaymentConfirmation = () => {
    if (!activeQr) return;
    SimpleQrPaymentService.processPaymentWebhook(profile, activeQr.transactionId);
    setIsSubscribed(true);
    setIsQrModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-fadeIn">
      {/* Header Unificado Selah */}
      <header className="relative overflow-hidden p-4 sm:p-7 rounded-3xl selah-card space-y-3">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-500" />
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-[11px] font-black uppercase tracking-wider">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Retención para Padres & Pasarela Simple QR Bolivia</span>
          </div>
          <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Reporte Tranquilidad y Cobro Simple QR
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm max-w-3xl leading-relaxed">
            En Bolivia, el estudiante prepara su admisión pero <strong>el padre de familia financia la suscripción de 35 Bs/mes</strong>. El padre recibe automáticamente cada domingo un informe claro en su WhatsApp para ver el avance y justificar su inversión.
          </p>
        </div>
      </header>

      {/* Grid Principal: Formulario de Suscripción + Vista Previa de WhatsApp */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Columna Izquierda: Configuración de Suscripción y QR */}
        <section className="lg:col-span-6 p-4 sm:p-6 rounded-3xl selah-card space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <span className="text-xs uppercase font-black tracking-wider text-slate-500 dark:text-slate-400">
              Datos del Postulante y Padre
            </span>
            <Badge
              text={isSubscribed ? 'Suscripción Activa' : 'Pendiente de Pago'}
              variant={isSubscribed ? 'green' : 'gold'}
            />
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="text-slate-600 dark:text-slate-400 block font-bold mb-1">Nombre del Estudiante:</label>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-2xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 font-medium"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-slate-600 dark:text-slate-400 block font-bold mb-1">Nombre del Padre / Tutor:</label>
                <input
                  type="text"
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-2xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 font-medium"
                />
              </div>

              <div>
                <label className="text-slate-600 dark:text-slate-400 block font-bold mb-1">WhatsApp del Padre (+591):</label>
                <input
                  type="text"
                  value={parentPhone}
                  onChange={(e) => setParentPhone(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-2xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-slate-600 dark:text-slate-400 block font-bold mb-1">Universidad / Instituto:</label>
                <select
                  value={selectedInstId}
                  onChange={(e) => {
                    setSelectedInstId(e.target.value);
                    const inst = BOLIVIAN_INSTITUTIONS_CATALOG.find(i => i.id === e.target.value);
                    if (inst && inst.careers[0]) setSelectedCareerId(inst.careers[0].id);
                  }}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-2xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 font-medium text-xs"
                >
                  {BOLIVIAN_INSTITUTIONS_CATALOG.map(i => (
                    <option key={i.id} value={i.id}>{i.acronym} ({i.headquartersCity})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-slate-600 dark:text-slate-400 block font-bold mb-1">Carrera Objetivo:</label>
                <select
                  value={selectedCareerId}
                  onChange={(e) => setSelectedCareerId(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-2xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 font-medium text-xs"
                >
                  {currentInstitution.careers.map(c => (
                    <option key={c.id} value={c.id}>{c.careerName}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Pricing Box */}
          <div className="p-4 rounded-2xl bg-slate-50/90 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between mt-3">
            <div>
              <span className="text-slate-500 dark:text-slate-400 text-xs block font-bold">Tarifa Selah Mensual:</span>
              <div className="flex items-baseline gap-1 mt-0.5">
                <span className="text-2xl font-black text-slate-900 dark:text-white">Bs. 35.00</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">/ mes</span>
              </div>
            </div>
            <Badge text="Simple QR Oficial" variant="cyan" />
          </div>

          {!isSubscribed ? (
            <button
              onClick={handleGenerateQr}
              className="w-full py-3.5 rounded-2xl font-black text-slate-950 text-xs sm:text-sm bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 hover:brightness-105 transition-all shadow-xs flex items-center justify-center gap-2"
            >
              <QrCode className="w-4 h-4" />
              <span>Generar Código Simple QR (Bs. 35.00)</span>
            </button>
          ) : (
            <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-900 dark:text-emerald-300 text-xs flex items-center gap-2 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Cuenta Activa. El próximo reporte se enviará este domingo a las 19:00.</span>
            </div>
          )}
        </section>

        {/* Columna Derecha: Vista Previa de WhatsApp (Mock Smartphone) */}
        <section className="lg:col-span-6 p-4 sm:p-6 rounded-3xl selah-card flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <span className="text-xs uppercase font-black tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Smartphone className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Vista Previa: WhatsApp del Padre</span>
            </span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">Meta Template ($0.0113 USD)</span>
          </div>

          {/* Simulación Burbuja de WhatsApp */}
          <div className="p-4 rounded-2xl bg-[#0B141A] border border-slate-800 space-y-2 text-xs font-sans shadow-inner">
            <div className="flex items-center justify-between text-[10px] text-slate-400 pb-1 border-b border-slate-800">
              <span className="font-bold text-emerald-400">Selah Admisiones Bolivia (Verificado)</span>
              <span>Domingo 19:00</span>
            </div>
            <div className="text-slate-100 whitespace-pre-line leading-relaxed text-xs">
              {whatsappReport.formattedMessageText}
            </div>
          </div>

          {/* Botones de Despacho */}
          <div className="space-y-2 pt-2">
            <a
              href={whatsappReport.directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-2xl font-bold text-xs bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 transition-all flex items-center justify-center gap-2 shadow-xs"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Enviar Reporte de Prueba a WhatsApp (Directo)</span>
              <ExternalLink className="w-3 h-3 ml-1" />
            </a>
          </div>
        </section>
      </div>

      {/* Modal de Pago Simple QR */}
      {isQrModalOpen && activeQr && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-2xl text-center">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800 text-xs">
              <span className="text-slate-500 dark:text-slate-400 font-bold uppercase">Pago Simple QR</span>
              <button
                onClick={() => setIsQrModalOpen(false)}
                className="text-slate-500 dark:text-slate-400 hover:text-white font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Suscripción Mensual Selah</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Escanea desde cualquier app bancaria de Bolivia</p>
            </div>

            {/* Código QR */}
            <div className="p-4 bg-white rounded-2xl inline-block shadow-lg mx-auto">
              <img
                src={activeQr.qrImagePlaceholder}
                alt="Simple QR Bolivia"
                className="w-48 h-48 mx-auto"
              />
            </div>

            <div className="space-y-1 text-xs">
              <div className="text-2xl font-black text-cyan-400">Bs. {activeQr.amountBOB.toFixed(2)}</div>
              <p className="text-slate-500 dark:text-slate-400">Banco Unión • BCP • BNB • FIE • Tigo Money</p>
              <p className="text-[10px] text-slate-500 font-mono">ID: {activeQr.transactionId}</p>
            </div>

            {/* Simular Webhook bancario */}
            <button
              onClick={handleSimulatePaymentConfirmation}
              className="w-full py-2.5 rounded-xl font-bold text-xs bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-all flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/20"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Simular Notificación de Pago (Webhook)</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
