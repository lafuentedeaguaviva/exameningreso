import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Bot,
  CheckCircle2,
  Copy,
  FileText,
  MessageCircle,
  PauseCircle,
  PlayCircle,
  RefreshCw,
  Save,
  Send,
  Sparkles,
  Tag,
  Upload,
  User
} from 'lucide-react';
import { ADMIN_TOKENS } from './adminTokens';
import { crmWhatsAppService } from '../../domain/services/crmWhatsAppService';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import {
  CRM_STAGE_OPTIONS,
  CrmCampana,
  CrmLead,
  CrmLeadStage,
  CrmMessage
} from '../../types/crm';

interface AdminCrmWhatsAppSectionProps {
  readonly onNotify: (message: string, type: 'success' | 'error') => void;
}

type CrmSubTab = 'embudo_chat' | 'campana_pdf' | 'simulador_meta';

export const AdminCrmWhatsAppSection: React.FC<AdminCrmWhatsAppSectionProps> = ({ onNotify }) => {
  const [subTab, setSubTab] = useState<CrmSubTab>('embudo_chat');
  const [leads, setLeads] = useState<ReadonlyArray<CrmLead>>([]);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ReadonlyArray<CrmMessage>>([]);
  const [stageFilter, setStageFilter] = useState<CrmLeadStage | 'ALL'>('ALL');
  const [isLoadingLeads, setIsLoadingLeads] = useState(false);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Envío manual desde CRM
  const [manualText, setManualText] = useState('');
  const [attachPdfOnSend, setAttachPdfOnSend] = useState(false);
  const [isSendingManual, setIsSendingManual] = useState(false);

  // Campaña, Rebaja & PDF
  const [campana, setCampana] = useState<CrmCampana | null>(null);
  const [campName, setCampName] = useState('Campaña Campamentos Académicos 2026');
  const [discountPct, setDiscountPct] = useState(20);
  const [couponCode, setCouponCode] = useState('CAMP20');
  const [deadlineDate, setDeadlineDate] = useState('');
  const [welcomeMsg, setWelcomeMsg] = useState('');
  const [systemPrompt, setSystemPrompt] = useState('');
  const [pdfUrl, setPdfUrl] = useState('');
  const [pdfFileName, setPdfFileName] = useState('Brochure-Campamento.pdf');
  const [isUploadingPdf, setIsUploadingPdf] = useState(false);
  const [isSavingCampana, setIsSavingCampana] = useState(false);

  // Simulador DeepSeek
  const [simPhone, setSimPhone] = useState('59170000001');
  const [simName, setSimName] = useState('Carlos Mamani');
  const [simText, setSimText] = useState('Hola, quiero información y el PDF del campamento, ¿hay rebaja?');
  const [simResult, setSimResult] = useState<string | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);

  const selectedLead = useMemo(
    () => leads.find((l) => l.id === selectedLeadId) ?? null,
    [leads, selectedLeadId]
  );

  const filteredLeads = useMemo(
    () => (stageFilter === 'ALL' ? leads : leads.filter((l) => l.etapa === stageFilter)),
    [leads, stageFilter]
  );

  const webhookUrl = useMemo(() => {
    const base = supabaseWrapper.getConfig().url.replace(/\/+$/, '');
    return base ? `${base}/functions/v1/whatsapp-webhook` : 'https://<TU-PROYECTO>.supabase.co/functions/v1/whatsapp-webhook';
  }, []);

  const loadAll = useCallback(async () => {
    setIsLoadingLeads(true);
    setLoadError(null);
    try {
      const [fetchedLeads, activeCamp] = await Promise.all([
        crmWhatsAppService.fetchLeads(),
        crmWhatsAppService.fetchActiveCampana()
      ]);
      setLeads(fetchedLeads);
      if (fetchedLeads.length > 0 && !selectedLeadId) {
        setSelectedLeadId(fetchedLeads[0].id);
      }
      if (activeCamp) {
        setCampana(activeCamp);
        setCampName(activeCamp.nombre);
        setDiscountPct(activeCamp.porcentaje_rebaja);
        setCouponCode(activeCamp.codigo_cupon ?? '');
        setDeadlineDate(activeCamp.fecha_limite_rebaja ? activeCamp.fecha_limite_rebaja.slice(0, 10) : '');
        setWelcomeMsg(activeCamp.mensaje_bienvenida);
        setSystemPrompt(activeCamp.prompt_sistema_ia);
        setPdfUrl(activeCamp.pdf_url ?? '');
        setPdfFileName(activeCamp.pdf_nombre_archivo ?? 'Brochure-Campamento.pdf');
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error cargando CRM WhatsApp';
      setLoadError(msg);
    } finally {
      setIsLoadingLeads(false);
    }
  }, [selectedLeadId]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  useEffect(() => {
    if (!selectedLeadId) {
      setMessages([]);
      return;
    }
    let cancelled = false;
    setIsLoadingMessages(true);
    crmWhatsAppService
      .fetchMessages(selectedLeadId)
      .then((rows) => {
        if (!cancelled) setMessages(rows);
      })
      .catch((err) => {
        if (!cancelled) onNotify(err instanceof Error ? err.message : 'Error cargando mensajes', 'error');
      })
      .finally(() => {
        if (!cancelled) setIsLoadingMessages(false);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedLeadId, onNotify]);

  const handleStageChange = async (leadId: string, newStage: CrmLeadStage) => {
    try {
      await crmWhatsAppService.updateLeadStage(leadId, newStage);
      setLeads((prev) => prev.map((l) => (l.id === leadId ? { ...l, etapa: newStage } : l)));
      onNotify('Etapa del lead actualizada', 'success');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Error actualizando etapa', 'error');
    }
  };

  const handleToggleBot = async (lead: CrmLead) => {
    const nextState = !lead.bot_activo;
    try {
      await crmWhatsAppService.toggleLeadBot(lead.id, nextState);
      setLeads((prev) => prev.map((l) => (l.id === lead.id ? { ...l, bot_activo: nextState } : l)));
      onNotify(
        nextState ? 'Bot DeepSeek reactivado para este chat' : 'Bot pausado: ahora respondes tú',
        'success'
      );
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Error cambiando estado del bot', 'error');
    }
  };

  const handleSendManual = async () => {
    if (!selectedLead || !manualText.trim()) return;
    setIsSendingManual(true);
    try {
      const res = await crmWhatsAppService.sendManualReply(
        selectedLead.id,
        manualText.trim(),
        attachPdfOnSend
      );
      setManualText('');
      setAttachPdfOnSend(false);
      const refreshed = await crmWhatsAppService.fetchMessages(selectedLead.id);
      setMessages(refreshed);
      if (res.whatsappDelivered) {
        onNotify('Mensaje enviado por WhatsApp', 'success');
      } else {
        onNotify(
          `Guardado en CRM (WhatsApp pendiente de token: ${res.whatsappError || 'sin credenciales'})`,
          'success'
        );
      }
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Error enviando mensaje', 'error');
    } finally {
      setIsSendingManual(false);
    }
  };

  const handlePdfUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingPdf(true);
    try {
      const { publicUrl, fileName } = await crmWhatsAppService.uploadBrochurePdf(file);
      setPdfUrl(publicUrl);
      setPdfFileName(fileName);
      onNotify('PDF subido a Supabase Storage. Recuerda guardar la campaña.', 'success');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Error subiendo PDF', 'error');
    } finally {
      setIsUploadingPdf(false);
      e.target.value = '';
    }
  };

  const handleSaveCampana = async () => {
    if (!campName.trim()) {
      onNotify('El nombre de la campaña es obligatorio', 'error');
      return;
    }
    setIsSavingCampana(true);
    try {
      const saved = await crmWhatsAppService.saveCampana({
        id: campana?.id,
        nombre: campName.trim(),
        porcentaje_rebaja: Number(discountPct) || 0,
        codigo_cupon: couponCode.trim() || null,
        fecha_limite_rebaja: deadlineDate ? new Date(`${deadlineDate}T23:59:59`).toISOString() : null,
        mensaje_bienvenida: welcomeMsg.trim(),
        prompt_sistema_ia: systemPrompt.trim(),
        pdf_url: pdfUrl.trim() || null,
        pdf_nombre_archivo: pdfFileName.trim() || 'Brochure-Campamento.pdf',
        esta_activa: true
      });
      setCampana(saved);
      onNotify('Campaña, rebaja y PDF guardados correctamente', 'success');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Error guardando campaña', 'error');
    } finally {
      setIsSavingCampana(false);
    }
  };

  const handleRunSimulation = async () => {
    if (!simText.trim()) return;
    setIsSimulating(true);
    setSimResult(null);
    try {
      const res = await crmWhatsAppService.simulateIncomingMessage(
        simPhone.trim(),
        simName.trim(),
        simText.trim()
      );
      setSimResult(
        `${res.reply}\n\n${res.pdfSent ? '📎 [PDF del brochure adjuntado automáticamente]' : 'ℹ️ [Sin PDF adjunto o ya fue enviado antes]'}`
      );
      await loadAll();
      setSelectedLeadId(res.leadId);
      onNotify('Simulación DeepSeek ejecutada y registrada en el CRM', 'success');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Error ejecutando simulación', 'error');
    } finally {
      setIsSimulating(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Cabecera y Sub-navegación */}
      <div className={`${ADMIN_TOKENS.cardElevated} p-4 flex flex-wrap items-center justify-between gap-3`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center">
            <MessageCircle className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-sm font-black text-white flex items-center gap-2">
              CRM WhatsApp + Contestador IA DeepSeek
              <span className={ADMIN_TOKENS.badgeSuccess}>24/7 Automático</span>
            </h3>
            <p className="text-xs text-slate-400">
              Responde consultas, envía el brochure en PDF y aplica tu rebaja automáticamente.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSubTab('embudo_chat')}
            className={subTab === 'embudo_chat' ? ADMIN_TOKENS.btnPrimary : ADMIN_TOKENS.btnSecondary}
          >
            <MessageCircle className="w-3.5 h-3.5" /> Embudo & Chat ({leads.length})
          </button>
          <button
            onClick={() => setSubTab('campana_pdf')}
            className={subTab === 'campana_pdf' ? ADMIN_TOKENS.btnPrimary : ADMIN_TOKENS.btnSecondary}
          >
            <Tag className="w-3.5 h-3.5" /> Campaña, Rebaja & PDF
          </button>
          <button
            onClick={() => setSubTab('simulador_meta')}
            className={subTab === 'simulador_meta' ? ADMIN_TOKENS.btnPrimary : ADMIN_TOKENS.btnSecondary}
          >
            <Sparkles className="w-3.5 h-3.5" /> Simulador DeepSeek & Meta
          </button>
          <button onClick={loadAll} disabled={isLoadingLeads} className={ADMIN_TOKENS.btnSecondary}>
            <RefreshCw className={`w-3.5 h-3.5 ${isLoadingLeads ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {loadError && (
        <div className="p-4 rounded-xl bg-amber-950/50 border border-amber-700/60 text-amber-200 text-xs space-y-1">
          <p className="font-black">Tablas CRM aún no detectadas o sin permisos:</p>
          <p className="text-amber-300/90">
            Ejecuta la migración <code>supabase/migrations/20261226_crm_whatsapp_deepseek.sql</code> en el SQL Editor de Supabase. ({loadError})
          </p>
        </div>
      )}

      {/* SUBTAB 1: EMBUDO Y CHAT */}
      {subTab === 'embudo_chat' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Lista de Leads */}
          <div className={`${ADMIN_TOKENS.cardSurface} lg:col-span-5 p-3 flex flex-col gap-3 max-h-[640px]`}>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setStageFilter('ALL')}
                className={stageFilter === 'ALL' ? ADMIN_TOKENS.badgePrimary : ADMIN_TOKENS.badgeMuted}
              >
                Todos ({leads.length})
              </button>
              {CRM_STAGE_OPTIONS.map((st) => {
                const count = leads.filter((l) => l.etapa === st.code).length;
                return (
                  <button
                    key={st.code}
                    onClick={() => setStageFilter(st.code)}
                    className={
                      stageFilter === st.code
                        ? `${st.badgeClass} px-2 py-0.5 rounded-lg border text-[10px] font-black uppercase`
                        : ADMIN_TOKENS.badgeMuted
                    }
                  >
                    {st.label} ({count})
                  </button>
                );
              })}
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {filteredLeads.length === 0 ? (
                <div className="text-center py-10 text-xs text-slate-500">
                  No hay prospectos en esta etapa todavía. Usa el Simulador DeepSeek para probar.
                </div>
              ) : (
                filteredLeads.map((lead) => {
                  const stageMeta = CRM_STAGE_OPTIONS.find((s) => s.code === lead.etapa);
                  const isSelected = lead.id === selectedLeadId;
                  return (
                    <button
                      key={lead.id}
                      onClick={() => setSelectedLeadId(lead.id)}
                      className={`w-full text-left p-3 rounded-xl border transition-all ${
                        isSelected
                          ? 'bg-cyan-950/40 border-cyan-500/60'
                          : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-black text-white truncate">{lead.nombre_contacto}</span>
                        <span className={`px-2 py-0.5 rounded-md border text-[10px] font-bold ${stageMeta?.badgeClass ?? ''}`}>
                          {stageMeta?.label ?? lead.etapa}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1">
                        <span>+{lead.telefono_wa}</span>
                        <span className="flex items-center gap-1">
                          {lead.pdf_enviado && <FileText className="w-3 h-3 text-cyan-400" />}
                          {lead.bot_activo ? (
                            <Bot className="w-3 h-3 text-emerald-400" />
                          ) : (
                            <User className="w-3 h-3 text-amber-400" />
                          )}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 truncate mt-1">{lead.ultimo_mensaje}</p>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Chat y Acciones del Lead */}
          <div className={`${ADMIN_TOKENS.cardSurface} lg:col-span-7 p-4 flex flex-col gap-3 min-h-[540px] max-h-[640px]`}>
            {!selectedLead ? (
              <div className="flex-1 flex items-center justify-center text-xs text-slate-500">
                Selecciona un prospecto para ver la conversación.
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div>
                    <h4 className="text-sm font-black text-white">{selectedLead.nombre_contacto}</h4>
                    <p className="text-[11px] text-slate-400">WhatsApp: +{selectedLead.telefono_wa}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={selectedLead.etapa}
                      onChange={(e) => handleStageChange(selectedLead.id, e.target.value as CrmLeadStage)}
                      className="px-2.5 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-xs font-bold text-white"
                    >
                      {CRM_STAGE_OPTIONS.map((opt) => (
                        <option key={opt.code} value={opt.code}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => handleToggleBot(selectedLead)}
                      className={selectedLead.bot_activo ? ADMIN_TOKENS.btnAccent : ADMIN_TOKENS.btnSecondary}
                    >
                      {selectedLead.bot_activo ? (
                        <>
                          <PauseCircle className="w-3.5 h-3.5" /> Bot DeepSeek Activo
                        </>
                      ) : (
                        <>
                          <PlayCircle className="w-3.5 h-3.5" /> Bot Pausado (Manual)
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
                  {isLoadingMessages ? (
                    <p className="text-xs text-slate-400">Cargando mensajes...</p>
                  ) : messages.length === 0 ? (
                    <p className="text-xs text-slate-500">Sin mensajes registrados.</p>
                  ) : (
                    messages.map((m) => {
                      const isIncoming = m.direccion === 'ENTRANTE';
                      return (
                        <div key={m.id} className={`flex ${isIncoming ? 'justify-start' : 'justify-end'}`}>
                          <div
                            className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs space-y-1 ${
                              isIncoming
                                ? 'bg-slate-800 text-slate-100 border border-slate-700'
                                : m.origen === 'BOT_DEEPSEEK'
                                ? 'bg-emerald-950/60 text-emerald-100 border border-emerald-700/60'
                                : 'bg-cyan-950/60 text-cyan-100 border border-cyan-700/60'
                            }`}
                          >
                            <div className="flex items-center gap-1.5 text-[10px] font-black uppercase opacity-75">
                              {isIncoming ? 'Cliente' : m.origen === 'BOT_DEEPSEEK' ? 'DeepSeek IA' : 'Admin'}
                              {m.tipo === 'DOCUMENTO_PDF' && <FileText className="w-3 h-3 text-cyan-300" />}
                            </div>
                            <p className="whitespace-pre-wrap leading-relaxed">{m.contenido}</p>
                            {m.media_url && (
                              <a
                                href={m.media_url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] text-cyan-300 underline"
                              >
                                <FileText className="w-3 h-3" /> Ver PDF enviado
                              </a>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="border-t border-slate-800 pt-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={manualText}
                      onChange={(e) => setManualText(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSendManual()}
                      placeholder="Escribe una respuesta manual..."
                      className={ADMIN_TOKENS.inputField}
                    />
                    <button
                      onClick={handleSendManual}
                      disabled={isSendingManual || !manualText.trim()}
                      className={ADMIN_TOKENS.btnPrimary}
                    >
                      <Send className="w-3.5 h-3.5" /> Enviar
                    </button>
                  </div>
                  <label className="inline-flex items-center gap-2 text-[11px] text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={attachPdfOnSend}
                      onChange={(e) => setAttachPdfOnSend(e.target.checked)}
                    />
                    Adjuntar también el PDF del campamento al enviar
                  </label>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* SUBTAB 2: CAMPAÑA, REBAJA Y PDF */}
      {subTab === 'campana_pdf' && (
        <div className={`${ADMIN_TOKENS.cardSurface} p-5 space-y-4`}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 space-y-1">
              <label className="text-[11px] font-bold text-slate-300">Nombre de la Campaña</label>
              <input
                type="text"
                value={campName}
                onChange={(e) => setCampName(e.target.value)}
                className={ADMIN_TOKENS.inputField}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-300">Rebaja Vigente (%)</label>
              <input
                type="number"
                min={0}
                max={100}
                value={discountPct}
                onChange={(e) => setDiscountPct(Number(e.target.value))}
                className={ADMIN_TOKENS.inputField}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-300">Código / Cupón de Rebaja</label>
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className={ADMIN_TOKENS.inputField}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-300">Fecha Límite de Rebaja</label>
              <input
                type="date"
                value={deadlineDate}
                onChange={(e) => setDeadlineDate(e.target.value)}
                className={ADMIN_TOKENS.inputField}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-300">Subir Brochure PDF (Supabase Storage)</label>
              <label className={`${ADMIN_TOKENS.btnAccent} cursor-pointer w-full justify-center py-2`}>
                <Upload className="w-3.5 h-3.5" />
                {isUploadingPdf ? 'Subiendo PDF...' : 'Seleccionar archivo .PDF'}
                <input type="file" accept="application/pdf" className="hidden" onChange={handlePdfUpload} />
              </label>
            </div>
          </div>

          {pdfUrl && (
            <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-800/60 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-emerald-300 flex items-center gap-1.5 font-bold">
                <CheckCircle2 className="w-4 h-4" /> PDF listo: {pdfFileName}
              </span>
              <a href={pdfUrl} target="_blank" rel="noreferrer" className="text-cyan-300 underline">
                Abrir PDF público
              </a>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-300">Mensaje de Respaldo / Bienvenida</label>
            <textarea
              rows={3}
              value={welcomeMsg}
              onChange={(e) => setWelcomeMsg(e.target.value)}
              className={ADMIN_TOKENS.inputField}
            />
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-300">
              Prompt Maestro para DeepSeek (Personalidad y Reglas de Venta)
            </label>
            <textarea
              rows={4}
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              className={ADMIN_TOKENS.inputField}
            />
          </div>

          <div className="flex justify-end">
            <button onClick={handleSaveCampana} disabled={isSavingCampana} className={ADMIN_TOKENS.btnPrimary}>
              <Save className="w-3.5 h-3.5" /> {isSavingCampana ? 'Guardando...' : 'Guardar Campaña y PDF'}
            </button>
          </div>
        </div>
      )}

      {/* SUBTAB 3: SIMULADOR DEEPSEEK & CONFIGURACIÓN META */}
      {subTab === 'simulador_meta' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className={`${ADMIN_TOKENS.cardSurface} p-5 space-y-3`}>
            <h4 className="text-sm font-black text-white flex items-center gap-2">
              <Bot className="w-4 h-4 text-emerald-400" /> Probar Contestador DeepSeek (Sin gastar saldo Meta)
            </h4>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={simPhone}
                onChange={(e) => setSimPhone(e.target.value)}
                placeholder="Teléfono (ej. 59170000001)"
                className={ADMIN_TOKENS.inputField}
              />
              <input
                type="text"
                value={simName}
                onChange={(e) => setSimName(e.target.value)}
                placeholder="Nombre del prospecto"
                className={ADMIN_TOKENS.inputField}
              />
            </div>
            <textarea
              rows={3}
              value={simText}
              onChange={(e) => setSimText(e.target.value)}
              className={ADMIN_TOKENS.inputField}
            />
            <button onClick={handleRunSimulation} disabled={isSimulating} className={ADMIN_TOKENS.btnPrimary}>
              <Sparkles className="w-3.5 h-3.5" /> {isSimulating ? 'Consultando DeepSeek...' : 'Simular Mensaje Entrante'}
            </button>
            {simResult && (
              <div className="p-3 rounded-xl bg-emerald-950/50 border border-emerald-700/60 text-xs text-emerald-100 whitespace-pre-wrap">
                {simResult}
              </div>
            )}
          </div>

          <div className={`${ADMIN_TOKENS.cardSurface} p-5 space-y-3 text-xs text-slate-300`}>
            <h4 className="text-sm font-black text-white">Conexión con WhatsApp Cloud API (Meta)</h4>
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-slate-400">Callback URL para Meta Developers:</span>
              <div className="flex items-center gap-2">
                <code className="flex-1 p-2 rounded-lg bg-slate-950 border border-slate-800 text-cyan-300 text-[11px] break-all">
                  {webhookUrl}
                </code>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(webhookUrl);
                    onNotify('URL del webhook copiada', 'success');
                  }}
                  className={ADMIN_TOKENS.btnSecondary}
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <ol className="list-decimal list-inside space-y-1.5 text-[11px] text-slate-400 leading-relaxed">
              <li>Ejecuta la migración <code>20261226_crm_whatsapp_deepseek.sql</code> en Supabase.</li>
              <li>
                Configura los secrets en Supabase CLI:{' '}
                <code>DEEPSEEK_API_KEY</code>, <code>WHATSAPP_VERIFY_TOKEN</code>,{' '}
                <code>WHATSAPP_ACCESS_TOKEN</code> y <code>WHATSAPP_PHONE_NUMBER_ID</code>.
              </li>
              <li>
                Despliega la función: <code>supabase functions deploy whatsapp-webhook --no-verify-jwt</code>.
              </li>
              <li>Pega la Callback URL y tu Verify Token en Meta Developers → WhatsApp → Configuration.</li>
            </ol>
          </div>
        </div>
      )}
    </div>
  );
};
