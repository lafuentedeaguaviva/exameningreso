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
  | 'ENG_B1_FALSE_FRIENDS_LISTENING'
  | 'ENG_VOCAB_LISTENING_A1_A2'
  | 'ENG_A1_ARTICLES_PLURALS'
  | 'ENG_A1_PRESENT_CONTINUOUS'
  | 'ENG_A1_THERE_IS_ARE'
  | 'ENG_A1_WH_QUESTIONS'
  | 'ENG_A2_FUTURE_WILL_GOING_TO'
  | 'ENG_B1_COMPARATIVES_SUPERLATIVES'
  | 'ENG_A1_HAVE_FREQUENCY'
  | 'ENG_A1_CAN_AND_TIME'
  | 'ENG_A2_WAS_WERE_REGULAR_PAST'
  | 'ENG_B1_PRESENT_PERFECT'
  | 'ENG_B1_CONDITIONALS'
  | 'ENG_B1P_PASSIVE_VOICE'
  | 'ENG_B1P_PHRASAL_VERBS'
  | 'ENG_B1P_CONNECTORS'
  | 'ENG_B1P_RELATIVE_CLAUSES'
  | 'ENG_B2_SECOND_CONDITIONAL'
  | 'ENG_B2_USED_TO_GERUND'
  | 'ENG_B2_REPORTED_SPEECH'
  | 'ENG_B2_READING_INFERENCE';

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
    },
    {
      prompt: 'Completa la negación: **"They _____ at home today."**',
      audioTextEn: 'They are not at home today.',
      correct: "aren't",
      why: 'Correcto: la forma negativa de "are" es "are not / aren\'t".',
      wrongs: [
        { text: "isn't", trap: 'CONCORDANCIA_TO_BE', why: '"isn\'t" es singular (he/she/it), no plural ("they").' },
        { text: "don't", trap: 'AUXILIAR_INCORRECTO', why: 'Con ubicación ("at home") se usa To Be, no "don\'t".' },
        { text: 'no are', trap: 'CALCO_ESPANOL', why: 'En inglés "not" va DESPUÉS de To Be, nunca antes.' }
      ],
      rule: 'Negativo To Be: I am not | He/She/It isn\'t | You/We/They aren\'t.',
      hint: 'El sujeto es plural ("They").'
    },
    {
      prompt: 'Completa correctamente: **"This book _____ very interesting."**',
      audioTextEn: 'This book is very interesting.',
      correct: 'is',
      why: 'Correcto: "This book" es singular ("it"), por lo tanto lleva "is".',
      wrongs: [
        { text: 'are', trap: 'CONCORDANCIA_TO_BE', why: '"are" es para plurales ("These books").' },
        { text: 'am', trap: 'CONCORDANCIA_TO_BE', why: '"am" solo se usa con "I".' },
        { text: 'be', trap: 'INFINITIVO_SIN_CONJUGAR', why: 'Debes conjugar el verbo To Be.' }
      ],
      rule: 'Objeto singular (it) siempre usa "is".',
      hint: '"This book" se puede reemplazar por "It".'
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
    },
    {
      prompt: 'Completa la oración negativa: **"He _____ eat fast food."**',
      audioTextEn: "He doesn't eat fast food.",
      correct: "doesn't",
      why: 'Correcto: en tercera persona singular ("he") la negación usa "doesn\'t" + verbo base.',
      wrongs: [
        { text: "don't", trap: 'AUXILIAR_INCORRECTO', why: '"don\'t" es para I/you/we/they.' },
        { text: "isn't", trap: 'TO_BE_CON_VERBO', why: 'Con el verbo de acción "eat" no se usa "isn\'t".' },
        { text: 'not', trap: 'FALTA_AUXILIAR', why: 'En inglés el Present Simple necesita auxiliar do/does para negar.' }
      ],
      rule: 'Negativo Present Simple: don\'t (I/you/we/they) | doesn\'t (he/she/it) + verbo base.',
      hint: 'El sujeto es "He" y hay un verbo de acción ("eat").'
    },
    {
      prompt: 'Completa en Present Simple: **"My dad _____ to work at 7 AM."**',
      audioTextEn: 'My dad goes to work at seven AM.',
      correct: 'goes',
      why: 'Correcto: los verbos terminados en "-o" (go, do) añaden "-es" con he/she/it → "goes".',
      wrongs: [
        { text: 'go', trap: 'FALTA_S_TERCERA_PERSONA', why: 'Falta la terminación de tercera persona singular.' },
        { text: 'gos', trap: 'ORTOGRAFIA_ES', why: 'Después de "-o" se añade "-es": goes.' },
        { text: 'going', trap: 'SIN_TO_BE', why: 'Es una rutina diaria, requiere Present Simple.' }
      ],
      rule: 'Verbos terminados en -o, -sh, -ch, -x, -ss añaden "-es" en he/she/it.',
      hint: '"My dad" = He, y el verbo "go" termina en -o.'
    },
    {
      prompt: 'Completa la pregunta: **"Where _____ you live?"**',
      audioTextEn: 'Where do you live?',
      correct: 'do',
      why: 'Correcto: con "you" y el verbo de acción "live", el auxiliar es "do".',
      wrongs: [
        { text: 'does', trap: 'AUXILIAR_INCORRECTO', why: '"does" es solo para he/she/it.' },
        { text: 'are', trap: 'TO_BE_CON_VERBO', why: 'No se usa "are" con el verbo base "live".' },
        { text: 'is', trap: 'TO_BE_CON_VERBO', why: '"is" no concuerda con "you" ni con "live".' }
      ],
      rule: 'WH-word + do/does + sujeto + verbo base.',
      hint: 'El sujeto es "you".'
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
    },
    {
      prompt: 'Completa en Past Simple: **"Last week, I _____ a new notebook."**',
      audioTextEn: 'Last week, I bought a new notebook.',
      correct: 'bought',
      why: 'Correcto: el pasado irregular de "buy" (comprar) es "bought".',
      wrongs: [
        { text: 'buyed', trap: 'REGULARIZACION_TRAMPA', why: '"buyed" no existe; "buy" es irregular.' },
        { text: 'buy', trap: 'TIEMPO_PRESENTE', why: '"Last week" exige tiempo pasado.' },
        { text: 'buys', trap: 'PRESENTE_TERCERA', why: 'Está en presente y en tercera persona.' }
      ],
      rule: 'Irregulares en -ought: buy → bought, think → thought, bring → brought.',
      hint: '¿Cuál es el pasado irregular de "buy"?'
    },
    {
      prompt: 'Completa la pregunta en pasado: **"Did you _____ the movie last night?"**',
      audioTextEn: 'Did you see the movie last night?',
      correct: 'see',
      why: 'Correcto: como "Did" ya indica pasado, el verbo principal va en forma base ("see").',
      wrongs: [
        { text: 'saw', trap: 'DOBLE_PASADO', why: 'No uses "saw" después de "Did" (sería doble pasado).' },
        { text: 'seen', trap: 'PARTICIPIO', why: '"seen" es participio.' },
        { text: 'sees', trap: 'PRESENTE_TERCERA', why: 'Con "Did" siempre va el verbo base.' }
      ],
      rule: 'Did + sujeto + verbo base (sin -ed ni forma irregular).',
      hint: 'La palabra "Did" ya carga el pasado.'
    },
    {
      prompt: 'Completa en Past Simple: **"We _____ pizza for dinner yesterday."**',
      audioTextEn: 'We ate pizza for dinner yesterday.',
      correct: 'ate',
      why: 'Correcto: el pasado irregular de "eat" es "ate".',
      wrongs: [
        { text: 'eated', trap: 'REGULARIZACION_TRAMPA', why: '"eated" no existe; "eat" es irregular (eat → ate).' },
        { text: 'eaten', trap: 'PARTICIPIO', why: '"eaten" es participio (have eaten).' },
        { text: 'eat', trap: 'TIEMPO_PRESENTE', why: '"yesterday" marca pasado.' }
      ],
      rule: 'Irregulares cotidianos: eat → ate, drink → drank, write → wrote.',
      hint: 'Pasado irregular del verbo "eat".'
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
    },
    {
      prompt: 'Completa: **"We have English class _____ Monday."**',
      audioTextEn: 'We have English class on Monday.',
      correct: 'on',
      why: 'Correcto: los días de la semana SIEMPRE usan "on" (on Monday, on Friday).',
      wrongs: [
        { text: 'in', trap: 'PREPOSICION_INCORRECTA', why: '"in" es para meses/años, no para días de la semana.' },
        { text: 'at', trap: 'PREPOSICION_INCORRECTA', why: '"at" es para horas exactas.' },
        { text: 'the', trap: 'CALCO_ESPANOL', why: 'En inglés no se traduce literal "el lunes" como "the Monday"; se dice "on Monday".' }
      ],
      rule: 'Días de la semana y fechas exactas = ON.',
      hint: 'Monday es un día específico de la semana.'
    },
    {
      prompt: 'Completa: **"Bolivia became independent _____ 1825."**',
      audioTextEn: 'Bolivia became independent in eighteen twenty-five.',
      correct: 'in',
      why: 'Correcto: los años siempre usan "in" (in 1825, in 2026).',
      wrongs: [
        { text: 'on', trap: 'PREPOSICION_INCORRECTA', why: '"on" sería para una fecha con día (on August 6th).' },
        { text: 'at', trap: 'PREPOSICION_INCORRECTA', why: '"at" es para horas.' },
        { text: 'by', trap: 'PREPOSICION_INCORRECTA', why: 'Para indicar en qué año ocurrió un hecho se usa "in".' }
      ],
      rule: 'Años, décadas y siglos siempre llevan IN.',
      hint: '1825 es un año completo (base ancha de la pirámide: IN).'
    },
    {
      prompt: 'Completa: **"The stars shine brightly _____ night."**',
      audioTextEn: 'The stars shine brightly at night.',
      correct: 'at',
      why: 'Correcto: "at night" es la expresión fija correcta (mientras que morning/afternoon/evening usan "in the").',
      wrongs: [
        { text: 'in', trap: 'EXCEPCION_NIGHT', why: 'Trampa clásica: decimos "in the morning", pero SIEMPRE "at night".' },
        { text: 'on', trap: 'PREPOSICION_INCORRECTA', why: '"on" es para días específicos (on Monday night).' },
        { text: 'for', trap: 'PREPOSICION_INCORRECTA', why: 'No corresponde "for night".' }
      ],
      rule: 'in the morning / afternoon / evening — pero AT night y AT noon.',
      hint: 'Con "night" solo (sin día) se usa la misma preposición que para las horas.'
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
    },
    {
      prompt: 'Elige el modal de **obligación o regla estricta**: **"Students _____ wear a helmet when riding a bike."**',
      audioTextEn: 'Students must wear a helmet when riding a bike.',
      correct: 'must',
      why: 'Correcto: "must" indica obligación fuerte o norma de seguridad.',
      wrongs: [
        { text: 'must to', trap: 'MODAL_CON_TO', why: 'Nunca agregues "to" después de "must".' },
        { text: 'might', trap: 'MODAL_POSIBILIDAD', why: '"might" expresa duda o posibilidad débil, no obligación.' },
        { text: 'musts', trap: 'MODAL_CON_S', why: 'Los modales nunca llevan "-s".' }
      ],
      rule: 'must = obligación fuerte | mustn\'t = prohibición.',
      hint: 'Es una norma de seguridad obligatoria.'
    },
    {
      prompt: 'Elige el modal de **habilidad**: **"My cousin _____ speak three languages fluently."**',
      audioTextEn: 'My cousin can speak three languages fluently.',
      correct: 'can',
      why: 'Correcto: "can" expresa capacidad o habilidad, y NO lleva "-s" ni "to".',
      wrongs: [
        { text: 'cans', trap: 'MODAL_CON_S', why: 'Aunque el sujeto es tercera persona ("he/she"), los modales NUNCA llevan "-s".' },
        { text: 'can to', trap: 'MODAL_CON_TO', why: 'Después de "can" va el verbo base directo sin "to".' },
        { text: 'is can', trap: 'DOBLE_AUXILIAR', why: 'No se combina "is" con "can".' }
      ],
      rule: 'can = habilidad/permiso (igual para todas las personas: I can, she can, they can).',
      hint: 'Expresa una habilidad y va directo antes de "speak".'
    },
    {
      prompt: 'Elige la opción correcta para **prohibición**: **"You _____ use your phone during the exam."**',
      audioTextEn: "You mustn't use your phone during the exam.",
      correct: "mustn't",
      why: 'Correcto: "mustn\'t" significa "está prohibido / no debes".',
      wrongs: [
        { text: "don't must", trap: 'AUXILIAR_CON_MODAL', why: 'Los modales se niegan solos (mustn\'t, shouldn\'t, can\'t), nunca con "don\'t".' },
        { text: 'must not to', trap: 'MODAL_CON_TO', why: 'No lleva "to" antes del verbo.' },
        { text: 'no must', trap: 'CALCO_ESPANOL', why: 'En inglés no se escribe "no must".' }
      ],
      rule: 'Negación de modales: can\'t, shouldn\'t, mustn\'t (nunca uses don\'t/doesn\'t).',
      hint: 'Está prohibido usar el celular en el examen.'
    },
    {
      prompt: 'Elige el modal para expresar **posibilidad** (quizás): **"Take an umbrella; it _____ rain later."**',
      audioTextEn: 'Take an umbrella; it might rain later.',
      correct: 'might',
      why: 'Correcto: "might" (o "may") indica posibilidad incierta ("podría / quizás").',
      wrongs: [
        { text: 'might to', trap: 'MODAL_CON_TO', why: 'Los modales nunca llevan "to".' },
        { text: 'mights', trap: 'MODAL_CON_S', why: 'Los modales nunca llevan "-s" con "it".' },
        { text: 'mustn\'t', trap: 'MODAL_PROHIBICION', why: '"mustn\'t" significa prohibición, no posibilidad climática.' }
      ],
      rule: 'might / may = posibilidad incierta ("quizás / podría").',
      hint: 'Lleva paraguas porque *podría* llover más tarde.'
    }
  ],
  ENG_B1_FALSE_FRIENDS_LISTENING: [
    {
      prompt: '🔊 Escucha la frase: **"Actually, I live in Cochabamba."** ¿Qué significa el falso amigo **"Actually"**?',
      audioTextEn: 'Actually, I live in Cochabamba.',
      correct: 'En realidad / De hecho',
      why: 'Correcto: "actually" es un falso amigo clásico; significa "en realidad" (actualmente se dice "currently").',
      wrongs: [
        { text: 'Actualmente', trap: 'FALSO_AMIGO', why: '"Actualmente" en inglés se dice "currently", NO "actually".' },
        { text: 'Activamente', trap: 'FALSO_AMIGO', why: '"Activamente" es "actively".' },
        { text: 'Accidentalmente', trap: 'PALABRA_PARECIDA', why: '"Accidentalmente" es "accidentally".' }
      ],
      rule: 'Falsos amigos B1: Actually = En realidad | Currently = Actualmente.',
      hint: 'No significa "actualmente"; corrige o aclara una idea.'
    },
    {
      prompt: '🔊 Escucha: **"She felt embarrassed when she forgot her lines."** ¿Qué significa **"embarrassed"**?',
      audioTextEn: 'She felt embarrassed when she forgot her lines.',
      correct: 'Avergonzada / Apenada',
      why: 'Correcto: "embarrassed" significa avergonzado/a ("embarazada" se dice "pregnant").',
      wrongs: [
        { text: 'Embarazada', trap: 'FALSO_AMIGO', why: 'Falso amigo famoso: embarazada se dice "pregnant".' },
        { text: 'Emocionada', trap: 'SIGNIFICADO_DISTINTO', why: 'Emocionada es "excited".' },
        { text: 'Enojada', trap: 'SIGNIFICADO_DISTINTO', why: 'Enojada es "angry".' }
      ],
      rule: 'Embarrassed = Avergonzado | Pregnant = Embarazada.',
      hint: '¿Cómo te sientes si olvidas tu texto en una exposición?'
    },
    {
      prompt: '🔊 Escucha: **"I want to buy a dictionary at the bookstore."** ¿A qué lugar va la persona?',
      audioTextEn: 'I want to buy a dictionary at the bookstore.',
      correct: 'A la librería (tienda de libros)',
      why: 'Correcto: "bookstore" es librería (donde compras libros); "library" es biblioteca.',
      wrongs: [
        { text: 'A la biblioteca pública', trap: 'FALSO_AMIGO', why: 'Biblioteca se dice "library".' },
        { text: 'A la farmacia', trap: 'SIGNIFICADO_DISTINTO', why: 'Farmacia es "pharmacy" o "drugstore".' },
        { text: 'A la oficina postal', trap: 'SIGNIFICADO_DISTINTO', why: 'Oficina postal es "post office".' }
      ],
      rule: 'Bookstore = Librería (comprar) | Library = Biblioteca (prestar/estudiar).',
      hint: 'Fíjate en la palabra "buy" (comprar) y "store" (tienda).'
    },
    {
      prompt: '🔊 Escucha: **"This software is very sensible to errors."** En realidad, ¿qué significa **"sensible"** en inglés?',
      audioTextEn: 'Making a study plan is a very sensible decision.',
      correct: 'Sensato / Razonable',
      why: 'Correcto: "sensible" = sensato/razonable; "sensible" (emocional o delicado) se dice "sensitive".',
      wrongs: [
        { text: 'Sensible / Emotivo', trap: 'FALSO_AMIGO', why: '"Sensible" (emotivo) se dice "sensitive", no "sensible".' },
        { text: 'Sencillo / Fácil', trap: 'FALSO_AMIGO', why: 'Sencillo se dice "simple".' },
        { text: 'Silencioso', trap: 'PALABRA_PARECIDA', why: 'Silencioso es "silent / quiet".' }
      ],
      rule: 'Sensible = Sensato | Sensitive = Sensible.',
      hint: 'Escucha el audio: "a sensible decision" = una decisión...'
    },
    {
      prompt: '🔊 Escucha: **"He succeeded because he practiced every day."** ¿Qué significa **"succeeded"**?',
      audioTextEn: 'He succeeded because he practiced every day.',
      correct: 'Tuvo éxito / Lo logró',
      why: 'Correcto: "succeed" significa tener éxito ("suceder/ocurrir" se dice "happen").',
      wrongs: [
        { text: 'Sucedió / Ocurrió', trap: 'FALSO_AMIGO', why: '"Suceder" se dice "happen", no "succeed".' },
        { text: 'Se rindió', trap: 'ANTONIMO_TRAMPA', why: 'Rendirse es "give up".' },
        { text: 'Sugirió', trap: 'PALABRA_PARECIDA', why: 'Sugerir es "suggest".' }
      ],
      rule: 'Succeed = Tener éxito | Happen = Suceder.',
      hint: 'Viene de la misma familia que "success" (éxito).'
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
    },
    {
      prompt: '🔊 Escucha la frase: **"Can you repeat that slowly, please?"** ¿Qué está pidiendo la persona?',
      audioTextEn: 'Can you repeat that slowly, please?',
      correct: '¿Puedes repetir eso despacio, por favor?',
      why: 'Correcto: "repeat" = repetir, "slowly" = despacio/lentamente.',
      wrongs: [
        { text: '¿Puedes escribir eso rápido?', trap: 'ANTONIMO_TRAMPA', why: '"slowly" significa despacio, lo opuesto a rápido ("quickly").' },
        { text: '¿Puedes leer en voz alta?', trap: 'SIGNIFICADO_DISTINTO', why: '"repeat" significa repetir, no leer.' },
        { text: '¿Puedo salir del aula?', trap: 'SIGNIFICADO_DISTINTO', why: 'Se pide repetir una frase más despacio.' }
      ],
      rule: 'Frases de supervivencia en aula: repeat (repetir), slowly (despacio), understand (entender).',
      hint: 'Escucha "repeat" y "slowly".'
    },
    {
      prompt: '🔊 Escucha la frase: **"My favorite subject at school is science."** ¿Qué significa **"subject"** aquí?',
      audioTextEn: 'My favorite subject at school is science.',
      correct: 'Materia / Asignatura',
      why: 'Correcto: en contexto escolar, "subject" significa materia o asignatura.',
      wrongs: [
        { text: 'Director del colegio', trap: 'SIGNIFICADO_DISTINTO', why: 'Director es "principal".' },
        { text: 'Mochila escolar', trap: 'SIGNIFICADO_DISTINTO', why: 'Mochila es "backpack".' },
        { text: 'Horario de clases', trap: 'SIGNIFICADO_DISTINTO', why: 'Horario es "schedule".' }
      ],
      rule: 'Vocabulario escolar: subject (materia), homework (tarea), schedule (horario), notebook (cuaderno).',
      hint: 'Science (ciencias) es un ejemplo de...'
    },
    {
      prompt: '🔊 Escucha: **"I usually have breakfast at seven o\'clock."** ¿Qué comida menciona?',
      audioTextEn: "I usually have breakfast at seven o'clock.",
      correct: 'El desayuno',
      why: 'Correcto: "breakfast" = desayuno (lunch = almuerzo, dinner = cena).',
      wrongs: [
        { text: 'El almuerzo', trap: 'VOCAB_CONFUNDIDO', why: 'Almuerzo es "lunch".' },
        { text: 'La cena', trap: 'VOCAB_CONFUNDIDO', why: 'Cena es "dinner".' },
        { text: 'El recreo', trap: 'VOCAB_CONFUNDIDO', why: 'Recreo es "recess / break".' }
      ],
      rule: 'Comidas del día: breakfast (desayuno), lunch (almuerzo), dinner (cena).',
      hint: 'Se toma a las 7 en punto de la mañana.'
    }
  ],
  ENG_A1_ARTICLES_PLURALS: [
    {
      prompt: 'Elige el artículo correcto: **"I ate _____ apple and bought _____ book."**',
      audioTextEn: 'I ate an apple and bought a book.',
      correct: 'an / a',
      why: 'Correcto: "an" va antes de sonido vocal (apple) y "a" antes de sonido consonante (book).',
      wrongs: [
        { text: 'a / an', trap: 'ARTICULO_INVERTIDO', why: 'Apple empieza con sonido vocal y book con consonante.' },
        { text: 'a / a', trap: 'VOCAL_SIN_AN', why: 'Delante de "apple" se usa "an" para evitar chocar vocales.' },
        { text: 'an / an', trap: 'CONSONANTE_CON_AN', why: 'Delante de "book" va "a".' }
      ],
      rule: 'a + sonido consonante · an + sonido vocal (an apple, an hour).',
      hint: 'Escucha el primer sonido de "apple" y de "book".'
    },
    {
      prompt: 'Elige el artículo correcto para esta palabra trampa: **"We waited for _____ hour."**',
      audioTextEn: 'We waited for an hour.',
      correct: 'an',
      why: 'Correcto: la "h" de "hour" es muda, así que empieza con sonido vocal (/au/) y lleva "an".',
      wrongs: [
        { text: 'a', trap: 'LETRA_VS_SONIDO', why: 'Aunque empieza con "h" escrita, el sonido inicial es vocal.' },
        { text: 'the an', trap: 'DOBLE_ARTICULO', why: 'No se combinan dos artículos.' },
        { text: 'many', trap: 'CUANTIFICADOR_PLURAL', why: '"hour" está en singular.' }
      ],
      rule: 'Fíjate en el SONIDO inicial, no en la letra escrita: an hour, a university.',
      hint: '¿Suena la "h" en "hour"?'
    },
    {
      prompt: 'Elige el artículo correcto: **"She studies at _____ university in La Paz."**',
      audioTextEn: 'She studies at a university in La Paz.',
      correct: 'a',
      why: 'Correcto: "university" empieza con sonido consonante (/yu/), por eso usa "a" y no "an".',
      wrongs: [
        { text: 'an', trap: 'LETRA_VS_SONIDO', why: 'La "u" de university suena /yu/ (consonante), no como vocal pura.' },
        { text: 'some', trap: 'INCONTABLE_PLURAL', why: '"university" es singular contable.' },
        { text: 'these', trap: 'PLURAL_SINGULAR', why: '"these" solo se usa con plurales.' }
      ],
      rule: 'Sonido /yu/ (university, uniform) cuenta como consonante → "a university".',
      hint: 'Pronuncia "university": ¿empieza con sonido /u/ o /yu/?'
    },
    {
      prompt: 'Elige el plural correcto de **city**: **"Bolivia has many beautiful _____."**',
      audioTextEn: 'Bolivia has many beautiful cities.',
      correct: 'cities',
      why: 'Correcto: cuando un sustantivo termina en consonante + "y", cambia la "y" por "-ies".',
      wrongs: [
        { text: 'citys', trap: 'PLURAL_Y_IES', why: 'No se agrega solo "-s" después de consonante + "y".' },
        { text: 'cityes', trap: 'ORTOGRAFIA_IES', why: 'Debe cambiarse la "y" por "i" antes de "-es".' },
        { text: 'city', trap: 'FALTA_PLURAL', why: '"many" exige sustantivo en plural.' }
      ],
      rule: 'Consonante + y → -ies (city → cities, baby → babies).',
      hint: '"City" termina en consonante (t) + "y".'
    },
    {
      prompt: 'Elige el plural irregular correcto: **"Three _____ are playing in the park."**',
      audioTextEn: 'Three children are playing in the park.',
      correct: 'children',
      why: 'Correcto: el plural de "child" es irregular: "children" (sin "-s" al final).',
      wrongs: [
        { text: 'childs', trap: 'PLURAL_REGULAR_EN_IRREGULAR', why: '"child" es irregular; no existe "childs".' },
        { text: 'childrens', trap: 'DOBLE_PLURAL', why: '"children" ya es plural; nunca lleva "-s".' },
        { text: 'child', trap: 'SINGULAR_CON_TRES', why: '"Three" requiere plural.' }
      ],
      rule: 'Plurales irregulares clave: child → children · man → men · woman → women · person → people.',
      hint: '¿Cómo se dice "niños" en inglés sin usar "-s"?'
    }
  ],
  ENG_A1_PRESENT_CONTINUOUS: [
    {
      prompt: 'Completa para hablar de **AHORA MISMO**: **"Listen! She _____ playing the guitar right now."**',
      audioTextEn: 'Listen! She is playing the guitar right now.',
      correct: 'is',
      why: 'Correcto: Present Continuous usa am/is/are + verbo-ing. Con "She" va "is".',
      wrongs: [
        { text: 'are', trap: 'CONCORDANCIA_TO_BE', why: '"are" es para you/we/they.' },
        { text: 'does', trap: 'AUXILIAR_EQUIVOCADO', why: '"does" es para Present Simple, no para verbo con -ing.' },
        { text: 'am', trap: 'CONCORDANCIA_TO_BE', why: '"am" solo se usa con "I".' }
      ],
      rule: 'Right now / now → subject + am/is/are + verb-ING.',
      hint: '¿Qué forma de To Be acompaña a "She"?'
    },
    {
      prompt: 'Completa la oración en vivo: **"I _____ studying English at the moment."**',
      audioTextEn: 'I am studying English at the moment.',
      correct: 'am',
      why: 'Correcto: con "I" siempre va "am" antes del verbo con "-ing".',
      wrongs: [
        { text: 'is', trap: 'CONCORDANCIA_TO_BE', why: '"is" se usa con he/she/it.' },
        { text: 'do', trap: 'AUXILIAR_PRESENT_SIMPLE', why: 'En Present Continuous se usa To Be, no "do".' },
        { text: 'are', trap: 'CONCORDANCIA_TO_BE', why: '"are" no acompaña a "I".' }
      ],
      rule: 'Nunca omitas am/is/are en Present Continuous (nunca digas "I studying").',
      hint: '¿Qué forma de To Be va con "I"?'
    },
    {
      prompt: 'Elige la forma correcta con **-ing**: **"They are _____ dinner together."**',
      audioTextEn: 'They are making dinner together.',
      correct: 'making',
      why: 'Correcto: los verbos terminados en "-e" silenciosa (make) pierden la "e" antes de "-ing" (making).',
      wrongs: [
        { text: 'makeing', trap: 'CONSERVA_E_MUDA', why: 'Se debe quitar la "e" final antes de agregar "-ing".' },
        { text: 'make', trap: 'FALTA_ING', why: 'Después de "are" en Present Continuous el verbo lleva "-ing".' },
        { text: 'makes', trap: 'TERCERA_PERSONA', why: 'No se usa "-s" después de "are".' }
      ],
      rule: 'Verbo terminado en -e muda → quita la "e" + ing (make → making, write → writing).',
      hint: '¿Qué pasa con la "e" final de "make" al agregar "-ing"?'
    },
    {
      prompt: 'Completa la pregunta en vivo: **"_____ you watching the soccer match?"**',
      audioTextEn: 'Are you watching the soccer match?',
      correct: 'Are',
      why: 'Correcto: en preguntas de Present Continuous el verbo To Be ("Are") pasa adelante de "you".',
      wrongs: [
        { text: 'Do', trap: 'AUXILIAR_PRESENT_SIMPLE', why: '"Do" no se usa cuando el verbo termina en "-ing".' },
        { text: 'Is', trap: 'CONCORDANCIA_TO_BE', why: 'Con "you" se usa "Are", no "Is".' },
        { text: 'Did', trap: 'AUXILIAR_PASADO', why: '"Did" no acompaña a verbos con "-ing".' }
      ],
      rule: 'Pregunta Present Continuous: Am / Is / Are + sujeto + verbo-ing?',
      hint: 'El verbo termina en "-ing" y el sujeto es "you".'
    },
    {
      prompt: 'Completa la negación: **"He _____ sleeping; he is reading a book."**',
      audioTextEn: 'He is not sleeping; he is reading a book.',
      correct: 'is not',
      why: 'Correcto: para negar en Present Continuous solo agregamos "not" después de am/is/are.',
      wrongs: [
        { text: 'does not', trap: 'AUXILIAR_PRESENT_SIMPLE', why: 'No se usa "does not" con verbos en "-ing".' },
        { text: 'not is', trap: 'ORDEN_NEGACION', why: '"not" siempre va después de "is", nunca antes.' },
        { text: 'are not', trap: 'CONCORDANCIA_TO_BE', why: 'Con "He" se usa "is not", no "are not".' }
      ],
      rule: 'Negación Present Continuous: am/is/are + not + verbo-ing.',
      hint: '¿Cómo se niega con "He" y To Be?'
    }
  ],
  ENG_A1_THERE_IS_ARE: [
    {
      prompt: 'Completa: **"_____ three notebooks on the desk."**',
      audioTextEn: 'There are three notebooks on the desk.',
      correct: 'There are',
      why: 'Correcto: "three notebooks" es plural, por lo tanto usamos "There are".',
      wrongs: [
        { text: 'There is', trap: 'SINGULAR_PLURAL', why: '"There is" solo se usa para singular o incontables.' },
        { text: 'Have', trap: 'CALCO_ESPANOL', why: 'No se traduce literal "hay" como "have".' },
        { text: 'Are there', trap: 'ORDEN_PREGUNTA', why: 'Es una oración afirmativa, no una pregunta.' }
      ],
      rule: 'There is + singular/incontable · There are + plural.',
      hint: '"Three notebooks" es plural.'
    },
    {
      prompt: 'Completa con un sustantivo incontable: **"_____ some cold water in the bottle."**',
      audioTextEn: 'There is some cold water in the bottle.',
      correct: 'There is',
      why: 'Correcto: "water" es incontable, por eso siempre va en singular con "There is".',
      wrongs: [
        { text: 'There are', trap: 'INCONTABLE_COMO_PLURAL', why: 'Los líquidos/incontables (water, milk) no usan "There are".' },
        { text: 'It have', trap: 'CALCO_ESPANOL', why: 'Para decir "hay" nunca uses "have".' },
        { text: 'There be', trap: 'FORMA_BASE', why: 'Falta conjugar To Be (is).' }
      ],
      rule: 'Incontables (water, milk, sugar, money) siempre usan "There is".',
      hint: '¿El agua ("water") se puede contar por unidades?'
    },
    {
      prompt: 'Elige la palabra correcta para preguntar cantidad: **"How _____ apples do you want?"**',
      audioTextEn: 'How many apples do you want?',
      correct: 'many',
      why: 'Correcto: "apples" es contable en plural, así que usamos "How many".',
      wrongs: [
        { text: 'much', trap: 'MUCH_VS_MANY', why: '"How much" es solo para incontables (water, time, money).' },
        { text: 'is', trap: 'FALTA_CUANTIFICADOR', why: 'Se necesita "many" para preguntar "¿cuántas?".' },
        { text: 'a', trap: 'ARTICULO_EN_PLURAL', why: '"a" no va con plurales.' }
      ],
      rule: 'How many + plural contable · How much + incontable.',
      hint: '¿Las manzanas ("apples") se cuentan?'
    },
    {
      prompt: 'Elige la opción correcta para preguntar por **agua** (incontable): **"How _____ water do you drink?"**',
      audioTextEn: 'How much water do you drink?',
      correct: 'much',
      why: 'Correcto: "water" es incontable, por lo que preguntamos con "How much".',
      wrongs: [
        { text: 'many', trap: 'MUCH_VS_MANY', why: '"How many" es solo para cosas contables en plural.' },
        { text: 'are', trap: 'VERBO_ERRONEO', why: 'Falta el cuantificador "much".' },
        { text: 'some', trap: 'SOME_EN_HOW', why: 'Para preguntar "¿cuánto?" se usa "How much".' }
      ],
      rule: 'How much + incontable (water, sugar, time, money).',
      hint: '"Water" es incontable.'
    },
    {
      prompt: 'Completa la pregunta de existencia: **"_____ any students in the library?"**',
      audioTextEn: 'Are there any students in the library?',
      correct: 'Are there',
      why: 'Correcto: en preguntas plurales invertimos el orden: "Are there...?".',
      wrongs: [
        { text: 'There are', trap: 'ORDEN_AFIRMATIVO', why: 'Al ser pregunta, "Are" debe ir antes de "there".' },
        { text: 'Is there', trap: 'SINGULAR_PLURAL', why: '"students" está en plural.' },
        { text: 'Have there', trap: 'CALCO_ESPANOL', why: 'Nunca uses "have" para "hay".' }
      ],
      rule: 'Pregunta de existencia: Is there...? (singular) / Are there...? (plural).',
      hint: 'Es pregunta y "students" está en plural.'
    }
  ],
  ENG_A1_WH_QUESTIONS: [
    {
      prompt: 'Elige la palabra correcta para preguntar por el **lugar**: **"_____ is your school?"**',
      audioTextEn: 'Where is your school?',
      correct: 'Where',
      why: 'Correcto: "Where" significa "¿Dónde?" (lugar).',
      wrongs: [
        { text: 'When', trap: 'WH_CONFUNDIDO', why: '"When" pregunta por tiempo (¿cuándo?).' },
        { text: 'Who', trap: 'WH_CONFUNDIDO', why: '"Who" pregunta por personas (¿quién?).' },
        { text: 'Why', trap: 'WH_CONFUNDIDO', why: '"Why" pregunta por razones (¿por qué?).' }
      ],
      rule: 'Who (persona) · What (cosa) · Where (lugar) · When (tiempo) · Why (razón).',
      hint: 'Estás preguntando por un lugar.'
    },
    {
      prompt: 'Elige la palabra para preguntar por **tiempo / fecha**: **"_____ is your birthday?"**',
      audioTextEn: 'When is your birthday?',
      correct: 'When',
      why: 'Correcto: "When" significa "¿Cuándo?" (tiempo o fecha).',
      wrongs: [
        { text: 'Where', trap: 'WH_CONFUNDIDO', why: '"Where" significa "¿Dónde?" (lugar).' },
        { text: 'Who', trap: 'WH_CONFUNDIDO', why: '"Who" significa "¿Quién?" (persona).' },
        { text: 'Which', trap: 'WH_CONFUNDIDO', why: '"Which" significa "¿Cuál?" entre opciones.' }
      ],
      rule: 'When = ¿Cuándo? · Where = ¿Dónde?',
      hint: 'Un cumpleaños es una fecha en el tiempo.'
    },
    {
      prompt: 'Elige la palabra para preguntar por una **persona**: **"_____ is your English teacher?"**',
      audioTextEn: 'Who is your English teacher?',
      correct: 'Who',
      why: 'Correcto: "Who" se usa para preguntar "¿Quién?" (persona).',
      wrongs: [
        { text: 'What', trap: 'WH_CONFUNDIDO', why: '"What" pregunta por cosas o definiciones.' },
        { text: 'Where', trap: 'WH_CONFUNDIDO', why: '"Where" pregunta por lugares.' },
        { text: 'Why', trap: 'WH_CONFUNDIDO', why: '"Why" pregunta por motivos.' }
      ],
      rule: 'Who = ¿Quién? (personas).',
      hint: 'Tu profesor de inglés es una persona.'
    },
    {
      prompt: 'Completa con el posesivo correcto para **él (Carlos)**: **"Carlos is washing _____ bicycle."**',
      audioTextEn: 'Carlos is washing his bicycle.',
      correct: 'his',
      why: 'Correcto: en inglés el posesivo concuerda con el dueño; como Carlos es hombre, es "his".',
      wrongs: [
        { text: 'her', trap: 'HIS_VS_HER', why: '"her" es para dueña mujer (ella).' },
        { text: 'your', trap: 'POSESIVO_ERRONEO', why: '"your" significa "tu / su (de ti)".' },
        { text: 'he', trap: 'PRONOMBRE_POR_POSESIVO', why: '"he" es pronombre (él), no posesivo.' }
      ],
      rule: 'my (mi) · your (tu) · his (su de él) · her (su de ella) · our (nuestro) · their (su de ellos).',
      hint: 'El dueño es Carlos (él).'
    },
    {
      prompt: 'Completa con el posesivo correcto para **ella (Ana)**: **"Ana forgot _____ notebook at home."**',
      audioTextEn: 'Ana forgot her notebook at home.',
      correct: 'her',
      why: 'Correcto: la dueña es Ana (mujer), por lo que usamos "her".',
      wrongs: [
        { text: 'his', trap: 'HIS_VS_HER', why: '"his" se usa solo cuando el dueño es hombre.' },
        { text: 'she', trap: 'PRONOMBRE_POR_POSESIVO', why: '"she" es pronombre (ella), no posesivo.' },
        { text: 'their', trap: 'SINGULAR_PLURAL', why: '"their" es para varios dueños (ellos).' }
      ],
      rule: 'his = su (de él) · her = su (de ella).',
      hint: 'La dueña es Ana (ella).'
    }
  ],
  ENG_A2_FUTURE_WILL_GOING_TO: [
    {
      prompt: 'Elige la mejor opción para un **plan ya decidido**: **"Tomorrow I _____ visit my grandma."**',
      audioTextEn: 'Tomorrow I am going to visit my grandma.',
      correct: 'am going to',
      why: 'Correcto: "be going to" expresa planes decididos de antemano.',
      wrongs: [
        { text: 'going to', trap: 'SIN_TO_BE', why: 'Nunca omitas el verbo To Be (am/is/are) antes de "going to".' },
        { text: 'will to', trap: 'MODAL_CON_TO', why: 'Después de "will" jamás va "to".' },
        { text: 'am go', trap: 'FORMA_INCORRECTA', why: 'Falta "going to".' }
      ],
      rule: 'Plan decidido → am/is/are going to + verbo · Promesa → will + verbo base.',
      hint: 'Recuerda incluir "am" antes de "going to".'
    },
    {
      prompt: 'Elige la mejor opción para una **promesa o decisión espontánea**: **"Don\'t worry, I _____ help you with your homework!"**',
      audioTextEn: 'Do not worry, I will help you with your homework!',
      correct: 'will',
      why: 'Correcto: "will" se usa para ofrecimientos, promesas y decisiones tomadas en el momento.',
      wrongs: [
        { text: 'will to', trap: 'MODAL_CON_TO', why: 'Después de "will" nunca va "to".' },
        { text: 'am will', trap: 'DOBLE_AUXILIAR', why: 'Nunca combines "am" con "will".' },
        { text: 'going', trap: 'SIN_TO_BE_NI_TO', why: 'Falta To Be y "to".' }
      ],
      rule: 'Promesas / decisiones al instante → will + verbo base.',
      hint: 'Es una promesa hecha en este momento.'
    },
    {
      prompt: 'Completa la negación con **will**: **"She _____ forget your birthday."**',
      audioTextEn: 'She will not forget your birthday.',
      correct: 'won\'t',
      why: 'Correcto: la forma negativa contraída de "will not" es "won\'t" (seguida de verbo base).',
      wrongs: [
        { text: 'willn\'t', trap: 'CONTRACCION_INEXISTENTE', why: 'No existe "willn\'t"; la contracción es "won\'t".' },
        { text: 'doesn\'t will', trap: 'DOBLE_AUXILIAR', why: 'No se usa "doesn\'t" con "will".' },
        { text: 'not will', trap: 'ORDEN_NEGACION', why: '"not" va después de "will", nunca antes.' }
      ],
      rule: 'will + not = won\'t + verbo base.',
      hint: '¿Cómo se contrae "will not"?'
    },
    {
      prompt: 'Completa con **going to** para **ellos**: **"They _____ play soccer this Saturday."**',
      audioTextEn: 'They are going to play soccer this Saturday.',
      correct: 'are going to',
      why: 'Correcto: con "They" usamos "are" + "going to" + verbo base.',
      wrongs: [
        { text: 'is going to', trap: 'CONCORDANCIA_TO_BE', why: 'Con "They" se usa "are", no "is".' },
        { text: 'going to', trap: 'SIN_TO_BE', why: 'Nunca olvides el verbo To Be antes de "going to".' },
        { text: 'are go to', trap: 'FALTA_ING', why: 'La estructura fija es "going to", no "go to".' }
      ],
      rule: 'They are going to + verbo base.',
      hint: '¿Qué forma de To Be acompaña a "They"?'
    },
    {
      prompt: 'Completa la pregunta sobre planes futuros: **"What _____ you going to do tonight?"**',
      audioTextEn: 'What are you going to do tonight?',
      correct: 'are',
      why: 'Correcto: en preguntas con "going to", el verbo To Be ("are") va antes del sujeto ("you").',
      wrongs: [
        { text: 'do', trap: 'AUXILIAR_PRESENT_SIMPLE', why: 'Con "going to" no se usa "do", se usa To Be.' },
        { text: 'will', trap: 'MEZCLA_WILL_GOING_TO', why: 'No se mezcla "will" con "going to".' },
        { text: 'is', trap: 'CONCORDANCIA_TO_BE', why: 'Con "you" se usa "are".' }
      ],
      rule: 'Wh- + am/is/are + sujeto + going to + verbo?',
      hint: 'Ya está "going to" en la frase; ¿qué To Be falta para "you"?'
    }
  ],
  ENG_B1_COMPARATIVES_SUPERLATIVES: [
    {
      prompt: 'Completa el comparativo correctamente: **"La Paz is _____ than Santa Cruz."**',
      audioTextEn: 'La Paz is colder than Santa Cruz.',
      correct: 'colder',
      why: 'Correcto: "cold" es un adjetivo corto (1 sílaba), así que agrega "-er" (colder than).',
      wrongs: [
        { text: 'more cold', trap: 'MORE_EN_CORTO', why: 'Con adjetivos cortos no se usa "more".' },
        { text: 'more colder', trap: 'DOBLE_COMPARATIVO', why: 'Jamás combines "more" y "-er" juntos.' },
        { text: 'coldest', trap: 'SUPERLATIVO_ERRONEO', why: '"coldest" es superlativo (el más frío), no comparativo entre dos.' }
      ],
      rule: 'Corto: -er than / the -est · Largo: more ... than / the most ...',
      hint: '¿"Cold" tiene 1 sola sílaba?'
    },
    {
      prompt: 'Completa con adjetivo largo: **"This book is _____ than the movie."**',
      audioTextEn: 'This book is more interesting than the movie.',
      correct: 'more interesting',
      why: 'Correcto: "interesting" es un adjetivo largo (3+ sílabas), por eso usa "more ... than".',
      wrongs: [
        { text: 'interestinger', trap: 'ER_EN_LARGO', why: 'Los adjetivos largos nunca agregan "-er".' },
        { text: 'most interesting', trap: 'SUPERLATIVO_SIN_THE', why: 'Con "than" comparas dos cosas, no usas superlativo.' },
        { text: 'more interestinger', trap: 'DOBLE_COMPARATIVO', why: 'Jamás combines "more" con "-er".' }
      ],
      rule: 'Adjetivos largos (interesting, expensive, beautiful) usan "more ... than".',
      hint: '"Interesting" es un adjetivo largo.'
    },
    {
      prompt: 'Elige el **superlativo** correcto: **"Mount Sajama is _____ mountain in Bolivia."**',
      audioTextEn: 'Mount Sajama is the highest mountain in Bolivia.',
      correct: 'the highest',
      why: 'Correcto: para el superlativo de un adjetivo corto ("high") usamos "the + -est".',
      wrongs: [
        { text: 'higher', trap: 'COMPARATIVO_POR_SUPERLATIVO', why: '"higher" compara dos cosas; aquí es el #1 de todo el país.' },
        { text: 'the most high', trap: 'MOST_EN_CORTO', why: 'Con adjetivos cortos no se usa "most".' },
        { text: 'the most highest', trap: 'DOBLE_SUPERLATIVO', why: 'Nunca combines "most" con "-est".' }
      ],
      rule: 'Superlativo corto: the + adjetivo-est (the tallest, the highest).',
      hint: 'Es la montaña más alta de toda Bolivia (superlativo).'
    },
    {
      prompt: 'Elige el comparativo **irregular** de "good": **"Practice makes your English _____ than before."**',
      audioTextEn: 'Practice makes your English better than before.',
      correct: 'better',
      why: 'Correcto: "good" es irregular: good → better (comparativo) → best (superlativo).',
      wrongs: [
        { text: 'gooder', trap: 'IRREGULAR_COMO_REGULAR', why: 'No existe "gooder".' },
        { text: 'more better', trap: 'DOBLE_COMPARATIVO', why: 'Nunca digas "more better"; "better" ya es comparativo.' },
        { text: 'best', trap: 'SUPERLATIVO_CON_THAN', why: 'Con "than" se usa comparativo ("better"), no superlativo.' }
      ],
      rule: 'Irregulares clave: good → better → best | bad → worse → worst.',
      hint: '¿Cuál es el comparativo irregular de "good"?'
    },
    {
      prompt: 'Completa el superlativo irregular: **"Today is _____ day of the year!"**',
      audioTextEn: 'Today is the best day of the year!',
      correct: 'the best',
      why: 'Correcto: el superlativo de "good" es "the best" (el mejor).',
      wrongs: [
        { text: 'the goodest', trap: 'IRREGULAR_COMO_REGULAR', why: 'No existe "goodest".' },
        { text: 'the most best', trap: 'DOBLE_SUPERLATIVO', why: 'Jamás combines "most" con "best".' },
        { text: 'better', trap: 'COMPARATIVO_POR_SUPERLATIVO', why: '"better" compara dos días; aquí hablas de todo el año.' }
      ],
      rule: 'Superlativo de good = the best.',
      hint: 'Es el mejor día de todo el año.'
    }
  ],
  ENG_A1_HAVE_FREQUENCY: [
    {
      prompt: 'Completa la oración de posesión: **"My brother _____ a blue bicycle."**',
      audioTextEn: 'My brother has a blue bicycle.',
      correct: 'has',
      why: 'Correcto: "My brother" equivale a "He" (tercera persona singular), por eso se usa "has".',
      wrongs: [
        { text: 'have', trap: 'CONCORDANCIA_3RA', why: '"have" se usa con I, you, we, they.' },
        { text: 'is', trap: 'TO_BE_POSESION', why: '"is" indica ser o estar, no posesión.' },
        { text: 'haves', trap: 'FORMA_INEXISTENTE', why: '"have" en tercera persona es irregular: "has".' }
      ],
      rule: 'I / You / We / They have · He / She / It has.',
      hint: '"My brother" equivale a "He".'
    },
    {
      prompt: 'Elige el orden correcto del adverbio de frecuencia: **"She _____ early for school."**',
      audioTextEn: 'She always arrives early for school.',
      correct: 'always arrives',
      why: 'Correcto: los adverbios de frecuencia (always, usually, sometimes, never) van ANTES del verbo principal.',
      wrongs: [
        { text: 'arrives always', trap: 'ORDEN_ESPANOL', why: 'En inglés el adverbio va antes del verbo principal, no después.' },
        { text: 'always arrive', trap: 'FALTA_S_3RA', why: 'Con "She" el verbo en Present Simple lleva "-s".' },
        { text: 'is always arrive', trap: 'DOBLE_VERBO', why: 'No se mezcla "is" con un verbo en forma base.' }
      ],
      rule: 'Adverbio de frecuencia ANTES del verbo principal (She always arrives), DESPUÉS de To Be (She is always happy).',
      hint: '¿Va antes o después del verbo "arrives"?'
    }
  ],
  ENG_A1_CAN_AND_TIME: [
    {
      prompt: 'Elige la forma correcta de habilidad: **"My sister _____ very fast."**',
      audioTextEn: 'My sister can swim very fast.',
      correct: 'can swim',
      why: 'Correcto: después de "can" el verbo SIEMPRE va en forma base sin "to" y sin "-s".',
      wrongs: [
        { text: 'can to swim', trap: 'MODAL_CON_TO', why: 'Después de "can" nunca se escribe "to".' },
        { text: 'can swims', trap: 'DOBLE_MARCA_3RA', why: 'Los modales como "can" nunca llevan "-s" en el verbo.' },
        { text: 'cans swim', trap: 'CONJUGACION_MODAL', why: '"can" no cambia ni agrega "-s" con She/He.' }
      ],
      rule: 'can / can\'t + verbo base (sin "to" y sin "-s").',
      hint: '"Can" es un verbo modal: no acepta "to" ni "-s".'
    },
    {
      prompt: '¿Cómo se lee la hora **3:30** en inglés tradicional?',
      audioTextEn: 'It is half past three.',
      correct: 'It is half past three.',
      why: 'Correcto: "half past three" significa literalmente "media hora pasada las tres" (3:30).',
      wrongs: [
        { text: 'It is three and half.', trap: 'CALCO_ESPANOL', why: 'No se traduce literal "tres y media" como "three and half".' },
        { text: 'It is quarter past three.', trap: 'CUARTO_HORA', why: '"quarter past three" es 3:15, no 3:30.' },
        { text: 'It is half to three.', trap: 'PAST_VS_TO', why: 'Para media hora siempre se usa "half past".' }
      ],
      rule: 'o\'clock (:00) · quarter past (:15) · half past (:30) · quarter to (:45).',
      hint: '30 minutos es "half" (la mitad de una hora).'
    }
  ],
  ENG_A2_WAS_WERE_REGULAR_PAST: [
    {
      prompt: 'Completa en pasado del verbo To Be: **"Yesterday, my friends _____ at the park."**',
      audioTextEn: 'Yesterday, my friends were at the park.',
      correct: 'were',
      why: 'Correcto: "my friends" equivale a "they" (plural), así que en pasado usa "were".',
      wrongs: [
        { text: 'was', trap: 'SINGULAR_PLURAL', why: '"was" es para singular (I, he, she, it).' },
        { text: 'are', trap: 'TIEMPO_PRESENTE', why: '"Yesterday" indica pasado, no presente.' },
        { text: 'did be', trap: 'AUXILIAR_INCORRECTO', why: 'To Be nunca usa "did" para formar el pasado.' }
      ],
      rule: 'I / He / She / It was · You / We / They were.',
      hint: '"My friends" es plural (They).'
    },
    {
      prompt: 'Completa con el pasado regular correcto: **"Last night I _____ for the math test."**',
      audioTextEn: 'Last night I studied for the math test.',
      correct: 'studied',
      why: 'Correcto: "study" termina en consonante + "y", por eso cambia la "y" por "-ied" (studied).',
      wrongs: [
        { text: 'studyed', trap: 'REGLA_Y_IED', why: 'Cuando termina en consonante + y, se cambia la "y" por "i" antes de "-ed".' },
        { text: 'study', trap: 'TIEMPO_PRESENTE', why: '"Last night" indica pasado.' },
        { text: 'was study', trap: 'DOBLE_VERBO', why: 'No se usa "was" antes de un verbo en forma base.' }
      ],
      rule: 'Verbos regulares en pasado: +ed (worked) | consonante+y → -ied (studied).',
      hint: '"Study" termina en consonante + "y".'
    }
  ],
  ENG_B1_PRESENT_PERFECT: [
    {
      prompt: 'Completa en Present Perfect: **"She has _____ to La Paz three times."**',
      audioTextEn: 'She has been to La Paz three times.',
      correct: 'been',
      why: 'Correcto: el Present Perfect se forma con have/has + participio pasado ("been" es el participio de "be").',
      wrongs: [
        { text: 'was', trap: 'PASADO_SIMPLE_POR_PARTICIPIO', why: '"was" es Past Simple, no participio pasado.' },
        { text: 'be', trap: 'FORMA_BASE', why: 'Después de "has" en Present Perfect va el participio, no la forma base.' },
        { text: 'is', trap: 'PRESENTE_SIMPLE', why: 'No se combina "has" con "is".' }
      ],
      rule: 'Present Perfect: have / has + Past Participle (been, eaten, seen, worked).',
      hint: '¿Cuál es el participio pasado de "be"?'
    },
    {
      prompt: 'Elige entre **for** y **since**: **"We have lived here _____ 2020."**',
      audioTextEn: 'We have lived here since 2020.',
      correct: 'since',
      why: 'Correcto: "since" indica el punto exacto de inicio (2020), mientras que "for" indica duración (4 years).',
      wrongs: [
        { text: 'for', trap: 'FOR_VS_SINCE', why: '"for" se usa para duración (for 5 years), no para un año específico de inicio.' },
        { text: 'from', trap: 'CALCO_ESPANOL', why: 'En Present Perfect no se traduce "desde" como "from".' },
        { text: 'ago', trap: 'AGO_CON_PERFECT', why: '"ago" se usa al final de oraciones en Past Simple, no en Present Perfect.' }
      ],
      rule: 'since + punto de inicio (since 2020, since Monday) · for + duración (for 3 years).',
      hint: '2020 es un punto de inicio exacto, no una duración.'
    }
  ],
  ENG_B1_CONDITIONALS: [
    {
      prompt: 'Completa el First Conditional (situación real futura): **"If it rains tomorrow, we _____ at home."**',
      audioTextEn: 'If it rains tomorrow, we will stay at home.',
      correct: 'will stay',
      why: 'Correcto: en First Conditional la cláusula con "If" va en Present Simple y el resultado usa "will + verbo".',
      wrongs: [
        { text: 'stay will', trap: 'ORDEN_VERBO', why: '"will" siempre va antes del verbo principal.' },
        { text: 'will to stay', trap: 'MODAL_CON_TO', why: 'Después de "will" nunca va "to".' },
        { text: 'stayed', trap: 'TIEMPO_PASADO', why: '"stayed" es pasado; para un resultado futuro real se usa "will stay".' }
      ],
      rule: 'First Conditional: If + Present Simple, ... will + verbo base (¡nunca pongas "will" después de "If"!).',
      hint: 'La parte con "If" ya está en presente ("rains"); ¿qué va en el resultado?'
    },
    {
      prompt: 'Completa el Zero Conditional (verdad científica): **"If you heat ice, it _____."**',
      audioTextEn: 'If you heat ice, it melts.',
      correct: 'melts',
      why: 'Correcto: el Zero Conditional describe hechos que siempre ocurren usando Present Simple en ambas partes ("it" lleva "-s").',
      wrongs: [
        { text: 'melt', trap: 'FALTA_S_3RA', why: 'Con "it" en Present Simple el verbo lleva "-s".' },
        { text: 'melted', trap: 'TIEMPO_PASADO', why: 'Las leyes científicas siempre van en Present Simple.' },
        { text: 'melting', trap: 'GERUNDIO_SUELTO', why: 'Falta auxiliar y no corresponde al tiempo del Zero Conditional.' }
      ],
      rule: 'Zero Conditional (hechos siempre ciertos): If + Present Simple, Present Simple.',
      hint: 'Es un hecho científico con "it" en presente.'
    }
  ],
  ENG_B1P_PASSIVE_VOICE: [
    {
      prompt: 'Completa en **Voz Pasiva (Presente)**: **"Spanish _____ in Bolivia."**',
      audioTextEn: 'Spanish is spoken in Bolivia.',
      correct: 'is spoken',
      why: 'Correcto: Voz Pasiva en presente = am/is/are + participio pasado ("spoken").',
      wrongs: [
        { text: 'speaks', trap: 'VOZ_ACTIVA', why: 'El español no habla por sí solo; es hablado ("is spoken").' },
        { text: 'is speak', trap: 'FALTA_PARTICIPIO', why: 'Después de "is" en pasiva va el participio ("spoken"), no la forma base.' },
        { text: 'was speak', trap: 'TIEMPO_Y_FORMA', why: 'Es un hecho actual y requiere participio.' }
      ],
      rule: 'Passive Voice (Present): am / is / are + Past Participle.',
      hint: '¿El español habla o es hablado?'
    },
    {
      prompt: 'Completa en **Voz Pasiva (Pasado)**: **"Machu Picchu _____ by the Incas."**',
      audioTextEn: 'Machu Picchu was built by the Incas.',
      correct: 'was built',
      why: 'Correcto: en pasado singular usamos "was" + participio ("built").',
      wrongs: [
        { text: 'were built', trap: 'SINGULAR_PLURAL', why: 'Machu Picchu es singular → "was".' },
        { text: 'built', trap: 'VOZ_ACTIVA', why: 'Machu Picchu no construyó; fue construido.' },
        { text: 'was build', trap: 'FALTA_PARTICIPIO', why: 'El participio de "build" es "built".' }
      ],
      rule: 'Passive Voice (Past): was / were + Past Participle + (by ...).',
      hint: 'Pasado singular + participio de "build".'
    },
    {
      prompt: 'Completa la pasiva en plural: **"These computers _____ in Japan."**',
      audioTextEn: 'These computers are made in Japan.',
      correct: 'are made',
      why: 'Correcto: "These computers" es plural → "are" + participio ("made").',
      wrongs: [
        { text: 'is made', trap: 'SINGULAR_PLURAL', why: '"computers" está en plural.' },
        { text: 'are make', trap: 'FALTA_PARTICIPIO', why: 'El participio de "make" es "made".' },
        { text: 'made', trap: 'VOZ_ACTIVA', why: 'Las computadoras no fabrican; son fabricadas.' }
      ],
      rule: 'Plural en pasiva presente: are + Past Participle.',
      hint: '"These computers" es plural.'
    },
    {
      prompt: 'Completa en pasiva pasada (plural): **"The letters _____ yesterday."**',
      audioTextEn: 'The letters were sent yesterday.',
      correct: 'were sent',
      why: 'Correcto: "The letters" (plural) + "yesterday" (pasado) → "were" + participio ("sent").',
      wrongs: [
        { text: 'was sent', trap: 'SINGULAR_PLURAL', why: '"letters" es plural → "were".' },
        { text: 'were send', trap: 'FALTA_PARTICIPIO', why: 'El participio de "send" es "sent".' },
        { text: 'sent', trap: 'VOZ_ACTIVA', why: 'Las cartas fueron enviadas.' }
      ],
      rule: 'Plural en pasiva pasada: were + Past Participle.',
      hint: '"The letters" es plural y ocurrió ayer.'
    },
    {
      prompt: 'Elige la preposición correcta para indicar **quién realizó la acción** en voz pasiva: **"Don Quixote was written _____ Cervantes."**',
      audioTextEn: 'Don Quixote was written by Cervantes.',
      correct: 'by',
      why: 'Correcto: el agente que realiza la acción en voz pasiva se introduce con "by" (por).',
      wrongs: [
        { text: 'for', trap: 'CALCO_ESPANOL', why: 'En pasiva "por" se dice "by", no "for".' },
        { text: 'from', trap: 'PREPOSICION_ERRONEA', why: '"from" indica origen, no autor en voz pasiva.' },
        { text: 'with', trap: 'BY_VS_WITH', why: '"with" indica instrumento (written with a pen), no autor.' }
      ],
      rule: 'En voz pasiva: autor/agente = by · instrumento = with.',
      hint: 'Cervantes es el autor (agente).'
    }
  ],
  ENG_B1P_PHRASAL_VERBS: [
    {
      prompt: '🔊 Escucha: **"Never give up on your dreams!"** ¿Qué significa **give up**?',
      audioTextEn: 'Never give up on your dreams!',
      correct: 'Rendirse / darse por vencido',
      why: 'Correcto: "give up" significa rendirse o dejar de intentar algo.',
      wrongs: [
        { text: 'Regalar hacia arriba', trap: 'TRADUCCION_LITERAL', why: 'Los phrasal verbs no se traducen palabra por palabra.' },
        { text: 'Despertarse temprano', trap: 'CONFUSION_GET_UP', why: 'Levantarse es "get up".' },
        { text: 'Subir el volumen', trap: 'CONFUSION_TURN_UP', why: 'Subir volumen es "turn up".' }
      ],
      rule: 'give up = rendirse · get up = levantarse · wake up = despertarse.',
      hint: '¿Qué consejo te dan sobre tus sueños?'
    },
    {
      prompt: 'Completa con el phrasal verb para **buscar**: **"I am _____ my keys. Have you seen them?"**',
      audioTextEn: 'I am looking for my keys. Have you seen them?',
      correct: 'looking for',
      why: 'Correcto: "look for" significa buscar algo o a alguien.',
      wrongs: [
        { text: 'looking at', trap: 'PHRASAL_CONFUNDIDO', why: '"look at" significa mirar fijamente algo.' },
        { text: 'looking after', trap: 'PHRASAL_CONFUNDIDO', why: '"look after" significa cuidar a alguien.' },
        { text: 'looking up', trap: 'PHRASAL_CONFUNDIDO', why: '"look up" significa buscar un dato en un diccionario/lista.' }
      ],
      rule: 'look for = buscar · look after = cuidar · look at = mirar.',
      hint: 'Perdiste tus llaves y las estás buscando.'
    },
    {
      prompt: 'Completa con el phrasal verb para **encender**: **"Please _____ the light; it is dark in here."**',
      audioTextEn: 'Please turn on the light; it is dark in here.',
      correct: 'turn on',
      why: 'Correcto: "turn on" es encender un aparato o luz (lo opuesto es "turn off").',
      wrongs: [
        { text: 'turn off', trap: 'OPUESTO_CONFUNDIDO', why: '"turn off" es apagar.' },
        { text: 'put on', trap: 'PHRASAL_CONFUNDIDO', why: '"put on" es ponerse ropa o accesorios.' },
        { text: 'open', trap: 'CALCO_ESPANOL', why: 'Para luces o aparatos en inglés se usa "turn on", no "open".' }
      ],
      rule: 'turn on = encender · turn off = apagar · put on = ponerse ropa.',
      hint: 'Está oscuro, necesitas encender la luz.'
    },
    {
      prompt: '🔊 Escucha: **"My aunt looks after my little brother."** ¿Qué significa **look after**?',
      audioTextEn: 'My aunt looks after my little brother.',
      correct: 'Cuidar a',
      why: 'Correcto: "look after" significa cuidar o hacerse cargo de alguien.',
      wrongs: [
        { text: 'Mirar después', trap: 'TRADUCCION_LITERAL', why: 'No es traducción literal.' },
        { text: 'Buscar a', trap: 'PHRASAL_CONFUNDIDO', why: 'Buscar es "look for".' },
        { text: 'Parecerse a', trap: 'CONFUSION_LOOK_LIKE', why: 'Parecerse es "look like".' }
      ],
      rule: 'look after = cuidar a alguien.',
      hint: '¿Qué hace una tía con un hermano pequeño?'
    },
    {
      prompt: 'Elige el phrasal verb para **encontrar por casualidad**: **"I _____ an old friend at the market."**',
      audioTextEn: 'I ran into an old friend at the market.',
      correct: 'ran into',
      why: 'Correcto: "run into" (pasado: ran into) significa encontrarse por casualidad con alguien.',
      wrongs: [
        { text: 'ran away', trap: 'PHRASAL_CONFUNDIDO', why: '"run away" significa escapar/huir.' },
        { text: 'ran out', trap: 'PHRASAL_CONFUNDIDO', why: '"run out of" significa quedarse sin algo.' },
        { text: 'got over', trap: 'PHRASAL_CONFUNDIDO', why: '"get over" significa superar algo.' }
      ],
      rule: 'run into = encontrarse por casualidad · run out of = quedarse sin.',
      hint: 'Te encontraste de sorpresa con un viejo amigo.'
    }
  ],
  ENG_B1P_CONNECTORS: [
    {
      prompt: 'Elige el conector de **contraste** correcto: **"_____ it was raining, we went to the park."**',
      audioTextEn: 'Although it was raining, we went to the park.',
      correct: 'Although',
      why: 'Correcto: "Although" (aunque) va seguido de sujeto + verbo ("it was raining").',
      wrongs: [
        { text: 'Despite', trap: 'DESPITE_CON_ORACION', why: '"Despite" va seguido de sustantivo o -ing, no de sujeto + verbo.' },
        { text: 'Because', trap: 'CAUSA_POR_CONTRASTE', why: '"Because" expresa causa, no contraste.' },
        { text: 'However', trap: 'PUNTUACION_HOWEVER', why: '"However" (sin embargo) separa dos oraciones con punto o punto y coma.' }
      ],
      rule: 'Although + sujeto + verbo | Despite / In spite of + sustantivo / -ing.',
      hint: 'Después del espacio hay una oración completa ("it was raining").'
    },
    {
      prompt: 'Completa con el conector seguido de **sustantivo**: **"_____ the rain, we played soccer."**',
      audioTextEn: 'Despite the rain, we played soccer.',
      correct: 'Despite',
      why: 'Correcto: "Despite" (a pesar de) se usa directamente antes de un sustantivo ("the rain") o -ing.',
      wrongs: [
        { text: 'Although', trap: 'ALTHOUGH_CON_SUSTANTIVO', why: '"Although" necesita sujeto + verbo ("Although it rained").' },
        { text: 'Despite of', trap: 'DESPITE_CON_OF', why: '"Despite" JAMÁS lleva "of" (es "in spite of" o "despite" solo).' },
        { text: 'Because', trap: 'FALTA_OF', why: 'Con sustantivo sería "because of" y aquí es contraste.' }
      ],
      rule: 'Despite + sustantivo (¡nunca digas "despite of"!).',
      hint: '"The rain" es un sustantivo, no hay verbo.'
    },
    {
      prompt: 'Elige el conector de **causa**: **"She stayed home _____ she had a fever."**',
      audioTextEn: 'She stayed home because she had a fever.',
      correct: 'because',
      why: 'Correcto: "because" (porque) introduce la causa seguida de sujeto + verbo.',
      wrongs: [
        { text: 'because of', trap: 'BECAUSE_VS_BECAUSE_OF', why: '"because of" solo va antes de sustantivo, no de oración.' },
        { text: 'so', trap: 'CAUSA_VS_CONSECUENCIA', why: '"so" (así que) introduce la consecuencia, no la causa.' },
        { text: 'although', trap: 'CONTRASTE_ERRONEO', why: 'Tener fiebre es la causa de quedarse en casa.' }
      ],
      rule: 'because + sujeto + verbo (causa) · so + resultado (consecuencia).',
      hint: 'Tener fiebre es la razón por la que se quedó en casa.'
    },
    {
      prompt: 'Elige el conector de **consecuencia**: **"He studied hard, _____ he passed with 100%."**',
      audioTextEn: 'He studied hard, so he passed with 100%.',
      correct: 'so',
      why: 'Correcto: "so" (así que / por lo tanto) conecta la acción con su resultado.',
      wrongs: [
        { text: 'because', trap: 'CAUSA_VS_CONSECUENCIA', why: '"because" indicaría causa, invirtiendo la lógica.' },
        { text: 'although', trap: 'CONTRASTE_ERRONEO', why: 'Estudiar y aprobar no son ideas opuestas.' },
        { text: 'despite', trap: 'CONTRASTE_ERRONEO', why: '"Despite" es contraste y requiere sustantivo.' }
      ],
      rule: 'Causa, so + resultado.',
      hint: 'Aprobar con 100% es el resultado de estudiar.'
    },
    {
      prompt: 'Completa la transición formal entre dos ideas: **"The test was hard. _____, everybody passed."**',
      audioTextEn: 'The test was hard. However, everybody passed.',
      correct: 'However',
      why: 'Correcto: "However" (sin embargo) va al inicio de la segunda oración seguido de coma.',
      wrongs: [
        { text: 'Although', trap: 'ALTHOUGH_ENTRE_ORACIONES', why: '"Although" une dos cláusulas, no va aislado antes de una coma.' },
        { text: 'Despite', trap: 'DESPITE_CON_COMA', why: '"Despite" necesita un sustantivo justo después.' },
        { text: 'Therefore', trap: 'CONECTOR_CONSECUENCIA', why: '"Therefore" (por lo tanto) indica consecuencia, no contraste.' }
      ],
      rule: 'Oración 1. However, oración 2. (contraste) | Oración 1. Therefore, oración 2. (resultado).',
      hint: 'Está entre un punto y una coma, expresando contraste.'
    }
  ],
  ENG_B1P_RELATIVE_CLAUSES: [
    {
      prompt: 'Completa el pronombre relativo para **personas**: **"The teacher _____ lives in Sucre is very kind."**',
      audioTextEn: 'The teacher who lives in Sucre is very kind.',
      correct: 'who',
      why: 'Correcto: para personas usamos "who" (o "that"), nunca "which".',
      wrongs: [
        { text: 'which', trap: 'WHICH_PARA_PERSONAS', why: '"which" es solo para cosas o animales.' },
        { text: 'where', trap: 'WHERE_PARA_PERSONAS', why: '"where" es para lugares.' },
        { text: 'what', trap: 'CALCO_QUE', why: '"what" no se usa como pronombre relativo después de un sustantivo.' }
      ],
      rule: 'who (personas) · which (cosas) · where (lugares) · whose (posesión).',
      hint: '"The teacher" es una persona.'
    },
    {
      prompt: 'Completa el pronombre relativo para **cosas**: **"This is the book _____ I bought yesterday."**',
      audioTextEn: 'This is the book which I bought yesterday.',
      correct: 'which',
      why: 'Correcto: "the book" es una cosa, así que usamos "which" (o "that").',
      wrongs: [
        { text: 'who', trap: 'WHO_PARA_COSAS', why: '"who" es solo para personas.' },
        { text: 'where', trap: 'WHERE_POR_WHICH', why: 'Un libro es un objeto, no un lugar.' },
        { text: 'what', trap: 'CALCO_QUE', why: 'No se usa "what" después del sustantivo "book".' }
      ],
      rule: 'Cosas u objetos → which / that.',
      hint: '"The book" es un objeto.'
    },
    {
      prompt: 'Completa el relativo para **lugares**: **"That is the school _____ my mom studied."**',
      audioTextEn: 'That is the school where my mom studied.',
      correct: 'where',
      why: 'Correcto: "where" significa "donde" e indica el lugar en que ocurrió la acción.',
      wrongs: [
        { text: 'who', trap: 'WHO_PARA_LUGARES', why: '"who" es para personas.' },
        { text: 'which', trap: 'WHICH_SIN_PREPOSICION', why: 'Sin preposición ("in which"), para indicar "en donde" usamos "where".' },
        { text: 'when', trap: 'WHERE_VS_WHEN', why: '"when" es para tiempo, no lugar.' }
      ],
      rule: 'Lugares ("en donde...") → where.',
      hint: '"The school" es el lugar donde estudió.'
    },
    {
      prompt: 'Completa el relativo de **posesión**: **"I have a friend _____ sister is a doctor."**',
      audioTextEn: 'I have a friend whose sister is a doctor.',
      correct: 'whose',
      why: 'Correcto: "whose" significa "cuyo / cuya" e indica posesión.',
      wrongs: [
        { text: 'who', trap: 'FALTA_POSESION', why: '"who" no indica posesión ("cuya hermana").' },
        { text: 'who\'s', trap: 'WHO_IS_VS_WHOSE', why: '"who\'s" significa "who is", no posesión.' },
        { text: 'which', trap: 'WHICH_PARA_PERSONAS', why: '"which" es para cosas.' }
      ],
      rule: 'whose = cuyo / cuya (posesión) · who\'s = who is.',
      hint: 'Significa "cuya hermana es doctora".'
    },
    {
      prompt: 'Completa el relativo para **tiempo**: **"Summer is the season _____ we go on vacation."**',
      audioTextEn: 'Summer is the season when we go on vacation.',
      correct: 'when',
      why: 'Correcto: "the season" es un período de tiempo, por eso usamos "when".',
      wrongs: [
        { text: 'where', trap: 'WHERE_VS_WHEN', why: '"where" es para lugares, no épocas del año.' },
        { text: 'who', trap: 'WHO_PARA_TIEMPO', why: '"who" es para personas.' },
        { text: 'what', trap: 'CALCO_QUE', why: 'No se usa "what" después de "season".' }
      ],
      rule: 'Tiempo / fecha / estación → when.',
      hint: 'El verano es un momento del año.'
    }
  ],
  ENG_B2_SECOND_CONDITIONAL: [
    {
      prompt: 'Completa el **Second Conditional** (situación imaginaria): **"If I _____ a million dollars, I would travel the world."**',
      audioTextEn: 'If I had a million dollars, I would travel the world.',
      correct: 'had',
      why: 'Correcto: Second Conditional usa "If + Past Simple (had), ... would + verbo base".',
      wrongs: [
        { text: 'have', trap: 'FIRST_VS_SECOND', why: 'El resultado tiene "would travel" (hipotético), así que el "If" va en pasado.' },
        { text: 'would have', trap: 'WOULD_DESPUES_DE_IF', why: 'Jamás pongas "would" dentro de la cláusula con "If".' },
        { text: 'will have', trap: 'WILL_DESPUES_DE_IF', why: 'Nunca va "will" después de "If".' }
      ],
      rule: 'Second Conditional (hipotético): If + Past Simple, ... would + verbo base.',
      hint: 'La segunda parte tiene "would travel"; ¿en qué tiempo va la parte del "If"?'
    },
    {
      prompt: 'Completa el resultado del Second Conditional: **"If she studied more, she _____ the exam."**',
      audioTextEn: 'If she studied more, she would pass the exam.',
      correct: 'would pass',
      why: 'Correcto: "If + pasado (studied)" → resultado hipotético con "would + verbo base".',
      wrongs: [
        { text: 'will pass', trap: 'FIRST_VS_SECOND', why: '"will" se usa con Present Simple (First), no con Past Simple (studied).' },
        { text: 'would to pass', trap: 'MODAL_CON_TO', why: 'Después de "would" nunca va "to".' },
        { text: 'passed', trap: 'DOBLE_PASADO', why: 'El resultado hipotético necesita "would".' }
      ],
      rule: 'Resultado hipotético → would + verbo base (sin "to").',
      hint: '"Studied" está en pasado; ¿qué modal expresa "pasaría"?'
    },
    {
      prompt: 'Elige la forma clásica de consejo imaginario en B2: **"If I _____ you, I would accept the offer."**',
      audioTextEn: 'If I were you, I would accept the offer.',
      correct: 'were',
      why: 'Correcto: en Second Conditional se usa tradicionalmente "were" para todos los pronombres ("If I were you").',
      wrongs: [
        { text: 'am', trap: 'TIEMPO_PRESENTE', why: 'Es una situación imposible ("si yo fuera tú"), requiere pasado.' },
        { text: 'would be', trap: 'WOULD_DESPUES_DE_IF', why: 'Nunca pongas "would" después de "If".' },
        { text: 'will be', trap: 'WILL_DESPUES_DE_IF', why: 'Nunca pongas "will" después de "If".' }
      ],
      rule: 'Expresión fija B2: If I were you, I would... (Si yo fuera tú...).',
      hint: 'Es la frase clásica "Si yo fuera tú...".'
    },
    {
      prompt: 'Completa la negación en Second Conditional: **"If we didn\'t have homework, we _____ go to the cinema."**',
      audioTextEn: 'If we did not have homework, we could go to the cinema.',
      correct: 'could',
      why: 'Correcto: en Second Conditional también puedes usar "could" (podríamos) en el resultado.',
      wrongs: [
        { text: 'can', trap: 'PRESENTE_EN_SECOND', why: 'Con "didn\'t have" (pasado) el resultado usa "could" o "would", no "can".' },
        { text: 'will can', trap: 'DOBLE_MODAL', why: 'Nunca combines "will" con "can".' },
        { text: 'could to', trap: 'MODAL_CON_TO', why: 'Después de "could" nunca va "to".' }
      ],
      rule: 'Second Conditional resultado: would / could / might + verbo base.',
      hint: '¿Cuál es el pasado/condicional de "can"?'
    },
    {
      prompt: 'Evita la trampa en Second Conditional: **"What would you do if you _____ a superpower?"**',
      audioTextEn: 'What would you do if you had a superpower?',
      correct: 'had',
      why: 'Correcto: aunque la cláusula "if" vaya al final, sigue llevando Past Simple ("had").',
      wrongs: [
        { text: 'would have', trap: 'WOULD_DESPUES_DE_IF', why: 'Nunca pongas "would" en la parte del "if".' },
        { text: 'have', trap: 'FIRST_VS_SECOND', why: 'La pregunta dice "would you do", así que es Second Conditional.' },
        { text: 'has', trap: 'CONCORDANCIA_PRESENTE', why: '"you" nunca usa "has" y además debe ir en pasado.' }
      ],
      rule: 'El orden de cláusulas puede invertirse, pero "If" SIEMPRE lleva el verbo en pasado.',
      hint: 'Está después de "if" y la pregunta usa "would".'
    }
  ],
  ENG_B2_USED_TO_GERUND: [
    {
      prompt: 'Completa para hablar de un **hábito pasado que ya terminó**: **"When I was a kid, I _____ play in the street."**',
      audioTextEn: 'When I was a kid, I used to play in the street.',
      correct: 'used to',
      why: 'Correcto: "used to + verbo base" expresa hábitos del pasado que ya no haces.',
      wrongs: [
        { text: 'use to', trap: 'FALTA_D_PASADO', why: 'En afirmativo siempre es "used to" (con -d).' },
        { text: 'used to playing', trap: 'ING_CON_USED_TO', why: '"used to" (solía) va seguido de verbo base, no -ing.' },
        { text: 'was use to', trap: 'FORMA_INCORRECTA', why: 'Para "solía" se usa "used to" directamente.' }
      ],
      rule: 'used to + verbo base = solía hacer algo en el pasado.',
      hint: '¿Cómo se dice "solía jugar"?'
    },
    {
      prompt: 'Completa la negación de **used to**: **"She _____ like vegetables, but now she loves them."**',
      audioTextEn: 'She did not use to like vegetables, but now she loves them.',
      correct: 'didn\'t use to',
      why: 'Correcto: al llevar "didn\'t", "use" pierde la "-d" final (didn\'t use to).',
      wrongs: [
        { text: 'didn\'t used to', trap: 'DOBLE_PASADO', why: 'Con "didn\'t" vuelve a forma base: "use to".' },
        { text: 'usedn\'t to', trap: 'FORMA_INUSUAL', why: 'La forma estándar es "didn\'t use to".' },
        { text: 'doesn\'t used to', trap: 'TIEMPO_PRESENTE', why: 'Es un hábito del pasado.' }
      ],
      rule: 'Afirmativo: used to · Negativo: didn\'t use to · Pregunta: Did you use to...?',
      hint: 'Recuerda que "didn\'t" quita la "-d" de "used".'
    },
    {
      prompt: 'Elige la forma correcta después de **enjoy**: **"I really enjoy _____ English songs."**',
      audioTextEn: 'I really enjoy listening to English songs.',
      correct: 'listening to',
      why: 'Correcto: verbos como enjoy, finish, mind y avoid SIEMPRE van seguidos de gerundio (-ing).',
      wrongs: [
        { text: 'to listen', trap: 'INFINITIVO_TRAS_ENJOY', why: 'Después de "enjoy" nunca va "to + verbo"; va "-ing".' },
        { text: 'listen', trap: 'FORMA_BASE', why: 'Falta el gerundio "-ing".' },
        { text: 'listened', trap: 'TIEMPO_PASADO', why: 'No se usa pasado después de "enjoy".' }
      ],
      rule: 'Verbos seguidos de -ing: enjoy, finish, avoid, mind, suggest.',
      hint: 'Después de "enjoy" el verbo lleva "-ing".'
    },
    {
      prompt: 'Elige la forma correcta después de **decide**: **"They decided _____ early for the trip."**',
      audioTextEn: 'They decided to leave early for the trip.',
      correct: 'to leave',
      why: 'Correcto: verbos como decide, want, hope, plan y promise van seguidos de "to + verbo base".',
      wrongs: [
        { text: 'leaving', trap: 'GERUNDIO_TRAS_DECIDE', why: '"decide" siempre exige infinitivo con "to" ("decided to leave").' },
        { text: 'leave', trap: 'FALTA_TO', why: 'Falta "to" entre "decided" y "leave".' },
        { text: 'to leaving', trap: 'TO_MAS_ING', why: 'No se combina "to" con "-ing" después de "decide".' }
      ],
      rule: 'Verbos seguidos de to + verbo: decide, want, hope, plan, promise.',
      hint: '¿Qué estructura sigue a "decide"?'
    },
    {
      prompt: 'Elige la forma correcta después de una **preposición** (`good at`, `interested in`): **"He is very good at _____ math problems."**',
      audioTextEn: 'He is very good at solving math problems.',
      correct: 'solving',
      why: 'Correcto: después de CUALQUIER preposición (at, in, on, for, without) el verbo va en gerundio (-ing).',
      wrongs: [
        { text: 'solve', trap: 'FORMA_BASE_TRAS_PREP', why: 'Tras preposición siempre lleva "-ing".' },
        { text: 'to solve', trap: 'TO_TRAS_PREP', why: 'No se pone "to + verbo" después de "at".' },
        { text: 'solved', trap: 'TIEMPO_PASADO', why: 'No se usa pasado tras preposición.' }
      ],
      rule: 'Regla de oro B2: Preposición (at, in, on, for, about) + verbo-ING.',
      hint: '"at" es una preposición.'
    }
  ],
  ENG_B2_REPORTED_SPEECH: [
    {
      prompt: 'Pasa a **Reported Speech**: Ana dijo: *"I am tired."* → **"Ana said that she _____ tired."**',
      audioTextEn: 'Ana said that she was tired.',
      correct: 'was',
      why: 'Correcto: en Reported Speech el presente ("am") retrocede un paso al pasado ("was").',
      wrongs: [
        { text: 'is', trap: 'SIN_BACKSHIFT', why: 'Después de "said" (pasado) el verbo retrocede a pasado ("was").' },
        { text: 'were', trap: 'SINGULAR_PLURAL', why: 'Con "she" usamos "was".' },
        { text: 'am', trap: 'SIN_CAMBIO_PRONOMBRE', why: 'Cambió de "I" a "she" y debe estar en pasado.' }
      ],
      rule: 'Reported Speech (backshift): am/is → was · are → were · present → past · will → would.',
      hint: '"am" retrocede a pasado para "she".'
    },
    {
      prompt: 'Elige entre **said** y **told**: **"Carlos _____ me that he lived in Tarija."**',
      audioTextEn: 'Carlos told me that he lived in Tarija.',
      correct: 'told',
      why: 'Correcto: cuando mencionas a la persona que escucha ("me"), se usa "told me" (nunca "said me").',
      wrongs: [
        { text: 'said', trap: 'SAID_CON_OBJETO', why: '"said" no va directo con "me" (sería "said to me").' },
        { text: 'told to', trap: 'TOLD_CON_TO', why: '"told" NUNCA lleva "to" ("told me", no "told to me").' },
        { text: 'spoke', trap: 'VERBO_ERRONEO', why: '"spoke" no introduce una cláusula "that...".' }
      ],
      rule: 'say (that)... | say TO someone | tell SOMEONE (that)... (¡nunca "said me" ni "told to me"!).',
      hint: 'Justo después del espacio está "me".'
    },
    {
      prompt: 'Pasa a Reported Speech con **will**: Leo dijo: *"I will call you."* → **"Leo said he _____ call me."**',
      audioTextEn: 'Leo said he would call me.',
      correct: 'would',
      why: 'Correcto: en Reported Speech, "will" retrocede a "would".',
      wrongs: [
        { text: 'will', trap: 'SIN_BACKSHIFT', why: 'Tras "said" el "will" cambia a "would".' },
        { text: 'can', trap: 'MODAL_ERRONEO', why: '"can" cambia a "could", no viene de "will".' },
        { text: 'would to', trap: 'MODAL_CON_TO', why: 'Después de "would" no va "to".' }
      ],
      rule: 'En Reported Speech: will → would · can → could.',
      hint: '¿A qué cambia "will" en Reported Speech?'
    },
    {
      prompt: 'Pasa a Reported Speech con **can**: Mia dijo: *"I can swim."* → **"Mia told us she _____ swim."**',
      audioTextEn: 'Mia told us she could swim.',
      correct: 'could',
      why: 'Correcto: "can" retrocede a "could" en estilo indirecto.',
      wrongs: [
        { text: 'can', trap: 'SIN_BACKSHIFT', why: 'Después de "told" debe retroceder a "could".' },
        { text: 'could to', trap: 'MODAL_CON_TO', why: 'Nunca pongas "to" tras "could".' },
        { text: 'was can', trap: 'DOBLE_VERBO', why: 'No se combina "was" con "can".' }
      ],
      rule: 'can → could en Reported Speech.',
      hint: '¿Cuál es el pasado de "can"?'
    },
    {
      prompt: 'Pasa a Reported Speech una **orden / petición**: El profe dijo: *"Open your books."* → **"The teacher told us _____ our books."**',
      audioTextEn: 'The teacher told us to open our books.',
      correct: 'to open',
      why: 'Correcto: las órdenes o peticiones en Reported Speech usan "told + persona + to + verbo base".',
      wrongs: [
        { text: 'open', trap: 'FALTA_TO', why: 'Se necesita "to" antes de "open".' },
        { text: 'opening', trap: 'GERUNDIO_ERRONEO', why: 'Con "told someone" para órdenes se usa "to + verbo".' },
        { text: 'that open', trap: 'CALCO_ESPANOL', why: 'No se traduce "que abran" como "that open".' }
      ],
      rule: 'Órdenes en Reported Speech: told / asked + persona + (not) to + verbo.',
      hint: 'Usa infinitivo con "to" después de "told us".'
    }
  ],
  ENG_B2_READING_INFERENCE: [
    {
      prompt: '🔊 Escucha y deduce: **"Although the mountain trail was steep and exhausting, the view at the summit made every step worthwhile."** ¿Qué significa **worthwhile**?',
      audioTextEn: 'Although the mountain trail was steep and exhausting, the view at the summit made every step worthwhile.',
      correct: 'Que valió la pena',
      why: 'Correcto: aunque el camino fue agotador ("Although"), la vista en la cima hizo que cada paso valiera la pena.',
      wrongs: [
        { text: 'Inútil o sin sentido', trap: 'OPUESTO_CONTEXTO', why: 'El conector "Although" contrasta el esfuerzo con algo positivo.' },
        { text: 'Demasiado peligroso', trap: 'INFERENCIA_NO_SOPORTADA', why: 'No menciona peligro, sino recompensa por el esfuerzo.' },
        { text: 'Muy corto y fácil', trap: 'CONTRADICCION_TEXTO', why: 'Dice explícitamente que fue "steep and exhausting".' }
      ],
      rule: 'Usa conectores de contraste ("Although", "However") para deducir palabras desconocidas.',
      hint: 'La vista en la cima compensó lo agotador del camino.'
    },
    {
      prompt: '🔊 Escucha: **"To reduce plastic waste, the school implemented a reusable bottle policy. Consequently, trash bins are now half empty."** ¿Cuál es la **causa** de que haya menos basura?',
      audioTextEn: 'To reduce plastic waste, the school implemented a reusable bottle policy. Consequently, trash bins are now half empty.',
      correct: 'La política de usar botellas reutilizables',
      why: 'Correcto: "Consequently" conecta la causa (política de botellas reutilizables) con el efecto (basureros medio vacíos).',
      wrongs: [
        { text: 'Que cerraron la cafetería', trap: 'DATO_INVENTADO', why: 'El texto no menciona ninguna cafetería.' },
        { text: 'Que compraron basureros más grandes', trap: 'DATO_INVENTADO', why: 'No habla del tamaño de los basureros.' },
        { text: 'Que prohibieron tomar agua', trap: 'INTERPRETACION_ERRONEA', why: 'Fomentan botellas reutilizables, no prohíben el agua.' }
      ],
      rule: '"Consequently" / "As a result" introducen el efecto de una causa previa.',
      hint: '¿Qué implementó la escuela antes de "Consequently"?'
    },
    {
      prompt: '🔊 Escucha: **"Unlike his outgoing sister, Daniel prefers quiet afternoons reading alone."** ¿Qué significa **outgoing** por contraste?',
      audioTextEn: 'Unlike his outgoing sister, Daniel prefers quiet afternoons reading alone.',
      correct: 'Extrovertida / sociable',
      why: 'Correcto: "Unlike" (a diferencia de) contrasta a Daniel (tranquilo, leyendo solo) con su hermana ("outgoing").',
      wrongs: [
        { text: 'Tímida y callada', trap: 'SIN_CONTRASTE', why: 'Eso describe a Daniel, y "Unlike" indica lo contrario.' },
        { text: 'Enojada todo el tiempo', trap: 'INFERENCIA_ERRONEA', why: 'Lo opuesto a tranquilo/solitario es sociable.' },
        { text: 'Que sale corriendo', trap: 'TRADUCCION_LITERAL', why: '"outgoing" no es salir corriendo; es ser extrovertido.' }
      ],
      rule: '"Unlike X, Y..." indica que X e Y tienen características opuestas.',
      hint: 'Daniel prefiere estar solo y en silencio; su hermana es lo opuesto.'
    },
    {
      prompt: '🔊 Escucha: **"The experiment failed twice, yet the team refused to abandon their hypothesis."** ¿Cuál es la actitud del equipo?',
      audioTextEn: 'The experiment failed twice, yet the team refused to abandon their hypothesis.',
      correct: 'Perseverante (no se rindieron)',
      why: 'Correcto: "yet" (sin embargo) + "refused to abandon" muestra perseverancia tras fallar dos veces.',
      wrongs: [
        { text: 'Abandonaron el laboratorio', trap: 'OPUESTO_TEXTO', why: '"refused to abandon" significa que se negaron a abandonar.' },
        { text: 'Tuvieron éxito en el primer intento', trap: 'CONTRADICCION_TEXTO', why: 'Dice que falló dos veces ("failed twice").' },
        { text: 'Cambiaron de carrera', trap: 'DATO_INVENTADO', why: 'No menciona cambiar de carrera.' }
      ],
      rule: '"refuse to + verbo" = negarse a hacer algo.',
      hint: 'Fallaron dos veces, "sin embargo" se negaron a abandonar.'
    },
    {
      prompt: '🔊 Escucha: **"Reading for just 15 minutes daily significantly enhances vocabulary over a semester."** ¿Qué significa **enhances**?',
      audioTextEn: 'Reading for just 15 minutes daily significantly enhances vocabulary over a semester.',
      correct: 'Mejora / enriquece',
      why: 'Correcto: leer 15 minutos diarios mejora/enriquece ("enhances") el vocabulario.',
      wrongs: [
        { text: 'Borra o disminuye', trap: 'OPUESTO_LOGICO', why: 'Leer diariamente no disminuye el vocabulario.' },
        { text: 'Hace más lento', trap: 'INFERENCIA_ERRONEA', why: 'El contexto es un beneficio positivo de la lectura.' },
        { text: 'Reemplaza los exámenes', trap: 'DATO_INVENTADO', why: 'No menciona exámenes.' }
      ],
      rule: 'enhance = mejorar, realzar, enriquecer.',
      hint: '¿Qué le hace leer 15 minutos al día a tu vocabulario?'
    }
  ]
};

