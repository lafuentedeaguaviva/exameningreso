/**
 * Resuelve recetas compactas `svg://...` a gráficos vectoriales SVG en tiempo real
 * en el navegador, evitando guardar SVGs extensos en `public.preguntas_banco_canonico.imagen_url`.
 *
 * Catálogo de 7 recetas (~25-55 bytes en BD):
 *  1. svg://trig-circle?deg=60
 *  2. svg://pitagoras?a=3+cm&b=4+cm&c=c+%3D+%3F
 *  3. svg://triangle-area?b=10+cm&h=6+cm
 *  4. svg://cartesian-line?m=2&b=-2&label=y%3D2x-2
 *  5. svg://cartesian-parabola?a=1&h=1&k=-2&label=V(1,-2)
 *  6. svg://vector-2d?fx=4&fy=3&label=F%3D5+N
 *  7. svg://circle-geometry?r=6+cm&angle=60
 *
 * Retrocompatible: si recibe `https://...`, `/...` o `data:image/...`, lo devuelve sin cambios.
 */

const SUPPORTED_SVG_RECIPE_TYPES = new Set([
  'trig-circle',
  'pitagoras',
  'triangle-area',
  'cartesian-line',
  'cartesian-parabola',
  'vector-2d',
  'circle-geometry'
]);

/**
 * Guía concisa para inyectar en prompts de DeepSeek (Single Source of Truth).
 */
export const SVG_DIAGRAM_RECIPES_PROMPT_GUIDE = `
GRAFICOS VECTORIALES LIVIANOS (campo opcional "imagenUrl"):
Si la pregunta es de Matemática, Trigonometría, Geometría o Física y se entiende mejor con un diagrama, asigna en "imagenUrl" UNA de estas recetas exactas (o deja "" si no necesita gráfico):
- Círculo trigonométrico (30°, 45°, 60° u otro): "svg://trig-circle?deg=60"
- Triángulo rectángulo / Pitágoras: "svg://pitagoras?a=3+cm&b=4+cm&c=c+%3D+%3F"
- Triángulo con base y altura (áreas): "svg://triangle-area?b=10+cm&h=6+cm"
- Recta en plano cartesiano (y = mx + b): "svg://cartesian-line?m=2&b=-2&label=y%3D2x-2"
- Parábola en plano cartesiano (y = a(x-h)^2 + k): "svg://cartesian-parabola?a=1&h=1&k=-2&label=V(1,-2)"
- Vector 2D con componentes Fx, Fy (Física/Vectores): "svg://vector-2d?fx=4&fy=3&label=F%3D5+N"
- Circunferencia con radio y ángulo central: "svg://circle-geometry?r=6+cm&angle=60"
NUNCA inventes otro nombre de receta ni pongas código <svg> crudo. Si no aplica ninguno, devuelve "".`.trim();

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

/**
 * Valida una URL o receta generada por IA para evitar strings rotos o alucinados.
 */
