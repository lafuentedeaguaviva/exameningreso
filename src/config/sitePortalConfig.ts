import { AppModuleId } from '../types/auth';
import { PlanCategory } from '../domain/services/planCatalogService';

export type PortalMode = 'CAMPAMENTOS' | 'INGRESO' | 'UNIFIED';

export interface SitePortalConfig {
  readonly mode: PortalMode;
  readonly isDedicatedPortal: boolean;
  readonly defaultTrack: PlanCategory;
  readonly defaultModule: AppModuleId;
  readonly brandLabel: string;
  readonly portalBadge: string | null;
  readonly footerDescription: string;
}

const PORTAL_HOST_ALIASES: ReadonlyArray<{
  readonly mode: Exclude<PortalMode, 'UNIFIED'>;
  readonly prefixes: ReadonlyArray<string>;
}> = [
  {
    mode: 'CAMPAMENTOS',
    prefixes: ['campamentos.', 'campamento.', 'campamentos-', 'colegio.']
  },
  {
    mode: 'INGRESO',
    prefixes: ['esfm.', 'ingreso.', 'normales.', 'simulacro.', 'esfm-', 'ingreso-']
  }
];

function normalizePortalToken(raw: string | null | undefined): PortalMode | null {
  if (!raw) return null;
  const token = raw.trim().toUpperCase();
  if (token === 'CAMPAMENTOS' || token === 'CAMPAMENTO' || token === 'COLEGIO') {
    return 'CAMPAMENTOS';
  }
  if (token === 'INGRESO' || token === 'INGRESO_UNIVERSITARIO' || token === 'ESFM' || token === 'NORMALES') {
    return 'INGRESO';
  }
  if (token === 'UNIFIED' || token === 'UNIFICADO' || token === 'ALL') {
    return 'UNIFIED';
  }
  return null;
}

/**
 * Resuelve el modo de portal según query param (?portal=...), variable de entorno o hostname.
 */
export function resolvePortalMode(
  hostname: string = typeof window !== 'undefined' ? window.location.hostname : '',
  search: string = typeof window !== 'undefined' ? window.location.search : '',
  envMode: string | undefined = import.meta.env?.VITE_PORTAL_MODE
): PortalMode {
  if (search) {
    try {
      const params = new URLSearchParams(search);
      const fromQuery = normalizePortalToken(params.get('portal'));
      if (fromQuery) return fromQuery;
    } catch {
      // Ignora query strings malformadas
    }
  }

  const fromEnv = normalizePortalToken(envMode);
  if (fromEnv) return fromEnv;

  const host = hostname.trim().toLowerCase();
  for (const entry of PORTAL_HOST_ALIASES) {
    if (entry.prefixes.some(prefix => host.startsWith(prefix))) {
      return entry.mode;
    }
  }

  return 'UNIFIED';
}

const PORTAL_CONFIGS: Readonly<Record<PortalMode, SitePortalConfig>> = {
  CAMPAMENTOS: {
    mode: 'CAMPAMENTOS',
    isDedicatedPortal: true,
    defaultTrack: 'CAMPAMENTOS',
    defaultModule: 'CAMPAMENTOS',
    brandLabel: 'proyectoedu.cloud',
    portalBadge: 'Campamentos',
    footerDescription: 'proyectoedu.cloud · Campamentos Escolares (7 Escuelas)'
  },
  INGRESO: {
    mode: 'INGRESO',
    isDedicatedPortal: true,
    defaultTrack: 'INGRESO',
    defaultModule: 'INGRESO_UNIVERSITARIO',
    brandLabel: 'proyectoedu.cloud',
    portalBadge: 'ESFM',
    footerDescription: 'proyectoedu.cloud · Preparación Examen de Ingreso ESFM'
  },
  UNIFIED: {
    mode: 'UNIFIED',
    isDedicatedPortal: false,
    defaultTrack: 'CAMPAMENTOS',
    defaultModule: 'INGRESO_UNIVERSITARIO',
    brandLabel: 'proyectoedu.cloud',
    portalBadge: null,
    footerDescription: 'proyectoedu.cloud · ESFM Normales y Campamentos Escolares'
  }
};

export function getSitePortalConfig(): SitePortalConfig {
  return PORTAL_CONFIGS[resolvePortalMode()];
}

/**
 * Construye la URL para navegar al otro portal (útil en localhost o en subdominios reales).
 */
export function getCrossPortalUrl(target: Exclude<PortalMode, 'UNIFIED'>): string {
  if (typeof window === 'undefined') {
    return target === 'CAMPAMENTOS'
      ? 'https://campamentos.proyectoedu.cloud'
      : 'https://ingreso.proyectoedu.cloud';
  }

  const { hostname, protocol, port, pathname } = window.location;
  const isLocal =
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    /^\d+\.\d+\.\d+\.\d+$/.test(hostname);

  if (isLocal) {
    const portSuffix = port ? `:${port}` : '';
    const query = target === 'CAMPAMENTOS' ? '?portal=campamentos' : '?portal=ingreso';
    return `${protocol}//${hostname}${portSuffix}${pathname}${query}`;
  }

  const rootDomain = hostname
    .replace(/^(www|campamentos|campamento|esfm|ingreso|normales)\./i, '');
  const sub = target === 'CAMPAMENTOS' ? 'campamentos' : 'ingreso';
  return `${protocol}//${sub}.${rootDomain}`;
}
