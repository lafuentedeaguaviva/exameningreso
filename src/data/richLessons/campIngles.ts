import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas de Inglés A1–B1 (4 campamentos · 13 temas con gráficos SVG exactos)
 */
export const CAMP_INGLES_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-eng-a1-tobe": {
    "topicId": "tema-eng-a1-tobe",
    "realWorldHook": "¿Sabías que en inglés para decir tu edad NO se usa 'have'? ¡Se usa el verbo To Be! Es como si dijeras 'Yo soy 15 años' en lugar de 'Yo tengo 15 años'. ¡Suena raro, pero es la forma correcta y súper fácil de recordar!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en inglés se dice 'I am 15 years old' y no 'I have 15 years'? ¡En español decimos 'tengo'!",
      "profeExplain": "¡Excelente pregunta, Mateo! En inglés, la edad se expresa con el verbo To Be: 'I am 15 years old' significa literalmente 'Yo soy 15 años viejo'. Fíjate en el gráfico: dice 'I am 15 years old' y también 'She is happy' y 'They are students'. La clave está en que To Be es el verbo comodín para presentaciones, edad y estados. Nunca uses 'have' para la edad.",
      "mateoAha": "¡Ah, ya entendí! Entonces para la edad siempre uso am/is/are, y nunca 'have'. ¡Es como decir 'yo soy 15' en lugar de 'yo tengo 15'!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+A1+%C2%B7+VERB+TO+BE&title=am+%C2%B7+is+%C2%B7+are&left=I+am+15+years+old&right=She+is+%2F+They+are&footer=Age+in+English+uses+To+Be+%28never+%22have%22%29",
    "visualDiagramCaption": "Verb To Be: I am 15 years old, She is happy, They are students.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Conoce los pronombres y sus formas",
        "detail": "En inglés, cada pronombre tiene su forma del verbo To Be:\nI → am\nYou → are\nHe → is\nShe → is\nIt → is\nWe → are\nThey → are\n\nAsí que cuando quieras presentarte, solo une el pronombre con su forma:\nI am Mateo.\nShe is mi hermana.\nThey are mis amigos."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "La edad SIEMPRE con To Be",
        "detail": "Para decir tu edad en inglés, usa To Be + número + years old.\nEjemplo: I am 15 years old. (Tengo 15 años)\nShe is 12 years old. (Ella tiene 12 años)\nThey are 20 years old. (Ellos tienen 20 años)\n\nNUNCA digas 'I have 15 years'. Eso suena a que posees 15 años, ¡como si fueran objetos!"
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Presentaciones y estados de ánimo",
        "detail": "También usamos To Be para decir de dónde somos, cómo estamos y qué somos.\nI am from Bolivia. (Soy de Bolivia)\nWe are from Bolivia. (Somos de Bolivia)\nShe is happy. (Ella está feliz)\nThey are students. (Ellos son estudiantes)\n\nRecuerda: To Be es el verbo comodín que sostiene casi todas las presentaciones en inglés."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Completa con am, is o are: I ___ 15 years old.",
        "stepsLatex": [
          "El pronombre es 'I', y su forma del verbo To Be es 'am'.",
          "Entonces la oración queda: I am 15 years old."
        ],
        "finalAnswerLatex": "I am 15 years old."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Traduce al inglés: 'Mi hermana y yo somos de Bolivia. Ella tiene 12 años.'",
        "stepsLatex": [
          "Identifica los pronombres: 'Mi hermana y yo' = We (nosotros), 'Ella' = She.",
          "Para 'somos de Bolivia': We are from Bolivia.",
          "Para 'Ella tiene 12 años': She is 12 years old. (Recuerda: edad con To Be, no 'have')."
        ],
        "finalAnswerLatex": "We are from Bolivia. She is 12 years old."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "I have 15 years.",
      "rightTitle": "Forma correcta",
      "rightLatex": "I am 15 years old.",
      "whyItHappens": "En español decimos 'tengo 15 años', pero en inglés la edad se expresa con el verbo To Be. 'Have' se usa para posesión, no para edad."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cómo se dice correctamente 'Ella tiene 12 años' en inglés?",
      "options": [
        "She have 12 years.",
        "She is 12 years old.",
        "She has 12 years."
      ],
      "correctIndex": 1,
      "successFeedback": "¡Muy bien! La edad en inglés siempre usa el verbo To Be: She is 12 years old.",
      "retryFeedback": "Recuerda: para la edad no se usa 'have' ni 'has', sino el verbo To Be. Inténtalo de nuevo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es la forma correcta del verbo To Be para 'They'?",
        "options": [
          "They is",
          "They are",
          "They am"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! 'They' siempre va con 'are'.",
        "retryFeedback": "Revisa la regla: I am, you/we/they are, he/she/it is. ¿Cuál corresponde a 'they'?"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas el verbo To Be para la edad.",
      "¡Súper! Ahora puedes presentarte como un nativo.",
      "¡Excelente trabajo! Sigue así."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Repasa la regla y vuelve a intentarlo.",
      "Casi lo tienes. Recuerda: la edad va con To Be, no con 'have'.",
      "¡Ánimo! Con práctica lo lograrás."
    ]
  },
  "tema-eng-a1-articles": {
    "topicId": "tema-eng-a1-articles",
    "realWorldHook": "¿Alguna vez dijiste 'a orange' y sonó raro? ¡A todos nos pasa! En inglés, los artículos 'a' y 'an' son como un puente para que las palabras fluyan sin choques. Hoy aprenderás a usarlos como un experto.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces decimos 'a book' y otras 'an apple'? ¿No es lo mismo?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: 'a book' usa 'a' porque 'book' empieza con sonido consonante, mientras que 'an apple' usa 'an' porque 'apple' empieza con sonido vocal. La regla es simple: 'a' antes de sonido consonante, 'an' antes de sonido vocal. Y ojo, no es la letra, sino el sonido: 'an hour' porque la 'h' es muda.",
      "mateoAha": "¡Ah, ya entendí! Es como un puente: 'an' pone una 'n' para que dos vocales no choquen. ¡Y tengo que escuchar el sonido, no solo ver la letra!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+A1+%C2%B7+ARTICLES&title=A+%C2%B7+An+%C2%B7+The+%26+Plurals&left=a+book+%28consonant+sound%29&right=an+apple+%28vowel+sound%29&footer=Use+%22an%22+before+vowel+sounds%3A+an+hour%2C+an+umbrella",
    "visualDiagramCaption": "Articles: a book (sonido consonante) vs. an apple (sonido vocal).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Escucha el sonido inicial",
        "detail": "Para elegir entre 'a' y 'an', no mires la letra, escucha el sonido con el que empieza la palabra.\nSi suena como consonante (b, c, d, f, g, etc.), usa 'a'.\nSi suena como vocal (a, e, i, o, u), usa 'an'.\nEjemplo: 'book' suena /b/ (consonante) → 'a book'.\nEjemplo: 'apple' suena /a/ (vocal) → 'an apple'."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Cuidado con las letras tramposas",
        "detail": "Algunas palabras empiezan con vocal escrita pero suenan como consonante, o al revés.\n'University' se escribe con 'u', pero suena /yu/ (como 'y' consonante) → 'a university'.\n'Hour' se escribe con 'h', pero la 'h' es muda, suena /au/ (vocal) → 'an hour'.\n'Umbrella' suena /u/ (vocal) → 'an umbrella'.\nSiempre pregunta: ¿cómo suena al inicio?"
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Plurales: agrega -s, -es o -ies",
        "detail": "Para formar el plural de sustantivos regulares:\n- Agrega -s a la mayoría: book → books.\n- Agrega -es si termina en -s, -sh, -ch, -x, -z: bus → buses, box → boxes.\n- Si termina en consonante + y, cambia la y por i y agrega -es: city → cities.\n- Si termina en vocal + y, solo agrega -s: boy → boys.\nRecuerda: el artículo 'a/an' no se usa en plural; usamos 'some' o ningún artículo."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Completa con 'a' o 'an': ___ cat, ___ elephant, ___ hour, ___ university.",
        "stepsLatex": [
          "cat suena /k/ (consonante) → a cat",
          "elephant suena /e/ (vocal) → an elephant",
          "hour suena /au/ (vocal, h muda) → an hour",
          "university suena /yu/ (consonante) → a university"
        ],
        "finalAnswerLatex": "a cat, an elephant, an hour, a university"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "En una tienda en Bolivia, ves estos productos: ___ apple (Bs. 2), ___ book (Bs. 30), ___ umbrella (Bs. 25), ___ orange (Bs. 3). Escribe el artículo correcto y el plural de cada uno.",
        "stepsLatex": [
          "apple: sonido vocal /a/ → an apple; plural: apples",
          "book: sonido consonante /b/ → a book; plural: books",
          "umbrella: sonido vocal /u/ → an umbrella; plural: umbrellas",
          "orange: sonido vocal /o/ → an orange; plural: oranges"
        ],
        "finalAnswerLatex": "an apple (apples), a book (books), an umbrella (umbrellas), an orange (oranges)"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "a orange, an university",
      "rightTitle": "Forma correcta",
      "rightLatex": "an orange, a university",
      "whyItHappens": "Porque nos guiamos por la letra escrita y no por el sonido. 'Orange' empieza con sonido vocal /o/, y 'university' empieza con sonido consonante /yu/."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es correcto?",
      "options": [
        "a hour",
        "an hour",
        "a hour"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! 'Hour' suena con vocal /au/ porque la 'h' es muda, por eso usamos 'an'.",
      "retryFeedback": "Pista: escucha el sonido inicial de 'hour'. ¿Suena como vocal o consonante?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el plural correcto de 'city'?",
        "options": [
          "citys",
          "cities",
          "cityes"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Si termina en consonante + y, cambiamos la y por i y agregamos -es.",
        "retryFeedback": "Recuerda: consonante + y → i + es."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! ¡Estás dominando los artículos!",
      "¡Sigue así, campeón!"
    ],
    "funErrorMessages": [
      "¡No te preocupes, inténtalo de nuevo!",
      "¡Casi! Revisa el sonido inicial."
    ]
  },
  "tema-eng-a1-present": {
    "topicId": "tema-eng-a1-present",
    "realWorldHook": "¿Sabías que en Bolivia casi todos tenemos una rutina diaria? Por ejemplo, tu hermano juega fútbol, tu mamá cocina salteñas y tú estudias para el examen. Hoy aprenderás a contar esas rutinas en inglés sin equivocarte con la -s ni con do/does.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces decimos 'She plays' y otras veces 'Does she play'? ¡No entiendo por qué desaparece la -s!",
      "profeExplain": "Mira el gráfico: dice 'She plays / Does she play?' y 'They play / Do they play?'. La regla es simple: cuando preguntas con 'does', el verbo principal vuelve a su forma base, por eso 'plays' se convierte en 'play'. Con 'do' para they, el verbo también queda en forma base.",
      "mateoAha": "¡Ah! Entonces la -s solo aparece en afirmativo con he, she, it. En preguntas con does, el verbo se queda sin -s. ¡Qué fácil!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+A1+%C2%B7+PRESENT+SIMPLE&title=Do+%2F+Does+%26+Third+Person+-s&left=She+plays+%2F+Does+she+play%3F&right=They+play+%2F+Do+they+play%3F&footer=With+%22does%22%2C+the+main+verb+returns+to+base+form",
    "visualDiagramCaption": "Present Simple: She plays vs. Does she play? (con \"does\" el verbo vuelve a su forma base).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Afirmativo con He, She, It: agrega -s, -es o -ies",
        "detail": "Para hablar de rutinas de una sola persona (he, she, it), el verbo cambia.\n\nRegla general: agrega -s al verbo base.\nEjemplo: She plays soccer every day.\n\nSi el verbo termina en -o, -ch, -sh, -ss, -x, agrega -es.\nEjemplo: He watches TV.\n\nSi termina en consonante + y, cambia la y por i y agrega -es.\nEjemplo: She studies English.\n\nAsí de fácil: la -s es como una etiqueta que solo usan he, she e it."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Preguntas con Do y Does: el verbo vuelve a su forma base",
        "detail": "Para preguntar sobre rutinas, usamos Do o Does al inicio.\n\nUsa Do con I, you, we, they.\nEjemplo: Do they play soccer?\n\nUsa Does con he, she, it.\nEjemplo: Does she play soccer?\n\nOJO: cuando usas does, el verbo principal pierde la -s y queda en forma base.\nAsí: She plays → Does she play?\n\nRecuerda: does ya lleva la -s, por eso el verbo no la necesita."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "No confundas Is con Does",
        "detail": "Is se usa para describir con el verbo to be (ser/estar).\nEjemplo: Is she a teacher? (¿Es ella maestra?)\n\nDoes se usa para preguntar sobre acciones (verbos de acción).\nEjemplo: Does she teach English? (¿Ella enseña inglés?)\n\nSi la pregunta es sobre una acción, usa Do o Does, nunca Is.\n\nTruco: si después de la pregunta hay un verbo de acción (play, study, like), usa do/does."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: rutina de Ana",
        "problemLatex": "Completa: Ana ___ (study) every day. Luego pregunta: ___ Ana ___ (study) every day?",
        "stepsLatex": [
          "Ana es 'she', así que en afirmativo el verbo study cambia a studies (consonante + y → i + es).",
          "Afirmativo: Ana studies every day.",
          "Para preguntar con 'she' usamos Does, y el verbo vuelve a su forma base: study.",
          "Pregunta: Does Ana study every day?"
        ],
        "finalAnswerLatex": "Ana studies every day. Does Ana study every day?"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: preguntas sobre tu familia",
        "problemLatex": "Traduce: ¿Tu hermano juega fútbol? (your brother = he). Luego responde afirmativamente usando 'play'.",
        "stepsLatex": [
          "El sujeto es 'your brother' (he), así que usamos Does para preguntar.",
          "El verbo 'play' en pregunta con does queda en forma base: play.",
          "Pregunta: Does your brother play soccer?",
          "Para responder afirmativamente con he, el verbo lleva -s: He plays soccer."
        ],
        "finalAnswerLatex": "Does your brother play soccer? Yes, he plays soccer."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: olvidar la -s o usar Is",
      "wrongLatex": "She play soccer. / Is she play soccer?",
      "rightTitle": "Forma correcta: usar -s en afirmativo y Does en preguntas",
      "rightLatex": "She plays soccer. / Does she play soccer?",
      "whyItHappens": "Porque en español no cambiamos el verbo para 'ella' y pensamos que 'is' sirve para todo. Pero en inglés la -s es obligatoria con he/she/it en afirmativo, y para preguntas de acción usamos does."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la forma correcta de preguntar por la rutina de Pedro (he)?",
      "options": [
        "Does Pedro play soccer?",
        "Do Pedro play soccer?",
        "Is Pedro play soccer?"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Muy bien! Con he/she/it usamos Does y el verbo vuelve a su forma base: play.",
      "retryFeedback": "Pista: recuerda que para he/she/it la pregunta empieza con Does, y el verbo no lleva -s."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es la forma correcta en afirmativo con 'she'?",
        "options": [
          "She study English.",
          "She studies English.",
          "She studys English."
        ],
        "correctIndex": 1,
        "successFeedback": "¡Excelente! Con she, study cambia a studies (consonante + y → i + es).",
        "retryFeedback": "Pista: recuerda la regla de cambiar la y por i y agregar -es cuando la y va después de consonante."
      },
      {
        "prompt": "⚡ ¿Cuál es la pregunta correcta para 'they play soccer'?",
        "options": [
          "Does they play soccer?",
          "Do they play soccer?",
          "Is they play soccer?"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Con they usamos Do y el verbo queda en forma base: play.",
        "retryFeedback": "Pista: para I, you, we, they usamos Do, no Does."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la -s y do/does como un campeón.",
      "¡Súper! Ahora puedes contar tus rutinas en inglés sin miedo.",
      "¡Excelente trabajo! La -s ya no es un misterio para ti."
    ],
    "funErrorMessages": [
      "¡Tranquilo! Revisa la regla de la -s y vuelve a intentarlo.",
      "¡Ánimo! Piensa si el sujeto es he/she/it o they, y si es pregunta o afirmación.",
      "¡No te rindas! Recuerda: con does, el verbo vuelve a su forma base."
    ]
  },
  "tema-eng-a1-vocab": {
    "topicId": "tema-eng-a1-vocab",
    "realWorldHook": "¿Alguna vez escuchaste a alguien decir 'library' y pensaste que era una librería? ¡Cuidado! En inglés, 'library' es biblioteca, y 'librería' se dice 'bookstore'. Hoy vamos a entrenar tu oído y a descubrir estos 'falsos amigos' que se disfrazan de palabras conocidas.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en la canción dicen 'I study at the library' y el video muestra una biblioteca? ¡Yo pensé que era una librería!",
      "profeExplain": "¡Exacto, Mateo! 'Library' suena parecido a 'librería', pero en inglés significa biblioteca. En el gráfico vemos 'Good morning', 'Thank you' y 'Where is the school?'. Si quieres comprar un libro, debes decir 'bookstore', no 'library'. Y ojo con 'actually': no es 'actualmente', sino 'en realidad'.",
      "mateoAha": "¡Ah, ya entendí! Los falsos amigos se visten como palabras del español, pero significan otra cosa. Tengo que escuchar con atención y no dejarme engañar."
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+A1+%C2%B7+ESSENTIALS&title=Daily+Greetings+%26+Vocab&left=Good+morning+%2F+Thank+you&right=Where+is+the+school%3F&footer=Listen+and+repeat+aloud+to+train+your+ear",
    "visualDiagramCaption": "Vocabulario esencial A1: Good morning, Thank you, Where is the school?",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Escucha y repite en voz alta",
        "detail": "Usa el botón 🔊 para escuchar cada palabra o frase.\nRepite en voz alta imitando la pronunciación.\nAsí entrenas tu oído y tu boca al mismo tiempo.\nNo tengas miedo de equivocarte: ¡la práctica hace al maestro!"
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Identifica los falsos amigos",
        "detail": "Los falsos amigos son palabras que se parecen al español pero significan otra cosa.\nPor ejemplo: 'library' = biblioteca (no librería).\n'Actually' = en realidad (no actualmente).\n'Bookstore' = librería (no biblioteca).\nHaz una lista mental de estas palabras trampa."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Practica con frases cotidianas",
        "detail": "Escucha frases como 'Good morning', 'Thank you', 'Where is the school?'.\nRepítelas varias veces hasta que suenen naturales.\nLuego, úsalas en situaciones reales: saludar, agradecer, preguntar direcciones.\nCuanto más las uses, mejor las recordarás."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: escucha y comprende",
        "problemLatex": "Escucha la frase: 'I study at the library.' ¿Qué significa?",
        "stepsLatex": [
          "Paso 1: Escucha con atención la palabra 'library'.",
          "Paso 2: Recuerda que 'library' significa biblioteca, no librería.",
          "Paso 3: La frase completa es 'Estudio en la biblioteca'."
        ],
        "finalAnswerLatex": "\\text{Significado: Estudio en la biblioteca.}"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: uso en contexto",
        "problemLatex": "Completa la conversación con la palabra correcta: 'I need to buy a book. Where is the ______?' (library / bookstore)",
        "stepsLatex": [
          "Paso 1: La persona quiere comprar un libro, no estudiar en una biblioteca.",
          "Paso 2: 'Library' es biblioteca; 'bookstore' es librería.",
          "Paso 3: Entonces, la palabra correcta es 'bookstore'."
        ],
        "finalAnswerLatex": "\\text{Respuesta: bookstore. Frase completa: Where is the bookstore?}"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "\\text{Traducir 'library' como 'librería' y 'actually' como 'actualmente'.}",
      "rightTitle": "Forma correcta",
      "rightLatex": "\\text{'Library' = biblioteca; 'actually' = en realidad.}",
      "whyItHappens": "Porque estas palabras se parecen mucho al español, pero tienen un significado diferente. Es un truco del idioma que se llama 'falso amigo'."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa 'library' en inglés?",
      "options": [
        "Librería",
        "Biblioteca",
        "Libro"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Muy bien! 'Library' es biblioteca. Recuerda que 'librería' se dice 'bookstore'.",
      "retryFeedback": "Casi. Piensa: si quieres comprar libros vas a una librería, pero si vas a estudiar, vas a la..."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué significa 'actually' en inglés?",
        "options": [
          "Actualmente",
          "En realidad",
          "Ahora"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! 'Actually' significa 'en realidad', no 'actualmente'.",
        "retryFeedback": "No exactamente. 'Actualmente' en inglés es 'currently'. 'Actually' es un falso amigo."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Tu oído está mejorando.",
      "¡Genial! Ya no te dejas engañar por los falsos amigos.",
      "¡Sigue así! Cada vez entiendes más inglés."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Los falsos amigos son tramposos, pero con práctica los dominarás.",
      "¡Ánimo! Escucha de nuevo y repite en voz alta.",
      "¡Tú puedes! La práctica hace al maestro."
    ]
  },
  "tema-eng-a1-continuous": {
    "topicId": "tema-eng-a1-continuous",
    "realWorldHook": "¿Alguna vez has querido contar lo que estás haciendo justo ahora, como cuando estás comiendo una salteña o esperando el micro? En inglés, para eso usamos el Present Continuous. ¡Es como transmitir en vivo lo que haces en este momento!",
    "comic": {
      "mateoAsk": "Profe, ¿cómo digo 'estoy estudiando ahora mismo' en inglés? ¿Es 'I studying'?",
      "profeExplain": "¡Casi, Mateo! Pero recuerda que en Present Continuous necesitas el verbo To Be. La fórmula es am/is/are + verbo-ING. Por ejemplo, 'I am studying right now' significa 'estoy estudiando ahora mismo'. En el gráfico ves la diferencia: 'I study' es rutina, mientras que 'I am studying' es lo que haces en este instante. Las palabras clave son 'now', 'right now' y 'at the moment'.",
      "mateoAha": "¡Ah, ya entendí! Siempre necesito el verbo To Be antes del verbo con -ing. Entonces 'I am studying right now' es correcto, no 'I studying'."
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+A1%2B+%C2%B7+CONTINUOUS&title=am%2Fis%2Fare+%2B+verb-ING&left=I+study+%28routine%29&right=I+am+studying+%28right+now%29&footer=Signals%3A+now%2C+right+now%2C+at+the+moment",
    "visualDiagramCaption": "Present Continuous: I am studying right now (acción ocurriendo en este momento).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Elige el verbo To Be correcto",
        "detail": "El verbo To Be cambia según el sujeto:\nI → am\nYou, We, They → are\nHe, She, It → is\nPor ejemplo:\nI am\nYou are\nHe is\nElla es 'She is'\nEllos son 'They are'"
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Convierte el verbo a -ING",
        "detail": "Toma el verbo principal y añade -ing al final.\nEjemplos:\nstudy → studying\nplay → playing\nwatch → watching\nSi el verbo termina en -e, quita la -e y agrega -ing:\nwrite → writing\nmake → making\nSi es corto y termina en consonante-vocal-consonante, duplica la consonante:\nrun → running\nsit → sitting"
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Arma la oración completa",
        "detail": "Une el sujeto + verbo To Be + verbo-ING + complemento (si es necesario).\nEstructura: Sujeto + am/is/are + verbo-ING + ...\nEjemplo: I am studying right now.\nSignifica: Estoy estudiando ahora mismo.\nPuedes añadir expresiones de tiempo como 'now', 'right now', 'at the moment' para indicar que la acción ocurre en este instante."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Completa: She ___ (read) a book right now.",
        "stepsLatex": [
          "Sujeto: She → verbo To Be: is",
          "Verbo read → reading (agregamos -ing)",
          "Unimos: She is reading a book right now."
        ],
        "finalAnswerLatex": "She is reading a book right now."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Traduce: 'Estamos comprando pan en la tienda en este momento.' (We / buy / bread / at the store / right now)",
        "stepsLatex": [
          "Sujeto: We → verbo To Be: are",
          "Verbo buy → buying",
          "Ordenamos: We are buying bread at the store right now."
        ],
        "finalAnswerLatex": "We are buying bread at the store right now."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "I studying right now.",
      "rightTitle": "Forma correcta",
      "rightLatex": "I am studying right now.",
      "whyItHappens": "Olvidamos incluir el verbo To Be (am/is/are) porque en español no siempre lo usamos. En inglés, el Present Continuous siempre necesita el verbo To Be antes del verbo en -ing."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál oración es correcta para decir 'Él está jugando fútbol ahora'?",
      "options": [
        "He playing soccer now.",
        "He is playing soccer now.",
        "He are playing soccer now."
      ],
      "correctIndex": 1,
      "successFeedback": "¡Muy bien! 'He is playing soccer now' usa el verbo To Be correcto (is) y el verbo en -ing (playing).",
      "retryFeedback": "Recuerda: para 'he' el verbo To Be es 'is', y el verbo principal lleva -ing. Intenta de nuevo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué palabra clave indica que debemos usar Present Continuous?",
        "options": [
          "every day",
          "now",
          "usually"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! 'Now' indica que la acción ocurre en este momento, por eso usamos Present Continuous.",
        "retryFeedback": "Las palabras como 'every day' o 'usually' indican rutina (Present Simple). Busca la que signifique 'ahora'."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Estás dominando el Present Continuous como un campeón.",
      "¡Súper! Ahora puedes describir lo que pasa en vivo y en directo.",
      "¡Excelente trabajo! Sigue así, cada vez lo haces mejor."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Los errores son parte del aprendizaje. Sigue intentando.",
      "¡Ánimo! Revisa los pasos y verás que pronto te sale.",
      "¡Tú puedes! Practica un poco más y lo lograrás."
    ]
  },
  "tema-eng-a1-there-is": {
    "topicId": "tema-eng-a1-there-is",
    "realWorldHook": "¿Alguna vez has querido decir 'hay un libro en mi mochila' o 'hay 3 libros en mi escritorio' en inglés? ¡Es facilísimo! Solo necesitas saber si hablas de una cosa o de varias, y si se pueden contar o no. ¡Vamos a aprenderlo con ejemplos de la vida diaria en Bolivia!",
    "comic": {
      "mateoAsk": "Profe, ¿cómo digo 'hay un libro' y 'hay 3 libros' en inglés? ¿Se usa el mismo 'hay'?",
      "profeExplain": "¡Buena pregunta, Mateo! En inglés, 'hay' tiene dos formas: 'There is' para una sola cosa o para cosas que no se pueden contar, como el agua. Y 'There are' para dos o más cosas que sí se pueden contar, como los libros. Por ejemplo, decimos 'There is a book' para un libro, y 'There are 3 books' para tres libros. Además, para preguntar por cantidades, usamos 'How much' para lo que no se cuenta (como el agua) y 'How many' para lo que sí se cuenta (como las manzanas).",
      "mateoAha": "¡Ah, ya entendí! 'There is' es para singular o incontable, y 'There are' para plural contable. ¡Y uso 'much' para incontables y 'many' para contables!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+A1%2B+%C2%B7+EXISTENCE&title=There+is+vs.+There+are&left=There+is+a+book+%28singular%29&right=There+are+3+books+%28plural%29&footer=Use+%22much%22+for+uncountables+and+%22many%22+for+countables",
    "visualDiagramCaption": "There is a book (singular) vs. There are 3 books (plural).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "There is: para una cosa o incontables",
        "detail": "Usa 'There is' cuando hablas de una sola cosa contable (singular).\nPor ejemplo: 'There is a book' (Hay un libro).\nTambién se usa con sustantivos incontables, que no tienen plural y no se pueden contar con números.\nEjemplos: 'There is water' (Hay agua), 'There is milk' (Hay leche).\nRecuerda: 'There is' se puede contraer como 'There's'."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "There are: para dos o más cosas contables",
        "detail": "Usa 'There are' cuando hablas de dos o más cosas que se pueden contar (plural).\nPor ejemplo: 'There are 3 books' (Hay 3 libros).\nTambién con objetos en plural: 'There are apples' (Hay manzanas).\nNo se usa con incontables: nunca digas 'There are water'.\nRecuerda: 'There are' no se contrae."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Much vs. Many: preguntando cantidades",
        "detail": "Para preguntar '¿Cuánto?' o '¿Cuántos?' usamos:\n'How much' para sustantivos incontables: 'How much water?' (¿Cuánta agua?).\n'How many' para sustantivos contables en plural: 'How many apples?' (¿Cuántas manzanas?).\nTruco: si puedes contar con números (1, 2, 3...), usa 'many'; si no, usa 'much'."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Completa con 'There is' o 'There are':\n1. ___ a book on the table.\n2. ___ 3 books on the table.",
        "stepsLatex": [
          "Para la oración 1, 'a book' es singular, una sola cosa contable. Usamos 'There is'.",
          "Para la oración 2, '3 books' es plural, más de una cosa contable. Usamos 'There are'."
        ],
        "finalAnswerLatex": "1. There is a book on the table.\n2. There are 3 books on the table."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Imagina que estás en tu casa en La Paz y quieres describir tu refrigerador. Escribe oraciones en inglés usando 'There is' o 'There are' según corresponda:\n- Hay una botella de leche.\n- Hay dos manzanas.\n- Hay agua.\nLuego, pregunta: ¿Cuánta agua hay? y ¿Cuántas manzanas hay?",
        "stepsLatex": [
          "Para 'una botella de leche', es singular contable: 'There is a bottle of milk'.",
          "Para 'dos manzanas', es plural contable: 'There are two apples'.",
          "Para 'agua', es incontable: 'There is water'.",
          "Para preguntar cantidad de agua (incontable): 'How much water is there?'.",
          "Para preguntar cantidad de manzanas (contable plural): 'How many apples are there?'."
        ],
        "finalAnswerLatex": "There is a bottle of milk.\nThere are two apples.\nThere is water.\nHow much water is there?\nHow many apples are there?"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Have 3 books en la mesa.",
      "rightTitle": "Forma correcta",
      "rightLatex": "There are 3 books on the table.",
      "whyItHappens": "En español decimos 'Hay 3 libros', pero en inglés no se usa 'have' para expresar existencia. 'Have' significa 'tener', no 'haber'. Por eso, para decir que algo existe, usamos 'There is' o 'There are'."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la forma correcta para decir 'Hay agua en la botella'?",
      "options": [
        "There are water in the bottle.",
        "There is water in the bottle.",
        "Have water in the bottle."
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! 'Water' es incontable, por eso usamos 'There is'.",
      "retryFeedback": "Pista: 'Agua' no se puede contar con números, es incontable. Recuerda la regla: 'There is' para incontables."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cómo preguntas '¿Cuántas manzanas hay?' en inglés?",
        "options": [
          "How much apples are there?",
          "How many apples are there?",
          "How many apple is there?"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! 'Apples' es contable plural, así que usamos 'How many'.",
        "retryFeedback": "Pista: Las manzanas se pueden contar (1, 2, 3...), entonces usa 'many' en lugar de 'much'."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas 'There is' y 'There are'.",
      "¡Excelente trabajo! Sigue así.",
      "¡Fantástico! Ahora puedes describir lo que hay a tu alrededor."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Repasa la regla y vuelve a intentarlo.",
      "¡Ánimo! Cada error te ayuda a aprender.",
      "¡Tú puedes! Piensa si es singular, plural o incontable."
    ]
  },
  "tema-eng-a1-wh": {
    "topicId": "tema-eng-a1-wh",
    "realWorldHook": "¿Alguna vez te has quedado en blanco cuando alguien te pregunta en inglés \"Where do you live?\" o \"When is your birthday?\"? ¡No te preocupes! Hoy vamos a convertirte en un detective de las preguntas Wh- y los posesivos, para que nunca más te quedes sin palabras. Además, aprenderás a usar my, your, his, her como un verdadero experto.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces confundo \"Where\" con \"When\"? ¡Suenan parecido y me hago un lío!",
      "profeExplain": "¡Tranquilo, Mateo! Mira el gráfico: \"Where = lugar\" y \"When = tiempo\". Por eso, si preguntas por un lugar, usas Where; si preguntas por un momento, usas When. Y recuerda el orden: Wh-word + auxiliary + subject + verb, como en \"Where do you live?\".",
      "mateoAha": "¡Ah, ya entendí! Where es para lugar y When para tiempo. Y siempre van al inicio con el auxiliar. ¡Ahora sí no me confundo!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+A1%2B+%C2%B7+WH-QUESTIONS&title=Who+%C2%B7+What+%C2%B7+Where+%C2%B7+When&left=Where+%3D+lugar+%C2%B7+When+%3D+tiempo&right=my+%C2%B7+your+%C2%B7+his+%C2%B7+her&footer=Order%3A+Wh-word+%2B+auxiliary+%2B+subject+%2B+verb",
    "visualDiagramCaption": "Wh-Questions: Where pregunta por lugar y When pregunta por tiempo.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Las 5 Wh- questions",
        "detail": "Las preguntas Wh- son palabras que usamos para pedir información específica.\nCada una tiene un propósito:\n• Who = ¿Quién? (persona)\n• What = ¿Qué? (cosa o acción)\n• Where = ¿Dónde? (lugar)\n• When = ¿Cuándo? (tiempo)\n• Why = ¿Por qué? (razón)\nSiempre van al inicio de la pregunta.\nEjemplo: Where do you live? (¿Dónde vives?)"
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Orden de la pregunta",
        "detail": "El orden es fundamental:\nWh-word + auxiliary + subject + verb + ...?\nEl auxiliary puede ser do, does, is, are, etc.\nEjemplo con do: Where do you live?\nEjemplo con does: When does she study?\nEjemplo con is: Why is he sad?\nEjemplo con are: What are they doing?\nRecuerda: el auxiliary concuerda con el subject."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Possessive adjectives",
        "detail": "Los posesivos indican de quién es algo.\nConcuerdan con el dueño, no con la cosa poseída.\n• my = mi (de mí)\n• your = tu (de ti)\n• his = su (de él)\n• her = su (de ella)\nEjemplo: He is washing his bike. (Él está lavando su bicicleta)\nShe is washing her bike. (Ella está lavando su bicicleta)\nFíjate que his y her dependen del dueño (he o she)."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Completa la pregunta: ____ do you live? (¿Dónde vives?)",
        "stepsLatex": [
          "La pregunta pide información sobre lugar.",
          "La palabra Wh- para lugar es Where.",
          "El auxiliary es do y el subject es you.",
          "Entonces: Where do you live?"
        ],
        "finalAnswerLatex": "Where do you live?"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Traduce al inglés: \"¿Cuándo es el cumpleaños de ella?\" y responde usando el posesivo correcto: \"Su cumpleaños es en mayo\" (refiriéndote a ella).",
        "stepsLatex": [
          "Para preguntar por tiempo, usamos When.",
          "El auxiliary es is, el subject es her birthday (el cumpleaños de ella).",
          "Pregunta: When is her birthday?",
          "Para responder, usamos el posesivo her (de ella) para el cumpleaños: Her birthday is in May."
        ],
        "finalAnswerLatex": "When is her birthday? Her birthday is in May."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "When do you live? (¿Cuándo vives?)",
      "rightTitle": "Forma correcta",
      "rightLatex": "Where do you live? (¿Dónde vives?)",
      "whyItHappens": "Porque en español 'where' y 'when' suenan similar y a veces se confunden. Recuerda: Where = lugar, When = tiempo."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué palabra Wh- usarías para preguntar por una razón?",
      "options": [
        "Where",
        "When",
        "Why"
      ],
      "correctIndex": 2,
      "successFeedback": "¡Exacto! Why se usa para preguntar la razón o motivo.",
      "retryFeedback": "Pista: piensa en la palabra 'razón' en inglés. ¿Cuál de las opciones significa 'por qué'?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si quieres preguntar por el lugar donde vive alguien, ¿qué palabra usas?",
        "options": [
          "Where",
          "When",
          "Who"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Where es para lugar.",
        "retryFeedback": "Pista: 'lugar' en inglés es 'place'. ¿Qué palabra Wh- se relaciona con lugar?"
      },
      {
        "prompt": "⚡ Completa: \"She is washing ____ bike.\" (Ella está lavando su bicicleta)",
        "options": [
          "his",
          "her",
          "my"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! Para 'ella' usamos 'her'.",
        "retryFeedback": "Pista: el posesivo debe concordar con el dueño. Si el dueño es 'she', el posesivo es 'her'."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! ¡Eres un detective de las Wh- questions!",
      "¡Excelente! ¡Ya dominas los posesivos!",
      "¡Sigue así! ¡Cada vez te sale mejor!"
    ],
    "funErrorMessages": [
      "¡No te rindas! Revisa la regla y vuelve a intentar.",
      "¡Casi! Recuerda: Where = lugar, When = tiempo.",
      "¡Ánimo! La práctica te hará experto."
    ]
  },
  "tema-eng-a2-past": {
    "topicId": "tema-eng-a2-past",
    "realWorldHook": "¿Alguna vez contaste una anécdota en inglés y te trabaste con el pasado? ¡Tranqui! Hoy vamos a dominar los verbos irregulares y la negación con didn't, para que puedas contar lo que hiciste ayer sin miedo a equivocarte.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces decimos 'goed' y otras 'went'? ¡No entiendo!",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: 'go → went' y 'eat → ate' son verbos irregulares que cambian su forma en pasado afirmativo. Pero cuando usamos 'did' o 'didn't', el verbo vuelve a su forma base, como en 'Did you go?' (no 'Did you went?').",
      "mateoAha": "¡Ah! Entonces 'didn't' ya lleva el pasado, y el verbo principal queda en forma base, como 'didn't know' y no 'didn't knew'."
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+A2+%C2%B7+PAST+SIMPLE&title=Regular+-ed+%26+Irregulars&left=go+%E2%86%92+went+%C2%B7+eat+%E2%86%92+ate&right=Did+you+go%3F+%28base+verb%29&footer=With+%22did%2Fdidn%E2%80%99t%22%2C+keep+the+verb+in+base+form",
    "visualDiagramCaption": "Past Simple: go → went, eat → ate; y en pregunta Did you go? (verbo base).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Verbos irregulares en afirmativo",
        "detail": "En pasado simple afirmativo, los verbos irregulares no siguen la regla de agregar -ed.\nCada uno tiene su propia forma en pasado.\nPor ejemplo:\ngo → went (ir)\neat → ate (comer)\nsee → saw (ver)\nAsí que decimos: 'Yesterday I went to the library' (Ayer fui a la biblioteca).\nNo digas 'goed', ¡esa forma no existe!"
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Negación con didn't + verbo base",
        "detail": "Para negar en pasado simple, usamos 'didn't' (did not) + el verbo en forma base.\nEl verbo NO se conjuga en pasado porque 'didn't' ya indica el pasado.\nEjemplo:\nShe didn't know the answer. (Ella no sabía la respuesta)\nCorrecto: didn't know\nIncorrecto: didn't knew\nRecuerda: 'didn't' ya lleva el traje de pasado, así que el verbo va ligero en forma base."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Preguntas con Did + verbo base",
        "detail": "Para hacer preguntas en pasado simple, usamos 'Did' al inicio + el verbo en forma base.\nEjemplo:\nDid you go to the party? (¿Fuiste a la fiesta?)\nNo decimos: Did you went?\nEl verbo va en forma base porque 'Did' ya marca el pasado.\nAsí que recuerda: con did/didn't, el verbo siempre en forma base."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Completa la oración en pasado simple: 'Yesterday, I ___ (go) to the market.'",
        "stepsLatex": [
          "Identificamos el verbo: go (ir).",
          "Es un verbo irregular, su pasado es 'went'.",
          "La oración es afirmativa, así que usamos 'went'."
        ],
        "finalAnswerLatex": "Yesterday, I went to the market."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Tu amigo te pregunta: '¿No fuiste a la fiesta?' Traduce al inglés usando pasado simple y negación.",
        "stepsLatex": [
          "La pregunta es en negativo: '¿No fuiste...?'",
          "Usamos 'Didn't you go...?'",
          "El verbo 'ir' es 'go', y como usamos 'didn't', el verbo queda en forma base: 'go'.",
          "La oración completa es: 'Didn't you go to the party?'"
        ],
        "finalAnswerLatex": "Didn't you go to the party?"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "She didn't knew the answer. / I goed to the store.",
      "rightTitle": "Forma correcta",
      "rightLatex": "She didn't know the answer. / I went to the store.",
      "whyItHappens": "Porque pensamos que el verbo también debe ir en pasado, pero 'didn't' ya lo marca. Y 'goed' suena lógico, pero los irregulares cambian por completo."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la forma correcta de negar en pasado?",
      "options": [
        "She didn't knew the answer.",
        "She didn't know the answer.",
        "She not knew the answer."
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Con 'didn't', el verbo va en forma base: 'know'.",
      "retryFeedback": "Recuerda: 'didn't' ya lleva el pasado, así que el verbo no se conjuga."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el pasado de 'eat'?",
        "options": [
          "eated",
          "ate",
          "eat"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! 'Eat' es irregular y su pasado es 'ate'.",
        "retryFeedback": "Pista: 'eat' no sigue la regla de -ed, es irregular."
      },
      {
        "prompt": "⚡ Completa: 'Did you ___ to the library?'",
        "options": [
          "went",
          "go",
          "going"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! Con 'Did', el verbo va en forma base: 'go'.",
        "retryFeedback": "Recuerda: después de 'Did', el verbo no se conjuga."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas los verbos irregulares y la negación en pasado.",
      "¡Súper! Ahora puedes contar tus anécdotas sin errores.",
      "¡Excelente! Ese 'didn't' ya no tiene secretos para ti."
    ],
    "funErrorMessages": [
      "¡Tranqui! Repasa los ejemplos y verás que es fácil.",
      "¡Ánimo! La práctica hace al maestro.",
      "¡No te rindas! Vuelve a intentarlo, lo estás haciendo bien."
    ]
  },
  "tema-eng-a2-prep": {
    "topicId": "tema-eng-a2-prep",
    "realWorldHook": "¿Alguna vez te confundiste al decir la hora de tu examen en inglés? ¡No estás solo! Con la pirámide IN-ON-AT, nunca más dudarás entre 'in July', 'on Monday' o 'at 8:00 AM'.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces decimos 'in July' y otras 'on Monday'? ¡Me enredo con las preposiciones!",
      "profeExplain": "Mira la pirámide: IN es la base ancha para meses y años, como 'in July' o 'in 2026'. ON es el nivel medio para días, como 'on Monday'. Y AT es la punta exacta para horas, como 'at 7:00'. ¡Así de fácil!",
      "mateoAha": "¡Aha! Entonces IN es para lo grande, ON para lo mediano y AT para lo exacto. ¡La pirámide me lo recuerda!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+A2+%C2%B7+PREPOSITIONS&title=IN+%C2%B7+ON+%C2%B7+AT+Pyramid&left=IN+months%2Fyears+%C2%B7+ON+days&right=AT+exact+hour+%28at+7%3A00%29&footer=Big+%28IN%29+%E2%86%92+Medium+%28ON%29+%E2%86%92+Exact+%28AT%29",
    "visualDiagramCaption": "Preposiciones: IN (meses/años), ON (días), AT (hora exacta, como at 7:00).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "IN: la base ancha (meses y años)",
        "detail": "Usa IN para períodos largos: meses, años, estaciones.\nEjemplo: My birthday is in July.\nEjemplo: We will travel in 2026.\nPiensa: IN = dentro de un período grande."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "ON: el nivel medio (días y fechas)",
        "detail": "Usa ON para días específicos y fechas completas.\nEjemplo: The party is on Monday.\nEjemplo: The exam is on July 15.\nPiensa: ON = sobre un día exacto."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "AT: la punta exacta (horas)",
        "detail": "Usa AT para horas exactas del reloj.\nEjemplo: The exam starts at 8:00 AM.\nEjemplo: The movie begins at 7:00 PM.\nPiensa: AT = en el punto exacto del tiempo."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Completa con IN, ON o AT: My birthday is ___ July.",
        "stepsLatex": [
          "July es un mes, un período grande.",
          "Para meses usamos IN.",
          "Entonces: My birthday is in July."
        ],
        "finalAnswerLatex": "in"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Completa: The meeting is ___ Monday ___ 9:00 AM.",
        "stepsLatex": [
          "Monday es un día específico → usamos ON.",
          "9:00 AM es una hora exacta → usamos AT.",
          "Entonces: The meeting is on Monday at 9:00 AM."
        ],
        "finalAnswerLatex": "on, at"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "The exam starts to 8:00 AM.",
      "rightTitle": "Forma correcta",
      "rightLatex": "The exam starts at 8:00 AM.",
      "whyItHappens": "En español decimos 'a las 8', pero en inglés la preposición para horas es 'at', no 'to'. 'To' se usa para dirección o límite."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué preposición usamos para 'July'?",
      "options": [
        "IN",
        "ON",
        "AT"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! July es un mes, y para meses usamos IN.",
      "retryFeedback": "Pista: July es un mes, un período grande. ¿Cuál es la preposición de la base ancha?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué preposición usamos para 'Monday'?",
        "options": [
          "IN",
          "ON",
          "AT"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Monday es un día específico, usamos ON.",
        "retryFeedback": "Pista: Monday es un día de la semana, nivel medio de la pirámide."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! La pirámide IN-ON-AT ya es tu aliada.",
      "¡Genial! Ahora puedes ubicar cualquier tiempo en inglés."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Repasa la pirámide y vuelve a intentar.",
      "¡Ánimo! Con práctica, estas preposiciones serán pan comido."
    ]
  },
  "tema-eng-a2-future": {
    "topicId": "tema-eng-a2-future",
    "realWorldHook": "¿Alguna vez has dicho 'mañana voy a estudiar' y luego alguien te pide ayuda y dices '¡yo te ayudo!'? En inglés, para lo primero usas 'going to' y para lo segundo 'will'. ¡Aprende a diferenciarlos y habla como un nativo!",
    "comic": {
      "mateoAsk": "Profe, ¿cuándo uso 'going to' y cuándo 'will'? ¡Siempre me confundo!",
      "profeExplain": "Mira el gráfico: a la izquierda dice 'Plan → I am going to study', o sea que si ya tienes un plan decidido, usas 'going to'. A la derecha dice 'Promise → I will help you', así que para promesas o decisiones al instante, usas 'will'. Ambos van seguidos de la forma base del verbo, como dice el pie: 'Both are followed by the base form of the verb'.",
      "mateoAha": "¡Ah! Entonces 'going to' es para planes ya pensados y 'will' para promesas o decisiones repentinas. ¡Y siempre con el verbo en forma base!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+A2+%C2%B7+FUTURE&title=Going+to+vs.+Will&left=Plan+%E2%86%92+I+am+going+to+study&right=Promise+%E2%86%92+I+will+help+you&footer=Both+are+followed+by+the+base+form+of+the+verb",
    "visualDiagramCaption": "Futuro: \"going to\" para planes (I am going to study) y \"will\" para promesas (I will help you).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Identifica la intención",
        "detail": "Pregúntate: ¿Ya decidí esto antes de hablar? → uso 'going to'.\n¿Lo decido en este momento, hago una promesa o un ofrecimiento? → uso 'will'.\nEjemplo: Si planeaste estudiar esta tarde, dices: 'I am going to study this afternoon'.\nSi alguien necesita ayuda y te ofreces, dices: 'I will help you!'."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Arma la estructura correcta",
        "detail": "Para 'going to': sujeto + am/is/are + going to + verbo en forma base.\nEjemplo: She is going to travel.\nPara 'will': sujeto + will + verbo en forma base.\nEjemplo: They will come.\nRecuerda: el verbo nunca cambia, siempre en forma base."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Evita el error común",
        "detail": "Nunca olvides el verbo 'to be' (am/is/are) antes de 'going to'.\nIncorrecto: 'I going to study'.\nCorrecto: 'I am going to study'.\nPara 'will', no se agrega 'to' ni se conjuga: 'He will play', no 'He wills play'."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Completa con 'going to' o 'will':\n1. I _______ (study) for the exam tomorrow. (plan)\n2. Don't worry, I _______ (help) you with your homework. (promesa)",
        "stepsLatex": [
          "1. Es un plan decidido, entonces usamos 'going to'. Sujeto 'I' → 'am going to'. Verbo en forma base: 'study'. → I am going to study.",
          "2. Es una promesa hecha en el momento, entonces usamos 'will'. Sujeto 'I' → 'will'. Verbo en forma base: 'help'. → I will help."
        ],
        "finalAnswerLatex": "1. I am going to study for the exam tomorrow.\n2. I will help you with your homework."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Tu amigo te invita a una fiesta, pero ya tienes un plan: ir al cine con tu familia. Responde usando 'going to' o 'will' según corresponda:\n- 'Sorry, I can't go. I _______ (go) to the cinema with my family.'\n- Luego, tu amigo dice que necesita Bs. 50 para el regalo. Tú decides en ese momento ayudarlo: 'Don't worry, I _______ (lend) you Bs. 50.'",
        "stepsLatex": [
          "1. La primera situación es un plan ya decidido (ir al cine), así que usamos 'going to'. Sujeto 'I' → 'am going to'. Verbo 'go' en forma base. → I am going to go to the cinema with my family.",
          "2. La segunda es una decisión espontánea (prestar dinero en ese momento), usamos 'will'. Sujeto 'I' → 'will'. Verbo 'lend' en forma base. → I will lend you Bs. 50."
        ],
        "finalAnswerLatex": "1. I am going to go to the cinema with my family.\n2. I will lend you Bs. 50."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "I going to study tomorrow.",
      "rightTitle": "Forma correcta",
      "rightLatex": "I am going to study tomorrow.",
      "whyItHappens": "Porque en español decimos 'voy a estudiar' y olvidamos que en inglés 'going to' necesita el verbo 'to be' (am/is/are) antes. ¡Siempre recuerda: I am, you are, he/she/it is!"
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál frase usa correctamente 'going to' para un plan?",
      "options": [
        "I going to travel next week.",
        "I am going to travel next week.",
        "I will going to travel next week."
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! 'I am going to travel' es correcto porque incluye el verbo 'to be' (am) antes de 'going to'.",
      "retryFeedback": "Casi. Recuerda que 'going to' necesita el verbo 'to be' (am/is/are) antes. ¿Cuál opción lo tiene?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿En qué situación usarías 'will'?",
        "options": [
          "Para un plan que ya tienes decidido.",
          "Para una promesa hecha en el momento.",
          "Para hablar de una rutina diaria."
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! 'Will' se usa para promesas, ofrecimientos o decisiones espontáneas.",
        "retryFeedback": "Piensa: 'will' es para decisiones que tomas en el momento, no para planes ya pensados."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la diferencia entre 'going to' y 'will'.",
      "¡Excelente! Ahora puedes hablar del futuro como un experto.",
      "¡Sigue así! Cada vez estás más cerca de hablar inglés fluido."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Los errores son parte del aprendizaje. Inténtalo de nuevo.",
      "¡Ánimo! Revisa la regla y verás que la próxima te sale perfecto.",
      "¡Tú puedes! Solo recuerda: plan → going to, promesa → will."
    ]
  },
  "tema-eng-b1-modals": {
    "topicId": "tema-eng-b1-modals",
    "realWorldHook": "¿Alguna vez tu mamá te dijo \"deberías ordenar tu cuarto\" o tu profe \"debes estudiar para el examen\"? En inglés, para dar consejos, obligaciones o hablar de habilidades, usamos verbos modales como should, must y can. ¡Son súper fáciles si recuerdas una regla de oro!",
    "comic": {
      "mateoAsk": "Profe, ¿cómo digo \"deberías dormir más\" en inglés? ¿Es \"you should to sleep more\"?",
      "profeExplain": "¡Casi, Mateo! La forma correcta es \"You should sleep more\". Los modales como should, must y can son como imanes que repelen la palabra \"to\": nunca la llevan después. Además, el verbo que sigue va en forma base, sin \"to\" y sin \"-s\". Por ejemplo: \"She must study\" (no \"must to study\").",
      "mateoAha": "¡Ah, ya entendí! Los modales nunca llevan \"to\" ni \"-s\" después. Entonces digo \"You should sleep more\" y \"She can swim\"."
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+B1+%C2%B7+MODAL+VERBS&title=Can+%C2%B7+Should+%C2%B7+Must&left=should+%28advice%29&right=must+%28strong+rule%29&footer=Never+add+%22to%22+or+%22-s%22+after+a+modal+verb",
    "visualDiagramCaption": "Modal verbs: should expresa consejo y must expresa obligación o regla fuerte.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "¿Qué es un verbo modal?",
        "detail": "Los verbos modales son palabras que expresan intención: consejo, obligación, habilidad, permiso.\nLos más comunes son: should (consejo), must (obligación fuerte), can (habilidad/permiso).\nSiempre van acompañados de otro verbo en forma base.\nEjemplo: You should sleep more. (Deberías dormir más.)"
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "La regla de oro: sin \"to\" y sin \"-s\"",
        "detail": "Después de un modal, el verbo va en forma base: sin \"to\" y sin \"-s\" en tercera persona.\nIncorrecto: She should to study.\nCorrecto: She should study.\nIncorrecto: He musts go.\nCorrecto: He must go.\nRecuerda: el modal es como un imán que repele la palabra \"to\"."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Usos de should, must y can",
        "detail": "Should: para dar consejos o recomendaciones. Ejemplo: You should eat vegetables.\nMust: para expresar obligación o reglas fuertes. Ejemplo: You must wear a seatbelt.\nCan: para hablar de habilidad o permiso. Ejemplo: I can swim. Can I go to the bathroom?\nCada modal tiene su propio significado, pero todos siguen la misma regla: verbo base sin \"to\" ni \"-s\"."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Completa con el modal correcto: \"You ___ study for the exam.\" (consejo)",
        "stepsLatex": [
          "Identificamos que la oración da un consejo: estudiar para el examen.",
          "El modal para consejo es 'should'.",
          "Después de 'should', el verbo va en forma base: 'study' (sin 'to' ni '-s').",
          "La oración completa es: You should study for the exam."
        ],
        "finalAnswerLatex": "You should study for the exam."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Traduce al inglés: \"Ella debe pagar 50 Bs. por el libro.\" (obligación fuerte)",
        "stepsLatex": [
          "La obligación fuerte se expresa con 'must'.",
          "El sujeto es 'She' (tercera persona singular).",
          "El verbo 'pagar' es 'pay', pero después de modal va en forma base: 'pay' (sin 'to' ni '-s').",
          "El monto es 50 Bs., que en inglés se dice '50 Bs.'.",
          "La oración es: She must pay 50 Bs. for the book."
        ],
        "finalAnswerLatex": "She must pay 50 Bs. for the book."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "You should to sleep more. / She must to study.",
      "rightTitle": "Forma correcta",
      "rightLatex": "You should sleep more. / She must study.",
      "whyItHappens": "En español decimos \"deberías dormir\" y pensamos que \"deberías\" es \"should to\", pero en inglés el modal nunca lleva \"to\". Solo el verbo base va después."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál oración es correcta?",
      "options": [
        "You should to eat vegetables.",
        "You should eat vegetables.",
        "You should eats vegetables."
      ],
      "correctIndex": 1,
      "successFeedback": "¡Muy bien! Después de 'should' el verbo va en forma base, sin 'to' ni '-s'.",
      "retryFeedback": "Recuerda: los modales nunca llevan 'to' y el verbo siguiente no lleva '-s'. Intenta de nuevo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué modal usarías para expresar una obligación fuerte?",
        "options": [
          "Can",
          "Should",
          "Must"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Correcto! 'Must' expresa obligación o regla fuerte.",
        "retryFeedback": "Pista: 'should' es para consejos, 'can' para habilidad o permiso. La obligación fuerte es con 'must'."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas los modales sin 'to'.",
      "¡Genial! Sigue así, cada vez te sale mejor.",
      "¡Bravo! Los modales son tus aliados."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa la regla de oro y vuelve a intentar.",
      "¡Ánimo! Los errores nos ayudan a aprender.",
      "¡Tú puedes! Recuerda: modal + verbo base, sin 'to' ni '-s'."
    ]
  },
  "tema-eng-b1-comparatives": {
    "topicId": "tema-eng-b1-comparatives",
    "realWorldHook": "¿Alguna vez has comparado el clima de La Paz con el de Santa Cruz? ¡Seguro que sí! Hoy aprenderás a decir en inglés que algo es 'más frío que' o 'el más interesante', sin equivocarte con 'more taller'.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces decimos 'taller' y otras 'more interesting'? ¿No es más fácil decir siempre 'more'?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: para adjetivos cortos como 'tall' usamos 'taller than' (más alto que), y para adjetivos largos como 'interesting' usamos 'more interesting than' (más interesante que). Y no olvides los irregulares: 'good' cambia a 'better' y luego a 'best'. Nunca digas 'more taller' porque sería como mezclar dos motores.",
      "mateoAha": "¡Ah, ya entendí! Los cortos llevan -er o -est, los largos usan more o the most, y los irregulares como 'good' tienen su propia forma: better y best."
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+B1+%C2%B7+COMPARATIVES&title=-er+%2F+more+vs.+-est+%2F+most&left=taller+than+%28short+adj.%29&right=more+interesting+than&footer=Irregulars%3A+good+%E2%86%92+better+%E2%86%92+best",
    "visualDiagramCaption": "Comparativos: taller than (adjetivo corto) vs. more interesting than (adjetivo largo).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Adjetivos cortos: -er y -est",
        "detail": "Si el adjetivo tiene una sílaba (o dos terminadas en -y, -er, -ow), agrega -er para comparar y -est para el superlativo.\nEjemplo: tall → taller than (más alto que) → the tallest (el más alto).\nRecuerda: siempre usa 'than' después del comparativo.\nPara el superlativo, usa 'the' antes: the tallest."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Adjetivos largos: more y the most",
        "detail": "Si el adjetivo tiene dos o más sílabas (excepto los terminados en -y, -er, -ow), usa 'more' para comparar y 'the most' para el superlativo.\nEjemplo: interesting → more interesting than (más interesante que) → the most interesting (el más interesante).\nNo agregues -er ni -est a estos adjetivos.\nAsí: more interesting, no 'interestinger'."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Irregulares: good, better, best",
        "detail": "Algunos adjetivos no siguen las reglas. El más común es 'good'.\nComparativo: better than (mejor que).\nSuperlativo: the best (el mejor).\nOtros irregulares: bad → worse → the worst; far → farther/further → the farthest/furthest.\n¡Memorízalos con práctica!"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Completa: La Paz is ______ (cold) ______ Santa Cruz.",
        "stepsLatex": [
          "El adjetivo 'cold' es corto (una sílaba), así que agregamos -er: colder.",
          "Para comparar usamos 'than': colder than.",
          "La oración completa es: La Paz is colder than Santa Cruz."
        ],
        "finalAnswerLatex": "La Paz is colder than Santa Cruz."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Traduce: 'Este es el libro más interesante que he comprado. Lo compré por 50 Bs.'",
        "stepsLatex": [
          "El adjetivo 'interesting' es largo (tres sílabas), así que usamos 'the most' para el superlativo: the most interesting.",
          "La estructura es: This is the most interesting book...",
          "Agregamos la cláusula: ...that I have bought. I bought it for 50 Bs."
        ],
        "finalAnswerLatex": "This is the most interesting book that I have bought. I bought it for 50 Bs."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "She is more taller than me.",
      "rightTitle": "Forma correcta",
      "rightLatex": "She is taller than me.",
      "whyItHappens": "Porque pensamos que 'more' siempre va con comparativos, pero con adjetivos cortos no se usa. Es como mezclar dos motores: o usas -er o usas more, pero no ambos."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la forma comparativa correcta de 'happy'?",
      "options": [
        "more happy than",
        "happier than",
        "happyer than"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Muy bien! 'Happy' termina en -y, así que cambia a -i y se agrega -er: happier than.",
      "retryFeedback": "Casi. Recuerda que los adjetivos de dos sílabas terminados en -y forman el comparativo con -er (y cambian la y por i)."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el superlativo de 'good'?",
        "options": [
          "the goodest",
          "the most good",
          "the best"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Exacto! 'Good' es irregular: good → better → the best.",
        "retryFeedback": "Pista: 'good' no sigue la regla regular, su superlativo es una palabra especial."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! ¡Estás dominando los comparativos y superlativos!",
      "¡Excelente trabajo! Sigue así, campeón.",
      "¡Muy bien! Ahora puedes comparar cualquier cosa en inglés."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Los errores son parte de aprender. Inténtalo de nuevo.",
      "¡Ánimo! Revisa la regla y vuelve a intentar. ¡Tú puedes!",
      "Casi lo tienes. Recuerda: cortos con -er/-est, largos con more/most."
    ]
  },
  "tema-eng-b1-false-friends": {
    "topicId": "tema-eng-b1-false-friends",
    "realWorldHook": "¿Alguna vez leíste 'actually' y pensaste 'actualmente'? ¡Cuidado! Son gemelos tramposos que parecen español pero significan otra cosa. Hoy aprenderás a escuchar y deducir su verdadero significado.",
    "comic": {
      "mateoAsk": "Profe, vi la palabra 'actually' en un mensaje y creí que decía 'actualmente'. ¿Está mal?",
      "profeExplain": "¡Sí, Mateo! 'Actually' significa 'en realidad', no 'actualmente'. Mira el gráfico: dice 'actually = en realidad' y 'library = biblioteca'. Además, 'bookstore = librería' y 'currently = actualmente'. Son falsos amigos: se parecen pero no son iguales.",
      "mateoAha": "¡Aha! Entonces debo escuchar con atención y usar el contexto, no solo la apariencia de la palabra."
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+B1+%C2%B7+FALSE+FRIENDS&title=Don%E2%80%99t+Translate+Literally%21&left=actually+%3D+en+realidad&right=library+%3D+biblioteca&footer=bookstore+%3D+librer%C3%ADa+%C2%B7+currently+%3D+actualmente",
    "visualDiagramCaption": "Falsos amigos: actually significa \"en realidad\" y library significa \"biblioteca\".",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Reconoce los falsos amigos más comunes",
        "detail": "Los falsos amigos son palabras en inglés que se parecen al español pero tienen otro significado.\n\nPor ejemplo:\nActually = en realidad (no 'actualmente')\nEmbarrassed = avergonzado (no 'embarazada')\nSensible = sensato (no 'sensible')\nSucceed = tener éxito (no 'suceder')\nBookstore = librería (no 'biblioteca')\nLibrary = biblioteca (no 'librería')\n\nAprende estas parejas y verás la diferencia."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Usa el contexto para deducir el significado",
        "detail": "Cuando escuches una palabra que parece española, no te confíes.\n\nPresta atención a las palabras que la rodean.\n\nEjemplo:\n\"Actually, I live in Cochabamba\"\nSi traduces como 'actualmente', suena raro: 'Actualmente, vivo en Cochabamba' (¿y antes no?).\nPero si es 'en realidad', tiene sentido: 'En realidad, vivo en Cochabamba' (quizás alguien pensaba otra cosa).\n\nEl contexto te da la pista."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Escucha con atención y practica",
        "detail": "Los falsos amigos suelen aparecer en listening.\n\nEscucha la oración completa y pregúntate: ¿qué palabra tendría sentido aquí?\n\nPor ejemplo:\n\"She was embarrassed after the mistake\"\nSi pensaras 'embarazada', sería absurdo: 'Ella estaba embarazada después del error'.\nPero 'avergonzada' tiene sentido: 'Ella estaba avergonzada después del error'.\n\nPractica con audios y verás que cada vez es más fácil."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Traduce correctamente: \"Actually, I live in Cochabamba.\"",
        "stepsLatex": [
          "Identificamos la palabra 'actually'.",
          "Sabemos que 'actually' significa 'en realidad', no 'actualmente'.",
          "La oración completa: \"En realidad, vivo en Cochabamba.\""
        ],
        "finalAnswerLatex": "En realidad, vivo en Cochabamba."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Escucha y traduce: \"She was embarrassed because she forgot her book at the library.\"",
        "stepsLatex": [
          "Reconocemos 'embarrassed': significa 'avergonzada', no 'embarazada'.",
          "'Library' significa 'biblioteca', no 'librería'.",
          "La oración completa: \"Ella estaba avergonzada porque olvidó su libro en la biblioteca.\""
        ],
        "finalAnswerLatex": "Ella estaba avergonzada porque olvidó su libro en la biblioteca."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Traducir \"Actually, I live in Cochabamba\" como \"Actualmente, vivo en Cochabamba\".",
      "rightTitle": "Forma correcta",
      "rightLatex": "Traducir \"Actually, I live in Cochabamba\" como \"En realidad, vivo en Cochabamba\".",
      "whyItHappens": "Porque 'actually' se parece a 'actualmente', pero en inglés significa 'en realidad'. Es un falso amigo."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa 'embarrassed'?",
      "options": [
        "Embarazada",
        "Avergonzada",
        "Emocionada"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! 'Embarrassed' significa 'avergonzada', no 'embarazada'.",
      "retryFeedback": "Pista: piensa en una situación vergonzosa, no en un embarazo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué significa 'library'?",
        "options": [
          "Librería",
          "Biblioteca",
          "Libro"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! 'Library' es 'biblioteca', mientras que 'bookstore' es 'librería'.",
        "retryFeedback": "Pista: en una biblioteca prestan libros, no los venden."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya no te dejas engañar por los falsos amigos.",
      "¡Genial! Estás dominando los falsos amigos como un experto.",
      "¡Muy bien! Sigue así y serás un maestro de las palabras tramposas."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Los falsos amigos son tramposos, pero con práctica los vencerás.",
      "¡Ánimo! Cada error te ayuda a recordar mejor.",
      "¡Tú puedes! Vuelve a intentarlo y verás que pronto lo dominarás."
    ]
  },
  "tema-eng-a1-frequency": {
    "topicId": "tema-eng-a1-frequency",
    "realWorldHook": "¿Cómo cuentas lo que tienes (una bici, un perro, dos hermanos) y qué tan seguido haces tus cosas favoritas (siempre, a veces, nunca)? Hoy dominas `have / has` y los adverbios de frecuencia sin enredarte.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué se dice 'She always studies' pero 'She is always happy'? ¿El 'always' cambia de lugar?",
      "profeExplain": "¡Muy buena observación, Mateo! Con verbos de acción (study, arrive, play), el adverbio va ANTES del verbo ('She always arrives early'). Pero cuando aparece el rey To Be (am/is/are), el adverbio va DESPUÉS ('She is always happy'). Y para posesión recuerda: I/You/We/They usan 'have', pero He/She/It usan 'has'.",
      "mateoAha": "¡Qué fácil! Antes del verbo normal, después de To Be. Y con He/She/It siempre 'has', nunca 'haves'."
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+A1+%C2%B7+HAVE+%26+FREQUENCY&title=have+%2F+has+%C2%B7+always+%C2%B7+never&left=She+has+a+bike+%C2%B7+She+always+studies&right=She+is+always+happy&footer=Before+main+verbs%2C+after+To+Be+%28am%2Fis%2Fare%29",
    "visualDiagramCaption": "Posición de los adverbios de frecuencia y uso de have / has.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Have vs. Has (Posesión)",
        "detail": "Para decir que alguien tiene algo:\n• I / You / We / They → have (I have a dog)\n• He / She / It → has (My brother has a blue bike)\n¡Cuidado! Recuerda que para la edad NO se usa have, se usa To Be (I am 15)."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "La escala de frecuencia",
        "detail": "100% always (siempre)\n80% usually (usualmente)\n50% sometimes (a veces)\n0% never (nunca)"
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "El lugar exacto del adverbio",
        "detail": "• Antes del verbo principal: She always arrives early.\n• Después de To Be: He is never late."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Completa: My sister _____ a red backpack.",
        "stepsLatex": [
          "'My sister' equivale a 'She' (3ra persona singular).",
          "Con He/She/It usamos 'has'."
        ],
        "finalAnswerLatex": "My sister has a red backpack."
      },
      {
        "level": "EXAMEN",
        "title": "Reto de orden",
        "problemLatex": "Elige la correcta: 'She arrives always early' vs 'She always arrives early'.",
        "stepsLatex": [
          "'arrives' es un verbo de acción, no To Be.",
          "El adverbio 'always' va ANTES del verbo principal."
        ],
        "finalAnswerLatex": "She always arrives early."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "She arrives always early / He have a dog.",
      "rightTitle": "Forma correcta",
      "rightLatex": "She always arrives early / He has a dog.",
      "whyItHappens": "En español solemos poner 'siempre' después del verbo, pero en inglés va delante del verbo de acción."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál oración está ordenada correctamente?",
      "options": [
        "They play sometimes soccer.",
        "They sometimes play soccer.",
        "They are play sometimes soccer."
      ],
      "correctIndex": 1,
      "successFeedback": "¡Perfecto! 'Sometimes' va antes del verbo principal 'play'.",
      "retryFeedback": "Recuerda: con verbos de acción el adverbio va ANTES del verbo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál oración con To Be está bien ordenada?",
        "options": [
          "He always is happy.",
          "He is always happy.",
          "He are always happy."
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! Con To Be, el adverbio va DESPUÉS ('is always').",
        "retryFeedback": "Con To Be el orden se invierte: va después de am/is/are."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas have/has y los adverbios de frecuencia.",
      "¡Excelente oído y orden en inglés!"
    ],
    "funErrorMessages": [
      "¡Casi! Revisa si el verbo es To Be o un verbo de acción."
    ]
  },
  "tema-eng-a1-can-time": {
    "topicId": "tema-eng-a1-can-time",
    "realWorldHook": "¿Quieres decir lo que sabes hacer ('Puedo nadar rápido') y decir la hora exacta en inglés sin confundirte con 'half past' o 'quarter'? Aquí lo aprendes en 3 minutos.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué dicen 'half past three' para las 3:30 en vez de 'three and half'?",
      "profeExplain": "¡Buen punto, Mateo! En inglés se dice 'media hora (half) pasada (past) de las tres (three)'. Y con el verbo 'can' para habilidades hay una regla de oro: 'can' es un modal, así que el siguiente verbo va limpio, sin 'to' y sin '-s': 'She can swim' (nunca 'can to swim').",
      "mateoAha": "¡Anotado! 'Can' nunca lleva 'to' ni '-s', y 3:30 es 'half past three'."
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+A1%2B+%C2%B7+CAN+%26+TIME&title=can+%2F+can%27t+%C2%B7+Telling+Time&left=She+can+swim+%28no+%22to%22%29&right=3%3A30+%3D+half+past+three&footer=o%27clock+%28%3A00%29+%C2%B7+quarter+past+%28%3A15%29+%C2%B7+half+past+%28%3A30%29",
    "visualDiagramCaption": "Habilidades con can/can't y lectura de la hora en inglés.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Can / Can't sin 'to' ni '-s'",
        "detail": "Todos los pronombres usan la misma forma: I/You/He/She/We/They + can + verbo base.\nNegativo: can't (cannot). Pregunta: Can you swim?"
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Las 4 piezas clave del reloj",
        "detail": "• :00 → o'clock (It's three o'clock)\n• :15 → quarter past (It's quarter past three)\n• :30 → half past (It's half past three)\n• :45 → quarter to (It's quarter to four)"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Habilidad con can",
        "problemLatex": "Corrige: 'He cans to play guitar.'",
        "stepsLatex": [
          "'can' nunca agrega '-s' con He/She/It.",
          "Tampoco lleva 'to' antes de 'play'."
        ],
        "finalAnswerLatex": "He can play guitar."
      },
      {
        "level": "EXAMEN",
        "title": "Lectura de la hora",
        "problemLatex": "¿Cómo se dice 3:15 en inglés?",
        "stepsLatex": [
          "15 minutos es un cuarto de hora ('quarter').",
          "Como pasaron 15 minutos después de las 3, usamos 'past': quarter past three."
        ],
        "finalAnswerLatex": "It is quarter past three."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "She can to swim / It is three and half.",
      "rightTitle": "Forma correcta",
      "rightLatex": "She can swim / It is half past three.",
      "whyItHappens": "Traducir palabra por palabra desde el español ('puede nadar' o 'tres y media')."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la forma correcta?",
      "options": [
        "My brother can to cook.",
        "My brother can cooks.",
        "My brother can cook."
      ],
      "correctIndex": 2,
      "successFeedback": "¡Exacto! Después de 'can' va el verbo base limpio: cook.",
      "retryFeedback": "Recuerda: 'can' rechaza el 'to' y la '-s'."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cómo se dice 5:15 en inglés?",
        "options": [
          "It is quarter to five.",
          "It is quarter past five.",
          "It is half past five."
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! 15 minutos después de las 5 es 'quarter past five'.",
        "retryFeedback": "Recuerda: 'past' es después de la hora; 'to' es para la siguiente hora."
      }
    ],
    "funSuccessMessages": [
      "¡Brillante! Ya sabes expresar habilidades y leer el reloj en inglés."
    ],
    "funErrorMessages": [
      "¡Inténtalo otra vez! Recuerda que 'can' nunca lleva 'to'."
    ]
  },
  "tema-eng-a2-was-were": {
    "topicId": "tema-eng-a2-was-were",
    "realWorldHook": "Antes de aprender verbos irregulares en pasado (como go → went), necesitas el cimiento del pasado: decir 'yo estaba / ellos estaban' (`was / were`) y los verbos regulares que solo suman `-ed`.",
    "comic": {
      "mateoAsk": "Profe, ¿cuándo uso 'was' y cuándo 'were'? ¡Siempre los confundo!",
      "profeExplain": "¡Súper fácil, Mateo! Piensa en la cantidad: 'was' es para UNO solo (I, He, She, It), y 'were' es para VARIOS o You (You, We, They). Y para verbos regulares en pasado como 'work' o 'study', solo agregas '-ed' (worked) o cambias consonante+y por '-ied' (studied).",
      "mateoAha": "¡Claro! Was = singular (I/He/She/It) y Were = plural/You (You/We/They). ¡Y study pasa a studied!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+A2+%C2%B7+PAST+BRIDGE&title=was+%2F+were+%26+-ed&left=I+%2F+He+%2F+She+%2F+It+was&right=You+%2F+We+%2F+They+were+%C2%B7+studied&footer=Step+1+before+irregular+verbs+%28went%2C+ate%2C+saw%29",
    "visualDiagramCaption": "Puente al pasado: was / were y verbos regulares con -ed / -ied.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "To Be en pasado: was / were",
        "detail": "• I / He / She / It → was (negativo: wasn't)\n• You / We / They → were (negativo: weren't)\nNunca uses 'did' con was/were."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Verbos regulares en pasado (-ed / -ied)",
        "detail": "• Regla general: +ed (play → played, work → worked)\n• Terminados en -e: +d (live → lived)\n• Consonante + y: cambia 'y' por -ied (study → studied, cry → cried)"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Was vs. Were",
        "problemLatex": "Completa: Yesterday, my parents _____ at home.",
        "stepsLatex": [
          "'My parents' (mis padres) equivale a 'They' (plural).",
          "En pasado, 'They' usa 'were'."
        ],
        "finalAnswerLatex": "Yesterday, my parents were at home."
      },
      {
        "level": "EXAMEN",
        "title": "Regla de -ied",
        "problemLatex": "Escribe el pasado de 'study': Last night I _____ English.",
        "stepsLatex": [
          "'study' termina en consonante (d) + 'y'.",
          "Cambia la 'y' por 'i' y agrega '-ed': studied."
        ],
        "finalAnswerLatex": "Last night I studied English."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "They was happy / I studyed.",
      "rightTitle": "Forma correcta",
      "rightLatex": "They were happy / I studied.",
      "whyItHappens": "Usar 'was' con plurales o olvidar cambiar 'y' por 'i' en consonante + y."
    },
    "miniCheck": {
      "prompt": "⚡ Completa: 'Yesterday we _____ very tired.'",
      "options": [
        "was",
        "were",
        "did be"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Excelente! Con 'we' siempre usamos 'were'.",
      "retryFeedback": "'We' es plural (nosotros), ¿le toca 'was' o 'were'?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el pasado correcto de 'play'?",
        "options": [
          "plaied",
          "played",
          "playied"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Bien! Como hay vocal antes de la 'y' (a+y), solo agrega -ed: played.",
        "retryFeedback": "Solo cambia a -ied cuando antes de la 'y' hay consonante."
      }
    ],
    "funSuccessMessages": [
      "¡Listo! Ya tienes la base sólida para dominar los verbos irregulares."
    ],
    "funErrorMessages": [
      "¡Repasa singular (was) vs. plural (were) e inténtalo de nuevo!"
    ]
  },
  "tema-eng-b1-present-perfect": {
    "topicId": "tema-eng-b1-present-perfect",
    "realWorldHook": "¿Cómo cuentas experiencias de tu vida ('He estado en La Paz', 'Vivimos aquí desde 2020') conectando el pasado con el presente? Ese tiempo estrella de nivel B1 se llama Present Perfect.",
    "comic": {
      "mateoAsk": "Profe, si 'has' es tener, ¿por qué 'She has been to La Paz' significa 'Ella ha estado en La Paz'?",
      "profeExplain": "¡Porque cuando 'have / has' acompaña a un participio pasado (been, seen, eaten, worked), significa 'haber' (he, has, ha, hemos)! Y recuerda: usa 'since' para el punto exacto de inicio (since 2020) y 'for' para la cantidad de tiempo (for 4 years).",
      "mateoAha": "¡Ah! Have/has + participio = 'haber hecho algo'. Since = desde cuándo empezó; For = cuánto duró."
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+B1+%C2%B7+PRESENT+PERFECT&title=have+%2F+has+%2B+Participle&left=since+2020+%28start+point%29&right=for+4+years+%28duration%29&footer=She+has+been+to+La+Paz+%C2%B7+never+%2F+ever+%2F+already",
    "visualDiagramCaption": "Present Perfect: estructura have/has + participio y diferencia entre since y for.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Fórmula: have / has + Participio Pasado",
        "detail": "• I/You/We/They + have + participio (I have worked)\n• He/She/It + has + participio (She has been, He has eaten)\n¡Ojo! No uses el Past Simple ('went', 'was') después de have/has."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Since vs. For",
        "detail": "• SINCE + momento exacto de inicio: since 2020, since Monday, since I was 10.\n• FOR + duración de tiempo: for 3 years, for two hours, for a long time."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Participio correcto",
        "problemLatex": "Completa: He has _____ (see) that movie twice.",
        "stepsLatex": [
          "Los 3 tiempos de 'see' son: see (base) → saw (pasado) → seen (participio).",
          "Con 'has' usamos el participio: seen."
        ],
        "finalAnswerLatex": "He has seen that movie twice."
      },
      {
        "level": "EXAMEN",
        "title": "Since vs. For",
        "problemLatex": "Elige: 'We have studied English _____ 2022.'",
        "stepsLatex": [
          "2022 es un año específico de inicio, no una cantidad de años.",
          "Por lo tanto usamos 'since'."
        ],
        "finalAnswerLatex": "We have studied English since 2022."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "She has went to La Paz / for 2020.",
      "rightTitle": "Forma correcta",
      "rightLatex": "She has gone (o been) to La Paz / since 2020.",
      "whyItHappens": "Confundir el Past Simple ('went') con el participio ('gone'/'been') y usar 'for' con fechas de inicio."
    },
    "miniCheck": {
      "prompt": "⚡ Completa: 'I have lived in Bolivia _____ five years.'",
      "options": [
        "since",
        "for",
        "from"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! 'Five years' es una duración, por eso lleva 'for'.",
      "retryFeedback": "Piensa: ¿'five years' es una fecha de inicio o una duración?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Completa: 'Have you _____ been to Tarija?'",
        "options": [
          "never",
          "ever",
          "since"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Perfecto! En preguntas de experiencia usamos 'ever' (¿alguna vez?).",
        "retryFeedback": "Para preguntar '¿alguna vez...?' se usa 'ever'."
      }
    ],
    "funSuccessMessages": [
      "¡Nivel B1 desbloqueado! Ya conectas pasado y presente con Present Perfect."
    ],
    "funErrorMessages": [
      "¡Casi! Revisa si necesitas el participio y si es 'since' (inicio) o 'for' (duración)."
    ]
  },
  "tema-eng-b1-conditionals": {
    "topicId": "tema-eng-b1-conditionals",
    "realWorldHook": "¿Cómo dices 'Si llueve mañana, nos quedaremos en casa' o 'Si calientas hielo, se derrite'? Los condicionales son la clave para hablar de causa y efecto en nivel B1.",
    "comic": {
      "mateoAsk": "Profe, en español decimos 'Si lloverá' a veces, pero ¿en inglés se puede poner 'will' después de 'If'?",
      "profeExplain": "¡Nunca, Mateo! Esa es la trampa #1 de los exámenes B1. En el First Conditional, la parte que lleva 'If' SIEMPRE va en Present Simple ('If it rains...'), y el 'will' va recién en la segunda parte ('...we will stay home'). Y si es una ley científica que siempre pasa (Zero Conditional), ambas partes van en Present Simple.",
      "mateoAha": "¡Regla de oro grabada! Después de 'If' nunca va 'will': 'If it rains, we will stay'."
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+B1+%C2%B7+CONDITIONALS&title=Zero+%26+First+Conditional&left=Zero%3A+If+%2B+Present%2C+Present&right=First%3A+If+%2B+Present%2C+will+%2B+verb&footer=Never+put+%22will%22+right+after+%22If%22%21",
    "visualDiagramCaption": "Zero Conditional (hechos siempre ciertos) y First Conditional (consecuencias futuras reales).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Zero Conditional (Verdades universales)",
        "detail": "Fórmula: If + Present Simple, Present Simple.\nEjemplo: If you heat ice, it melts. (Si calientas hielo, se derrite)."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "First Conditional (Futuro probable)",
        "detail": "Fórmula: If + Present Simple, will + verbo base.\nEjemplo: If she studies, she will pass the exam.\n¡Prohibido escribir 'If she will study'!"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Zero Conditional",
        "problemLatex": "Completa: If you mix red and blue, you _____ purple.",
        "stepsLatex": [
          "Es un hecho que siempre ocurre.",
          "Ambas cláusulas van en Present Simple: get."
        ],
        "finalAnswerLatex": "If you mix red and blue, you get purple."
      },
      {
        "level": "EXAMEN",
        "title": "First Conditional",
        "problemLatex": "Completa: If it rains tomorrow, we _____ at home.",
        "stepsLatex": [
          "La parte con 'If' ya está en Present Simple ('rains').",
          "El resultado futuro usa 'will + verbo base': will stay."
        ],
        "finalAnswerLatex": "If it rains tomorrow, we will stay at home."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "If it will rain tomorrow, we stay.",
      "rightTitle": "Forma correcta",
      "rightLatex": "If it rains tomorrow, we will stay.",
      "whyItHappens": "Colocar 'will' en la cláusula del 'If' en lugar de hacerlo en la cláusula del resultado."
    },
    "miniCheck": {
      "prompt": "⚡ Elige la oración correcta en First Conditional:",
      "options": [
        "If you will study, you pass.",
        "If you study, you will pass.",
        "If you studied, you will pass."
      ],
      "correctIndex": 1,
      "successFeedback": "¡Excelente! 'If + Present Simple', seguido de 'will + verbo base'.",
      "retryFeedback": "Recuerda: 'will' nunca va pegado a la parte del 'If'."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Completa el Zero Conditional: 'If you heat ice, it _____.'",
        "options": [
          "melt",
          "melts",
          "will melted"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! Hecho científico con 'it' en Present Simple → melts.",
        "retryFeedback": "Con 'it' en Present Simple el verbo lleva '-s'."
      }
    ],
    "funSuccessMessages": [
      "¡Felicidades! Dominas los condicionales Zero y First de nivel B1."
    ],
    "funErrorMessages": [
      "¡Ojo con el 'If'! Nunca pongas 'will' justo después de 'If'."
    ]
  },
  "tema-eng-b1p-passive": {
    "topicId": "tema-eng-b1p-passive",
    "realWorldHook": "¿Cómo dices 'El español se habla en Bolivia' o 'Machu Picchu fue construido por los Incas' cuando lo más importante no es quién lo hizo, sino lo que pasó? Esa es la Voz Pasiva.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué dicen 'was built' en vez de 'was build'? ¡Siempre pongo el verbo normal!",
      "profeExplain": "¡Buen ojo, Mateo! En Voz Pasiva la fórmula siempre exige dos piezas: el verbo To Be en el tiempo correcto (is/are para presente; was/were para pasado) + el PARTICIPIO PASADO del verbo (spoken, built, made, sent). Y si quieres mencionar quién lo hizo, usas 'by' ('by the Incas').",
      "mateoAha": "¡Anotado! To Be + Participio Pasado, y para el autor siempre 'by'!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+B1%2B+%C2%B7+PASSIVE+VOICE&title=To+Be+%2B+Past+Participle&left=Present%3A+is+%2F+are+%2B+spoken&right=Past%3A+was+%2F+were+%2B+built+by...&footer=Focus+on+the+action%2C+not+only+who+did+it",
    "visualDiagramCaption": "Voz Pasiva en presente y pasado con agente 'by'.",
    "detailedSteps": [
      { "badge": "1️⃣ Paso clave", "title": "Fórmula Presente: is / are + Participio", "detail": "Spanish is spoken in Bolivia. / These computers are made in Japan." },
      { "badge": "2️⃣ Paso clave", "title": "Fórmula Pasado: was / were + Participio", "detail": "Machu Picchu was built by the Incas. / The letters were sent yesterday." },
      { "badge": "3️⃣ Paso clave", "title": "El autor va con 'by'", "detail": "Don Quixote was written BY Cervantes (nunca 'for Cervantes')." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Pasiva presente", "problemLatex": "Spanish _____ (speak) in Bolivia.", "stepsLatex": ["Singular presente → is", "Participio de speak → spoken"], "finalAnswerLatex": "Spanish is spoken in Bolivia." },
      { "level": "EXAMEN", "title": "Pasiva pasada", "problemLatex": "The letters _____ (send) yesterday.", "stepsLatex": ["'The letters' es plural y 'yesterday' es pasado → were", "Participio de send → sent"], "finalAnswerLatex": "The letters were sent yesterday." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "was build / written for Cervantes", "rightTitle": "Forma correcta", "rightLatex": "was built / written by Cervantes", "whyItHappens": "Olvidar el participio pasado y traducir 'por' como 'for'." },
    "miniCheck": { "prompt": "⚡ Completa: 'These cars _____ in Germany.'", "options": ["are make", "are made", "is made"], "correctIndex": 1, "successFeedback": "¡Exacto! Plural presente ('are') + participio ('made').", "retryFeedback": "'These cars' es plural y necesita participio." },
    "extraMiniChecks": [{ "prompt": "⚡ ¿Con qué preposición indicas al autor en voz pasiva?", "options": ["for", "by", "from"], "correctIndex": 1, "successFeedback": "¡Muy bien! El agente siempre va con 'by'.", "retryFeedback": "Recuerda: 'written by...'." }],
    "funSuccessMessages": ["¡Excelente! Dominas la Voz Pasiva en presente y pasado."],
    "funErrorMessages": ["¡Casi! Revisa singular/plural y el participio pasado."]
  },
  "tema-eng-b1p-phrasal": {
    "topicId": "tema-eng-b1p-phrasal",
    "realWorldHook": "En inglés real nadie dice 'abandonar' o 'encender' con palabras largas: usan Phrasal Verbs como 'give up', 'turn on' o 'look after'. ¡Si los traduces palabra por palabra, no tienen sentido!",
    "comic": {
      "mateoAsk": "Profe, si 'look' es mirar y 'after' es después, ¿por qué 'look after' significa 'cuidar'?",
      "profeExplain": "¡Porque los phrasal verbs son parejas inseparables que crean un significado nuevo! Por ejemplo: 'look for' = buscar, 'look after' = cuidar, 'give up' = rendirse, 'turn on' = encender y 'run into' = encontrarse por casualidad.",
      "mateoAha": "¡Claro! Nunca los traduzco palabra por palabra; aprendo el significado completo de la pareja."
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+B1%2B+%C2%B7+PHRASAL+VERBS&title=Verb+%2B+Preposition+%3D+New+Meaning&left=give+up+%C2%B7+turn+on+%C2%B7+run+into&right=look+for+%28buscar%29+%C2%B7+look+after+%28cuidar%29&footer=Never+translate+word+by+word%21",
    "visualDiagramCaption": "Phrasal verbs esenciales de uso diario y examen.",
    "detailedSteps": [
      { "badge": "1️⃣ Paso clave", "title": "Familia 'look'", "detail": "• look for = buscar\n• look after = cuidar\n• look at = mirar" },
      { "badge": "2️⃣ Paso clave", "title": "Acciones diarias", "detail": "• give up = rendirse\n• turn on / turn off = encender / apagar\n• run into = encontrarse por casualidad" }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Buscar objetos", "problemLatex": "I am _____ my keys.", "stepsLatex": ["Buscar = look for."], "finalAnswerLatex": "I am looking for my keys." },
      { "level": "EXAMEN", "title": "En contexto", "problemLatex": "Never give up on your dreams!", "stepsLatex": ["'give up' significa rendirse."], "finalAnswerLatex": "¡Nunca te rindas en tus sueños!" }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "open the light / give up = dar arriba", "rightTitle": "Forma correcta", "rightLatex": "turn on the light / give up = rendirse", "whyItHappens": "Traducir literalmente desde el español." },
    "miniCheck": { "prompt": "⚡ ¿Qué significa 'look after'?", "options": ["Buscar", "Cuidar", "Apagar"], "correctIndex": 1, "successFeedback": "¡Correcto! 'look after' es cuidar.", "retryFeedback": "Buscar es 'look for'; 'look after' es cuidar." },
    "extraMiniChecks": [{ "prompt": "⚡ ¿Cómo se dice 'encender la luz'?", "options": ["open the light", "turn on the light", "look for the light"], "correctIndex": 1, "successFeedback": "¡Muy bien! Para luces y aparatos se usa 'turn on'.", "retryFeedback": "En inglés no se 'abre' la luz, se 'turn on'." }],
    "funSuccessMessages": ["¡Súper! Ya piensas en phrasal verbs como un nativo."],
    "funErrorMessages": ["¡No te preocupes! Repasa las parejas y vuelve a intentar."]
  },
  "tema-eng-b1p-connectors": {
    "topicId": "tema-eng-b1p-connectors",
    "realWorldHook": "Para escribir y entender textos avanzados necesitas conectar ideas de causa, contraste y resultado sin caer en errores como 'despite of'.",
    "comic": {
      "mateoAsk": "Profe, 'Although' y 'Despite' significan casi lo mismo, ¿por qué uno está mal si lo pongo igual?",
      "profeExplain": "¡Porque usan enchufes distintos! 'Although' conecta con SUJETO + VERBO ('Although it rained'). En cambio, 'Despite' conecta con SUSTANTIVO o -ING ('Despite the rain') y ¡JAMÁS lleva 'of'!",
      "mateoAha": "¡Qué buen truco! Although + oración; Despite + sustantivo (y sin 'of')."
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+B1%2B+%C2%B7+CONNECTORS&title=Although+%C2%B7+Despite+%C2%B7+However&left=Although+%2B+Subject+%2B+Verb&right=Despite+%2B+Noun+%28NO+%22of%22%29&footer=because+%28causa%29+%C2%B7+so+%28consecuencia%29",
    "visualDiagramCaption": "Conectores lógicos de contraste, causa y consecuencia.",
    "detailedSteps": [
      { "badge": "1️⃣ Paso clave", "title": "Contraste: Although vs. Despite vs. However", "detail": "• Although + sujeto + verbo\n• Despite + sustantivo / -ing (nunca 'despite of')\n• Oración 1. However, oración 2." },
      { "badge": "2️⃣ Paso clave", "title": "Causa vs. Consecuencia", "detail": "• because + sujeto + verbo (razón)\n• so + resultado (consecuencia)" }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Although", "problemLatex": "_____ it was raining, we went out.", "stepsLatex": ["'it was raining' tiene sujeto + verbo → Although."], "finalAnswerLatex": "Although it was raining, we went out." },
      { "level": "EXAMEN", "title": "Despite", "problemLatex": "_____ the rain, we played soccer.", "stepsLatex": ["'the rain' es sustantivo → Despite (sin 'of')."], "finalAnswerLatex": "Despite the rain, we played soccer." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "Despite of the rain / Despite it rained", "rightTitle": "Forma correcta", "rightLatex": "Despite the rain / Although it rained", "whyItHappens": "Mezclar 'in spite of' con 'despite'." },
    "miniCheck": { "prompt": "⚡ Elige la correcta:", "options": ["Despite of the traffic, we arrived.", "Despite the traffic, we arrived.", "Although the traffic, we arrived."], "correctIndex": 1, "successFeedback": "¡Exacto! 'Despite' va directo con el sustantivo y sin 'of'.", "retryFeedback": "Recuerda: 'Despite' nunca lleva 'of'." },
    "extraMiniChecks": [{ "prompt": "⚡ 'He studied hard, _____ he passed.'", "options": ["because", "so", "although"], "correctIndex": 1, "successFeedback": "¡Bien! 'so' introduce la consecuencia.", "retryFeedback": "Aprobar es el resultado de estudiar." }],
    "funSuccessMessages": ["¡Brillante! Conectas ideas como en un ensayo B1+."],
    "funErrorMessages": ["¡Revisa si después del conector hay verbo o solo sustantivo!"]
  },
  "tema-eng-b1p-relatives": {
    "topicId": "tema-eng-b1p-relatives",
    "realWorldHook": "En lugar de hacer dos frases cortas ('Tengo un amigo. Su hermana es doctora'), únelas con elegancia usando 'who, which, where, when, whose'.",
    "comic": {
      "mateoAsk": "Profe, en español decimos 'el profesor QUE vive aquí' y 'el libro QUE compré', ¿en inglés se usa 'what' para todo?",
      "profeExplain": "¡Nunca uses 'what' después de un sustantivo! En inglés eliges según lo que describes: 'who' para personas, 'which' para cosas, 'where' para lugares, 'when' para tiempo y 'whose' para posesión ('cuyo/cuya').",
      "mateoAha": "¡Qué claro! Who = persona, Which = cosa, Where = lugar, Whose = posesión."
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+B1%2B+%C2%B7+RELATIVE+CLAUSES&title=who+%C2%B7+which+%C2%B7+where+%C2%B7+whose&left=who+%28persona%29+%C2%B7+which+%28cosa%29&right=where+%28lugar%29+%C2%B7+whose+%28posesi%C3%B3n%29&footer=Never+use+%22what%22+after+a+noun%21",
    "visualDiagramCaption": "Pronombres relativos exactos para unir ideas.",
    "detailedSteps": [
      { "badge": "1️⃣ Paso clave", "title": "Personas y cosas", "detail": "• who (o that) → personas\n• which (o that) → cosas / animales" },
      { "badge": "2️⃣ Paso clave", "title": "Lugar, tiempo y posesión", "detail": "• where → lugares\n• when → tiempo / estaciones\n• whose → posesión (cuyo/cuya)" }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Personas", "problemLatex": "The teacher _____ lives in Sucre is kind.", "stepsLatex": ["'The teacher' es persona → who."], "finalAnswerLatex": "The teacher who lives in Sucre is kind." },
      { "level": "EXAMEN", "title": "Posesión", "problemLatex": "I have a friend _____ sister is a doctor.", "stepsLatex": ["Indica posesión ('cuya hermana') → whose."], "finalAnswerLatex": "I have a friend whose sister is a doctor." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "The book what I bought / The friend who's sister", "rightTitle": "Forma correcta", "rightLatex": "The book which I bought / The friend whose sister", "whyItHappens": "Traducir 'que' como 'what' y confundir 'who's' (who is) con 'whose'." },
    "miniCheck": { "prompt": "⚡ 'That is the school _____ my mom studied.'", "options": ["which", "where", "who"], "correctIndex": 1, "successFeedback": "¡Perfecto! Para lugares donde ocurre algo usamos 'where'.", "retryFeedback": "'The school' es un lugar." },
    "extraMiniChecks": [{ "prompt": "⚡ 'The boy _____ father is a pilot.'", "options": ["who's", "whose", "which"], "correctIndex": 1, "successFeedback": "¡Exacto! 'whose' indica posesión.", "retryFeedback": "'who's' significa 'who is', no 'cuyo'." }],
    "funSuccessMessages": ["¡Genial! Tus oraciones en inglés ahora suenan mucho más fluidas."],
    "funErrorMessages": ["¡Identifica si hablas de persona, cosa, lugar o posesión!"]
  },
  "tema-eng-b2-second-cond": {
    "topicId": "tema-eng-b2-second-cond",
    "realWorldHook": "¿Qué harías si ganaras un millón de dólares o si tuvieras un superpoder? Para hablar de sueños, hipótesis y consejos imaginarios en nivel B2 usas el Second Conditional.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en 'If I had a million dollars' usamos pasado ('had') si estamos hablando de un sueño presente o futuro?",
      "profeExplain": "¡Porque en inglés el Past Simple después de 'If' sirve para marcar que es IMAGINARIO o poco probable! Y el resultado siempre lleva 'would' (o 'could') + verbo base. Ojo: en nivel B2 se dice 'If I were you, I would...' (nunca 'would' después de 'If').",
      "mateoAha": "¡Entendido! If + Past Simple, ... would + verbo base. Y 'If I were you' para consejos."
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+B2+%C2%B7+SECOND+CONDITIONAL&title=If+%2B+Past+Simple%2C+would+%2B+verb&left=If+I+had+a+million+dollars...&right=...I+would+travel+the+world.&footer=Tip%3A+If+I+were+you%2C+I+would...+%28never+%22would%22+after+If%29",
    "visualDiagramCaption": "Second Conditional para situaciones hipotéticas e imaginarias.",
    "detailedSteps": [
      { "badge": "1️⃣ Paso clave", "title": "Fórmula hipotética", "detail": "If + Past Simple, ... would / could + verbo base." },
      { "badge": "2️⃣ Paso clave", "title": "Consejo clásico B2", "detail": "If I were you, I would accept the offer. (Se prefiere 'were' con todos los pronombres)." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Hipótesis", "problemLatex": "If she studied more, she _____ the exam.", "stepsLatex": ["'studied' está en pasado → resultado con would + verbo base."], "finalAnswerLatex": "If she studied more, she would pass the exam." },
      { "level": "EXAMEN", "title": "If I were you", "problemLatex": "If I _____ you, I would talk to him.", "stepsLatex": ["Frase fija B2: If I were you."], "finalAnswerLatex": "If I were you, I would talk to him." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "If I would have time, I would go.", "rightTitle": "Forma correcta", "rightLatex": "If I had time, I would go.", "whyItHappens": "Poner 'would' en la cláusula del 'If'." },
    "miniCheck": { "prompt": "⚡ 'If I _____ a superpower, I would fly.'", "options": ["would have", "had", "have"], "correctIndex": 1, "successFeedback": "¡Exacto! Después de 'If' en Second Conditional va Past Simple ('had').", "retryFeedback": "La segunda parte tiene 'would fly'; ¿qué tiempo va tras 'If'?" },
    "extraMiniChecks": [{ "prompt": "⚡ 'If I _____ you, I would study more.'", "options": ["was", "were", "would be"], "correctIndex": 1, "successFeedback": "¡Excelente! 'If I were you' es la forma estándar B2.", "retryFeedback": "En esta expresión fija B2 se usa 'were'." }],
    "funSuccessMessages": ["¡Nivel B2 desbloqueado! Dominas el Second Conditional."],
    "funErrorMessages": ["¡Recuerda: nunca pongas 'would' justo después de 'If'!"]
  },
  "tema-eng-b2-used-to": {
    "topicId": "tema-eng-b2-used-to",
    "realWorldHook": "¿Cómo cuentas hábitos de tu infancia ('Cuando era niño solía jugar en la calle') y cuándo poner '-ing' o 'to' después de un verbo ('enjoy listening' vs. 'decided to leave')?",
    "comic": {
      "mateoAsk": "Profe, ¿por qué 'enjoy' lleva '-ing' y 'decide' lleva 'to'? ¿Y por qué 'didn't use to' pierde la 'd'?",
      "profeExplain": "¡Dos reglas clave de B2! Primera: 'used to' pierde la '-d' cuando aparece 'didn't' ('didn't use to'). Segunda: memoriza los dos grupos: enjoy/finish/preposición + -ING, mientras que decide/want/plan + TO.",
      "mateoAha": "¡Súper claro! Didn't use to (sin d), enjoy + -ing, decide + to, y tras preposición siempre -ing."
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+B2+%C2%B7+USED+TO+%26+-ING%2FTO&title=used+to+%C2%B7+enjoy+-ing+%C2%B7+decide+to&left=I+used+to+play+%2F+didn%27t+use+to&right=enjoy+listening+%2F+good+at+solving&footer=Rule%3A+Preposition+%28at%2C+in%2C+for%29+%2B+verb-ING",
    "visualDiagramCaption": "Hábitos pasados (used to) y patrones de gerundio vs. infinitivo.",
    "detailedSteps": [
      { "badge": "1️⃣ Paso clave", "title": "Used to (hábitos pasados)", "detail": "• Afirmativo: I used to play\n• Negativo: I didn't use to play (sin -d)" },
      { "badge": "2️⃣ Paso clave", "title": "-ing vs. to + verbo", "detail": "• + -ing: enjoy, finish, avoid, mind + TODA preposición (good at solving)\n• + to: decide, want, hope, plan, promise" }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Enjoy + -ing", "problemLatex": "I enjoy _____ (listen) to music.", "stepsLatex": ["'enjoy' siempre exige gerundio (-ing)."], "finalAnswerLatex": "I enjoy listening to music." },
      { "level": "EXAMEN", "title": "Preposición + -ing", "problemLatex": "He is good at _____ (solve) problems.", "stepsLatex": ["'at' es preposición → verbo-ing."], "finalAnswerLatex": "He is good at solving problems." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "didn't used to / enjoy to listen / good at to solve", "rightTitle": "Forma correcta", "rightLatex": "didn't use to / enjoy listening / good at solving", "whyItHappens": "Traducir del español con infinitivo ('disfruto escuchar')." },
    "miniCheck": { "prompt": "⚡ 'They decided _____ early.'", "options": ["leaving", "to leave", "leave"], "correctIndex": 1, "successFeedback": "¡Perfecto! 'decide' siempre va seguido de 'to + verbo'.", "retryFeedback": "'decide' pertenece al grupo de 'to + verbo'." },
    "extraMiniChecks": [{ "prompt": "⚡ 'She is interested in _____ French.'", "options": ["learn", "to learn", "learning"], "correctIndex": 2, "successFeedback": "¡Exacto! Después de una preposición ('in') siempre va '-ing'.", "retryFeedback": "'in' es una preposición; ¿qué forma va después?" }],
    "funSuccessMessages": ["¡Impecable! Dominas los patrones -ing y to de nivel B2."],
    "funErrorMessages": ["¡Revisa si el verbo anterior o preposición pide -ing o to!"]
  },
  "tema-eng-b2-reported": {
    "topicId": "tema-eng-b2-reported",
    "realWorldHook": "Cuando cuentas lo que dijo otra persona ('Ana dijo que estaba cansada'), en inglés cambian los tiempos hacia atrás y hay una trampa clásica entre 'said' y 'told'.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué está mal decir 'Carlos said me that...' si en español decimos 'Carlos me dijo que...'?",
      "profeExplain": "¡Esa es la regla de oro! Si mencionas a quién se lo dijo ('me', 'us', 'him'), usa TOLD sin 'to' ('Carlos told me'). Si NO mencionas a quién, usa SAID ('Ana said that...'). Y recuerda retroceder el tiempo un paso: am/is → was, will → would, can → could.",
      "mateoAha": "¡Nunca 'said me' ni 'told to me'! Y todo retrocede un tiempo hacia el pasado."
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+B2+%C2%B7+REPORTED+SPEECH&title=said+vs.+told+%26+Backshift&left=said+%28that%29+%C2%B7+told+ME+%28that%29&right=am%2Fis+%E2%86%92+was+%C2%B7+will+%E2%86%92+would+%C2%B7+can+%E2%86%92+could&footer=Orders%3A+told+us+to+open+our+books",
    "visualDiagramCaption": "Reported Speech: say vs. tell y retroceso temporal (backshift).",
    "detailedSteps": [
      { "badge": "1️⃣ Paso clave", "title": "Said vs. Told", "detail": "• said (that)... (sin persona)\n• told + persona (that)... (nunca 'told to me')" },
      { "badge": "2️⃣ Paso clave", "title": "Backshift (retroceso)", "detail": "• am/is → was · are → were\n• will → would · can → could\n• Órdenes: told us + to + verbo" }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Said vs. Told", "problemLatex": "Carlos _____ me that he lived in Tarija.", "stepsLatex": ["Está 'me' justo después → told."], "finalAnswerLatex": "Carlos told me that he lived in Tarija." },
      { "level": "EXAMEN", "title": "Backshift", "problemLatex": "Leo: 'I will call you.' → Leo said he _____ call me.", "stepsLatex": ["'will' retrocede a 'would'."], "finalAnswerLatex": "Leo said he would call me." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "He said me / He told to me / said he will", "rightTitle": "Forma correcta", "rightLatex": "He told me / said he would", "whyItHappens": "Calco del español 'me dijo' usando 'said me' y olvidar retroceder el tiempo." },
    "miniCheck": { "prompt": "⚡ 'Mia _____ us she could swim.'", "options": ["said", "told", "told to"], "correctIndex": 1, "successFeedback": "¡Exacto! Como está 'us', se usa 'told' sin 'to'.", "retryFeedback": "Cuando hay persona ('us'), ¿se usa 'said' o 'told'?" },
    "extraMiniChecks": [{ "prompt": "⚡ 'The teacher told us _____ our books.'", "options": ["open", "to open", "opening"], "correctIndex": 1, "successFeedback": "¡Bien! Las órdenes reportadas usan 'told + persona + to + verbo'.", "retryFeedback": "En órdenes reportadas falta 'to' antes de 'open'." }],
    "funSuccessMessages": ["¡Genial! Ya reportas conversaciones en nivel B2 sin errores."],
    "funErrorMessages": ["¡Ojo con 'told me' (sin to) y el retroceso de tiempos!"]
  },
  "tema-eng-b2-reading": {
    "topicId": "tema-eng-b2-reading",
    "realWorldHook": "En exámenes de admisión y certificaciones B2 aparecen palabras nuevas en lecturas. ¡No necesitas diccionario si sabes leer las pistas de los conectores!",
    "comic": {
      "mateoAsk": "Profe, si me sale una palabra rara como 'worthwhile' o 'outgoing' en un examen, ¿cómo la adivino sin diccionario?",
      "profeExplain": "¡Mira las señales de tránsito del texto! Si ves 'Although' o 'Unlike', la palabra desconocida significa lo OPUESTO a la otra parte. Si ves 'Consequently', es el efecto de la causa anterior. ¡Y nunca elijas opciones con datos que el texto no menciona!",
      "mateoAha": "¡Es trabajo de detective! Los conectores revelan el significado por contraste o causa."
    },
    "visualDiagramUrl": "svg://visual-card?theme=eng&badge=ENGLISH+B2+%C2%B7+READING+INFERENCE&title=Context+Clues+%26+Connectors&left=Unlike+%2F+Although+%2F+yet+%3D+Contrast&right=Consequently+%3D+Cause+%E2%86%92+Effect&footer=Deduce+new+words+without+a+dictionary%21",
    "visualDiagramCaption": "Estrategias B2 de deducción por contexto y lectura crítica.",
    "detailedSteps": [
      { "badge": "1️⃣ Paso clave", "title": "Pistas de contraste", "detail": "Unlike, Although, However, yet → indican que las dos ideas son opuestas." },
      { "badge": "2️⃣ Paso clave", "title": "Pistas de causa-efecto", "detail": "Consequently, As a result → muestran la consecuencia directa." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Contraste", "problemLatex": "Unlike his outgoing sister, Daniel prefers quiet afternoons alone.", "stepsLatex": ["'Unlike' indica opuesto a 'quiet / alone' → sociable."], "finalAnswerLatex": "outgoing = extrovertida / sociable." },
      { "level": "EXAMEN", "title": "Inferencia", "problemLatex": "The experiment failed twice, yet the team refused to abandon it.", "stepsLatex": ["'yet' + 'refused to abandon' = perseverancia."], "finalAnswerLatex": "Actitud perseverante." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "Elegir opciones con datos inventados o ignorar 'Unlike / Although'.", "rightTitle": "Forma correcta", "rightLatex": "Usar el conector para deducir el sentido exacto dentro del texto.", "whyItHappens": "Leer palabras sueltas sin conectar la lógica de la oración." },
    "miniCheck": { "prompt": "⚡ 'Reading daily enhances vocabulary.' ¿Qué significa 'enhances'?", "options": ["Disminuye", "Mejora / enriquece", "Elimina"], "correctIndex": 1, "successFeedback": "¡Exacto! Leer diariamente mejora el vocabulario.", "retryFeedback": "Piensa en el efecto positivo de leer 15 minutos al día." },
    "extraMiniChecks": [{ "prompt": "⚡ Si una frase dice 'Unlike X, Y is shy', ¿cómo es X?", "options": ["Tímido también", "Sociable / extrovertido", "Enojado"], "correctIndex": 1, "successFeedback": "¡Muy bien! 'Unlike' marca el opuesto a 'shy' (tímido).", "retryFeedback": "'Unlike' significa 'a diferencia de'." }],
    "funSuccessMessages": ["¡Felicidades! Completaste toda la ruta de Inglés desde A1 hasta B2."],
    "funErrorMessages": ["¡Vuelve a leer la pista del conector en la oración!"]
  }
};
