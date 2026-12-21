/**
 * Fábrica determinística de Inglés CEFR A1–B1 ($0 tokens IA)
 * con soporte de pronunciación nativa (audioTextEn -> Web Speech en-US)
 * y trampas típicas de estudiantes hispanohablantes.
 */

export type EnglishLevelingTemplateId =
  | 'ENG_A1_VERB_TO_BE'
  | 'ENG_A1_PRESENT_SIMPLE_DO_DOES'
  | 'ENG_A2_PAST_SIMPLE_IRREGULAR'
  | 'ENG_A2_PREPOSITIONS_IN_ON_AT'
  | 'ENG_B1_MODAL_VERBS'
  | 'ENG_VOCAB_LISTENING_A1_A2';

export interface GeneratedEnglishOption {
  readonly id: string;
  readonly label: 'A' | 'B' | 'C' | 'D';
  readonly textLatex: string;
  readonly isCorrect: boolean;
  readonly cognitiveTrapType: string;
  readonly explanationLatex: string;
}

export interface GeneratedEnglishQuestion {
  readonly id: string;
  readonly templateId: EnglishLevelingTemplateId;
  readonly subjectId: string;
  readonly questionLatex: string;
  readonly audioTextEn: string;
  readonly options: ReadonlyArray<GeneratedEnglishOption>;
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

function buildOptions(
  qId: string,
  correct: { readonly text: string; readonly why: string },
  wrongs: ReadonlyArray<{ readonly text: string; readonly trap: string; readonly why: string }>
): ReadonlyArray<GeneratedEnglishOption> {
  const labels: ReadonlyArray<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
  const all = shuffle([
    { text: correct.text, isCorrect: true, trap: 'NINGUNA', why: correct.why },
    ...wrongs.slice(0, 3).map(w => ({ text: w.text, isCorrect: false, trap: w.trap, why: w.why }))
  ]);
  return all.map((item, idx) => ({
    id: `${qId}-opt-${labels[idx]}`,
    label: labels[idx],
    textLatex: item.text,
    isCorrect: item.isCorrect,
    cognitiveTrapType: item.trap,
    explanationLatex: item.why
  }));
}

interface EngItem {
  readonly prompt: string;
  readonly audioTextEn: string;
  readonly correct: string;
  readonly why: string;
  readonly wrongs: ReadonlyArray<{ readonly text: string; readonly trap: string; readonly why: string }>;
  readonly rule: string;
  readonly hint: string;
}

const ENG_BANKS: Record<EnglishLevelingTemplateId, ReadonlyArray<EngItem>> = {
  ENG_A1_VERB_TO_BE: [
    {
      prompt: 'Elige la forma correcta para decir tu edad en inglés: **"I _____ 15 years old."**',
      audioTextEn: 'I am fifteen years old.',
      correct: 'am',
      why: 'Correcto: en inglés la edad SIEMPRE se expresa con el verbo To Be (I am / She is), nunca con "have".',
      wrongs: [
        { text: 'have', trap: 'CALCO_ESPANOL', why: 'Trampa clásica hispanohablante: no se traduce literal "tengo" como "have" para la edad.' },
        { text: 'is', trap: 'CONCORDANCIA_TO_BE', why: '"is" se usa con he/she/it; con "I" siempre va "am".' },
        { text: 'are', trap: 'CONCORDANCIA_TO_BE', why: '"are" se usa con you/we/they.' }
      ],
      rule: 'I am | You/We/They are | He/She/It is. Edad = To Be.',
      hint: 'En inglés "eres" tus años (verbo To Be), no los "tienes".'
    },
    {
      prompt: 'Completa correctamente: **"My sister and I _____ from Bolivia."**',
      audioTextEn: 'My sister and I are from Bolivia.',
      correct: 'are',
      why: 'Correcto: "My sister and I" equivale a "We" (plural), por lo tanto lleva "are".',
      wrongs: [
        { text: 'am', trap: 'SUJETO_COMPUESTO', why: 'Aunque termina en "I", el sujeto completo es plural ("We").' },
        { text: 'is', trap: 'CONCORDANCIA_TO_BE', why: '"is" es solo para singular (he/she/it).' },
        { text: 'be', trap: 'INFINITIVO_SIN_CONJUGAR', why: 'El verbo To Be debe conjugarse en presente.' }
      ],
      rule: 'Sujeto compuesto ("X and I" = We) siempre usa "are".',
      hint: 'Reemplaza "My sister and I" por un solo pronombre (We).'
    },
    {
      prompt: 'Completa la pregunta: **"_____ she a good student?"**',
      audioTextEn: 'Is she a good student?',
      correct: 'Is',
      why: 'Correcto: para preguntar con To Be y "she", se coloca "Is" al inicio.',
      wrongs: [
        { text: 'Are', trap: 'CONCORDANCIA_TO_BE', why: '"Are" es para you/we/they.' },
        { text: 'Do', trap: 'AUXILIAR_INCORRECTO', why: 'El verbo To Be nunca usa el auxiliar "do/does".' },
        { text: 'Does', trap: 'AUXILIAR_INCORRECTO', why: 'Con "she" + adjetivo/sustantivo se usa "Is", no "Does".' }
      ],
      rule: 'Preguntas con To Be: invierte sujeto y verbo (Is she...? / Are you...?).',
      hint: 'El sujeto es "she" y no hay otro verbo de acción.'
    }
  ],
  ENG_A1_PRESENT_SIMPLE_DO_DOES: [
    {
      prompt: 'Completa en Present Simple: **"She _____ math every afternoon."**',
      audioTextEn: 'She studies math every afternoon.',
      correct: 'studies',
      why: 'Correcto: en tercera persona singular (he/she/it), los verbos terminados en consonante + y cambian a "-ies".',
      wrongs: [
        { text: 'study', trap: 'FALTA_S_TERCERA_PERSONA', why: 'Con "she" en afirmativo siempre debes añadir -s/-es/-ies.' },
        { text: 'studys', trap: 'ORTOGRAFIA_IES', why: 'Consonante + y (study) cambia a "ies" → studies.' },
        { text: 'studying', trap: 'SIN_TO_BE', why: 'Faltaría "is" para Present Continuous, y "every afternoon" indica rutina (Present Simple).' }
      ],
      rule: 'He/She/It en Present Simple afirmativo: verbo + s / es / ies.',
      hint: 'El sujeto es "She" y es una rutina diaria.'
    },
    {
      prompt: 'Completa la pregunta: **"_____ your brother like soccer?"**',
      audioTextEn: 'Does your brother like soccer?',
      correct: 'Does',
      why: 'Correcto: "your brother" equivale a "he", por eso el auxiliar es "Does" y el verbo "like" queda en forma base.',
      wrongs: [
        { text: 'Do', trap: 'AUXILIAR_INCORRECTO', why: '"Do" es para I/you/we/they; para "he" se usa "Does".' },
        { text: 'Is', trap: 'TO_BE_CON_VERBO', why: 'Ya hay un verbo de acción ("like"), así que se necesita "Does".' },
        { text: 'Are', trap: 'TO_BE_CON_VERBO', why: 'No corresponde verbo To Be con "like".' }
      ],
      rule: 'Preguntas Present Simple: Do (I/you/we/they) | Does (he/she/it) + verbo base.',
      hint: '"Your brother" = He.'
    }
  ],
  ENG_A2_PAST_SIMPLE_IRREGULAR: [
    {
      prompt: 'Completa en Past Simple: **"Yesterday, we _____ to the library."**',
      audioTextEn: 'Yesterday, we went to the library.',
      correct: 'went',
      why: 'Correcto: "go" es un verbo irregular y su pasado simple es "went".',
      wrongs: [
        { text: 'goed', trap: 'REGULARIZACION_TRAMPA', why: 'Trampa clásica: "goed" no existe; "go" es irregular (go → went).' },
        { text: 'go', trap: 'TIEMPO_PRESENTE', why: '"Yesterday" indica pasado, no presente.' },
        { text: 'gone', trap: 'PARTICIPIO_EN_PASADO', why: '"gone" es participio (se usa con have/has), no pasado simple.' }
      ],
      rule: 'Verbos irregulares clave: go → went, buy → bought, eat → ate, see → saw.',
      hint: 'La palabra "Yesterday" te exige el pasado irregular de "go".'
    },
    {
      prompt: 'Completa la oración negativa en pasado: **"She didn\'t _____ the answer."**',
      audioTextEn: "She didn't know the answer.",
      correct: 'know',
      why: 'Correcto: después de "didn\'t" el verbo principal SIEMPRE regresa a su forma base ("know").',
      wrongs: [
        { text: 'knew', trap: 'DOBLE_PASADO', why: 'Trampa clásica: "didn\'t" ya marca el pasado; nunca pongas el verbo en pasado dos veces.' },
        { text: 'knows', trap: 'PRESENTE_TERCERA', why: 'Después de "didn\'t" no se agrega -s.' },
        { text: 'known', trap: 'PARTICIPIO', why: 'Se requiere la forma base del verbo.' }
      ],
      rule: 'Negativo y pregunta en pasado: did / didn\'t + VERBO EN FORMA BASE.',
      hint: 'Cuando aparece "didn\'t", el verbo principal se queda simple.'
    }
  ],
  ENG_A2_PREPOSITIONS_IN_ON_AT: [
    {
      prompt: 'Elige la preposición correcta: **"The exam starts _____ 8:00 AM."**',
      audioTextEn: 'The exam starts at eight AM.',
      correct: 'at',
      why: 'Correcto: las horas exactas SIEMPRE usan "at" (at 8:00 AM, at noon, at night).',
      wrongs: [
        { text: 'on', trap: 'PREPOSICION_INCORRECTA', why: '"on" se usa para días y fechas (on Monday, on May 5th).' },
        { text: 'in', trap: 'PREPOSICION_INCORRECTA', why: '"in" se usa para meses, años y estaciones (in January, in 2026).' },
        { text: 'to', trap: 'CALCO_ESPANOL', why: 'En inglés no se usa "to" para indicar la hora de inicio.' }
      ],
      rule: 'Pirámide del tiempo: IN (años/meses) → ON (días/fechas) → AT (horas exactas).',
      hint: '8:00 AM es una hora exacta (la punta de la pirámide: AT).'
    },
    {
      prompt: 'Completa: **"My birthday is _____ July."**',
      audioTextEn: 'My birthday is in July.',
      correct: 'in',
      why: 'Correcto: los meses solos siempre llevan "in" (in July, in December).',
      wrongs: [
        { text: 'at', trap: 'PREPOSICION_INCORRECTA', why: '"at" es para horas exactas.' },
        { text: 'on', trap: 'PREPOSICION_INCORRECTA', why: '"on" solo se usaría si incluyera el día exacto (on July 15th).' },
        { text: 'of', trap: 'CALCO_ESPANOL', why: 'No corresponde "of" para indicar el mes.' }
      ],
      rule: 'IN = meses y años | ON = días y fechas completas | AT = horas.',
      hint: 'July es un mes (sin día específico).'
    }
  ],
  ENG_B1_MODAL_VERBS: [
    {
      prompt: 'Elige el verbo modal correcto para dar un **consejo**: **"You look tired. You _____ sleep more."**',
      audioTextEn: 'You look tired. You should sleep more.',
      correct: 'should',
      why: 'Correcto: "should" expresa consejo o recomendación ("deberías").',
      wrongs: [
        { text: 'should to', trap: 'MODAL_CON_TO', why: 'Trampa clásica: los verbos modales (can, must, should) NUNCA llevan "to" después.' },
        { text: 'must to', trap: 'MODAL_CON_TO', why: '"must" tampoco lleva "to".' },
        { text: 'cans', trap: 'MODAL_CON_S', why: 'Los modales nunca se conjugan con "-s".' }
      ],
      rule: 'Modal + verbo base (sin "to" y sin "-s"): should = consejo, must = obligación, can = habilidad.',
      hint: 'Es una recomendación amigable ("deberías") y los modales nunca llevan "to".'
    }
  ],
  ENG_VOCAB_LISTENING_A1_A2: [
    {
      prompt: '🔊 Escucha la frase en inglés y elige su significado correcto: **"I want to improve my English this vacation."**',
      audioTextEn: 'I want to improve my English this vacation.',
      correct: 'Quiero mejorar mi inglés estas vacaciones.',
      why: 'Correcto: "improve" = mejorar, "vacation" = vacaciones.',
      wrongs: [
        { text: 'Quiero aprobar mi examen mañana.', trap: 'FALSO_AMIGO', why: '"improve" significa mejorar, no aprobar.' },
        { text: 'Necesito comprar un libro de inglés.', trap: 'SIGNIFICADO_DISTINTO', why: '"want to improve" significa querer mejorar.' },
        { text: 'Estudié inglés el año pasado.', trap: 'TIEMPO_INCORRECTO', why: 'La frase está en presente ("I want") y habla de "this vacation".' }
      ],
      rule: 'Verbos clave CEFR A1-A2: improve (mejorar), learn (aprender), practice (practicar), understand (entender).',
      hint: 'Toca el botón 🔊 para escuchar la pronunciación y fíjate en "improve" y "vacation".'
    },
    {
      prompt: '🔊 Escucha la palabra en inglés: **"LIBRARY"**. ¿Qué significa realmente en español?',
      audioTextEn: 'I study at the library every afternoon.',
      correct: 'Biblioteca',
      why: 'Correcto: "library" es un falso amigo clásico: significa BIBLIOTECA (librería se dice "bookstore").',
      wrongs: [
        { text: 'Librería (tienda de libros)', trap: 'FALSO_AMIGO', why: 'Falso amigo #1 en inglés: librería se dice "bookstore", no "library".' },
        { text: 'Libreta / Cuaderno', trap: 'FALSO_AMIGO', why: 'Cuaderno se dice "notebook".' },
        { text: 'Laboratorio', trap: 'PALABRA_PARECIDA', why: 'Laboratorio se dice "laboratory" o "lab".' }
      ],
      rule: 'Falsos amigos clave: Library = Biblioteca | Bookstore = Librería | Actually = En realidad.',
      hint: '¡Cuidado! Es el falso amigo más famoso del inglés escolar.'
    }
  ]
};

export const EnglishLevelingGeneratorService = {
  generateBatch(params: {
    readonly subjectId: string;
    readonly templateIds: ReadonlyArray<EnglishLevelingTemplateId>;
    readonly count: number;
  }): ReadonlyArray<GeneratedEnglishQuestion> {
    const pool = params.templateIds.length > 0 ? params.templateIds : (['ENG_A1_VERB_TO_BE'] as const);
    const safeCount = Math.max(1, Math.min(30, params.count));
    const results: GeneratedEnglishQuestion[] = [];

    for (let i = 0; i < safeCount; i++) {
      const tplId = pool[i % pool.length];
      const bank = ENG_BANKS[tplId] || ENG_BANKS.ENG_A1_VERB_TO_BE;
      const item = bank[i % bank.length];
      const qId = makeUid('niv-eng');
      results.push({
        id: qId,
        templateId: tplId,
        subjectId: params.subjectId,
        questionLatex: item.prompt,
        audioTextEn: item.audioTextEn,
        options: buildOptions(qId, { text: item.correct, why: item.why }, item.wrongs),
        stepByStepSolution: item.why,
        goldenRule: item.rule,
        lifelineHint: item.hint
      });
    }
    return results;
  }
};
