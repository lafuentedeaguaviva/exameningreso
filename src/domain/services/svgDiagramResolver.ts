/**
 * Resuelve recetas compactas `svg://...` a gráficos vectoriales SVG en tiempo real
 * en el navegador, evitando guardar SVGs extensos en `public.preguntas_banco_canonico.imagen_url`.
 *
 * Ejemplos de recetas (~25-45 bytes en base de datos):
 *  - svg://trig-circle?deg=60
 *  - svg://pitagoras?a=3+cm&b=4+cm&c=c+%3D+%3F
 *  - svg://triangle-area?b=10+cm&h=6+cm
 *
 * Retrocompatible: si recibe `https://...`, `/...` o `data:image/...`, lo devuelve sin cambios.
 */

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function encodeSvgDataUri(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;
}

export function isSvgRecipe(value?: string | null): boolean {
  return typeof value === 'string' && value.trim().toLowerCase().startsWith('svg://');
}

export function buildTrigUnitCircleRecipe(angleDeg: 30 | 45 | 60): string {
  return `svg://trig-circle?deg=${angleDeg}`;
}

export function buildPythagorasRecipe(catA: string, catB: string, hypC: string): string {
  const params = new URLSearchParams({ a: catA, b: catB, c: hypC });
  return `svg://pitagoras?${params.toString()}`;
}

export function buildTriangleAreaRecipe(baseLabel: string, heightLabel: string): string {
  const params = new URLSearchParams({ b: baseLabel, h: heightLabel });
  return `svg://triangle-area?${params.toString()}`;
}

function renderTrigUnitCircleSvg(angleDeg: number): string {
  const clamped = Number.isFinite(angleDeg) ? Math.max(5, Math.min(85, angleDeg)) : 45;
  const rad = (clamped * Math.PI) / 180;
  const cx = 130;
  const cy = 110;
  const r = 74;
  const px = cx + r * Math.cos(rad);
  const py = cy - r * Math.sin(rad);

  const exactMap: Record<number, { readonly cos: string; readonly sin: string }> = {
    30: { cos: '√3/2', sin: '1/2' },
    45: { cos: '√2/2', sin: '√2/2' },
    60: { cos: '1/2', sin: '√3/2' }
  };

  const coords = exactMap[clamped] || {
    cos: Math.cos(rad).toFixed(2),
    sin: Math.sin(rad).toFixed(2)
  };

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 210" width="280" height="210">
    <rect width="280" height="210" rx="14" fill="#ffffff"/>
    <line x1="25" y1="${cy}" x2="245" y2="${cy}" stroke="#cbd5e1" stroke-width="1.5"/>
    <line x1="${cx}" y1="18" x2="${cx}" y2="195" stroke="#cbd5e1" stroke-width="1.5"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-dasharray="4 3"/>
    <polygon points="${cx},${cy} ${px.toFixed(1)},${cy} ${px.toFixed(1)},${py.toFixed(1)}" fill="#06b6d4" fill-opacity="0.14"/>
    <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#0284c7" stroke-width="2.5"/>
    <line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${px.toFixed(1)}" y2="${cy}" stroke="#10b981" stroke-width="2.5"/>
    <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${cy}" stroke="#6366f1" stroke-width="2.5"/>
    <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.5" fill="#0f172a"/>
    <text x="${cx + 18}" y="${cy - 8}" font-family="sans-serif" font-size="12" font-weight="700" fill="#0369a1">${escapeXml(String(clamped))}°</text>
    <text x="${((cx + px) / 2).toFixed(1)}" y="${cy + 16}" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#4f46e5">cos = ${escapeXml(coords.cos)}</text>
    <text x="${(px + 8).toFixed(1)}" y="${((cy + py) / 2 + 4).toFixed(1)}" font-family="sans-serif" font-size="11" font-weight="700" fill="#059669">sen = ${escapeXml(coords.sin)}</text>
    <text x="248" y="${cy + 4}" font-family="sans-serif" font-size="11" font-weight="700" fill="#64748b">x</text>
    <text x="${cx + 5}" y="22" font-family="sans-serif" font-size="11" font-weight="700" fill="#64748b">y</text>
    <text x="14" y="198" font-family="sans-serif" font-size="10" fill="#64748b">Círculo Trigonométrico (r = 1)</text>
  </svg>`;

  return encodeSvgDataUri(svg);
}

function renderPythagorasTriangleSvg(catA: string, catB: string, hypC: string): string {
  const safeA = escapeXml(catA || 'a');
  const safeB = escapeXml(catB || 'b');
  const safeC = escapeXml(hypC || 'c = ?');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 190" width="280" height="190">
    <rect width="280" height="190" rx="14" fill="#ffffff"/>
    <polygon points="55,150 225,150 55,40" fill="#06b6d4" fill-opacity="0.12" stroke="#0284c7" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="55" y="134" width="16" height="16" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <text x="44" y="98" text-anchor="end" font-family="sans-serif" font-size="13" font-weight="800" fill="#0f172a">${safeA}</text>
    <text x="140" y="170" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="800" fill="#0f172a">${safeB}</text>
    <text x="155" y="84" font-family="sans-serif" font-size="13" font-weight="800" fill="#059669">${safeC}</text>
    <text x="76" y="145" font-family="sans-serif" font-size="10" font-weight="700" fill="#475569">90°</text>
  </svg>`;

  return encodeSvgDataUri(svg);
}

