/**
 * Fábrica determinística de Razonamiento Lógico, Series y Psicotécnicos ($0 tokens IA)
 * calibrada para ESFM (Normales), ANAPOL, COLMIL y pruebas de aptitud universitaria en Bolivia.
 * Incluye los 6 campos del Método Mashal, trampas cognitivas y secuencias gráficas SVG.
 */
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { DeepSeekIngestionService } from './deepseekIngestionService';
import {
  buildLogicClockRotRecipe,
  buildLogicDominoRecipe
} from './svgDiagramResolver';

export type LogicLevelingTemplateId =
  | 'LOGICA_SERIES_NUMERICAS'
  | 'LOGICA_SERIES_ALFANUMERICAS'
  | 'LOGICA_ANALOGIAS_NUMERICAS'
  | 'LOGICA_SECUENCIAS_DOMINO_SVG'
  | 'LOGICA_ROTACION_FIGURAS_SVG'
  | 'LOGICA_SILOGISMOS_PROPOSICIONES'
  | 'LOGICA_EDADES_Y_REGLA_INVERSA';

export type LogicLevelingArea =
  | 'SERIES'
  | 'ANALOGÍAS'
  | 'PSICOTÉCNICO SVG'
  | 'LÓGICA VERBAL'
  | 'RAZONAMIENTO APLICADO';

export interface LogicTemplateDefinition {
  readonly id: LogicLevelingTemplateId;
  readonly area: LogicLevelingArea;
  readonly topicId: string;
  readonly topicName: string;
  readonly subtopicId: string;
  readonly subtopicName: string;
  readonly conceptFamilyId: string;
  readonly label: string;
}

export interface GeneratedLogicOption {
  readonly id: string;
  readonly label: 'A' | 'B' | 'C' | 'D';
  readonly textLatex: string;
  readonly isCorrect: boolean;
  readonly cognitiveTrapType: string;
  readonly explanationLatex: string;
}

export type LogicDifficultyLevel = 1 | 2 | 3 | 4 | 5;
export type LogicDifficultyMode = '1' | '2' | '3' | '4' | '5' | 'MIXTO' | 'OFICIAL_3_5' | 'ESCALERA_1_5';

export interface GeneratedLogicLevelingQuestion {
  readonly id: string;
  readonly templateId: LogicLevelingTemplateId;
  readonly area: LogicLevelingArea;
  readonly subjectId: string;
  readonly topicId: string;
  readonly topicName: string;
  readonly subtopicId: string;
  readonly subtopicName: string;
  readonly conceptFamilyId: string;
  readonly difficultyLevel: LogicDifficultyLevel;
  readonly estimatedSeconds: number;
  readonly questionLatex: string;
  readonly diagramImageUrl?: string;
  readonly options: ReadonlyArray<GeneratedLogicOption>;
  readonly trapAnalysis: string;
  readonly stepByStepSolution: string;
  readonly examTip: string;
  readonly mashalAnalogy: string;
  readonly goldenRule: string;
  readonly lifelineHint: string;
  readonly bibliographicSource: string;
}

export const LOGIC_LEVELING_TEMPLATES: ReadonlyArray<LogicTemplateDefinition> = [
  {
    id: 'LOGICA_SERIES_NUMERICAS',
    area: 'SERIES',
    topicId: 'tema-niv-log-series',
    topicName: 'Series y Sucesiones Numéricas',
    subtopicId: 'sub-niv-log-series-compuestas',
    subtopicName: 'Diferencias de 2do Orden y Series Combinadas',
    conceptFamilyId: 'fam-niv-log-series-num',
    label: 'Series · Numéricas Compuestas'
  },
  {
    id: 'LOGICA_SERIES_ALFANUMERICAS',
    area: 'SERIES',
    topicId: 'tema-niv-log-series',
    topicName: 'Series y Sucesiones Numéricas',
    subtopicId: 'sub-niv-log-series-alfanum',
    subtopicName: 'Series Alfanuméricas y Saltos de Letras',
    conceptFamilyId: 'fam-niv-log-series-alfa',
    label: 'Series · Alfanuméricas (A–Z)'
  },
  {
    id: 'LOGICA_ANALOGIAS_NUMERICAS',
    area: 'ANALOGÍAS',
    topicId: 'tema-niv-log-analogias',
    topicName: 'Analogías y Distribuciones Numéricas',
    subtopicId: 'sub-niv-log-analogias-centro',
    subtopicName: 'Patrones de Número Central (ESFM/ANAPOL)',
    conceptFamilyId: 'fam-niv-log-analogias',
    label: 'Analogías · Distribuciones Numéricas'
  },
  {
    id: 'LOGICA_SECUENCIAS_DOMINO_SVG',
    area: 'PSICOTÉCNICO SVG',
    topicId: 'tema-niv-log-psicotecnico',
    topicName: 'Psicotécnico Visual y Abstracto',
    subtopicId: 'sub-niv-log-domino-svg',
    subtopicName: 'Secuencias de Dominó (SVG)',
    conceptFamilyId: 'fam-niv-log-domino',
    label: 'Psicotécnico · Dominó (SVG)'
  },
  {
    id: 'LOGICA_ROTACION_FIGURAS_SVG',
    area: 'PSICOTÉCNICO SVG',
    topicId: 'tema-niv-log-psicotecnico',
    topicName: 'Psicotécnico Visual y Abstracto',
    subtopicId: 'sub-niv-log-rotacion-svg',
    subtopicName: 'Rotación Espacial de Figuras (SVG)',
    conceptFamilyId: 'fam-niv-log-rotacion',
    label: 'Psicotécnico · Rotación (SVG)'
  },
  {
    id: 'LOGICA_SILOGISMOS_PROPOSICIONES',
    area: 'LÓGICA VERBAL',
    topicId: 'tema-niv-log-silogismos',
    topicName: 'Lógica Proposicional y Silogismos',
    subtopicId: 'sub-niv-log-deduccion',
    subtopicName: 'Deducción Válida y Falacias',
    conceptFamilyId: 'fam-niv-log-silogismos',
    label: 'Lógica · Silogismos y Condicionales'
  },
  {
    id: 'LOGICA_EDADES_Y_REGLA_INVERSA',
    area: 'RAZONAMIENTO APLICADO',
    topicId: 'tema-niv-log-aplicado',
    topicName: 'Problemas de Razonamiento Aplicado',
    subtopicId: 'sub-niv-log-edades-inversa',
    subtopicName: 'Problemas de Edades y Regla de Tres Inversa',
    conceptFamilyId: 'fam-niv-log-aplicado',
    label: 'Aplicado · Edades y Regla Inversa'
  }
];

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom<T>(items: ReadonlyArray<T>): T {
  return items[randInt(0, items.length - 1)];
}

