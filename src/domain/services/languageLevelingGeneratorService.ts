/**
 * Fábrica determinística de Lenguaje, Ortografía y Lectura ($0 tokens IA)
 * con los 6 campos del Método Mashal y trampas cognitivas reales en español.
 */

export type LanguageLevelingTemplateId =
  | 'LENG_ACENTUACION_REGLAS'
  | 'LENG_TILDE_DIACRITICA'
  | 'LENG_HOMOFONOS_TRAMPA'
  | 'LENG_GRAFEMAS_BV_CSZ'
  | 'LENG_CONECTORES_LOGICOS'
  | 'LENG_SINONIMOS_ANALOGIAS';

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
  }
] as const;

export const LanguageLevelingGeneratorService = {
  generateBatch(params: {
    readonly subjectId: string;
    readonly templateIds: ReadonlyArray<LanguageLevelingTemplateId>;
    readonly count: number;
  }): ReadonlyArray<GeneratedLanguageQuestion> {
    const pool = params.templateIds.length > 0 ? params.templateIds : (['LENG_ACENTUACION_REGLAS'] as const);
    const safeCount = Math.max(1, Math.min(30, params.count));
    const results: GeneratedLanguageQuestion[] = [];

    for (let i = 0; i < safeCount; i++) {
      const tplId = pool[i % pool.length];
      const qId = makeUid('niv-leng');
      const bank =
        tplId === 'LENG_ACENTUACION_REGLAS'
          ? ACCENT_BANK
          : tplId === 'LENG_TILDE_DIACRITICA'
          ? DIACRITIC_BANK
          : tplId === 'LENG_HOMOFONOS_TRAMPA'
          ? HOMOPHONES_BANK
          : tplId === 'LENG_GRAFEMAS_BV_CSZ'
          ? GRAPHEME_BANK
          : tplId === 'LENG_CONECTORES_LOGICOS'
          ? CONNECTOR_BANK
          : ANALOGY_BANK;

      const item = bank[i % bank.length];
      results.push({
        id: qId,
        templateId: tplId,
        subjectId: params.subjectId,
        questionLatex: item.prompt,
        options: buildOptions(qId, { text: item.correct, why: item.why }, item.wrongs),
        trapAnalysis: 'Las opciones distractoras reproducen los errores ortográficos y semánticos más frecuentes en exámenes escolares y ESFM.',
        stepByStepSolution: item.why,
        examTip: item.rule,
        mashalAnalogy: 'La ortografía es la señalización de tránsito del texto: una tilde o letra correcta evita choques de significado.',
        goldenRule: item.rule,
        lifelineHint: item.hint
      });
    }

    return results;
  }
};
