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
  | 'HEB_PARASHA_TERMOS_Y_RAICES';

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
  ]
};

export const HebrewLevelingGeneratorService = {
  generateBatch(params: {
    readonly subjectId: string;
    readonly templateIds: ReadonlyArray<HebrewLevelingTemplateId>;
    readonly count: number;
  }): ReadonlyArray<GeneratedHebrewQuestion> {
    const pool = params.templateIds.length > 0 ? params.templateIds : (['HEB_ALEFBET_LETRAS'] as const);
    const safeCount = Math.max(1, Math.min(30, params.count));
    const results: GeneratedHebrewQuestion[] = [];

    for (let i = 0; i < safeCount; i++) {
      const tplId = pool[i % pool.length];
      const bank = HEB_BANKS[tplId] || HEB_BANKS.HEB_ALEFBET_LETRAS;
      const item = bank[i % bank.length];
      const qId = makeUid('niv-heb');
      results.push({
        id: qId,
        templateId: tplId,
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
