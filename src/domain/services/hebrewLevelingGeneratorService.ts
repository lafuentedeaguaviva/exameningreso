/**
 * Fábrica determinística de Hebreo (Bíblico y Moderno) ($0 tokens IA)
 * Basada en mapeos Unicode estándar (Alef-Bet, Sofit, Niqqud, Dagesh)
 * y vocabulario de alta frecuencia bíblico + israelí moderno con audio nativo (he-IL).
 */

export type HebrewLevelingTemplateId =
  | 'HEB_ALEFBET_LETRAS'
  | 'HEB_SOFIT_Y_TRAMPAS'
  | 'HEB_NIQQUD_VOCALES'
  | 'HEB_LECTURA_PALABRAS'
  | 'HEB_VOCAB_MODERNO_BIBLICO'
  | 'HEB_PREFIJOS_INSEPARABLES'
  | 'HEB_PARASHA_LIBROS_TORA'
  | 'HEB_PARASHA_BERESHIT_SHEMOT'
  | 'HEB_PARASHA_TERMOS_Y_RAICES'
  | 'HEB_BEGADKEFAT_DAGESH'
  | 'HEB_SILABAS_SHEVA'
  | 'HEB_GENERO_PLURALES'
  | 'HEB_SHORESH_RAICES'
  | 'HEB_NUMEROS_SALUDOS'
  | 'HEB_BERAJOT_TORA'
  | 'HEB_LETRAS_1_7'
  | 'HEB_LETRAS_8_14'
  | 'HEB_LETRAS_15_22'
  | 'HEB_KAMATZ_KATAN_MAQQEF'
  | 'HEB_BIB_VAV_HIPUJ'
  | 'HEB_BIB_SUFIJOS_POSESIVOS'
  | 'HEB_BIB_SMIJUT'
  | 'HEB_BIB_QATAL_YIQTOL'
  | 'HEB_BINYAN_QAL_NIFAL'
  | 'HEB_BINYAN_PIEL_HIFIL'
  | 'HEB_BINYAN_HITPAEL'
  | 'HEB_DM_TEAMIM'
  | 'HEB_DM_PARALELISMO'
  | 'HEB_DM_SEMANTICA'
  | 'HEB_DM_LECTURA_TANAJ';

export interface GeneratedHebrewOption {
  readonly id: string;
  readonly label: 'A' | 'B' | 'C' | 'D';
  readonly textLatex: string;
  readonly isCorrect: boolean;
  readonly cognitiveTrapType: string;
  readonly explanationLatex: string;
}

