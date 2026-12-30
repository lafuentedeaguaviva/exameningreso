import type { PredefinedTutorQuestion } from '../domain/services/socraticFaqTutorService';
import type { CampAzrielFaqEntry } from './biologyCampAzrielFaqs';

/**
 * 24 dudas frecuentes curadas (3 por cada uno de los 8 campamentos de Lenguaje)
 * para el Tutor Socrático Azriel ($0 tokens IA).
 */
export const LANGUAGE_CAMP_AZRIEL_FAQS: ReadonlyArray<CampAzrielFaqEntry> = [
  {
    campId: 'camp-leng-ortografia',
    topicIds: [
      'tema-leng-silabas-diptongo',
      'tema-leng-acentuacion',
      'tema-leng-hiato-diptongo-tilde',
      'tema-leng-diacritica'
    ],
    topicPrefixes: ['lab-leng-ortografia'],
    faqs: [
      {
        id: 'azriel-leng-ort-1',
        label: '¿Por qué "camión" lleva tilde y "examen" NO, si ambas terminan en N?',
        category: 'SOLUCION',
        keywords: ['aguda', 'grave', 'esdrujula', 'tilde', 'examen', 'camion'],
        answerMarkdown:
          '- **ca-MIÓN** es **aguda** (última sílaba): lleva tilde si termina en N, S o vocal.\n- **e-XA-men** es **grave** (penúltima sílaba): es al revés, lleva tilde si **NO** termina en N, S o vocal.',
        tipText: 'Las esdrújulas (ej. exámenes) SIEMPRE llevan tilde.'
      },
      {
        id: 'azriel-leng-ort-2',
        label: '¿Cómo diferencio un diptongo de un hiato y por qué "fue" no lleva tilde?',
        category: 'TRUCO',
        keywords: ['silaba', 'diptongo', 'hiato', 'maria', 'cielo', 'fue', 'mente'],
        answerMarkdown:
          '- **Diptongo**: vocal abierta + cerrada (sin fuerza en la cerrada) van **juntas** (`cie-lo`).\n- **Hiato**: dos abiertas se separan (`te-a-tro`), o cerrada tónica lleva tilde (`Ma-rí-a`, `pa-ís`).\n- Monosílabos como **fue, fui, dio, vio, ti** NUNCA llevan tilde.',
        tipText: 'Los adverbios en -mente conservan la tilde del adjetivo original (fácil → fácilmente).'
      },
      {
        id: 'azriel-leng-ort-3',
        label: '¿Cuándo llevan tilde "tú", "él", "sí" y "aún"?',
        category: 'ANALOGIA',
        keywords: ['diacritica', 'tu', 'el', 'si', 'aun', 'mas', 'te', 'que'],
        answerMarkdown:
          '- **tú, él, mí** = pronombres personales; **tu, el, mi** = posesivos o artículo.\n- **sí** = afirmación; **si** = condición.\n- **aún** (con tilde) = **todavía**; **aun** (sin tilde) = **incluso / hasta**.',
        tipText: 'Los interrogativos y exclamativos (qué, quién, cuándo, dónde, cómo) siempre llevan tilde.'
      }
    ]
  },
  {
    campId: 'camp-leng-grafemas-puntuacion',
    topicIds: [
      'tema-leng-grafemas-bv',
      'tema-leng-grafemas',
      'tema-leng-grafemas-gjh',
      'tema-leng-homofonos',
      'tema-leng-porque-sino'
    ],
    topicPrefixes: ['lab-leng-grafemas'],
    faqs: [
      {
        id: 'azriel-leng-graf-1',
        label: '¿Cómo sé cuándo usar B/V, -ción/-sión y G/J/R/RR?',
        category: 'TRUCO',
        keywords: ['mb', 'nv', 'b', 'v', 'cion', 'sion', 'g', 'j', 'rr', 'h'],
        answerMarkdown:
          '- **M antes de B** (`cambio`), **N antes de V** (`invierno`), y pretéritos **estuve, anduve, tuve** con **V**.\n- **-ción** si viene de `-to/-tor/-do` (`cantor → canción`); **-sión** si viene de `-so/-sor/-sivo` (`decisivo → decisión`).\n- **RR** solo entre vocales (`carro`); tras L/N/S va una sola R (`alrededor`).',
        tipText: 'Los verbos en -ger/-gir llevan G (proteger, dirigir), excepto tejer y crujir.'
      },
      {
        id: 'azriel-leng-graf-2',
        label: '¿Cuándo escribo "hay", "ahí", "¡ay!" y "a ver" vs. "haber"?',
        category: 'ANALOGIA',
        keywords: ['hay', 'ahi', 'ay', 'haber', 'a ver', 'homofonos', 'halla', 'haya'],
        answerMarkdown:
          '- **hay** = existe (verbo haber)\n- **ahí** = en ese lugar (allí)\n- **¡ay!** = exclamación de dolor o sorpresa\n- **a ver** = a mirar · **haber** = existir / auxiliar.',
        tipText: 'Prueba cambiar "a ver" por "a mirar" y "halla" por "encuentra".'
      },
      {
        id: 'azriel-leng-graf-3',
        label: '¿Cuál es la diferencia entre "porque", "por qué", "porqué", "sino" y "si no"?',
        category: 'SOLUCION',
        keywords: ['porque', 'por que', 'sino', 'si no', 'motivo', 'condicion'],
        answerMarkdown:
          '- **¿por qué?** = pregunta · **porque** = respuesta/causa · **el porqué** = el motivo.\n- **sino** = contraste (*No quiero té, sino café*).\n- **si no** = condición negativa (*Si no estudias, reprobarás*).',
        tipText: 'Si puedes meter la palabra "acaso" en medio ("si acaso no..."), va separado: si no.'
      }
    ]
  },
  {
    campId: 'camp-leng-puntuacion-estilo',
    topicIds: [
      'tema-leng-puntuacion',
      'tema-leng-dos-puntos-comillas',
      'tema-leng-mayusculas',
      'tema-leng-siglas-numeros'
    ],
    topicPrefixes: ['lab-leng-puntuacion'],
    faqs: [
      {
        id: 'azriel-leng-punt-1',
        label: '¿Por qué no debo poner coma entre el sujeto y el verbo?',
        category: 'ERROR_ELEGIDO',
        keywords: ['coma', 'punto', 'puntuacion', 'sujeto', 'verbo', 'vocativo'],
        answerMarkdown:
          'Porque rompe la conexión directa de la acción. Incorrecto: *"Mi amigo, ganó."* Correcto: *"Mi amigo ganó."*\n\nEn cambio, el **vocativo** (llamar a alguien) **sí** lleva coma: *"Mateo, ven rápido."*',
        tipText: 'Solo usa coma dentro del sujeto/verbo si intercalas una aclaración entre DOS comas.'
      },
      {
        id: 'azriel-leng-punt-2',
        label: '¿Cuándo van los dos puntos y cómo escribo símbolos como Bs o km?',
        category: 'TRUCO',
        keywords: ['dos puntos', 'comillas', 'raya', 'abreviatura', 'sigla', 'simbolo', 'bs'],
        answerMarkdown:
          '- **Dos puntos (:)**: anuncian una lista (*Compré frutas: uva y pera*) o una cita textual (*Dijo: "Cuesta 10 Bs"*).\n- **Abreviaturas** (`Dr.`, `pág.`) llevan punto; **símbolos** (`50 Bs`, `10 km`) **NO** llevan punto ni `-s` de plural.',
        tipText: 'Las siglas como ONU o ONG no llevan puntos ni plural gráfico ("las ONG", no "las ONGs").'
      },
      {
        id: 'azriel-leng-punt-3',
        label: '¿Los días de la semana, meses y gentilicios llevan mayúscula?',
        category: 'ERROR_ELEGIDO',
        keywords: ['mayuscula', 'lunes', 'meses', 'dias', 'signos', 'gentilicio'],
        answerMarkdown:
          'En español **NO**: se escriben con minúscula (`lunes`, `mayo`, `invierno`, `boliviano`). Sí llevan mayúscula los nombres propios (`Bolivia`, `Mateo`, `La Paz`).',
        tipText: 'En español siempre abrimos preguntas y exclamaciones con ¿ y ¡.'
      }
    ]
  },
  {
    campId: 'camp-leng-gramatica',
    topicIds: [
      'tema-leng-categorias',
      'tema-leng-adjetivo-pronombre',
      'tema-leng-determinantes',
      'tema-leng-pronombres'
    ],
    topicPrefixes: ['lab-leng-gramatica'],
    faqs: [
      {
        id: 'azriel-leng-gram-1',
        label: '¿Cómo diferencio un determinante de un pronombre?',
        category: 'TRUCO',
        keywords: ['determinante', 'pronombre', 'sustantivo', 'posesivo', 'demostrativo'],
        answerMarkdown:
          '- **Determinante**: **acompaña** al sustantivo (*"Este cuaderno cuesta 20 Bs"*).\n- **Pronombre**: **reemplaza** al sustantivo (*"Este es mío"*).\n- Di siempre **"detrás de mí"** y **"cerca de ti"** (nunca *"detrás mío"* ni *"cerca tuyo"*).',
        tipText: '"Con + mí = conmigo", "con + ti = contigo", y "ti" nunca lleva tilde.'
      },
      {
        id: 'azriel-leng-gram-2',
        label: '¿Se dice "onceavo lugar" o "undécimo lugar"?',
        category: 'ERROR_ELEGIDO',
        keywords: ['ordinal', 'partitivo', 'onceavo', 'undecimo', 'decimoprimero', 'numeral'],
        answerMarkdown:
          'Para orden de puestos o pisos se usan **ordinales**: **undécimo** o **decimoprimero** (11.°), **duodécimo** (12.°).\n\n**Onceavo** y **doceavo** son **partitivos** (fracciones de un todo: 1/11 de pizza).',
        tipText: 'No digas "la primer vez", sino "la primera vez".'
      },
      {
        id: 'azriel-leng-gram-3',
        label: '¿Por qué se dice "el agua fría" si "agua" es femenino?',
        category: 'SOLUCION',
        keywords: ['agua', 'aguila', 'articulo', 'sustantivo', 'femenino', 'adjetivo'],
        answerMarkdown:
          'Los sustantivos femeninos que empiezan con **"a" tónica** (`agua`, `águila`, `aula`) usan **"el"** en singular para evitar el choque de sonidos, pero **siguen siendo femeninos**: *"el agua fría"*, *"las aguas frías"*.',
        tipText: 'El adjetivo que los acompaña siempre va en femenino.'
      }
    ]
  },
  {
    campId: 'camp-leng-verbos',
    topicIds: [
      'tema-leng-verbo-tiempos',
      'tema-leng-modos-verbales',
      'tema-leng-verboides-adverbio',
      'tema-leng-adverbios',
      'tema-leng-preposiciones-conjunciones'
    ],
    topicPrefixes: ['lab-leng-verbos'],
    faqs: [
      {
        id: 'azriel-leng-verb-1',
        label: '¿Se dice "vinistes" o "viniste" y "satisfació" o "satisfizo"?',
        category: 'ERROR_ELEGIDO',
        keywords: ['viniste', 'comiste', 'satisfizo', 'quepo', 'irregular', 'preterito'],
        answerMarkdown:
          '- La 2.ª persona del pretérito perfecto simple **NUNCA** lleva `-s` final: **"viniste"**, **"comiste"**, **"dijiste"**.\n- **"Satisfacer"** se conjuga igual que **"hacer"**: *hizo → satisfizo* (jamás *"satisfació"*).',
        tipText: 'De "caber" es "yo quepo" (no "cabo"), y de "prever" es "previó" (no "preveyó").'
      },
      {
        id: 'azriel-leng-verb-2',
        label: '¿Por qué se dice "medio cansadas" y no "medios cansadas"?',
        category: 'TRUCO',
        keywords: ['adverbio', 'invariable', 'medio', 'bastante', 'rapido', 'gerundio'],
        answerMarkdown:
          'Porque **"medio"** modificando a un adjetivo o verbo funciona como **adverbio**, y los adverbios son **100% invariables** (no cambian de género ni de número): *"están medio cansadas"*, *"corren rápido"*.',
        tipText: 'Los verboides (-ar, -ando, -ado) no tienen persona ni tiempo.'
      },
      {
        id: 'azriel-leng-verb-3',
        label: '¿Cuándo cambio "y" por "e" y "o" por "u"?',
        category: 'SOLUCION',
        keywords: ['preposicion', 'conjuncion', 'hielo', 'e', 'u', 'base'],
        answerMarkdown:
          '- **"y" → "e"** ante palabras que empiezan por sonido **/i/** (`Sofía e Inés`, `padre e hijo`). *Excepción:* ante `hie-` sigue siendo **"y"** (`agua y hielo`) porque suena */ye/*.\n- **"o" → "u"** ante sonido **/o/** (`siete u ocho Bs`).',
        tipText: 'Usa siempre "con base en" y "de acuerdo con" (evita "en base a").'
      }
    ]
  },
  {
    campId: 'camp-leng-sintaxis-base',
    topicIds: [
      'tema-leng-concordancia-gramatical',
      'tema-leng-sujeto-predicado',
      'tema-leng-predicado-nominal-verbal',
      'tema-leng-complementos-verbo'
    ],
    topicPrefixes: ['lab-leng-sintaxis-base'],
    faqs: [
      {
        id: 'azriel-leng-sintb-1',
        label: '¿Se dice "hubieron muchos premios" o "hubo muchos premios"?',
        category: 'ERROR_ELEGIDO',
        keywords: ['hubo', 'hubieron', 'haber', 'hacer', 'concordancia', 'colectivo'],
        answerMarkdown:
          'Se dice **"hubo muchos premios"** (siempre singular). El verbo **haber** impersonal (existencia) y **hacer** de tiempo (`hace dos años`) **nunca** se pluralizan.\n\nCon colectivos singulares (`la gente`, `el grupo`), el verbo va en singular: *"La gente aplaudió."* ',
        tipText: 'Nunca digas "hubieron fiestas" ni "hacen tres meses".'
      },
      {
        id: 'azriel-leng-sintb-2',
        label: '¿Cómo hallo el sujeto si está al final o si es tácito?',
        category: 'SOLUCION',
        keywords: ['sujeto', 'predicado', 'tacito', 'expreso', 'compuesto', 'nominal', 'pasiva'],
        answerMarkdown:
          'Ubica primero el **verbo conjugado** y pregunta **¿Quién o quiénes?** realizan la acción.\n\n- *"Llegaron tarde los alumnos"* → **los alumnos** (sujeto expreso al final).\n- *"Comimos salteñas"* → **Nosotros** (sujeto tácito).',
        tipText: 'Con ser, estar o parecer hay Predicado Nominal y el complemento es Atributo (no OD).'
      },
      {
        id: 'azriel-leng-sintb-3',
        label: '¿Cómo diferencio el Objeto Directo (OD) del Objeto Indirecto (OI)?',
        category: 'TRUCO',
        keywords: ['objeto directo', 'objeto indirecto', 'circunstancial', 'od', 'oi'],
        answerMarkdown:
          '- **OD** (¿Qué?): recibe la acción directamente y se reemplaza por **lo / la / los / las** (*Compré un libro → Lo compré*).\n- **OI** (¿A quién / Para quién?): es el destinatario y se reemplaza por **le / les** (*Di el libro a Sofía → Le di el libro*).',
        tipText: 'Lugar, tiempo, modo y cantidad son Complementos Circunstanciales (CC).'
      }
    ]
  },
  {
    campId: 'camp-leng-sintaxis',
    topicIds: [
      'tema-leng-oracion-compuesta',
      'tema-leng-yuxtapuestas',
      'tema-leng-subordinacion',
      'tema-leng-subordinadas-adverbiales'
    ],
    topicPrefixes: ['lab-leng-sintaxis'],
    faqs: [
      {
        id: 'azriel-leng-sint-1',
        label: '¿Cómo distingo oración simple, coordinada y yuxtapuesta?',
        category: 'SOLUCION',
        keywords: ['simple', 'coordinada', 'yuxtapuesta', 'compuesta', 'verbos'],
        answerMarkdown:
          '- **Simple**: 1 solo verbo conjugado (*Quiero estudiar* → "estudiar" es infinitivo, no cuenta).\n- **Coordinada**: 2+ verbos unidos por nexo (`y, pero, o`).\n- **Yuxtapuesta**: 2+ verbos unidos **sin nexo**, solo por `,`, `;` o `:` (*Llegué, pagué 5 Bs, salí*).',
        tipText: 'Una lista de cosas con un solo verbo ("Compré pan, queso y leche") es oración simple.'
      },
      {
        id: 'azriel-leng-sint-2',
        label: '¿Por qué es incorrecto decir "el autor que su libro leí"?',
        category: 'ERROR_ELEGIDO',
        keywords: ['cuyo', 'quesuismo', 'subordinada', 'relativo', 'quien'],
        answerMarkdown:
          'Ese error se llama **quesuismo**. Para expresar posesión en una subordinada adjetiva se usa **"cuyo / cuya"**: *"El autor **cuyo** libro leí."* ',
        tipText: 'Usa "quien" solo para personas y "cuyo" concordando con lo poseído.'
      },
      {
        id: 'azriel-leng-sint-3',
        label: '¿Qué diferencia hay entre subordinada causal, condicional y concesiva?',
        category: 'TRUCO',
        keywords: ['causal', 'condicional', 'concesiva', 'final', 'aunque', 'porque'],
        answerMarkdown:
          '- **Causal** (`porque`): explica el motivo.\n- **Condicional** (`si...`): pone un requisito (*Si ahorras 10 Bs...*).\n- **Concesiva** (`aunque`): muestra un obstáculo que **no impide** la acción (*Aunque llueva, iremos*).',
        tipText: 'Las finales ("para que") indican el propósito de la acción.'
      }
    ]
  },
  {
    campId: 'camp-leng-conectores',
    topicIds: [
      'tema-leng-conectores',
      'tema-leng-vicios-redaccion',
      'tema-leng-analogias',
      'tema-leng-comprension-lectora'
    ],
    topicPrefixes: ['lab-leng-conectores'],
    faqs: [
      {
        id: 'azriel-leng-con-1',
        label: '¿Cuándo uso "sin embargo" vs. "por lo tanto" y cómo evito el dequeísmo?',
        category: 'TRUCO',
        keywords: ['conectores', 'contraste', 'causa', 'efecto', 'sin embargo', 'dequeismo', 'redundancia'],
        answerMarkdown:
          '- **Sin embargo / aunque**: cuando las ideas se **oponen** (contraste).\n- **Por lo tanto / así que**: cuando una es **consecuencia** de la otra.\n- **Prueba del dequeísmo**: reemplaza la cláusula por **ESO**. *Pienso ESO* → *Pienso que...* (sin "de"). *Me alegro DE ESO* → *Me alegro de que...* (con "de").',
        tipText: 'Evita pleonasmos como "subir arriba", "salir afuera" o "lapso de tiempo".'
      },
      {
        id: 'azriel-leng-con-2',
        label: '¿Cómo resuelvo una analogía verbal sin dudar?',
        category: 'SOLUCION',
        keywords: ['analogia', 'sinonimo', 'antonimo', 'relacion', 'polisemia'],
        answerMarkdown:
          'Crea una **oración puente** con el primer par (ej. *"El médico trabaja en el hospital"*) y prueba cuál opción encaja exactamente igual.',
        tipText: 'Cuida el orden: si es Agente : Lugar, la respuesta debe estar en el mismo orden.'
      },
      {
        id: 'azriel-leng-con-3',
        label: '¿Qué diferencia hay entre pregunta literal, inferencia y tipos de texto?',
        category: 'ANALOGIA',
        keywords: ['literal', 'inferencia', 'idea', 'principal', 'lectura', 'narrativo', 'argumentativo'],
        answerMarkdown:
          '- **Literal**: la respuesta está escrita tal cual en el texto.\n- **Inferencia**: la deduces juntando **pistas del texto + tu lógica**.\n- **Narrativo** cuenta hechos; **Expositivo** informa datos; **Argumentativo** defiende una tesis con razones.',
        tipText: 'La idea principal resume TODO el párrafo, no solo un ejemplo.'
      }
    ]
  }
];

export function getLocalLanguageCampAzrielFaqs(topicOrFamilyId: string): ReadonlyArray<PredefinedTutorQuestion> {
  const id = (topicOrFamilyId || '').toLowerCase();
  if (!id) return [];
  const entry = LANGUAGE_CAMP_AZRIEL_FAQS.find(
    item =>
      item.topicIds.includes(id) ||
      item.topicPrefixes.some(prefix => id.startsWith(prefix))
  );
  return entry ? entry.faqs : [];
}
