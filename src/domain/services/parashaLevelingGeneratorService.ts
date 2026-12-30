/**
 * Generador determinístico para la Escuela de Parashá ($0 tokens IA)
 * Cubre las 54 Parashot con preguntas sobre:
 * 1. Nombre hebreo y significado literal (con audio he-IL)
 * 2. Libro de la Torá y porción bíblica
 * 3. Lectura de la Haftará
 * 4. Conexión con el Brit Hadashá (Pacto Renovado)
 * 5. Aliyot (7 lecturas diarias) y enseñanza central
 */

import { ALL_54_PARASHOT, ParashaEntry, getParashaById } from '../../data/parashaCycleData';

export interface GeneratedParashaOption {
  readonly id: string;
  readonly label: 'A' | 'B' | 'C' | 'D';
  readonly textLatex: string;
  readonly isCorrect: boolean;
  readonly explanationLatex: string;
}

export interface GeneratedParashaQuestion {
  readonly id: string;
  readonly questionLatex: string;
  readonly audioTextHe: string;
  readonly options: ReadonlyArray<GeneratedParashaOption>;
  readonly stepByStepSolution: string;
  readonly goldenRule: string;
  readonly lifelineHint: string;
}

function makeUid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function shuffle<T>(items: ReadonlyArray<T>): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickDistractorParashot(target: ParashaEntry, count: number): ReadonlyArray<ParashaEntry> {
  const others = ALL_54_PARASHOT.filter(p => p.id !== target.id);
  return shuffle(others).slice(0, count);
}

function buildOptions(
  qId: string,
  correct: { readonly text: string; readonly why: string },
  wrongs: ReadonlyArray<{ readonly text: string; readonly why: string }>
): ReadonlyArray<GeneratedParashaOption> {
  const labels: ReadonlyArray<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
  const uniqueWrongs: Array<{ readonly text: string; readonly why: string }> = [];
  const seen = new Set<string>([correct.text.trim().toLowerCase()]);
  for (const w of wrongs) {
    const key = w.text.trim().toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      uniqueWrongs.push(w);
    }
    if (uniqueWrongs.length === 3) break;
  }
  const all = shuffle([
    { text: correct.text, isCorrect: true, why: correct.why },
    ...uniqueWrongs.map(w => ({ text: w.text, isCorrect: false, why: w.why }))
  ]);
  return all.map((item, idx) => ({
    id: `${qId}-opt-${labels[idx]}`,
    label: labels[idx],
    textLatex: item.text,
    isCorrect: item.isCorrect,
    explanationLatex: item.why
  }));
}

