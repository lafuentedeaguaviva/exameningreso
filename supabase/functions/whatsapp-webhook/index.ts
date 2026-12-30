// Supabase Edge Function: whatsapp-webhook
// Contestador automático 24/7 con WhatsApp Cloud API (Meta) + DeepSeek AI + CRM SELAH
//
// Variables de entorno (secrets) requeridas en Supabase:
//   supabase secrets set WHATSAPP_VERIFY_TOKEN="selah-verify-2026"
//   supabase secrets set WHATSAPP_ACCESS_TOKEN="EAAG..."
//   supabase secrets set WHATSAPP_PHONE_NUMBER_ID="123456789012345"
//   supabase secrets set DEEPSEEK_API_KEY="sk-..."
//
// Despliegue:
//   supabase functions deploy whatsapp-webhook --no-verify-jwt

import { createClient, SupabaseClient } from 'https://esm.sh/@supabase/supabase-js@2';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Content-Type': 'application/json'
};

interface CrmCampana {
  id: string;
  nombre: string;
  porcentaje_rebaja: number;
  codigo_cupon: string | null;
  fecha_limite_rebaja: string | null;
  mensaje_bienvenida: string;
  prompt_sistema_ia: string;
  pdf_url: string | null;
  pdf_nombre_archivo: string | null;
}

interface CrmLead {
  id: string;
  telefono_wa: string;
  nombre_contacto: string;
  etapa: string;
  campana_id: string | null;
  bot_activo: boolean;
  pdf_enviado: boolean;
}

function getAdminSupabase(): SupabaseClient {
  const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
  return createClient(supabaseUrl, serviceKey);
}

async function verifyAdminCaller(req: Request, supabase: SupabaseClient): Promise<boolean> {
  const authHeader = req.headers.get('authorization') || '';
  const token = authHeader.replace(/^Bearer\s+/i, '').trim();
  if (!token) return false;

  const { data: userData, error } = await supabase.auth.getUser(token);
  if (error || !userData?.user) return false;

  const { data: account } = await supabase
    .from('cuentas_usuario')
    .select('rol')
    .eq('id', userData.user.id)
    .maybeSingle();

  return account?.rol === 'ADMIN';
}

async function sendWhatsAppText(to: string, body: string): Promise<{ ok: boolean; waId?: string; error?: string }> {
  const token = Deno.env.get('WHATSAPP_ACCESS_TOKEN') || '';
  const phoneId = Deno.env.get('WHATSAPP_PHONE_NUMBER_ID') || '';

  if (!token || !phoneId) {
    return { ok: false, error: 'WHATSAPP_ACCESS_TOKEN o WHATSAPP_PHONE_NUMBER_ID no configurados' };
  }

  const res = await fetch(`https://graph.facebook.com/v21.0/${phoneId}/messages`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to,
      type: 'text',
      text: { preview_url: false, body }
    })
  });

  const data = await res.json();
  if (!res.ok) {
    return { ok: false, error: data?.error?.message || `HTTP ${res.status}` };
  }
  return { ok: true, waId: data?.messages?.[0]?.id };
}

async function sendWhatsAppPdf(
  to: string,
  pdfUrl: string,
  filename: string,
  caption: string
): Promise<{ ok: boolean; waId?: string; error?: string }> {
  const token = Deno.env.get('WHATSAPP_ACCESS_TOKEN') || '';
  const phoneId = Deno.env.get('WHATSAPP_PHONE_NUMBER_ID') || '';

  if (!token || !phoneId) {
    return { ok: false, error: 'WHATSAPP_ACCESS_TOKEN o WHATSAPP_PHONE_NUMBER_ID no configurados' };
  }

  const res = await fetch(`https://graph.facebook.com/v21.0/${phoneId}/messages`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to,
      type: 'document',
      document: {
        link: pdfUrl,
        filename: filename || 'Brochure-Campamento.pdf',
        caption
      }
    })
  });

  const data = await res.json();
  if (!res.ok) {
    return { ok: false, error: data?.error?.message || `HTTP ${res.status}` };
  }
  return { ok: true, waId: data?.messages?.[0]?.id };
}

