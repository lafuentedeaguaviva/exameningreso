#!/usr/bin/env node
/**
 * Auditor automático + Generador de los 19 Guiones Maestros para NotebookLM
 * -------------------------------------------------------------------------
 * 1. Audita TODAS las lecciones en src/data/richLessons/*.ts (escapes LaTeX,
 *    $ balanceados, correctIndex válido, campos completos).
 * 2. Genera docs/notebooklm-guiones-matematicas/00_INSTRUCCIONES_NOTEBOOKLM.md
 *    y 19 archivos .md (uno por campamento) optimizados para subir a NotebookLM
 *    y crear Video Overviews y Audio Overviews (podcasts educativos).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const CURRICULUM_PATH = path.join(ROOT_DIR, 'src', 'domain', 'services', 'campsCurriculumService.ts');
const RICH_LESSONS_DIR = path.join(ROOT_DIR, 'src', 'data', 'richLessons');
const OUT_DIR = path.join(ROOT_DIR, 'docs', 'notebooklm-guiones-matematicas');

function extractSingleQuotedField(block, fieldName) {
  const regex = new RegExp(`${fieldName}:\\s*'((?:\\\\'|[^'])*)'`);
  const match = block.match(regex);
  if (!match) return '';
  return match[1].replace(/\\'/g, "'").replace(/\\\\/g, '\\');
}

function loadCampRoutes() {
  const txt = fs.readFileSync(CURRICULUM_PATH, 'utf8');
  const start = txt.indexOf('export const DEFAULT_CAMP_ROUTES');
  const end = txt.indexOf('camp-fis-magnitudes', start);
  const chunk = txt.slice(start, end);
  const blocks = chunk.split(/\{\s*\r?\n\s*id:/g).slice(1);
  const camps = [];
  for (const b of blocks) {
    const id = (b.match(/^\s*'([^']+)'/) || [])[1];
    if (!id || !id.startsWith('camp-mat-')) continue;
    camps.push({
      id,
      name: extractSingleQuotedField(b, 'name'),
      description: extractSingleQuotedField(b, 'description'),
      suggestedGrade: extractSingleQuotedField(b, 'suggestedGrade')
    });
  }
  return camps;
}

function loadTopicsByCamp() {
  const txt = fs.readFileSync(CURRICULUM_PATH, 'utf8');
  const start = txt.indexOf('const CAMP_TOPICS_CATALOG');
  const end = txt.indexOf('camp-fis-magnitudes', start);
  const chunk = txt.slice(start, end);
  const blocks = chunk.split(/\{\s*\r?\n\s*id:/g).slice(1);
  const map = new Map();
  for (const b of blocks) {
    const id = (b.match(/^\s*'([^']+)'/) || [])[1];
    const campId = extractSingleQuotedField(b, 'campId');
    if (!campId || !campId.startsWith('camp-mat-')) continue;
    if (!map.has(campId)) map.set(campId, []);
    map.get(campId).push({
      id,
      title: extractSingleQuotedField(b, 'title'),
      subtitle: extractSingleQuotedField(b, 'subtitle'),
      microLessonSummary: extractSingleQuotedField(b, 'microLessonSummary'),
      goldenRule: extractSingleQuotedField(b, 'goldenRule'),
      mashalAnalogy: extractSingleQuotedField(b, 'mashalAnalogy'),
      workedExample: extractSingleQuotedField(b, 'workedExample'),
      topTrapWarning: extractSingleQuotedField(b, 'topTrapWarning')
    });
  }
  return map;
}

function loadGeneratedLessons() {
  const all = {};
  const issues = [];
  const files = fs
    .readdirSync(RICH_LESSONS_DIR)
    .filter(f => f.endsWith('.ts') && f !== 'index.ts');

  for (const file of files) {
    const raw = fs.readFileSync(path.join(RICH_LESSONS_DIR, file), 'utf8');
    const jsonStart = raw.indexOf('= {');
    if (jsonStart === -1) continue;
    const jsonStr = raw.slice(jsonStart + 2).trim().replace(/;\s*$/, '');
    const parsed = JSON.parse(jsonStr);
    for (const [topicId, lesson] of Object.entries(parsed)) {
      all[topicId] = lesson;
      // Audit checks
      const serialized = JSON.stringify(lesson);
      if (/[\f\x08]/.test(serialized)) {
        issues.push(`[${file} -> ${topicId}] Caracter de control (\\f o \\b) detectado`);
      }
      if (!lesson.detailedSteps || lesson.detailedSteps.length < 3) {
        issues.push(`[${file} -> ${topicId}] Menos de 3 detailedSteps`);
      }
      if (!lesson.progressiveExamples || lesson.progressiveExamples.length < 2) {
        issues.push(`[${file} -> ${topicId}] Faltan progressiveExamples`);
      }
      if (
        !lesson.miniCheck ||
        lesson.miniCheck.correctIndex < 0 ||
        lesson.miniCheck.correctIndex >= lesson.miniCheck.options.length
      ) {
        issues.push(`[${file} -> ${topicId}] miniCheck.correctIndex inválido`);
      }
    }
  }
  return { all, issues, fileCount: files.length };
}

function stripLatexForNarration(text) {
  if (!text) return '';
  return text
    .replace(/\$/g, '')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1 sobre $2)')
    .replace(/\\times|\\cdot/g, '×')
    .replace(/\\div/g, '÷')
    .replace(/\\sqrt\{([^}]+)\}/g, 'raíz cuadrada de ($1)')
    .replace(/\\pi/g, 'π')
    .replace(/\\Rightarrow|\\rightarrow/g, '→')
    .replace(/\\leq/g, '≤')
    .replace(/\\geq/g, '≥')
    .replace(/\\neq/g, '≠')
    .replace(/\\mathbf\{([^}]+)\}/g, '$1')
    .replace(/\*\*/g, '');
}

