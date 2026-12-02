// Supabase Edge Function: verify-qr-payment
// Recibe notificaciones bancarias reenviadas desde Android (MacroDroid / NotificationListener)
// y activa automáticamente el plan del estudiante en SELAH sin necesidad de NIT.
//
// Despliegue:
//   supabase secrets set QR_WEBHOOK_SECRET="tu-clave-secreta-larga"
//   supabase functions deploy verify-qr-payment --no-verify-jwt

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

interface IncomingNotificationPayload {
  title?: string;
  text?: string;
  body?: string;
  package_name?: string;
  received_at?: string;
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-webhook-secret',
  'Content-Type': 'application/json'
};

/**
 * Extrae monto en Bolivianos desde textos típicos de notificaciones bancarias en Bolivia:
 * Ej: "Recibiste Bs. 79.17 de JUAN PEREZ", "Transferencia QR recibida por Bs 79,17", "BOB 35.42"
 */
function extractAmountBob(rawText: string): number | null {
  const normalized = rawText.replace(/\s+/g, ' ').trim();
  const patterns = [
    /(?:Bs\.?|BOB)\s*([0-9]{1,5}(?:[.,][0-9]{1,2})?)/i,
    /([0-9]{1,5}[.,][0-9]{2})\s*(?:Bs\.?|BOB|Bolivianos)/i,
    /monto[:\s]+([0-9]{1,5}[.,][0-9]{2})/i
  ];

  for (const regex of patterns) {
    const match = normalized.match(regex);
    if (match?.[1]) {
      const value = Number(match[1].replace(',', '.'));
      if (Number.isFinite(value) && value > 0) {
        return Math.round(value * 100) / 100;
      }
    }
  }
  return null;
}

function extractReferenceCode(rawText: string): string | null {
  const match = rawText.toUpperCase().match(/SLH-[A-Z0-9]{4,8}/);
  return match ? match[0] : null;
}

function extractPayerName(rawText: string): string | null {
  const match = rawText.match(/(?:de|remitente|enviado por)\s+([A-ZÁÉÍÓÚÑ][A-Za-zÁÉÍÓÚÑáéíóúñ\s]{2,40})/i);
  return match?.[1]?.trim() ?? null;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: CORS_HEADERS });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: CORS_HEADERS
    });
  }

  const expectedSecret = Deno.env.get('QR_WEBHOOK_SECRET') || '';
  const providedSecret = req.headers.get('x-webhook-secret') || '';

  if (!expectedSecret || providedSecret !== expectedSecret) {
    return new Response(JSON.stringify({ error: 'Unauthorized webhook secret' }), {
      status: 401,
      headers: CORS_HEADERS
    });
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const supabase = createClient(supabaseUrl, serviceRoleKey);

  let payload: IncomingNotificationPayload;
  try {
    payload = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON body' }), {
      status: 400,
      headers: CORS_HEADERS
    });
  }

  const title = (payload.title || '').trim();
  const body = (payload.text || payload.body || '').trim();
  const fullText = `${title} ${body}`.trim();
  const packageName = (payload.package_name || 'unknown').trim();

  if (!fullText) {
    return new Response(JSON.stringify({ error: 'Empty notification text' }), {
      status: 400,
      headers: CORS_HEADERS
    });
  }

  const parsedAmount = extractAmountBob(fullText);
  const parsedReference = extractReferenceCode(fullText);
  const payerName = extractPayerName(fullText);

  if (parsedAmount === null && !parsedReference) {
    await supabase.from('bitacora_notificaciones_qr').insert({
      nombre_paquete: packageName,
      titulo: title,
      cuerpo: body,
      estado_coincidencia: 'IGNORADO'
    });
    return new Response(JSON.stringify({ matched: false, reason: 'No amount or reference found' }), {
      status: 200,
      headers: CORS_HEADERS
    });
  }

  // Buscar orden pendiente coincidente por código de referencia o monto exacto (con centavos únicos)
  const nowIso = new Date().toISOString();
  let query = supabase
    .from('ordenes_pago_qr')
    .select('*')
    .in('estado', ['PENDIENTE', 'REVISION_MANUAL'])
    .gt('expira_en', nowIso)
    .order('fecha_creacion', { ascending: false })
    .limit(1);

  if (parsedReference) {
    query = query.eq('codigo_referencia', parsedReference);
  } else if (parsedAmount !== null) {
    query = query.eq('monto_esperado_bob', parsedAmount);
  }

  const { data: orders, error: findError } = await query;

  if (findError || !orders || orders.length === 0) {
    await supabase.from('bitacora_notificaciones_qr').insert({
      nombre_paquete: packageName,
      titulo: title,
      cuerpo: body,
      monto_detectado_bob: parsedAmount,
      referencia_detectada: parsedReference,
      estado_coincidencia: 'SIN_COINCIDENCIA'
    });
    return new Response(
      JSON.stringify({ matched: false, parsedAmount, parsedReference }),
      { status: 200, headers: CORS_HEADERS }
    );
  }

  const matchedOrder = orders[0];

  // Obtener definición del plan para calcular fecha de expiración
  const { data: planRow } = await supabase
    .from('planes_suscripcion')
    .select('*')
    .eq('codigo', matchedOrder.codigo_plan)
    .single();

  let expiresAtIso: string | null = null;
  if (planRow?.fecha_vencimiento_fija) {
    expiresAtIso = planRow.fecha_vencimiento_fija;
  } else if (planRow?.duracion_dias) {
    const d = new Date();
    d.setDate(d.getDate() + Number(planRow.duracion_dias));
    expiresAtIso = d.toISOString();
  }

  // Marcar orden como PAGADO
  await supabase
    .from('ordenes_pago_qr')
    .update({
      estado: 'PAGADO',
      nombre_pagador: payerName,
      paquete_app_banco: packageName,
      texto_notificacion_crudo: fullText,
      verificado_por: 'WEBHOOK_ANDROID',
      verificado_en: nowIso
    })
    .eq('id', matchedOrder.id);

  // Activar plan en la cuenta del usuario
  if (matchedOrder.usuario_id) {
    await supabase
      .from('cuentas_usuario')
      .update({
        codigo_plan: matchedOrder.codigo_plan,
        estado_plan: 'ACTIVA',
        plan_vence_en: expiresAtIso,
        fecha_actualizacion: nowIso
      })
      .eq('id', matchedOrder.usuario_id);
  }

  await supabase.from('bitacora_notificaciones_qr').insert({
    nombre_paquete: packageName,
    titulo: title,
    cuerpo: body,
    monto_detectado_bob: parsedAmount,
    referencia_detectada: parsedReference,
    orden_coincidente_id: matchedOrder.id,
    estado_coincidencia: 'EMPAREDADO'
  });

  return new Response(
    JSON.stringify({
      matched: true,
      orderId: matchedOrder.id,
      referenceCode: matchedOrder.codigo_referencia,
      planActivated: matchedOrder.codigo_plan,
      expiresAt: expiresAtIso
    }),
    { status: 200, headers: CORS_HEADERS }
  );
});