export interface GeneratedHebrewQuestion {
  readonly id: string;
  readonly templateId: HebrewLevelingTemplateId;
  readonly subjectId: string;
  readonly questionLatex: string;
  readonly audioTextHe: string;
  readonly options: ReadonlyArray<GeneratedHebrewOption>;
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
): ReadonlyArray<GeneratedHebrewOption> {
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

interface HebItem {
  readonly prompt: string;
  readonly audioTextHe: string;
  readonly correct: string;
  readonly why: string;
  readonly wrongs: ReadonlyArray<{ readonly text: string; readonly trap: string; readonly why: string }>;
  readonly rule: string;
  readonly hint: string;
}

const HEB_BANKS: Record<HebrewLevelingTemplateId, ReadonlyArray<HebItem>> = {
  HEB_ALEFBET_LETRAS: [
    {
      prompt: '¿Qué letra del Alef-Bet es **א** y cuál es su valor fonético?',
      audioTextHe: 'אָלֶף',
      correct: 'Alef (silenciosa, toma el sonido de su vocal)',
      why: 'Correcto: א (Alef) es la primera letra del Alef-Bet, no tiene sonido propio y adopta la vocal (niqqud) que la acompaña.',
      wrongs: [
        { text: 'Bet (sonido B)', trap: 'LETRA_CONFUNDIDA', why: 'Bet es בּ, la segunda letra.' },
        { text: 'Ayin (sonido R)', trap: 'LETRA_CONFUNDIDA', why: 'Ayin es ע y tampoco suena como R.' },
        { text: 'Shin (sonido Sh)', trap: 'LETRA_CONFUNDIDA', why: 'Shin es שׁ.' }
      ],
      rule: 'El hebreo se lee de DERECHA a IZQUIERDA. Alef (א) y Ayin (ע) son letras silenciosas que cargan la vocal.',
      hint: 'Es la primera letra del alfabeto hebreo (Alef-Bet).'
    },
    {
      prompt: 'Identifica el nombre y sonido de la letra **שׁ** (con punto a la derecha):',
      audioTextHe: 'שִׁין',
      correct: 'Shin (sonido "Sh" como en Shalom)',
      why: 'Correcto: con el punto a la derecha (שׁ) es Shin ("Sh"); con el punto a la izquierda (שׂ) es Sin ("S").',
      wrongs: [
        { text: 'Sin (sonido "S")', trap: 'PUNTO_INVERTIDO', why: 'Sin lleva el punto a la IZQUIERDA (שׂ), no a la derecha.' },
        { text: 'Mem (sonido "M")', trap: 'LETRA_CONFUNDIDA', why: 'Mem es מ.' },
        { text: 'Lamed (sonido "L")', trap: 'LETRA_CONFUNDIDA', why: 'Lamed es ל (la letra más alta del Alef-Bet).' }
      ],
      rule: 'Regla del punto: derecha = SHin (שׁ) | izquierda = Sin (שׂ).',
      hint: 'Recuerda: "SH" va a la derecha, igual que el inicio de la lectura en hebreo.'
    },
    {
      prompt: '¿Cuál es la letra más alta del Alef-Bet (**ל**) y cómo suena?',
      audioTextHe: 'לָמֶד',
      correct: 'Lamed (sonido "L")',
      why: 'Correcto: ל (Lamed) sobresale por encima del renglón y suena como "L" (ejemplo: Shalom שָׁלוֹם).',
      wrongs: [
        { text: 'Vav (sonido "V")', trap: 'LETRA_CONFUNDIDA', why: 'Vav es ו (una línea vertical recta corta).' },
        { text: 'Nun (sonido "N")', trap: 'LETRA_CONFUNDIDA', why: 'Nun es נ.' },
        { text: 'Resh (sonido "R")', trap: 'LETRA_CONFUNDIDA', why: 'Resh es ר.' }
      ],
      rule: 'ל (Lamed) es la única letra cuyo cuello se eleva sobre la línea superior.',
      hint: 'Su nombre empieza con el mismo sonido que representa ("L").'
    },
    {
      prompt: '¿Qué letra del Alef-Bet es la más pequeña (**י**) y cuál es su sonido?',
      audioTextHe: 'יוֹד',
      correct: 'Yod (sonido "Y" como en Yerushalayim)',
      why: 'Correcto: י (Yod) es la letra más pequeña, flota arriba del renglón y suena como "Y" o "I".',
      wrongs: [
        { text: 'Vav (sonido "V")', trap: 'TRAMPA_VISUAL', why: 'Vav (ו) baja hasta la base del renglón; Yod (י) es cortita arriba.' },
        { text: 'Nun (sonido "N")', trap: 'LETRA_CONFUNDIDA', why: 'Nun es נ.' },
        { text: 'Zayin (sonido "Z")', trap: 'LETRA_CONFUNDIDA', why: 'Zayin es ז.' }
      ],
      rule: 'י (Yod) = la letra más pequeña del Alef-Bet (valor numérico 10).',
      hint: 'Es la famosa "jota" o "tilde" más pequeña de la escritura hebrea.'
    },
    {
      prompt: 'Identifica la última letra del Alef-Bet (**ת**) y su sonido:',
      audioTextHe: 'תָּו',
      correct: 'Tav (sonido "T" como en Torá)',
      why: 'Correcto: ת (Tav) es la letra 22 (la última) y suena como "T" (ejemplo: תּוֹרָה = Torá).',
      wrongs: [
        { text: 'Jet (sonido "J")', trap: 'TRAMPA_VISUAL', why: 'Jet (ח) NO tiene el pie que sale a la izquierda abajo; Tav (ת) sí.' },
        { text: 'He (sonido "H")', trap: 'TRAMPA_VISUAL', why: 'He (ה) tiene una abertura arriba a la izquierda.' },
        { text: 'Tet (sonido "D")', trap: 'LETRA_CONFUNDIDA', why: 'Tet es ט y suena "T", no "D".' }
      ],
      rule: 'El Alef-Bet empieza en א (Alef) y termina en ת (Tav).',
      hint: 'Es la letra inicial de Torá (תּוֹרָה) y tiene un pequeño pie hacia la izquierda.'
    }
  ],
  HEB_SOFIT_Y_TRAMPAS: [
    {
      prompt: '¿Cuál es la forma **final (Sofit)** de la letra Mem (**מ**) al final de una palabra como **שָׁלוֹם** (Shalom)?',
      audioTextHe: 'שָׁלוֹם',
      correct: 'ם (Mem Sofit — cerrada en cuadrado)',
      why: 'Correcto: 5 letras cambian de forma al final de una palabra (כ→ך, מ→ם, נ→ן, פ→ף, צ→ץ). Mem se cierra en un cuadrado: ם.',
      wrongs: [
        { text: 'ס (Samej — redonda)', trap: 'TRAMPA_VISUAL', why: 'Trampa visual clásica: ס (Samej, sonido "S") es redonda; ם (Mem Sofit, sonido "M") tiene esquinas cuadradas.' },
        { text: 'ן (Nun Sofit)', trap: 'SOFIT_CONFUNDIDA', why: 'ן es la forma final de Nun (sonido "N").' },
        { text: 'ך (Kaf Sofit)', trap: 'SOFIT_CONFUNDIDA', why: 'ך es la forma final de Kaf.' }
      ],
      rule: 'Las 5 letras Sofit (M-N-Tz-P-K): מ→ם, נ→ן, צ→ץ, פ→ף, כ→ך.',
      hint: 'Mira la última letra (a la izquierda) de שָׁלוֹם.'
    },
    {
      prompt: 'Trampa visual #1 en Hebreo: ¿cómo distingues **ב** (Bet/Vet) de **כ** (Kaf/Jaf)?',
      audioTextHe: 'בֵּית',
      correct: 'ב tiene una "patita" o talón que sobresale a la derecha en la base; כ es curva',
      why: 'Correcto: ב (Bet) tiene base plana con talón saliente a la derecha; כ (Kaf) es redondeada como una "C" invertida.',
      wrongs: [
        { text: 'כ tiene talón a la derecha y ב es completamente redonda', trap: 'TRAMPA_VISUAL', why: 'Es exactamente al revés: el talón derecho identifica a Bet (ב).' },
        { text: 'Ambas suenan igual y solo cambia el tamaño', trap: 'ERROR_CONCEPTUAL', why: 'Son letras distintas: בּ = B / ב = V; כּ = K / כ = J.' },
        { text: 'ב solo aparece al final de las palabras', trap: 'ERROR_CONCEPTUAL', why: 'ב aparece en cualquier posición y no tiene forma Sofit.' }
      ],
      rule: 'Talón derecho en la base = Bet (ב) | Curva suave sin talón = Kaf (כ).',
      hint: 'Observa la esquina inferior derecha de ב.'
    },
    {
      prompt: 'Trampa visual #2: ¿cuál es la diferencia entre **ה** (He) y **ח** (Jet)?',
      audioTextHe: 'חַיִּים',
      correct: 'ה tiene un espacio abierto arriba a la izquierda; ח está completamente cerrada',
      why: 'Correcto: ה (He, sonido "H" suave) tiene la pata izquierda separada arriba; ח (Jet, sonido "J" fuerte) une el techo completo.',
      wrongs: [
        { text: 'ח está abierta arriba y ה está cerrada', trap: 'TRAMPA_VISUAL', why: 'Invertiste la abertura: He (ה) deja pasar el aire (abierta); Jet (ח) es cerrada.' },
        { text: 'ה tiene un pie saliendo hacia la izquierda abajo', trap: 'TRAMPA_VISUAL', why: 'Esa es ת (Tav), no ה (He).' },
        { text: 'Son la misma letra en hebreo moderno', trap: 'ERROR_CONCEPTUAL', why: 'Tienen sonidos distintos: ה = H suave (como en "hello"), ח = J fuerte.' }
      ],
      rule: 'ה (abierta = H suave) | ח (cerrada = J fuerte) | ת (pie a la izquierda = T).',
      hint: 'Piensa que ה "respira" (sonido H suave) porque tiene una abertura.'
    },
    {
      prompt: 'Trampa visual #3: ¿cómo diferencias **ד** (Dalet = D) de **ר** (Resh = R)?',
      audioTextHe: 'דָּוִד',
      correct: 'ד tiene una esquina recta con techito saliente a la derecha; ר es curva',
      why: 'Correcto: ד (Dalet) tiene ángulo de 90° con saliente superior derecha; ר (Resh) tiene esquina redondeada.',
      wrongs: [
        { text: 'ר tiene esquina saliente y ד es redonda', trap: 'TRAMPA_VISUAL', why: 'Es al revés: Dalet (ד) tiene el techito saliente.' },
        { text: 'Ambas suenan igual', trap: 'ERROR_CONCEPTUAL', why: 'ד = D (como en David דָּוִד), ר = R (como en Ruaj רוּחַ).' },
        { text: 'ד solo se usa al final de la palabra', trap: 'ERROR_CONCEPTUAL', why: 'Dalet no es letra Sofit.' }
      ],
      rule: 'Esquina con techito a la derecha = Dalet (ד = D) | Curva suave = Resh (ר = R).',
      hint: 'Mira la esquina superior derecha de ד.'
    },
    {
      prompt: '¿Cuál es la forma **Sofit (final)** de la letra Nun (**נ**), que baja por debajo del renglón como en **אָמֵן** (Amén)?',
      audioTextHe: 'אָמֵן',
      correct: 'ן (Nun Sofit — palo vertical largo)',
      why: 'Correcto: al final de una palabra, נ (Nun) se estira hacia abajo convirtiéndose en ן (Nun Sofit).',
      wrongs: [
        { text: 'ו (Vav)', trap: 'TRAMPA_VISUAL', why: 'Vav (ו) termina en la línea base; Nun Sofit (ן) baja más allá de la línea.' },
        { text: 'ם (Mem Sofit)', trap: 'SOFIT_CONFUNDIDA', why: 'ם es la forma final de Mem (M).' },
        { text: 'ץ (Tsadi Sofit)', trap: 'SOFIT_CONFUNDIDA', why: 'ץ es la forma final de Tsadi (Ts).' }
      ],
      rule: 'Las 5 letras Sofit: ך (Kaf), ם (Mem), ן (Nun), ף (Pe), ץ (Tsadi).',
      hint: 'Observa la última letra a la izquierda de אָמֵן (Amén).'
    }
  ],
  HEB_NIQQUD_VOCALES: [
    {
      prompt: '¿Qué sonido vocálico producen los signos **Kamatz (אָ)** y **Pataj (אַ)** debajo de una consonante?',
      audioTextHe: 'אַבָּא',
      correct: 'Sonido "A" (como en Abba / Shalom)',
      why: 'Correcto: tanto Kamatz (una pequeña T debajo: ָ) como Pataj (una rayita horizontal: ַ) suenan como "A".',
      wrongs: [
        { text: 'Sonido "E"', trap: 'VOCAL_CONFUNDIDA', why: 'El sonido "E" se marca con dos puntos (Tzere ֵ) o tres puntos (Segol ֶ).' },
        { text: 'Sonido "I"', trap: 'VOCAL_CONFUNDIDA', why: 'El sonido "I" es un solo punto debajo (Jirik ִ).' },
        { text: 'Sonido "O"', trap: 'VOCAL_CONFUNDIDA', why: 'El sonido "O" es un punto ARRIBA (Jolam ֹ o וֹ).' }
      ],
      rule: 'Rayita o T debajo (ַ / ָ) = A | 2 o 3 puntos debajo (ֵ / ֶ) = E | 1 punto debajo (ִ) = I | 1 punto arriba (ֹ) = O.',
      hint: 'Ambas marcas van debajo de la letra con forma de línea o pequeña T.'
    },
    {
      prompt: '¿Cómo cambia el sonido de **בּ** (con punto Dagesh adentro) frente a **ב** (sin punto)?',
      audioTextHe: 'בַּיִת',
      correct: 'בּ suena fuerte "B" (Bet) y ב sin punto suena suave "V" (Vet)',
      why: 'Correcto: el Dagesh endurece las letras Begadkefat: בּ=B / ב=V, כּ=K / כ=J, פּ=P / פ=F.',
      wrongs: [
        { text: 'בּ suena "V" y ב sin punto suena "B"', trap: 'DAGESH_INVERTIDO', why: 'El punto adentro siempre hace el sonido MÁS FUERTE (B, K, P).' },
        { text: 'El punto adentro indica la vocal "O"', trap: 'CONCEPTO_CRUZADO', why: 'El punto de la vocal "O" (Jolam) va ARRIBA, no adentro de Bet.' },
        { text: 'No cambia el sonido', trap: 'ERROR_CONCEPTUAL', why: 'Sí cambia completamente el sonido (ej. Bayit = casa con B; Tov = bueno con V).' }
      ],
      rule: 'Con Dagesh (punto adentro) = fuerte: בּ(B), כּ(K), פּ(P). Sin punto = suave: ב(V), כ(J), פ(F).',
      hint: 'Recuerda: el punto adentro le da "fuerza" a la consonante.'
    },
    {
      prompt: '¿Qué vocal indica un **solo punto debajo** de una letra (Jirik: **אִ**)?',
      audioTextHe: 'אִישׁ',
      correct: 'Sonido "I" (como en Ish = hombre)',
      why: 'Correcto: un punto debajo (ִ) es Jirik y siempre suena "I".',
      wrongs: [
        { text: 'Sonido "O"', trap: 'VOCAL_CONFUNDIDA', why: '"O" es un punto ARRIBA (Jolam ֹ), no abajo.' },
        { text: 'Sonido "A"', trap: 'VOCAL_CONFUNDIDA', why: '"A" es una rayita o pequeña T debajo.' },
        { text: 'Sonido "U"', trap: 'VOCAL_CONFUNDIDA', why: '"U" es Kubutz (3 puntos en diagonal ֻ) o Shuruk (וּ).' }
      ],
      rule: '1 punto abajo (ִ) = I | 1 punto arriba (ֹ) = O.',
      hint: 'Como la "i" minúscula que tiene un solo puntito.'
    },
    {
      prompt: '¿Qué vocal produce un **punto arriba** de la letra o sobre Vav (**וֹ**, Jolam)?',
      audioTextHe: 'אוֹר',
      correct: 'Sonido "O" (como en Or = luz, o Shalom)',
      why: 'Correcto: Jolam (punto arriba: ֹ o וֹ) siempre suena "O".',
      wrongs: [
        { text: 'Sonido "U"', trap: 'VOCAL_CONFUNDIDA', why: 'Con punto EN MEDIO de Vav (וּ) es "U" (Shuruk); ARRIBA (וֹ) es "O".' },
        { text: 'Sonido "I"', trap: 'VOCAL_CONFUNDIDA', why: '"I" va debajo de la consonante.' },
        { text: 'Sonido "E"', trap: 'VOCAL_CONFUNDIDA', why: '"E" son 2 o 3 puntos horizontales debajo.' }
      ],
      rule: 'ו + punto ARRIBA (וֹ) = O | ו + punto EN MEDIO (וּ) = U.',
      hint: 'Imagina el punto arriba como un sol redondo formando una "O".'
    },
    {
      prompt: '¿Qué vocal producen los signos **Segol (אֶ, 3 puntos en triángulo)** y **Tzere (אֵ, 2 puntos horizontales)** debajo?',
      audioTextHe: 'אֱמֶת',
      correct: 'Sonido "E" (como en Emet / Selah)',
      why: 'Correcto: tanto Tzere (ֵ) como Segol (ֶ) producen el sonido vocálico "E".',
      wrongs: [
        { text: 'Sonido "A"', trap: 'VOCAL_CONFUNDIDA', why: '"A" es rayita o pequeña T debajo.' },
        { text: 'Sonido "I"', trap: 'VOCAL_CONFUNDIDA', why: '"I" es un solo punto debajo.' },
        { text: 'Sonido "U"', trap: 'VOCAL_CONFUNDIDA', why: '"U" son 3 puntos en diagonal descendente (ֻ).' }
      ],
      rule: '2 puntos horizontales (ֵ) o 3 en triángulo (ֶ) debajo = sonido "E".',
      hint: 'Aparecen debajo de la palabra סֶלָה (Selah) y אֱמֶת (Emet).'
    }
  ],
  HEB_LECTURA_PALABRAS: [
    {
      prompt: 'Lee de derecha a izquierda la palabra **שָׁלוֹם** (🔊 escúchala). ¿Cómo se pronuncia y qué significa?',
      audioTextHe: 'שָׁלוֹם',
      correct: 'Shalom — Paz / Hola / Adiós (bíblico y moderno)',
      why: 'Correcto: שָׁ (Sha) + לוֹ (lo) + ם (m) = Shalom. Significa paz, plenitud, y en hebreo moderno es también "hola" y "adiós".',
      wrongs: [
        { text: 'Selah — Pausa reflexiva', trap: 'PALABRA_CONFUNDIDA', why: 'Selah se escribe סֶלָה.' },
        { text: 'Mashal — Parábola / Analogía', trap: 'PALABRA_CONFUNDIDA', why: 'Mashal se escribe מָשָׁל.' },
        { text: 'Emet — Verdad', trap: 'PALABRA_CONFUNDIDA', why: 'Emet se escribe אֱמֶת.' }
      ],
      rule: 'Lee sílaba por sílaba de derecha a izquierda: consonante + vocal debajo/arriba.',
      hint: 'Empieza a la derecha con Shin (שׁ) + Kamatz (A) = "Sha...".'
    },
    {
      prompt: 'Lee la palabra hebrea **סֶלָה** (nombre de nuestra plataforma). ¿Cuál es su lectura y sentido bíblico?',
      audioTextHe: 'סֶלָה',
      correct: 'Selah — Pausa musical / Detenerse a reflexionar y elevar',
      why: 'Correcto: סֶ (Se) + לָ (la) + ה (h) = Selah, término presente 71 veces en los Salmos para hacer una pausa reflexiva.',
      wrongs: [
        { text: 'Shabat — Día de descanso', trap: 'PALABRA_CONFUNDIDA', why: 'Shabat se escribe שַׁבָּת.' },
        { text: 'Torá — Instrucción / Enseñanza', trap: 'PALABRA_CONFUNDIDA', why: 'Torá se escribe תּוֹרָה.' },
        { text: 'Boker — Mañana', trap: 'PALABRA_CONFUNDIDA', why: 'Boker se escribe בֹּקֶר.' }
      ],
      rule: 'סֶ (Se) + לָ (la) + ה (h final muda) = Selah.',
      hint: 'Empieza a la derecha con Samej (ס = S) + Segol (E) = "Se...".'
    },
    {
      prompt: 'Lee la palabra **אֱמֶת** (usada tanto en Hebreo Bíblico como Moderno). ¿Qué significa?',
      audioTextHe: 'אֱמֶת',
      correct: 'Emet — Verdad',
      why: 'Correcto: אֱ (E) + מֶ (me) + ת (t) = Emet ("Verdad"), formada simbólicamente por la primera (א), la del medio (מ) y la última letra (ת) del Alef-Bet.',
      wrongs: [
        { text: 'Or — Luz', trap: 'PALABRA_CONFUNDIDA', why: 'Luz es אוֹר (Or).' },
        { text: 'Mayim — Agua', trap: 'PALABRA_CONFUNDIDA', why: 'Agua es מַיִם (Mayim).' },
        { text: 'Jaim — Vida', trap: 'PALABRA_CONFUNDIDA', why: 'Vida es חַיִּים (Jaim).' }
      ],
      rule: 'א (Alef) + מ (Mem) + ת (Tav) = אֱמֶת (Emet = Verdad).',
      hint: 'Tiene solo 3 consonantes: Alef (silenciosa con E), Mem (M con E) y Tav (T).'
    },
    {
      prompt: 'Lee de derecha a izquierda **אוֹר** (🔊 escúchala). ¿Cómo se pronuncia y qué significa?',
      audioTextHe: 'אוֹר',
      correct: 'Or — Luz',
      why: 'Correcto: א (silenciosa) + וֹ (O) + ר (r) = Or ("Luz"), una de las primeras palabras de Génesis 1.',
      wrongs: [
        { text: 'Ruaj — Viento / Espíritu', trap: 'PALABRA_CONFUNDIDA', why: 'Ruaj es רוּחַ.' },
        { text: 'Mayim — Agua', trap: 'PALABRA_CONFUNDIDA', why: 'Agua es מַיִם.' },
        { text: 'Esh — Fuego', trap: 'PALABRA_CONFUNDIDA', why: 'Fuego es אֵשׁ.' }
      ],
      rule: 'א + וֹ + ר = אוֹר (Or = Luz).',
      hint: 'Alef toma el sonido "O" de וֹ y termina en Resh (R).'
    },
    {
      prompt: 'Lee de derecha a izquierda **מַיִם** (🔊 escúchala). ¿Qué palabra cotidiana y bíblica es?',
      audioTextHe: 'מַיִם',
      correct: 'Mayim — Agua',
      why: 'Correcto: מַ (Ma) + יִ (yi) + ם (m) = Mayim ("Agua"). Nota que empieza con Mem normal (מ) y termina con Mem Sofit (ם).',
      wrongs: [
        { text: 'Lejem — Pan', trap: 'PALABRA_CONFUNDIDA', why: 'Pan es לֶחֶם (Lejem).' },
        { text: 'Yom — Día', trap: 'PALABRA_CONFUNDIDA', why: 'Día es יוֹם (Yom).' },
        { text: 'Derej — Camino', trap: 'PALABRA_CONFUNDIDA', why: 'Camino es דֶּרֶךְ (Derej).' }
      ],
      rule: 'מַ (Ma) + יִ (yi) + ם (m final) = Mayim (Agua).',
      hint: 'Empieza y termina con el sonido "M".'
    }
  ],
  HEB_VOCAB_MODERNO_BIBLICO: [
    {
      prompt: 'En Hebreo Moderno, si alguien te dice **בֹּקֶר טוֹב** (*Boker Tov*) 🔊, ¿qué te está deseando?',
      audioTextHe: 'בֹּקֶר טוֹב',
      correct: 'Buenos días (lit. "mañana buena")',
      why: 'Correcto: בֹּקֶר (Boker = mañana, palabra bíblica de Génesis 1) + טוֹב (Tov = bueno) = "Buenos días".',
      wrongs: [
        { text: 'Muchas gracias', trap: 'SALUDO_CONFUNDIDO', why: 'Muchas gracias es תּוֹדָה רַבָּה (Todá Rabá).' },
        { text: 'Hasta pronto', trap: 'SALUDO_CONFUNDIDO', why: 'Hasta pronto es לְהִתְרָאוֹת (Lehitraot).' },
        { text: 'Buenas noches', trap: 'SALUDO_CONFUNDIDO', why: 'Buenas noches es לַיְלָה טוֹב (Laila Tov).' }
      ],
      rule: 'En hebreo el adjetivo va DESPUÉS del sustantivo: Boker Tov (mañana buena), Laila Tov (noche buena).',
      hint: 'La segunda palabra טוֹב (Tov) significa "bueno".'
    },
    {
      prompt: '¿Cómo se dice **"Muchas gracias"** en Hebreo Moderno? 🔊',
      audioTextHe: 'תּוֹדָה רַבָּה',
      correct: 'תּוֹדָה רַבָּה (Todá Rabá)',
      why: 'Correcto: תּוֹדָה (Todá = gracias / acción de gracias en Salmos) + רַבָּה (Rabá = mucha).',
      wrongs: [
        { text: 'בְּבַקָּשָׁה (Bevakashá)', trap: 'EXPRESION_CONFUNDIDA', why: 'Bevakashá significa "por favor" o "de nada".' },
        { text: 'סְלִיחָה (Slijá)', trap: 'EXPRESION_CONFUNDIDA', why: 'Slijá significa "perdón / disculpa".' },
        { text: 'מַזָּל טוֹב (Mazal Tov)', trap: 'EXPRESION_CONFUNDIDA', why: 'Mazal Tov significa "¡Felicidades / buena fortuna!".' }
      ],
      rule: 'Cortesía esencial: Todá (gracias), Bevakashá (por favor / de nada), Slijá (disculpa).',
      hint: 'Toca el botón 🔊 para escuchar cómo suena en hebreo.'
    },
    {
      prompt: 'En Hebreo Bíblico y Moderno, la palabra **בְּרֵאשִׁית** (*Bereshit*) y **רוּחַ** (*Ruaj*) significan respectivamente:',
      audioTextHe: 'בְּרֵאשִׁית',
      correct: 'En el principio / Espíritu (o viento)',
      why: 'Correcto: בְּרֵאשִׁית (Bereshit = "en el principio", primera palabra del Génesis) y רוּחַ (Ruaj = espíritu, aliento o viento).',
      wrongs: [
        { text: 'Cielo / Tierra', trap: 'VOCAB_CONFUNDIDO', why: 'Cielo es שָׁמַיִם (Shamayim) y tierra es אֶרֶץ (Eretz).' },
        { text: 'Sabiduría / Ley', trap: 'VOCAB_CONFUNDIDO', why: 'Sabiduría es חָכְמָה (Jojmá) y ley/instrucción es תּוֹרָה (Torá).' },
        { text: 'Agua / Fuego', trap: 'VOCAB_CONFUNDIDO', why: 'Agua es מַיִם (Mayim) y fuego es אֵשׁ (Esh).' }
      ],
      rule: 'Raíces bíblicas vivas hoy: Rosh (cabeza/principio → Bereshit), Ruaj (espíritu/viento).',
      hint: 'Bereshit es la primera palabra de la Biblia hebrea.'
    },
    {
      prompt: 'Si en Hebreo Moderno alguien te dice **לַיְלָה טוֹב** (*Laila Tov*) 🔊, ¿qué significa?',
      audioTextHe: 'לַיְלָה טוֹב',
      correct: 'Buenas noches',
      why: 'Correcto: לַיְלָה (Laila = noche) + טוֹב (Tov = bueno) = "Buenas noches".',
      wrongs: [
        { text: 'Buenos días', trap: 'SALUDO_CONFUNDIDO', why: 'Buenos días es בֹּקֶר טוֹב (Boker Tov).' },
        { text: 'Por favor', trap: 'EXPRESION_CONFUNDIDA', why: 'Por favor es בְּבַקָּשָׁה (Bevakashá).' },
        { text: 'Disculpa / Perdón', trap: 'EXPRESION_CONFUNDIDA', why: 'Disculpa es סְלִיחָה (Slijá).' }
      ],
      rule: 'Boker Tov (Buenos días) | Erev Tov (Buenas tardes) | Laila Tov (Buenas noches).',
      hint: 'Laila significa "noche" y Tov significa "bueno".'
    },
    {
      prompt: '¿Qué significan las palabras **חָכְמָה** (*Jojmá*) y **תּוֹרָה** (*Torá*) en hebreo? 🔊',
      audioTextHe: 'חָכְמָה וְתוֹרָה',
      correct: 'Sabiduría / Instrucción (Enseñanza)',
      why: 'Correcto: Jojmá (חָכְמָה) es sabiduría y Torá (תּוֹרָה) significa instrucción o enseñanza.',
      wrongs: [
        { text: 'Paz / Verdad', trap: 'VOCAB_CONFUNDIDO', why: 'Paz es Shalom y verdad es Emet.' },
        { text: 'Casa / Libro', trap: 'VOCAB_CONFUNDIDO', why: 'Casa es Bayit y libro es Sefer.' },
        { text: 'Luz / Agua', trap: 'VOCAB_CONFUNDIDO', why: 'Luz es Or y agua es Mayim.' }
      ],
      rule: 'Raíces esenciales de estudio: Jojmá (sabiduría), Torá (instrucción), Talmid (estudiante).',
      hint: 'Torá literalmente viene de la raíz "enseñar / señalar el camino".'
    }
  ],
  HEB_PREFIJOS_INSEPARABLES: [
    {
      prompt: 'En Hebreo (Bíblico y Moderno), el artículo **"el / la"** no es una palabra aparte: se pega al inicio. ¿Qué prefijo convierte **סֵפֶר** (*sefer* = libro) en **"el libro"** (*hasefer*)?',
      audioTextHe: 'הַסֵּפֶר',
      correct: 'הַ־ (Ha-) → הַסֵּפֶר (hasefer)',
      why: 'Correcto: el prefijo הַ־ (Ha-) funciona como "el / la / los / las" pegado al inicio del sustantivo.',
      wrongs: [
        { text: 'וְ־ (Ve-) → וְסֵפֶר', trap: 'PREFIJO_CONFUNDIDO', why: 'וְ־ significa "y" ("y un libro"), no "el".' },
        { text: 'בְּ־ (Be-) → בְּסֵפֶר', trap: 'PREFIJO_CONFUNDIDO', why: 'בְּ־ significa "en / con" ("en un libro").' },
        { text: 'לְ־ (Le-) → לְסֵפֶר', trap: 'PREFIJO_CONFUNDIDO', why: 'לְ־ significa "para / a" ("para un libro").' }
      ],
      rule: 'Los 4 prefijos de oro del Hebreo: הַ־ (el/la) · וְ־ (y) · בְּ־ (en) · לְ־ (a/para).',
      hint: 'Se pronuncia "Ha-" al inicio de la palabra.'
    },
    {
      prompt: 'Si **בַּיִת** (*bayit*) significa **"casa"**, ¿qué significa **בְּבַיִת** (*be-bayit*) usando el prefijo inseparable **בְּ־**?',
      audioTextHe: 'בְּבַיִת',
      correct: 'En una casa',
      why: 'Correcto: el prefijo בְּ־ (Be-) significa "en / dentro de" (como en בְּרֵאשִׁית = EN el principio).',
      wrongs: [
        { text: 'Y una casa', trap: 'PREFIJO_CONFUNDIDO', why: '"Y" se forma con וְ־ (ve-).' },
        { text: 'Para una casa', trap: 'PREFIJO_CONFUNDIDO', why: '"Para / a" se forma con לְ־ (le-).' },
        { text: 'Desde una casa', trap: 'PREFIJO_CONFUNDIDO', why: '"Desde / de" se forma con מִ־ (mi-).' }
      ],
      rule: 'בְּ־ = en (como en Be-reshit = En el principio) | לְ־ = a/para | מִ־ = desde | וְ־ = y.',
      hint: 'Recuerda la primera letra de Bereshit ("En el principio").'
    },
    {
      prompt: 'Si **שָׁלוֹם** (*shalom*) es paz y **אֱמֶת** (*emet*) es verdad, ¿qué hace el prefijo **וְ־** en **שָׁלוֹם וֶאֱמֶת**?',
      audioTextHe: 'שָׁלוֹם וֶאֱמֶת',
      correct: 'Conecta ambas palabras con "y" ("paz y verdad")',
      why: 'Correcto: el prefijo וְ־ (Vav conjuntiva) siempre significa "y" pegado a la segunda palabra.',
      wrongs: [
        { text: 'Niega la palabra ("sin verdad")', trap: 'PREFIJO_CONFUNDIDO', why: 'No es negación; וְ־ equivale a "y".' },
        { text: 'Significa "en verdad"', trap: 'PREFIJO_CONFUNDIDO', why: '"En" sería con בְּ־.' },
        { text: 'Significa "desde la verdad"', trap: 'PREFIJO_CONFUNDIDO', why: '"Desde" sería con מִ־.' }
      ],
      rule: 'וְ־ (Ve-/U-) = conjunción "y" pegada al inicio de la palabra.',
      hint: 'Vav al inicio de una palabra funciona como "and / y".'
    },
    {
      prompt: '¿Qué significa el prefijo inseparable **לְ־** (*le-*) en **לְדָוִד** (*Le-David*, "Salmo ___ David")?',
      audioTextHe: 'לְדָוִד',
      correct: 'Para / De / A (David)',
      why: 'Correcto: לְ־ (Le-) significa "para / a / perteneciente a" (ej. לְדָוִד = de/para David).',
      wrongs: [
        { text: 'En David', trap: 'PREFIJO_CONFUNDIDO', why: '"En" es בְּ־.' },
        { text: 'Y David', trap: 'PREFIJO_CONFUNDIDO', why: '"Y" es וְ־.' },
        { text: 'El David', trap: 'PREFIJO_CONFUNDIDO', why: '"El" es הַ־.' }
      ],
      rule: 'לְ־ (Le-) = a / para (también forma infinitivos como lilmod = estudiar).',
      hint: 'Lamed al inicio indica dirección o destinatario ("a / para").'
    },
    {
      prompt: 'Si **יְרוּשָׁלַיִם** (*Yerushalayim*) es Jerusalén, ¿qué indica el prefijo **מִ־** (*mi-*) en **מִירוּשָׁלַיִם**?',
      audioTextHe: 'מִירוּשָׁלַיִם',
      correct: 'Desde / De Jerusalén (origen)',
      why: 'Correcto: el prefijo מִ־ (abreviación de מִן = min) significa "desde / procedente de".',
      wrongs: [
        { text: 'Hacia Jerusalén', trap: 'PREFIJO_CONFUNDIDO', why: '"Hacia / a" sería con לְ־.' },
        { text: 'En Jerusalén', trap: 'PREFIJO_CONFUNDIDO', why: '"En" sería con בְּ־.' },
        { text: 'Y Jerusalén', trap: 'PREFIJO_CONFUNDIDO', why: '"Y" sería con וְ־.' }
      ],
      rule: 'מִ־ (Mi-) = desde / de (procedencia).',
      hint: 'Mem al inicio indica lugar de origen ("desde...").'
    }
  ],
  HEB_PARASHA_LIBROS_TORA: [
    {
      prompt: '¿Qué significa la palabra hebrea **פָּרָשָׁה** (*Parashá*) y en cuántas porciones semanales se divide la lectura anual de la Torá? 🔊',
      audioTextHe: 'פָּרָשָׁה',
      correct: 'Porción / Sección — 54 Parashot semanales',
      why: 'Correcto: "Parashá" significa "porción" o "sección". Los 5 libros de la Torá se dividen en 54 porciones semanales que se leen a lo largo del año.',
      wrongs: [
        { text: 'Oración — 12 secciones mensuales', trap: 'CONCEPTO_CRUZADO', why: 'Oración es "Tefilá" (תְּפִלָּה), no Parashá.' },
        { text: 'Salmo — 150 capítulos', trap: 'CONCEPTO_CRUZADO', why: 'Salmos es "Tehilim" (תְּהִלִּים).' },
        { text: 'Profeta — 24 libros', trap: 'CONCEPTO_CRUZADO', why: 'Profetas es "Neviim" (נְבִיאִים).' }
      ],
      rule: 'Parashá (פָּרָשָׁה) = porción semanal (54 en total) + Haftará (lectura complementaria de los Profetas).',
      hint: 'El ciclo anual de lectura de la Torá tiene poco más de 50 semanas.'
    },
    {
      prompt: 'En hebreo, los 5 libros de la Torá toman su nombre de sus primeras palabras. ¿A qué libro corresponde **שְׁמוֹת** (*Shemot*)? 🔊',
      audioTextHe: 'שְׁמוֹת',
      correct: 'Éxodo (lit. "Nombres")',
      why: 'Correcto: שְׁמוֹת (Shemot = "Nombres") es el segundo libro de la Torá, conocido en español como Éxodo.',
      wrongs: [
        { text: 'Génesis', trap: 'LIBRO_CONFUNDIDO', why: 'Génesis es בְּרֵאשִׁית (Bereshit = "En el principio").' },
        { text: 'Números', trap: 'LIBRO_CONFUNDIDO', why: 'Números es בְּמִדְבַּר (Bamidbar = "En el desierto").' },
        { text: 'Deuteronomio', trap: 'LIBRO_CONFUNDIDO', why: 'Deuteronomio es דְּבָרִים (Devarim = "Palabras").' }
      ],
      rule: 'Los 5 libros: 1. Bereshit (Génesis) · 2. Shemot (Éxodo) · 3. Vayikrá (Levítico) · 4. Bamidbar (Números) · 5. Devarim (Deuteronomio).',
      hint: 'Es el segundo libro de la Torá.'
    },
    {
      prompt: '¿Qué significa literalmente el nombre hebreo del cuarto libro de la Torá, **בְּמִדְבַּר** (*Bamidbar*, Números)? 🔊',
      audioTextHe: 'בְּמִדְבַּר',
      correct: 'En el desierto (בְּ־ "en" + מִדְבַּר "desierto")',
      why: 'Correcto: בְּמִדְבַּר combina el prefijo inseparable בְּ־ ("en") con מִדְבַּר ("desierto"), escenario principal del libro.',
      wrongs: [
        { text: 'En el principio', trap: 'LIBRO_CONFUNDIDO', why: '"En el principio" es בְּרֵאשִׁית (Bereshit).' },
        { text: 'Y llamó', trap: 'LIBRO_CONFUNDIDO', why: '"Y llamó" es וַיִּקְרָא (Vayikrá, Levítico).' },
        { text: 'Las palabras', trap: 'LIBRO_CONFUNDIDO', why: '"Palabras" es דְּבָרִים (Devarim, Deuteronomio).' }
      ],
      rule: 'בְּ (en) + מִדְבַּר (desierto) = Bamidbar (4° libro de la Torá).',
      hint: 'Empieza con el prefijo inseparable בְּ־ ("en") y describe el lugar de los 40 años de travesía.'
    }
  ],
  HEB_PARASHA_BERESHIT_SHEMOT: [
    {
      prompt: 'La tercera Parashá de Génesis se llama **לֶךְ־לְךָ** (*Lej Lejá*, Gn 12:1), dirigida a Abraham. ¿Qué significa literalmente en hebreo? 🔊',
      audioTextHe: 'לֶךְ לְךָ',
      correct: '"Vete para ti" / "Camina hacia ti mismo"',
      why: 'Correcto: לֶךְ (Lej = ve/camina) + לְךָ (Lejá = para ti) expresa el llamado a salir de la zona de confort hacia un propósito mayor.',
      wrongs: [
        { text: '"En el principio"', trap: 'PARASHA_CONFUNDIDA', why: '"En el principio" es la 1ra Parashá: Bereshit (בְּרֵאשִׁית).' },
        { text: '"Descanso / Consuelo"', trap: 'PARASHA_CONFUNDIDA', why: '"Descanso" es el significado de Noaj (נֹחַ), la 2da Parashá.' },
        { text: '"Y apareció"', trap: 'PARASHA_CONFUNDIDA', why: '"Y apareció" es Vayerá (וַיֵּרָא), la 4ta Parashá.' }
      ],
      rule: 'Primeras 4 Parashot: 1. Bereshit (Principio) · 2. Noaj (Descanso) · 3. Lej Lejá (Vete para ti) · 4. Vayerá (Y apareció).',
      hint: 'Es el famoso llamado a Abraham en Génesis 12:1.'
    },
    {
      prompt: '¿En qué Parashá del libro de Éxodo (*Shemot*) se relata la entrega de los **Diez Mandamientos** (*Aseret HaDibrot*) en el monte Sinaí? 🔊',
      audioTextHe: 'יִתְרוֹ',
      correct: 'Parashá Yitró (יִתְרוֹ — Jetro)',
      why: 'Correcto: en Parashá Yitró (Éxodo 18–20) el pueblo llega al Sinaí y recibe las Diez Palabras / Mandamientos.',
      wrongs: [
        { text: 'Parashá Noaj (נֹחַ)', trap: 'PARASHA_CONFUNDIDA', why: 'Parashá Noaj está en Génesis (el arca y el diluvio).' },
        { text: 'Parashá Bereshit (בְּרֵאשִׁית)', trap: 'PARASHA_CONFUNDIDA', why: 'Parashá Bereshit relata la Creación.' },
        { text: 'Parashá Vaetjanán (sin Éxodo)', trap: 'LIBRO_CONFUNDIDO', why: 'Vaetjanán repite los Diez Mandamientos, pero está en Deuteronomio (Devarim), no en Éxodo.' }
      ],
      rule: 'Parashá Yitró (Éxodo 18–20) = revelación en el monte Sinaí y los Diez Mandamientos.',
      hint: 'Lleva el nombre del suegro de Moisés.'
    }
  ],
  HEB_PARASHA_TERMOS_Y_RAICES: [
    {
      prompt: 'En el estudio de la Parashá semanal, ¿qué significa exactamente la palabra **תּוֹרָה** (*Torá*) desde su raíz hebrea *yarah* (apuntar/enseñar)? 🔊',
      audioTextHe: 'תּוֹרָה',
      correct: 'Instrucción / Enseñanza / Guía (como una flecha que apunta al blanco)',
      why: 'Correcto: aunque suele traducirse como "ley", su raíz hebrea significa literalmente "instrucción" o "guía para dar en el blanco".',
      wrongs: [
        { text: 'Castigo estricto', trap: 'TRADUCCION_ERRONEA', why: 'La raíz *yarah* expresa dirección y enseñanza paternal, no castigo.' },
        { text: 'Cántico de guerra', trap: 'CONCEPTO_CRUZADO', why: 'Cántico es "Shirá" (שִׁירָה).' },
        { text: 'Pausa musical', trap: 'CONCEPTO_CRUZADO', why: 'Pausa musical/reflexiva es "Selah" (סֶלָה).' }
      ],
      rule: 'Torá (תּוֹרָה) = Instrucción/Guía | Mitzvá (מִצְוָה) = Mandamiento | Berajá (בְּרָכָה) = Bendición.',
      hint: 'Piensa en la idea de enseñanza y dirección hacia el blanco.'
    },
    {
      prompt: '¿Qué significan los dos términos clave que aparecen constantemente en la Parashá: **חֶסֶד** (*Jesed*) y **צְדָקָה** (*Tzedaká*)? 🔊',
      audioTextHe: 'חֶסֶד וּצְדָקָה',
      correct: 'Bondad amorosa (misericordia) y Justicia (rectitud)',
      why: 'Correcto: חֶסֶד (Jesed) es bondad leal/misericordia y צְדָקָה (Tzedaká, de la raíz Tzedek) significa justicia y rectitud aplicada.',
      wrongs: [
        { text: 'Guerra y Victoria', trap: 'VOCAB_CONFUNDIDO', why: 'Son valores éticos de compasión y justicia.' },
        { text: 'Cielo y Tierra', trap: 'VOCAB_CONFUNDIDO', why: 'Cielo y tierra son Shamayim y Eretz.' },
        { text: 'Silencio y Ayuno', trap: 'VOCAB_CONFUNDIDO', why: 'No corresponde al significado de Jesed y Tzedaká.' }
      ],
      rule: 'Jesed (חֶסֶד) = Bondad amorosa · Tzedaká (צְדָקָה) = Justicia/Rectitud · Emet (אֱמֶת) = Verdad.',
      hint: 'Son dos de las virtudes éticas centrales de toda la Escritura.'
    }
  ],
  HEB_BEGADKEFAT_DAGESH: [
    {
      prompt: '¿Cómo suena la letra **פּ** (con punto Dagesh adentro) frente a **פ** (sin punto)? 🔊',
      audioTextHe: 'פּ / פ',
      correct: 'פּ = P fuerte · פ = F suave',
      why: 'Correcto: el Dagesh adentro endurece la letra (בּ=B, כּ=K, פּ=P).',
      wrongs: [
        { text: 'פּ = F · פ = P', trap: 'INVERTIDO', why: 'Es al revés: con punto adentro suena fuerte (P).' },
        { text: 'Ambas suenan O', trap: 'JOLAM_CONFUNDIDO', why: 'El punto arriba es Jolam (O); el punto adentro es Dagesh.' },
        { text: 'Es muda', trap: 'LETRA_CONFUNDIDA', why: 'Las mudas son Alef (א) y Ayin (ע).' }
      ],
      rule: 'Con Dagesh: בּ=B · כּ=K · פּ=P | Sin Dagesh: ב=V · כ=J · פ=F.',
      hint: 'El punto adentro siempre da fuerza al sonido.'
    }
  ],
  HEB_SILABAS_SHEVA: [
    {
      prompt: 'En **בְּרֵאשִׁית** (*Bereshit*), ¿cómo suena el **Shevá** (dos puntos verticales) debajo de la Bet inicial? 🔊',
      audioTextHe: 'בְּרֵאשִׁית',
      correct: 'Como una "e" muy corta (Be-reshit)',
      why: 'Correcto: al inicio de palabra el Shevá es vocal y suena como una "e" breve.',
      wrongs: [
        { text: 'Como "o" larga', trap: 'VOCAL_ERRONEA', why: 'La vocal O es Jolam (punto arriba).' },
        { text: 'Como "i" larga', trap: 'VOCAL_ERRONEA', why: 'La vocal I es Jirik (un punto abajo).' },
        { text: 'Como "u"', trap: 'VOCAL_ERRONEA', why: 'La vocal U es Kubutz o Shuruk.' }
      ],
      rule: 'Shevá (אְ) al inicio de palabra = "e" corta · al cerrar sílaba = mudo.',
      hint: 'Escucha el comienzo de "Be-reshit".'
    }
  ],
  HEB_GENERO_PLURALES: [
    {
      prompt: '¿Cómo se dice **"libros"** en plural a partir de **סֵפֶר** (*sefer* = libro, masculino)? 🔊',
      audioTextHe: 'סְפָרִים',
      correct: 'סְפָרִים (sefarim, terminación -im)',
      why: 'Correcto: el plural masculino en hebreo generalmente termina en -im (־ִים).',
      wrongs: [
        { text: 'סְפָרוֹת (sefarot)', trap: 'PLURAL_FEMENINO', why: '-ot suele ser la terminación del plural femenino.' },
        { text: 'הַסֵּפֶר (hasefer)', trap: 'ARTICULO', why: 'Eso significa "el libro" en singular.' },
        { text: 'בְּסֵפֶר (besefer)', trap: 'PREFIJO', why: 'Eso significa "en un libro".' }
      ],
      rule: 'Masculino plural = -im (־ִים) · Femenino plural = -ot (־וֹת).',
      hint: 'Busca la terminación masculina plural "-im".'
    }
  ],
  HEB_SHORESH_RAICES: [
    {
      prompt: 'La palabra **שָׁלוֹם** (*Shalom* = paz) y **שָׁלֵם** (*Shalem* = completo) comparten la misma raíz (*Shoresh*) de 3 letras: 🔊',
      audioTextHe: 'שָׁלוֹם',
      correct: 'ש-ל-ם (Shin - Lamed - Mem)',
      why: 'Correcto: al quitar las vocales quedan las 3 consonantes de la raíz ש-ל-ם.',
      wrongs: [
        { text: 'כ-ת-ב (escribir)', trap: 'RAIZ_DISTINTA', why: 'כ-ת-ב es la raíz de escribir (katav, mijtav).' },
        { text: 'מ-ל-ך (reinar)', trap: 'RAIZ_DISTINTA', why: 'מ-ל-ך es la raíz de rey (melej).' },
        { text: 'א-ה-ב (amar)', trap: 'RAIZ_DISTINTA', why: 'א-ה-ב es la raíz de amor (ahavá).' }
      ],
      rule: 'Toda palabra hebrea nace de una raíz (Shoresh) de 3 consonantes.',
      hint: 'Saca las consonantes de "Sha-Lo-M".'
    }
  ],
  HEB_NUMEROS_SALUDOS: [
    {
      prompt: 'En el Shemá (**שְׁמַע יִשְׂרָאֵל**), ¿qué número significa **אֶחָד** (*Ejad*)? 🔊',
      audioTextHe: 'אֶחָד',
      correct: '1 (Uno / Unidad)',
      why: 'Correcto: Ejad significa "uno" ("Adonai Uno es").',
      wrongs: [
        { text: '2 (Dos)', trap: 'NUMERO_CONFUNDIDO', why: '2 es Shnayim (שְׁנַיִם).' },
        { text: '3 (Tres)', trap: 'NUMERO_CONFUNDIDO', why: '3 es Shalosh (שָׁלוֹשׁ).' },
        { text: '5 (Cinco)', trap: 'NUMERO_CONFUNDIDO', why: '5 es Jamesh (חָמֵשׁ).' }
      ],
      rule: '1 Ejad · 2 Shnayim · 3 Shalosh · 4 Arba · 5 Jamesh.',
      hint: 'Recuerda: "Adonai ___".'
    }
  ],
  HEB_BERAJOT_TORA: [
    {
      prompt: '¿Qué significa la famosa frase de ánimo de Josué 1:9: **חֲזַק וֶאֱמָץ** (*Jazak Ve’ematz*)? 🔊',
      audioTextHe: 'חֲזַק וֶאֱמָץ',
      correct: '¡Esfuérzate y sé valiente!',
      why: 'Correcto: es el grito de ánimo hebreo para seguir adelante con fe y valor.',
      wrongs: [
        { text: 'Buenas noches', trap: 'SALUDO_CONFUNDIDO', why: 'Buenas noches es Laila Tov.' },
        { text: 'Muchas gracias', trap: 'SALUDO_CONFUNDIDO', why: 'Muchas gracias es Todá Rabá.' },
        { text: 'Con permiso', trap: 'SALUDO_CONFUNDIDO', why: 'Disculpa/permiso es Slijá.' }
      ],
      rule: 'Jazak Ve’ematz = ¡Esfuérzate y sé valiente! · Baruj HaShem = ¡Bendito sea el Nombre!',
      hint: 'Recuerda las palabras que Dios le dijo a Josué.'
    }
  ],
  HEB_LETRAS_1_7: [
    {
      prompt: 'Letra #1 **א (Alef · valor 1)**: ¿Cómo funciona la letra **א** en palabras bíblicas como **אֱלֹהִים** (*Elohim*) o **אָדָם** (*Adam*)? 🔊',
      audioTextHe: 'אָדָם',
      correct: 'Es consonante silenciosa: adopta el sonido de la vocal (Niqqud) que lleva',
      why: 'Correcto: Alef (א) es muda en hebreo moderno y sirve de soporte glotal para la vocal que la acompaña.',
      wrongs: [
        { text: 'Suena siempre como "L"', trap: 'LETRA_CONFUNDIDA', why: 'La letra que suena "L" es Lamed (ל).' },
        { text: 'Suena siempre como "Sh"', trap: 'LETRA_CONFUNDIDA', why: '"Sh" es Shin (שׁ).' },
        { text: 'Es una vocal fija "O"', trap: 'NO_ES_VOCAL', why: 'Las 22 letras del Alef-Bet son consonantes.' }
      ],
      rule: 'א Alef (1, muda) · ב Bet/Vet (2) · ג Guímel (3) · ד Dálet (4) · ה He (5) · ו Vav (6) · ז Zayin (7).',
      hint: 'Alef es la primera letra del Alef-Bet y no tiene sonido propio.'
    },
    {
      prompt: 'Letras #3 y #4 (**ג Guímel = 3** vs. **ד Dálet = 4**): ¿Cómo distingues visualmente **ד (Dálet)** de **ר (Resh)** en el texto bíblico (ej. **דָּוִד**, David)? 🔊',
      audioTextHe: 'דָּוִד',
      correct: 'ד (Dálet) tiene esquina recta arriba a la derecha; ר (Resh) es redondeada',
      why: 'Correcto: Dálet (ד) forma un ángulo recto con pequeña pestaña derecha; Resh (ר) tiene curva suave.',
      wrongs: [
        { text: 'ד suena como "R" y ר como "D"', trap: 'SONIDO_INVERTIDO', why: 'ד es Dálet (D) y ר es Resh (R).' },
        { text: 'ד lleva un pie hacia adelante como ג', trap: 'GUIMEL_VS_DALET', why: 'Guímel (ג) es la que tiene pie hacia la izquierda abajo.' },
        { text: 'Son la misma letra en distinta fuente', trap: 'PARES_TRAMPA', why: 'Son consonantes distintas (4 vs. 200).' }
      ],
      rule: 'ג Guímel (G, tiene "bota") · ד Dálet (D, ángulo recto) · ר Resh (R, curva suave).',
      hint: 'Observa el techo y la esquina superior derecha de ד.'
    },
    {
      prompt: 'Letra #5 **ה (He · valor 5)**: ¿Qué sonido tiene **ה** al inicio de **הַשָּׁמַיִם** (*HaShamayim*, los cielos) y cómo se diferencia de **ח (Jet)**? 🔊',
      audioTextHe: 'הַשָּׁמַיִם',
      correct: 'Suena como "H" suave aspirada y tiene un hueco abierto arriba a la izquierda',
      why: 'Correcto: ה (He) es abierta (suave, como "h" inglesa en house) y ח (Jet) es cerrada (fuerte como "j" española).',
      wrongs: [
        { text: 'Es completamente cerrada como ח', trap: 'HE_VS_JET', why: 'La cerrada arriba a la izquierda es ח (Jet).' },
        { text: 'Suena como "T" fuerte', trap: 'LETRA_CONFUNDIDA', why: '"T" es Tet (ט) o Tav (ת).' },
        { text: 'Suena como "M"', trap: 'LETRA_CONFUNDIDA', why: '"M" es Mem (מ).' }
      ],
      rule: 'ה (abierta = H suave, valor 5) · ח (cerrada = J fuerte, valor 8).',
      hint: 'Mira la patita izquierda de ה: no toca el techo.'
    },
    {
      prompt: 'Letra #6 **ו (Vav · valor 6)**: Además de sonar como **V** (en **וַיֹּאמֶר**), ¿qué dos vocales puede formar la **ו** en la Torá? 🔊',
      audioTextHe: 'וֹ וּ',
      correct: 'O (Jolam Malé: וֹ) con punto arriba, y U (Shuruk: וּ) con punto adentro',
      why: 'Correcto: Vav (ו) actúa como consonante "V" y como Mater Lectionis para "O" (וֹ) y "U" (וּ).',
      wrongs: [
        { text: 'Forma las vocales A y E', trap: 'VOCAL_ERRONEA', why: 'O (וֹ) y U (וּ) son las vocales de Vav.' },
        { text: 'Solo sirve como número 60', trap: 'GEMATRIA_ERRONEA', why: 'Vav vale 6 (60 es Samej ס).' },
        { text: 'Es muda al inicio de palabra', trap: 'SONIDO_ERRONEO', why: 'Al inicio suena "v" (ej. ve-, va-).' }
      ],
      rule: 'ו = V (valor 6) · וֹ = O · וּ = U.',
      hint: 'Punto arriba = O; punto en el centro = U.'
    },
    {
      prompt: 'Letra #7 **ז (Zayin · valor 7)**: ¿Qué significa la palabra bíblica **זָכַר** (*Zajar*, raíz de Zacarías) que empieza con **ז**? 🔊',
      audioTextHe: 'זָכַר',
      correct: 'Recordar / hacer memoria (sonido "Z" vibrante como abeja)',
      why: 'Correcto: Zayin (ז) suena como "z" vibrante inglesa (zumbido) y en זָכַר significa recordar.',
      wrongs: [
        { text: 'Correr rápido', trap: 'VOCAB_ERRONEO', why: 'Correr es רָץ (ratz).' },
        { text: 'Escribir un libro', trap: 'VOCAB_ERRONEO', why: 'Escribir es כָּתַב (katav).' },
        { text: 'Dormir en paz', trap: 'VOCAB_ERRONEO', why: 'Dormir es יָשַׁן (yashán).' }
      ],
      rule: 'ז Zayin (valor 7, sonido "z" vibrante). Raíz ז-כ-ר = recordar.',
      hint: 'Zacarías significa "Adonai recuerda".'
    }
  ],
  HEB_LETRAS_8_14: [
    {
      prompt: 'Letras #8 y #9 (**ח Jet = 8** y **ט Tet = 9**): ¿Cómo suena **ט** en **טוֹב** (*Tov* = bueno, Génesis 1:4)? 🔊',
      audioTextHe: 'טוֹב',
      correct: 'Suena como "T" (טוֹב = Tov = bueno)',
      why: 'Correcto: Tet (ט) suena como "T" y junto a וֹ (O) + ב (V) forma טוֹב (Tov = bueno).',
      wrongs: [
        { text: 'Suena como "M" en Maj', trap: 'TET_VS_MEM', why: 'No confundas ט (Tet = T, abierta arriba) con מ (Mem = M).' },
        { text: 'Suena como "S"', trap: 'LETRA_CONFUNDIDA', why: '"S" es Samej (ס) o Sin (שׂ).' },
        { text: 'Es muda como Alef', trap: 'LETRA_CONFUNDIDA', why: 'Tet tiene sonido claro de "T".' }
      ],
      rule: 'ח Jet (8, J fuerte) · ט Tet (9, T) · י Yod (10, Y/I).',
      hint: 'Recuerda la expresión "Boker Tov" (buenos días).'
    },
    {
      prompt: 'Letra #10 **י (Yod · valor 10)**: Es la letra más pequeña del Alef-Bet. ¿Qué palabra clave empieza con **י** en **יִשְׂרָאֵל** (*Israel*)? 🔊',
      audioTextHe: 'יִשְׂרָאֵל',
      correct: 'Suena como "Y" (o vocal "I") y es la primera letra de Israel y Yeshúa',
      why: 'Correcto: Yod (י) es la letra más pequeña ("ni una jota/yod"), vale 10 y suena "y" / "i".',
      wrongs: [
        { text: 'Vale 100 y suena "K"', trap: 'GEMATRIA_ERRONEA', why: '100 es Kof (ק); Yod vale 10.' },
        { text: 'Es una letra Sofit final', trap: 'NO_ES_SOFIT', why: 'Las 5 Sofit son ך ם ן ף ץ.' },
        { text: 'Suena como "V"', trap: 'YOD_VS_VAV', why: 'י es corta (Y); ו baja hasta el renglón (V).' }
      ],
      rule: 'י Yod (10): la más pequeña del Alef-Bet (distinta de ו Vav que es larga).',
      hint: '¿Con qué letra empieza יִשְׂרָאֵל a la derecha?'
    },
    {
      prompt: 'Letra #11 **כ / כּ / ך (Kaf · valor 20)**: ¿Qué ocurre con **כ** en **בְּרָכָה** (*Berajá* = bendición) vs. **כֹּל** (*Kol* = todo)? 🔊',
      audioTextHe: 'בְּרָכָה',
      correct: 'Sin punto (כ) suena "J" suave/fuerte; con punto Dagesh (כּ) suena "K"',
      why: 'Correcto: Kaf es letra Begadkefat: כּ = K (Kol), כ = J (Berajá), y al final de palabra toma forma Sofit ך.',
      wrongs: [
        { text: 'Siempre suena "B"', trap: 'KAF_VS_BET', why: 'Bet (ב) tiene talón derecho; Kaf (כ) es curva.' },
        { text: 'Su Sofit es ם', trap: 'SOFIT_CONFUNDIDA', why: 'La Sofit de Kaf es ך (Kaf Sofit), no ם (Mem).' },
        { text: 'Es silenciosa', trap: 'SONIDO_ERRONEO', why: 'Suena K (כּ) o J (כ).' }
      ],
      rule: 'כּ = K · כ = J · ך = Kaf Sofit (valor 20).',
      hint: 'En Berajá no lleva punto adentro.'
    },
    {
      prompt: 'Letra #12 **ל (Lamed · valor 30)**: Es la única letra cuyo mástil sube por encima del renglón. ¿Qué significa **לֵב** (*Lev*) en el Tanaj? 🔊',
      audioTextHe: 'לֵב',
      correct: 'Corazón / mente interior (Lamed = L + Bet = V → Lev)',
      why: 'Correcto: ל (L) + ֵ (E) + ב (V) = לֵב (*Lev*, corazón), palabra central en el Shemá ("con todo tu corazón").',
      wrongs: [
        { text: 'Agua', trap: 'VOCAB_ERRONEO', why: 'Agua es מַיִם (Mayim).' },
        { text: 'Luz', trap: 'VOCAB_ERRONEO', why: 'Luz es אוֹר (Or).' },
        { text: 'Rey', trap: 'VOCAB_ERRONEO', why: 'Rey es מֶלֶךְ (Melej).' }
      ],
      rule: 'ל Lamed (30, sonido "L"): "la torre" que sobresale arriba.',
      hint: 'ל + ֵ + ב = L-e-v.'
    },
    {
      prompt: 'Letras #13 y #14 (**מ/ם Mem = 40** y **נ/ן Nun = 50**): ¿Qué palabra bíblica combina **מ** + **ל** + **ך** (**מֶלֶךְ**, *Melej*)? 🔊',
      audioTextHe: 'מֶלֶךְ',
      correct: 'Rey (Melej = M-e-l-e-j, con Kaf Sofit ךְ al final)',
      why: 'Correcto: מ (M) + ל (L) + ך (J final) forma מֶלֶךְ (*Melej* = Rey).',
      wrongs: [
        { text: 'Paz', trap: 'VOCAB_ERRONEO', why: 'Paz es שָׁלוֹם (Shalom).' },
        { text: 'Camino', trap: 'VOCAB_ERRONEO', why: 'Camino es דֶּרֶךְ (Derej).' },
        { text: 'Casa', trap: 'VOCAB_ERRONEO', why: 'Casa es בַּיִת (Bayit).' }
      ],
      rule: 'מ/ם Mem (40, M) · נ/ן Nun (50, N).',
      hint: 'M-e-l-e-j: "Baruj Atá Adonai... Melej HaOlam".'
    }
  ],
  HEB_LETRAS_15_22: [
    {
      prompt: 'Letras #15 y #16 (**ס Samej = 60** y **ע Ayin = 70**): ¿En qué se diferencia **ס (Samej)** de **ע (Ayin)** en **עוֹלָם** (*Olam* = mundo/eternidad)? 🔊',
      audioTextHe: 'עוֹלָם',
      correct: 'ס suena "S" (círculo cerrado); ע (Ayin) es silenciosa/gutural y adopta la vocal (O-lam)',
      why: 'Correcto: Samej (ס) es un círculo que suena "S", mientras Ayin (ע) es consonante gutural silenciosa (en עוֹלָם toma la vocal O).',
      wrongs: [
        { text: 'ע suena como "S" y ס es muda', trap: 'SONIDO_INVERTIDO', why: 'ס es S y ע es silenciosa/gutural.' },
        { text: 'Ambas suenan como "M"', trap: 'SAMEJ_VS_MEM', why: 'M final es ם (cuadrada); ס es redonda (S).' },
        { text: 'ע siempre suena como "P"', trap: 'LETRA_CONFUNDIDA', why: 'P es Pe (פּ).' }
      ],
      rule: 'ס Samej (60, S) · ע Ayin (70, silenciosa/gutural).',
      hint: 'En עוֹלָם (Olam), ¿suena la primera letra o escuchas directo "O"?',
    },
    {
      prompt: 'Letras #17 y #18 (**פ/פּ/ף Pe = 80** y **צ/ץ Tzadi = 90**): ¿Cómo suena **צ** en **צֶדֶק** (*Tzedek* = justicia)? 🔊',
      audioTextHe: 'צֶדֶק',
      correct: 'Suena como "Tz" (ts, como en "pizza") → Tzedek',
      why: 'Correcto: Tzadi (צ, final ץ) suena siempre "Tz" (ts), y en צֶדֶק significa justicia/rectitud.',
      wrongs: [
        { text: 'Suena como "P"', trap: 'TZADI_VS_PE', why: '"P" es פּ (Pe con Dagesh).' },
        { text: 'Suena como "Sh"', trap: 'LETRA_CONFUNDIDA', why: '"Sh" es שׁ (Shin).' },
        { text: 'Suena como "K"', trap: 'LETRA_CONFUNDIDA', why: '"K" es כּ o ק.' }
      ],
      rule: 'פּ=P / פ=F / ף=F final (80) · צ/ץ Tzadi = Tz (90).',
      hint: 'Recuerda Tzedaká / Tzedek (justicia).'
    },
    {
      prompt: 'Letras #19 y #20 (**ק Kof = 100** y **ר Resh = 200**): ¿Qué letra forma el famoso título **קָדוֹשׁ** (*Kadosh* = santo)? 🔊',
      audioTextHe: 'קָדוֹשׁ',
      correct: 'ק (Kof, sonido "K" con patita que baja del renglón)',
      why: 'Correcto: Kof (ק) suena "K", vale 100 y su trazo izquierdo baja por debajo del renglón.',
      wrongs: [
        { text: 'ר (Resh = R)', trap: 'LETRA_CONFUNDIDA', why: 'Resh suena "R".' },
        { text: 'מ (Mem = M)', trap: 'LETRA_CONFUNDIDA', why: 'Mem suena "M".' },
        { text: 'ת (Tav = T)', trap: 'LETRA_CONFUNDIDA', why: 'Tav suena "T".' }
      ],
      rule: 'ק Kof (100, K, baja del renglón) · ר Resh (200, R).',
      hint: 'Ka-dosh empieza con sonido "K".'
    },
    {
      prompt: 'Letra #21 **שׁ / שׂ (Shin/Sin · valor 300)**: En **שָׁלוֹם** (*Shalom*) vs. **יִשְׂרָאֵל** (*Israel*), ¿cómo cambia el sonido? 🔊',
      audioTextHe: 'שָׁלוֹם',
      correct: 'Punto a la derecha (שׁ) = "Sh" · Punto a la izquierda (שׂ) = "S"',
      why: 'Correcto: Shin (שׁ) lleva el punto arriba a la derecha (Shalom); Sin (שׂ) a la izquierda (Israel).',
      wrongs: [
        { text: 'Punto a la izquierda suena "Sh"', trap: 'SHIN_VS_SIN', why: 'Derecha = Sh; Izquierda = S.' },
        { text: 'Ambas suenan "Tz"', trap: 'LETRA_CONFUNDIDA', why: '"Tz" es Tzadi (צ).' },
        { text: 'Sin punto suena "M"', trap: 'LETRA_CONFUNDIDA', why: 'Siempre es Sh o S.' }
      ],
      rule: 'שׁ = Sh (derecha) · שׂ = S (izquierda) · valor 300.',
      hint: 'En Shalom, el punto está a la derecha.'
    },
    {
      prompt: 'Letra #22 **ת (Tav · valor 400)**: La última letra del Alef-Bet. ¿Qué palabra clave termina con **ת** en **בְּרֵאשִׁית** (*Bereshit*) y **אֱמֶת** (*Emet*)? 🔊',
      audioTextHe: 'אֱמֶת',
      correct: 'ת suena "T" (en אֱמֶת = verdad, formada por la 1ª, la del medio y la última letra: א-מ-ת)',
      why: 'Correcto: Tav (ת) suena "T" (valor 400). Como enseñan los sabios, אֱמֶת (Verdad) une Alef (1ª), Mem (medio) y Tav (última).',
      wrongs: [
        { text: 'ת suena "J" fuerte como ח', trap: 'TAV_VS_JET', why: 'ת tiene un pie izquierdo doblado hacia afuera y suena "T"; ח es "J".' },
        { text: 'ת es silenciosa', trap: 'SONIDO_ERRONEO', why: 'Tav siempre suena "T".' },
        { text: 'ת vale 1', trap: 'GEMATRIA_ERRONEA', why: 'Alef vale 1; Tav vale 400.' }
      ],
      rule: 'ת Tav (400, T): última letra del Alef-Bet. אֱמֶת = Alef + Mem + Tav.',
      hint: '¿Con qué letra termina "Eme-T"?'
    }
  ],
  HEB_KAMATZ_KATAN_MAQQEF: [
    {
      prompt: 'Regla **Daat Mikrá**: ¿Cómo se pronuncia **כָּל־הָאָרֶץ** cuando **כָּל** lleva Kamatz en sílaba cerrada átona unida por el guion **Maqqef (־)**? 🔊',
      audioTextHe: 'כָּל־הָאָרֶץ',
      correct: '"Kol-HaAretz" (es Kamatz Katan y suena "O", NO "Kal")',
      why: 'Correcto: en ediciones masoréticas como Daat Mikrá, el Kamatz en sílaba cerrada sin acento (unida por Maqqef ־) es **Kamatz Katan** y se lee "O" (*Kol*).',
      wrongs: [
        { text: '"Kal-HaAretz" (suena "A")', trap: 'KAMATZ_GADOL_ERRONEO', why: 'Al llevar Maqqef (־), כָּל־ pierde su acento y el Kamatz se vuelve Katan ("O").' },
        { text: '"Kil-HaAretz" (suena "I")', trap: 'VOCAL_CONFUNDIDA', why: 'Kamatz Katan siempre suena "O".' },
        { text: '"Kel-HaAretz" (suena "E")', trap: 'VOCAL_CONFUNDIDA', why: 'Kamatz Katan suena "O" breve.' }
      ],
      rule: 'Kamatz Katan = suena "O" en sílaba cerrada átona (ej. כָּל־ = Kol, חָכְמָה = Jojmá).',
      hint: 'Recuerda cómo se dice "todo el mundo": Kol HaOlam.'
    },
    {
      prompt: 'En Proverbios (**מִשְׁלֵי**), ¿cómo se lee **חָכְמָה** (sabiduría) aplicando la regla de Kamatz Katan antes de Shevá? 🔊',
      audioTextHe: 'חָכְמָה',
      correct: 'Jojmá (la primera vocal suena "O")',
      why: 'Correcto: חָכְ־ es sílaba cerrada átona antes de Shevá silencioso, por lo tanto el Kamatz es Katan ("O") → *Jojmá*.',
      wrongs: [
        { text: 'Jajmá (suena "A")', trap: 'KAMATZ_GADOL_ERRONEO', why: 'Sin Meteg debajo de חָ, es Kamatz Katan ("O").' },
        { text: 'Jejmá (suena "E")', trap: 'VOCAL_CONFUNDIDA', why: 'Kamatz Katan suena "O".' },
        { text: 'Jijmá (suena "I")', trap: 'VOCAL_CONFUNDIDA', why: 'Kamatz Katan suena "O".' }
      ],
      rule: 'En Daat Mikrá, el signo Meteg (ֽ) indica Kamatz Gadol ("A"); sin Meteg en sílaba cerrada átona es Kamatz Katan ("O").',
      hint: 'La palabra hebrea para sabiduría es Jojmá.'
    },
    {
      prompt: '¿Para qué sirve la línea horizontal alta **Maqqef (־)** en **אֶת־הַשָּׁמַיִם** (Génesis 1:1)? 🔊',
      audioTextHe: 'אֶת־הַשָּׁמַיִם',
      correct: 'Une dos palabras en una sola unidad de acento (la primera pierde su acento propio)',
      why: 'Correcto: el Maqqef (־) enlaza una palabra corta (como אֶת־, כָּל־, עַל־) con la siguiente para leerlas juntas.',
      wrongs: [
        { text: 'Indica que se debe hacer una pausa larga', trap: 'FUNCION_INVERTIDA', why: 'Al contrario, une las palabras sin pausa.' },
        { text: 'Cambia la consonante a Sofit', trap: 'NO_ES_SOFIT', why: 'No afecta el trazo de la consonante.' },
        { text: 'Significa que la palabra está en plural', trap: 'MORFOLOGIA_ERRONEA', why: 'Es un signo prosódico/masorético de unión.' }
      ],
      rule: 'Maqqef (־) une palabras bajo un solo acento principal.',
      hint: 'Funciona parecido a un guion de enlace.'
    },
    {
      prompt: 'En **הַשָּׁמַיִם** (*HaShamayim*), ¿qué función cumple el punto **Dagesh Jazak** dentro de la **שּׁ** después del artículo **הַ**? 🔊',
      audioTextHe: 'הַשָּׁמַיִם',
      correct: 'Duplica la consonante (Dagesh fuerte) tras el artículo definido הַ',
      why: 'Correcto: el artículo definido הַ (el/los) normalmente coloca un Dagesh Jazak (fuerte) en la letra siguiente.',
      wrongs: [
        { text: 'Convierte la שׁ en silenciosa', trap: 'FUNCION_ERRONEA', why: 'El Dagesh Jazak la refuerza/duplica, nunca la silencia.' },
        { text: 'La cambia a vocal "U"', trap: 'SHURUK_CONFUNDIDO', why: 'El punto de vocal "U" es solo en וּ (Shuruk).' },
        { text: 'Indica fin de versículo', trap: 'SOF_PASUK_CONFUNDIDO', why: 'Fin de versículo es Sof Pasuk (׃).' }
      ],
      rule: 'Dagesh Kal (en ב ג ד כ פ ת al inicio) vs. Dagesh Jazak (duplica cualquier letra no gutural).',
      hint: 'Viene justo después del prefijo הַ (el/los).'
    }
  ],
  HEB_BIB_VAV_HIPUJ: [
    {
      prompt: 'En Génesis 1:3 (**וַיֹּאמֶר אֱלֹהִים** · *Vayomer Elohim*), ¿qué hace el **Vav HaHipuj (וַ)** al verbo futuro יֹאמֶר (*dirá*)? 🔊',
      audioTextHe: 'וַיֹּאמֶר אֱלֹהִים',
      correct: 'Lo convierte en PASADO narrativo: "Y dijo Dios"',
      why: 'Correcto: el Vav HaHipuj (Vav conversivo con Pataj + Dagesh: וַיֹּאמֶר) transforma un imperfecto/futuro en pasado narrativo continuo.',
      wrongs: [
        { text: 'Lo deja en futuro: "Y dirá Dios"', trap: 'SIN_CONVERSION_VAV', why: 'Eso sería con Vav simple (וְיֹאמֶר), no con וַיֹּאמֶר.' },
        { text: 'Lo convierte en una pregunta', trap: 'HE_INTERROGATIVA_CONFUNDIDA', why: 'La pregunta lleva הֲ (He interrogativa), no וַ.' },
        { text: 'Lo vuelve plural', trap: 'MORFOLOGIA_ERRONEA', why: 'El verbo sigue en 3ª persona singular.' }
      ],
      rule: 'וַ + Dagesh (Vav HaHipuj) + Imperfecto = Pasado narrativo bíblico ("Y dijo", "Y vio").',
      hint: 'Recuerda cómo traduce Génesis 1:3: "Y ___ Dios: Sea la luz".'
    },
    {
      prompt: 'En Génesis 1:4 (**וַיַּרְא אֱלֹהִים** · *Vayar Elohim*), ¿qué significa esta forma con Vav conversivo? 🔊',
      audioTextHe: 'וַיַּרְא אֱלֹהִים',
      correct: 'Y vio Dios (raíz ר-א-ה = ver)',
      why: 'Correcto: וַיַּרְא viene de la raíz ר-א-ה (ver) convertida a pasado narrativo por el וַ.',
      wrongs: [
        { text: 'Y creará Dios', trap: 'RAIZ_CONFUNDIDA', why: 'Crear es ב-ר-א (בָּרָא).' },
        { text: 'Y escuchó Dios', trap: 'RAIZ_CONFUNDIDA', why: 'Escuchar es ש-מ-ע.' },
        { text: 'Y bendijo Dios', trap: 'RAIZ_CONFUNDIDA', why: 'Bendecir es ב-ר-ך.' }
      ],
      rule: 'וַיַּרְא = "Y vio" · וַיִּקְרָא = "Y llamó" · וַיַּעַשׂ = "E hizo".',
      hint: '"Y ___ Dios que la luz era buena".'
    },
    {
      prompt: 'En contraste, en el Shemá (**וְאָהַבְתָּ** · *Ve’ahavtá* = "Y amarás"), ¿qué hace el **וְ (Vav con Shevá)** delante de un verbo Perfecto (pasado)? 🔊',
      audioTextHe: 'וְאָהַבְתָּ',
      correct: 'Lo convierte en FUTURO / mandato continuo: "Y amarás"',
      why: 'Correcto: en hebreo bíblico, וְ + Perfecto (Qatal) invierte el tiempo hacia el futuro o instrucción continua (*Ve’ahavtá* = "Y amarás").',
      wrongs: [
        { text: 'Lo deja en pasado: "Y amaste"', trap: 'SIN_CONVERSION_VAV', why: 'Sin וְ sería "amaste"; con וְ (Vav HaHipuj) pasa a futuro/mandato.' },
        { text: 'Lo niega: "No ames"', trap: 'NEGACION_ERRONEA', why: 'La negación usa לֹא (Lo).' },
        { text: 'Significa "porque"', trap: 'CONECTOR_ERRONEO', why: '"Porque" es כִּי (Ki).' }
      ],
      rule: 'וְ + Perfecto (Qatal) → Futuro/Mandato (ej. וְהָיָה "y sucederá", וְאָהַבְתָּ "y amarás").',
      hint: 'Deuteronomio 6:5: "Y amarás al Señor tu Dios...".'
    },
    {
      prompt: '¿Qué significa la famosa fórmula bíblica **וַיְהִי** (*Vayehí*) que abre libros enteros como Rut, Ester y Josué? 🔊',
      audioTextHe: 'וַיְהִי',
      correct: '"Y aconteció / Y fue" (pasado narrativo de ה-י-ה)',
      why: 'Correcto: וַיְהִי es el Vav conversivo del verbo ser/existir (ה-י-ה), traducido clásicamente como "Y aconteció / Y fue".',
      wrongs: [
        { text: '"Y será en el futuro"', trap: 'TIEMPO_INVERTIDO', why: '"Y será / sucederá" es וְהָיָה (Vehayá).' },
        { text: '"No habrá"', trap: 'NEGACION_ERRONEA', why: 'No tiene partícula negativa.' },
        { text: '"He aquí"', trap: 'VOCAB_ERRONEO', why: '"He aquí" es הִנֵּה (Hiné).' }
      ],
      rule: 'וַיְהִי (Vayehí) = "Y aconteció / fue" · וְהָיָה (Vehayá) = "Y será / sucederá".',
      hint: 'Génesis 1:3: "...וַיְהִי אוֹר" (y fue la luz).'
    }
  ],
  HEB_BIB_SUFIJOS_POSESIVOS: [
    {
      prompt: 'En **שְׁמוֹ** (*Shemó* = de שֵׁם *nombre* + sufijo **וֹ**), ¿qué significa el sufijo **וֹ (-ó)**? 🔊',
      audioTextHe: 'שְׁמוֹ',
      correct: 'Su nombre (de Él, masculino singular)',
      why: 'Correcto: el sufijo וֹ (-o) al final de un sustantivo indica posesión de 3ª persona masculina singular ("su de él").',
      wrongs: [
        { text: 'Mi nombre', trap: 'SUFIJO_CONFUNDIDO', why: '"Mi" es el sufijo י- (-í): שְׁמִי (Shemí).' },
        { text: 'Tu nombre', trap: 'SUFIJO_CONFUNDIDO', why: '"Tu" (masc.) es ךָ- (-já): שִׁמְךָ (Shimjá).' },
        { text: 'Nuestro nombre', trap: 'SUFIJO_CONFUNDIDO', why: '"Nuestro" es נוּ- (-nu): שְׁמֵנוּ.' }
      ],
      rule: 'Sufijos posesivos clave: יִ (-í = mi) · ךָ (-já = tu) · וֹ (-ó = su de él) · הּ (-áh = su de ella) · נוּ (-nu = nuestro).',
      hint: 'Salmo 23: "...לְמַעַן שְׁמוֹ" (por amor de SU nombre).'
    },
    {
      prompt: 'En el Salmo 23 (**יְהוָה רֹעִי** · *Adonai Ro’í*), ¿qué indica el sufijo **יִ (-í)** al final de **רֹעֶה** (pastor)? 🔊',
      audioTextHe: 'רֹעִי',
      correct: '"MI pastor" (posesivo 1ª persona singular)',
      why: 'Correcto: el sufijo יִ (-í) significa "mi" (Adonai Ro’í = "El Señor es mi pastor").',
      wrongs: [
        { text: '"Su pastor (de ellos)"', trap: 'SUFIJO_CONFUNDIDO', why: '"De ellos" es ם- (-am/-em).' },
        { text: '"Tu pastor"', trap: 'SUFIJO_CONFUNDIDO', why: '"Tu" es ךָ- (-já) o ךְ- (-ej).' },
        { text: '"Los pastores" (plural)', trap: 'PLURAL_POR_POSESIVO', why: 'Plural masculino es ים- (-im), no י- (-i).' }
      ],
      rule: 'יִ (-í) al final de un sustantivo = "mi" (ej. אָבִי = mi padre, בֵּיתִי = mi casa, רֹעִי = mi pastor).',
      hint: '"El Señor es ___ pastor, nada me faltará".'
    },
    {
      prompt: 'En **עַמְּךָ** (*Amjá*, de עַם *pueblo*), ¿qué significa el sufijo **ךָ (-já)**? 🔊',
      audioTextHe: 'עַמְּךָ',
      correct: '"Tu pueblo" (dirigido a un hombre o a Dios en oración)',
      why: 'Correcto: ךָ (-já) es el sufijo posesivo de 2ª persona masculina singular ("tu").',
      wrongs: [
        { text: '"Mi pueblo"', trap: 'SUFIJO_CONFUNDIDO', why: '"Mi pueblo" es עַמִּי (Amí).' },
        { text: '"Su pueblo (de él)"', trap: 'SUFIJO_CONFUNDIDO', why: '"Su pueblo" es עַמּוֹ (Amó).' },
        { text: '"Nuestro pueblo"', trap: 'SUFIJO_CONFUNDIDO', why: '"Nuestro pueblo" es עַמֵּנוּ (Aménu).' }
      ],
      rule: 'ךָ (-já) = "tu" (masc.) · ךְ (-ej) = "tu" (fem.).',
      hint: 'Salmo 28:9: "Salva a ___ pueblo (עַמְּךָ)".'
    },
    {
      prompt: 'En **אֱלֹהֵינוּ** (*Eloheinu* en la berajá), ¿qué significa el sufijo **נוּ (-nu)**? 🔊',
      audioTextHe: 'אֱלֹהֵינוּ',
      correct: '"Nuestro Dios" (1ª persona plural)',
      why: 'Correcto: נוּ (-nu) al final indica posesión colectiva "nuestro / nuestra" (*Eloheinu* = Nuestro Dios, *Avinu* = Nuestro Padre).',
      wrongs: [
        { text: '"Mi Dios"', trap: 'SUFIJO_CONFUNDIDO', why: '"Mi Dios" es אֱלֹהַי (Elohai) o אֵלִי (Elí).' },
        { text: '"Vuestro Dios"', trap: 'SUFIJO_CONFUNDIDO', why: '"Vuestro" es כֶם- (-jem).' },
        { text: '"Sus dioses"', trap: 'SUFIJO_CONFUNDIDO', why: '"De ellos" es הֶם- (-hem).' }
      ],
      rule: 'נוּ (-nu) = "nuestro/a" (אָבִינוּ Avinu = Nuestro Padre; מַלְכֵּנוּ Malkeinu = Nuestro Rey).',
      hint: 'Recuerda el inicio de las bendiciones: "Baruj Atá Adonai Eloheinu...".'
    }
  ],
  HEB_BIB_SMIJUT: [
    {
      prompt: 'En hebreo bíblico, ¿cómo se expresa "la casa de Dios" (**בֵּית אֵל**) o "la palabra de Adonai" (**דְּבַר ה׳**) sin usar la palabra "de"? 🔊',
      audioTextHe: 'בֵּית אֵל',
      correct: 'Por Estado Constructo (Smijut): poniendo los dos sustantivos seguidos (el 1° se acorta)',
      why: 'Correcto: el **Smijut** (estado constructo) une dos sustantivos como "X de Y" sin palabra intermedia; la primera palabra acorta su vocal (בַּיִת → בֵּית, דָּבָר → דְּבַר).',
      wrongs: [
        { text: 'Agregando la palabra "שֶׁל" siempre en la Torá', trap: 'MODERNO_VS_BIBLICO', why: 'שֶׁל (shel) es típico del hebreo rabínico/moderno; en el Tanaj domina el Smijut.' },
        { text: 'Invirtiendo el orden: "אֵל בַּיִת"', trap: 'ORDEN_INVERTIDO', why: 'En Smijut va primero lo poseído y luego el poseedor.' },
        { text: 'Poniendo el artículo הַ en ambas palabras', trap: 'REGLA_ARTICULO_SMIJUT', why: 'En Smijut el artículo הַ va SOLO en la segunda palabra (בֵּית הַמֶּלֶךְ = la casa del rey).' }
      ],
      rule: 'Smijut (Constructo): Sustantivo 1 (acortado, sin הַ) + Sustantivo 2 (lleva el הַ si es definido).',
      hint: 'בַּיִת (casa) se acorta a בֵּית (casa de...) en Bet-El.'
    },
    {
      prompt: '¿Qué significa el nombre bíblico **בֵּית לֶחֶם** (*Bet Lejem* = Belén) usando el Smijut? 🔊',
      audioTextHe: 'בֵּית לֶחֶם',
      correct: 'Casa del pan (בֵּית = casa de + לֶחֶם = pan)',
      why: 'Correcto: בֵּית (forma constructa de בַּיִת = casa) + לֶחֶם (pan) = "Casa del pan".',
      wrongs: [
        { text: 'Casa de piedra', trap: 'VOCAB_ERRONEO', why: 'Piedra es אֶבֶן (Even).' },
        { text: 'Ciudad de paz', trap: 'VOCAB_ERRONEO', why: 'Ciudad es עִיר (Ir).' },
        { text: 'Monte de Dios', trap: 'VOCAB_ERRONEO', why: 'Monte es הַר (Har).' }
      ],
      rule: 'בֵּית (casa de) + לֶחֶם (pan) = Bet Lejem.',
      hint: 'Recuerda qué significa "Lejem" en la berajá del pan (HaMotzí Lejem).'
    },
    {
      prompt: 'En **תּוֹרַת ה׳** (*Torat Adonai* = la Torá/instrucción del Señor), ¿por qué **תּוֹרָה** termina en **ת (תּוֹרַת)**? 🔊',
      audioTextHe: 'תּוֹרַת יְהוָה',
      correct: 'Los sustantivos femeninos en הָ- cambian a תַ- en estado constructo ("Torá de...")',
      why: 'Correcto: en Smijut femenino, la terminación הָ- pasa a תַ- (*Torá* → *Torat*, *Mitzvá* → *Mitzvat*, *Berajá* → *Birkat*).',
      wrongs: [
        { text: 'Porque se volvió plural', trap: 'PLURAL_ERRONEO', why: 'Plural femenino es תוֹ- (-ot).' },
        { text: 'Porque está en pasado', trap: 'VERBO_POR_SUSTANTIVO', why: 'Torá es un sustantivo, no un verbo.' },
        { text: 'Es una errata de copia', trap: 'NO_ES_ERROR', why: 'Es la regla estándar del constructo femenino.' }
      ],
      rule: 'Constructo femenino: הָ- → תַ- (תּוֹרָה → תּוֹרַת, בְּרָכָה → בִּרְכַּת).',
      hint: 'Salmo 19:8: "תּוֹרַת ה׳ תְּמִימָה" (La Torá del Señor es perfecta).'
    },
    {
      prompt: '¿Dónde se coloca el artículo definido **הַ** en "el hijo del rey" (**בֶּן־הַמֶּלֶךְ**)? 🔊',
      audioTextHe: 'בֶּן־הַמֶּלֶךְ',
      correct: 'Solo en la segunda palabra (הַמֶּלֶךְ), haciendo definida a toda la frase',
      why: 'Correcto: en hebreo bíblico, la primera palabra del Smijut nunca lleva הַ; el artículo en la segunda palabra define toda la expresión.',
      wrongs: [
        { text: 'En ambas palabras: הַבֶּן הַמֶּלֶךְ', trap: 'DOBLE_ARTICULO', why: 'Nunca se pone הַ en la primera palabra del Smijut.' },
        { text: 'Solo en la primera: הַבֶּן מֶלֶךְ', trap: 'ARTICULO_INVERTIDO', why: 'Debe ir en la segunda palabra.' },
        { text: 'En ninguna, se omite siempre', trap: 'SIN_ARTICULO', why: 'Si es definido ("el"), lleva הַ en la segunda.' }
      ],
      rule: 'Regla de oro del Smijut: el הַ va SOLO en el último término.',
      hint: 'Observa dónde está הַ en בֶּן־הַמֶּלֶךְ.'
    }
  ],
  HEB_BIB_QATAL_YIQTOL: [
    {
      prompt: 'En Génesis 1:1 (**בָּרָא אֱלֹהִים** · *Bará Elohim*), ¿qué tiempo/aspecto bíblico representa **בָּרָא** (forma **Qatal**)? 🔊',
      audioTextHe: 'בָּרָא אֱלֹהִים',
      correct: 'Perfecto / acción completa (Pasado: "creó")',
      why: 'Correcto: la conjugación Qatal (sin prefijo, con sufijos al final) expresa acción completa / pasado (*Bará* = creó, *Shamar* = guardó).',
      wrongs: [
        { text: 'Futuro lejano ("creará")', trap: 'QATAL_VS_YIQTOL', why: 'Futuro/Imperfecto lleva prefijos (Yiqtol: יִבְרָא).' },
        { text: 'Imperativo ("¡crea!")', trap: 'IMPERATIVO_ERRONEO', why: 'Imperativo sería בְּרָא.' },
        { text: 'Infinitivo ("crear")', trap: 'INFINITIVO_ERRONEO', why: 'Infinitivo lleva לִ- (לִבְרֹא).' }
      ],
      rule: 'Qatal (sufijos al final) = Acción completa / Pasado · Yiqtol (prefijos א י ת נ) = Incompleta / Futuro.',
      hint: '"En el principio ___ Dios los cielos y la tierra".'
    },
    {
      prompt: 'En **יִשְׁמֹר** (*Yishmor*, Salmo 121:7: *Adonai Yishmorjá*), ¿qué indica el prefijo **יִ-** (forma **Yiqtol**)? 🔊',
      audioTextHe: 'יִשְׁמֹר',
      correct: 'Imperfecto / Futuro 3ª persona masc. ("Él guardará")',
      why: 'Correcto: los prefijos אֵינְתִּי (א, י, ת, נ) forman el Imperfecto/Futuro (Yiqtol). יִ- al inicio es "él ...rá" (*Yishmor* = guardará).',
      wrongs: [
        { text: 'Pasado ("Él guardó")', trap: 'QATAL_VS_YIQTOL', why: 'Pasado es שָׁמַר (Shamar).' },
        { text: '1ª persona ("Yo guardaré")', trap: 'PREFIJO_ERRONEO', why: '"Yo ...ré" lleva Alef (אֶשְׁמֹר).' },
        { text: 'Nosotros ("Guardaremos")', trap: 'PREFIJO_ERRONEO', why: '"Nosotros" lleva Nun (נִשְׁמֹר).' }
      ],
      rule: 'Prefijos Yiqtol (Eitan א-י-ת-נ): א = yo · ת = tú/ella · י = él · נ = nosotros.',
      hint: 'Salmo 121:7: "Adonai te guardará de todo mal".'
    },
    {
      prompt: '¿Qué prefijo Yiqtol indica **1ª persona singular ("Yo ...ré")** en **אֶשְׁמֹר** o **אֶקְרָא**? 🔊',
      audioTextHe: 'אֶקְרָא',
      correct: 'א (Alef) → "Yo clamaré / llamaré"',
      why: 'Correcto: א (Alef) al inicio del verbo en Yiqtol siempre indica "Yo" (*Ekrá* = yo clamaré, *Eshmor* = yo guardaré).',
      wrongs: [
        { text: 'נ (Nun)', trap: 'PREFIJO_ERRONEO', why: 'נ (Nun) indica "Nosotros" (*Nikrá*).' },
        { text: 'י (Yod)', trap: 'PREFIJO_ERRONEO', why: 'י (Yod) indica "Él" (*Yikrá*).' },
        { text: 'מ (Mem)', trap: 'PREFIJO_PARTICIPIO', why: 'מ suele marcar participios en Pi’el/Hif’il.' }
      ],
      rule: 'Mnemotecnia bíblica איתן (Eitan): א = Yo · י = Él · ת = Tú/Ella · נ = Nosotros.',
      hint: 'Recuerda la primera letra de אֲנִי (Aní = Yo).'
    },
    {
      prompt: 'En **שָׁמַרְתִּי** (*Shamarti*, raíz ש-מ-ר), ¿qué indica el sufijo **תִּי (-ti)** en Qatal? 🔊',
      audioTextHe: 'שָׁמַרְתִּי',
      correct: '"Yo guardé" (1ª persona singular en pasado/perfecto)',
      why: 'Correcto: el sufijo תִּי (-ti) al final de un verbo en Qatal indica "Yo ..." (*Shamarti* = guardé, *Katavti* = escribí).',
      wrongs: [
        { text: '"Tú guardaste"', trap: 'SUFIJO_ERRONEO', why: '"Tú" es תָּ (-ta) o תְּ (-t).' },
        { text: '"Nosotros guardamos"', trap: 'SUFIJO_ERRONEO', why: '"Nosotros" es נוּ (-nu): שָׁמַרְנוּ.' },
        { text: '"Ellos guardaron"', trap: 'SUFIJO_ERRONEO', why: '"Ellos" es וּ (-u): שָׁמְרוּ.' }
      ],
      rule: 'Sufijos Qatal: תִּי (-ti = yo) · תָּ (-ta = tú) · נוּ (-nu = nosotros) · וּ (-u = ellos).',
      hint: 'Salmo 119: "תּוֹרָתְךָ שָׁמָרְתִּי" (Tu Torá he guardado).'
    }
  ],
  HEB_BINYAN_QAL_NIFAL: [
    {
      prompt: '¿Qué es un **Binyan (בִּנְיָן)** en hebreo bíblico? 🔊',
      audioTextHe: 'בִּנְיָן',
      correct: 'Un patrón o "edificio" verbal que define si la raíz es activa, pasiva, intensiva, causativa o reflexiva',
      why: 'Correcto: en hebreo, la misma raíz de 3 letras cambia de significado según en cuál de los 7 Binyanim ("edificios") se conjugue.',
      wrongs: [
        { text: 'Un tipo de vocal Niqqud', trap: 'CONCEPTO_ERRONEO', why: 'Las vocales son Niqqud; Binyanim son patrones verbales.' },
        { text: 'Una letra final Sofit', trap: 'CONCEPTO_ERRONEO', why: 'Las Sofit son ך ם ן ף ץ.' },
        { text: 'Un signo de puntuación', trap: 'CONCEPTO_ERRONEO', why: 'La puntuación masorética son los Teamim.' }
      ],
      rule: 'Los 7 Binyanim: Pa’al (Qal), Nif’al, Pi’el, Pu’al, Hif’il, Huf’al, Hitpa’el.',
      hint: '"Binyan" significa literalmente "edificio / construcción".'
    },
    {
      prompt: 'Con la raíz **כ-ת-ב (escribir)**: **כָּתַב** (*Katav*, Binyan Pa’al/Qal) vs. **נִכְתַּב** (*Nijtáv*, Binyan **Nif’al**), ¿qué significa **נִכְתַּב**? 🔊',
      audioTextHe: 'נִכְתַּב',
      correct: '"Fue escrito" (Nif’al es la voz pasiva/reflexiva simple, marcada por el prefijo נִ-)',
      why: 'Correcto: Pa’al (Qal) es el activo simple ("escribió"); Nif’al con prefijo נִ- es su pasivo simple ("fue escrito").',
      wrongs: [
        { text: '"Hizo escribir a otro"', trap: 'HIFIL_CONFUNDIDO', why: 'Causativo es Hif’il (הִכְתִּיב).' },
        { text: '"Escribió con fuerza"', trap: 'PIEL_CONFUNDIDO', why: 'Intensivo es Pi’el.' },
        { text: '"Se escribió a sí mismo exclusivamente"', trap: 'HITPAEL_CONFUNDIDO', why: 'Reflexivo es Hitpa’el (הִתְפַּעֵל).' }
      ],
      rule: 'Pa’al (Qal) = activo simple · Nif’al (נִ-) = pasivo simple (ej. נִבְרָא = fue creado).',
      hint: 'El prefijo נִ- (Ni-) caracteriza al Binyan Nif’al.'
    },
    {
      prompt: 'En **נִבְרְאוּ** (*Nivre’ú*, Génesis 2:4: "cuando fueron creados"), ¿qué Binyan reconoces por el prefijo **נִ-** y la raíz **ב-ר-א**? 🔊',
      audioTextHe: 'נִבְרְאוּ',
      correct: 'Nif’al (pasivo simple: "fueron creados")',
      why: 'Correcto: de la raíz ב-ר-א (crear), el Binyan Nif’al con נִ- significa "ser creado".',
      wrongs: [
        { text: 'Pa’al (Qal) activo', trap: 'BINYAN_CONFUNDIDO', why: 'Qal sería בָּרְאוּ (crearon).' },
        { text: 'Hif’il causativo', trap: 'BINYAN_CONFUNDIDO', why: 'Hif’il lleva prefijo הִ- y vocal i.' },
        { text: 'Hitpa’el reflexivo', trap: 'BINYAN_CONFUNDIDO', why: 'Hitpa’el lleva prefijo הִתְ-.' }
      ],
      rule: 'Génesis 1:1 בָּרָא (Qal: creó) vs. Génesis 2:4 הִבָּרְאָם / נִבְרְאוּ (Nif’al: fueron creados).',
      hint: 'Mira el prefijo נִ- al inicio.'
    },
    {
      prompt: '¿Qué significa **נִשְׁמַע** (*Nishmá*, Binyan Nif’al de **ש-מ-ע**)? 🔊',
      audioTextHe: 'נִשְׁמַע',
      correct: '"Fue escuchado / se oyó"',
      why: 'Correcto: שָׁמַע (Qal = escuchó) → נִשְׁמַע (Nif’al = fue escuchado / se oyó).',
      wrongs: [
        { text: '"Hizo escuchar"', trap: 'HIFIL_CONFUNDIDO', why: '"Hizo escuchar / proclamó" es Hif’il (הִשְׁמִיעַ).' },
        { text: '"Escuchará mañana"', trap: 'YIQTOL_CONFUNDIDO', why: 'Futuro Qal es יִשְׁמַע.' },
        { text: '"Olvidó"', trap: 'RAIZ_CONFUNDIDA', why: 'Olvidar es ש-כ-ח.' }
      ],
      rule: 'Qal (שָׁמַע = oyó) → Nif’al (נִשְׁמַע = fue oído).',
      hint: 'Prefijo נִ- + raíz de escuchar (ש-מ-ע).'
    }
  ],
  HEB_BINYAN_PIEL_HIFIL: [
    {
      prompt: 'Compara con la raíz **ד-ב-ר**: En la Torá, **דִּבֶּר** (*Dibér*, con Dagesh en la letra media) pertenece al Binyan **Pi’el**. ¿Qué significa? 🔊',
      audioTextHe: 'דִּבֶּר',
      correct: '"Habló" (Binyan Pi’el: patrón i-e con Dagesh en la 2ª consonante de la raíz)',
      why: 'Correcto: el Binyan Pi’el suele expresar acción intensiva o transitiva y se reconoce por el patrón vocálico "i-e" y Dagesh en la letra media (*Dibér*, *Liméd*, *Kidésh*).',
      wrongs: [
        { text: '"Fue hablado"', trap: 'PUAL_CONFUNDIDO', why: 'El pasivo de Pi’el es Pu’al (דֻּבַּר).' },
        { text: '"Se habló a sí mismo"', trap: 'HITPAEL_CONFUNDIDO', why: 'Eso es Hitpa’el (הִתְדַּבֵּר).' },
        { text: '"Hizo hablar"', trap: 'HIFIL_CONFUNDIDO', why: 'Causativo es Hif’il (הִדְבִּיר).' }
      ],
      rule: 'Pi’el = patrón i-e + Dagesh medio (ej. דִּבֶּר habló, לִמֵּד enseñó, בֵּרַךְ bendijo).',
      hint: 'Éxodo 20:1: "וַיְדַבֵּר אֱלֹהִים" (Y habló Dios).'
    },
    {
      prompt: 'En **לָמַד** (*Lamad* = aprendió, Qal) vs. **לִמֵּד** (*Liméd*, Pi’el), ¿cómo cambia el significado? 🔊',
      audioTextHe: 'לִמֵּד',
      correct: 'לִמֵּד (Pi’el) significa "enseñó" (hacer que otro aprenda)',
      why: 'Correcto: Qal לָמַד = aprender; Pi’el לִמֵּד = enseñar (acción dirigida/intensiva).',
      wrongs: [
        { text: 'Significa "olvidó"', trap: 'OPUESTO_ERRONEO', why: 'Es enseñar.' },
        { text: 'Significa "fue enseñado"', trap: 'PUAL_CONFUNDIDO', why: 'Pasivo sería לֻמַּד (Pu’al).' },
        { text: 'Significa "escribió"', trap: 'RAIZ_CONFUNDIDA', why: 'Escribir es כ-ת-ב.' }
      ],
      rule: 'לָמַד (Qal: aprendió) → לִמֵּד (Pi’el: enseñó).',
      hint: 'De לִמֵּד viene la palabra מְלַמֵּד (maestro).'
    },
    {
      prompt: '¿Qué expresa el Binyan **Hif’il** (prefijo **הִ-** + vocal **יִ** = *Hiktiv*)? 🔊',
      audioTextHe: 'הִזְכִּיר',
      correct: 'Acción CAUSATIVA ("hacer que alguien haga algo", ej. הִזְכִּיר = hizo recordar / mencionó)',
      why: 'Correcto: Hif’il es el Binyan causativo por excelencia (prefijo הִ- y letra יִ antes de la 3ª consonante: *Hizkir*, *Hikdish*, *Hivdil*).',
      wrongs: [
        { text: 'Acción pasiva ("fue recordado")', trap: 'HUFAL_CONFUNDIDO', why: 'El pasivo de Hif’il es Huf’al (הֻזְכַּר).' },
        { text: 'Acción reflexiva ("se recordó a sí mismo")', trap: 'HITPAEL_CONFUNDIDO', why: 'Reflexivo es Hitpa’el.' },
        { text: 'Negación del verbo', trap: 'CONCEPTO_ERRONEO', why: 'No es negación.' }
      ],
      rule: 'Hif’il (הִ--ִי-) = Causativo (ej. הִבְדִּיל = hizo separación/distinguió en Génesis 1:4).',
      hint: 'Piensa en hacer que otro realice la acción.'
    },
    {
      prompt: 'En Génesis 1:4, **וַיַּבְדֵּל אֱלֹהִים** ("Y separó Dios la luz de la oscuridad") viene del Hif’il **הִבְדִּיל** (*Hivdil*). ¿Qué significa la raíz **ב-ד-ל** en Hif’il? 🔊',
      audioTextHe: 'הִבְדִּיל',
      correct: 'Hacer separación / distinguir (raíz de *Havdalá* al terminar el Shabat)',
      why: 'Correcto: הִבְדִּיל (Hif’il) significa separar o distinguir entre lo santo y lo cotidiano (de ahí *Havdalá*).',
      wrongs: [
        { text: 'Mezclar todo', trap: 'OPUESTO_ERRONEO', why: 'Significa separar/distinguir.' },
        { text: 'Dormir', trap: 'VOCAB_ERRONEO', why: 'No tiene relación con dormir.' },
        { text: 'Cantar', trap: 'VOCAB_ERRONEO', why: 'Cantar es ש-י-ר.' }
      ],
      rule: 'הִבְדִּיל (Hif’il) = separó/distinguió → הַבְדָּלָה (Havdalá).',
      hint: 'Es la palabra de la ceremonia al finalizar el Shabat.'
    }
  ],
  HEB_BINYAN_HITPAEL: [
    {
      prompt: '¿Qué prefijo identifica inmediatamente al Binyan reflexivo **Hitpa’el (הִתְפַּעֵל)**? 🔊',
      audioTextHe: 'הִתְפַּלֵּל',
      correct: 'El prefijo הִתְ- (Hit-) al inicio (ej. הִתְפַּלֵּל = orar, הִתְקַדֵּשׁ = santificarse)',
      why: 'Correcto: el prefijo הִתְ- (Hit-) marca el Binyan Hitpa’el, que expresa acción reflexiva ("a sí mismo") o recíproca.',
      wrongs: [
        { text: 'El prefijo נִ- (Ni-)', trap: 'NIFAL_CONFUNDIDO', why: 'נִ- es Nif’al (pasivo simple).' },
        { text: 'El prefijo הֻ- (Hu-)', trap: 'HUFAL_CONFUNDIDO', why: 'הֻ- es Huf’al (pasivo causativo).' },
        { text: 'Sin ningún prefijo', trap: 'QAL_CONFUNDIDO', why: 'Sin prefijo es Qal o Pi’el.' }
      ],
      rule: 'Hitpa’el (הִתְ-) = Reflexivo / Recíproco (ej. הִתְהַלֵּךְ = caminar/andar delante de Dios, הִתְפַּלֵּל = orar).',
      hint: 'El nombre del Binyan ya te da el prefijo: HIT-pa’el.'
    },
    {
      prompt: 'En Génesis 5:22 ("Y caminó Enoc con Dios": **וַיִּתְהַלֵּךְ חֲנוֹךְ אֶת־הָאֱלֹהִים**), ¿qué matiz aporta el Hitpa’el **הִתְהַלֵּךְ** sobre la raíz **ה-ל-ך** (ir/caminar)? 🔊',
      audioTextHe: 'הִתְהַלֵּךְ',
      correct: 'Caminar habitualmente / andar en comunión constante (reflexivo/iterativo)',
      why: 'Correcto: como destacan los comentarios bíblicos (incluido Daat Mikrá), Hitpa’el הִתְהַלֵּךְ indica un caminar continuo, íntimo y constante.',
      wrongs: [
        { text: 'Fue llevado a la fuerza', trap: 'PASIVO_ERRONEO', why: 'No es pasivo.' },
        { text: 'Se detuvo por completo', trap: 'OPUESTO_ERRONEO', why: 'La raíz ה-ל-ך significa caminar/andar.' },
        { text: 'Habló en voz alta', trap: 'RAIZ_CONFUNDIDA', why: 'Hablar es ד-ב-ר.' }
      ],
      rule: 'הָלַךְ (Qal: fue/caminó) → הִתְהַלֵּךְ (Hitpa’el: anduvo continuamente).',
      hint: 'La raíz ה-ל-ך significa caminar.'
    },
    {
      prompt: 'De la raíz **ק-ד-שׁ** (santo/apartado), ¿qué significa el Hitpa’el **הִתְקַדֵּשׁ** (*Hitkadesh*)? 🔊',
      audioTextHe: 'הִתְקַדֵּשׁ',
      correct: 'Santificarse / consagrarse a sí mismo',
      why: 'Correcto: en Hitpa’el, la acción recae sobre el propio sujeto: "santificarse" (de ahí también el *Kadish* y *Kidush*).',
      wrongs: [
        { text: 'Santificar a otro objeto', trap: 'PIEL_CONFUNDIDO', why: 'Santificar algo es Pi’el (קִדֵּשׁ).' },
        { text: 'Ser olvidado', trap: 'RAIZ_CONFUNDIDA', why: 'ק-ד-שׁ significa santidad.' },
        { text: 'Preguntar', trap: 'RAIZ_CONFUNDIDA', why: 'Preguntar es ש-א-ל.' }
      ],
      rule: 'קִדֵּשׁ (Pi’el: santificó) · הִתְקַדֵּשׁ (Hitpa’el: se santificó).',
      hint: 'Es el significado reflexivo de Kadosh (santo).'
    },
    {
      prompt: '¿Qué significa el Hitpa’el **הִתְפַּלֵּל** (*Hitpalel*, raíz **פ-ל-ל**), palabra clave en todo el Tanaj y en la *Tefilá*? 🔊',
      audioTextHe: 'הִתְפַּלֵּל',
      correct: 'Orar / rogar a Dios (literalmente: examinarse/juzgarse ante Dios)',
      why: 'Correcto: הִתְפַּלֵּל es el verbo hebreo para "orar" (y su sustantivo es תְּפִלָּה, *Tefilá*).',
      wrongs: [
        { text: 'Comer pan', trap: 'VOCAB_ERRONEO', why: 'Comer es א-כ-ל.' },
        { text: 'Construir una casa', trap: 'VOCAB_ERRONEO', why: 'Construir es ב-נ-ה.' },
        { text: 'Viajar en barco', trap: 'VOCAB_ERRONEO', why: 'No tiene relación con viajar.' }
      ],
      rule: 'הִתְפַּלֵּל (Hitpalel) = orar · תְּפִלָּה (Tefilá) = oración.',
      hint: 'Piensa en la palabra "Tefilá" (oración).'
    }
  ],
  HEB_DM_TEAMIM: [
    {
      prompt: 'En la tradición masorética y **Daat Mikrá**, ¿qué indican los dos puntos verticales grandes al final de un versículo (**׃**) llamados **Sof Pasuk**? 🔊',
      audioTextHe: 'סוֹף פָּסוּק',
      correct: 'El final absoluto del versículo (equivalente al punto final en puntuación)',
      why: 'Correcto: **סוֹף פָּסוּק** (*Sof Pasuk* = "fin de versículo") cierra cada versículo del Tanaj junto al acento *Siluk* debajo de la última palabra.',
      wrongs: [
        { text: 'Una coma pequeña para seguir sin respirar', trap: 'PAUSA_ERRONEA', why: 'Es la pausa final más fuerte del versículo.' },
        { text: 'Que la palabra está abreviada', trap: 'ABREVIATURA_ERRONEA', why: 'Abreviatura lleva Gershayim (״).' },
        { text: 'Que falta una letra', trap: 'CONCEPTO_ERRONEO', why: 'Es un signo masorético de cierre.' }
      ],
      rule: 'Teamim (אֶתְנַחְתָּא Etnajtá y סוֹף פָּסוּק Sof Pasuk) funcionan como melodía Y puntuación sintáctica (clave en Daat Mikrá).',
      hint: '"Sof" en hebreo significa "fin" y "Pasuk" significa "versículo".'
    },
    {
      prompt: '¿Qué función cumple el acento disyuntivo principal **Etnajtá (֑)** —con forma de herradura/espiga debajo de una palabra en el centro del versículo— según **Daat Mikrá**? 🔊',
      audioTextHe: 'אֶתְנַחְתָּא',
      correct: 'Divide el versículo en dos mitades lógicas (como punto y coma o dos puntos)',
      why: 'Correcto: **Etnajtá (֑)** es el mayor divisor interno del versículo (ej. en Génesis 1:1 va bajo **אֱלֹהִים֑**, separando quién creó de qué creó).',
      wrongs: [
        { text: 'Une dos palabras sin pausa', trap: 'MAQQEF_CONFUNDIDO', why: 'El que une palabras es el Maqqef (־).' },
        { text: 'Cambia la vocal a "U"', trap: 'NIQQUD_CONFUNDIDO', why: 'Los Teamim no cambian el sonido vocálico, sino la entonación y sintaxis.' },
        { text: 'Indica fin de libro', trap: 'CONCEPTO_ERRONEO', why: 'Divide el versículo internamente.' }
      ],
      rule: 'Etnajtá (֑) = divisor central del versículo (en Génesis 1:1: "En el principio creó Dios [Etnajtá] | los cielos y la tierra [Sof Pasuk]").',
      hint: 'Su raíz נ-ו-ח significa "descansar / hacer pausa".'
    },
    {
      prompt: '¿Para qué sirven los **Teamim (טְעָמִים)** en el estudio exegético de **Daat Mikrá**? 🔊',
      audioTextHe: 'טְעָמִים',
      correct: 'Para tres cosas a la vez: indicar la sílaba tónica, la sintaxis/puntuación y la cantilación (melodía)',
      why: 'Correcto: como explica Daat Mikrá en su introducción, los Teamim marcan dónde recae el acento de la palabra, cómo se agrupan las frases (sintaxis) y cómo se cantan en la sinagoga.',
      wrongs: [
        { text: 'Solo para decorar el pergamino de la Torá', trap: 'SEFER_TORA_SIN_TEAMIM', why: 'El Sefer Torá ritual se escribe SIN vocales ni Teamim; estos están en el Tanaj impreso (Jumas/Mikraot).' },
        { text: 'Para cambiar consonantes en verbos', trap: 'MORFOLOGIA_ERRONEA', why: 'No alteran las consonantes.' },
        { text: 'Son números de página', trap: 'CONCEPTO_ERRONEO', why: 'Son signos musicales y sintácticos.' }
      ],
      rule: '3 funciones de los Teamim: 1) Sílaba tónica · 2) Puntuación/sintaxis · 3) Melodía.',
      hint: 'Piensa en música + puntuación + acento.'
    },
    {
      prompt: 'En **בְּרֵאשִׁ֖ית בָּרָ֣א אֱלֹהִ֑ים אֵ֥ת הַשָּׁמַ֖יִם וְאֵ֥ת הָאָֽרֶץ׃**, ¿qué marca el **Etnajtá** debajo de **אֱלֹהִ֑ים**? 🔊',
      audioTextHe: 'בְּרֵאשִׁית בָּרָא אֱלֹהִים',
      correct: 'La pausa principal que separa sujeto+verbo ("En el principio creó Dios") del objeto ("los cielos y la tierra")',
      why: 'Correcto: el Etnajtá bajo אֱלֹהִ֑ים divide Génesis 1:1 en sus dos hemistiquios sintácticos exactos.',
      wrongs: [
        { text: 'Que אֱלֹהִים es plural en sentido politeísta', trap: 'TEOLOGIA_GRAMATICAL', why: 'El verbo בָּרָא está en singular; Etnajtá es solo pausa sintáctica.' },
        { text: 'Que ahí termina el capítulo 1', trap: 'CONCEPTO_ERRONEO', why: 'Solo divide el versículo 1.' },
        { text: 'Que se debe omitir la palabra siguiente', trap: 'CONCEPTO_ERRONEO', why: 'Nunca se omite texto bíblico.' }
      ],
      rule: 'Leer respetando Etnajtá (֑) y Zakef (֔) revela la estructura gramatical exacta del versículo.',
      hint: 'Observa las dos partes de Génesis 1:1.'
    }
  ],
  HEB_DM_PARALELISMO: [
    {
      prompt: 'En poesía bíblica (Salmos / Proverbios), **Daat Mikrá** destaca el **paralelismo sinónimo** (תַּקְבֹּלֶת נִרְדֶּפֶת). En Salmo 19:2 (*"הַשָּׁמַיִם מְסַפְּרִים כְּבוֹד אֵל / וּמַעֲשֵׂה יָדָיו מַגִּיד הָרָקִיעַ"*), ¿qué palabras son paralelas? 🔊',
      audioTextHe: 'הַשָּׁמַיִם מְסַפְּרִים כְּבוֹד אֵל',
      correct: '"הַשָּׁמַיִם" (los cielos) paralelo a "הָרָקִיעַ" (el firmamento), y "מְסַפְּרִים" (cuentan) a "מַגִּיד" (anuncia)',
      why: 'Correcto: en el paralelismo sinónimo la segunda línea repite y amplifica la misma idea de la primera con sinónimos poéticos.',
      wrongs: [
        { text: 'Son dos ideas totalmente opuestas', trap: 'PARALELISMO_ANTITETICO', why: 'Ideas opuestas ("sabio vs. necio") son paralelismo antitético, típico de Proverbios.' },
        { text: 'Hablan de dos dioses distintos', trap: 'ERROR_SEMANTICO', why: 'אֵל (Dios) y יָדָיו (Sus manos) se refieren al mismo Creador.' },
        { text: 'No existe relación entre ambas líneas', trap: 'LECTURA_AISLADA', why: 'La poesía hebrea rima con IDEAS (paralelismo), no solo con sonidos.' }
      ],
      rule: 'La poesía del Tanaj "rima con ideas": Paralelismo Sinónimo (refuerza) y Antitético (contrasta).',
      hint: 'Compara "los cielos cuentan" con "el firmamento anuncia".'
    },
    {
      prompt: 'En Proverbios 10:1 (**בֵּן חָכָם יְשַׂמַּח־אָב / וּבֵן כְּסִיל תּוּגַת אִמּוֹ**), ¿qué tipo de paralelismo usa el texto? 🔊',
      audioTextHe: 'בֵּן חָכָם יְשַׂמַּח־אָב',
      correct: 'Paralelismo antitético (contrasta "hijo sabio alegra al padre" vs. "hijo necio tristeza de su madre")',
      why: 'Correcto: el paralelismo antitético opone dos conductas (חָכָם sabio vs. כְּסִיל necio; יְשַׂמַּח alegra vs. תּוּגַת tristeza).',
      wrongs: [
        { text: 'Paralelismo sinónimo exacto', trap: 'SINONIMO_VS_ANTITETICO', why: 'Aquí hay contraste directo entre sabio y necio.' },
        { text: 'Lista genealógica', trap: 'GENERO_ERRONEO', why: 'Es un proverbio (Mashal) de sabiduría.' },
        { text: 'Narrativa histórica con Vav conversivo', trap: 'GENERO_ERRONEO', why: 'Es poesía sapiencial de Mishlei.' }
      ],
      rule: 'Paralelismo antitético (Mishlei/Proverbios): contrasta A (sabio/justo) frente a B (necio/impío).',
      hint: 'Compara "alegra al padre" vs. "tristeza de su madre".'
    },
    {
      prompt: 'En el análisis de **Daat Mikrá**, ¿cómo ayuda el paralelismo a entender una palabra bíblica difícil o poco frecuente? 🔊',
      audioTextHe: 'מִזְמוֹר לְדָוִד',
      correct: 'El término paralelo en la otra mitad del versículo aclara su significado por contexto',
      why: 'Correcto: si una palabra es rara en la primera línea, su par sinónimo u opuesto en la segunda línea revela su sentido exacto.',
      wrongs: [
        { text: 'Ignorando la segunda línea del versículo', trap: 'LECTURA_FRAGMENTADA', why: 'Siempre se lee el versículo completo como unidad.' },
        { text: 'Buscando solo en diccionarios modernos', trap: 'ANACRONISMO_LEXICO', why: 'El contexto paralelo del propio Tanaj es la primera clave filológica de Daat Mikrá.' },
        { text: 'Cambiando las consonantes', trap: 'ALTERACION_TEXTUAL', why: 'El texto masorético se respeta íntegro.' }
      ],
      rule: 'Método Daat Mikrá: lee cada versículo poético como un espejo de dos mitades (A // B).',
      hint: 'Si A y B expresan la misma idea, B te explica A.'
    },
    {
      prompt: 'En Salmo 119:105 (**נֵר־לְרַגְלִי דְבָרֶךָ / וְאוֹר לִנְתִיבָתִי**), ¿qué par de palabras forma el paralelismo? 🔊',
      audioTextHe: 'נֵר לְרַגְלִי דְבָרֶךָ',
      correct: '"נֵר" (lámpara) ↔ "אוֹר" (luz) y "רַגְלִי" (mi pie) ↔ "נְתִיבָתִי" (mi senda)',
      why: 'Correcto: "Lámpara es a mis pies tu palabra, y luz a mi camino" — un ejemplo clásico de paralelismo en Tehilim.',
      wrongs: [
        { text: '"נֵר" (lámpara) es opuesto a "אוֹר" (luz)', trap: 'ANTITETICO_ERRONEO', why: 'Lámpara y luz se refuerzan (sinónimo).' },
        { text: '"דְבָרֶךָ" significa "oscuridad"', trap: 'VOCAB_ERRONEO', why: 'דְבָרֶךָ significa "tu palabra".' },
        { text: 'Habla de barcos en el mar', trap: 'VOCAB_ERRONEO', why: 'Habla de pie (רֶגֶל) y senda (נְתִיבָה).' }
      ],
      rule: 'נֵר (lámpara) // אוֹר (luz) · רֶגֶל (pie) // נְתִיבָה (senda).',
      hint: 'Recuerda el famoso Salmo 119:105.'
    }
  ],
  HEB_DM_SEMANTICA: [
    {
      prompt: 'En la teología y filología de **Daat Mikrá**, ¿qué significa el par bíblico inseparable **חֶסֶד וֶאֱמֶת** (*Jésed veEmet*, Salmo 25:10 / Éxodo 34:6)? 🔊',
      audioTextHe: 'חֶסֶד וֶאֱמֶת',
      correct: 'Bondad leal / misericordia de pacto (Jésed) y fidelidad / verdad firme (Emet)',
      why: 'Correcto: **חֶסֶד** (*Jésed*) no es solo "amabilidad" superficial, sino amor leal de pacto; **אֱמֶת** (*Emet*) es verdad firme y confiable.',
      wrongs: [
        { text: 'Oro y plata', trap: 'VOCAB_ERRONEO', why: 'Oro y plata son זָהָב וָכֶסֶף.' },
        { text: 'Guerra y temor', trap: 'VOCAB_ERRONEO', why: 'Es todo lo contrario.' },
        { text: 'Pan y agua', trap: 'VOCAB_ERRONEO', why: 'Pan y agua son לֶחֶם וּמַיִם.' }
      ],
      rule: 'חֶסֶד (Jésed = bondad leal) · אֱמֶת (Emet = verdad/fidelidad) · רַחֲמִים (Rajamim = compasión).',
      hint: 'Son dos atributos centrales de Dios en Éxodo 34:6.'
    },
    {
      prompt: '¿Qué matiz distingue al par **מִשְׁפָּט וּצְדָקָה** (*Mishpat uTzedaká*, Génesis 18:19 / Isaías 1:27) en **Daat Mikrá**? 🔊',
      audioTextHe: 'מִשְׁפָּט וּצְדָקָה',
      correct: 'Justicia legal recta (Mishpat) unida a rectitud solidaria y compasiva (Tzedaká)',
      why: 'Correcto: *Mishpat* es el juicio justo e imparcial conforme a la ley, y *Tzedaká* es la rectitud activa que restaura y ayuda al necesitado.',
      wrongs: [
        { text: 'Venganza y castigo', trap: 'SENTIDO_ERRONEO', why: 'Ambos términos representan el ideal ético de la Torá y los Profetas.' },
        { text: 'Sacrificios de animales', trap: 'VOCAB_ERRONEO', why: 'Los profetas enseñan que Dios prefiere *Mishpat uTzedaká*.' },
        { text: 'Fiestas y ayunos', trap: 'VOCAB_ERRONEO', why: 'Fiestas son מוֹעֲדִים (Moadim).' }
      ],
      rule: 'מִשְׁפָּט (Mishpat = derecho/justicia) + צְדָקָה (Tzedaká = rectitud/caridad justa).',
      hint: 'Es el mandato que Dios dio a Abraham en Génesis 18:19.'
    },
    {
      prompt: '¿Cuál es el sentido raíz de **קָדוֹשׁ** (*Kadosh*, Levítico 19:2) según la exégesis bíblica? 🔊',
      audioTextHe: 'קְדֹשִׁים תִּהְיוּ',
      correct: 'Apartado / consagrado para un propósito elevado y puro',
      why: 'Correcto: *Kadosh* significa primariamente "apartado / consagrado" de lo común para reflejar la santidad moral y espiritual de Dios.',
      wrongs: [
        { text: 'Antiguo o viejo', trap: 'VOCAB_ERRONEO', why: 'Antiguo es יָשָׁן (Yashán) o עַתִּיק.' },
        { text: 'Oculto bajo tierra', trap: 'VOCAB_ERRONEO', why: 'No significa oculto bajo tierra.' },
        { text: 'Rápido y fuerte', trap: 'VOCAB_ERRONEO', why: 'Fuerte es חָזָק (Jazak).' }
      ],
      rule: 'קָדוֹשׁ (Kadosh) = apartado/consagrado · קְדֻשָּׁה (Kedushá) = santidad.',
      hint: 'Levítico 19:2: "קְדֹשִׁים תִּהְיוּ כִּי קָדוֹשׁ אֲנִי ה׳".'
    },
    {
      prompt: '¿Qué significa el concepto bíblico **בְּרִית** (*Berit*, ej. Berit Jadashá / Pacto con Abraham)? 🔊',
      audioTextHe: 'בְּרִית',
      correct: 'Pacto / Alianza solemne entre dos partes con promesas y compromiso',
      why: 'Correcto: *Berit* (בְּרִית) es el pacto o alianza solemne (se "corta" un pacto: כָּרַת בְּרִית).',
      wrongs: [
        { text: 'Un edificio alto', trap: 'VOCAB_ERRONEO', why: 'Edificio es בִּנְיָן.' },
        { text: 'Una canción alegre', trap: 'VOCAB_ERRONEO', why: 'Canción es שִׁיר (Shir).' },
        { text: 'Un camino largo', trap: 'VOCAB_ERRONEO', why: 'Camino es דֶּרֶךְ (Derej).' }
      ],
      rule: 'בְּרִית (Berit) = Pacto / Alianza · בְּרִית חֲדָשָׁה = Pacto Renovado / Nuevo Pacto.',
      hint: 'Piensa en el "Arca del Pacto" (Aron HaBerit).'
    }
  ],
  HEB_DM_LECTURA_TANAJ: [
    {
      prompt: 'Lee Génesis 1:1 palabra por palabra: **בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ** — ¿qué indica la partícula **אֵת** (*Et*) antes de *HaShamayim*? 🔊',
      audioTextHe: 'בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ',
      correct: 'Marca el Objeto Directo Definido ("los cielos" y "la tierra"); no se traduce literalmente',
      why: 'Correcto: **אֵת** (*Et*) es la señal gramatical del objeto directo definido en hebreo bíblico (aparece antes de הַשָּׁמַיִם y הָאָרֶץ).',
      wrongs: [
        { text: 'Significa "junto con" en este versículo', trap: 'ET_PREPOSICION_CONFUNDIDA', why: 'Aunque existe una preposición אֵת ("con"), aquí marca el objeto directo de בָּרָא ("creó").' },
        { text: 'Es un verbo en pasado', trap: 'CATEGORIA_ERRONEA', why: 'Es una partícula gramatical.' },
        { text: 'Significa "en el principio"', trap: 'PALABRA_CONFUNDIDA', why: '"En el principio" es בְּרֵאשִׁית.' }
      ],
      rule: 'אֵת (Et) ante sustantivo definido = marcador de Objeto Directo (no se traduce al español).',
      hint: '¿Qué creó Dios? Los cielos y la tierra (objeto directo).'
    },
    {
      prompt: 'Lee Deuteronomio 6:4: **שְׁמַע יִשְׂרָאֵל יְהוָה אֱלֹהֵינוּ יְהוָה אֶחָד** — ¿qué modo verbal es **שְׁמַע** (*Shemá*)? 🔊',
      audioTextHe: 'שְׁמַע יִשְׂרָאֵל',
      correct: 'Imperativo singular ("¡Escucha / Oye y obedece!", raíz ש-מ-ע)',
      why: 'Correcto: **שְׁמַע** (*Shemá*) es imperativo masculino singular dirigido a todo Israel como un solo cuerpo: "¡Escucha (y pon por obra)!".',
      wrongs: [
        { text: 'Pasado ("Escuchó")', trap: 'TIEMPO_ERRONEO', why: 'Pasado sería שָׁמַע (Shamá).' },
        { text: 'Futuro ("Escuchará")', trap: 'TIEMPO_ERRONEO', why: 'Futuro sería יִשְׁמַע.' },
        { text: 'Sustantivo ("El oído")', trap: 'VOCAB_ERRONEO', why: 'Oído es אֹזֶן (Ozen).' }
      ],
      rule: 'שְׁמַע (Shemá) = ¡Escucha y obedece! · אֶחָד (Ejad) = Uno.',
      hint: 'Es el llamado directo al inicio de Deuteronomio 6:4.'
    },
    {
      prompt: 'Lee Salmo 23:1: **מִזְמוֹר לְדָוִד יְהוָה רֹעִי לֹא אֶחְסָר** — ¿qué significa **לֹא אֶחְסָר** (*Lo Ejsar*)? 🔊',
      audioTextHe: 'ה׳ רֹעִי לֹא אֶחְסָר',
      correct: '"Nada me faltará" (לֹא = no + אֶחְסָר = careceré, 1ª pers. Yiqtol de ח-ס-ר)',
      why: 'Correcto: לֹא (negación) + אֶחְסָר (futuro con א = yo, raíz ח-ס-ר faltar/carecer) = "No careceré / Nada me faltará".',
      wrongs: [
        { text: '"No temeré a nadie"', trap: 'SALMO_23_4_CONFUNDIDO', why: '"No temeré mal" (לֹא־אִירָא רָע) está en el versículo 4.' },
        { text: '"No caminaré solo"', trap: 'VOCAB_ERRONEO', why: 'La raíz ח-ס-ר significa faltar/carecer.' },
        { text: '"Dormiré en paz"', trap: 'VOCAB_ERRONEO', why: 'Está en el Salmo 4:9.' }
      ],
      rule: 'לֹא אֶחְסָר (Lo Ejsar) = "Nada me faltará" · לֹא אִירָא (Lo Irá) = "No temeré".',
      hint: 'El versículo más famoso de Tehilim 23:1.'
    },
    {
      prompt: 'Lee Salmo 121:1-2: **אֶשָּׂא עֵינַי אֶל־הֶהָרִים מֵאַיִן יָבֹא עֶזְרִי** — ¿qué pregunta el salmista con **מֵאַיִן יָבֹא עֶזְרִי**? 🔊',
      audioTextHe: 'מֵאַיִן יָבֹא עֶזְרִי',
      correct: '"¿De dónde vendrá mi socorro/ayuda?" (מֵ-אַיִן = de dónde, עֶזְרִי = mi ayuda)',
      why: 'Correcto: מֵ (desde) + אַיִן (dónde) = "¿De dónde?"; יָבֹא = vendrá; עֶזְרִי = mi ayuda (raíz ע-ז-ר + sufijo יִ = mi).',
      wrongs: [
        { text: '"¿Cuándo vendrá mi hermano?"', trap: 'VOCAB_ERRONEO', why: 'Hermano es אָח; ayuda es עֵזֶר (Ezer).' },
        { text: '"¿Quién creó los montes?"', trap: 'SALMO_121_2_CONFUNDIDO', why: 'El versículo 2 responde: "Mi ayuda viene de Adonai, que hizo los cielos y la tierra".' },
        { text: '"¿Por qué lloran los montes?"', trap: 'VOCAB_ERRONEO', why: 'No menciona llorar.' }
      ],
      rule: 'עֵזֶר (Ezer = ayuda) + יִ (-i = mi) → עֶזְרִי (Ezrí = mi ayuda).',
      hint: '"Alzaré mis ojos a los montes: ¿de dónde vendrá ___?"'
    }
  ]
};

interface HebrewBankItem {
  readonly prompt: string;
  readonly audioTextHe: string;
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

export const HebrewLevelingGeneratorService = {
  generateBatch(params: {
    readonly subjectId: string;
    readonly templateIds: ReadonlyArray<HebrewLevelingTemplateId>;
    readonly count: number;
  }): ReadonlyArray<GeneratedHebrewQuestion> {
    const pool = params.templateIds.length > 0 ? params.templateIds : (['HEB_ALEFBET_LETRAS'] as const);
    const safeCount = Math.max(1, Math.min(30, params.count));
    const results: GeneratedHebrewQuestion[] = [];
    const usedPrompts = new Set<string>();

    const shuffledByTemplate = new Map<HebrewLevelingTemplateId, HebrewBankItem[]>();
    for (const tplId of pool) {
      if (!shuffledByTemplate.has(tplId)) {
        shuffledByTemplate.set(tplId, shuffle(HEB_BANKS[tplId] || HEB_BANKS.HEB_ALEFBET_LETRAS));
      }
    }

    const fallbackPool = shuffle(
      (Object.keys(HEB_BANKS) as Array<HebrewLevelingTemplateId>).flatMap(tplId =>
        HEB_BANKS[tplId].map(item => ({ tplId, item }))
      )
    );
    let fallbackIdx = 0;

    for (let i = 0; i < safeCount; i++) {
      let chosenTplId = pool[i % pool.length];
      const tplQueue = shuffledByTemplate.get(chosenTplId) ?? [];
      let item: HebrewBankItem | undefined = tplQueue.find(c => !usedPrompts.has(c.prompt));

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
        const bank = HEB_BANKS[chosenTplId] || HEB_BANKS.HEB_ALEFBET_LETRAS;
        item = bank[i % bank.length];
      }

      usedPrompts.add(item.prompt);
      const qId = makeUid('niv-heb');
      results.push({
        id: qId,
        templateId: chosenTplId,
        subjectId: params.subjectId,
        questionLatex: item.prompt,
        audioTextHe: item.audioTextHe,
        options: buildOptions(qId, { text: item.correct, why: item.why }, item.wrongs),
        stepByStepSolution: item.why,
        goldenRule: item.rule,
        lifelineHint: item.hint
      });
    }
    return results;
  }
};
