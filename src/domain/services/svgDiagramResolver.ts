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

import { getParashaById } from '../../data/parashaCycleData';

const SUPPORTED_SVG_RECIPE_TYPES = new Set([
  'trig-circle',
  'pitagoras',
  'triangle-area',
  'cartesian-line',
  'cartesian-parabola',
  'vector-2d',
  'circle-geometry',
  'element-card',
  'bohr-atom',
  'inclined-plane',
  'ohm-circuit',
  'projectile-motion',
  'chem-reaction',
  'logic-domino',
  'logic-clock-rot',
  'punnett-square',
  'dna-transcription',
  'bio-cell',
  'bio-division',
  'bio-heart',
  'bio-energy',
  'bio-skull',
  'bio-spine',
  'bio-long-bone',
  'bio-neuron',
  'bio-nephron',
  'bio-respiratory',
  'bio-digestive',
  'decimal-grid',
  'metric-stairs',
  'rule-of-three',
  'column-math',
  'number-line',
  'equation-balance',
  'fraction-bar',
  'solid-3d',
  'bar-chart',
  'physics-forces-1d',
  'physics-motion',
  'physics-free-body',
  'physics-energy',
  'physics-fluid',
  'physics-thermal',
  'physics-circuits',
  'physics-optic-wave',
  'visual-card'
]);

/**
 * Guía concisa para inyectar en prompts de DeepSeek (Single Source of Truth).
 */
export const SVG_DIAGRAM_RECIPES_PROMPT_GUIDE = `
GRAFICOS VECTORIALES LIVIANOS (campo opcional "imagenUrl"):
Si la pregunta es de Matemática, Trigonometría, Geometría, Física o Química y se entiende mejor con un diagrama, asigna en "imagenUrl" UNA de estas recetas exactas (o deja "" si no necesita gráfico):
- Círculo trigonométrico (30°, 45°, 60° u otro): "svg://trig-circle?deg=60"
- Triángulo rectángulo / Pitágoras: "svg://pitagoras?a=3+cm&b=4+cm&c=c+%3D+%3F"
- Triángulo con base y altura (áreas): "svg://triangle-area?b=10+cm&h=6+cm"
- Recta en plano cartesiano (y = mx + b): "svg://cartesian-line?m=2&b=-2&label=y%3D2x-2"
- Parábola en plano cartesiano (y = a(x-h)^2 + k): "svg://cartesian-parabola?a=1&h=1&k=-2&label=V(1,-2)"
- Vector 2D con componentes Fx, Fy (Física/Vectores): "svg://vector-2d?fx=4&fy=3&label=F%3D5+N"
- Circunferencia con radio y ángulo central: "svg://circle-geometry?r=6+cm&angle=60"
- Plano inclinado con bloque y ángulo (Física/Dinámica): "svg://inclined-plane?angle=30&mass=5+kg&f=F"
- Circuito eléctrico simple Ley de Ohm (Física/Electricidad): "svg://ohm-circuit?v=12+V&r=4+%CE%A9&i=I+%3D+%3F"
- Movimiento parabólico / Proyectil (Física/Cinemática): "svg://projectile-motion?v0=20+m%2Fs&angle=45&h=h_max"
- Ficha de elemento químico (Química): "svg://element-card?sym=Fe&z=26&mass=56&name=Hierro&val=%2B2%2C%2B3"
- Modelo atómico de Bohr (Química): "svg://bohr-atom?sym=C&z=6&shells=2,4"
- Esquema visual de reacción química (Química): "svg://chem-reaction?reactants=2H2+%2B+O2&products=2H2O&label=S%C3%ADntesis"
- Secuencia de fichas de dominó (Razonamiento Lógico): "svg://logic-domino?seq=1-6,2-5,3-4"
- Secuencia de rotación de flecha en cuadrantes (Razonamiento Lógico): "svg://logic-clock-rot?angles=0,90,180"
- Cuadro de Punnett 2x2 de Genética (Biología): "svg://punnett-square?p1=A,a&p2=A,a"
- Transcripción de cadena de ADN a ARNm (Biología): "svg://dna-transcription?dna=TACGGA&rna=%3F%3F%3F%3F%3F%3F"
- Célula eucariota destacando organelo (Biología): "svg://bio-cell?highlight=mitocondria&label=C%C3%A9lula+Eucariota"
- División celular Mitosis o Meiosis (Biología): "svg://bio-division?mode=meiosis&n2=46"
- Corazón / Circulación sistémica y pulmonar (Anatomía): "svg://bio-heart?highlight=aorta"
- Bioenergética Cloroplasto vs Mitocondria (Biología): "svg://bio-energy?mode=fotosintesis"
- Cráneo humano / Osteología craneal (Anatomía/Medicina, usa &blind=1 para ocultar el nombre): "svg://bio-skull?highlight=esfenoides&blind=1"
- Columna vertebral / Regiones vertebrales (Anatomía/Medicina, &blind=1 oculta nombres): "svg://bio-spine?highlight=toracicas&blind=1"
- Anatomía de hueso largo (Anatomía/Medicina, &blind=1 oculta nombres): "svg://bio-long-bone?highlight=epifisis&blind=1"
- Neurona y sinapsis (Sistema Nervioso / Medicina): "svg://bio-neuron?highlight=mielina&blind=1"
- Nefrona renal (Sistema Urinario / Medicina): "svg://bio-nephron?highlight=glomerulo&blind=1"
- Sistema respiratorio / Alvéolo (Medicina): "svg://bio-respiratory?highlight=alveolo&blind=1"
- Sistema digestivo y enzimas (Medicina): "svg://bio-digestive?highlight=estomago&blind=1"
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

export function buildCartesianParabolaRecipe(
  a: number,
  h: number,
  k: number,
  label: string
): string {
  const params = new URLSearchParams({
    a: String(a),
    h: String(h),
    k: String(k),
    label
  });
  return `svg://cartesian-parabola?${params.toString()}`;
}

export function buildVector2DRecipe(
  fx: number,
  fy: number,
  label: string
): string {
  const params = new URLSearchParams({
    fx: String(fx),
    fy: String(fy),
    label
  });
  return `svg://vector-2d?${params.toString()}`;
}

export function buildElementCardRecipe(
  symbol: string,
  atomicNumber: number,
  atomicMass: number | string,
  name: string,
  valences?: string
): string {
  const params = new URLSearchParams({
    sym: symbol,
    z: String(atomicNumber),
    mass: String(atomicMass),
    name,
    ...(valences ? { val: valences } : {})
  });
  return `svg://element-card?${params.toString()}`;
}

export function buildBohrAtomRecipe(
  symbol: string,
  atomicNumber: number,
  shells: ReadonlyArray<number>
): string {
  const params = new URLSearchParams({
    sym: symbol,
    z: String(atomicNumber),
    shells: shells.join(',')
  });
  return `svg://bohr-atom?${params.toString()}`;
}

export function buildLogicDominoRecipe(
  pairs: ReadonlyArray<readonly [number, number]>
): string {
  const seq = pairs.map(([t, b]) => `${t}-${b}`).join(',');
  return `svg://logic-domino?seq=${encodeURIComponent(seq)}`;
}

export function buildLogicClockRotRecipe(anglesDeg: ReadonlyArray<number>): string {
  return `svg://logic-clock-rot?angles=${encodeURIComponent(anglesDeg.join(','))}`;
}

export function buildPunnettSquareRecipe(
  parent1Alleles: readonly [string, string],
  parent2Alleles: readonly [string, string]
): string {
  const params = new URLSearchParams({
    p1: parent1Alleles.join(','),
    p2: parent2Alleles.join(',')
  });
  return `svg://punnett-square?${params.toString()}`;
}

export function buildDnaTranscriptionRecipe(dnaStrand: string, rnaDisplay: string = '?'): string {
  const params = new URLSearchParams({
    dna: dnaStrand,
    rna: rnaDisplay
  });
  return `svg://dna-transcription?${params.toString()}`;
}

export function buildBioCellRecipe(
  highlight: 'mitocondria' | 'ribosoma' | 'lisosoma' | 'nucleo' | 'general' = 'general',
  label: string = 'Célula Eucariota'
): string {
  const params = new URLSearchParams({ highlight, label });
  return `svg://bio-cell?${params.toString()}`;
}

export function buildBioDivisionRecipe(
  mode: 'mitosis' | 'meiosis',
  diploidNumber: number
): string {
  const params = new URLSearchParams({ mode, n2: String(diploidNumber) });
  return `svg://bio-division?${params.toString()}`;
}

export function buildBioHeartRecipe(highlight: string = 'aorta'): string {
  const params = new URLSearchParams({ highlight });
  return `svg://bio-heart?${params.toString()}`;
}

export function buildBioEnergyRecipe(mode: 'fotosintesis' | 'respiracion'): string {
  const params = new URLSearchParams({ mode });
  return `svg://bio-energy?${params.toString()}`;
}

export function buildBioSkullRecipe(highlight: string = 'frontal', blind: boolean = false): string {
  const params = new URLSearchParams({ highlight });
  if (blind) params.set('blind', '1');
  return `svg://bio-skull?${params.toString()}`;
}

export function buildDecimalGridRecipe(filled: number, label?: string): string {
  const clamped = Math.max(0, Math.min(100, Math.round(filled)));
  const params = new URLSearchParams({
    filled: String(clamped),
    ...(label ? { label } : {})
  });
  return `svg://decimal-grid?${params.toString()}`;
}

export function buildMetricStairsRecipe(
  fromUnit: string,
  toUnit: string,
  family: 'length' | 'mass' | 'capacity' = 'length'
): string {
  const params = new URLSearchParams({
    from: fromUnit,
    to: toUnit,
    family
  });
  return `svg://metric-stairs?${params.toString()}`;
}

export function buildRuleOfThreeRecipe(
  a: string,
  b: string,
  c: string,
  d: string,
  mode: 'directa' | 'inversa'
): string {
  const params = new URLSearchParams({ a, b, c, d, mode });
  return `svg://rule-of-three?${params.toString()}`;
}

export function buildColumnMathRecipe(
  a: number,
  b: number,
  op: '+' | '-',
  options?: { readonly showAnswer?: boolean; readonly trick?: boolean }
): string {
  const params = new URLSearchParams({
    a: String(a),
    b: String(b),
    op,
    ...(options?.showAnswer ? { ans: '1' } : {}),
    ...(options?.trick ? { trick: '1' } : {})
  });
  return `svg://column-math?${params.toString()}`;
}

export function buildBioSpineRecipe(highlight: string = 'cervicales', blind: boolean = false): string {
  const params = new URLSearchParams({ highlight });
  if (blind) params.set('blind', '1');
  return `svg://bio-spine?${params.toString()}`;
}

export function buildBioLongBoneRecipe(highlight: string = 'epifisis', blind: boolean = false): string {
  const params = new URLSearchParams({ highlight });
  if (blind) params.set('blind', '1');
  return `svg://bio-long-bone?${params.toString()}`;
}

export function buildBioNeuronRecipe(highlight: string = 'mielina', blind: boolean = false): string {
  const params = new URLSearchParams({ highlight });
  if (blind) params.set('blind', '1');
  return `svg://bio-neuron?${params.toString()}`;
}

export function buildBioNephronRecipe(highlight: string = 'glomerulo', blind: boolean = false): string {
  const params = new URLSearchParams({ highlight });
  if (blind) params.set('blind', '1');
  return `svg://bio-nephron?${params.toString()}`;
}

export function buildBioRespiratoryRecipe(highlight: string = 'alveolo', blind: boolean = false): string {
  const params = new URLSearchParams({ highlight });
  if (blind) params.set('blind', '1');
  return `svg://bio-respiratory?${params.toString()}`;
}

