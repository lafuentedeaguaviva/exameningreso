import { createClient, SupabaseClient } from '@supabase/supabase-js';

const CONFIG_STORAGE_KEY = 'selah_supabase_config';

// Credenciales públicas (publishable) por defecto de proyectoedu.cloud.
// La seguridad de datos se aplica en Supabase mediante Row Level Security (RLS).
const DEFAULT_PUBLIC_SUPABASE_URL = 'https://mlpjcfslcaddwzafvawr.supabase.co';
const DEFAULT_PUBLIC_SUPABASE_PUBLISHABLE_KEY =
  'sb_publishable_KWY2EiBuSQSoUS3DIBSUMQ_2_nZHGFr';

interface SupabaseConfig {
  readonly url: string;
  readonly anonKey: string;
}

/**
 * Wrapper de infraestructura para Supabase.
 * Previene caídas en entornos locales si las credenciales aún no fueron configuradas,
 * permitiendo degradación elegante con datos precargados del catálogo y sincronización dinámica.
 */
class SupabaseServiceWrapper {
  private static instance: SupabaseServiceWrapper;
  private client: SupabaseClient | null = null;
  private isConfigured: boolean = false;
  private currentUrl: string = '';
  private currentKey: string = '';

  private constructor() {
    this.initFromSources();
  }

  private static normalizeProjectUrl(rawUrl: string): string {
    const trimmed = rawUrl.trim();
    if (!trimmed.startsWith('https://')) return trimmed;
    try {
      const parsed = new URL(trimmed);
      return parsed.origin;
    } catch {
      return trimmed.replace(/\/rest\/v1\/?$/i, '').replace(/\/+$/, '');
    }
  }

  private initFromSources(): void {
    let url = SupabaseServiceWrapper.normalizeProjectUrl(import.meta.env.VITE_SUPABASE_URL || '');
    let key = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

    if (!url || !key) {
      if (typeof window !== 'undefined') {
        try {
          const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw) as SupabaseConfig;
            if (parsed.url && parsed.anonKey) {
              url = SupabaseServiceWrapper.normalizeProjectUrl(parsed.url);
              key = parsed.anonKey.trim();
            }
          }
        } catch {
          // ignore
        }
      }
    }

    if (!url || !key) {
      url = DEFAULT_PUBLIC_SUPABASE_URL;
      key = DEFAULT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    }

    if (url && key && url.startsWith('https://') && key.length > 20) {
      try {
        this.client = createClient(url, key);
        this.isConfigured = true;
        this.currentUrl = url;
        this.currentKey = key;
      } catch (e) {
        console.warn('Error inicializando SupabaseClient:', e);
      }
    }
  }

  public static getInstance(): SupabaseServiceWrapper {
    if (!SupabaseServiceWrapper.instance) {
      SupabaseServiceWrapper.instance = new SupabaseServiceWrapper();
    }
    return SupabaseServiceWrapper.instance;
  }

  public getClient(): SupabaseClient | null {
    return this.client;
  }

  public hasActiveConnection(): boolean {
    return this.isConfigured && this.client !== null;
  }

  public getConfig(): { url: string; hasKey: boolean } {
    return {
      url: this.currentUrl,
      hasKey: Boolean(this.currentKey)
    };
  }

  public configure(url: string, anonKey: string): boolean {
    const cleanUrl = SupabaseServiceWrapper.normalizeProjectUrl(url);
    const cleanKey = anonKey.trim();

    if (!cleanUrl.startsWith('https://') || cleanKey.length < 20) {
      return false;
    }

    try {
      this.client = createClient(cleanUrl, cleanKey);
      this.isConfigured = true;
      this.currentUrl = cleanUrl;
      this.currentKey = cleanKey;

      if (typeof window !== 'undefined') {
        localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify({ url: cleanUrl, anonKey: cleanKey }));
      }
      return true;
    } catch {
      return false;
    }
  }

  public disconnect(): void {
    this.client = null;
    this.isConfigured = false;
    this.currentUrl = '';
    this.currentKey = '';
    if (typeof window !== 'undefined') {
      localStorage.removeItem(CONFIG_STORAGE_KEY);
    }
  }
}

export const supabaseWrapper = SupabaseServiceWrapper.getInstance();
