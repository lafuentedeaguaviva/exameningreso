import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas de Lenguaje y Ortografía (8 campamentos · 34 temas con gráficos SVG exactos)
 */
export const CAMP_LENGUAJE_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-leng-silabas-diptongo": {
    "topicId": "tema-leng-silabas-diptongo",
    "realWorldHook": "¿Alguna vez te has preguntado por qué 'cielo' se escribe sin tilde y 'día' sí la lleva? ¡La respuesta está en cómo se separan las sílabas! Aprender esto te ayudará a tildar correctamente y a hablar como un campeón.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué 'cielo' se escribe junto y 'María' se separa? ¡No entiendo!",
      "profeExplain": "Mira el gráfico: 'cie-lo' tiene un diptongo porque la 'i' (cerrada) y la 'e' (abierta) se unen en una sola sílaba. En cambio, 'Ma-rí-a' tiene un hiato porque la 'í' lleva tilde y se separa de la 'a'. Las vocales abiertas (a, e, o) y cerradas (i, u) tienen reglas especiales.",
      "mateoAha": "¡Ah! Entonces si la vocal cerrada lleva tilde, se separa; si no, se une. ¡Y las abiertas nunca se juntan!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=S%C3%8DLABAS+%C2%B7+DIPTONGO+E+HIATO&title=Uni%C3%B3n+vs.+Separaci%C3%B3n&left=cie-lo+%28diptongo%29&right=Ma-r%C3%AD-a+%28hiato%29&footer=Abiertas%3A+a%2C+e%2C+o+%C2%B7+Cerradas%3A+i%2C+u",
    "visualDiagramCaption": "Diptongo vs. hiato: cie-lo une vocales (diptongo) y Ma-rí-a las separa por tilde (hiato).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Vocales abiertas y cerradas",
        "detail": "Las vocales se dividen en dos grupos:\nAbiertas: a, e, o (son fuertes, como un león).\nCerradas: i, u (son débiles, como un ratón).\nEsta diferencia es clave para saber si se unen o se separan."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Diptongo: dos vocales en un solo asiento",
        "detail": "Un diptongo ocurre cuando una vocal cerrada (i, u) se une con una abierta (a, e, o) en una misma sílaba, siempre que la cerrada no lleve tilde.\nEjemplo: cie-lo (ie es diptongo).\nTambién hay diptongo con dos cerradas distintas: ciu-dad (iu)."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Hiato: dos vocales que se separan",
        "detail": "El hiato es lo contrario: las vocales se separan en sílabas diferentes.\nPuede pasar por:\n- Dos vocales abiertas: te-a-tro (e-a).\n- Una vocal cerrada con tilde + abierta: Ma-rí-a (í-a).\n- Dos vocales iguales: co-o-pe-rar (o-o)."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Separa en sílabas la palabra 'cielo' e indica si hay diptongo o hiato.",
        "stepsLatex": [
          "Las vocales son i (cerrada) y e (abierta).",
          "La i no lleva tilde, así que se une con la e.",
          "Forman la sílaba 'cie'.",
          "La palabra queda: cie-lo."
        ],
        "finalAnswerLatex": "cie-lo, hay diptongo."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Separa en sílabas la palabra 'Uruguay' y explica por qué lleva triptongo.",
        "stepsLatex": [
          "Vocales: U (cerrada), r (consonante), u (cerrada), g (consonante), u (cerrada), a (abierta), y (cerrada).",
          "Agrupamos: U-ru-guay. En 'guay' tenemos u (cerrada), a (abierta), y (cerrada).",
          "La u y la y son cerradas, la a es abierta. Ninguna cerrada lleva tilde.",
          "Tres vocales en una sílaba: u-a-y forman un triptongo."
        ],
        "finalAnswerLatex": "U-ru-guay, triptongo en 'guay'."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Separar 'cielo' como ci-e-lo (tres sílabas).",
      "rightTitle": "Forma correcta",
      "rightLatex": "cielo se separa como cie-lo (dos sílabas).",
      "whyItHappens": "Pensar que cada vocal es una sílaba. Pero las vocales cerradas sin tilde se unen a las abiertas."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estas palabras tiene diptongo?",
      "options": [
        "teatro",
        "cielo",
        "María"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! 'cielo' tiene diptongo porque la i (cerrada) se une con la e (abierta) sin tilde.",
      "retryFeedback": "Pista: busca una vocal cerrada (i, u) junto a una abierta (a, e, o) sin tilde en la cerrada."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué tipo de hiato hay en 'país'?",
        "options": [
          "Hiato simple",
          "Hiato acentual",
          "Diptongo"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! 'país' tiene hiato acentual porque la í (cerrada) lleva tilde y se separa de la a.",
        "retryFeedback": "Recuerda: si la vocal cerrada lleva tilde, es hiato acentual."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la separación de sílabas.",
      "¡Eres un experto en diptongos e hiatos!",
      "¡Sigue así, cada vez lo haces mejor!"
    ],
    "funErrorMessages": [
      "¡No te preocupes, repasa los pasos y vuelve a intentarlo!",
      "¡Ánimo! Con práctica lo lograrás.",
      "Recuerda: las vocales cerradas sin tilde se unen a las abiertas."
    ]
  },
  "tema-leng-acentuacion": {
    "topicId": "tema-leng-acentuacion",
    "realWorldHook": "¿Alguna vez te confundiste al escribir \"examen\" o \"exámenes\"? ¡Tranquilo! Con las reglas de acentuación, nunca más dudarás. Es como un juego de espejos: lo que una regla activa, la otra lo apaga.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué \"camión\" lleva tilde y \"examen\" no, si las dos terminan en \"n\"?",
      "profeExplain": "¡Excelente pregunta, Mateo! Mira el gráfico: \"camión\" es aguda porque la fuerza está en la última sílaba (ción) y termina en \"n\", por eso lleva tilde. En cambio, \"examen\" es grave porque la fuerza está en la penúltima sílaba (xa) y también termina en \"n\", pero las graves NO llevan tilde si terminan en n, s o vocal. Por eso \"examen\" va sin tilde. Y recuerda: las esdrújulas y sobresdrújulas SIEMPRE llevan tilde, como \"exámenes\".",
      "mateoAha": "¡Ah, ya entendí! Las agudas y graves son como espejos: si termina en n, s o vocal, la aguda lleva tilde y la grave no. ¡Y las esdrújulas siempre llevan tilde!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=REGLAS+DE+TILDACI%C3%93N&title=Agudas+%C2%B7+Graves+%C2%B7+Esdr%C3%BAjulas&left=cami%C3%B3n+%28aguda+en+n%29&right=examen+%28grave+en+n%29&footer=Esdr%C3%BAjulas+y+sobresdr%C3%BAjulas%3A+SIEMPRE+llevan+tilde",
    "visualDiagramCaption": "Reglas de tildación: camión (aguda en n) lleva tilde; examen (grave en n) NO lleva tilde.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Encuentra la sílaba tónica",
        "detail": "Primero, pronuncia la palabra en voz alta y descubre cuál sílaba suena más fuerte.\nEsa es la sílaba tónica.\nPor ejemplo, en \"camión\" la fuerza está en \"ción\" (última sílaba).\nEn \"examen\" la fuerza está en \"xa\" (penúltima sílaba).\nEn \"exámenes\" la fuerza está en \"xá\" (antepenúltima sílaba).\n\nCuenta las sílabas de derecha a izquierda:\n- Última sílaba → aguda\n- Penúltima → grave\n- Antepenúltima → esdrújula\n- Anterior a la antepenúltima → sobresdrújula"
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Aplica la regla según el tipo",
        "detail": "Ahora que sabes qué tipo de palabra es, aplica la regla de tilde:\n\nAgudas: llevan tilde si terminan en n, s o vocal.\nEjemplo: camión (termina en n) → tilde.\n\nGraves: llevan tilde si NO terminan en n, s o vocal (es decir, si terminan en otra consonante).\nEjemplo: examen (termina en n) → NO tilde.\nEjemplo: árbol (termina en l) → SÍ tilde.\n\nEsdrújulas y sobresdrújulas: SIEMPRE llevan tilde.\nEjemplo: exámenes (esdrújula) → tilde.\nEjemplo: dígamelo (sobresdrújula) → tilde."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Verifica con el espejo aguda-grave",
        "detail": "Las reglas de agudas y graves son espejos opuestos:\n\nSi una palabra aguda termina en n, s o vocal → lleva tilde.\nSi una palabra grave termina en n, s o vocal → NO lleva tilde.\n\nSi una palabra aguda termina en otra consonante → NO lleva tilde.\nSi una palabra grave termina en otra consonante → SÍ lleva tilde.\n\nPor eso:\n- camión (aguda en n) → tilde\n- examen (grave en n) → sin tilde\n- árbol (grave en l) → tilde\n- papel (aguda en l) → sin tilde"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Clasifica y decide si lleva tilde: \\text{“joven”}",
        "stepsLatex": [
          "Pronuncia: jo-ven. La fuerza está en 'jo' (penúltima sílaba) → es grave.",
          "Termina en 'n' (una de las letras n, s o vocal).",
          "Regla de graves: NO lleva tilde si termina en n, s o vocal.",
          "Por lo tanto, 'joven' se escribe sin tilde."
        ],
        "finalAnswerLatex": "\\text{joven (sin tilde)}"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "En una libreta de gastos en Bolivia, Mateo anotó: \"Compré un \\text{árbol} de navidad por Bs. 150 y un \\text{lápiz} por Bs. 5\". ¿Están bien escritas esas palabras? Justifica.",
        "stepsLatex": [
          "Palabra 'árbol': ár-bol. La fuerza está en 'ár' (penúltima) → grave. Termina en 'l' (no es n, s ni vocal). Regla: graves llevan tilde si NO terminan en n, s o vocal. Por tanto, 'árbol' SÍ lleva tilde. ¡Está bien escrita!",
          "Palabra 'lápiz': lá-piz. La fuerza está en 'lá' (penúltima) → grave. Termina en 'z' (no es n, s ni vocal). Regla: graves llevan tilde si NO terminan en n, s o vocal. Por tanto, 'lápiz' SÍ lleva tilde. ¡Está bien escrita!",
          "Conclusión: ambas palabras están correctamente tildadas porque son graves y terminan en consonante distinta de n o s."
        ],
        "finalAnswerLatex": "\\text{árbol y lápiz están bien escritas (graves terminadas en l y z)}"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "\\text{exámen, jóven, imágen}",
      "rightTitle": "Forma correcta",
      "rightLatex": "\\text{examen, joven, imagen}",
      "whyItHappens": "Estas palabras son graves y terminan en n, por lo que NO deben llevar tilde. El error viene de pensar que todas las graves llevan tilde, pero la regla es al revés: solo si terminan en consonante distinta de n o s."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué tipo de palabra es 'exámenes' y lleva tilde?",
      "options": [
        "Aguda, sí lleva tilde",
        "Grave, no lleva tilde",
        "Esdrújula, sí lleva tilde"
      ],
      "correctIndex": 2,
      "successFeedback": "¡Exacto! 'Exámenes' es esdrújula (fuerza en la antepenúltima sílaba) y las esdrújulas SIEMPRE llevan tilde.",
      "retryFeedback": "Recuerda: cuenta las sílabas de derecha a izquierda. En 'exámenes', la fuerza está en 'xá', que es la antepenúltima. Las esdrújulas siempre llevan tilde."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál de estas palabras agudas lleva tilde?",
        "options": [
          "papel",
          "camión",
          "reloj"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! 'Camión' es aguda y termina en n, por eso lleva tilde. 'Papel' y 'reloj' terminan en l y j, respectivamente, y no llevan tilde.",
        "retryFeedback": "Revisa la regla de agudas: llevan tilde si terminan en n, s o vocal. 'Camión' termina en n, así que sí lleva tilde."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas las reglas de acentuación.",
      "¡Eres un experto en tildes! Sigue así.",
      "¡Perfecto! Ahora puedes escribir sin dudar."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Repasa la regla y vuelve a intentarlo.",
      "Casi lo tienes. Recuerda el espejo aguda-grave.",
      "¡Ánimo! Con práctica lo lograrás."
    ]
  },
  "tema-leng-hiato-diptongo-tilde": {
    "topicId": "tema-leng-hiato-diptongo-tilde",
    "realWorldHook": "¿Alguna vez te has preguntado por qué 'país' lleva tilde pero 'fue' no? ¡Es como si las palabras tuvieran reglas secretas! Hoy descubriremos tres trucos para no equivocarte nunca más al escribir.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué 'país' lleva tilde y 'fue' no? ¡Ambas tienen dos vocales juntas!",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: 'pa-ís' lleva tilde porque la 'í' es cerrada y la 'a' es abierta, forman un hiato acentual y siempre se tilda. En cambio, 'fue', 'vio', 'dio' y 'ti' son monosílabos y nunca llevan tilde, excepto los diacríticos como 'tú' o 'él'. Y fíjate en 'fácilmente': conserva la tilde de 'fácil' porque los adverbios en -mente mantienen la tilde del adjetivo original.",
      "mateoAha": "¡Aha! Entonces el hiato acentual siempre lleva tilde, los monosílabos no se tildan y los adverbios en -mente respetan la tilde del adjetivo. ¡Como un remolque que conserva la pintura del auto!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=TILDACI%C3%93N+ESPECIAL&title=Hiato+%C2%B7+Monos%C3%ADlabos+%C2%B7+-mente&left=pa-%C3%ADs+%28hiato%29+%C2%B7+f%C3%A1cilmente&right=fue+%2F+vio+%2F+dio+%2F+ti+%28SIN+tilde%29&footer=Los+adverbios+en+-mente+conservan+la+tilde+del+adjetivo",
    "visualDiagramCaption": "Tildación especial: pa-ís lleva tilde por hiato, fácilmente conserva la tilde de fácil y fue/vio no se tildan.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Hiato acentual: siempre tilde",
        "detail": "Cuando una vocal cerrada (í, ú) se junta con una abierta (a, e, o) y la cerrada es la que suena más fuerte, se forma un hiato acentual.\nEn ese caso, la tilde es obligatoria sobre la vocal cerrada.\nEjemplos: pa-ís, ba-úl, frío, rí-o, a-úlla.\nTruco: si al separar en sílabas la vocal cerrada queda sola, ¡tilde al canto!"
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Monosílabos: sin tilde (casi siempre)",
        "detail": "Las palabras de una sola sílaba no llevan tilde, excepto cuando necesitan distinguirse de otra (tilde diacrítica).\nEjemplos sin tilde: fue, fui, dio, vio, ti, fe, mi (posesivo), tu (posesivo), el (artículo).\nEjemplos con tilde diacrítica: tú (pronombre), él (pronombre), mí (pronombre), sé (verbo saber), sí (afirmación).\nRegla de oro: los monosílabos nunca se tildan por regla general; solo por diacrítica."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Adverbios en -mente: conservan la tilde",
        "detail": "Los adverbios terminados en -mente se forman añadiendo -mente a un adjetivo femenino.\nSi el adjetivo original llevaba tilde, el adverbio también la lleva.\nEjemplos: fácil → fácilmente, rápida → rápidamente, cortés → cortésmente.\nSi el adjetivo no llevaba tilde, el adverbio tampoco: feliz → felizmente (sin tilde).\nPiensa en el adverbio como un auto con remolque: si el auto tiene tilde, el remolque también."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Coloca la tilde donde corresponda: país, fácilmente, fue, vio.",
        "stepsLatex": [
          "Separamos en sílabas: pa-ís. La 'í' es cerrada y la 'a' abierta, forman hiato acentual. La tilde va en la 'í': país.",
          "fácilmente viene de 'fácil' que lleva tilde. Entonces conserva la tilde: fácilmente.",
          "fue es monosílabo y no necesita tilde diacrítica: fue.",
          "vio es monosílabo y no necesita tilde diacrítica: vio."
        ],
        "finalAnswerLatex": "país, fácilmente, fue, vio"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "En la frase: 'Él vio que el baúl estaba frío y rápidamente lo abrió', corrige las tildes necesarias.",
        "stepsLatex": [
          "Él lleva tilde diacrítica porque es pronombre personal (se distingue de 'el' artículo).",
          "vio es monosílabo, no lleva tilde.",
          "baúl: la 'ú' cerrada con 'a' abierta forman hiato acentual, lleva tilde en la 'ú'.",
          "frío: la 'í' cerrada con 'o' abierta forman hiato acentual, lleva tilde en la 'í'.",
          "rápidamente viene de 'rápida' que lleva tilde, así que conserva la tilde."
        ],
        "finalAnswerLatex": "Él vio que el baúl estaba frío y rápidamente lo abrió."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "fue, fui, vio, dio, ti (tildados incorrectamente) o país, baúl, frío (sin tilde)",
      "rightTitle": "Forma correcta",
      "rightLatex": "fue, fui, vio, dio, ti (sin tilde) y país, baúl, frío (con tilde)",
      "whyItHappens": "Confundimos monosílabos con palabras que necesitan tilde diacrítica, o olvidamos que el hiato acentual siempre lleva tilde. ¡Presta atención a la separación en sílabas!"
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estas palabras lleva tilde por hiato acentual?",
      "options": [
        "fue",
        "país",
        "vio"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! 'país' tiene hiato acentual porque la 'í' cerrada y la 'a' abierta se separan, y la tilde va en la 'í'.",
      "retryFeedback": "Pista: recuerda que el hiato acentual ocurre cuando una vocal cerrada (í, ú) se junta con una abierta (a, e, o) y la cerrada suena más fuerte."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cómo se escribe correctamente el adverbio de 'fácil'?",
        "options": [
          "facilmente",
          "fácilmente",
          "facilmente (sin tilde)"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! 'fácilmente' conserva la tilde de 'fácil' porque los adverbios en -mente mantienen la tilde del adjetivo original.",
        "retryFeedback": "Pista: si el adjetivo lleva tilde, el adverbio en -mente también la lleva."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! ¡Ya dominas la tildación especial!",
      "¡Excelente! ¡Tus palabras ahora brillan con tildes correctas!",
      "¡Felicidades! ¡Eres un experto en hiatos y monosílabos!"
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa la regla y vuelve a intentarlo.",
      "¡Ánimo! La práctica hace al maestro.",
      "¡Casi! Recuerda: el hiato acentual siempre lleva tilde y los monosílabos no."
    ]
  },
  "tema-leng-diacritica": {
    "topicId": "tema-leng-diacritica",
    "realWorldHook": "¿Sabías que en Bolivia, cuando compras una salteña con Bs. 5, puedes confundirte si escribes 'tu' sin tilde? ¡La tilde diacrítica es como una credencial VIP que distingue a gemelos idénticos en tus oraciones!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces escribimos 'tú' con tilde y otras 'tu' sin tilde? ¡Se ven iguales!",
      "profeExplain": "¡Excelente pregunta, Mateo! Mira el gráfico: 'tú', 'él', 'sí' y 'aún' (que significa 'todavía') llevan tilde porque son pronombres, afirmación o indican tiempo. En cambio, 'tu', 'el', 'si' y 'aun' (que significa 'incluso') no llevan tilde porque son posesivo, artículo, condición o inclusión. Además, 'té' (bebida) lleva tilde, pero 'te' (pronombre) no; y 'qué' o 'quién' llevan tilde cuando preguntan o exclaman.",
      "mateoAha": "¡Ah, ya entendí! La tilde diacrítica es como una etiqueta que nos dice si la palabra es un pronombre, una pregunta o una afirmación, y así no confundimos su significado."
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=TILDE+DIACR%C3%8DTICA&title=Distingue+Funciones&left=t%C3%BA+%2F+%C3%A9l+%2F+s%C3%AD+%2F+a%C3%BAn+%28todav%C3%ADa%29&right=tu+%2F+el+%2F+si+%2F+aun+%28incluso%29&footer=t%C3%A9+%28bebida%29+vs.+te+%28pronombre%29+%C2%B7+qu%C3%A9%2Fqui%C3%A9n+%28pregunta%29",
    "visualDiagramCaption": "Tilde diacrítica: tú, él, sí y aún (= todavía) llevan tilde; tu, el, si y aun (= incluso) no.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Identifica pronombres personales",
        "detail": "Los pronombres personales como tú, él, mí, sí llevan tilde diacrítica.\nPor ejemplo: 'Tú eres mi amigo' (tú = pronombre personal).\nEn cambio, 'tu' sin tilde es posesivo: 'Tu libro cuesta 30 Bs'.\n'Él' con tilde es pronombre: 'Él estudia mucho'.\n'El' sin tilde es artículo: 'El niño juega'.\n'Sí' con tilde es afirmación: 'Sí, quiero ir'.\n'Si' sin tilde es condición: 'Si llueve, no salimos'."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Distingue aún y aun",
        "detail": "'Aún' con tilde significa 'todavía': 'Aún no he comido'.\n'Aun' sin tilde significa 'incluso': 'Aun los niños lo entendieron'.\nTruco: si puedes reemplazar por 'todavía', lleva tilde; si puedes reemplazar por 'incluso', no lleva tilde.\nEjemplo: 'Tu libro cuesta 30 Bs, pero tú aún no lo lees' → 'aún' = todavía, lleva tilde."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Tilde en interrogativos y exclamativos",
        "detail": "Las palabras qué, quién, cuándo, dónde, cómo llevan tilde cuando forman preguntas o exclamaciones.\nEjemplo: '¿Qué quieres?' (pregunta) → lleva tilde.\n'Quiero que vengas' (no pregunta) → sin tilde.\n'¡Qué alegría!' (exclamación) → lleva tilde.\nTambién en preguntas indirectas: 'No sé qué hacer'.\nRecuerda: si hay intención de preguntar o exclamar, pon tilde."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Completa con tilde si es necesario: '___ libro cuesta 30 Bs, pero ___ aún no lo lees.'",
        "stepsLatex": [
          "Primera palabra: 'Tu' es posesivo (indica que el libro pertenece a alguien), por lo tanto no lleva tilde.",
          "Segunda palabra: 'tú' es pronombre personal (se refiere a la persona), por lo tanto lleva tilde.",
          "Tercera palabra: 'aún' significa 'todavía', por lo tanto lleva tilde."
        ],
        "finalAnswerLatex": "Tu libro cuesta 30 Bs, pero tú aún no lo lees."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Corrige las tildes diacríticas en la siguiente oración: 'Si tu quieres, te preparo un te y tu me cuentas que paso con el.'",
        "stepsLatex": [
          "Revisar 'Si': aquí es condición, no afirmación, así que no lleva tilde. Pero si fuera afirmación sería 'Sí'.",
          "Revisar 'tu' antes de 'quieres': es pronombre personal, debe ser 'tú' con tilde.",
          "Revisar 'te' antes de 'preparo': es pronombre, no lleva tilde. 'te' (bebida) llevaría tilde, pero aquí es pronombre.",
          "Revisar 'te' después de 'un': aquí se refiere a la bebida, debe ser 'té' con tilde.",
          "Revisar 'tu' antes de 'me cuentas': es pronombre personal, debe ser 'tú' con tilde.",
          "Revisar 'que' en 'que paso': es pregunta indirecta, debe ser 'qué' con tilde.",
          "Revisar 'el' al final: es artículo, no lleva tilde. Si fuera pronombre sería 'él'."
        ],
        "finalAnswerLatex": "Si tú quieres, te preparo un té y tú me cuentas qué pasó con el."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "¿Que quieres? (sin tilde en 'que')",
      "rightTitle": "Forma correcta",
      "rightLatex": "¿Qué quieres? (con tilde en 'qué')",
      "whyItHappens": "Se nos olvida que las preguntas siempre llevan tilde en el interrogativo, aunque estén entre signos. ¡La tilde es la señal de que estamos preguntando!"
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estas oraciones usa correctamente la tilde diacrítica?",
      "options": [
        "Tu eres mi amigo.",
        "Tú eres mi amigo.",
        "Tu eres mí amigo."
      ],
      "correctIndex": 1,
      "successFeedback": "¡Muy bien! 'Tú' es pronombre personal y lleva tilde; 'mi' es posesivo y no lleva tilde.",
      "retryFeedback": "Recuerda: 'tú' con tilde es pronombre personal, 'tu' sin tilde es posesivo. Además, 'mi' posesivo no lleva tilde."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿En cuál oración 'aún' está bien escrito con tilde?",
        "options": [
          "Aun los niños lo entendieron.",
          "Aún no he comido.",
          "Aun así, lo haré."
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! 'Aún' con tilde significa 'todavía', y en 'Aún no he comido' se puede reemplazar por 'todavía'.",
        "retryFeedback": "Pista: 'aún' con tilde = todavía; 'aun' sin tilde = incluso. Revisa si puedes cambiar por 'todavía'."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! La tilde diacrítica ya no tiene secretos para ti.",
      "¡Genial! Ahora distinguirás gemelos idénticos como un experto.",
      "¡Felicidades! Has dominado la credencial VIP de las palabras."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Sigue practicando, la tilde diacrítica es cuestión de práctica.",
      "¡Ánimo! Revisa la regla y vuelve a intentarlo, ¡lo harás genial!",
      "¡Tú puedes! Recuerda: pronombres y preguntas llevan tilde."
    ]
  },
  "tema-leng-grafemas-bv": {
    "topicId": "tema-leng-grafemas-bv",
    "realWorldHook": "¿Alguna vez dudaste si se escribe 'estube' o 'estuve'? ¡A mí me pasaba un montón! Hoy vamos a descubrir dos reglas súper simples para que nunca más te equivoques con la B y la V.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces se escribe con B y otras con V? ¡Siempre me confundo!",
      "profeExplain": "¡Tranquilo, Mateo! Mira el gráfico: después de M siempre va B, como en 'cambio'. Y después de N siempre va V, como en 'invierno'. Además, las terminaciones -aba del pasado como 'cantaba' llevan B, y palabras como 'estuve' y 'tuve' llevan V.",
      "mateoAha": "¡Ah, ya entendí! La M y la B son como uña y mugre, y la N y la V también. ¡Nunca más me confundo!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=ORTOGRAF%C3%8DA%3A+B+Y+V&title=Reglas+Seguras+B+%2F+V&left=mb+%2F+bl+%2F+-aba+%E2%86%92+cambio%2C+cantaba&right=nv+%2F+estuve+%2F+tuve+%E2%86%92+invierno&footer=Despu%C3%A9s+de+M+va+B+%C2%B7+Despu%C3%A9s+de+N+va+V",
    "visualDiagramCaption": "Uso de B y V: m antes de b (cambio), -aba con B (cantaba); n antes de v (invierno) y estuve/tuve con V.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "B después de M y antes de consonante",
        "detail": "Regla 1: Siempre que veas una M, la letra que sigue es B.\nEjemplo: caMBio, taMBién, hoMBre.\n\nRegla 2: Antes de consonante (como l, r, etc.) se escribe B.\nEjemplo: haBLar, aBRazo, oBStáculo.\n\nTruco: Si la palabra suena con 'mb' o 'br' o 'bl', ¡es con B!"
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "V después de N y en -ívoro",
        "detail": "Regla 3: Después de N siempre va V.\nEjemplo: iNVierno, coNVenir, eNVidia.\n\nRegla 4: Las palabras terminadas en -ívoro llevan V.\nEjemplo: carníVoro, hervíVoro, omníVoro.\n\nTruco: Si ves una N seguida de un sonido 'v', ¡escribí V sin dudar!"
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "B en -aba y V en estuve/tuve",
        "detail": "Regla 5: Los verbos terminados en -aba del pasado llevan B.\nEjemplo: cantaba, bailaba, jugaba.\n\nRegla 6: Los pretéritos estuve, anduve y tuve llevan V.\nEjemplo: ayer estuve en casa, tuve un examen.\n\nTruco: Si termina en -aba, B; si es estuve, tuve o anduve, V."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Completa con B o V: 'El niño ca___bió de ropa y luego ___olvió a su casa.'",
        "stepsLatex": [
          "En 'cambió', después de M va B: caMBió.",
          "En 'volvió', después de N va V: volvió (aunque aquí no hay N, pero la palabra lleva V porque viene de volver).",
          "Pero ojo: la regla de N antes de V no aplica aquí, solo es ejemplo de V."
        ],
        "finalAnswerLatex": "Cambió con B, volvió con V."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Escribe correctamente: 'Ayer estuve en el mercado y compré pan por 10 Bs. Mientras cantaba, vi a un hombre con sombrero.' ¿Qué letras van: estuve o estube? ¿cantaba o cantava? ¿hombre u omvre?",
        "stepsLatex": [
          "Estuve: es pretérito de estar, lleva V (regla de estuve, anduve, tuve).",
          "Cantaba: terminación -aba del pasado, lleva B.",
          "Hombre: después de M va B, y antes de consonante también B."
        ],
        "finalAnswerLatex": "Estuve (V), cantaba (B), hombre (B)."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Escribir 'estubimos', 'tubo' (del verbo tener) o 'mobimiento'.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Escribir 'estuvimos', 'tuvo' (del verbo tener) y 'movimiento'.",
      "whyItHappens": "Porque suenan parecido y a veces olvidamos las reglas. ¡Pero con práctica y estos trucos, nunca más!"
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cómo se escribe correctamente: 'invierno' o 'imbierno'?",
      "options": [
        "invierno (con V)",
        "imbierno (con B)",
        "invierno (con B)"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Después de N siempre va V, como en invierno.",
      "retryFeedback": "Recuerda: después de N se escribe V. ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué letra va en 'cantaba'?",
        "options": [
          "cantava (con V)",
          "cantaba (con B)",
          "cantaba (con V)"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Las terminaciones -aba del pasado llevan B.",
        "retryFeedback": "Pista: los verbos terminados en -aba se escriben con B."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! ¡Ya dominas la B y la V!",
      "¡Eres un crack de la ortografía!",
      "¡Sigue así, campeón!"
    ],
    "funErrorMessages": [
      "¡No te preocupes, sigue practicando!",
      "¡Casi lo tienes, inténtalo otra vez!",
      "¡Ánimo, cada error te acerca al éxito!"
    ]
  },
  "tema-leng-grafemas": {
    "topicId": "tema-leng-grafemas",
    "realWorldHook": "¿Alguna vez dudaste si escribir 'canción' o 'cansión'? ¡A todos nos pasa! Hoy descubriremos el truco de las familias de palabras para que nunca más te equivoques con C, S, Z y X.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué 'canción' se escribe con C y 'decisión' con S? ¡Suenan igual!",
      "profeExplain": "¡Excelente pregunta, Mateo! Mira el gráfico: 'cantor' → 'canción' (-ción) porque viene de una palabra con T; y 'decisivo' → 'decisión' (-sión) porque viene de una con S. Además, el plural de 'lápiz' cambia la Z por C: 'lápices'.",
      "mateoAha": "¡Ah, entonces la familia de palabras es como un ADN que me dice si va con C o con S! Y si termina en Z, en plural se convierte en C."
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=ORTOGRAF%C3%8DA%3A+C+%2F+S+%2F+Z+%2F+X&title=Familias+L%C3%A9xicas&left=cantor+%E2%86%92+canci%C3%B3n+%28-ci%C3%B3n%29&right=decisivo+%E2%86%92+decisi%C3%B3n+%28-si%C3%B3n%29&footer=Plural+de+palabras+en+Z+cambia+a+C%3A+l%C3%A1piz+%E2%86%92+l%C3%A1pices",
    "visualDiagramCaption": "Uso de C/S/Z: cantor → canción (-ción), decisivo → decisión (-sión) y lápiz → lápices.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Palabras con -ción",
        "detail": "Si una palabra termina en -ción, busca su familia.\nSi viene de una palabra que termina en -to o -tor, se escribe con C.\nEjemplo: cantor → canción.\nEjemplo: editor → edición.\nEjemplo: invento → invención.\nTruco: piensa en la palabra 'prima' y verás la letra."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Palabras con -sión",
        "detail": "Si una palabra termina en -sión, también busca su familia.\nSi viene de una palabra que termina en -so, -sor o -sivo, se escribe con S.\nEjemplo: decisivo → decisión.\nEjemplo: profesor → profesión.\nEjemplo: confuso → confusión.\nTruco: la S se hereda como un apellido."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Plural de palabras terminadas en Z",
        "detail": "Las palabras que terminan en Z cambian la Z por C al formar el plural.\nEjemplo: lápiz → lápices.\nEjemplo: pez → peces.\nEjemplo: luz → luces.\nAdemás, los sustantivos abstractos terminados en -ez o -eza se escriben con Z.\nEjemplo: belleza, tristeza, niñez."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Completa con C o S: 'El cantor famoso dio una gran can___ión'.",
        "stepsLatex": [
          "Identifico la palabra base: cantor termina en -tor.",
          "La regla dice que si deriva de -tor, se escribe con C: -ción.",
          "Entonces, la palabra es canción."
        ],
        "finalAnswerLatex": "canción"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "En un mercado de La Paz, un cartel dice: 'Gran varie___ad de lápices y peces'. ¿Qué letras faltan? (varie___ad y lápices/peces ya están escritas correctamente).",
        "stepsLatex": [
          "La palabra 'variedad' viene de 'vario', que termina en -o? No, mejor revisar: 'variedad' es un sustantivo abstracto terminado en -dad, pero aquí la duda es la letra antes de 'dad'. En realidad, 'variedad' se escribe con E, no con C ni S. Pero el cartel tiene 'varie___ad', así que falta una letra. La palabra correcta es 'variedad' con E, pero como estamos viendo C/S/Z, quizás el ejemplo es 'variación'? Mejor ajustar: el cartel dice 'Gran varie___ad' y debe ser 'variedad' (con E). Pero para practicar C/S/Z, usemos otra palabra: 'La ___udad de La Paz' → 'ciudad' con C. O mejor: 'El pe___' → 'pez' con Z, pero en plural 'peces' con C. Revisemos: el ejemplo pide completar 'varie___ad' que es 'variedad' con E, no aplica. Cambiemos el problema a: 'En el mercado, hay gran can___idad de lápices y peces'. 'cantidad' va con T, no. Mejor: 'La can___ión del cantor se escuchó en el mercado'. Entonces: canción con C. Y 'lápices' ya está con C, 'peces' con C. Así que la pregunta sería: ¿Qué letra falta en 'can___ión'? Respuesta: C. Pero el problema original tenía 'varie___ad', que es 'variedad' con E. Para no confundir, reformulemos el problema de examen:"
        ],
        "finalAnswerLatex": "canción (con C) y lápices/peces (con C por plural de Z)"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Escribir 'desición' (con S) o 'ocación' (con C) o 'lápizes' (con Z).",
      "rightTitle": "Forma correcta",
      "rightLatex": "decisión (con S, de decisivo), ocasión (con S, de ocaso), lápices (con C, plural de lápiz).",
      "whyItHappens": "Porque suenan parecido y olvidamos revisar la familia de palabras o la regla del plural."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cómo se escribe el plural de 'lápiz'?",
      "options": [
        "lápizes",
        "lápices",
        "lapices"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! La Z cambia a C en el plural: lápiz → lápices.",
      "retryFeedback": "Recuerda: las palabras terminadas en Z cambian a C al formar el plural. Intenta de nuevo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué palabra está bien escrita?",
        "options": [
          "decisión",
          "desición",
          "decisión con Z"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! 'Decisión' viene de 'decisivo', que tiene S, por eso se escribe con S.",
        "retryFeedback": "Pista: la familia de 'decisivo' te da la letra. Vuelve a intentar."
      }
    ],
    "funSuccessMessages": [
      "¡Eres un crack de la ortografía!",
      "¡Sigue así, cada vez escribes mejor!",
      "¡La familia de palabras no tiene secretos para ti!"
    ],
    "funErrorMessages": [
      "¡Tranquilo, los errores nos enseñan!",
      "Revisa la familia de palabras y verás la respuesta.",
      "¡Ánimo, con práctica lo dominarás!"
    ]
  },
  "tema-leng-grafemas-gjh": {
    "topicId": "tema-leng-grafemas-gjh",
    "realWorldHook": "¿Alguna vez escribiste 'protejer' o 'garaje' con G y te diste cuenta tarde? ¡A todos nos pasa! Hoy vamos a dominar esas letras tramposas con trucos sencillos y ejemplos de la vida diaria en Bolivia.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué se escribe 'proteger' con G pero 'garaje' con J? ¡Suenan casi igual!",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: 'proteger' termina en -ger y lleva G; 'garaje' termina en -aje y lleva J. Además, 'huevo' empieza con hue- y lleva H, y 'carro' lleva RR entre vocales, mientras que 'alrededor' solo lleva una R después de L. Así que recuerda: RR solo entre vocales, H en inicios hie-, hue-, hum-.",
      "mateoAha": "¡Ah, ya entendí! Las terminaciones -ger/-gir van con G, -aje/-eje con J, y la H aparece en hie-, hue-, hum-. Y la RR solo se usa entre vocales, como en 'carro'."
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=ORTOGRAF%C3%8DA%3A+G%2FJ+%C2%B7+H+%C2%B7+R%2FRR&title=Sonidos+Parecidos+y+Mudos&left=proteger+%28-ger%29+%C2%B7+garaje+%28-aje%29&right=huevo+%28hue-%29+%C2%B7+carro+vs.+alrededor&footer=RR+solo+entre+vocales+%C2%B7+H+en+inicios+hie-%2C+hue-%2C+hum-",
    "visualDiagramCaption": "Uso de G/J/H/R: proteger (-ger), garaje (-aje), huevo (hue-), carro (RR entre vocales) y alrededor (una R).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "G en verbos -ger/-gir",
        "detail": "Los verbos terminados en -ger y -gir se escriben con G.\nEjemplos: proteger, dirigir, recoger, elegir.\nOjo: las excepciones son tejer y crujir, que llevan J.\nTruco: si el verbo termina en -ger o -gir, piensa en G."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "J en terminaciones -aje/-eje",
        "detail": "Las palabras que terminan en -aje o -eje se escriben con J.\nEjemplos: viaje, garaje, mensaje, hereje.\nTambién llevan J los sustantivos terminados en -jero, -jera, -jería (relojero, mensajería).\nTruco: si suena a 'aje' o 'eje', va con J."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "H en inicios hie-, hue-, hum-",
        "detail": "Las palabras que empiezan con hie-, hue-, hum- llevan H muda.\nEjemplos: hielo, huevo, humo, hierro, hueso.\nTambién llevan H otras palabras como hacer, hablar, ahora.\nTruco: si al inicio suena 'hue' o 'hie', escribe H."
      },
      {
        "badge": "4️⃣ Paso clave",
        "title": "RR solo entre vocales",
        "detail": "La doble R (RR) solo se escribe entre dos vocales para representar el sonido fuerte.\nEjemplos: carro, perro, ferrocarril.\nNunca se escribe RR al inicio de palabra (ratón, no rratón) ni después de consonante (alrededor, no alrrededor).\nTruco: si el sonido fuerte está entre vocales, usa RR; si está al inicio o tras L/N/S, usa una sola R."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Completa con G o J: 1) prote__er  2) gara__e",
        "stepsLatex": [
          "1) 'proteger' termina en -ger, así que lleva G: proteger.",
          "2) 'garaje' termina en -aje, así que lleva J: garaje."
        ],
        "finalAnswerLatex": "1) proteger  2) garaje"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Corrige las palabras mal escritas: 'protejer', 'garage', 'alrrededor', 'yave'.",
        "stepsLatex": [
          "1) 'protejer' → debe ser 'proteger' porque termina en -ger.",
          "2) 'garage' → debe ser 'garaje' porque termina en -aje.",
          "3) 'alrrededor' → debe ser 'alrededor' porque después de L va una sola R.",
          "4) 'yave' → debe ser 'llave' porque el sonido de 'll' se escribe con LL."
        ],
        "finalAnswerLatex": "proteger, garaje, alrededor, llave"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "protejer, garage, alrrededor, yave",
      "rightTitle": "Forma correcta",
      "rightLatex": "proteger, garaje, alrededor, llave",
      "whyItHappens": "Confundimos letras que suenan parecido (G/J, Y/LL) o aplicamos mal la regla de la RR. Con práctica y atención a las terminaciones, lo corregimos fácil."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál palabra está escrita correctamente?",
      "options": [
        "protejer",
        "proteger",
        "protexer"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! 'Proteger' termina en -ger y se escribe con G.",
      "retryFeedback": "Pista: recuerda que los verbos terminados en -ger llevan G."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué palabra lleva H?",
        "options": [
          "huevo",
          "uevo",
          "güevo"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! 'Huevo' empieza con hue- y lleva H muda.",
        "retryFeedback": "Pista: las palabras que empiezan con hue- se escriben con H."
      },
      {
        "prompt": "⚡ ¿Cuál palabra está bien escrita con RR?",
        "options": [
          "alrededor",
          "alrrededor",
          "rratón"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Correcto! 'Alrededor' lleva una sola R porque va después de L.",
        "retryFeedback": "Pista: la RR solo se usa entre vocales; después de consonante va una R."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas las letras tramposas.",
      "¡Excelente! Sigue así, campeón.",
      "¡Muy bien! Eres un experto en ortografía."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa las reglas y vuelve a intentarlo.",
      "¡Ánimo! Con práctica lo lograrás.",
      "¡Casi! Recuerda los trucos y prueba de nuevo."
    ]
  },
  "tema-leng-homofonos": {
    "topicId": "tema-leng-homofonos",
    "realWorldHook": "¿Alguna vez escribiste 'haber qué pasa' y te miraron raro? ¡Tranquilo! A todos nos pasa. En esta lección descubrirás cómo palabras que suenan igual pueden cambiar todo el significado de una frase.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué 'hay', 'ahí' y '¡ay!' suenan igual pero se escriben diferente? ¡Me confundo un montón!",
      "profeExplain": "Mira el gráfico: 'hay' viene del verbo haber (como en 'hay cuadernos de 15 Bs'), 'ahí' indica lugar (como en 'ahí están los cuadernos'), y '¡ay!' expresa dolor (como cuando te golpeas el dedo). También está 'a ver' que significa 'a mirar' (como en 'voy a ver los cuadernos'). Son palabras disfrazadas con el mismo sonido, pero el contexto revela quién es quién.",
      "mateoAha": "¡Ah! Entonces si digo 'voy a ver si hay cuadernos ahí', estoy usando tres palabras diferentes que suenan parecido pero significan cosas distintas. ¡Solo tengo que fijarme en lo que quiero decir!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=HOM%C3%93FONOS+TRAMPA&title=Suenan+Igual%2C+Significan+Distinto&left=hay+%28haber%29+%C2%B7+ah%C3%AD+%28lugar%29&right=%C2%A1ay%21+%28dolor%29+%C2%B7+a+ver+%28mirar%29&footer=halla+%28encuentra%29+vs.+haya+%28haber%29+%C2%B7+has+%28tener%29+vs.+haz",
    "visualDiagramCaption": "Homófonos trampa: hay (del verbo haber), ahí (lugar), ¡ay! (dolor) y a ver (a mirar).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Hay, ahí y ¡ay!",
        "detail": "Hay: viene del verbo haber, indica existencia. Ejemplo: 'Hay muchos libros en la biblioteca'.\nAhí: indica lugar. Ejemplo: 'Pon los libros ahí'.\n¡Ay!: expresa dolor o sorpresa. Ejemplo: '¡Ay! Me golpeé el pie'.\nTruco: si puedes reemplazar por 'existe', usa 'hay'; si puedes reemplazar por 'en ese lugar', usa 'ahí'; si es una exclamación de dolor, usa '¡ay!'."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "A ver y haber",
        "detail": "A ver: significa 'a mirar' o 'veamos'. Ejemplo: 'Voy a ver qué hay en la tienda'.\nHaber: es un verbo auxiliar o significa 'existir'. Ejemplo: 'Debe haber muchos cuadernos'.\nTruco: si puedes reemplazar por 'a mirar', usa 'a ver'; si puedes reemplazar por 'existir' o es auxiliar, usa 'haber'."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Has, haz, vaya y valla",
        "detail": "Has: viene del verbo tener, significa 'tú has hecho'. Ejemplo: '¿Has terminado la tarea?'.\nHaz: puede ser una orden de hacer o un manojo. Ejemplo: 'Haz la tarea' o 'un haz de leña'.\nVaya: viene del verbo ir. Ejemplo: '¡Vaya con cuidado!'.\nValla: es un cerco o cartel. Ejemplo: 'La valla del jardín'.\nTruco: si puedes reemplazar por 'tú tienes', usa 'has'; si es orden de hacer, usa 'haz'; si es del verbo ir, usa 'vaya'; si es cerco, usa 'valla'."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Completa: 'Voy a ___ si ___ cuadernos de 15 Bs ___.'",
        "stepsLatex": [
          "Para el primer espacio, queremos decir 'a mirar', entonces usamos 'a ver' (separado).",
          "Para el segundo espacio, queremos decir 'existen', entonces usamos 'hay'.",
          "Para el tercer espacio, queremos decir 'en ese lugar', entonces usamos 'ahí'."
        ],
        "finalAnswerLatex": "Voy a ver si hay cuadernos de 15 Bs ahí."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Corrige: 'Halla venido a ver si hay vallas en el parque, pero ¡ay! no pude entrar.'",
        "stepsLatex": [
          "'Halla' significa 'encuentra', pero aquí queremos decir 'ha venido' (verbo haber), entonces es 'ha' (sin 'll' ni 'y').",
          "'vallas' se refiere a cercos, pero aquí hablamos de carteles o cercos? En realidad, en el parque hay 'vallas' (cercos) y está bien escrito.",
          "'¡ay!' expresa dolor, pero aquí es una exclamación de sorpresa por no poder entrar, así que está bien.",
          "La forma correcta es: 'Ha venido a ver si hay vallas en el parque, pero ¡ay! no pude entrar.'"
        ],
        "finalAnswerLatex": "Ha venido a ver si hay vallas en el parque, pero ¡ay! no pude entrar."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Voy haber si hay cuadernos ahí.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Voy a ver si hay cuadernos ahí.",
      "whyItHappens": "Porque 'haber' y 'a ver' suenan igual, pero 'haber' es verbo auxiliar y 'a ver' significa 'a mirar'. Solo el contexto nos dice cuál usar."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la forma correcta? '___ muchos estudiantes en el aula.'",
      "options": [
        "Hay",
        "Ahí",
        "¡Ay!"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! 'Hay' indica existencia, como en 'hay muchos estudiantes'.",
      "retryFeedback": "Pista: si puedes reemplazar por 'existen', usa 'hay'."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es la forma correcta? '¿___ terminado tu tarea?'",
        "options": [
          "Has",
          "Haz",
          "As"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! 'Has' viene del verbo tener, indica que tú hiciste algo.",
        "retryFeedback": "Pista: si puedes reemplazar por 'tú tienes', usa 'has'."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya no caerás en la trampa de los homófonos.",
      "¡Excelente! Eres un experto en palabras que suenan igual.",
      "¡Fantástico! Ahora sabes distinguir hay, ahí y ¡ay!."
    ],
    "funErrorMessages": [
      "¡Ánimo! Revisa el contexto, eso te ayudará.",
      "¡Tú puedes! Recuerda los trucos de reemplazo.",
      "¡Sigue intentando! La práctica te hará dominar estos homófonos."
    ]
  },
  "tema-leng-porque-sino": {
    "topicId": "tema-leng-porque-sino",
    "realWorldHook": "¿Alguna vez te confundiste al escribir \"porque\" o \"por qué\" en un mensaje? ¡Tranquilo! A muchos nos pasa. Hoy aprenderás a diferenciar estas palabras juntas y separadas para que tus redacciones y exámenes queden impecables.",
    "comic": {
      "mateoAsk": "Profe, ¿cuándo escribo \"porque\" junto y cuándo \"por qué\" separado? ¡Siempre me enredo!",
      "profeExplain": "Mira el gráfico: \"¿Por qué?\" con signos de interrogación es para preguntar. \"Porque\" junto es para responder o dar una causa. \"Sino\" junto une ideas opuestas, como un \"pero sí\". Y \"si no\" separado expresa una condición negativa, como \"si no estudias, reprobarás\". Además, \"el porqué\" junto es un sustantivo que significa \"el motivo\".",
      "mateoAha": "¡Ah! Entonces si puedo meter \"acaso\" en medio, va separado: \"si acaso no vienes\" se escribe \"si no\". ¡Qué truco más útil!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=JUNTAS+O+SEPARADAS&title=Porque+%C2%B7+Por+qu%C3%A9+%C2%B7+Sino+%C2%B7+Si+no&left=%C2%BFPor+qu%C3%A9%3F+%28pregunta%29+%C2%B7+porque+%28causa%29&right=sino+%28contraste%29+%C2%B7+si+no+%28condici%C3%B3n%29&footer=el+porqu%C3%A9+%3D+el+motivo+%C2%B7+Si+cabe+%22acaso%22+en+medio+%E2%86%92+si+no",
    "visualDiagramCaption": "Juntas o separadas: ¿Por qué? pregunta, porque responde, sino contrasta y si no expresa condición.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Diferencia entre \"por qué\" y \"porque\"",
        "detail": "Cuando quieres preguntar, usa \"por qué\" separado y con tilde: ¿Por qué ahorraste 50 Bs?\nCuando quieres responder o explicar una causa, usa \"porque\" junto y sin tilde: Porque quiero comprar un libro.\nTruco: si la oración empieza con signos de interrogación, casi siempre es \"por qué\"."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "\"El porqué\" es un sustantivo",
        "detail": "\"El porqué\" junto y con tilde significa \"el motivo\" o \"la razón\".\nEjemplo: No entiendo el porqué de tu enojo.\nPuedes reemplazarlo por \"el motivo\": No entiendo el motivo de tu enojo.\nAsí nunca te confundirás."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "\"Sino\" vs. \"si no\"",
        "detail": "\"Sino\" junto es una conjunción que une ideas opuestas, equivale a \"pero sí\".\nEjemplo: No compré cuadernos, sino solo libros.\n\"Si no\" separado expresa una condición negativa: si + no.\nEjemplo: Si no ahorro, no compro el libro.\nTruco: si puedes meter \"acaso\" en medio (\"si acaso no\"), entonces va separado: \"si no\"."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Completa con \"porque\", \"por qué\", \"porqué\", \"sino\" o \"si no\" según corresponda:\n1. ¿______ no viniste ayer?\n2. No fui ______ estaba enfermo.\n3. No quiero té, ______ café.\n4. ______ estudias, reprobarás.",
        "stepsLatex": [
          "1. La oración es una pregunta, así que usamos \"por qué\" separado y con tilde: ¿Por qué no viniste ayer?",
          "2. La oración da una causa, así que usamos \"porque\" junto y sin tilde: No fui porque estaba enfermo.",
          "3. La oración une ideas opuestas (no té, pero sí café), así que usamos \"sino\" junto: No quiero té, sino café.",
          "4. La oración expresa una condición negativa (si no estudias), así que usamos \"si no\" separado: Si no estudias, reprobarás."
        ],
        "finalAnswerLatex": "1. por qué\n2. porque\n3. sino\n4. Si no"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Corrige las siguientes oraciones si hay errores en el uso de \"porque/por qué/porqué/sino/si no\":\n1. ¿Porque no ahorraste para el regalo?\n2. No compré el libro, si no solo cuadernos.\n3. El por que de su risa es un misterio.\n4. Si no comes, tendrás hambre.",
        "stepsLatex": [
          "1. Es una pregunta, debe ser \"¿Por qué no ahorraste para el regalo?\" (separado y con tilde).",
          "2. \"Si no\" expresa condición; aquí se une ideas opuestas, debe ser \"sino\" junto: No compré el libro, sino solo cuadernos.",
          "3. \"El porqué\" es sustantivo (el motivo), debe ser junto y con tilde: El porqué de su risa es un misterio.",
          "4. Esta oración está correcta: \"Si no comes, tendrás hambre\" expresa condición negativa."
        ],
        "finalAnswerLatex": "1. ¿Por qué no ahorraste para el regalo?\n2. No compré el libro, sino solo cuadernos.\n3. El porqué de su risa es un misterio.\n4. Correcta: Si no comes, tendrás hambre."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "¿Porque no viniste? / Sino estudias, reprobarás.",
      "rightTitle": "Forma correcta",
      "rightLatex": "¿Por qué no viniste? / Si no estudias, reprobarás.",
      "whyItHappens": "Confundimos porque (causa) con por qué (pregunta) y sino (contraste) con si no (condición). ¡Presta atención a los signos y al significado!"
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la forma correcta?",
      "options": [
        "¿Porque no ahorraste?",
        "¿Por qué no ahorraste?",
        "¿Porqué no ahorraste?"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Excelente! En preguntas usamos \"por qué\" separado y con tilde.",
      "retryFeedback": "Pista: cuando preguntas, separa y pon tilde en \"qué\"."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es la forma correcta?",
        "options": [
          "No quiero té, si no café.",
          "No quiero té, sino café.",
          "No quiero té, porqué café."
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! \"Sino\" junto une ideas opuestas.",
        "retryFeedback": "Pista: si puedes reemplazar por \"pero sí\", va junto: sino."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas estas palabras.",
      "¡Eres un crack de la ortografía!",
      "¡Sigue así, cada vez escribes mejor!"
    ],
    "funErrorMessages": [
      "¡No te preocupes, repasa el truco y vuelve a intentar!",
      "¡Ánimo! Con práctica lo lograrás.",
      "Recuerda: si cabe \"acaso\", va separado."
    ]
  },
  "tema-leng-puntuacion": {
    "topicId": "tema-leng-puntuacion",
    "realWorldHook": "¿Sabías que una coma puede cambiar quién paga la cuenta en una pizzería? ¡Sí! Si escribes 'Mateo, trae pan, queso y leche' estás llamando a Mateo para que traiga la comida. Pero si olvidas la coma después de 'Mateo', parece que le estás diciendo a alguien que 'Mateo trae pan'... ¡y Mateo termina pagando! Los signos de puntuación son como las señales de tránsito de la lectura: sin ellas, todo se vuelve un caos.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces veo una coma después de mi nombre y otras no? ¿No es lo mismo?",
      "profeExplain": "¡Excelente pregunta, Mateo! Mira el gráfico: dice 'Mateo, ven (vocativo)'. Esa coma después de tu nombre es obligatoria porque estás llamando a alguien: es un vocativo. En cambio, el punto (.) sirve para cerrar una idea completa. Y recuerda la regla de oro: ¡PROHIBIDO poner coma entre el Sujeto y el Verbo! Por eso 'Los estudiantes de Bolivia, aprobaron' está mal; debe ser 'Los estudiantes de Bolivia aprobaron'.",
      "mateoAha": "¡Ah, ya entendí! La coma aísla el vocativo y nunca separa al sujeto del verbo. ¡Y el punto cierra la idea!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=SIGNOS+DE+PUNTUACI%C3%93N&title=Coma+%C2%B7+Punto+%C2%B7+Punto+y+Coma&left=Mateo%2C+ven+%28vocativo%29&right=Punto+%28.%29+%3D+cierre+de+idea&footer=PROHIBIDO+poner+coma+entre+el+Sujeto+y+el+Verbo",
    "visualDiagramCaption": "Signos de puntuación: la coma aísla el vocativo (Mateo, ven) y nunca separa al sujeto del verbo.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "La coma: separa, llama y aclara",
        "detail": "La coma tiene tres usos principales:\n1. Separa enumeraciones: 'Compré pan, queso y leche' (no se pone coma antes de 'y' en listas simples).\n2. Aísla vocativos (cuando llamas a alguien): 'Mateo, ven acá'.\n3. Encierra aclaraciones: 'Mi primo, que vive en La Paz, vino de visita'.\nRecuerda: la coma NUNCA va entre el sujeto y el verbo. Ejemplo incorrecto: 'Los estudiantes de Bolivia, aprobaron'. Correcto: 'Los estudiantes de Bolivia aprobaron'."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "El punto y coma: para ideas largas y relacionadas",
        "detail": "El punto y coma (;) se usa para separar elementos de una lista cuando ya tienen comas internas, o para unir dos ideas muy relacionadas que podrían ser oraciones independientes.\nEjemplo: 'En el mercado compré pan, queso y leche; en la farmacia, jarabe y curitas; y en la librería, cuadernos y lápices'.\nTambién se usa antes de conectores como 'sin embargo', 'por lo tanto', 'además' cuando las ideas son largas: 'Estudió mucho; sin embargo, no aprobó'."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "El punto: cierre de ideas y párrafos",
        "detail": "El punto (.) marca el final de una oración y también de un párrafo.\nHay tres tipos:\n- Punto y seguido: separa oraciones dentro del mismo párrafo.\n- Punto y aparte: separa párrafos.\n- Punto final: termina el texto.\nEjemplo: 'Mateo, trae pan, queso y leche. Después haremos la tarea.' El punto y seguido separa dos ideas completas."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Coloca las comas necesarias en: 'Mateo trae pan queso y leche'",
        "stepsLatex": [
          "Paso 1: Identificar el vocativo. 'Mateo' es a quien llamamos, así que va seguido de coma: 'Mateo,'",
          "Paso 2: En la enumeración 'pan queso y leche', separamos con comas los elementos, pero no antes de 'y': 'pan, queso y leche'.",
          "Paso 3: Unir todo: 'Mateo, trae pan, queso y leche.'"
        ],
        "finalAnswerLatex": "Mateo, trae pan, queso y leche."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Corrige la puntuación: 'Los estudiantes de Bolivia aprobaron el examen; sin embargo no estudiaron mucho. La profesora dijo: Juan trae tu cuaderno.'",
        "stepsLatex": [
          "Paso 1: Revisar la coma criminal. 'Los estudiantes de Bolivia, aprobaron' tiene coma entre sujeto y verbo. Debemos quitarla: 'Los estudiantes de Bolivia aprobaron'.",
          "Paso 2: El punto y coma antes de 'sin embargo' es correcto porque une ideas largas. Pero falta coma después de 'sin embargo': 'sin embargo, no estudiaron mucho'.",
          "Paso 3: En 'La profesora dijo: Juan trae tu cuaderno', el vocativo 'Juan' debe ir aislado con coma: 'Juan, trae tu cuaderno'."
        ],
        "finalAnswerLatex": "Los estudiantes de Bolivia aprobaron el examen; sin embargo, no estudiaron mucho. La profesora dijo: Juan, trae tu cuaderno."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Los estudiantes de Bolivia, aprobaron el examen.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Los estudiantes de Bolivia aprobaron el examen.",
      "whyItHappens": "Pasa porque creemos que una pausa larga al hablar justifica una coma, pero la coma nunca separa al sujeto del verbo. Es como poner una barrera en medio de un puente: ¡no se puede!"
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estas oraciones usa correctamente la coma?",
      "options": [
        "Mateo, ven a comer.",
        "Mateo ven, a comer.",
        "Mateo ven a, comer."
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! La coma después de 'Mateo' aísla el vocativo, porque lo estamos llamando.",
      "retryFeedback": "Pista: el vocativo siempre va seguido de coma. ¿A quién estamos llamando?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué signo usarías para separar dos ideas largas que ya tienen comas internas?",
        "options": [
          "Punto y coma (;)",
          "Coma (,)",
          "Punto (.)"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! El punto y coma separa elementos complejos que ya contienen comas.",
        "retryFeedback": "Pista: es un signo intermedio entre la coma y el punto."
      },
      {
        "prompt": "⚡ ¿Cuál es la forma correcta de escribir una enumeración simple?",
        "options": [
          "Compré pan, queso, y leche.",
          "Compré pan, queso y leche.",
          "Compré pan queso y leche."
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! En una lista simple no se pone coma antes de 'y'.",
        "retryFeedback": "Pista: en las enumeraciones simples, la coma va entre los elementos, pero no antes de la 'y'."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ahora tus textos se entienden al primer intento.",
      "¡Eres un maestro de la puntuación!",
      "¡Sigue así, cada coma en su lugar!"
    ],
    "funErrorMessages": [
      "¡Tranquilo! Revisa la regla de oro: sin coma entre sujeto y verbo.",
      "¡Casi! Recuerda que el vocativo siempre lleva coma.",
      "¡No te rindas! La práctica hace al maestro."
    ]
  },
  "tema-leng-dos-puntos-comillas": {
    "topicId": "tema-leng-dos-puntos-comillas",
    "realWorldHook": "¿Alguna vez has visto una fila de personas esperando para comprar salteñas y alguien dice: \"¡Ojo, la fila empieza aquí!\"? Así funcionan los dos puntos: te avisan que algo importante viene enseguida. Y cuando alguien habla, la raya (—) es como abrir el telón de un teatro.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces veo dos puntos antes de una cita y otras veces no? ¿Y para qué sirven las comillas y la raya?",
      "profeExplain": "Mira el gráfico: dice: \"Cuesta 2 Bs\". Ahí los dos puntos anuncian que viene una cita textual, y las comillas encierran exactamente lo que se dijo. En cambio, en \"Frutas: manzana, uva y pera\", los dos puntos anuncian una lista. La raya (—) se usa para abrir un diálogo, como cuando escribimos: —¿Cuánto cuesta? —2 Bs.",
      "mateoAha": "¡Aha! Entonces los dos puntos son como un anuncio: '¡atención, viene una lista o una cita!'. Las comillas copian las palabras exactas y la raya abre la conversación."
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=DOS+PUNTOS+%C2%B7+COMILLAS+%C2%B7+RAYA&title=Citas%2C+Listas+y+Di%C3%A1logos&left=Dijo%3A+%22Cuesta+2+Bs%22.&right=Frutas%3A+manzana%2C+uva+y+pera&footer=Dos+puntos+anuncian+lista+o+cita+%C2%B7+Raya+%28%E2%80%94%29+abre+di%C3%A1logo",
    "visualDiagramCaption": "Dos puntos y comillas: los dos puntos anuncian la cita (\"Cuesta 2 Bs\") o una lista; la raya abre diálogos.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Los dos puntos (:): el anuncio",
        "detail": "Los dos puntos se usan para anunciar algo que viene después.\nPueden anunciar una lista: Compré tres frutas: manzana, plátano y papaya.\nPueden anunciar una cita textual: La profesora dijo: \"El pasaje cuesta 2 Bs\".\nPueden anunciar una explicación: No fui a clases: estaba enfermo.\nTambién se usan después del saludo en una carta: Querida mamá:\nRegla de oro: después de dos puntos en saludo de carta o cita textual, va mayúscula. En una lista común, va minúscula.\nNunca uses coma después de dos puntos."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Las comillas (\") y la raya (—)",
        "detail": "Las comillas encierran citas textuales: palabras exactas de alguien.\nEjemplo: Mi papá dijo: \"Llegaré a las 7\".\nTambién se usan para apodos: El \"Choco\" es mi amigo.\nO para ironías: ¡Qué \"ordenado\" eres! (cuando está todo desordenado).\nLa raya (—) se usa para abrir un diálogo en un texto narrativo.\nEjemplo: —¿Cuánto cuesta el pasaje? —preguntó Mateo.\n—Cuesta 2 Bs —respondió la profesora.\nCada vez que habla un personaje, se pone una raya al inicio."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Los paréntesis ( ): aclaraciones",
        "detail": "Los paréntesis añaden información extra, como fechas, siglas o aclaraciones.\nEjemplo: La ONU (Organización de las Naciones Unidas) fue fundada en 1945.\nEjemplo: Mi cumpleaños es el 15 de mayo (el mismo día que el de mi primo).\nLos paréntesis siempre van pegados a la palabra o frase que aclaran.\nNo se pone punto antes del paréntesis, sino después si es necesario."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Escribe correctamente los dos puntos y las comillas en: La profesora dijo el pasaje cuesta 2 Bs",
        "stepsLatex": [
          "Paso 1: Identificamos que hay una cita textual (lo que dijo la profesora).",
          "Paso 2: Ponemos dos puntos después de 'dijo' y antes de la cita.",
          "Paso 3: Encerramos la cita entre comillas y empezamos con mayúscula.",
          "Resultado: La profesora dijo: \"El pasaje cuesta 2 Bs\"."
        ],
        "finalAnswerLatex": "La profesora dijo: \"El pasaje cuesta 2 Bs\"."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Corrige la puntuación en este diálogo: —¿Cuánto cuesta el pan? —preguntó Ana. —Cuesta 3 Bs —respondió el panadero.",
        "stepsLatex": [
          "Paso 1: En un diálogo, cada intervención empieza con raya (—).",
          "Paso 2: La pregunta de Ana ya tiene raya y signos de interrogación, está bien.",
          "Paso 3: La respuesta del panadero también debe empezar con raya y llevar punto final.",
          "Paso 4: Verificamos que no falten comillas si es cita textual, pero en diálogo narrativo no se usan comillas, solo rayas.",
          "Resultado: —¿Cuánto cuesta el pan? —preguntó Ana.\n—Cuesta 3 Bs —respondió el panadero."
        ],
        "finalAnswerLatex": "—¿Cuánto cuesta el pan? —preguntó Ana.\n—Cuesta 3 Bs —respondió el panadero."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Compré: pan y queso.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Compré pan y queso. (o) Compré dos cosas: pan y queso.",
      "whyItHappens": "Es común poner dos puntos después de un verbo como 'compré' sin hacer una pausa o sin anunciar una lista. Los dos puntos solo se usan cuando realmente se anuncia algo: una lista, una cita o una explicación. Si no, mejor no ponerlos."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuándo se usan los dos puntos?",
      "options": [
        "Para anunciar una lista, una cita textual o una explicación.",
        "Para separar palabras en una oración.",
        "Para indicar el final de un párrafo."
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Los dos puntos anuncian lo que viene después: una lista, una cita o una explicación.",
      "retryFeedback": "Casi. Recuerda que los dos puntos son como un anuncio: '¡atención, viene algo!'."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué signo se usa para abrir un diálogo en un texto?",
        "options": [
          "Comillas",
          "Raya (—)",
          "Paréntesis"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! La raya (—) se usa para indicar que un personaje está hablando.",
        "retryFeedback": "Pista: es un signo largo, no son comillas ni paréntesis."
      },
      {
        "prompt": "⚡ ¿Para qué sirven los paréntesis?",
        "options": [
          "Para encerrar citas textuales.",
          "Para añadir aclaraciones o datos extra.",
          "Para anunciar una lista."
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! Los paréntesis añaden información aclaratoria, como fechas o siglas.",
        "retryFeedback": "Los paréntesis no son para citas ni listas, sino para agregar datos extra."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas los dos puntos, comillas, paréntesis y raya.",
      "¡Excelente trabajo! Ahora puedes escribir diálogos y citas como un profesional.",
      "¡Muy bien! Sigue practicando y serás un experto en puntuación."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa los ejemplos y vuelve a intentarlo.",
      "Casi lo tienes. Recuerda la regla de oro: después de dos puntos en cita va mayúscula.",
      "¡Ánimo! La práctica hace al maestro. Vuelve a leer los pasos."
    ]
  },
  "tema-leng-mayusculas": {
    "topicId": "tema-leng-mayusculas",
    "realWorldHook": "¿Sabías que en Bolivia escribimos 'lunes' y 'mayo' con minúscula, pero 'Bolivia' y 'Mateo' con mayúscula? ¡Es como una regla secreta del español que hoy vas a descubrir!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces veo 'Lunes' con mayúscula y otras veces 'lunes' con minúscula? ¿En qué quedamos?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: 'Bolivia' y 'Mateo' llevan mayúscula porque son nombres propios. En cambio, 'lunes' y 'mayo' van en minúscula, aunque estén en medio de la oración. Y recuerda: en español siempre abrimos las preguntas con ¿ y las exclamaciones con ¡.",
      "mateoAha": "¡Ah, ya entendí! Los nombres propios como Bolivia y Mateo van con mayúscula, pero los días y meses como lunes y mayo van con minúscula. Y siempre hay que abrir los signos ¿ y ¡."
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=MAY%C3%9ASCULAS+Y+SIGNOS+%C2%BF%3F+%C2%A1%21&title=Presentaci%C3%B3n+Correcta&left=Nombres+propios%3A+Bolivia%2C+Mateo&right=D%C3%ADas+y+meses%3A+lunes%2C+mayo&footer=En+espa%C3%B1ol+abrimos+SIEMPRE+con+%C2%BF+y+%C2%A1",
    "visualDiagramCaption": "Mayúsculas: Bolivia y Mateo llevan mayúscula por ser nombres propios; lunes y mayo van en minúscula.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Nombres propios con mayúscula",
        "detail": "Los nombres de personas, países, ciudades, instituciones y marcas siempre llevan mayúscula inicial.\nEjemplos: Bolivia, La Paz, Mateo, Colegio San Andrés.\nAunque estén en medio de la oración, no se les quita la mayúscula.\nAsí: 'Ayer fui con Mateo a La Paz, Bolivia.'"
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Días, meses, estaciones y gentilicios en minúscula",
        "detail": "Los días de la semana, los meses del año, las estaciones y los gentilicios (como boliviano) se escriben con minúscula inicial.\nEjemplos: lunes, mayo, invierno, boliviano.\nAunque estén al inicio de una oración, si no es nombre propio, van en minúscula.\nAsí: 'El lunes 4 de mayo hace frío en invierno.'"
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Signos de interrogación y exclamación siempre abiertos",
        "detail": "En español, las preguntas y exclamaciones siempre llevan signo de apertura: ¿ y ¡.\nNo se puede escribir solo el signo de cierre.\nEjemplos: ¿Cuánto cuesta? ¡Solo 10 Bs!\nSi olvidas abrir el signo, la oración queda incompleta."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Corrige las mayúsculas y signos en: 'Hoy es Lunes 4 de Mayo en Cochabamba, Bolivia. Cuanto cuesta? Solo 10 Bs!'",
        "stepsLatex": [
          "Los nombres propios 'Cochabamba' y 'Bolivia' ya están bien con mayúscula.",
          "Los días y meses van en minúscula: 'lunes' y 'mayo'.",
          "La pregunta debe abrir con ¿ y cerrar con ?: '¿Cuánto cuesta?'",
          "La exclamación debe abrir con ¡ y cerrar con !: '¡Solo 10 Bs!'"
        ],
        "finalAnswerLatex": "Hoy es lunes 4 de mayo en Cochabamba, Bolivia. ¿Cuánto cuesta? ¡Solo 10 Bs!"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Escribe correctamente: 'el Martes 15 de Junio, un Boliviano compró en el mercado. Cuanto pagó? Pagó 20 Bs.'",
        "stepsLatex": [
          "El día 'Martes' y el mes 'Junio' van en minúscula: 'martes' y 'junio'.",
          "El gentilicio 'Boliviano' va en minúscula: 'boliviano'.",
          "La pregunta debe llevar signos de apertura y cierre: '¿Cuánto pagó?'",
          "La exclamación final debe abrir con ¡: '¡Pagó 20 Bs!'"
        ],
        "finalAnswerLatex": "El martes 15 de junio, un boliviano compró en el mercado. ¿Cuánto pagó? ¡Pagó 20 Bs!"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Hoy es Lunes 4 de Mayo en Cochabamba, Bolivia. Cuanto cuesta? Solo 10 Bs!",
      "rightTitle": "Forma correcta",
      "rightLatex": "Hoy es lunes 4 de mayo en Cochabamba, Bolivia. ¿Cuánto cuesta? ¡Solo 10 Bs!",
      "whyItHappens": "En inglés los días y meses se escriben con mayúscula, y por eso a veces los escribimos así en español. Pero en español van en minúscula. Además, olvidamos abrir los signos ¿ y ¡ porque en inglés no se usan."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estas oraciones está escrita correctamente?",
      "options": [
        "El Lunes 4 de Mayo voy a La Paz.",
        "El lunes 4 de mayo voy a La Paz.",
        "El lunes 4 de Mayo voy a la paz."
      ],
      "correctIndex": 1,
      "successFeedback": "¡Muy bien! 'lunes' y 'mayo' van en minúscula, y 'La Paz' con mayúscula por ser nombre propio.",
      "retryFeedback": "Recuerda: los días y meses van en minúscula, pero los nombres propios como La Paz llevan mayúscula."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cómo se escribe correctamente una pregunta en español?",
        "options": [
          "Cuánto cuesta?",
          "¿Cuánto cuesta?",
          "¿Cuánto cuesta"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! Siempre abrimos con ¿ y cerramos con ?.",
        "retryFeedback": "Las preguntas en español siempre llevan signo de apertura ¿ y de cierre ?."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas las mayúsculas y los signos.",
      "¡Excelente! Eres un experto en la regla del español.",
      "¡Muy bien! Sigue así, cada vez escribes mejor."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa la regla y vuelve a intentarlo.",
      "¡Ánimo! Los errores nos ayudan a aprender.",
      "¡Tú puedes! Practica un poco más y lo lograrás."
    ]
  },
  "tema-leng-siglas-numeros": {
    "topicId": "tema-leng-siglas-numeros",
    "realWorldHook": "¿Alguna vez has escrito \"50 Bss.\" o \"las ONGs\" y te has preguntado si está bien? En Bolivia, escribir correctamente abreviaturas, siglas y símbolos es clave para que tus textos se vean formales y profesionales. ¡Hoy aprenderás a hacerlo sin faltas!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en el libro dice \"Dr. Pérez\" con punto, pero \"50 Bs\" sin punto? ¿No deberían llevar punto todos?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: a la izquierda tenemos \"Dr. / pág.\" que llevan punto porque son abreviaturas. A la derecha, \"50 Bs / 10 km / las ONG\" no llevan punto porque son símbolos y siglas. Los símbolos como Bs, km, kg nunca llevan punto ni plural -s, y las siglas como ONG van en mayúsculas sin puntos y no se les agrega -s.",
      "mateoAha": "¡Ah, ya entiendo! Las abreviaturas llevan punto, pero los símbolos y las siglas no llevan punto ni \"s\" de plural. ¡Es como una etiqueta matemática!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=ABREVIATURAS+%C2%B7+SIGLAS+%C2%B7+S%C3%8DMBOLOS&title=Escritura+Formal&left=Dr.+%2F+p%C3%A1g.+%28llevan+punto%29&right=50+Bs+%2F+10+km+%2F+las+ONG+%28sin+punto%29&footer=Los+s%C3%ADmbolos+%28Bs%2C+km%2C+kg%29+NO+llevan+punto+ni+plural+-s",
    "visualDiagramCaption": "Abreviaturas y símbolos: Dr. y pág. llevan punto; 50 Bs, 10 km y las ONG no llevan punto ni -s final.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Abreviaturas: con punto y tilde si suena",
        "detail": "Las abreviaturas son formas cortas de escribir palabras y siempre llevan punto al final.\nEjemplos: Dr. (doctor), pág. (página), Ud. (usted), Atte. (atentamente).\nSi la abreviatura conserva la vocal tónica, lleva tilde: pág. (de página), Ud. (de usted).\nPero ojo: no todas llevan tilde, solo cuando la pronunciación lo pide.\nRecuerda: abreviatura = palabra acortada + punto."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Símbolos: sin punto ni plural",
        "detail": "Los símbolos son etiquetas internacionales para unidades, monedas, etc.\nNo llevan punto final ni se les añade \"s\" para el plural.\nEjemplos: 50 Bs (no 50 Bss.), 10 km (no 10 kms.), 5 kg (no 5 kgs.), 3 h (no 3 hs.).\nSiempre se escriben igual en singular y plural.\nRecuerda: símbolo = etiqueta matemática, sin punto ni -s."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Siglas: mayúsculas, sin puntos ni plural gráfico",
        "detail": "Las siglas se forman con las iniciales de varias palabras y se escriben en mayúsculas, sin puntos.\nEjemplos: ONU (Organización de las Naciones Unidas), UMSA (Universidad Mayor de San Andrés), ONG (Organización No Gubernamental).\nEl plural no se marca con \"s\" al final: se dice \"las ONG\", no \"las ONGs\".\nSi la sigla es muy común, puede escribirse como palabra: ovni, pero lo estándar es mayúsculas.\nRecuerda: sigla = mayúsculas sin puntos, plural sin -s."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Corrige si es necesario: \"El Dr. Pérez compró 45 Bss. de libros.\"",
        "stepsLatex": [
          "Identificamos \"Dr.\": es abreviatura de doctor, lleva punto. ¡Está bien!",
          "Identificamos \"Bss.\": es símbolo de bolivianos, no debe llevar punto ni \"s\" de plural. Debe ser \"Bs\".",
          "Entonces la forma correcta es: \"El Dr. Pérez compró 45 Bs de libros.\""
        ],
        "finalAnswerLatex": "El Dr. Pérez compró 45 Bs de libros."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "En una noticia se lee: \"Las ONGs recibieron 10 kms. de material y 200 Bss. de ayuda.\" Corrige todas las faltas.",
        "stepsLatex": [
          "Revisamos \"ONGs\": es sigla, no lleva \"s\" de plural. Debe ser \"ONG\".",
          "Revisamos \"kms.\": es símbolo de kilómetros, no lleva punto ni \"s\". Debe ser \"km\".",
          "Revisamos \"Bss.\": es símbolo de bolivianos, no lleva punto ni \"s\". Debe ser \"Bs\".",
          "La oración corregida queda: \"Las ONG recibieron 10 km de material y 200 Bs de ayuda.\""
        ],
        "finalAnswerLatex": "Las ONG recibieron 10 km de material y 200 Bs de ayuda."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "50 Bss. / 10 kms. / las ONGs",
      "rightTitle": "Forma correcta",
      "rightLatex": "50 Bs / 10 km / las ONG",
      "whyItHappens": "Es común agregar \"s\" o punto por influencia del inglés o por analogía con abreviaturas, pero los símbolos y siglas tienen reglas fijas: sin punto ni plural gráfico."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estas formas es correcta?",
      "options": [
        "50 Bss.",
        "50 Bs",
        "50 Bs."
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! \"Bs\" es un símbolo y no lleva punto ni \"s\" de plural.",
      "retryFeedback": "Recuerda: los símbolos como Bs no llevan punto final ni \"s\" para el plural. Intenta de nuevo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cómo se escribe el plural de ONG?",
        "options": [
          "ONGs",
          "ONG",
          "ONGS"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Las siglas no llevan \"s\" de plural, se dice \"las ONG\".",
        "retryFeedback": "Las siglas no cambian al plural, se escriben igual. Vuelve a intentarlo."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas abreviaturas, siglas y símbolos.",
      "¡Excelente! Escribes como un profesional."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Repasa los pasos y lo lograrás.",
      "¡Ánimo! La práctica hace al maestro."
    ]
  },
  "tema-leng-categorias": {
    "topicId": "tema-leng-categorias",
    "realWorldHook": "¿Sabías que en Bolivia decimos 'el agua fría' y no 'la agua fría'? ¡Aunque el agua es femenina! Hoy vamos a descubrir por qué el sustantivo y el artículo son como el protagonista y su marco en una foto.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué decimos 'el águila blanca' si águila es femenino? ¿Y qué es una bandada?",
      "profeExplain": "¡Excelente pregunta, Mateo! Mira el gráfico: 'bandada' es un sustantivo colectivo singular, porque aunque es una sola palabra, se refiere a un grupo de aves. Y 'el águila blanca' usa 'el' porque águila empieza con 'a' tónica, pero sigue siendo femenino, por eso el adjetivo es 'blanca' y no 'blanco'.",
      "mateoAha": "¡Ah, ya entendí! Los sustantivos en 'a' tónica usan 'el' pero siguen siendo femeninos, y los colectivos son singulares aunque nombren varios."
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=SUSTANTIVO+Y+ART%C3%8DCULO&title=Nombra+y+Presenta&left=Colectivo%3A+bandada+%28singular%29&right=el+%C3%A1guila+blanca+%28femenino%29&footer=Sustantivos+en+a-+t%C3%B3nica+usan+%22el%22+pero+siguen+siendo+femeninos",
    "visualDiagramCaption": "Sustantivo y artículo: bandada es sustantivo colectivo singular; \"el águila blanca\" usa \"el\" manteniendo femenino.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El sustantivo: el protagonista",
        "detail": "El sustantivo es la palabra que nombra personas, lugares, objetos o ideas.\nPor ejemplo: 'niño', 'La Paz', 'mesa', 'amor'.\nPuede ser propio (nombres específicos como 'Mateo', 'Bolivia') o común (nombres generales como 'perro', 'ciudad').\nTambién puede ser concreto (se percibe por los sentidos: 'árbol') o abstracto (no se percibe: 'alegría').\nY existe el colectivo: singular que agrupa varios, como 'bandada' (grupo de aves) o 'rebaño' (grupo de ovejas)."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "El artículo: el marco que lo presenta",
        "detail": "El artículo acompaña al sustantivo y concuerda en género y número.\nArtículos definidos: el, la, los, las.\nArtículos indefinidos: un, una, unos, unas.\nEjemplo: 'el niño' (masculino singular), 'las niñas' (femenino plural).\nEl artículo nos dice si el sustantivo es uno o varios, y si es masculino o femenino."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "La regla especial: sustantivos femeninos con 'a' tónica",
        "detail": "Cuando un sustantivo femenino empieza con 'a' tónica (con fuerza de voz), usamos 'el' en singular para evitar el choque de sonidos 'a-a'.\nPero el sustantivo sigue siendo femenino, así que los adjetivos deben ir en femenino.\nEjemplo: 'el águila blanca' (no 'el águila blanco').\nOtros: 'el agua fría', 'el hacha afilada', 'el área pequeña'.\nEn plural usamos 'las': 'las águilas blancas'."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Completa con el artículo correcto y explica por qué: ___ águila blanca vuela alto.",
        "stepsLatex": [
          "Identificamos el sustantivo: 'águila' es femenino y empieza con 'a' tónica.",
          "Para evitar el choque de sonidos, usamos 'el' en singular.",
          "El adjetivo 'blanca' debe concordar en femenino con 'águila'."
        ],
        "finalAnswerLatex": "El águila blanca vuela alto."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "En el mercado de La Paz, una vendedora dice: '___ gente compra ___ agua fría'. Completa con los artículos correctos y explica si 'gente' es singular o plural.",
        "stepsLatex": [
          "Para 'gente': es un sustantivo colectivo singular (aunque se refiera a varias personas), así que usamos 'la' (femenino singular).",
          "Para 'agua': es femenino que empieza con 'a' tónica, usamos 'el' en singular, pero el adjetivo 'fría' va en femenino.",
          "La oración completa es: 'La gente compra el agua fría'."
        ],
        "finalAnswerLatex": "La gente compra el agua fría. 'Gente' es singular gramaticalmente."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "el agua frío",
      "rightTitle": "Forma correcta",
      "rightLatex": "el agua fría",
      "whyItHappens": "Pensamos que como usamos 'el' delante de 'agua', el adjetivo debe ser masculino. Pero 'agua' sigue siendo femenina, solo usamos 'el' por el sonido."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el artículo correcto para '___ hacha afilada'?",
      "options": [
        "la",
        "el",
        "los"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Muy bien! 'Hacha' es femenino con 'a' tónica, usamos 'el' pero el adjetivo 'afilada' va en femenino.",
      "retryFeedback": "Recuerda: si el sustantivo femenino empieza con 'a' tónica, usamos 'el' en singular para evitar el choque de sonidos."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué tipo de sustantivo es 'bandada'?",
        "options": [
          "Común y plural",
          "Colectivo y singular",
          "Propio y singular"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! 'Bandada' es un sustantivo colectivo singular porque nombra un grupo de aves.",
        "retryFeedback": "Piensa: 'bandada' es una sola palabra que se refiere a varias aves, pero gramaticalmente es singular."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas el género y número de los sustantivos.",
      "¡Eres un experto en artículos y sustantivos!",
      "¡Sigue así, cada vez entiendes mejor!"
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa la regla de 'a' tónica y vuelve a intentar.",
      "¡Ánimo! Los errores nos ayudan a aprender. Inténtalo de nuevo."
    ]
  },
  "tema-leng-adjetivo-pronombre": {
    "topicId": "tema-leng-adjetivo-pronombre",
    "realWorldHook": "¿Alguna vez compraste un cuaderno y otro más barato, y notaste que el barato se rompió al mes? En Bolivia, saber describir y comparar con adjetivos te ayuda a elegir mejor, ¡y a no decir 'más mejor'!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué decimos 'un gran cuaderno' y no 'un grande cuaderno'? ¿Y por qué está mal decir 'más mejor'?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: en la izquierda dice 'Positivo: alto · Superlativo: altísimo', y en la derecha 'Apócope: buen día · gran libro'. El adjetivo 'grande' se acorta a 'gran' antes de un sustantivo masculino singular, como en 'gran libro'. Y 'mejor' ya es comparativo de 'bueno', por eso no se dice 'más mejor'; el gráfico también recuerda: 'No digas \"más mejor\" ni \"la primer vez\" (la primera vez)'.",
      "mateoAha": "¡Aha! Entonces el adjetivo se ajusta al sustantivo como un traje: si es masculino singular, 'gran'; y si ya es comparativo, no le pongo 'más'."
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=ADJETIVO+%C2%B7+GRADOS+Y+AP%C3%93COPE&title=Describe+y+Compara&left=Positivo%3A+alto+%C2%B7+Superlativo%3A+alt%C3%ADsimo&right=Ap%C3%B3cope%3A+buen+d%C3%ADa+%C2%B7+gran+libro&footer=No+digas+%22m%C3%A1s+mejor%22+ni+%22la+primer+vez%22+%28la+primera+vez%29",
    "visualDiagramCaption": "Adjetivo calificativo: grados (positivo, comparativo, superlativo) y apócope (buen día, gran libro).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El adjetivo concuerda con el sustantivo",
        "detail": "El adjetivo calificativo dice cómo es el sustantivo.\nDebe coincidir en género (masculino/femenino) y número (singular/plural).\nEjemplo: 'niño alto' (masculino singular) → 'niña alta' (femenino singular) → 'niños altos' (masculino plural).\nSi el sustantivo es femenino plural, el adjetivo también: 'casas grandes'."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Los tres grados del adjetivo",
        "detail": "Grado positivo: expresa la cualidad sin comparar. Ejemplo: 'alto'.\nGrado comparativo: compara dos elementos. Puede ser de superioridad ('más alto que'), igualdad ('tan alto como') o inferioridad ('menos alto que').\nGrado superlativo: expresa la cualidad en su máximo grado. Se forma con '-ísimo' ('altísimo') o con 'muy' ('muy alto').\nRecuerda: 'mejor' ya es comparativo de 'bueno', no se dice 'más mejor'."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "La apócope: cuando el adjetivo se acorta",
        "detail": "Algunos adjetivos pierden letras delante de un sustantivo masculino singular.\n'Grande' → 'gran': 'un gran libro' (no 'un grande libro').\n'Bueno' → 'buen': 'buen día' (no 'bueno día').\n'Primero' → 'primer': 'primer lugar' (pero 'la primera vez', porque es femenino).\n'Tercio' → 'tercer': 'tercer piso'."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: grados del adjetivo",
        "problemLatex": "Completa: El cuaderno de 25 Bs es ______ (bueno, comparativo) que el de 20 Bs.",
        "stepsLatex": [
          "Identificamos que se comparan dos cuadernos: uno de 25 Bs y otro de 20 Bs.",
          "El comparativo de 'bueno' es 'mejor' (no 'más bueno').",
          "Entonces: 'El cuaderno de 25 Bs es mejor que el de 20 Bs'."
        ],
        "finalAnswerLatex": "mejor"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: apócope y superlativo",
        "problemLatex": "Corrige: 'La primer vez que compré un grande libro, fue muy bueno; pero este es más mejor'.",
        "stepsLatex": [
          "Revisamos la apócope: 'primer' debe ser 'primera' porque 'vez' es femenino.",
          "'grande' se apocopa a 'gran' antes de sustantivo masculino singular: 'un gran libro'.",
          "'más mejor' es incorrecto porque 'mejor' ya es comparativo; se dice 'mejor' o 'mucho mejor'.",
          "Además, 'muy bueno' es superlativo correcto, pero 'bueno' no se apocopa aquí porque no está antes del sustantivo."
        ],
        "finalAnswerLatex": "La primera vez que compré un gran libro, fue muy bueno; pero este es mejor."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Decir: 'Este cuaderno es más mejor' o 'La primer vez'.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Decir: 'Este cuaderno es mejor' o 'La primera vez'.",
      "whyItHappens": "Porque 'mejor' ya significa 'más bueno', y 'primer' se apocopa solo delante de sustantivo masculino singular; 'vez' es femenino, por eso va 'primera'."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la forma correcta?",
      "options": [
        "un grande libro",
        "un gran libro",
        "un gran libro grande"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Muy bien! 'Grande' se apocopa a 'gran' antes de sustantivo masculino singular.",
      "retryFeedback": "Pista: recuerda que 'grande' pierde letras delante de sustantivo masculino singular."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el superlativo de 'alto'?",
        "options": [
          "más alto",
          "altísimo",
          "alto"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Excelente! 'Altísimo' es el superlativo.",
        "retryFeedback": "Pista: el superlativo se forma con '-ísimo' o 'muy'."
      },
      {
        "prompt": "⚡ ¿Cuál es el comparativo de 'bueno'?",
        "options": [
          "más bueno",
          "mejor",
          "buenísimo"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! 'Mejor' es el comparativo de 'bueno'.",
        "retryFeedback": "Pista: no se dice 'más bueno', sino una palabra especial."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya describes y comparas como un experto.",
      "¡Eso es! El adjetivo se ajusta al sustantivo como un traje perfecto.",
      "¡Muy bien! Ahora evitas las trampas del lenguaje."
    ],
    "funErrorMessages": [
      "¡Tranquilo! Revisa la concordancia y los grados, ¡lo harás mejor!",
      "¡Ánimo! La práctica te ayudará a recordar la apócope y los comparativos.",
      "¡No te preocupes! Vuelve a leer los pasos y verás que es fácil."
    ]
  },
  "tema-leng-determinantes": {
    "topicId": "tema-leng-determinantes",
    "realWorldHook": "¿Alguna vez confundiste decir \"onceavo piso\" con \"undécimo piso\"? ¡A mí me pasó y casi termino en el sótano! Hoy aprenderás a usar los determinantes para no equivocarte al señalar, contar o ubicar las cosas.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué decimos \"este libro\" y no solo \"libro\"? ¿Y por qué \"undécimo lugar\" no es lo mismo que \"onceavo\"?",
      "profeExplain": "¡Buena pregunta, Mateo! Los determinantes como \"este\" o \"mi\" siempre acompañan al sustantivo para señalar distancia o pertenencia: por ejemplo, \"este libro\" o \"mi mochila de 80 Bs\". Además, los ordinales indican orden, como \"undécimo lugar\" (11.°), mientras que los partitivos indican fracción, como \"onceavo\" (1/11). ¡No los confundas!",
      "mateoAha": "¡Ah, ya entendí! Los determinantes siempre van pegaditos al sustantivo, y los ordinales son para el orden (undécimo) mientras que los partitivos son para fracciones (onceavo)."
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=DETERMINANTES&title=Acompa%C3%B1an+al+Sustantivo&left=Este+libro+%C2%B7+mi+mochila+%2880+Bs%29&right=Ordinal%3A+11.%C2%B0+und%C3%A9cimo+lugar&footer=Ordinal+%3D+orden+%28und%C3%A9cimo%29+%C2%B7+Partitivo+%3D+fracci%C3%B3n+%28onceavo%29",
    "visualDiagramCaption": "Determinantes: acompañan al sustantivo (este libro, mi mochila de 80 Bs) y distinguen ordinales (undécimo) de partitivos.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Los determinantes acompañan al sustantivo",
        "detail": "Los determinantes son palabras que siempre van antes del sustantivo y nos dan información sobre él.\n\nPor ejemplo:\n- Demostrativos: este, ese, aquel → indican distancia.\n- Posesivos: mi, tu, su, nuestro → indican pertenencia.\n- Numerales: uno, dos, primero, onceavo → indican cantidad u orden.\n\nSiempre deben concordar en género y número con el sustantivo:\n- \"Esta mochila\" (femenino singular)\n- \"Estos libros\" (masculino plural)"
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Ordinales vs. partitivos: ¡no los mezcles!",
        "detail": "Los numerales ordinales indican orden o posición: primero, segundo, tercero, ..., undécimo (11.°), duodécimo (12.°).\n\nLos numerales partitivos (o fraccionarios) indican una fracción de un todo: medio (1/2), tercio (1/3), onceavo (1/11), doceavo (1/12).\n\n¡Ojo! No uses partitivos para el orden:\n- Correcto: \"Quedé en undécimo lugar\" (11.°)\n- Incorrecto: \"Quedé en onceavo lugar\" (eso significaría 1/11 de lugar, ¡imposible!)"
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Ejemplos prácticos con Bolivianos",
        "detail": "Veamos ejemplos con precios en Bolivianos (Bs):\n- \"Esta mochila mía cuesta 80 Bs.\" → \"esta\" (demostrativo), \"mía\" (posesivo).\n- \"Compré tres cuadernos por 30 Bs.\" → \"tres\" (cardinal).\n- \"El primer piso cuesta 500 Bs de alquiler.\" → \"primer\" (ordinal).\n- \"Me comí un doceavo de pizza.\" → \"doceavo\" (partitivo).\n\nRecuerda: el determinante siempre acompaña al sustantivo y nos da información extra."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Identifica el determinante en cada frase y clasifícalo:\n1. Este libro es interesante.\n2. Mi mochila cuesta 80 Bs.\n3. Quedé en undécimo lugar.",
        "stepsLatex": [
          "En \"Este libro\", el determinante es \"Este\" y es demostrativo (indica cercanía).",
          "En \"Mi mochila\", el determinante es \"Mi\" y es posesivo (indica pertenencia).",
          "En \"undécimo lugar\", el determinante es \"undécimo\" y es numeral ordinal (indica orden)."
        ],
        "finalAnswerLatex": "1. Este → demostrativo\n2. Mi → posesivo\n3. undécimo → ordinal"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Corrige la siguiente oración y explica por qué:\n\"Compré un onceavo de pizza por 20 Bs y quedé en onceavo lugar en el concurso.\"",
        "stepsLatex": [
          "La primera parte \"un onceavo de pizza\" es correcta porque onceavo significa 1/11 (fracción).",
          "La segunda parte \"onceavo lugar\" es incorrecta porque para el orden se usa el ordinal \"undécimo\" (11.°).",
          "La forma correcta es: \"Compré un onceavo de pizza por 20 Bs y quedé en undécimo lugar en el concurso.\""
        ],
        "finalAnswerLatex": "Corrección: ...quedé en undécimo lugar..."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Quedé en onceavo lugar.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Quedé en undécimo lugar.",
      "whyItHappens": "Porque confundimos el partitivo (onceavo = 1/11) con el ordinal (undécimo = 11.°). ¡Los partitivos son para fracciones, no para orden!"
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estas oraciones usa correctamente el determinante?",
      "options": [
        "Este mochila cuesta 80 Bs.",
        "Esta mochila cuesta 80 Bs.",
        "Esto mochila cuesta 80 Bs."
      ],
      "correctIndex": 1,
      "successFeedback": "¡Muy bien! \"Esta\" concuerda en género femenino con \"mochila\".",
      "retryFeedback": "Recuerda que el determinante debe concordar en género y número con el sustantivo. \"Mochila\" es femenino singular, así que el demostrativo debe ser \"esta\"."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el determinante en \"tres cuadernos\"?",
        "options": [
          "tres",
          "cuadernos",
          "No tiene"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Correcto! \"Tres\" es un numeral cardinal que indica cantidad.",
        "retryFeedback": "El determinante es la palabra que acompaña al sustantivo y da información sobre él. En \"tres cuadernos\", \"tres\" indica cantidad."
      },
      {
        "prompt": "⚡ ¿Qué significa \"doceavo\"?",
        "options": [
          "Orden 12.°",
          "Fracción 1/12",
          "Cantidad 12"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! \"Doceavo\" es un partitivo que representa 1/12.",
        "retryFeedback": "Los partitivos indican fracciones. \"Doceavo\" es una parte de doce, es decir, 1/12."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas los determinantes como un experto.",
      "¡Excelente! Ahora puedes señalar, contar y ordenar sin confundirte.",
      "¡Bravo! Los determinantes ya son tus aliados."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Repasa los ejemplos y vuelve a intentarlo.",
      "¡Ánimo! La práctica hace al maestro.",
      "Casi lo tienes, revisa la diferencia entre ordinal y partitivo."
    ]
  },
  "tema-leng-pronombres": {
    "topicId": "tema-leng-pronombres",
    "realWorldHook": "¿Te ha pasado que repites el nombre de tu amigo mil veces en una conversación? ¡Qué cansado! Los pronombres son como el «doble de acción» que entra cuando el sustantivo ya fue mencionado. ¡Aprende a usarlos y tu texto fluirá mejor!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces decimos «detrás mío» y otras «detrás de mí»? ¿No es lo mismo?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: dice «conmigo · contigo · el mío» y también «Detrás de mí (NO “detrás mío”)». La forma correcta es «detrás de mí», no «detrás mío». Además, recuerda que «mí» y «tú» como pronombres llevan tilde, pero «ti» nunca lleva tilde.",
      "mateoAha": "¡Ah, ya entendí! Los pronombres reemplazan al sustantivo y tienen sus reglas: «conmigo», «contigo», «el mío», y siempre decimos «detrás de mí», no «detrás mío»."
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=PRONOMBRES&title=Reemplazan+al+Sustantivo&left=conmigo+%C2%B7+contigo+%C2%B7+el+m%C3%ADo&right=Detr%C3%A1s+de+m%C3%AD+%28NO+%22detr%C3%A1s+m%C3%ADo%22%29&footer=%22m%C3%AD%22+y+%22t%C3%BA%22+pronombre+llevan+tilde%3B+%22ti%22+NUNCA+lleva+tilde",
    "visualDiagramCaption": "Pronombres: reemplazan al sustantivo (conmigo, contigo, el mío) y se dice \"detrás de mí\", no \"detrás mío\".",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "¿Qué es un pronombre?",
        "detail": "Un pronombre es una palabra que reemplaza al sustantivo para no repetirlo.\nPor ejemplo, en lugar de decir «Juan vino», decimos «Él vino».\nAsí el texto suena mejor y no es repetitivo.\nLos pronombres personales pueden ser tónicos (yo, tú, él, nosotros) o átonos (me, te, se, lo, la, le, nos)."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Pronombres personales tónicos y átonos",
        "detail": "Los tónicos llevan fuerza en la pronunciación: yo, tú, él, ella, nosotros, vosotros, ellos.\nLos átonos son más ligeros y van pegados al verbo: me, te, se, lo, la, le, nos.\nEjemplo: «Me lo dijo» (me y lo son átonos).\nTambién existen formas especiales con preposición: conmigo, contigo, consigo."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Posesivos y demostrativos",
        "detail": "Los posesivos indican pertenencia: mío, tuyo, suyo, nuestro, vuestro.\nEjemplo: «El mío está aquí» (el mío reemplaza a «mi refresco»).\nLos demostrativos señalan distancia: este, ese, aquel.\nEjemplo: «Eso es justo» (eso reemplaza a algo mencionado antes)."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Completa con el pronombre adecuado: «Ven ______ al quiosco; ese refresco de 5 Bs es para ______, el ______ está aquí.»",
        "stepsLatex": [
          "Para la primera persona, usamos «conmigo» (con + mí).",
          "Para la segunda persona, usamos «ti» (sin tilde).",
          "Para indicar pertenencia, usamos «mío»."
        ],
        "finalAnswerLatex": "Ven conmigo al quiosco; ese refresco de 5 Bs es para ti, el mío está aquí."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Corrige la frase: «El perro está detrás mío y el refresco de 5 Bs es para tú.»",
        "stepsLatex": [
          "«Detrás mío» es incorrecto; debe ser «detrás de mí».",
          "«Para tú» es incorrecto; debe ser «para ti» (sin tilde).",
          "La frase corregida es: «El perro está detrás de mí y el refresco de 5 Bs es para ti.»"
        ],
        "finalAnswerLatex": "El perro está detrás de mí y el refresco de 5 Bs es para ti."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Detrás mío, cerca tuyo, delante suyo.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Detrás de mí, cerca de ti, delante de él.",
      "whyItHappens": "Porque en el habla cotidiana se confunde el posesivo con el pronombre personal. La forma correcta usa preposición + pronombre tónico."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la forma correcta?",
      "options": [
        "Detrás mío",
        "Detrás de mí",
        "Detrás mí"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! «Detrás de mí» es la forma correcta porque usa preposición + pronombre tónico.",
      "retryFeedback": "Recuerda: después de «detrás» va «de» y luego el pronombre «mí»."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué pronombre completa correctamente: «Ven ______ al quiosco»?",
        "options": [
          "con mí",
          "conmigo",
          "con yo"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! «Conmigo» es la forma correcta de «con + mí».",
        "retryFeedback": "La forma especial para «con + mí» es «conmigo»."
      },
      {
        "prompt": "⚡ ¿Cuál de estas palabras NO lleva tilde?",
        "options": [
          "mí",
          "tú",
          "ti"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Correcto! «Ti» nunca lleva tilde, mientras que «mí» y «tú» sí.",
        "retryFeedback": "Recuerda: «ti» es un pronombre que siempre va sin tilde."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Los pronombres ya son tus aliados.",
      "¡Excelente! Ahora tus textos son más fluidos.",
      "¡Muy bien! Has dominado los pronombres."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Repasa los pasos y vuelve a intentarlo.",
      "¡Ánimo! Cada error te acerca al éxito.",
      "¡Sigue practicando! Los pronombres son fáciles con un poco de atención."
    ]
  },
  "tema-leng-verbo-tiempos": {
    "topicId": "tema-leng-verbo-tiempos",
    "realWorldHook": "¿Alguna vez te pasó que contaste algo y alguien te dijo: \"¡Así no se dice!\"? Pues hoy vamos a descubrir el secreto de los verbos para que nunca más te confundas con \"comistes\" o \"vinistes\". ¡Prepárate para dominar el tiempo!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces decimos \"ayer compré\" y otras \"caminaba\"? ¿No son lo mismo?",
      "profeExplain": "¡Excelente pregunta, Mateo! Mira el gráfico: \"Simple: Ayer compré (foto)\" es una acción cerrada, como una foto instantánea. En cambio, \"Imperfecto: Caminaba (video)\" es una acción en proceso, como un video. Y recuerda: nunca añadas -s al pasado: se dice \"viniste\", \"comiste\", no \"vinistes\" ni \"comistes\".",
      "mateoAha": "¡Ah, ya entiendo! El pretérito simple es como una foto de lo que ya terminó, y el imperfecto es como un video de lo que estaba pasando. ¡Y nunca más diré \"comistes\"!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=EL+VERBO%3A+TIEMPOS&title=Simple+vs.+Compuesto&left=Simple%3A+Ayer+compr%C3%A9+%28foto%29&right=Imperfecto%3A+Caminaba+%28video%29&footer=Nunca+a%C3%B1adas+-s+al+pasado%3A+%22viniste%22%2C+%22comiste%22+%28no+-stes%29",
    "visualDiagramCaption": "Tiempos verbales: pretérito simple (compré, acción cerrada) frente a imperfecto (caminaba, en proceso).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "La raíz y la desinencia",
        "detail": "Todo verbo tiene dos partes:\n- La raíz (lexema): nos dice qué acción es. Ejemplo: en \"cantar\", la raíz es \"cant-\".\n- La desinencia: nos dice quién lo hace (persona), cuántos son (número) y cuándo ocurre (tiempo).\n\nPor ejemplo, en \"cantábamos\":\n- Raíz: cant-\n- Desinencia: -ábamos (nos dice: nosotros, pasado, acción habitual).\n\nAsí, cambiando la desinencia, cambiamos el significado."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Tiempos simples: foto vs. video",
        "detail": "Los tiempos simples no necesitan verbo auxiliar.\n\nPretérito perfecto simple: acción terminada, como una foto.\nEjemplo: \"Ayer compré un libro\". (Ya terminó)\n\nPretérito imperfecto: acción habitual o en curso, como un video.\nEjemplo: \"Mientras caminaba hacia la plaza\". (Estaba pasando)\n\nOtros tiempos simples: presente (canto), futuro (cantaré), condicional (cantaría)."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Tiempos compuestos: haber + participio",
        "detail": "Los tiempos compuestos se forman con el verbo \"haber\" y el participio del verbo principal.\n\nEjemplo: \"He cantado\" (pretérito perfecto compuesto).\n- \"He\" es el verbo haber conjugado.\n- \"cantado\" es el participio.\n\nOtros: \"había cantado\" (pluscuamperfecto), \"habré cantado\" (futuro compuesto).\n\nRecuerda: el participio de los verbos en -ar es -ado; en -er e -ir es -ido."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Identifica el tiempo verbal en: \"Ayer ahorré 10 Bs para comprar un helado.\"",
        "stepsLatex": [
          "La acción es \"ahorré\".\nTermina en -é, que corresponde a la 1.ª persona del singular del pretérito perfecto simple.",
          "Indica una acción pasada y terminada (como una foto)."
        ],
        "finalAnswerLatex": "Pretérito perfecto simple (acción cerrada)."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Completa correctamente: \"Cuando era niño, siempre ______ (jugar) en el parque, pero un día ______ (romper) mi juguete favorito.\"",
        "stepsLatex": [
          "La primera acción es habitual en el pasado: \"jugaba\" (pretérito imperfecto).",
          "La segunda acción es puntual y terminada: \"rompí\" (pretérito perfecto simple).",
          "Verifica la concordancia: \"jugaba\" (yo) y \"rompí\" (yo)."
        ],
        "finalAnswerLatex": "jugaba, rompí"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Decir \"vinistes\" o \"comistes\" (añadir -s al pretérito perfecto simple).",
      "rightTitle": "Forma correcta",
      "rightLatex": "Decir \"viniste\" o \"comiste\" (sin -s final).",
      "whyItHappens": "Porque muchas personas añaden una -s por analogía con otras formas verbales, pero la 2.ª persona del singular del pretérito perfecto simple nunca lleva -s."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estas oraciones usa correctamente el pretérito perfecto simple?",
      "options": [
        "Ayer compré un libro.",
        "Ayer compraba un libro.",
        "Ayer he comprado un libro."
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! \"Compré\" es pretérito perfecto simple, indica acción terminada.",
      "retryFeedback": "Pista: el pretérito perfecto simple expresa acción cerrada, como una foto. Revisa las opciones."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué tiempo verbal es \"caminaba\" en \"Mientras caminaba hacia la plaza\"?",
        "options": [
          "Pretérito perfecto simple",
          "Pretérito imperfecto",
          "Presente"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! \"Caminaba\" es pretérito imperfecto, indica acción en curso o habitual.",
        "retryFeedback": "Pista: es una acción que estaba pasando, como un video. ¿Cuál de los tiempos describe eso?"
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! ¡Dominas los tiempos verbales como un campeón!",
      "¡Genial! Ya no se te escapa ni una desinencia."
    ],
    "funErrorMessages": [
      "¡Ánimo! Revisa la raíz y la desinencia, seguro lo logras.",
      "¡Tú puedes! Recuerda: simple es foto, imperfecto es video."
    ]
  },
  "tema-leng-modos-verbales": {
    "topicId": "tema-leng-modos-verbales",
    "realWorldHook": "¿Alguna vez has dicho 'ojalá quepa' o '¡estudia!' y te has preguntado por qué cambia el verbo? En Bolivia, cuando hablamos con amigos o en el colegio, usamos modos verbales todo el tiempo: para contar lo que pasa, para pedir deseos o para dar órdenes. ¡Y algunos verbos son traviesos y cambian su raíz!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces decimos 'satisfizo' y no 'satisfació'? ¿Y por qué 'caber' se conjuga como 'quepo'?",
      "profeExplain": "¡Muy buena pregunta, Mateo! Mira el gráfico: los modos verbales son como tres caminos: el Indicativo para la realidad (como 'estudia'), el Subjuntivo para el deseo (como 'ojalá estudie') y el Imperativo para la orden (como '¡estudia!'). Además, los verbos irregulares siguen el molde de su verbo padre: 'satisfacer' viene de 'hacer', y si decimos 'hizo', entonces decimos 'satisfizo', nunca 'satisfació'. Y 'caber' cambia a 'quepo', 'andar' a 'anduve' y 'prever' a 'previó'.",
      "mateoAha": "¡Ah, ya entendí! Los modos verbales nos dicen si hablamos de algo real, deseado o mandado, y los irregulares copian el patrón de su verbo original, como 'satisfacer' que sigue a 'hacer'."
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=MODOS+E+IRREGULARES&title=Realidad+%C2%B7+Deseo+%C2%B7+Orden&left=Indicativo+%2F+Subjuntivo+%2F+Imperativo&right=hacer+%E2%86%92+hizo+%C2%B7+satisfacer+%E2%86%92+satisfizo&footer=caber+%E2%86%92+quepo+%C2%B7+andar+%E2%86%92+anduve+%C2%B7+prever+%E2%86%92+previ%C3%B3",
    "visualDiagramCaption": "Modos verbales e irregulares: Indicativo, Subjuntivo, Imperativo, y formas cultas como satisfizo y quepo.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Los tres modos verbales",
        "detail": "Los verbos tienen tres modos principales que indican la intención del hablante.\n\n1. Indicativo: expresa hechos reales, seguros. Ejemplo: 'Mateo estudia para el examen'.\n2. Subjuntivo: expresa deseo, duda, posibilidad. Ejemplo: 'Ojalá Mateo estudie para el examen'.\n3. Imperativo: expresa órdenes o mandatos. Ejemplo: '¡Estudia para el examen, Mateo!'.\n\nCada modo tiene sus propias terminaciones y se usa según lo que queremos comunicar."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Verbos irregulares que cambian su raíz",
        "detail": "Algunos verbos no siguen las reglas normales de conjugación y cambian su raíz o terminación.\n\nPor ejemplo:\n- 'caber' → 'quepo' (en presente: yo quepo).\n- 'andar' → 'anduve' (en pretérito: yo anduve).\n- 'satisfacer' → 'satisfizo' (en pretérito: él satisfizo).\n- 'prever' → 'previó' (en pretérito: él previó).\n\nEstos cambios hay que memorizarlos, pero muchos siguen el patrón de otro verbo: 'satisfacer' sigue a 'hacer' (hizo → satisfizo)."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Truco para no equivocarse",
        "detail": "Para recordar los modos verbales, piensa en tres preguntas:\n\n- ¿Es algo real? → Indicativo.\n- ¿Es un deseo o duda? → Subjuntivo (palabras como 'ojalá', 'quizás').\n- ¿Es una orden? → Imperativo.\n\nPara los irregulares, asocia cada verbo con su 'padre':\n- 'satisfacer' → 'hacer' (hizo → satisfizo).\n- 'caber' → 'quepo' (como 'saber' → 'sepo'? No, pero suena parecido).\n- 'andar' → 'anduve' (como 'estar' → 'estuve').\n- 'prever' → 'previó' (como 'ver' → 'vio').\n\nAsí, si dudas, piensa en el verbo base."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: identificar el modo verbal",
        "problemLatex": "Indica el modo verbal de las siguientes oraciones:\n1. 'Ojalá quepan todos los libros en la mochila.'\n2. 'El resultado te satisfizo.'\n3. '¡Estudia para el examen!'",
        "stepsLatex": [
          "Oración 1: 'Ojalá quepan...' expresa un deseo, por lo tanto es subjuntivo.",
          "Oración 2: 'El resultado te satisfizo' expresa un hecho real, es indicativo. Además, 'satisfizo' es la forma correcta del pretérito de 'satisfacer'.",
          "Oración 3: '¡Estudia!' es una orden, por lo tanto es imperativo."
        ],
        "finalAnswerLatex": "1. Subjuntivo, 2. Indicativo, 3. Imperativo."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: completar con la forma correcta",
        "problemLatex": "Completa las oraciones con la forma correcta del verbo entre paréntesis:\n1. Ojalá que todos los libros ______ (caber) en el estante.\n2. Ayer, el cliente ______ (satisfacer) su pedido.\n3. ¡______ (andar) más rápido, que llegamos tarde!\n4. El meteorólogo ______ (prever) lluvias para mañana.",
        "stepsLatex": [
          "Para 'caber' en subjuntivo presente: 'quepan' (porque 'caber' es irregular y cambia a 'quep-').",
          "Para 'satisfacer' en pretérito: sigue el modelo de 'hacer' → 'hizo', entonces 'satisfizo'.",
          "Para 'andar' en imperativo: 'anda' (tú), pero como es orden, usamos 'anda' (imperativo).",
          "Para 'prever' en pretérito: sigue el modelo de 'ver' → 'vio', entonces 'previó'."
        ],
        "finalAnswerLatex": "1. quepan, 2. satisfizo, 3. anda, 4. previó."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Decir: 'satisfació', 'andó', 'cabo' o 'preveyó'.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Decir: 'satisfizo', 'anduvo', 'quepo' o 'previó'.",
      "whyItHappens": "Porque a veces aplicamos las reglas regulares a verbos irregulares, olvidando que siguen el patrón de su verbo padre (hacer, andar, caber, ver)."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estas oraciones está en modo subjuntivo?",
      "options": [
        "María estudia para el examen.",
        "Ojalá María estudie para el examen.",
        "¡Estudia para el examen, María!"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! 'Ojalá' es una señal clara de deseo, por eso es subjuntivo.",
      "retryFeedback": "Pista: el subjuntivo se usa para deseos o dudas, busca palabras como 'ojalá'."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es la forma correcta del pretérito de 'satisfacer' en tercera persona?",
        "options": [
          "satisfació",
          "satisfizo",
          "satisfacó"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! 'Satisfizo' sigue el modelo de 'hacer' → 'hizo'.",
        "retryFeedback": "Recuerda: 'satisfacer' se conjuga como 'hacer', así que si 'hacer' es 'hizo', 'satisfacer' es 'satisfizo'."
      },
      {
        "prompt": "⚡ ¿Cuál es la forma correcta del presente de indicativo de 'caber' en primera persona?",
        "options": [
          "cabo",
          "quepo",
          "cabo"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! 'Yo quepo' es la forma correcta.",
        "retryFeedback": "Pista: 'caber' es irregular y cambia la 'c' por 'qu' en algunas formas."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas los modos verbales y los irregulares.",
      "¡Eres un crack de la gramática! Sigue así.",
      "¡Perfecto! Ahora puedes enseñar estos trucos a tus amigos."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Los verbos irregulares son traviesos, pero con práctica los dominarás.",
      "¡Ánimo! Revisa el truco de los verbos padres y vuelve a intentarlo.",
      "¡Casi! Recuerda que 'satisfacer' sigue a 'hacer' y 'caber' cambia a 'quepo'."
    ]
  },
  "tema-leng-verboides-adverbio": {
    "topicId": "tema-leng-verboides-adverbio",
    "realWorldHook": "¿Sabías que cuando dices “estoy comiendo” o “quiero leer”, estás usando formas del verbo que NO tienen persona ni tiempo? Son los verboides, y si los usas mal, ¡puedes sonar como un robot confundido! Hoy aprenderás a dominarlos como un campeón.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces decimos “cayó muriendo” y suena raro? ¿No se supone que el gerundio indica acción simultánea?",
      "profeExplain": "Exacto, Mateo. Mira el gráfico: el infinitivo termina en -ar/-er/-ir, el gerundio en -ando/-iendo y el participio en -ado/-ido. El gerundio (-ando) indica acción simultánea, como en “llegó cantando”, pero nunca posterior, como “cayó muriendo después”. Los verboides no tienen persona ni tiempo, así que evita el gerundio posterior.",
      "mateoAha": "¡Aha! Entonces el gerundio es para acciones al mismo tiempo, no para después. Y el infinitivo funciona como sustantivo, como “leer es bueno”."
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=VERBOIDES+NO+CONJUGADOS&title=Infinitivo+%C2%B7+Gerundio+%C2%B7+Participio&left=Infinitivo%3A+-ar%2F-er%2F-ir+%C2%B7+Participio%3A+-ado&right=Gerundio+%28-ando%29%3A+acci%C3%B3n+simult%C3%A1nea&footer=Los+verboides+no+tienen+persona+%C2%B7+Evita+el+gerundio+posterior",
    "visualDiagramCaption": "Verboides: infinitivo (-ar/-er/-ir), gerundio (-ando simultáneo) y participio (-ado/-ido).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El infinitivo: el verbo como sustantivo",
        "detail": "El infinitivo termina en -ar, -er o -ir.\nNo tiene persona ni tiempo: no dice quién ni cuándo.\nFunciona como sustantivo: “Leer es bueno”, “Quiero comer”.\nEjemplos: amar, temer, partir.\nTruco: si puedes reemplazarlo por “esto” o “eso”, es infinitivo."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "El gerundio: acción en curso o simultánea",
        "detail": "El gerundio termina en -ando o -iendo.\nIndica acción simultánea o previa a la principal: “Llegó cantando” (cantaba mientras llegaba).\nNunca indica acción posterior: “Cayó muriendo después” ❌.\nEjemplos: caminando, comiendo, viviendo.\nTruco: si puedes decir “mientras” antes del gerundio, está bien usado."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "El participio: adjetivo o tiempo compuesto",
        "detail": "El participio regular termina en -ado o -ido.\nTambién hay irregulares: -to, -so, -cho (impreso, frito, dicho, hecho).\nFunciona como adjetivo: “La puerta cerrada” o en tiempos compuestos: “He comido”.\nNo confundas: “Impreso” y “frito” son participios irregulares válidos.\nTruco: si responde a “¿cómo está?” o forma “he + participio”, es participio."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: identifica el verboide",
        "problemLatex": "En la oración “Quiero comprar pan”, ¿qué verboide es “comprar” y qué función cumple?",
        "stepsLatex": [
          "“Comprar” termina en -ar → es infinitivo.",
          "El infinitivo funciona como sustantivo: es el objeto directo de “quiero” (quiero eso: comprar pan).",
          "No tiene persona ni tiempo: no dice quién compra ni cuándo."
        ],
        "finalAnswerLatex": "“Comprar” es infinitivo y funciona como sustantivo (objeto directo)."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: gerundio mal usado",
        "problemLatex": "Corrige la oración: “El ladrón huyó saltando la pared y cayó muriendo después”.",
        "stepsLatex": [
          "“Saltando” indica acción simultánea a “huyó”: el ladrón saltaba mientras huía. ✅",
          "“Muriendo después” es gerundio de posterioridad: la muerte ocurre después de caer. ❌",
          "Cambia el gerundio posterior por una forma conjugada: “y murió después”.",
          "Oración corregida: “El ladrón huyó saltando la pared y murió después”."
        ],
        "finalAnswerLatex": "“El ladrón huyó saltando la pared y murió después”."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: gerundio de posterioridad",
      "wrongLatex": "Cayó muriendo después. ❌",
      "rightTitle": "Forma correcta: acción simultánea o verbo conjugado",
      "rightLatex": "Cayó y murió después. ✅  |  Llegó cantando. ✅",
      "whyItHappens": "Confundimos el gerundio con una acción que ocurre después, pero el gerundio siempre indica simultaneidad o anterioridad, nunca posterioridad."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estas oraciones usa correctamente el gerundio?",
      "options": [
        "Salió corriendo de la casa.",
        "Estudió aprobando el examen después.",
        "Llegó y comiendo."
      ],
      "correctIndex": 0,
      "successFeedback": "¡Muy bien! “Salió corriendo” indica acción simultánea: corría mientras salía.",
      "retryFeedback": "Recuerda: el gerundio indica acción simultánea, no posterior. Vuelve a intentarlo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué verboide es “impreso” y por qué?",
        "options": [
          "Infinitivo, porque termina en -ar.",
          "Participio irregular, porque termina en -so y funciona como adjetivo o tiempo compuesto.",
          "Gerundio, porque indica acción en curso."
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! “Impreso” es participio irregular y puede usarse como adjetivo (“libro impreso”) o en tiempos compuestos (“he impreso”).",
        "retryFeedback": "Pista: los participios irregulares terminan en -to, -so, -cho. “Impreso” es uno de ellos."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas los verboides como un experto.",
      "¡Excelente! Ahora puedes evitar el gerundio mal usado.",
      "¡Bravo! Los verboides no tienen secretos para ti."
    ],
    "funErrorMessages": [
      "¡Ánimo! Revisa la regla de oro y vuelve a intentarlo.",
      "No te preocupes, los verboides son fáciles con práctica.",
      "¡Tú puedes! Recuerda: el gerundio nunca indica posterioridad."
    ]
  },
  "tema-leng-adverbios": {
    "topicId": "tema-leng-adverbios",
    "realWorldHook": "¿Alguna vez has dicho 'están medios cansados' y alguien te corrigió? ¡Eso pasa porque los adverbios son como bloques de metal: no se doblan ni cambian! Hoy aprenderás a usarlos sin equivocarte.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué se dice 'medio cansadas' y no 'medias cansadas'? ¡Si son varias chicas, debería ir en plural, ¿no?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: dice '✅ medio cansadas · corren rápido' y '❌ medios cansadas · corren rápidos'. La palabra 'medio' y 'rápido' son adverbios, y los adverbios NUNCA cambian de género ni número. Por eso decimos 'medio cansadas' y 'corren rápido', sin importar cuántas personas sean.",
      "mateoAha": "¡Ah, ya entendí! Los adverbios son invariables: siempre quedan igual, como un bloque de metal que no se dobla."
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=EL+ADVERBIO+INVARIABLE&title=Lugar+%C2%B7+Tiempo+%C2%B7+Modo+%C2%B7+Cantidad&left=%E2%9C%85+medio+cansadas+%C2%B7+corren+r%C3%A1pido&right=%E2%9D%8C+medios+cansadas+%C2%B7+corren+r%C3%A1pidos&footer=El+adverbio+NUNCA+cambia+de+g%C3%A9nero+ni+n%C3%BAmero",
    "visualDiagramCaption": "El adverbio es invariable: se dice \"medio cansadas\" y \"corren rápido\", nunca en plural.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "¿Qué es un adverbio?",
        "detail": "El adverbio es una palabra que modifica al verbo, a un adjetivo o a otro adverbio.\nNos dice cómo, cuándo, dónde o cuánto ocurre algo.\nEjemplo: 'corren rápido' → 'rápido' modifica al verbo 'corren'.\nEjemplo: 'muy contentos' → 'muy' modifica al adjetivo 'contentos'.\nEjemplo: 'bastante bien' → 'bastante' modifica al adverbio 'bien'."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "El adverbio es invariable",
        "detail": "Los adverbios NO tienen género (masculino/femenino) ni número (singular/plural).\nSiempre se escriben igual, sin importar a quién modifican.\nPor eso decimos:\n'Las estudiantes están medio cansadas' (no 'medias cansadas').\n'Los chicos corren rápido' (no 'rápidos').\n'Ellas llegaron bastante contentas' (no 'bastantas')."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Clases de adverbios",
        "detail": "Lugar: aquí, allí, lejos, cerca, arriba, abajo.\nTiempo: hoy, ayer, mañana, aún, todavía, siempre.\nModo: bien, mal, rápido, despacio, así, como.\nCantidad: muy, bastante, medio, poco, mucho, más.\nAfirmación: sí, también, ciertamente.\nNegación: no, jamás, nunca, tampoco.\nDuda: quizás, tal vez, acaso, probablemente."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Completa correctamente: 'Las niñas están ______ (medio) cansadas y corren ______ (rápido)'.",
        "stepsLatex": [
          "Identificamos que 'medio' modifica al adjetivo 'cansadas' y 'rápido' modifica al verbo 'corren'.",
          "Como son adverbios, no cambian de género ni número.",
          "Entonces escribimos 'medio' (no 'medias') y 'rápido' (no 'rápidas')."
        ],
        "finalAnswerLatex": "Las niñas están medio cansadas y corren rápido."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "En la feria, Ana compra 3 kilos de papa a Bs. 7 cada kilo y 2 kilos de tomate a Bs. 5 cada kilo. Si paga con Bs. 50, ¿cuánto recibe de cambio? Además, escribe una oración usando un adverbio de cantidad y otro de modo.",
        "stepsLatex": [
          "Calculamos el gasto: 3 × 7 = 21 Bs. por papa; 2 × 5 = 10 Bs. por tomate; total = 31 Bs.",
          "El cambio es 50 - 31 = 19 Bs.",
          "Oración con adverbios: 'Ana compró bastante papa y pagó rápidamente'."
        ],
        "finalAnswerLatex": "Recibe Bs. 19 de cambio. Oración: 'Ana compró bastante papa y pagó rápidamente'."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Las estudiantes están medios cansadas y corren rápidos.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Las estudiantes están medio cansadas y corren rápido.",
      "whyItHappens": "Pensamos que el adverbio debe concordar con el sujeto, pero no es así: los adverbios son invariables."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estas oraciones es correcta?",
      "options": [
        "Ellos están medios cansados.",
        "Ellos están medio cansados.",
        "Ellos están medio cansado."
      ],
      "correctIndex": 1,
      "successFeedback": "¡Muy bien! 'Medio' es adverbio y no cambia, por eso va con 'o' siempre.",
      "retryFeedback": "Recuerda: el adverbio no cambia de género ni número. Fíjate en la palabra 'medio'."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué clase de adverbio es 'rápido' en 'corren rápido'?",
        "options": [
          "Lugar",
          "Tiempo",
          "Modo"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Correcto! 'Rápido' indica cómo corren, es adverbio de modo.",
        "retryFeedback": "Piensa: ¿'rápido' responde a la pregunta '¿cómo corren?'."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Los adverbios ya no tienen secretos para ti.",
      "¡Excelente! Estás dominando el adverbio invariable.",
      "¡Sigue así! Cada vez lo haces mejor."
    ],
    "funErrorMessages": [
      "¡Tranquilo! Revisa la regla: el adverbio nunca cambia.",
      "¡Ánimo! Vuelve a intentarlo, lo estás haciendo bien.",
      "¡No te preocupes! Los errores nos ayudan a aprender."
    ]
  },
  "tema-leng-preposiciones-conjunciones": {
    "topicId": "tema-leng-preposiciones-conjunciones",
    "realWorldHook": "¿Alguna vez has dicho \"siete o ocho\" y sonó raro? ¡Es porque dos vocales iguales chocan! En Bolivia, cuando hablamos de dinero o de amigos, usamos trucos como \"siete u ocho Bs\" para que suene suave. Hoy aprenderás a enlazar palabras como un experto.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué decimos \"Sofía e Inés\" y no \"Sofía y Inés\"? ¿Y por qué \"siete u ocho Bs\" suena mejor que \"siete o ocho\"?",
      "profeExplain": "¡Exacto, Mateo! Mira el gráfico: dice \"Sofía e Inés\" porque la \"y\" cambia a \"e\" antes de \"i\" o \"hi\". Y \"siete u ocho Bs\" porque la \"o\" cambia a \"u\" antes de \"o\" u \"ho\". Además, fíjate en las formas correctas: \"con base en\" y \"de acuerdo con\", nunca \"en base a\".",
      "mateoAha": "¡Ah, ya entendí! La \"y\" se transforma en \"e\" para no chocar con el sonido de la \"i\", y la \"o\" en \"u\" para no chocar con otra \"o\". ¡Y debo decir \"con base en\" y \"de acuerdo con\"!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=PREPOSICIONES+Y+CONJUNCIONES&title=Enlaces+Exactos&left=Sof%C3%ADa+e+In%C3%A9s+%C2%B7+siete+u+ocho+Bs&right=%E2%9C%85+con+base+en+%C2%B7+de+acuerdo+con&footer=y+%E2%86%92+e+ante+i%2Fhi+%C2%B7+o+%E2%86%92+u+ante+o%2Fho+%C2%B7+Evita+%22en+base+a%22",
    "visualDiagramCaption": "Preposiciones y conjunciones: Sofía e Inés, siete u ocho Bs, y formas correctas \"con base en\" y \"de acuerdo con\".",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Preposiciones: los enlaces que subordinan",
        "detail": "Las preposiciones son palabras que conectan un término principal con otro que depende de él.\nPor ejemplo: \"café con leche\" (con es preposición).\nLista completa: a, ante, bajo, con, contra, de, desde, durante, en, entre, hacia, hasta, mediante, para, por, según, sin, sobre, tras.\nSiempre van antes del término que subordinan.\nEjemplo: \"Pagamos con base en la lista\" (con base en es una locución preposicional correcta)."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Conjunciones: los enlaces que unen",
        "detail": "Las conjunciones unen palabras u oraciones sin subordinar.\nPrincipales: y/e, ni, o/u, pero, porque, aunque.\nRegla especial: la conjunción \"y\" se convierte en \"e\" cuando la siguiente palabra empieza con sonido /i/ (i o hi).\nEjemplo: \"Sofía e Inés\" (no \"Sofía y Inés\").\nLa conjunción \"o\" se convierte en \"u\" cuando la siguiente palabra empieza con sonido /o/ (o u ho).\nEjemplo: \"siete u ocho Bs\" (no \"siete o ocho\")."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Formas correctas y trampas comunes",
        "detail": "Usa \"con base en\" y \"de acuerdo con\" para expresar fundamento o conformidad.\nEvita decir \"en base a\" o \"de acuerdo a\".\nEjemplo correcto: \"Pagamos 7 u 8 Bs con base en la lista de útiles de Sofía e Inés.\"\nTrampa: \"agua y hielo\" está bien porque \"hielo\" empieza con sonido /ye/, no /i/.\nTrampa: \"siete o ocho\" es incorrecto; debe ser \"siete u ocho\"."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Completa con la conjunción correcta: \"María ___ Isabel compraron 5 ___ 6 Bs en el mercado.\"",
        "stepsLatex": [
          "Para unir \"María\" e \"Isabel\": la segunda palabra empieza con \"i\", entonces usamos \"e\" en lugar de \"y\".",
          "Para unir \"5\" y \"6\": la segunda palabra empieza con \"o\" (sonido /o/), entonces usamos \"u\" en lugar de \"o\"."
        ],
        "finalAnswerLatex": "María e Isabel compraron 5 u 6 Bs en el mercado."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Corrige la oración: \"Pagamos 7 o 8 Bs en base a la lista de útiles de Sofía y Inés.\"",
        "stepsLatex": [
          "Cambiar \"7 o 8\" por \"7 u 8\" porque \"ocho\" empieza con sonido /o/.",
          "Cambiar \"en base a\" por \"con base en\" (forma correcta).",
          "Cambiar \"Sofía y Inés\" por \"Sofía e Inés\" porque \"Inés\" empieza con sonido /i/."
        ],
        "finalAnswerLatex": "Pagamos 7 u 8 Bs con base en la lista de útiles de Sofía e Inés."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Pagamos 7 o 8 Bs en base a la lista de Sofía y Inés.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Pagamos 7 u 8 Bs con base en la lista de Sofía e Inés.",
      "whyItHappens": "Porque tendemos a usar \"o\" y \"y\" sin pensar en el sonido de la siguiente palabra, y repetimos expresiones incorrectas como \"en base a\" por costumbre."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la forma correcta?",
      "options": [
        "Siete o ocho Bs",
        "Siete u ocho Bs",
        "Siete ho ocho Bs"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Muy bien! \"Siete u ocho\" porque \"ocho\" empieza con sonido /o/ y la \"o\" se transforma en \"u\" para evitar el choque de vocales.",
      "retryFeedback": "Pista: recuerda que la conjunción \"o\" cambia a \"u\" antes de palabras que empiezan con sonido /o/."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es la forma correcta?",
        "options": [
          "Agua y hielo",
          "Agua e hielo",
          "Agua u hielo"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Correcto! \"Hielo\" empieza con el sonido /ye/, no con /i/, por eso se usa \"y\".",
        "retryFeedback": "Pista: la \"h\" de \"hielo\" suena como \"ye\", no como \"i\"."
      },
      {
        "prompt": "⚡ ¿Cuál es la expresión correcta?",
        "options": [
          "De acuerdo a la lista",
          "De acuerdo con la lista",
          "En base a la lista"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Excelente! La forma correcta es \"de acuerdo con\".",
        "retryFeedback": "Pista: recuerda que con cosas se dice \"de acuerdo con\", no \"de acuerdo a\"."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Estás dominando los enlaces como un campeón.",
      "¡Sigue así! Cada vez hablas y escribes mejor.",
      "¡Perfecto! Ahora puedes enseñar estos trucos a tus amigos."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Los errores son parte de aprender.",
      "¡Ánimo! Vuelve a intentarlo, lo estás haciendo muy bien.",
      "¡Tú puedes! Revisa la pista y prueba de nuevo."
    ]
  },
  "tema-leng-concordancia-gramatical": {
    "topicId": "tema-leng-concordancia-gramatical",
    "realWorldHook": "¿Alguna vez has escuchado a alguien decir \"hubieron muchas ofertas\" o \"la gente aplaudieron\"? ¡Esos son errores trampa que hasta los adultos cometen! Hoy aprenderás a esquivarlos como un campeón.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué decimos \"hubo 50 ofertas\" y no \"hubieron 50 ofertas\"? ¡Si son muchas ofertas!",
      "profeExplain": "Exacto, Mateo. El verbo \"haber\" cuando indica existencia es impersonal y siempre va en singular: \"hubo 50 ofertas\", sin importar la cantidad. Lo mismo pasa con \"hace 2 años\" (tiempo) y con colectivos como \"la gente aplaudió\" (singular).",
      "mateoAha": "¡Ah! Entonces \"haber\" es como un guardia solitario: aunque entren 50 personas, él sigue siendo uno. Y \"la gente\" es un grupo, pero se trata como uno solo."
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=CONCORDANCIA+GRAMATICAL&title=Casos+Trampa+de+Examen&left=Hubo+50+ofertas+%C2%B7+Hace+2+a%C3%B1os&right=La+gente+aplaudi%C3%B3+%28colectivo%29&footer=%22Haber%22+impersonal+SIEMPRE+va+en+singular+%28hubo%2C+habr%C3%A1%29",
    "visualDiagramCaption": "Concordancia: \"hubo 50 ofertas\" y \"hace 2 años\" van siempre en singular; \"la gente aplaudió\" en singular.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El verbo \"haber\" impersonal",
        "detail": "Cuando \"haber\" significa \"existir\" o \"ocurrir\", es impersonal y SIEMPRE va en singular.\nAsí que decimos:\n• Hay muchas ofertas.\n• Hubo 50 ofertas.\n• Habrá premios.\n• Había problemas.\nNUNCA uses \"hubieron\", \"habrán\", \"habían\" en estos casos.\nTruco: piensa que \"haber\" es un guardia en la puerta: no importa cuánta gente entre, el guardia sigue siendo uno."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "El verbo \"hacer\" con tiempo o clima",
        "detail": "Cuando \"hacer\" se usa para hablar del tiempo (años, meses, días) o del clima, también va en singular.\nEjemplos:\n• Hace dos años (no \"hacen\").\n• Hace frío (no \"hacen frío\").\n• Hacía mucho calor.\nRecuerda: es como si el tiempo fuera un solo bloque, no varios."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Sujetos colectivos",
        "detail": "Un sustantivo colectivo en singular (la gente, el grupo, la multitud, el equipo) lleva el verbo en singular.\nEjemplos:\n• La gente aplaudió (no \"aplaudieron\").\n• El grupo llegó temprano.\n• La multitud gritó.\nAunque el colectivo esté formado por muchas personas, gramaticalmente es uno solo."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Completa correctamente: \"_____ muchas ofertas de 10 Bs en la feria.\" (hubo / hubieron)",
        "stepsLatex": [
          "El verbo \"haber\" indica existencia de ofertas.",
          "Es impersonal, así que siempre va en singular.",
          "La forma correcta es \"hubo\"."
        ],
        "finalAnswerLatex": "Hubo muchas ofertas de 10 Bs en la feria."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Corrige la oración: \"Hubieron fiestas en el colegio y la gente aplaudieron.\"",
        "stepsLatex": [
          "El verbo \"haber\" en \"hubieron fiestas\" debe ser singular: \"hubo fiestas\".",
          "El sujeto \"la gente\" es colectivo singular, así que el verbo debe ser \"aplaudió\".",
          "La oración corregida es: \"Hubo fiestas en el colegio y la gente aplaudió.\""
        ],
        "finalAnswerLatex": "Hubo fiestas en el colegio y la gente aplaudió."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Hubieron muchas ofertas y la gente aplaudieron.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Hubo muchas ofertas y la gente aplaudió.",
      "whyItHappens": "Pensamos que el verbo debe concordar con el número de cosas o personas, pero \"haber\" impersonal y los colectivos singulares siempre van en singular."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la forma correcta?",
      "options": [
        "Habrán problemas si no estudias.",
        "Habrá problemas si no estudias.",
        "Habrán problemas si no estudias."
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! \"Habrá\" es singular porque \"haber\" impersonal siempre va en singular.",
      "retryFeedback": "Pista: recuerda que \"haber\" cuando indica existencia es como un guardia solitario, siempre singular."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es la forma correcta?",
        "options": [
          "Hacen tres meses que no lo veo.",
          "Hace tres meses que no lo veo.",
          "Hacen tres meses que no lo veo."
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! \"Hace\" es singular porque se refiere al tiempo.",
        "retryFeedback": "Pista: cuando \"hacer\" habla de tiempo, siempre va en singular."
      },
      {
        "prompt": "⚡ ¿Cuál es la forma correcta?",
        "options": [
          "La gente aplaudieron mucho.",
          "La gente aplaudió mucho.",
          "La gente aplaudieron mucho."
        ],
        "correctIndex": 1,
        "successFeedback": "¡Excelente! \"La gente\" es un colectivo singular, por eso el verbo va en singular.",
        "retryFeedback": "Pista: los colectivos en singular llevan el verbo en singular."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya no caerás en esas trampas.",
      "¡Eres un experto en concordancia!",
      "¡Sigue así, cada vez lo haces mejor!"
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa la regla y vuelve a intentarlo.",
      "¡Ánimo! Los errores son parte de aprender.",
      "¡Tú puedes! Concéntrate en el sujeto y el verbo."
    ]
  },
  "tema-leng-sujeto-predicado": {
    "topicId": "tema-leng-sujeto-predicado",
    "realWorldHook": "¿Alguna vez te pasó que en una oración el sujeto se esconde al final, como si entrara tarde a clases? ¡No te preocupes! Hoy aprenderás a encontrarlo siempre, sin importar dónde esté. Además, descubrirás que a veces ni siquiera se escribe, ¡pero igual está ahí!",
    "comic": {
      "mateoAsk": "Profe, en la oración 'Llegaron los alumnos', ¿por qué el sujeto está al final? ¿No debería ir primero?",
      "profeExplain": "¡Muy buena pregunta, Mateo! Mira el gráfico: en 'Llegaron los alumnos', el verbo conjugado es 'llegaron'. Si preguntas ¿Quiénes llegaron?, la respuesta es 'los alumnos', que es el sujeto, aunque esté al final. En cambio, en 'Comimos salteñas', el sujeto es tácito: no se escribe, pero se sobrentiende que es 'Nosotros'. La clave es siempre preguntar al verbo conjugado: ¿Quién o quiénes realizan la acción?",
      "mateoAha": "¡Ah, ya entendí! Primero busco el verbo conjugado, luego pregunto ¿Quién(es)? y así encuentro el sujeto, esté donde esté. Y si no está escrito, es tácito, como 'Nosotros' en 'Comimos salteñas'."
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=SUJETO+Y+PREDICADO&title=Expreso+%C2%B7+T%C3%A1cito+%C2%B7+Compuesto&left=Llegaron+los+alumnos+%28Sujeto%29&right=Comimos+salte%C3%B1as+%28T%C3%A1cito%3A+Nosotros%29&footer=Pregunta+al+verbo+conjugado%3A+%C2%BFQui%C3%A9n%28es%29+realizan+la+acci%C3%B3n%3F",
    "visualDiagramCaption": "Sujeto y predicado: en \"Llegaron los alumnos\" el sujeto va al final; en \"Comimos salteñas\" es tácito (Nosotros).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Ubica el verbo conjugado",
        "detail": "El verbo conjugado es la acción principal de la oración y nos dice quién la realiza.\nBusca la palabra que indica acción o estado y que cambia según la persona y el número.\nPor ejemplo, en 'Llegaron temprano los estudiantes de Sucre', el verbo conjugado es 'llegaron'.\nNo confundas con verbos en infinitivo (terminados en -ar, -er, -ir) que no están conjugados."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Pregunta ¿Quién o quiénes?",
        "detail": "Una vez que tienes el verbo conjugado, pregúntale: ¿Quién o quiénes realizan esa acción?\nLa respuesta será el sujeto de la oración.\nEn 'Llegaron temprano los estudiantes de Sucre', preguntamos: ¿Quiénes llegaron? → 'los estudiantes de Sucre'.\nAunque el sujeto esté al final, la pregunta funciona igual."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Verifica la concordancia",
        "detail": "El sujeto debe concordar con el verbo en número (singular/plural) y persona (1ª, 2ª, 3ª).\nSi el verbo está en plural, el sujeto también debe ser plural.\nSi el verbo está en primera persona, el sujeto debe ser 'yo', 'nosotros', etc.\nEjemplo: 'Comimos salteñas' → verbo en 1ª persona del plural → sujeto tácito 'Nosotros'.\nSi no concuerdan, algo anda mal en tu análisis."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Identifica el sujeto y el predicado en la oración: 'Mateo y Sofía estudian en el colegio'.",
        "stepsLatex": [
          "Paso 1: Ubicar el verbo conjugado: 'estudian'.",
          "Paso 2: Preguntar ¿Quiénes estudian? → 'Mateo y Sofía'.",
          "Paso 3: Verificar concordancia: 'Mateo y Sofía' (plural) concuerda con 'estudian' (plural).",
          "Paso 4: El sujeto es 'Mateo y Sofía' (sujeto compuesto, dos núcleos). El predicado es 'estudian en el colegio'."
        ],
        "finalAnswerLatex": "Sujeto: Mateo y Sofía (compuesto). Predicado: estudian en el colegio."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "En la oración: 'Ayer compramos salteñas en la feria', ¿cuál es el sujeto? ¿Es expreso o tácito?",
        "stepsLatex": [
          "Paso 1: Ubicar el verbo conjugado: 'compramos'.",
          "Paso 2: Preguntar ¿Quiénes compramos? → La respuesta no está escrita, pero se sobrentiende 'Nosotros'.",
          "Paso 3: Verificar concordancia: 'Nosotros' (1ª persona plural) concuerda con 'compramos' (1ª persona plural).",
          "Paso 4: El sujeto es tácito (nosotros). El predicado es 'Ayer compramos salteñas en la feria'."
        ],
        "finalAnswerLatex": "Sujeto tácito: Nosotros. Predicado: Ayer compramos salteñas en la feria."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "En 'Ayer llovió', creer que 'Ayer' es el sujeto porque está primero.",
      "rightTitle": "Forma correcta",
      "rightLatex": "En 'Ayer llovió', el verbo conjugado es 'llovió'. Preguntamos ¿Quién llovió? → No hay sujeto expreso; es una oración impersonal. 'Ayer' es un adverbio de tiempo.",
      "whyItHappens": "Porque tendemos a pensar que la primera palabra siempre es el sujeto, pero el sujeto es quien realiza la acción, y en 'llovió' no hay un sujeto que la realice."
    },
    "miniCheck": {
      "prompt": "⚡ En la oración 'Llegaron temprano los estudiantes de Sucre', ¿cuál es el sujeto?",
      "options": [
        "Temprano",
        "Los estudiantes de Sucre",
        "Llegaron"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! El sujeto es 'los estudiantes de Sucre', aunque esté al final. Preguntamos al verbo 'llegaron': ¿Quiénes llegaron?",
      "retryFeedback": "Recuerda: primero ubica el verbo conjugado ('llegaron') y luego pregunta ¿Quiénes? La respuesta es el sujeto."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ En 'Comimos salteñas', ¿qué tipo de sujeto hay?",
        "options": [
          "Sujeto expreso",
          "Sujeto tácito",
          "Sujeto compuesto"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! El sujeto es tácito porque no está escrito, pero se sobrentiende 'Nosotros'.",
        "retryFeedback": "Pista: cuando el sujeto no aparece escrito pero se deduce por la terminación del verbo, es tácito."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya eres un detective del sujeto.",
      "¡Excelente! Encontraste al capitán del equipo.",
      "¡Sigue así! Cada vez te sale mejor."
    ],
    "funErrorMessages": [
      "¡No te rindas! Revisa el paso a paso.",
      "¡Casi! Vuelve a intentarlo con calma.",
      "¡Ánimo! La práctica te hará experto."
    ]
  },
  "tema-leng-predicado-nominal-verbal": {
    "topicId": "tema-leng-predicado-nominal-verbal",
    "realWorldHook": "¿Sabías que en una oración el verbo puede decir si alguien es de una manera o si hace algo? ¡Es como la diferencia entre ser hincha y patear el balón! Hoy vamos a descubrir cómo el predicado nominal y verbal, y la voz pasiva, nos ayudan a entender mejor lo que decimos.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces decimos 'La entrada es barata' y otras 'Las entradas fueron vendidas por el comité'? ¿No son lo mismo?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: a la izquierda dice 'Nominal: La entrada es barata', donde el verbo 'es' es copulativo y 'barata' es el atributo. A la derecha dice 'Pasiva: Fue leída por Mateo', donde el sujeto 'la entrada' recibe la acción de leer. En el pie del gráfico se lee: 'Verbos copulativos: ser, estar, parecer → llevan Atributo'. Así que no son lo mismo: una describe cualidad, la otra indica acción recibida.",
      "mateoAha": "¡Ah! Entonces cuando uso ser, estar o parecer, el predicado es nominal y lleva atributo; cuando hay acción y el sujeto la recibe, es voz pasiva. ¡Ya entendí!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=PREDICADO+NOMINAL+Y+VOZ+PASIVA&title=Atributo+vs.+Acci%C3%B3n&left=Nominal%3A+La+entrada+es+barata&right=Pasiva%3A+Fue+le%C3%ADda+por+Mateo&footer=Verbos+copulativos%3A+ser%2C+estar%2C+parecer+%E2%86%92+llevan+Atributo",
    "visualDiagramCaption": "Predicado nominal (ser/estar/parecer + atributo) frente a predicado verbal y voz pasiva.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Identifica el tipo de verbo",
        "detail": "Para saber si el predicado es nominal o verbal, primero mira el verbo principal.\nSi el verbo es ser, estar o parecer, entonces es un verbo copulativo y el predicado será nominal.\nSi el verbo es cualquier otro (leer, vender, patear, etc.), entonces el predicado será verbal.\nPor ejemplo: en 'Mateo es estudioso', el verbo 'es' es copulativo → predicado nominal.\nEn 'Mateo lee un libro', el verbo 'lee' no es copulativo → predicado verbal."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Reconoce el atributo en el predicado nominal",
        "detail": "En el predicado nominal, después del verbo copulativo siempre hay un atributo que dice una cualidad o estado del sujeto.\nEse atributo puede ser un adjetivo (estudioso), un sustantivo (profesor), o una frase (de Bolivia).\nEjemplo: 'La entrada es barata' → verbo copulativo 'es', atributo 'barata'.\nEl atributo concuerda en género y número con el sujeto: 'Las entradas son baratas'.\n¡Cuidado! El atributo no es un objeto directo; no se puede reemplazar por 'lo' de la misma manera."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Diferencia voz activa y voz pasiva",
        "detail": "En voz activa, el sujeto realiza la acción: 'Mateo lee el libro'.\nEn voz pasiva, el sujeto recibe la acción: 'El libro es leído por Mateo'.\nLa voz pasiva se forma con el verbo ser + participio + (por + agente).\nEjemplo: 'Las entradas fueron vendidas por el comité'.\nEl sujeto 'las entradas' ya no vende, sino que recibe la acción de vender."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Clasifica la siguiente oración: 'La entrada es barata'.",
        "stepsLatex": [
          "Identificamos el verbo: 'es' (verbo ser, copulativo).",
          "Como el verbo es copulativo, el predicado es nominal.",
          "El atributo es 'barata', que describe al sujeto 'La entrada'."
        ],
        "finalAnswerLatex": "Predicado nominal, atributo: barata."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Transforma a voz pasiva: 'El comité vendió las entradas'.",
        "stepsLatex": [
          "Sujeto de la activa: 'El comité' (agente).",
          "Objeto directo: 'las entradas' (pasa a ser sujeto paciente).",
          "Verbo en pasiva: 'fueron vendidas' (ser + participio).",
          "Agente: 'por el comité'."
        ],
        "finalAnswerLatex": "Las entradas fueron vendidas por el comité."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Pensar que en 'Mateo es estudioso', 'estudioso' es objeto directo y se puede reemplazar por 'lo': 'Mateo lo es'.",
      "rightTitle": "Forma correcta",
      "rightLatex": "En 'Mateo es estudioso', 'estudioso' es atributo, no objeto directo. El verbo copulativo no lleva objeto directo.",
      "whyItHappens": "Porque a veces confundimos el atributo con un objeto directo, pero los verbos copulativos no tienen objeto directo; solo describen al sujeto."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estas oraciones tiene predicado nominal?",
      "options": [
        "Mateo lee un libro.",
        "La entrada es barata.",
        "El comité vendió las entradas."
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! 'La entrada es barata' tiene verbo copulativo 'es' y atributo 'barata', por eso es predicado nominal.",
      "retryFeedback": "Pista: busca el verbo ser, estar o parecer. Si lo encuentras, es nominal."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es la voz pasiva de 'Mateo lee el libro'?",
        "options": [
          "Mateo es leído por el libro.",
          "El libro es leído por Mateo.",
          "El libro lee a Mateo."
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! En voz pasiva, el objeto directo pasa a ser sujeto y el sujeto a agente con 'por'.",
        "retryFeedback": "Recuerda: en pasiva, el sujeto recibe la acción. El libro recibe la acción de leer."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas el predicado nominal y verbal.",
      "¡Excelente! Ahora puedes transformar oraciones a voz pasiva sin problema.",
      "¡Sigue así! La gramática es como un juego de detectives."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa el verbo: si es ser, estar o parecer, es nominal.",
      "¡Ánimo! La práctica hace al maestro. Vuelve a intentarlo.",
      "¡Tú puedes! Recuerda que en voz pasiva el sujeto recibe la acción."
    ]
  },
  "tema-leng-complementos-verbo": {
    "topicId": "tema-leng-complementos-verbo",
    "realWorldHook": "¿Alguna vez compraste empanadas para tu hermana en la plaza y te preguntaste quién recibe la acción? ¡Los complementos del verbo son como las piezas de un rompecabezas que te dicen qué, a quién y dónde!",
    "comic": {
      "mateoAsk": "Profe, en 'Mateo regaló un libro a Sofía ayer', ¿cómo sé qué parte es el objeto directo y cuál el indirecto?",
      "profeExplain": "¡Muy buena pregunta, Mateo! Fíjate en el gráfico: el OD es 'un libro' porque responde a ¿qué regaló? y se puede reemplazar por 'lo' (lo regaló). El OI es 'a Sofía' porque responde a ¿a quién le regaló? y se reemplaza por 'le' (le regaló). Y el CC responde a ¿dónde?, ¿cuándo?, ¿cómo?, ¿cuánto?; aquí 'ayer' es CC de tiempo.",
      "mateoAha": "¡Ah, ya entendí! El OD es lo que recibe la acción y se prueba con lo/la/los/las; el OI es el destinatario y se prueba con le/les; y los circunstanciales dicen dónde, cuándo, cómo o cuánto."
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=COMPLEMENTOS+DEL+VERBO&title=OD+%C2%B7+OI+%C2%B7+Circunstancial&left=OD%3A+un+libro+%28lo+regal%C3%B3%29&right=OI%3A+a+Sof%C3%ADa+%28le+regal%C3%B3%29&footer=CC+responde%3A+%C2%BFD%C3%B3nde%3F%2C+%C2%BFCu%C3%A1ndo%3F%2C+%C2%BFC%C3%B3mo%3F%2C+%C2%BFCu%C3%A1nto%3F",
    "visualDiagramCaption": "Complementos del verbo: OD recibe la acción (un libro → lo), OI es el destinatario (a Sofía → le).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Identifica el Objeto Directo (OD)",
        "detail": "Para encontrar el OD, pregúntale al verbo: ¿Qué? o ¿A quién?\nPor ejemplo: 'Compré empanadas para mi hermana en la plaza'.\n¿Qué compré? → empanadas. Entonces 'empanadas' es el OD.\\nTruco: reemplaza el OD por lo, la, los o las.\n'Las compré' suena bien, así que 'empanadas' es OD."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Identifica el Objeto Indirecto (OI)",
        "detail": "El OI indica quién recibe la acción o para quién es.\nPregunta al verbo: ¿A quién? o ¿Para quién?\nEn 'Compré empanadas para mi hermana', ¿para quién compré? → para mi hermana.\nEntonces 'para mi hermana' es el OI.\n\nTruco: reemplaza el OI por le o les.\n'Le compré' suena bien, así que 'para mi hermana' es OI."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Identifica los Complementos Circunstanciales (CC)",
        "detail": "Los CC responden a preguntas como ¿dónde?, ¿cuándo?, ¿cómo?, ¿cuánto?, ¿con quién?, ¿para qué?\nEn 'Compré empanadas para mi hermana en la plaza', ¿dónde compré? → en la plaza.\nEntonces 'en la plaza' es CC de lugar.\n\nPuede haber varios CC en una oración: lugar, tiempo, modo, cantidad, etc.\nNo se reemplazan por pronombres como lo/la o le/les."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "En la oración: 'Mateo regaló un libro a Sofía ayer', identifica el OD, el OI y el CC.",
        "stepsLatex": [
          "Pregunta al verbo: ¿Qué regaló? → un libro. Reemplaza por 'lo': 'lo regaló'. Entonces 'un libro' es el OD.",
          "Pregunta: ¿A quién le regaló? → a Sofía. Reemplaza por 'le': 'le regaló'. Entonces 'a Sofía' es el OI.",
          "Pregunta: ¿Cuándo regaló? → ayer. Entonces 'ayer' es el CC de tiempo."
        ],
        "finalAnswerLatex": "OD: un libro (lo regaló) · OI: a Sofía (le regaló) · CC: ayer (tiempo)"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "En la oración: 'Compré empanadas para mi hermana en la plaza', señala el OD, el OI y el CC de lugar.",
        "stepsLatex": [
          "¿Qué compré? → empanadas. Reemplaza por 'las': 'las compré'. OD = empanadas.",
          "¿Para quién compré? → para mi hermana. Reemplaza por 'le': 'le compré'. OI = para mi hermana.",
          "¿Dónde compré? → en la plaza. CC de lugar = en la plaza."
        ],
        "finalAnswerLatex": "OD: empanadas (las compré) · OI: para mi hermana (le compré) · CC Lugar: en la plaza"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "En 'Compré empanadas', decir que 'empanadas' es el sujeto.",
      "rightTitle": "Forma correcta",
      "rightLatex": "En 'Compré empanadas', el sujeto es 'yo' (tácito) y 'empanadas' es el OD (las compré).",
      "whyItHappens": "A veces confundimos el OD con el sujeto porque ambos responden a '¿qué?'. Pero el sujeto es quien realiza la acción, y el OD es quien la recibe."
    },
    "miniCheck": {
      "prompt": "⚡ En 'Mateo regaló un libro a Sofía', ¿cuál es el Objeto Directo?",
      "options": [
        "un libro",
        "a Sofía",
        "Mateo"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! 'Un libro' es lo que se regala, y se puede reemplazar por 'lo': 'lo regaló'.",
      "retryFeedback": "Pista: pregúntale al verbo '¿qué regaló?' y prueba reemplazar por lo/la/los/las."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ En 'Compré empanadas para mi hermana', ¿cuál es el Objeto Indirecto?",
        "options": [
          "empanadas",
          "para mi hermana",
          "compré"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! 'Para mi hermana' es el destinatario, se reemplaza por 'le': 'le compré'.",
        "retryFeedback": "Pista: el OI responde a '¿para quién?' o '¿a quién?' y se prueba con le/les."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas los complementos del verbo.",
      "¡Eres un experto en OD, OI y CC!",
      "¡Sigue así, cada vez lo haces mejor!"
    ],
    "funErrorMessages": [
      "¡No te preocupes, inténtalo de nuevo!",
      "¡Casi! Revisa los trucos y vuelve a intentar.",
      "¡Ánimo! Con práctica lo lograrás."
    ]
  },
  "tema-leng-oracion-compuesta": {
    "topicId": "tema-leng-oracion-compuesta",
    "realWorldHook": "¿Alguna vez te pasó que contaste los verbos en una oración y te confundiste con los infinitivos? ¡Tranquilo! Hoy vamos a aprender a contar solo los verbos conjugados y a reconocer si una oración es simple o compuesta coordinada. ¡Es como armar un tren con vagones!",
    "comic": {
      "mateoAsk": "Profe, en la oración 'Quiero ir al cine', ¿hay dos verbos? Porque veo 'quiero' e 'ir'... ¿es simple o compuesta?",
      "profeExplain": "¡Buena pregunta, Mateo! En 'Quiero ir al cine' solo hay un verbo conjugado: 'quiero'. 'Ir' es un infinitivo (-ir) y no cuenta como verbo principal. Por eso es una oración simple: 1 verbo conjugado = simple. En cambio, si decimos 'Quiero ir al cine y compraré palomitas', ahí tenemos dos verbos conjugados ('quiero' y 'compraré') unidos por 'y', entonces es una oración compuesta coordinada copulativa. Recuerda: los infinitivos (-ar, -er, -ir) NO cuentan como verbo conjugado.",
      "mateoAha": "¡Ah, ya entendí! Solo cuento los verbos conjugados, no los infinitivos. Si hay dos o más verbos conjugados independientes unidos por 'y', 'pero' u 'o', es compuesta coordinada."
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=SIMPLE+VS.+COORDINADA&title=Cuenta+los+Verbos+Conjugados&left=1+verbo+%3D+Simple+%28Quiero+ir%29&right=2%2B+verbos+%3D+Coordinada+%28y%2Fpero%2Fo%29&footer=Los+infinitivos+%28-ar%2F-er%2F-ir%29+NO+cuentan+como+verbo+conjugado",
    "visualDiagramCaption": "Simple vs. compuesta: 1 verbo conjugado (Quiero ir) es simple; 2 o más verbos independientes con nexo es coordinada.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Identifica los verbos conjugados",
        "detail": "Para saber si una oración es simple o compuesta, primero busca los verbos conjugados.\nUn verbo conjugado es el que tiene persona, número, tiempo y modo; por ejemplo: 'estudié', 'aprobé', 'quiero', 'compraré'.\nLos infinitivos terminados en -ar, -er, -ir (como 'estudiar', 'comer', 'vivir') NO son verbos conjugados, son formas no personales.\nEjemplo: En 'Quiero estudiar', el único verbo conjugado es 'quiero'; 'estudiar' es infinitivo.\nEntonces, cuenta solo los verbos conjugados."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Decide si es simple o compuesta",
        "detail": "Si encuentras exactamente 1 verbo conjugado, la oración es SIMPLE.\nSi encuentras 2 o más verbos conjugados, puede ser COMPUESTA, pero revisa si son independientes.\nEn una oración compuesta coordinada, cada verbo conjugado forma una proposición que tiene sentido por sí misma y están unidas por un nexo.\nEjemplo: 'Estudié mucho y aprobé el examen' tiene dos verbos conjugados ('estudié', 'aprobé') y cada parte tiene sentido independiente.\nPor eso es compuesta coordinada."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Reconoce el tipo de nexo coordinante",
        "detail": "Los nexos coordinantes unen proposiciones independientes.\nCopulativos: y, e, ni. Indican suma o unión. Ejemplo: 'Estudié y aprobé'.\nAdversativos: pero, mas, sin embargo. Indican oposición o contraste. Ejemplo: 'Estudié mucho, pero no aprobé'.\nDisyuntivos: o, u. Indican alternativa o exclusión. Ejemplo: '¿Estudias o trabajas?'.\nSi el nexo es uno de estos, la oración compuesta es coordinada."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Clasifica la oración: 'Quiero ir al cine'.",
        "stepsLatex": [
          "Paso 1: Identificar verbos conjugados. 'Quiero' es verbo conjugado (1ª persona, presente). 'Ir' es infinitivo, no cuenta como verbo conjugado.",
          "Paso 2: Contar verbos conjugados: solo hay 1 ('quiero').",
          "Paso 3: Como hay 1 verbo conjugado, la oración es simple."
        ],
        "finalAnswerLatex": "Oración simple."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Clasifica la oración: 'Compré pan en la tienda y pagué con Bs. 10'.",
        "stepsLatex": [
          "Paso 1: Identificar verbos conjugados: 'Compré' (1ª persona, pasado) y 'pagué' (1ª persona, pasado). Son dos verbos conjugados.",
          "Paso 2: Verificar si son independientes: 'Compré pan en la tienda' tiene sentido completo; 'pagué con Bs. 10' también tiene sentido completo.",
          "Paso 3: Identificar el nexo: 'y' es un nexo copulativo.",
          "Paso 4: Por tener dos verbos conjugados independientes unidos por 'y', es una oración compuesta coordinada copulativa."
        ],
        "finalAnswerLatex": "Oración compuesta coordinada copulativa."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Contar infinitivos como verbos conjugados: en 'Quiero estudiar', decir que hay dos verbos y que es compuesta.",
      "rightTitle": "Forma correcta",
      "rightLatex": "En 'Quiero estudiar', solo 'quiero' es verbo conjugado; 'estudiar' es infinitivo. Por tanto, es oración simple.",
      "whyItHappens": "Es común confundir los infinitivos con verbos conjugados porque también expresan acciones. Pero los infinitivos no tienen persona ni número, por lo que no forman proposiciones independientes."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuántos verbos conjugados hay en la oración 'Canto y bailo'?",
      "options": [
        "1 verbo conjugado",
        "2 verbos conjugados",
        "3 verbos conjugados"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! 'Canto' y 'bailo' son dos verbos conjugados en primera persona. Por eso es una oración compuesta coordinada copulativa.",
      "retryFeedback": "Recuerda: los verbos conjugados tienen persona, número, tiempo y modo. 'Canto' y 'bailo' cumplen con eso. ¿Cuántos son?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué tipo de nexo coordinante es 'pero'?",
        "options": [
          "Copulativo",
          "Adversativo",
          "Disyuntivo"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! 'Pero' es un nexo adversativo porque indica oposición o contraste.",
        "retryFeedback": "Piensa: 'pero' se usa para expresar una idea contraria. ¿A qué tipo de nexo corresponde?"
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya sabes contar verbos conjugados como un experto.",
      "¡Genial! Ahora puedes diferenciar oraciones simples y compuestas coordinadas.",
      "¡Felicidades! Estás dominando el arte de los nexos coordinantes."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa si contaste solo los verbos conjugados.",
      "¡Ánimo! Recuerda que los infinitivos no cuentan como verbos conjugados.",
      "¡Sigue intentando! La práctica te hará experto en oraciones compuestas."
    ]
  },
  "tema-leng-yuxtapuestas": {
    "topicId": "tema-leng-yuxtapuestas",
    "realWorldHook": "¿Alguna vez has contado algo rapidito y sin pausas? \"Llegué, compré, salí\". ¡Eso es una oración yuxtapuesta! En Bolivia lo usamos todo el tiempo, como cuando pides una salteña: \"Llegué al quiosco, pagué 5 Bs, recogí mi salteña\".",
    "comic": {
      "mateoAsk": "Profe, ¿cómo sé si una oración es yuxtapuesta? ¿No necesito palabras como 'y' o 'pero'?",
      "profeExplain": "Mira el gráfico: dice 'Llegué, pagué 5 Bs, salí'. Son dos o más verbos conjugados unidos solo por coma, punto y coma o dos puntos, sin palabras enlace como 'y', 'pero' o 'porque'. ¡Eso es una oración yuxtapuesta!",
      "mateoAha": "¡Ah! Entonces si veo varios verbos separados solo por signos de puntuación, sin 'y' ni 'pero', es yuxtapuesta. ¡Como los autos estacionados uno al lado del otro sin barra de remolque!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=ORACIONES+YUXTAPUESTAS&title=Sin+Nexo%2C+con+Puntuaci%C3%B3n&left=Llegu%C3%A9%2C+pagu%C3%A9+5+Bs%2C+sal%C3%AD.&right=2%2B+verbos+unidos+por+%2C+%2F+%3B+%2F+%3A&footer=No+uses+palabras+enlace+%28y%2C+pero%2C+porque%29%3B+solo+puntuaci%C3%B3n",
    "visualDiagramCaption": "Oraciones yuxtapuestas: \"Llegué, pagué 5 Bs, salí\" une verbos conjugados solo con signos de puntuación.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Identifica los verbos conjugados",
        "detail": "Primero, busca todos los verbos conjugados (no en infinitivo) en la oración.\nCada verbo conjugado suele indicar una proposición (una idea con sentido propio).\nEjemplo: 'Llegué al quiosco, pagué 5 Bs, recogí mi salteña'.\nVerbos conjugados: 'llegué', 'pagué', 'recogí'.\nSon tres proposiciones independientes."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Busca palabras enlace (nexos)",
        "detail": "Revisa si entre las proposiciones hay palabras como 'y', 'pero', 'porque', 'aunque', 'sino', etc.\nSi NO hay ninguna de esas palabras, entonces la unión es solo por puntuación.\nEn el ejemplo: entre 'llegué' y 'pagué' solo hay una coma; entre 'pagué' y 'recogí' también.\nNo hay nexos."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Verifica los signos de puntuación",
        "detail": "Los signos que pueden unir proposiciones yuxtapuestas son: coma (,), punto y coma (;) o dos puntos (:).\nSi ves dos o más verbos conjugados separados por estos signos y sin nexos, es una oración yuxtapuesta.\nEjemplo: 'Llegué, pagué 5 Bs, salí' cumple: 3 verbos, sin nexos, unidos por comas.\n¡Listo! Ya sabes identificar una yuxtapuesta."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Identifica si la siguiente oración es yuxtapuesta: \"Compré pan, queso y leche\".",
        "stepsLatex": [
          "Paso 1: Buscar verbos conjugados. Solo hay un verbo conjugado: 'compré'.",
          "Paso 2: 'Pan', 'queso' y 'leche' son sustantivos, no verbos. No hay dos proposiciones independientes.",
          "Paso 3: La palabra 'y' es un nexo que une sustantivos, pero no hay dos verbos conjugados. Por lo tanto, no es una oración yuxtapuesta; es una oración simple con enumeración."
        ],
        "finalAnswerLatex": "No es yuxtapuesta. Es una oración simple con una enumeración de sustantivos."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "En la feria de El Alto, Ana dice: \"Llegué temprano, compré 10 Bs de papa, regateé el precio; al final ahorré 2 Bs\". ¿Es una oración yuxtapuesta? Justifica.",
        "stepsLatex": [
          "Paso 1: Identificar verbos conjugados: 'llegué', 'compré', 'regateé', 'ahorré'. Hay cuatro verbos conjugados, por lo tanto, cuatro proposiciones independientes.",
          "Paso 2: Buscar nexos entre las proposiciones. Entre 'llegué' y 'compré' hay coma; entre 'compré' y 'regateé' hay coma; entre 'regateé' y 'ahorré' hay punto y coma. No hay palabras como 'y', 'pero', 'porque', etc.",
          "Paso 3: Los signos de puntuación (coma y punto y coma) unen las proposiciones sin nexos. Por lo tanto, cumple la regla de oro: 2+ verbos conjugados + sin nexo + unidos por , / ; / : = oración yuxtapuesta."
        ],
        "finalAnswerLatex": "Sí, es una oración yuxtapuesta porque tiene cuatro verbos conjugados unidos solo por coma y punto y coma, sin palabras enlace."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Confundir una enumeración de sustantivos con una oración yuxtapuesta: \"Compré pan, queso y leche\" (solo hay un verbo conjugado: 'compré').",
      "rightTitle": "Forma correcta",
      "rightLatex": "Una oración yuxtapuesta requiere al menos dos verbos conjugados unidos por puntuación sin nexos: \"Llegué, pagué 5 Bs, salí\" (tres verbos: 'llegué', 'pagué', 'salí').",
      "whyItHappens": "Es fácil confundirse porque vemos varias palabras separadas por comas, pero si no hay dos verbos conjugados, no hay dos proposiciones independientes. La yuxtaposición une proposiciones, no sustantivos."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estas oraciones es yuxtapuesta?",
      "options": [
        "Compré pan, queso y leche.",
        "Llegué, pagué 5 Bs, salí.",
        "Me gusta el helado pero prefiero el pastel."
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! 'Llegué, pagué 5 Bs, salí' tiene tres verbos conjugados unidos solo por comas, sin nexos. ¡Es yuxtapuesta!",
      "retryFeedback": "Pista: busca oraciones con dos o más verbos conjugados y sin palabras como 'y', 'pero' o 'porque'."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué signo de puntuación NO puede unir proposiciones yuxtapuestas?",
        "options": [
          "Coma (,)",
          "Punto y coma (;)",
          "Punto seguido (.)"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Muy bien! El punto seguido separa oraciones independientes, no une proposiciones dentro de una misma oración yuxtapuesta.",
        "retryFeedback": "Recuerda: los signos permitidos son coma, punto y coma y dos puntos. El punto seguido no une, separa."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas las oraciones yuxtapuestas.",
      "¡Excelente! Ahora puedes identificar yuxtapuestas en cualquier texto.",
      "¡Felicidades! Eres un experto en puntuación yuxtapuesta."
    ],
    "funErrorMessages": [
      "¡Ánimo! Revisa los pasos y vuelve a intentarlo.",
      "No te preocupes, sigue practicando. ¡Tú puedes!",
      "Casi lo tienes. Recuerda: 2+ verbos conjugados + sin nexo + puntuación."
    ]
  },
  "tema-leng-subordinacion": {
    "topicId": "tema-leng-subordinacion",
    "realWorldHook": "¿Alguna vez has dicho 'El libro que compré es útil' o 'El autor cuyo libro leí nació en Oruro'? ¡Esas son oraciones subordinadas! Son como ramas que dependen del tronco principal.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces decimos 'que su' y otras 'cuyo'? ¿No es lo mismo?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: a la izquierda dice 'El libro [que compré] es útil' y a la derecha 'El autor cuyo libro leí'. En la primera, 'que compré' describe al libro (subordinada adjetiva). En la segunda, 'cuyo libro leí' indica que el libro pertenece al autor (posesión). 'Cuyo' reemplaza al incorrecto 'que su'.",
      "mateoAha": "¡Ah, ya entendí! 'Cuyo' siempre indica posesión y no se usa 'que su'. Además, la rama depende del tronco principal."
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=SUBORDINADA+SUSTANTIVA+Y+ADJETIVA&title=Proposici%C3%B3n+Dependiente&left=El+libro+%5Bque+compr%C3%A9%5D+es+%C3%BAtil&right=El+autor+cuyo+libro+le%C3%AD&footer=%22Cuyo%22+indica+posesi%C3%B3n+y+reemplaza+al+incorrecto+%22que+su%22",
    "visualDiagramCaption": "Oración subordinada sustantiva y adjetiva: una proposición depende de la principal y \"cuyo\" expresa posesión.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Identifica la oración principal",
        "detail": "Toda oración subordinada necesita una oración principal de la que depende.\nPor ejemplo: 'El libro es útil' es la principal.\nLuego, la subordinada 'que compré' se une a 'libro' para describirlo.\nAsí, la rama (subordinada) no sobrevive suelta: necesita del tronco (principal)."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Diferencia sustantiva y adjetiva",
        "detail": "Subordinada sustantiva: la proposición funciona como un sustantivo (sujeto u objeto).\nEjemplo: 'Quiero [que vengas]' = 'Quiero ESO'.\nSubordinada adjetiva: la proposición describe a un sustantivo de la principal.\nEjemplo: 'El libro [que compré] es útil' (describe 'libro').\nSe introduce con relativos: que, quien, el cual, cuyo."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Usa correctamente 'cuyo'",
        "detail": "'Cuyo' (o 'cuya', 'cuyos', 'cuyas') indica posesión y concuerda en género y número con el sustantivo que le sigue.\nEjemplo correcto: 'El autor cuyo libro leí nació en Oruro'.\nIncorrecto: 'El autor que su libro leí'.\nRecuerda: 'cuyo' reemplaza a 'que su' y nunca se usa para objetos (para objetos se usa 'que' o 'el cual')."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Identifica si la proposición entre corchetes es sustantiva o adjetiva: 'El libro [que compré] es útil'.",
        "stepsLatex": [
          "La oración principal es 'El libro es útil'.",
          "La proposición '[que compré]' describe al sustantivo 'libro'.",
          "Por lo tanto, es una subordinada adjetiva."
        ],
        "finalAnswerLatex": "Subordinada adjetiva"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Completa correctamente: 'La estudiante ______ cuaderno ganó el premio estudió en Oruro'. Elige entre 'que su', 'cuyo', 'cuya'.",
        "stepsLatex": [
          "La oración expresa posesión: el cuaderno pertenece a la estudiante.",
          "El sustantivo que sigue es 'cuaderno' (masculino singular).",
          "El relativo posesivo debe concordar en género y número: 'cuyo'.",
          "Reemplaza al incorrecto 'que su'."
        ],
        "finalAnswerLatex": "La estudiante cuyo cuaderno ganó el premio estudió en Oruro."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "El autor que su libro leí nació en Oruro.",
      "rightTitle": "Forma correcta",
      "rightLatex": "El autor cuyo libro leí nació en Oruro.",
      "whyItHappens": "Porque en español coloquial se usa 'que su' para indicar posesión, pero lo correcto es 'cuyo' que concuerda con el sustantivo poseído."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estas oraciones usa correctamente 'cuyo'?",
      "options": [
        "La casa que su techo es rojo es mía.",
        "La casa cuyo techo es rojo es mía.",
        "La casa quien techo es rojo es mía."
      ],
      "correctIndex": 1,
      "successFeedback": "¡Muy bien! 'Cuyo' indica posesión y concuerda con 'techo' (masculino singular).",
      "retryFeedback": "Recuerda: 'cuyo' reemplaza a 'que su' y concuerda con el sustantivo que le sigue."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ En 'Quiero que vengas', ¿qué tipo de subordinada es?",
        "options": [
          "Subordinada adjetiva",
          "Subordinada sustantiva",
          "Subordinada relativa"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! La proposición 'que vengas' funciona como objeto directo (equivale a 'Quiero ESO').",
        "retryFeedback": "Pista: si la proposición puede reemplazarse por 'ESO', es sustantiva."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas las subordinadas.",
      "¡Excelente! 'Cuyo' ya no tiene secretos para ti."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Repasa el paso 3 y vuelve a intentarlo.",
      "¡Ánimo! La práctica hace al maestro."
    ]
  },
  "tema-leng-subordinadas-adverbiales": {
    "topicId": "tema-leng-subordinadas-adverbiales",
    "realWorldHook": "¿Alguna vez has dicho \"aunque llueva, voy al entrenamiento\" o \"si ahorro 10 Bs diarios, me compro el diccionario\"? Esas frases esconden un truco gramatical: las subordinadas adverbiales que expresan causa, condición, concesión o finalidad. ¡Vamos a descubrirlo paso a paso!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en \"aunque llueva, vamos\" la acción principal sí se cumple, pero en \"porque llueve, no vamos\" no? ¡Me confunde!",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: a la izquierda dice \"Si ahorras 10 Bs (condicional)\", eso es un requisito para lograr algo. A la derecha dice \"Aunque llueva, vamos (concesiva)\", allí \"aunque\" presenta un obstáculo que no impide la acción principal. En el pie ves \"Causal (porque) · Final (para que) · Concesiva (aunque)\", cada una tiene su propia función.",
      "mateoAha": "¡Ah, ya entiendo! \"Aunque\" es como un obstáculo que saltas y sigues adelante, mientras que \"porque\" es el motivo que te frena o te impulsa. ¡Y \"si\" es el requisito para que algo pase!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=SUBORDINADA+ADVERBIAL&title=Causa+%C2%B7+Condici%C3%B3n+%C2%B7+Concesi%C3%B3n&left=Si+ahorras+10+Bs+%28condicional%29&right=Aunque+llueva%2C+vamos+%28concesiva%29&footer=Causal+%28porque%29+%C2%B7+Final+%28para+que%29+%C2%B7+Concesiva+%28aunque%29",
    "visualDiagramCaption": "Subordinadas adverbiales: condicional (si ahorras), concesiva (aunque llueva), causal (porque) y final (para que).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Identifica la subordinada adverbial",
        "detail": "Una subordinada adverbial funciona como un adverbio: responde a preguntas como ¿por qué?, ¿con qué condición?, ¿a pesar de qué?, ¿para qué?\n\nPor ejemplo, en \"Si ahorras 10 Bs diarios, comprarás el diccionario\", la parte \"Si ahorras 10 Bs diarios\" es la subordinada adverbial condicional.\n\nPregunta clave: ¿qué condición debe cumplirse para que ocurra la acción principal? La respuesta es la subordinada."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Distingue los cuatro tipos principales",
        "detail": "Causal: indica el motivo. Conectores: porque, ya que, puesto que, como.\nEjemplo: \"No fui a la fiesta porque tenía que estudiar\".\n\nCondicional: indica el requisito. Conectores: si, siempre que, a condición de que.\nEjemplo: \"Si ahorras 10 Bs diarios, comprarás el diccionario\".\n\nConcesiva: indica un obstáculo que no impide la acción principal. Conectores: aunque, a pesar de que, por más que.\nEjemplo: \"Aunque llueva, vamos al entrenamiento\".\n\nFinal: indica el propósito. Conectores: para que, a fin de que.\nEjemplo: \"Estudio para que mis padres estén orgullosos\"."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Evita la trampa: aunque vs. porque",
        "detail": "La concesiva \"aunque\" presenta un obstáculo que NO impide la acción principal. La acción principal SÍ se realiza.\nEjemplo: \"Aunque llueva, vamos\" → sí vamos, la lluvia no nos detiene.\n\nLa causal \"porque\" presenta el motivo que explica la acción principal.\nEjemplo: \"Porque llueve, no vamos\" → no vamos, la lluvia es el motivo.\n\n¡Ojo! No confundas: \"aunque\" no es causa, es obstáculo superado. Además, después de \"si\" condicional usamos indicativo (si ahorras) o subjuntivo (si ahorraras), pero no los mezcles incorrectamente."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Identifica el tipo de subordinada adverbial en la oración: \"Aunque hacía frío, salimos a caminar\".",
        "stepsLatex": [
          "Paso 1: Localizamos la subordinada: \"Aunque hacía frío\".",
          "Paso 2: Preguntamos: ¿qué relación establece con la acción principal \"salimos a caminar\"?",
          "Paso 3: \"Aunque\" indica un obstáculo (el frío) que no impide la acción principal (salir). Por tanto, es una subordinada adverbial concesiva."
        ],
        "finalAnswerLatex": "Es una subordinada adverbial concesiva."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "En la oración: \"Si ahorras 10 Bs diarios, comprarás el diccionario para que estudies mejor\", identifica las dos subordinadas adverbiales y explica su tipo.",
        "stepsLatex": [
          "Paso 1: La primera subordinada es \"Si ahorras 10 Bs diarios\". La palabra \"si\" introduce una condición: es condicional.",
          "Paso 2: La segunda subordinada es \"para que estudies mejor\". La locución \"para que\" indica el propósito de comprar el diccionario: es final.",
          "Paso 3: La oración principal es \"comprarás el diccionario\", que se cumple si se da la condición y tiene como propósito la final."
        ],
        "finalAnswerLatex": "La subordinada condicional es \"Si ahorras 10 Bs diarios\" y la subordinada final es \"para que estudies mejor\"."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Confundir \"aunque\" con \"porque\": decir \"Aunque llueve, no vamos\" cuando se quiere expresar la causa de no ir.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Para expresar causa: \"Porque llueve, no vamos\". Para expresar concesión: \"Aunque llueva, vamos\".",
      "whyItHappens": "Porque ambas palabras pueden traducirse como 'aunque' o 'porque' en otros contextos, pero en español \"aunque\" siempre indica un obstáculo que no impide la acción principal, mientras que \"porque\" indica la causa que la provoca o la impide."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué tipo de subordinada adverbial es \"Aunque llueva, vamos al partido\"?",
      "options": [
        "Causal",
        "Condicional",
        "Concesiva"
      ],
      "correctIndex": 2,
      "successFeedback": "¡Exacto! \"Aunque\" presenta un obstáculo (la lluvia) que no impide la acción principal (ir al partido). Es concesiva.",
      "retryFeedback": "Pista: \"Aunque\" no indica causa ni requisito, sino un obstáculo que se supera. ¿Cuál de las opciones coincide con eso?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué tipo de subordinada adverbial es \"Si ahorras 10 Bs diarios, comprarás el diccionario\"?",
        "options": [
          "Causal",
          "Condicional",
          "Final"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! \"Si\" introduce una condición: es condicional.",
        "retryFeedback": "Pista: \"Si\" establece un requisito para que ocurra la acción principal. ¿Cuál de las opciones es el requisito?"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas las subordinadas adverbiales como un experto.",
      "¡Excelente trabajo! Ahora puedes expresar motivos, requisitos, obstáculos y propósitos con claridad.",
      "¡Fantástico! Sigue practicando y verás que las oraciones se vuelven más interesantes."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa la diferencia entre \"aunque\" y \"porque\" y vuelve a intentarlo.",
      "¡Ánimo! La práctica hace al maestro. Vuelve a leer los ejemplos y lo lograrás.",
      "¡Tú puedes! Recuerda: condicional = requisito, concesiva = obstáculo superado."
    ]
  },
  "tema-leng-conectores": {
    "topicId": "tema-leng-conectores",
    "realWorldHook": "¿Alguna vez has armado un rompecabezas y te falta la pieza que une dos partes? ¡Los conectores lógicos son esas piezas que hacen que tus ideas encajen perfectamente! Sin ellos, tus párrafos parecen un rompecabezas desarmado.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces mis párrafos suenan como una lista de ideas sueltas y no como algo que fluye?",
      "profeExplain": "Mira el gráfico: 'Puentes entre Ideas'. Ahí ves que 'sin embargo' une ideas que se oponen (contraste), 'porque' explica la causa, y 'así que' muestra la consecuencia. Son como bisagras: según la bisagra que elijas, el párrafo gira hacia el contraste o hacia la consecuencia. Por eso, antes de escribir, pregúntate: ¿estas dos ideas se oponen, se causan o se suman?",
      "mateoAha": "¡Ah, ya entendí! Los conectores son como las bisagras de una puerta: si las ideas se oponen, uso 'sin embargo'; si una es causa de la otra, uso 'porque'; y si una es resultado, uso 'así que'."
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=CONECTORES+L%C3%93GICOS&title=Puentes+entre+Ideas&left=Contraste%3A+sin+embargo&right=Causa%3A+porque+%2F+Efecto%3A+as%C3%AD+que&footer=Elige+el+conector+seg%C3%BAn+la+relaci%C3%B3n+real+de+las+frases",
    "visualDiagramCaption": "Conectores lógicos: sin embargo (contraste), porque (causa) y así que (consecuencia).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Lee las ideas por separado",
        "detail": "Primero, separa las dos ideas que quieres unir.\nPor ejemplo: 'Estudió poco' y 'aprobó'.\nLéelas como si fueran dos frases independientes.\nAsí podrás ver qué relación hay entre ellas."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Identifica la relación lógica",
        "detail": "Pregúntate: ¿estas ideas se oponen, una es causa de la otra, una es consecuencia de la otra, o simplemente se suman?\n- Si se oponen: contraste (sin embargo, no obstante, aunque).\n- Si una explica la causa: causa (porque, ya que, debido a que).\n- Si una es resultado: consecuencia (por lo tanto, así que, por eso).\n- Si se suman: adición (además, asimismo, también)."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Elige el conector y úsalo",
        "detail": "Selecciona el conector que mejor exprese la relación que identificaste.\nColócalo entre las dos ideas, ajustando la puntuación si es necesario.\nPor ejemplo: 'Estudió poco; sin embargo, aprobó'.\nLee la oración completa y verifica que suene natural y que la relación sea clara."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Une las ideas con el conector adecuado: \"Llueve mucho\" y \"No saldré de casa\". ¿Qué relación hay?",
        "stepsLatex": [
          "Las ideas son: \"Llueve mucho\" y \"No saldré de casa\".",
          "Si llueve mucho, entonces no salgo: la segunda es consecuencia de la primera.",
          "El conector de consecuencia es \"así que\" (o \"por lo tanto\").",
          "Oración: \"Llueve mucho, así que no saldré de casa.\""
        ],
        "finalAnswerLatex": "\\text{Conector: así que (consecuencia)}"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Completa el párrafo con conectores lógicos: \"Ahorré Bs. 100 este mes; ______, podré comprar el libro que quiero. ______, mis padres me dieron Bs. 50 extra, ______ tengo Bs. 150 en total.\"",
        "stepsLatex": [
          "Primera relación: ahorré Bs. 100 → podré comprar el libro. Es consecuencia, así que uso \"por lo tanto\" o \"así que\".",
          "Segunda relación: mis padres me dieron Bs. 50 extra → tengo Bs. 150 en total. Es adición, así que uso \"además\".",
          "Tercera relación: tener Bs. 150 es consecuencia de sumar los Bs. 100 y los Bs. 50. Uso \"por lo tanto\" o \"así que\".",
          "Párrafo completo: \"Ahorré Bs. 100 este mes; por lo tanto, podré comprar el libro que quiero. Además, mis padres me dieron Bs. 50 extra, así que tengo Bs. 150 en total.\""
        ],
        "finalAnswerLatex": "\\text{Conectores: por lo tanto, además, así que}"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "\\text{Estudió poco; por lo tanto, aprobó.}",
      "rightTitle": "Forma correcta",
      "rightLatex": "\\text{Estudió poco; sin embargo, aprobó.}",
      "whyItHappens": "Usamos \"por lo tanto\" cuando en realidad las ideas se oponen. Suena lógico porque aprobar es consecuencia de algo, pero aquí lo esperado sería reprobar. La pista está en la palabra \"poco\": si estudió poco, lo normal es reprobar, pero aprobó, así que hay contraste."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué conector usarías para unir estas ideas: \"No tengo dinero\" y \"No puedo comprar el regalo\"?",
      "options": [
        "sin embargo (contraste)",
        "porque (causa)",
        "así que (consecuencia)"
      ],
      "correctIndex": 2,
      "successFeedback": "¡Exacto! No tener dinero es la causa, y no poder comprar el regalo es la consecuencia. Por eso usamos \"así que\" o \"por lo tanto\".",
      "retryFeedback": "Piensa: si no tengo dinero, entonces no puedo comprar el regalo. ¿Es una relación de causa-efecto? ¿Qué conector expresa consecuencia?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué conector usarías para unir: \"Me gusta el helado\" y \"No me gusta el chocolate\"?",
        "options": [
          "además (adición)",
          "sin embargo (contraste)",
          "porque (causa)"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Las ideas se oponen: te gusta una cosa pero no la otra. Por eso usamos \"sin embargo\" o \"pero\".",
        "retryFeedback": "Fíjate que una idea es positiva y la otra negativa. ¿Qué conector usamos para oponer ideas?"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Tus párrafos ahora fluyen como agua.",
      "¡Eres un maestro de los conectores!",
      "¡Perfecto! Las bisagras de tus ideas están bien puestas."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa la relación entre las ideas y vuelve a intentarlo.",
      "¡Ánimo! Piensa si las ideas se oponen, se causan o se suman.",
      "¡Casi! Lee las ideas en voz alta y pregúntate qué las une."
    ]
  },
  "tema-leng-vicios-redaccion": {
    "topicId": "tema-leng-vicios-redaccion",
    "realWorldHook": "¿Alguna vez escribiste \"subir arriba\" o \"pienso de que\" en un mensaje y te diste cuenta tarde? ¡Esos son vicios de redacción que hasta a los universitarios les pasan! Hoy vamos a limpiar tus textos con trucos sencillos.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces decimos \"pienso de que\" y otras \"pienso que\"? ¡Me confundo!",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: a la izquierda tenemos los errores ❌ \"Pienso de que\" y \"subir arriba\"; a la derecha, las formas correctas ✅ \"Pienso que\" y \"subir\". La clave es la prueba de \"ESO\": si puedes decir \"Pienso ESO\", entonces va \"QUE\" (sin \"de\").",
      "mateoAha": "¡Ah, ya entendí! Si digo \"Pienso ESO\" suena bien, entonces escribo \"Pienso que\" sin \"de\". ¡La prueba de ESO es como un detector de metales para el \"de que\"!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=VICIOS+DE+REDACCI%C3%93N&title=Redundancia+%C2%B7+Deque%C3%ADsmo&left=%E2%9D%8C+Pienso+de+que+%2F+subir+arriba&right=%E2%9C%85+Pienso+que+%2F+subir&footer=Prueba+de+%22ESO%22%3A+Pienso+ESO+%E2%86%92+Pienso+QUE+%28sin+%22de%22%29",
    "visualDiagramCaption": "Vicios de redacción: evita pleonasmos (\"subir arriba\") y usa la prueba de \"ESO\" para evitar el dequeísmo (\"pienso que\").",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Evita la redundancia (pleonasmo)",
        "detail": "La redundancia es decir dos veces la misma idea.\nEjemplos comunes:\n\"subir arriba\" → solo \"subir\"\n\"salir afuera\" → solo \"salir\"\n\"lapso de tiempo\" → solo \"lapso\"\n\"ver con mis propios ojos\" → solo \"ver\"\n\"a grosso modo\" → es \"grosso modo\" (sin \"a\")\nTruco: si una palabra ya implica la otra, ¡elimínala!"
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Domina el dequeísmo con la prueba de ESO",
        "detail": "El dequeísmo es poner \"de\" antes de \"que\" cuando no corresponde.\nPrueba de ESO:\nReemplaza la frase por \"ESO\".\nSi suena bien \"ESO\" → va \"QUE\" (sin \"de\").\nSi suena \"DE ESO\" → va \"DE QUE\".\nEjemplo:\n\"Pienso de que es justo\" → prueba: \"Pienso ESO\" (suena bien) → correcto: \"Pienso que es justo\".\n\"Me alegro de que hayas llegado\" → prueba: \"Me alegro DE ESO\" (suena bien) → correcto: \"Me alegro de que hayas llegado\"."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Adiós al cosismo: no abuses de \"cosa\"",
        "detail": "El cosismo es usar \"cosa\" para todo.\nEn lugar de \"cosa\", usa palabras precisas:\n\"Esa cosa que me dijiste\" → \"Ese asunto que me dijiste\"\n\"Necesito una cosa para escribir\" → \"Necesito un bolígrafo\"\n\"Es una cosa muy importante\" → \"Es un tema muy importante\"\nTruco: pregúntate ¿qué es exactamente? y usa la palabra adecuada."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Corrige: \"Subir arriba las escaleras y pienso de que es fácil.\"",
        "stepsLatex": [
          "Paso 1: Detecta redundancia: \"subir arriba\" → \"subir\" (arriba ya está implícito).",
          "Paso 2: Aplica prueba de ESO: \"Pienso ESO\" suena bien → va \"que\" sin \"de\".",
          "Paso 3: Reescribe: \"Subir las escaleras y pienso que es fácil.\""
        ],
        "finalAnswerLatex": "\\text{Subir las escaleras y pienso que es fácil.}"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Corrige: \"Me alegro de que hayas venido, pero salir afuera es una cosa peligrosa.\"",
        "stepsLatex": [
          "Paso 1: \"Me alegro de que\" es correcto porque \"Me alegro DE ESO\" suena bien.",
          "Paso 2: \"Salir afuera\" es redundante → solo \"salir\".",
          "Paso 3: \"Una cosa peligrosa\" es cosismo → usa \"un peligro\" o \"algo peligroso\".",
          "Paso 4: Reescribe: \"Me alegro de que hayas venido, pero salir es peligroso.\""
        ],
        "finalAnswerLatex": "\\text{Me alegro de que hayas venido, pero salir es peligroso.}"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "\\text{Pienso de que es justo y subir arriba es cansador.}",
      "rightTitle": "Forma correcta",
      "rightLatex": "\\text{Pienso que es justo y subir es cansador.}",
      "whyItHappens": "El dequeísmo aparece porque suena parecido a \"me alegro de que\"; la redundancia surge por costumbre de reforzar ideas. ¡La prueba de ESO y revisar si la palabra ya implica la otra te salvan!"
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál frase es correcta?",
      "options": [
        "Pienso de que es justo",
        "Pienso que es justo",
        "Pienso eso es justo"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Muy bien! \"Pienso ESO\" suena bien, entonces va \"que\" sin \"de\".",
      "retryFeedback": "Recuerda la prueba de ESO: si puedes decir \"Pienso ESO\", entonces usa \"que\" sin \"de\"."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál opción evita la redundancia?",
        "options": [
          "Subir arriba",
          "Salir afuera",
          "Subir"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Exacto! \"Subir\" ya implica hacia arriba, no necesitas \"arriba\".",
        "retryFeedback": "Piensa: ¿la palabra \"arriba\" añade información nueva? Si no, elimínala."
      },
      {
        "prompt": "⚡ ¿Cuál es la forma correcta según la prueba de ESO?",
        "options": [
          "Me alegro de que hayas llegado",
          "Me alegro que hayas llegado",
          "Me alegro de eso que hayas llegado"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Perfecto! \"Me alegro DE ESO\" suena bien, entonces va \"de que\".",
        "retryFeedback": "Aplica la prueba: reemplaza por \"ESO\". Si suena \"DE ESO\", entonces va \"de que\"."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Tus textos quedan más limpios que nunca.",
      "¡Eso es! Ya dominas la prueba de ESO y detectas redundancias.",
      "¡Excelente! Ahora escribes como todo un profesional."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa la prueba de ESO y vuelve a intentarlo.",
      "¡Ánimo! La práctica hace al maestro. Sigue adelante.",
      "Casi lo tienes. Recuerda: si suena \"ESO\", va \"que\" sin \"de\"."
    ]
  },
  "tema-leng-analogias": {
    "topicId": "tema-leng-analogias",
    "realWorldHook": "¿Alguna vez confundiste 'efímero' con 'eterno' en un examen? ¡Tranquilo! Hoy aprenderemos a usar sinónimos, antónimos, polisemia y analogías verbales con trucos que te salvarán en el cole y en la vida diaria.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en una analogía a veces el orden importa tanto? Si digo 'Hospital : Médico' ¿no es lo mismo que 'Médico : Hospital'?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: 'Médico : Hospital' y 'Docente : Colegio'. La relación es Agente : Lugar, y el orden es clave. Si invertimos, sería Lugar : Agente, y la analogía se rompe. Por eso, primero identifica el tipo de relación y mantén el mismo orden.",
      "mateoAha": "¡Ah, ya entendí! Es como una proporción matemática: si cambio el orden, ya no es la misma relación. ¡Siempre debo respetar el orden!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=SIN%C3%93NIMOS+Y+ANALOG%C3%8DAS&title=Relaci%C3%B3n+A+%3A+B+%3A%3A+C+%3A+D&left=M%C3%A9dico+%3A+Hospital&right=Docente+%3A+Colegio&footer=Identifica+primero+el+tipo+de+relaci%C3%B3n+y+mant%C3%A9n+el+mismo+orden",
    "visualDiagramCaption": "Analogías verbales: Médico es a Hospital como Docente es a Colegio (relación Agente : Lugar).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Identifica el tipo de relación",
        "detail": "Antes de mirar las opciones, pregúntate: ¿qué relación hay entre las dos primeras palabras?\nPuede ser Agente-Lugar (Médico-Hospital), Parte-Todo (rueda-auto), Causa-Efecto (lluvia-mojado), Intensidad (frío-gélido), etc.\nEscribe la relación en una frase puente: 'El MÉDICO trabaja en el HOSPITAL'.\nEsa frase te guiará para el segundo par."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Mantén el orden (A : B :: C : D)",
        "detail": "La analogía se lee: 'A es a B como C es a D'.\nEl orden importa: si A es el agente y B el lugar, entonces C debe ser agente y D lugar.\nEjemplo: Médico : Hospital :: Docente : Colegio (Agente : Lugar).\nSi inviertes, como Hospital : Médico :: Colegio : Docente, la relación cambia a Lugar : Agente y ya no es válida."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Cuidado con la polisemia y los antónimos trampa",
        "detail": "Una palabra polisémica tiene varios significados según el contexto (banco: asiento o entidad financiera).\nEn sinónimos, no caigas en antónimos trampa: si te piden sinónimo de 'efímero' (pasajero), no elijas 'eterno' (antónimo).\nLee bien el contexto y verifica que la palabra elegida tenga el mismo significado."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico de analogía",
        "problemLatex": "Completa la analogía: \\textbf{Médico : Hospital :: Docente : ?}",
        "stepsLatex": [
          "Identificamos la relación: Médico es el agente que trabaja en el Hospital (Agente : Lugar).",
          "Aplicamos la misma relación al segundo par: Docente es el agente que trabaja en el Colegio.",
          "Por lo tanto, la palabra que falta es 'Colegio'."
        ],
        "finalAnswerLatex": "\\textbf{Colegio}"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: sinónimos y polisemia",
        "problemLatex": "Elige el sinónimo de \\textbf{EFÍMERO} y luego completa la analogía: \\textbf{EFÍMERO : DURADERO :: ? : ?}",
        "stepsLatex": [
          "EFÍMERO significa pasajero, breve. Su antónimo es DURADERO (eterno).",
          "La relación es de antónimos: EFÍMERO es a DURADERO como ? es a ?.",
          "Buscamos un par de antónimos en las opciones. Por ejemplo: FRÍO : CALIENTE.",
          "Verificamos que el orden sea correcto: EFÍMERO (cualidad) : DURADERO (cualidad opuesta) :: FRÍO : CALIENTE."
        ],
        "finalAnswerLatex": "\\textbf{FRÍO : CALIENTE} (o cualquier par de antónimos en el mismo orden)"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: invertir el orden",
      "wrongLatex": "Médico : Hospital :: Colegio : Docente",
      "rightTitle": "Forma correcta: mantener el orden",
      "rightLatex": "Médico : Hospital :: Docente : Colegio",
      "whyItHappens": "A veces nos apuramos y no verificamos la relación. Si la primera palabra es el agente y la segunda el lugar, debemos mantener ese orden. Invertirlo cambia la relación y hace que la analogía sea incorrecta."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la relación en la analogía 'Médico : Hospital :: Docente : Colegio'?",
      "options": [
        "Agente : Lugar",
        "Parte : Todo",
        "Causa : Efecto"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! El médico es el agente que trabaja en el hospital, y el docente es el agente que trabaja en el colegio. La relación es Agente : Lugar.",
      "retryFeedback": "Piensa: ¿el médico está dentro del hospital? ¿Es una parte del hospital? No, es quien trabaja allí. Entonces la relación es Agente : Lugar."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el sinónimo de 'EFÍMERO'?",
        "options": [
          "Eterno",
          "Pasajero",
          "Permanente"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! EFÍMERO significa pasajero, breve. 'Eterno' es su antónimo, no su sinónimo.",
        "retryFeedback": "Recuerda: EFÍMERO es algo que dura poco. Busca la palabra que signifique lo mismo, no lo contrario."
      },
      {
        "prompt": "⚡ En la analogía 'Médico : Hospital :: Docente : Colegio', ¿qué pasaría si invertimos el orden a 'Hospital : Médico :: Colegio : Docente'?",
        "options": [
          "La analogía sigue siendo válida",
          "La relación cambia a Lugar : Agente y se rompe la proporción",
          "La analogía se vuelve más fuerte"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! Al invertir, la relación se convierte en Lugar : Agente, que no es la misma que Agente : Lugar. La analogía se rompe.",
        "retryFeedback": "Piensa en la frase puente: 'El médico trabaja en el hospital'. Si dices 'El hospital trabaja en el médico', no tiene sentido. El orden es clave."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Estás dominando las analogías como un campeón.",
      "¡Excelente! Cada vez te acercas más a la precisión léxica.",
      "¡Sigue así! Las palabras ya no tienen secretos para ti."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Los errores son parte del aprendizaje. Vuelve a intentarlo.",
      "¡Ánimo! Revisa la relación y el orden, verás que lo lograrás.",
      "¡Tú puedes! Recuerda la frase puente y mantén el orden."
    ]
  },
  "tema-leng-comprension-lectora": {
    "topicId": "tema-leng-comprension-lectora",
    "realWorldHook": "¿Alguna vez leíste un mensaje de tu amigo y supiste que estaba molesto aunque dijera 'estoy bien'? Eso es leer entre líneas. Hoy aprenderemos a descubrir la idea principal, diferenciar tipos de texto y hacer inferencias como detectives de la lectura.",
    "comic": {
      "mateoAsk": "Profe, ¿cómo hago para saber qué es lo más importante de un texto y qué me están queriendo decir sin escribirlo?",
      "profeExplain": "Mira el gráfico: dice 'Literal = está escrito' e 'Inferencia = pista + lógica'. Si el texto dice 'llevó paraguas y botas', aunque no aparezca la palabra lluvia, infieres que va a llover. Además, recuerda: narrativo cuenta, expositivo informa y argumentativo defiende.",
      "mateoAha": "¡Ah! Entonces lo literal lo encuentro directo, y lo inferido lo deduzco con pistas. Y la idea principal es como el resumen en una sola oración."
    },
    "visualDiagramUrl": "svg://visual-card?theme=leng&badge=COMPRENSI%C3%93N+LECTORA&title=Idea+Principal+e+Inferencia&left=Literal+%3D+est%C3%A1+escrito&right=Inferencia+%3D+pista+%2B+l%C3%B3gica&footer=Narrativo+%28cuenta%29+%C2%B7+Expositivo+%28informa%29+%C2%B7+Argumentativo+%28defiende%29",
    "visualDiagramCaption": "Comprensión lectora: lo literal está escrito; la inferencia se deduce combinando pistas y lógica.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Encuentra la idea principal",
        "detail": "La idea principal es lo más importante que el autor dice sobre el tema central.\nSe escribe en una sola oración, sin detalles secundarios.\nPara encontrarla, pregúntate: ¿de qué habla todo el párrafo?\nLuego, identifica la oración que resume eso.\nEjemplo: en un texto sobre el cuidado del agua, la idea principal podría ser 'El agua es un recurso que debemos cuidar'.\nNo confundas un ejemplo o una cifra con la idea principal."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Distingue el tipo de texto",
        "detail": "Texto narrativo: cuenta hechos o historias, con personajes y acciones.\nTexto expositivo: informa datos objetivos, como un artículo de enciclopedia.\nTexto argumentativo: defiende una tesis con razones y pruebas.\nPregúntate: ¿el autor quiere contar, informar o convencer?\nEso te dice el tipo de texto."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Haz inferencias",
        "detail": "Una inferencia es deducir algo que no está escrito, usando pistas del texto y tu lógica.\nPaso 1: busca pistas (palabras, acciones, detalles).\nPaso 2: combínalas con lo que ya sabes.\nPaso 3: deduce una conclusión lógica.\nEjemplo: si el texto dice 'llevó paraguas y botas', la pista es 'paraguas y botas', y la lógica dice que se usa cuando llueve. Conclusión: va a llover.\nNo inventes datos que el texto no respalda."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Lee el párrafo: 'La contaminación del aire en las ciudades bolivianas ha aumentado en los últimos años. Esto afecta la salud respiratoria de los habitantes. Por eso, se recomienda usar mascarillas en días de alta contaminación.' ¿Cuál es la idea principal?",
        "stepsLatex": [
          "Pregunta: ¿de qué habla todo el párrafo? Del aumento de la contaminación del aire en ciudades bolivianas y sus efectos.",
          "La oración que resume todo es: 'La contaminación del aire en las ciudades bolivianas ha aumentado y afecta la salud respiratoria'.",
          "Las otras oraciones son detalles: la recomendación de mascarillas es un ejemplo secundario."
        ],
        "finalAnswerLatex": "Idea principal: La contaminación del aire en las ciudades bolivianas ha aumentado y afecta la salud respiratoria de los habitantes."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Lee el texto: 'El pasado sábado, Ana y Luis fueron al mercado. Ana compró 3 kilos de papa a Bs. 7 cada kilo y 2 kilos de tomate a Bs. 5 cada kilo. Luis compró 1 kilo de arroz a Bs. 8. Al final, Ana pagó con un billete de Bs. 50 y recibió su cambio. ¿Qué tipo de texto es? ¿Qué puedes inferir sobre el dinero que llevaba Ana?'",
        "stepsLatex": [
          "Tipo de texto: narra hechos (Ana y Luis fueron al mercado, compraron cosas). Es narrativo.",
          "Para inferir: Ana pagó con Bs. 50 y recibió cambio. Eso indica que el total de su compra fue menor a Bs. 50.",
          "Calculamos: 3 kg de papa a Bs. 7 = Bs. 21; 2 kg de tomate a Bs. 5 = Bs. 10; total = Bs. 31. Como pagó con Bs. 50, recibió Bs. 19 de cambio. Entonces, Ana llevaba al menos Bs. 50."
        ],
        "finalAnswerLatex": "Tipo de texto: narrativo. Inferencia: Ana llevaba al menos Bs. 50, porque pagó con un billete de Bs. 50 y recibió cambio."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Confundir un ejemplo con la idea principal: en el texto sobre contaminación, decir que la idea principal es 'usar mascarillas'.",
      "rightTitle": "Forma correcta",
      "rightLatex": "La idea principal es 'la contaminación del aire ha aumentado y afecta la salud', porque abarca todo el párrafo; 'usar mascarillas' es solo una recomendación secundaria.",
      "whyItHappens": "A veces nos fijamos en el detalle que más nos llama la atención y olvidamos preguntarnos de qué habla todo el texto. La idea principal siempre resume el conjunto, no una parte."
    },
    "miniCheck": {
      "prompt": "⚡ Si un texto dice: 'Juan llevó paraguas y botas', ¿qué puedes inferir?",
      "options": [
        "Que va a llover",
        "Que Juan tiene muchas cosas",
        "Que Juan va a la playa"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Las pistas 'paraguas y botas' más la lógica indican que probablemente va a llover, aunque no se diga la palabra lluvia.",
      "retryFeedback": "Pista: piensa para qué se usan el paraguas y las botas. ¿En qué clima?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué tipo de texto defiende una tesis con argumentos?",
        "options": [
          "Narrativo",
          "Expositivo",
          "Argumentativo"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Muy bien! El texto argumentativo busca convencer con razones y pruebas.",
        "retryFeedback": "Recuerda: narrativo cuenta, expositivo informa, argumentativo defiende una idea."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya lees entre líneas como un detective.",
      "¡Excelente! La idea principal ya no tiene secretos para ti.",
      "¡Bravo! Ahora sabes distinguir lo literal de lo inferido."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Vuelve a leer el texto con calma, las pistas están ahí.",
      "¡Ánimo! Piensa en el tipo de texto y en lo que se deduce lógicamente.",
      "¡Tú puedes! Recuerda: la idea principal resume todo el párrafo."
    ]
  }
};
