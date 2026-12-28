import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { CrmCampana, CrmLead, CrmLeadStage, CrmMessage } from '../../types/crm';

const BROCHURES_BUCKET = 'crm-brochures';

function requireClient() {
  const client = supabaseWrapper.getClient();
  if (!client) {
    throw new Error('No hay conexión activa con Supabase.');
  }
  return client;
}

export const crmWhatsAppService = {
  async fetchLeads(): Promise<ReadonlyArray<CrmLead>> {
    const client = requireClient();
    const { data, error } = await client
      .from('crm_leads')
      .select('*')
      .order('ultimo_contacto_en', { ascending: false })
      .limit(200);
    if (error) throw new Error(error.message);
    return (data ?? []) as CrmLead[];
  },

  async fetchMessages(leadId: string): Promise<ReadonlyArray<CrmMessage>> {
    const client = requireClient();
    const { data, error } = await client
      .from('crm_mensajes')
      .select('*')
      .eq('lead_id', leadId)
      .order('fecha_creacion', { ascending: true });
    if (error) throw new Error(error.message);
    return (data ?? []) as CrmMessage[];
  },

  async fetchActiveCampana(): Promise<CrmCampana | null> {
    const client = requireClient();
    const { data, error } = await client
      .from('crm_campanas')
      .select('*')
      .order('es_default', { ascending: false })
      .limit(1)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return data as CrmCampana | null;
  },

  async updateLeadStage(leadId: string, etapa: CrmLeadStage): Promise<void> {
    const client = requireClient();
    const { error } = await client
      .from('crm_leads')
      .update({ etapa, fecha_actualizacion: new Date().toISOString() })
      .eq('id', leadId);
    if (error) throw new Error(error.message);
  },

  async toggleLeadBot(leadId: string, botActivo: boolean): Promise<void> {
    const client = requireClient();
    const { error } = await client
      .from('crm_leads')
      .update({ bot_activo: botActivo, fecha_actualizacion: new Date().toISOString() })
      .eq('id', leadId);
    if (error) throw new Error(error.message);
  },

  async updateLeadNotes(leadId: string, notas: string): Promise<void> {
    const client = requireClient();
    const { error } = await client
      .from('crm_leads')
      .update({ notas, fecha_actualizacion: new Date().toISOString() })
      .eq('id', leadId);
    if (error) throw new Error(error.message);
  },

  async saveCampana(campana: Partial<CrmCampana> & { readonly id?: string }): Promise<CrmCampana> {
    const client = requireClient();
    const payload = {
      nombre: campana.nombre,
      porcentaje_rebaja: campana.porcentaje_rebaja ?? 20,
      codigo_cupon: campana.codigo_cupon ?? 'CAMP20',
      fecha_limite_rebaja: campana.fecha_limite_rebaja || null,
      mensaje_bienvenida: campana.mensaje_bienvenida,
      prompt_sistema_ia: campana.prompt_sistema_ia,
      pdf_url: campana.pdf_url ?? null,
      pdf_nombre_archivo: campana.pdf_nombre_archivo ?? 'Brochure-Campamento.pdf',
      esta_activa: campana.esta_activa ?? true,
      es_default: true,
      fecha_actualizacion: new Date().toISOString()
    };

    if (campana.id) {
      const { data, error } = await client
        .from('crm_campanas')
        .update(payload)
        .eq('id', campana.id)
        .select('*')
        .single();
      if (error) throw new Error(error.message);
      return data as CrmCampana;
    }

    const { data, error } = await client
      .from('crm_campanas')
      .insert(payload)
      .select('*')
      .single();
    if (error) throw new Error(error.message);
    return data as CrmCampana;
  },

  async uploadBrochurePdf(file: File): Promise<{ readonly publicUrl: string; readonly fileName: string }> {
    const client = requireClient();
    if (file.type !== 'application/pdf') {
      throw new Error('Solo se permiten archivos en formato PDF.');
    }
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const storagePath = `brochures/${Date.now()}_${safeName}`;

    const { error: uploadErr } = await client.storage
      .from(BROCHURES_BUCKET)
      .upload(storagePath, file, { contentType: 'application/pdf', upsert: true });

    if (uploadErr) throw new Error(uploadErr.message);

    const { data } = client.storage.from(BROCHURES_BUCKET).getPublicUrl(storagePath);
    return { publicUrl: data.publicUrl, fileName: safeName };
  },

  async sendManualReply(
    leadId: string,
    content: string,
    sendPdf: boolean
  ): Promise<{ readonly whatsappDelivered: boolean; readonly whatsappError?: string }> {
    const client = requireClient();
    const { data, error } = await client.functions.invoke('whatsapp-webhook', {
      body: { action: 'send_manual', leadId, content, sendPdf }
    });
    if (error) throw new Error(error.message);
    return data as { whatsappDelivered: boolean; whatsappError?: string };
  },

  async simulateIncomingMessage(
    phone: string,
    contactName: string,
    text: string
  ): Promise<{ readonly reply: string; readonly pdfSent: boolean; readonly leadId: string }> {
    const client = requireClient();
    const { data, error } = await client.functions.invoke('whatsapp-webhook', {
      body: { action: 'simulate_incoming', phone, contactName, text }
    });
    if (error) throw new Error(error.message);
    return data as { reply: string; pdfSent: boolean; leadId: string };
  }
};
