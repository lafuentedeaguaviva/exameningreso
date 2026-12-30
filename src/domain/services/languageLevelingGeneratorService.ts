/**
 * Fábrica determinística de Lenguaje, Ortografía y Lectura ($0 tokens IA)
 * con los 6 campos del Método Mashal y trampas cognitivas reales en español.
 */

export type LanguageLevelingTemplateId =
  | 'LENG_ACENTUACION_REGLAS'
  | 'LENG_TILDACION_ESPECIAL'
  | 'LENG_TILDE_DIACRITICA'
  | 'LENG_HOMOFONOS_TRAMPA'
  | 'LENG_GRAFEMAS_BV'
  | 'LENG_GRAFEMAS_BV_CSZ'
  | 'LENG_GRAFEMAS_GJH_RRR'
  | 'LENG_PORQUE_SINO'
  | 'LENG_CONECTORES_LOGICOS'
  | 'LENG_VICIOS_REDACCION'
  | 'LENG_SINONIMOS_ANALOGIAS'
  | 'LENG_SILABAS_DIPTONGO_HIATO'
  | 'LENG_SIGNOS_PUNTUACION'
  | 'LENG_DOS_PUNTOS_COMILLAS'
  | 'LENG_MAYUSCULAS_SIGNOS'
  | 'LENG_SIGLAS_NUMEROS'
  | 'LENG_CATEGORIAS_GRAMATICALES'
  | 'LENG_ADJETIVO_PRONOMBRE'
  | 'LENG_DETERMINANTES'
  | 'LENG_PRONOMBRES'
  | 'LENG_VERBO_TIEMPOS_MODOS'
  | 'LENG_MODOS_IRREGULARES'
  | 'LENG_VERBOIDES_ADVERBIO'
  | 'LENG_ADVERBIOS'
  | 'LENG_PREPOSICIONES_CONJUNCIONES'
  | 'LENG_CONCORDANCIA_GRAMATICAL'
  | 'LENG_SUJETO_PREDICADO'
  | 'LENG_PREDICADO_VOZ'
  | 'LENG_COMPLEMENTOS_VERBO'
  | 'LENG_ORACION_COMPUESTA'
  | 'LENG_YUXTAPUESTAS'
  | 'LENG_ORACION_SUBORDINADA'
  | 'LENG_SUBORDINADAS_ADVERBIALES'
  | 'LENG_COMPRENSION_INFERENCIA';

export interface GeneratedLanguageOption {
  readonly id: string;
  readonly label: 'A' | 'B' | 'C' | 'D';
  readonly textLatex: string;
  readonly isCorrect: boolean;
  readonly cognitiveTrapType: string;
  readonly explanationLatex: string;
}