export function buildBioDigestiveRecipe(highlight: string = 'estomago', blind: boolean = false): string {
  const params = new URLSearchParams({ highlight });
  if (blind) params.set('blind', '1');
  return `svg://bio-digestive?${params.toString()}`;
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

function renderElementCardSvg(
  symbol: string,
  atomicNumber: string,
  atomicMass: string,
  name: string,
  valences: string
): string {
  const safeSym = escapeXml(symbol || 'X');
  const safeZ = escapeXml(atomicNumber || '?');
  const safeMass = escapeXml(atomicMass || '?');
  const safeName = escapeXml(name || 'Elemento');
  const safeVal = escapeXml(valences || '');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 200" width="280" height="200">
    <rect width="280" height="200" rx="14" fill="#f8fafc"/>
    <rect x="65" y="18" width="150" height="164" rx="16" fill="#ffffff" stroke="#0284c7" stroke-width="3"/>
    <text x="80" y="44" font-family="sans-serif" font-size="16" font-weight="800" fill="#0369a1">Z = ${safeZ}</text>
    <text x="200" y="44" text-anchor="end" font-family="sans-serif" font-size="13" font-weight="700" fill="#475569">${safeMass}</text>
    <text x="140" y="108" text-anchor="middle" font-family="sans-serif" font-size="52" font-weight="900" fill="#0f172a">${safeSym}</text>
    <text x="140" y="138" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="700" fill="#334155">${safeName}</text>
    ${safeVal
      ? `<rect x="85" y="148" width="110" height="22" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1"/>
           <text x="140" y="163" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#047857">Val: ${safeVal}</text>`
      : ''
    }
  </svg>`;

  return encodeSvgDataUri(svg);
}

function renderBohrAtomSvg(
  symbol: string,
  atomicNumber: string,
  shellsRaw: string
): string {
  const safeSym = escapeXml(symbol || 'X');
  const safeZ = escapeXml(atomicNumber || '?');
  const shells = shellsRaw
    .split(',')
    .map(n => Math.max(0, Math.min(18, Number(n.trim()) || 0)))
    .filter(n => n > 0)
    .slice(0, 4);

  const effectiveShells = shells.length > 0 ? shells : [2, 4];
  const cx = 140;
  const cy = 100;
  const maxR = 80;
  const minR = 32;
  const step =
    effectiveShells.length > 1 ? (maxR - minR) / (effectiveShells.length - 1) : 0;

  const orbitsSvg = effectiveShells
    .map((electronCount, idx) => {
      const r = minR + idx * step;
      const dots: string[] = [];
      for (let i = 0; i < electronCount; i++) {
        const angle = (2 * Math.PI * i) / electronCount - Math.PI / 2;
        const ex = (cx + r * Math.cos(angle)).toFixed(1);
        const ey = (cy + r * Math.sin(angle)).toFixed(1);
        dots.push(
          `<circle cx="${ex}" cy="${ey}" r="4.2" fill="#0284c7" stroke="#ffffff" stroke-width="1.2"/>`
        );
      }
      return `<circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>${dots.join('')}`;
    })
    .join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 200" width="280" height="200">
    <rect width="280" height="200" rx="14" fill="#ffffff"/>
    ${orbitsSvg}
    <circle cx="${cx}" cy="${cy}" r="18" fill="#0f172a"/>
    <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="800" fill="#ffffff">${safeSym}</text>
    <text x="14" y="24" font-family="sans-serif" font-size="11" font-weight="800" fill="#0369a1">Z = ${safeZ}</text>
    <text x="266" y="188" text-anchor="end" font-family="sans-serif" font-size="11" font-weight="700" fill="#475569">Capas: ${escapeXml(effectiveShells.join(' - '))}</text>
  </svg>`;

  return encodeSvgDataUri(svg);
}

function renderInclinedPlaneSvg(angleDeg: string, massLabel: string, forceLabel: string): string {
  const safeAngle = escapeXml(angleDeg || '30');
  const safeMass = escapeXml(massLabel || 'm');
  const safeForce = escapeXml(forceLabel || 'F');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 200" width="280" height="200">
    <rect width="280" height="200" rx="14" fill="#ffffff"/>
    <polygon points="36,168 244,168 244,64" fill="#f1f5f9" stroke="#334155" stroke-width="2.5"/>
    <g transform="translate(148,108) rotate(-26.5)">
      <rect x="-22" y="-28" width="44" height="28" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="0" y="-10" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#0369a1">${safeMass}</text>
      <line x1="22" y1="-14" x2="62" y2="-14" stroke="#059669" stroke-width="2.5"/>
      <polygon points="62,-14 54,-18 54,-10" fill="#059669"/>
      <text x="44" y="-22" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#059669">${safeForce}</text>
    </g>
    <line x1="148" y1="112" x2="148" y2="156" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="4 2"/>
    <polygon points="148,158 144,150 152,150" fill="#e11d48"/>
    <text x="156" y="152" font-family="sans-serif" font-size="11" font-weight="800" fill="#e11d48">mg</text>
    <path d="M 76 168 A 40 40 0 0 0 72 150" fill="none" stroke="#0284c7" stroke-width="2"/>
    <text x="82" y="160" font-family="sans-serif" font-size="12" font-weight="800" fill="#0369a1">${safeAngle}°</text>
  </svg>`;

  return encodeSvgDataUri(svg);
}

function renderOhmCircuitSvg(voltageLabel: string, resistanceLabel: string, currentLabel: string): string {
  const safeV = escapeXml(voltageLabel || 'V');
  const safeR = escapeXml(resistanceLabel || 'R');
  const safeI = escapeXml(currentLabel || 'I');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 200" width="280" height="200">
    <rect width="280" height="200" rx="14" fill="#ffffff"/>
    <path d="M 60 80 L 60 44 L 220 44 L 220 74" fill="none" stroke="#334155" stroke-width="2.5"/>
    <path d="M 220 126 L 220 156 L 60 156 L 60 118" fill="none" stroke="#334155" stroke-width="2.5"/>
    <!-- Batería -->
    <line x1="42" y1="80" x2="78" y2="80" stroke="#0284c7" stroke-width="3.5"/>
    <line x1="50" y1="92" x2="70" y2="92" stroke="#0284c7" stroke-width="2.5"/>
    <line x1="42" y1="104" x2="78" y2="104" stroke="#0284c7" stroke-width="3.5"/>
    <line x1="50" y1="116" x2="70" y2="116" stroke="#0284c7" stroke-width="2.5"/>
    <text x="20" y="102" font-family="sans-serif" font-size="12" font-weight="800" fill="#0369a1">${safeV}</text>
    <!-- Resistencia zigzag -->
    <polyline points="220,74 210,80 230,88 210,96 230,104 210,112 230,120 220,126" fill="none" stroke="#d97706" stroke-width="2.8" stroke-linejoin="round"/>
    <text x="236" y="104" font-family="sans-serif" font-size="12" font-weight="800" fill="#b45309">${safeR}</text>
    <!-- Flecha corriente I -->
    <line x1="115" y1="32" x2="165" y2="32" stroke="#059669" stroke-width="2.5"/>
    <polygon points="168,32 159,27 159,37" fill="#059669"/>
    <text x="140" y="24" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="800" fill="#059669">${safeI}</text>
  </svg>`;

  return encodeSvgDataUri(svg);
}

function renderProjectileMotionSvg(v0Label: string, angleDeg: string, heightLabel: string): string {
  const safeV0 = escapeXml(v0Label || 'v₀');
  const safeAngle = escapeXml(angleDeg || '45');
  const safeH = escapeXml(heightLabel || 'h máx');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 200" width="280" height="200">
    <rect width="280" height="200" rx="14" fill="#ffffff"/>
    <line x1="24" y1="166" x2="256" y2="166" stroke="#334155" stroke-width="2.5"/>
    <path d="M 40 166 Q 140 24 240 166" fill="none" stroke="#0284c7" stroke-width="2.6" stroke-dasharray="6 4"/>
    <line x1="40" y1="166" x2="88" y2="118" stroke="#059669" stroke-width="2.8"/>
    <polygon points="90,116 80,119 87,126" fill="#059669"/>
    <text x="92" y="114" font-family="sans-serif" font-size="11" font-weight="800" fill="#059669">${safeV0}</text>
    <text x="68" y="158" font-family="sans-serif" font-size="11" font-weight="800" fill="#0369a1">${safeAngle}°</text>
    <line x1="140" y1="95" x2="140" y2="166" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="3 3"/>
    <circle cx="140" cy="95" r="4" fill="#e11d48"/>
    <text x="148" y="128" font-family="sans-serif" font-size="11" font-weight="800" fill="#e11d48">${safeH}</text>
  </svg>`;

  return encodeSvgDataUri(svg);
}

function renderChemReactionSvg(reactants: string, products: string, label: string): string {
  const safeR = escapeXml(reactants || 'A + B');
  const safeP = escapeXml(products || 'C');
  const safeLabel = escapeXml(label || 'Reacción Química');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 180" width="280" height="180">
    <rect width="280" height="180" rx="14" fill="#f8fafc"/>
    <text x="140" y="30" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#0f766e">${safeLabel}</text>
    <rect x="16" y="54" width="104" height="72" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <text x="68" y="74" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="800" fill="#0369a1">REACTIVOS</text>
    <text x="68" y="102" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="900" fill="#0f172a">${safeR}</text>
    <line x1="126" y1="90" x2="150" y2="90" stroke="#059669" stroke-width="3"/>
    <polygon points="154,90 145,84 145,96" fill="#059669"/>
    <rect x="160" y="54" width="104" height="72" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
    <text x="212" y="74" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="800" fill="#047857">PRODUCTOS</text>
    <text x="212" y="102" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="900" fill="#0f172a">${safeP}</text>
    <text x="140" y="156" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="#64748b">Conservación de la masa (Lavoisier)</text>
  </svg>`;

  return encodeSvgDataUri(svg);
}

function renderLogicDominoSvg(seqRaw: string): string {
  const pairs = seqRaw
    .split(',')
    .map(p => p.trim().split('-').map(n => Math.max(0, Math.min(6, Number(n) || 0))))
    .filter(pair => pair.length === 2)
    .slice(0, 4);

  const effectivePairs = pairs.length > 0 ? pairs : [[1, 6], [2, 5], [3, 4]];

  const dotCoords = (count: number, cx: number, cy: number): string => {
    const offsets: Record<number, ReadonlyArray<readonly [number, number]>> = {
      0: [],
      1: [[0, 0]],
      2: [[-9, -9], [9, 9]],
      3: [[-9, -9], [0, 0], [9, 9]],
      4: [[-9, -9], [9, -9], [-9, 9], [9, 9]],
      5: [[-9, -9], [9, -9], [0, 0], [-9, 9], [9, 9]],
      6: [[-9, -10], [9, -10], [-9, 0], [9, 0], [-9, 10], [9, 10]]
    };
    return (offsets[count] || [])
      .map(([dx, dy]) => `<circle cx="${cx + dx}" cy="${cy + dy}" r="3.1" fill="#0f172a"/>`)
      .join('');
  };

  const totalTiles = effectivePairs.length + 1;
  const tileW = 46;
  const gap = 14;
  const startX = Math.max(12, Math.round((280 - (totalTiles * tileW + (totalTiles - 1) * gap)) / 2));

  const tilesSvg = effectivePairs
    .map(([top, bottom], idx) => {
      const x = startX + idx * (tileW + gap);
      return `<g>
        <rect x="${x}" y="38" width="${tileW}" height="104" rx="8" fill="#ffffff" stroke="#334155" stroke-width="2.2"/>
        <line x1="${x + 4}" y1="90" x2="${x + tileW - 4}" y2="90" stroke="#94a3b8" stroke-width="1.6"/>
        ${dotCoords(top, x + tileW / 2, 64)}
        ${dotCoords(bottom, x + tileW / 2, 116)}
      </g>`;
    })
    .join('');

  const qx = startX + effectivePairs.length * (tileW + gap);
  const questionTile = `<g>
    <rect x="${qx}" y="38" width="${tileW}" height="104" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2.4" stroke-dasharray="5 3"/>
    <line x1="${qx + 4}" y1="90" x2="${qx + tileW - 4}" y2="90" stroke="#f59e0b" stroke-width="1.5"/>
    <text x="${qx + tileW / 2}" y="70" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="900" fill="#b45309">?</text>
    <text x="${qx + tileW / 2}" y="122" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="900" fill="#b45309">?</text>
  </g>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 180" width="280" height="180">
    <rect width="280" height="180" rx="14" fill="#f8fafc"/>
    <text x="140" y="22" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#334155">Secuencia Lógica de Dominó</text>
    ${tilesSvg}
    ${questionTile}
  </svg>`;

  return encodeSvgDataUri(svg);
}

function renderLogicClockRotSvg(anglesRaw: string): string {
  const angles = anglesRaw
    .split(',')
    .map(a => Number(a.trim()))
    .filter(a => Number.isFinite(a))
    .slice(0, 4);

  const effective = angles.length > 0 ? angles : [0, 90, 180];
  const total = effective.length + 1;
  const boxSize = 54;
  const gap = 12;
  const startX = Math.max(10, Math.round((280 - (total * boxSize + (total - 1) * gap)) / 2));

  const boxesSvg = effective
    .map((deg, idx) => {
      const x = startX + idx * (boxSize + gap);
      const cx = x + boxSize / 2;
      const cy = 96;
      return `<g>
        <rect x="${x}" y="69" width="${boxSize}" height="${boxSize}" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
        <circle cx="${cx}" cy="${cy}" r="18" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.2"/>
        <g transform="translate(${cx},${cy}) rotate(${deg})">
          <line x1="0" y1="12" x2="0" y2="-12" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round"/>
          <polygon points="0,-16 -5,-8 5,-8" fill="#0284c7"/>
        </g>
        <text x="${cx}" y="140" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="800" fill="#64748b">#${idx + 1}</text>
      </g>`;
    })
    .join('');

  const qx = startX + effective.length * (boxSize + gap);
  const questionBox = `<g>
    <rect x="${qx}" y="69" width="${boxSize}" height="${boxSize}" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2.2" stroke-dasharray="4 3"/>
    <text x="${qx + boxSize / 2}" y="104" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="900" fill="#b45309">?</text>
    <text x="${qx + boxSize / 2}" y="140" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="800" fill="#b45309">#${total}</text>
  </g>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 170" width="280" height="170">
    <rect width="280" height="170" rx="14" fill="#f8fafc"/>
    <text x="140" y="34" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#0369a1">Secuencia Espacial (Rotación)</text>
    ${boxesSvg}
    ${questionBox}
  </svg>`;

  return encodeSvgDataUri(svg);
}

function renderPunnettSquareSvg(p1Raw: string, p2Raw: string): string {
  const p1 = p1Raw.split(',').map(s => s.trim()).filter(Boolean).slice(0, 2);
  const p2 = p2Raw.split(',').map(s => s.trim()).filter(Boolean).slice(0, 2);
  const a1 = escapeXml(p1[0] || 'A');
  const a2 = escapeXml(p1[1] || 'a');
  const b1 = escapeXml(p2[0] || 'A');
  const b2 = escapeXml(p2[1] || 'a');

  const sortPair = (x: string, y: string) => {
    if (x.toUpperCase() === y.toUpperCase() && x !== y) {
      return x === x.toUpperCase() ? `${x}${y}` : `${y}${x}`;
    }
    return `${x}${y}`;
  };

  const c11 = escapeXml(sortPair(a1, b1));
  const c12 = escapeXml(sortPair(a2, b1));
  const c21 = escapeXml(sortPair(a1, b2));
  const c22 = escapeXml(sortPair(a2, b2));

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 200" width="280" height="200">
    <rect width="280" height="200" rx="14" fill="#f8fafc"/>
    <text x="140" y="22" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#0f766e">Cuadro de Punnett (${a1}${a2} × ${b1}${b2})</text>
    <!-- Encabezados -->
    <text x="128" y="48" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="900" fill="#0284c7">${a1}</text>
    <text x="196" y="48" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="900" fill="#0284c7">${a2}</text>
    <text x="72" y="92" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="900" fill="#059669">${b1}</text>
    <text x="72" y="150" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="900" fill="#059669">${b2}</text>
    <!-- Cuadrícula 2x2 -->
    <rect x="94" y="58" width="68" height="58" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/>
    <rect x="162" y="58" width="68" height="58" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/>
    <rect x="94" y="116" width="68" height="58" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/>
    <rect x="162" y="116" width="68" height="58" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/>
    <text x="128" y="93" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="900" fill="#0f172a">${c11}</text>
    <text x="196" y="93" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="900" fill="#0f172a">${c12}</text>
    <text x="128" y="151" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="900" fill="#0f172a">${c21}</text>
    <text x="196" y="151" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="900" fill="#0f172a">${c22}</text>
  </svg>`;

  return encodeSvgDataUri(svg);
}

function renderDnaTranscriptionSvg(dnaRaw: string, rnaRaw: string): string {
  const dna = (dnaRaw || 'TACGGA').replace(/[^ACGTacgt]/g, '').toUpperCase().slice(0, 9) || 'TACGGA';
  const rnaChars = (rnaRaw || '?'.repeat(dna.length)).toUpperCase();
  const baseColor = (b: string): string => {
    if (b === 'A') return '#10b981';
    if (b === 'T' || b === 'U') return '#f59e0b';
    if (b === 'C') return '#0284c7';
    if (b === 'G') return '#8b5cf6';
    return '#64748b';
  };

  const count = dna.length;
  const step = Math.min(34, Math.floor(210 / Math.max(1, count)));
  const startX = Math.round((280 - (count - 1) * step) / 2);

  const rungs = dna
    .split('')
    .map((base, idx) => {
      const x = startX + idx * step;
      const rChar = rnaChars[idx] || '?';
      return `<g>
        <line x1="${x}" y1="68" x2="${x}" y2="112" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="3 2"/>
        <rect x="${x - 12}" y="44" width="24" height="24" rx="6" fill="${baseColor(base)}"/>
        <text x="${x}" y="61" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="900" fill="#ffffff">${escapeXml(base)}</text>
        <rect x="${x - 12}" y="112" width="24" height="24" rx="6" fill="${rChar === '?' ? '#fef3c7' : baseColor(rChar)}" stroke="${rChar === '?' ? '#d97706' : 'none'}" stroke-width="1.5"/>
        <text x="${x}" y="129" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="900" fill="${rChar === '?' ? '#b45309' : '#ffffff'}">${escapeXml(rChar)}</text>
      </g>`;
    })
    .join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 175" width="280" height="175">
    <rect width="280" height="175" rx="14" fill="#f8fafc"/>
    <text x="140" y="22" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#0f766e">Transcripción Genética (ADN 3'→5' a ARNm 5'→3')</text>
    <text x="16" y="60" font-family="sans-serif" font-size="10" font-weight="800" fill="#334155">ADN</text>
    <text x="12" y="128" font-family="sans-serif" font-size="10" font-weight="800" fill="#b45309">ARNm</text>
    ${rungs}
    <text x="140" y="160" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="#64748b">Regla ARN: A→U · T→A · C→G · G→C</text>
  </svg>`;

  return encodeSvgDataUri(svg);
}

function renderBioCellSvg(highlightRaw: string, labelRaw: string): string {
  const hl = (highlightRaw || 'general').toLowerCase();
  const safeLabel = escapeXml(labelRaw || 'Célula Eucariota');
  const isMito = hl.includes('mito');
  const isLiso = hl.includes('liso');
  const isRibo = hl.includes('ribo');
  const isNuc = hl.includes('nuc');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 190" width="280" height="190">
    <rect width="280" height="190" rx="14" fill="#f8fafc"/>
    <text x="140" y="20" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#0f766e">${safeLabel}</text>
    <!-- Membrana plasmática -->
    <ellipse cx="140" cy="106" rx="112" ry="68" fill="#ecfeff" stroke="#0891b2" stroke-width="3"/>
    <!-- Núcleo -->
    <circle cx="132" cy="100" r="30" fill="${isNuc ? '#fde68a' : '#dbeafe'}" stroke="${isNuc ? '#d97706' : '#2563eb'}" stroke-width="2.5"/>
    <circle cx="132" cy="100" r="10" fill="#1d4ed8"/>
    <text x="132" y="142" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="800" fill="#1e40af">Núcleo</text>
    <!-- Mitocondria -->
    <g transform="translate(202,92) rotate(-20)">
      <ellipse cx="0" cy="0" rx="22" ry="12" fill="${isMito ? '#fef08a' : '#fed7aa'}" stroke="${isMito ? '#dc2626' : '#ea580c'}" stroke-width="${isMito ? '2.8' : '2'}"/>
      <path d="M -14 0 Q -8 -7 -3 0 T 8 0 T 14 0" fill="none" stroke="#c2410c" stroke-width="1.6"/>
    </g>
    <text x="202" y="122" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="800" fill="${isMito ? '#dc2626' : '#9a3412'}">Mitocondria</text>
    <!-- Lisosoma -->
    <circle cx="72" cy="84" r="13" fill="${isLiso ? '#fca5a5' : '#e9d5ff'}" stroke="${isLiso ? '#dc2626' : '#7c3aed'}" stroke-width="${isLiso ? '2.8' : '2'}"/>
    <circle cx="69" cy="81" r="2.5" fill="#6d28d9"/>
    <circle cx="76" cy="87" r="2.5" fill="#6d28d9"/>
    <text x="72" y="109" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="800" fill="${isLiso ? '#dc2626' : '#6d28d9'}">Lisosoma</text>
    <!-- Ribosomas -->
    <g fill="${isRibo ? '#dc2626' : '#0f172a'}">
      <circle cx="88" cy="134" r="3"/>
      <circle cx="98" cy="140" r="3"/>
      <circle cx="106" cy="132" r="3"/>
    </g>
    <text x="96" y="156" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="800" fill="${isRibo ? '#dc2626' : '#334155'}">Ribosomas</text>
  </svg>`;

  return encodeSvgDataUri(svg);
}

function renderBioDivisionSvg(modeRaw: string, n2Raw: string): string {
  const isMeiosis = (modeRaw || '').toLowerCase().includes('meio');
  const n2 = Math.max(2, Number(n2Raw) || 46);
  const n = Math.round(n2 / 2);

  if (isMeiosis) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 185" width="280" height="185">
      <rect width="280" height="185" rx="14" fill="#f8fafc"/>
      <text x="140" y="22" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#7c3aed">Meiosis (División Reduccional 2n → n)</text>
      <circle cx="52" cy="96" r="26" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>
      <text x="52" y="94" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="900" fill="#4c1d95">2n=${n2}</text>
      <text x="52" y="108" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="700" fill="#6d28d9">Madre</text>
      <line x1="82" y1="96" x2="122" y2="66" stroke="#64748b" stroke-width="2"/>
      <line x1="82" y1="96" x2="122" y2="126" stroke="#64748b" stroke-width="2"/>
      <circle cx="144" cy="64" r="18" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <text x="144" y="68" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="900" fill="#1e40af">n=?</text>
      <circle cx="144" cy="128" r="18" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <text x="144" y="132" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="900" fill="#1e40af">n=?</text>
      <line x1="164" y1="64" x2="206" y2="48" stroke="#64748b" stroke-width="1.8"/>
      <line x1="164" y1="64" x2="206" y2="80" stroke="#64748b" stroke-width="1.8"/>
      <line x1="164" y1="128" x2="206" y2="112" stroke="#64748b" stroke-width="1.8"/>
      <line x1="164" y1="128" x2="206" y2="144" stroke="#64748b" stroke-width="1.8"/>
      ${[48, 80, 112, 144]
        .map(
          cy =>
            `<circle cx="226" cy="${cy}" r="13" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
             <text x="226" y="${cy + 4}" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="900" fill="#b45309">n=?</text>`
        )
        .join('')}
      <text x="140" y="174" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="#475569">4 gametos haploides (mitad de cromosomas: ${n})</text>
    </svg>`;
    return encodeSvgDataUri(svg);
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 175" width="280" height="175">
    <rect width="280" height="175" rx="14" fill="#f8fafc"/>
    <text x="140" y="22" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#0f766e">Mitosis (División Ecuacional 2n → 2n)</text>
    <circle cx="68" cy="92" r="28" fill="#ccfbf1" stroke="#0d9488" stroke-width="2.5"/>
    <text x="68" y="90" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="900" fill="#115e59">2n=${n2}</text>
    <text x="68" y="105" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="700" fill="#0f766e">Somática</text>
    <line x1="100" y1="92" x2="174" y2="62" stroke="#0f766e" stroke-width="2.2"/>
    <line x1="100" y1="92" x2="174" y2="122" stroke="#0f766e" stroke-width="2.2"/>
    <circle cx="204" cy="60" r="24" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>
    <text x="204" y="64" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="900" fill="#b45309">2n=?</text>
    <circle cx="204" cy="124" r="24" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>
    <text x="204" y="128" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="900" fill="#b45309">2n=?</text>
    <text x="140" y="164" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="#475569">2 células hijas genéticamente idénticas</text>
  </svg>`;
  return encodeSvgDataUri(svg);
}

function renderBioHeartSvg(highlightRaw: string): string {
  const safeHl = escapeXml((highlightRaw || 'Circulación Humana').slice(0, 26));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 185" width="280" height="185">
    <rect width="280" height="185" rx="14" fill="#f8fafc"/>
    <text x="140" y="20" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#be123c">Circulación Cardíaca (${safeHl})</text>
    <!-- Lado derecho (venoso azul) -->
    <rect x="64" y="46" width="74" height="50" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
    <text x="101" y="75" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="900" fill="#1e40af">AD (CO₂)</text>
    <rect x="64" y="96" width="74" height="58" rx="8" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>
    <text x="101" y="128" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="900" fill="#1e3a8a">VD → Pulmón</text>
    <!-- Lado izquierdo (arterial rojo) -->
    <rect x="142" y="46" width="74" height="50" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
    <text x="179" y="75" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="900" fill="#9f1239">AI (O₂)</text>
    <rect x="142" y="96" width="74" height="58" rx="8" fill="#fecdd3" stroke="#be123c" stroke-width="2.5"/>
    <text x="179" y="128" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="900" fill="#881337">VI → Aorta</text>
    <text x="140" y="174" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="#475569">Arterias SALEN del corazón · Venas LLEGAN</text>
  </svg>`;
  return encodeSvgDataUri(svg);
}

function renderBioEnergySvg(modeRaw: string): string {
  const isPhoto = (modeRaw || '').toLowerCase().includes('foto');
  const title = isPhoto ? 'Fotosíntesis (Cloroplasto)' : 'Respiración Celular (Mitocondria)';
  const leftLabel = isPhoto ? 'CO₂ + H₂O + Luz' : 'C₆H₁₂O₆ + O₂';
  const rightLabel = isPhoto ? 'C₆H₁₂O₆ + O₂' : 'CO₂ + H₂O + ATP';
  const badge = isPhoto ? 'CLOROPLASTO' : 'CITOSOL → MITOCONDRIA';
  const accent = isPhoto ? '#15803d' : '#c2410c';
  const bg = isPhoto ? '#dcfce7' : '#ffedd5';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 175" width="280" height="175">
    <rect width="280" height="175" rx="14" fill="#f8fafc"/>
    <text x="140" y="24" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="${accent}">${title}</text>
    <rect x="14" y="54" width="98" height="64" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
    <text x="63" y="76" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="800" fill="#64748b">ENTRADA</text>
    <text x="63" y="98" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="900" fill="#0f172a">${leftLabel}</text>
    <line x1="116" y1="86" x2="158" y2="86" stroke="${accent}" stroke-width="3"/>
    <polygon points="163,86 153,80 153,92" fill="${accent}"/>
    <rect x="168" y="54" width="98" height="64" rx="12" fill="${bg}" stroke="${accent}" stroke-width="2.2"/>
    <text x="217" y="76" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="800" fill="${accent}">SALIDA</text>
    <text x="217" y="98" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="900" fill="#0f172a">${rightLabel}</text>
    <rect x="55" y="134" width="170" height="24" rx="8" fill="${bg}" stroke="${accent}" stroke-width="1.2"/>
    <text x="140" y="150" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="900" fill="${accent}">${badge}</text>
  </svg>`;
  return encodeSvgDataUri(svg);
}

/**
 * Inferencia determinística ($0 tokens) de una receta `svg://...` a partir del texto
 * de una pregunta escaneada de Física, Química o Matemática cuando aún no tiene gráfico.
 */
export function inferDiagramRecipeFromQuestionText(
  questionText: string,
  subjectHint: string = ''
): string | undefined {
  const combined = `${subjectHint} ${questionText}`.toLowerCase();

  // 1. Física: Circuito / Ley de Ohm
  if (/(ley de ohm|resistencia|circuito|voltaje|amperio|ohm|\b\d+\s*(?:ω|ohm))/i.test(combined)) {
    const vMatch = questionText.match(/(\d+(?:[.,]\d+)?)\s*(?:V|volt)/i);
    const rMatch = questionText.match(/(\d+(?:[.,]\d+)?)\s*(?:Ω|ohm|\\Omega)/i);
    const params = new URLSearchParams({
      v: vMatch ? `${vMatch[1]} V` : 'V',
      r: rMatch ? `${rMatch[1]} Ω` : 'R',
      i: 'I = ?'
    });
    return `svg://ohm-circuit?${params.toString()}`;
  }

  // 2. Física: Plano inclinado
  if (/(plano inclinado|rampa|inclinaci[oó]n)/i.test(combined)) {
    const angMatch = questionText.match(/(\d{1,2})\s*(?:°|\^\\circ|grados)/i);
    const mMatch = questionText.match(/(\d+(?:[.,]\d+)?)\s*kg/i);
    const params = new URLSearchParams({
      angle: angMatch ? angMatch[1] : '30',
      mass: mMatch ? `${mMatch[1]} kg` : 'm',
      f: 'F'
    });
    return `svg://inclined-plane?${params.toString()}`;
  }

  // 3. Física: Movimiento parabólico / Proyectil
  if (/(proyectil|tiro parab[oó]lico|movimiento parab[oó]lico|lanza.*ángulo|alcance horizontal)/i.test(combined)) {
    const vMatch = questionText.match(/(\d+(?:[.,]\d+)?)\s*m\/s/i);
    const angMatch = questionText.match(/(\d{1,2})\s*(?:°|\^\\circ|grados)/i);
    const params = new URLSearchParams({
      v0: vMatch ? `${vMatch[1]} m/s` : 'v₀',
      angle: angMatch ? angMatch[1] : '45',
      h: 'h máx'
    });
    return `svg://projectile-motion?${params.toString()}`;
  }

  // 4. Física: Vectores perpendiculares / resultante 2D
  if (/(vector|resultante|fuerzas perpendiculares|componentes?.*f_?x)/i.test(combined)) {
    const nums = Array.from(questionText.matchAll(/(\d+(?:[.,]\d+)?)\s*(?:N|u|m\/s)/gi)).map(m =>
      Number(m[1].replace(',', '.'))
    );
    const fx = nums[0] && Number.isFinite(nums[0]) ? nums[0] : 4;
    const fy = nums[1] && Number.isFinite(nums[1]) ? nums[1] : 3;
    return buildVector2DRecipe(fx, fy, 'R = ?');
  }

  // 5. Química: Reacción química explícita (A + B -> C)
  const chemArrowMatch = questionText.match(
    /([A-Za-z0-9()+\s]{2,28})\s*(?:->|→|\\rightarrow|\\longrightarrow)\s*([A-Za-z0-9()+\s]{2,28})/
  );
  if (chemArrowMatch && /(qu[ií]m|balance|reacci[oó]n|ecuaci[oó]n|estequiometr|coeficiente|\\ce\{)/i.test(combined)) {
    const clean = (s: string) => s.replace(/\\ce\{|\}|[$]/g, '').trim().slice(0, 22);
    const params = new URLSearchParams({
      reactants: clean(chemArrowMatch[1]),
      products: clean(chemArrowMatch[2]),
      label: 'Reacción Química'
    });
    return `svg://chem-reaction?${params.toString()}`;
  }

  // 6. Química: Átomo / Z / Bohr
  if (/(bohr|configuraci[oó]n electr[oó]nica|electrones de valencia|n[uú]mero at[oó]mico)/i.test(combined)) {
    const zMatch = questionText.match(/Z\s*=\s*(\d{1,2})/i);
    if (zMatch) {
      const z = Number(zMatch[1]);
      if (z >= 1 && z <= 20) {
        const shells: number[] = [];
        let rem = z;
        for (const cap of [2, 8, 8, 2]) {
          if (rem <= 0) break;
          const take = Math.min(rem, cap);
          shells.push(take);
          rem -= take;
        }
        return buildBohrAtomRecipe(`Z${z}`, z, shells);
      }
    }
  }

  // 7. Biología: Cruce genético / Punnett
  const punnettMatch = questionText.match(/\b([A-Za-z]{2})\s*[x×]\s*([A-Za-z]{2})\b/);
  if (punnettMatch && /(gen[eé]tic|mendel|cruce|alelo|homocig|heterocig|fenotipo|genotipo|punnett)/i.test(combined)) {
    const p1 = punnettMatch[1];
    const p2 = punnettMatch[2];
    return buildPunnettSquareRecipe([p1[0], p1[1]], [p2[0], p2[1]]);
  }

  // 8. Biología: Transcripción ADN -> ARNm
  const dnaMatch = questionText.match(/\b([ACGT]{4,9})\b/);
  if (dnaMatch && /(adn|arnm|transcrip|complementari|cod[oó]n|bases nitrogenadas)/i.test(combined)) {
    return buildDnaTranscriptionRecipe(dnaMatch[1], '?'.repeat(dnaMatch[1].length));
  }

  // 9. Biología: Mitosis / Meiosis
  if (/(mitosis|meiosis|haploide|diploide|cromosomas)/i.test(combined)) {
    const n2Match = questionText.match(/2n\s*=\s*(\d{1,3})/i);
    const n2 = n2Match ? Number(n2Match[1]) : 46;
    return buildBioDivisionRecipe(/meiosis/i.test(combined) ? 'meiosis' : 'mitosis', n2);
  }

  // 10. Biología: Célula / Organelos
  if (/(mitocondria|ribosoma|lisosoma|c[eé]lula|organelo|eucariota|procariota)/i.test(combined)) {
    const hl = /mitocondria/i.test(combined)
      ? 'mitocondria'
      : /lisosoma/i.test(combined)
        ? 'lisosoma'
        : /ribosoma/i.test(combined)
          ? 'ribosoma'
          : 'general';
    return buildBioCellRecipe(hl, 'Célula Eucariota');
  }

  // 11. Biología: Corazón / Circulación
  if (/(aorta|ventr[ií]culo|aur[ií]cula|coraz[oó]n|circulaci[oó]n|arteria pulmonar)/i.test(combined)) {
    return buildBioHeartRecipe('Corazón');
  }

  // 12. Biología: Fotosíntesis / Respiración celular
  if (/(fotos[ií]ntesis|cloroplasto|gluc[oó]lisis|respiraci[oó]n celular)/i.test(combined)) {
    return buildBioEnergyRecipe(/fotos[ií]ntesis|cloroplasto/i.test(combined) ? 'fotosintesis' : 'respiracion');
  }

  // 13. Anatomía / Medicina: Cráneo (Osteología)
  if (/(cr[aá]neo|frontal|parietal|temporal|occipital|esfenoides|etmoides|mand[ií]bula|maxilar)/i.test(combined)) {
    const hl = /esfenoides/i.test(combined)
      ? 'esfenoides'
      : /occipital/i.test(combined)
        ? 'occipital'
        : /temporal/i.test(combined)
          ? 'temporal'
          : /parietal/i.test(combined)
            ? 'parietal'
            : /mand[ií]bula/i.test(combined)
              ? 'mandibula'
              : 'frontal';
    return buildBioSkullRecipe(hl);
  }

  // 14. Anatomía / Medicina: Columna vertebral
  if (/(columna vertebral|v[eé]rtebra|cervical|tor[aá]cic|dorsal|lumbar|sacro|coxis|atlas|axis)/i.test(combined)) {
    const hl = /tor[aá]cic|dorsal/i.test(combined)
      ? 'toracicas'
      : /lumbar/i.test(combined)
        ? 'lumbares'
        : /sacro/i.test(combined)
          ? 'sacro'
          : /coxis/i.test(combined)
            ? 'coxis'
            : 'cervicales';
    return buildBioSpineRecipe(hl);
  }

  // 15. Anatomía / Medicina: Hueso largo / Osteología general
  if (/(ep[ií]fisis|di[aá]fisis|met[aá]fisis|periostio|m[eé]dula [oó]sea|hueso largo|f[eé]mur|h[uú]mero|tibia|osteolog[ií]a|esqueleto)/i.test(combined)) {
    const hl = /di[aá]fisis/i.test(combined)
      ? 'diafisis'
      : /met[aá]fisis/i.test(combined)
        ? 'metafisis'
        : /m[eé]dula/i.test(combined)
          ? 'medula'
          : /periostio/i.test(combined)
            ? 'periostio'
            : 'epifisis';
    return buildBioLongBoneRecipe(hl);
  }

  // 16. Anatomía / Medicina: Neurona y Sinapsis
  if (/(neurona|ax[oó]n|dendrita|mielina|ranvier|sinapsis|impulso nervioso)/i.test(combined)) {
    const hl = /dendrita/i.test(combined)
      ? 'dendritas'
      : /ax[oó]n/i.test(combined)
        ? 'axon'
        : /sinapsis/i.test(combined)
          ? 'sinapsis'
          : 'mielina';
    return buildBioNeuronRecipe(hl);
  }

  // 17. Anatomía / Medicina: Nefrona / Sistema Renal
  if (/(nefrona|glom[eé]rulo|bowman|asa de henle|t[uú]bulo|ri[ñn][oó]n|filtraci[oó]n renal)/i.test(combined)) {
    const hl = /henle/i.test(combined)
      ? 'henle'
      : /colector/i.test(combined)
        ? 'colector'
        : /t[uú]bulo/i.test(combined)
          ? 'tubulo'
          : 'glomerulo';
    return buildBioNephronRecipe(hl);
  }

  // 18. Anatomía / Medicina: Sistema Respiratorio / Alvéolo
  if (/(alv[eé]olo|tr[aá]quea|bronquio|hematosis|pulm[oó]n|diafragma|respiratorio)/i.test(combined)) {
    const hl = /tr[aá]quea/i.test(combined)
      ? 'traquea'
      : /bronquio/i.test(combined)
        ? 'bronquios'
        : /diafragma/i.test(combined)
          ? 'diafragma'
          : 'alveolo';
    return buildBioRespiratoryRecipe(hl);
  }

  // 19. Anatomía / Medicina: Sistema Digestivo y Enzimas
  if (/(est[oó]mago|pepsina|duodeno|p[aá]ncreas|h[ií]gado|bilis|amilasa|intestino|digestivo)/i.test(combined)) {
    const hl = /h[ií]gado|bilis/i.test(combined)
      ? 'higado'
      : /p[aá]ncreas/i.test(combined)
        ? 'pancreas'
        : /duodeno|intestino/i.test(combined)
          ? 'intestino'
          : 'estomago';
    return buildBioDigestiveRecipe(hl);
  }

  return undefined;
}

function renderBioSkullSvg(highlight: string, blind: boolean = false): string {
  const hl = highlight.toLowerCase();
  const isHl = (key: string) => hl.includes(key);
  const fillOf = (key: string, base: string) => (isHl(key) ? '#f59e0b' : base);
  const strokeOf = (key: string) => (isHl(key) ? '#fef3c7' : '#cbd5e1');
  const lbl = (key: string, full: string) => (blind && isHl(key) ? '• ¿? (Estructura señalada)' : full);

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 220" width="380" height="220">
  <rect width="380" height="220" rx="16" fill="#0f172a"/>
  <text x="190" y="22" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="12" font-weight="800" text-anchor="middle">OSTEOLOGÍA DEL CRÁNEO (VISTA LATERAL)</text>
  <g transform="translate(30,10)">
    <path d="M108,42 C72,46 56,74 58,108 L108,104 Z" fill="${fillOf('frontal', '#1e293b')}" stroke="${strokeOf('frontal')}" stroke-width="2"/>
    <path d="M108,42 C152,32 192,48 202,84 L152,102 L108,104 Z" fill="${fillOf('parietal', '#334155')}" stroke="${strokeOf('parietal')}" stroke-width="2"/>
    <path d="M202,84 C210,114 196,144 166,150 L152,102 Z" fill="${fillOf('occipital', '#1e293b')}" stroke="${strokeOf('occipital')}" stroke-width="2"/>
    <polygon points="88,104 114,104 116,130 92,126" fill="${fillOf('esfenoides', '#0f766e')}" stroke="${strokeOf('esfenoides')}" stroke-width="2"/>
    <path d="M114,104 L152,102 L166,150 C142,154 122,144 116,130 Z" fill="${fillOf('temporal', '#1e3a5f')}" stroke="${strokeOf('temporal')}" stroke-width="2"/>
    <circle cx="76" cy="116" r="11" fill="#020617" stroke="#94a3b8" stroke-width="1.5"/>
    <path d="M58,108 L88,104 L92,140 L60,140 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5" opacity="0.65"/>
    <path d="M62,146 L112,142 L116,166 C100,180 72,178 62,162 Z" fill="${fillOf('mandibula', '#334155')}" stroke="${strokeOf('mandibula')}" stroke-width="2"/>
  </g>
  <g font-family="system-ui,sans-serif" font-size="10.5" font-weight="700">
    <text x="242" y="56" fill="${isHl('frontal') ? '#fbbf24' : '#94a3b8'}">${lbl('frontal', '• Frontal (1)')}</text>
    <text x="242" y="76" fill="${isHl('parietal') ? '#fbbf24' : '#94a3b8'}">${lbl('parietal', '• Parietal (2)')}</text>
    <text x="242" y="96" fill="${isHl('temporal') ? '#fbbf24' : '#94a3b8'}">${lbl('temporal', '• Temporal (2)')}</text>
    <text x="242" y="116" fill="${isHl('occipital') ? '#fbbf24' : '#94a3b8'}">${lbl('occipital', '• Occipital (1)')}</text>
    <text x="242" y="136" fill="${isHl('esfenoides') ? '#fbbf24' : '#94a3b8'}">${lbl('esfenoides', '• Esfenoides (1)')}</text>
    <text x="242" y="156" fill="${isHl('mandibula') ? '#fbbf24' : '#94a3b8'}">${lbl('mandibula', '• Mandíbula (móvil)')}</text>
    <text x="242" y="182" fill="#38bdf8" font-size="9.5">${blind ? 'Identifica la zona en amarillo' : 'Cráneo: 8 huesos · Cara: 14'}</text>
  </g>
</svg>`;
  return encodeSvgDataUri(svg);
}

function renderBioSpineSvg(highlight: string, blind: boolean = false): string {
  const hl = highlight.toLowerCase();
  const regions = [
    { key: 'cervical', label: 'Cervicales (C1–C7)', count: '7 vértebras', y: 38, h: 28, color: '#38bdf8' },
    { key: 'torac', label: 'Torácicas / Dorsales (T1–T12)', count: '12 vértebras', y: 70, h: 44, color: '#34d399' },
    { key: 'lumbar', label: 'Lumbares (L1–L5)', count: '5 vértebras', y: 118, h: 32, color: '#a78bfa' },
    { key: 'sacro', label: 'Sacro (5 fusionadas)', count: '1 hueso', y: 154, h: 22, color: '#fb7185' },
    { key: 'coxis', label: 'Coxis (3–5 fusionadas)', count: '1 hueso', y: 180, h: 16, color: '#f59e0b' }
  ];

  const blocks = regions
    .map(r => {
      const active = hl.includes(r.key) || (r.key === 'torac' && hl.includes('dorsal'));
      const fill = active ? '#f59e0b' : r.color;
      const opacity = active ? '1' : '0.45';
      const textFill = active ? '#fef08a' : '#cbd5e1';
      const textLabel = blind && active ? '¿? Región señalada (identifica nombre y cantidad)' : `${r.label} — ${r.count}`;
      return `
      <rect x="52" y="${r.y}" width="32" height="${r.h}" rx="7" fill="${fill}" fill-opacity="${opacity}" stroke="${active ? '#fef3c7' : fill}" stroke-width="${active ? '2.5' : '1.4'}"/>
      <line x1="86" y1="${r.y + r.h / 2}" x2="112" y2="${r.y + r.h / 2}" stroke="${active ? '#fbbf24' : '#475569'}" stroke-width="1.5"/>
      <text x="118" y="${r.y + r.h / 2 + 4}" fill="${textFill}" font-family="system-ui,sans-serif" font-size="10.2" font-weight="${active ? '800' : '600'}">${escapeXml(textLabel)}</text>`;
    })
    .join('');

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 220" width="380" height="220">
  <rect width="380" height="220" rx="16" fill="#0f172a"/>
  <text x="190" y="22" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="12" font-weight="800" text-anchor="middle">COLUMNA VERTEBRAL HUMANA (33 VÉRTEBRAS)</text>
  ${blocks}
</svg>`;
  return encodeSvgDataUri(svg);
}

function renderBioLongBoneSvg(highlight: string, blind: boolean = false): string {
  const hl = highlight.toLowerCase();
  const isHl = (key: string) => hl.includes(key);
  const lbl = (key: string, full: string) => (blind && isHl(key) ? '¿? Estructura señalada en amarillo' : full);

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 220" width="380" height="220">
  <rect width="380" height="220" rx="16" fill="#0f172a"/>
  <text x="190" y="22" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="12" font-weight="800" text-anchor="middle">ANATOMÍA DE UN HUESO LARGO (EJ. FÉMUR)</text>
  <ellipse cx="95" cy="56" rx="26" ry="18" fill="${isHl('epifisis') ? '#f59e0b' : '#cbd5e1'}" stroke="#f8fafc" stroke-width="2"/>
  <rect x="78" y="68" width="34" height="16" rx="4" fill="${isHl('metafisis') ? '#f59e0b' : '#94a3b8'}" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="81" y="84" width="28" height="72" rx="4" fill="${isHl('diafisis') ? '#f59e0b' : '#e2e8f0'}" stroke="${isHl('periostio') ? '#38bdf8' : '#94a3b8'}" stroke-width="${isHl('periostio') ? '4' : '2'}"/>
  <rect x="89" y="92" width="12" height="56" rx="5" fill="${isHl('medula') ? '#f43f5e' : '#7f1d1d'}" stroke="${isHl('medula') ? '#fecdd3' : '#ef4444'}" stroke-width="1.5"/>
  <rect x="78" y="156" width="34" height="14" rx="4" fill="${isHl('metafisis') ? '#f59e0b' : '#94a3b8'}" stroke="#e2e8f0" stroke-width="1.5"/>
  <ellipse cx="95" cy="182" rx="26" ry="16" fill="${isHl('epifisis') ? '#f59e0b' : '#cbd5e1'}" stroke="#f8fafc" stroke-width="2"/>
  <g font-family="system-ui,sans-serif" font-size="10.2" font-weight="700">
    <line x1="122" y1="56" x2="156" y2="56" stroke="#64748b" stroke-width="1.4"/>
    <text x="162" y="60" fill="${isHl('epifisis') ? '#fbbf24' : '#e2e8f0'}">${lbl('epifisis', 'Epífisis (hueso esponjoso + médula roja)')}</text>
    <line x1="114" y1="76" x2="156" y2="82" stroke="#64748b" stroke-width="1.4"/>
    <text x="162" y="86" fill="${isHl('metafisis') ? '#fbbf24' : '#cbd5e1'}">${lbl('metafisis', 'Metáfisis (cartílago de crecimiento)')}</text>
    <line x1="110" y1="112" x2="156" y2="112" stroke="#64748b" stroke-width="1.4"/>
    <text x="162" y="116" fill="${isHl('diafisis') ? '#fbbf24' : '#cbd5e1'}">${lbl('diafisis', 'Diáfisis (cuerpo · hueso compacto)')}</text>
    <line x1="102" y1="132" x2="156" y2="140" stroke="#64748b" stroke-width="1.4"/>
    <text x="162" y="144" fill="${isHl('medula') ? '#fb7185' : '#cbd5e1'}">${lbl('medula', 'Cavidad medular (médula amarilla)')}</text>
    <line x1="110" y1="150" x2="156" y2="168" stroke="#64748b" stroke-width="1.4"/>
    <text x="162" y="172" fill="${isHl('periostio') ? '#38bdf8' : '#cbd5e1'}">${lbl('periostio', 'Periostio (membrana nutritiva externa)')}</text>
  </g>
</svg>`;
  return encodeSvgDataUri(svg);
}

function renderBioNeuronSvg(highlight: string, blind: boolean = false): string {
  const hl = highlight.toLowerCase();
  const isHl = (k: string) => hl.includes(k);
  const lbl = (k: string, full: string) => (blind && isHl(k) ? '¿? Estructura señalada' : full);

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 220" width="380" height="220">
  <rect width="380" height="220" rx="16" fill="#0f172a"/>
  <text x="190" y="22" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="12" font-weight="800" text-anchor="middle">NEURONA Y CONDUCCIÓN DEL IMPULSO NERVIOSO</text>
  <!-- Dendritas -->
  <g stroke="${isHl('dendrit') ? '#f59e0b' : '#38bdf8'}" stroke-width="${isHl('dendrit') ? '3' : '2'}" fill="none">
    <path d="M62,102 L34,76 M62,108 L28,108 M62,114 L34,140 M44,86 L38,68 M44,130 L38,148"/>
  </g>
  <!-- Soma y núcleo -->
  <circle cx="80" cy="108" r="22" fill="${isHl('soma') ? '#f59e0b' : '#1e3a5f'}" stroke="#38bdf8" stroke-width="2"/>
  <circle cx="80" cy="108" r="8" fill="#a78bfa"/>
  <!-- Axón -->
  <line x1="102" y1="108" x2="296" y2="108" stroke="${isHl('axon') ? '#f59e0b' : '#94a3b8'}" stroke-width="${isHl('axon') ? '5' : '3'}"/>
  <!-- Vainas de mielina (Células de Schwann) + Nodos de Ranvier -->
  <rect x="116" y="96" width="38" height="24" rx="10" fill="${isHl('mielina') ? '#f59e0b' : '#14b8a6'}" fill-opacity="0.85" stroke="#e2e8f0" stroke-width="1.4"/>
  <rect x="166" y="96" width="38" height="24" rx="10" fill="${isHl('mielina') ? '#f59e0b' : '#14b8a6'}" fill-opacity="0.85" stroke="#e2e8f0" stroke-width="1.4"/>
  <rect x="216" y="96" width="38" height="24" rx="10" fill="${isHl('mielina') ? '#f59e0b' : '#14b8a6'}" fill-opacity="0.85" stroke="#e2e8f0" stroke-width="1.4"/>
  <!-- Botones sinápticos -->
  <g stroke="${isHl('sinapsis') ? '#f59e0b' : '#f43f5e'}" stroke-width="2.2" fill="${isHl('sinapsis') ? '#f59e0b' : '#f43f5e'}">
    <line x1="296" y1="108" x2="328" y2="86"/><circle cx="332" cy="84" r="5"/>
    <line x1="296" y1="108" x2="334" y2="108"/><circle cx="338" cy="108" r="5"/>
    <line x1="296" y1="108" x2="328" y2="130"/><circle cx="332" cy="132" r="5"/>
  </g>
  <g font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle">
    <text x="58" y="54" fill="${isHl('dendrit') ? '#fbbf24' : '#7dd3fc'}">${lbl('dendrit', 'Dendritas (reciben)')}</text>
    <text x="185" y="72" fill="${isHl('mielina') ? '#fbbf24' : '#5eead4'}">${lbl('mielina', 'Vaina de Mielina (conducción saltatoria)')}</text>
    <text x="210" y="148" fill="${isHl('ranvier') ? '#fbbf24' : '#cbd5e1'}">${lbl('ranvier', 'Nodos de Ranvier (espacios sin mielina)')}</text>
    <text x="315" y="164" fill="${isHl('sinapsis') ? '#fbbf24' : '#fda4af'}">${lbl('sinapsis', 'Botón sináptico')}</text>
    <text x="190" y="198" fill="#94a3b8" font-size="9.5">Dirección del impulso: Dendritas → Soma → Axón → Sinapsis</text>
  </g>
</svg>`;
  return encodeSvgDataUri(svg);
}

function renderBioNephronSvg(highlight: string, blind: boolean = false): string {
  const hl = highlight.toLowerCase();
  const isHl = (k: string) => hl.includes(k);
  const lbl = (k: string, full: string) => (blind && isHl(k) ? '¿? Estructura señalada' : full);

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 220" width="380" height="220">
  <rect width="380" height="220" rx="16" fill="#0f172a"/>
  <text x="190" y="22" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="12" font-weight="800" text-anchor="middle">NEFRONA RENAL (UNIDAD FUNCIONAL DEL RIÑÓN)</text>
  <!-- Cápsula de Bowman y Glomérulo -->
  <circle cx="72" cy="82" r="24" fill="none" stroke="#94a3b8" stroke-width="3"/>
  <circle cx="72" cy="82" r="14" fill="${isHl('glomerulo') ? '#f59e0b' : '#ef4444'}" stroke="#fecaca" stroke-width="1.5"/>
  <!-- Túbulo Proximal -> Asa de Henle -> Túbulo Distal -> Colector -->
  <path d="M96,82 C122,64 134,104 152,82" fill="none" stroke="${isHl('tubulo') ? '#f59e0b' : '#38bdf8'}" stroke-width="5" stroke-linecap="round"/>
  <path d="M152,82 L152,168 C152,184 188,184 188,168 L188,82" fill="none" stroke="${isHl('henle') ? '#f59e0b' : '#a78bfa'}" stroke-width="5" stroke-linecap="round"/>
  <path d="M188,82 C210,64 224,100 246,82" fill="none" stroke="${isHl('tubulo') ? '#f59e0b' : '#34d399'}" stroke-width="5" stroke-linecap="round"/>
  <line x1="246" y1="54" x2="246" y2="188" stroke="${isHl('colector') ? '#f59e0b' : '#fbbf24'}" stroke-width="6" stroke-linecap="round"/>
  <g font-family="system-ui,sans-serif" font-size="9.8" font-weight="700">
    <text x="262" y="64" fill="${isHl('glomerulo') ? '#fbbf24' : '#fca5a5'}">1. ${lbl('glomerulo', 'Glomérulo (filtración)')}</text>
    <text x="262" y="92" fill="${isHl('tubulo') ? '#fbbf24' : '#7dd3fc'}">2. ${lbl('tubulo', 'Túbulos (reabsorción)')}</text>
    <text x="262" y="120" fill="${isHl('henle') ? '#fbbf24' : '#c4b5fd'}">3. ${lbl('henle', 'Asa de Henle (agua/sales)')}</text>
    <text x="262" y="148" fill="${isHl('colector') ? '#fbbf24' : '#fde68a'}">4. ${lbl('colector', 'T. Colector (orina/ADH)')}</text>
  </g>
</svg>`;
  return encodeSvgDataUri(svg);
}

function renderBioRespiratorySvg(highlight: string, blind: boolean = false): string {
  const hl = highlight.toLowerCase();
  const isHl = (k: string) => hl.includes(k);
  const lbl = (k: string, full: string) => (blind && isHl(k) ? '¿? Estructura señalada' : full);

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 220" width="380" height="220">
  <rect width="380" height="220" rx="16" fill="#0f172a"/>
  <text x="190" y="22" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="12" font-weight="800" text-anchor="middle">SISTEMA RESPIRATORIO Y HEMATOSIS ALVEOLAR</text>
  <!-- Tráquea y bronquios -->
  <rect x="96" y="42" width="16" height="52" rx="4" fill="${isHl('traquea') ? '#f59e0b' : '#38bdf8'}" stroke="#e2e8f0" stroke-width="1.5"/>
  <path d="M104,94 L66,126 M104,94 L142,126" stroke="${isHl('bronquio') ? '#f59e0b' : '#7dd3fc'}" stroke-width="8" stroke-linecap="round"/>
  <!-- Alvéolos (zoom) -->
  <g fill="${isHl('alveolo') ? '#f59e0b' : '#fb7185'}" fill-opacity="0.85" stroke="#fecdd3" stroke-width="1.5">
    <circle cx="54" cy="138" r="11"/><circle cx="72" cy="144" r="11"/><circle cx="136" cy="144" r="11"/><circle cx="154" cy="138" r="11"/>
  </g>
  <!-- Diafragma -->
  <path d="M36,184 Q104,158 172,184" fill="none" stroke="${isHl('diafragma') ? '#f59e0b' : '#34d399'}" stroke-width="5" stroke-linecap="round"/>
  <g font-family="system-ui,sans-serif" font-size="10.2" font-weight="700">
    <text x="198" y="64" fill="${isHl('traquea') ? '#fbbf24' : '#7dd3fc'}">• ${lbl('traquea', 'Tráquea (anillos cartilaginosos)')}</text>
    <text x="198" y="96" fill="${isHl('bronquio') ? '#fbbf24' : '#cbd5e1'}">• ${lbl('bronquio', 'Bronquios y bronquiolos')}</text>
    <text x="198" y="128" fill="${isHl('alveolo') ? '#fbbf24' : '#fda4af'}">• ${lbl('alveolo', 'Alvéolos (hematosis O₂ ↔ CO₂)')}</text>
    <text x="198" y="160" fill="${isHl('diafragma') ? '#fbbf24' : '#6ee7b7'}">• ${lbl('diafragma', 'Diafragma (músculo inspiratorio)')}</text>
  </g>
</svg>`;
  return encodeSvgDataUri(svg);
}

function renderBioDigestiveSvg(highlight: string, blind: boolean = false): string {
  const hl = highlight.toLowerCase();
  const isHl = (k: string) => hl.includes(k);
  const lbl = (k: string, full: string) => (blind && isHl(k) ? '¿? Órgano señalado' : full);

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 220" width="380" height="220">
  <rect width="380" height="220" rx="16" fill="#0f172a"/>
  <text x="190" y="22" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="12" font-weight="800" text-anchor="middle">SISTEMA DIGESTIVO Y ENZIMAS CLAVE</text>
  <!-- Esófago -->
  <rect x="96" y="40" width="12" height="34" rx="4" fill="#64748b"/>
  <!-- Hígado -->
  <path d="M44,78 L92,72 L86,104 L46,98 Z" fill="${isHl('higado') ? '#f59e0b' : '#b45309'}" stroke="#fde68a" stroke-width="1.5"/>
  <!-- Estómago -->
  <path d="M102,72 C136,72 146,104 126,120 C110,130 92,118 96,100 Z" fill="${isHl('estomago') ? '#f59e0b' : '#f43f5e'}" stroke="#fecdd3" stroke-width="1.8"/>
  <!-- Páncreas -->
  <ellipse cx="106" cy="136" rx="28" ry="9" fill="${isHl('pancreas') ? '#f59e0b' : '#eab308'}" stroke="#fef08a" stroke-width="1.5"/>
  <!-- Intestino (Duodeno/Yeyuno) -->
  <path d="M74,154 C74,186 138,186 138,154 C138,168 74,168 74,182" fill="none" stroke="${isHl('intestino') ? '#f59e0b' : '#34d399'}" stroke-width="7" stroke-linecap="round"/>
  <g font-family="system-ui,sans-serif" font-size="10.2" font-weight="700">
    <text x="168" y="64" fill="${isHl('higado') ? '#fbbf24' : '#fcd34d'}">• ${lbl('higado', 'Hígado (produce bilis → grasas)')}</text>
    <text x="168" y="96" fill="${isHl('estomago') ? '#fbbf24' : '#fda4af'}">• ${lbl('estomago', 'Estómago (HCl + Pepsina → proteínas)')}</text>
    <text x="168" y="128" fill="${isHl('pancreas') ? '#fbbf24' : '#fef08a'}">• ${lbl('pancreas', 'Páncreas (lipasa, amilasa, insulina)')}</text>
    <text x="168" y="160" fill="${isHl('intestino') ? '#fbbf24' : '#6ee7b7'}">• ${lbl('intestino', 'Intestino delgado (absorción/vellosidades)')}</text>
  </g>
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
  if (type === 'element-card') {
    return renderElementCardSvg(
      params.get('sym') || 'X',
      params.get('z') || '?',
      params.get('mass') || '?',
      params.get('name') || 'Elemento',
      params.get('val') || ''
    );
  }
  if (type === 'bohr-atom') {
    return renderBohrAtomSvg(
      params.get('sym') || 'X',
      params.get('z') || '?',
      params.get('shells') || '2,4'
    );
  }
  if (type === 'inclined-plane') {
    return renderInclinedPlaneSvg(
      params.get('angle') || '30',
      params.get('mass') || 'm',
      params.get('f') || 'F'
    );
  }
  if (type === 'ohm-circuit') {
    return renderOhmCircuitSvg(
      params.get('v') || 'V',
      params.get('r') || 'R',
      params.get('i') || 'I'
    );
  }
  if (type === 'projectile-motion') {
    return renderProjectileMotionSvg(
      params.get('v0') || 'v₀',
      params.get('angle') || '45',
      params.get('h') || 'h máx'
    );
  }
  if (type === 'chem-reaction') {
    return renderChemReactionSvg(
      params.get('reactants') || 'A + B',
      params.get('products') || 'C',
      params.get('label') || 'Reacción Química'
    );
  }
  if (type === 'logic-domino') {
    return renderLogicDominoSvg(params.get('seq') || '1-6,2-5,3-4');
  }
  if (type === 'logic-clock-rot') {
    return renderLogicClockRotSvg(params.get('angles') || '0,90,180');
  }
  if (type === 'punnett-square') {
    return renderPunnettSquareSvg(params.get('p1') || 'A,a', params.get('p2') || 'A,a');
  }
  if (type === 'dna-transcription') {
    return renderDnaTranscriptionSvg(params.get('dna') || 'TACGGA', params.get('rna') || '??????');
  }
  if (type === 'bio-cell') {
    return renderBioCellSvg(params.get('highlight') || 'general', params.get('label') || 'Célula Eucariota');
  }
  if (type === 'bio-division') {
    return renderBioDivisionSvg(params.get('mode') || 'mitosis', params.get('n2') || '46');
  }
  if (type === 'bio-heart') {
    return renderBioHeartSvg(params.get('highlight') || 'aorta');
  }
  if (type === 'bio-energy') {
    return renderBioEnergySvg(params.get('mode') || 'fotosintesis');
  }
  const blindMode = params.get('blind') === '1' || params.get('blind') === 'true';
  if (type === 'bio-skull') {
    return renderBioSkullSvg(params.get('highlight') || 'frontal', blindMode);
  }
  if (type === 'bio-spine') {
    return renderBioSpineSvg(params.get('highlight') || 'cervicales', blindMode);
  }
  if (type === 'bio-long-bone') {
    return renderBioLongBoneSvg(params.get('highlight') || 'epifisis', blindMode);
  }
  if (type === 'bio-neuron') {
    return renderBioNeuronSvg(params.get('highlight') || 'mielina', blindMode);
  }
  if (type === 'bio-nephron') {
    return renderBioNephronSvg(params.get('highlight') || 'glomerulo', blindMode);
  }
  if (type === 'bio-respiratory') {
    return renderBioRespiratorySvg(params.get('highlight') || 'alveolo', blindMode);
  }
  if (type === 'bio-digestive') {
    return renderBioDigestiveSvg(params.get('highlight') || 'estomago', blindMode);
  }
  if (type === 'decimal-grid') {
    return renderDecimalGridSvg(
      Number(params.get('filled') || '35'),
      params.get('label') || ''
    );
  }
  if (type === 'metric-stairs') {
    return renderMetricStairsSvg(
      params.get('from') || 'km',
      params.get('to') || 'm',
      params.get('family') || 'length'
    );
  }
  if (type === 'rule-of-three') {
    return renderRuleOfThreeSvg(
      params.get('a') || 'A',
      params.get('b') || 'B',
      params.get('c') || 'C',
      params.get('d') || 'x',
      params.get('mode') === 'inversa' ? 'inversa' : 'directa'
    );
  }
  if (type === 'column-math') {
    const rawOp = params.get('op') || '+';
    const normalizedOp: '+' | '-' | '×' | '÷' =
      rawOp === '-' ? '-' : rawOp === '×' || rawOp === '*' || rawOp === 'x' ? '×' : rawOp === '÷' || rawOp === '/' ? '÷' : '+';
    return renderColumnMathSvg(
      Number(params.get('a') || '268'),
      Number(params.get('b') || '157'),
      normalizedOp,
      params.get('ans') === '1' || params.get('showAnswer') === '1',
      params.get('trick') === '1'
    );
  }
  if (type === 'number-line') {
    return renderNumberLineSvg(
      Number(params.get('start') || '-3'),
      Number(params.get('jump') || '5'),
      params.get('label') || ''
    );
  }
  if (type === 'equation-balance') {
    return renderEquationBalanceSvg(
      params.get('left') || '2x + 3',
      params.get('right') || '11',
      params.get('hint') || 'Lo que haces a la izquierda, hazlo a la derecha'
    );
  }
  if (type === 'fraction-bar') {
    return renderFractionBarSvg(
      Number(params.get('num') || '3'),
      Number(params.get('den') || '4'),
      params.get('label') || ''
    );
  }
  if (type === 'solid-3d') {
    return renderSolid3dSvg(
      params.get('shape') || 'cylinder',
      params.get('dim1') || 'r = 4 cm',
      params.get('dim2') || 'h = 10 cm'
    );
  }
  if (type === 'bar-chart') {
    return renderBarChartSvg(
      params.get('bars') || 'A:4,B:7,C:5,D:9',
      params.get('title') || 'FRECUENCIAS'
    );
  }
  if (type === 'physics-forces-1d') {
    return renderPhysicsForces1DSvg(
      params.get('f1') || '18 N',
      params.get('f2') || '7 N',
      params.get('res') || '11 N der'
    );
  }
  if (type === 'physics-motion') {
    return renderPhysicsMotionSvg(
      params.get('mode') || 'mru',
      params.get('v') || params.get('v0') || params.get('g') || '20 m/s',
      params.get('t') || '5 s',
      params.get('d') || params.get('h') || params.get('a') || '100 m'
    );
  }
  if (type === 'physics-free-body') {
    return renderPhysicsFreeBodySvg(
      params.get('m') || '5 kg',
      params.get('w') || params.get('n') || params.get('f') || '50 N',
      params.get('up') || params.get('fr') || params.get('a') || params.get('d') || '15 N',
      params.get('mu') || params.get('p') || ''
    );
  }
  if (type === 'physics-energy') {
    return renderPhysicsEnergySvg(
      params.get('mode') || 'ec-ep',
      params.get('m') || params.get('h') || '20 m',
      params.get('v') || '20 m/s',
      params.get('ec') || '36 J'
    );
  }
  if (type === 'physics-fluid') {
    return renderPhysicsFluidSvg(
      params.get('mode') || 'hydro',
      params.get('a') || params.get('h') || params.get('f1') || params.get('p1') || params.get('m') || '4 m',
      params.get('b') || params.get('p') || params.get('a1') || params.get('v1') || params.get('v') || '40 kPa',
      params.get('c') || params.get('f2') || params.get('p2') || params.get('rho') || '',
      params.get('d') || params.get('a2') || params.get('v2') || ''
    );
  }
  if (type === 'physics-thermal') {
    return renderPhysicsThermalSvg(
      params.get('mode') || 'scales',
      params.get('c') || params.get('m') || '27 °C',
      params.get('k') || params.get('dt') || '300 K',
      params.get('q') || ''
    );
  }
  if (type === 'physics-circuits') {
    return renderPhysicsCircuitsSvg(
      params.get('mode') || 'parallel',
      params.get('r1') || params.get('f') || '6 Ω',
      params.get('r2') || params.get('r') || '3 Ω',
      params.get('req') || params.get('fnew') || '2 Ω'
    );
  }
  if (type === 'physics-optic-wave') {
    return renderPhysicsOpticWaveSvg(
      params.get('mode') || 'mirror',
      params.get('angle') || '35',
      params.get('lambda') || '2 m',
      params.get('freq') || '5 Hz'
    );
  }
  if (type === 'visual-card') {
    return renderVisualCardSvg(params);
  }

  return null;
}

export type VisualCardTheme = 'bio' | 'leng' | 'eng' | 'heb' | 'parasha' | 'math' | 'qui';

const VISUAL_CARD_PALETTES: Record<
  VisualCardTheme,
  { readonly bg: string; readonly accent: string; readonly chip: string; readonly chipText: string; readonly box: string }
> = {
  bio: { bg: '#0b1920', accent: '#10b981', chip: '#064e3b', chipText: '#6ee7b7', box: '#112a33' },
  leng: { bg: '#181427', accent: '#f59e0b', chip: '#78350f', chipText: '#fde68a', box: '#241e38' },
  eng: { bg: '#0f172a', accent: '#38bdf8', chip: '#0c4a6e', chipText: '#bae6fd', box: '#172540' },
  heb: { bg: '#14172b', accent: '#a78bfa', chip: '#4c1d95', chipText: '#ddd6fe', box: '#1f2340' },
  parasha: { bg: '#1c1610', accent: '#eab308', chip: '#713f12', chipText: '#fef08a', box: '#2b2217' },
  math: { bg: '#0f172a', accent: '#6366f1', chip: '#312e81', chipText: '#c7d2fe', box: '#1a2442' },
  qui: { bg: '#0a1924', accent: '#06b6d4', chip: '#155e75', chipText: '#a5f3fc', box: '#112938' }
};

function renderVisualCardSvg(params: URLSearchParams): string {
  const themeRaw = (params.get('theme') || 'math') as VisualCardTheme;
  const palette = VISUAL_CARD_PALETTES[themeRaw] || VISUAL_CARD_PALETTES.math;
  const badge = (params.get('badge') || 'ESQUEMA VISUAL').slice(0, 40);
  const title = (params.get('title') || '').slice(0, 46);
  const left = (params.get('left') || '').slice(0, 34);
  const arrow = (params.get('arrow') || '→').slice(0, 6);
  const right = (params.get('right') || '').slice(0, 34);
  const footer = (params.get('footer') || '').slice(0, 74);
  const isRtl = params.get('rtl') === '1';
  const titleDir = isRtl ? 'direction="rtl" unicode-bidi="embed"' : '';
  const hasComparison = Boolean(left || right);

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 220" width="560" height="220">
  <rect width="560" height="220" rx="18" fill="${palette.bg}" stroke="${palette.accent}" stroke-width="2.2"/>
  <rect x="18" y="16" width="524" height="188" rx="12" fill="none" stroke="${palette.accent}" stroke-opacity="0.22" stroke-width="1"/>
  <rect x="160" y="22" width="240" height="24" rx="12" fill="${palette.chip}"/>
  <text x="280" y="38" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800" fill="${palette.chipText}">${escapeXml(badge)}</text>
  <text x="280" y="${hasComparison ? 80 : 112}" text-anchor="middle" ${titleDir} font-family="system-ui, -apple-system, sans-serif" font-size="${isRtl ? 26 : 19}" font-weight="900" fill="#f8fafc">${escapeXml(title)}</text>
  ${hasComparison
      ? `
  <rect x="34" y="102" width="212" height="58" rx="12" fill="${palette.box}" stroke="${palette.accent}" stroke-opacity="0.45" stroke-width="1.4"/>
  <text x="140" y="136" text-anchor="middle" ${titleDir} font-family="system-ui, -apple-system, sans-serif" font-size="${left.length > 20 ? 12.5 : 15}" font-weight="800" fill="#f1f5f9">${escapeXml(left)}</text>
  <text x="280" y="137" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="900" fill="${palette.accent}">${escapeXml(arrow)}</text>
  <rect x="314" y="102" width="212" height="58" rx="12" fill="${palette.box}" stroke="${palette.accent}" stroke-opacity="0.7" stroke-width="1.6"/>
  <text x="420" y="136" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="${right.length > 20 ? 12.5 : 15}" font-weight="800" fill="${palette.chipText}">${escapeXml(right)}</text>
  `
      : ''
    }
  ${footer
      ? `<text x="280" y="188" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="700" fill="#cbd5e1">${escapeXml(footer)}</text>`
      : ''
    }
</svg>`;
  return encodeSvgDataUri(svg);
}

export function buildVisualCardRecipe(options: {
  readonly theme: VisualCardTheme;
  readonly badge: string;
  readonly title: string;
  readonly left?: string;
  readonly arrow?: string;
  readonly right?: string;
  readonly footer?: string;
  readonly rtl?: boolean;
}): string {
  const sp = new URLSearchParams();
  sp.set('theme', options.theme);
  sp.set('badge', options.badge);
  sp.set('title', options.title);
  if (options.left) sp.set('left', options.left);
  if (options.arrow) sp.set('arrow', options.arrow);
  if (options.right) sp.set('right', options.right);
  if (options.footer) sp.set('footer', options.footer);
  if (options.rtl) sp.set('rtl', '1');
  return `svg://visual-card?${sp.toString()}`;
}

function renderColumnMathSvg(
  aRaw: number,
  bRaw: number,
  op: '+' | '-' | '×' | '÷',
  showAnswer: boolean,
  trick: boolean
): string {
  const a = Math.max(0, Math.round(Number.isFinite(aRaw) ? aRaw : 268));
  const b = Math.max(0, Math.round(Number.isFinite(bRaw) ? bRaw : 157));
  if (op === '×') {
    const prod = a * b;
    const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 192" width="360" height="192">
  <rect width="360" height="192" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="180" y="20" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="800" fill="#475569">MULTIPLICACIÓN VERTICAL PASO A PASO</text>
  <rect x="64" y="34" width="232" height="140" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="248" y="76" text-anchor="end" font-family="monospace" font-size="28" font-weight="900" fill="#0f172a">${a}</text>
  <text x="112" y="112" text-anchor="middle" font-family="monospace" font-size="26" font-weight="900" fill="#6366f1">×</text>
  <text x="248" y="112" text-anchor="end" font-family="monospace" font-size="28" font-weight="900" fill="#0f172a">${b}</text>
  <line x1="94" y1="124" x2="264" y2="124" stroke="#0f172a" stroke-width="2.5"/>
  <text x="248" y="158" text-anchor="end" font-family="monospace" font-size="28" font-weight="900" fill="${showAnswer ? '#059669' : '#94a3b8'}">${showAnswer ? prod : '???'}</text>
</svg>`;
    return encodeSvgDataUri(svg);
  }
  if (op === '÷') {
    const safeB = Math.max(1, b);
    const quotient = Math.floor(a / safeB);
    const remainder = a % safeB;
    const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 192" width="360" height="192">
  <rect width="360" height="192" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="180" y="20" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="800" fill="#475569">DIVISIÓN Y PRUEBA (D = d · c + r)</text>
  <rect x="44" y="36" width="272" height="136" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="150" y="84" text-anchor="end" font-family="monospace" font-size="28" font-weight="900" fill="#0f172a">${a}</text>
  <path d="M 168 54 L 168 96 L 266 96" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
  <text x="216" y="84" text-anchor="middle" font-family="monospace" font-size="26" font-weight="900" fill="#6366f1">${safeB}</text>
  <text x="216" y="128" text-anchor="middle" font-family="monospace" font-size="26" font-weight="900" fill="${showAnswer ? '#059669' : '#94a3b8'}">${showAnswer ? quotient : '???'}</text>
  <text x="180" y="158" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#475569">${showAnswer ? `Residuo: ${remainder} · Prueba: ${safeB}×${quotient}+${remainder} = ${a}` : 'Reparte cifra por cifra'}</text>
</svg>`;
    return encodeSvgDataUri(svg);
  }
  const result = op === '+' ? a + b : Math.max(0, a - b);

  // Modo Truco Ninja para restas con ceros (ej. 500 - 168 -> 499 - 167)
  if (op === '-' && trick) {
    const a2 = Math.max(0, a - 1);
    const b2 = Math.max(0, b - 1);
    const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 185" width="360" height="185">
  <rect width="360" height="185" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="180" y="22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#b45309">TRUCO NINJA PARA RESTAS CON CEROS (−1 A AMBOS)</text>
  <rect x="20" y="38" width="128" height="122" rx="12" fill="#fff7ed" stroke="#fdba74" stroke-width="1.5"/>
  <text x="84" y="57" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#c2410c">ORIGINAL (CON CEROS)</text>
  <text x="116" y="88" text-anchor="end" font-family="monospace" font-size="24" font-weight="900" fill="#0f172a">${a}</text>
  <text x="48" y="116" font-family="monospace" font-size="22" font-weight="900" fill="#dc2626">−</text>
  <text x="116" y="116" text-anchor="end" font-family="monospace" font-size="24" font-weight="900" fill="#0f172a">${b}</text>
  <line x1="42" y1="126" x2="124" y2="126" stroke="#334155" stroke-width="2.5"/>
  <text x="116" y="150" text-anchor="end" font-family="monospace" font-size="22" font-weight="900" fill="#64748b">${showAnswer ? result : '???'}</text>

  <text x="180" y="96" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#059669">−1</text>
  <text x="180" y="112" text-anchor="middle" font-family="system-ui, sans-serif" font-size="18" font-weight="900" fill="#059669">→</text>

  <rect x="212" y="38" width="128" height="122" rx="12" fill="#ecfdf5" stroke="#34d399" stroke-width="2"/>
  <text x="276" y="57" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#047857">¡SIN PRESTAR NADA!</text>
  <text x="308" y="88" text-anchor="end" font-family="monospace" font-size="24" font-weight="900" fill="#047857">${a2}</text>
  <text x="240" y="116" font-family="monospace" font-size="22" font-weight="900" fill="#059669">−</text>
  <text x="308" y="116" text-anchor="end" font-family="monospace" font-size="24" font-weight="900" fill="#047857">${b2}</text>
  <line x1="234" y1="126" x2="316" y2="126" stroke="#047857" stroke-width="2.5"/>
  <text x="308" y="150" text-anchor="end" font-family="monospace" font-size="24" font-weight="900" fill="#059669">${showAnswer ? result : '???'}</text>
</svg>`;
    return encodeSvgDataUri(svg);
  }

  // Modo Tablero de Columnas C · D · U con llevadas en rojo
  const aStr = String(a).padStart(3, ' ');
  const bStr = String(b).padStart(3, ' ');
  const resStr = String(result).padStart(3, ' ');

  const uA = a % 10;
  const uB = b % 10;
  const carryToD = op === '+' && uA + uB >= 10 ? 1 : 0;
  const dA = Math.floor((a % 100) / 10);
  const dB = Math.floor((b % 100) / 10);
  const carryToC = op === '+' && dA + dB + carryToD >= 10 ? 1 : 0;

  const colX = [148, 204, 260];
  const headers = [
    { label: 'C', bg: '#ede9fe', fg: '#5b21b6' },
    { label: 'D', bg: '#e0f2fe', fg: '#0369a1' },
    { label: 'U', bg: '#dcfce7', fg: '#15803d' }
  ];

  const headerCells = headers
    .map(
      (h, i) => `
      <rect x="${colX[i] - 20}" y="28" width="40" height="22" rx="6" fill="${h.bg}"/>
      <text x="${colX[i]}" y="43" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="${h.fg}">${h.label}</text>`
    )
    .join('');

  const carryMarks =
    op === '+' && showAnswer
      ? `${carryToC ? `<circle cx="${colX[0]}" cy="65" r="10" fill="#fee2e2" stroke="#ef4444" stroke-width="1.5"/><text x="${colX[0]}" y="69" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#dc2626">+1</text>` : ''}
         ${carryToD ? `<circle cx="${colX[1]}" cy="65" r="10" fill="#fee2e2" stroke="#ef4444" stroke-width="1.5"/><text x="${colX[1]}" y="69" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#dc2626">+1</text>` : ''}`
      : '';

  const digitTexts = [0, 1, 2]
    .map(
      i => `
      <text x="${colX[i]}" y="102" text-anchor="middle" font-family="monospace" font-size="28" font-weight="900" fill="#0f172a">${aStr[i] || ''}</text>
      <text x="${colX[i]}" y="136" text-anchor="middle" font-family="monospace" font-size="28" font-weight="900" fill="#0f172a">${bStr[i] || ''}</text>
      <text x="${colX[i]}" y="174" text-anchor="middle" font-family="monospace" font-size="28" font-weight="900" fill="${showAnswer ? '#059669' : '#94a3b8'}">${showAnswer ? resStr[i] || '' : '?'}</text>`
    )
    .join('');

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 192" width="360" height="192">
  <rect width="360" height="192" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="180" y="18" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="800" fill="#475569">TABLERO DE COLUMNAS: CENTENAS · DECENAS · UNIDADES</text>
  ${headerCells}
  ${carryMarks}
  <text x="98" y="132" text-anchor="middle" font-family="monospace" font-size="28" font-weight="900" fill="${op === '+' ? '#10b981' : '#ef4444'}">${op === '+' ? '+' : '−'}</text>
  ${digitTexts}
  <line x1="84" y1="145" x2="286" y2="145" stroke="#0f172a" stroke-width="2.5"/>
</svg>`;
  return encodeSvgDataUri(svg);
}

function renderDecimalGridSvg(filledRaw: number, labelRaw: string): string {
  const filled = Math.max(0, Math.min(100, Math.round(Number.isFinite(filledRaw) ? filledRaw : 35)));
  const cellSize = 18;
  const startX = 24;
  const startY = 26;
  const cells: string[] = [];

  for (let i = 0; i < 100; i++) {
    const col = i % 10;
    const row = Math.floor(i / 10);
    const x = startX + col * cellSize;
    const y = startY + row * cellSize;
    const isFilled = i < filled;
    cells.push(
      `<rect x="${x}" y="${y}" width="${cellSize - 2}" height="${cellSize - 2}" rx="3" fill="${isFilled ? '#10b981' : '#f1f5f9'
      }" stroke="${isFilled ? '#047857' : '#cbd5e1'}" stroke-width="1"/>`
    );
  }

  const label = escapeXml(labelRaw || `${filled}/100`);
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 225" width="360" height="225">
  <rect width="360" height="225" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="24" y="18" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#475569">CUADRÍCULA DECIMAL (10 × 10 = 100 CENTÉSIMAS)</text>
  ${cells.join('\n  ')}
  <rect x="220" y="54" width="122" height="114" rx="12" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.5"/>
  <text x="281" y="82" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#065f46">PINTADOS</text>
  <text x="281" y="114" text-anchor="middle" font-family="system-ui, sans-serif" font-size="24" font-weight="900" fill="#047857">${filled} / 100</text>
  <text x="281" y="142" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#0f766e">${label}</text>
</svg>`;
  return encodeSvgDataUri(svg);
}

function renderMetricStairsSvg(fromRaw: string, toRaw: string, familyRaw: string): string {
  const family = familyRaw === 'mass' ? 'mass' : familyRaw === 'capacity' ? 'capacity' : 'length';
  const units =
    family === 'mass'
      ? ['kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg']
      : family === 'capacity'
        ? ['kL', 'hL', 'daL', 'L', 'dL', 'cL', 'mL']
        : ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];

  const fromIdx = Math.max(0, units.findIndex(u => u.toLowerCase() === fromRaw.toLowerCase()));
  const toIdx = Math.max(0, units.findIndex(u => u.toLowerCase() === toRaw.toLowerCase()));
  const isDown = toIdx >= fromIdx;
  const steps = Math.abs(toIdx - fromIdx);
  const badgeText = isDown ? `Bajar ${steps} → × 10^${steps}` : `Subir ${steps} → ÷ 10^${steps}`;

  const stepNodes = units
    .map((u, idx) => {
      const x = 18 + idx * 46;
      const y = 34 + idx * 24;
      const isFrom = idx === fromIdx;
      const isTo = idx === toIdx;
      const fill = isFrom ? '#f59e0b' : isTo ? '#10b981' : '#e2e8f0';
      const textFill = isFrom || isTo ? '#ffffff' : '#1e293b';
      return `
        <rect x="${x}" y="${y}" width="44" height="22" rx="6" fill="${fill}" stroke="#94a3b8" stroke-width="1"/>
        <text x="${x + 22}" y="${y + 15}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="${textFill}">${escapeXml(u)}</text>
      `;
    })
    .join('');

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 220" width="360" height="220">
  <rect width="360" height="220" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="18" y="20" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#475569">ESCALERA MÉTRICA: ${escapeXml(fromRaw)} → ${escapeXml(toRaw)}</text>
  ${stepNodes}
  <rect x="194" y="34" width="148" height="44" rx="10" fill="${isDown ? '#fef3c7' : '#e0e7ff'}" stroke="${isDown ? '#f59e0b' : '#6366f1'}" stroke-width="1.5"/>
  <text x="268" y="53" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="${isDown ? '#92400e' : '#3730a3'}">${isDown ? 'BAJAR ESCALONES' : 'SUBIR ESCALONES'}</text>
  <text x="268" y="70" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="${isDown ? '#b45309' : '#4338ca'}">${escapeXml(badgeText)}</text>
</svg>`;
  return encodeSvgDataUri(svg);
}

function renderRuleOfThreeSvg(
  aRaw: string,
  bRaw: string,
  cRaw: string,
  dRaw: string,
  mode: 'directa' | 'inversa'
): string {
  const isDirect = mode === 'directa';
  const a = escapeXml(aRaw);
  const b = escapeXml(bRaw);
  const c = escapeXml(cRaw);
  const d = escapeXml(dRaw);

  const arrows = isDirect
    ? `<line x1="148" y1="68" x2="212" y2="146" stroke="#10b981" stroke-width="2.5" stroke-dasharray="5,3"/>
       <line x1="148" y1="146" x2="212" y2="68" stroke="#10b981" stroke-width="2.5" stroke-dasharray="5,3"/>
       <text x="180" y="112" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#047857">CRUZ (×)</text>`
    : `<line x1="148" y1="68" x2="212" y2="68" stroke="#6366f1" stroke-width="2.5" stroke-dasharray="5,3"/>
       <line x1="148" y1="146" x2="212" y2="146" stroke="#6366f1" stroke-width="2.5" stroke-dasharray="5,3"/>
       <text x="180" y="112" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#4338ca">RECTO (=)</text>`;

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 198" width="360" height="198">
  <rect width="360" height="198" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="180" y="22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="${isDirect ? '#047857' : '#4338ca'}">REGLA DE TRES ${isDirect ? 'DIRECTA (+ → +)' : 'INVERSA (+ → −)'}</text>
  <rect x="24" y="44" width="120" height="44" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="84" y="71" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="800" fill="#0f172a">${a}</text>
  <rect x="216" y="44" width="120" height="44" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="276" y="71" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="800" fill="#0f172a">${b}</text>
  <rect x="24" y="124" width="120" height="44" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="84" y="151" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="800" fill="#0f172a">${c}</text>
  <rect x="216" y="124" width="120" height="44" rx="10" fill="${isDirect ? '#ecfdf5' : '#eef2ff'}" stroke="${isDirect ? '#10b981' : '#6366f1'}" stroke-width="2"/>
  <text x="276" y="151" text-anchor="middle" font-family="system-ui, sans-serif" font-size="15" font-weight="900" fill="${isDirect ? '#047857' : '#4338ca'}">${d}</text>
  ${arrows}
</svg>`;
  return encodeSvgDataUri(svg);
}

function renderNumberLineSvg(startRaw: number, jumpRaw: number, labelRaw: string): string {
  const start = Math.max(-5, Math.min(5, Math.round(Number.isFinite(startRaw) ? startRaw : -3)));
  const jump = Math.max(-8, Math.min(8, Math.round(Number.isFinite(jumpRaw) ? jumpRaw : 5)));
  const end = Math.max(-6, Math.min(6, start + jump));
  const minVal = -6;
  const maxVal = 6;
  const toX = (n: number) => 30 + ((n - minVal) / (maxVal - minVal)) * 300;
  const ticks = Array.from({ length: maxVal - minVal + 1 }, (_, i) => minVal + i)
    .map(n => {
      const x = toX(n);
      const isZero = n === 0;
      return `
        <line x1="${x}" y1="${isZero ? 96 : 102}" x2="${x}" y2="${isZero ? 124 : 118}" stroke="${isZero ? '#0f172a' : '#64748b'}" stroke-width="${isZero ? 2.5 : 1.5}"/>
        <text x="${x}" y="138" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="${isZero || n === start || n === end ? '900' : '600'}" fill="${n === end ? '#059669' : n === start ? '#d97706' : '#334155'}">${n}</text>`;
    })
    .join('');

  const x1 = toX(start);
  const x2 = toX(end);
  const midX = (x1 + x2) / 2;
  const label = escapeXml(labelRaw || `${start} ${jump >= 0 ? '+' : '−'} ${Math.abs(jump)} = ${end}`);
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 170" width="360" height="170">
  <rect width="360" height="170" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="180" y="22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#475569">RECTA NUMÉRICA: ${label}</text>
  <line x1="20" y1="110" x2="340" y2="110" stroke="#0f172a" stroke-width="2.5"/>
  ${ticks}
  <path d="M ${x1} 104 Q ${midX} 44 ${x2} 104" fill="none" stroke="${jump >= 0 ? '#10b981' : '#ef4444'}" stroke-width="2.5" stroke-dasharray="5,3"/>
  <circle cx="${x1}" cy="110" r="5" fill="#f59e0b" stroke="#ffffff" stroke-width="1.5"/>
  <circle cx="${x2}" cy="110" r="6" fill="#10b981" stroke="#ffffff" stroke-width="1.5"/>
  <text x="${midX}" y="62" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="${jump >= 0 ? '#047857' : '#dc2626'}">${jump >= 0 ? `+${jump}` : `${jump}`}</text>
</svg>`;
  return encodeSvgDataUri(svg);
}

function renderEquationBalanceSvg(leftRaw: string, rightRaw: string, hintRaw: string): string {
  const left = escapeXml(leftRaw);
  const right = escapeXml(rightRaw);
  const hint = escapeXml(hintRaw);
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 190" width="360" height="190">
  <rect width="360" height="190" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="180" y="22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#475569">BALANZA DE ECUACIONES (EQUILIBRIO)</text>
  <polygon points="164,154 196,154 180,118" fill="#64748b"/>
  <rect x="134" y="154" width="92" height="10" rx="5" fill="#334155"/>
  <line x1="70" y1="112" x2="290" y2="112" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
  <circle cx="180" cy="112" r="14" fill="#f59e0b" stroke="#ffffff" stroke-width="2"/>
  <text x="180" y="117" text-anchor="middle" font-family="system-ui, sans-serif" font-size="15" font-weight="900" fill="#ffffff">=</text>
  <rect x="30" y="54" width="116" height="48" rx="12" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>
  <text x="88" y="84" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" font-weight="900" fill="#1d4ed8">${left}</text>
  <rect x="214" y="54" width="116" height="48" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
  <text x="272" y="84" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" font-weight="900" fill="#047857">${right}</text>
  <text x="180" y="179" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#64748b">${hint}</text>
</svg>`;
  return encodeSvgDataUri(svg);
}

function renderFractionBarSvg(numRaw: number, denRaw: number, labelRaw: string): string {
  const den = Math.max(2, Math.min(12, Math.round(Number.isFinite(denRaw) ? denRaw : 4)));
  const num = Math.max(0, Math.min(den, Math.round(Number.isFinite(numRaw) ? numRaw : 3)));
  const barW = 300;
  const segW = barW / den;
  const cells = Array.from({ length: den }, (_, i) => {
    const x = 30 + i * segW;
    const filled = i < num;
    return `<rect x="${x}" y="58" width="${segW - 2}" height="52" rx="6" fill="${filled ? '#14b8a6' : '#f1f5f9'}" stroke="${filled ? '#0f766e' : '#cbd5e1'}" stroke-width="1.5"/>`;
  }).join('');
  const label = escapeXml(labelRaw || `${num}/${den} (${Math.round((num / den) * 100)}%)`);
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 156" width="360" height="156">
  <rect width="360" height="156" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="180" y="24" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#475569">BARRA VISUAL DE FRACCIÓN: ${label}</text>
  ${cells}
  <text x="180" y="136" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="800" fill="#0f766e">${num} partes pintadas de ${den} iguales</text>
</svg>`;
  return encodeSvgDataUri(svg);
}

function renderSolid3dSvg(shapeRaw: string, dim1Raw: string, dim2Raw: string): string {
  const shape = shapeRaw.toLowerCase();
  const d1 = escapeXml(dim1Raw);
  const d2 = escapeXml(dim2Raw);
  let body = '';
  let title = 'CILINDRO 3D (V = π·r²·h)';

  if (shape === 'cube') {
    title = 'CUBO / PRISMA 3D (V = a³)';
    body = `
      <polygon points="120,66 196,66 226,44 150,44" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <rect x="120" y="66" width="76" height="76" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
      <polygon points="196,66 226,44 226,120 196,142" fill="#fcd34d" stroke="#d97706" stroke-width="2"/>
      <text x="158" y="160" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#92400e">${d1}</text>`;
  } else if (shape === 'cone') {
    title = 'CONO 3D (V = 1/3 · π·r²·h)';
    body = `
      <polygon points="180,38 124,132 236,132" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
      <ellipse cx="180" cy="132" rx="56" ry="14" fill="#c7d2fe" stroke="#4f46e5" stroke-width="2"/>
      <line x1="180" y1="38" x2="180" y2="132" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>
      <line x1="180" y1="132" x2="236" y2="132" stroke="#059669" stroke-width="2"/>
      <text x="208" y="126" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#047857">${d1}</text>
      <text x="168" y="92" text-anchor="end" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#dc2626">${d2}</text>`;
  } else if (shape === 'sphere') {
    title = 'ESFERA 3D (V = 4/3 · π·r³)';
    body = `
      <circle cx="180" cy="96" r="52" fill="#fce7f3" stroke="#db2777" stroke-width="2.2"/>
      <ellipse cx="180" cy="96" rx="52" ry="16" fill="none" stroke="#db2777" stroke-width="1.5" stroke-dasharray="4,3"/>
      <line x1="180" y1="96" x2="232" y2="96" stroke="#0f172a" stroke-width="2.2"/>
      <circle cx="180" cy="96" r="3.5" fill="#0f172a"/>
      <text x="206" y="88" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#9d174d">${d1}</text>`;
  } else {
    body = `
      <rect x="130" y="54" width="100" height="84" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <ellipse cx="180" cy="54" rx="50" ry="13" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>
      <ellipse cx="180" cy="138" rx="50" ry="13" fill="#93c5fd" stroke="#2563eb" stroke-width="2"/>
      <line x1="180" y1="54" x2="230" y2="54" stroke="#059669" stroke-width="2"/>
      <text x="205" y="48" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#047857">${d1}</text>
      <text x="242" y="100" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#1d4ed8">${d2}</text>`;
  }

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 176" width="360" height="176">
  <rect width="360" height="176" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="180" y="22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#475569">${title}</text>
  ${body}
</svg>`;
  return encodeSvgDataUri(svg);
}

function renderBarChartSvg(barsRaw: string, titleRaw: string): string {
  const items = barsRaw
    .split(',')
    .map(p => {
      const [k, v] = p.split(':');
      return { label: (k || '').trim().slice(0, 8), value: Math.max(0, Number(v) || 0) };
    })
    .filter(x => x.label)
    .slice(0, 6);
  const safeItems = items.length > 0 ? items : [{ label: 'A', value: 4 }, { label: 'B', value: 7 }, { label: 'C', value: 5 }];
  const maxVal = Math.max(1, ...safeItems.map(x => x.value));
  const chartW = 280;
  const slotW = chartW / safeItems.length;
  const barsSvg = safeItems
    .map((item, idx) => {
      const barH = Math.round((item.value / maxVal) * 86);
      const x = 44 + idx * slotW + 6;
      const y = 136 - barH;
      const w = Math.max(18, slotW - 14);
      return `
        <rect x="${x}" y="${y}" width="${w}" height="${barH}" rx="6" fill="#0ea5e9"/>
        <text x="${x + w / 2}" y="${y - 5}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#0369a1">${item.value}</text>
        <text x="${x + w / 2}" y="152" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="800" fill="#334155">${escapeXml(item.label)}</text>`;
    })
    .join('');

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 172" width="360" height="172">
  <rect width="360" height="172" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="180" y="22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#475569">${escapeXml(titleRaw)}</text>
  <line x1="36" y1="136" x2="332" y2="136" stroke="#334155" stroke-width="2"/>
  ${barsSvg}
</svg>`;
  return encodeSvgDataUri(svg);
}

function renderPhysicsForces1DSvg(f1: string, f2: string, res: string): string {
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 172" width="360" height="172">
  <rect width="360" height="172" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="180" y="22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#475569">FUERZAS EN 1D (Misma línea)</text>
  <line x1="28" y1="112" x2="332" y2="112" stroke="#cbd5e1" stroke-width="2"/>
  <rect x="148" y="64" width="64" height="48" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>
  <text x="180" y="93" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#5b21b6">CAJA</text>
  <line x1="214" y1="88" x2="312" y2="88" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
  <polygon points="322,88 308,80 308,96" fill="#16a34a"/>
  <text x="266" y="76" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#15803d">+${escapeXml(f1)}</text>
  <line x1="146" y1="88" x2="62" y2="88" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>
  <polygon points="52,88 66,80 66,96" fill="#dc2626"/>
  <text x="100" y="76" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#b91c1c">−${escapeXml(f2)}</text>
  <rect x="80" y="128" width="200" height="28" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
  <text x="180" y="146" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#166534">Resultante: ${escapeXml(res)}</text>
</svg>`;
  return encodeSvgDataUri(svg);
}

function renderPhysicsMotionSvg(mode: string, v: string, t: string, dOrH: string): string {
  const isVertical = mode === 'fall' || mode === 'up';
  if (isVertical) {
    const isUp = mode === 'up';
    const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 172" width="360" height="172">
  <rect width="360" height="172" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="180" y="22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#475569">${isUp ? 'TIRO VERTICAL (v = 0 en la cima)' : 'CAÍDA LIBRE (g = 10 m/s²)'}</text>
  <line x1="70" y1="146" x2="290" y2="146" stroke="#64748b" stroke-width="2.5"/>
  <circle cx="130" cy="${isUp ? '48' : '44'}" r="12" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
  <line x1="130" y1="${isUp ? '132' : '62'}" x2="130" y2="${isUp ? '66' : '128'}" stroke="#0284c7" stroke-width="3.5" stroke-dasharray="5,4"/>
  <polygon points="${isUp ? '130,58 123,70 137,70' : '130,136 123,124 137,124'}" fill="#0284c7"/>
  <text x="195" y="64" font-family="system-ui, sans-serif" font-size="12" font-weight="800" fill="#0369a1">${isUp ? 'v₀ = ' + escapeXml(v) : 'g = ' + escapeXml(v)}</text>
  <text x="195" y="90" font-family="system-ui, sans-serif" font-size="12" font-weight="800" fill="#7c3aed">t = ${escapeXml(t)}</text>
  <text x="195" y="116" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#15803d">h = ${escapeXml(dOrH)}</text>
</svg>`;
    return encodeSvgDataUri(svg);
  }
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 172" width="360" height="172">
  <rect width="360" height="172" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="180" y="22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#475569">${mode === 'mruv' ? 'MRUV (VELOCIDAD CAMBIA)' : 'MRU (VELOCIDAD CONSTANTE)'}</text>
  <line x1="36" y1="114" x2="324" y2="114" stroke="#94a3b8" stroke-width="2.5"/>
  <rect x="52" y="76" width="52" height="32" rx="8" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
  <circle cx="64" cy="112" r="6" fill="#1e293b"/><circle cx="92" cy="112" r="6" fill="#1e293b"/>
  <line x1="114" y1="92" x2="292" y2="92" stroke="#7c3aed" stroke-width="3.5" stroke-dasharray="6,4"/>
  <polygon points="304,92 290,84 290,100" fill="#7c3aed"/>
  <text x="200" y="74" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#0369a1">v = ${escapeXml(v)}</text>
  <text x="120" y="142" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="800" fill="#475569">t = ${escapeXml(t)}</text>
  <text x="245" y="142" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#15803d">${mode === 'mruv' ? 'a = ' : 'd = '}${escapeXml(dOrH)}</text>
</svg>`;
  return encodeSvgDataUri(svg);
}

function renderPhysicsFreeBodySvg(m: string, mainForce: string, secForce: string, extra: string): string {
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 172" width="360" height="172">
  <rect width="360" height="172" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="180" y="22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#475569">DIAGRAMA DE FUERZAS</text>
  <line x1="40" y1="118" x2="320" y2="118" stroke="#94a3b8" stroke-width="2"/>
  <rect x="144" y="66" width="72" height="50" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
  <text x="180" y="96" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="900" fill="#92400e">${escapeXml(m)}</text>
  <line x1="180" y1="116" x2="180" y2="152" stroke="#dc2626" stroke-width="3.5"/>
  <polygon points="180,160 174,148 186,148" fill="#dc2626"/>
  <text x="228" y="148" font-family="system-ui, sans-serif" font-size="11.5" font-weight="900" fill="#b91c1c">${escapeXml(mainForce)}</text>
  <line x1="218" y1="91" x2="292" y2="91" stroke="#16a34a" stroke-width="3.5"/>
  <polygon points="302,91 290,85 290,97" fill="#16a34a"/>
  <text x="260" y="79" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" font-weight="900" fill="#15803d">${escapeXml(secForce)}</text>
  ${extra ? `<text x="78" y="95" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#0369a1">${escapeXml(extra)}</text>` : ''}
</svg>`;
  return encodeSvgDataUri(svg);
}

function renderPhysicsEnergySvg(mode: string, dim1: string, v: string, energy: string): string {
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 172" width="360" height="172">
  <rect width="360" height="172" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="180" y="22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#475569">${mode === 'cons' ? 'CONSERVACIÓN DE ENERGÍA (Ep → Ec)' : 'ENERGÍA CINÉTICA Y POTENCIAL'}</text>
  <path d="M 48 48 Q 130 138 312 136" fill="none" stroke="#64748b" stroke-width="3"/>
  <circle cx="56" cy="48" r="10" fill="#8b5cf6" stroke="#5b21b6" stroke-width="2"/>
  <text x="96" y="54" font-family="system-ui, sans-serif" font-size="11.5" font-weight="900" fill="#6d28d9">Arriba: ${escapeXml(dim1)}</text>
  <circle cx="282" cy="134" r="10" fill="#10b981" stroke="#047857" stroke-width="2"/>
  <text x="230" y="114" font-family="system-ui, sans-serif" font-size="11.5" font-weight="900" fill="#047857">v = ${escapeXml(v)}</text>
  <rect x="186" y="42" width="144" height="32" rx="8" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.5"/>
  <text x="258" y="62" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#065f46">${mode === 'cons' ? 'Ep = Ec (sin roce)' : 'E = ' + escapeXml(energy)}</text>
</svg>`;
  return encodeSvgDataUri(svg);
}

function renderPhysicsFluidSvg(mode: string, a: string, b: string, c: string, d: string): string {
  if (mode === 'pascal') {
    const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 172" width="360" height="172">
  <rect width="360" height="172" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="180" y="22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#475569">PRENSA HIDRÁULICA (PASCAL)</text>
  <path d="M 60 66 L 60 144 L 300 144 L 300 66 L 220 66 L 220 116 L 106 116 L 106 66 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
  <rect x="62" y="54" width="42" height="14" rx="3" fill="#475569"/>
  <rect x="222" y="54" width="76" height="14" rx="3" fill="#475569"/>
  <text x="83" y="46" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#0369a1">F₁ = ${escapeXml(a)}</text>
  <text x="83" y="92" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="800" fill="#0c4a6e">A₁ = ${escapeXml(b)}</text>
  <text x="260" y="46" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#15803d">F₂ = ${escapeXml(c || '100 N')}</text>
  <text x="260" y="92" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="800" fill="#0c4a6e">A₂ = ${escapeXml(d || '10 cm²')}</text>
</svg>`;
    return encodeSvgDataUri(svg);
  }
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 172" width="360" height="172">
  <rect width="360" height="172" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="180" y="22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#475569">${mode === 'boyle' ? 'GASES IDEALES (P₁V₁ = P₂V₂)' : mode === 'density' ? 'DENSIDAD (ρ = m / V)' : 'PRESIÓN HIDROSTÁTICA (P = ρgh)'}</text>
  <rect x="64" y="46" width="108" height="102" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
  <line x1="64" y1="68" x2="172" y2="68" stroke="#0369a1" stroke-width="2" stroke-dasharray="4,3"/>
  <text x="118" y="108" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="900" fill="#0c4a6e">${escapeXml(a)}</text>
  <text x="262" y="82" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="900" fill="#0369a1">${escapeXml(b)}</text>
  ${c ? `<text x="262" y="114" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="900" fill="#15803d">${escapeXml(c)}</text>` : ''}
</svg>`;
  return encodeSvgDataUri(svg);
}

function renderPhysicsThermalSvg(mode: string, cOrM: string, kOrDt: string, q: string): string {
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 172" width="360" height="172">
  <rect width="360" height="172" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="180" y="22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#475569">${mode === 'heat' ? 'CALOR SENSIBLE (Q = m·c·ΔT)' : 'ESCALAS TÉRMICAS (K = °C + 273)'}</text>
  <rect x="44" y="48" width="124" height="92" rx="12" fill="#fff7ed" stroke="#fb923c" stroke-width="2"/>
  <text x="106" y="88" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="900" fill="#c2410c">${escapeXml(cOrM)}</text>
  <text x="106" y="114" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#9a3412">${mode === 'heat' ? 'Masa' : 'Celsius'}</text>
  <text x="180" y="100" text-anchor="middle" font-family="system-ui, sans-serif" font-size="18" font-weight="900" fill="#475569">→</text>
  <rect x="192" y="48" width="124" height="92" rx="12" fill="#fef2f2" stroke="#f87171" stroke-width="2"/>
  <text x="254" y="88" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="900" fill="#b91c1c">${escapeXml(q || kOrDt)}</text>
  <text x="254" y="114" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#991b1b">${mode === 'heat' ? 'ΔT = ' + escapeXml(kOrDt) : 'Kelvin (+273)'}</text>
</svg>`;
  return encodeSvgDataUri(svg);
}

function renderPhysicsCircuitsSvg(mode: string, r1: string, r2: string, req: string): string {
  if (mode === 'coulomb') {
    const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 172" width="360" height="172">
  <rect width="360" height="172" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="180" y="22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#475569">LEY DE COULOMB (F ∝ 1 / r²)</text>
  <circle cx="88" cy="84" r="22" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>
  <text x="88" y="90" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="900" fill="#b91c1c">+q₁</text>
  <circle cx="272" cy="84" r="22" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
  <text x="272" y="90" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="900" fill="#1d4ed8">−q₂</text>
  <line x1="116" y1="84" x2="244" y2="84" stroke="#64748b" stroke-width="2.5" stroke-dasharray="5,4"/>
  <text x="180" y="72" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#334155">r → ${escapeXml(r2)}</text>
  <rect x="70" y="124" width="220" height="30" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
  <text x="180" y="143" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#166534">${escapeXml(r1)} → ${escapeXml(req)}</text>
</svg>`;
    return encodeSvgDataUri(svg);
  }
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 172" width="360" height="172">
  <rect width="360" height="172" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="180" y="22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#475569">RESISTENCIAS EN PARALELO</text>
  <line x1="48" y1="84" x2="108" y2="84" stroke="#334155" stroke-width="2.5"/>
  <line x1="108" y1="54" x2="108" y2="114" stroke="#334155" stroke-width="2.5"/>
  <line x1="108" y1="54" x2="252" y2="54" stroke="#334155" stroke-width="2.5"/>
  <line x1="108" y1="114" x2="252" y2="114" stroke="#334155" stroke-width="2.5"/>
  <line x1="252" y1="54" x2="252" y2="114" stroke="#334155" stroke-width="2.5"/>
  <line x1="252" y1="84" x2="312" y2="84" stroke="#334155" stroke-width="2.5"/>
  <rect x="144" y="40" width="72" height="28" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <text x="180" y="59" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#92400e">R₁ = ${escapeXml(r1)}</text>
  <rect x="144" y="100" width="72" height="28" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
  <text x="180" y="119" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#0369a1">R₂ = ${escapeXml(r2)}</text>
  <text x="180" y="152" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12.5" font-weight="900" fill="#15803d">R eq = ${escapeXml(req)}</text>
</svg>`;
  return encodeSvgDataUri(svg);
}

function renderPhysicsOpticWaveSvg(mode: string, angle: string, lambda: string, freq: string): string {
  if (mode === 'wave') {
    const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 172" width="360" height="172">
  <rect width="360" height="172" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="180" y="22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#475569">ONDAS: v = λ · f</text>
  <line x1="36" y1="88" x2="324" y2="88" stroke="#cbd5e1" stroke-width="2"/>
  <path d="M 40 88 Q 75 34 110 88 T 180 88 T 250 88 T 320 88" fill="none" stroke="#7c3aed" stroke-width="3.5"/>
  <line x1="75" y1="42" x2="215" y2="42" stroke="#0284c7" stroke-width="2"/>
  <text x="145" y="37" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" font-weight="900" fill="#0369a1">λ = ${escapeXml(lambda)}</text>
  <text x="180" y="148" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#15803d">f = ${escapeXml(freq)}</text>
</svg>`;
    return encodeSvgDataUri(svg);
  }
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 172" width="360" height="172">
  <rect width="360" height="172" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="180" y="22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#475569">ÓPTICA: LEY DE REFLEXIÓN (θᵢ = θᵣ)</text>
  <line x1="50" y1="134" x2="310" y2="134" stroke="#334155" stroke-width="4"/>
  <line x1="180" y1="42" x2="180" y2="134" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5,4"/>
  <line x1="92" y1="54" x2="180" y2="134" stroke="#f59e0b" stroke-width="3"/>
  <line x1="180" y1="134" x2="268" y2="54" stroke="#16a34a" stroke-width="3"/>
  <text x="132" y="76" font-family="system-ui, sans-serif" font-size="11.5" font-weight="900" fill="#b45309">θᵢ = ${escapeXml(angle)}°</text>
  <text x="204" y="76" font-family="system-ui, sans-serif" font-size="11.5" font-weight="900" fill="#15803d">θᵣ = ${escapeXml(angle)}°</text>
  <text x="180" y="154" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#475569">Espejo plano (ángulos medidos desde la Normal)</text>
</svg>`;
  return encodeSvgDataUri(svg);
}

/**
 * Asigna automáticamente una receta SVG exacta a cada tema de Matemáticas y Física
 * cuando la lección no define un diagrama personalizado.
 */
export function resolveDefaultMathTopicDiagram(topicId: string): string | undefined {
  const id = (topicId || '').toLowerCase();
  if (id.includes('frac')) return 'svg://fraction-bar?num=3&den=4&label=3%2F4+(75%25)';
  if (id.includes('dec-') || id.includes('pct-') || id.includes('porc-')) {
    return 'svg://decimal-grid?filled=35&label=0.35+%3D+35%25';
  }
  if (id.includes('bas-valor-posicional') || id.includes('bas-suma') || id.includes('bas-problemas')) {
    return 'svg://column-math?a=268&b=157&op=%2B&ans=1';
  }
  if (id.includes('bas-resta')) return 'svg://column-math?a=432&b=158&op=-&ans=1';
  if (id.includes('bas-mult') || id.includes('mult-')) return 'svg://column-math?a=24&b=6&op=%C3%97&ans=1';
  if (id.includes('bas-div') || id.includes('div-')) return 'svg://column-math?a=612&b=6&op=%C3%B7&ans=1';
  if (id.includes('bas-')) return 'svg://column-math?a=268&b=157&op=%2B&ans=1';
  if (id.includes('uni-')) return 'svg://metric-stairs?from=km&to=m&family=length';
  if (id.includes('r3-inversa')) return 'svg://rule-of-three?a=4+obr.&b=6+d%C3%ADas&c=8+obr.&d=x+%3D+3&mode=inversa';
  if (id.includes('r3-')) return 'svg://rule-of-three?a=2+cuad.&b=Bs.+14&c=5+cuad.&d=x+%3D+35&mode=directa';
  if (id.includes('ari-enteros') || id.includes('ec-planteo') || id.includes('ari-')) {
    return 'svg://number-line?start=-3&jump=5&label=-3+%2B+5+%3D+2';
  }
  if (
    id.includes('ecuaciones') ||
    id.includes('ec-') ||
    id.includes('sistemas') ||
    id.includes('sis-') ||
    id.includes('alg-') ||
    id.includes('fac-') ||
    id.includes('factorizacion') ||
    id.includes('prod-notables') ||
    id.includes('dif-cuadrados') ||
    id.includes('exponentes')
  ) {
    return 'svg://equation-balance?left=2x+%2B+3&right=11&hint=Resta+3+a+ambos+lados+%E2%86%92+2x+%3D+8+%E2%86%92+x+%3D+4';
  }
  if (id.includes('pitagoras')) return 'svg://pitagoras?a=3+cm&b=4+cm&c=5+cm';
  if (id.includes('circunferencia')) return 'svg://circle-geometry?r=6+cm&angle=60';
  if (id.includes('geometria-plana') || id.includes('geo-angulos') || id.includes('geo-')) {
    return 'svg://triangle-area?b=10+cm&h=6+cm';
  }
  if (id.includes('geo3d-cubos')) return 'svg://solid-3d?shape=cube&dim1=a+%3D+4+cm';
  if (id.includes('geometria-espacio')) return 'svg://solid-3d?shape=cylinder&dim1=r+%3D+4+cm&dim2=h+%3D+10+cm';
  if (id.includes('geo3d-cono')) return 'svg://solid-3d?shape=cone&dim1=r+%3D+3+cm&dim2=h+%3D+9+cm';
  if (id.includes('geo3d-esfera') || id.includes('geo3d-')) return 'svg://solid-3d?shape=sphere&dim1=r+%3D+5+cm';
  if (id.includes('trig')) return 'svg://trig-circle?deg=60';
  if (id.includes('fun-parabola')) return 'svg://cartesian-parabola?a=1&h=1&k=-2&label=V(1,-2)';
  if (id.includes('fun-recta') || id.includes('fun-') || id.includes('logaritmos') || id.includes('log-')) {
    return 'svg://cartesian-line?m=2&b=-2&label=y%3D2x-2';
  }
  if (id.includes('est-')) return 'svg://bar-chart?bars=10pts:3,20pts:7,30pts:5,40pts:9&title=FRECUENCIA+DE+NOTAS';
  if (id.includes('fin-')) return 'svg://bar-chart?bars=Ahorro:20,Necesidad:50,Deseo:30&title=PRESUPUESTO+EN+BS';

  // ---- Fallback SVG para los 50 temas de Física ----
  if (id === 'tema-niv-fis-magnitudes') return 'svg://metric-stairs?from=km&to=m&family=length';
  if (id === 'tema-niv-fis-longitud-cm') return 'svg://metric-stairs?from=m&to=cm&family=length';
  if (id === 'tema-niv-fis-tiempo') return 'svg://number-line?start=0&jump=180&label=3+min+%C3%97+60+%3D+180+s';
  if (id === 'tema-niv-fis-tiempo-horas') return 'svg://number-line?start=0&jump=7200&label=2+h+%C3%97+3600+%3D+7200+s';
  if (id === 'tema-niv-fis-masa') return 'svg://metric-stairs?from=kg&to=g&family=mass';
  if (id === 'tema-niv-fis-masa-tonelada') return 'svg://metric-stairs?from=t&to=kg&family=mass';
  if (id === 'tema-niv-fis-masa-volumen') return 'svg://physics-fluid?mode=density&a=2+L&b=2000+mL&c=1+L+%3D+1000+mL';
  if (id === 'tema-niv-fis-volumen-m3') return 'svg://physics-fluid?mode=density&a=3+m%C2%B3&b=3000+L&c=1+m%C2%B3+%3D+1000+L';
  if (id === 'tema-niv-fis-masa-vs-peso') return 'svg://physics-free-body?m=40+kg&w=W+%3D+400+N&up=Tierra+g%3D10&mu=Luna%3A+m%3D40kg';
  if (id === 'tema-niv-fis-notacion-cientifica') return 'svg://number-line?start=0&jump=3&label=3+%C3%97+10%E2%81%B5+%3D+300+000';
  if (id === 'tema-niv-fis-notacion-negativa') return 'svg://number-line?start=0&jump=4&label=4+%C3%97+10%E2%81%BB%C2%B3+%3D+0.004';
  if (id === 'tema-niv-fis-notacion-despeje') return 'svg://equation-balance?left=v+%C2%B7+t&right=d&hint=Despeja+t+%3D+d+%2F+v';
  if (id === 'tema-niv-fis-vec-1d') return 'svg://physics-forces-1d?f1=18+N&f2=7+N&res=11+N+der';
  if (id === 'tema-niv-fis-vectores') return 'svg://vector-2d?fx=3&fy=4&label=R%3D5+N';
  if (id === 'tema-niv-fis-vec-comp') return 'svg://vector-2d?fx=10&fy=17.3&label=F%3D20+N+(60%C2%B0)';
  if (id === 'tema-niv-fis-vec-suma-analitica') return 'svg://vector-2d?fx=6&fy=8&label=R%3D10+N';
  if (id === 'tema-niv-fis-dist-desp') return 'svg://number-line?start=0&jump=50&label=50m+ida+-+20m+vuelta+%3D+30m';
  if (id === 'tema-niv-fis-mru-basico') return 'svg://physics-motion?mode=mru&v=15+m%2Fs&t=4+s&d=60+m';
  if (id === 'tema-niv-fis-mru-velocidad-tiempo') return 'svg://physics-motion?mode=mru&v=20+m%2Fs&t=6+s&d=120+m';
  if (id === 'tema-niv-fis-cinematica') return 'svg://physics-motion?mode=mru&v=20+m%2Fs&t=5+s&d=100+m';
  if (id === 'tema-niv-fis-acel-concepto') return 'svg://physics-motion?mode=mruv&v=0+%E2%86%92+12+m%2Fs&t=3+s&d=4+m%2Fs%C2%B2';
  if (id === 'tema-niv-fis-mruv') return 'svg://physics-motion?mode=mruv&v=0+%E2%86%92+12+m%2Fs&t=3+s&d=4+m%2Fs%C2%B2';
  if (id === 'tema-niv-fis-mruv-distancia') return 'svg://physics-motion?mode=mruv&v=a+%3D+4+m%2Fs%C2%B2&t=3+s&d=18+m';
  if (id === 'tema-niv-fis-mruv-frenado') return 'svg://physics-motion?mode=mruv&v=20+%E2%86%92+0+m%2Fs&t=4+s&d=-5+m%2Fs%C2%B2';
  if (id === 'tema-niv-fis-caida-libre') return 'svg://physics-motion?mode=fall&v=10+m%2Fs%C2%B2&t=3+s&d=45+m';
  if (id === 'tema-niv-fis-tiro-vert') return 'svg://physics-motion?mode=up&v=30+m%2Fs&t=3+s&d=6+s+vuelo';
  if (id === 'tema-niv-fis-tiro-altura') return 'svg://physics-motion?mode=up&v=30+m%2Fs&t=3+s&d=45+m';
  if (id === 'tema-niv-fis-parabolico') return 'svg://projectile-motion?v0=15+m%2Fs&angle=0&h=30+m';
  if (id === 'tema-niv-fis-parabolico-oblicuo') return 'svg://projectile-motion?v0=20+m%2Fs&angle=30&h=h_max';
  if (id === 'tema-niv-fis-estatica') return 'svg://physics-free-body?m=6+kg&w=W+%3D+60+N&up=T+%3D+60+N';
  if (id === 'tema-niv-fis-dinamica') return 'svg://physics-free-body?m=4+kg&w=40+N&up=F+%3D+24+N&mu=a+%3D+6+m%2Fs%C2%B2';
  if (id === 'tema-niv-fis-rozamiento') return 'svg://physics-free-body?m=5+kg&w=N+%3D+50+N&up=fr+%3D+15+N&mu=%CE%BC+%3D+0.3';
  if (id === 'tema-niv-fis-plano-inclinado') return 'svg://inclined-plane?angle=30&mass=4+kg&f=Wx+%3D+20+N';
  if (id === 'tema-niv-fis-trabajo-pot') return 'svg://physics-free-body?m=F+%3D+30+N&w=W+%3D+120+J&up=d+%3D+4+m';
  if (id === 'tema-niv-fis-potencia-mec') return 'svg://physics-free-body?m=W+%3D+120+J&w=t+%3D+4+s&up=P+%3D+30+W';
  if (id === 'tema-niv-fis-energia') return 'svg://physics-energy?mode=ec-ep&m=2+kg&v=6+m%2Fs&ec=36+J';
  if (id === 'tema-niv-fis-conservacion') return 'svg://physics-energy?mode=cons&m=20+m&v=20+m%2Fs&ec=Ep+%3D+Ec';
  if (id === 'tema-niv-fis-dens-pres') return 'svg://physics-fluid?mode=density&a=m+%3D+20+g&b=V+%3D+4+cm%C2%B3&c=%CF%81+%3D+5+g%2Fcm%C2%B3';
  if (id === 'tema-niv-fis-presion-solida') return 'svg://physics-free-body?m=A+%3D+2+m%C2%B2&w=F+%3D+100+N&up=P+%3D+50+Pa';
  if (id === 'tema-niv-fis-fluidos') return 'svg://physics-fluid?mode=hydro&a=h+%3D+4+m&b=P+%3D+40+kPa&c=Agua+1000';
  if (id === 'tema-niv-fis-pascal') return 'svg://physics-fluid?mode=pascal&a=20+N&b=2+cm%C2%B2&c=100+N&d=10+cm%C2%B2';
  if (id === 'tema-niv-fis-termodinamica') return 'svg://physics-thermal?mode=scales&c=27+%C2%B0C&k=300+K';
  if (id === 'tema-niv-fis-calor-sens') return 'svg://physics-thermal?mode=heat&c=100+g&k=30+%C2%B0C&q=3000+cal';
  if (id === 'tema-niv-fis-gases-ideales') return 'svg://physics-fluid?mode=boyle&a=2+atm+%C2%B7+6+L&b=V%E2%82%82+%3D+3+L&c=P%E2%82%82+%3D+4+atm';
  if (id === 'tema-niv-fis-coulomb') return 'svg://physics-circuits?mode=coulomb&r1=F+%3D+20+N&r2=2r&req=5+N';
  if (id === 'tema-niv-fis-electricidad') return 'svg://ohm-circuit?v=12+V&r=4+%CE%A9&i=3+A';
  if (id === 'tema-niv-fis-circuitos') return 'svg://physics-circuits?mode=parallel&r1=6+%CE%A9&r2=3+%CE%A9&req=2+%CE%A9';
  if (id === 'tema-niv-fis-pot-opt') return 'svg://ohm-circuit?v=220+V&r=I+%3D+2+A&i=P+%3D+440+W';
  if (id === 'tema-niv-fis-ondas') return 'svg://physics-optic-wave?mode=wave&lambda=2+m&freq=5+Hz';
  if (id === 'tema-niv-fis-ondas-optica') return 'svg://physics-optic-wave?mode=mirror&angle=35&lambda=2+m&freq=5+Hz';

  // ---- Fallback SVG para los 34 temas de Química ----
  if (id === 'tema-niv-qui-materia') return 'svg://bar-chart?bars=Homog%C3%A9nea:1,Heterog%C3%A9nea:2&title=FASES+VISIBLES+EN+MEZCLAS';
  if (id === 'tema-niv-qui-estados') return 'svg://chem-reaction?reactants=S%C3%B3lido+(Hielo)&products=Gas+(Vapor)&label=Sublimaci%C3%B3n';
  if (id === 'tema-niv-qui-cambios') return 'svg://chem-reaction?reactants=Papel&products=Ceniza+%2B+Humo&label=Cambio+Qu%C3%ADmico';
  if (id === 'tema-niv-quim-atomo') return 'svg://bohr-atom?sym=C&z=6&shells=2,4';
  if (id === 'tema-niv-qui-tabla') return 'svg://element-card?sym=Na&z=11&mass=23&name=Sodio&val=%2B1';
  if (id === 'tema-niv-qui-octeto') return 'svg://bohr-atom?sym=Cl&z=17&shells=2,8,7';
  if (id === 'tema-niv-qui-enlaces') return 'svg://chem-reaction?reactants=Na%E2%81%BA+%2B+Cl%E2%81%BB&products=NaCl&label=Enlace+I%C3%B3nico';
  if (id === 'tema-niv-qui-oxidacion') return 'svg://equation-balance?left=2(%2B1)+%2B+x+%2B+4(-2)&right=0&hint=S+%3D+%2B6+en+H2SO4';
  if (id === 'tema-niv-quim-nomenclatura') return 'svg://chem-reaction?reactants=Fe+%2B+O%E2%82%82&products=Fe%E2%82%82O%E2%82%83&label=%C3%93xido+B%C3%A1sico';
  if (id === 'tema-niv-qui-anhidridos') return 'svg://chem-reaction?reactants=C%E2%81%B4%E2%81%BA+%2B+2O%C2%B2%E2%81%BB&products=CO%E2%82%82&label=Anh%C3%ADdrido';
  if (id === 'tema-niv-qui-hidroxidos') return 'svg://chem-reaction?reactants=Ca%C2%B2%E2%81%BA+%2B+2OH%E2%81%BB&products=Ca(OH)%E2%82%82&label=Hidr%C3%B3xido';
  if (id === 'tema-niv-qui-hidracidos') return 'svg://chem-reaction?reactants=H%E2%81%BA+%2B+Cl%E2%81%BB&products=HCl&label=%C3%81cido+Hidr%C3%A1cido';
  if (id === 'tema-niv-qui-acidos-sales') return 'svg://element-card?sym=H2SO4&z=98&mass=98&name=Ox%C3%A1cido&val=H%2BNM%2BO';
  if (id === 'tema-niv-qui-sales') return 'svg://chem-reaction?reactants=Na%E2%81%BA+%2B+Cl%E2%81%BB&products=NaCl&label=Sal+Binaria';
  if (id === 'tema-niv-qui-reacciones') return 'svg://chem-reaction?reactants=2H%E2%82%82+%2B+O%E2%82%82&products=2H%E2%82%82O&label=S%C3%ADntesis';
  if (id === 'tema-niv-quim-balanceo') return 'svg://equation-balance?left=2H2+%2B+O2&right=2H2O&hint=4+H+y+2+O+en+ambos+lados';
  if (id === 'tema-niv-qui-conservacion-masa') return 'svg://equation-balance?left=4g+%2B+32g&right=36g&hint=Ley+de+Lavoisier';
  if (id === 'tema-niv-quim-estequiometria') return 'svg://element-card?sym=H2O&z=18&mass=18&name=Agua&val=2(1)%2B16';
  if (id === 'tema-niv-quim-moles') return 'svg://equation-balance?left=36+g+%C3%B7+18+g%2Fmol&right=2+mol&hint=n+%3D+m+%2F+M';
  if (id === 'tema-niv-qui-moles-a-gramos') return 'svg://equation-balance?left=3+mol+%C3%97+18+g%2Fmol&right=54+g&hint=m+%3D+n+%C2%B7+M';
  if (id === 'tema-niv-qui-avogadro') return 'svg://number-line?start=0&jump=2&label=1+mol+%3D+6.02%C3%9710%C2%B2%C2%B3';
  if (id === 'tema-niv-qui-mol-mol') return 'svg://chem-reaction?reactants=2H%E2%82%82+%2B+O%E2%82%82&products=2H%E2%82%82O&label=Proporci%C3%B3n+2%3A1%3A2';
  if (id === 'tema-niv-qui-masa-masa') return 'svg://chem-reaction?reactants=4g+H%E2%82%82+(2mol)&products=36g+H%E2%82%82O&label=Masa-Masa';
  if (id === 'tema-niv-qui-reactivo-limitante') return 'svg://bar-chart?bars=H2(2/2):1,O2(5/1):5&title=RECETAS+POSIBLES';
  if (id === 'tema-niv-qui-soluto-solvente') return 'svg://bar-chart?bars=Sal:20,Agua:80&title=SOLUCION+TOTAL+100g';
  if (id === 'tema-niv-quim-soluciones') return 'svg://physics-fluid?mode=density&a=2+mol&b=0.5+L&c=M+%3D+4+M';
  if (id === 'tema-niv-qui-diluciones') return 'svg://equation-balance?left=6M+%C2%B7+2L&right=C2+%C2%B7+4L&hint=C2+%3D+3+M';
  if (id === 'tema-niv-qui-boyle') return 'svg://physics-fluid?mode=boyle&a=2+atm+%C2%B7+6+L&b=V%E2%82%82+%3D+3+L&c=P%E2%82%82+%3D+4+atm';
  if (id === 'tema-niv-qui-charles') return 'svg://physics-thermal?mode=scales&c=4+L+(300K)&k=8+L+(600K)';
  if (id === 'tema-niv-quim-gases') return 'svg://equation-balance?left=P+%C2%B7+V&right=n+%C2%B7+R+%C2%B7+T&hint=T+en+Kelvin';
  if (id === 'tema-niv-quim-acidos-bases') return 'svg://number-line?start=0&jump=7&label=0-6+%C3%81cido+%7C+7+Neutro+%7C+8-14+Base';
  if (id === 'tema-niv-qui-poh') return 'svg://number-line?start=0&jump=3&label=pH(3)+%2B+pOH(11)+%3D+14';
  if (id === 'tema-niv-qui-neutralizacion') return 'svg://chem-reaction?reactants=HCl+%2B+NaOH&products=NaCl+%2B+H%E2%82%82O&label=Neutralizaci%C3%B3n';
  if (id === 'tema-niv-qui-carbono') return 'svg://element-card?sym=C&z=6&mass=12&name=Carbono&val=4+enlaces';
  if (id === 'tema-niv-quim-organica') return 'svg://chem-reaction?reactants=C%E2%82%83&products=C%E2%82%83H%E2%82%88&label=Alcano+(2n%2B2)';
  if (id === 'tema-niv-qui-alquenos-alquinos') return 'svg://chem-reaction?reactants=C%E2%82%83&products=C%E2%82%83H%E2%82%86+%2F+C%E2%82%83H%E2%82%84&label=Alqueno+%2F+Alquino';
  if (id === 'tema-niv-qui-isomeria') return 'svg://chem-reaction?reactants=CH%E2%82%83-CH%E2%82%83&products=C%E2%82%82H%E2%82%86&label=4+enlaces+por+C';
  if (id === 'tema-niv-qui-grupos') return 'svg://chem-reaction?reactants=CH%E2%82%83-CH%E2%82%82-OH&products=Etanol&label=Alcohol+(-OH)';
  if (id === 'tema-niv-qui-carbonilo') return 'svg://chem-reaction?reactants=CH%E2%82%83-CO-CH%E2%82%83&products=Acetona&label=Cetona+(-CO-)';
  if (id === 'tema-niv-qui-acidos-carboxilicos') return 'svg://chem-reaction?reactants=CH%E2%82%83-COOH&products=%C3%81cido+Ac%C3%A9tico&label=%C3%81cido+(-COOH)';
  if (id === 'tema-niv-qui-biomoleculas') return 'svg://bar-chart?bars=Gl%C3%BAcidos:1,L%C3%ADpidos:2,Prote%C3%ADnas:3&title=BIOMOLECULAS';
  if (id === 'tema-niv-qui-volumen-molar') return 'svg://equation-balance?left=2+mol+%C3%97+22.4+L%2Fmol&right=44.8+L&hint=Gases+en+CNPT';
  if (id === 'tema-niv-qui-rendimiento-pureza') return 'svg://equation-balance?left=(16+g+%C3%B7+20+g)+%C3%97+100&right=80%25&hint=Rendimiento+porcentual';

  // ---- Matemáticas (nuevos temas Factorización, Trigonometría, Funciones y Logaritmos) ----
  if (id === 'tema-mat-fac-agrupacion') {
    return buildVisualCardRecipe({
      theme: 'math',
      badge: 'FACTORIZACIÓN · CASO II',
      title: 'ax + ay + bx + by',
      left: 'a(x+y) + b(x+y)',
      right: '(x + y)(a + b)',
      footer: 'Agrupa en parejas y saca el paréntesis repetido'
    });
  }
  if (id === 'tema-mat-fac-tcp') {
    return buildVisualCardRecipe({
      theme: 'math',
      badge: 'TRINOMIO CUADRADO PERFECTO',
      title: 'x² + 6x + 9',
      left: '2 · x · 3 = 6x',
      right: '(x + 3)²',
      footer: 'Verifica que el medio sea el doble producto de las raíces'
    });
  }
  if (id === 'tema-mat-fac-cubos') {
    return buildVisualCardRecipe({
      theme: 'math',
      badge: 'SUMA Y DIFERENCIA DE CUBOS',
      title: 'x³ + 8 = x³ + 2³',
      left: 'Raíces: x y 2',
      right: '(x + 2)(x² − 2x + 4)',
      footer: 'Regla de signos: Mismo · Opuesto · Siempre positivo'
    });
  }
  if (id === 'tema-mat-fac-ruffini') {
    return buildVisualCardRecipe({
      theme: 'math',
      badge: 'REGLA DE RUFFINI (GRADO 3)',
      title: 'P(x) = x³ − 6x² + 11x − 6',
      left: 'Raíz x = 1 → resto 0',
      right: '(x − 1)(x − 2)(x − 3)',
      footer: 'Prueba divisores del término independiente hasta obtener resto 0'
    });
  }
  if (id === 'tema-mat-trig-lados') return 'svg://pitagoras?a=CO+%3D+3&b=CA+%3D+4&c=H+%3D+5';
  if (id === 'tema-mat-trig2-reciprocas') {
    return buildVisualCardRecipe({
      theme: 'math',
      badge: 'RAZONES RECÍPROCAS',
      title: 'csc · sec · cot',
      left: 'sen θ = 3/5',
      right: 'csc θ = 5/3',
      footer: 'csc = 1/sen · sec = 1/cos · cot = 1/tan'
    });
  }
  if (id === 'tema-mat-fun-exponencial') {
    return buildVisualCardRecipe({
      theme: 'math',
      badge: 'FUNCIÓN EXPONENCIAL',
      title: 'f(x) = 2ˣ',
      left: 'x = 0 → 2⁰ = 1',
      right: 'x = 3 → 2³ = 8',
      footer: 'Crecimiento rápido: la variable x está en el exponente'
    });
  }
  if (id === 'tema-mat-log-cambio-base') {
    return buildVisualCardRecipe({
      theme: 'math',
      badge: 'CAMBIO DE BASE',
      title: 'log₂(8) = log(8) / log(2)',
      left: '2³ = 8',
      right: 'log₂(8) = 3',
      footer: 'log = base 10 · ln = base e ≈ 2.718'
    });
  }
  if (id === 'tema-mat-log-ecuaciones') {
    return buildVisualCardRecipe({
      theme: 'math',
      badge: 'ECUACIÓN LOGARÍTMICA',
      title: 'log₃(x) = 2',
      left: 'Forma exponencial',
      right: 'x = 3² = 9',
      footer: 'Verifica siempre que el argumento sea mayor que 0'
    });
  }

  // ---- Biología (21 temas) ----
  if (id === 'tema-niv-bio-niveles') {
    return buildVisualCardRecipe({ theme: 'bio', badge: 'NIVELES DE ORGANIZACIÓN', title: 'Célula → Ecosistema', left: 'Población (1 especie)', right: 'Comunidad (varias)', footer: 'Ecosistema = Comunidad + factores abióticos' });
  }
  if (id === 'tema-niv-bio-ecologia') {
    return buildVisualCardRecipe({ theme: 'bio', badge: 'CADENA TRÓFICA', title: 'Flujo de Energía Solar', left: 'Productores (Plantas)', right: 'Consumidores → Hongos', footer: 'Solo ~10% de la energía pasa al siguiente eslabón' });
  }
  if (id === 'tema-niv-bio-taxonomia') {
    return buildVisualCardRecipe({ theme: 'bio', badge: 'TAXONOMÍA · 5 REINOS', title: 'Dominio → Especie', left: 'Monera · Protista', right: 'Fungi · Plantae · Animalia', footer: 'Nombre científico: Género + especie' });
  }
  if (id === 'tema-niv-bio-evolucion') {
    return buildVisualCardRecipe({ theme: 'bio', badge: 'SELECCIÓN NATURAL', title: 'Variación y Adaptación', left: 'Mejor adaptado', right: 'Más descendencia', footer: 'No sobrevive el más fuerte, sino el mejor adaptado' });
  }
  if (id === 'tema-niv-bio-proeu') return 'svg://bio-cell?highlight=nucleo&label=Procariota+vs+Eucariota';
  if (id === 'tema-niv-bio-celula') return 'svg://bio-cell?highlight=mitocondria&label=C%C3%A9lula+Eucariota';
  if (id === 'tema-niv-bio-membrana') {
    return buildVisualCardRecipe({ theme: 'bio', badge: 'MEMBRANA CELULAR', title: 'Transporte Pasivo vs. Activo', left: 'Ósmosis (sin ATP)', right: 'Bomba (usa ATP)', footer: 'Bicapa fosfolipídica semipermeable' });
  }
  if (id === 'tema-niv-bio-energia') return 'svg://bio-energy?mode=photosynthesis';
  if (id === 'tema-niv-bio-mitosis') return 'svg://bio-division?mode=mitosis&n2=46';
  if (id === 'tema-niv-bio-meiosis') return 'svg://bio-division?mode=meiosis&n2=46';
  if (id === 'tema-niv-bio-reproduccion') {
    return buildVisualCardRecipe({ theme: 'bio', badge: 'REPRODUCCIÓN', title: 'Asexual vs. Sexual', left: '1 padre = clones', right: '2 padres = variabilidad', footer: 'La reproducción sexual mezcla gametos (n + n = 2n)' });
  }
  if (id === 'tema-niv-bio-adn-base') return 'svg://dna-transcription?dna=ATCGTA&rna=TAGCAT';
  if (id === 'tema-niv-bio-adn') return 'svg://dna-transcription?dna=TACGGA&rna=AUGCCU';
  if (id === 'tema-niv-bio-genetica') return 'svg://punnett-square?p1=A,a&p2=A,a';
  if (id === 'tema-niv-bio-herencia') {
    return buildVisualCardRecipe({ theme: 'bio', badge: 'HERENCIA HUMANA', title: 'Grupos ABO y Sexo (XX / XY)', left: 'O = Donante universal', right: 'AB = Receptor universal', footer: 'El espermatozoide (X o Y) determina el sexo biológico' });
  }
  if (id === 'tema-niv-bio-huesos') return 'svg://bio-long-bone?highlight=diafisis';
  if (id === 'tema-niv-bio-anatomia') return 'svg://bio-heart?highlight=aorta';
  if (id === 'tema-niv-bio-dig-exc') return 'svg://bio-digestive?highlight=estomago';
  if (id === 'tema-niv-bio-nerv-end') return 'svg://bio-neuron?highlight=axon';
  if (id === 'tema-niv-bio-endocrino') {
    return buildVisualCardRecipe({ theme: 'bio', badge: 'SISTEMA ENDOCRINO', title: 'Glándulas y Hormonas', left: 'Páncreas → Insulina', right: 'Tiroides → Tiroxina', footer: 'Mensajeros químicos que viajan por la sangre' });
  }
  if (id === 'tema-niv-bio-inmune') {
    return buildVisualCardRecipe({ theme: 'bio', badge: 'SISTEMA INMUNOLÓGICO', title: 'Defensa del Cuerpo', left: 'Antígenos (invasores)', right: 'Anticuerpos + Vacunas', footer: 'Los glóbulos blancos crean memoria inmunitaria' });
  }

  // ---- Lenguaje (26 temas) ----
  if (id === 'tema-leng-silabas-diptongo') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'SÍLABAS · DIPTONGO E HIATO', title: 'Unión vs. Separación', left: 'cie-lo (diptongo)', right: 'Ma-rí-a (hiato)', footer: 'Abiertas: a, e, o · Cerradas: i, u' });
  }
  if (id === 'tema-leng-acentuacion') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'REGLAS DE TILDACIÓN', title: 'Agudas · Graves · Esdrújulas', left: 'camión (aguda en n)', right: 'examen (grave en n)', footer: 'Esdrújulas y sobresdrújulas: SIEMPRE llevan tilde' });
  }
  if (id === 'tema-leng-hiato-diptongo-tilde') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'TILDACIÓN ESPECIAL', title: 'Hiato · Monosílabos · -mente', left: 'pa-ís (hiato) · fácilmente', right: 'fue / vio / dio / ti (SIN tilde)', footer: 'Los adverbios en -mente conservan la tilde del adjetivo' });
  }
  if (id === 'tema-leng-diacritica') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'TILDE DIACRÍTICA', title: 'Distingue Funciones', left: 'tú / él / sí / aún (todavía)', right: 'tu / el / si / aun (incluso)', footer: 'té (bebida) vs. te (pronombre) · qué/quién (pregunta)' });
  }
  if (id === 'tema-leng-grafemas-bv') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'ORTOGRAFÍA: B Y V', title: 'Reglas Seguras B / V', left: 'mb / bl / -aba → cambio, cantaba', right: 'nv / estuve / tuve → invierno', footer: 'Después de M va B · Después de N va V' });
  }
  if (id === 'tema-leng-grafemas') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'ORTOGRAFÍA: C / S / Z / X', title: 'Familias Léxicas', left: 'cantor → canción (-ción)', right: 'decisivo → decisión (-sión)', footer: 'Plural de palabras en Z cambia a C: lápiz → lápices' });
  }
  if (id === 'tema-leng-grafemas-gjh') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'ORTOGRAFÍA: G/J · H · R/RR', title: 'Sonidos Parecidos y Mudos', left: 'proteger (-ger) · garaje (-aje)', right: 'huevo (hue-) · carro vs. alrededor', footer: 'RR solo entre vocales · H en inicios hie-, hue-, hum-' });
  }
  if (id === 'tema-leng-homofonos') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'HOMÓFONOS TRAMPA', title: 'Suenan Igual, Significan Distinto', left: 'hay (haber) · ahí (lugar)', right: '¡ay! (dolor) · a ver (mirar)', footer: 'halla (encuentra) vs. haya (haber) · has (tener) vs. haz' });
  }
  if (id === 'tema-leng-porque-sino') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'JUNTAS O SEPARADAS', title: 'Porque · Por qué · Sino · Si no', left: '¿Por qué? (pregunta) · porque (causa)', right: 'sino (contraste) · si no (condición)', footer: 'el porqué = el motivo · Si cabe "acaso" en medio → si no' });
  }
  if (id === 'tema-leng-puntuacion') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'SIGNOS DE PUNTUACIÓN', title: 'Coma · Punto · Punto y Coma', left: 'Mateo, ven (vocativo)', right: 'Punto (.) = cierre de idea', footer: 'PROHIBIDO poner coma entre el Sujeto y el Verbo' });
  }
  if (id === 'tema-leng-dos-puntos-comillas') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'DOS PUNTOS · COMILLAS · RAYA', title: 'Citas, Listas y Diálogos', left: 'Dijo: "Cuesta 2 Bs".', right: 'Frutas: manzana, uva y pera', footer: 'Dos puntos anuncian lista o cita · Raya (—) abre diálogo' });
  }
  if (id === 'tema-leng-mayusculas') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'MAYÚSCULAS Y SIGNOS ¿? ¡!', title: 'Presentación Correcta', left: 'Nombres propios: Bolivia, Mateo', right: 'Días y meses: lunes, mayo', footer: 'En español abrimos SIEMPRE con ¿ y ¡' });
  }
  if (id === 'tema-leng-siglas-numeros') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'ABREVIATURAS · SIGLAS · SÍMBOLOS', title: 'Escritura Formal', left: 'Dr. / pág. (llevan punto)', right: '50 Bs / 10 km / las ONG (sin punto)', footer: 'Los símbolos (Bs, km, kg) NO llevan punto ni plural -s' });
  }
  if (id === 'tema-leng-categorias') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'SUSTANTIVO Y ARTÍCULO', title: 'Nombra y Presenta', left: 'Colectivo: bandada (singular)', right: 'el águila blanca (femenino)', footer: 'Sustantivos en a- tónica usan "el" pero siguen siendo femeninos' });
  }
  if (id === 'tema-leng-adjetivo-pronombre') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'ADJETIVO · GRADOS Y APÓCOPE', title: 'Describe y Compara', left: 'Positivo: alto · Superlativo: altísimo', right: 'Apócope: buen día · gran libro', footer: 'No digas "más mejor" ni "la primer vez" (la primera vez)' });
  }
  if (id === 'tema-leng-determinantes') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'DETERMINANTES', title: 'Acompañan al Sustantivo', left: 'Este libro · mi mochila (80 Bs)', right: 'Ordinal: 11.° undécimo lugar', footer: 'Ordinal = orden (undécimo) · Partitivo = fracción (onceavo)' });
  }
  if (id === 'tema-leng-pronombres') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'PRONOMBRES', title: 'Reemplazan al Sustantivo', left: 'conmigo · contigo · el mío', right: 'Detrás de mí (NO "detrás mío")', footer: '"mí" y "tú" pronombre llevan tilde; "ti" NUNCA lleva tilde' });
  }
  if (id === 'tema-leng-verbo-tiempos') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'EL VERBO: TIEMPOS', title: 'Simple vs. Compuesto', left: 'Simple: Ayer compré (foto)', right: 'Imperfecto: Caminaba (video)', footer: 'Nunca añadas -s al pasado: "viniste", "comiste" (no -stes)' });
  }
  if (id === 'tema-leng-modos-verbales') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'MODOS E IRREGULARES', title: 'Realidad · Deseo · Orden', left: 'Indicativo / Subjuntivo / Imperativo', right: 'hacer → hizo · satisfacer → satisfizo', footer: 'caber → quepo · andar → anduve · prever → previó' });
  }
  if (id === 'tema-leng-verboides-adverbio') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'VERBOIDES NO CONJUGADOS', title: 'Infinitivo · Gerundio · Participio', left: 'Infinitivo: -ar/-er/-ir · Participio: -ado', right: 'Gerundio (-ando): acción simultánea', footer: 'Los verboides no tienen persona · Evita el gerundio posterior' });
  }
  if (id === 'tema-leng-adverbios') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'EL ADVERBIO INVARIABLE', title: 'Lugar · Tiempo · Modo · Cantidad', left: '✅ medio cansadas · corren rápido', right: '❌ medios cansadas · corren rápidos', footer: 'El adverbio NUNCA cambia de género ni número' });
  }
  if (id === 'tema-leng-preposiciones-conjunciones') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'PREPOSICIONES Y CONJUNCIONES', title: 'Enlaces Exactos', left: 'Sofía e Inés · siete u ocho Bs', right: '✅ con base en · de acuerdo con', footer: 'y → e ante i/hi · o → u ante o/ho · Evita "en base a"' });
  }
  if (id === 'tema-leng-concordancia-gramatical') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'CONCORDANCIA GRAMATICAL', title: 'Casos Trampa de Examen', left: 'Hubo 50 ofertas · Hace 2 años', right: 'La gente aplaudió (colectivo)', footer: '"Haber" impersonal SIEMPRE va en singular (hubo, habrá)' });
  }
  if (id === 'tema-leng-sujeto-predicado') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'SUJETO Y PREDICADO', title: 'Expreso · Tácito · Compuesto', left: 'Llegaron los alumnos (Sujeto)', right: 'Comimos salteñas (Tácito: Nosotros)', footer: 'Pregunta al verbo conjugado: ¿Quién(es) realizan la acción?' });
  }
  if (id === 'tema-leng-predicado-nominal-verbal') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'PREDICADO NOMINAL Y VOZ PASIVA', title: 'Atributo vs. Acción', left: 'Nominal: La entrada es barata', right: 'Pasiva: Fue leída por Mateo', footer: 'Verbos copulativos: ser, estar, parecer → llevan Atributo' });
  }
  if (id === 'tema-leng-complementos-verbo') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'COMPLEMENTOS DEL VERBO', title: 'OD · OI · Circunstancial', left: 'OD: un libro (lo regaló)', right: 'OI: a Sofía (le regaló)', footer: 'CC responde: ¿Dónde?, ¿Cuándo?, ¿Cómo?, ¿Cuánto?' });
  }
  if (id === 'tema-leng-oracion-compuesta') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'SIMPLE VS. COORDINADA', title: 'Cuenta los Verbos Conjugados', left: '1 verbo = Simple (Quiero ir)', right: '2+ verbos = Coordinada (y/pero/o)', footer: 'Los infinitivos (-ar/-er/-ir) NO cuentan como verbo conjugado' });
  }
  if (id === 'tema-leng-yuxtapuestas') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'ORACIONES YUXTAPUESTAS', title: 'Sin Nexo, con Puntuación', left: 'Llegué, pagué 5 Bs, salí.', right: '2+ verbos unidos por , / ; / :', footer: 'No uses palabras enlace (y, pero, porque); solo puntuación' });
  }
  if (id === 'tema-leng-subordinacion') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'SUBORDINADA SUSTANTIVA Y ADJETIVA', title: 'Proposición Dependiente', left: 'El libro [que compré] es útil', right: 'El autor cuyo libro leí', footer: '"Cuyo" indica posesión y reemplaza al incorrecto "que su"' });
  }
  if (id === 'tema-leng-subordinadas-adverbiales') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'SUBORDINADA ADVERBIAL', title: 'Causa · Condición · Concesión', left: 'Si ahorras 10 Bs (condicional)', right: 'Aunque llueva, vamos (concesiva)', footer: 'Causal (porque) · Final (para que) · Concesiva (aunque)' });
  }
  if (id === 'tema-leng-conectores') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'CONECTORES LÓGICOS', title: 'Puentes entre Ideas', left: 'Contraste: sin embargo', right: 'Causa: porque / Efecto: así que', footer: 'Elige el conector según la relación real de las frases' });
  }
  if (id === 'tema-leng-vicios-redaccion') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'VICIOS DE REDACCIÓN', title: 'Redundancia · Dequeísmo', left: '❌ Pienso de que / subir arriba', right: '✅ Pienso que / subir', footer: 'Prueba de "ESO": Pienso ESO → Pienso QUE (sin "de")' });
  }
  if (id === 'tema-leng-analogias') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'SINÓNIMOS Y ANALOGÍAS', title: 'Relación A : B :: C : D', left: 'Médico : Hospital', right: 'Docente : Colegio', footer: 'Identifica primero el tipo de relación y mantén el mismo orden' });
  }
  if (id === 'tema-leng-comprension-lectora') {
    return buildVisualCardRecipe({ theme: 'leng', badge: 'COMPRENSIÓN LECTORA', title: 'Idea Principal e Inferencia', left: 'Literal = está escrito', right: 'Inferencia = pista + lógica', footer: 'Narrativo (cuenta) · Expositivo (informa) · Argumentativo (defiende)' });
  }

  // ---- Inglés (13 temas) ----
  if (id === 'tema-eng-a1-tobe') {
    return buildVisualCardRecipe({ theme: 'eng', badge: 'ENGLISH A1 · VERB TO BE', title: 'am · is · are', left: 'I am 15 years old', right: 'She is / They are', footer: 'Age in English uses To Be (never "have")' });
  }
  if (id === 'tema-eng-a1-articles') {
    return buildVisualCardRecipe({ theme: 'eng', badge: 'ENGLISH A1 · ARTICLES', title: 'A · An · The & Plurals', left: 'a book (consonant sound)', right: 'an apple (vowel sound)', footer: 'Use "an" before vowel sounds: an hour, an umbrella' });
  }
  if (id === 'tema-eng-a1-present') {
    return buildVisualCardRecipe({ theme: 'eng', badge: 'ENGLISH A1 · PRESENT SIMPLE', title: 'Do / Does & Third Person -s', left: 'She plays / Does she play?', right: 'They play / Do they play?', footer: 'With "does", the main verb returns to base form' });
  }
  if (id === 'tema-eng-a1-vocab') {
    return buildVisualCardRecipe({ theme: 'eng', badge: 'ENGLISH A1 · ESSENTIALS', title: 'Daily Greetings & Vocab', left: 'Good morning / Thank you', right: 'Where is the school?', footer: 'Listen and repeat aloud to train your ear' });
  }
  if (id === 'tema-eng-a1-continuous') {
    return buildVisualCardRecipe({ theme: 'eng', badge: 'ENGLISH A1+ · CONTINUOUS', title: 'am/is/are + verb-ING', left: 'I study (routine)', right: 'I am studying (right now)', footer: 'Signals: now, right now, at the moment' });
  }
  if (id === 'tema-eng-a1-there-is') {
    return buildVisualCardRecipe({ theme: 'eng', badge: 'ENGLISH A1+ · EXISTENCE', title: 'There is vs. There are', left: 'There is a book (singular)', right: 'There are 3 books (plural)', footer: 'Use "much" for uncountables and "many" for countables' });
  }
  if (id === 'tema-eng-a1-wh') {
    return buildVisualCardRecipe({ theme: 'eng', badge: 'ENGLISH A1+ · WH-QUESTIONS', title: 'Who · What · Where · When', left: 'Where = lugar · When = tiempo', right: 'my · your · his · her', footer: 'Order: Wh-word + auxiliary + subject + verb' });
  }
  if (id === 'tema-eng-a2-past') {
    return buildVisualCardRecipe({ theme: 'eng', badge: 'ENGLISH A2 · PAST SIMPLE', title: 'Regular -ed & Irregulars', left: 'go → went · eat → ate', right: 'Did you go? (base verb)', footer: 'With "did/didn’t", keep the verb in base form' });
  }
  if (id === 'tema-eng-a2-prep') {
    return buildVisualCardRecipe({ theme: 'eng', badge: 'ENGLISH A2 · PREPOSITIONS', title: 'IN · ON · AT Pyramid', left: 'IN months/years · ON days', right: 'AT exact hour (at 7:00)', footer: 'Big (IN) → Medium (ON) → Exact (AT)' });
  }
  if (id === 'tema-eng-a2-future') {
    return buildVisualCardRecipe({ theme: 'eng', badge: 'ENGLISH A2 · FUTURE', title: 'Going to vs. Will', left: 'Plan → I am going to study', right: 'Promise → I will help you', footer: 'Both are followed by the base form of the verb' });
  }
  if (id === 'tema-eng-b1-modals') {
    return buildVisualCardRecipe({ theme: 'eng', badge: 'ENGLISH B1 · MODAL VERBS', title: 'Can · Should · Must', left: 'should (advice)', right: 'must (strong rule)', footer: 'Never add "to" or "-s" after a modal verb' });
  }
  if (id === 'tema-eng-b1-comparatives') {
    return buildVisualCardRecipe({ theme: 'eng', badge: 'ENGLISH B1 · COMPARATIVES', title: '-er / more vs. -est / most', left: 'taller than (short adj.)', right: 'more interesting than', footer: 'Irregulars: good → better → best' });
  }
  if (id === 'tema-eng-b1-false-friends') {
    return buildVisualCardRecipe({ theme: 'eng', badge: 'ENGLISH B1 · FALSE FRIENDS', title: 'Don’t Translate Literally!', left: 'actually = en realidad', right: 'library = biblioteca', footer: 'bookstore = librería · currently = actualmente' });
  }

  // ---- Hebreo (12 temas) ----
  if (id === 'tema-heb-alefbet') {
    return buildVisualCardRecipe({ theme: 'heb', badge: 'ALEF-BET · DERECHA ← IZQUIERDA', title: 'שָׁלוֹם ←', left: 'שׁ (derecha = SH)', right: 'שׂ (izquierda = S)', footer: 'Alef (א) y Ayin (ע) son silenciosas y llevan vocal', rtl: true });
  }
  if (id === 'tema-heb-sofit') {
    return buildVisualCardRecipe({ theme: 'heb', badge: '5 LETRAS SOFIT (FINALES)', title: 'ך ם ן ף ץ', left: 'מ (media) → ם (final)', right: 'ם cuadrada vs. ס redonda', footer: 'Solo cambian de forma al final; su sonido es el mismo', rtl: true });
  }
  if (id === 'tema-heb-begadkefat') {
    return buildVisualCardRecipe({ theme: 'heb', badge: 'BEGADKEFAT Y DAGESH', title: 'בּ / ב · כּ / כ · פּ / פ', left: 'בּ = B · כּ = K · פּ = P', right: 'ב = V · כ = J · פ = F', footer: 'El punto Dagesh adentro endurece el sonido', rtl: true });
  }
  if (id === 'tema-heb-niqqud') {
    return buildVisualCardRecipe({ theme: 'heb', badge: 'VOCALES NIQQUD', title: 'אָ אַ · אֶ אֵ · אִ · אֹ · אֻ', left: 'A (T) · E (..)', right: 'I (.) · O (punto arriba)', footer: 'Primero lee la consonante y luego su vocal', rtl: true });
  }
  if (id === 'tema-heb-sheva') {
    return buildVisualCardRecipe({ theme: 'heb', badge: 'SÍLABAS Y EL SHEVÁ (אְ)', title: 'שְׁמַע · בְּרֵאשִׁית', left: 'Shevá vocal al inicio = e', right: 'Shevá mudo cierra sílaba', footer: 'Dos puntos verticales debajo de la letra', rtl: true });
  }
  if (id === 'tema-heb-lectura') {
    return buildVisualCardRecipe({ theme: 'heb', badge: 'LECTURA REAL', title: 'שָׁלוֹם · סֶלָה · אֱמֶת', left: 'Shalom = Paz', right: 'Emet = Verdad', footer: 'Selah = Pausa y medita con gozo', rtl: true });
  }
  if (id === 'tema-heb-vocab') {
    return buildVisualCardRecipe({ theme: 'heb', badge: 'VOCABULARIO BÍBLICO Y MODERNO', title: 'בֹּקֶר טוֹב · תּוֹדָה', left: 'Boker Tov = Buenos días', right: 'Todá Rabá = Muchas gracias', footer: 'Or (אוֹר) = Luz · Mayim (מַיִם) = Agua', rtl: true });
  }
  if (id === 'tema-heb-prefijos') {
    return buildVisualCardRecipe({ theme: 'heb', badge: '4 PREFIJOS INSEPARABLES', title: 'הַ · וְ · בְּ · לְ', left: 'הַ־ (el/la) · וְ־ (y)', right: 'בְּ־ (en) · לְ־ (a/para)', footer: 'Se pegan directo al inicio derecho de la palabra', rtl: true });
  }
  if (id === 'tema-heb-plurales') {
    return buildVisualCardRecipe({ theme: 'heb', badge: 'GÉNERO Y PLURALES', title: '־ִים (-im) / ־וֹת (-ot)', left: 'Masculino: -im (סְפָרִים)', right: 'Femenino: -ot (תּוֹרוֹת)', footer: 'Muchos femeninos terminan en -ah (־ָה) en singular', rtl: true });
  }
  if (id === 'tema-heb-shoresh') {
    return buildVisualCardRecipe({ theme: 'heb', badge: 'RAÍZ DE 3 LETRAS (SHORESH)', title: 'ש-ל-ם · כ-ת-ב', left: 'שָׁלוֹם (paz) · שָׁלֵם (entero)', right: 'כָּתַב (escribió) · מִכְתָּב', footer: 'Reconoce 3 consonantes y entiendes toda la familia', rtl: true });
  }
  if (id === 'tema-heb-numeros') {
    return buildVisualCardRecipe({ theme: 'heb', badge: 'NÚMEROS Y SALUDOS', title: 'אֶחָד · שְׁנַיִם · שָׁלוֹשׁ', left: '1 Ejad · 2 Shnayim', right: '3 Shalosh · 4 Arba · 5 Jamesh', footer: 'Shemá Yisrael: Adonai Ejad (Uno)', rtl: true });
  }
  if (id === 'tema-heb-bendiciones') {
    return buildVisualCardRecipe({ theme: 'heb', badge: 'BERAJOT Y FRASES DE TORÁ', title: 'בָּרוּךְ אַתָּה ה׳', left: 'Shabat Shalom!', right: 'Jazak Ve’ematz!', footer: 'Esfuérzate y sé valiente — Josué 1:9', rtl: true });
  }

  // ---- Parashá Semanal (54 porciones automáticas desde parashaCycleData) ----
  if (id.startsWith('parasha-')) {
    const p = getParashaById(id);
    if (p) {
      return buildVisualCardRecipe({
        theme: 'parasha',
        badge: `PARASHÁ #${p.number} · ${p.bookName.toUpperCase()}`,
        title: `${p.nameEs} · ${p.nameHe}`,
        left: `"${p.meaningEs}"`,
        arrow: '📜',
        right: p.torahRef,
        footer: `Haftará: ${p.haftaraRef} · Brit Hadashá: ${p.britHadashaRef}`
      });
    }
  }

  return undefined;
}