export const ParashaLevelingGeneratorService = {
  generateQuestionsForParasha(
    parashaId: string,
    count: number = 5
  ): ReadonlyArray<GeneratedParashaQuestion> {
    const target = getParashaById(parashaId) || ALL_54_PARASHOT[0];
    const distractors = pickDistractorParashot(target, 6);

    const q1Id = makeUid('par-mean');
    const q1: GeneratedParashaQuestion = {
      id: q1Id,
      questionLatex: `¿Qué significa literalmente el nombre hebreo de la Parashá #${target.number} **${target.nameEs}** (**${target.nameHe}**)? 🔊`,
      audioTextHe: target.nameHe,
      options: buildOptions(
        q1Id,
        {
          text: target.meaningEs,
          why: `Correcto: ${target.nameEs} (${target.nameHe}) significa "${target.meaningEs}" y corresponde a ${target.torahRef}.`
        },
        distractors.slice(0, 3).map(d => ({
          text: d.meaningEs,
          why: `"${d.meaningEs}" es el significado de Parashá ${d.nameEs} (${d.nameHe}), no de ${target.nameEs}.`
        }))
      ),
      stepByStepSolution: `${target.nameEs} (${target.nameHe}) significa "${target.meaningEs}".`,
      goldenRule: `Parashá #${target.number} ${target.nameEs} (${target.nameHe}) = "${target.meaningEs}" (${target.torahRef}).`,
      lifelineHint: `Recuerda el inicio de ${target.torahRef}.`
    };

    const q2Id = makeUid('par-torah');
    const q2: GeneratedParashaQuestion = {
      id: q2Id,
      questionLatex: `¿Qué pasaje de la Torá abarca la Parashá **${target.nameEs}** (${target.bookName})?`,
      audioTextHe: target.nameHe,
      options: buildOptions(
        q2Id,
        {
          text: target.torahRef,
          why: `Correcto: Parashá ${target.nameEs} cubre exactamente ${target.torahRef}, dividida en 7 Aliyot.`
        },
        distractors.slice(0, 3).map(d => ({
          text: d.torahRef,
          why: `${d.torahRef} corresponde a Parashá ${d.nameEs}.`
        }))
      ),
      stepByStepSolution: `La porción semanal ${target.nameEs} se lee en ${target.torahRef}.`,
      goldenRule: `Torá: ${target.torahRef} (1ra Aliyá: ${target.aliyot[0]}).`,
      lifelineHint: `Pertenece al libro de ${target.bookName}.`
    };

    const q3Id = makeUid('par-haft');
    const q3: GeneratedParashaQuestion = {
      id: q3Id,
      questionLatex: `¿Cuál es la lectura de los Profetas (**Haftará**) que acompaña a la Parashá **${target.nameEs}**?`,
      audioTextHe: target.nameHe,
      options: buildOptions(
        q3Id,
        {
          text: target.haftaraRef,
          why: `Correcto: la Haftará de ${target.nameEs} es ${target.haftaraRef}, conectada temáticamente con la porción de Torá.`
        },
        distractors.slice(1, 4).map(d => ({
          text: d.haftaraRef,
          why: `${d.haftaraRef} es la Haftará de Parashá ${d.nameEs}.`
        }))
      ),
      stepByStepSolution: `Haftará oficial de ${target.nameEs}: ${target.haftaraRef}.`,
      goldenRule: `Torá (${target.torahRef}) + Haftará (${target.haftaraRef}).`,
      lifelineHint: 'La Haftará siempre pertenece a los libros de los Profetas (Neviim).'
    };

    const q4Id = makeUid('par-brit');
    const q4: GeneratedParashaQuestion = {
      id: q4Id,
      questionLatex: `¿Qué lectura del **Brit Hadashá** (Pacto Renovado) se conecta con la Parashá **${target.nameEs}**?`,
      audioTextHe: target.nameHe,
      options: buildOptions(
        q4Id,
        {
          text: target.britHadashaRef,
          why: `Correcto: ${target.britHadashaRef}. ${target.messianicConnection}`
        },
        distractors.slice(2, 5).map(d => ({
          text: d.britHadashaRef,
          why: `${d.britHadashaRef} corresponde al estudio de Parashá ${d.nameEs}.`
        }))
      ),
      stepByStepSolution: `Brit Hadashá sugerido: ${target.britHadashaRef}. ${target.messianicConnection}`,
      goldenRule: `Conexión Mesiánica: ${target.messianicConnection}`,
      lifelineHint: target.messianicConnection
    };

    const q5Id = makeUid('par-aliya');
    const q5: GeneratedParashaQuestion = {
      id: q5Id,
      questionLatex: `¿Con qué cita bíblica inicia la **1ra Aliyá (Domingo)** de la Parashá **${target.nameEs}** y cuál es su tema central?`,
      audioTextHe: target.nameHe,
      options: buildOptions(
        q5Id,
        {
          text: `${target.aliyot[0]} — ${target.centralTheme}`,
          why: `Correcto: la 1ra Aliyá inicia en ${target.aliyot[0]} y el eje de la porción es: ${target.centralTheme}`
        },
        distractors.slice(0, 3).map(d => ({
          text: `${d.aliyot[0]} — ${d.centralTheme}`,
          why: `Ese inicio y tema pertenecen a Parashá ${d.nameEs}.`
        }))
      ),
      stepByStepSolution: `1ra Aliyá: ${target.aliyot[0]} | 7ma Aliyá: ${target.aliyot[6]}. Tema: ${target.centralTheme}`,
      goldenRule: `Las 7 Aliyot dividen la Parashá de Domingo a Shabat (${target.aliyot[0]} hasta ${target.aliyot[6]}).`,
      lifelineHint: `Busca la cita que comienza exactamente donde abre ${target.torahRef}.`
    };

    return [q1, q2, q3, q4, q5].slice(0, Math.max(1, count));
  },

  generateQuestionsForAliya(
    parashaId: string,
    aliyaNumber: number,
    count: number = 5
  ): ReadonlyArray<GeneratedParashaQuestion> {
    const target = getParashaById(parashaId);
    if (!target || target.aliyot.length === 0) return [];

    const clampedNum = Math.max(1, Math.min(target.aliyot.length, Math.floor(aliyaNumber)));
    const idx = clampedNum - 1;
    const aliyaRef = target.aliyot[idx];
    const dayNames = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Shabat'];
    const dayName = dayNames[idx] ?? `Día ${clampedNum}`;
    const others = pickDistractorParashot(target, 3);

    const aliyaRefsPool = target.aliyot
      .map((ref, i) => ({ ref, num: i + 1, day: dayNames[i] ?? `Día ${i + 1}` }))
      .filter((_, i) => i !== idx);

    const q1Id = makeUid(`parasha-aliya-${target.id}-${clampedNum}-ref`);
    const q1: GeneratedParashaQuestion = {
      id: q1Id,
      questionLatex: `En Parashá #${target.number} **${target.nameEs}** (${target.nameHe}), ¿qué porción bíblica corresponde a la **${clampedNum}ª Aliyá (${dayName})**?`,
      audioTextHe: target.nameHe,
      options: buildOptions(
        q1Id,
        {
          text: aliyaRef,
          why: `Correcto: la ${clampedNum}ª Aliyá (${dayName}) de ${target.nameEs} abarca ${aliyaRef}.`
        },
        aliyaRefsPool.slice(0, 3).map((item) => ({
          text: item.ref,
          why: `Ese rango pertenece a la ${item.num}ª Aliyá (${item.day}) de ${target.nameEs}.`
        }))
      ),
      stepByStepSolution: `La ${clampedNum}ª Aliyá de ${target.nameEs}, leída el ${dayName}, abarca exactamente ${aliyaRef}.`,
      goldenRule: `Parashá ${target.nameEs}: ${clampedNum}ª Aliyá (${dayName}) = ${aliyaRef}.`,
      lifelineHint: idx === 0
        ? `Es la apertura de la Parashá (${target.torahRef.split('–')[0]}).`
        : idx === target.aliyot.length - 1
          ? `Es el cierre de la Parashá en Shabat (7ª Aliyá / Maftir).`
          : `Sigue inmediatamente después de la ${clampedNum - 1}ª Aliyá (${target.aliyot[idx - 1]}).`
    };

    const otherDays = dayNames
      .map((d, i) => ({ day: d, num: i + 1 }))
      .filter((_, i) => i !== idx);
    const q2Id = makeUid(`parasha-aliya-${target.id}-${clampedNum}-day`);
    const q2: GeneratedParashaQuestion = {
      id: q2Id,
      questionLatex: `Según el ciclo semanal de lectura (Domingo a Shabat), ¿en qué día se estudia la **${clampedNum}ª Aliyá (${aliyaRef})** de ${target.nameEs}?`,
      audioTextHe: target.nameHe,
      options: buildOptions(
        q2Id,
        {
          text: dayName,
          why: `Correcto: la ${clampedNum}ª Aliyá siempre corresponde al día ${dayName}.`
        },
        [otherDays[0], otherDays[2] ?? otherDays[1], otherDays[4] ?? otherDays[2]].map((item) => ({
          text: item.day,
          why: `${item.day} corresponde a la ${item.num}ª Aliyá, no a la ${clampedNum}ª.`
        }))
      ),
      stepByStepSolution: `En la lectura diaria de la Parashá, 1ª=Domingo hasta 7ª=Shabat; por lo tanto, la ${clampedNum}ª Aliyá (${aliyaRef}) se lee el ${dayName}.`,
      goldenRule: '1ª=Domingo, 2ª=Lunes, 3ª=Martes, 4ª=Miércoles, 5ª=Jueves, 6ª=Viernes, 7ª=Shabat.',
      lifelineHint: `Cuenta desde el 1.er día (Domingo = 1ª Aliyá) hasta el ${clampedNum}º día.`
    };

    const seqQuestionText = idx === 0
      ? `La 1ª Aliyá (${aliyaRef}) abre Parashá ${target.nameEs}. ¿Qué Aliyá continúa inmediatamente después el Lunes?`
      : `En Parashá ${target.nameEs}, ¿qué Aliyá precede inmediatamente a la **${clampedNum}ª Aliyá (${aliyaRef})**?`;
    const seqCorrect = idx === 0
      ? `2ª Aliyá: ${target.aliyot[1]}`
      : `${clampedNum - 1}ª Aliyá: ${target.aliyot[idx - 1]}`;
    const seqDistractors = target.aliyot
      .map((ref, i) => ({
        text: `${i + 1}ª Aliyá: ${ref}`,
        why: `No es la Aliyá inmediatamente ${idx === 0 ? 'posterior' : 'anterior'} a la ${clampedNum}ª Aliyá.`
      }))
      .filter((item) => item.text !== seqCorrect && !item.text.startsWith(`${clampedNum}ª Aliyá:`))
      .slice(0, 3);

    const q3Id = makeUid(`parasha-aliya-${target.id}-${clampedNum}-seq`);
    const q3: GeneratedParashaQuestion = {
      id: q3Id,
      questionLatex: seqQuestionText,
      audioTextHe: target.nameHe,
      options: buildOptions(
        q3Id,
        {
          text: seqCorrect,
          why: idx === 0
            ? `Correcto: tras la 1ª Aliyá (${aliyaRef}) continúa la 2ª Aliyá (${target.aliyot[1]}).`
            : `Correcto: antes de la ${clampedNum}ª Aliyá (${aliyaRef}) se lee la ${clampedNum - 1}ª Aliyá (${target.aliyot[idx - 1]}).`
        },
        seqDistractors
      ),
      stepByStepSolution: idx === 0
        ? `Después de abrir con la 1ª Aliyá (${aliyaRef}), el Lunes continúa con la 2ª Aliyá (${target.aliyot[1]}).`
        : `Justo antes de la ${clampedNum}ª Aliyá (${aliyaRef}) se lee la ${clampedNum - 1}ª Aliyá (${target.aliyot[idx - 1]}).`,
      goldenRule: `Secuencia continua de ${target.nameEs}: cada Aliyá retoma exactamente donde terminó la anterior.`,
      lifelineHint: idx === 0
        ? 'Busca la 2ª Aliyá (Lunes).'
        : `Busca la ${clampedNum - 1}ª Aliyá.`
    };

    const q4Id = makeUid(`parasha-aliya-${target.id}-${clampedNum}-mean`);
    const q4: GeneratedParashaQuestion = {
      id: q4Id,
      questionLatex: `Escucha/lee el nombre hebreo de la Parashá de esta ${clampedNum}ª Aliyá (${aliyaRef}): "${target.nameHe}". ¿Cuál es su significado y libro de la Torá?`,
      audioTextHe: target.nameHe,
      options: buildOptions(
        q4Id,
        {
          text: `${target.meaningEs} (${target.bookName})`,
          why: `Correcto: ${target.nameEs} (${target.nameHe}) significa "${target.meaningEs}" y está en ${target.bookName}.`
        },
        others.map((o) => ({
          text: `${o.meaningEs} (${o.bookName})`,
          why: `Eso corresponde a Parashá ${o.nameEs} (${o.nameHe}), no a ${target.nameEs}.`
        }))
      ),
      stepByStepSolution: `${target.nameEs} (${target.nameHe}) significa "${target.meaningEs}" y pertenece al libro de ${target.bookName}.`,
      goldenRule: `${target.nameEs} = "${target.meaningEs}" · Libro: ${target.bookName} · Rango total: ${target.torahRef}.`,
      lifelineHint: target.centralTheme
    };

    const q5Id = makeUid(`parasha-aliya-${target.id}-${clampedNum}-haftara`);
    const q5: GeneratedParashaQuestion = {
      id: q5Id,
      questionLatex: `Al completar la ${clampedNum}ª Aliyá (${aliyaRef}) de Parashá ${target.nameEs}, ¿qué lectura de Haftará y Brit Hadashá acompaña a esta Parashá?`,
      audioTextHe: target.nameHe,
      options: buildOptions(
        q5Id,
        {
          text: `Haftará: ${target.haftaraRef} · Brit Hadashá: ${target.britHadashaRef}`,
          why: `Correcto: ${target.messianicConnection}`
        },
        others.map((o) => ({
          text: `Haftará: ${o.haftaraRef} · Brit Hadashá: ${o.britHadashaRef}`,
          why: `Esa combinación corresponde a Parashá ${o.nameEs}, no a ${target.nameEs}.`
        }))
      ),
      stepByStepSolution: `${target.messianicConnection} (Haftará: ${target.haftaraRef}; Brit Hadashá: ${target.britHadashaRef}).`,
      goldenRule: `Toda Parashá conecta Torá (${target.torahRef}), Profetas (${target.haftaraRef}) y Brit Hadashá (${target.britHadashaRef}).`,
      lifelineHint: target.messianicConnection
    };

    return [q1, q2, q3, q4, q5].slice(0, Math.max(1, count));
  }
};
