#!/usr/bin/env node
/**
 * Fábrica de Lecciones Ricas "Cero Saltos" de QUÍMICA con DeepSeek API
 * -------------------------------------------------------------------
 * Uso:
 *   node scripts/generate-rich-chemistry-lessons.mjs
 *
 * Lee VITE_DEEPSEEK_API_KEY desde .env y genera src/data/richLessons/campQuimica.ts
 * con los 34 temas completos, verticales, en contexto Bolivia (Bs.) y con SVG exacto.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const CURRICULUM_PATH = path.join(ROOT_DIR, 'src', 'domain', 'services', 'campsCurriculumService.ts');
const OUTPUT_PATH = path.join(ROOT_DIR, 'src', 'data', 'richLessons', 'campQuimica.ts');

const CHEMISTRY_DIAGRAMS = {
  'tema-niv-qui-materia': {
    url: 'svg://bar-chart?bars=Homog%C3%A9nea:1,Heterog%C3%A9nea:2&title=FASES+VISIBLES+EN+MEZCLAS',
    caption: 'Mezcla homogénea: 1 sola fase uniforme (agua + sal); heterogénea: 2 o más fases visibles (agua + aceite).'
  },
  'tema-niv-qui-estados': {
    url: 'svg://chem-reaction?reactants=S%C3%B3lido+(Hielo)&products=Gas+(Vapor)&label=Sublimaci%C3%B3n',
    caption: 'Cambio de estado: pasar directo de sólido a gas (como el hielo seco) se llama Sublimación.'
  },
  'tema-niv-qui-cambios': {
    url: 'svg://chem-reaction?reactants=Papel&products=Ceniza+%2B+Humo&label=Cambio+Qu%C3%ADmico',
    caption: 'Cambio químico: quemar papel produce ceniza y humo (sustancias nuevas que no vuelven atrás).'
  },
  'tema-niv-quim-atomo': {
    url: 'svg://bohr-atom?sym=C&z=6&shells=2,4',
    caption: 'Átomo de Carbono (Z = 6, A = 12): tiene 6 protones, 6 electrones (2 en la capa 1 y 4 en la capa 2) y 6 neutrones.'
  },
  'tema-niv-qui-tabla': {
    url: 'svg://element-card?sym=Na&z=11&mass=23&name=Sodio&val=%2B1',
    caption: 'Ficha de Sodio (Na): Z = 11, masa atómica = 23 y valencia +1 (Grupo 1: metal alcalino).'
  },
  'tema-niv-qui-octeto': {
    url: 'svg://bohr-atom?sym=Cl&z=17&shells=2,8,7',
    caption: 'Regla del Octeto: el Cloro (Z = 17) tiene 7 electrones en su última capa; le falta 1 para completar 8.'
  },
  'tema-niv-qui-enlaces': {
    url: 'svg://chem-reaction?reactants=Na%E2%81%BA+%2B+Cl%E2%81%BB&products=NaCl&label=Enlace+I%C3%B3nico',
    caption: 'Enlace Iónico: el Sodio (metal, +1) cede 1 electrón al Cloro (no metal, −1) formando sal común (NaCl).'
  },
  'tema-niv-qui-oxidacion': {
    url: 'svg://equation-balance?left=2(%2B1)+%2B+x+%2B+4(-2)&right=0&hint=S+%3D+%2B6+en+H2SO4',
    caption: 'Regla del Cero en H₂SO₄: 2(+1) + x + 4(−2) = 0, entonces el azufre vale x = +6.'
  },
  'tema-niv-quim-nomenclatura': {
    url: 'svg://chem-reaction?reactants=Fe+%2B+O%E2%82%82&products=Fe%E2%82%82O%E2%82%83&label=%C3%93xido+B%C3%A1sico',
    caption: 'Óxido básico: Hierro (metal) unido con Oxígeno (−2) forma óxido férrico (Fe₂O₃).'
  },
  'tema-niv-qui-anhidridos': {
    url: 'svg://chem-reaction?reactants=C%E2%81%B4%E2%81%BA+%2B+2O%C2%B2%E2%81%BB&products=CO%E2%82%82&label=Anh%C3%ADdrido',
    caption: 'Anhídrido (óxido ácido): Carbono (no metal, +4) unido con Oxígeno (−2) forma CO₂.'
  },
  'tema-niv-qui-hidroxidos': {
    url: 'svg://chem-reaction?reactants=Ca%C2%B2%E2%81%BA+%2B+2OH%E2%81%BB&products=Ca(OH)%E2%82%82&label=Hidr%C3%B3xido',
    caption: 'Hidróxido: Calcio (+2) se une con dos grupos oxidrilo (OH)⁻¹ usando paréntesis: Ca(OH)₂.'
  },
  'tema-niv-qui-hidracidos': {
    url: 'svg://chem-reaction?reactants=H%E2%81%BA+%2B+Cl%E2%81%BB&products=HCl&label=%C3%81cido+Hidr%C3%A1cido',
    caption: 'Ácido hidrácido: Hidrógeno (+1) + Cloro (−1) sin oxígeno forman ácido clorhídrico (HCl).'
  },
  'tema-niv-qui-acidos-sales': {
    url: 'svg://element-card?sym=H2SO4&z=98&mass=98&name=Ox%C3%A1cido&val=H%2BNM%2BO',
    caption: 'Ácido oxácido: empieza con H, lleva un no metal en medio y termina en oxígeno (ej. H₂SO₄).'
  },
  'tema-niv-qui-sales': {
    url: 'svg://chem-reaction?reactants=Na%E2%81%BA+%2B+Cl%E2%81%BB&products=NaCl&label=Sal+Binaria',
    caption: 'Sal binaria: Sodio (metal, +1) + Cloro (no metal, −1) sin oxígeno forman NaCl.'
  },
  'tema-niv-qui-reacciones': {
    url: 'svg://chem-reaction?reactants=2H%E2%82%82+%2B+O%E2%82%82&products=2H%E2%82%82O&label=S%C3%ADntesis',
    caption: 'Reacción de Síntesis: dos sustancias (H₂ y O₂) se unen para formar un solo producto (H₂O).'
  },
  'tema-niv-quim-balanceo': {
    url: 'svg://equation-balance?left=2H2+%2B+O2&right=2H2O&hint=4+H+y+2+O+en+ambos+lados',
    caption: 'Balanceo por tanteo: 2H₂ + O₂ → 2H₂O logra exactamente 4 hidrógenos y 2 oxígenos en ambos lados.'
  },
  'tema-niv-qui-conservacion-masa': {
    url: 'svg://equation-balance?left=4g+%2B+32g&right=36g&hint=Ley+de+Lavoisier',
    caption: 'Ley de Lavoisier: 4 g de H₂ + 32 g de O₂ producen exactamente 36 g de H₂O.'
  },
  'tema-niv-quim-estequiometria': {
    url: 'svg://element-card?sym=H2O&z=18&mass=18&name=Agua&val=2(1)%2B16',
    caption: 'Masa molar del agua (H₂O): 2(1) + 1(16) = 18 g/mol.'
  },
  'tema-niv-quim-moles': {
    url: 'svg://equation-balance?left=36+g+%C3%B7+18+g%2Fmol&right=2+mol&hint=n+%3D+m+%2F+M',
    caption: 'De gramos a moles: 36 g de agua divididos entre 18 g/mol equivalen a 2 moles.'
  },
  'tema-niv-qui-moles-a-gramos': {
    url: 'svg://equation-balance?left=3+mol+%C3%97+18+g%2Fmol&right=54+g&hint=m+%3D+n+%C2%B7+M',
    caption: 'De moles a gramos: 3 moles de agua multiplicados por 18 g/mol pesan 54 g.'
  },
  'tema-niv-qui-avogadro': {
    url: 'svg://number-line?start=0&jump=2&label=1+mol+%3D+6.02%C3%9710%C2%B2%C2%B3',
    caption: 'Número de Avogadro: 1 mol siempre contiene 6.02 × 10²³ partículas (2 moles = 1.204 × 10²⁴).'
  },
  'tema-niv-qui-mol-mol': {
    url: 'svg://chem-reaction?reactants=2H%E2%82%82+%2B+O%E2%82%82&products=2H%E2%82%82O&label=Proporci%C3%B3n+2%3A1%3A2',
    caption: 'Proporción mol–mol: en 2H₂ + O₂ → 2H₂O, 4 moles de H₂ producen 4 moles de H₂O.'
  },
  'tema-niv-qui-masa-masa': {
    url: 'svg://chem-reaction?reactants=4g+H%E2%82%82+(2mol)&products=36g+H%E2%82%82O&label=Masa-Masa',
    caption: 'Estequiometría masa–masa: 4 g de H₂ (2 mol) producen 2 mol de H₂O = 36 g.'
  },
  'tema-niv-qui-reactivo-limitante': {
    url: 'svg://bar-chart?bars=H2(2/2):1,O2(5/1):5&title=RECETAS+POSIBLES',
    caption: 'Reactivo limitante: 2 mol de H₂ alcanzan para 1 receta y 5 mol de O₂ para 5; H₂ se acaba primero.'
  },
  'tema-niv-qui-soluto-solvente': {
    url: 'svg://bar-chart?bars=Sal:20,Agua:80&title=SOLUCION+TOTAL+100g',
    caption: 'Porcentaje en masa: 20 g de sal + 80 g de agua = 100 g de solución total (20 % m/m).'
  },
  'tema-niv-quim-soluciones': {
    url: 'svg://physics-fluid?mode=density&a=2+mol&b=0.5+L&c=M+%3D+4+M',
    caption: 'Molaridad: 2 moles disueltos en 500 mL (0.5 L) dan una concentración M = 2 ÷ 0.5 = 4 M.'
  },
  'tema-niv-qui-diluciones': {
    url: 'svg://equation-balance?left=6M+%C2%B7+2L&right=C2+%C2%B7+4L&hint=C2+%3D+3+M',
    caption: 'Dilución: 2 L de solución 6 M diluidos con agua hasta 4 L bajan su concentración a C₂ = 3 M.'
  },
  'tema-niv-qui-boyle': {
    url: 'svg://physics-fluid?mode=boyle&a=2+atm+%C2%B7+6+L&b=V%E2%82%82+%3D+3+L&c=P%E2%82%82+%3D+4+atm',
    caption: 'Ley de Boyle: comprimir un gas de 6 L a 3 L duplica su presión de 2 atm a 4 atm.'
  },
  'tema-niv-qui-charles': {
    url: 'svg://physics-thermal?mode=scales&c=4+L+(300K)&k=8+L+(600K)',
    caption: 'Ley de Charles: al duplicar la temperatura de 300 K a 600 K, el volumen sube de 4 L a 8 L.'
  },
  'tema-niv-quim-gases': {
    url: 'svg://equation-balance?left=P+%C2%B7+V&right=n+%C2%B7+R+%C2%B7+T&hint=T+en+Kelvin',
    caption: 'Gases ideales (PV = nRT): con n = 2 mol, T = 300 K y V = 24.6 L, resulta P = 2 atm.'
  },
  'tema-niv-quim-acidos-bases': {
    url: 'svg://number-line?start=0&jump=7&label=0-6+%C3%81cido+%7C+7+Neutro+%7C+8-14+Base',
    caption: 'Escala de pH: menor que 7 es ácido (limón pH = 2), 7 es neutro (agua) y mayor que 7 es base (jabón pH = 12).'
  },
  'tema-niv-qui-poh': {
    url: 'svg://number-line?start=0&jump=3&label=pH(3)+%2B+pOH(11)+%3D+14',
    caption: 'Regla del 14: si pH = 3, entonces pOH = 14 − 3 = 11.'
  },
  'tema-niv-qui-neutralizacion': {
    url: 'svg://chem-reaction?reactants=HCl+%2B+NaOH&products=NaCl+%2B+H%E2%82%82O&label=Neutralizaci%C3%B3n',
    caption: 'Neutralización: Ácido (HCl) + Base (NaOH) → Sal (NaCl) + Agua (H₂O).'
  },
  'tema-niv-qui-carbono': {
    url: 'svg://element-card?sym=C&z=6&mass=12&name=Carbono&val=4+enlaces',
    caption: 'El Carbono (Z = 6) siempre forma 4 enlaces; el prefijo Prop- indica 3 carbonos.'
  },
  'tema-niv-quim-organica': {
    url: 'svg://chem-reaction?reactants=C%E2%82%83&products=C%E2%82%83H%E2%82%88&label=Alcano+(2n%2B2)',
    caption: 'Alcanos (CₙH₂ₙ₊₂): para n = 3 (Propano), H = 2(3) + 2 = 8 → C₃H₈.'
  },
  'tema-niv-qui-alquenos-alquinos': {
    url: 'svg://chem-reaction?reactants=C%E2%82%83&products=C%E2%82%83H%E2%82%86+%2F+C%E2%82%83H%E2%82%84&label=Alqueno+%2F+Alquino',
    caption: 'Alqueno (2n) = Propeno C₃H₆; Alquino (2n−2) = Propino C₃H₄.'
  },
  'tema-niv-qui-isomeria': {
    url: 'svg://chem-reaction?reactants=CH%E2%82%83-CH%E2%82%83&products=C%E2%82%82H%E2%82%86&label=4+enlaces+por+C',
    caption: 'Fórmula semidesarrollada CH₃−CH₃ (Etano): cada carbono completa exactamente 4 enlaces (C₂H₆).'
  },
  'tema-niv-qui-grupos': {
    url: 'svg://chem-reaction?reactants=CH%E2%82%83-CH%E2%82%82-OH&products=Etanol&label=Alcohol+(-OH)',
    caption: 'Grupo −OH unido a cadena de carbonos: CH₃−CH₂−OH es Etanol (Alcohol).'
  },
  'tema-niv-qui-carbonilo': {
    url: 'svg://chem-reaction?reactants=CH%E2%82%83-CO-CH%E2%82%83&products=Acetona&label=Cetona+(-CO-)',
    caption: 'Grupo carbonilo −CO− en medio de la cadena: CH₃−CO−CH₃ es la Propanona (Acetona).'
  },
  'tema-niv-qui-acidos-carboxilicos': {
    url: 'svg://chem-reaction?reactants=CH%E2%82%83-COOH&products=%C3%81cido+Ac%C3%A9tico&label=%C3%81cido+(-COOH)',
    caption: 'Grupo −COOH: CH₃−COOH es el Ácido etanoico o ácido acético (el del vinagre).'
  },
  'tema-niv-qui-biomoleculas': {
    url: 'svg://bar-chart?bars=Gl%C3%BAcidos:1,L%C3%ADpidos:2,Prote%C3%ADnas:3&title=BIOMOLECULAS',
    caption: 'Biomoléculas: Glúcidos (energía rápida), Lípidos (reserva) y Proteínas (hechas de aminoácidos).'
  },
  'tema-niv-qui-volumen-molar': {
    url: 'svg://equation-balance?left=2+mol+%C3%97+22.4+L%2Fmol&right=44.8+L&hint=Gases+en+CNPT',
    caption: 'Volumen molar en CNPT: 2 moles de gas × 22.4 L/mol = 44.8 L.'
  },
  'tema-niv-qui-rendimiento-pureza': {
    url: 'svg://equation-balance?left=(16+g+%C3%B7+20+g)+%C3%97+100&right=80%25&hint=Rendimiento+porcentual',
    caption: 'Rendimiento porcentual: 16 g obtenidos reales ÷ 20 g teóricos × 100 = 80 %.'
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

function extractChemistryTopicsFromCurriculum() {
  const txt = fs.readFileSync(CURRICULUM_PATH, 'utf8');
  const start = txt.indexOf('tema-niv-qui-materia');
  const end = txt.indexOf('tema-niv-bio-niveles', start);
  const quiChunk = txt.slice(start - 40, end);
  const blocks = quiChunk.split(/\{\s*\r?\n\s*id:/g).slice(1);

  const topics = [];
  for (const rawBlock of blocks) {
    const idMatch = rawBlock.match(/^\s*'([^']+)'/);
    if (!idMatch) continue;
    const id = idMatch[1];
    const campId = extractSingleQuotedField(rawBlock, 'campId');
    if (!campId || !campId.startsWith('camp-qui-')) continue;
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

const SYSTEM_PROMPT = `Eres un Arquitecto Pedagógico y Profe de Química súper paciente, divertido y cercano para niños y jóvenes de colegio en Bolivia (plataforma SELAH, Método Mashal).
Tu misión es escribir una LECCIÓN ULTRA-DETALLADA, MUY DESPACITO Y SIN SALTOS, con lenguaje sencillo y entendible para chicos de 10 a 16 años, sin saltarte ningún paso químico ni matemático.

REGLAS PEDAGÓGICAS Y TÉCNICAS OBLIGATORIAS:
1. Devuelve EXCLUSIVAMENTE un objeto JSON válido (sin markdown, sin bloques \`\`\`json).
2. Usa KaTeX inline ($...$) o en bloque ($$...$$) para TODA expresión química/matemática (ej: $\\text{H}_2\\text{O}$, $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$). En JSON escapa barras invertidas como \\\\.
3. Lenguaje para niños y jóvenes: explica cada palabra técnica (como "soluto", "valencia", "mol", "octeto", "pH") con cosas cotidianas de Bolivia (té dulce, sopa de fideo, refresco, mercado, empanadas, vinagre, limón, antiácido, compras en Bs.).
4. Contexto local de Bolivia: cualquier ejemplo de dinero, compras, tarifas o presupuestos DEBE estar en Bolivianos (Bs. / Bs), NUNCA en dólares ni USD.
5. PROHIBIDO usar códigos internos (como "1.1-1.5:", "(CERO SALTOS)", "Puente previo") en los textos para el estudiante.
6. EXPLICACIONES VERTICALES (siempre hacia abajo): nunca amontones pasos en una sola línea horizontal ni separes fórmulas con "·" en una línea larga. Separa cada paso en su propio renglón (\\n) y usa $$...$$ para ecuaciones o reacciones clave.
7. REGLA CRÍTICA DE COHERENCIA VISUAL: en "comic.profeExplain" DEBES usar EXACTAMENTE los mismos números, fórmulas y resultado que aparecen en el pie de figura del gráfico SVG asignado.
8. Estructura JSON exacta requerida:
{
  "realWorldHook": "2-3 oraciones concretas y motivadoras de dónde aparece este tema en la vida real en Bolivia.",
  "comic": {
    "mateoAsk": "Pregunta sincera de Mateo (alumno) mostrando la duda o confusión más común.",
    "profeExplain": "Explicación clara de Profe Selah usando una analogía Mashal Y los números/fórmulas exactos del gráfico SVG.",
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
  const userPrompt = `Genera la lección rica de Química para:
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

  for (let attempt = 1; attempt <= 3; attempt++) {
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
      if (attempt < 3) continue;
      throw new Error(`DeepSeek HTTP ${resp.status}: ${await resp.text()}`);
    }
    const data = await resp.json();
    const content = data?.choices?.[0]?.message?.content || '{}';
    try {
      return JSON.parse(content);
    } catch (err) {
      const sanitized = content.replace(/\\(?!["\\/bfnrt]|u[0-9a-fA-F]{4})/g, '\\\\');
      try {
        return JSON.parse(sanitized);
      } catch (err2) {
        if (attempt < 3) {
          console.warn(`⚠️ Reintentando ${topic.id} (intento ${attempt}/3) por JSON inválido...`);
          continue;
        }
        throw err2;
      }
    }
  }
}

async function main() {
  const apiKey = loadEnvKey();
  if (!apiKey) {
    console.error('Falta VITE_DEEPSEEK_API_KEY o DEEPSEEK_API_KEY en .env');
    process.exit(1);
  }
  const topics = extractChemistryTopicsFromCurriculum();
  console.log(`Encontrados ${topics.length} temas de Química en campsCurriculumService.ts`);

  const results = {};
  const batchSize = 5;
  for (let i = 0; i < topics.length; i += batchSize) {
    const batch = topics.slice(i, i + batchSize);
    console.log(`Generando lote ${Math.floor(i / batchSize) + 1}/${Math.ceil(topics.length / batchSize)} (${batch.map(t => t.id).join(', ')})...`);
    const settled = await Promise.all(
      batch.map(async topic => {
        const diagram = CHEMISTRY_DIAGRAMS[topic.id];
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
 * Lecciones ricas "Cero Saltos" generadas con DeepSeek y auditadas para la Escuela de Química (34 temas completos).
 * Archivo generado por scripts/generate-rich-chemistry-lessons.mjs
 */
export const CAMP_QUIMICA_LESSONS: Record<string, RichCampLessonContent> = ${JSON.stringify(results, null, 2)};
`;

  fs.writeFileSync(OUTPUT_PATH, tsContent, 'utf8');
  console.log(`✅ Generadas ${Object.keys(results).length} lecciones de Química en ${OUTPUT_PATH}`);
}

main().catch(err => {
  console.error('❌ Error:', err);
  process.exit(1);
});