interface EnglishBankItem {
  readonly prompt: string;
  readonly audioTextEn: string;
  readonly correct: string;
  readonly why: string;
  readonly wrongs: ReadonlyArray<{
    readonly text: string;
    readonly trap: string;
    readonly why: string;
  }>;
  readonly rule: string;
  readonly hint: string;
}

export const EnglishLevelingGeneratorService = {
  generateBatch(params: {
    readonly subjectId: string;
    readonly templateIds: ReadonlyArray<EnglishLevelingTemplateId>;
    readonly count: number;
  }): ReadonlyArray<GeneratedEnglishQuestion> {
    const pool = params.templateIds.length > 0 ? params.templateIds : (['ENG_A1_VERB_TO_BE'] as const);
    const safeCount = Math.max(1, Math.min(30, params.count));
    const results: GeneratedEnglishQuestion[] = [];
    const usedPrompts = new Set<string>();

    const shuffledByTemplate = new Map<EnglishLevelingTemplateId, EnglishBankItem[]>();
    for (const tplId of pool) {
      if (!shuffledByTemplate.has(tplId)) {
        shuffledByTemplate.set(tplId, shuffle(ENG_BANKS[tplId] || ENG_BANKS.ENG_A1_VERB_TO_BE));
      }
    }

    const fallbackPool = shuffle(
      (Object.keys(ENG_BANKS) as Array<EnglishLevelingTemplateId>).flatMap(tplId =>
        ENG_BANKS[tplId].map(item => ({ tplId, item }))
      )
    );
    let fallbackIdx = 0;

    for (let i = 0; i < safeCount; i++) {
      let chosenTplId = pool[i % pool.length];
      const tplQueue = shuffledByTemplate.get(chosenTplId) ?? [];
      let item: EnglishBankItem | undefined = tplQueue.find(c => !usedPrompts.has(c.prompt));

      if (!item) {
        while (fallbackIdx < fallbackPool.length) {
          const candidate = fallbackPool[fallbackIdx++];
          if (!usedPrompts.has(candidate.item.prompt)) {
            item = candidate.item;
            chosenTplId = candidate.tplId;
            break;
          }
        }
      }

      if (!item) {
        const bank = ENG_BANKS[chosenTplId] || ENG_BANKS.ENG_A1_VERB_TO_BE;
        item = bank[i % bank.length];
      }

      usedPrompts.add(item.prompt);
      const qId = makeUid('niv-eng');
      results.push({
        id: qId,
        templateId: chosenTplId,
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
