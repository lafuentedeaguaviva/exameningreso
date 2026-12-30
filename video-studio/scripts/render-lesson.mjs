#!/usr/bin/env node
/**
 * Renderizador automático de Micro-Videos SELAH PASAU (Remotion + KaTeX + Edge TTS)
 * ---------------------------------------------------------------------------------
 * Uso:
 *   node scripts/render-lesson.mjs --topic=tema-mat-frac-mixtas --format=16x9 --voice=es-MX-DaliaNeural
 *   node scripts/render-lesson.mjs --topic=tema-mat-ecuaciones-lineales --format=9x16 --voice=es-MX-JorgeNeural
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STUDIO_DIR = path.resolve(__dirname, '..');
const ROOT_DIR = path.resolve(STUDIO_DIR, '..');
const RICH_LESSONS_DIR = path.join(ROOT_DIR, 'src', 'data', 'richLessons');
const CURRICULUM_PATH = path.join(ROOT_DIR, 'src', 'domain', 'services', 'campsCurriculumService.ts');

function parseArgs(argv) {
  const args = {
    topic: 'tema-mat-frac-mixtas',
    format: '16x9',
    voice: 'es-MX-DaliaNeural',
    fps: 30,
    forceTts: false
  };
  for (const token of argv) {
    if (token === '--force-tts') args.forceTts = true;
    else if (token.startsWith('--topic=')) args.topic = token.slice('--topic='.length).trim();
    else if (token.startsWith('--format=')) args.format = token.slice('--format='.length).trim();
    else if (token.startsWith('--voice=')) args.voice = token.slice('--voice='.length).trim();
  }
  return args;
}

function findRemotionFfprobe() {
  const remotionDir = path.join(STUDIO_DIR, 'node_modules', '@remotion');
  if (!fs.existsSync(remotionDir)) return null;
  for (const entry of fs.readdirSync(remotionDir)) {
    if (!entry.startsWith('compositor-')) continue;
    const candidate = path.join(remotionDir, entry, process.platform === 'win32' ? 'ffprobe.exe' : 'ffprobe');
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

function measureMp3DurationSeconds(mp3Path) {
  const ffprobe = findRemotionFfprobe();
  if (ffprobe) {
    try {
      const out = execFileSync(
        ffprobe,
        ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', mp3Path],
        { encoding: 'utf8' }
      ).trim();
      const val = Number(out);
      if (Number.isFinite(val) && val > 0) return val;
    } catch {
      // Fallback a estimación por tamaño
    }
  }
  const stat = fs.statSync(mp3Path);
  return Math.max(2.5, stat.size / 6000);
}

function extractSingleQuotedField(block, fieldName) {
  const regex = new RegExp(`${fieldName}:\\s*'((?:\\\\'|[^'])*)'`);
  const match = block.match(regex);
  if (!match) return '';
  return match[1].replace(/\\'/g, "'").replace(/\\\\/g, '\\');
}

function findTopicMeta(topicId) {
  const txt = fs.readFileSync(CURRICULUM_PATH, 'utf8');
  const idx = txt.indexOf(`id: '${topicId}'`);
  if (idx === -1) return { title: topicId, subtitle: '', campId: '', campName: 'Escuela de Matemáticas', goldenRule: '' };
  const snippet = txt.slice(idx, idx + 2200);
  const campId = extractSingleQuotedField(snippet, 'campId');
  let campName = 'Escuela de Matemáticas';
  if (campId) {
    const cIdx = txt.indexOf(`id: '${campId}'`);
    if (cIdx !== -1) {
      campName = extractSingleQuotedField(txt.slice(cIdx, cIdx + 600), 'name') || campName;
    }
  }
  return {
    title: extractSingleQuotedField(snippet, 'title') || topicId,
    subtitle: extractSingleQuotedField(snippet, 'subtitle'),
    campId,
    campName,
    goldenRule: extractSingleQuotedField(snippet, 'goldenRule')
  };
}

function findRichLesson(topicId) {
  const files = fs.readdirSync(RICH_LESSONS_DIR).filter(f => f.endsWith('.ts') && f !== 'index.ts');
  for (const file of files) {
    const raw = fs.readFileSync(path.join(RICH_LESSONS_DIR, file), 'utf8');
    if (!raw.includes(`"${topicId}"`)) continue;
    const jsonStart = raw.indexOf('= {');
    if (jsonStart === -1) continue;
    const jsonStr = raw.slice(jsonStart + 2).trim().replace(/;\s*$/, '');
    const parsed = JSON.parse(jsonStr);
    if (parsed[topicId]) return parsed[topicId];
  }
  throw new Error(`No se encontró la lección rica para topicId="${topicId}" en src/data/richLessons/`);
}

function latexToSpokenSpanish(text) {
  if (!text) return '';
  return text
    .replace(/\$/g, '')
    .replace(/\*\*/g, '')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1 sobre $2')
    .replace(/\\sqrt\{([^}]+)\}/g, 'raíz cuadrada de $1')
    .replace(/\\times|\\cdot/g, ' por ')
    .replace(/\\div/g, ' dividido entre ')
    .replace(/\\Rightarrow|\\rightarrow|→/g, ', entonces ')
    .replace(/\\leq|≤/g, ' menor o igual que ')
    .replace(/\\geq|≥/g, ' mayor o igual que ')
    .replace(/\\neq|≠/g, ' distinto de ')
    .replace(/\\pi|π/g, ' pi ')
    .replace(/\\mathbf\{([^}]+)\}/g, '$1')
    .replace(/=/g, ' igual a ')
    .replace(/\+/g, ' más ')
    .replace(/−/g, ' menos ')
    .replace(/(\d+)\/(\d+)/g, '$1 sobre $2')
    .replace(/[⚡🎯🧩🚨✅❌💡🌎📐⭐🧭]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

async function synthesizeMp3(text, voice, outMp3Path, forceTts) {
  fs.mkdirSync(path.dirname(outMp3Path), { recursive: true });
  if (!forceTts && fs.existsSync(outMp3Path) && fs.statSync(outMp3Path).size > 2000) {
    return measureMp3DurationSeconds(outMp3Path);
  }
  const tts = new MsEdgeTTS();
  await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  const { audioStream } = tts.toStream(text);
  const chunks = [];
  await new Promise((resolve, reject) => {
    audioStream.on('data', chunk => chunks.push(chunk));
    audioStream.on('end', resolve);
    audioStream.on('error', reject);
  });
  const buffer = Buffer.concat(chunks);
  fs.writeFileSync(outMp3Path, buffer);
  return measureMp3DurationSeconds(outMp3Path);
}

function buildSceneBlueprints(meta, lesson) {
  const scenes = [];

  // 1. Intro + Gancho Real
  scenes.push({
    id: '01_intro',
    kind: 'INTRO',
    badge: 'Introducción',
    heading: meta.title,
    bodyLatex: lesson.realWorldHook || meta.subtitle,
    narration: `Hola, bienvenido a Selah Pasau. Hoy vamos a aprender ${meta.title}. ${latexToSpokenSpanish(lesson.realWorldHook || meta.subtitle)}`
  });

  // 2. Cómic Mateo y el Profe
  if (lesson.comic) {
    scenes.push({
      id: '02_comic',
      kind: 'COMIC',
      badge: 'Duda Clave',
      heading: '¿Por qué funciona así?',
      mateoAsk: lesson.comic.mateoAsk,
      profeExplain: lesson.comic.profeExplain,
      mateoAha: lesson.comic.mateoAha,
      narration: `Mateo pregunta: ${latexToSpokenSpanish(lesson.comic.mateoAsk)}. El profe explica: ${latexToSpokenSpanish(lesson.comic.profeExplain)}`
    });
  }

  // 3. Pasos detallados (primeros 3 pasos esenciales para mantener ritmo ágil de ~90s)
  const steps = (lesson.detailedSteps || []).slice(0, 3);
  steps.forEach((st, idx) => {
    scenes.push({
      id: `03_step_${idx + 1}`,
      kind: 'STEP',
      badge: st.badge || `Paso ${idx + 1}`,
      heading: st.title,
      bodyLatex: st.detail,
      narration: `${latexToSpokenSpanish(st.title)}. ${latexToSpokenSpanish(st.detail)}`
    });
  });

  // 4. Ejemplo Básico Paso a Paso
  const basicEx = (lesson.progressiveExamples || [])[0];
  if (basicEx) {
    scenes.push({
      id: '04_example',
      kind: 'EXAMPLE',
      badge: 'Ejemplo Resuelto',
      heading: basicEx.title,
      bodyLatex: basicEx.problemLatex,
      subItemsLatex: basicEx.stepsLatex.slice(0, 4),
      finalAnswerLatex: basicEx.finalAnswerLatex,
      narration: `Veamos un ejemplo paso a paso. ${latexToSpokenSpanish(basicEx.problemLatex)}. ${basicEx.stepsLatex.slice(0, 4).map(latexToSpokenSpanish).join('. ')}. La respuesta final es ${latexToSpokenSpanish(basicEx.finalAnswerLatex)}.`
    });
  }

  // 5. Contraste Anti-Trampa
  if (lesson.trapComparison) {
    scenes.push({
      id: '05_trap',
      kind: 'TRAP',
      badge: '¡Cuidado con la Trampa!',
      heading: 'Qué NO hacer vs. Qué SÍ hacer',
      wrongTitle: lesson.trapComparison.wrongTitle,
      wrongLatex: lesson.trapComparison.wrongLatex,
      rightTitle: lesson.trapComparison.rightTitle,
      rightLatex: lesson.trapComparison.rightLatex,
      narration: `Ojo con el error más común: ${latexToSpokenSpanish(lesson.trapComparison.wrongTitle)}. ${latexToSpokenSpanish(lesson.trapComparison.whyItHappens)}`
    });
  }

  // 6. Cierre + Regla de Oro
  scenes.push({
    id: '06_outro',
    kind: 'OUTRO',
    badge: 'Regla de Oro',
    heading: '⭐ Recuerda siempre esto',
    bodyLatex: meta.goldenRule || lesson.comic?.mateoAha || '¡Ahora te toca practicar en SELAH PASAU!',
    narration: `Recuerda nuestra regla de oro: ${latexToSpokenSpanish(meta.goldenRule || lesson.comic?.mateoAha || '')}. Ahora sí, pasa a los ejercicios interactivos en Selah Pasau. ¡Tú puedes!`
  });

  return scenes;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const meta = findTopicMeta(args.topic);
  const lesson = findRichLesson(args.topic);
  const blueprints = buildSceneBlueprints(meta, lesson);

  console.log(`\n🎬 Preparando video para: ${meta.title} (${args.topic})`);
  console.log(`   Formato: ${args.format} | Voz: ${args.voice} | Escenas: ${blueprints.length}`);

  const audioRelDir = path.join('audio', args.topic);
  const audioAbsDir = path.join(STUDIO_DIR, 'public', audioRelDir);
  fs.mkdirSync(audioAbsDir, { recursive: true });

  const finalScenes = [];
  let totalSeconds = 0;

  for (let i = 0; i < blueprints.length; i++) {
    const bp = blueprints[i];
    const mp3Name = `${bp.id}.mp3`;
    const mp3Abs = path.join(audioAbsDir, mp3Name);
    process.stdout.write(`  🔊 [${i + 1}/${blueprints.length}] Audio ${bp.id}... `);
    const durSec = await synthesizeMp3(bp.narration, args.voice, mp3Abs, args.forceTts);
    const paddedSec = durSec + 0.6;
    totalSeconds += paddedSec;
    const durationInFrames = Math.ceil(paddedSec * args.fps);
    console.log(`✅ ${durSec.toFixed(1)}s (${durationInFrames} frames)`);

    const { narration: _n, ...sceneProps } = bp;
    finalScenes.push({
      ...sceneProps,
      durationInFrames,
      audioFile: `${audioRelDir.replace(/\\/g, '/')}/${mp3Name}`
    });
  }

  const propsPayload = {
    topicId: args.topic,
    campName: meta.campName,
    title: meta.title,
    subtitle: meta.subtitle,
    format: args.format === '9x16' ? '9x16' : '16x9',
    fps: args.fps,
    scenes: finalScenes
  };

  const tmpDir = path.join(STUDIO_DIR, 'tmp');
  const outDir = path.join(STUDIO_DIR, 'out');
  fs.mkdirSync(tmpDir, { recursive: true });
  fs.mkdirSync(outDir, { recursive: true });

  const propsPath = path.join(tmpDir, `${args.topic}.props.json`);
  const outMp4Path = path.join(outDir, `${args.topic}_${propsPayload.format}.mp4`);
  fs.writeFileSync(propsPath, JSON.stringify(propsPayload, null, 2), 'utf8');

  console.log(`\n🎥 Renderizando MP4 (${totalSeconds.toFixed(1)}s totales) → ${path.relative(ROOT_DIR, outMp4Path)}`);
  const remotionCli = path.join(STUDIO_DIR, 'node_modules', '@remotion', 'cli', 'remotion-cli.js');
  execFileSync(
    process.execPath,
    [remotionCli, 'render', 'src/index.ts', 'SelahMathLesson', outMp4Path, `--props=${propsPath}`],
    { cwd: STUDIO_DIR, stdio: 'inherit' }
  );

  console.log(`\n✨ ¡Video MP4 listo en: ${outMp4Path}`);
}

main().catch(err => {
  console.error('\n❌ Error al renderizar:', err);
  process.exit(1);
});
