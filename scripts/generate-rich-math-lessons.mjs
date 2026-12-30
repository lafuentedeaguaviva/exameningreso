#!/usr/bin/env node
/**
 * Fábrica de Lecciones Ricas "Cero Saltos" con DeepSeek API
 * ---------------------------------------------------------
 * Uso:
 *   node scripts/generate-rich-math-lessons.mjs --camp=camp-mat-fracciones
 *   node scripts/generate-rich-math-lessons.mjs --camp=camp-mat-algebra --model=deepseek-reasoner
 *   node scripts/generate-rich-math-lessons.mjs --all
 *
 * Lee VITE_DEEPSEEK_API_KEY desde .env (sin exponerla) y genera módulos TypeScript
 * tipados en src/data/richLessons/<camp>.ts + actualiza src/data/richLessons/index.ts.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const CURRICULUM_PATH = path.join(ROOT_DIR, 'src', 'domain', 'services', 'campsCurriculumService.ts');
const OUTPUT_DIR = path.join(ROOT_DIR, 'src', 'data', 'richLessons');

function loadEnvKey() {
  if (process.env.DEEPSEEK_API_KEY) return process.env.DEEPSEEK_API_KEY.trim();
  if (process.env.VITE_DEEPSEEK_API_KEY) return process.env.VITE_DEEPSEEK_API_KEY.trim();

  for (const envName of ['.env.local', '.env']) {
    const envPath = path.join(ROOT_DIR, envName);
    if (!fs.existsSync(envPath)) continue;
    const raw = fs.readFileSync(envPath, 'utf8');
    const match = raw.match(/^(?:VITE_)?DEEPSEEK_API_KEY\s*=\s*(.+)$/m);
    if (match) {
      return match[1].trim().replace(/^['"]|['"]$/g, '');
    }
  }
  return '';
}

function parseArgs(argv) {
  const args = { camp: '', all: false, model: 'deepseek-chat', force: false };
  for (const token of argv) {
    if (token === '--all') args.all = true;
    else if (token === '--force') args.force = true;
    else if (token.startsWith('--camp=')) args.camp = token.slice('--camp='.length).trim();
    else if (token.startsWith('--model=')) args.model = token.slice('--model='.length).trim();
  }
  return args;
}

function toCamelCase(campId) {
  return campId.replace(/-([a-z0-9])/g, (_, ch) => ch.toUpperCase());
}

function toConstName(campId) {
  return `${campId.replace(/[^a-zA-Z0-9]+/g, '_').toUpperCase()}_LESSONS`;
}

function extractSingleQuotedField(block, fieldName) {
  const regex = new RegExp(`${fieldName}:\\s*'((?:\\\\'|[^'])*)'`);
  const match = block.match(regex);
  if (!match) return '';
  return match[1].replace(/\\'/g, "'").replace(/\\\\/g, '\\');
}

function extractMathTopicsFromCurriculum() {
  const txt = fs.readFileSync(CURRICULUM_PATH, 'utf8');
  const start = txt.indexOf('const CAMP_TOPICS_CATALOG');
  if (start === -1) throw new Error('No se encontró CAMP_TOPICS_CATALOG en campsCurriculumService.ts');
  const end = txt.indexOf('camp-fis-magnitudes', start);
  const mathChunk = end === -1 ? txt.slice(start) : txt.slice(start, end);
  const blocks = mathChunk.split(/\{\s*\r?\n\s*id:/g).slice(1);

  const byCamp = new Map();
  for (const rawBlock of blocks) {
    const idMatch = rawBlock.match(/^\s*'([^']+)'/);
    if (!idMatch) continue;
    const id = idMatch[1];
    const campId = extractSingleQuotedField(rawBlock, 'campId');
    if (!campId || !campId.startsWith('camp-mat-')) continue;

    const topic = {
      id,
      campId,
      title: extractSingleQuotedField(rawBlock, 'title'),
      subtitle: extractSingleQuotedField(rawBlock, 'subtitle'),
      microLessonSummary: extractSingleQuotedField(rawBlock, 'microLessonSummary'),
      goldenRule: extractSingleQuotedField(rawBlock, 'goldenRule'),
      mashalAnalogy: extractSingleQuotedField(rawBlock, 'mashalAnalogy'),
      workedExample: extractSingleQuotedField(rawBlock, 'workedExample'),
      topTrapWarning: extractSingleQuotedField(rawBlock, 'topTrapWarning')
    };

    if (!byCamp.has(campId)) byCamp.set(campId, []);
    byCamp.get(campId).push(topic);
  }
  return byCamp;
}

const SYSTEM_PROMPT = `Eres un Maestro Principal de Matemáticas y Diseñador Instruccional para estudiantes de colegio en Bolivia (SELAH PASAU, Método Mashal).
Tu misión es escribir una LECCIÓN ULTRA-DETALLADA ("Cero Saltos") en español claro, cálido y riguroso, sin saltarte ningún paso aritmético ni algebraico.

REGLAS PEDAGÓGICAS Y TÉCNICAS OBLIGATORIAS:
1. Devuelve EXCLUSIVAMENTE un objeto JSON válido (sin markdown, sin bloques \`\`\`json).
2. Usa KaTeX inline con signos de dólar simples ($...$) para TODA expresión matemática (ej: $\\frac{3}{4}$, $2x + 5 = 13$). En JSON recuerda escapar las barras invertidas como \\\\ (ej: "$\\\\frac{1}{2}$").
3. Contexto cercano a Bolivia: usa Bs. (bolivianos), salteñas, empanadas, cuadernos, pizzas, canchas, viajes en flota, etc.
4. "Cero Saltos": explica primero el PORQUÉ intuitivo y luego cada micro-paso. Nunca pongas "resolviendo obtenemos..." sin mostrar la operación exacta.
5. Verifica TODA tu aritmética y álgebra dos veces antes de emitir el JSON. El correctIndex de cada miniCheck DEBE coincidir exactamente con la respuesta correcta.
6. Estructura JSON exacta requerida:
{
  "realWorldHook": "2-3 oraciones concretas de dónde aparece este tema en la vida real en Bolivia.",
  "comic": {
    "mateoAsk": "Pregunta real y sincera de Mateo (alumno) mostrando la duda o confusión más común.",
    "profeExplain": "Explicación clara del Profe usando una analogía Mashal memorable (máx 2-3 oraciones).",
    "mateoAha": "Frase corta de Mateo cuando le cae el veinte (momento ¡Ajá!)."
  },
  "detailedSteps": [
    {
      "badge": "1️⃣ Paso clave corto",
      "title": "Fórmula o idea central del paso (con $LaTeX$ si aplica)",
      "detail": "Explicación detallada de 2-3 líneas que no se salta nada, con **negritas** en lo importante."
    }
  ],
  "progressiveExamples": [
    {
      "level": "BASICO",
      "title": "Título corto del ejemplo básico",
      "problemLatex": "Enunciado claro del ejercicio básico con $LaTeX$.",
      "stepsLatex": ["Paso 1 completo...", "Paso 2 completo...", "Paso 3 completo..."],
      "finalAnswerLatex": "Respuesta final exacta con $LaTeX$"
    },
    {
      "level": "EXAMEN",
      "title": "Título corto del ejemplo nivel examen o problema aplicado",
      "problemLatex": "Enunciado de problema real o con trampa típica de examen.",
      "stepsLatex": ["Paso 1...", "Paso 2...", "Paso 3...", "Paso 4..."],
      "finalAnswerLatex": "Respuesta final exacta con $LaTeX$"
    }
  ],
  "trapComparison": {
    "wrongTitle": "Error típico (ej: Sumar denominadores)",
    "wrongLatex": "Ejemplo concreto del error en $LaTeX$",
    "rightTitle": "Forma correcta",
    "rightLatex": "Mismo ejemplo resuelto bien en $LaTeX$",
    "whyItHappens": "Explicación breve y empática de por qué ocurre este error y cómo blindarse."
  },
  "miniCheck": {
    "prompt": "⚡ Pregunta rápida conceptual (sin nota) con $LaTeX$",
    "options": ["Opción A", "Opción B", "Opción C"],
    "correctIndex": 0,
    "successFeedback": "Felicitación breve explicando por qué acertó.",
    "retryFeedback": "Pista amable explicando el error sin regañar."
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
Asegúrate de incluir entre 4 y 5 elementos en detailedSteps, exactamente 2 en progressiveExamples (BASICO y EXAMEN), 3 opciones en cada miniCheck y 1 elemento en extraMiniChecks.`;

function validateLesson(topicId, data) {
  if (!data || typeof data !== 'object') throw new Error(`[${topicId}] Respuesta no es un objeto`);
  if (!data.comic?.mateoAsk || !data.comic?.profeExplain || !data.comic?.mateoAha) {
    throw new Error(`[${topicId}] Falta comic completo`);
  }
  if (!Array.isArray(data.detailedSteps) || data.detailedSteps.length < 3) {
    throw new Error(`[${topicId}] detailedSteps debe tener al menos 3 pasos`);
  }
  if (!Array.isArray(data.progressiveExamples) || data.progressiveExamples.length < 2) {
    throw new Error(`[${topicId}] progressiveExamples debe tener 2 ejemplos`);
  }
  if (!data.miniCheck || !Array.isArray(data.miniCheck.options) || data.miniCheck.options.length < 2) {
    throw new Error(`[${topicId}] miniCheck inválido`);
  }
  if (
    typeof data.miniCheck.correctIndex !== 'number' ||
    data.miniCheck.correctIndex < 0 ||
    data.miniCheck.correctIndex >= data.miniCheck.options.length
  ) {
    throw new Error(`[${topicId}] miniCheck.correctIndex fuera de rango`);
  }
  if (Array.isArray(data.extraMiniChecks)) {
    for (const chk of data.extraMiniChecks) {
      if (
        !chk ||
        !Array.isArray(chk.options) ||
        typeof chk.correctIndex !== 'number' ||
        chk.correctIndex < 0 ||
        chk.correctIndex >= chk.options.length
      ) {
        throw new Error(`[${topicId}] extraMiniChecks inválido`);
      }
    }
  }
  return {
    topicId,
    realWorldHook: String(data.realWorldHook || '').trim(),
    comic: {
      mateoAsk: String(data.comic.mateoAsk).trim(),
      profeExplain: String(data.comic.profeExplain).trim(),
      mateoAha: String(data.comic.mateoAha).trim()
    },
    detailedSteps: data.detailedSteps.map(s => ({
      badge: String(s.badge || '').trim(),
      title: String(s.title || '').trim(),
      detail: String(s.detail || '').trim()
    })),
    progressiveExamples: data.progressiveExamples.map(ex => ({
      level: ex.level === 'EXAMEN' ? 'EXAMEN' : 'BASICO',
      title: String(ex.title || '').trim(),
      problemLatex: String(ex.problemLatex || '').trim(),
      stepsLatex: (ex.stepsLatex || []).map(st => String(st).trim()),
      finalAnswerLatex: String(ex.finalAnswerLatex || '').trim()
    })),
    trapComparison: data.trapComparison
      ? {
          wrongTitle: String(data.trapComparison.wrongTitle || '').trim(),
          wrongLatex: String(data.trapComparison.wrongLatex || '').trim(),
          rightTitle: String(data.trapComparison.rightTitle || '').trim(),
          rightLatex: String(data.trapComparison.rightLatex || '').trim(),
          whyItHappens: String(data.trapComparison.whyItHappens || '').trim()
        }
      : undefined,
    miniCheck: {
      prompt: String(data.miniCheck.prompt).trim(),
      options: data.miniCheck.options.map(o => String(o).trim()),
      correctIndex: data.miniCheck.correctIndex,
      successFeedback: String(data.miniCheck.successFeedback || '').trim(),
      retryFeedback: String(data.miniCheck.retryFeedback || '').trim()
    },
    extraMiniChecks: Array.isArray(data.extraMiniChecks)
      ? data.extraMiniChecks.map(chk => ({
          prompt: String(chk.prompt).trim(),
          options: chk.options.map(o => String(o).trim()),
          correctIndex: chk.correctIndex,
          successFeedback: String(chk.successFeedback || '').trim(),
          retryFeedback: String(chk.retryFeedback || '').trim()
        }))
      : [],
    funSuccessMessages:
      Array.isArray(data.funSuccessMessages) && data.funSuccessMessages.length > 0
        ? data.funSuccessMessages.map(m => String(m).trim())
        : ['¡Excelente trabajo!', '¡Lo dominaste paso a paso!', '¡Sigue así!'],
    funErrorMessages:
      Array.isArray(data.funErrorMessages) && data.funErrorMessages.length > 0
        ? data.funErrorMessages.map(m => String(m).trim())
        : ['¡Casi! Revisa este paso con calma:', '¡No pasa nada! Mira dónde estuvo el detalle:']
  };
}

async function generateLessonWithDeepSeek(apiKey, model, topic) {
  const userPrompt = `Genera la lección rica "Cero Saltos" para el siguiente tema del currículo de Matemáticas:
- ID del tema: ${topic.id}
- Campamento: ${topic.campId}
- Título: ${topic.title}
- Subtítulo: ${topic.subtitle}
- Resumen base actual: ${topic.microLessonSummary}
- Regla de oro actual: ${topic.goldenRule}
- Analogía Mashal base: ${topic.mashalAnalogy}
- Ejemplo base: ${topic.workedExample}
- Trampa #1 conocida: ${topic.topTrapWarning}

Eleva esta lección al máximo nivel pedagógico: explica cada paso sin saltarte nada, con ejemplos claros y verifica todos los cálculos.`;

  const body = {
    model,
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userPrompt }
    ],
    temperature: model === 'deepseek-reasoner' ? undefined : 0.35,
    response_format: model === 'deepseek-reasoner' ? undefined : { type: 'json_object' }
  };

  const res = await fetch('https://api.deepseek.com/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`DeepSeek HTTP ${res.status}: ${errText.slice(0, 300)}`);
  }

  const json = await res.json();
  const rawContent = json?.choices?.[0]?.message?.content || '';
  const cleaned = rawContent
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '');

  const parsed = JSON.parse(cleaned);
  // Repara escapes LaTeX rotos por JSON (\f -> \frac, \t -> \times/\text, \r -> \right, \b -> \beta)
  const repairLatex = value => {
    if (typeof value === 'string') {
      return value
        .replace(/\f(rac|orall)/g, '\\f$1')
        .replace(/\t(imes|ext|an|heta|o\b)/g, '\\t$1')
        .replace(/\r(ight|ho)/g, '\\r$1')
        .replace(/\x08(eta|oxed|ar)/g, '\\b$1');
    }
    if (Array.isArray(value)) return value.map(repairLatex);
    if (value && typeof value === 'object') {
      const out = {};
      for (const [k, v] of Object.entries(value)) out[k] = repairLatex(v);
      return out;
    }
    return value;
  };
  return validateLesson(topic.id, repairLatex(parsed));
}

function writeCampModule(campId, lessonsMap) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const fileBase = toCamelCase(campId);
  const constName = toConstName(campId);
  const outPath = path.join(OUTPUT_DIR, `${fileBase}.ts`);

  const fileContent = `import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas "Cero Saltos" generadas con DeepSeek y auditadas para ${campId}.
 * Archivo modular autogenerado por scripts/generate-rich-math-lessons.mjs
 */
