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
  'column-math'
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
    ${
      safeVal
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
    return renderColumnMathSvg(
      Number(params.get('a') || '268'),
      Number(params.get('b') || '157'),
      params.get('op') === '-' ? '-' : '+',
      params.get('ans') === '1',
      params.get('trick') === '1'
    );
  }

  return null;
}

function renderColumnMathSvg(
  aRaw: number,
  bRaw: number,
  op: '+' | '-',
  showAnswer: boolean,
  trick: boolean
): string {
  const a = Math.max(0, Math.round(Number.isFinite(aRaw) ? aRaw : 268));
  const b = Math.max(0, Math.round(Number.isFinite(bRaw) ? bRaw : 157));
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
      `<rect x="${x}" y="${y}" width="${cellSize - 2}" height="${cellSize - 2}" rx="3" fill="${
        isFilled ? '#10b981' : '#f1f5f9'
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
