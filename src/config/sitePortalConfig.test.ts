import { describe, expect, it } from 'vitest';
import { resolvePortalMode } from './sitePortalConfig';

describe('sitePortalConfig.resolvePortalMode', () => {
  it('prioritizes query param over hostname and env', () => {
    expect(resolvePortalMode('esfm.proyectoedu.cloud', '?portal=campamentos', 'INGRESO')).toBe(
      'CAMPAMENTOS'
    );
    expect(resolvePortalMode('campamentos.proyectoedu.cloud', '?portal=ingreso', 'CAMPAMENTOS')).toBe(
      'INGRESO'
    );
    expect(resolvePortalMode('campamentos.proyectoedu.cloud', '?portal=unified', 'CAMPAMENTOS')).toBe(
      'UNIFIED'
    );
  });

  it('uses envMode when query param is absent', () => {
    expect(resolvePortalMode('localhost', '', 'CAMPAMENTOS')).toBe('CAMPAMENTOS');
    expect(resolvePortalMode('localhost', '', 'INGRESO')).toBe('INGRESO');
  });

  it('detects subdomains from hostname', () => {
    expect(resolvePortalMode('campamentos.proyectoedu.cloud', '', undefined)).toBe('CAMPAMENTOS');
    expect(resolvePortalMode('esfm.proyectoedu.cloud', '', undefined)).toBe('INGRESO');
    expect(resolvePortalMode('ingreso.proyectoedu.cloud', '', undefined)).toBe('INGRESO');
    expect(resolvePortalMode('proyectoedu.cloud', '', undefined)).toBe('UNIFIED');
    expect(resolvePortalMode('www.proyectoedu.cloud', '', undefined)).toBe('UNIFIED');
    expect(resolvePortalMode('localhost', '', undefined)).toBe('UNIFIED');
  });
});