export function sanitizeAiDiagramUrl(raw?: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;

  if (isSvgRecipe(trimmed)) {
    const withoutScheme = trimmed.slice('svg://'.length);
    const [rawType] = withoutScheme.split('?');
    const type = rawType.trim().toLowerCase();
    return SUPPORTED_SVG_RECIPE_TYPES.has(type) ? trimmed : undefined;
  }

  if (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('data:image/')
  ) {
    return trimmed;
  }

  return undefined;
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

function renderCartesianLineSvg(m: number, b: number, label: string): string {
  const slope = Number.isFinite(m) ? m : 1;
  const intercept = Number.isFinite(b) ? b : 0;
  const cx = 140;
  const cy = 105;
  const scale = 16; // 1 unidad = 16 px (rango aprox -6 a +6)

  const x1 = -6;
  const y1 = slope * x1 + intercept;
  const x2 = 6;
  const y2 = slope * x2 + intercept;

  const toSx = (x: number) => cx + x * scale;
  const toSy = (y: number) => cy - y * scale;

  const safeLabel = escapeXml(label || `y = ${slope}x ${intercept >= 0 ? '+' : '-'} ${Math.abs(intercept)}`);
  const yIntSy = toSy(Math.max(-5, Math.min(5, intercept)));

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 210" width="280" height="210">
    <defs><clipPath id="plotClip"><rect x="24" y="18" width="232" height="174" rx="8"/></clipPath></defs>
    <rect width="280" height="210" rx="14" fill="#ffffff"/>
    <g stroke="#e2e8f0" stroke-width="1">
      <line x1="24" y1="${cy - 48}" x2="256" y2="${cy - 48}"/>
      <line x1="24" y1="${cy + 48}" x2="256" y2="${cy + 48}"/>
      <line x1="${cx - 48}" y1="18" x2="${cx - 48}" y2="192"/>
      <line x1="${cx + 48}" y1="18" x2="${cx + 48}" y2="192"/>
    </g>
    <line x1="24" y1="${cy}" x2="256" y2="${cy}" stroke="#64748b" stroke-width="1.6"/>
    <line x1="${cx}" y1="18" x2="${cx}" y2="192" stroke="#64748b" stroke-width="1.6"/>
    <line clip-path="url(#plotClip)" x1="${toSx(x1).toFixed(1)}" y1="${toSy(y1).toFixed(1)}" x2="${toSx(x2).toFixed(1)}" y2="${toSy(y2).toFixed(1)}" stroke="#0284c7" stroke-width="2.6"/>
    <circle cx="${cx}" cy="${yIntSy.toFixed(1)}" r="4" fill="#059669"/>
    <text x="246" y="${cy - 5}" font-family="sans-serif" font-size="11" font-weight="700" fill="#475569">x</text>
    <text x="${cx + 6}" y="28" font-family="sans-serif" font-size="11" font-weight="700" fill="#475569">y</text>
    <text x="${cx + 8}" y="${(yIntSy + 4).toFixed(1)}" font-family="sans-serif" font-size="10" font-weight="700" fill="#059669">(0, ${escapeXml(String(intercept))})</text>
    <rect x="14" y="176" width="135" height="22" rx="6" fill="#f0f9ff" stroke="#bae6fd"/>
    <text x="22" y="191" font-family="sans-serif" font-size="11" font-weight="800" fill="#0369a1">${safeLabel}</text>
  </svg>`;

  return encodeSvgDataUri(svg);
}

function renderCartesianParabolaSvg(a: number, h: number, k: number, label: string): string {
  const coeff = Number.isFinite(a) && a !== 0 ? a : 1;
  const vx = Number.isFinite(h) ? h : 0;
  const vy = Number.isFinite(k) ? k : 0;
  const cx = 140;
  const cy = 105;
  const scale = 16;

  const toSx = (x: number) => cx + x * scale;
  const toSy = (y: number) => cy - y * scale;

  const points: string[] = [];
  for (let x = -6; x <= 6; x += 0.25) {
    const y = coeff * (x - vx) * (x - vx) + vy;
    points.push(`${toSx(x).toFixed(1)},${toSy(y).toFixed(1)}`);
  }

  const svx = toSx(Math.max(-5, Math.min(5, vx)));
  const svy = toSy(Math.max(-5, Math.min(5, vy)));
  const safeLabel = escapeXml(label || `V(${vx}, ${vy})`);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 210" width="280" height="210">
    <defs><clipPath id="paraClip"><rect x="24" y="18" width="232" height="174" rx="8"/></clipPath></defs>
    <rect width="280" height="210" rx="14" fill="#ffffff"/>
    <line x1="24" y1="${cy}" x2="256" y2="${cy}" stroke="#64748b" stroke-width="1.6"/>
    <line x1="${cx}" y1="18" x2="${cx}" y2="192" stroke="#64748b" stroke-width="1.6"/>
    <polyline clip-path="url(#paraClip)" fill="none" stroke="#7c3aed" stroke-width="2.6" points="${points.join(' ')}"/>
    <circle cx="${svx.toFixed(1)}" cy="${svy.toFixed(1)}" r="4.5" fill="#059669"/>
    <text x="${(svx + 7).toFixed(1)}" y="${(svy - 6).toFixed(1)}" font-family="sans-serif" font-size="11" font-weight="800" fill="#059669">${safeLabel}</text>
    <text x="246" y="${cy - 5}" font-family="sans-serif" font-size="11" font-weight="700" fill="#475569">x</text>
    <text x="${cx + 6}" y="28" font-family="sans-serif" font-size="11" font-weight="700" fill="#475569">y</text>
  </svg>`;

  return encodeSvgDataUri(svg);
}

function renderVector2DSvg(fx: number, fy: number, label: string): string {
  const vx = Number.isFinite(fx) ? fx : 4;
  const vy = Number.isFinite(fy) ? fy : 3;
  const mag = Math.hypot(vx, vy) || 1;
  const ox = 75;
  const oy = 148;
  const maxLen = 115;
  const ex = ox + (vx / mag) * maxLen;
  const ey = oy - (vy / mag) * maxLen;
  const safeLabel = escapeXml(label || `|v| = ${mag.toFixed(1)}`);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 195" width="280" height="195">
    <defs>
      <marker id="vecArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7"/>
      </marker>
    </defs>
    <rect width="280" height="195" rx="14" fill="#ffffff"/>
    <line x1="28" y1="${oy}" x2="255" y2="${oy}" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="${ox}" y1="20" x2="${ox}" y2="178" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="${ex.toFixed(1)}" y1="${ey.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${oy}" stroke="#10b981" stroke-width="2" stroke-dasharray="4 3"/>
    <line x1="${ox}" y1="${oy}" x2="${ex.toFixed(1)}" y2="${oy}" stroke="#6366f1" stroke-width="2.2"/>
    <line x1="${ox}" y1="${oy}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="#0284c7" stroke-width="3" marker-end="url(#vecArrow)"/>
    <text x="${((ox + ex) / 2).toFixed(1)}" y="${oy + 16}" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#4f46e5">x = ${escapeXml(String(vx))}</text>
    <text x="${(ex + 8).toFixed(1)}" y="${((oy + ey) / 2 + 4).toFixed(1)}" font-family="sans-serif" font-size="11" font-weight="800" fill="#059669">y = ${escapeXml(String(vy))}</text>
    <text x="${((ox + ex) / 2 - 14).toFixed(1)}" y="${((oy + ey) / 2 - 10).toFixed(1)}" font-family="sans-serif" font-size="12" font-weight="800" fill="#0369a1">${safeLabel}</text>
  </svg>`;

  return encodeSvgDataUri(svg);
}

function renderCircleGeometrySvg(radiusLabel: string, angleDeg: number): string {
  const deg = Number.isFinite(angleDeg) ? Math.max(15, Math.min(170, angleDeg)) : 60;
  const rad = (deg * Math.PI) / 180;
  const cx = 140;
  const cy = 102;
  const r = 68;
  const x2 = cx + r * Math.cos(rad);
  const y2 = cy - r * Math.sin(rad);
  const safeR = escapeXml(radiusLabel || 'r');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 200" width="280" height="200">
    <rect width="280" height="200" rx="14" fill="#ffffff"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#f0f9ff" stroke="#0284c7" stroke-width="2.5"/>
    <path d="M ${cx} ${cy} L ${cx + r} ${cy} A ${r} ${r} 0 0 0 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="#10b981" fill-opacity="0.22" stroke="#059669" stroke-width="2"/>
    <circle cx="${cx}" cy="${cy}" r="3.5" fill="#0f172a"/>
    <text x="${cx + 28}" y="${cy + 16}" font-family="sans-serif" font-size="12" font-weight="800" fill="#0369a1">r = ${safeR}</text>
    <text x="${cx + 16}" y="${cy - 10}" font-family="sans-serif" font-size="12" font-weight="800" fill="#059669">${escapeXml(String(deg))}°</text>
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
    return renderTrigUnitCircleSvg(Number(params.get('deg') || '45'));
  }
  if (type === 'pitagoras') {
    return renderPythagorasTriangleSvg(
      params.get('a') || 'a',
      params.get('b') || 'b',
      params.get('c') || 'c = ?'
    );
  }
  if (type === 'triangle-area') {
    return renderTriangleAreaSvg(params.get('b') || 'b', params.get('h') || 'h');
  }
  if (type === 'cartesian-line') {
    return renderCartesianLineSvg(
      Number(params.get('m') || '1'),
      Number(params.get('b') || '0'),
      params.get('label') || ''
    );
  }
  if (type === 'cartesian-parabola') {
    return renderCartesianParabolaSvg(
      Number(params.get('a') || '1'),
      Number(params.get('h') || '0'),
      Number(params.get('k') || '0'),
      params.get('label') || ''
    );
  }
  if (type === 'vector-2d') {
    return renderVector2DSvg(
      Number(params.get('fx') || '4'),
      Number(params.get('fy') || '3'),
      params.get('label') || ''
    );
  }
  if (type === 'circle-geometry') {
    return renderCircleGeometrySvg(
      params.get('r') || 'r',
      Number(params.get('angle') || '60')
    );
  }

  return null;
}