async function generateDeepSeekReply(
  supabase: SupabaseClient,
  lead: CrmLead,
  campana: CrmCampana | null,
  userMessage: string
): Promise<string> {
  const apiKey = Deno.env.get('DEEPSEEK_API_KEY') || '';
  if (!apiKey) {
    return (
      campana?.mensaje_bienvenida ||
      'Gracias por escribirnos. En breve un asesor te compartirá la información del campamento y nuestra rebaja vigente.'
    );
  }

  const { data: history } = await supabase
    .from('crm_mensajes')
    .select('direccion, contenido')
    .eq('lead_id', lead.id)
    .order('fecha_creacion', { ascending: false })
    .limit(8);

  const { data: camps } = await supabase
    .from('campamentos_rutas')
    .select('nombre, grado_sugerido, duracion_semanas')
    .eq('activo', true)
    .order('orden_visual', { ascending: true })
    .limit(12);

  const campsSummary = (camps || [])
    .map((c) => `- ${c.nombre} (${c.grado_sugerido || 'General'}, ${c.duracion_semanas || 3} semanas)`)
    .join('\n');

  const deadlineText = campana?.fecha_limite_rebaja
    ? new Date(campana.fecha_limite_rebaja).toLocaleDateString('es-BO', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      })
    : 'cupos limitados';

  const systemPrompt = [
    campana?.prompt_sistema_ia ||
      'Eres un asesor académico profesional de proyectoedu.cloud. Responde con calidez ejecutiva y concisión.',
    '',
    'DATOS DE LA CAMPAÑA ACTUAL:',
    `- Campaña: ${campana?.nombre || 'Campamentos 2026'}`,
    `- Rebaja vigente: ${campana?.porcentaje_rebaja ?? 20}% de descuento`,
    `- Cupón: ${campana?.codigo_cupon || 'CAMP20'}`,
    `- Vigencia: ${deadlineText}`,
    `- Brochure PDF disponible: ${campana?.pdf_url ? 'SÍ (se enviará automáticamente)' : 'Por confirmar'}`,
    '',
    campsSummary ? `ALGUNOS CAMPAMENTOS DISPONIBLES:\n${campsSummary}` : '',
    '',
    `Nombre del prospecto: ${lead.nombre_contacto}`,
    'Regla estricta: No uses markdown complejo ni encabezados (#). Usa texto limpio compatible con WhatsApp y máximo 5 líneas.'
  ]
    .filter(Boolean)
    .join('\n');

  const messages = [
    { role: 'system', content: systemPrompt },
    ...(history || [])
      .reverse()
      .map((m) => ({
        role: m.direccion === 'ENTRANTE' ? 'user' : 'assistant',
        content: m.contenido
      })),
    { role: 'user', content: userMessage }
  ];

  const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages,
      temperature: 0.5,
      max_tokens: 320
    })
  });

  if (!response.ok) {
    return (
      campana?.mensaje_bienvenida ||
      'Gracias por comunicarte con nosotros. Te compartimos la información del campamento.'
    );
  }

  const json = await response.json();
  const reply = json?.choices?.[0]?.message?.content?.trim();
  return (
    reply ||
    campana?.mensaje_bienvenida ||
    'Gracias por escribirnos. Aquí tienes la información del campamento.'
  );
}

