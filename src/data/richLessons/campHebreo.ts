import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas de Hebreo Bíblico y Moderno (4 campamentos · 12 temas con gráficos SVG exactos)
 */
export const CAMP_HEBREO_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-heb-alefbet": {
    "topicId": "tema-heb-alefbet",
    "realWorldHook": "¿Sabías que en hebreo se lee al revés que en español? ¡Empiezas por la derecha, como si abrieras un libro al revés! Hoy aprenderás las letras Alef (א), Shin (שׁ) y Lamed (ל), y descubrirás el truco para no confundir el punto de Shin.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en hebreo se lee de derecha a izquierda? ¿Y cómo sé si שׁ suena 'sh' o 's'?",
      "profeExplain": "¡Muy buena pregunta, Mateo! En hebreo siempre leemos de derecha a izquierda, como en el gráfico: שָׁלוֹם ←. Fíjate en el punto de Shin: si el punto está a la derecha (שׁ), suena 'SH'; si está a la izquierda (שׂ), suena 'S'. Además, Alef (א) y Ayin (ע) son silenciosas y adoptan la vocal que llevan.",
      "mateoAha": "¡Ah, ya entendí! La dirección de lectura es de derecha a izquierda, y el punto de Shin me dice si es 'sh' o 's'."
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=ALEF-BET+%C2%B7+DERECHA+%E2%86%90+IZQUIERDA&title=%D7%A9%D6%B8%D7%81%D7%9C%D7%95%D6%B9%D7%9D+%E2%86%90&left=%D7%A9%D7%81+%28derecha+%3D+SH%29&right=%D7%A9%D7%82+%28izquierda+%3D+S%29&footer=Alef+%28%D7%90%29+y+Ayin+%28%D7%A2%29+son+silenciosas+y+llevan+vocal&rtl=1",
    "visualDiagramCaption": "Alef-Bet: se lee de derecha a izquierda; שׁ (punto derecha) = SH, שׂ (punto izquierda) = S.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Dirección de lectura: de derecha a izquierda",
        "detail": "En hebreo, las palabras y las letras se leen siempre de DERECHA a IZQUIERDA.\nImagina que abres un libro al revés: empiezas por la página que está a tu derecha.\nPor eso, cuando veas una palabra hebrea, la primera letra es la que está más a la derecha.\nEjemplo: la palabra שָׁלוֹם (shalom) se lee שׁ (sh) → ל (l) → וֹ (o) → ם (m).\n¡Practica señalando con el dedo desde la derecha hacia la izquierda!"
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Letras esenciales: Alef (א), Shin (שׁ), Lamed (ל)",
        "detail": "Alef (א): es una letra SILENCIOSA. No tiene sonido propio, solo lleva la vocal que tenga al lado.\nShin (שׁ): suena como 'sh' cuando el punto está a la DERECHA (שׁ).\nSi el punto está a la IZQUIERDA (שׂ), suena como 's'.\nLamed (ל): suena como 'l' y es la letra más alta del renglón, sobresale hacia arriba.\n¡Memoriza sus formas y sonidos!"
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "El truco del punto de Shin",
        "detail": "Shin tiene dos versiones según dónde esté el punto:\nשׁ (punto a la derecha) → sonido 'SH' (como en 'shalom').\nשׂ (punto a la izquierda) → sonido 'S' (como en 'sabio').\nPara no confundirte, recuerda: el punto a la derecha brilla como una 'sh' (shhh).\nEl punto a la izquierda es más suave, como una 's'.\n¡Practica con estas palabras: שָׁלוֹם (shalom) y שַׂר (sar, príncipe)!"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: leer de derecha a izquierda",
        "problemLatex": "Lee la palabra hebrea: שָׁלוֹם",
        "stepsLatex": [
          "Paso 1: Identifica la primera letra desde la derecha: שׁ (Shin con punto a la derecha) suena 'sh'.",
          "Paso 2: La siguiente letra es ל (Lamed) suena 'l'.",
          "Paso 3: Luego וֹ (Vav con jolam) suena 'o'.",
          "Paso 4: Finalmente ם (Mem final) suena 'm'.",
          "Paso 5: Une los sonidos: sh + l + o + m = shalom."
        ],
        "finalAnswerLatex": "La palabra שָׁלוֹם se lee 'shalom' (paz)."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: distinguir שׁ y שׂ",
        "problemLatex": "¿Cómo se lee la palabra שַׂר? (pista: la primera letra tiene el punto a la izquierda)",
        "stepsLatex": [
          "Paso 1: Observa la primera letra desde la derecha: שׂ (Shin con punto a la izquierda) suena 's'.",
          "Paso 2: La siguiente letra es ר (Resh) suena 'r'.",
          "Paso 3: La vocal bajo שׂ es pataj (ַ) que suena 'a'.",
          "Paso 4: Une los sonidos: s + a + r = sar."
        ],
        "finalAnswerLatex": "La palabra שַׂר se lee 'sar' (príncipe o ministro)."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir el punto de Shin",
      "wrongLatex": "Leer שׁ (punto derecha) como 's' y שׂ (punto izquierda) como 'sh'.",
      "rightTitle": "Forma correcta: el punto a la derecha es 'sh'",
      "rightLatex": "שׁ (punto derecha) = 'sh' ; שׂ (punto izquierda) = 's'.",
      "whyItHappens": "Es fácil confundirse porque en español no tenemos dos letras para esos sonidos. Solo recuerda: el punto a la derecha brilla como una 'sh'."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cómo se lee la letra שׁ (Shin con punto a la derecha)?",
      "options": [
        "Suena 's'",
        "Suena 'sh'",
        "Es silenciosa"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! El punto a la derecha indica sonido 'sh'.",
      "retryFeedback": "Casi. Recuerda: el punto a la derecha brilla como 'sh'."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿En qué dirección se lee el hebreo?",
        "options": [
          "De izquierda a derecha",
          "De derecha a izquierda",
          "De arriba a abajo"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! El hebreo siempre se lee de derecha a izquierda.",
        "retryFeedback": "Pista: es al revés que en español."
      },
      {
        "prompt": "⚡ ¿Qué letra es silenciosa y solo lleva la vocal?",
        "options": [
          "Shin (שׁ)",
          "Lamed (ל)",
          "Alef (א)"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Correcto! Alef (א) es silenciosa y adopta la vocal que lleva.",
        "retryFeedback": "Intenta de nuevo: Alef no tiene sonido propio."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya lees hebreo como un experto.",
      "¡Fantástico! Estás dominando el Alef-Bet.",
      "¡Sigue así! Cada letra te acerca a la meta."
    ],
    "funErrorMessages": [
      "¡No te rindas! Repasa el truco del punto.",
      "¡Tú puedes! Vuelve a intentarlo con calma.",
      "¡Ánimo! La práctica hace al maestro."
    ]
  },
  "tema-heb-sofit": {
    "topicId": "tema-heb-sofit",
    "realWorldHook": "¿Sabías que en hebreo algunas letras se ponen su \"saco largo\" cuando llegan al final de una palabra? ¡Como si se despidieran con estilo! Hoy descubriremos las 5 letras Sofit y cómo no confundirlas con sus primas parecidas.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en שָׁלוֹם (Shalom) la última letra parece un cuadradito y no una M normal? ¿Es otra letra?",
      "profeExplain": "¡Exacto, Mateo! Esa letra cuadrada es ם (Mem Sofit), la forma final de מ (Mem). En el gráfico ves que מ (media) → ם (final), y que ם cuadrada se confunde con ס redonda (Samej). Pero solo cambian de forma al final; su sonido es el mismo: M.",
      "mateoAha": "¡Aha! Entonces ם es M aunque parezca cuadrada, y ס es S porque es redonda. ¡Y las Sofit son como el saco largo de despedida!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=5+LETRAS+SOFIT+%28FINALES%29&title=%D7%9A+%D7%9D+%D7%9F+%D7%A3+%D7%A5&left=%D7%9E+%28media%29+%E2%86%92+%D7%9D+%28final%29&right=%D7%9D+cuadrada+vs.+%D7%A1+redonda&footer=Solo+cambian+de+forma+al+final%3B+su+sonido+es+el+mismo&rtl=1",
    "visualDiagramCaption": "Las 5 letras Sofit: ך, ם, ן, ף, ץ. La ם es cuadrada (M) y la ס es redonda (S).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "¿Qué son las letras Sofit?",
        "detail": "En hebreo, cinco letras cambian de forma cuando están al final de una palabra. Se llaman Sofit (סופית), que significa 'final'.\nLas cinco son: כ → ך, מ → ם, נ → ן, פ → ף, צ → ץ.\nSu sonido no cambia, solo su forma. Es como si al despedirse se pusieran un saco largo."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Las 5 parejas y sus formas finales",
        "detail": "Kaf (כ) se convierte en ך (Kaf Sofit).\nMem (מ) se convierte en ם (Mem Sofit).\nNun (נ) se convierte en ן (Nun Sofit).\nPe (פ) se convierte en ף (Pe Sofit).\nTsadi (צ) se convierte en ץ (Tsadi Sofit).\nCada una tiene su versión final, que solo se usa al cerrar la palabra."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Trampas visuales: Bet/Kaf y He/Jet",
        "detail": "Bet (ב) tiene un talón derecho, mientras que Kaf (כ) es curva. ¡No las confundas!\nHe (ה) tiene una abertura arriba, mientras que Jet (ח) es cerrada. ¡Ojo con la apertura!\nAdemás, ם (Mem Sofit) es cuadrada y ס (Samej) es redonda. Suenan diferente: M vs S."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: identificar la letra final",
        "problemLatex": "En la palabra שָׁלוֹם (Shalom), ¿qué letra es la última a la izquierda y cómo se llama?",
        "stepsLatex": [
          "La palabra שָׁלוֹם se lee de derecha a izquierda: ש (Shin), ל (Lamed), ו (Vav), ם (Mem Sofit).",
          "La última letra a la izquierda es ם, que es la forma final de מ (Mem).",
          "Se llama Mem Sofit y suena como M."
        ],
        "finalAnswerLatex": "La última letra es ם (Mem Sofit), que suena M."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: distinguir letras parecidas",
        "problemLatex": "Observa las letras: ם y ס. ¿Cuál es Mem Sofit (M) y cuál es Samej (S)? ¿En qué se diferencian visualmente?",
        "stepsLatex": [
          "ם es cuadrada y tiene un trazo recto en la parte superior derecha; es Mem Sofit (M).",
          "ס es redonda y cerrada; es Samej (S).",
          "Aunque ambas son cerradas, la forma cuadrada vs. redonda es la clave."
        ],
        "finalAnswerLatex": "ם = Mem Sofit (M), ס = Samej (S). La diferencia es cuadrada vs. redonda."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir ם con ס",
      "wrongLatex": "Creer que ם (cuadrada) es Samej (S) y que ס (redonda) es Mem (M).",
      "rightTitle": "Forma correcta: ם es Mem Sofit (M) y ס es Samej (S)",
      "rightLatex": "ם (cuadrada) = M final; ס (redonda) = S.",
      "whyItHappens": "Porque ambas son cerradas y parecidas, pero la forma (cuadrada vs. redonda) y el sonido (M vs. S) las distinguen."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estas letras es la forma final de מ (Mem)?",
      "options": [
        "ס",
        "ם",
        "מ"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! ם es Mem Sofit, la forma final de מ.",
      "retryFeedback": "Pista: Mem Sofit es cuadrada, no redonda. ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué letra tiene una abertura arriba: ה (He) o ח (Jet)?",
        "options": [
          "ה (He)",
          "ח (Jet)",
          "Ambas son cerradas"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! He (ה) tiene una abertura arriba, Jet (ח) es cerrada.",
        "retryFeedback": "Pista: He es como una ventanita abierta arriba. ¡Vuelve a intentar!"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas las letras Sofit.",
      "¡Excelente! Ahora puedes despedir palabras con estilo.",
      "¡Bravo! Las trampas visuales no son problema para ti."
    ],
    "funErrorMessages": [
      "¡Ánimo! Revisa la forma de las letras y vuelve a intentar.",
      "No te preocupes, las letras parecidas son tramposas. ¡Sigue practicando!",
      "¡Tú puedes! Recuerda: cuadrada vs. redonda, abierta vs. cerrada."
    ]
  },
  "tema-heb-begadkefat": {
    "topicId": "tema-heb-begadkefat",
    "realWorldHook": "¿Sabías que en hebreo algunas letras cambian de sonido como si tuvieran un interruptor de fuerza? Es como cuando en Bolivia pides un \"sándwich\" y te dan \"sánguche\"... ¡pero con reglas claras! Hoy aprenderás a usar el punto Dagesh para saber si suena fuerte o suave.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces la letra Bet suena como B y otras como V? ¿Es que está enojada?",
      "profeExplain": "¡No, Mateo! Es por el punto Dagesh. Mira el gráfico: בּ con punto suena B, pero ב sin punto suena V. Lo mismo pasa con כּ = K y כ = J, y con פּ = P y פ = F. El punto Dagesh adentro endurece el sonido, como una vitamina que le da fuerza a la consonante.",
      "mateoAha": "¡Ah! Entonces el puntito adentro es como un músculo extra: si está, la letra suena fuerte; si no, suena suave."
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=BEGADKEFAT+Y+DAGESH&title=%D7%91%D6%BC+%2F+%D7%91+%C2%B7+%D7%9B%D6%BC+%2F+%D7%9B+%C2%B7+%D7%A4%D6%BC+%2F+%D7%A4&left=%D7%91%D6%BC+%3D+B+%C2%B7+%D7%9B%D6%BC+%3D+K+%C2%B7+%D7%A4%D6%BC+%3D+P&right=%D7%91+%3D+V+%C2%B7+%D7%9B+%3D+J+%C2%B7+%D7%A4+%3D+F&footer=El+punto+Dagesh+adentro+endurece+el+sonido&rtl=1",
    "visualDiagramCaption": "Letras Begadkefat: el punto Dagesh adentro endurece בּ (B), כּ (K) y פּ (P).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Identifica las letras Begadkefat",
        "detail": "Las letras Begadkefat son seis: ב (Bet), ג (Guimel), ד (Dalet), כ (Kaf), פ (Pe) y ת (Tav).\nPero hoy nos enfocamos en tres: ב, כ, פ.\nCada una puede sonar de dos maneras según lleve o no el punto Dagesh.\nEl punto Dagesh siempre va DENTRO de la letra, como un lunar en la barriga."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Con Dagesh: sonido fuerte",
        "detail": "Si ves el punto adentro, la letra suena fuerte:\nבּ = B (como en 'bolivia')\nכּ = K (como en 'kilo')\nפּ = P (como en 'papa')\nRecuerda: el punto Dagesh es como una vitamina que le da fuerza a la consonante."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Sin Dagesh: sonido suave",
        "detail": "Si NO ves el punto adentro, la letra suena suave:\nב = V (como en 'vaca')\nכ = J (como en 'jirafa')\nפ = F (como en 'foca')\nOjo: no confundas el Dagesh con la vocal Jolam, que va ARRIBA de la letra, no adentro."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "¿Cómo suena la letra בּ? ¿Y la letra ב?",
        "stepsLatex": [
          "La letra בּ tiene un punto Dagesh adentro, entonces suena fuerte: B.",
          "La letra ב no tiene punto adentro, entonces suena suave: V."
        ],
        "finalAnswerLatex": "בּ = B (fuerte) y ב = V (suave)."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "En la palabra כֶּלֶב (kelev, perro), ¿cómo suena la כ? ¿Y en la palabra כֶּסֶף (kesef, dinero)?",
        "stepsLatex": [
          "En כֶּלֶב, la כ tiene punto Dagesh adentro, entonces suena K: kelev.",
          "En כֶּסֶף, la כ también tiene punto Dagesh adentro, entonces suena K: kesef.",
          "Si no tuviera punto, sonaría J: jelav, jesef (pero esas no son palabras correctas)."
        ],
        "finalAnswerLatex": "En ambas palabras la כ suena K porque tiene Dagesh."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Confundir el Dagesh (punto adentro) con el Jolam (punto arriba): pensar que בֹ suena B.",
      "rightTitle": "Forma correcta",
      "rightLatex": "El Dagesh va adentro: בּ = B. El Jolam va arriba: בֹ = vo (con sonido V).",
      "whyItHappens": "Porque ambos son puntitos, pero están en lugares distintos: el Dagesh endurece la consonante, el Jolam es una vocal que no cambia el sonido de la consonante."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cómo suena la letra פּ (con Dagesh)?",
      "options": [
        "Suena F",
        "Suena P",
        "Suena V"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! El Dagesh adentro la hace sonar fuerte: P.",
      "retryFeedback": "Recuerda: con Dagesh, פּ suena P; sin Dagesh, פ suena F."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cómo suena la letra כ sin Dagesh?",
        "options": [
          "Suena K",
          "Suena J",
          "Suena B"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Sin Dagesh, כ suena J (como en 'jirafa').",
        "retryFeedback": "Pista: sin el punto adentro, la כ se vuelve suave y suena J."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas el poder del Dagesh.",
      "¡Excelente! Ahora puedes distinguir sonidos fuertes y suaves.",
      "¡Sigue así! El hebreo se te está haciendo fácil."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa dónde está el puntito: ¿adentro o arriba?",
      "¡Ánimo! Recuerda: Dagesh adentro = sonido fuerte.",
      "¡Tú puedes! Vuelve a mirar el gráfico y prueba de nuevo."
    ]
  },
  "tema-heb-niqqud": {
    "topicId": "tema-heb-niqqud",
    "realWorldHook": "¿Sabías que en hebreo las vocales son como pequeños puntos y rayitas que se ponen alrededor de las letras? ¡Son como la música que le da voz al esqueleto de las palabras! Hoy aprenderás a leerlos y a descubrir el secreto del punto Dagesh.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué algunas letras tienen un punto adentro y otras un punto arriba? ¿No se confunden?",
      "profeExplain": "¡Muy buena pregunta, Mateo! Mira el gráfico: las vocales Niqqud se escriben alrededor de la consonante. Por ejemplo, la letra Alef con Pataj (ָ) suena 'A', con Segol (ֶ) suena 'E', con Jirik (ִ) suena 'I' y con Jolam (ֹ) suena 'O'. El punto Dagesh va adentro de la letra y la hace fuerte, como en Bet (בּ) que suena 'B'. Primero lees la consonante y luego su vocal, como dice el pie del gráfico: 'Primero lee la consonante y luego su vocal'.",
      "mateoAha": "¡Aha! Entonces el punto adentro es Dagesh (hace fuerte la letra) y el punto arriba es Jolam (suena O). ¡No son lo mismo!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=VOCALES+NIQQUD&title=%D7%90%D6%B8+%D7%90%D6%B7+%C2%B7+%D7%90%D6%B6+%D7%90%D6%B5+%C2%B7+%D7%90%D6%B4+%C2%B7+%D7%90%D6%B9+%C2%B7+%D7%90%D6%BB&left=A+%28T%29+%C2%B7+E+%28..%29&right=I+%28.%29+%C2%B7+O+%28punto+arriba%29&footer=Primero+lee+la+consonante+y+luego+su+vocal&rtl=1",
    "visualDiagramCaption": "Vocales Niqqud: se escriben alrededor de la consonante; primero se pronuncia la consonante y luego su vocal.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Las vocales Niqqud: puntos y rayitas",
        "detail": "Las vocales en hebreo se llaman Niqqud y son signos pequeños que se colocan debajo o arriba de las consonantes.\n\nCada vocal tiene su propio símbolo:\nA = ָ (Pataj) o ַ (Pataj) — una rayita debajo\nE = ֵ (Tzere) o ֶ (Segol) — dos puntos debajo\nI = ִ (Jirik) — un punto debajo\nO = ֹ (Jolam) — un punto arriba\n\nRecuerda: primero lees la consonante y luego su vocal. Por ejemplo, ב + ַ = 'Ba'."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "El punto Dagesh: endurece la letra",
        "detail": "El Dagesh es un punto que va adentro de la consonante y cambia su sonido para hacerlo más fuerte.\n\nAsí funciona:\nבּ = B (con Dagesh) vs ב = V (sin Dagesh)\nכּ = K (con Dagesh) vs כ = J (sin Dagesh)\nפּ = P (con Dagesh) vs פ = F (sin Dagesh)\n\nEl Dagesh no es una vocal, es una marca dentro de la letra que indica que se pronuncia con más fuerza."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "No confundas Dagesh con Jolam",
        "detail": "El Dagesh va adentro de la letra (como en בּ) y la hace fuerte.\nEl Jolam va arriba de la letra (como en בֹ) y suena 'O'.\n\nEjemplo: בַּיִת (Bayit = casa) lleva Dagesh en la Bet (בּ) y Pataj (ַ) debajo, por eso suena 'Ba'.\nSi ves un punto arriba, es Jolam (O); si está adentro, es Dagesh (letra fuerte).\n\n¡Ojo! No los mezcles."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: leer una sílaba",
        "problemLatex": "¿Cómo se pronuncia la combinación בַּ?",
        "stepsLatex": [
          "Identifica la consonante: ב (Bet).",
          "Mira si tiene Dagesh: בּ tiene un punto adentro, así que suena 'B'.",
          "Mira la vocal debajo: ַ (Pataj) suena 'A'.",
          "Une consonante + vocal: B + A = 'Ba'."
        ],
        "finalAnswerLatex": "Se pronuncia 'Ba'."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: palabra con Dagesh y Niqqud",
        "problemLatex": "Lee la palabra בַּיִת (Bayit). ¿Cuál es su pronunciación y significado?",
        "stepsLatex": [
          "Primera letra: בּ (Bet con Dagesh) suena 'B'.",
          "Vocal debajo: ַ (Pataj) suena 'A' → 'Ba'.",
          "Segunda letra: י (Yod) suena 'Y'.",
          "Vocal debajo: ִ (Jirik) suena 'I' → 'Yi'.",
          "Tercera letra: ת (Tav) suena 'T'.",
          "Unimos: Ba-yi-t → 'Bayit'.",
          "Significado: casa."
        ],
        "finalAnswerLatex": "בַּיִת se pronuncia 'Bayit' y significa 'casa'."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Confundir el punto Dagesh (adentro) con Jolam (arriba) y leer בּ como 'Bo' en lugar de 'B'.",
      "rightTitle": "Forma correcta",
      "rightLatex": "El Dagesh (בּ) solo endurece la letra: suena 'B'. El Jolam (בֹ) es un punto arriba y suena 'O'.",
      "whyItHappens": "Porque ambos son puntos, pero están en lugares distintos: uno dentro de la letra y otro arriba. ¡Fíjate bien en la posición!"
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué vocal representa el símbolo ָ (rayita debajo)?",
      "options": [
        "A",
        "E",
        "I"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! La rayita debajo es Pataj y suena 'A'.",
      "retryFeedback": "Casi. Revisa: la rayita debajo se llama Pataj y suena como la 'a' de casa."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué hace el Dagesh en la letra בּ?",
        "options": [
          "La hace sonar 'V'",
          "La hace sonar 'B'",
          "La hace sonar 'O'"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! El Dagesh endurece la Bet y la hace sonar 'B'.",
        "retryFeedback": "Pista: el Dagesh es un punto adentro que hace fuerte la letra. Bet con Dagesh suena 'B'."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya estás leyendo los puntos y rayitas como un experto.",
      "¡Genial! El Dagesh y las vocales ya no tienen secretos para ti.",
      "¡Sigue así! Cada punto y rayita te acerca a leer hebreo con fluidez."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa la posición del punto: adentro es Dagesh, arriba es Jolam.",
      "¡Tú puedes! Recuerda: primero la consonante, luego la vocal.",
      "¡Ánimo! Con práctica, los Niqqud se vuelven muy fáciles de reconocer."
    ]
  },
  "tema-heb-sheva": {
    "topicId": "tema-heb-sheva",
    "realWorldHook": "¿Sabías que en hebreo hay un signo que a veces suena y a veces no? ¡Es como un semáforo que a veces está en verde y a veces en rojo! Hoy aprenderás a leer el Shevá (אְ) y a no confundirte nunca más.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces veo dos puntitos debajo de una letra y otras veces no suenan? ¿Qué significan?",
      "profeExplain": "¡Excelente pregunta, Mateo! Esos dos puntitos verticales son el Shevá. Cuando está al inicio de una palabra, como en שְׁמַע (She-má), suena como una 'e' muy cortita. Pero cuando está al final de una sílaba, como en בְּרֵאשִׁית (Be-reshit), es mudo y solo cierra la sílaba. ¡Es como una pausa para respirar entre consonantes!",
      "mateoAha": "¡Ah, ya entendí! El Shevá al inicio suena 'e' corta, y al final de sílaba es mudo. ¡Como un semáforo que a veces está verde y a veces rojo!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=S%C3%8DLABAS+Y+EL+SHEV%C3%81+%28%D7%90%D6%B0%29&title=%D7%A9%D6%B0%D7%81%D7%9E%D6%B7%D7%A2+%C2%B7+%D7%91%D6%B0%D6%BC%D7%A8%D6%B5%D7%90%D7%A9%D6%B4%D7%81%D7%99%D7%AA&left=Shev%C3%A1+vocal+al+inicio+%3D+e&right=Shev%C3%A1+mudo+cierra+s%C3%ADlaba&footer=Dos+puntos+verticales+debajo+de+la+letra&rtl=1",
    "visualDiagramCaption": "El Shevá (dos puntos verticales): al inicio suena \"e\" corta (como en בְּרֵאשִׁית) y cerrando sílaba es mudo.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "¿Qué es el Shevá?",
        "detail": "El Shevá son dos puntos verticales (אְ) que se colocan debajo de una letra hebrea.\nEs un signo muy común y tiene dos funciones: puede sonar como una 'e' muy corta o puede ser completamente mudo.\nPara saber cuál es cuál, mira dónde está ubicado dentro de la palabra."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Shevá vocal: suena 'e' corta",
        "detail": "Cuando el Shevá está al inicio de una palabra, suena como una 'e' muy corta.\nPor ejemplo, en שְׁמַע (She-má = Escucha), la Shin (ש) lleva Shevá al inicio, y se lee 'She'.\nOtro ejemplo: בְּרֵאשִׁית (Be-reshit = En el principio), la Bet (ב) lleva Shevá al inicio y suena 'Be'.\nEs como una vocal rápida que ayuda a pronunciar la consonante."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Shevá mudo: cierra sílaba",
        "detail": "Cuando el Shevá está al final de una sílaba, no suena; solo indica que la consonante cierra la sílaba.\nPor ejemplo, en מַלְכָּה (Mal-ká = Reina), la Lamed (ל) lleva Shevá mudo, y la sílaba es 'Mal'.\nOtro ejemplo: בְּרֵאשִׁית (Be-reshit), la Alef (א) lleva Shevá mudo, y la sílaba es 're' (la Alef no suena, pero el Shevá indica que la sílaba termina ahí).\nEs como un silencio que separa consonantes."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Lee la palabra שְׁמַע (She-má). ¿El Shevá de la primera letra suena o es mudo?",
        "stepsLatex": [
          "La palabra שְׁמַע tiene tres letras: Shin (ש), Mem (מ), Ayin (ע).",
          "La primera letra, Shin, lleva Shevá debajo: שְׁ.",
          "El Shevá está al inicio de la palabra, por lo tanto es vocal y suena como 'e' corta.",
          "Así que la sílaba inicial es 'She'."
        ],
        "finalAnswerLatex": "El Shevá de שְׁמַע suena como 'e' corta: She-má."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "En la palabra בְּרֵאשִׁית (Be-reshit), identifica dónde hay Shevá vocal y dónde hay Shevá mudo. Explica por qué.",
        "stepsLatex": [
          "La palabra בְּרֵאשִׁית tiene las letras Bet (ב), Resh (ר), Alef (א), Shin (ש), Yod (י), Tav (ת).",
          "La Bet (ב) lleva Shevá al inicio de la palabra: בְּ. Es Shevá vocal, suena 'e' corta: 'Be'.",
          "La Alef (א) lleva Shevá debajo: אְ. Pero está después de la Resh (ר) y antes de la Shin (ש), cerrando la sílaba 're'. Es Shevá mudo, no suena.",
          "Por eso la palabra se divide en sílabas: Be-re-shit. El Shevá de Bet suena, el de Alef no."
        ],
        "finalAnswerLatex": "En בְּרֵאשִׁית: Shevá vocal en Bet (suena 'e'), Shevá mudo en Alef (no suena)."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Confundir el Shevá (dos puntos verticales) con el Tzere (dos puntos horizontales). Por ejemplo, leer בְּרֵאשִׁית como 'Be-reshit' está bien, pero leer שְׁמַע como 'Shamá' (con 'a') sería un error.",
      "rightTitle": "Forma correcta",
      "rightLatex": "El Shevá son dos puntos verticales (אְ) y suena 'e' corta o es mudo. El Tzere son dos puntos horizontales (אֵ) y suena 'e' larga. En שְׁמַע, el Shevá de Shin suena 'e' corta: She-má.",
      "whyItHappens": "Es fácil confundirlos porque ambos son dos puntos, pero la orientación es clave: verticales = Shevá, horizontales = Tzere. ¡Fíjate bien en la dirección!"
    },
    "miniCheck": {
      "prompt": "⚡ Pregunta rápida: En la palabra שְׁמַע, ¿el Shevá de la primera letra suena o es mudo?",
      "options": [
        "Suena como 'e' corta",
        "Es mudo",
        "Suena como 'a'"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! El Shevá al inicio de la palabra suena como una 'e' muy corta.",
      "retryFeedback": "Casi... Recuerda: si el Shevá está al inicio de la palabra, suena 'e' corta. ¿Dónde está el Shevá en שְׁמַע?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Segunda pregunta: ¿Cuál es la diferencia entre Shevá y Tzere?",
        "options": [
          "Shevá son dos puntos verticales, Tzere dos horizontales",
          "Shevá suena 'a', Tzere suena 'e'",
          "No hay diferencia"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! La orientación de los puntos es la clave.",
        "retryFeedback": "Pista: mira la dirección de los puntos. Verticales vs horizontales."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! ¡Estás dominando el Shevá!",
      "¡Excelente! ¡Sigue así!"
    ],
    "funErrorMessages": [
      "¡No te preocupes! Repasa el paso y vuelve a intentar.",
      "¡Ánimo! Con práctica lo lograrás."
    ]
  },
  "tema-heb-lectura": {
    "topicId": "tema-heb-lectura",
    "realWorldHook": "¿Sabías que en hebreo se lee al revés que en español? ¡De derecha a izquierda! Hoy vas a leer tres palabras reales: Shalom (paz), Selah (pausa) y Emet (verdad). ¡Prepárate para descifrar el código!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué las letras hebreas están al revés? ¡Me confundo!",
      "profeExplain": "Tranquilo, Mateo. En hebreo leemos de derecha a izquierda. Mira el gráfico: שָׁלוֹם se lee Shalom (paz), סֶלָה es Selah (pausa) y אֱמֶת es Emet (verdad). Cada consonante con su vocal forma una sílaba, y si avanzas de derecha a izquierda, ¡ya lees hebreo real!",
      "mateoAha": "¡Ah! Entonces empiezo por la derecha: שָׁ (Sha), luego לוֹ (lo), luego ם (m). ¡Shalom! ¡Qué fácil!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=LECTURA+REAL&title=%D7%A9%D6%B8%D7%81%D7%9C%D7%95%D6%B9%D7%9D+%C2%B7+%D7%A1%D6%B6%D7%9C%D6%B8%D7%94+%C2%B7+%D7%90%D6%B1%D7%9E%D6%B6%D7%AA&left=Shalom+%3D+Paz&right=Emet+%3D+Verdad&footer=Selah+%3D+Pausa+y+medita+con+gozo&rtl=1",
    "visualDiagramCaption": "Lectura real: שָׁלוֹם (Shalom = paz), סֶלָה (Selah = pausa) y אֱמֶת (Emet = verdad).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Dirección de lectura",
        "detail": "En hebreo, las palabras se leen de DERECHA a IZQUIERDA.\n\nEjemplo: שָׁלוֹם\nPrimero lees la letra de más a la derecha: שָׁ (Sha).\nLuego la del medio: לוֹ (lo).\nAl final la de la izquierda: ם (m).\n\nAsí se forma: Sha-lo-m."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Consonante + vocal = sílaba",
        "detail": "Cada consonante hebrea lleva una vocal (puntitos o rayitas) que le da su sonido.\n\nPor ejemplo:\nשָׁ = Sha (shin con qamats)\nלוֹ = lo (lamed con holam)\nם = m (mem final, sin vocal)\n\nJuntos forman שָׁלוֹם (Shalom).\n\nSiempre une la consonante con su vocal para leer la sílaba."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Palabras reales",
        "detail": "Ya puedes leer tres palabras muy importantes:\n\nשָׁלוֹם = Sha-lo-m (Paz)\nסֶלָה = Se-la-h (Pausa reflexiva)\nאֱמֶת = E-me-t (Verdad)\n\nRecuerda: la letra ה (he) al final a veces es muda, solo suena la vocal anterior.\n\n¡Practica leerlas de derecha a izquierda!"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Lee la palabra סֶלָה (Selah) paso a paso.",
        "stepsLatex": [
          "Empieza por la derecha: סֶ = Se (samej con segol).",
          "Sigue con לָ = la (lamed con qamats).",
          "Termina con ה = h (he, que es muda).",
          "Une las sílabas: Se-la-h."
        ],
        "finalAnswerLatex": "סֶלָה = Se-la-h (Pausa reflexiva)"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Lee la palabra אֱמֶת (Emet) y descifra su significado.",
        "stepsLatex": [
          "Empieza por la derecha: אֱ = E (alef con segol).",
          "Sigue con מֶ = me (mem con segol).",
          "Termina con ת = t (tav).",
          "Une las sílabas: E-me-t.",
          "Significado: Verdad."
        ],
        "finalAnswerLatex": "אֱמֶת = E-me-t (Verdad)"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Leer שָׁלוֹם de izquierda a derecha: ם (m) + לוֹ (lo) + שָׁ (Sha) = m-lo-Sha (¡sin sentido!)",
      "rightTitle": "Forma correcta",
      "rightLatex": "Leer de derecha a izquierda: שָׁ (Sha) + לוֹ (lo) + ם (m) = Sha-lo-m (Shalom = Paz)",
      "whyItHappens": "Estamos acostumbrados a leer de izquierda a derecha en español, pero el hebreo va al revés. ¡Solo hay que cambiar el chip!"
    },
    "miniCheck": {
      "prompt": "⚡ ¿En qué dirección se lee el hebreo?",
      "options": [
        "De izquierda a derecha",
        "De derecha a izquierda",
        "De arriba hacia abajo"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! El hebreo se lee de derecha a izquierda, como en שָׁלוֹם (Shalom).",
      "retryFeedback": "Casi... Recuerda que en hebreo empezamos por la letra que está más a la derecha."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cómo se lee la palabra סֶלָה?",
        "options": [
          "Se-la-h",
          "Ha-le-Se",
          "Sel-ha"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! סֶ (Se) + לָ (la) + ה (h) = Se-la-h.",
        "retryFeedback": "Pista: empieza por la derecha: סֶ = Se, luego לָ = la, y ה = h."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! ¡Ya lees hebreo como un experto!",
      "¡Shalom! ¡Sigue así, campeón!",
      "¡Emet! ¡Estás en la verdad del hebreo!"
    ],
    "funErrorMessages": [
      "¡No te rindas! Recuerda: derecha a izquierda.",
      "¡Tú puedes! Practica un poco más y lo dominarás.",
      "¡Ánimo! Cada error es un paso más para aprender."
    ]
  },
  "tema-heb-vocab": {
    "topicId": "tema-heb-vocab",
    "realWorldHook": "¿Sabías que cuando saludas con un \"¡Buenos días!\" en hebreo estás usando las mismas palabras que Moisés y David? En Bolivia, si un amigo israelí te dice \"Boker Tov\", te está deseando un buen día con palabras de hace 3.000 años. ¡Aprende a responder con \"Todá Rabá\" y sorprende a todos!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en hebreo se dice \"Boker Tov\" y no \"Tov Boker\"? ¡Suena al revés!",
      "profeExplain": "¡Muy buena pregunta, Mateo! En hebreo el adjetivo \"bueno\" (טוֹב, Tov) siempre va DESPUÉS del sustantivo \"mañana\" (בֹּקֶר, Boker). Por eso decimos בֹּקֶר טוֹב (Boker Tov) = Buenos días, y תּוֹדָה רַבָּה (Todá Rabá) = Muchas gracias. Así que cuando quieras agradecer, di \"Todá Rabá\" y no \"Rabá Todá\".",
      "mateoAha": "¡Ah, ya entendí! Primero el sustantivo y luego el adjetivo: Boker Tov. Y para agradecer, Todá Rabá. ¡Es como armar un tren con el vagón al final!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=VOCABULARIO+B%C3%8DBLICO+Y+MODERNO&title=%D7%91%D6%B9%D6%BC%D7%A7%D6%B6%D7%A8+%D7%98%D7%95%D6%B9%D7%91+%C2%B7+%D7%AA%D6%BC%D7%95%D6%B9%D7%93%D6%B8%D7%94&left=Boker+Tov+%3D+Buenos+d%C3%ADas&right=Tod%C3%A1+Rab%C3%A1+%3D+Muchas+gracias&footer=Or+%28%D7%90%D7%95%D6%B9%D7%A8%29+%3D+Luz+%C2%B7+Mayim+%28%D7%9E%D6%B7%D7%99%D6%B4%D7%9D%29+%3D+Agua&rtl=1",
    "visualDiagramCaption": "Vocabulario hebreo: בֹּקֶר טוֹב (Boker Tov = buenos días) y תּוֹדָה רַבָּה (Todá Rabá = muchas gracias).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El orden hebreo: sustantivo + adjetivo",
        "detail": "En hebreo, el adjetivo descriptivo va DESPUÉS del sustantivo.\nPor ejemplo: \"mañana\" (בֹּקֶר, Boker) + \"buena\" (טוֹב, Tov) = בֹּקֶר טוֹב (Boker Tov) = Buenos días.\nSi lo pones al revés (Tov Boker) suena raro, como decir \"buena mañana\" en español pero al revés.\nRecuerda: primero el sustantivo, luego el adjetivo que lo describe."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Palabras clave: Boker, Tov, Todá, Rabá",
        "detail": "בֹּקֶר (Boker) = mañana.\nטוֹב (Tov) = bueno/buena.\nתּוֹדָה (Todá) = gracias.\nרַבָּה (Rabá) = mucha/muchas.\nAsí: בֹּקֶר טוֹב (Boker Tov) = Buenos días.\nתּוֹדָה רַבָּה (Todá Rabá) = Muchas gracias.\n¡Memoriza estas cuatro palabras y ya puedes saludar y agradecer!"
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "No confundas: Todá vs. Bevakashá",
        "detail": "תּוֹדָה (Todá) = gracias.\nבְּבַקָּשָׁה (Bevakashá) = por favor.\nSon palabras diferentes.\nUsa Todá Rabá para agradecer.\nUsa Bevakashá para pedir algo con cortesía.\nEjemplo: \"Bevakashá, ¿me pasas el pan?\" y luego \"Todá Rabá\"."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: orden correcto",
        "problemLatex": "¿Cómo se dice \"Buenos días\" en hebreo? Ordena correctamente las palabras: טוֹב (Tov) y בֹּקֶר (Boker).",
        "stepsLatex": [
          "Identifica el sustantivo: בֹּקֶר (Boker) = mañana.",
          "Identifica el adjetivo: טוֹב (Tov) = bueno.",
          "En hebreo el adjetivo va después del sustantivo: בֹּקֶר טוֹב (Boker Tov)."
        ],
        "finalAnswerLatex": "בֹּקֶר טוֹב (Boker Tov) = Buenos días."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: agradecer en una compra",
        "problemLatex": "Vas a una tienda en Israel y compras un pan por 5 Bs. El vendedor te da el pan y tú quieres agradecer con \"Muchas gracias\". ¿Qué frase usas?",
        "stepsLatex": [
          "Para agradecer, usamos la palabra תּוֹדָה (Todá) = gracias.",
          "Para decir \"muchas\", añadimos רַבָּה (Rabá) = mucha/muchas.",
          "El orden es sustantivo + adjetivo: תּוֹדָה רַבָּה (Todá Rabá).",
          "No confundas con בְּבַקָּשָׁה (Bevakashá) = por favor, que se usa para pedir."
        ],
        "finalAnswerLatex": "תּוֹדָה רַבָּה (Todá Rabá) = Muchas gracias."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: invertir el orden",
      "wrongLatex": "טוֹב בֹּקֶר (Tov Boker) = \"Buenos mañana\" (incorrecto)",
      "rightTitle": "Forma correcta: sustantivo + adjetivo",
      "rightLatex": "בֹּקֶר טוֹב (Boker Tov) = Buenos días (correcto)",
      "whyItHappens": "En español decimos \"buenos días\" (adjetivo primero), pero en hebreo el adjetivo va después del sustantivo. ¡Es solo cuestión de acostumbrarse al orden!"
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cómo se dice \"Buenos días\" correctamente en hebreo?",
      "options": [
        "טוֹב בֹּקֶר (Tov Boker)",
        "בֹּקֶר טוֹב (Boker Tov)",
        "תּוֹדָה רַבָּה (Todá Rabá)"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! En hebreo el adjetivo טוֹב (Tov) va después del sustantivo בֹּקֶר (Boker).",
      "retryFeedback": "Recuerda: primero el sustantivo (mañana) y luego el adjetivo (bueno)."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué significa תּוֹדָה רַבָּה (Todá Rabá)?",
        "options": [
          "Por favor",
          "Buenos días",
          "Muchas gracias"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Muy bien! תּוֹדָה (Todá) = gracias, רַבָּה (Rabá) = muchas.",
        "retryFeedback": "Pista: Todá se usa para agradecer, no para pedir."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya puedes saludar y agradecer en hebreo como un experto.",
      "¡Excelente! Estás usando las mismas raíces del hebreo bíblico.",
      "¡Muy bien! Sigue practicando y pronto hablarás como en los tiempos bíblicos."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Repasa el orden: sustantivo + adjetivo.",
      "¡Ánimo! La práctica hace al maestro. Vuelve a intentarlo.",
      "¡Casi! Recuerda que en hebreo el adjetivo va después del sustantivo."
    ]
  },
  "tema-heb-prefijos": {
    "topicId": "tema-heb-prefijos",
    "realWorldHook": "¿Sabías que en hebreo no existen palabras separadas para decir 'el', 'y', 'en' o 'para'? ¡Se pegan directamente al inicio de la palabra como si fueran imanes! Es como si en lugar de decir 'el libro', dijeras 'ellibro' de corrido. ¡Increíble, no?",
    "comic": {
      "mateoAsk": "Profe, ¿cómo puedo decir 'el libro' en hebreo si no hay una palabra para 'el'?",
      "profeExplain": "¡Exacto, Mateo! En hebreo, el artículo 'el/la' es הַ־ (ja) y se pega al inicio de la palabra. Por ejemplo, סֵפֶר (séfer) significa 'libro', y הַסֵּפֶר (haséfer) es 'el libro'. También tenemos וְ־ (ve) para 'y', בְּ־ (be) para 'en', y לְ־ (le) para 'a/para'. Todos son prefijos inseparables que se unen directamente a la palabra, como vagones de tren.",
      "mateoAha": "¡Ah, ya entendí! Los prefijos son como pegatinas que se adhieren al principio de la palabra y cambian su significado. ¡No hay que buscar palabras separadas!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=4+PREFIJOS+INSEPARABLES&title=%D7%94%D6%B7+%C2%B7+%D7%95%D6%B0+%C2%B7+%D7%91%D6%B0%D6%BC+%C2%B7+%D7%9C%D6%B0&left=%D7%94%D6%B7%D6%BE+%28el%2Fla%29+%C2%B7+%D7%95%D6%B0%D6%BE+%28y%29&right=%D7%91%D6%B0%D6%BC%D6%BE+%28en%29+%C2%B7+%D7%9C%D6%B0%D6%BE+%28a%2Fpara%29&footer=Se+pegan+directo+al+inicio+derecho+de+la+palabra&rtl=1",
    "visualDiagramCaption": "Prefijos inseparables: הַ־ (el/la), וְ־ (y), בְּ־ (en) y לְ־ (a/para).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El prefijo הַ־ (el/la)",
        "detail": "El artículo definido 'el/la' en hebreo es הַ־ (se pronuncia 'ja' con j suave).\nSe escribe con la letra he (ה) y una pataj (ַ) debajo, seguido de un guion.\nSiempre se pega al inicio de la palabra, sin espacio.\nEjemplo: סֵפֶר (séfer = libro) → הַסֵּפֶר (haséfer = el libro).\nFíjate que la letra samej (ס) lleva un daguesh (punto) porque cambia su sonido al estar después del prefijo."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Los prefijos וְ־ (y), בְּ־ (en), לְ־ (a/para)",
        "detail": "Cada uno tiene su propia vocalización y se pega igual que el artículo:\nוְ־ (ve) = 'y'. Ejemplo: וְסֵפֶר (veséfer = y libro).\nבְּ־ (be) = 'en'. Ejemplo: בְּבַיִת (bebáyit = en casa).\nלְ־ (le) = 'a/para'. Ejemplo: לְסֵפֶר (leséfer = para libro).\nTodos son prefijos inseparables: no se escriben como palabras aparte."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "¿Cómo se combinan?",
        "detail": "Puedes combinar varios prefijos en una misma palabra.\nPor ejemplo: וּבְבַיִת (uvebáyit = y en casa).\nEl orden es: primero la conjunción וְ־ (y), luego la preposición בְּ־ (en), y finalmente el sustantivo.\nRecuerda que la vocalización cambia según la letra que sigue, pero la idea es la misma: se pegan al inicio."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Traduce al hebreo: 'el libro' (libro = סֵפֶר).",
        "stepsLatex": [
          "Identifica el sustantivo: סֵפֶר (séfer).",
          "Agrega el prefijo הַ־ (el/la) al inicio: הַ + סֵפֶר = הַסֵּפֶר.",
          "La letra ס recibe un daguesh (punto) por estar después del prefijo: הַסֵּפֶר (haséfer)."
        ],
        "finalAnswerLatex": "הַסֵּפֶר (haséfer) = el libro"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Traduce al hebreo: 'y en la casa' (casa = בַּיִת).",
        "stepsLatex": [
          "Sustantivo: בַּיִת (báyit = casa).",
          "Prefijo 'en': בְּ־ (be). Se une: בְּ + בַּיִת = בְּבַיִת (bebáyit).",
          "Prefijo 'y': וְ־ (ve). Se antepone: וְ + בְּבַיִת = וּבְבַיִת (uvebáyit).",
          "La vocalización cambia: וְ se convierte en וּ (u) antes de labial, pero la idea es 'y en casa'."
        ],
        "finalAnswerLatex": "וּבְבַיִת (uvebáyit) = y en la casa"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Escribir 'el' como palabra separada: הַ סֵפֶר (con espacio).",
      "rightTitle": "Forma correcta",
      "rightLatex": "הַסֵּפֶר (haséfer) sin espacio, con daguesh en la ס.",
      "whyItHappens": "Porque en español estamos acostumbrados a palabras separadas, pero en hebreo los prefijos son inseparables y siempre van pegados."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el prefijo que significa 'en'?",
      "options": [
        "הַ־",
        "בְּ־",
        "לְ־"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! בְּ־ (be) significa 'en' y se pega al inicio de la palabra.",
      "retryFeedback": "Casi. Recuerda: הַ־ es 'el/la', לְ־ es 'a/para'. El que significa 'en' es בְּ־."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cómo se dice 'y libro' en hebreo? (libro = סֵפֶר)",
        "options": [
          "וְסֵפֶר",
          "הַסֵּפֶר",
          "בְּסֵפֶר"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! וְ־ (ve) significa 'y' y se une a סֵפֶר formando וְסֵפֶר (veséfer).",
        "retryFeedback": "Revisa: הַ־ es 'el', בְּ־ es 'en'. Para 'y' usamos וְ־."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! ¡Estás dominando los prefijos inseparables!",
      "¡Genial! Ya puedes unir prefijos como un experto en hebreo."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Repasa los prefijos y verás que fácil es.",
      "¡Ánimo! Cada error te acerca más a dominar el hebreo."
    ]
  },
  "tema-heb-plurales": {
    "topicId": "tema-heb-plurales",
    "realWorldHook": "¿Sabías que en hebreo no se agrega una simple 's' para hacer plural? ¡Se usan terminaciones especiales según el género! Imagina que tienes un libro (סֵפֶר) y quieres decir 'libros' (סְפָרִים), o una Torá (תּוֹרָה) y quieres decir 'Torás' (תּוֹרוֹת). ¡Es como un código secreto!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en hebreo no decimos 'libros' con una 's' al final? ¿Cómo se hace el plural?",
      "profeExplain": "¡Excelente pregunta, Mateo! En hebreo, el plural masculino generalmente termina en -im (־ִים), como en סְפָרִים (sefarim = libros). El plural femenino suele terminar en -ot (־וֹת), como en תּוֹרוֹת (torot = Torás). Además, muchos sustantivos femeninos terminan en -ah (־ָה) en singular, como תּוֹרָה (Torá).",
      "mateoAha": "¡Ah, ya entiendo! Entonces si la palabra es masculina, le pongo -im; si es femenina, le pongo -ot. ¡Y muchas femeninas terminan en -ah! ¡Qué fácil!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=G%C3%89NERO+Y+PLURALES&title=%D6%BE%D6%B4%D7%99%D7%9D+%28-im%29+%2F+%D6%BE%D7%95%D6%B9%D7%AA+%28-ot%29&left=Masculino%3A+-im+%28%D7%A1%D6%B0%D7%A4%D6%B8%D7%A8%D6%B4%D7%99%D7%9D%29&right=Femenino%3A+-ot+%28%D7%AA%D6%BC%D7%95%D6%B9%D7%A8%D7%95%D6%B9%D7%AA%29&footer=Muchos+femeninos+terminan+en+-ah+%28%D6%BE%D6%B8%D7%94%29+en+singular&rtl=1",
    "visualDiagramCaption": "Plurales en hebreo: terminación -im (־ִים) para masculino y -ot (־וֹת) para femenino.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Identifica el género de la palabra",
        "detail": "En hebreo, cada sustantivo tiene género: masculino o femenino.\n\nPara saber si es femenino, fíjate si termina en -ah (־ָה) o en -et (־ֶת) en singular.\n\nPor ejemplo: תּוֹרָה (Torá) termina en -ah, así que es femenina.\n\nסֵפֶר (séfer, libro) no termina en -ah ni -et, así que es masculino.\n\nPero ojo: hay excepciones, como אָב (padre) que es masculino aunque no lo parezca."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Aplica la terminación correcta",
        "detail": "Si la palabra es masculina, agrega -im (־ִים) al final.\n\nEjemplo: סֵפֶר → סְפָרִים (sefarim = libros).\n\nSi la palabra es femenina, agrega -ot (־וֹת) al final.\n\nEjemplo: תּוֹרָה → תּוֹרוֹת (torot = Torás).\n\nA veces hay pequeños cambios en las vocales, pero la terminación es la pista principal."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Memoriza las excepciones comunes",
        "detail": "Algunas palabras no siguen la regla y son muy usadas.\n\nPor ejemplo: אָב (padre) → אָבוֹת (avot = padres) aunque es masculino, lleva -ot.\n\nאֵם (madre) → אִמָּהוֹת (imahot = madres) es femenino y lleva -ot, pero con un cambio.\n\nOtras: אִישׁ (hombre) → אֲנָשִׁים (anashim = hombres) es irregular.\n\n¡Aprender estas excepciones te ayudará a hablar como un nativo!"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Convierte al plural la palabra סֵפֶר (libro).",
        "stepsLatex": [
          "1. Identificar género: סֵפֶר no termina en -ah ni -et, así que es masculino.",
          "2. Aplicar terminación masculina: agregar -im (־ִים).",
          "3. Resultado: סְפָרִים (sefarim = libros)."
        ],
        "finalAnswerLatex": "סְפָרִים (sefarim)"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "En una librería en La Paz, ves el letrero 'סְפָרִים' (sefarim). Si cada libro cuesta Bs. 30, ¿cuánto cuestan 5 libros?",
        "stepsLatex": [
          "1. Reconocer que סְפָרִים significa 'libros' (plural de סֵפֶר).",
          "2. Multiplicar: 5 libros × Bs. 30 = Bs. 150.",
          "3. La respuesta es Bs. 150."
        ],
        "finalAnswerLatex": "Bs. 150"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Creer que todos los plurales terminan en -im, por ejemplo decir תּוֹרִים en lugar de תּוֹרוֹת.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Usar -ot para femeninos: תּוֹרוֹת (torot).",
      "whyItHappens": "Porque en español solo agregamos 's', pero en hebreo el género importa. Además, algunas palabras como אָבוֹת (padres) son excepciones que confunden."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el plural correcto de תּוֹרָה (Torá)?",
      "options": [
        "תּוֹרִים",
        "תּוֹרוֹת",
        "תּוֹרִין"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Muy bien! תּוֹרָה es femenina y su plural es תּוֹרוֹת (torot).",
      "retryFeedback": "Pista: תּוֹרָה termina en -ah, así que es femenina. Los femeninos suelen llevar -ot."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el plural de סֵפֶר (libro)?",
        "options": [
          "סְפָרוֹת",
          "סְפָרִים",
          "סֵפֶרִים"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! סֵפֶר es masculino y su plural es סְפָרִים (sefarim).",
        "retryFeedback": "Recuerda: סֵפֶר no termina en -ah, así que es masculino y lleva -im."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! ¡Estás dominando los plurales en hebreo!",
      "¡Excelente! ¡Ya sabes usar -im y -ot como un experto!"
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa el género de la palabra y vuelve a intentarlo.",
      "¡Ánimo! La práctica te hará recordar las terminaciones."
    ]
  },
  "tema-heb-shoresh": {
    "topicId": "tema-heb-shoresh",
    "realWorldHook": "¿Sabías que en hebreo casi todas las palabras salen de una raíz de 3 letras, como un código secreto? Si descubres esa raíz, ¡puedes entender un montón de palabras de la misma familia! Es como si tuvieras la semilla y de repente crece un árbol entero de palabras.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué שָׁלוֹם (shalom) y שָׁלֵם (shalem) suenan parecido? ¿Tienen algo que ver?",
      "profeExplain": "¡Exacto, Mateo! Las dos vienen de la misma raíz de 3 consonantes: ש-ל-ם. Fíjate: שָׁלוֹם significa 'paz' y שָׁלֵם significa 'completo' o 'entero'. La raíz ש-ל-ם conecta ambas ideas. Y también כ-ת-ב conecta כָּתַב (escribió) con מִכְתָּב (carta).",
      "mateoAha": "¡Ah, ya entendí! Si reconozco las 3 consonantes de la raíz, puedo entender toda la familia de palabras, aunque tengan vocales o prefijos distintos."
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=RA%C3%8DZ+DE+3+LETRAS+%28SHORESH%29&title=%D7%A9-%D7%9C-%D7%9D+%C2%B7+%D7%9B-%D7%AA-%D7%91&left=%D7%A9%D6%B8%D7%81%D7%9C%D7%95%D6%B9%D7%9D+%28paz%29+%C2%B7+%D7%A9%D6%B8%D7%81%D7%9C%D6%B5%D7%9D+%28entero%29&right=%D7%9B%D6%B8%D6%BC%D7%AA%D6%B7%D7%91+%28escribi%C3%B3%29+%C2%B7+%D7%9E%D6%B4%D7%9B%D6%B0%D7%AA%D6%B8%D6%BC%D7%91&footer=Reconoce+3+consonantes+y+entiendes+toda+la+familia&rtl=1",
    "visualDiagramCaption": "Raíz Shoresh: la raíz ש-ל-ם conecta שָׁלוֹם (paz) y שָׁלֵם (completo); כ-ת-ב conecta escribir y carta.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "¿Qué es una raíz Shoresh?",
        "detail": "En hebreo, casi todas las palabras nacen de una raíz de 3 consonantes llamada Shoresh.\nEsas 3 letras son como el ADN de la palabra: no cambian aunque la palabra tenga prefijos, sufijos o vocales diferentes.\nPor ejemplo, la raíz ש-ל-ם aparece en שָׁלוֹם (paz), שָׁלֵם (completo) y יְרוּשָׁלַיִם (Jerusalén).\nSi aprendes a identificar esas 3 consonantes, podrás reconocer muchas palabras emparentadas."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Cómo encontrar la raíz en una palabra",
        "detail": "Para descubrir la raíz, quita las vocales (nikud) y los prefijos o sufijos que pueda tener la palabra.\nLuego observa las 3 consonantes que quedan en el centro.\nPor ejemplo, en מִכְתָּב (carta), quitamos el prefijo מִ y las vocales, y nos quedan כ-ת-ב, que es la raíz de 'escribir'.\nEn שָׁלוֹם, quitamos las vocales y queda ש-ל-ם, la raíz de 'paz' o 'completitud'."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "La familia de palabras",
        "detail": "Una vez que tienes la raíz, puedes reconocer otras palabras de la misma familia.\nPor ejemplo, de כ-ת-ב salen כָּתַב (escribió), מִכְתָּב (carta), כְּתִיבָה (escritura), כַּתָּב (periodista), etc.\nDe מ-ל-ך salen מֶלֶךְ (rey), מָלַךְ (reinó), מַמְלָכָה (reino).\nAsí, con una sola raíz multiplicas tu vocabulario."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Identifica la raíz de la palabra שָׁלוֹם (shalom) y explica qué significa.",
        "stepsLatex": [
          "Quita las vocales (nikud) de שָׁלוֹם: quedan las consonantes ש, ל, ם.",
          "La raíz es ש-ל-ם, que significa 'paz' o 'completitud'.",
          "שָׁלוֹם significa 'paz'."
        ],
        "finalAnswerLatex": "Raíz: ש-ל-ם. Significado: paz."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "En la palabra מִכְתָּב (miktav = carta), ¿cuál es la raíz y qué otras palabras pertenecen a su familia?",
        "stepsLatex": [
          "Quita el prefijo מִ y las vocales de מִכְתָּב: quedan las consonantes כ, ת, ב.",
          "La raíz es כ-ת-ב, que significa 'escribir'.",
          "Palabras de la familia: כָּתַב (escribió), כְּתִיבָה (escritura), כַּתָּב (periodista), מִכְתָּב (carta)."
        ],
        "finalAnswerLatex": "Raíz: כ-ת-ב. Familia: כָּתַב, כְּתִיבָה, כַּתָּב, מִכְתָּב."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Pensar que שָׁלוֹם y שָׁלֵם no tienen relación porque suenan diferente.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Reconocer que ambas comparten la raíz ש-ל-ם y por eso están relacionadas.",
      "whyItHappens": "Porque las vocales y prefijos cambian la apariencia de la palabra, pero la raíz de 3 consonantes permanece."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la raíz de la palabra מֶלֶךְ (melej = rey)?",
      "options": [
        "מ-ל-ך",
        "מ-ל-כ",
        "ל-ך-ם"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! La raíz מ-ל-ך significa 'reinar' y de ella salen מֶלֶךְ (rey), מָלַךְ (reinó), מַמְלָכָה (reino).",
      "retryFeedback": "Casi. Recuerda quitar las vocales y quedarte con las 3 consonantes centrales: מ, ל, ך."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué significa la raíz כ-ת-ב?",
        "options": [
          "Escribir",
          "Paz",
          "Reinar"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! כ-ת-ב es la raíz de 'escribir', como en כָּתַב (escribió) y מִכְתָּב (carta).",
        "retryFeedback": "Pista: piensa en la palabra כְּתִיבָה (escritura) o כַּתָּב (periodista)."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas el código secreto de las raíces.",
      "¡Genial! Ahora puedes multiplicar tu vocabulario como un experto.",
      "¡Muy bien! Sigue así y descubrirás muchas familias de palabras."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa las consonantes centrales y vuelve a intentarlo.",
      "¡Ánimo! La práctica te hará reconocer las raíces al instante.",
      "¡Tú puedes! Recuerda quitar vocales y prefijos para encontrar la raíz."
    ]
  },
  "tema-heb-numeros": {
    "topicId": "tema-heb-numeros",
    "realWorldHook": "¿Sabías que cada mañana cuando oras el Shemá estás diciendo el número 1 más famoso del mundo? ¡Y en hebreo se dice Ejad! Hoy aprenderás a contar del 1 al 10 y a saludar como todo un israelita.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en la sinagoga dicen 'Ejad' con tanta fuerza? ¿Es que acaso es un número especial?",
      "profeExplain": "¡Exacto, Mateo! En el Shemá Yisrael decimos 'Adonai Ejad', que significa 'el Señor es Uno'. Ejad es el número 1 en hebreo, y lo repetimos cada día. Además, en el gráfico vemos otros números: Shnayim (2), Shalosh (3), Arba (4) y Jamesh (5). ¡Son fáciles de recordar!",
      "mateoAha": "¡Ah, ya entendí! Ejad es el 1, y por eso lo decimos en el Shemá. ¡Y los demás números suenan parecido a lo que ya sé!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=N%C3%9AMEROS+Y+SALUDOS&title=%D7%90%D6%B6%D7%97%D6%B8%D7%93+%C2%B7+%D7%A9%D6%B0%D7%81%D7%A0%D6%B7%D7%99%D6%B4%D7%9D+%C2%B7+%D7%A9%D6%B8%D7%81%D7%9C%D7%95%D6%B9%D7%A9%D7%81&left=1+Ejad+%C2%B7+2+Shnayim&right=3+Shalosh+%C2%B7+4+Arba+%C2%B7+5+Jamesh&footer=Shem%C3%A1+Yisrael%3A+Adonai+Ejad+%28Uno%29&rtl=1",
    "visualDiagramCaption": "Números 1–5 en hebreo: Ejad (1), Shnayim (2), Shalosh (3), Arba (4), Jamesh (5).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Aprende los números del 1 al 5",
        "detail": "Vamos despacio, uno por uno:\n1 = Ejad (אֶחָד) → suena como 'e-YAD'.\n2 = Shnayim (שְׁנַיִם) → 'shna-YIM'.\n3 = Shalosh (שָׁלוֹשׁ) → 'sha-LOSH'.\n4 = Arba (אַרְבַּע) → 'ar-BA'.\n5 = Jamesh (חָמֵשׁ) → 'ja-MESH'.\nRepite cada palabra en voz alta tres veces. ¡Verás que se pegan!"
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Conecta con el Shemá",
        "detail": "El Shemá es la oración más importante para el pueblo judío. Empieza así:\nשְׁמַע יִשְׂרָאֵל, יְהוָה אֱלֹהֵינוּ, יְהוָה אֶחָד.\nShemá Yisrael, Adonai Eloheinu, Adonai Ejad.\n'Escucha Israel, el Señor nuestro Dios, el Señor es Uno'.\nEjad = Uno. ¡Por eso el 1 es tan especial!"
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Saludos y palabras cotidianas",
        "detail": "Ahora aprende tres palabras que usarás siempre:\nשָׁלוֹם (Shalom) = hola / paz.\nתּוֹדָה (Todá) = gracias.\nסְלִיחָה (Slijá) = disculpa / perdón.\nPractica con un amigo: saluda con Shalom, agradece con Todá y pide perdón con Slijá."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: contar del 1 al 5",
        "problemLatex": "Escribe en hebreo los números 1, 2, 3, 4 y 5.",
        "stepsLatex": [
          "1 = Ejad (אֶחָד)",
          "2 = Shnayim (שְׁנַיִם)",
          "3 = Shalosh (שָׁלוֹשׁ)",
          "4 = Arba (אַרְבַּע)",
          "5 = Jamesh (חָמֵשׁ)"
        ],
        "finalAnswerLatex": "1 Ejad, 2 Shnayim, 3 Shalosh, 4 Arba, 5 Jamesh."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: usa los números en una frase",
        "problemLatex": "Traduce al español: 'Shalom, tengo 3 hermanos y 2 hermanas. Todá.'",
        "stepsLatex": [
          "Shalom = hola / paz.",
          "3 = Shalosh, hermanos = ajim (אַחִים).",
          "2 = Shnayim, hermanas = ajayot (אֲחָיוֹת).",
          "Todá = gracias."
        ],
        "finalAnswerLatex": "Hola, tengo 3 hermanos y 2 hermanas. Gracias."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir Ejad con Ajar",
      "wrongLatex": "Decir 'Ajar' (אַחֵר) pensando que significa 'uno'.",
      "rightTitle": "Forma correcta: Ejad es uno",
      "rightLatex": "Ejad (אֶחָד) = uno. Ajar (אַחֵר) = otro.",
      "whyItHappens": "Porque ambas palabras empiezan con la letra álef (א) y suenan parecido. Pero Ejad es el número 1 y Ajar significa 'otro' o 'diferente'."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cómo se dice 'gracias' en hebreo?",
      "options": [
        "Shalom",
        "Todá",
        "Slijá"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Muy bien! Todá (תּוֹדָה) significa gracias.",
      "retryFeedback": "Casi. Shalom es hola/paz, Slijá es disculpa. La palabra para gracias es Todá."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué número es 'Shalosh'?",
        "options": [
          "2",
          "3",
          "5"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! Shalosh (שָׁלוֹשׁ) es el número 3.",
        "retryFeedback": "Revisa: Shnayim es 2, Jamesh es 5. Shalosh es 3."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! ¡Ya dominas los números y saludos en hebreo!",
      "¡Muy bien! Ahora puedes contar del 1 al 5 como un israelita."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Repasa los números y verás que pronto los recordarás.",
      "¡Ánimo! La práctica hace al maestro. Vuelve a intentarlo."
    ]
  },
  "tema-heb-bendiciones": {
    "topicId": "tema-heb-bendiciones",
    "realWorldHook": "¿Sabías que en Bolivia decimos \"¡Gracias, Dios!\" cuando nos va bien? Los judíos tienen bendiciones especiales para cada momento: al despertar, al comer, al estudiar Torá. ¡Hoy aprenderás algunas de las frases más hermosas del hebreo!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué los judíos dicen \"Baruj HaShem\" todo el tiempo? ¿Es como decir \"gracias a Dios\"?",
      "profeExplain": "¡Exacto, Mateo! \"Baruj HaShem\" significa \"Bendito sea el Nombre\" y es como un \"gracias a Dios\" lleno de alegría. También usamos \"Shabat Shalom\" para desear un shabat de paz, y \"Jazak Ve’ematz\" que significa \"¡Esfuérzate y sé valiente!\", como le dijo Dios a Josué en Josué 1:9. Son frases que nos recuerdan que Dios está con nosotros siempre.",
      "mateoAha": "¡Ah, ya entendí! Son como pequeñas oraciones que decimos para agradecer y animarnos. ¡Voy a practicar \"Jazak Ve’ematz\" con la \"j\" fuerte!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=BERAJOT+Y+FRASES+DE+TOR%C3%81&title=%D7%91%D6%B8%D6%BC%D7%A8%D7%95%D6%BC%D7%9A%D6%B0+%D7%90%D6%B7%D7%AA%D6%B8%D6%BC%D7%94+%D7%94%D7%B3&left=Shabat+Shalom%21&right=Jazak+Ve%E2%80%99ematz%21&footer=Esfu%C3%A9rzate+y+s%C3%A9+valiente+%E2%80%94+Josu%C3%A9+1%3A9&rtl=1",
    "visualDiagramCaption": "Bendiciones y saludos: Shabat Shalom y ¡Jazak Ve’ematz! (¡Esfuérzate y sé valiente!).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "¿Qué es una berajá?",
        "detail": "Una berajá es una bendición, una frase que decimos para agradecer a Dios.\nCasi todas empiezan con \"Baruj Atá Adonai\" (Bendito eres Tú, Señor).\nSe dicen antes de hacer algo importante: comer, estudiar, cumplir un mandamiento.\nAsí recordamos que todo viene de Dios y lo agradecemos con alegría."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Frases de la Torá para cada día",
        "detail": "Shabat Shalom: se usa para saludar en Shabat, deseando un día de paz.\nJazak Ve’ematz: significa \"¡Esfuérzate y sé valiente!\", y viene de Josué 1:9.\nBaruj HaShem: \"Bendito sea el Nombre\", se dice para agradecer cualquier buena noticia.\nSon frases cortas pero llenas de significado y conexión con Dios."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Pronunciación correcta",
        "detail": "En hebreo, la letra \"Jet\" (ח) suena como la \"j\" fuerte de \"joya\" en español.\nPor eso \"Jazak\" se pronuncia con \"j\" fuerte, no suave.\nPractica: Ja-zak Ve-e-matz, con énfasis en la \"j\" y en la sílaba \"matz\".\nOtras palabras: \"Shalom\" se pronuncia con \"sh\" suave, como en inglés \"sh\"."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: identificar la bendición",
        "problemLatex": "¿Cuál es la frase que significa \"Bendito sea el Nombre\"?",
        "stepsLatex": [
          "Recordamos que \"Baruj\" significa bendito.",
          "\"HaShem\" significa el Nombre (referencia a Dios).",
          "Entonces \"Baruj HaShem\" = Bendito sea el Nombre."
        ],
        "finalAnswerLatex": "Baruj HaShem"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: usar la frase correcta",
        "problemLatex": "Imagina que es viernes por la noche y comienza el Shabat. ¿Qué frase usarías para saludar a tu familia?",
        "stepsLatex": [
          "En Shabat se acostumbra desear paz.",
          "La frase tradicional es \"Shabat Shalom\".",
          "Shalom significa paz, y Shabat es el día de reposo."
        ],
        "finalAnswerLatex": "Shabat Shalom"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Pronunciar \"Jazak\" con \"j\" suave, como en \"jamón\" (en español la j suave no existe, pero algunos lo intentan).",
      "rightTitle": "Forma correcta",
      "rightLatex": "Pronunciar \"Jazak\" con \"j\" fuerte, como en \"joya\" o \"juego\".",
      "whyItHappens": "Porque en español la \"j\" suave no existe, pero en hebreo la letra Jet (ח) suena fuerte, similar a la \"j\" española. ¡Practica con fuerza!"
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa \"Jazak Ve’ematz\"?",
      "options": [
        "Bendito sea el Nombre",
        "¡Esfuérzate y sé valiente!",
        "Shabat de paz"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Muy bien! \"Jazak Ve’ematz\" es un llamado a ser fuerte y valiente, como en Josué 1:9.",
      "retryFeedback": "Casi. Recuerda que \"Jazak\" viene de la idea de fuerza y valentía. ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Con qué frase se bendice a Dios en casi todas las berajot?",
        "options": [
          "Shabat Shalom",
          "Baruj Atá Adonai",
          "Jazak Ve’ematz"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! \"Baruj Atá Adonai\" significa \"Bendito eres Tú, Señor\" y es el inicio de muchas bendiciones.",
        "retryFeedback": "Pista: es la frase que significa \"Bendito eres Tú, Señor\". ¡Vuelve a intentar!"
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Estás dominando las bendiciones en hebreo.",
      "¡Qué alegría! Cada frase que aprendes te acerca más a la Torá.",
      "¡Muy bien! Sigue practicando con gozo."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Los errores son parte de aprender.",
      "¡Ánimo! Repasa la pronunciación y vuelve a intentar.",
      "¡Tú puedes! La práctica hace al maestro."
    ]
  },
  "tema-heb-letras-1-7": {
    "topicId": "tema-heb-letras-1-7",
    "realWorldHook": "¿Sabías que en hebreo bíblico cada letra tiene nombre, sonido, valor numérico (Gematria) y presencia en palabras clave como *Adam*, *David* y *HaShamayim*?",
    "comic": {
      "mateoAsk": "Profe, siempre confundo ד (Dálet) con ר (Resh), y ה (He) con ח (Jet). ¿Cómo las distingo al instante?",
      "profeExplain": "¡Mira las esquinas, Mateo! ד (Dálet = D, valor 4) tiene esquina RECTA arriba a la derecha; ר (Resh = R, valor 200) es redondeada. ה (He = H, valor 5) tiene un hueco abierto arriba a la izquierda; ח (Jet = J, valor 8) es cerrada. Y ו (Vav = 6) es consonante V y también forma O (וֹ) y U (וּ).",
      "mateoAha": "¡Clarísimo! Dálet tiene esquina recta, He está abierta, y Alef (א) adopta cualquier vocal."
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=ALEF-BET+BIBLICO+%C2%B7+1%E2%80%937&title=%D7%90+%D7%91+%D7%92+%D7%93+%D7%94+%D7%95+%D7%96&left=%D7%90%281%29+%C2%B7+%D7%91%282%29+%C2%B7+%D7%92%283%29+%C2%B7+%D7%93%284%29&right=%D7%94%285%29+%C2%B7+%D7%95%286%29+%C2%B7+%D7%96%287%29&footer=%D7%93+%28esquina+recta%29+vs.+%D7%A8+%28curva%29+%C2%B7+%D7%94+%28abierta%29+vs.+%D7%97+%28cerrada%29",
    "visualDiagramCaption": "Primeras 7 letras del Alef-Bet bíblico con su Gematria y rasgos gráficos.",
    "detailedSteps": [
      { "badge": "1️⃣ Letras 1–4", "title": "א (Alef=1), ב (Bet=2), ג (Guímel=3), ד (Dálet=4)", "detail": "א es silenciosa; בּ=B / ב=V; ג suena G; ד suena D (esquina recta arriba a la derecha)." },
      { "badge": "2️⃣ Letras 5–7", "title": "ה (He=5), ו (Vav=6), ז (Zayin=7)", "detail": "ה suena H suave (abierta); ו suena V (y forma וֹ=O, וּ=U); ז suena Z vibrante (זָכַר = recordar)." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Lectura de דָּוִד", "problemLatex": "דָּוִד (David): D + a + V + i + D", "stepsLatex": ["ד (Dálet) tiene esquina recta arriba a la derecha."], "finalAnswerLatex": "David (דָּוִד)." },
      { "level": "EXAMEN", "title": "Vocales con Vav", "problemLatex": "¿Qué vocales forma ו?", "stepsLatex": ["Punto arriba = וֹ (O); punto adentro = וּ (U)."], "finalAnswerLatex": "O (וֹ) y U (וּ)." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "Confundir ד (D) con ר (R) o ה (H) con ח (J).", "rightTitle": "Forma correcta", "rightLatex": "ד = esquina recta; ה = abierta a la izquierda.", "whyItHappens": "Parecido visual de trazos." },
    "miniCheck": { "prompt": "⚡ ¿Cuál letra tiene esquina recta arriba a la derecha y vale 4?", "options": ["ר (Resh)", "ד (Dálet)", "ג (Guímel)"], "correctIndex": 1, "successFeedback": "¡Exacto! ד (Dálet) vale 4 y tiene esquina recta.", "retryFeedback": "ר es redondeada; busca la de esquina recta." },
    "extraMiniChecks": [{ "prompt": "⚡ ¿Qué dos vocales forma la letra ו (Vav)?", "options": ["A y E", "O (וֹ) y U (וּ)", "I y E"], "correctIndex": 1, "successFeedback": "¡Muy bien! וֹ = O y וּ = U.", "retryFeedback": "Punto arriba y punto adentro de Vav." }],
    "funSuccessMessages": ["¡Shalom! Dominas las primeras 7 letras bíblicas."],
    "funErrorMessages": ["¡Observa bien cada trazo y vuelve a intentar!"]
  },
  "tema-heb-letras-8-14": {
    "topicId": "tema-heb-letras-8-14",
    "realWorldHook": "En el segundo bloque (ח ט י כ ל מ נ) están las letras de palabras centrales de la Torá: *Tov* (bueno), *Israel*, *Lev* (corazón) y *Melej* (Rey).",
    "comic": {
      "mateoAsk": "Profe, ¿cómo reconozco rápido la Lamed (ל) y la Yod (י) en un texto de la Torá?",
      "profeExplain": "¡Son los dos extremos! י (Yod = 10) es la letra más pequeñita y flota arriba. ל (Lamed = 30) es la torre que sube por encima del renglón. Y recuerda: מֶלֶךְ (Melej = Rey) une Mem + Lamed + Kaf Sofit.",
      "mateoAha": "¡Qué fácil! Yod = pequeña (10), Lamed = torre alta (30), Mem = M (40), Nun = N (50)."
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=ALEF-BET+BIBLICO+%C2%B7+8%E2%80%9314&title=%D7%97+%D7%98+%D7%99+%D7%9B+%D7%9C+%D7%9E+%D7%A0&left=%D7%97%288%29+%C2%B7+%D7%98%289%29+%C2%B7+%D7%99%2810%29+%C2%B7+%D7%9B%2F%D7%9A%2820%29&right=%D7%9C%2830%29+%C2%B7+%D7%9E%2F%D7%9D%2840%29+%C2%B7+%D7%A0%2F%D7%9F%2850%29&footer=%D7%98%D7%95%D6%B9%D7%91+%28Tov%29+%C2%B7+%D7%9C%D6%B5%D7%91+%28Lev%29+%C2%B7+%D7%9E%D6%B6%D7%9C%D6%B6%D7%9A%D6%B0+%28Melej%29",
    "visualDiagramCaption": "Letras 8 a 14 del Alef-Bet bíblico con sus formas Sofit y palabras clave.",
    "detailedSteps": [
      { "badge": "1️⃣ Letras 8–11", "title": "ח (Jet=8), ט (Tet=9), י (Yod=10), כ/ך (Kaf=20)", "detail": "ח=J fuerte (cerrada); ט=T (טוֹב); י=Y/I (la más pequeña); כּ=K / כ=J / ך=Sofit." },
      { "badge": "2️⃣ Letras 12–14", "title": "ל (Lamed=30), מ/ם (Mem=40), נ/ן (Nun=50)", "detail": "ל sube del renglón (לֵב = corazón); מ/ם=M (מֶלֶךְ = rey); נ/ן=N." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Lectura de לֵב", "problemLatex": "לֵב (Lev): Lamed + Tzere + Bet", "stepsLatex": ["ל (L) + ֵ (E) + ב (V)."], "finalAnswerLatex": "Lev = corazón." },
      { "level": "EXAMEN", "title": "Lectura de מֶלֶךְ", "problemLatex": "מֶלֶךְ (Melej)", "stepsLatex": ["Mem (M) + Lamed (L) + Kaf Sofit (J)."], "finalAnswerLatex": "Melej = Rey." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "Confundir י (Yod) con ו (Vav) o ט (T) con מ (M).", "rightTitle": "Forma correcta", "rightLatex": "י es corta arriba; ו baja al renglón; ט es abierta arriba.", "whyItHappens": "Trazo parecido." },
    "miniCheck": { "prompt": "⚡ ¿Cuál es la letra más pequeña del Alef-Bet (valor 10)?", "options": ["ל (Lamed)", "י (Yod)", "מ (Mem)"], "correctIndex": 1, "successFeedback": "¡Exacto! י (Yod) vale 10 y es la más pequeña.", "retryFeedback": "Lamed es la más alta; busca la más pequeñita." },
    "extraMiniChecks": [{ "prompt": "⚡ ¿Qué significa מֶלֶךְ (Melej)?", "options": ["Casa", "Rey", "Agua"], "correctIndex": 1, "successFeedback": "¡Muy bien! Melej significa Rey.", "retryFeedback": "Recuerda: Melej HaOlam (Rey del Universo)." }],
    "funSuccessMessages": ["¡Excelente! Ya dominas las letras 8 a 14."],
    "funErrorMessages": ["¡Repasa el sonido y forma de cada letra!"]
  },
  "tema-heb-letras-15-22": {
    "topicId": "tema-heb-letras-15-22",
    "realWorldHook": "Con las últimas 8 letras (ס ע פ צ ק ר ש ת) completas todo el Alef-Bet y puedes leer *Olam* (eternidad), *Tzedek* (justicia), *Kadosh* (santo) y *Emet* (verdad).",
    "comic": {
      "mateoAsk": "Profe, ¿por qué dicen que אֱמֶת (Emet = verdad) resume todo el Alef-Bet?",
      "profeExplain": "¡Mira sus 3 letras, Mateo! Empieza con א (Alef, la 1ª), sigue con מ (Mem, la del medio) y termina con ת (Tav, la última). ¡Y ojo con ס (Samej, redonda = S) frente a ם (Mem Sofit, cuadrada = M)!",
      "mateoAha": "¡Qué hermoso! Alef + Mem + Tav = Emet (Verdad). Y Samej es redonda (S) vs. Mem Sofit cuadrada (M)."
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=ALEF-BET+BIBLICO+%C2%B7+15%E2%80%9322&title=%D7%A1+%D7%A2+%D7%A4+%D7%A6+%D7%A7+%D7%A8+%D7%A9+%D7%AA&left=%D7%A1%2860%29+%C2%B7+%D7%A2%2870%29+%C2%B7+%D7%A4%2F%D7%A3%2880%29+%C2%B7+%D7%A6%2F%D7%A5%2890%29&right=%D7%A7%28100%29+%C2%B7+%D7%A8%28200%29+%C2%B7+%D7%A9%28300%29+%C2%B7+%D7%AA%28400%29&footer=%D7%90%D6%B1%D7%9E%D6%B6%D7%AA+%28Emet+%3D+Verdad%29%3A+1%C2%AA+%28%D7%90%29+%2B+medio+%28%D7%9E%29+%2B+%C3%BAltima+%28%D7%AA%29",
    "visualDiagramCaption": "Últimas 8 letras del Alef-Bet bíblico hasta Tav (400).",
    "detailedSteps": [
      { "badge": "1️⃣ Letras 15–18", "title": "ס (60), ע (70), פ/ף (80), צ/ץ (90)", "detail": "ס=S (redonda); ע=silenciosa/gutural (עוֹלָם); פּ=P / פ/ף=F; צ/ץ=Tz (צֶדֶק)." },
      { "badge": "2️⃣ Letras 19–22", "title": "ק (100), ר (200), שׁ/שׂ (300), ת (400)", "detail": "ק=K (קָדוֹשׁ); ר=R; שׁ=Sh (derecha) / שׂ=S (izquierda); ת=T (אֱמֶת)." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Lectura de צֶדֶק", "problemLatex": "צֶדֶק (Tzedek)", "stepsLatex": ["Tzadi (Tz) + Dálet (D) + Kof (K)."], "finalAnswerLatex": "Tzedek = justicia." },
      { "level": "EXAMEN", "title": "Lectura de אֱמֶת", "problemLatex": "אֱמֶת (Emet)", "stepsLatex": ["Alef (E) + Mem (M) + Tav (T)."], "finalAnswerLatex": "Emet = verdad." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "Confundir ס (S) con ם (M final) o שׁ (Sh) con שׂ (S).", "rightTitle": "Forma correcta", "rightLatex": "ס redonda = S; ם cuadrada = M; שׁ punto derecha = Sh.", "whyItHappens": "Formas cerradas y puntos similares." },
    "miniCheck": { "prompt": "⚡ ¿Cómo suena la letra צ (Tzadi) en צֶדֶק?", "options": ["P", "Tz (como en pizza)", "Sh"], "correctIndex": 1, "successFeedback": "¡Exacto! Tzadi suena 'Tz' → Tzedek.", "retryFeedback": "Recuerda Tzedaká / Tzedek." },
    "extraMiniChecks": [{ "prompt": "⚡ ¿Qué letra cierra el Alef-Bet con valor 400?", "options": ["ק (Kof)", "ת (Tav)", "ס (Samej)"], "correctIndex": 1, "successFeedback": "¡Muy bien! ת (Tav) es la #22 (valor 400).", "retryFeedback": "Termina en la palabra אֱמֶת (Eme-T)." }],
    "funSuccessMessages": ["¡Mazal Tov! Completaste las 22 letras del Alef-Bet bíblico."],
    "funErrorMessages": ["¡Repasa las últimas 8 letras y vuelve a intentarlo!"]
  },
  "tema-heb-kamatz-dagesh": {
    "topicId": "tema-heb-kamatz-dagesh",
    "realWorldHook": "¿Por qué en la Torá כָּל־הָאָרֶץ se lee **Kol**-HaAretz (con O) y no Kal-HaAretz, aunque tenga el signo ָ (Kamatz)? ¡Daat Mikrá te revela la regla exacta!",
    "comic": {
      "mateoAsk": "Profe, si el Kamatz (ָ) suena 'A', ¿por qué decimos 'Kol' en כָּל־ y 'Jojmá' en חָכְמָה?",
      "profeExplain": "¡Esa es la famosa regla del **Kamatz Katan**! Cuando el signo ָ está en una sílaba CERRADA y SIN ACENTO (átona, como antes del guion Maqqef ־ o antes de un Shevá silencioso), suena como **O breve** ('Kol', 'Jojmá'). Y el Maqqef (־) une dos palabras bajo un solo acento.",
      "mateoAha": "¡Qué clave tan útil! Sílaba cerrada sin acento + ָ = Kamatz Katan ('O')."
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=DAAT+MIKR%C3%81+%C2%B7+MASOR%C3%89TICO&title=Kamatz+Katan+%C2%B7+Maqqef+%C2%B7+Dagesh&left=%D7%9B%D6%BC%D6%B8%D7%9C%D6%BE+%3D+Kol+%28sonido+O%29&right=%D7%97%D6%B8%D7%9B%D6%B0%D7%9E%D6%B8%D7%94+%3D+Jojm%C3%A1&footer=Maqqef+%28%D6%BE%29+une+palabras+%C2%B7+Dagesh+Jazak+duplica+consonante",
    "visualDiagramCaption": "Reglas masoréticas de lectura: Kamatz Katan, Maqqef y Dagesh Jazak.",
    "detailedSteps": [
      { "badge": "1️⃣ Kamatz Katan", "title": "Cuándo el Kamatz (ָ) suena 'O'", "detail": "En sílaba cerrada sin acento (sin Meteg ֽ): כָּל־ = Kol, חָכְמָה = Jojmá." },
      { "badge": "2️⃣ Maqqef y Dagesh Jazak", "title": "Guion Maqqef (־) y duplicación", "detail": "Maqqef (־) enlaza dos palabras quitando el acento a la primera. El artículo הַ coloca Dagesh Jazak en la letra siguiente (הַשָּׁמַיִם)." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Lectura de כָּל־הָאָרֶץ", "problemLatex": "כָּל־הָאָרֶץ", "stepsLatex": ["Maqqef quita acento a כָּל־ → Kamatz Katan ('O')."], "finalAnswerLatex": "Kol-HaAretz." },
      { "level": "EXAMEN", "title": "Lectura de חָכְמָה", "problemLatex": "חָכְמָה (sabiduría)", "stepsLatex": ["חָכְ־ es sílaba cerrada átona → 'O'."], "finalAnswerLatex": "Jojmá." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "Leer כָּל־ como 'Kal' o חָכְמָה como 'Jajmá'.", "rightTitle": "Forma correcta", "rightLatex": "Leer 'Kol' y 'Jojmá' (Kamatz Katan).", "whyItHappens": "Desconocer que ָ en sílaba cerrada átona suena 'O'." },
    "miniCheck": { "prompt": "⚡ ¿Cómo se pronuncia כָּל־הָאָרֶץ?", "options": ["Kal-HaAretz", "Kol-HaAretz", "Kil-HaAretz"], "correctIndex": 1, "successFeedback": "¡Exacto! Es Kamatz Katan ('O'): Kol-HaAretz.", "retryFeedback": "Al llevar Maqqef (־), el Kamatz suena 'O'." },
    "extraMiniChecks": [{ "prompt": "⚡ ¿Para qué sirve el guion alto Maqqef (־)?", "options": ["Para hacer pausa larga", "Para unir dos palabras en un solo acento", "Para marcar plural"], "correctIndex": 1, "successFeedback": "¡Muy bien! Une dos palabras prosódicamente.", "retryFeedback": "Funciona como un guion de enlace." }],
    "funSuccessMessages": ["¡Impecable! Ya lees como un lector entrenado en Daat Mikrá."],
    "funErrorMessages": ["¡Recuerda: sílaba cerrada átona + ָ = 'O'!"]
  },
  "tema-heb-bib-vav-hipuj": {
    "topicId": "tema-heb-bib-vav-hipuj",
    "realWorldHook": "En Génesis 1 aparece una y otra vez **וַיֹּאמֶר אֱלֹהִים** (*Vayomer Elohim* = 'Y dijo Dios'). ¿Por qué un verbo con forma de futuro se traduce en pasado?",
    "comic": {
      "mateoAsk": "Profe, si יֹאמֶר significa 'dirá', ¿por qué וַיֹּאמֶר significa 'Y dijo'?",
      "profeExplain": "¡Por el famoso **Vav HaHipuj** (Vav conversivo)! Cuando la narrativa bíblica pone וַ + Dagesh delante de un Imperfecto (וַיֹּאמֶר, וַיַּרְא, וַיְהִי), lo convierte en PASADO narrativo. Y al revés: וְ delante de un Perfecto (וְאָהַבְתָּ, וְהָיָה) lo convierte en FUTURO/mandato.",
      "mateoAha": "¡Es una máquina del tiempo verbal! וַיֹּאמֶר = Y dijo; וַיְהִי = Y fue; וְהָיָה = Y será."
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=HEBREO+B%C3%8DBLICO+%C2%B7+VAV+HAHIPUJ&title=%D7%95%D6%B7%D7%99%D6%BC%D7%B9%D7%90%D7%9E%D6%B6%D7%A8+%C2%B7+%D7%95%D6%B0%D7%94%D6%B8%D7%99%D6%B8%D7%94&left=%D7%95%D6%B7+%2B+Imperfecto+%3D+PASADO+%28%D7%95%D6%B7%D7%99%D6%B0%D7%94%D6%B4%D7%99+%3D+Y+fue%29&right=%D7%95%D6%B0+%2B+Perfecto+%3D+FUTURO+%28%D7%95%D6%B0%D7%90%D6%B8%D7%94%D6%B7%D7%91%D6%B0%D7%AA%D6%BC%D6%B8+%3D+Y+amar%C3%A1s%29&footer=El+motor+narrativo+de+la+Tor%C3%A1",
    "visualDiagramCaption": "Vav HaHipuj: inversión temporal en la narrativa bíblica.",
    "detailedSteps": [
      { "badge": "1️⃣ Pasado narrativo", "title": "וַ + Dagesh + Imperfecto", "detail": "וַיֹּאמֶר (Y dijo) · וַיַּרְא (Y vio) · וַיְהִי (Y aconteció/fue)." },
      { "badge": "2️⃣ Futuro / Mandato", "title": "וְ + Perfecto", "detail": "וְהָיָה (Y sucederá) · וְאָהַבְתָּ (Y amarás, Deut. 6:5)." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Génesis 1:3", "problemLatex": "וַיֹּאמֶר אֱלֹהִים", "stepsLatex": ["וַ + Dagesh convierte el imperfecto en pasado narrativo."], "finalAnswerLatex": "Y dijo Dios." },
      { "level": "EXAMEN", "title": "Deuteronomio 6:5", "problemLatex": "וְאָהַבְתָּ", "stepsLatex": ["וְ delante de Perfecto lo proyecta a futuro/mandato."], "finalAnswerLatex": "Y amarás." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "Traducir וַיֹּאמֶר como 'y dirá'.", "rightTitle": "Forma correcta", "rightLatex": "Traducir וַיֹּאמֶר como 'Y dijo'.", "whyItHappens": "Ignorar el Vav HaHipuj." },
    "miniCheck": { "prompt": "⚡ ¿Qué significa וַיְהִי (Vayehí) al inicio de un relato bíblico?", "options": ["Y será", "Y aconteció / Y fue", "No habrá"], "correctIndex": 1, "successFeedback": "¡Exacto! וַיְהִי = Y aconteció / Y fue.", "retryFeedback": "וְהָיָה es futuro; וַיְהִי es pasado narrativo." },
    "extraMiniChecks": [{ "prompt": "⚡ ¿Qué significa וְאָהַבְתָּ en el Shemá?", "options": ["Y amaste", "Y amarás", "No amarás"], "correctIndex": 1, "successFeedback": "¡Muy bien! וְ + Perfecto = futuro/mandato ('Y amarás').", "retryFeedback": "Es el mandamiento continuo de Deut. 6:5." }],
    "funSuccessMessages": ["¡Excelente! Desbloqueaste el secreto narrativo de la Torá."],
    "funErrorMessages": ["¡Recuerda: וַיֹּאמֶר = Y dijo; וְהָיָה = Y será!"]
  },
  "tema-heb-bib-sufijos": {
    "topicId": "tema-heb-bib-sufijos",
    "realWorldHook": "En el Salmo 23 dice **ה׳ רֹעִי** (*Adonai Ro’í* = 'El Señor es MI pastor') y **לְמַעַן שְׁמוֹ** ('por amor de SU nombre'). ¡Todo el posesivo va pegado al final!",
    "comic": {
      "mateoAsk": "Profe, ¿en hebreo bíblico no se usan palabras separadas para 'mi', 'tu', 'su'?",
      "profeExplain": "¡Casi siempre van pegadas como sufijos al final del sustantivo! יִ- (-i) = mi (רֹעִי = mi pastor); ךָ- (-já) = tu (עַמְּךָ = tu pueblo); וֹ- (-o) = su de él (שְׁמוֹ = su nombre); נוּ- (-nu) = nuestro (אֱלֹהֵינוּ = nuestro Dios).",
      "mateoAha": "¡Qué compacto! Una sola palabra hebrea dice 'mi pastor' o 'nuestro Dios'."
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=SUFIJOS+POSESIVOS&title=%D7%A8%D6%B9%D7%A2%D6%B4%D7%99+%C2%B7+%D7%A2%D6%B7%D7%9E%D6%BC%D6%B0%D7%9A%D6%B8+%C2%B7+%D7%A9%D7%81%D6%B0%D7%9E%D7%95%D6%B9&left=%D7%99-%28-i%29+%3D+mi+%C2%B7+%D7%9A%D6%B8%28-j%C3%A1%29+%3D+tu&right=%D7%95%D6%B9%28-o%29+%3D+su+%C2%B7+%D7%A0%D7%95%D6%BC%28-nu%29+%3D+nuestro&footer=%D7%90%D6%B1%D7%9C%D6%B9%D7%94%D6%B5%D7%99%D7%A0%D7%95%D6%BC+%3D+Nuestro+Dios",
    "visualDiagramCaption": "Sufijos posesivos en sustantivos bíblicos.",
    "detailedSteps": [
      { "badge": "1️⃣ Singular", "title": "יִ- (mi), ךָ- (tu), וֹ- (su de él)", "detail": "רֹעִי (mi pastor) · עַמְּךָ (tu pueblo) · שְׁמוֹ (su nombre)." },
      { "badge": "2️⃣ Plural", "title": "נוּ- (nuestro)", "detail": "אֱלֹהֵינוּ (Nuestro Dios) · אָבִינוּ (Nuestro Padre)." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Salmo 23:1", "problemLatex": "רֹעִי (Ro'í)", "stepsLatex": ["רֹעֶה (pastor) + יִ (-í = mi)."], "finalAnswerLatex": "Mi pastor." },
      { "level": "EXAMEN", "title": "אֱלֹהֵינוּ", "problemLatex": "אֱלֹהֵינוּ (Eloheinu)", "stepsLatex": ["אֱלֹהִים + נוּ (-nu = nuestro)."], "finalAnswerLatex": "Nuestro Dios." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "Confundir יִ- (mi) con ים- (plural).", "rightTitle": "Forma correcta", "rightLatex": "יִ- sin mem final = 'mi'.", "whyItHappens": "Ver la letra Yod al final." },
    "miniCheck": { "prompt": "⚡ ¿Qué significa el sufijo וֹ (-ó) en שְׁמוֹ?", "options": ["Mi nombre", "Su nombre (de él)", "Nuestro nombre"], "correctIndex": 1, "successFeedback": "¡Exacto! שְׁמוֹ = su nombre.", "retryFeedback": "Mi = -í; Nuestro = -nu; Su de él = -ó." },
    "extraMiniChecks": [{ "prompt": "⚡ ¿Qué significa נוּ (-nu) en אֱלֹהֵינוּ?", "options": ["Nuestro", "Tu", "Su de ellos"], "correctIndex": 0, "successFeedback": "¡Muy bien! נוּ = nuestro/a.", "retryFeedback": "Recuerda: Eloheinu = Nuestro Dios." }],
    "funSuccessMessages": ["¡Genial! Ya lees posesivos directamente en los Salmos."],
    "funErrorMessages": ["¡Repasa -í (mi), -já (tu), -ó (su), -nu (nuestro)!"]
  },
  "tema-heb-bib-smijut": {
    "topicId": "tema-heb-bib-smijut",
    "realWorldHook": "¿Por qué **בַּיִת** (casa) cambia a **בֵּית** en **בֵּית לֶחֶם** (Belén = Casa del pan) y **תּוֹרָה** cambia a **תּוֹרַת** en **תּוֹרַת ה׳**? ¡Eso es el Smijut!",
    "comic": {
      "mateoAsk": "Profe, ¿cómo se dice 'de' en el hebreo de la Torá si no usan 'shel'?",
      "profeExplain": "¡Se ponen las dos palabras juntas en **Estado Constructo (Smijut)**! La primera se acorta para apoyarse en la segunda (בַּיִת → בֵּית; femenino הָ- → תַ- como תּוֹרָה → תּוֹרַת). Y el artículo הַ va SOLO en la segunda palabra (בֶּן־הַמֶּלֶךְ).",
      "mateoAha": "¡Qué elegante! בֵּית אֵל = Casa de Dios; תּוֹרַת ה׳ = Torá del Señor."
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=ESTADO+CONSTRUCTO+%C2%B7+SMIJUT&title=%D7%91%D6%BC%D6%B5%D7%99%D7%AA+%D7%9C%D6%B6%D7%97%D6%B6%D7%9D+%C2%B7+%D7%AA%D6%BC%D7%95%D6%B9%D7%A8%D6%B7%D7%AA+%D7%94%D7%B3&left=%D7%91%D6%BC%D6%B7%D7%99%D6%B4%D7%AA+%E2%86%92+%D7%91%D6%BC%D6%B5%D7%99%D7%AA+%28casa+de%29&right=%D7%AA%D6%BC%D7%95%D6%B9%D7%A8%D6%B8%D7%94+%E2%86%92+%D7%AA%D6%BC%D7%95%D6%B9%D7%A8%D6%B7%D7%AA+%28-%D7%94+%E2%86%92+-%D7%AA%29&footer=El+art%C3%ADculo+%D7%94%D6%B7+va+SOLO+en+la+segunda+palabra",
    "visualDiagramCaption": "Reglas del Estado Constructo (Smijut) en hebreo bíblico.",
    "detailedSteps": [
      { "badge": "1️⃣ Acortamiento", "title": "Primera palabra se acorta", "detail": "בַּיִת → בֵּית · דָּבָר → דְּבַר · Femenino הָ- → תַ- (תּוֹרָה → תּוֹרַת)." },
      { "badge": "2️⃣ Artículo definido", "title": "הַ solo en la segunda palabra", "detail": "בֶּן־הַמֶּלֶךְ = el hijo del rey (nunca הַבֶּן הַמֶּלֶךְ)." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "בֵּית לֶחֶם", "problemLatex": "בֵּית + לֶחֶם", "stepsLatex": ["Casa de + pan."], "finalAnswerLatex": "Casa del pan (Belén)." },
      { "level": "EXAMEN", "title": "תּוֹרַת ה׳", "problemLatex": "תּוֹרָה → תּוֹרַת", "stepsLatex": ["Constructo femenino cambia הָ- por תַ-."], "finalAnswerLatex": "La Torá del Señor." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "Poner הַ en ambas palabras del Smijut.", "rightTitle": "Forma correcta", "rightLatex": "הַ va solo en la segunda palabra.", "whyItHappens": "Calco del español 'EL hijo DEL rey'." },
    "miniCheck": { "prompt": "⚡ ¿Qué significa בֵּית לֶחֶם?", "options": ["Casa del pan", "Casa de piedra", "Ciudad de paz"], "correctIndex": 0, "successFeedback": "¡Exacto! Bet Lejem = Casa del pan.", "retryFeedback": "Lejem = pan." },
    "extraMiniChecks": [{ "prompt": "⚡ En el Smijut, ¿dónde va el artículo definido הַ?", "options": ["En ambas palabras", "Solo en la segunda palabra", "Solo en la primera"], "correctIndex": 1, "successFeedback": "¡Muy bien! Solo en la segunda palabra.", "retryFeedback": "Ejemplo: בֶּן־הַמֶּלֶךְ." }],
    "funSuccessMessages": ["¡Brillante! Ya reconoces el Smijut en toda la Torá."],
    "funErrorMessages": ["¡Recuerda: הָ- pasa a תַ- y הַ va solo en el segundo sustantivo!"]
  },
  "tema-heb-bib-perfecto-imperfecto": {
    "topicId": "tema-heb-bib-perfecto-imperfecto",
    "realWorldHook": "¿Cómo sabes si un verbo en la Torá o los Salmos está en pasado (**Qatal**) o en futuro (**Yiqtol**)? ¡Por dónde están sus letras de persona: atrás o adelante!",
    "comic": {
      "mateoAsk": "Profe, ¿cómo distingo rápido Qatal de Yiqtol al leer el Tanaj?",
      "profeExplain": "¡Mira dónde van las marcas! En **Qatal** (acción completa/pasado) van ATRÁS como sufijos: שָׁמַרְתִּי (yo guardé). En **Yiqtol** (futuro/incompleto) van ADELANTE usando las 4 letras **איתן (Eitan)**: א=yo (אֶקְרָא), י=él (יִשְׁמֹר), ת=tú/ella, נ=nosotros.",
      "mateoAha": "¡Súper nemotecnia! Qatal = sufijos atrás; Yiqtol = prefijos איתן (Eitan) adelante."
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=TIEMPOS+B%C3%8DBLICOS&title=Qatal+%28Pasado%29+vs.+Yiqtol+%28Futuro%29&left=Qatal%3A+sufijos+atr%C3%A1s+%28%D7%A9%D7%81%D6%B8%D7%9E%D6%B7%D7%A8%D6%B0%D7%AA%D6%BC%D6%B4%D7%99%29&right=Yiqtol%3A+prefijos+%D7%90%D7%99%D7%AA%D7%9F+%28%D7%99%D6%B4%D7%A9%D7%81%D6%B0%D7%9E%D6%B9%D7%A8%29&footer=%D7%90+%3D+yo+%C2%B7+%D7%99+%3D+%C3%A9l+%C2%B7+%D7%AA+%3D+t%C3%BA%2Fella+%C2%B7+%D7%A0+%3D+nosotros",
    "visualDiagramCaption": "Conjugaciones Qatal (Perfecto) y Yiqtol (Imperfecto) con letras Eitan.",
    "detailedSteps": [
      { "badge": "1️⃣ Qatal", "title": "Acción completa / Pasado", "detail": "בָּרָא (creó) · Sufijos: תִּי- (yo), תָּ- (tú), נוּ- (nosotros)." },
      { "badge": "2️⃣ Yiqtol", "title": "Acción incompleta / Futuro (איתן)", "detail": "א = yo (אֶקְרָא) · י = él (יִשְׁמֹר) · ת = tú/ella · נ = nosotros." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Génesis 1:1", "problemLatex": "בָּרָא (Bará)", "stepsLatex": ["Sin prefijo, 3ª sing. Qatal."], "finalAnswerLatex": "Creó (pasado)." },
      { "level": "EXAMEN", "title": "Salmo 121:7", "problemLatex": "יִשְׁמֹר (Yishmor)", "stepsLatex": ["Prefijo יִ- de Eitan = 3ª masc. futuro."], "finalAnswerLatex": "Él guardará." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "Confundir el prefijo א (yo) con י (él).", "rightTitle": "Forma correcta", "rightLatex": "א = yo (Aní) · י = él.", "whyItHappens": "Mezclar las 4 letras Eitan." },
    "miniCheck": { "prompt": "⚡ ¿Qué indica el sufijo תִּי (-ti) en שָׁמַרְתִּי?", "options": ["Yo guardé", "Él guardará", "Nosotros guardamos"], "correctIndex": 0, "successFeedback": "¡Exacto! תִּי- = 1ª persona singular en Qatal ('Yo guardé').", "retryFeedback": "Está al final (sufijo) y termina en -ti." },
    "extraMiniChecks": [{ "prompt": "⚡ ¿Qué persona marca el prefijo א en אֶקְרָא?", "options": ["Yo", "Él", "Nosotros"], "correctIndex": 0, "successFeedback": "¡Muy bien! א = Yo ('clamaré').", "retryFeedback": "Recuerda אֲנִי (Aní = Yo)." }],
    "funSuccessMessages": ["¡Genial! Ya identificas tiempos y personas en hebreo bíblico."],
    "funErrorMessages": ["¡Repasa Qatal (atrás) vs. Yiqtol (איתן adelante)!"]
  },
  "tema-heb-binyan-qal-nifal": {
    "topicId": "tema-heb-binyan-qal-nifal",
    "realWorldHook": "En hebreo bíblico, una misma raíz de 3 letras cambia de voz (activa, pasiva, causativa, reflexiva) según el **Binyan** ('edificio'). ¡Empecemos por Pa’al y Nif’al!",
    "comic": {
      "mateoAsk": "Profe, ¿qué diferencia hay entre בָּרָא (Génesis 1:1) y נִבְרְאוּ (Génesis 2:4)?",
      "profeExplain": "¡La raíz es la misma: ב-ר-א (crear)! בָּרָא está en **Pa’al (Qal)**, el edificio activo simple ('creó'). נִבְרְאוּ lleva el prefijo **נִ-**, que marca **Nif’al**, el edificio pasivo simple ('fueron creados'). Igual con כָּתַב (escribió) → נִכְתַּב (fue escrito).",
      "mateoAha": "¡Qué claro! Qal = activo simple; Nif’al (prefijo נִ-) = pasivo simple."
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=BINYANIM+%C2%B7+1+Y+2&title=Pa%E2%80%99al+%28Qal%29+vs.+Nif%E2%80%99al&left=Qal%3A+%D7%9B%D6%BC%D6%B8%D7%AA%D6%B7%D7%91+%28escribi%C3%B3%29+%C2%B7+%D7%91%D6%BC%D6%B8%D7%A8%D6%B8%D7%90&right=Nif%E2%80%99al+%28%D7%A0%D6%B4-%29%3A+%D7%A0%D6%B4%D7%9B%D6%B0%D7%AA%D6%BC%D6%B7%D7%91+%28fue+escrito%29&footer=Misma+ra%C3%ADz+de+3+letras%2C+distinto+edificio+verbal",
    "visualDiagramCaption": "Comparación entre Binyan Pa’al (Qal) y Nif’al.",
    "detailedSteps": [
      { "badge": "1️⃣ Pa’al (Qal)", "title": "Voz activa simple", "detail": "בָּרָא (creó), כָּתַב (escribió), שָׁמַע (oyó)." },
      { "badge": "2️⃣ Nif’al (נִ-)", "title": "Voz pasiva simple", "detail": "Prefijo נִ-: נִבְרְאוּ (fueron creados), נִכְתַּב (fue escrito), נִשְׁמַע (fue oído)." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Raíz כ-ת-ב", "problemLatex": "כָּתַב → נִכְתַּב", "stepsLatex": ["Prefijo נִ- cambia a pasivo."], "finalAnswerLatex": "Fue escrito." },
      { "level": "EXAMEN", "title": "Raíz ב-ר-א", "problemLatex": "נִבְרְאוּ (Génesis 2:4)", "stepsLatex": ["Prefijo נִ- + ב-ר-א = Nif’al."], "finalAnswerLatex": "Fueron creados." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "Traducir נִכְתַּב como 'escribió'.", "rightTitle": "Forma correcta", "rightLatex": "נִכְתַּב = 'fue escrito' (Nif’al).", "whyItHappens": "Pasar por alto el prefijo נִ-." },
    "miniCheck": { "prompt": "⚡ ¿Qué prefijo caracteriza al Binyan pasivo Nif’al?", "options": ["נִ- (Ni-)", "הִתְ- (Hit-)", "הִ- (Hi-)"], "correctIndex": 0, "successFeedback": "¡Exacto! El prefijo נִ- identifica a Nif’al.", "retryFeedback": "Su propio nombre empieza con Ni-." },
    "extraMiniChecks": [{ "prompt": "⚡ ¿Qué significa נִשְׁמַע (de ש-מ-ע escuchar)?", "options": ["Escuchó", "Fue escuchado / se oyó", "Hizo escuchar"], "correctIndex": 1, "successFeedback": "¡Muy bien! Nif’al = pasivo simple.", "retryFeedback": "Lleva prefijo נִ-." }],
    "funSuccessMessages": ["¡Excelente! Ya dominas los dos primeros Binyanim."],
    "funErrorMessages": ["¡Recuerda: Nif’al lleva prefijo נִ- y es pasivo!"]
  },
  "tema-heb-binyan-piel-hifil": {
    "topicId": "tema-heb-binyan-piel-hifil",
    "realWorldHook": "En Éxodo 20:1 Dios **דִּבֶּר** (Pi’el = habló), y en Génesis 1:4 Dios **הִבְדִּיל** (Hif’il = hizo separación, raíz de *Havdalá*). ¡Dos Binyanim clave del Tanaj!",
    "comic": {
      "mateoAsk": "Profe, ¿cómo distingo Pi’el de Hif’il?",
      "profeExplain": "¡Muy fácil! **Pi’el** tiene sonido 'i-e' y Dagesh en la 2ª letra (דִּבֶּר = habló, לִמֵּד = enseñó). **Hif’il** lleva el prefijo **הִ-** adelante y una **י** antes de la última letra (הִבְדִּיל = hizo separación, הִזְכִּיר = hizo recordar) y significa 'hacer que alguien haga algo'.",
      "mateoAha": "¡Clarísimo! Pi’el = i-e + Dagesh (לִמֵּד enseñó); Hif’il = הִ--ִי- causativo."
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=BINYANIM+%C2%B7+PI%E2%80%99EL+Y+HIF%E2%80%99IL&title=%D7%9C%D6%B4%D7%9E%D6%BC%D6%B5%D7%93+%C2%B7+%D7%94%D6%B4%D7%91%D6%B0%D7%93%D6%BC%D6%B4%D7%99%D7%9C&left=Pi%E2%80%99el+%28i-e%29%3A+%D7%93%D6%BC%D6%B4%D7%91%D6%BC%D6%B6%D7%A8+%C2%B7+%D7%9C%D6%B4%D7%9E%D6%BC%D6%B5%D7%93&right=Hif%E2%80%99il+%28%D7%94%D6%B4--%D7%99%D6%B4-%29%3A+%D7%94%D6%B4%D7%91%D6%B0%D7%93%D6%BC%D6%B4%D7%99%D7%9C+%28causativo%29&footer=De+%D7%94%D6%B4%D7%91%D6%B0%D7%93%D6%BC%D6%B4%D7%99%D7%9C+nace+%D7%94%D6%B7%D7%91%D6%B0%D7%93%D6%BC%D6%B8%D7%9C%D6%B8%D7%94+%28Havdal%C3%A1%29",
    "visualDiagramCaption": "Patrones de Pi’el (intensivo/transitivo) y Hif’il (causativo).",
    "detailedSteps": [
      { "badge": "1️⃣ Pi’el", "title": "Patrón i-e + Dagesh medio", "detail": "לָמַד (aprendió, Qal) → לִמֵּד (enseñó, Pi’el). También דִּבֶּר (habló)." },
      { "badge": "2️⃣ Hif’il", "title": "Prefijo הִ- + vocal יִ (Causativo)", "detail": "הִבְדִּיל (separó/distinguió), הִזְכִּיר (hizo recordar/mencionó)." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "לָמַד vs. לִמֵּד", "problemLatex": "לִמֵּד (Pi'el)", "stepsLatex": ["Patrón i-e + Dagesh en מ."], "finalAnswerLatex": "Enseñó." },
      { "level": "EXAMEN", "title": "Génesis 1:4", "problemLatex": "הִבְדִּיל (Hif'il)", "stepsLatex": ["Prefijo הִ- + יִ → causativo."], "finalAnswerLatex": "Separó / distinguió." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "Confundir Hif’il (הִ-) con los pasivos Pu’al/Huf’al.", "rightTitle": "Forma correcta", "rightLatex": "Hif’il es activo causativo ('hacer que...').", "whyItHappens": "Los pasivos llevan vocal 'u' (Pu’al, Huf’al)." },
    "miniCheck": { "prompt": "⚡ ¿Qué significa לִמֵּד (Binyan Pi’el de ל-מ-ד)?", "options": ["Aprendió", "Enseñó", "Olvidó"], "correctIndex": 1, "successFeedback": "¡Exacto! Qal = aprendió; Pi’el = enseñó.", "retryFeedback": "En Pi’el es hacer que otro aprenda." },
    "extraMiniChecks": [{ "prompt": "⚡ ¿Qué tipo de acción expresa el Binyan Hif’il (הִ--ִי-)?", "options": ["Causativa ('hacer que...')", "Pasiva simple", "Reflexiva"], "correctIndex": 0, "successFeedback": "¡Muy bien! Hif’il es causativo.", "retryFeedback": "Reflexiva es Hitpa’el; pasiva simple es Nif’al." }],
    "funSuccessMessages": ["¡Brillante! Ya lees Pi’el y Hif’il con seguridad."],
    "funErrorMessages": ["¡Repasa Pi’el (i-e) vs. Hif’il (הִ--ִי-)!"]
  },
  "tema-heb-binyan-hitpael": {
    "topicId": "tema-heb-binyan-hitpael",
    "realWorldHook": "¿Sabías que la palabra hebrea para 'orar' (**הִתְפַּלֵּל**, *Hitpalel*) está en el Binyan reflexivo Hitpa’el porque al orar te examinas a ti mismo ante Dios?",
    "comic": {
      "mateoAsk": "Profe, ¿cómo reconozco el Binyan Hitpa’el en una palabra?",
      "profeExplain": "¡Es el más fácil de reconocer! Siempre empieza con el prefijo **הִתְ-** (Hit-): הִתְפַּלֵּל (orar), הִתְהַלֵּךְ (andar continuamente con Dios, Génesis 5:22), הִתְקַדֵּשׁ (santificarse a sí mismo).",
      "mateoAha": "¡Qué claro! Hitpa’el = prefijo הִתְ- = acción reflexiva hacia uno mismo."
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=BINYAN+HITPA%E2%80%99EL&title=%D7%94%D6%B4%D7%AA%D6%B0%D7%A4%D6%BC%D6%B7%D7%9C%D6%BC%D6%B5%D7%9C+%C2%B7+%D7%94%D6%B4%D7%AA%D6%B0%D7%94%D6%B7%D7%9C%D6%BC%D6%B5%D7%9A%D6%B0&left=%D7%94%D6%B4%D7%AA%D6%B0-+%3D+Reflexivo+%2F+Iterativo&right=%D7%94%D6%B4%D7%AA%D6%B0%D7%A7%D6%B7%D7%93%D6%BC%D6%B5%D7%A9%D7%81+%3D+santificarse&footer=De+%D7%94%D6%B4%D7%AA%D6%B0%D7%A4%D6%BC%D6%B7%D7%9C%D6%BC%D6%B5%D7%9C+nace+%D7%AA%D6%BC%D6%B0%D7%A4%D6%B4%D7%9C%D6%BC%D6%B8%D7%94+%28Tefil%C3%A1%29",
    "visualDiagramCaption": "Binyan Hitpa’el (הִתְ-) en verbos clave del Tanaj.",
    "detailedSteps": [
      { "badge": "1️⃣ Prefijo הִתְ-", "title": "Marca inconfundible de Hitpa’el", "detail": "הִתְפַּלֵּל (orar) · הִתְקַדֵּשׁ (santificarse) · הִתְהַלֵּךְ (andar habitualmente)." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Génesis 5:22", "problemLatex": "וַיִּתְהַלֵּךְ חֲנוֹךְ", "stepsLatex": ["Prefijo תְ- tras יִ + Dagesh → Hitpa’el de ה-ל-ך."], "finalAnswerLatex": "Y caminó Enoc (en comunión constante)." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "Confundir קִדֵּשׁ (santificó algo) con הִתְקַדֵּשׁ.", "rightTitle": "Forma correcta", "rightLatex": "הִתְקַדֵּשׁ = se santificó a sí mismo.", "whyItHappens": "No notar el prefijo הִתְ-." },
    "miniCheck": { "prompt": "⚡ ¿Qué significa הִתְפַּלֵּל (Hitpalel)?", "options": ["Orar", "Comer", "Construir"], "correctIndex": 0, "successFeedback": "¡Exacto! Hitpalel = orar (Tefilá).", "retryFeedback": "Piensa en la palabra Tefilá." },
    "extraMiniChecks": [{ "prompt": "⚡ ¿Qué prefijo identifica a Hitpa’el?", "options": ["נִ-", "הִתְ-", "הֻ-"], "correctIndex": 1, "successFeedback": "¡Muy bien! הִתְ- (Hit-).", "retryFeedback": "Su nombre empieza por Hit-." }],
    "funSuccessMessages": ["¡Felicidades! Ya reconoces los Binyanim esenciales del Tanaj."],
    "funErrorMessages": ["¡Busca el prefijo הִתְ- al inicio!"]
  },
  "tema-heb-dm-teamim": {
    "topicId": "tema-heb-dm-teamim",
    "realWorldHook": "En cualquier Biblia hebrea o edición **Daat Mikrá**, verás marquitas arriba y abajo de las palabras llamadas **Teamim** (*cantilación*). ¡No son solo música: son la puntuación sintáctica exacta del texto!",
    "comic": {
      "mateoAsk": "Profe, ¿para qué sirven esos signos como herraduras (֑) y los dos puntos grandes (׃) en Daat Mikrá?",
      "profeExplain": "¡Cumplen 3 funciones a la vez! 1) Marcan la sílaba tónica. 2) Dividen la sintaxis: **Etnajtá (֑)** parte el versículo en dos mitades lógicas, y **Sof Pasuk (׃)** cierra el versículo. 3) Indican la melodía tradicional.",
      "mateoAha": "¡Qué genial! Etnajtá (֑) = divisor central; Sof Pasuk (׃) = punto final del versículo."
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=DAAT+MIKR%C3%81+%C2%B7+TEAMIM&title=%D7%90%D6%B6%D7%AA%D6%B0%D7%A0%D6%B7%D7%97%D6%B0%D7%AA%D6%BC%D6%B8%D7%90+%28%D6%91%29+%C2%B7+%D7%A1%D7%95%D6%B9%D7%A3+%D7%A4%D6%BC%D6%B8%D7%A1%D7%95%D6%BC%D7%A7+%28%D7%83%29&left=Etnajt%C3%A1+%28%D6%91%29%3A+divide+el+vers%C3%ADculo&right=Sof+Pasuk+%28%D7%83%29%3A+fin+del+vers%C3%ADculo&footer=3+funciones%3A+acento+t%C3%B3nico+%C2%B7+sintaxis+%C2%B7+melod%C3%ADa",
    "visualDiagramCaption": "Función sintáctica y musical de los Teamim en Daat Mikrá.",
    "detailedSteps": [
      { "badge": "1️⃣ Etnajtá (֑)", "title": "Divisor central del versículo", "detail": "En Génesis 1:1 va bajo אֱלֹהִ֑ים, separando sujeto+verbo de los objetos directos." },
      { "badge": "2️⃣ Sof Pasuk (׃)", "title": "Cierre del versículo", "detail": "Significa literalmente 'fin de versículo' (como el punto final)." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Sof Pasuk (׃)", "problemLatex": "...וְאֵת הָאָרֶץ׃", "stepsLatex": ["Los dos puntos grandes ׃ cierran el versículo."], "finalAnswerLatex": "Fin del versículo." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "Pensar que los Teamim solo sirven para cantar.", "rightTitle": "Forma correcta", "rightLatex": "Guían también la sílaba tónica y la sintaxis.", "whyItHappens": "Desconocer su papel en la puntuación masorética." },
    "miniCheck": { "prompt": "⚡ ¿Qué marca el signo Etnajtá (֑) en medio de un versículo?", "options": ["Fin del libro", "Divide el versículo en dos mitades lógicas", "Cambia la vocal a 'U'"], "correctIndex": 1, "successFeedback": "¡Exacto! Es el mayor divisor interno del versículo.", "retryFeedback": "Su raíz significa 'descansar / hacer pausa'." },
    "extraMiniChecks": [{ "prompt": "⚡ ¿Qué significa סוֹף פָּסוּק (Sof Pasuk ׃)?", "options": ["Inicio de capítulo", "Fin de versículo", "Sin pausa"], "correctIndex": 1, "successFeedback": "¡Muy bien! Sof = fin, Pasuk = versículo.", "retryFeedback": "Equivale al punto final." }],
    "funSuccessMessages": ["¡Excelente! Ya lees con criterio masorético estilo Daat Mikrá."],
    "funErrorMessages": ["¡Repasa Etnajtá (centro) vs. Sof Pasuk (final)!"]
  },
  "tema-heb-dm-paralelismo": {
    "topicId": "tema-heb-dm-paralelismo",
    "realWorldHook": "La poesía de los Salmos y Proverbios no rima con terminaciones, ¡rima con **IDEAS**! **Daat Mikrá** llama a esto *Takbolet* (paralelismo).",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en los Salmos muchas veces dicen la misma idea dos veces con palabras distintas?",
      "profeExplain": "¡Eso es el **Paralelismo Sinónimo**! Como en Salmo 119:105: 'Lámpara es a mis pies tu palabra // y luz a mi camino' (נֵר // אוֹר). Y en Proverbios aparece el **Paralelismo Antitético**, que contrasta dos opuestos: 'El hijo sabio alegra al padre // el hijo necio es tristeza de su madre'.",
      "mateoAha": "¡Qué herramienta tan poderosa! Si no entiendo una palabra en A, su pareja en B me la explica."
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=DAAT+MIKR%C3%81+%C2%B7+POES%C3%8DA&title=Paralelismo+B%C3%ADblico+%28%D7%AA%D6%BC%D6%B7%D7%A7%D6%B0%D7%91%D6%BC%D6%B9%D7%9C%D6%B6%D7%AA%29&left=Sin%C3%B3nimo%3A+%D7%A0%D6%B5%D7%A8+%28l%C3%A1mpara%29+%2F%2F+%D7%90%D7%95%D6%B9%D7%A8+%28luz%29&right=Antit%C3%A9tico%3A+%D7%97%D6%B8%D7%9B%D6%B8%D7%9D+%28sabio%29+vs.+%D7%9B%D6%BC%D6%B0%D7%A1%D6%B4%D7%99%D7%9C+%28necio%29&footer=La+poes%C3%ADa+del+Tanaj+rima+con+ideas",
    "visualDiagramCaption": "Paralelismo sinónimo y antitético en Tehilim y Mishlei.",
    "detailedSteps": [
      { "badge": "1️⃣ Sinónimo", "title": "Refuerza la idea con sinónimos", "detail": "Salmo 19:2 (הַשָּׁמַיִם // הָרָקִיעַ) · Salmo 119:105 (נֵר // אוֹר)." },
      { "badge": "2️⃣ Antitético", "title": "Contrasta conductas opuestas", "detail": "Proverbios 10:1 (חָכָם sabio vs. כְּסִיל necio)." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Salmo 119:105", "problemLatex": "נֵר־לְרַגְלִי דְבָרֶךָ // וְאוֹר לִנְתִיבָתִי", "stepsLatex": ["נֵר (lámpara) ↔ אוֹר (luz)."], "finalAnswerLatex": "Paralelismo sinónimo." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "Leer cada hemistiquio aislado del otro.", "rightTitle": "Forma correcta", "rightLatex": "Usar la segunda línea para iluminar la primera.", "whyItHappens": "Leer poesía hebrea como prosa occidental." },
    "miniCheck": { "prompt": "⚡ En Proverbios 10:1 (hijo sabio vs. hijo necio), ¿qué paralelismo hay?", "options": ["Sinónimo", "Antitético (contraste)", "Ninguno"], "correctIndex": 1, "successFeedback": "¡Exacto! Contrasta sabio frente a necio.", "retryFeedback": "Es una oposición directa entre dos conductas." },
    "extraMiniChecks": [{ "prompt": "⚡ En Salmo 119:105, ¿qué palabra hace pareja paralela con נֵר (lámpara)?", "options": ["אוֹר (luz)", "מַיִם (agua)", "אֶבֶן (piedra)"], "correctIndex": 0, "successFeedback": "¡Muy bien! נֵר (lámpara) // אוֹר (luz).", "retryFeedback": "Busca el sinónimo luminoso." }],
    "funSuccessMessages": ["¡Súper! Ya lees Tehilim y Mishlei con ojos de comentarista."],
    "funErrorMessages": ["¡Compara las dos mitades del versículo!"]
  },
  "tema-heb-dm-semantica": {
    "topicId": "tema-heb-dm-semantica",
    "realWorldHook": "En la Biblia hebrea hay palabras cuyo peso espiritual es inmenso: **Jésed**, **Emet**, **Mishpat**, **Tzedaká**, **Kadosh** y **Berit**. ¡Conócelas a fondo!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué siempre aparecen juntas 'Jésed veEmet' y 'Mishpat uTzedaká'?",
      "profeExplain": "¡Porque se completan! **חֶסֶד** (*Jésed*) es bondad leal de pacto y **אֱמֶת** (*Emet*) es fidelidad firme. **מִשְׁפָּט** (*Mishpat*) es justicia legal imparcial y **צְדָקָה** (*Tzedaká*) es rectitud compasiva. Y **בְּרִית** (*Berit*) es el Pacto solemne.",
      "mateoAha": "¡Qué riqueza! Cada palabra encierra un mundo ético y espiritual."
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=SEM%C3%81NTICA+DAAT+MIKR%C3%81&title=%D7%97%D6%B6%D7%A1%D6%B6%D7%93+%D7%95%D6%B6%D7%90%D6%B1%D7%9E%D6%B6%D7%AA+%C2%B7+%D7%9E%D6%B4%D7%A9%D7%B0%D7%81%D7%A4%D6%BC%D6%B8%D7%98+%D7%95%D6%BC%D7%A6%D6%B0%D7%93%D6%B8%D7%A7%D6%B8%D7%94&left=%D7%97%D6%B6%D7%A1%D6%B6%D7%93+%28bondad+leal%29+%C2%B7+%D7%90%D6%B1%D7%9E%D6%B6%D7%AA+%28fidelidad%29&right=%D7%A7%D6%B8%D7%93%D7%95%D6%B9%D7%A9%D7%81+%28consagrado%29+%C2%B7+%D7%91%D6%BC%D6%B0%D7%A8%D6%B4%D7%99%D7%AA+%28pacto%29&footer=T%C3%A9rminos+centrales+de+la+Tor%C3%A1+y+los+Profetas",
    "visualDiagramCaption": "Pares semánticos fundamentales del hebreo bíblico.",
    "detailedSteps": [
      { "badge": "1️⃣ Pacto y Lealtad", "title": "Jésed, Emet y Berit", "detail": "חֶסֶד (amor leal de pacto) · אֱמֶת (verdad/fidelidad) · בְּרִית (alianza/pacto)." },
      { "badge": "2️⃣ Ética y Santidad", "title": "Mishpat, Tzedaká y Kadosh", "detail": "מִשְׁפָּט (justicia recta) · צְדָקָה (rectitud compasiva) · קָדוֹשׁ (apartado/santo)." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Éxodo 34:6", "problemLatex": "רַב־חֶסֶד וֶאֱמֶת", "stepsLatex": ["Abundante en bondad leal (Jésed) y fidelidad (Emet)."], "finalAnswerLatex": "Bondad leal y fidelidad." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "Reducir Kadosh o Jésed a palabras genéricas.", "rightTitle": "Forma correcta", "rightLatex": "Comprender su raíz de pacto y consagración.", "whyItHappens": "Traducir sin contexto bíblico." },
    "miniCheck": { "prompt": "⚡ ¿Qué significa el concepto bíblico בְּרִית (Berit)?", "options": ["Pacto / Alianza", "Edificio", "Canción"], "correctIndex": 0, "successFeedback": "¡Exacto! Berit = Pacto o Alianza.", "retryFeedback": "Recuerda: Berit Jadashá (Nuevo Pacto)." },
    "extraMiniChecks": [{ "prompt": "⚡ ¿Cuál es el sentido raíz de קָדוֹשׁ (Kadosh)?", "options": ["Antiguo", "Apartado / consagrado", "Rápido"], "correctIndex": 1, "successFeedback": "¡Muy bien! Kadosh = apartado para Dios.", "retryFeedback": "Levítico 19:2: 'Santos seréis'." }],
    "funSuccessMessages": ["¡Impecable! Dominas el vocabulario teológico del Tanaj."],
    "funErrorMessages": ["¡Repasa el sentido bíblico de cada término!"]
  },
  "tema-heb-dm-lectura-tanaj": {
    "topicId": "tema-heb-dm-lectura-tanaj",
    "realWorldHook": "¡Llegó la meta! Aquí integras letras, Niqqud, Vav HaHipuj, sufijos posesivos y Teamim leyendo versículos reales de **Bereshit 1:1**, el **Shemá** y **Tehilim 23 y 121**.",
    "comic": {
      "mateoAsk": "Profe, en Génesis 1:1 aparece dos veces la palabra אֵת (*Et*). ¿Por qué no se traduce al español?",
      "profeExplain": "¡Porque **אֵת** (*Et*) ante un sustantivo definido es la etiqueta gramatical del **Objeto Directo**! Marca QUÉ creó Dios (*Et HaShamayim veEt HaAretz* = los cielos y la tierra). ¡Y en Salmo 23:1 **לֹא אֶחְסָר** significa 'Nada me faltará'!",
      "mateoAha": "¡Qué satisfacción leer directamente Génesis 1:1, Deuteronomio 6:4 y Salmo 23:1 en hebreo!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=heb&badge=LECTURA+DEL+TANAJ&title=Bereshit+1%3A1+%C2%B7+Shem%C3%A1+%C2%B7+Tehilim+23&left=%D7%90%D6%B5%D7%AA+%3D+marcador+de+Objeto+Directo&right=%D7%A9%D6%B0%D7%81%D7%9E%D6%B7%D7%A2+%3D+%C2%A1Escucha%21+%C2%B7+%D7%9C%D6%B9%D7%90+%D7%90%D6%B6%D7%97%D6%B0%D7%A1%D6%B8%D7%A8+%3D+Nada+me+faltar%C3%A1&footer=Integraci%C3%B3n+completa+de+Hebreo+B%C3%ADblico",
    "visualDiagramCaption": "Lectura guiada de versículos fundamentales del Tanaj.",
    "detailedSteps": [
      { "badge": "1️⃣ Bereshit 1:1", "title": "בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ", "detail": "אֵת marca los objetos directos definidos ('los cielos' y 'la tierra')." },
      { "badge": "2️⃣ Shemá y Tehilim", "title": "Deut. 6:4 · Salmo 23:1 · Salmo 121:1", "detail": "שְׁמַע (¡Escucha!, imperativo) · לֹא אֶחְסָר (nada me faltará) · מֵאַיִן יָבֹא עֶזְרִי (¿de dónde vendrá mi ayuda?)." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Salmo 23:1", "problemLatex": "ה׳ רֹעִי לֹא אֶחְסָר", "stepsLatex": ["El Señor es mi pastor, nada me faltará."], "finalAnswerLatex": "Nada me faltará." },
      { "level": "EXAMEN", "title": "Génesis 1:1", "problemLatex": "Función de אֵת", "stepsLatex": ["Precede a הַשָּׁמַיִם y הָאָרֶץ."], "finalAnswerLatex": "Marcador de Objeto Directo Definido." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "Traducir אֵת como 'y' o confundir לֹא אֶחְסָר con לֹא אִירָא.", "rightTitle": "Forma correcta", "rightLatex": "אֵת = marcador de objeto directo; לֹא אֶחְסָר = nada me faltará.", "whyItHappens": "Confundir versículos cercanos o partículas sin traducción directa." },
    "miniCheck": { "prompt": "⚡ En Génesis 1:1, ¿qué función tiene la partícula אֵת (Et)?", "options": ["Marca el Objeto Directo Definido", "Significa 'y'", "Es un verbo en pasado"], "correctIndex": 0, "successFeedback": "¡Exacto! Señala el objeto directo ('los cielos' y 'la tierra').", "retryFeedback": "No se traduce literalmente al español." },
    "extraMiniChecks": [{ "prompt": "⚡ ¿Qué modo verbal es שְׁמַע (Shemá) en Deuteronomio 6:4?", "options": ["Pasado", "Imperativo ('¡Escucha!')", "Futuro"], "correctIndex": 1, "successFeedback": "¡Muy bien! Es un llamado imperativo directo.", "retryFeedback": "¡Oye, Israel!" }],
    "funSuccessMessages": ["¡Jazak Ve’ematz! Completaste toda la ruta de Hebreo Bíblico y Daat Mikrá."],
    "funErrorMessages": ["¡Vuelve a escuchar el versículo con 🔊 y revisa cada palabra!"]
  }
};