function renderTriangleAreaSvg(baseLabel: string, heightLabel: string): string {
  const safeBase = escapeXml(baseLabel || 'b');
  const safeHeight = escapeXml(heightLabel || 'h');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 190" width="280" height="190">
    <rect width="280" height="190" rx="14" fill="#ffffff"/>
    <polygon points="45,150 235,150 155,38" fill="#10b981" fill-opacity="0.14" stroke="#059669" stroke-width="2.5" stroke-linejoin="round"/>
    <line x1="155" y1="38" x2="155" y2="150" stroke="#0284c7" stroke-width="2" stroke-dasharray="5 4"/>
    <rect x="155" y="137" width="13" height="13" fill="none" stroke="#0284c7" stroke-width="1.5"/>
    <text x="140" y="172" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="800" fill="#0f172a">b = ${safeBase}</text>
    <text x="163" y="100" font-family="sans-serif" font-size="13" font-weight="800" fill="#0369a1">h = ${safeHeight}</text>
  </svg>`;

  return encodeSvgDataUri(svg);
}

/**
 * Convierte una receta `svg://...` en un data URI SVG listo para `<img src="..." />`,
 * o devuelve sin modificar cualquier URL normal (`https://`, `data:image/`, `/...`).
 */
export function resolveDiagramImageSrc(rawUrlOrRecipe?: string | null): string | null {
  if (!rawUrlOrRecipe) return null;
  const trimmed = rawUrlOrRecipe.trim();
  if (!trimmed) return null;

  if (!isSvgRecipe(trimmed)) {
    return trimmed;
  }

  const withoutScheme = trimmed.slice('svg://'.length);
  const [rawType, rawQuery = ''] = withoutScheme.split('?');
  const type = rawType.trim().toLowerCase();
  const params = new URLSearchParams(rawQuery);

  if (type === 'trig-circle') {
    const deg = Number(params.get('deg') || '45');
    return renderTrigUnitCircleSvg(deg);
  }

  if (type === 'pitagoras') {
    return renderPythagorasTriangleSvg(
      params.get('a') || 'a',
      params.get('b') || 'b',
      params.get('c') || 'c = ?'
    );
  }

  if (type === 'triangle-area') {
    return renderTriangleAreaSvg(
      params.get('b') || 'b',
      params.get('h') || 'h'
    );
  }

  return null;
}