async function processIncomingMessage(
  supabase: SupabaseClient,
  params: {
    phone: string;
    contactName: string;
    text: string;
    waMessageId?: string;
    simulateOnly?: boolean;
  }
) {
  const { phone, contactName, text, waMessageId, simulateOnly } = params;

  let { data: lead } = await supabase
    .from('crm_leads')
    .select('*')
    .eq('telefono_wa', phone)
    .maybeSingle();

  let campana: CrmCampana | null = null;
  if (lead?.campana_id) {
    const { data: c } = await supabase
      .from('crm_campanas')
      .select('*')
      .eq('id', lead.campana_id)
      .maybeSingle();
    campana = c;
  }

  if (!campana) {
    const { data: defaultCamp } = await supabase
      .from('crm_campanas')
      .select('*')
      .eq('esta_activa', true)
      .order('es_default', { ascending: false })
      .limit(1)
      .maybeSingle();
    campana = defaultCamp;
  }

  if (!lead) {
    const { data: insertedLead, error: insertErr } = await supabase
      .from('crm_leads')
      .insert({
        telefono_wa: phone,
        nombre_contacto: contactName || 'Prospecto WhatsApp',
        etapa: 'NUEVO',
        campana_id: campana?.id ?? null,
        bot_activo: true,
        pdf_enviado: false,
        ultimo_mensaje: text,
        ultimo_contacto_en: new Date().toISOString()
      })
      .select('*')
      .single();

    if (insertErr) throw insertErr;
    lead = insertedLead;
  } else {
    await supabase
      .from('crm_leads')
      .update({
        nombre_contacto: contactName || lead.nombre_contacto,
        ultimo_mensaje: text,
        ultimo_contacto_en: new Date().toISOString(),
        fecha_actualizacion: new Date().toISOString()
      })
      .eq('id', lead.id);
  }

  await supabase.from('crm_mensajes').insert({
    lead_id: lead.id,
    direccion: 'ENTRANTE',
    origen: 'CLIENTE',
    tipo: 'TEXTO',
    contenido: text,
    wa_message_id: waMessageId ?? null
  });

  if (!lead.bot_activo) {
    return { status: 'paused_human_takeover', leadId: lead.id };
  }

  const aiReply = await generateDeepSeekReply(supabase, lead, campana, text);

  let waTextResult: { ok: boolean; waId?: string; error?: string } = { ok: true };
  if (!simulateOnly) {
    waTextResult = await sendWhatsAppText(phone, aiReply);
  }

  await supabase.from('crm_mensajes').insert({
    lead_id: lead.id,
    direccion: 'SALIENTE',
    origen: 'BOT_DEEPSEEK',
    tipo: 'TEXTO',
    contenido: aiReply,
    wa_message_id: waTextResult.waId ?? null
  });

  let pdfSentNow = false;
  if (!lead.pdf_enviado && campana?.pdf_url) {
    const caption = `📄 Brochure oficial — ${campana.nombre} (Rebaja ${campana.porcentaje_rebaja}% · Cupón: ${campana.codigo_cupon || 'CAMP20'})`;
    let waPdfResult: { ok: boolean; waId?: string; error?: string } = { ok: true };
    if (!simulateOnly) {
      waPdfResult = await sendWhatsAppPdf(
        phone,
        campana.pdf_url,
        campana.pdf_nombre_archivo || 'Brochure-Campamento.pdf',
        caption
      );
    }

    if (waPdfResult.ok || simulateOnly) {
      pdfSentNow = true;
      await supabase.from('crm_mensajes').insert({
        lead_id: lead.id,
        direccion: 'SALIENTE',
        origen: 'BOT_DEEPSEEK',
        tipo: 'DOCUMENTO_PDF',
        contenido: caption,
        media_url: campana.pdf_url,
        wa_message_id: waPdfResult.waId ?? null
      });
    }
  }

  const nextStage = pdfSentNow && lead.etapa === 'NUEVO' ? 'PDF_ENVIADO' : lead.etapa;
  await supabase
    .from('crm_leads')
    .update({
      pdf_enviado: lead.pdf_enviado || pdfSentNow,
      etapa: nextStage,
      ultimo_mensaje: aiReply,
      ultimo_contacto_en: new Date().toISOString(),
      fecha_actualizacion: new Date().toISOString()
    })
    .eq('id', lead.id);

  return {
    status: simulateOnly ? 'simulated_ok' : 'replied',
    leadId: lead.id,
    reply: aiReply,
    pdfSent: pdfSentNow,
    whatsappDelivered: waTextResult.ok,
    whatsappError: waTextResult.error
  };
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: CORS_HEADERS });
  }

  // 1. Verificación del Webhook de Meta (GET)
  if (req.method === 'GET') {
    const url = new URL(req.url);
    const mode = url.searchParams.get('hub.mode');
    const token = url.searchParams.get('hub.verify_token');
    const challenge = url.searchParams.get('hub.challenge');
    const expectedToken = Deno.env.get('WHATSAPP_VERIFY_TOKEN') || '';

    if (mode === 'subscribe' && expectedToken && token === expectedToken) {
      return new Response(challenge ?? '', { status: 200 });
    }
    return new Response('Forbidden', { status: 403 });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: CORS_HEADERS
    });
  }

  const supabase = getAdminSupabase();

  try {
    const rawBody = await req.text();
    const body = JSON.parse(rawBody);

    // 2A. Acción desde el CRM Admin (Envío manual o simulación de prueba DeepSeek)
    if (body?.action === 'send_manual' || body?.action === 'simulate_incoming') {
      const isAdmin = await verifyAdminCaller(req, supabase);
      if (!isAdmin) {
        return new Response(JSON.stringify({ error: 'No autorizado (se requiere rol ADMIN)' }), {
          status: 401,
          headers: CORS_HEADERS
        });
      }

      if (body.action === 'simulate_incoming') {
        const result = await processIncomingMessage(supabase, {
          phone: String(body.phone || '59170000000'),
          contactName: String(body.contactName || 'Prospecto Prueba'),
          text: String(body.text || 'Hola, quiero información del campamento'),
          simulateOnly: true
        });
        return new Response(JSON.stringify(result), { status: 200, headers: CORS_HEADERS });
      }

      // Envío manual desde la bandeja del CRM
      const { leadId, content, sendPdf } = body as {
        leadId: string;
        content: string;
        sendPdf?: boolean;
      };

      const { data: lead } = await supabase
        .from('crm_leads')
        .select('*, crm_campanas(*)')
        .eq('id', leadId)
        .single();

      if (!lead) {
        return new Response(JSON.stringify({ error: 'Lead no encontrado' }), {
          status: 404,
          headers: CORS_HEADERS
        });
      }

      const waRes = await sendWhatsAppText(lead.telefono_wa, content);
      await supabase.from('crm_mensajes').insert({
        lead_id: lead.id,
        direccion: 'SALIENTE',
        origen: 'HUMANO_ADMIN',
        tipo: 'TEXTO',
        contenido: content,
        wa_message_id: waRes.waId ?? null
      });

      if (sendPdf && lead.crm_campanas?.pdf_url) {
        const pdfRes = await sendWhatsAppPdf(
          lead.telefono_wa,
          lead.crm_campanas.pdf_url,
          lead.crm_campanas.pdf_nombre_archivo || 'Brochure-Campamento.pdf',
          `📄 Brochure oficial — ${lead.crm_campanas.nombre}`
        );
        await supabase.from('crm_mensajes').insert({
          lead_id: lead.id,
          direccion: 'SALIENTE',
          origen: 'HUMANO_ADMIN',
          tipo: 'DOCUMENTO_PDF',
          contenido: `PDF enviado: ${lead.crm_campanas.pdf_nombre_archivo || 'Brochure.pdf'}`,
          media_url: lead.crm_campanas.pdf_url,
          wa_message_id: pdfRes.waId ?? null
        });
      }

      await supabase
        .from('crm_leads')
        .update({
          ultimo_mensaje: content,
          ultimo_contacto_en: new Date().toISOString(),
          pdf_enviado: lead.pdf_enviado || Boolean(sendPdf)
        })
        .eq('id', lead.id);

      return new Response(
        JSON.stringify({ ok: true, whatsappDelivered: waRes.ok, whatsappError: waRes.error }),
        { status: 200, headers: CORS_HEADERS }
      );
    }

    // 2B. Webhook entrante estándar de WhatsApp Cloud API (Meta)
    const appSecret = Deno.env.get('WHATSAPP_APP_SECRET') || '';
    if (appSecret) {
      const signature = req.headers.get('x-hub-signature-256') || '';
      const key = await crypto.subtle.importKey(
        'raw',
        new TextEncoder().encode(appSecret),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
      );
      const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(rawBody));
      const expectedSig =
        'sha256=' +
        Array.from(new Uint8Array(mac))
          .map(b => b.toString(16).padStart(2, '0'))
          .join('');
      if (signature !== expectedSig) {
        return new Response(JSON.stringify({ error: 'Firma Meta inválida' }), {
          status: 401,
          headers: CORS_HEADERS
        });
      }
    }

    const entry = body?.entry?.[0];
    const change = entry?.changes?.[0]?.value;
    const message = change?.messages?.[0];

    if (!message) {
      // Eventos de estado (sent, delivered, read) se acusan con 200 OK
      return new Response(JSON.stringify({ ok: true, ignored: 'status_update' }), {
        status: 200,
        headers: CORS_HEADERS
      });
    }

    const from = String(message.from || '');
    const contactName = String(change?.contacts?.[0]?.profile?.name || 'Prospecto WhatsApp');
    const text =
      message?.text?.body ||
      message?.button?.text ||
      message?.interactive?.button_reply?.title ||
      '[Mensaje multimedia]';

    const result = await processIncomingMessage(supabase, {
      phone: from,
      contactName,
      text,
      waMessageId: message.id,
      simulateOnly: false
    });

    return new Response(JSON.stringify(result), { status: 200, headers: CORS_HEADERS });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Error interno en whatsapp-webhook';
    return new Response(JSON.stringify({ error: msg }), { status: 500, headers: CORS_HEADERS });
  }
});