export interface GeneratedLanguageQuestion {
  readonly id: string;
  readonly templateId: LanguageLevelingTemplateId;
  readonly subjectId: string;
  readonly questionLatex: string;
  readonly options: ReadonlyArray<GeneratedLanguageOption>;
  readonly trapAnalysis: string;
  readonly stepByStepSolution: string;
  readonly examTip: string;
  readonly mashalAnalogy: string;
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
): ReadonlyArray<GeneratedLanguageOption> {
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

const ACCENT_BANK = [
  {
    prompt: '¿Cuál de las siguientes palabras está escrita **correctamente** según las reglas de acentuación?',
    correct: 'examen',
    why: 'Correcto: "examen" es palabra grave terminada en "n", por lo tanto NO lleva tilde (su plural "exámenes" sí lleva por ser esdrújula).',
    wrongs: [
      { text: 'exámen', trap: 'TILDE_INDEBIDA', why: 'Trampa clásica: las graves terminadas en n, s o vocal NO llevan tilde.' },
      { text: 'jovenes', trap: 'ESDRUJULA_SIN_TILDE', why: '"jóvenes" es esdrújula y TODAS las esdrújulas llevan tilde.' },
      { text: 'arbol', trap: 'GRAVE_SIN_TILDE', why: '"árbol" es grave terminada en "l" (distinta de n, s o vocal), así que SÍ lleva tilde.' }
    ],
    rule: 'Agudas: tilde si terminan en n, s o vocal. Graves: tilde si NO terminan en n, s o vocal. Esdrújulas: SIEMPRE.',
    hint: 'Recuerda: "examen" termina en "n" y su sílaba tónica es "xa" (grave).'
  },
  {
    prompt: 'Identifica la palabra **esdrújula** correctamente tildada:',
    correct: 'música',
    why: 'Correcto: "mú-si-ca" lleva la fuerza en la antepenúltima sílaba, es esdrújula y siempre lleva tilde.',
    wrongs: [
      { text: 'cancion', trap: 'AGUDA_SIN_TILDE', why: '"canción" es aguda terminada en "n", le falta tilde.' },
      { text: 'lapiz', trap: 'GRAVE_SIN_TILDE', why: '"lápiz" es grave terminada en "z", le falta tilde.' },
      { text: 'felíz', trap: 'TILDE_INDEBIDA', why: '"feliz" es aguda terminada en "z" (no es n, s ni vocal), NO lleva tilde.' }
    ],
    rule: 'Todas las palabras esdrújulas y sobresdrújulas llevan tilde sin excepción.',
    hint: 'Separa en sílabas y busca la que carga la voz en la antepenúltima sílaba.'
  },
  {
    prompt: '¿Qué palabra lleva tilde por **hiato acentual** (vocal cerrada tónica + vocal abierta)?',
    correct: 'país',
    why: 'Correcto: en "pa-ís" la "í" es cerrada tónica junto a "a" abierta, formando hiato acentual que siempre lleva tilde.',
    wrongs: [
      { text: 'ciudad', trap: 'DIPTONGO_INCORRECTO', why: '"ciu-dad" tiene diptongo (dos cerradas) y es aguda terminada en "d": no lleva tilde.' },
      { text: 'fui', trap: 'MONOSILABO_CON_TILDE', why: 'Los monosílabos como "fui", "fue", "dio", "vio" NUNCA llevan tilde.' },
      { text: 'aire', trap: 'DIPTONGO_INCORRECTO', why: '"ai-re" es diptongo con fuerza en la vocal abierta "a", no es hiato.' }
    ],
    rule: 'Hiato acentual (í/ú tónica + a/e/o) SIEMPRE lleva tilde, aunque rompa la regla general.',
    hint: 'Escucha dónde recae la fuerza: cuando la "i" o la "u" suena fuerte junto a "a/e/o", lleva tilde.'
  },
  {
    prompt: '¿Cuál de las siguientes palabras **agudas** está correctamente tildada?',
    correct: 'compás',
    why: 'Correcto: "com-pás" es aguda terminada en "s", por lo tanto SÍ lleva tilde.',
    wrongs: [
      { text: 'reloj', trap: 'SIN_TILDE_CORRECTA', why: '"reloj" es aguda terminada en "j", así que NO lleva tilde (la pregunta pide una tildada).' },
      { text: 'salúd', trap: 'TILDE_INDEBIDA', why: '"salud" termina en "d" (no es n, s ni vocal), NO lleva tilde.' },
      { text: 'corazon', trap: 'AGUDA_SIN_TILDE', why: '"corazón" termina en "n" y debe llevar tilde.' }
    ],
    rule: 'Las palabras agudas llevan tilde cuando terminan en n, s o vocal.',
    hint: 'Busca una palabra cuya última sílaba sea fuerte y termine en n, s o vocal.'
  },
  {
    prompt: '¿Cuál de estas palabras **graves (llanas)** lleva tilde correctamente?',
    correct: 'césped',
    why: 'Correcto: "cés-ped" es grave terminada en "d" (distinta de n, s o vocal), por eso lleva tilde.',
    wrongs: [
      { text: 'imágen', trap: 'TILDE_INDEBIDA', why: '"imagen" es grave terminada en "n", NO lleva tilde (su plural "imágenes" sí).' },
      { text: 'cárceles', trap: 'ESDRUJULA', why: '"cárceles" es esdrújula, no grave.' },
      { text: 'azucar', trap: 'GRAVE_SIN_TILDE', why: '"azúcar" es grave terminada en "r" y le falta tilde.' }
    ],
    rule: 'Graves: llevan tilde cuando NO terminan en n, s ni vocal (árbol, lápiz, césped, azúcar).',
    hint: 'Busca una palabra con fuerza en la penúltima sílaba que NO termine en n, s ni vocal.'
  }
] as const;

const DIACRITIC_BANK = [
  {
    prompt: 'Completa correctamente: **"_____ cuaderno está sobre la mesa, pero _____ no lo viste."**',
    correct: 'Tu / tú',
    why: 'Correcto: "Tu" (sin tilde) es posesivo; "tú" (con tilde) es pronombre personal.',
    wrongs: [
      { text: 'Tú / tu', trap: 'DIACRITICA_INVERTIDA', why: 'Invertiste el posesivo y el pronombre personal.' },
      { text: 'Tú / tú', trap: 'TILDE_INDEBIDA', why: 'Delante de un sustantivo ("cuaderno") el posesivo "tu" va sin tilde.' },
      { text: 'Tu / tu', trap: 'FALTA_TILDE', why: 'El pronombre personal "tú" siempre lleva tilde diacrítica.' }
    ],
    rule: 'Pronombres personales (tú, él, mí) llevan tilde; posesivos/artículos (tu, el, mi) NO.',
    hint: 'Reemplaza la palabra por un nombre propio: donde encaje un nombre, lleva tilde.'
  },
  {
    prompt: 'Elige la opción correcta: **"Quería comprar más libros, _____ no tenía suficiente dinero."**',
    correct: 'mas (sin tilde = pero)',
    why: 'Correcto: "mas" sin tilde equivale a "pero"; "más" con tilde indica cantidad.',
    wrongs: [
      { text: 'más (con tilde)', trap: 'DIACRITICA_INVERTIDA', why: '"más" con tilde expresa cantidad, no contraste ("pero").' },
      { text: 'sí (con tilde)', trap: 'CONCEPTO_CRUZADO', why: '"sí" es afirmación, no encaja como conector adversativo.' },
      { text: 'aún (con tilde)', trap: 'CONCEPTO_CRUZADO', why: '"aún" equivale a "todavía", no a "pero".' }
    ],
    rule: 'más (cantidad) ≠ mas (pero).',
    hint: 'Prueba sustituir el espacio por la palabra "pero".'
  },
  {
    prompt: '¿Qué oración usa **correctamente** la tilde diacrítica?',
    correct: 'Él me dijo que sí vendrá al campamento.',
    why: 'Correcto: "Él" (pronombre) y "sí" (afirmación) llevan tilde diacrítica.',
    wrongs: [
      { text: 'El me dijo que si vendrá al campamento.', trap: 'FALTA_TILDE', why: 'Faltan ambas tildes diacríticas (pronombre "él" y afirmación "sí").' },
      { text: 'Quiero un te caliente para mi.', trap: 'FALTA_TILDE', why: '"té" (bebida) y "mí" (pronombre) deben llevar tilde.' },
      { text: 'No se que hacer sin ti.', trap: 'FALTA_TILDE', why: '"sé" (del verbo saber) y "qué" (interrogativo indirecto) llevan tilde.' }
    ],
    rule: 'Tilde diacrítica: él (persona), sí (afirmación), té (bebida), sé (saber/ser), mí (pronombre).',
    hint: 'Verifica pronombres personales y afirmaciones.'
  },
  {
    prompt: 'Completa correctamente: **"Espero que me _____ una pista _____ matemáticas."**',
    correct: 'dé / de',
    why: 'Correcto: "dé" (con tilde) es del verbo dar; "de" (sin tilde) es preposición.',
    wrongs: [
      { text: 'de / dé', trap: 'DIACRITICA_INVERTIDA', why: 'Invertiste el verbo dar y la preposición.' },
      { text: 'de / de', trap: 'FALTA_TILDE', why: 'La forma del verbo dar ("dé") siempre lleva tilde diacrítica.' },
      { text: 'dé / dé', trap: 'TILDE_INDEBIDA', why: 'La preposición "de" nunca lleva tilde.' }
    ],
    rule: 'dé (verbo dar) ≠ de (preposición).',
    hint: 'Donde puedas sustituir por "entregue" (verbo dar), pon tilde.'
  },
  {
    prompt: 'Completa correctamente: **"_____ no ha llegado el bus, pero _____ los más puntuales esperan."**',
    correct: 'Aún / aun',
    why: 'Correcto: "Aún" (con tilde) = todavía; "aun" (sin tilde) = incluso.',
    wrongs: [
      { text: 'Aun / aún', trap: 'DIACRITICA_INVERTIDA', why: 'Invertiste "todavía" e "incluso".' },
      { text: 'Aún / aún', trap: 'TILDE_INDEBIDA', why: 'Cuando equivale a "incluso" va sin tilde.' },
      { text: 'Aun / aun', trap: 'FALTA_TILDE', why: 'Cuando equivale a "todavía" lleva tilde.' }
    ],
    rule: 'aún (con tilde) = todavía | aun (sin tilde) = incluso.',
    hint: 'Prueba sustituir el primer espacio por "todavía" y el segundo por "incluso".'
  }
] as const;

const HOMOPHONES_BANK = [
  {
    prompt: 'Completa la oración correctamente: **"_____ en la mochila _____ tres cuadernos nuevos."**',
    correct: 'Ahí / hay',
    why: 'Correcto: "Ahí" indica lugar; "hay" proviene del verbo haber.',
    wrongs: [
      { text: 'Hay / ahí', trap: 'HOMOFONO_INVERTIDO', why: 'Invertiste el verbo haber y el adverbio de lugar.' },
      { text: 'Ay / hay', trap: 'HOMOFONO_INCORRECTO', why: '"¡Ay!" es una interjección de dolor o sorpresa, no un lugar.' },
      { text: 'Ahí / ay', trap: 'HOMOFONO_INCORRECTO', why: 'Para indicar existencia se usa "hay" (con h).' }
    ],
    rule: 'Hay = verbo haber | Ahí = lugar | ¡Ay! = exclamación.',
    hint: 'Si puedes cambiarlo por "allí", escribe "ahí"; si indica existencia, escribe "hay".'
  },
  {
    prompt: 'Elige la opción ortográficamente correcta: **"Voy _____ si ya llegó el profesor."**',
    correct: 'a ver',
    why: 'Correcto: "a ver" (preposición a + verbo ver) expresa intención de mirar o comprobar.',
    wrongs: [
      { text: 'haber', trap: 'HOMOFONO_INCORRECTO', why: '"haber" es un verbo auxiliar (ej. "debe haber llegado"), no significa mirar.' },
      { text: 'haver', trap: 'ERROR_GRAFEMA', why: '"haver" no existe en español.' },
      { text: 'aver', trap: 'ERROR_ESPACIADO', why: 'Se escribe separado: "a ver".' }
    ],
    rule: 'a ver (mirar/comprobar) ≠ haber (verbo auxiliar o existir).',
    hint: 'Si puedes reemplazarlo por "a mirar", siempre es "a ver".'
  },
  {
    prompt: 'Completa correctamente: **"No estudió Derecho, _____ Ingeniería de Sistemas."**',
    correct: 'sino',
    why: 'Correcto: "sino" (junto) se usa para contraponer una idea tras una negación.',
    wrongs: [
      { text: 'si no', trap: 'HOMOFONO_INCORRECTO', why: '"si no" (separado) expresa condición negativa ("Si no estudias, reprobarás").' },
      { text: 'sí no', trap: 'TILDE_INDEBIDA', why: 'No corresponde afirmación "sí" aquí.' },
      { text: 'sinó', trap: 'TILDE_INDEBIDA', why: '"sino" es grave terminada en vocal y nunca lleva tilde.' }
    ],
    rule: 'sino (junto = contraste tras "no") ≠ si no (separado = condición).',
    hint: 'Como empieza con "No estudió...", busca la conjunción de contraste escrita junta.'
  },
  {
    prompt: 'Completa correctamente: **"El estudiante _____ el experimento antes de que _____ la campana."**',
    correct: 'hizo / suene',
    why: 'Correcto: "hizo" es del verbo hacer (con h y z); "izo" sin h sería del verbo izar (banderas).',
    wrongs: [
      { text: 'izo / suene', trap: 'HOMOFONO_INCORRECTO', why: '"izo" (sin h) viene de izar una bandera, no de hacer.' },
      { text: 'hiso / suene', trap: 'ERROR_GRAFEMA', why: '"hizo" siempre se escribe con Z, no con S.' },
      { text: 'hicho / suene', trap: 'ERROR_GRAFEMA', why: 'La conjugación correcta en pasado de hacer es "hizo".' }
    ],
    rule: 'hizo (verbo hacer) ≠ izo (verbo izar) | hecho (hacer) ≠ echo (echar).',
    hint: 'Todo lo que viene del verbo HACER lleva H.'
  },
  {
    prompt: 'Elige la opción correcta: **"¿_____ no viniste ayer? — _____ tuve cita médica."**',
    correct: 'Por qué / Porque',
    why: 'Correcto: "Por qué" (separado y con tilde) pregunta; "Porque" (junto y sin tilde) responde la causa.',
    wrongs: [
      { text: 'Porque / Por qué', trap: 'HOMOFONO_INVERTIDO', why: 'Invertiste pregunta y respuesta.' },
      { text: 'Porqué / Porque', trap: 'HOMOFONO_INCORRECTO', why: '"Porqué" (junto con tilde) es un sustantivo ("el porqué del problema").' },
      { text: 'Por que / Porqué', trap: 'FALTA_TILDE', why: 'En pregunta directa siempre va separado y con tilde: "¿Por qué?".' }
    ],
    rule: '¿Por qué? (pregunta) | Porque (respuesta/causa) | el porqué (sustantivo = motivo).',
    hint: 'Pregunta = separado con tilde; respuesta = junto sin tilde.'
  }
] as const;

const GRAPHEME_BANK = [
  {
    prompt: '¿Qué grupo de palabras está escrito **sin ningún error** de B/V?',
    correct: 'estuvimos, amaba, responsabilidad',
    why: 'Correcto: el pretérito de estar va con V (estuvimos); terminaciones -aba y -bilidad siempre van con B.',
    wrongs: [
      { text: 'estubimos, amaba, responsabilidad', trap: 'ERROR_BV', why: '"estuvimos" siempre se escribe con V.' },
      { text: 'estuvimos, amava, responsabilidad', trap: 'ERROR_BV', why: 'Todos los verbos terminados en -aba (cantaba, amaba) van con B.' },
      { text: 'estuvimos, amaba, responsavilidad', trap: 'ERROR_BV', why: 'Las palabras terminadas en -bilidad van con B (salvo movilidad y civilidad).' }
    ],
    rule: 'Siempre B en -aba, -bilidad, br/bl. Siempre V en estuve/anduve/tuve y adjetivos -ivo/-iva.',
    hint: 'Revisa las terminaciones -aba y -bilidad (siempre con B).'
  },
  {
    prompt: 'Elige la palabra escrita **correctamente** con C, S o Z:',
    correct: 'decisión',
    why: 'Correcto: "decisión" se escribe con C en la segunda sílaba y con S en -sión (deriva de "decidir / decisivo").',
    wrongs: [
      { text: 'desición', trap: 'ERROR_CSZ', why: 'Trampa ultra frecuente: se invirtieron la C y la S.' },
      { text: 'decición', trap: 'ERROR_CSZ', why: 'La terminación correcta es -sión, no -ción.' },
      { text: 'desisión', trap: 'ERROR_CSZ', why: 'La primera sílaba es "de-ci-", con C.' }
    ],
    rule: 'Familia léxica: palabras afines a -so/-sor/-sivo terminan en -sión (decisivo → decisión).',
    hint: 'Piensa en la palabra "decisivo": te da el orden exacto C primero, S después.'
  },
  {
    prompt: '¿Cuál de estas palabras está escrita **correctamente** con G o J?',
    correct: 'proteger',
    why: 'Correcto: los verbos terminados en -ger y -gir se escriben con G (salvo tejer y crujir).',
    wrongs: [
      { text: 'protejer', trap: 'ERROR_GJ', why: 'Los verbos en -ger (proteger, recoger, escoger) llevan G.' },
      { text: 'exijir', trap: 'ERROR_GJ', why: '"exigir" termina en -gir y lleva G.' },
      { text: 'conserge', trap: 'ERROR_GJ', why: 'Las palabras terminadas en -aje/-eje ("conserje", "viaje", "garaje") llevan J.' }
    ],
    rule: 'Verbos -ger/-gir con G (excepto tejer/crujir). Sustantivos -aje/-eje con J.',
    hint: 'Recuerda las dos únicas excepciones en -jer/-jir: tejer y crujir.'
  },
  {
    prompt: 'Elige la opción escrita **sin errores** de H:',
    correct: 'hueco, hielo, hospital',
    why: 'Correcto: todas las palabras que empiezan por los diptongos hue-, hie-, hui- llevan H inicial.',
    wrongs: [
      { text: 'ueco, hielo, hospital', trap: 'FALTA_H', why: '"hueco" empieza por hue- y siempre lleva H.' },
      { text: 'hueco, yelo, hospital', trap: 'ERROR_H', why: '"hielo" empieza por hie- y lleva H.' },
      { text: 'hueco, hielo, ospital', trap: 'FALTA_H', why: '"hospital" siempre lleva H inicial.' }
    ],
    rule: 'Siempre llevan H inicial las palabras que comienzan por hie-, hue-, hui-, hum- + vocal.',
    hint: 'Revisa los inicios hue- y hie-.'
  },
  {
    prompt: '¿Qué palabra cumple correctamente la regla de **Z → C** al formar el plural?',
    correct: 'lápices',
    why: 'Correcto: las palabras terminadas en Z (lápiz, pez, luz) cambian la Z por C antes de -es (lápices, peces, luces).',
    wrongs: [
      { text: 'lápizes', trap: 'ERROR_CSZ', why: 'En español casi nunca se escribe "ze/zi"; la Z cambia a C.' },
      { text: 'lapices', trap: 'ESDRUJULA_SIN_TILDE', why: '"lápices" es esdrújula y debe conservar la tilde.' },
      { text: 'lápises', trap: 'ERROR_CSZ', why: 'El plural de palabras en -z va con C, no con S.' }
    ],
    rule: 'Plural de palabras terminadas en -z: cambia Z por C + es (luz → luces, capaz → capaces).',
    hint: 'Z cambia a C delante de "e" y mantén la tilde esdrújula.'
  }
] as const;

const CONNECTOR_BANK = [
  {
    prompt: 'Completa con el conector de **contraste** adecuado: **"El examen era exigente; _____, aprobó con 92 puntos."**',
    correct: 'sin embargo',
    why: 'Correcto: "sin embargo" introduce un contraste u oposición respecto a la dificultad del examen.',
    wrongs: [
      { text: 'por lo tanto', trap: 'CONECTOR_CONSECUENCIA', why: '"por lo tanto" expresa consecuencia lógica, no contraste.' },
      { text: 'debido a que', trap: 'CONECTOR_CAUSA', why: '"debido a que" introduce una causa, no un resultado inesperado.' },
      { text: 'asimismo', trap: 'CONECTOR_ADICION', why: '"asimismo" solo añade información en la misma dirección.' }
    ],
    rule: 'Contraste: sin embargo, no obstante, aunque. Consecuencia: por lo tanto, en consecuencia. Causa: porque, debido a.',
    hint: 'La segunda parte contradice lo que esperarías de un examen difícil.'
  },
  {
    prompt: 'Elige el conector de **consecuencia**: **"Practicó 20 minutos todos los días; _____, dominó Álgebra en 4 semanas."**',
    correct: 'en consecuencia',
    why: 'Correcto: dominar Álgebra es el resultado directo (consecuencia) de practicar a diario.',
    wrongs: [
      { text: 'no obstante', trap: 'CONECTOR_CONTRASTE', why: '"no obstante" indica oposición, pero aquí el resultado es coherente.' },
      { text: 'a pesar de que', trap: 'CONECTOR_CONTRASTE', why: '"a pesar de que" introduce un obstáculo.' },
      { text: 'puesto que', trap: 'CONECTOR_CAUSA', why: '"puesto que" introduciría la causa, pero aquí viene después el efecto.' }
    ],
    rule: 'Causa → Conector de consecuencia (por ello, por lo tanto, en consecuencia) → Efecto.',
    hint: 'Pregúntate: ¿la segunda idea es el efecto de la primera?'
  },
  {
    prompt: 'Elige el conector de **causa**: **"Se suspendió el partido _____ llovió intensamente toda la tarde."**',
    correct: 'debido a que',
    why: 'Correcto: la lluvia es la CAUSA directa de la suspensión del partido.',
    wrongs: [
      { text: 'por consiguiente', trap: 'CONECTOR_CONSECUENCIA', why: '"por consiguiente" introduce efecto, no causa.' },
      { text: 'no obstante', trap: 'CONECTOR_CONTRASTE', why: '"no obstante" indica oposición.' },
      { text: 'en resumen', trap: 'CONECTOR_CIERRE', why: '"en resumen" sirve para sintetizar, no para explicar causas.' }
    ],
    rule: 'Conectores de causa: porque, ya que, puesto que, debido a que.',
    hint: '¿Por qué se suspendió el partido? Busca el conector causal.'
  },
  {
    prompt: 'Completa con un conector de **adición**: **"El taller incluye ejercicios interactivos; _____, ofrece hojas PDF imprimibles."**',
    correct: 'además',
    why: 'Correcto: "además" suma una característica adicional en la misma dirección.',
    wrongs: [
      { text: 'sin embargo', trap: 'CONECTOR_CONTRASTE', why: 'No hay contradicción entre ambos beneficios.' },
      { text: 'en cambio', trap: 'CONECTOR_CONTRASTE', why: '"en cambio" contrapone dos situaciones.' },
      { text: 'porque', trap: 'CONECTOR_CAUSA', why: 'Las hojas PDF no son la causa de los ejercicios interactivos.' }
    ],
    rule: 'Conectores de adición (suman ideas): además, asimismo, también, igualmente.',
    hint: 'La segunda oración AGREGA otro beneficio.'
  },
  {
    prompt: 'Completa con un conector de **orden/cierre**: **"Primero lee el enunciado, luego identifica datos y, _____, verifica tu respuesta."**',
    correct: 'finalmente',
    why: 'Correcto: "finalmente" cierra una secuencia ordenada de pasos.',
    wrongs: [
      { text: 'aunque', trap: 'CONECTOR_CONTRASTE', why: 'No hay contraste sino secuencia temporal.' },
      { text: 'puesto que', trap: 'CONECTOR_CAUSA', why: 'No introduce una causa.' },
      { text: 'es decir', trap: 'CONECTOR_EXPLICACION', why: '"es decir" reformula lo anterior, no marca el último paso.' }
    ],
    rule: 'Secuencia: primero / en primer lugar → luego / después → finalmente / por último.',
    hint: 'Marca el último paso de la lista.'
  }
] as const;

const ANALOGY_BANK = [
  {
    prompt: 'Completa la analogía verbal: **MÉDICO es a HOSPITAL como DOCENTE es a _____**',
    correct: 'ESCUELA',
    why: 'Correcto: relación Profesional ↔ Lugar de trabajo habitual.',
    wrongs: [
      { text: 'PIZARRA', trap: 'RELACION_INSTRUMENTO', why: 'La pizarra es una herramienta, no el lugar de trabajo.' },
      { text: 'ALUMNO', trap: 'RELACION_SUJETO', why: 'El alumno es el destinatario, equivalente a "paciente", no a "hospital".' },
      { text: 'LIBRO', trap: 'RELACION_INSTRUMENTO', why: 'El libro es un recurso didáctico, no el recinto.' }
    ],
    rule: 'En analogías, identifica primero la relación exacta (Agente → Lugar, Parte → Todo, Causa → Efecto).',
    hint: '¿Dónde trabaja el médico? En el hospital. ¿Dónde trabaja el docente?'
  },
  {
    prompt: 'Elige el **sinónimo** más preciso de la palabra **"EFÍMERO"**:',
    correct: 'Pasajero',
    why: 'Correcto: "efímero" significa de corta duración o pasajero.',
    wrongs: [
      { text: 'Eterno', trap: 'ANTONIMO_TRAMPA', why: '"Eterno" es el ANTÓNIMO (significado opuesto), trampa clásica de examen.' },
      { text: 'Gigantesco', trap: 'SIN_RELACION', why: 'No guarda relación con la duración en el tiempo.' },
      { text: 'Constante', trap: 'ANTONIMO_TRAMPA', why: 'Lo constante permanece; lo efímero dura muy poco.' }
    ],
    rule: 'En preguntas de sinónimos, descarta de inmediato el antónimo trampa.',
    hint: 'Piensa en algo que dura apenas un instante, como una estrella fugaz.'
  },
  {
    prompt: 'Completa la analogía verbal: **PÁGINA es a LIBRO como TECLA es a _____**',
    correct: 'TECLADO',
    why: 'Correcto: relación Parte → Todo (la página es parte del libro; la tecla es parte del teclado).',
    wrongs: [
      { text: 'DEDO', trap: 'RELACION_AGENTE', why: 'El dedo presiona la tecla, pero no es el "todo" al que pertenece.' },
      { text: 'LETRA', trap: 'RELACION_PRODUCTO', why: 'La letra es lo que produce la tecla, no el objeto completo.' },
      { text: 'PANTALLA', trap: 'SIN_RELACION', why: 'La pantalla es otra parte distinta de la computadora.' }
    ],
    rule: 'Verifica siempre el tipo de relación (aquí: Parte → Todo) y el mismo orden.',
    hint: 'Muchas páginas forman un libro; muchas teclas forman un...'
  },
  {
    prompt: 'Elige el **antónimo** (significado opuesto) de **"ALTRUISTA"**:',
    correct: 'Egoísta',
    why: 'Correcto: altruista es quien busca el bien de los demás sin interés propio; su opuesto es egoísta.',
    wrongs: [
      { text: 'Generoso', trap: 'SINONIMO_TRAMPA', why: 'Generoso es SINÓNIMO de altruista, no antónimo.' },
      { text: 'Solidario', trap: 'SINONIMO_TRAMPA', why: 'Solidario también es sinónimo.' },
      { text: 'Alto', trap: 'PALABRA_PARECIDA', why: 'Trampa fonética: altruista no tiene relación con altura.' }
    ],
    rule: 'Lee bien si la pregunta pide SINÓNIMO (igual) o ANTÓNIMO (opuesto).',
    hint: 'Altruista = solidario y generoso; busca su contrario.'
  },
  {
    prompt: 'Completa la analogía verbal: **TERMÓMETRO es a TEMPERATURA como BALANZA es a _____**',
    correct: 'MASA',
    why: 'Correcto: relación Instrumento de medición → Magnitud que mide.',
    wrongs: [
      { text: 'METRO', trap: 'UNIDAD_INCORRECTA', why: 'El metro mide longitud, no masa.' },
      { text: 'PRECIO', trap: 'CONCEPTO_CRUZADO', why: 'La balanza mide masa, no dinero.' },
      { text: 'MERCADO', trap: 'RELACION_LUGAR', why: 'El mercado es un lugar, no la magnitud medida.' }
    ],
    rule: 'Instrumento → Magnitud medida (reloj:tiempo :: termómetro:temperatura :: balanza:masa).',
    hint: '¿Qué magnitud física mide una balanza?'
  }
] as const;

const EXTRA_LENG_BANKS: Record<string, ReadonlyArray<{
  readonly prompt: string;
  readonly correct: string;
  readonly why: string;
  readonly wrongs: ReadonlyArray<{ readonly text: string; readonly trap: string; readonly why: string }>;
  readonly rule: string;
  readonly hint: string;
}>> = {
  LENG_SILABAS_DIPTONGO_HIATO: [
    {
      prompt: '¿Qué palabra contiene un **hiato acentual** (una vocal cerrada tónica junto a una abierta)?',
      correct: 'Ma-rí-a',
      why: 'Correcto: en Ma-rí-a la "í" tónica se separa de la "a" abierta formando hiato.',
      wrongs: [
        { text: 'cie-lo', trap: 'DIPTONGO', why: 'En "cielo", la "i" no lleva fuerza y se une a la "e" (diptongo).' },
        { text: 'puer-ta', trap: 'DIPTONGO', why: 'En "puerta", "ue" permanece unido en una sola sílaba.' },
        { text: 'ciu-dad', trap: 'DIPTONGO', why: '"iu" son dos vocales cerradas juntas (diptongo).' }
      ],
      rule: 'Abiertas: a, e, o · Cerradas: i, u. Cerrada tónica (í, ú) + abierta = Hiato.',
      hint: 'Busca la palabra donde la "i" o la "u" lleva tilde y rompe la unión.'
    },
    {
      prompt: '¿Cuál es la separación silábica correcta de **"teatro"**?',
      correct: 'te-a-tro (hiato simple)',
      why: 'Correcto: "e" y "a" son dos vocales abiertas, por eso siempre se separan en sílabas distintas.',
      wrongs: [
        { text: 'tea-tro', trap: 'UNION_INDEBIDA', why: 'Dos vocales abiertas (a, e, o) nunca forman diptongo.' },
        { text: 'te-at-ro', trap: 'CORTE_ERRONEO', why: 'El grupo "tr" nunca se separa.' },
        { text: 't-ea-tro', trap: 'CORTE_ERRONEO', why: 'Una consonante sola no forma sílaba.' }
      ],
      rule: 'Vocal abierta + vocal abierta = HIATO (se separan siempre).',
      hint: '¿"e" y "a" son ambas vocales abiertas?'
    }
  ],
  LENG_SIGNOS_PUNTUACION: [
    {
      prompt: '¿Cuál oración está puntuada **correctamente**?',
      correct: 'Los estudiantes aprobaron el examen de Física.',
      why: 'Correcto: jamás se coloca coma entre el sujeto y el verbo principal.',
      wrongs: [
        { text: 'Los estudiantes, aprobaron el examen de Física.', trap: 'COMA_CRIMINAL', why: 'Error clásico: la coma separa indebidamente el sujeto del verbo.' },
        { text: 'Compré pan, leche, y queso.', trap: 'COMA_Y', why: 'En enumeraciones simples no va coma antes de "y".' },
        { text: 'Hola Mateo como estás.', trap: 'FALTA_SIGNOS', why: 'Falta la coma vocativa y los signos de interrogación.' }
      ],
      rule: 'PROHIBIDO poner coma entre el Sujeto y el Verbo.',
      hint: 'Elimina la coma que parte a la mitad al sujeto y al verbo.'
    }
  ],
  LENG_MAYUSCULAS_SIGNOS: [
    {
      prompt: 'Elige la oración que usa **correctamente** las mayúsculas en español:',
      correct: 'Hoy es lunes 4 de mayo en La Paz, Bolivia.',
      why: 'Correcto: días de la semana y meses van en minúscula; nombres propios en mayúscula.',
      wrongs: [
        { text: 'Hoy es Lunes 4 de Mayo en la paz, Bolivia.', trap: 'INFLUENCIA_INGLES', why: 'En español "lunes" y "mayo" van en minúscula, y "La Paz" en mayúscula.' },
        { text: 'hoy es lunes 4 de mayo en La Paz, Bolivia.', trap: 'INICIO_MINUSCULA', why: 'Toda oración inicia con mayúscula.' },
        { text: 'Hoy es Lunes 4 de mayo en la Paz, bolivia.', trap: 'PROPIO_MINUSCULA', why: '"Bolivia" y "La Paz" son nombres propios.' }
      ],
      rule: 'Nombres propios = Mayúscula · Días, meses y estaciones = minúscula.',
      hint: 'Solo los nombres propios e inicio de oración llevan mayúscula.'
    }
  ],
  LENG_CATEGORIAS_GRAMATICALES: [
    {
      prompt: 'En la oración **"El atleta veloz corre rápido"**, ¿qué categoría gramatical es **"rápido"**?',
      correct: 'Adverbio (modifica al verbo "corre")',
      why: 'Correcto: "veloz" describe al sustantivo (adjetivo), mientras "rápido" modifica al verbo (adverbio).',
      wrongs: [
        { text: 'Sustantivo', trap: 'CONCEPTO_CRUZADO', why: 'El sustantivo es "atleta".' },
        { text: 'Adjetivo', trap: 'CONCEPTO_CRUZADO', why: 'El adjetivo es "veloz" (califica a atleta).' },
        { text: 'Verbo', trap: 'CONCEPTO_CRUZADO', why: 'El verbo es "corre".' }
      ],
      rule: 'Adjetivo acompaña al sustantivo · Adverbio modifica al verbo (y es invariable).',
      hint: 'Pregunta: ¿está describiendo al atleta o a cómo corre?'
    }
  ],
  LENG_SUJETO_PREDICADO: [
    {
      prompt: 'En la oración **"Llegaron alegres al campamento los estudiantes"**, ¿cuál es el **sujeto**?',
      correct: 'los estudiantes',
      why: 'Correcto: preguntamos al verbo ¿Quiénes llegaron? → "los estudiantes".',
      wrongs: [
        { text: 'al campamento', trap: 'COMPLEMENTO', why: 'Es un complemento de lugar (¿adónde?).' },
        { text: 'alegres', trap: 'MODIFICADOR', why: 'Indica cómo llegaron.' },
        { text: 'Llegaron', trap: 'VERBO', why: 'Es el núcleo del predicado (el verbo).' }
      ],
      rule: 'Pregunta al verbo: ¿Quién(es) realizan la acción? El sujeto puede estar al final.',
      hint: 'No busques siempre al inicio: pregúntale al verbo "llegaron".'
    }
  ],
  LENG_ORACION_COMPUESTA: [
    {
      prompt: '¿Por qué **"Estudié bastante y aprobé el examen"** es una oración **compuesta**?',
      correct: 'Porque tiene 2 verbos conjugados (estudié, aprobé)',
      why: 'Correcto: cada verbo conjugado forma una proposición unida por el nexo "y".',
      wrongs: [
        { text: 'Porque es muy larga', trap: 'CONCEPTO_CRUZADO', why: 'La longitud no define si es compuesta, sino el número de verbos conjugados.' },
        { text: 'Porque tiene un adjetivo', trap: 'CONCEPTO_CRUZADO', why: 'Las oraciones simples también pueden tener adjetivos.' },
        { text: 'Porque lleva punto final', trap: 'CONCEPTO_CRUZADO', why: 'Todas las oraciones llevan punto.' }
      ],
      rule: '1 verbo conjugado = Simple · 2 o más verbos conjugados = Compuesta.',
      hint: 'Cuenta cuántos verbos conjugados aparecen.'
    }
  ],
  LENG_COMPRENSION_INFERENCIA: [
    {
      prompt: 'Texto: *"Sara salió con paraguas, bufanda y botas de lluvia."* ¿Qué es una **inferencia** válida?',
      correct: 'Está lloviendo o hace frío afuera',
      why: 'Correcto: aunque no está escrito literal, las pistas del texto permiten deducirlo lógicamente.',
      wrongs: [
        { text: 'Sara se fue a la piscina', trap: 'CONTRADICCION', why: 'Nadie lleva paraguas y bufanda a la piscina.' },
        { text: 'Sara olvidó su abrigo', trap: 'SIN_BASE', why: 'No hay ninguna pista de que haya olvidado nada.' },
        { text: 'Es el día más caluroso del año', trap: 'CONTRADICCION', why: 'Contradice el uso de bufanda y botas de lluvia.' }
      ],
      rule: 'Inferencia = pista del texto + deducción lógica (no inventar sin pistas).',
      hint: '¿Para qué clima te pondrías bufanda y botas de lluvia?'
    }
  ],
  LENG_TILDACION_ESPECIAL: [
    {
      prompt: '¿Cuál de las siguientes oraciones aplica **correctamente** la tildación especial (hiato, monosílabos y adverbios en `-mente`)?',
      correct: 'Ella fue fácilmente al mercado y compró fruta por 15 Bs.',
      why: 'Correcto: "fue" es monosílabo sin tilde; "fácilmente" conserva la tilde de "fácil".',
      wrongs: [
        { text: 'Ella fué facilmente al mercado y compró fruta.', trap: 'MONOSILABO_CON_TILDE', why: '"Fue", "fui", "dio", "vio" NUNCA llevan tilde; "fácilmente" sí conserva su tilde.' },
        { text: 'El pais vio el eclipse rapidamente.', trap: 'HIATO_SIN_TILDE', why: '"país" lleva tilde por hiato acentual y "rápidamente" conserva la tilde de "rápida".' },
        { text: 'Esto es para tí, dijo Sofía.', trap: 'MONOSILABO_CON_TILDE', why: 'El pronombre "ti" es monosílabo y NUNCA lleva tilde.' }
      ],
      rule: 'Hiato acentual = tilde siempre · Monosílabos (fue, vio, dio, ti) = SIN tilde · -mente = conserva la tilde del adjetivo.',
      hint: 'Revisa si "fue" o "ti" tienen tilde indebida y si el adjetivo original de "-mente" llevaba tilde.'
    },
    {
      prompt: '¿Qué adverbio terminado en **-mente** está tildado **correctamente**?',
      correct: 'cortésmente',
      why: 'Correcto: el adjetivo "cortés" lleva tilde (aguda en s), por eso "cortésmente" la conserva.',
      wrongs: [
        { text: 'felízmente', trap: 'TILDE_INDEBIDA', why: '"feliz" es aguda en z y NO lleva tilde, así que "felizmente" tampoco.' },
        { text: 'rapidamente', trap: 'FALTA_TILDE', why: '"rápida" es esdrújula (lleva tilde), así que "rápidamente" la conserva.' },
        { text: 'suávemente', trap: 'TILDE_INDEBIDA', why: '"suave" es grave en vocal (sin tilde), así que "suavemente" va sin tilde.' }
      ],
      rule: 'Los adverbios en -mente conservan la tilde SOLO si el adjetivo original la tenía.',
      hint: 'Quítale el "-mente" y pregúntate: ¿el adjetivo solo lleva tilde?'
    }
  ],
  LENG_GRAFEMAS_BV: [
    {
      prompt: '¿Cuál de estas palabras está escrita **correctamente** con **B** o **V**?',
      correct: 'estuve',
      why: 'Correcto: los pretéritos "estuve", "anduve" y "tuve" siempre se escriben con V.',
      wrongs: [
        { text: 'estube', trap: 'GRAFEMA_BV', why: 'Trampa clásica: "estar", "andar" y "tener" en pasado van con V (estuve, anduve, tuve).' },
        { text: 'canbio', trap: 'GRAFEMA_MB', why: 'Después de M siempre se escribe B ("cambio").' },
        { text: 'imbierno', trap: 'GRAFEMA_NV', why: 'Después de N siempre se escribe V ("invierno").' }
      ],
      rule: 'mb / bl / br / -aba / -bilidad → B · nv / estuve-anduve-tuve → V.',
      hint: 'Recuerda: M va con B ("cambio") y N va con V ("invierno").'
    },
    {
      prompt: 'Elige la oración donde TODAS las palabras con **B/V** están bien escritas:',
      correct: 'Mateo caminaba con amabilidad bajo la lluvia en invierno.',
      why: 'Correcto: "caminaba" (-aba con B), "amabilidad" (-bilidad con B), "invierno" (nv con V).',
      wrongs: [
        { text: 'Mateo caminava con amavilidad en imbierno.', trap: 'GRAFEMA_BV', why: 'Terminación -aba y -bilidad van con B; tras N va V.' },
        { text: 'Andube buscando un regalo de 20 Bs.', trap: 'GRAFEMA_BV', why: 'Se escribe "anduve" con V.' },
        { text: 'El perro es carníboro y come carne.', trap: 'GRAFEMA_IVORO', why: 'Las palabras terminadas en -ívoro/-ívora van con V (carnívoro), excepto víbora.' }
      ],
      rule: 'Terminaciones -aba del pasado y -bilidad siempre se escriben con B.',
      hint: 'Busca los pasados terminados en -aba y las palabras con -bilidad.'
    }
  ],
  LENG_GRAFEMAS_GJH_RRR: [
    {
      prompt: '¿Qué opción tiene TODAS las palabras bien escritas con **G, J, H, R/RR**?',
      correct: 'proteger, garaje, huevo, alrededor',
      why: 'Correcto: -ger con G (proteger), -aje con J (garaje), hue- con H (huevo) y una sola R tras L (alrededor).',
      wrongs: [
        { text: 'protejer, garage, uevo, alrrededor', trap: 'GRAFEMA_GJH', why: 'Tiene 4 errores: proteger (G), garaje (J), huevo (H) y alrededor (una R).' },
        { text: 'teger, viaje, hielo, perro', trap: 'EXCEPCION_GJH', why: '"tejer" y "crujir" son excepciones y se escriben con J.' },
        { text: 'dirigir, coraje, ielo, ferrocarril', trap: 'FALTA_H', why: '"hielo" empieza con hie- y lleva H inicial.' }
      ],
      rule: '-ger/-gir → G (salvo tejer/crujir) · -aje → J · hie-/hue- → H · RR solo entre vocales.',
      hint: 'Recuerda: tras L, N o S ("alrededor", "enredar", "Israel") se escribe una sola R.'
    }
  ],
  LENG_PORQUE_SINO: [
    {
      prompt: 'Completa correctamente: **"¿___ no compraste el libro?" — "___ ahorraré esos 40 Bs, ___ me quedaré sin pasaje."**',
      correct: 'Por qué / Porque / si no',
      why: 'Correcto: "¿Por qué?" pregunta; "Porque" explica la causa; "si no" indica condición negativa (= si acaso no ahorro).',
      wrongs: [
        { text: 'Porque / Por qué / sino', trap: 'CONCEPTO_CRUZADO', why: 'En pregunta va separado y con tilde ("Por qué"), y en condición va "si no".' },
        { text: 'Porqué / Porque / sino', trap: 'CONCEPTO_CRUZADO', why: '"porqué" junto y con tilde es sustantivo ("el porqué"), no sirve para preguntar.' },
        { text: 'Por qué / Por que / si no', trap: 'CONCEPTO_CRUZADO', why: 'Para responder causa se usa "porque" junto y sin tilde.' }
      ],
      rule: '¿Por qué? (pregunta) · porque (causa) · el porqué (el motivo) · sino (contraste) · si no (condición).',
      hint: 'Prueba meter "acaso" en el último espacio: "si (acaso) no me quedaré...".'
    },
    {
      prompt: '¿En qué oración está bien usado **"sino"** (junto)?',
      correct: 'No quiero una gaseosa, sino un refresco de mocochinchi.',
      why: 'Correcto: "sino" contrapone dos ideas ("no X, sino Y").',
      wrongs: [
        { text: 'Sino estudias hoy, te costará el examen.', trap: 'SINO_CONDICION', why: 'Ahí expresa condición ("si acaso no estudias"), debe ir separado: "Si no".' },
        { text: 'Te presto 10 Bs sino tienes cambio.', trap: 'SINO_CONDICION', why: 'Es condición negativa: debe escribirse "si no tienes".' },
        { text: 'No sé el sino de tu pregunta.', trap: 'CONCEPTO_CRUZADO', why: 'Para "el motivo" se usa "el porqué".' }
      ],
      rule: 'Usa "sino" para contraponer (= pero sí); usa "si no" para condición.',
      hint: '¿Puedes reemplazarlo por "si acaso no"? Si sí, va separado.'
    }
  ],
  LENG_DOS_PUNTOS_COMILLAS: [
    {
      prompt: '¿Qué oración usa **correctamente** los dos puntos y las comillas?',
      correct: 'La directora anunció: "La entrada cuesta 5 Bs".',
      why: 'Correcto: los dos puntos introducen la cita textual y las comillas encierran las palabras exactas.',
      wrongs: [
        { text: 'La directora anunció,: "La entrada cuesta 5 Bs".', trap: 'COMA_TRAS_DOS_PUNTOS', why: 'Nunca se escribe coma después de dos puntos.' },
        { text: 'Compré: cuadernos, lápices y borradores.', trap: 'DOS_PUNTOS_INDEBIDOS', why: 'No se ponen dos puntos directamente entre el verbo ("compré") y su objeto sin un término anunciador ("tres útiles:").' },
        { text: 'Querida mamá, te escribo desde Tarija.', trap: 'SALUDO_CARTA', why: 'En encabezados de cartas tras el saludo se usan dos puntos ("Querida mamá:"), no coma.' }
      ],
      rule: 'Dos puntos anuncian citas, saludos de carta o listas con palabra anunciadora. Nunca uses coma tras dos puntos.',
      hint: 'Revisa que no haya coma junto a los dos puntos ni dos puntos cortando verbo y objeto.'
    }
  ],
  LENG_SIGLAS_NUMEROS: [
    {
      prompt: '¿Cuál de las siguientes expresiones respeta las normas de **abreviaturas, símbolos y siglas**?',
      correct: 'El pasaje cuesta 15 Bs y viajamos 12 km hasta las ONG.',
      why: 'Correcto: los símbolos ("Bs", "km") no llevan punto ni "-s" de plural, y las siglas ("ONG") no llevan plural gráfico "-s".',
      wrongs: [
        { text: 'El pasaje cuesta 15 Bss. y viajamos 12 kms.', trap: 'SIMBOLO_CON_PUNTO', why: 'Los símbolos internacionales (Bs, km, kg) jamás llevan punto ni "-s".' },
        { text: 'Las ONGs de Bolivia organizaron el evento.', trap: 'SIGLA_PLURAL', why: 'En español las siglas no añaden "-s" al final; el plural lo marca el artículo ("las ONG").' },
        { text: 'Lee la pag 14 del libro del Dr Pérez.', trap: 'ABREVIATURA_SIN_PUNTO', why: 'Las abreviaturas ("pág.", "Dr.") siempre llevan punto y conservan la tilde si la tenían.' }
      ],
      rule: 'Abreviatura = con punto (Dr., pág.) · Símbolo = sin punto ni s (Bs, km) · Sigla = sin puntos ni -s (las ONG).',
      hint: 'Distingue entre abreviaturas (Dr., Ud.) y símbolos (Bs, km).'
    }
  ],
  LENG_ADJETIVO_PRONOMBRE: [
    {
      prompt: 'En **"Mi mochila azul pesa poco, pero la tuya es más grande"**, ¿qué función cumplen **"Mi"** y **"tuya"**?',
      correct: '"Mi" es determinante posesivo; "tuya" es pronombre posesivo',
      why: 'Correcto: "Mi" acompaña al sustantivo "mochila" (determinante); "tuya" reemplaza a "tu mochila" (pronombre).',
      wrongs: [
        { text: 'Ambos son adjetivos calificativos', trap: 'CONCEPTO_CRUZADO', why: 'El adjetivo calificativo aquí es "azul" y "grande".' },
        { text: '"Mi" es pronombre y "tuya" es adverbio', trap: 'CONCEPTO_CRUZADO', why: '"Mi" (sin tilde) acompaña a un sustantivo, no lo reemplaza.' },
        { text: 'Ambos son sustantivos', trap: 'CONCEPTO_CRUZADO', why: 'El único sustantivo explícito es "mochila".' }
      ],
      rule: 'Determinante = acompaña al sustantivo · Pronombre = reemplaza al sustantivo.',
      hint: 'Mira si la palabra tiene un sustantivo al lado o si está sustituyéndolo.'
    }
  ],
  LENG_VERBO_TIEMPOS_MODOS: [
    {
      prompt: 'En la oración **"Ojalá ganemos el torneo de debate este sábado"**, ¿en qué **modo verbal** está **"ganemos"**?',
      correct: 'Modo Subjuntivo (expresa deseo)',
      why: 'Correcto: el modo Subjuntivo expresa deseos, dudas o posibilidades (introducido por "ojalá").',
      wrongs: [
        { text: 'Modo Indicativo (hecho real)', trap: 'MODO_VERBAL', why: 'En Indicativo sería un hecho confirmado: "Ganamos el torneo".' },
        { text: 'Modo Imperativo (orden)', trap: 'MODO_VERBAL', why: 'El Imperativo da órdenes directas ("¡Ganen el torneo!").' },
        { text: 'Verboide en infinitivo', trap: 'MODO_VERBAL', why: 'El infinitivo sería "ganar" (sin persona ni número).' }
      ],
      rule: 'Indicativo = realidad · Subjuntivo = deseo/duda ("ojalá...") · Imperativo = orden.',
      hint: 'Fíjate en la palabra "Ojalá": ¿expresa un hecho seguro o un deseo?'
    }
  ],
  LENG_VERBOIDES_ADVERBIO: [
    {
      prompt: '¿Qué oración usa **correctamente** los **adverbios** (palabras invariables)?',
      correct: 'Los atletas están medio cansados, pero corren rápido.',
      why: 'Correcto: "medio" y "rápido" funcionan como adverbios y son invariables (no cambian a "medios" ni "rápidos").',
      wrongs: [
        { text: 'Los atletas están medios cansados.', trap: 'ADVERBIO_PLURALIZADO', why: 'Cuando "medio" modifica a un adjetivo ("cansados"), es adverbio y NO lleva plural.' },
        { text: 'Las chicas llegaron bastantes contentas.', trap: 'ADVERBIO_PLURALIZADO', why: '"bastante" como adverbio de cantidad no lleva "-s" ("bastante contentas").' },
        { text: 'Ellos hablan demasiados fuerte.', trap: 'ADVERBIO_PLURALIZADO', why: '"demasiado" modificando a "fuerte" es adverbio invariable.' }
      ],
      rule: 'El adverbio es invariable: nunca cambia de género ni de número.',
      hint: 'Si modifica a un verbo o adjetivo, no le agregues "-s" de plural.'
    }
  ],
  LENG_CONCORDANCIA_GRAMATICAL: [
    {
      prompt: '¿Cuál de las siguientes oraciones tiene **concordancia gramatical correcta**?',
      correct: 'Hubo muchos descuentos de 10 Bs y la gente aplaudió.',
      why: 'Correcto: "haber" impersonal siempre va en singular ("hubo"), y "la gente" (colectivo singular) lleva verbo en singular ("aplaudió").',
      wrongs: [
        { text: 'Hubieron muchos descuentos de 10 Bs en la feria.', trap: 'HABER_PLURAL', why: 'Error clásico: "haber" impersonal nunca se pluraliza ("hubo", no "hubieron").' },
        { text: 'La gente aplaudieron al final de la obra.', trap: 'COLECTIVO_PLURAL', why: '"La gente" es singular aunque agrupe personas; el verbo debe ser singular ("aplaudió").' },
        { text: 'El águila blanco voló sobre el Illimani.', trap: 'GENERO_FEMENINO', why: '"Águila" es femenino (usa "el" solo en singular por fonética), el adjetivo debe ir en femenino ("blanca").' }
      ],
      rule: 'Haber impersonal = siempre singular (hubo, habrá) · Colectivo singular = verbo en singular · "el agua/águila" = adjetivo femenino.',
      hint: 'Recuerda que "hubo" nunca se convierte en "hubieron" cuando significa existir.'
    }
  ],
  LENG_COMPLEMENTOS_VERBO: [
    {
      prompt: 'En **"Sofía entregó los cuadernos a su compañero ayer"**, ¿cuál es el **Objeto Directo (OD)** y cuál el **Objeto Indirecto (OI)**?',
      correct: 'OD: los cuadernos · OI: a su compañero',
      why: 'Correcto: ¿Qué entregó? "los cuadernos" (OD: los entregó). ¿A quién? "a su compañero" (OI: le entregó). "Ayer" es CC de tiempo.',
      wrongs: [
        { text: 'OD: a su compañero · OI: los cuadernos', trap: 'OD_OI_INVERTIDOS', why: 'Están invertidos: lo entregado directamente es el OD; quien lo recibe es el OI.' },
        { text: 'OD: ayer · OI: los cuadernos', trap: 'CC_CONFUNDIDO', why: '"Ayer" responde a ¿cuándo?, es Complemento Circunstancial de Tiempo.' },
        { text: 'OD: Sofía · OI: entregó', trap: 'SUJETO_CONFUNDIDO', why: '"Sofía" es el sujeto y "entregó" es el núcleo del predicado.' }
      ],
      rule: 'OD = ¿Qué? (lo/la/los/las) · OI = ¿A quién / Para quién? (le/les) · CC = dónde, cuándo, cómo.',
      hint: 'Prueba reemplazar por "los" (OD) y "le" (OI): "Sofía se los entregó".'
    }
  ],
  LENG_ORACION_SUBORDINADA: [
    {
      prompt: '¿Qué oración emplea **correctamente** el relativo en la proposición **subordinada**?',
      correct: 'Leí el libro cuyo autor nació en Potosí.',
      why: 'Correcto: "cuyo" expresa posesión ("el autor del libro") y concuerda con "autor".',
      wrongs: [
        { text: 'Leí el libro que su autor nació en Potosí.', trap: 'QUESUISMO', why: 'Error llamado "quesuismo": nunca digas "que su", reemplázalo por "cuyo/cuya".' },
        { text: 'El cuaderno quien compré costó 15 Bs.', trap: 'RELATIVO_PERSONA', why: '"Quien" solo se usa para personas; para objetos usa "que" o "el cual".' },
        { text: 'La casa donde su techo es rojo es mía.', trap: 'RELATIVO_INCORRECTO', why: 'Debe ser "La casa cuyo techo es rojo...".' }
      ],
      rule: '"Cuyo/cuya" indica posesión (evita "que su"). "Quien" se refiere solo a personas.',
      hint: 'Si quieres expresar "de quien / del cual", usa "cuyo".'
    }
  ],
  LENG_VICIOS_REDACCION: [
    {
      prompt: '¿Cuál de las siguientes oraciones está **libre** de vicios de redacción (dequeísmo y redundancia)?',
      correct: 'Pienso que debemos subir las gradas con calma.',
      why: 'Correcto: "Pienso ESO" → "Pienso que..." (sin dequeísmo) y "subir las gradas" (sin redundar "subir arriba").',
      wrongs: [
        { text: 'Pienso de que debemos subir arriba.', trap: 'DEQUEISMO_Y_PLEONASMO', why: 'Tiene dos vicios: dequeísmo ("pienso de que") y pleonasmo ("subir arriba").' },
        { text: 'Salgamos afuera en un lapso de tiempo breve.', trap: 'PLEONASMO', why: '"Salir afuera" y "lapso de tiempo" son redundancias innecesarias.' },
        { text: 'Me alegra de que hayas aprobado.', trap: 'DEQUEISMO', why: 'Prueba de ESO: "Me alegra ESO" (no "de eso") → "Me alegra que hayas aprobado".' }
      ],
      rule: 'Prueba del Dequeísmo: sustituye la frase por "ESO". Si encaja "ESO", usa "que"; si encaja "DE ESO", usa "de que".',
      hint: 'Aplica la prueba de "ESO": ¿dices "Pienso eso" o "Pienso de eso"?'
    }
  ],
  LENG_DETERMINANTES: [
    {
      prompt: '¿Qué oración usa **correctamente** un **determinante numeral ordinal**?',
      correct: 'Sofía obtuvo el undécimo lugar en la olimpiada de Lenguaje.',
      why: 'Correcto: para orden (11.°) se usa el ordinal "undécimo" o "decimoprimero".',
      wrongs: [
        { text: 'Sofía obtuvo el onceavo lugar en la olimpiada.', trap: 'PARTITIVO_POR_ORDINAL', why: '"Onceavo" es partitivo (1/11 de un todo), no sirve para orden.' },
        { text: 'Vivo en el doceavo piso del edificio.', trap: 'PARTITIVO_POR_ORDINAL', why: 'Debe decirse "duodécimo" o "decimosegundo" piso.' },
        { text: 'Es la primer vez que gasto 10 Bs aquí.', trap: 'APOCOPE_FEMENINA', why: 'Delante de sustantivo femenino ("vez") no se apocopa: "la primera vez".' }
      ],
      rule: 'Ordinal = orden (undécimo, duodécimo) · Partitivo = fracción (onceavo = 1/11) · "primera vez", no "primer vez".',
      hint: '¿Indica orden de llegada o una fracción de pizza?'
    }
  ],
  LENG_PRONOMBRES: [
    {
      prompt: '¿Cuál de estas oraciones emplea **correctamente** el pronombre personal?',
      correct: 'Siéntate detrás de mí y ven conmigo a comprar fruta de 5 Bs.',
      why: 'Correcto: se dice "detrás de mí" (preposición + pronombre tónico) y "conmigo".',
      wrongs: [
        { text: 'Siéntate detrás mío y ven con mí.', trap: 'POSESIVO_CON_ADVERBIO', why: 'Error frecuente: no se dice "detrás mío", sino "detrás de mí"; "con + mí" se fusiona en "conmigo".' },
        { text: 'El cuaderno está cerca tuyo, Mateo.', trap: 'POSESIVO_CON_ADVERBIO', why: 'Lo correcto es "cerca de ti".' },
        { text: 'Esto es para tí, dijo la profesora.', trap: 'TILDE_EN_TI', why: 'El pronombre "ti" es monosílabo y NUNCA lleva tilde.' }
      ],
      rule: 'Detrás de mí / cerca de ti / delante de él (NO "detrás mío") · "Conmigo", "contigo", "consigo" · "Ti" nunca lleva tilde.',
      hint: 'Los adverbios de lugar ("detrás", "cerca") se construyen con "de + pronombre".'
    }
  ],
  LENG_MODOS_IRREGULARES: [
    {
      prompt: '¿Qué oración conjuga **correctamente** los verbos irregulares?',
      correct: 'El resultado me satisfizo y ojalá quepan todos los libros.',
      why: 'Correcto: "satisfacer" sigue el modelo de "hacer" ("hizo" → "satisfizo"), y "caber" en presente de subjuntivo es "quepan".',
      wrongs: [
        { text: 'El resultado me satisfació bastante.', trap: 'REGULARIZACION_INCORRECTA', why: 'Error clásico: no es "satisfació", sino "satisfizo".' },
        { text: 'Yo no cabo en este asiento del bus.', trap: 'REGULARIZACION_INCORRECTA', why: 'El presente de "caber" en 1.ª persona es "yo quepo".' },
        { text: 'Él andó caminando toda la tarde.', trap: 'REGULARIZACION_INCORRECTA', why: 'El pretérito de "andar" es "anduve / anduvo".' }
      ],
      rule: 'Satisfacer = modelo de hacer (satisfizo) · Caber = yo quepo / ojalá quepan · Andar = anduve / anduvo.',
      hint: 'Piensa en cómo conjugas el verbo "hacer": si dices "hizo", entonces es "satisfizo".'
    }
  ],
  LENG_ADVERBIOS: [
    {
      prompt: '¿Cuál de las siguientes oraciones respeta que el **adverbio** es invariable?',
      correct: 'Las estudiantes están medio cansadas, pero hablan muy claro.',
      why: 'Correcto: "medio" y "claro" funcionan como adverbios y no cambian a plural ni femenino.',
      wrongs: [
        { text: 'Las estudiantes están medias cansadas.', trap: 'ADVERBIO_PLURALIZADO', why: '"Medio" modificando a un adjetivo es adverbio invariable ("medio cansadas").' },
        { text: 'Llegaron bastantes contentos del paseo.', trap: 'ADVERBIO_PLURALIZADO', why: 'Como adverbio de cantidad es "bastante contentos", sin "-s".' },
        { text: 'Son puras excusas y hablan demasiados rápido.', trap: 'ADVERBIO_PLURALIZADO', why: '"Demasiado" modificando a "rápido" es adverbio invariable.' }
      ],
      rule: 'El adverbio es 100% invariable: nunca toma plural ni femenino.',
      hint: 'Si modifica a un adjetivo o a un verbo, quítale la "-s" del plural.'
    }
  ],
  LENG_PREPOSICIONES_CONJUNCIONES: [
    {
      prompt: '¿Qué oración usa **correctamente** las conjunciones y preposiciones?',
      correct: 'Sofía e Inés pagaron 7 u 8 Bs con base en la lista oficial.',
      why: 'Correcto: "y" cambia a "e" ante "Inés", "o" cambia a "u" ante "ocho", y la locución culta es "con base en".',
      wrongs: [
        { text: 'Sofía y Inés pagaron 7 o 8 Bs en base a la lista.', trap: 'CACOFONIA_Y_EN_BASE_A', why: 'Tiene tres fallos: debe ser "e Inés", "u ocho" y "con base en".' },
        { text: 'Mezclamos agua e hielo en el vaso.', trap: 'HIPERCORRECCION_HIE', why: 'Ante "hie-" (que suena /ye/, no /i/) NO se cambia: se dice "agua y hielo".' },
        { text: 'De acuerdo a las reglas, no hay paso.', trap: 'PREPOSICION_INCORRECTA', why: 'Con cosas o normas se dice "de acuerdo con las reglas".' }
      ],
      rule: 'y → e ante i/hi (salvo hie-) · o → u ante o/ho · Di "con base en" y "de acuerdo con".',
      hint: 'Recuerda que ante "ocho" va "u", y ante "Inés" va "e".'
    }
  ],
  LENG_PREDICADO_VOZ: [
    {
      prompt: 'En **"Las entradas de 15 Bs fueron vendidas por Mateo"**, ¿qué tipo de voz y qué estructura tiene?',
      correct: 'Voz pasiva (el sujeto "Las entradas" recibe la acción)',
      why: 'Correcto: el verbo "ser" + participio ("fueron vendidas") + agente ("por Mateo") forma la voz pasiva.',
      wrongs: [
        { text: 'Voz activa con Predicado Nominal', trap: 'VOZ_CONFUNDIDA', why: 'En voz activa sería "Mateo vendió las entradas".' },
        { text: 'Predicado Nominal con Atributo "vendidas"', trap: 'ATRIBUTO_CONFUNDIDO', why: '"Fueron vendidas por Mateo" es una acción en voz pasiva, no un estado copulativo.' },
        { text: 'Oración impersonal sin sujeto', trap: 'SUJETO_PACIENTE', why: 'Sí tiene sujeto paciente: "Las entradas de 15 Bs".' }
      ],
      rule: 'Voz Pasiva = sujeto paciente + ser + participio + (por + agente) · Predicado Nominal = ser/estar/parecer + Atributo.',
      hint: 'Pregunta: ¿las entradas venden algo o son vendidas por alguien?'
    }
  ],
  LENG_YUXTAPUESTAS: [
    {
      prompt: '¿Cuál de las siguientes es una **oración compuesta yuxtapuesta**?',
      correct: 'Llegué al quiosco, pagué 5 Bs, recogí mi salteña.',
      why: 'Correcto: tiene 3 verbos conjugados (llegué, pagué, recogí) unidos únicamente por comas, sin palabras nexo.',
      wrongs: [
        { text: 'Compré pan, queso, leche y api.', trap: 'ENUMERACION_SIMPLE', why: 'Solo tiene 1 verbo conjugado ("compré"): es una oración simple.' },
        { text: 'Estudié mucho y aprobé el examen.', trap: 'COORDINADA_CON_NEXO', why: 'Usa el nexo "y": es coordinada copulativa, no yuxtapuesta.' },
        { text: 'Aunque llovió, fuimos al colegio.', trap: 'SUBORDINADA', why: 'Usa el nexo subordinante "Aunque".' }
      ],
      rule: 'Oración Yuxtapuesta = 2+ verbos conjugados + SIN palabra nexo + unidos por coma (,), punto y coma (;) o dos puntos (:).',
      hint: 'Busca que haya al menos 2 verbos conjugados y ningún nexo (y, pero, porque) entre ellos.'
    }
  ],
  LENG_SUBORDINADAS_ADVERBIALES: [
    {
      prompt: 'En **"Aunque la mochila costaba 120 Bs, Mateo la compró para estudiar mejor"**, ¿qué tipo de subordinada es **"Aunque la mochila costaba 120 Bs"**?',
      correct: 'Subordinada adverbial concesiva (obstáculo superado)',
      why: 'Correcto: "aunque" introduce una dificultad u obstáculo que no impide que se cumpla la acción principal.',
      wrongs: [
        { text: 'Subordinada adverbial causal', trap: 'TIPO_SUBORDINADA', why: 'Las causales indican motivo ("porque"), no un obstáculo superado.' },
        { text: 'Subordinada adverbial condicional', trap: 'TIPO_SUBORDINADA', why: 'Las condicionales expresan un requisito ("si...").' },
        { text: 'Subordinada adverbial final', trap: 'TIPO_SUBORDINADA', why: 'La final aquí es "para estudiar mejor" (propósito).' }
      ],
      rule: 'Causal = porque · Condicional = si... · Concesiva = aunque (obstáculo) · Final = para / para que.',
      hint: 'Fíjate en el nexo "Aunque": expresa un obstáculo que no detuvo a Mateo.'
    }
  ]
};

interface LanguageBankItem {
  readonly prompt: string;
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

function resolveBankForTemplate(
  tplId: LanguageLevelingTemplateId
): ReadonlyArray<LanguageBankItem> {
  if (tplId in EXTRA_LENG_BANKS) {
    return EXTRA_LENG_BANKS[tplId];
  }
  switch (tplId) {
    case 'LENG_ACENTUACION_REGLAS':
      return ACCENT_BANK;
    case 'LENG_TILDE_DIACRITICA':
      return DIACRITIC_BANK;
    case 'LENG_HOMOFONOS_TRAMPA':
      return HOMOPHONES_BANK;
    case 'LENG_GRAFEMAS_BV_CSZ':
      return GRAPHEME_BANK;
    case 'LENG_CONECTORES_LOGICOS':
      return CONNECTOR_BANK;
    default:
      return ANALOGY_BANK;
  }
}

function getAllLanguageItemsShuffled(): ReadonlyArray<{
  readonly tplId: LanguageLevelingTemplateId;
  readonly item: LanguageBankItem;
}> {
  const all: Array<{ readonly tplId: LanguageLevelingTemplateId; readonly item: LanguageBankItem }> = [];
  const core: ReadonlyArray<LanguageLevelingTemplateId> = [
    'LENG_ACENTUACION_REGLAS',
    'LENG_TILDE_DIACRITICA',
    'LENG_HOMOFONOS_TRAMPA',
    'LENG_GRAFEMAS_BV_CSZ',
    'LENG_CONECTORES_LOGICOS',
    'LENG_SINONIMOS_ANALOGIAS'
  ];
  for (const tplId of core) {
    for (const item of resolveBankForTemplate(tplId)) {
      all.push({ tplId, item });
    }
  }
  for (const tplId of Object.keys(EXTRA_LENG_BANKS) as Array<LanguageLevelingTemplateId>) {
    for (const item of EXTRA_LENG_BANKS[tplId]) {
      all.push({ tplId, item });
    }
  }
  return shuffle(all);
}

export const LanguageLevelingGeneratorService = {
  generateBatch(params: {
    readonly subjectId: string;
    readonly templateIds: ReadonlyArray<LanguageLevelingTemplateId>;
    readonly count: number;
  }): ReadonlyArray<GeneratedLanguageQuestion> {
    const pool = params.templateIds.length > 0 ? params.templateIds : (['LENG_ACENTUACION_REGLAS'] as const);
    const safeCount = Math.max(1, Math.min(30, params.count));
    const results: GeneratedLanguageQuestion[] = [];
    const usedPrompts = new Set<string>();

    // Barajar una copia independiente por plantilla para no repetir cada 4 preguntas
    const shuffledByTemplate = new Map<LanguageLevelingTemplateId, LanguageBankItem[]>();
    for (const tplId of pool) {
      if (!shuffledByTemplate.has(tplId)) {
        shuffledByTemplate.set(tplId, shuffle(resolveBankForTemplate(tplId)));
      }
    }
    const fallbackPool = getAllLanguageItemsShuffled();
    let fallbackIdx = 0;

    for (let i = 0; i < safeCount; i++) {
      let chosenTplId = pool[i % pool.length];
      const tplQueue = shuffledByTemplate.get(chosenTplId) ?? [];
      let item = tplQueue.find(candidate => !usedPrompts.has(candidate.prompt));

      // Si se agotaron las preguntas únicas de esta plantilla, tomar otra de Lenguaje sin repetir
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

      // Último recurso si safeCount supera todo el banco global
      if (!item) {
        const bank = resolveBankForTemplate(chosenTplId);
        item = bank[i % bank.length];
      }

      usedPrompts.add(item.prompt);
      const qId = makeUid('niv-leng');
      results.push({
        id: qId,
        templateId: chosenTplId,
        subjectId: params.subjectId,
        questionLatex: item.prompt,
        options: buildOptions(qId, { text: item.correct, why: item.why }, item.wrongs),
        trapAnalysis: 'Las opciones distractoras reproducen los errores ortográficos, gramaticales y de redacción más frecuentes en exámenes escolares y ESFM.',
        stepByStepSolution: item.why,
        examTip: item.rule,
        mashalAnalogy: 'La ortografía y la gramática son la señalización de tránsito del texto: una tilde o palabra correcta evita choques de significado.',
        goldenRule: item.rule,
        lifelineHint: item.hint
      });
    }

    return results;
  }
};
