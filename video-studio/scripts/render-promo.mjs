#!/usr/bin/env node
/**
 * Renderizador de Videos Promocionales (TikTok / Reels / WhatsApp Status)
 * Uso:
 *   node scripts/render-promo.mjs --campaign=mate --format=9x16 --voice=es-MX-DaliaNeural
 *   node scripts/render-promo.mjs --campaign=esfm --format=9x16 --voice=es-MX-DaliaNeural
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

function parseArgs(argv) {
  const args = {
    campaign: 'mate',
    format: '9x16',
    voice: 'es-MX-DaliaNeural',
    fps: 30,
    forceTts: false
  };
  for (const token of argv) {
    if (token === '--force-tts') args.forceTts = true;
    else if (token.startsWith('--campaign=')) args.campaign = token.slice('--campaign='.length).trim().toLowerCase();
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
      // Fallback
    }
  }
  return Math.max(2.5, fs.statSync(mp3Path).size / 6000);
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
  fs.writeFileSync(outMp3Path, Buffer.concat(chunks));
  return measureMp3DurationSeconds(outMp3Path);
}

const CAMPAIGNS = {
  mate: [
    {
      id: '01_hook',
      kind: 'HOOK',
      badge: 'Atención Papás',
      headline: '¿Tu hijo sufre con Fracciones, Regla de Tres o Álgebra?',
      subtext: 'Deja de gastar 400 bolivianos al mes en clases particulares.',
      imageFile: 'promo-assets/mateo-oops.jpg',
      imageCaption: 'Historietas "Cero Saltos" dentro de la plataforma',
      narration: 'Atención papás. ¿Tu hijo sufre con fracciones, regla de tres o álgebra? Deja de gastar cuatrocientos bolivianos al mes en clases particulares.'
    },
    {
      id: '02_solution',
      kind: 'SOLUTION',
      badge: 'Campamento Mate',
      headline: '15 minutos al día desde el celular, sin peleas',
      subtext: 'Radiografía de 2 minutos, pizarra táctil y Diploma PDF.',
      imageFile: 'promo-assets/screen-hero.png',
      imageCaption: 'Vista real desde celular · proyectoedu.cloud',
      isPhoneMockup: true,
      bullets: [
        '✅ Pizarra táctil + Juegos visuales',
        '✅ Diploma PDF verificable al completar'
      ],
      narration: 'Con el Campamento de Matemáticas, tu hijo estudia solo quince minutos al día desde el celular, sin peleas. Incluye radiografía de dos minutos, pizarra táctil y diploma PDF.'
    },
    {
      id: '03_bonuses',
      kind: 'BONUSES',
      badge: '🎁 6 Bonos Gratis',
      headline: '¡Inscríbelo a Mate y llévate 6 Escuelas GRATIS!',
      subtext: 'Todo incluido sin pagar ni un peso extra:',
      imageFile: 'promo-assets/profe-explain.jpg',
      imageCaption: 'Explicaciones paso a paso con método socrático',
      bullets: [
        '⚡ Física y Química paso a paso',
        '🧬 Biología, Lenguaje y Ortografía',
        '🌎 Inglés A1–B1 y Hebreo con audio nativo'
      ],
      narration: 'Y lo mejor: al inscribirlo al campamento de matemáticas, te llevas gratis como bono seis escuelas más: física, química, biología, lenguaje, inglés y hebreo.'
    },
    {
      id: '04_offer',
      kind: 'OFFER',
      badge: 'Oferta Bolivia QR',
      headline: 'Plan Hermanos: 2 cuentas por 90 días',
      subtext: 'Cada hermano con su propio horario y progreso separado.',
      imageFile: 'promo-assets/exam-success-celebration.jpg',
      priceMain: 'Bs. 89 (o Bs. 49 / mes)',
      priceSub: 'Pago único por QR · Sin tarjeta de crédito',
      narration: 'Todo desde cuarenta y nueve bolivianos al mes, o aprovecha el Plan Hermanos: dos cuentas independientes por noventa días a solo ochenta y nueve bolivianos con pago por QR.'
    },
    {
      id: '05_cta',
      kind: 'CTA',
      badge: 'Empieza Hoy',
      headline: 'Haz la Radiografía gratis de 2 minutos',
      subtext: 'Entra ahora a proyectoedu.cloud o escríbenos directo por WhatsApp.',
      imageFile: 'promo-assets/mobile-study-session.jpg',
      ctaKeyword: '📲 Escribe "MATE" al WhatsApp',
      narration: 'Haz la radiografía gratis de dos minutos en proyecto edu punto cloud, o escríbenos la palabra MATE a nuestro WhatsApp para activarlo hoy mismo.'
    }
  ],
  esfm: [
    {
      id: '01_hook',
      kind: 'HOOK',
      badge: 'Postulantes ESFM',
      headline: '¿Postulas a la Normal y temes caer en las trampas del examen?',
      subtext: 'Memorizar PDFs sueltos es la razón #1 de reprobación.',
      imageFile: 'promo-assets/hero-students-bolivia.jpg',
      narration: '¿Postulas a la ESFM y temes caer en las trampas del examen? Memorizar PDFs sueltos es la razón número uno de reprobación.'
    },
    {
      id: '02_solution',
      kind: 'SOLUTION',
      badge: 'Método Selah',
      headline: 'Mide en 5 minutos cuántos puntos te faltan para entrar',
      subtext: 'Simulacros cronometrados, Hoja Óptica OMR y Tutor anti-trampas.',
      imageFile: 'promo-assets/screen-hero.png',
      isPhoneMockup: true,
      bullets: [
        '🎯 Brecha real frente a la nota de corte',
        '🖨️ Cuadernillos PDF + Hoja OMR + Modo Revancha'
      ],
      narration: 'En proyecto edu punto cloud mides en cinco minutos cuántos puntos exactos te faltan, entrenas con simulacros cronometrados, hoja óptica OMR y modo revancha.'
    },
    {
      id: '03_offer',
      kind: 'OFFER',
      badge: 'Pase ESFM',
      headline: 'Todo desbloqueado hasta el examen',
      subtext: 'Funciona con pocos megas desde cualquier departamento de Bolivia.',
      imageFile: 'promo-assets/exam-success-celebration.jpg',
      priceMain: 'Bs. 79 · Pago único QR',
      priceSub: 'Sin mensualidades ni tarjeta',
      narration: 'Asegura tu Pase hasta febrero con un pago único por QR de setenta y nueve bolivianos, sin mensualidades.'
    },
    {
      id: '04_cta',
      kind: 'CTA',
      badge: 'Empieza Gratis',
      headline: 'Haz tu Diagnóstico ESFM hoy mismo',
      subtext: 'Entra a proyectoedu.cloud o escríbenos directo por WhatsApp.',
      imageFile: 'promo-assets/mobile-study-session.jpg',
      ctaKeyword: '📲 Escribe "ESFM" al WhatsApp',
      narration: 'Haz tu diagnóstico ESFM gratis en proyecto edu punto cloud o escríbenos ESFM por WhatsApp.'
    }
  ]
};

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const blueprints = CAMPAIGNS[args.campaign];
  if (!blueprints) {
    throw new Error(`Campaña desconocida: "${args.campaign}". Usa --campaign=mate o --campaign=esfm`);
  }

  console.log(`\n🎬 Generando video promo "${args.campaign}" (${args.format}) con voz ${args.voice}...`);
  const audioRelDir = path.join('audio', `promo_${args.campaign}`);
  const audioAbsDir = path.join(STUDIO_DIR, 'public', audioRelDir);
  fs.mkdirSync(audioAbsDir, { recursive: true });

  const finalScenes = [];
  let totalSec = 0;

  for (let i = 0; i < blueprints.length; i++) {
    const bp = blueprints[i];
    const mp3Name = `${bp.id}.mp3`;
    const mp3Abs = path.join(audioAbsDir, mp3Name);
    process.stdout.write(`  🔊 [${i + 1}/${blueprints.length}] ${bp.id}... `);
    const dur = await synthesizeMp3(bp.narration, args.voice, mp3Abs, args.forceTts);
    const padded = dur + 0.45;
    totalSec += padded;
    const durationInFrames = Math.ceil(padded * args.fps);
    console.log(`✅ ${dur.toFixed(1)}s`);

    const { narration: _n, ...sceneProps } = bp;
    finalScenes.push({
      ...sceneProps,
      durationInFrames,
      audioFile: `${audioRelDir.replace(/\\/g, '/')}/${mp3Name}`
    });
  }

  const propsPayload = {
    campaignId: args.campaign,
    brandName: 'proyectoedu.cloud',
    format: args.format === '16x9' ? '16x9' : '9x16',
    fps: args.fps,
    scenes: finalScenes
  };

  const tmpDir = path.join(STUDIO_DIR, 'tmp');
  const outDir = path.join(STUDIO_DIR, 'out');
  fs.mkdirSync(tmpDir, { recursive: true });
  fs.mkdirSync(outDir, { recursive: true });

  const propsPath = path.join(tmpDir, `promo_${args.campaign}.props.json`);
  const outMp4Path = path.join(outDir, `promo_${args.campaign}_${propsPayload.format}.mp4`);
  fs.writeFileSync(propsPath, JSON.stringify(propsPayload, null, 2), 'utf8');

  console.log(`\n🎥 Renderizando MP4 (${totalSec.toFixed(1)}s) → ${path.relative(ROOT_DIR, outMp4Path)}`);
  const remotionCli = path.join(STUDIO_DIR, 'node_modules', '@remotion', 'cli', 'remotion-cli.js');
  execFileSync(
    process.execPath,
    [remotionCli, 'render', 'src/index.ts', 'SelahPromo', outMp4Path, `--props=${propsPath}`],
    { cwd: STUDIO_DIR, stdio: 'inherit' }
  );

  console.log(`\n✨ ¡Video promocional listo en: ${outMp4Path}`);
}

main().catch(err => {
  console.error('\n❌ Error al renderizar promo:', err);
  process.exit(1);
});