export const ${constName}: Record<string, RichCampLessonContent> = ${JSON.stringify(lessonsMap, null, 2)};
`;

  fs.writeFileSync(outPath, fileContent, 'utf8');
  return { fileBase, constName, outPath };
}

function rebuildBarrelIndex() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const files = fs
    .readdirSync(OUTPUT_DIR)
    .filter(f => f.endsWith('.ts') && f !== 'index.ts')
    .sort();

  const imports = [];
  const spreads = [];

  for (const file of files) {
    const base = file.replace(/\.ts$/, '');
    const content = fs.readFileSync(path.join(OUTPUT_DIR, file), 'utf8');
    const expMatch = content.match(/export const ([A-Z0-9_]+)\s*:/);
    if (!expMatch) continue;
    const constName = expMatch[1];
    imports.push(`import { ${constName} } from './${base}';`);
    spreads.push(`  ...${constName}`);
  }

  const indexContent = `import type { RichCampLessonContent } from '../../types/richLesson';
${imports.join('\n')}

export const GENERATED_RICH_MATH_LESSONS: Record<string, RichCampLessonContent> = {
${spreads.join(',\n')}
};
`;

  fs.writeFileSync(path.join(OUTPUT_DIR, 'index.ts'), indexContent, 'utf8');
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const apiKey = loadEnvKey();
  if (!apiKey) {
    console.error('❌ No se encontró VITE_DEEPSEEK_API_KEY ni DEEPSEEK_API_KEY en .env o entorno.');
    process.exit(1);
  }

  const byCamp = extractMathTopicsFromCurriculum();
  // camp-mat-basicas ya cuenta con lecciones artesanales en richCampLessons.ts
  const targetCamps = args.all
    ? Array.from(byCamp.keys()).filter(cid => cid !== 'camp-mat-basicas')
    : args.camp
      ? [args.camp]
      : [];

  if (targetCamps.length === 0) {
    console.log('Uso: node scripts/generate-rich-math-lessons.mjs --camp=<camp-id> | --all [--model=deepseek-chat] [--force]');
    console.log('\nCampamentos disponibles:');
    for (const [cid, list] of byCamp.entries()) {
      console.log(`  - ${cid} (${list.length} temas)`);
    }
    process.exit(0);
  }

  for (const campId of targetCamps) {
    const topics = byCamp.get(campId);
    if (!topics) {
      console.error(`❌ Campamento no encontrado: ${campId}`);
      continue;
    }

    const outPath = path.join(OUTPUT_DIR, `${toCamelCase(campId)}.ts`);
    if (fs.existsSync(outPath) && !args.force) {
      console.log(`⏭️  ${campId} ya existe (${path.basename(outPath)}). Usa --force para regenerar.`);
      continue;
    }

    console.log(`\n🚀 Generando ${campId} (${topics.length} temas) con modelo ${args.model}...`);
    const lessonsMap = {};
    const CONCURRENCY = 4;
    for (let i = 0; i < topics.length; i += CONCURRENCY) {
      const batch = topics.slice(i, i + CONCURRENCY);
      const results = await Promise.all(
        batch.map(async (topic, offset) => {
          const idxLabel = `[${i + offset + 1}/${topics.length}]`;
          let attempt = 0;
          while (attempt < 3) {
            attempt++;
            try {
              const lesson = await generateLessonWithDeepSeek(apiKey, args.model, topic);
              console.log(`  ${idxLabel} ${topic.id} (${topic.title})... ✅ OK`);
              return { id: topic.id, lesson };
            } catch (err) {
              if (attempt >= 3) {
                console.log(`  ${idxLabel} ${topic.id}... ❌ ERROR: ${err.message}`);
                throw err;
              }
            }
          }
        })
      );
      for (const r of results) {
        if (r) lessonsMap[r.id] = r.lesson;
      }
    }

    const written = writeCampModule(campId, lessonsMap);
    console.log(`💾 Guardado: ${path.relative(ROOT_DIR, written.outPath)}`);
    // Actualiza barrel incrementalmente por si se interrumpe un lote largo
    rebuildBarrelIndex();
  }

  rebuildBarrelIndex();
  console.log('\n✨ Barrel actualizado: src/data/richLessons/index.ts');
}

main().catch(err => {
  console.error('\n❌ Fallo en generación:', err);
  process.exit(1);
});