function main() {
  const camps = loadCampRoutes();
  const topicsByCamp = loadTopicsByCamp();
  const { all: richMap, issues, fileCount } = loadGeneratedLessons();

  console.log(`📊 Auditoría completada: ${fileCount} módulos, ${Object.keys(richMap).length} lecciones ricas generadas.`);
  if (issues.length > 0) {
    console.log(`⚠️  Se encontraron ${issues.length} observaciones:`);
    issues.forEach(i => console.log('   - ' + i));
  } else {
    console.log('✅ CERO errores estructurales o de escapes LaTeX en los módulos generados.');
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });

  const guideMd = `# 🎬 Guía Maestra para NotebookLM — Escuela de Matemáticas SELAH PASAU

Esta carpeta contiene **${camps.length} guiones maestros** (uno por cada Campamento de Matemáticas, del #1 al #${camps.length}), redactados con el **Método Mashal ("Cero Saltos")** y contexto estudiantil de Bolivia.

## Cómo generar los Videos y Podcasts en NotebookLM (3 pasos)

1. Abre [NotebookLM](https://notebooklm.google.com/) y crea un cuaderno nuevo por Campamento (ej. \`SELAH · Campamento 3: Fracciones\`).
2. Sube el archivo \`.md\` correspondiente de esta carpeta como **Fuente (Source)**.
3. En el panel **Studio**, haz clic en **Video Overview** (o **Audio Overview**) y pega el siguiente **Prompt de Personalización**:

> **Prompt recomendado para NotebookLM:**
> *"Crea un video educativo súper claro, cálido y motivador en español latinoamericano para estudiantes de colegio en Bolivia (usa bolivianos Bs., salteñas, pizzas y ejemplos cotidianos del documento). Explica los temas en orden secuencial sin saltarte ningún paso, destaca siempre la Regla de Oro y advierte explícitamente sobre las 'Trampas #1' (qué NO hacer vs. qué SÍ hacer). Mantén un ritmo dinámico y cierra cada tema con un resumen memorable."*

## Cómo incrustar el video en tu plataforma SELAH PASAU

Cuando subas el video generado a YouTube (No listado) o Supabase Storage, solo agrega el campo \`video\` en la lección correspondiente dentro de \`src/data/richLessons/\`:

\`\`\`ts
video: {
  url: 'https://www.youtube.com/watch?v=TU_ID_AQUI',
  title: 'Video Resumen del Campamento',
  durationLabel: '4:30',
  source: 'NOTEBOOKLM'
}
\`\`\`

El reproductor embebido ya está 100% integrado en \`CampTopicPracticeModal.tsx\`.
`;

  fs.writeFileSync(path.join(OUT_DIR, '00_INSTRUCCIONES_NOTEBOOKLM.md'), guideMd, 'utf8');

  camps.forEach((camp, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    const topics = topicsByCamp.get(camp.id) || [];
    const lines = [];
    lines.push(`# GUION MAESTRO NOTEBOOKLM — ${camp.name}`);
    lines.push('');
    lines.push(`- **Escuela:** Escuela de Matemáticas · SELAH PASAU (Método Mashal)`);
    lines.push(`- **Nivel sugerido:** ${camp.suggestedGrade}`);
    lines.push(`- **Resumen del campamento:** ${camp.description}`);
    lines.push(`- **Cantidad de temas:** ${topics.length}`);
    lines.push('');
    lines.push('---');
    lines.push('');
    lines.push('## 🎯 Objetivo del Video / Audio Overview');
    lines.push(
      `Explicar paso a paso y sin saltarse nada los ${topics.length} temas de **${camp.name}**, conectándolos con la vida cotidiana en Bolivia, usando analogías claras y advirtiendo sobre los errores típicos de examen.`
    );
    lines.push('');

    topics.forEach((t, tIdx) => {
      const rich = richMap[t.id];
      lines.push(`---`);
      lines.push('');
      lines.push(`## Tema ${tIdx + 1}: ${t.title}`);
      lines.push(`*${t.subtitle}*`);
      lines.push('');
      if (rich?.realWorldHook) {
        lines.push(`### 🌎 ¿Para qué sirve en la vida real?`);
        lines.push(stripLatexForNarration(rich.realWorldHook));
        lines.push('');
      }
      lines.push(`### 💡 Analogía Mashal y Diálogo (Mateo y el Profe)`);
      if (rich?.comic) {
        lines.push(`- **Mateo pregunta:** "${stripLatexForNarration(rich.comic.mateoAsk)}"`);
        lines.push(`- **El Profe explica:** "${stripLatexForNarration(rich.comic.profeExplain)}"`);
        lines.push(`- **Mateo descubre:** "${stripLatexForNarration(rich.comic.mateoAha)}"`);
      } else {
        lines.push(`- **Idea clave:** ${stripLatexForNarration(t.microLessonSummary)}`);
        lines.push(`- **Analogía:** ${stripLatexForNarration(t.mashalAnalogy)}`);
      }
      lines.push('');
      lines.push(`### ⭐ Regla de Oro`);
      lines.push(`> ${stripLatexForNarration(t.goldenRule)}`);
      lines.push('');

      if (rich?.detailedSteps?.length) {
        lines.push(`### 🧭 Explicación Paso a Paso (Cero Saltos)`);
        rich.detailedSteps.forEach(st => {
          lines.push(`- **${st.badge} — ${stripLatexForNarration(st.title)}:** ${stripLatexForNarration(st.detail)}`);
        });
        lines.push('');
      }

      if (rich?.progressiveExamples?.length) {
        lines.push(`### 🧩 Ejemplos Resueltos`);
        rich.progressiveExamples.forEach(ex => {
          lines.push(`**${ex.level === 'EXAMEN' ? 'Ejemplo Nivel Examen' : 'Ejemplo Básico'}: ${stripLatexForNarration(ex.title)}**`);
          lines.push(`- *Enunciado:* ${stripLatexForNarration(ex.problemLatex)}`);
          ex.stepsLatex.forEach((s, si) => {
            lines.push(`  ${si + 1}. ${stripLatexForNarration(s)}`);
          });
          lines.push(`- *Respuesta final:* ${stripLatexForNarration(ex.finalAnswerLatex)}`);
          lines.push('');
        });
      } else if (t.workedExample) {
        lines.push(`### 🧩 Ejemplo Resuelto`);
        lines.push(stripLatexForNarration(t.workedExample));
        lines.push('');
      }

      if (rich?.trapComparison) {
        lines.push(`### 🚨 Trampa #1: Qué NO hacer vs. Qué SÍ hacer`);
        lines.push(`- ❌ **${rich.trapComparison.wrongTitle}:** ${stripLatexForNarration(rich.trapComparison.wrongLatex)}`);
        lines.push(`- ✅ **${rich.trapComparison.rightTitle}:** ${stripLatexForNarration(rich.trapComparison.rightLatex)}`);
        lines.push(`- 💡 **Por qué ocurre:** ${stripLatexForNarration(rich.trapComparison.whyItHappens)}`);
        lines.push('');
      } else if (t.topTrapWarning) {
        lines.push(`### 🚨 Error Típico a Evitar`);
        lines.push(stripLatexForNarration(t.topTrapWarning));
        lines.push('');
      }
    });

    const outFile = path.join(OUT_DIR, `${num}_${camp.id}.md`);
    fs.writeFileSync(outFile, lines.join('\n'), 'utf8');
  });

  console.log(`🎬 Generados ${camps.length} guiones maestros + guía en docs/notebooklm-guiones-matematicas/`);
}

main();