function makeUid(prefix: string): string {
  const rnd = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now().toString(36)}-${rnd}`;
}

interface RawOptionSeed {
  readonly textLatex: string;
  readonly isCorrect: boolean;
  readonly cognitiveTrapType: string;
  readonly explanationLatex: string;
}

function buildBalancedOptions(
  questionId: string,
  correctOption: RawOptionSeed,
  distractors: ReadonlyArray<RawOptionSeed>
): ReadonlyArray<GeneratedLogicOption> {
  const uniqueDistractors: RawOptionSeed[] = [];
  const seenTexts = new Set<string>([correctOption.textLatex.trim()]);

  for (const d of distractors) {
    const key = d.textLatex.trim();
    if (!seenTexts.has(key)) {
      seenTexts.add(key);
      uniqueDistractors.push(d);
    }
    if (uniqueDistractors.length === 3) break;
  }

  const all: RawOptionSeed[] = [correctOption, ...uniqueDistractors];
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }

  const labels: ReadonlyArray<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
  return all.map((opt, idx) => ({
    id: `${questionId}-opt-${labels[idx].toLowerCase()}`,
    label: labels[idx],
    textLatex: opt.textLatex,
    isCorrect: opt.isCorrect,
    cognitiveTrapType: opt.cognitiveTrapType,
    explanationLatex: opt.explanationLatex
  }));
}

function generateNumericSeriesQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedLogicLevelingQuestion {
  const tpl = LOGIC_LEVELING_TEMPLATES[0];
  const id = makeUid('q-niv-log-snum');

  if (difficulty === 1) {
    // Diferencias crecientes: +d, +(d+step), +(d+2*step), ...
    const start = randInt(2, 9);
    const d0 = randInt(2, 4);
    const step = pickRandom([2, 3]);
    const seq = [start];
    for (let i = 0; i < 4; i++) {
      seq.push(seq[seq.length - 1] + d0 + i * step);
    }
    const nextDiff = d0 + 4 * step;
    const answer = seq[seq.length - 1] + nextDiff;
    const lastDiff = d0 + 3 * step;

    const options = buildBalancedOptions(
      id,
      {
        textLatex: `$${answer}$`,
        isCorrect: true,
        cognitiveTrapType: 'NINGUNA',
        explanationLatex: `Correcto: las diferencias crecen de $${step}$ en $${step}$ ($+${d0}, +${d0 + step}, +${d0 + 2 * step}, +${lastDiff}, +${nextDiff}$), así que $${seq[4]} + ${nextDiff} = ${answer}$.`
      },
      [
        {
          textLatex: `$${seq[4] + lastDiff}$`,
          isCorrect: false,
          cognitiveTrapType: 'LECTURA_APRESURADA',
          explanationLatex: `Repetiste la última diferencia ($+${lastDiff}$) en lugar de aumentarla en $${step}$.`
        },
        {
          textLatex: `$${answer - 1}$`,
          isCorrect: false,
          cognitiveTrapType: 'ERROR_ARITMETICO',
          explanationLatex: 'Error de suma al agregar la última diferencia.'
        },
        {
          textLatex: `$${answer + step}$`,
          isCorrect: false,
          cognitiveTrapType: 'ERROR_ARITMETICO',
          explanationLatex: `Aumentaste la diferencia en $${step}$ dos veces seguidas.`
        }
      ]
    );

    return {
      id,
      templateId: tpl.id,
      area: tpl.area,
      subjectId,
      topicId: tpl.topicId,
      topicName: tpl.topicName,
      subtopicId: tpl.subtopicId,
      subtopicName: tpl.subtopicName,
      conceptFamilyId: tpl.conceptFamilyId,
      difficultyLevel: 1,
      estimatedSeconds: 45,
      questionLatex: `¿Qué número continúa en la siguiente sucesión? $$${seq.join(',\\; ')},\\; ?$$`,
      options,
      trapAnalysis:
        'Muchos postulantes repiten la última diferencia en vez de notar que las diferencias también forman una progresión creciente.',
      stepByStepSolution: `1. Calculamos las diferencias entre términos consecutivos: $+${d0}, +${d0 + step}, +${d0 + 2 * step}, +${lastDiff}$.\n2. Notamos que cada diferencia aumenta en $+${step}$, por lo que la siguiente diferencia es $+${nextDiff}$.\n3. Sumamos: $${seq[4]} + ${nextDiff} = ${answer}$.`,
      examTip: 'Cuando una serie no suma siempre lo mismo, escribe las diferencias debajo: casi siempre ahí aparece el patrón oculto.',
      mashalAnalogy:
        'Es como un auto acelerando: cada segundo avanza un poco más que en el segundo anterior.',
      goldenRule: 'En series de 2do orden, la diferencia de las diferencias es constante.',
      lifelineHint: `Resta cada número con el anterior para ver cuánto aumenta el salto en cada paso.`,
      bibliographicSource: 'Fábrica Razonamiento Lógico Selah — Series Numéricas'
    };
  }

  // Nivel 2: Multiplicación + suma: x2 + k
  const start = randInt(2, 5);
  const k = pickRandom([1, 2, 3]);
  const seq = [start];
  for (let i = 0; i < 3; i++) {
    seq.push(seq[seq.length - 1] * 2 + k);
  }
  const answer = seq[3] * 2 + k;

  const options = buildBalancedOptions(
    id,
    {
      textLatex: `$${answer}$`,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: la regla es $\\times 2 + ${k}$, por lo tanto $${seq[3]} \\times 2 + ${k} = ${answer}$.`
    },
    [
      {
        textLatex: `$${seq[3] * 2}$`,
        isCorrect: false,
        cognitiveTrapType: 'LECTURA_APRESURADA',
        explanationLatex: `Multiplicaste por 2 pero olvidaste sumar $+${k}$.`
      },
      {
        textLatex: `$${seq[3] + (seq[3] - seq[2])}$`,
        isCorrect: false,
        cognitiveTrapType: 'CONCEPTO_CRUZADO',
        explanationLatex: 'Trataste la serie como aritmética cuando su crecimiento es multiplicativo ($\\times 2 + k$).'
      },
      {
        textLatex: `$${answer + k}$`,
        isCorrect: false,
        cognitiveTrapType: 'ERROR_ARITMETICO',
        explanationLatex: `Sumaste $+${k}$ dos veces.`
      }
    ]
  );

  return {
    id,
    templateId: tpl.id,
    area: tpl.area,
    subjectId,
    topicId: tpl.topicId,
    topicName: tpl.topicName,
    subtopicId: tpl.subtopicId,
    subtopicName: tpl.subtopicName,
    conceptFamilyId: tpl.conceptFamilyId,
    difficultyLevel: 2,
    estimatedSeconds: 55,
    questionLatex: `Determina el número que continúa la serie: $$${seq.join(',\\; ')},\\; ?$$`,
    options,
    trapAnalysis:
      'Cuando los números crecen rápido (casi se duplican en cada paso), intentar solo sumas hace perder tiempo.',
    stepByStepSolution: `1. Probamos duplicar cada término y ajustar: $${seq[0]}\\times 2 + ${k} = ${seq[1]}$, $${seq[1]}\\times 2 + ${k} = ${seq[2]}$, $${seq[2]}\\times 2 + ${k} = ${seq[3]}$.\n2. Aplicamos la misma regla: $${seq[3]}\\times 2 + ${k} = ${answer}$.`,
    examTip: 'Si los números crecen muy rápido (más del doble en dos pasos), prueba siempre $\\times 2 \\pm k$ o $\\times 3 \\pm k$.',
    mashalAnalogy:
      'Es como una receta de cocina con dos pasos fijos: primero duplicas la porción y luego agregas siempre la misma pizca extra.',
    goldenRule: 'Crecimiento rápido sugiere patrón multiplicativo combinado ($a_{n+1} = r \\cdot a_n + k$).',
    lifelineHint: `Compara cada término con el doble del anterior: ¿cuánto falta sumar siempre?`,
    bibliographicSource: 'Fábrica Razonamiento Lógico Selah — Series Combinadas'
  };
}

function generateAlphanumericSeriesQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedLogicLevelingQuestion {
  const tpl = LOGIC_LEVELING_TEMPLATES[1];
  const id = makeUid('q-niv-log-salfa');
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  const startIdx = randInt(0, 5);
  const stepStart = difficulty === 1 ? randInt(2, 3) : 1;
  const isGrowing = difficulty === 2;

  const indices = [startIdx];
  let curStep = stepStart;
  for (let i = 0; i < 3; i++) {
    indices.push(indices[indices.length - 1] + curStep);
    if (isGrowing) curStep += 1;
  }
  const nextIdx = indices[indices.length - 1] + curStep;
  const answerLetter = alphabet[nextIdx];
  const shown = indices.map(i => alphabet[i]);

  const options = buildBalancedOptions(
    id,
    {
      textLatex: `**${answerLetter}**`,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: isGrowing
        ? `Correcto: los saltos aumentan $+1, +2, +3, +4$, llevando de ${alphabet[indices[3]]} a **${answerLetter}**.`
        : `Correcto: cada letra avanza $+${stepStart}$ posiciones en el abecedario, llegando a **${answerLetter}**.`
    },
    [
      {
        textLatex: `**${alphabet[Math.max(0, nextIdx - 1)]}**`,
        isCorrect: false,
        cognitiveTrapType: 'ERROR_ARITMETICO',
        explanationLatex: 'Te faltó avanzar 1 posición al contar las letras.'
      },
      {
        textLatex: `**${alphabet[Math.min(25, nextIdx + 1)]}**`,
        isCorrect: false,
        cognitiveTrapType: 'ERROR_ARITMETICO',
        explanationLatex: 'Avanzaste 1 letra de más en el conteo.'
      },
      {
        textLatex: `**${alphabet[Math.min(25, nextIdx + 2)]}**`,
        isCorrect: false,
        cognitiveTrapType: 'LECTURA_APRESURADA',
        explanationLatex: 'No coincide con el patrón de saltos del abecedario.'
      }
    ]
  );

  return {
    id,
    templateId: tpl.id,
    area: tpl.area,
    subjectId,
    topicId: tpl.topicId,
    topicName: tpl.topicName,
    subtopicId: tpl.subtopicId,
    subtopicName: tpl.subtopicName,
    conceptFamilyId: tpl.conceptFamilyId,
    difficultyLevel: difficulty,
    estimatedSeconds: 45,
    questionLatex: `Considerando el abecedario inglés de 26 letras (sin Ñ), ¿qué letra continúa en la serie? $$${shown.join(',\\; ')},\\; ?$$`,
    options,
    trapAnalysis:
      'Un error clásico en series de letras es contar mal si se incluye o no la letra de partida al saltar.',
    stepByStepSolution: isGrowing
      ? `1. Convertimos a posiciones (A=1...Z=26): $${indices.map(i => i + 1).join(', ')}$.\n2. Los saltos crecen de 1 en 1 ($+1, +2, +3, +4$).\n3. Posición siguiente: $${indices[3] + 1} + ${curStep} = ${nextIdx + 1} \\Rightarrow$ **${answerLetter}**.`
      : `1. Posiciones en A–Z: $${indices.map(i => i + 1).join(', ')}$.\n2. El salto es constante ($+${stepStart}$).\n3. Posición siguiente: $${indices[3] + 1} + ${stepStart} = ${nextIdx + 1} \\Rightarrow$ **${answerLetter}**.`,
    examTip: 'Memoriza 5 letras ancla: **E=5, J=10, O=15, T=20, Y=25** (EJOTY) para ubicar cualquier letra en 3 segundos.',
    mashalAnalogy:
      'Cambiar letras por números es como traducir un código secreto a dinero: sumar números siempre es más rápido que recitar el abecedario.',
    goldenRule: 'Traduce cada letra a su número de orden (A=1..Z=26) y resuelve como serie numérica.',
    lifelineHint: 'Cuenta cuántas letras se salta entre cada par consecutivo.',
    bibliographicSource: 'Fábrica Razonamiento Lógico Selah — Series Alfanuméricas'
  };
}

function generateNumericAnalogyQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedLogicLevelingQuestion {
  const tpl = LOGIC_LEVELING_TEMPLATES[2];
  const id = makeUid('q-niv-log-anal');

  // Regla: dif 1 => a*b + k; dif 2 => 2a + b^2 o (a+b)*2
  const rows: Array<{ a: number; b: number; center: number }> = [];
  const k = randInt(1, 4);
  const ruleText = difficulty === 1 ? `a \\cdot b + ${k}` : `2(a + b)`;

  for (let i = 0; i < 3; i++) {
    const a = randInt(2, 6) + i;
    const b = randInt(2, 5);
    const center = difficulty === 1 ? a * b + k : 2 * (a + b);
    rows.push({ a, b, center });
  }

  const target = rows[2];
  const trapNoK = difficulty === 1 ? target.a * target.b : target.a + target.b;

  const options = buildBalancedOptions(
    id,
    {
      textLatex: `$${target.center}$`,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: aplicando la regla $${ruleText}$ en la tercera fila obtenemos $${target.center}$.`
    },
    [
      {
        textLatex: `$${trapNoK}$`,
        isCorrect: false,
        cognitiveTrapType: 'LECTURA_APRESURADA',
        explanationLatex: 'Aplicaste solo la primera operación y olvidaste completar el patrón verificado en las dos primeras filas.'
      },
      {
        textLatex: `$${target.center + 2}$`,
        isCorrect: false,
        cognitiveTrapType: 'ERROR_ARITMETICO',
        explanationLatex: 'Error aritmético al operar la tercera fila.'
      },
      {
        textLatex: `$${Math.max(1, target.center - 3)}$`,
        isCorrect: false,
        cognitiveTrapType: 'CONCEPTO_CRUZADO',
        explanationLatex: 'Esa regla no se cumple simultáneamente en la primera y segunda fila.'
      }
    ]
  );

  return {
    id,
    templateId: tpl.id,
    area: tpl.area,
    subjectId,
    topicId: tpl.topicId,
    topicName: tpl.topicName,
    subtopicId: tpl.subtopicId,
    subtopicName: tpl.subtopicName,
    conceptFamilyId: tpl.conceptFamilyId,
    difficultyLevel: difficulty,
    estimatedSeconds: 55,
    questionLatex: `Halla el valor de $x$ en la siguiente analogía numérica:\n$$${rows[0].a}\\;(${rows[0].center})\\;${rows[0].b} \\qquad ${rows[1].a}\\;(${rows[1].center})\\;${rows[1].b} \\qquad ${target.a}\\;(x)\\;${target.b}$$`,
    options,
    trapAnalysis:
      'El error más común es inventar una regla que funciona solo en la primera fila sin verificar que también funcione exactamente igual en la segunda.',
    stepByStepSolution: `1. Buscamos una operación entre los extremos que produzca el número central en las dos primeras filas.\n2. Verificamos la regla $${ruleText}$ en Fila 1 ($${rows[0].center}$) y Fila 2 ($${rows[1].center}$).\n3. Aplicamos en Fila 3 con $a=${target.a}, b=${target.b} \\Rightarrow x = ${target.center}$.`,
    examTip: 'Prueba en orden: 1) suma/resta, 2) producto $a\\cdot b \\pm k$, 3) doble de la suma $2(a+b)$.',
    mashalAnalogy:
      'Una analogía numérica es una máquina secreta: metes dos números por los lados y sale un resultado al centro usando siempre el mismo mecanismo.',
    goldenRule: 'La regla elegida DEBE cumplirse sin excepciones en las dos filas de ejemplo.',
    lifelineHint:
      difficulty === 1
        ? 'Multiplica los dos extremos y fíjate cuánto falta sumar para llegar al centro.'
        : 'Suma los dos extremos y compáralo con el número del paréntesis.',
    bibliographicSource: 'Fábrica Razonamiento Lógico Selah — Analogías Numéricas'
  };
}

function generateDominoSvgQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedLogicLevelingQuestion {
  const tpl = LOGIC_LEVELING_TEMPLATES[3];
  const id = makeUid('q-niv-log-dom');

  // Arriba avanza +1 (mod 7), abajo retrocede -1 (o avanza +2 en dif 2)
  const topStart = randInt(0, 3);
  const botStart = difficulty === 1 ? randInt(4, 6) : randInt(0, 2);
  const botStep = difficulty === 1 ? -1 : 2;

  const mod7 = (n: number) => ((n % 7) + 7) % 7;
  const shown: Array<readonly [number, number]> = [0, 1, 2].map(i => [
    mod7(topStart + i),
    mod7(botStart + i * botStep)
  ]);
  const ansTop = mod7(topStart + 3);
  const ansBot = mod7(botStart + 3 * botStep);
  const diagram = buildLogicDominoRecipe(shown);

  const options = buildBalancedOptions(
    id,
    {
      textLatex: `Arriba: **${ansTop}** / Abajo: **${ansBot}**`,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: la parte superior sube $+1$ ($${shown.map(p => p[0]).join(', ')}, \\mathbf{${ansTop}}$) y la inferior cambia en $${botStep > 0 ? '+' : ''}${botStep}$ ($${shown.map(p => p[1]).join(', ')}, \\mathbf{${ansBot}}$).`
    },
    [
      {
        textLatex: `Arriba: **${ansBot}** / Abajo: **${ansTop}**`,
        isCorrect: false,
        cognitiveTrapType: 'LECTURA_APRESURADA',
        explanationLatex: 'Invertiste la mitad superior con la inferior de la ficha.'
      },
      {
        textLatex: `Arriba: **${mod7(ansTop + 1)}** / Abajo: **${ansBot}**`,
        isCorrect: false,
        cognitiveTrapType: 'ERROR_ARITMETICO',
        explanationLatex: 'Te pasaste un punto en la secuencia superior.'
      },
      {
        textLatex: `Arriba: **${ansTop}** / Abajo: **${mod7(ansBot - botStep)}**`,
        isCorrect: false,
        cognitiveTrapType: 'ERROR_SIGNO',
        explanationLatex: 'Repetiste el valor inferior anterior en vez de continuar el paso.'
      }
    ]
  );

  return {
    id,
    templateId: tpl.id,
    area: tpl.area,
    subjectId,
    topicId: tpl.topicId,
    topicName: tpl.topicName,
    subtopicId: tpl.subtopicId,
    subtopicName: tpl.subtopicName,
    conceptFamilyId: tpl.conceptFamilyId,
    difficultyLevel: difficulty,
    estimatedSeconds: 45,
    questionLatex:
      'Observa la secuencia de fichas de dominó en la figura. ¿Qué valores (arriba / abajo) corresponden a la ficha con signo de interrogación?',
    diagramImageUrl: diagram,
    options,
    trapAnalysis:
      'Muchos postulantes intentan ver la ficha como un solo número en vez de analizar la fila superior y la inferior por separado.',
    stepByStepSolution: `1. Analizamos la fila superior: $${shown.map(p => p[0]).join(' \\to ')} \\to \\mathbf{${ansTop}}$ (avanza $+1$ en ciclo $0..6$).\n2. Analizamos la fila inferior: $${shown.map(p => p[1]).join(' \\to ')} \\to \\mathbf{${ansBot}}$ (cambia en $${botStep > 0 ? '+' : ''}${botStep}$ en ciclo $0..6$).`,
    examTip: 'En dominó recuerda que el ciclo es circular de 7 valores: $0, 1, 2, 3, 4, 5, 6$ y luego vuelve a $0$ (blanca).',
    mashalAnalogy:
      'Piensa en dos relojes independientes: las mitades de arriba siguen su propio ritmo y las de abajo el suyo.',
    goldenRule: 'Divide siempre el dominó en dos series independientes: fila superior y fila inferior.',
    lifelineHint: 'Observa primero solo los puntos de arriba; luego solo los puntos de abajo.',
    bibliographicSource: 'Fábrica Razonamiento Lógico Selah — Psicotécnico Dominó'
  };
}

function generateRotationSvgQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedLogicLevelingQuestion {
  const tpl = LOGIC_LEVELING_TEMPLATES[4];
  const id = makeUid('q-niv-log-rot');

  const dirName = (deg: number): string => {
    const norm = ((deg % 360) + 360) % 360;
    const map: Record<number, string> = {
      0: 'Arriba (Norte · 0°)',
      45: 'Arriba-Derecha (NE · 45°)',
      90: 'Derecha (Este · 90°)',
      135: 'Abajo-Derecha (SE · 135°)',
      180: 'Abajo (Sur · 180°)',
      225: 'Abajo-Izquierda (SO · 225°)',
      270: 'Izquierda (Oeste · 270°)',
      315: 'Arriba-Izquierda (NO · 315°)'
    };
    return map[norm] || `${norm}°`;
  };

  const step = difficulty === 1 ? pickRandom([90, -90]) : pickRandom([45, 135, -45]);
  const start = pickRandom([0, 90, 180, 270]);
  const shown = [0, 1, 2].map(i => ((start + i * step) % 360 + 360) % 360);
  const answerDeg = ((start + 3 * step) % 360 + 360) % 360;
  const diagram = buildLogicClockRotRecipe(shown);

  const sentido = step > 0 ? `horario (+${step}°)` : `antihorario (${step}°)`;

  const options = buildBalancedOptions(
    id,
    {
      textLatex: dirName(answerDeg),
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: la flecha gira en sentido ${sentido} en cada cuadro, llegando a **${dirName(answerDeg)}**.`
    },
    [
      {
        textLatex: dirName(((answerDeg + 180) % 360 + 360) % 360),
        isCorrect: false,
        cognitiveTrapType: 'ERROR_SIGNO',
        explanationLatex: 'Apuntaste al sentido opuesto (180° de desfase).'
      },
      {
        textLatex: dirName(((shown[2] - step) % 360 + 360) % 360),
        isCorrect: false,
        cognitiveTrapType: 'ERROR_SIGNO',
        explanationLatex: 'Invertiste el sentido de giro (horario vs antihorario).'
      },
      {
        textLatex: dirName(((answerDeg + 90) % 360 + 360) % 360),
        isCorrect: false,
        cognitiveTrapType: 'LECTURA_APRESURADA',
        explanationLatex: 'Te pasaste un cuarto de vuelta en la rotación.'
      }
    ]
  );

  return {
    id,
    templateId: tpl.id,
    area: tpl.area,
    subjectId,
    topicId: tpl.topicId,
    topicName: tpl.topicName,
    subtopicId: tpl.subtopicId,
    subtopicName: tpl.subtopicName,
    conceptFamilyId: tpl.conceptFamilyId,
    difficultyLevel: difficulty,
    estimatedSeconds: 45,
    questionLatex:
      'Observa la rotación de la flecha en la secuencia espacial. ¿Hacia dónde debe apuntar la flecha en el cuadro **#4**?',
    diagramImageUrl: diagram,
    options,
    trapAnalysis:
      'El fallo típico en psicotécnicos de rotación es confundir sentido horario (reloj) con sentido antihorario bajo presión.',
    stepByStepSolution: `1. Comparamos cuadro #1 ($${shown[0]}^\\circ$), #2 ($${shown[1]}^\\circ$) y #3 ($${shown[2]}^\\circ$).\n2. Detectamos un giro constante en sentido ${sentido}.\n3. Aplicando el mismo giro al cuadro #3 obtenemos: **${dirName(answerDeg)}**.`,
    examTip: 'Usa las agujas de un reloj como referencia: $90^\\circ$ es un cuarto de vuelta y $45^\\circ$ es media esquina.',
    mashalAnalogy:
      'Imagina girar la manecilla de un reloj paso a paso siempre el mismo ángulo.',
    goldenRule: 'Identifica primero el sentido (horario/antihorario) y luego el ángulo constante de giro.',
    lifelineHint: 'Compara cuánto giró la flecha entre el cuadro #1 y el #2 y repite exactamente ese movimiento desde el #3.',
    bibliographicSource: 'Fábrica Razonamiento Lógico Selah — Psicotécnico Rotación'
  };
}

interface SyllogismSeed {
  readonly stem: string;
  readonly correct: string;
  readonly wrongs: ReadonlyArray<{ readonly text: string; readonly trap: string; readonly reason: string }>;
  readonly explanation: string;
  readonly difficulty: 1 | 2;
}

const BOLIVIAN_NAMES: ReadonlyArray<string> = [
  'Carla',
  'Mateo',
  'Valeria',
  'Diego',
  'Sofía',
  'Andrés',
  'Camila',
  'Lucía'
];

const UNIVERSAL_AFFIRMATIVE_PAIRS: ReadonlyArray<{
  readonly groupA: string;
  readonly singularA: string;
  readonly propertyB: string;
  readonly pastPropertyB: string;
}> = [
  { groupA: 'los postulantes admitidos en la ESFM', singularA: 'postulante admitido en la ESFM', propertyB: 'aprueban el examen académico', pastPropertyB: 'aprobó el examen académico' },
  { groupA: 'los estudiantes de Ingeniería de la UMSA', singularA: 'estudiante de Ingeniería de la UMSA', propertyB: 'cursan Cálculo I', pastPropertyB: 'cursa Cálculo I' },
  { groupA: 'los residentes de Medicina', singularA: 'residente de Medicina', propertyB: 'dominan Anatomía Humana', pastPropertyB: 'domina Anatomía Humana' },
  { groupA: 'los cadetes de la ANAPOL', singularA: 'cadete de la ANAPOL', propertyB: 'rinden pruebas físicas', pastPropertyB: 'rinde pruebas físicas' },
  { groupA: 'los polígonos regulares', singularA: 'polígono regular', propertyB: 'tienen lados congruentes', pastPropertyB: 'tiene lados congruentes' },
  { groupA: 'los mamíferos marinos', singularA: 'mamífero marino', propertyB: 'respiran mediante pulmones', pastPropertyB: 'respira mediante pulmones' }
];

const DISJOINT_PAIRS: ReadonlyArray<{
  readonly setA: string;
  readonly setB: string;
  readonly examples: ReadonlyArray<string>;
}> = [
  { setA: 'metal alcalino', setB: 'gas noble', examples: ['El sodio', 'El potasio', 'El litio'] },
  { setA: 'número primo par mayor que 2', setB: 'número divisible por 5', examples: ['Un número de ese tipo'] },
  { setA: 'célula procariota', setB: 'organismo con núcleo definido', examples: ['Una bacteria', 'El bacilo analizado', 'La arquea estudiada'] },
  { setA: 'triángulo equilátero', setB: 'triángulo rectángulo', examples: ['La figura P', 'El triángulo ABC', 'El polígono M'] },
  { setA: 'compuesto orgánico', setB: 'elemento puro de la tabla periódica', examples: ['La glucosa', 'El metano', 'El etanol'] },
  { setA: 'planeta gaseoso', setB: 'cuerpo con superficie rocosa sólida', examples: ['Júpiter', 'Saturno', 'Neptuno'] }
];

const MODUS_TOLLENS_CASES: ReadonlyArray<{
  readonly p: string;
  readonly q: string;
  readonly notQ: string;
  readonly notP: string;
  readonly wrongP: string;
}> = [
  { p: 'llueve en La Paz', q: 'el tráfico se vuelve lento', notQ: 'el tráfico **no** está lento', notP: 'No está lloviendo en La Paz.', wrongP: 'Está lloviendo poco en La Paz.' },
  { p: 'un alumno estudia el plan diario completo', q: 'sube su puntaje en el simulacro', notQ: 'su puntaje **no** subió en el simulacro', notP: 'El alumno no estudió el plan diario completo.', wrongP: 'El alumno estudió el plan diario completo.' },
  { p: 'se corta la energía en el laboratorio', q: 'las computadoras se apagan', notQ: 'las computadoras **no** se apagaron', notP: 'No se cortó la energía en el laboratorio.', wrongP: 'Se cortó la energía brevemente en el laboratorio.' },
  { p: 'un gas se calienta a volumen constante', q: 'su presión interna aumenta', notQ: 'su presión interna **no** aumentó', notP: 'El gas no se calentó a volumen constante.', wrongP: 'El gas se calentó lentamente.' },
  { p: 'una solución es fuertemente ácida', q: 'su pH es menor que 7', notQ: 'su pH **no** es menor que 7', notP: 'La solución no es fuertemente ácida.', wrongP: 'La solución es fuertemente ácida.' },
  { p: 'un número es múltiplo de 6', q: 'es divisible entre 3', notQ: 'el número **no** es divisible entre 3', notP: 'El número no es múltiplo de 6.', wrongP: 'El número es múltiplo de 6.' },
  { p: 'se aplica una fuerza neta distinta de cero', q: 'el cuerpo cambia su velocidad', notQ: 'el cuerpo **no** cambió su velocidad', notP: 'No se aplicó una fuerza neta distinta de cero.', wrongP: 'Se aplicó una fuerza neta muy grande.' },
  { p: 'hay fotosíntesis activa en una hoja', q: 'la planta libera oxígeno', notQ: 'la planta **no** libera oxígeno', notP: 'No hay fotosíntesis activa en esa hoja.', wrongP: 'Hay fotosíntesis activa pero muy lenta.' }
];

function buildDynamicSyllogism(difficulty: 1 | 2): SyllogismSeed {
  if (difficulty === 2 || randInt(0, 2) === 2) {
    const c = pickRandom(MODUS_TOLLENS_CASES);
    return {
      stem: `Si ${c.p}, entonces ${c.q}. Hoy se verifica que ${c.notQ}. ¿Qué se deduce con certeza lógica?`,
      correct: c.notP,
      wrongs: [
        { text: c.wrongP, trap: 'EXTRAPOLACION', reason: 'Contradice la consecuencia garantizada por el condicional.' },
        { text: `Si no ocurre que ${c.p}, entonces nunca ocurre que ${c.q}.`, trap: 'CONCEPTO_CRUZADO', reason: 'Falacia de negación del antecedente: puede haber otras causas.' },
        { text: 'No se puede concluir absolutamente nada.', trap: 'CONCEPTO_CRUZADO', reason: 'Sí se puede aplicar Modus Tollens ($\\neg q \\Rightarrow \\neg p$).' }
      ],
      explanation: 'Por **Modus Tollens**: si $p \\to q$ y ocurre $\\neg q$, entonces necesariamente ocurre $\\neg p$.',
      difficulty: 2
    };
  }

  if (randInt(0, 1) === 0) {
    const pair = pickRandom(UNIVERSAL_AFFIRMATIVE_PAIRS);
    const person = pair.singularA.includes('polígono') || pair.singularA.includes('mamífero')
      ? `El elemento X`
      : pickRandom(BOLIVIAN_NAMES);
    return {
      stem: `Premisa 1: *Todos ${pair.groupA} ${pair.propertyB}.* Premisa 2: *${person} es ${pair.singularA}.* ¿Qué se concluye necesariamente?`,
      correct: `${person} ${pair.pastPropertyB}.`,
      wrongs: [
        { text: `Todos los que ${pair.propertyB} pertenecen exclusivamente a ese grupo.`, trap: 'EXTRAPOLACION', reason: 'Falacia de inversión: cumplir la consecuencia no implica pertenecer solo al conjunto inicial.' },
        { text: `Ningún otro caso fuera de ese grupo ${pair.pastPropertyB}.`, trap: 'EXTRAPOLACION', reason: 'Las premisas no afirman nada sobre los elementos externos al grupo.' },
        { text: `${person} no ${pair.pastPropertyB}.`, trap: 'ERROR_SIGNO', reason: 'Contradice directamente la premisa universal.' }
      ],
      explanation: 'Por silogismo categórico universal (Modus Ponens), si todo $A$ es $B$ y el sujeto pertenece a $A$, entonces necesariamente cumple $B$.',
      difficulty: 1
    };
  }

  const disj = pickRandom(DISJOINT_PAIRS);
  const sample = pickRandom(disj.examples);
  return {
    stem: `Premisa 1: *Ningún ${disj.setA} es ${disj.setB}.* Premisa 2: *${sample} es un ${disj.setA}.* ¿Qué conclusión es lógicamente válida?`,
    correct: `${sample} no es ${disj.setB}.`,
    wrongs: [
      { text: `Todos los que son ${disj.setB} también son ${disj.setA}.`, trap: 'EXTRAPOLACION', reason: 'Contradice directamente la exclusión total de la primera premisa.' },
      { text: `Algunos casos de ${disj.setA} pueden ser ${disj.setB}.`, trap: 'CONCEPTO_CRUZADO', reason: 'El cuantificador "ningún" excluye el 100% de los casos.' },
      { text: `Todo lo que no es ${disj.setB} es necesariamente ${sample.toLowerCase()}.`, trap: 'EXTRAPOLACION', reason: 'Falacia de generalización indebida.' }
    ],
    explanation: 'Si los conjuntos $A$ y $B$ son disjuntos (ningún $A$ es $B$) y $x \\in A$, entonces necesariamente $x \\notin B$.',
    difficulty: 1
  };
}

function generateSyllogismQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedLogicLevelingQuestion {
  const tpl = LOGIC_LEVELING_TEMPLATES[5];
  const item = buildDynamicSyllogism(difficulty);
  const id = makeUid('q-niv-log-sil');

  const options = buildBalancedOptions(
    id,
    {
      textLatex: item.correct,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: ${item.explanation}`
    },
    item.wrongs.map(w => ({
      textLatex: w.text,
      isCorrect: false,
      cognitiveTrapType: w.trap,
      explanationLatex: w.reason
    }))
  );

  return {
    id,
    templateId: tpl.id,
    area: tpl.area,
    subjectId,
    topicId: tpl.topicId,
    topicName: tpl.topicName,
    subtopicId: tpl.subtopicId,
    subtopicName: tpl.subtopicName,
    conceptFamilyId: tpl.conceptFamilyId,
    difficultyLevel: difficulty,
    estimatedSeconds: 50,
    questionLatex: item.stem,
    options,
    trapAnalysis:
      'La trampa #1 en lógica verbal es asumir que "si $p \\to q$" implica "si $q \\to p$" (invertir la flecha lógica).',
    stepByStepSolution: `1. Identificamos las premisas dadas sin agregar suposiciones externas.\n2. ${item.explanation}`,
    examTip: 'Nunca inviertas una flecha lógica: "Todo perro es mamífero" NO significa que "todo mamífero sea perro".',
    mashalAnalogy:
      'Las premisas son círculos de Venn: si un círculo pequeño está dentro de uno grande, todo lo de adentro pertenece al grande, pero no al revés.',
    goldenRule: 'De $p \\to q$ solo se deducen con certeza $q$ (si $p$) o $\\neg p$ (si $\\neg q$).',
    lifelineHint: 'Dibuja mentalmente dos círculos (uno dentro del otro o separados) y descarta lo que agregue información no dicha.',
    bibliographicSource: 'Fábrica Razonamiento Lógico Selah — Silogismos'
  };
}

function generateAppliedLogicQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedLogicLevelingQuestion {
  const tpl = LOGIC_LEVELING_TEMPLATES[6];
  const id = makeUid('q-niv-log-apl');

  if (difficulty === 1) {
    // Regla de tres inversa (obreros y días)
    const workers1 = pickRandom([4, 6, 8]);
    const days1 = pickRandom([6, 9, 12]);
    const totalWork = workers1 * days1;
    const workers2 = pickRandom([2, 3, 4, 12].filter(w => w !== workers1 && totalWork % w === 0));
    const days2 = totalWork / workers2;
    const trapDirect = Number(((days1 * workers2) / workers1).toFixed(1));

    const options = buildBalancedOptions(
      id,
      {
        textLatex: `$${days2}\\text{ días}$`,
        isCorrect: true,
        cognitiveTrapType: 'NINGUNA',
        explanationLatex: `Correcto: es proporcionalidad INVERSA ($\\text{obreros} \\times \\text{días} = ${totalWork}$), así que $d_2 = \\frac{${workers1} \\times ${days1}}{${workers2}} = ${days2}\\text{ días}$.`
      },
      [
        {
          textLatex: `$${trapDirect}\\text{ días}$`,
          isCorrect: false,
          cognitiveTrapType: 'FORMULA_INVERTIDA',
          explanationLatex: '¡Trampa clásica! Aplicaste regla de tres directa cuando obreros y días son INVERSAMENTE proporcionales.'
        },
        {
          textLatex: `$${days2 + 2}\\text{ días}$`,
          isCorrect: false,
          cognitiveTrapType: 'ERROR_ARITMETICO',
          explanationLatex: 'Error aritmético en la división.'
        },
        {
          textLatex: `$${Math.abs(days1 - workers2) || days2 + 4}\\text{ días}$`,
          isCorrect: false,
          cognitiveTrapType: 'CONCEPTO_CRUZADO',
          explanationLatex: 'No se restan días con obreros; se conserva el producto obreros × días.'
        }
      ]
    );

    return {
      id,
      templateId: tpl.id,
      area: tpl.area,
      subjectId,
      topicId: tpl.topicId,
      topicName: tpl.topicName,
      subtopicId: tpl.subtopicId,
      subtopicName: tpl.subtopicName,
      conceptFamilyId: tpl.conceptFamilyId,
      difficultyLevel: 1,
      estimatedSeconds: 45,
      questionLatex: `Si **${workers1} obreros** construyen un muro en **${days1} días**, ¿en cuántos días construirán el mismo muro **${workers2} obreros** trabajando al mismo ritmo?`,
      options,
      trapAnalysis:
        'El 65% de los errores en regla de tres ocurren por multiplicar en cruz (directa) cuando a MÁS obreros se necesitan MENOS días (inversa).',
      stepByStepSolution: `1. Verificamos la relación: más obreros $\\Rightarrow$ menos días (**inversa**).\n2. En relación inversa se multiplica en línea: $${workers1} \\times ${days1} = ${workers2} \\times x$.\n3. Despejamos: $x = \\frac{${totalWork}}{${workers2}} = ${days2}\\text{ días}$.`,
      examTip: 'Antes de operar pregúntate: si subo uno, ¿el otro baja? Si baja, multiplica EN LÍNEA ($a\\cdot b = c\\cdot x$).',
      mashalAnalogy:
        'Si 1 persona tarda 2 horas en limpiar un salón, 2 personas juntas tardarán la mitad (1 hora), no el doble.',
      goldenRule: 'Regla de tres inversa: $x = \\frac{a \\cdot b}{c}$ (se multiplica en horizontal).',
      lifelineHint: `Multiplica $${workers1} \\times ${days1}$ y divide el resultado entre $${workers2}$.`,
      bibliographicSource: 'Fábrica Razonamiento Lógico Selah — Regla de Tres Inversa'
    };
  }

  // Nivel 2: Problema de edades
  const pastYears = pickRandom([3, 4, 5]);
  const sonNow = randInt(10, 16);
  const fatherNow = 2 * (sonNow - pastYears) + pastYears;
  const sumNow = fatherNow + sonNow;

  const options = buildBalancedOptions(
    id,
    {
      textLatex: `$${sonNow}\\text{ años}$`,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: si el hijo tiene $${sonNow}$, el padre tiene $${fatherNow}$ (suman $${sumNow}$); hace $${pastYears}$ años tenían $${fatherNow - pastYears}$ y $${sonNow - pastYears}$ (exactamente el doble).`
    },
    [
      {
        textLatex: `$${sonNow - pastYears}\\text{ años}$`,
        isCorrect: false,
        cognitiveTrapType: 'LECTURA_APRESURADA',
        explanationLatex: `Respondiste la edad del hijo HACE ${pastYears} años en lugar de su edad ACTUAL.`
      },
      {
        textLatex: `$${fatherNow}\\text{ años}$`,
        isCorrect: false,
        cognitiveTrapType: 'LECTURA_APRESURADA',
        explanationLatex: `Respondiste la edad del padre en vez de la edad del hijo.`
      },
      {
        textLatex: `$${sonNow + 2}\\text{ años}$`,
        isCorrect: false,
        cognitiveTrapType: 'ERROR_ARITMETICO',
        explanationLatex: 'Al verificar la condición de hace unos años, no cumple el doble.'
      }
    ]
  );

  return {
    id,
    templateId: tpl.id,
    area: tpl.area,
    subjectId,
    topicId: tpl.topicId,
    topicName: tpl.topicName,
    subtopicId: tpl.subtopicId,
    subtopicName: tpl.subtopicName,
    conceptFamilyId: tpl.conceptFamilyId,
    difficultyLevel: 2,
    estimatedSeconds: 60,
    questionLatex: `Actualmente las edades de un padre y su hijo suman **${sumNow} años**. Hace **${pastYears} años**, la edad del padre era el **doble** de la edad del hijo. ¿Cuál es la edad **actual** del hijo?`,
    options,
    trapAnalysis:
      'Un fallo muy común es restar los años solo a una persona o responder la edad del pasado en lugar de la actual.',
    stepByStepSolution: `1. Sea $h$ la edad actual del hijo; entonces el padre tiene $${sumNow} - h$.\n2. Hace $${pastYears}$ años: $(${sumNow} - h) - ${pastYears} = 2(h - ${pastYears})$.\n3. Resolviendo: $${sumNow - pastYears} - h = 2h - ${2 * pastYears} \\Rightarrow 3h = ${3 * sonNow} \\Rightarrow h = ${sonNow}\\text{ años}$.`,
    examTip: 'El tiempo pasa para AMBOS: si retrocedes $k$ años, resta $k$ tanto al padre como al hijo.',
    mashalAnalogy:
      'Si hoy suman 40 años, hace 5 años entre los dos sumaban 10 años menos (5 menos cada uno).',
    goldenRule: 'En problemas de edades, el pasado/futuro suma o resta los mismos años a todas las personas.',
    lifelineHint: `Plantea $P + H = ${sumNow}$ y recuerda restar ${pastYears} a los dos para igualar $P - ${pastYears} = 2(H - ${pastYears})$.`,
    bibliographicSource: 'Fábrica Razonamiento Lógico Selah — Problemas de Edades'
  };
}

function generateNumericSeriesAdvancedQuestion(
  subjectId: string,
  targetDifficulty: 3 | 4 | 5
): GeneratedLogicLevelingQuestion {
  const tpl = LOGIC_LEVELING_TEMPLATES[0];
  const id = makeUid('q-niv-log-snum-adv');

  // Serie alternada doble: posiciones impares (+stepOdd) y posiciones pares (×2 o +stepEven creciente)
  const a1 = randInt(3, 9);
  const stepOdd = randInt(3, 6);
  const b1 = randInt(2, 5);
  const multEven = targetDifficulty >= 4 ? 2 : 2;
  const addEven = targetDifficulty === 5 ? randInt(1, 3) : 0;

  const odd1 = a1;
  const odd2 = odd1 + stepOdd;
  const odd3 = odd2 + stepOdd;
  const odd4 = odd3 + stepOdd;

  const even1 = b1;
  const even2 = even1 * multEven + addEven;
  const even3 = even2 * multEven + addEven;
  const even4 = even3 * multEven + addEven;

  // Preguntamos por el término 8 (even4) si nivel >= 4, o término 7 (odd4) si nivel 3
  const askEven = targetDifficulty >= 4;
  const visibleSeq = askEven
    ? [odd1, even1, odd2, even2, odd3, even3, odd4]
    : [odd1, even1, odd2, even2, odd3, even3];
  const answer = askEven ? even4 : odd4;
  const trap1 = askEven ? even3 + (even3 - even2) : odd3 + stepOdd - 1;
  const trap2 = askEven ? odd4 + stepOdd : even3 * 2;
  const trap3 = askEven ? even3 * 2 + (addEven === 0 ? 2 : 0) : odd3 + stepOdd + 2;

  const ruleText = askEven
    ? addEven > 0
      ? `posiciones pares siguen $\\times 2 + ${addEven}$: $${even1} \\to ${even2} \\to ${even3} \\to ${even4}$`
      : `posiciones pares se duplican ($\\times 2$): $${even1} \\to ${even2} \\to ${even3} \\to ${even4}$`
    : `posiciones impares suman $+${stepOdd}$: $${odd1} \\to ${odd2} \\to ${odd3} \\to ${odd4}$`;

  const options = buildBalancedOptions(
    id,
    {
      textLatex: `$${answer}$`,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: es una serie alternada doble donde ${ruleText}.`
    },
    [
      {
        textLatex: `$${trap1}$`,
        isCorrect: false,
        cognitiveTrapType: 'CONCEPTO_CRUZADO',
        explanationLatex: 'Aplicaste una diferencia lineal simple sin notar el patrón alternado.'
      },
      {
        textLatex: `$${trap2}$`,
        isCorrect: false,
        cognitiveTrapType: 'LECTURA_APRESURADA',
        explanationLatex: 'Usaste la subserie equivocada (impares en lugar de pares o viceversa).'
      },
      {
        textLatex: `$${trap3}$`,
        isCorrect: false,
        cognitiveTrapType: 'ERROR_ARITMETICO',
        explanationLatex: 'Error aritmético al calcular el último paso de la subserie.'
      }
    ]
  );

  return {
    id,
    templateId: tpl.id,
    area: tpl.area,
    subjectId,
    topicId: tpl.topicId,
    topicName: tpl.topicName,
    subtopicId: tpl.subtopicId,
    subtopicName: tpl.subtopicName,
    conceptFamilyId: 'fam-niv-log-series-alternadas',
    difficultyLevel: targetDifficulty,
    estimatedSeconds: targetDifficulty >= 4 ? 90 : 75,
    questionLatex: `Determina el número que continúa la siguiente sucesión de admisión:\n\n$$${visibleSeq.join(',\\; ')},\\; \\text{?}$$`,
    options,
    trapAnalysis:
      'La trampa clásica en series de nivel examen oficial es restar términos consecutivos cuando en realidad coexisten DOS subseries intercaladas (posiciones impares y pares).',
    stepByStepSolution: `1. Separa las posiciones impares: $${odd1},\\; ${odd2},\\; ${odd3}${askEven ? `,\\; ${odd4}` : ''}$ (suman $+${stepOdd}$).\n2. Separa las posiciones pares: $${even1},\\; ${even2},\\; ${even3}$ (${addEven > 0 ? `multiplican $\\times 2$ y suman $+${addEven}$` : 'duplican $\\times 2$'}).\n3. El término buscado cae en posición ${askEven ? 'par (8va)' : 'impar (7ma)'}, por tanto vale $${answer}$.`,
    examTip:
      'Si las diferencias entre vecinos suben y bajan bruscamente, separa al instante posiciones impares (1, 3, 5, 7) y pares (2, 4, 6, 8).',
    mashalAnalogy:
      'Es como dos trenes que avanzan por rieles paralelos pero van alternando sus vagones al pasar por el puente.',
    goldenRule: 'En series oscilantes, desdobla en subserie impar y subserie par antes de operar.',
    lifelineHint: `Mira solo los números en posiciones ${askEven ? 'pares (2da, 4ta, 6ta)' : 'impares (1ra, 3ra, 5ta)'}.`,
    bibliographicSource: `Fábrica Razonamiento Lógico Selah — Nivel ${targetDifficulty} (Series Alternadas)`
  };
}

function generateTwoConditionsLogicQuestion(
  subjectId: string,
  targetDifficulty: 3 | 4 | 5
): GeneratedLogicLevelingQuestion {
  const tpl = LOGIC_LEVELING_TEMPLATES[6];
  const id = makeUid('q-niv-log-2cond');

  const pairs: ReadonlyArray<readonly [number, number]> =
    targetDifficulty >= 4
      ? [
          [9, 16],
          [8, 17],
          [7, 18],
          [11, 14],
          [12, 15],
          [9, 14],
          [13, 16]
        ]
      : [
          [6, 9],
          [7, 10],
          [8, 11],
          [6, 12],
          [7, 13],
          [8, 14]
        ];
  const [x, y] = pickRandom(pairs);
  const sum = x + y;
  const prod = x * y;
  const diff = Math.abs(y - x);
  const askDifference = targetDifficulty === 5;

  const answerText = askDifference ? `$${diff}$` : `$${x}$ y $${y}$`;
  const options = buildBalancedOptions(
    id,
    {
      textLatex: answerText,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: $${x} + ${y} = ${sum}$ y $${x} \\times ${y} = ${prod}$${askDifference ? `, cuya diferencia es $${y} - ${x} = ${diff}$` : ''}.`
    },
    askDifference
      ? [
          {
            textLatex: `$${diff + 2}$`,
            isCorrect: false,
            cognitiveTrapType: 'CONCEPTO_CRUZADO',
            explanationLatex: 'Esa diferencia corresponde a otra pareja que suma igual pero no da el producto pedido.'
          },
          {
            textLatex: `$${Math.max(1, diff - 2)}$`,
            isCorrect: false,
            cognitiveTrapType: 'ERROR_ARITMETICO',
            explanationLatex: 'Al probar esa diferencia, el producto no coincide con el enunciado.'
          },
          {
            textLatex: `$${x}$`,
            isCorrect: false,
            cognitiveTrapType: 'LECTURA_APRESURADA',
            explanationLatex: 'Respondiste el número menor en vez de la diferencia entre ambos.'
          }
        ]
      : [
          {
            textLatex: `$${x - 1}$ y $${y + 1}$`,
            isCorrect: false,
            cognitiveTrapType: 'LECTURA_APRESURADA',
            explanationLatex: `Suman $${sum}$, pero su producto es $${(x - 1) * (y + 1)} \\neq ${prod}$.`
          },
          {
            textLatex: `$${x + 1}$ y $${y - 1}$`,
            isCorrect: false,
            cognitiveTrapType: 'LECTURA_APRESURADA',
            explanationLatex: `Suman $${sum}$, pero su producto es $${(x + 1) * (y - 1)} \\neq ${prod}$.`
          },
          {
            textLatex: `$${x - 2}$ y $${y + 2}$`,
            isCorrect: false,
            cognitiveTrapType: 'ERROR_ARITMETICO',
            explanationLatex: `Suman $${sum}$, pero su producto es $${(x - 2) * (y + 2)} \\neq ${prod}$.`
          }
        ]
  );

  return {
    id,
    templateId: tpl.id,
    area: tpl.area,
    subjectId,
    topicId: tpl.topicId,
    topicName: tpl.topicName,
    subtopicId: tpl.subtopicId,
    subtopicName: tpl.subtopicName,
    conceptFamilyId: 'fam-niv-log-dos-condiciones',
    difficultyLevel: targetDifficulty,
    estimatedSeconds: targetDifficulty >= 4 ? 90 : 75,
    questionLatex: askDifference
      ? `Dos números positivos cumplen simultáneamente que su **suma es $${sum}$** y su **producto es $${prod}$**. ¿Cuál es la **diferencia positiva** entre ambos números?`
      : `Dos números positivos suman **$${sum}$** y su producto es **$${prod}$**. ¿Cuáles son esos dos números?`,
    options,
    trapAnalysis:
      'La trampa es que varias parejas en las opciones cumplen la primera condición (suman lo mismo), y el postulante marca la primera sin comprobar el producto.',
    stepByStepSolution: `1. Planteamos las dos condiciones: $x + y = ${sum}$ y $x \\cdot y = ${prod}$.\n2. Sustituyendo $y = ${sum} - x$: $x(${sum} - x) = ${prod} \\Rightarrow x^2 - ${sum}x + ${prod} = 0$.\n3. Factorizando: $(x - ${x})(x - ${y}) = 0 \\Rightarrow$ los números son $${x}$ y $${y}$${askDifference ? `.\n4. Diferencia positiva: $${y} - ${x} = ${diff}$` : ''}.`,
    examTip:
      'Con dos condiciones simultáneas, evalúa las opciones verificando AMBAS condiciones (suma y producto) en vez de resolver toda la cuadrática.',
    mashalAnalogy:
      'Es como un candado de dos claves: la suma abre la primera cerradura y el producto la segunda; si solo giras una, la caja no se abre.',
    goldenRule: 'Con dos condiciones, verifica siempre las dos; una sola no basta.',
    lifelineHint: `Multiplica las parejas candidatas que suman $${sum}$: solo una da exactamente $${prod}$.`,
    bibliographicSource: `Fábrica Razonamiento Lógico Selah — Nivel ${targetDifficulty} (Dos Condiciones)`
  };
}

export const LogicLevelingGeneratorService = {
  generateBatch(params: {
    readonly subjectId: string;
    readonly templates: ReadonlyArray<LogicLevelingTemplateId>;
    readonly count: number;
    readonly difficultyMode: LogicDifficultyMode;
  }): ReadonlyArray<GeneratedLogicLevelingQuestion> {
    const activeTemplates =
      params.templates.length > 0
        ? params.templates
        : LOGIC_LEVELING_TEMPLATES.map(t => t.id);

    const safeCount = Math.max(1, Math.min(80, params.count));
    const results: GeneratedLogicLevelingQuestion[] = [];
    const seenKeys = new Set<string>();
    let attempts = 0;
    const maxAttempts = safeCount * 6;

    while (results.length < safeCount && attempts < maxAttempts) {
      const idx = results.length;
      attempts += 1;
      const tplId = activeTemplates[idx % activeTemplates.length];
      const targetDifficulty: LogicDifficultyLevel =
        params.difficultyMode === '1'
          ? 1
          : params.difficultyMode === '2'
          ? 2
          : params.difficultyMode === '3'
          ? 3
          : params.difficultyMode === '4'
          ? 4
          : params.difficultyMode === '5'
          ? 5
          : params.difficultyMode === 'OFICIAL_3_5'
          ? (([3, 4, 5] as const)[idx % 3])
          : params.difficultyMode === 'ESCALERA_1_5'
          ? (([1, 2, 3, 3, 4, 5] as const)[idx % 6])
          : idx % 2 === 0
          ? 1
          : 2;
      const diff: 1 | 2 = targetDifficulty <= 1 ? 1 : 2;

      let candidate: GeneratedLogicLevelingQuestion;
      switch (tplId) {
        case 'LOGICA_SERIES_NUMERICAS':
          candidate =
            targetDifficulty >= 3
              ? generateNumericSeriesAdvancedQuestion(params.subjectId, targetDifficulty as 3 | 4 | 5)
              : generateNumericSeriesQuestion(params.subjectId, diff);
          break;
        case 'LOGICA_SERIES_ALFANUMERICAS':
          candidate = generateAlphanumericSeriesQuestion(params.subjectId, diff);
          break;
        case 'LOGICA_ANALOGIAS_NUMERICAS':
          candidate = generateNumericAnalogyQuestion(params.subjectId, diff);
          break;
        case 'LOGICA_SECUENCIAS_DOMINO_SVG':
          candidate = generateDominoSvgQuestion(params.subjectId, diff);
          break;
        case 'LOGICA_ROTACION_FIGURAS_SVG':
          candidate = generateRotationSvgQuestion(params.subjectId, diff);
          break;
        case 'LOGICA_SILOGISMOS_PROPOSICIONES':
          candidate = generateSyllogismQuestion(params.subjectId, diff);
          break;
        case 'LOGICA_EDADES_Y_REGLA_INVERSA':
          candidate =
            targetDifficulty >= 3
              ? generateTwoConditionsLogicQuestion(params.subjectId, targetDifficulty as 3 | 4 | 5)
              : generateAppliedLogicQuestion(params.subjectId, diff);
          break;
      }

      if (targetDifficulty !== candidate.difficultyLevel) {
        candidate = {
          ...candidate,
          difficultyLevel: targetDifficulty,
          estimatedSeconds:
            targetDifficulty >= 4
              ? Math.max(candidate.estimatedSeconds, 90)
              : targetDifficulty === 3
              ? Math.max(candidate.estimatedSeconds, 75)
              : candidate.estimatedSeconds
        };
      }

      const dedupKey = `${candidate.questionLatex}::${candidate.diagramImageUrl || ''}`;
      if (seenKeys.has(dedupKey)) continue;
      seenKeys.add(dedupKey);
      results.push(candidate);
    }

    return results;
  },

  async saveBatchToSupabase(
    questions: ReadonlyArray<GeneratedLogicLevelingQuestion>,
    examId: string | null = null
  ): Promise<{ readonly ok: boolean; readonly insertedCount: number; readonly message: string }> {
    const client = supabaseWrapper.getClient();
    if (!client) {
      return { ok: false, insertedCount: 0, message: 'Supabase no está configurado.' };
    }
    if (questions.length === 0) {
      return { ok: false, insertedCount: 0, message: 'No hay preguntas generadas para guardar.' };
    }

    try {
      const topicsMap = new Map<
        string,
        { id: string; materia_id: string; nombre: string; codigo_tema: string; orden: number }
      >();
      const subtopicsMap = new Map<
        string,
        { id: string; tema_id: string; nombre: string; orden: number }
      >();

      questions.forEach(q => {
        if (!topicsMap.has(q.topicId)) {
          topicsMap.set(q.topicId, {
            id: q.topicId,
            materia_id: q.subjectId,
            nombre: q.topicName,
            codigo_tema: q.topicId.toUpperCase().slice(0, 12),
            orden: topicsMap.size + 1
          });
        }
        if (!subtopicsMap.has(q.subtopicId)) {
          subtopicsMap.set(q.subtopicId, {
            id: q.subtopicId,
            tema_id: q.topicId,
            nombre: q.subtopicName,
            orden: subtopicsMap.size + 1
          });
        }
      });

      for (const topic of topicsMap.values()) {
        await client.from('temas_materia').upsert(topic, { onConflict: 'id' });
      }
      for (const sub of subtopicsMap.values()) {
        await client.from('subtemas_materia').upsert(sub, { onConflict: 'id' });
      }

      const preguntaRows = questions.map((q, idx) => ({
        id: q.id,
        materia_id: q.subjectId,
        tema_id: q.topicId,
        subtema_id: q.subtopicId,
        familia_concepto_id: q.conceptFamilyId,
        es_pregunta_principal: idx === 0,
        variante_num: (idx % 10) + 1,
        institucion_origen_id: null,
        gestion_examen_origen: 'Nivelación Razonamiento Lógico y Series',
        fuente_bibliografica: q.bibliographicSource,
        dificultad: q.difficultyLevel,
        tiempo_estimado_segundos: q.estimatedSeconds,
        pregunta_latex: q.questionLatex,
        imagen_url: q.diagramImageUrl || null,
        analisis_trampa: q.trapAnalysis,
        solucion_paso_a_paso: q.stepByStepSolution,
        tip_examen: q.examTip,
        analogia_mashal: q.mashalAnalogy,
        regla_de_oro: q.goldenRule,
        pista_salvavidas: q.lifelineHint,
        estado: 'REVISION',
        uso_pedagogico:
          q.difficultyLevel >= 4
            ? 'EXAMEN_OFICIAL'
            : q.difficultyLevel === 3
            ? 'AMBOS'
            : 'NIVELACION',
        examen_admision_id: examId,
        activo: true
      }));

      let { error: pregErr } = await client
        .from('preguntas_banco_canonico')
        .upsert(preguntaRows, { onConflict: 'id' });

      if (pregErr && String(pregErr.code) === '42703') {
        const fallbackRows = preguntaRows.map(
          ({ uso_pedagogico: _u, examen_admision_id: _e, ...rest }) => rest
        );
        const retry = await client
          .from('preguntas_banco_canonico')
          .upsert(fallbackRows, { onConflict: 'id' });
        pregErr = retry.error;
      }

      if (pregErr) {
        return { ok: false, insertedCount: 0, message: `Error en preguntas: ${pregErr.message}` };
      }

      const optionRows = questions.flatMap(q =>
        q.options.map(opt => ({
          id: opt.id,
          pregunta_id: q.id,
          letra: opt.label,
          texto_latex: opt.textLatex,
          es_correcta: opt.isCorrect,
          tipo_trampa_cognitiva: opt.cognitiveTrapType,
          explicacion_latex: opt.explanationLatex
        }))
      );

      const { error: optErr } = await client
        .from('opciones_pregunta')
        .upsert(optionRows, { onConflict: 'id' });

      if (optErr) {
        return { ok: false, insertedCount: 0, message: `Error en opciones: ${optErr.message}` };
      }

      return {
        ok: true,
        insertedCount: questions.length,
        message: `¡${questions.length} preguntas de Razonamiento Lógico y Series (+ 6 campos Mashal y SVG psicotécnico) guardadas en Supabase en estado REVISION!`
      };
    } catch (err: unknown) {
      return {
        ok: false,
        insertedCount: 0,
        message: err instanceof Error ? err.message : 'Error inesperado al guardar en Supabase.'
      };
    }
  },

  async enrichBatchMashalWithDeepSeek(
    questions: ReadonlyArray<GeneratedLogicLevelingQuestion>
  ): Promise<{
    readonly ok: boolean;
    readonly questions: ReadonlyArray<GeneratedLogicLevelingQuestion>;
    readonly message: string;
  }> {
    const cfg = DeepSeekIngestionService.getConfig();
    if (!cfg.apiKey?.trim()) {
      return {
        ok: false,
        questions,
        message: 'Configura primero tu API Key de DeepSeek en "Ingesta Curricular IA" o en .env.'
      };
    }

    try {
      const samplePayload = questions.slice(0, 15).map(q => ({
        id: q.id,
        tema: q.topicName,
        enunciado: q.questionLatex
      }));

      const resp = await fetch(`${cfg.baseUrl.replace(/\/$/, '')}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${cfg.apiKey.trim()}`
        },
        body: JSON.stringify({
          model: cfg.model || 'deepseek-chat',
          temperature: 0.6,
          response_format: { type: 'json_object' },
          messages: [
            {
              role: 'system',
              content:
                'Eres un docente boliviano experto en Razonamiento Lógico y el Método Mashal. Devuelve SOLO JSON con clave "items": array de { "id", "analogia_mashal", "tip_examen", "pista_salvavidas" }. Usa ejemplos cotidianos de Bolivia claros y memorables. NO cambies los resultados.'
            },
            {
              role: 'user',
              content: JSON.stringify(samplePayload)
            }
          ]
        })
      });

      if (!resp.ok) {
        return {
          ok: false,
          questions,
          message: `DeepSeek respondió HTTP ${resp.status}. Se conservaron los campos Mashal base.`
        };
      }

      const data = await resp.json();
      const rawText = data?.choices?.[0]?.message?.content || '{}';
      const parsed = JSON.parse(rawText) as {
        items?: Array<{
          id: string;
          analogia_mashal?: string;
          tip_examen?: string;
          pista_salvavidas?: string;
        }>;
      };
      const byId = new Map((parsed.items || []).map(it => [it.id, it]));

      const enriched = questions.map(q => {
        const match = byId.get(q.id);
        if (!match) return q;
        return {
          ...q,
          mashalAnalogy: match.analogia_mashal?.trim() || q.mashalAnalogy,
          examTip: match.tip_examen?.trim() || q.examTip,
          lifelineHint: match.pista_salvavidas?.trim() || q.lifelineHint
        };
      });

      return {
        ok: true,
        questions: enriched,
        message: `¡Analogías Mashal y tips de Lógica enriquecidos con DeepSeek para ${byId.size} preguntas!`
      };
    } catch (err: unknown) {
      return {
        ok: false,
        questions,
        message:
          err instanceof Error
            ? `Error al consultar DeepSeek: ${err.message}`
            : 'No se pudo conectar con DeepSeek.'
      };
    }
  }
};
