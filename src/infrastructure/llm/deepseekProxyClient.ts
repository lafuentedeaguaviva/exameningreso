import { supabaseWrapper } from '../supabase/supabaseClient';

export interface DeepSeekClientConfig {
  readonly apiKey: string;
  readonly model: 'deepseek-chat' | 'deepseek-reasoner';
  readonly baseUrl: string;
}

export interface DeepSeekChatPayload {
  readonly model: string;
  readonly messages: ReadonlyArray<{ readonly role: string; readonly content: string }>;
  readonly temperature?: number;
  readonly max_tokens?: number;
  readonly response_format?: { readonly type: string };
}

/**
 * Wrapper de infraestructura para llamadas a DeepSeek.
 * Prioriza el proxy seguro en Supabase Edge Function (`deepseek-proxy`) cuando no
 * hay una API key manual de sesión, evitando exponer secretos en el bundle cliente.
 */
export async function callDeepSeekChatCompletion(
  config: DeepSeekClientConfig,
  payload: DeepSeekChatPayload
): Promise<Response> {
  const manualKey = config.apiKey.trim();

  if (!manualKey) {
    const client = supabaseWrapper.getClient();
    if (!client) {
      throw new Error(
        'Configura una API Key de DeepSeek en tu sesión o conecta Supabase para usar el proxy seguro.'
      );
    }

    const { data: sessionData } = await client.auth.getSession();
    const accessToken = sessionData?.session?.access_token;
    if (!accessToken) {
      throw new Error('Debes iniciar sesión como ADMIN para usar el proxy de DeepSeek.');
    }

    const { data, error } = await client.functions.invoke('deepseek-proxy', {
      body: payload
    });

    if (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const endpoint = `${config.baseUrl.replace(/\/+$/, '')}/chat/completions`;
  return fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${manualKey}`
    },
    body: JSON.stringify(payload)
  });
}
