#!/usr/bin/env node
/**
 * Fábrica de Lecciones Ricas "Cero Saltos" de FÍSICA con DeepSeek API
 * -------------------------------------------------------------------
 * Uso:
 *   node scripts/generate-rich-physics-lessons.mjs
 *   node scripts/generate-rich-physics-lessons.mjs --camp=camp-fis-magnitudes
 *
 * Lee VITE_DEEPSEEK_API_KEY desde .env y genera src/data/richLessons/campFisica.ts
 * con los 30 temas completos, verticales, en contexto Bolivia (Bs.) y con SVG exacto.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const CURRICULUM_PATH = path.join(ROOT_DIR, 'src', 'domain', 'services', 'campsCurriculumService.ts');
const OUTPUT_PATH = path.join(ROOT_DIR, 'src', 'data', 'richLessons', 'campFisica.ts');

const PHYSICS_DIAGRAMS = {
  'tema-niv-fis-magnitudes': {
    url: 'svg://metric-stairs?from=km&to=m&family=length',
    caption: 'Escalera de longitud: bajar de km a m multiplica por 1000 (3.5 km = 3500 m).'
  },
  'tema-niv-fis-longitud-cm': {
    url: 'svg://metric-stairs?from=m&to=cm&family=length',
    caption: 'Escalera de longitud pequeña: 1 m = 100 cm (2.4 m = 240 cm).'
  },
  'tema-niv-fis-tiempo': {
    url: 'svg://number-line?start=0&jump=180&label=3+min+%C3%97+60+%3D+180+s',
    caption: 'Reloj en base 60: 3 minutos multiplicados por 60 segundos dan 180 s.'
  },
  'tema-niv-fis-tiempo-horas': {
    url: 'svg://number-line?start=0&jump=7200&label=2+h+%C3%97+3600+%3D+7200+s',
    caption: 'Reloj en horas: 1 hora son 3600 s, así que 2 h = 7200 s.'
  },
  'tema-niv-fis-masa': {
    url: 'svg://metric-stairs?from=kg&to=g&family=mass',
    caption: 'Escalera de masa: 1 kg equivale a 1000 g (2.5 kg = 2500 g).'
  },
  'tema-niv-fis-masa-tonelada': {
    url: 'svg://metric-stairs?from=t&to=kg&family=mass',
    caption: 'Masa grande: 1 tonelada equivale a 1000 kg (4 t = 4000 kg).'
  },
  'tema-niv-fis-masa-volumen': {
    url: 'svg://physics-fluid?mode=density&a=2+L&b=2000+mL&c=1+L+%3D+1000+mL',
    caption: 'Volumen cotidiano: 1 Litro equivale a 1000 mL (o 1000 cm³), así que 2 L = 2000 mL.'
  },
  'tema-niv-fis-volumen-m3': {
    url: 'svg://physics-fluid?mode=density&a=3+m%C2%B3&b=3000+L&c=1+m%C2%B3+%3D+1000+L',
    caption: 'Volumen grande: 1 metro cúbico (m³) guarda 1000 Litros, así que 3 m³ = 3000 L.'
  },
  'tema-niv-fis-masa-vs-peso': {
    url: 'svg://physics-free-body?m=40+kg&w=W+%3D+400+N&up=Tierra+g%3D10&mu=Luna%3A+m%3D40kg',
    caption: 'Tu masa (40 kg) no cambia en la Luna, pero en la Tierra (g = 10) tu peso es W = 400 N.'
  },
  'tema-niv-fis-notacion-cientifica': {
    url: 'svg://number-line?start=0&jump=3&label=3+%C3%97+10%E2%81%B5+%3D+300+000',
    caption: 'Notación científica positiva: 300 000 tiene 5 ceros después del 3, así que se escribe 3 × 10⁵.'
  },
  'tema-niv-fis-notacion-negativa': {
    url: 'svg://number-line?start=0&jump=4&label=4+%C3%97+10%E2%81%BB%C2%B3+%3D+0.004',
    caption: 'Notación científica negativa: en 0.004 la coma salta 3 lugares a la derecha → 4 × 10⁻³.'
  },
  'tema-niv-fis-notacion-despeje': {
    url: 'svg://equation-balance?left=v+%C2%B7+t&right=d&hint=Despeja+t+%3D+d+%2F+v',
    caption: 'Balanza de despeje: lo que multiplica a un lado (v) pasa dividiendo al otro (t = d / v).'
  },
  'tema-niv-fis-vec-1d': {
    url: 'svg://physics-forces-1d?f1=18+N&f2=7+N&res=11+N+der',
    caption: 'Fuerzas opuestas de 18 N (derecha) y 7 N (izquierda): se restan y ganan 11 N a la derecha.'
  },
  'tema-niv-fis-vectores': {
    url: 'svg://vector-2d?fx=3&fy=4&label=R%3D5+N',
    caption: 'Vectores perpendiculares de 3 N y 4 N: por Pitágoras la resultante mide R = 5 N.'
  },
  'tema-niv-fis-vec-comp': {
    url: 'svg://vector-2d?fx=10&fy=17.3&label=F%3D20+N+(60%C2%B0)',
    caption: 'Fuerza de 20 N a 60°: su sombra horizontal es Fx = 20·cos(60°) = 10 N.'
  },
  'tema-niv-fis-vec-suma-analitica': {
    url: 'svg://vector-2d?fx=6&fy=8&label=R%3D10+N',
    caption: 'Con Rx = 6 N y Ry = 8 N, Pitágoras nos da la resultante final R = 10 N.'
  },
  'tema-niv-fis-dist-desp': {
    url: 'svg://number-line?start=0&jump=50&label=50m+ida+-+20m+vuelta+%3D+30m',
    caption: 'Avanzas 50 m y regresas 20 m: distancia total = 70 m, desplazamiento neto = 30 m.'
  },
  'tema-niv-fis-mru-basico': {
    url: 'svg://physics-motion?mode=mru&v=15+m%2Fs&t=4+s&d=60+m',
    caption: 'MRU distancia: a v = 15 m/s constante durante t = 4 s, recorres d = 60 m.'
  },
  'tema-niv-fis-mru-velocidad-tiempo': {
    url: 'svg://physics-motion?mode=mru&v=20+m%2Fs&t=6+s&d=120+m',
    caption: 'MRU velocidad: si recorres d = 120 m en t = 6 s, tu velocidad es v = 120 ÷ 6 = 20 m/s.'
  },
  'tema-niv-fis-cinematica': {
    url: 'svg://physics-motion?mode=mru&v=20+m%2Fs&t=5+s&d=100+m',
    caption: 'A v = 20 m/s constante (72 km/h ÷ 3.6) durante t = 5 s, el móvil recorre d = 100 m.'
  },
  'tema-niv-fis-acel-concepto': {
    url: 'svg://physics-motion?mode=mruv&v=0+%E2%86%92+12+m%2Fs&t=3+s&d=4+m%2Fs%C2%B2',
    caption: 'Acelerar a 4 m/s² significa que en 3 s la velocidad sube de 0 a 12 m/s.'
  },
  'tema-niv-fis-mruv': {
    url: 'svg://physics-motion?mode=mruv&v=0+%E2%86%92+12+m%2Fs&t=3+s&d=4+m%2Fs%C2%B2',
    caption: 'Velocidad final: partiendo del reposo con a = 4 m/s² durante 3 s, alcanza vf = 12 m/s.'
  },
  'tema-niv-fis-mruv-distancia': {
    url: 'svg://physics-motion?mode=mruv&v=a+%3D+4+m%2Fs%C2%B2&t=3+s&d=18+m',
    caption: 'Distancia acelerada: con a = 4 m/s² y t = 3 s desde el reposo, d = ½(4)(3²) = 18 m.'
  },
  'tema-niv-fis-mruv-frenado': {
    url: 'svg://physics-motion?mode=mruv&v=20+%E2%86%92+0+m%2Fs&t=4+s&d=-5+m%2Fs%C2%B2',
    caption: 'Frenado: si vas a 20 m/s y pierdes 5 m/s cada segundo, te detienes en t = 4 s.'
  },
  'tema-niv-fis-caida-libre': {
    url: 'svg://physics-motion?mode=fall&v=10+m%2Fs%C2%B2&t=3+s&d=45+m',
    caption: 'En 3 s de caída libre (g = 10 m/s²), el objeto cae h = 45 m.'
  },
  'tema-niv-fis-tiro-vert': {
    url: 'svg://physics-motion?mode=up&v=30+m%2Fs&t=3+s&d=6+s+vuelo',
    caption: 'Lanzado hacia arriba con v₀ = 30 m/s, sube en ts = 3 s y su tiempo total de vuelo es 6 s.'
  },
  'tema-niv-fis-tiro-altura': {
    url: 'svg://physics-motion?mode=up&v=30+m%2Fs&t=3+s&d=45+m',
    caption: 'Altura máxima: con v₀ = 30 m/s, alcanza h máx = 30² ÷ 20 = 45 m.'
  },
  'tema-niv-fis-parabolico': {
    url: 'svg://projectile-motion?v0=15+m%2Fs&angle=0&h=30+m',
    caption: 'Tiro horizontal: sale a vx = 15 m/s y en 2 s avanza x = 30 m mientras cae por la gravedad.'
  },
  'tema-niv-fis-parabolico-oblicuo': {
    url: 'svg://projectile-motion?v0=20+m%2Fs&angle=30&h=h_max',
    caption: 'Tiro oblicuo: con v₀ = 20 m/s a 30°, vy = 20·sen(30°) = 10 m/s y sube en 1 s.'
  },
  'tema-niv-fis-estatica': {
    url: 'svg://physics-free-body?m=6+kg&w=W+%3D+60+N&up=T+%3D+60+N',
    caption: 'Bloque de 6 kg en reposo: su peso es W = 60 N y la tensión T lo equilibra con 60 N.'
  },
  'tema-niv-fis-dinamica': {
    url: 'svg://physics-free-body?m=4+kg&w=40+N&up=F+%3D+24+N&mu=a+%3D+6+m%2Fs%C2%B2',
    caption: 'Fuerza neta F = 24 N sobre m = 4 kg produce aceleración a = 6 m/s².'
  },
  'tema-niv-fis-rozamiento': {
    url: 'svg://physics-free-body?m=5+kg&w=N+%3D+50+N&up=fr+%3D+15+N&mu=%CE%BC+%3D+0.3',
    caption: 'Caja de 5 kg (Normal N = 50 N) con coeficiente μ = 0.3 genera fricción fr = 15 N.'
  },
  'tema-niv-fis-plano-inclinado': {
    url: 'svg://inclined-plane?angle=30&mass=4+kg&f=Wx+%3D+20+N',
    caption: 'Bloque de 4 kg (W = 40 N) en rampa de 30°: desliza con Wx = 40·sen(30°) = 20 N.'
  },
  'tema-niv-fis-trabajo-pot': {
    url: 'svg://physics-free-body?m=F+%3D+30+N&w=W+%3D+120+J&up=d+%3D+4+m',
    caption: 'Trabajo mecánico: una fuerza de 30 N moviendo una caja 4 m realiza W = 120 J.'
  },
  'tema-niv-fis-potencia-mec': {
    url: 'svg://physics-free-body?m=W+%3D+120+J&w=t+%3D+4+s&up=P+%3D+30+W',
    caption: 'Potencia mecánica: realizar W = 120 J en t = 4 s desarrolla una potencia P = 30 W.'
  },
  'tema-niv-fis-energia': {
    url: 'svg://physics-energy?mode=ec-ep&m=2+kg&v=6+m%2Fs&ec=36+J',
    caption: 'Objeto de 2 kg viajando a 6 m/s tiene energía cinética Ec = 36 J.'
  },
  'tema-niv-fis-conservacion': {
    url: 'svg://physics-energy?mode=cons&m=20+m&v=20+m%2Fs&ec=Ep+%3D+Ec',
    caption: 'Sin fricción, al caer desde h = 20 m toda la Ep se transforma en Ec con v = 20 m/s.'
  },
  'tema-niv-fis-dens-pres': {
    url: 'svg://physics-fluid?mode=density&a=m+%3D+20+g&b=V+%3D+4+cm%C2%B3&c=%CF%81+%3D+5+g%2Fcm%C2%B3',
    caption: '20 g de masa en 4 cm³ de volumen tienen densidad ρ = 5 g/cm³.'
  },
  'tema-niv-fis-presion-solida': {
    url: 'svg://physics-free-body?m=A+%3D+2+m%C2%B2&w=F+%3D+100+N&up=P+%3D+50+Pa',
    caption: 'Fuerza de 100 N apoyada sobre un área de 2 m² produce una presión P = 50 Pa.'
  },
  'tema-niv-fis-fluidos': {
    url: 'svg://physics-fluid?mode=hydro&a=h+%3D+4+m&b=P+%3D+40+kPa&c=Agua+1000',
    caption: 'A h = 4 m de profundidad en agua (1000 kg/m³), la presión hidrostática es 40 kPa.'
  },
  'tema-niv-fis-pascal': {
    url: 'svg://physics-fluid?mode=pascal&a=20+N&b=2+cm%C2%B2&c=100+N&d=10+cm%C2%B2',
    caption: 'Prensa hidráulica: 20 N en 2 cm² se multiplican a 100 N en el pistón de 10 cm².'
  },
  'tema-niv-fis-termodinamica': {
    url: 'svg://physics-thermal?mode=scales&c=27+%C2%B0C&k=300+K',
    caption: 'Conversión térmica: 27 °C + 273 = 300 K.'
  },
  'tema-niv-fis-calor-sens': {
    url: 'svg://physics-thermal?mode=heat&c=100+g&k=30+%C2%B0C&q=3000+cal',
    caption: 'Calentar 100 g de agua en ΔT = 30 °C requiere Q = 3000 cal.'
  },
  'tema-niv-fis-gases-ideales': {
    url: 'svg://physics-fluid?mode=boyle&a=2+atm+%C2%B7+6+L&b=V%E2%82%82+%3D+3+L&c=P%E2%82%82+%3D+4+atm',
    caption: 'Ley de Boyle: comprimir de 6 L a 3 L duplica la presión de 2 atm a 4 atm.'
  },
  'tema-niv-fis-coulomb': {
    url: 'svg://physics-circuits?mode=coulomb&r1=F+%3D+20+N&r2=2r&req=5+N',
    caption: 'Ley de Coulomb: si la distancia se duplica (2r), la fuerza de 20 N baja 4 veces a 5 N.'
  },
  'tema-niv-fis-electricidad': {
    url: 'svg://ohm-circuit?v=12+V&r=4+%CE%A9&i=3+A',
    caption: 'Ley de Ohm: con V = 12 V y R = 4 Ω, circula una corriente I = 3 A.'
  },
  'tema-niv-fis-circuitos': {
    url: 'svg://physics-circuits?mode=parallel&r1=6+%CE%A9&r2=3+%CE%A9&req=2+%CE%A9',
    caption: 'Resistencias de 6 Ω y 3 Ω en paralelo equivalen a Req = 2 Ω.'
  },
  'tema-niv-fis-pot-opt': {
    url: 'svg://ohm-circuit?v=220+V&r=I+%3D+2+A&i=P+%3D+440+W',
    caption: 'Foco de 220 V con corriente I = 2 A consume una potencia P = 440 W.'
  },
  'tema-niv-fis-ondas': {
    url: 'svg://physics-optic-wave?mode=wave&lambda=2+m&freq=5+Hz',
    caption: 'Onda con longitud λ = 2 m y frecuencia f = 5 Hz viaja a v = 10 m/s.'
  },
  'tema-niv-fis-ondas-optica': {
    url: 'svg://physics-optic-wave?mode=mirror&angle=35&lambda=2+m&freq=5+Hz',
    caption: 'Ley de Reflexión en espejo plano: si incide a θᵢ = 35°, se refleja a θᵣ = 35°.'
  }
};

function loadEnvKey() {
  if (process.env.DEEPSEEK_API_KEY) return process.env.DEEPSEEK_API_KEY.trim();
  if (process.env.VITE_DEEPSEEK_API_KEY) return process.env.VITE_DEEPSEEK_API_KEY.trim();
  for (const envName of ['.env.local', '.env']) {
    const envPath = path.join(ROOT_DIR, envName);
    if (!fs.existsSync(envPath)) continue;
    const raw = fs.readFileSync(envPath, 'utf8');
    const match = raw.match(/^(?:VITE_)?DEEPSEEK_API_KEY\s*=\s*(.+)$/m);
    if (match) return match[1].trim().replace(/^['"]|['"]$/g, '');
  }
  return '';
}

function extractSingleQuotedField(block, fieldName) {
  const regex = new RegExp(`${fieldName}:\\s*'((?:\\\\'|[^'])*)'`);
  const match = block.match(regex);
  if (!match) return '';
  return match[1].replace(/\\'/g, "'").replace(/\\\\/g, '\\');
}

function extractPhysicsTopicsFromCurriculum() {
  const txt = fs.readFileSync(CURRICULUM_PATH, 'utf8');
  const start = txt.indexOf('camp-fis-magnitudes');
  const end = txt.indexOf('tema-niv-qui-materia', start);
  const fisChunk = txt.slice(start, end);
  const blocks = fisChunk.split(/\{\s*\r?\n\s*id:/g).slice(1);

  const topics = [];
  for (const rawBlock of blocks) {
    const idMatch = rawBlock.match(/^\s*'([^']+)'/);
    if (!idMatch) continue;
    const id = idMatch[1];
    const campId = extractSingleQuotedField(rawBlock, 'campId');
    if (!campId || !campId.startsWith('camp-fis-')) continue;
    topics.push({
      id,
      campId,
      title: extractSingleQuotedField(rawBlock, 'title'),
      subtitle: extractSingleQuotedField(rawBlock, 'subtitle'),
      microLessonSummary: extractSingleQuotedField(rawBlock, 'microLessonSummary'),
      goldenRule: extractSingleQuotedField(rawBlock, 'goldenRule'),
      mashalAnalogy: extractSingleQuotedField(rawBlock, 'mashalAnalogy'),
      workedExample: extractSingleQuotedField(rawBlock, 'workedExample'),
      topTrapWarning: extractSingleQuotedField(rawBlock, 'topTrapWarning')
    });
  }
  return topics;
}

const SYSTEM_PROMPT = `Eres un Arquitecto Pedagógico y Profe de Física súper paciente, divertido y cercano para niños y jóvenes de colegio en Bolivia (plataforma SELAH, Método Mashal).
Tu misión es escribir una LECCIÓN ULTRA-DETALLADA, MUY DESPACITO Y SIN SALTOS, con lenguaje sencillo y entendible para chicos de 10 a 16 años, sin saltarte ningún paso físico ni matemático.

REGLAS PEDAGÓGICAS Y TÉCNICAS OBLIGATORIAS:
1. Devuelve EXCLUSIVAMENTE un objeto JSON válido (sin markdown, sin bloques \`\`\`json).
2. Usa KaTeX inline ($...$) o en bloque ($$...$$) para TODA expresión física/matemática. En JSON escapa barras invertidas como \\\\.
3. Lenguaje para niños y jóvenes: explica cada palabra rara (como "magnitud", "densidad", "presión", "vector") con cosas cotidianas de Bolivia (comprar 1 kg de arroz en el mercado, una botella de refresco de 2 L, viajar a la Luna, pisar la nieve con raquetas, facturas en Bs.).
4. Contexto local de Bolivia: cualquier ejemplo de dinero, compras, tarifas o facturas DEBE estar en Bolivianos (Bs. / Bs), NUNCA en dólares.
5. PROHIBIDO usar códigos internos (como "1.1-1.5:", "(CERO SALTOS)", "Puente previo") en los textos para el estudiante.
6. EXPLICACIONES VERTICALES (siempre hacia abajo): nunca amontones pasos en una sola línea horizontal ni separes fórmulas con "·" en una línea larga. Separa cada paso en su propio renglón (\\n) y usa $$...$$ para ecuaciones clave.
7. REGLA CRÍTICA DE COHERENCIA VISUAL: en "comic.profeExplain" DEBES usar EXACTAMENTE los mismos números, ángulos, fórmulas y resultado que aparecen en el pie de figura del gráfico SVG asignado.
7. Estructura JSON exacta requerida:
{
  "realWorldHook": "2-3 oraciones concretas y motivadoras de dónde aparece este tema en la vida real en Bolivia.",
  "comic": {
    "mateoAsk": "Pregunta sincera de Mateo (alumno) mostrando la duda o confusión más común.",
    "profeExplain": "Explicación clara de Profe Selah usando una analogía Mashal Y los números exactos del gráfico SVG.",
    "mateoAha": "Frase corta de Mateo cuando le cae el veinte (momento ¡Ajá!)."
  },
  "detailedSteps": [
    {
      "badge": "1️⃣ Paso clave corto",
      "title": "Idea o fórmula central del paso (con $LaTeX$)",
      "detail": "Explicación vertical clara en 2-3 líneas (usando \\n entre subpasos), con **negritas** en lo clave."
    }
  ],
  "progressiveExamples": [
    {
      "level": "BASICO",
      "title": "Título corto del ejemplo básico",
      "problemLatex": "Enunciado claro del ejercicio básico con $LaTeX$.",
      "stepsLatex": ["Paso 1 vertical...", "Paso 2 vertical...", "Paso 3 vertical..."],
      "finalAnswerLatex": "Respuesta final exacta con $LaTeX$"
    },
    {
      "level": "EXAMEN",
      "title": "Título corto del ejemplo nivel examen",
      "problemLatex": "Enunciado de problema aplicado o con trampa típica de examen.",
      "stepsLatex": ["Paso 1...", "Paso 2...", "Paso 3..."],
      "finalAnswerLatex": "Respuesta final exacta con $LaTeX$"
    }
  ],
  "trapComparison": {
    "wrongTitle": "Error típico",
    "wrongLatex": "Ejemplo concreto del error en $LaTeX$",
    "rightTitle": "Forma correcta",
    "rightLatex": "Mismo ejemplo resuelto bien en $LaTeX$",
    "whyItHappens": "Explicación breve y empática de por qué ocurre este error y cómo evitarlo."
  },
  "miniCheck": {
    "prompt": "⚡ Pregunta rápida conceptual (sin nota) con $LaTeX$",
    "options": ["Opción A", "Opción B", "Opción C"],
    "correctIndex": 0,
    "successFeedback": "Felicitación breve explicando por qué acertó.",
    "retryFeedback": "Pista amable sin regañar."
  },
  "extraMiniChecks": [
    {
      "prompt": "⚡ Segundo calentamiento rápido (un paso más retador) con $LaTeX$",
      "options": ["Opción A", "Opción B", "Opción C"],
      "correctIndex": 1,
      "successFeedback": "Felicitación breve.",
      "retryFeedback": "Pista amable."
    }
  ],
  "funSuccessMessages": ["Mensaje corto 1", "Mensaje corto 2", "Mensaje corto 3"],
  "funErrorMessages": ["Mensaje empático 1:", "Mensaje empático 2:"]
}
Incluye 3 a 4 elementos en detailedSteps, exactamente 2 en progressiveExamples (BASICO y EXAMEN), 3 opciones en cada miniCheck y 1 elemento en extraMiniChecks.`;

async function callDeepSeek(apiKey, topic, diagram) {
  const userPrompt = `Genera la lección rica de Física para:
- topicId: ${topic.id}
- Título: ${topic.title}
- Subtítulo: ${topic.subtitle}
- Resumen: ${topic.microLessonSummary}
- Regla de Oro: ${topic.goldenRule}
- Analogía Mashal: ${topic.mashalAnalogy}
- Ejemplo base: ${topic.workedExample}
- Trampa típica: ${topic.topTrapWarning}
- Gráfico SVG asignado (${diagram.url}): "${diagram.caption}"
IMPORTANTE: En comic.profeExplain usa EXACTAMENTE los números/fórmulas del gráfico SVG asignado.`;

  const resp = await fetch('https://api.deepseek.com/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      temperature: 0.35,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userPrompt }
      ]
    })
  });
  if (!resp.ok) {
    throw new Error(`DeepSeek HTTP ${resp.status}: ${await resp.text()}`);
  }
  const data = await resp.json();
  const content = data?.choices?.[0]?.message?.content || '{}';
  return JSON.parse(content);
}

async function main() {
  const apiKey = loadEnvKey();
  if (!apiKey) {
    console.error('Falta VITE_DEEPSEEK_API_KEY o DEEPSEEK_API_KEY en .env');
    process.exit(1);
  }
  const topics = extractPhysicsTopicsFromCurriculum();
  console.log(`Encontrados ${topics.length} temas de Física en campsCurriculumService.ts`);

  const results = {};
  const batchSize = 5;
  for (let i = 0; i < topics.length; i += batchSize) {
    const batch = topics.slice(i, i + batchSize);
    console.log(`Generando lote ${Math.floor(i / batchSize) + 1}/${Math.ceil(topics.length / batchSize)} (${batch.map(t => t.id).join(', ')})...`);
    const settled = await Promise.all(
      batch.map(async topic => {
        const diagram = PHYSICS_DIAGRAMS[topic.id];
        if (!diagram) throw new Error(`Falta diagrama SVG para ${topic.id}`);
        const raw = await callDeepSeek(apiKey, topic, diagram);
        return {
          topicId: topic.id,
          realWorldHook: String(raw.realWorldHook || '').trim(),
          comic: {
            mateoAsk: String(raw.comic?.mateoAsk || '').trim(),
            profeExplain: String(raw.comic?.profeExplain || '').trim(),
            mateoAha: String(raw.comic?.mateoAha || '').trim()
          },
          visualDiagramUrl: diagram.url,
          visualDiagramCaption: diagram.caption,
          detailedSteps: (raw.detailedSteps || []).map(s => ({
            badge: String(s.badge || '').trim(),
            title: String(s.title || '').trim(),
            detail: String(s.detail || '').trim()
          })),
          progressiveExamples: (raw.progressiveExamples || []).map(ex => ({
            level: ex.level === 'EXAMEN' ? 'EXAMEN' : 'BASICO',
            title: String(ex.title || '').trim(),
            problemLatex: String(ex.problemLatex || '').trim(),
            stepsLatex: (ex.stepsLatex || []).map(st => String(st).trim()),
            finalAnswerLatex: String(ex.finalAnswerLatex || '').trim()
          })),
          trapComparison: raw.trapComparison
            ? {
                wrongTitle: String(raw.trapComparison.wrongTitle || '').trim(),
                wrongLatex: String(raw.trapComparison.wrongLatex || '').trim(),
                rightTitle: String(raw.trapComparison.rightTitle || '').trim(),
                rightLatex: String(raw.trapComparison.rightLatex || '').trim(),
                whyItHappens: String(raw.trapComparison.whyItHappens || '').trim()
              }
            : undefined,
          miniCheck: {
            prompt: String(raw.miniCheck?.prompt || '').trim(),
            options: (raw.miniCheck?.options || []).map(o => String(o).trim()),
            correctIndex: Number(raw.miniCheck?.correctIndex ?? 0),
            successFeedback: String(raw.miniCheck?.successFeedback || '').trim(),
            retryFeedback: String(raw.miniCheck?.retryFeedback || '').trim()
          },
          extraMiniChecks: Array.isArray(raw.extraMiniChecks)
            ? raw.extraMiniChecks.map(chk => ({
                prompt: String(chk.prompt || '').trim(),
                options: (chk.options || []).map(o => String(o).trim()),
                correctIndex: Number(chk.correctIndex ?? 0),
                successFeedback: String(chk.successFeedback || '').trim(),
                retryFeedback: String(chk.retryFeedback || '').trim()
              }))
            : [],
          funSuccessMessages:
            Array.isArray(raw.funSuccessMessages) && raw.funSuccessMessages.length > 0
              ? raw.funSuccessMessages.map(m => String(m).trim())
              : ['¡Excelente trabajo!', '¡Lo dominaste paso a paso!', '¡Sigue así!'],
          funErrorMessages:
            Array.isArray(raw.funErrorMessages) && raw.funErrorMessages.length > 0
              ? raw.funErrorMessages.map(m => String(m).trim())
              : ['¡Casi! Revisa la Regla de Oro:', '¡Ánimo! Mira este detalle clave:']
        };
      })
    );
    for (const lesson of settled) {
      results[lesson.topicId] = lesson;
    }
  }

  const tsContent = `import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas "Cero Saltos" generadas con DeepSeek y auditadas para la Escuela de Física (30 temas completos).
 * Archivo generado por scripts/generate-rich-physics-lessons.mjs
 */
export const CAMP_FISICA_LESSONS: Record<string, RichCampLessonContent> = ${JSON.stringify(results, null, 2)};
`;

  fs.writeFileSync(OUTPUT_PATH, tsContent, 'utf8');
  console.log(`✅ Generadas ${Object.keys(results).length} lecciones de Física en ${OUTPUT_PATH}`);
}

main().catch(err => {
  console.error('❌ Error:', err);
  process.exit(1);
});
