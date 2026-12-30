import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Content-Type': 'application/json'
};

interface DeepSeekProxyRequest {
  readonly model?: string;
  readonly messages?: ReadonlyArray<{ readonly role: string; readonly content: string }>;
  readonly temperature?: number;
  readonly max_tokens?: number;
  readonly response_format?: { readonly type: string };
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

  const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
  const deepseekApiKey = Deno.env.get('DEEPSEEK_API_KEY') ?? '';

  if (!supabaseUrl || !serviceRoleKey) {
    return new Response(JSON.stringify({ error: 'Supabase no configurado en Edge Function' }), {
      status: 500,
      headers: CORS_HEADERS
    });
  }

  if (!deepseekApiKey) {
    return new Response(
      JSON.stringify({ error: 'DEEPSEEK_API_KEY no configurada en secretos de Supabase' }),
      { status: 500, headers: CORS_HEADERS }
    );
  }

  const authHeader = req.headers.get('authorization') ?? '';
  const jwt = authHeader.replace(/^Bearer\s+/i, '').trim();
  if (!jwt) {
    return new Response(JSON.stringify({ error: 'Token de sesión requerido' }), {
      status: 401,
      headers: CORS_HEADERS
    });
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey);
  const { data: userData, error: userErr } = await supabase.auth.getUser(jwt);
  if (userErr || !userData?.user) {
    return new Response(JSON.stringify({ error: 'Sesión inválida o expirada' }), {
      status: 401,
      headers: CORS_HEADERS
    });
  }

  const { data: account } = await supabase
    .from('cuentas_usuario')
    .select('rol')
    .eq('id', userData.user.id)
    .maybeSingle();

  if (account?.rol !== 'ADMIN') {
    return new Response(JSON.stringify({ error: 'Acceso denegado: se requiere rol ADMIN' }), {
      status: 403,
      headers: CORS_HEADERS
    });
  }

  try {
    const payload = (await req.json()) as DeepSeekProxyRequest;
    if (!Array.isArray(payload?.messages) || payload.messages.length === 0) {
      return new Response(JSON.stringify({ error: 'messages es requerido' }), {
        status: 400,
        headers: CORS_HEADERS
      });
    }

    const upstream = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${deepseekApiKey}`
      },
      body: JSON.stringify({
        model: payload.model === 'deepseek-reasoner' ? 'deepseek-reasoner' : 'deepseek-chat',
        messages: payload.messages,
        temperature: payload.temperature ?? 0.3,
        max_tokens: payload.max_tokens ?? 2000,
        ...(payload.response_format ? { response_format: payload.response_format } : {})
      })
    });

    const text = await upstream.text();
    return new Response(text, {
      status: upstream.status,
      headers: CORS_HEADERS
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Error interno en deepseek-proxy';
    return new Response(JSON.stringify({ error: msg }), {
      status: 500,
      headers: CORS_HEADERS
    });
  }
});
