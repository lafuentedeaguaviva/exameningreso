import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * 54 Parashot de la Torá con historias divertidas y enseñanza judía mesiánica (inspiradas en mesianictorah.com, Lumbrera en el Camino y Jazak Ve'ematz)
 */
export const CAMP_PARASHA_LESSONS: Record<string, RichCampLessonContent> = {
  "parasha-01-bereshit": {
    "topicId": "parasha-01-bereshit",
    "realWorldHook": "¿Alguna vez te preguntaste cómo empezó todo? En Bolivia, cuando miramos las montañas de los Andes o el cielo estrellado en el Salar de Uyuni, podemos recordar que todo fue creado por el amor de Dios. ¡Hoy descubriremos que en el principio, Dios ya tenía un plan increíble para ti y para mí!",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué la Torá empieza con la letra hebrea 'bet' (בְּ) y no con 'alef' (א), que es la primera letra?",
      "profeExplain": "¡Excelente pregunta, Mateo! La palabra Bereshit (בְּרֵאשִׁית) significa 'En el principio' y empieza con la letra bet, que es la segunda letra del alfabeto hebreo. Esto nos enseña que Dios creó el mundo con sabiduría y propósito, y que Yeshúa, el Verbo (Davar), ya estaba en el principio (Juan 1:1). Como dice el gráfico: 'Bereshit · בְּרֵאשִׁית' nos lleva a 'Génesis 1:1–6:8', y se conecta con la Haftará de Isaías 42:5–43:10 y el Brit Hadashá en Juan 1:1–17 y Hebreos 11:1–7.",
      "mateoAha": "¡Aha! Entonces Bereshit no es solo el comienzo de la historia, sino que Dios ya tenía a Yeshúa en mente desde el principio. ¡Qué emocionante!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%231+%C2%B7+BERESHIT+%28G%C3%89NESIS%29&title=Bereshit+%C2%B7+%D7%91%D6%B0%D6%BC%D7%A8%D6%B5%D7%90%D7%A9%D6%B4%D7%81%D7%99%D7%AA&left=%22En+el+principio%22&arrow=%F0%9F%93%9C&right=G%C3%A9nesis+1%3A1%E2%80%936%3A8&footer=Haftar%C3%A1%3A+Isa%C3%ADas+42%3A5%E2%80%9343%3A10+%C2%B7+Brit+Hadash%C3%A1%3A+Juan+1%3A1%E2%80%9317%3B+Hebreos+11%3A1%E2%80%937",
    "visualDiagramCaption": "Parashá #1 Bereshit (בְּרֵאשִׁית): \"En el principio\" — Génesis 1:1–6:8 · Haftará: Isaías 42:5–43:10 · Brit Hadashá: Juan 1:1–17; Hebreos 11:1–7.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "La Creación: Un regalo de amor",
        "detail": "Dios creó los cielos y la tierra en seis días.\nCada día, Dios vio que lo que hacía era bueno.\nEn el día sexto, creó al ser humano a su imagen y semejanza.\nY en el séptimo día, descansó y lo bendijo: ¡ese es el Shabat!\nAsí, el Shabat nos recuerda que Dios es el Creador y que nosotros también necesitamos descansar y adorarlo."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "El Edén y la caída: La promesa de redención",
        "detail": "Adán y Eva vivían en el hermoso jardín del Edén, en armonía con Dios.\nPero la serpiente los engañó y desobedecieron a Dios.\nAunque pecaron, Dios no los abandonó: les dio una promesa.\nEn Génesis 3:15, Dios dijo que la simiente de la mujer vencería a la serpiente.\n¡Esa simiente es Yeshúa HaMashíaj, quien vino a salvarnos!"
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Yeshúa, el Verbo en el principio",
        "detail": "El apóstol Juan nos enseña que Yeshúa es el Verbo (Davar) que estaba con Dios y era Dios.\nPor medio de Él se hizo todo lo creado (Juan 1:1-3).\nYeshúa es la luz que brilla en las tinieblas y nos da vida.\nComo dice Hebreos 11:1-7, por la fe entendemos que el mundo fue formado por la palabra de Dios.\n¡Qué privilegio saber que el Creador del universo nos ama y quiere salvarnos!"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: El significado de Bereshit",
        "problemLatex": "¿Qué significa la palabra hebrea Bereshit (בְּרֵאשִׁית) y con qué libro de la Biblia se relaciona?",
        "stepsLatex": [
          "La palabra Bereshit aparece en Génesis 1:1.",
          "En español se traduce como 'En el principio'.",
          "Es el nombre de la primera parashá de la Torá."
        ],
        "finalAnswerLatex": "Bereshit significa 'En el principio' y corresponde a Génesis 1:1–6:8."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: La promesa de Génesis 3:15",
        "problemLatex": "¿Quién es la 'simiente de la mujer' que vence a la serpiente según Génesis 3:15, y cómo se conecta con el Brit Hadashá?",
        "stepsLatex": [
          "Génesis 3:15 es la primera promesa de redención en la Biblia.",
          "La simiente de la mujer se refiere a Yeshúa HaMashíaj, el Mesías.",
          "En el Brit Hadashá, Yeshúa vence al pecado y a la muerte por medio de su sacrificio (Hebreos 2:14)."
        ],
        "finalAnswerLatex": "La simiente es Yeshúa, quien vence a la serpiente y nos da salvación."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Ver la Torá como una lista fría de reglas",
      "wrongLatex": "Estudiar Bereshit solo como una lista de días de la creación, sin reconocer el amor de Dios ni la presencia de Yeshúa.",
      "rightTitle": "Forma correcta: Descubrir el amor de Dios y a Yeshúa en cada página",
      "rightLatex": "Leer Bereshit como la historia del amor de Dios que crea, cuida y promete redención por medio de Yeshúa HaMashíaj.",
      "whyItHappens": "A veces nos enfocamos en los detalles y olvidamos que toda la Escritura testifica de Yeshúa (Juan 5:39)."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa la palabra Bereshit?",
      "options": [
        "En el principio",
        "Amén",
        "Shabat"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Bereshit (בְּרֵאשִׁית) significa 'En el principio' y es el nombre de la primera parashá.",
      "retryFeedback": "Casi. Recuerda que Bereshit es la primera palabra de la Torá y se traduce como 'En el principio'."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Quién es el Verbo (Davar) que estaba en el principio según Juan 1:1?",
        "options": [
          "Moisés",
          "Yeshúa HaMashíaj",
          "El profeta Isaías"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Yeshúa es el Verbo (Davar) que estaba con Dios y era Dios.",
        "retryFeedback": "Pista: Juan 1:1 dice que el Verbo era con Dios, y ese Verbo es Yeshúa."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Estás aprendiendo como un verdadero estudioso de la Torá. ¡Jazak Ve'ematz!",
      "¡Muy bien! Recuerda que en el principio, Dios ya te amaba. ¡Sigue así!"
    ],
    "funErrorMessages": [
      "¡No te desanimes! Equivocarse es parte de aprender. Vuelve a intentarlo con ánimo.",
      "¡Ánimo! La Torá es un tesoro que descubrimos paso a paso. ¡Sigue adelante!"
    ]
  },
  "parasha-02-noaj": {
    "topicId": "parasha-02-noaj",
    "realWorldHook": "¿Alguna vez has sentido que todo a tu alrededor se desordena, como un diluvio de tareas y problemas? ¡Noaj nos enseña que en medio del caos, Dios siempre ofrece un lugar seguro y un arco iris de promesa!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué el arca de Noé es tan importante para nosotros hoy?",
      "profeExplain": "¡Excelente pregunta, Mateo! Mira el gráfico: Noaj (נֹחַ) significa \"Descanso / Consuelo\", y su historia está en Génesis 6:9–11:32. La Haftará de Isaías 54:1–55:5 y el Brit Hadashá en Mateo 24:36–44 y 1 Pedro 3:18–22 nos muestran que así como el arca salvó a Noé del juicio, Yeshúa es nuestro arca de salvación eterna.",
      "mateoAha": "¡Aha! Entonces Noaj no es solo una historia de animales y un barco, ¡es una promesa de que Dios siempre nos da descanso y consuelo en Yeshúa!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%232+%C2%B7+BERESHIT+%28G%C3%89NESIS%29&title=Noaj+%C2%B7+%D7%A0%D6%B9%D7%97%D6%B7&left=%22Descanso+%2F+Consuelo%22&arrow=%F0%9F%93%9C&right=G%C3%A9nesis+6%3A9%E2%80%9311%3A32&footer=Haftar%C3%A1%3A+Isa%C3%ADas+54%3A1%E2%80%9355%3A5+%C2%B7+Brit+Hadash%C3%A1%3A+Mateo+24%3A36%E2%80%9344%3B+1+Pedro+3%3A18%E2%80%9322",
    "visualDiagramCaption": "Parashá #2 Noaj (נֹחַ): \"Descanso / Consuelo\" — Génesis 6:9–11:32 · Haftará: Isaías 54:1–55:5 · Brit Hadashá: Mateo 24:36–44; 1 Pedro 3:18–22.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El nombre que trae consuelo",
        "detail": "Noaj (נֹחַ) significa \"Descanso / Consuelo\".\nEn hebreo, la raíz de Noaj está relacionada con descansar y ser consolado.\nDios lo eligió en un tiempo de mucha maldad para ser un refugio para su familia.\nAsí como un chico en Bolivia descansa después de un día largo de colegio, Noaj encontró descanso en obedecer a Dios.\n¡Jazak Ve'ematz! Sé valiente y confía en que Dios te da descanso."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "El arca: salvación en medio del juicio",
        "detail": "Dios le pidió a Noaj construir un arca enorme.\nNo era un barco para pasear, sino un lugar de salvación.\nMientras el mundo se corrompía, Noaj obedeció con fe.\nEl arca nos recuerda que Yeshúa es nuestro refugio seguro.\nCuando sientas que las aguas de los problemas suben, recuerda: en Yeshúa siempre hay un arca."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "El pacto del arco iris y la Torre de Babel",
        "detail": "Después del diluvio, Dios puso el arco iris como señal de su pacto.\nEs una promesa de amor y fidelidad para todas las generaciones.\nLuego, la humanidad intentó construir la Torre de Babel para hacerse famosa sin Dios.\nEso nos enseña que la verdadera grandeza está en humillarnos ante Él.\nEn Bolivia, cuando veas un arco iris, recuerda que Dios cumple sus promesas."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: El arca y la obediencia",
        "problemLatex": "Si Noaj obedeció a Dios construyendo el arca, ¿qué nos enseña eso sobre la obediencia en nuestra vida diaria?",
        "stepsLatex": [
          "Noaj escuchó la voz de Dios y obedeció aunque no entendía todo.",
          "La obediencia nos protege y nos acerca a Dios.",
          "Así como Noaj construyó el arca, nosotros podemos obedecer a Dios en las pequeñas cosas: en el colegio, en casa, con nuestros amigos."
        ],
        "finalAnswerLatex": "La obediencia a Dios nos da descanso y consuelo, y nos ayuda a estar seguros en sus promesas."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: El arca y Yeshúa",
        "problemLatex": "Explica cómo el arca de Noé es una figura de Yeshúa HaMashíaj y cómo podemos aplicar esto cuando enfrentamos problemas en Bolivia.",
        "stepsLatex": [
          "El arca salvó a Noé y su familia del juicio del diluvio.",
          "Yeshúa es nuestro arca de salvación eterna: nos salva del juicio por el pecado.",
          "Cuando enfrentamos problemas (como bullying, tristeza o tentaciones), podemos refugiarnos en Yeshúa.",
          "Así como Noaj descansó en el arca, nosotros encontramos descanso en Yeshúa."
        ],
        "finalAnswerLatex": "Yeshúa es nuestro arca de salvación; en Él encontramos descanso y consuelo en medio de cualquier diluvio."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Ver la historia de Noaj como solo reglas",
      "wrongLatex": "Pensar que Noaj solo nos da una lista de reglas frías: \"obedece y ya\", sin amor ni relación con Dios.",
      "rightTitle": "Forma correcta: Noaj nos muestra el amor de Dios y la salvación en Yeshúa",
      "rightLatex": "La historia de Noaj es una historia de amor, paciencia y salvación. Dios salvó a Noé y su familia, y nos promete lo mismo a través de Yeshúa.",
      "whyItHappens": "A veces olvidamos que la Torá es una carta de amor de Dios, no un manual de reglas sin corazón. Noaj nos recuerda que Dios desea salvarnos y darnos descanso."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre Noaj (נֹחַ)?",
      "options": [
        "Descanso / Consuelo",
        "Fuerza / Poder",
        "Sabiduría / Entendimiento"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Noaj significa \"Descanso / Consuelo\", y nos recuerda que Dios nos da descanso en Yeshúa.",
      "retryFeedback": "Casi. Recuerda que Noaj está relacionado con descansar y ser consolado. ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es la señal del pacto que Dios dio después del diluvio?",
        "options": [
          "Una estrella",
          "El arco iris",
          "Una paloma"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! El arco iris es la señal del pacto de Dios con Noé y toda la creación.",
        "retryFeedback": "Pista: Es algo hermoso que aparece en el cielo después de la lluvia. ¡Vuelve a intentarlo!"
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Estás aprendiendo a encontrar descanso en Yeshúa, como Noaj en el arca.",
      "¡Jazak Ve'ematz! Eres valiente y sabio como Noaj.",
      "¡Muy bien! El arco iris de Dios brilla sobre ti."
    ],
    "funErrorMessages": [
      "¡Ánimo! Hasta Noaj necesitó 120 años para construir el arca. Sigue intentando.",
      "No te preocupes, las aguas del diluvio no te van a hundir. ¡Vuelve a intentarlo!",
      "Recuerda: en Yeshúa siempre hay un arca de descanso. ¡Inténtalo otra vez!"
    ]
  },
  "parasha-03-lej-leja": {
    "topicId": "parasha-03-lej-leja",
    "realWorldHook": "¿Alguna vez sentiste que Dios te pide dejar algo que amas para seguir un plan que no entiendes? ¡A Abraham le pasó! Dejó su ciudad y se fue a lo desconocido, confiando en la promesa de Dios. ¡Así como cuando te mudas de colegio o empiezas un nuevo año escolar, con valentía y fe!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué Dios le dijo a Abraham 'Vete para ti'? ¿No es egoísta irse así?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: dice 'Lej Lejá · לֶךְ־לְךָ' que significa 'Vete para ti', y apunta a Génesis 12:1–17:27. No es egoísmo, sino que Dios lo llamó a salir de su zona de confort para convertirse en una bendición para todas las familias de la tierra. Además, la Haftará de Isaías 40:27–41:16 y el Brit Hadashá en Romanos 4:1–25 y Hebreos 7:1–19 nos muestran que la fe de Abraham fue contada por justicia, y que el Mesías es Sumo Sacerdote según el orden de Melquisedec.",
      "mateoAha": "¡Aha! Entonces 'Lej Lejá' es un llamado a confiar en Dios y caminar con Él, ¡no aislarse! ¡Como cuando Yeshúa nos llama a seguirle con fe!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%233+%C2%B7+BERESHIT+%28G%C3%89NESIS%29&title=Lej+Lej%C3%A1+%C2%B7+%D7%9C%D6%B6%D7%9A%D6%B0%D6%BE%D7%9C%D6%B0%D7%9A%D6%B8&left=%22Vete+para+ti%22&arrow=%F0%9F%93%9C&right=G%C3%A9nesis+12%3A1%E2%80%9317%3A27&footer=Haftar%C3%A1%3A+Isa%C3%ADas+40%3A27%E2%80%9341%3A16+%C2%B7+Brit+Hadash%C3%A1%3A+Romanos+4%3A1%E2%80%9325%3B+Hebreos+7%3A1%E2%80%9319",
    "visualDiagramCaption": "Parashá #3 Lej Lejá (לֶךְ־לְךָ): \"Vete para ti\" — Génesis 12:1–17:27 · Haftará: Isaías 40:27–41:16 · Brit Hadashá: Romanos 4:1–25; Hebreos 7:1–19.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El llamado de Abraham: Lej Lejá",
        "detail": "Dios le dijo a Abram: 'Vete de tu tierra, de tu parentela y de la casa de tu padre, a la tierra que te mostraré' (Génesis 12:1).\nLa frase hebrea Lej Lejá (לֶךְ־לְךָ) significa literalmente 'Vete para ti'.\nNo es un simple viaje, sino un llamado a la madurez espiritual: dejar lo conocido para abrazar la promesa de Dios.\nDios prometió hacer de Abram una gran nación y bendecir a todas las familias de la tierra por medio de él.\nAbraham obedeció y salió sin saber a dónde iba, confiando solo en la voz de Dios.\nAsí como un joven en Bolivia puede dejar malas amistades o hábitos para seguir el propósito de Dios, ¡con valentía y fe!"
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Melquisedec y el pacto entre las piezas",
        "detail": "Después de la victoria sobre los reyes, Abram se encontró con Melquisedec, rey de Salem y sacerdote del Dios Altísimo (Génesis 14:18-20).\nMelquisedec bendijo a Abram y Abram le dio el diezmo de todo.\nMás tarde, Dios hizo un pacto con Abram mediante un ritual de animales partidos (Génesis 15).\nDios pasó solo entre las piezas como fuego y humo, mostrando que Él mismo garantizaría el pacto.\nAbram creyó a Dios, y le fue contado por justicia (Génesis 15:6).\nEsta justicia por fe es la misma que enseña Romanos 4:1-25, y Melquisedec es figura de Yeshúa, nuestro Sumo Sacerdote según Hebreos 7:1-19."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Cambio de nombre: Abraham y Sara",
        "detail": "Dios cambió el nombre de Abram ('padre exaltado') a Abraham ('padre de multitud') y el de Sarai a Sara ('princesa') (Génesis 17:5,15).\nEl cambio de nombre simboliza una nueva identidad y un nuevo propósito en el pacto con Dios.\nDios estableció la señal del pacto: la circuncisión, como sello de la fe que Abraham ya tenía.\nLa promesa incluía que Sara daría a luz a Isaac, el hijo de la risa, a pesar de su avanzada edad.\nAsí, el pacto no se basaba en esfuerzo humano, sino en la fidelidad de Dios.\nNosotros también recibimos una nueva identidad en Yeshúa: somos hijos de Dios y herederos de la promesa (Romanos 4:16-17)."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: El significado de Lej Lejá",
        "problemLatex": "¿Qué significa la frase hebrea Lej Lejá (לֶךְ־לְךָ) en Génesis 12:1?",
        "stepsLatex": [
          "Lej (לֶךְ) = 've' o 'camina'.",
          "Lejá (לְךָ) = 'para ti' o 'a ti mismo'.",
          "Juntas: 'Vete para ti' o 'camina hacia ti mismo'.",
          "En contexto, Dios llama a Abram a salir de su tierra y seguir Su propósito."
        ],
        "finalAnswerLatex": "Lej Lejá significa 'Vete para ti', un llamado a dejar lo conocido y caminar con Dios."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: Fe y justicia en Abraham",
        "problemLatex": "Según Génesis 15:6 y Romanos 4:3, ¿qué le fue contado a Abraham por su fe?",
        "stepsLatex": [
          "Abraham creyó a Dios cuando le prometió descendencia.",
          "La Escritura dice: 'Y creyó a Jehová, y le fue contado por justicia'.",
          "Romanos 4:3 cita este versículo para enseñar que la justicia viene por la fe, no por las obras.",
          "Así, Abraham es padre de todos los que creen, tanto judíos como gentiles."
        ],
        "finalAnswerLatex": "Le fue contado por justicia: la fe de Abraham fue reconocida como justicia."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Pensar que Lej Lejá es solo una lista de reglas frías: 'deja tu tierra, obedece, y serás bendecido' sin amor ni relación con Dios.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Lej Lejá es un llamado de amor a confiar en Dios y caminar con Él, como Abraham, quien creyó y fue justificado por fe, anticipando al Mesías.",
      "whyItHappens": "A veces reducimos la Torá a un manual de reglas y olvidamos que Dios busca un corazón confiado y una relación viva con Él, como la de Abraham y como la que tenemos en Yeshúa."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa Lej Lejá?",
      "options": [
        "Vete para ti",
        "Quédate en casa",
        "Ora siempre"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Lej Lejá significa 'Vete para ti', un llamado a salir y seguir a Dios.",
      "retryFeedback": "Casi. Recuerda: Lej = ve, Lejá = para ti. ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Quién era Melquisedec?",
        "options": [
          "Un rey enemigo de Abraham",
          "Rey de Salem y sacerdote del Dios Altísimo",
          "Un profeta de Israel"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Melquisedec era rey de Salem y sacerdote del Dios Altísimo, figura de Yeshúa.",
        "retryFeedback": "Revisa Génesis 14:18. Melquisedec bendijo a Abraham."
      },
      {
        "prompt": "⚡ ¿Qué le fue contado a Abraham por su fe?",
        "options": [
          "Riquezas",
          "Justicia",
          "Sabiduría"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! Génesis 15:6 dice que le fue contado por justicia.",
        "retryFeedback": "Lee Romanos 4:3. La fe de Abraham le fue contada por justicia."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! ¡Estás caminando como Abraham, con fe y valentía!",
      "¡Muy bien! ¡Lej Lejá es tu lema: vete para ti y sigue a Dios!",
      "¡Felicidades! ¡Tu fe está siendo contada por justicia!"
    ],
    "funErrorMessages": [
      "¡Ánimo! Hasta Abraham tuvo que aprender a confiar paso a paso.",
      "No te rindas, ¡la fe se fortalece con cada intento!",
      "¡Sigue adelante! Dios te llama a caminar con Él, no a la perfección."
    ]
  },
  "parasha-04-vayera": {
    "topicId": "parasha-04-vayera",
    "realWorldHook": "¿Alguna vez invitaste a alguien a tu casa y resultó ser un mensajero de Dios? ¡A Abraham le pasó algo así! En esta parashá descubrimos que la hospitalidad, la confianza y la provisión de Dios son un regalo enorme, ¡incluso cuando el reto parece imposible!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué Abraham le dijo a su hijo Isaac que Dios proveería el cordero en el monte Moriah? ¡Eso suena a un secreto gigante!",
      "profeExplain": "¡Exacto, Mateo! En Vayerá (וַיֵּרָא), que significa \"Y apareció\", Dios se le apareció a Abraham en Génesis 18:1–22:24. En el monte Moriah, Abraham declaró: \"El Eterno proveerá el cordero\" (Gn 22:8), y esa frase es una sombra profética de Yeshúa HaMashíaj. La Haftará (2 Reyes 4:1–37) y el Brit Hadashá (Lucas 17:28–37; Hebreos 11:17–19) nos muestran que Dios siempre provee y cumple sus promesas.",
      "mateoAha": "¡Aha! Entonces Vayerá no es solo una historia antigua: es una invitación a confiar en que Dios aparece y provee, ¡igual que lo hizo con Abraham e Isaac! ¡Jazak Ve'ematz!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%234+%C2%B7+BERESHIT+%28G%C3%89NESIS%29&title=Vayer%C3%A1+%C2%B7+%D7%95%D6%B7%D7%99%D6%B5%D6%BC%D7%A8%D6%B8%D7%90&left=%22Y+apareci%C3%B3%22&arrow=%F0%9F%93%9C&right=G%C3%A9nesis+18%3A1%E2%80%9322%3A24&footer=Haftar%C3%A1%3A+2+Reyes+4%3A1%E2%80%9337+%C2%B7+Brit+Hadash%C3%A1%3A+Lucas+17%3A28%E2%80%9337%3B+Hebreos+11%3A17%E2%80%9319",
    "visualDiagramCaption": "Parashá #4 Vayerá (וַיֵּרָא): \"Y apareció\" — Génesis 18:1–22:24 · Haftará: 2 Reyes 4:1–37 · Brit Hadashá: Lucas 17:28–37; Hebreos 11:17–19.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "La aparición y la hospitalidad de Abraham",
        "detail": "En Génesis 18:1–15, Dios se le aparece a Abraham en el encinar de Mamre.\nAbraham ve a tres visitantes y corre a recibirlos con agua, pan y un ternero tierno.\nSu hospitalidad es generosa y alegre, sin quejarse ni calcular costos.\nAsí nos enseña que recibir al prójimo con amor es recibir a Dios mismo.\nEn Bolivia, invitar a un amigo a compartir una api o un pan con queso puede ser un acto sagrado.\nLa promesa: Sara tendrá un hijo, Isaac, aunque parezca imposible por su edad.\nDios aparece cuando menos lo esperamos, ¡y siempre cumple!"
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Sodoma, Gomorra y la justicia con misericordia",
        "detail": "En Génesis 18:16–19:29, Abraham intercede por Sodoma y Gomorra.\nPregunta: ¿Destruirás al justo con el impío?\nDios escucha y muestra que es justo y misericordioso.\nLa ciudad es destruida por su maldad, pero Lot y su familia son rescatados.\nAprendemos que la justicia de Dios no es fría: está llena de amor y oportunidad para arrepentirse.\nEn el colegio, cuando vemos injusticias, podemos orar e interceder como Abraham.\nDios siempre da oportunidad antes del juicio."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "El nacimiento de Isaac y la Akedá (el sacrificio en Moriah)",
        "detail": "En Génesis 21:1–7, nace Isaac, el hijo de la promesa, y Sara se ríe de alegría.\nLuego, en Génesis 22:1–24, Dios prueba a Abraham pidiéndole sacrificar a Isaac en el monte Moriah.\nAbraham obedece con fe y confianza, y le dice a Isaac: \"El Eterno proveerá el cordero\" (Gn 22:8).\nEn el último momento, Dios provee un carnero enredado en un zarzal.\nAbraham llama a ese lugar \"El Eterno proveerá\" (YHWH Yireh).\nEsta historia es una sombra profética de Yeshúa HaMashíaj, el Cordero que Dios proveyó para salvarnos.\nLa Haftará (2 Reyes 4:1–37) y Hebreos 11:17–19 nos recuerdan que la fe de Abraham fue contada por justicia.\n¡Dios siempre provee, incluso cuando no entendemos!"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: El nombre de la parashá",
        "problemLatex": "¿Qué significa la palabra hebrea Vayerá (וַיֵּרָא) y en qué libro de la Torá se encuentra?",
        "stepsLatex": [
          "Vayerá (וַיֵּרָא) se traduce como \"Y apareció\".",
          "Esta parashá está en el libro de Génesis (Bereshit), capítulos 18:1–22:24."
        ],
        "finalAnswerLatex": "Vayerá significa \"Y apareció\" y se encuentra en Génesis 18:1–22:24."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: La provisión de Dios en Moriah",
        "problemLatex": "En Génesis 22:8, Abraham le dice a Isaac: \"El Eterno proveerá el cordero\". ¿Qué nos enseña esta frase sobre Yeshúa HaMashíaj y cómo podemos aplicarla cuando enfrentamos un reto económico en Bolivia?",
        "stepsLatex": [
          "Abraham confió en que Dios proveería el sacrificio, y Dios envió un carnero en lugar de Isaac.",
          "Esta provisión es una sombra profética de Yeshúa, el Cordero de Dios que quita el pecado del mundo.",
          "Aplicación: cuando falta dinero para el pasaje del micro o para los útiles del colegio, podemos orar con fe y confiar en que Dios proveerá, quizás a través de personas o oportunidades.",
          "También nos llama a ser generosos como Abraham, compartiendo lo que tenemos (por ejemplo, invitar a un amigo a compartir una merienda con Bs. 10)."
        ],
        "finalAnswerLatex": "La frase \"El Eterno proveerá el cordero\" apunta a Yeshúa HaMashíaj, y nos enseña a confiar en la provisión de Dios y a ser generosos con los demás."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver la parashá como una lista fría de reglas",
      "wrongLatex": "Leer Vayerá solo como una serie de normas y castigos, sin ver el amor de Dios ni la conexión con Yeshúa.",
      "rightTitle": "Forma correcta: descubrir el amor y la provisión de Dios",
      "rightLatex": "Vayerá nos muestra a un Dios que aparece, provee, juzga con misericordia y nos señala a Yeshúa HaMashíaj, el Cordero provisto en Moriah.",
      "whyItHappens": "A veces leemos la Torá con prisa o solo buscando reglas, y olvidamos que cada historia es una carta de amor de Dios para sus hijos."
    },
    "miniCheck": {
      "prompt": "⚡ Pregunta rápida: ¿Qué significa Vayerá y qué personaje principal aparece en esta parashá?",
      "options": [
        "Vayerá significa \"Y apareció\" y el personaje principal es Abraham.",
        "Vayerá significa \"Y habló\" y el personaje principal es Moisés.",
        "Vayerá significa \"Y creó\" y el personaje principal es Noé."
      ],
      "correctIndex": 0,
      "successFeedback": "¡Muy bien! Vayerá significa \"Y apareció\" y la historia se centra en Abraham, Sara, Isaac y la provisión de Dios.",
      "retryFeedback": "Pista: recuerda el título de la parashá y el patriarca que recibe a los visitantes en Mamre."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Segunda pregunta: ¿Qué declaró Abraham en el monte Moriah según Génesis 22:8?",
        "options": [
          "Que él mismo sacrificaría a Isaac.",
          "Que el Eterno proveerá el cordero.",
          "Que no había necesidad de sacrificio."
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! Abraham dijo: \"El Eterno proveerá el cordero\", una sombra profética de Yeshúa HaMashíaj.",
        "retryFeedback": "Pista: piensa en la frase que Abraham le dice a Isaac cuando suben al monte."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! ¡Estás entendiendo la parashá como un verdadero explorador de la Torá!",
      "¡Muy bien! ¡Jazak Ve'ematz, sigue así de fuerte!",
      "¡Genial! ¡Dios provee y tú lo estás descubriendo!"
    ],
    "funErrorMessages": [
      "¡Ánimo! Vuelve a leer el paso con calma, ¡lo vas a lograr!",
      "¡No te rindas! La Torá es un tesoro que se descubre paso a paso.",
      "¡Tranquilo! Respira, ora y vuelve a intentarlo, ¡Dios te da entendimiento!"
    ]
  },
  "parasha-05-jayei-sara": {
    "topicId": "parasha-05-jayei-sara",
    "realWorldHook": "¿Alguna vez has tenido que confiar en alguien para una misión importante, como cuando tus papás te mandan a comprar pan y debes volver con el vuelto exacto? En la Parashá Jayei Sará, un siervo fiel recibe la misión de encontrar esposa para Isaac, ¡y no puede fallar!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué la Parashá se llama 'Vida de Sara' si Sara ya murió al principio?",
      "profeExplain": "¡Excelente pregunta, Mateo! La Parashá #5 se llama Jayei Sará (חַיֵּי שָׂרָה), que significa 'Vida de Sara', y abarca Génesis 23:1–25:18. Aunque Sara muere, su vida de fe sigue inspirando, y la historia continúa con la compra de la cueva de Macpelá y la búsqueda de Rebeca para Isaac. La Haftará (1 Reyes 1:1–31) y el Brit Hadashá (Juan 4:3–14; Efesios 5:25–32) nos muestran cómo Dios guía los matrimonios y prepara a su pueblo.",
      "mateoAha": "¡Aha! Entonces 'Vida de Sara' no es solo un título, ¡es un recordatorio de que la fe de Sara sigue viva y que Dios sigue escribiendo historias de amor y provisión!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%235+%C2%B7+BERESHIT+%28G%C3%89NESIS%29&title=Jayei+Sar%C3%A1+%C2%B7+%D7%97%D6%B7%D7%99%D6%B5%D6%BC%D7%99+%D7%A9%D6%B8%D7%82%D7%A8%D6%B8%D7%94&left=%22Vida+de+Sara%22&arrow=%F0%9F%93%9C&right=G%C3%A9nesis+23%3A1%E2%80%9325%3A18&footer=Haftar%C3%A1%3A+1+Reyes+1%3A1%E2%80%9331+%C2%B7+Brit+Hadash%C3%A1%3A+Juan+4%3A3%E2%80%9314%3B+Efesios+5%3A25%E2%80%9332",
    "visualDiagramCaption": "Parashá #5 Jayei Sará (חַיֵּי שָׂרָה): \"Vida de Sara\" — Génesis 23:1–25:18 · Haftará: 1 Reyes 1:1–31 · Brit Hadashá: Juan 4:3–14; Efesios 5:25–32.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "La muerte de Sara y la compra de la cueva",
        "detail": "Sara vivió 127 años y murió en Hebrón, en la tierra de Canaán.\nAbraham la lloró y buscó un lugar para sepultarla.\nLos hijos de Het le ofrecieron la cueva de Macpelá, pero Abraham insistió en pagar el precio justo: 400 siclos de plata.\nAsí Abraham demostró que la fe también se vive con honestidad y respeto por los demás.\nEn Bolivia, cuando compras algo, pagas lo justo y no te aprovechas del vendedor. ¡Eso también es Torá!"
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "El siervo fiel y la búsqueda de Rebeca",
        "detail": "Abraham llamó a su siervo más antiguo y le hizo jurar que no tomaría esposa para Isaac de entre los cananeos.\nEl siervo viajó a la tierra de Abraham y oró pidiendo una señal: que la joven que le diera agua a él y a sus camellos fuera la elegida.\nRebeca llegó al pozo, ofreció agua generosamente y cumplió la señal.\nEl siervo la llevó con Isaac, y él la amó y fue consolado después de la muerte de su madre.\nEsta historia nos enseña que Dios guía a quienes confían en Él con oración y valentía."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Conexión con Yeshúa y la Novia del Mesías",
        "detail": "El siervo que busca una novia para el hijo amado es un cuadro del Espíritu Santo preparando a la Novia del Mesías.\nYeshúa dijo en Juan 4:14 que el agua que Él da se convierte en fuente de vida eterna.\nRebeca dio agua al siervo y a los camellos, mostrando un corazón dispuesto.\nEfesios 5:25–32 nos recuerda que el Mesías amó a su Iglesia y se entregó por ella.\nAsí como Isaac amó a Rebeca, Yeshúa ama a su pueblo y lo prepara para el encuentro final."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: el precio de la cueva",
        "problemLatex": "Abraham compró la cueva de Macpelá por 400 siclos de plata. Si cada siclo equivalía a 10 Bs., ¿cuánto pagó en total?",
        "stepsLatex": [
          "Multiplicamos 400 siclos por 10 Bs. por siclo: $400 \\times 10 = 4000$ Bs.",
          "El total es 4000 Bs."
        ],
        "finalAnswerLatex": "Abraham pagó 4000 Bs. por la cueva."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: la generosidad de Rebeca",
        "problemLatex": "Rebeca dio de beber a 10 camellos. Si cada camello bebió 20 litros de agua y ella sacó agua en jarras de 10 litros, ¿cuántas jarras tuvo que sacar en total?",
        "stepsLatex": [
          "Agua total para los camellos: $10 \\times 20 = 200$ litros.",
          "Número de jarras: $200 \\div 10 = 20$ jarras.",
          "Rebeca sacó 20 jarras de agua, mostrando un servicio generoso."
        ],
        "finalAnswerLatex": "Rebeca sacó 20 jarras de agua."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver la Torá como una lista fría de reglas",
      "wrongLatex": "Pensar que Jayei Sará solo enseña: 'debes pagar 400 siclos por una cueva' y 'debes dar agua a los camellos', sin ver el amor de Dios.",
      "rightTitle": "Forma correcta: ver el amor de Dios y la guía del Espíritu",
      "rightLatex": "Entender que cada detalle muestra la fidelidad de Dios, la honestidad de Abraham, la oración del siervo y el corazón dispuesto de Rebeca, todo apuntando a Yeshúa y su Novia.",
      "whyItHappens": "A veces leemos la Biblia solo como un manual de reglas y olvidamos que es una historia de amor entre Dios y su pueblo. ¡La Torá está viva y nos habla de Yeshúa!"
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre de la Parashá 'Jayei Sará'?",
      "options": [
        "Vida de Sara",
        "Muerte de Sara",
        "Viaje de Sara"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Jayei Sará (חַיֵּי שָׂרָה) significa 'Vida de Sara', y nos recuerda que su fe sigue inspirando.",
      "retryFeedback": "Casi. Revisa el título hebreo: חַיֵּי שָׂרָה. ¿Qué palabra crees que significa 'vida'?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿A quién envió Abraham para buscar esposa para Isaac?",
        "options": [
          "A su hijo Isaac",
          "A su siervo más antiguo",
          "A su sobrino Lot"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Abraham envió a su siervo de confianza, quien oró y fue guiado por Dios.",
        "retryFeedback": "Pista: no era un familiar cercano, sino alguien que administraba su casa."
      }
    ],
    "funSuccessMessages": [
      "¡Jazak Ve'ematz! ¡Eres un campeón de la Torá!",
      "¡Excelente! Yeshúa te da agua viva y tú la compartes con alegría.",
      "¡Muy bien! Como Rebeca, tienes un corazón dispuesto."
    ],
    "funErrorMessages": [
      "¡Ánimo! Hasta el siervo de Abraham necesitó una señal; vuelve a intentarlo.",
      "No te preocupes, la Torá es un camino de aprendizaje. ¡Sigue adelante!",
      "Recuerda: Dios guía a los que confían. ¡Inténtalo de nuevo!"
    ]
  },
  "parasha-06-toldot": {
    "topicId": "parasha-06-toldot",
    "realWorldHook": "¿Alguna vez cambiaste algo valioso por una gaseosa o un videojuego solo porque tenías hambre o prisa? En Bolivia, en el colegio o con los amigos, a veces nos pasa: lo urgente nos hace olvidar lo importante. Esta parashá nos enseña a valorar lo que de verdad dura.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué la parashá se llama Toldot y qué significa eso de 'generaciones'?",
      "profeExplain": "¡Buena pregunta, Mateo! Toldot (תּוֹלְדֹת) significa 'Generaciones', y esta parashá cuenta la historia de Génesis 25:19–28:9, desde el nacimiento de Jacob y Esaú hasta la bendición de Isaac. También leemos la Haftará de Malaquías 1:1–2:7 y en el Brit Hadashá Romanos 9:6–16 y Hebreos 12:14–17, que nos enseñan a valorar la primogenitura espiritual.",
      "mateoAha": "¡Aha! Entonces Toldot no es solo una lista de nombres, sino la historia de cómo Dios sigue obrando a través de las generaciones, y nosotros podemos elegir lo valioso en lugar de lo inmediato."
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%236+%C2%B7+BERESHIT+%28G%C3%89NESIS%29&title=Toldot+%C2%B7+%D7%AA%D6%BC%D7%95%D6%B9%D7%9C%D6%B0%D7%93%D6%B9%D7%AA&left=%22Generaciones%22&arrow=%F0%9F%93%9C&right=G%C3%A9nesis+25%3A19%E2%80%9328%3A9&footer=Haftar%C3%A1%3A+Malaqu%C3%ADas+1%3A1%E2%80%932%3A7+%C2%B7+Brit+Hadash%C3%A1%3A+Romanos+9%3A6%E2%80%9316%3B+Hebreos+12%3A14%E2%80%9317",
    "visualDiagramCaption": "Parashá #6 Toldot (תּוֹלְדֹת): \"Generaciones\" — Génesis 25:19–28:9 · Haftará: Malaquías 1:1–2:7 · Brit Hadashá: Romanos 9:6–16; Hebreos 12:14–17.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El nombre Toldot: Generaciones",
        "detail": "Toldot (תּוֹלְדֹת) viene de la raíz hebrea ילד (yalad), que significa 'engendrar' o 'dar a luz'.\nAsí que Toldot nos habla de las generaciones que vienen después: hijos, nietos, y el plan de Dios que continúa.\nEn Génesis 25:19 leemos: 'Estas son las generaciones de Isaac, hijo de Abraham'.\nNo es una lista fría: es la historia de una familia real con problemas, decisiones y promesas de Dios.\nDios no solo trabaja en el pasado; también trabaja en tu generación, en tu familia y en tu colegio."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Jacob y Esaú: dos hermanos, dos caminos",
        "detail": "Rebeca tuvo gemelos: Esaú, el mayor, y Jacob, el menor.\nEsaú era cazador, fuerte, amaba el campo; Jacob era tranquilo y vivía en tiendas.\nUn día Esaú volvió hambriento y vendió su primogenitura a Jacob por un plato de lentejas (Génesis 25:29-34).\nLa primogenitura era un privilegio especial: doble porción de herencia y ser el líder espiritual de la familia.\nEsaú cambió algo eterno por algo momentáneo; nosotros también podemos caer en eso cuando preferimos lo fácil ahora y olvidamos lo valioso para siempre."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Los pozos de Isaac y la bendición",
        "detail": "Isaac cavó pozos de agua y los filisteos los taparon; pero Isaac no se rindió, siguió cavando hasta encontrar espacio (Génesis 26).\nAsí como el agua es vida en el desierto, la Palabra de Dios es vida para nosotros; a veces otros la 'tapan' con burlas o distracciones, pero debemos seguir cavando.\nLuego, Isaac bendijo a Jacob con la bendición de Abraham (Génesis 27-28).\nLa bendición no era un truco mágico: era el propósito de Dios que pasa de generación en generación.\nNosotros también recibimos bendición cuando obedecemos y valoramos las promesas de Dios."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: El valor de la primogenitura",
        "problemLatex": "Esaú vendió su primogenitura por un plato de lentejas. Si un plato de lentejas cuesta Bs. 10 y la primogenitura representaba una herencia de Bs. 1000, ¿cuántas veces más valiosa era la primogenitura?",
        "stepsLatex": [
          "Valor de la primogenitura: Bs. 1000",
          "Valor del plato de lentejas: Bs. 10",
          "Dividimos: 1000 ÷ 10 = 100"
        ],
        "finalAnswerLatex": "La primogenitura era 100 veces más valiosa que el plato de lentejas. ¡No cambies lo eterno por lo momentáneo!"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: Decisión en el colegio",
        "problemLatex": "En el recreo, un amigo te ofrece Bs. 50 para que le hagas su tarea de matemáticas. Tú sabes que eso es deshonesto y que tu nota de honestidad vale más. Si aceptas, ganas Bs. 50 pero pierdes la confianza de tu profesor. ¿Qué enseñanza de Toldot aplica aquí?",
        "stepsLatex": [
          "Esaú cambió su primogenitura por un plato de lentejas: cambió lo valioso por lo inmediato.",
          "Aquí cambiarías tu honestidad y confianza por Bs. 50.",
          "La enseñanza de Toldot es valorar lo espiritual y duradero por encima de lo material y pasajero."
        ],
        "finalAnswerLatex": "No aceptes: elige la honestidad y la confianza, que valen más que Bs. 50. ¡Jazak Ve'ematz!"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Creer que Toldot es solo una lista de reglas frías",
      "wrongLatex": "Pensar: 'Toldot es solo una lista de nombres y reglas sin amor'.",
      "rightTitle": "Forma correcta: Toldot es la historia del amor de Dios que pasa de generación en generación",
      "rightLatex": "Entender: 'Toldot muestra cómo Dios guía a las familias y nos llama a valorar Su bendición con amor y fe en Yeshúa'.",
      "whyItHappens": "Porque a veces leemos la Torá como un reglamento y olvidamos que es la carta de amor de Dios para Sus hijos."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa la palabra hebrea Toldot?",
      "options": [
        "Generaciones",
        "Pozos",
        "Bendiciones"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Toldot significa 'Generaciones', y nos recuerda que Dios trabaja a través de las familias.",
      "retryFeedback": "Casi: Toldot viene de la raíz que significa 'engendrar' o 'generaciones'. ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué vendió Esaú a Jacob por un plato de lentejas?",
        "options": [
          "Su primogenitura",
          "Su manto",
          "Su ganado"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Esaú despreció su primogenitura, y Hebreos 12:16 nos advierte de no hacer lo mismo.",
        "retryFeedback": "Pista: era un privilegio especial de hijo mayor. ¡Vuelve a intentar!"
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Estás valorando la primogenitura espiritual como un verdadero hijo de Abraham.",
      "¡Genial! Tu corazón está atento a las generaciones y a las promesas de Dios.",
      "¡Muy bien! Sigues cavando pozos de bendición como Isaac."
    ],
    "funErrorMessages": [
      "¡Ánimo! Hasta Esaú tuvo otra oportunidad; tú también puedes seguir aprendiendo.",
      "No te desanimes: cada error es una oportunidad para cavar más profundo y encontrar agua viva.",
      "¡Tranquilo! Recuerda: lo importante no es caer, sino levantarse y seguir a Yeshúa."
    ]
  },
  "parasha-07-vayetzei": {
    "topicId": "parasha-07-vayetzei",
    "realWorldHook": "¿Alguna vez saliste de tu casa con miedo y sin saber qué te esperaba? Jacob salió de noche, con una piedra por almohada, ¡y descubrió que el cielo estaba más cerca de lo que pensaba! En esta parashá veremos que Dios nunca nos deja solos, ni siquiera cuando estamos lejos de casa.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué Jacob vio una escalera con ángeles subiendo y bajando? ¿Eso significa que Dios está conectado con nosotros aunque estemos lejos?",
      "profeExplain": "¡Exacto, Mateo! En la parashá Vayetzei, que significa \"Y salió\" y abarca Génesis 28:10–32:2, Jacob sueña con una escalera entre el cielo y la tierra. Esa escalera es Yeshúa, como leemos en Juan 1:43–51, donde Él dice que veremos ángeles subir y bajar sobre el Hijo del Hombre. La Haftará de Oseas 12:13–14:10 también recuerda cómo Dios cuidó a Jacob en su destierro.",
      "mateoAha": "¡Aha! Entonces la escalera de Jacob es como un puente entre Dios y nosotros, y Yeshúa es ese puente. ¡Dios siempre está cerca, aunque salgamos de casa!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%237+%C2%B7+BERESHIT+%28G%C3%89NESIS%29&title=Vayetzei+%C2%B7+%D7%95%D6%B7%D7%99%D6%B5%D6%BC%D7%A6%D6%B5%D7%90&left=%22Y+sali%C3%B3%22&arrow=%F0%9F%93%9C&right=G%C3%A9nesis+28%3A10%E2%80%9332%3A2&footer=Haftar%C3%A1%3A+Oseas+12%3A13%E2%80%9314%3A10+%C2%B7+Brit+Hadash%C3%A1%3A+Juan+1%3A43%E2%80%9351",
    "visualDiagramCaption": "Parashá #7 Vayetzei (וַיֵּצֵא): \"Y salió\" — Génesis 28:10–32:2 · Haftará: Oseas 12:13–14:10 · Brit Hadashá: Juan 1:43–51.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El sueño de Jacob en Betel",
        "detail": "Jacob salió de Beerseba hacia Harán, huyendo de su hermano Esaú.\nAl caer la noche, tomó una piedra como almohada y se durmió.\nSoñó con una escalera que tocaba el cielo, y ángeles subían y bajaban por ella.\nArriba estaba Adonai, quien le prometió: \"Yo estoy contigo y te guardaré dondequiera que vayas\" (Génesis 28:15).\nJacob despertó y dijo: \"¡Cuán terrible es este lugar! ¡Esta es la casa de Dios y la puerta del cielo!\" (Génesis 28:17).\nAllí levantó una piedra como memorial y la ungió con aceite, llamando al lugar Betel, que significa \"Casa de Dios\"."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Jacob trabaja para Labán: Lea y Raquel",
        "detail": "Jacob llegó a Harán y conoció a Raquel, la hija de Labán, junto al pozo.\nSe enamoró de ella y aceptó trabajar siete años por ella.\nPero Labán lo engañó y le dio a Lea, la hermana mayor, en lugar de Raquel.\nJacob trabajó otros siete años por Raquel, y las amó a ambas, pero amaba más a Raquel.\nDios vio que Lea no era amada y le abrió la matriz, y ella dio a luz a Rubén, Simeón, Leví y Judá.\nRaquel era estéril, pero luego dio a luz a José y Benjamín (aunque Benjamín nace después de salir de Harán).\nTambién las siervas Bilha y Zilpa tuvieron hijos: Dan, Neftalí, Gad y Aser.\nAsí nacieron los doce hijos de Israel, que llegarían a ser las doce tribus."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "La salida de Jacob de Harán",
        "detail": "Después de muchos años, Jacob decidió volver a la tierra de Canaán.\nLabán no quería que se fuera, pero Dios le dijo a Jacob: \"Vuelve a la tierra de tus padres\" (Génesis 31:3).\nJacob reunió a su familia y sus rebaños y salió secretamente, porque Labán podía enojarse.\nRaquel robó los ídolos de su padre Labán, y cuando Labán los persiguió, Dios lo advirtió en sueños que no hiciera daño a Jacob.\nFinalmente, Jacob y Labán hicieron un pacto y se despidieron en Mizpa.\nJacob siguió su camino y los ángeles de Dios salieron a su encuentro (Génesis 32:1-2).\nAsí, Vayetzei nos muestra que Dios guarda a los suyos en cada salida y en cada regreso."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: La promesa de Betel",
        "problemLatex": "En Génesis 28:15, Dios le promete a Jacob: \"Yo estoy contigo y te guardaré dondequiera que vayas\". Si Jacob viajó desde Beerseba hasta Harán, ¿qué significa esta promesa para nosotros hoy?",
        "stepsLatex": [
          "Dios no limita su presencia a un lugar físico; Él acompaña a sus hijos en todo camino.",
          "La promesa incluye protección y compañía, como un padre que cuida a su hijo.",
          "Yeshúa, la escalera entre cielo y tierra, cumple esa promesa: Él está con nosotros siempre (Mateo 28:20)."
        ],
        "finalAnswerLatex": "La promesa significa que Dios está con nosotros en cada salida y en cada lugar, y Yeshúa es la prueba viviente de esa cercanía."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: El amor de Dios en Vayetzei",
        "problemLatex": "Un amigo te dice: \"La parashá Vayetzei es solo una lista de reglas frías sobre Jacob y sus esposas\". ¿Cómo le explicarías que esta parashá muestra el amor de Dios y apunta a Yeshúa?",
        "stepsLatex": [
          "Vayetzei significa \"Y salió\", y narra cómo Dios acompañó a Jacob en su salida, mostrando su fidelidad y amor.",
          "La escalera de Jacob es una imagen de Yeshúa, quien conecta el cielo con la tierra (Juan 1:51).",
          "La Haftará de Oseas 12:13–14:10 recuerda que Dios cuidó a Jacob y llama a su pueblo a volver a Él con amor.",
          "Así, la parashá no es una lista fría, sino una historia de amor y redención que nos invita a confiar en Dios y en Yeshúa."
        ],
        "finalAnswerLatex": "Le explicaría que Vayetzei revela el amor de Dios al guardar a Jacob, y que Yeshúa es la escalera que nos une al cielo, cumpliendo la promesa de Betel."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Ver la parashá como reglas frías",
      "wrongLatex": "Pensar que Vayetzei es solo una lista de nombres y normas sin conexión con el amor de Dios ni con Yeshúa.",
      "rightTitle": "Forma correcta: Ver el amor de Dios y a Yeshúa en cada detalle",
      "rightLatex": "Reconocer que la escalera de Jacob es Yeshúa (Juan 1:51), y que Dios promete estar con nosotros siempre, como estuvo con Jacob.",
      "whyItHappens": "A veces leemos la Torá como un libro de historia o de reglas, y olvidamos que cada historia muestra el corazón amoroso de Dios y nos guía a Yeshúa."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre Vayetzei?",
      "options": [
        "Y salió",
        "Y entró",
        "Y durmió"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! Vayetzei (וַיֵּצֵא) significa \"Y salió\", recordando la salida de Jacob de Beerseba.",
      "retryFeedback": "Casi. Vayetzei viene de la raíz hebrea que significa \"salir\". ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Quién es la escalera que conecta el cielo y la tierra según Juan 1:51?",
        "options": [
          "Jacob",
          "Yeshúa HaMashíaj",
          "Moisés"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Yeshúa se identifica como la escalera de Jacob, el puente entre Dios y nosotros.",
        "retryFeedback": "Pista: Yeshúa dijo que verían ángeles subir y bajar sobre el Hijo del Hombre. ¡Inténtalo otra vez!"
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! ¡Estás aprendiendo como un verdadero jasid de Yeshúa!",
      "¡Muy bien! La Torá cobra vida cuando la conectamos con el Mashíaj.",
      "¡Felicidades! Sigue así, ¡Jazak Ve'ematz!"
    ],
    "funErrorMessages": [
      "¡No te desanimes! Hasta Jacob tuvo que aprender paso a paso.",
      "¡Ánimo! Equivocarse es parte de crecer; vuelve a intentarlo.",
      "¡Tranquilo! Dios está contigo en cada intento, como estuvo con Jacob."
    ]
  },
  "parasha-08-vayishlaj": {
    "topicId": "parasha-08-vayishlaj",
    "realWorldHook": "¿Alguna vez enviaste un mensaje a alguien con quien te habías peleado y esperaste su respuesta con el corazón acelerado? Jacob hizo algo parecido: envió mensajeros a su hermano Esaú después de muchos años, ¡y esa noche luchó con Dios y cambió su nombre!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué Jacob envió mensajeros a Esaú si tenía miedo? ¿No era mejor huir?",
      "profeExplain": "¡Excelente pregunta, Mateo! La parashá se llama Vayishlaj (וַיִּשְׁלַח), que significa \"Y envió\", y abarca Génesis 32:3–36:43. Jacob envió mensajeros para anunciar su llegada a Esaú, pero también se preparó para lo peor; esa noche luchó con un ángel y recibió el nombre Israel. La Haftará es Abdías 1:1–21 y en el Brit Hadashá leemos Mateo 26:36–46 y Hebreos 11:20–21, donde Yeshúa nos enseña a orar con perseverancia en momentos de angustia.",
      "mateoAha": "¡Aha! Entonces Vayishlaj no es solo \"envió mensajeros\", sino que Jacob envió su miedo a Dios, luchó con Él y salió transformado como Israel. ¡Y nosotros también podemos orar sin rendirnos!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%238+%C2%B7+BERESHIT+%28G%C3%89NESIS%29&title=Vayishlaj+%C2%B7+%D7%95%D6%B7%D7%99%D6%B4%D6%BC%D7%A9%D6%B0%D7%81%D7%9C%D6%B7%D7%97&left=%22Y+envi%C3%B3%22&arrow=%F0%9F%93%9C&right=G%C3%A9nesis+32%3A3%E2%80%9336%3A43&footer=Haftar%C3%A1%3A+Abd%C3%ADas+1%3A1%E2%80%9321+%C2%B7+Brit+Hadash%C3%A1%3A+Mateo+26%3A36%E2%80%9346%3B+Hebreos+11%3A20%E2%80%9321",
    "visualDiagramCaption": "Parashá #8 Vayishlaj (וַיִּשְׁלַח): \"Y envió\" — Génesis 32:3–36:43 · Haftará: Abdías 1:1–21 · Brit Hadashá: Mateo 26:36–46; Hebreos 11:20–21.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El nombre Vayishlaj y el envío de mensajeros",
        "detail": "La palabra hebrea וַיִּשְׁלַח (Vayishlaj) significa \"Y envió\".\nJacob estaba en Mahanaim y decidió enviar mensajeros delante de él a su hermano Esaú, que vivía en la tierra de Seir, en Edom.\nLes dio instrucciones muy claras: debían decir a Esaú que Jacob había estado con Labán y ahora regresaba con familia y bienes.\nJacob quería encontrar gracia ante los ojos de su hermano, porque recordaba el enojo de Esaú por la bendición.\nAsí, el primer paso de la parashá es aprender a dar el primer paso para reconciliarnos, aunque tengamos miedo."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "La noche de lucha en Peniel",
        "detail": "Esa noche, Jacob llevó a su familia al otro lado del arroyo Jaboc y se quedó solo.\nUn hombre luchó con él hasta que rayaba el alba; Jacob no se rindió y dijo: \"No te dejaré, si no me bendices\".\nEl ángel le preguntó su nombre y le dijo: \"No se llamará más tu nombre Jacob, sino Israel, porque has luchado con Dios y con los hombres y has prevalecido\".\nJacob llamó a ese lugar Peniel, que significa \"rostro de Dios\", porque vio a Dios cara a cara y su vida fue preservada.\nEsta lucha nos enseña que la oración perseverante nos transforma y nos da un nuevo nombre: hijos e hijas de Israel."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Reconciliación con Esaú y el regreso a Betel",
        "detail": "Jacob se inclinó siete veces ante Esaú, y Esaú corrió a su encuentro, lo abrazó, se echó sobre su cuello y lo besó; ambos lloraron.\nEsaú quiso acompañarlo, pero Jacob prefirió ir más despacio para no cansar a los niños y al ganado.\nDespués, Dios le dijo a Jacob: \"Levántate, sube a Betel y habita allí\"; Jacob edificó un altar y llamó a ese lugar El-Betel, porque allí se le había aparecido Dios.\nTambién recordamos la muerte de Raquel al dar a luz a Benjamín y la lista de los descendientes de Esaú en Edom.\nLa parashá termina con la genealogía de Esaú, mostrando que Dios cumple sus promesas a pesar de nuestras fallas."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: el nombre y el envío",
        "problemLatex": "¿Qué significa la palabra hebrea וַיִּשְׁלַח (Vayishlaj) y a quién envió Jacob como mensajeros?",
        "stepsLatex": [
          "La palabra וַיִּשְׁלַח se traduce como \"Y envió\".",
          "Jacob envió mensajeros delante de él a su hermano Esaú, en la tierra de Seir.",
          "Les mandó decir que Jacob venía en paz y buscaba gracia ante sus ojos."
        ],
        "finalAnswerLatex": "Vayishlaj significa \"Y envió\"; Jacob envió mensajeros a Esaú para anunciar su regreso y buscar reconciliación."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: la transformación de Jacob",
        "problemLatex": "Explica brevemente por qué Jacob recibió el nombre \"Israel\" y qué nos enseña esto sobre la oración perseverante.",
        "stepsLatex": [
          "Jacob luchó con un ángel toda la noche y no se rindió hasta recibir la bendición.",
          "El ángel le dijo: \"No se llamará más tu nombre Jacob, sino Israel, porque has luchado con Dios y con los hombres y has prevalecido\".",
          "Esto nos enseña que la oración perseverante, aunque cansada y con miedo, nos transforma y nos acerca a Dios.",
          "Como Yeshúa en Getsemaní (Mateo 26:36–46), podemos orar con insistencia y rendirnos a la voluntad del Padre."
        ],
        "finalAnswerLatex": "Jacob recibió el nombre Israel porque prevaleció luchando con Dios; la oración perseverante nos transforma y nos da un nuevo nombre en Yeshúa."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver la parashá como una lista fría de reglas",
      "wrongLatex": "\\text{Vayishlaj = solo un conjunto de normas y genealogías sin amor ni relación con Dios.}",
      "rightTitle": "Forma correcta: una historia de amor, lucha y reconciliación",
      "rightLatex": "\\text{Vayishlaj = Dios se encuentra con Jacob, lo transforma y le enseña a reconciliarse con su hermano.}",
      "whyItHappens": "A veces leemos la Torá como un reglamento, pero cada parashá es una carta de amor de Dios que nos invita a confiar en Él y a vivir en reconciliación."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre de la parashá Vayishlaj?",
      "options": [
        "Y envió",
        "Y luchó",
        "Y bendijo"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Muy bien! Vayishlaj (וַיִּשְׁלַח) significa \"Y envió\", porque Jacob envió mensajeros a Esaú.",
      "retryFeedback": "Pista: la palabra viene de la raíz que significa \"enviar\". ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué nuevo nombre recibió Jacob después de luchar con el ángel?",
        "options": [
          "Edom",
          "Israel",
          "Betel"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! Jacob recibió el nombre Israel, porque prevaleció luchando con Dios y con los hombres.",
        "retryFeedback": "Pista: el nombre significa \"el que prevalece con Dios\". ¡Vuelve a intentarlo!"
      },
      {
        "prompt": "⚡ ¿Cómo se reconcilió Jacob con Esaú?",
        "options": [
          "Huyendo a Egipto",
          "Enviando regalos y postrándose siete veces",
          "Ignorándolo por completo"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Excelente! Jacob envió regalos y se inclinó siete veces; Esaú corrió a abrazarlo y lloraron juntos.",
        "retryFeedback": "Pista: Jacob mostró humildad y buscó la paz con su hermano. ¡Inténtalo otra vez!"
      }
    ],
    "funSuccessMessages": [
      "¡Jazak Ve'ematz! ¡Eres valiente como Jacob en Peniel!",
      "¡Muy bien! Tu corazón está siendo transformado por el Ruaj HaKodesh.",
      "¡Excelente! Yeshúa te da fuerzas para seguir luchando en oración."
    ],
    "funErrorMessages": [
      "¡Ánimo! Hasta Jacob tuvo que luchar toda la noche; sigue intentando.",
      "No te rindas, ¡la bendición viene después de la perseverancia!",
      "Recuerda: el que persevera en oración recibe un nuevo nombre. ¡Vuelve a intentarlo!"
    ]
  },
  "parasha-09-vayeshev": {
    "topicId": "parasha-09-vayeshev",
    "realWorldHook": "¿Alguna vez soñaste algo increíble y tus amigos se rieron de ti? A José le pasó algo parecido, pero su historia nos enseña que Dios cumple sus sueños aunque al principio no lo entendamos. ¡Acompáñanos a descubrir cómo la fidelidad y el perdón brillan en medio de la envidia!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué la parashá se llama Vayeshev y qué significa eso de 'Y habitó'?",
      "profeExplain": "¡Excelente pregunta, Mateo! Vayeshev (וַיֵּשֶׁב) significa 'Y habitó', y es el nombre de esta parashá que abarca Génesis 37:1–40:23. En ella vemos cómo Jacob habitó en la tierra de Canaán y cómo José, su hijo amado, fue vendido por sus hermanos por veinte piezas de plata. La Haftará de Amós 2:6–3:8 y el Brit Hadashá en Hechos 7:9–16 y Mateo 1:1–6 nos muestran que Dios sigue obrando a través de la historia de José, un tipo del Mesías sufriente.",
      "mateoAha": "¡Aha! Entonces 'Vayeshev' nos recuerda que aunque José fue vendido y sufrió, Dios habitó con él y lo levantó, igual que Yeshúa fue vendido por plata pero resucitó por nosotros."
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%239+%C2%B7+BERESHIT+%28G%C3%89NESIS%29&title=Vayeshev+%C2%B7+%D7%95%D6%B7%D7%99%D6%B5%D6%BC%D7%A9%D6%B6%D7%81%D7%91&left=%22Y+habit%C3%B3%22&arrow=%F0%9F%93%9C&right=G%C3%A9nesis+37%3A1%E2%80%9340%3A23&footer=Haftar%C3%A1%3A+Am%C3%B3s+2%3A6%E2%80%933%3A8+%C2%B7+Brit+Hadash%C3%A1%3A+Hechos+7%3A9%E2%80%9316%3B+Mateo+1%3A1%E2%80%936",
    "visualDiagramCaption": "Parashá #9 Vayeshev (וַיֵּשֶׁב): \"Y habitó\" — Génesis 37:1–40:23 · Haftará: Amós 2:6–3:8 · Brit Hadashá: Hechos 7:9–16; Mateo 1:1–6.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El sueño de José y la envidia de sus hermanos",
        "detail": "José tenía 17 años y pastoreaba el rebaño con sus hermanos.\nSu padre Jacob lo amaba más y le regaló una túnica de colores.\nJosé soñó que las gavillas de sus hermanos se inclinaban ante la suya, y también que el sol, la luna y once estrellas se inclinaban ante él.\nSus hermanos lo envidiaron y lo odiaron, pero Jacob guardó estas palabras en su corazón.\nAsí como José fue amado y envidiado, Yeshúa también fue amado por el Padre y envidiado por los líderes religiosos."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Vendido por plata: el precio de la traición",
        "detail": "Un día Jacob envió a José a ver a sus hermanos en Siquem.\nCuando lo vieron de lejos, planearon matarlo, pero Rubén lo libró de la muerte.\nJudá sugirió venderlo a los ismaelitas por veinte piezas de plata.\nAsí, José fue llevado a Egipto como esclavo.\nEsta venta por plata nos recuerda cómo Yeshúa fue vendido por treinta piezas de plata, cumpliendo el plan de Dios para salvarnos."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Integridad en casa de Potifar y fidelidad en la cárcel",
        "detail": "En Egipto, José fue comprado por Potifar, oficial de Faraón.\nDios estaba con José y todo lo que hacía prosperaba.\nLa esposa de Potifar lo tentó, pero José dijo: '¿Cómo haré este gran mal y pecaré contra Dios?'\nHuyó de la tentación y fue encarcelado injustamente.\nPero Dios siguió con él y le dio gracia ante el jefe de la cárcel.\nJosé nos enseña a ser íntegros y a confiar en Dios aun en las pruebas, como Yeshúa confió en el Padre."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: El precio de José",
        "problemLatex": "Si José fue vendido por 20 piezas de plata y cada pieza equivalía a 10 Bs., ¿cuántos Bs. recibieron sus hermanos?",
        "stepsLatex": [
          "Multiplicamos el número de piezas por el valor de cada una: $20 \\times 10 = 200$.",
          "El resultado es 200 Bs."
        ],
        "finalAnswerLatex": "Recibieron 200 Bs."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: La túnica de colores",
        "problemLatex": "Jacob le regaló a José una túnica de colores. Si la tela costó 50 Bs. y la confección 30 Bs., ¿cuánto gastó en total? Si tenía 100 Bs., ¿cuánto le sobró?",
        "stepsLatex": [
          "Sumamos el costo de la tela y la confección: $50 + 30 = 80$ Bs.",
          "Restamos del total disponible: $100 - 80 = 20$ Bs.",
          "Le sobraron 20 Bs."
        ],
        "finalAnswerLatex": "Gastó 80 Bs. y le sobraron 20 Bs."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver la parashá como una lista fría de reglas",
      "wrongLatex": "Pensar que Vayeshev solo trata de 'no envidiar' y 'ser bueno', sin mencionar el amor de Dios ni a Yeshúa.",
      "rightTitle": "Forma correcta: ver el amor de Dios y a Yeshúa en la historia",
      "rightLatex": "Entender que Dios estuvo con José, lo levantó y que José es un tipo de Yeshúa, quien fue vendido por plata pero resucitó para salvarnos.",
      "whyItHappens": "A veces leemos la Torá como un manual de reglas, pero en realidad es la historia del amor de Dios y su plan de redención que culmina en Yeshúa."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre 'Vayeshev'?",
      "options": [
        "Y habitó",
        "Y soñó",
        "Y vendió"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! Vayeshev (וַיֵּשֶׁב) significa 'Y habitó', y nos recuerda que Dios habita con su pueblo.",
      "retryFeedback": "Casi. Vayeshev viene de la raíz que significa 'habitar'. ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Por cuántas piezas de plata fue vendido José?",
        "options": [
          "30 piezas",
          "20 piezas",
          "10 piezas"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! José fue vendido por 20 piezas de plata, un anticipo de la traición a Yeshúa.",
        "retryFeedback": "Recuerda: fueron 20 piezas de plata. ¡Vuelve a intentarlo!"
      },
      {
        "prompt": "⚡ ¿Qué hizo José cuando la esposa de Potifar lo tentó?",
        "options": [
          "Aceptó la tentación",
          "Huyó y dijo que no pecaría contra Dios",
          "Se quedó callado"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Excelente! José huyó de la tentación y prefirió ser fiel a Dios.",
        "retryFeedback": "José no cedió; huyó y dijo: '¿Cómo pecaré contra Dios?'. ¡Inténtalo otra vez!"
      }
    ],
    "funSuccessMessages": [
      "¡Eres un campeón de la Torá! ¡Jazak Ve'ematz!",
      "¡Wow! Entendiste la parashá como un experto. ¡Sigue así!",
      "¡Muy bien! Yeshúa se alegra de tu corazón dispuesto."
    ],
    "funErrorMessages": [
      "¡No te desanimes! La Torá es un tesoro que se descubre paso a paso.",
      "¡Ánimo! Vuelve a intentarlo, ¡tú puedes!",
      "Recuerda: Dios está contigo como estuvo con José. ¡Inténtalo de nuevo!"
    ]
  },
  "parasha-10-miketz": {
    "topicId": "parasha-10-miketz",
    "realWorldHook": "¿Alguna vez esperaste tanto algo que pensaste que nunca llegaría? En Bolivia, cuando esperamos el recreo, las vacaciones o que nos devuelvan la mesada en Bs., el tiempo se hace largo. Pero la Parashá Miketz nos enseña que \"al cabo de\" dos años, Dios cumplió el sueño de José y todo cambió. ¡Vamos a descubrir cómo la paciencia y la fidelidad de Dios brillan en medio de la espera!",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué la parashá se llama Miketz y qué significa \"Al cabo de\"? ¿Acaso Dios se olvidó de José durante todo ese tiempo?",
      "profeExplain": "¡Excelente pregunta, Mateo! Miketz (מִקֵּץ) significa \"Al cabo de\", y aparece en Génesis 41:1 cuando dice que \"al cabo de dos años\" Faraón tuvo un sueño. En ese momento, José seguía en la prisión, pero Dios estaba obrando en silencio. La parashá abarca Génesis 41:1–44:17, y la Haftará es 1 Reyes 3:15–4:1, donde Salomón recibe sabiduría para gobernar. En el Brit Hadashá, Lucas 24:13–35 nos muestra a Yeshúa revelándose a los discípulos en el camino a Emaús, dándoles entendimiento de las Escrituras. Así como José fue exaltado para dar pan a las naciones, Yeshúa es nuestro Pan de Vida.",
      "mateoAha": "¡Aha! Entonces \"al cabo de\" no significa que Dios se olvidó, sino que Él estaba preparando el momento perfecto para cumplir Su plan. ¡Como José, podemos confiar en que Dios no llega tarde!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2310+%C2%B7+BERESHIT+%28G%C3%89NESIS%29&title=Miketz+%C2%B7+%D7%9E%D6%B4%D7%A7%D6%B5%D6%BC%D7%A5&left=%22Al+cabo+de%22&arrow=%F0%9F%93%9C&right=G%C3%A9nesis+41%3A1%E2%80%9344%3A17&footer=Haftar%C3%A1%3A+1+Reyes+3%3A15%E2%80%934%3A1+%C2%B7+Brit+Hadash%C3%A1%3A+Lucas+24%3A13%E2%80%9335",
    "visualDiagramCaption": "Parashá #10 Miketz (מִקֵּץ): \"Al cabo de\" — Génesis 41:1–44:17 · Haftará: 1 Reyes 3:15–4:1 · Brit Hadashá: Lucas 24:13–35.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Los sueños de Faraón y la interpretación de José",
        "detail": "Faraón tuvo dos sueños: siete vacas gordas devoradas por siete vacas flacas, y siete espigas llenas devoradas por siete espigas secas.\nNadie en Egipto podía interpretarlos, hasta que el copero se acordó de José.\nJosé le dijo a Faraón: \"Los sueños de Faraón son uno solo; Dios ha declarado lo que va a hacer\".\nHabrá siete años de abundancia y luego siete años de hambre; por eso José aconsejó guardar comida en los años buenos.\nFaraón quedó impresionado y exclamó: \"¿Hallaremos a otro hombre como este, en quien esté el espíritu de Dios?\""
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "La exaltación de José y el plan de salvación",
        "detail": "Faraón puso a José como virrey de Egipto, le dio su anillo, lo vistió de lino fino y lo hizo andar en su segundo carro.\nJosé tenía treinta años cuando comenzó a servir a Faraón.\nDurante los siete años de abundancia, José almacenó grano como la arena del mar, y cuando llegó el hambre, Egipto tenía pan para todos.\nAsí, José pasó de la prisión al trono para dar pan de vida a las naciones.\nEsto nos recuerda a Yeshúa, quien fue humillado y luego exaltado para darnos el Pan de Vida."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "La prueba a sus hermanos y el arrepentimiento",
        "detail": "Cuando el hambre llegó a Canaán, Jacob envió a sus hijos a Egipto a comprar grano, pero no envió a Benjamín.\nJosé reconoció a sus hermanos, pero ellos no lo reconocieron a él.\nJosé les habló con dureza y los acusó de ser espías; los puso en prisión por tres días.\nLuego les dijo que trajeran a su hermano menor para probar sus palabras.\nJosé quería ver si habían cambiado, y les hizo pasar por una prueba para que reflexionaran sobre su pasado."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: La espera de José",
        "problemLatex": "José estuvo en prisión durante dos años más después de interpretar los sueños del copero y del panadero. ¿Cuántos años en total estuvo José en Egipto antes de ser exaltado? (Génesis 37:2; 41:46)",
        "stepsLatex": [
          "José fue vendido a Egipto a los 17 años (Génesis 37:2).",
          "Fue exaltado a los 30 años (Génesis 41:46).",
          "Calculamos: 30 - 17 = 13 años de espera y preparación."
        ],
        "finalAnswerLatex": "José estuvo 13 años en Egipto antes de ser virrey."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: El plan de José en Bolivia",
        "problemLatex": "Imagina que en Bolivia hay un año de buena cosecha y José te pide guardar el 20% de la producción de papa para los años de escasez. Si en un año bueno se producen 500 arrobas de papa, ¿cuántas arrobas se guardarán? ¿Y cuántas quedarán para vender?",
        "stepsLatex": [
          "El 20% de 500 arrobas es: 500 × 0.20 = 100 arrobas.",
          "Se guardan 100 arrobas para la reserva.",
          "Para vender quedan: 500 - 100 = 400 arrobas."
        ],
        "finalAnswerLatex": "Se guardan 100 arrobas y quedan 400 arrobas para vender."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Olvidar el amor de Dios",
      "wrongLatex": "Pensar que Miketz solo es una lista de reglas sobre guardar comida y ser buen administrador, sin ver a Yeshúa.",
      "rightTitle": "Forma correcta: Ver a Yeshúa en toda la historia",
      "rightLatex": "Entender que José es un tipo de Yeshúa: exaltado para dar pan de vida a las naciones, y que Dios cumple Sus promesas al cabo de Su tiempo perfecto.",
      "whyItHappens": "A veces nos enfocamos solo en las reglas o en los números y olvidamos que la Torá nos habla del amor de Dios y de Yeshúa HaMashíaj. ¡Miketz es una historia de redención!"
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre de la Parashá Miketz?",
      "options": [
        "Al cabo de",
        "En el principio",
        "Y vivió"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Muy bien! Miketz (מִקֵּץ) significa \"Al cabo de\", como en Génesis 41:1.",
      "retryFeedback": "Casi. Recuerda que Miketz aparece en Génesis 41:1 y se traduce como \"Al cabo de\"."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿A quién se le apareció Yeshúa en el camino a Emaús según Lucas 24:13–35?",
        "options": [
          "A dos discípulos",
          "A los fariseos",
          "A Herodes"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Correcto! Yeshúa se apareció a dos discípulos en el camino a Emaús y les explicó las Escrituras.",
        "retryFeedback": "Vuelve a leer Lucas 24:13–35. Fueron dos discípulos los que iban camino a Emaús."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! ¡Estás entendiendo la Parashá Miketz como un experto!",
      "¡Muy bien! ¡Sigue así, Jazak Ve'ematz!",
      "¡Genial! ¡La sabiduría de José está contigo!"
    ],
    "funErrorMessages": [
      "¡No te desanimes! Vuelve a intentarlo, ¡tú puedes!",
      "¡Ánimo! Revisa la historia de José y lo entenderás mejor.",
      "¡Tranquilo! La Torá es como un tesoro, sigue cavando."
    ]
  },
  "parasha-11-vayigash": {
    "topicId": "parasha-11-vayigash",
    "realWorldHook": "¿Alguna vez te has acercado a alguien con miedo de que te rechace, pero al final todo sale mejor de lo que pensabas? En Bolivia, cuando un amigo te debe Bs. 50 y no sabes cómo pedirle, a veces el simple hecho de acercarte y hablar con cariño lo cambia todo. ¡Así le pasó a Judá con José!",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué Judá se acercó a José con tanto valor? ¿No le daba miedo que lo rechazara?",
      "profeExplain": "¡Excelente pregunta, Mateo! La parashá se llama Vayigash, que significa 'Y se acercó', y viene de Génesis 44:18–47:27. Judá se acercó a José para interceder por su hermano Benjamín, mostrando un amor valiente que refleja el corazón de Yeshúa. En la Haftará, Ezequiel 37:15–28, vemos cómo Dios une las dos casas, Judá y José, y en el Brit Hadashá, Hechos 7:13–15 y Efesios 2:11–22, se nos muestra que en Yeshúa todos somos reunidos como una sola familia.",
      "mateoAha": "¡Aha! Entonces acercarse con amor y valentía es lo que Dios quiere, ¡y Yeshúa nos enseña a hacerlo!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2311+%C2%B7+BERESHIT+%28G%C3%89NESIS%29&title=Vayigash+%C2%B7+%D7%95%D6%B7%D7%99%D6%B4%D6%BC%D7%92%D6%B7%D6%BC%D7%A9%D7%81&left=%22Y+se+acerc%C3%B3%22&arrow=%F0%9F%93%9C&right=G%C3%A9nesis+44%3A18%E2%80%9347%3A27&footer=Haftar%C3%A1%3A+Ezequiel+37%3A15%E2%80%9328+%C2%B7+Brit+Hadash%C3%A1%3A+Hechos+7%3A13%E2%80%9315%3B+Efesios+2%3A11%E2%80%9322",
    "visualDiagramCaption": "Parashá #11 Vayigash (וַיִּגַּשׁ): \"Y se acercó\" — Génesis 44:18–47:27 · Haftará: Ezequiel 37:15–28 · Brit Hadashá: Hechos 7:13–15; Efesios 2:11–22.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El nombre de la parashá",
        "detail": "Vayigash (וַיִּגַּשׁ) significa 'Y se acercó'.\nEs la primera palabra de la parashá en Génesis 44:18.\nJudá se acercó a José, el gobernador de Egipto, para hablarle con respeto y valentía.\nAcercarse no es solo caminar; es dar un paso de amor y confianza.\nAsí como cuando en el colegio te acercas a un compañero que está triste para consolarlo."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "La intercesión de Judá",
        "detail": "Judá se ofrece a sí mismo como garantía por Benjamín.\nLe recuerda a José el amor de su padre Jacob por el hijo menor.\nLe dice: 'Si no lo llevo de vuelta, seré culpable ante mi padre para siempre'.\nJudá no solo habla; pone su propia vida en juego por amor a su hermano.\nEsto nos enseña a defender y cuidar a nuestros hermanos y amigos, aunque nos cueste."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "José se revela",
        "detail": "José ya no puede contenerse y llora fuerte.\nLes dice: 'Yo soy José, el que vendieron a Egipto'.\nPero no les guarda rencor; les dice que Dios lo envió para salvarlos.\nLos abraza y llora con ellos.\nAsí como Yeshúa se revela a nosotros con misericordia, José se revela a sus hermanos con amor y perdón."
      },
      {
        "badge": "4️⃣ Paso clave",
        "title": "Jacob baja a Egipto",
        "detail": "José invita a su padre Jacob y a toda su familia a vivir en Egipto.\nJacob, al saber que José vive, revive su espíritu.\nDios le dice a Jacob: 'No temas bajar a Egipto, porque allí te haré una gran nación'.\nJacob baja con toda su familia, y Dios los acompaña.\nA veces tenemos que salir de nuestra zona de confort, pero Dios siempre va con nosotros."
      },
      {
        "badge": "5️⃣ Paso clave",
        "title": "Conexión con la Haftará y el Brit Hadashá",
        "detail": "La Haftará (Ezequiel 37:15–28) habla de unir las dos casas: Judá y José.\nDios promete reunir a su pueblo disperso y hacerlos una sola nación.\nEn el Brit Hadashá (Hechos 7:13–15), Esteban recuerda cómo José se reveló a sus hermanos.\nEn Efesios 2:11–22, Pablo enseña que en Yeshúa, judíos y gentiles somos un solo pueblo.\nYeshúa es el José celestial que se revela a nosotros y nos une como familia."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: El valor de acercarse",
        "problemLatex": "En el recreo, ves que un compañero está solo y triste porque perdió Bs. 20 que le dio su mamá para el almuerzo. ¿Qué harías para acercarte como Judá?",
        "stepsLatex": [
          "1. Acércate con una sonrisa y pregúntale qué le pasa.",
          "2. Escucha con atención sin juzgar.",
          "3. Ofrécele ayuda: compartir tu almuerzo o ayudarlo a buscar el dinero."
        ],
        "finalAnswerLatex": "Acercarse con amor y valentía, como Judá, puede cambiar el día de alguien. ¡Eso es Vayigash!"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: Perdón y reunión",
        "problemLatex": "Imagina que tu hermano mayor se fue a otra ciudad por trabajo y no lo ves hace un año. Un día llega de sorpresa a tu casa. ¿Cómo aplicarías la lección de José, que perdonó a sus hermanos y los abrazó?",
        "stepsLatex": [
          "1. Recuerda que el amor de Dios es más grande que cualquier rencor.",
          "2. Acércate y abrázalo, mostrando alegría genuina.",
          "3. Habla con él y perdona cualquier cosa pasada, como José perdonó a sus hermanos."
        ],
        "finalAnswerLatex": "Perdonar y recibir con amor es reflejar el corazón de Yeshúa. ¡Así se vive Vayigash!"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Creer que Vayigash es solo una lista de reglas frías",
      "wrongLatex": "Pensar: 'Debo portarme bien y seguir reglas, pero sin amor ni perdón'.",
      "rightTitle": "Forma correcta: Vayigash es amor en acción",
      "rightLatex": "Acercarse con valentía, interceder por otros, perdonar y reunir a la familia, como Judá y José, y como Yeshúa nos enseña.",
      "whyItHappens": "A veces olvidamos que la Torá es la instrucción de amor de Dios, y no un simple reglamento. Yeshúa nos muestra que el amor es el centro de todo."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa la palabra 'Vayigash'?",
      "options": [
        "Y se acercó",
        "Y se fue",
        "Y lloró"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! Vayigash significa 'Y se acercó', como Judá se acercó a José.",
      "retryFeedback": "Casi. Recuerda: la parashá se llama así por la primera palabra que dice Judá al acercarse a José."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué hizo Judá para salvar a Benjamín?",
        "options": [
          "Lo acusó",
          "Se ofreció como garantía",
          "Se quedó callado"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Judá se ofreció a sí mismo por amor a su hermano.",
        "retryFeedback": "Pista: Judá habló con valentía y puso su propia vida en juego."
      },
      {
        "prompt": "⚡ ¿Cómo se reveló José a sus hermanos?",
        "options": [
          "Con enojo",
          "Llorando y diciendo 'Yo soy José'",
          "Con indiferencia"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! José lloró y se reveló con amor y perdón.",
        "retryFeedback": "Recuerda: José no guardó rencor, sino que los abrazó y les mostró misericordia."
      }
    ],
    "funSuccessMessages": [
      "¡Jazak Ve'ematz! ¡Eres valiente como Judá!",
      "¡Excelente! Yeshúa te ayuda a acercarte con amor.",
      "¡Muy bien! Estás aprendiendo a vivir Vayigash."
    ],
    "funErrorMessages": [
      "¡Ánimo! Acércate de nuevo, como Judá.",
      "No te rindas, ¡Yeshúa te da otra oportunidad!",
      "Recuerda: el amor de Dios siempre te acompaña."
    ]
  },
  "parasha-12-vayeji": {
    "topicId": "parasha-12-vayeji",
    "realWorldHook": "¿Alguna vez tu abuelo o abuela te llamó para darte un consejo antes de un examen importante? En Vayejí, el patriarca Jacob llama a sus hijos y nietos para bendecirlos y contarles lo que Dios le mostró. ¡Prepárate para descubrir cómo una bendición puede cambiar tu historia!",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué Jacob bendice a los hijos de José cruzando las manos? ¿No se equivocó?",
      "profeExplain": "¡Qué buena pregunta, Mateo! En la Parashá #12 Vayejí (וַיְחִי), que significa \"Y vivió\", leemos Génesis 47:28–50:26. Jacob cruza sus manos para bendecir a Efraín y Manasés, y aunque parecía un error, era el plan de Dios. Más tarde, en Génesis 49:10, Jacob profetiza que el cetro no se apartará de Judá hasta que venga Shiló, ¡el León de Judá! La Haftará (1 Reyes 2:1–12) y el Brit Hadashá (Apocalipsis 5:1–10; Hebreos 11:21–22) nos muestran que Yeshúa es ese Rey prometido.",
      "mateoAha": "¡Aha! Entonces las bendiciones de Jacob no eran solo palabras bonitas, sino profecías que apuntan a Yeshúa. ¡Y Dios siempre cumple sus promesas!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2312+%C2%B7+BERESHIT+%28G%C3%89NESIS%29&title=Vayej%C3%AD+%C2%B7+%D7%95%D6%B7%D7%99%D6%B0%D7%97%D6%B4%D7%99&left=%22Y+vivi%C3%B3%22&arrow=%F0%9F%93%9C&right=G%C3%A9nesis+47%3A28%E2%80%9350%3A26&footer=Haftar%C3%A1%3A+1+Reyes+2%3A1%E2%80%9312+%C2%B7+Brit+Hadash%C3%A1%3A+Apocalipsis+5%3A1%E2%80%9310%3B+Hebreos+11%3A21%E2%80%9322",
    "visualDiagramCaption": "Parashá #12 Vayejí (וַיְחִי): \"Y vivió\" — Génesis 47:28–50:26 · Haftará: 1 Reyes 2:1–12 · Brit Hadashá: Apocalipsis 5:1–10; Hebreos 11:21–22.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Jacob vive y bendice",
        "detail": "Jacob vivió 17 años en Egipto y llegó a los 147 años.\nAntes de morir, llamó a sus hijos y nietos para bendecirlos.\nA José le prometió que Dios lo bendeciría y que sus descendientes volverían a la tierra prometida.\nAsí, Vayejí nos enseña que la vida con Dios se transmite de generación en generación."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "La bendición cruzada",
        "detail": "José llevó a sus hijos Efraín y Manasés para que Jacob los bendijera.\nJacob cruzó sus manos: puso la derecha sobre Efraín, el menor, y la izquierda sobre Manasés, el mayor.\nJosé pensó que era un error, pero Jacob le dijo: \"Yo sé, hijo mío, yo sé\".\nDios tenía un propósito especial: el menor sería más grande que el mayor, mostrando que Dios no sigue nuestras costumbres."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Profecía sobre Judá y Shiló",
        "detail": "Jacob reunió a sus 12 hijos y les dio una palabra profética a cada uno.\nA Judá le dijo: \"No se apartará el cetro de Judá, ni el legislador de entre sus pies, hasta que venga Shiló; y a él se congregarán los pueblos\" (Génesis 49:10).\nShiló significa \"el que trae paz\" o \"el Mesías\", y apunta directamente a Yeshúa, el León de Judá.\nEsta profecía se cumple en Apocalipsis 5:5, donde el León de Judá es digno de abrir el libro."
      },
      {
        "badge": "4️⃣ Paso clave",
        "title": "Perdón de José",
        "detail": "Después de la muerte de Jacob, los hermanos de José tuvieron miedo de que José se vengara.\nJosé lloró y les dijo: \"No temáis; ¿acaso estoy yo en lugar de Dios? Vosotros pensasteis mal contra mí, pero Dios lo encaminó a bien\" (Génesis 50:19-20).\nJosé perdonó de corazón y prometió cuidarlos.\nAsí nos enseña que el perdón trae libertad y restauración, como Yeshúa nos perdona a nosotros."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: Bendición de Jacob",
        "problemLatex": "Jacob bendice a Efraín y Manasés. Si Jacob puso su mano derecha sobre Efraín (el menor) y la izquierda sobre Manasés (el mayor), ¿qué nos enseña esto sobre los planes de Dios?",
        "stepsLatex": [
          "Jacob cruzó sus manos intencionalmente, guiado por Dios.",
          "José pensó que era un error, pero Jacob dijo: \"Yo sé, hijo mío, yo sé\".",
          "Dios bendice según su propósito, no según el orden humano."
        ],
        "finalAnswerLatex": "Que Dios tiene un plan soberano y bendice a quien Él quiere, aunque no siga nuestras costumbres."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: El cetro de Judá",
        "problemLatex": "En Génesis 49:10, Jacob profetiza: \"No se apartará el cetro de Judá... hasta que venga Shiló\". ¿A quién señala esta profecía y cómo se relaciona con Yeshúa?",
        "stepsLatex": [
          "El cetro representa el reinado y la autoridad de la tribu de Judá.",
          "Shiló es un título mesiánico que significa \"el que trae paz\" o \"el Mesías\".",
          "Yeshúa es el León de Judá (Apocalipsis 5:5), el Rey prometido que trae paz y salvación."
        ],
        "finalAnswerLatex": "La profecía señala a Yeshúa HaMashíaj, el León de Judá, quien tiene el cetro de autoridad y reinará para siempre."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Ver la Torá como reglas frías",
      "wrongLatex": "Pensar que Vayejí es solo una lista de bendiciones y profecías sin amor.",
      "rightTitle": "Forma correcta: La Torá revela el amor de Dios",
      "rightLatex": "Vayejí muestra el corazón de Dios: Él bendice, perdona y cumple sus promesas en Yeshúa.",
      "whyItHappens": "A veces leemos la Biblia como un libro de reglas y olvidamos que cada historia nos habla del amor de Dios y de su plan de salvación."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre Vayejí?",
      "options": [
        "Y vivió",
        "Y murió",
        "Y bendijo"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Vayejí (וַיְחִי) significa \"Y vivió\", y nos recuerda que la vida con Dios continúa de generación en generación.",
      "retryFeedback": "Casi. Vayejí viene de la raíz hebrea que significa \"vivir\". ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿A quién bendijo Jacob con su mano derecha?",
        "options": [
          "A Manasés, el mayor",
          "A Efraín, el menor",
          "A José"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Jacob cruzó sus manos y puso la derecha sobre Efraín, el menor, mostrando que Dios bendice según su propósito.",
        "retryFeedback": "Recuerda: Jacob cruzó sus manos intencionalmente. ¡Vuelve a intentarlo!"
      },
      {
        "prompt": "⚡ ¿Qué profetizó Jacob sobre Judá en Génesis 49:10?",
        "options": [
          "Que sería el más pequeño",
          "Que el cetro no se apartaría de Judá hasta que venga Shiló",
          "Que sería sacerdote"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! Esa profecía apunta a Yeshúa, el León de Judá, el Rey prometido.",
        "retryFeedback": "Lee de nuevo Génesis 49:10. ¡Tú puedes!"
      }
    ],
    "funSuccessMessages": [
      "¡Jazak Ve'ematz! ¡Eres un campeón de la Torá!",
      "¡Excelente! Yeshúa te da sabiduría y valentía.",
      "¡Muy bien! Sigue así, que Dios te bendiga."
    ],
    "funErrorMessages": [
      "¡Ánimo! Equivocarse es parte de aprender. ¡Inténtalo otra vez!",
      "No te preocupes, la Torá es un tesoro que descubrimos paso a paso.",
      "¡Tú puedes! Pide sabiduría a Dios y vuelve a intentarlo."
    ]
  },
  "parasha-13-shemot": {
    "topicId": "parasha-13-shemot",
    "realWorldHook": "¿Alguna vez sentiste que nadie te escucha cuando estás en problemas? En Bolivia, como en Egipto, el Eterno escucha el clamor de sus hijos. ¡Hoy descubriremos cómo el Nombre de Dios cambia todo!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué la parashá se llama Shemot, que significa 'Nombres'? ¿Acaso Dios tiene muchos nombres?",
      "profeExplain": "¡Excelente pregunta, Mateo! Shemot (שְׁמוֹת) significa 'Nombres' y es el título de esta parashá que abarca Éxodo 1:1–6:1. En ella, el Eterno revela su Nombre 'Yo Soy el que Soy' a Moisés en la zarza ardiente. Además, la Haftará (Isaías 27:6–28:13; 29:22–23) y el Brit Hadashá (Hechos 7:17–36; Lucas 20:37–38) nos muestran que ese mismo Dios sigue escuchando y librando a su pueblo.",
      "mateoAha": "¡Aha! Entonces Shemot no es solo una lista de nombres, sino la historia de cómo Dios se da a conocer y salva a su pueblo. ¡Y Yeshúa dijo 'Antes que Abraham fuese, Yo Soy'! ¡Increíble!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2313+%C2%B7+SHEMOT+%28%C3%89XODO%29&title=Shemot+%C2%B7+%D7%A9%D6%B0%D7%81%D7%9E%D7%95%D6%B9%D7%AA&left=%22Nombres%22&arrow=%F0%9F%93%9C&right=%C3%89xodo+1%3A1%E2%80%936%3A1&footer=Haftar%C3%A1%3A+Isa%C3%ADas+27%3A6%E2%80%9328%3A13%3B+29%3A22%E2%80%9323+%C2%B7+Brit+Hadash%C3%A1%3A+Hechos+7%3A17%E2%80%9336%3B+Lucas+20%3A37%E2%80%9338",
    "visualDiagramCaption": "Parashá #13 Shemot (שְׁמוֹת): \"Nombres\" — Éxodo 1:1–6:1 · Haftará: Isaías 27:6–28:13; 29:22–23 · Brit Hadashá: Hechos 7:17–36; Lucas 20:37–38.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Esclavitud y clamor en Egipto",
        "detail": "Los hijos de Israel crecieron y se multiplicaron en Egipto, pero un nuevo faraón que no conocía a José los esclavizó con trabajos pesados.\nEl pueblo clamó a Dios, y el Eterno escuchó su gemido y se acordó de su pacto con Abraham, Isaac y Jacob.\nAunque parecía que Dios estaba callado, Él estaba preparando un libertador."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Nacimiento y llamado de Moisés",
        "detail": "Moisés nació en tiempos de peligro, pero su madre lo escondió y lo puso en una canasta en el río Nilo.\nLa hija del faraón lo encontró y lo adoptó, así que Moisés creció en el palacio egipcio.\nYa adulto, Moisés huyó a Madián después de defender a un hebreo, y allí Dios se le apareció en una zarza que ardía sin consumirse."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "La revelación del Nombre",
        "detail": "Dios le dijo a Moisés: 'Yo Soy el que Soy' (Ehyeh Asher Ehyeh).\nEse Nombre revela que Dios es eterno, fiel y siempre presente.\nMoisés debía decir al pueblo que 'Yo Soy' lo había enviado para librarlos de Egipto.\nAsí, Shemot nos enseña que el Nombre de Dios es garantía de liberación."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: El Nombre que libera",
        "problemLatex": "Completa: Dios se reveló a Moisés como 'Yo Soy el que ______'.",
        "stepsLatex": [
          "Leemos Éxodo 3:14: 'Y dijo Dios a Moisés: YO SOY EL QUE SOY'.",
          "La palabra hebrea es Ehyeh Asher Ehyeh.",
          "Por lo tanto, la frase se completa con 'Soy'."
        ],
        "finalAnswerLatex": "Yo Soy el que Soy."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: Shemot en la vida diaria",
        "problemLatex": "En tu colegio, un compañero está siendo tratado injustamente y nadie lo defiende. ¿Cómo aplicas la lección de Shemot?",
        "stepsLatex": [
          "Recuerdas que Dios escucha el clamor de los oprimidos (Éxodo 2:24).",
          "Oras pidiendo valentía y sabiduría para actuar como Moisés.",
          "Defiendes al compañero con respeto y buscas ayuda de un adulto si es necesario.",
          "Confías en que el Eterno, 'Yo Soy', te acompaña para ser un libertador."
        ],
        "finalAnswerLatex": "Actúas con valentía y compasión, confiando en que Dios escucha y usa a sus hijos para liberar."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Ver la Torá como reglas frías",
      "wrongLatex": "Pensar: 'Shemot es solo una lista de nombres y leyes sin amor'.",
      "rightTitle": "Forma correcta: Shemot revela el amor de Dios",
      "rightLatex": "Entender: 'Shemot muestra a un Dios que escucha, se revela y envía un libertador, y todo apunta a Yeshúa'.",
      "whyItHappens": "A veces leemos la Biblia como un manual de reglas y olvidamos que es la historia de amor de Dios por su pueblo. Shemot nos recuerda que cada nombre y cada ley brotan de su corazón misericordioso."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre de la parashá Shemot?",
      "options": [
        "Nombres",
        "Éxodo",
        "Liberación"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! Shemot (שְׁמוֹת) significa 'Nombres', y nos introduce a la revelación del Nombre de Dios.",
      "retryFeedback": "Casi. Revisa el título de la parashá: Shemot se traduce como 'Nombres'."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cómo se reveló Dios a Moisés en la zarza ardiente?",
        "options": [
          "Como un fuego que consume",
          "Como 'Yo Soy el que Soy'",
          "Como un ángel con espada"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Dios dijo: 'Yo Soy el que Soy' (Éxodo 3:14).",
        "retryFeedback": "Pista: Lee Éxodo 3:14. Dios revela su Nombre eterno."
      },
      {
        "prompt": "⚡ ¿Qué hizo Dios cuando el pueblo de Israel clamó en Egipto?",
        "options": [
          "Los ignoró",
          "Escuchó y se acordó de su pacto",
          "Los castigó"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! Dios escuchó el clamor y se acordó de su pacto (Éxodo 2:24).",
        "retryFeedback": "Vuelve a leer Éxodo 2:23-25. Dios siempre escucha a sus hijos."
      }
    ],
    "funSuccessMessages": [
      "¡Jazak Ve'ematz! ¡Eres valiente como Moisés!",
      "¡Excelente! El Nombre de Dios te acompaña siempre.",
      "¡Muy bien! Shemot te enseña que Dios escucha y libera."
    ],
    "funErrorMessages": [
      "¡Ánimo! Vuelve a intentarlo, el Eterno te da otra oportunidad.",
      "No te preocupes, sigue adelante. ¡La Torá es un tesoro que descubrimos paso a paso!",
      "¡Tú puedes! Recuerda: 'Yo Soy' está contigo."
    ]
  },
  "parasha-14-vaera": {
    "topicId": "parasha-14-vaera",
    "realWorldHook": "¿Alguna vez prometiste algo importante y luego te costó cumplirlo? En Vaerá, Dios le recuerda a Moisés sus promesas con cuatro frases poderosas, ¡y las cumple una por una! Así como cuando tus papás te prometen algo y lo cumplen, Dios también es fiel.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué Dios le dice a Moisés 'Yo soy el Señor' y luego repite tantas promesas? ¿No le bastaba con una?",
      "profeExplain": "¡Buena pregunta, Mateo! En Vaerá, que significa 'Y me aparecí', Dios se presenta como el Señor y le da a Moisés cuatro promesas de redención en Éxodo 6:6-7: 'Os sacaré', 'os libraré', 'os redimiré' y 'os tomaré por pueblo'. Esas cuatro promesas son como las cuatro copas de Pésaj, y nos muestran que Dios no solo saca de Egipto, sino que también quiere tener una relación cercana con su pueblo, algo que se cumple plenamente en Yeshúa HaMashíaj.",
      "mateoAha": "¡Aha! Entonces las cuatro promesas no son repetitivas, sino que cada una muestra un paso más de amor: sacar, librar, redimir y adoptar. ¡Dios es detallista!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2314+%C2%B7+SHEMOT+%28%C3%89XODO%29&title=Vaer%C3%A1+%C2%B7+%D7%95%D6%B8%D7%90%D6%B5%D7%A8%D6%B8%D7%90&left=%22Y+me+aparec%C3%AD%22&arrow=%F0%9F%93%9C&right=%C3%89xodo+6%3A2%E2%80%939%3A35&footer=Haftar%C3%A1%3A+Ezequiel+28%3A25%E2%80%9329%3A21+%C2%B7+Brit+Hadash%C3%A1%3A+Romanos+9%3A14%E2%80%9318%3B+2+Corintios+6%3A14%E2%80%937%3A1",
    "visualDiagramCaption": "Parashá #14 Vaerá (וָאֵרָא): \"Y me aparecí\" — Éxodo 6:2–9:35 · Haftará: Ezequiel 28:25–29:21 · Brit Hadashá: Romanos 9:14–18; 2 Corintios 6:14–7:1.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Dios se presenta y recuerda su pacto",
        "detail": "En Éxodo 6:2-5, Dios le dice a Moisés: 'Yo soy el Señor. Me aparecí a Abraham, a Isaac y a Jacob como El Shaddai, pero con mi nombre Señor no me di a conocer a ellos.'\n\nAunque parecía que Dios no cumplía su promesa, Él estaba recordando su pacto. Así como un amigo fiel que no olvida su palabra, Dios no se olvida de nosotros.\n\nEn Bolivia, cuando alguien te promete algo y tarda, puedes confiar en que Dios sí cumple a su tiempo. ¡Jazak Ve'ematz! (¡Sé fuerte y valiente!)"
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Las cuatro promesas de redención",
        "detail": "Dios le da a Moisés cuatro promesas en Éxodo 6:6-7:\n\n1. 'Os sacaré de debajo de las cargas de Egipto' (sacar)\n2. 'Os libraré de su servidumbre' (librar)\n3. 'Os redimiré con brazo extendido' (redimir)\n4. 'Os tomaré por pueblo mío, y yo seré vuestro Dios' (adoptar)\n\nEstas cuatro promesas se celebran en Pésaj con las cuatro copas de vino. Cada copa recuerda una etapa de la liberación. Y en Yeshúa, estas promesas se cumplen de manera completa: Él nos saca del pecado, nos libra, nos redime y nos hace hijos de Dios."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Las primeras siete plagas: Dios juzga a los dioses de Egipto",
        "detail": "Dios envía siete plagas sobre Egipto: sangre, ranas, piojos, moscas, muerte del ganado, úlceras y granizo.\n\nCada plaga muestra el poder de Dios sobre los dioses egipcios y la terquedad del faraón. Pero también vemos que Dios protege a su pueblo, como cuando separa la tierra de Gosén.\n\nEn nuestra vida, a veces enfrentamos 'plagas' de problemas, pero Dios nos muestra que Él tiene el control. Como dice Romanos 9:17-18, Dios tiene misericordia de quien quiere tener misericordia. ¡Confía en Él!"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: Las cuatro promesas",
        "problemLatex": "Enumera las cuatro promesas de Éxodo 6:6-7 y explica qué significa cada una para nosotros hoy.",
        "stepsLatex": [
          "1. 'Os sacaré de debajo de las cargas de Egipto' → Dios nos saca de la esclavitud del pecado.",
          "2. 'Os libraré de su servidumbre' → Dios nos da libertad para vivir como hijos suyos.",
          "3. 'Os redimiré con brazo extendido' → Dios paga el precio por nosotros, como en la redención de Yeshúa.",
          "4. 'Os tomaré por pueblo mío, y yo seré vuestro Dios' → Dios nos adopta como su familia."
        ],
        "finalAnswerLatex": "Las cuatro promesas son: sacar, librar, redimir y adoptar. Cada una se cumple en Yeshúa HaMashíaj."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: Las plagas y el corazón del faraón",
        "problemLatex": "¿Por qué Dios endureció el corazón del faraón en Éxodo 9:12? ¿Qué nos enseña esto sobre la justicia y la misericordia de Dios según Romanos 9:14-18?",
        "stepsLatex": [
          "1. Dios endureció el corazón del faraón porque faraón ya había endurecido su propio corazón (Éxodo 8:15, 32).",
          "2. Dios usó la terquedad de faraón para mostrar su poder y para que su nombre fuera anunciado en toda la tierra (Romanos 9:17).",
          "3. Esto nos enseña que Dios es soberano y justo; Él tiene misericordia de quien quiere, pero también permite que los corazones duros sigan su camino.",
          "4. Nosotros debemos examinar nuestro corazón y no endurecerlo, sino responder con fe y obediencia."
        ],
        "finalAnswerLatex": "Dios endureció el corazón de faraón como juicio justo por su rebeldía, pero también para mostrar su gloria y cumplir su propósito de liberar a Israel. Romanos 9:14-18 nos recuerda que la misericordia de Dios es soberana y que debemos responder con humildad."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Ver la Torá como una lista fría de reglas",
      "wrongLatex": "Pensar que Vaerá solo son mandamientos y plagas, sin conexión con el amor de Dios y Yeshúa.",
      "rightTitle": "Forma correcta: Ver el amor de Dios en cada promesa y plaga",
      "rightLatex": "Reconocer que las cuatro promesas muestran el amor redentor de Dios, y que las plagas son juicio justo pero también protección para su pueblo. Todo apunta a Yeshúa, quien nos redime.",
      "whyItHappens": "A veces leemos la Biblia como un libro de historia o de reglas, pero olvidamos que cada página habla del amor de Dios y de su plan de salvación en Yeshúa."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el significado del nombre 'Vaerá'?",
      "options": [
        "Y me aparecí",
        "Y me revelé",
        "Y me mostré"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! Vaerá (וָאֵרָא) significa 'Y me aparecí', recordando cómo Dios se manifestó a los patriarcas.",
      "retryFeedback": "Casi. Revisa Éxodo 6:3: Dios dice 'Me aparecí a Abraham...' La palabra hebrea es Vaerá."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuántas promesas de redención da Dios en Éxodo 6:6-7?",
        "options": [
          "Tres",
          "Cuatro",
          "Cinco"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Son cuatro promesas: sacar, librar, redimir y adoptar. Se relacionan con las cuatro copas de Pésaj.",
        "retryFeedback": "Vuelve a leer Éxodo 6:6-7. Cuenta las frases que empiezan con 'Os...'."
      },
      {
        "prompt": "⚡ ¿Qué plaga afectó solo al ganado de Egipto pero no al de Israel?",
        "options": [
          "La plaga de ranas",
          "La plaga de úlceras",
          "La plaga de muerte del ganado"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Exacto! En Éxodo 9:6, el ganado de Israel no murió, mostrando la protección de Dios.",
        "retryFeedback": "Lee Éxodo 9:1-7. Allí se habla de una plaga que mató al ganado egipcio pero no al israelita."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Estás aprendiendo a ver el amor de Dios en cada detalle de la Torá. ¡Jazak Ve'ematz!",
      "¡Muy bien! Las promesas de Dios son firmes como roca. Sigue confiando en Yeshúa.",
      "¡Genial! Así como Dios liberó a Israel, también te libera a ti. ¡Sigue adelante!"
    ],
    "funErrorMessages": [
      "¡No te desanimes! Vuelve a leer con calma, Dios te dará entendimiento.",
      "Casi lo tienes. Recuerda que cada error es una oportunidad para aprender más de la Palabra.",
      "¡Ánimo! La Torá es profunda, pero el Espíritu Santo te guía a toda verdad. Inténtalo de nuevo."
    ]
  },
  "parasha-15-bo": {
    "topicId": "parasha-15-bo",
    "realWorldHook": "¿Alguna vez tu familia preparó una cena especial donde todos esperaban con emoción? En Bolivia, cuando llega el cumpleaños de la abuela o el Año Nuevo, la casa se llena de olor a comida y todos se apuran para estar listos. Esta parashá nos cuenta de una cena muy especial: la primera Pésaj, donde Dios mostró su amor y poder para sacar a su pueblo de Egipto.",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué la parashá se llama Bo, que significa 'Ven / Entra', si la historia habla de plagas y de salir de Egipto?",
      "profeExplain": "¡Excelente pregunta, Mateo! Mira el gráfico: la parashá #15 se llama Bo (בֹּא), que significa 'Ven / Entra', y abarca Éxodo 10:1–13:16. La Haftará es Jeremías 46:13–28 y el Brit Hadashá incluye Juan 19:31–37 y 1 Corintios 5:7–8. Aunque parece una orden dura, 'Bo' es una invitación de Dios a entrar en su plan de salvación: Él llama a Moisés a entrar ante Faraón para anunciar las últimas tres plagas, instituir el Cordero de Pésaj y sacar a Israel con mano fuerte.",
      "mateoAha": "¡Aha! Entonces 'Bo' no es solo 'ven acá', sino que Dios nos invita a entrar en su historia de amor y salvación, y Yeshúa es el Cordero de Pésaj que nos hace entrar en la libertad."
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2315+%C2%B7+SHEMOT+%28%C3%89XODO%29&title=Bo+%C2%B7+%D7%91%D6%B9%D6%BC%D7%90&left=%22Ven+%2F+Entra%22&arrow=%F0%9F%93%9C&right=%C3%89xodo+10%3A1%E2%80%9313%3A16&footer=Haftar%C3%A1%3A+Jerem%C3%ADas+46%3A13%E2%80%9328+%C2%B7+Brit+Hadash%C3%A1%3A+Juan+19%3A31%E2%80%9337%3B+1+Corintios+5%3A7%E2%80%938",
    "visualDiagramCaption": "Parashá #15 Bo (בֹּא): \"Ven / Entra\" — Éxodo 10:1–13:16 · Haftará: Jeremías 46:13–28 · Brit Hadashá: Juan 19:31–37; 1 Corintios 5:7–8.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Las últimas tres plagas: langostas, oscuridad y muerte de los primogénitos",
        "detail": "Dios le dice a Moisés: 'Ven (Bo) ante Faraón', porque Él endureció el corazón de Faraón para mostrar sus señales.\n\nPlaga 8: Langostas. Moisés advierte que las langostas cubrirán la tierra y comerán todo lo que quedó del granizo. Los siervos de Faraón le dicen: '¿Hasta cuándo este hombre nos será por lazo?' y Faraón ofrece dejar ir solo a los hombres, pero no a los niños ni al ganado. Dios trae un viento oriental que trae langostas y devora toda la hierba. Faraón pide perdón, pero su corazón sigue duro.\n\nPlaga 9: Oscuridad. Moisés extiende su mano y hay tinieblas espesas por tres días en toda la tierra de Egipto, pero en las casas de los hijos de Israel había luz. Faraón ofrece dejar ir a todos menos al ganado, pero Moisés responde que deben llevar sus animales para sacrificar a Dios. Faraón se enoja y amenaza a Moisés.\n\nPlaga 10: Muerte de los primogénitos. Dios anuncia que a medianoche morirá todo primogénito en Egipto, desde el hijo de Faraón hasta el primogénito del siervo y de los animales. Pero habrá gran diferencia entre Egipto e Israel. Esta plaga prepara el camino para la institución de la Pésaj."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "La institución del Cordero de Pésaj y la sangre en los dinteles",
        "detail": "Dios ordena a Moisés y Aarón que hablen a toda la congregación de Israel: el día 10 de este mes (Nisán) cada familia tomará un cordero sin defecto, macho de un año.\n\nLo guardarán hasta el día 14, y lo sacrificarán al atardecer. Tomarán de su sangre y la pondrán en los dos postes y en el dintel de las casas donde lo coman.\n\nEsa noche comerán la carne asada al fuego, con panes sin levadura y hierbas amargas. No dejarán nada para la mañana, y lo que sobre se quemará. Comerán con los lomos ceñidos, sandalias en los pies y el bastón en la mano, apurados: es la Pésaj del Señor.\n\nLa sangre será señal: cuando Dios vea la sangre, pasará de largo y no habrá plaga de muerte en sus casas. Este es un memorial perpetuo para todas las generaciones."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Panes sin levadura y la salida de Egipto",
        "detail": "Dios instituye la Fiesta de los Panes sin Levadura: durante siete días comerán pan sin levadura, y el primer día quitarán toda levadura de sus casas. El que coma levadura será cortado del pueblo.\n\nLa levadura representa el pecado y la corrupción; el pan sin levadura representa la pureza y la prisa de la salida, pues no hubo tiempo para que la masa leudara.\n\nLos hijos de Israel salieron de Egipto, de la tierra de esclavitud, con mano fuerte. Dios les dio estatutos sobre la consagración de los primogénitos: todo primogénito varón será consagrado a Dios, y redimirán al primogénito del asno con un cordero.\n\nAsí, la parashá Bo nos muestra que Dios no solo saca a su pueblo de Egipto, sino que lo invita a entrar en una relación de alianza, recordando siempre su liberación."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: El significado de Bo",
        "problemLatex": "¿Qué significa la palabra hebrea Bo (בֹּא) y a qué libro y capítulos corresponde esta parashá?",
        "stepsLatex": [
          "Bo (בֹּא) significa 'Ven' o 'Entra'.",
          "La parashá Bo se encuentra en Éxodo (Shemot) 10:1–13:16.",
          "En ella Dios llama a Moisés a entrar ante Faraón para anunciar las últimas plagas y la Pésaj."
        ],
        "finalAnswerLatex": "Bo significa 'Ven / Entra' y corresponde a Éxodo 10:1–13:16."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria: El Cordero de Pésaj y Yeshúa",
        "problemLatex": "En 1 Corintios 5:7 se dice: 'Nuestra Pésaj, Cristo, ya fue sacrificado'. ¿Cómo se relaciona el cordero de Éxodo 12 con Yeshúa HaMashíaj y qué enseñanza práctica nos deja para nuestra vida en Bolivia?",
        "stepsLatex": [
          "En Éxodo 12, el cordero debía ser sin defecto y su sangre puesta en los dinteles salvó a los primogénitos de Israel.",
          "Yeshúa es nuestro Cordero de Pésaj sin pecado; su sangre nos libra de la muerte y nos da vida eterna (Juan 19:36 dice que no se le quebró ningún hueso).",
          "Práctica: Así como los israelitas quitaron la levadura de sus casas, nosotros debemos quitar el pecado de nuestra vida (mentiras, egoísmo, deshonestidad) y recordar que Yeshúa nos sacó de la esclavitud. Podemos compartir esta esperanza con nuestra familia y amigos, por ejemplo, explicando por qué celebramos la Pésaj con gozo y gratitud."
        ],
        "finalAnswerLatex": "Yeshúa es el Cordero de Pésaj sin defecto; su sangre nos salva y nos llama a vivir sin levadura (sin pecado), recordando siempre su sacrificio."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Ver la parashá como una lista fría de reglas",
      "wrongLatex": "Pensar: 'Bo solo son mandamientos sobre plagas y comida, sin amor ni relación con Dios'.",
      "rightTitle": "Forma correcta: Ver el amor de Dios y a Yeshúa en cada detalle",
      "rightLatex": "Entender: 'Bo es la invitación de Dios a entrar en su salvación; el Cordero de Pésaj apunta a Yeshúa, quien nos ama y nos libera'.",
      "whyItHappens": "A veces leemos la Torá solo como una lista de deberes y olvidamos que cada mandato es una expresión del amor de Dios y una sombra de Yeshúa HaMashíaj."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa la palabra hebrea Bo (בֹּא)?",
      "options": [
        "Salir",
        "Ven / Entra",
        "Plaga"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Muy bien! Bo significa 'Ven / Entra', una invitación de Dios a entrar en su plan de salvación.",
      "retryFeedback": "Pista: Bo es la palabra que Dios usa para llamar a Moisés a entrar ante Faraón. ¿Será 'Ven' o 'Salir'?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué se debía poner en los dinteles de las casas para que el ángel de la muerte pasara de largo?",
        "options": [
          "Aceite",
          "Sangre del cordero",
          "Agua"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! La sangre del cordero en los dinteles fue la señal de salvación para Israel.",
        "retryFeedback": "Pista: En Éxodo 12 se habla de la sangre del cordero puesta en los postes y el dintel."
      },
      {
        "prompt": "⚡ ¿A quién representa el Cordero de Pésaj según el Brit Hadashá?",
        "options": [
          "A Moisés",
          "A Yeshúa HaMashíaj",
          "A Faraón"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! Yeshúa es nuestro Cordero de Pésaj, sin defecto, que nos salva (1 Corintios 5:7).",
        "retryFeedback": "Pista: 1 Corintios 5:7 dice: 'Nuestra Pésaj, Cristo, ya fue sacrificado'."
      }
    ],
    "funSuccessMessages": [
      "¡Jazak Ve'ematz! ¡Eres valiente como Moisés!",
      "¡Excelente! Estás entrando en la historia de amor de Dios.",
      "¡Muy bien! Yeshúa es tu Cordero de Pésaj."
    ],
    "funErrorMessages": [
      "¡Ánimo! Vuelve a intentarlo, Dios te da otra oportunidad.",
      "¡No te rindas! La Torá es un tesoro que se descubre paso a paso.",
      "¡Tranquilo! Respira y lee de nuevo, ¡tú puedes!"
    ]
  },
  "parasha-16-beshalaj": {
    "topicId": "parasha-16-beshalaj",
    "realWorldHook": "¿Alguna vez te quedaste sin señal en el celular justo cuando más necesitabas ayuda? En Bolivia, cuando se va la luz o el internet, todo se pone complicado. Pero en la Parashá Beshalaj, el pueblo de Israel se quedó sin salida frente al Mar Rojo, sin comida en el desierto y sin agua... ¡y Dios les mostró que Él siempre tiene un plan sorprendente!",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué la Parashá se llama Beshalaj, que significa 'Cuando dejó ir'? ¿No se supone que el faraón no quería dejarlos ir?",
      "profeExplain": "¡Exacto, Mateo! El nombre viene de Éxodo 13:17, donde dice que cuando el faraón dejó ir al pueblo, Dios no los llevó por el camino corto, sino por el desierto hacia el Mar Rojo. En el gráfico vemos: 'Beshalaj · בְּשַׁלַּח' significa 'Cuando dejó ir', y apunta a Éxodo 13:17–17:16. Ahí Dios les mostró que aunque el faraón los dejó ir, Él nunca los dejaría solos: abrió el mar, les dio maná y agua de la roca. La Haftará (Jueces 4:4–5:31) y el Brit Hadashá (Juan 6:26–35; 1 Corintios 10:1–5) nos recuerdan que Yeshúa es el Pan vivo y la Roca espiritual que nos acompaña siempre.",
      "mateoAha": "¡Aha! Entonces 'Beshalaj' no es solo que el faraón los dejó ir, sino que Dios los sacó con brazo fuerte y les demostró que Él es el que sostiene todo. ¡Yeshúa es nuestro Pan y nuestra Roca!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2316+%C2%B7+SHEMOT+%28%C3%89XODO%29&title=Beshalaj+%C2%B7+%D7%91%D6%B0%D6%BC%D7%A9%D6%B7%D7%81%D7%9C%D6%B7%D6%BC%D7%97&left=%22Cuando+dej%C3%B3+ir%22&arrow=%F0%9F%93%9C&right=%C3%89xodo+13%3A17%E2%80%9317%3A16&footer=Haftar%C3%A1%3A+Jueces+4%3A4%E2%80%935%3A31+%C2%B7+Brit+Hadash%C3%A1%3A+Juan+6%3A26%E2%80%9335%3B+1+Corintios+10%3A1%E2%80%935",
    "visualDiagramCaption": "Parashá #16 Beshalaj (בְּשַׁלַּח): \"Cuando dejó ir\" — Éxodo 13:17–17:16 · Haftará: Jueces 4:4–5:31 · Brit Hadashá: Juan 6:26–35; 1 Corintios 10:1–5.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El nombre y el contexto",
        "detail": "Beshalaj (בְּשַׁלַּח) significa 'Cuando dejó ir'.\nAparece en Éxodo 13:17, cuando el faraón finalmente dejó salir a Israel.\nPero Dios no los llevó por el camino corto de los filisteos, sino por el desierto hacia el Mar Rojo.\nAsí les enseñó a depender de Él desde el primer día.\nLa parashá abarca Éxodo 13:17–17:16, con el cruce del mar, el cántico, el maná, el Shabat, el agua de la roca y la batalla contra Amalec."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "El cruce del Mar Rojo y el cántico",
        "detail": "El pueblo llegó al mar y se asustó porque el ejército de faraón venía atrás.\nMoisés dijo: 'No teman, estén firmes y vean la salvación de Adonai'.\nDios abrió el mar en dos, y el pueblo pasó en seco.\nCuando los egipcios intentaron seguirlos, las aguas se cerraron.\nEntonces Moisés y todo Israel cantaron el Cántico del Mar (Éxodo 15), alabando a Dios por su victoria.\nLa Haftará (Jueces 4:4–5:31) también es un cántico de victoria, el de Débora y Barac, mostrando que Dios pelea por su pueblo."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "El maná, el Shabat, el agua de la roca y Amalec",
        "detail": "En el desierto, el pueblo tuvo hambre y Dios envió el maná cada mañana.\nLes enseñó a recoger solo lo necesario para cada día, y el viernes recogían doble para guardar el Shabat.\nAsí aprendieron que el Shabat es un regalo de descanso y confianza en Dios.\nCuando faltó agua, Dios le dijo a Moisés que golpeara la roca, y brotó agua.\nLuego vino Amalec a pelear; mientras Moisés oraba con sus manos levantadas, Israel vencía.\nEn el Brit Hadashá, Yeshúa es el Pan vivo que descendió del cielo (Juan 6:26–35) y la Roca espiritual que los seguía (1 Corintios 10:1–5)."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: el nombre de la parashá",
        "problemLatex": "¿Qué significa la palabra hebrea 'Beshalaj' y en qué versículo aparece por primera vez?",
        "stepsLatex": [
          "La palabra 'Beshalaj' (בְּשַׁלַּח) se traduce como 'Cuando dejó ir'.",
          "Aparece en Éxodo 13:17, cuando el faraón dejó salir al pueblo de Israel.",
          "Dios los guió por el desierto hacia el Mar Rojo, no por el camino corto."
        ],
        "finalAnswerLatex": "Beshalaj significa 'Cuando dejó ir' y aparece en Éxodo 13:17."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: el maná y el Shabat",
        "problemLatex": "En Éxodo 16, el pueblo recogía maná cada mañana. ¿Qué debían hacer el sexto día (viernes) y por qué?",
        "stepsLatex": [
          "Dios les ordenó recoger maná cada día, solo lo necesario para ese día.",
          "El sexto día debían recoger el doble, porque el séptimo día era Shabat y no habría maná.",
          "Así aprendían a confiar en Dios y a descansar en el Shabat."
        ],
        "finalAnswerLatex": "El sexto día recogían doble porción para guardar el Shabat y descansar, confiando en que Dios provee."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver la parashá como una lista fría de reglas",
      "wrongLatex": "Pensar que Beshalaj solo son reglas sobre el maná y el Shabat, sin ver el amor de Dios ni a Yeshúa.",
      "rightTitle": "Forma correcta: ver el amor de Dios y a Yeshúa en cada señal",
      "rightLatex": "Entender que cada milagro (mar, maná, roca) muestra el cuidado de Dios y apunta a Yeshúa, el Pan vivo y la Roca espiritual (Juan 6; 1 Corintios 10).",
      "whyItHappens": "A veces leemos la Torá como un manual de reglas y olvidamos que es la historia de amor de Dios con su pueblo, que culmina en Yeshúa."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre 'Beshalaj'?",
      "options": [
        "Cuando dejó ir",
        "El mar se abrió",
        "El maná del cielo"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Muy bien! Beshalaj significa 'Cuando dejó ir', recordando cuando el faraón dejó salir a Israel.",
      "retryFeedback": "Pista: el nombre viene de Éxodo 13:17, cuando el faraón dejó ir al pueblo. ¿Cuál de las opciones coincide?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué representó la roca que dio agua en el desierto según 1 Corintios 10:4?",
        "options": [
          "Un simple milagro de la naturaleza",
          "A Yeshúa, la Roca espiritual",
          "Una prueba de paciencia"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Excelente! Pablo dice que la roca espiritual que los seguía era Yeshúa.",
        "retryFeedback": "Pista: lee 1 Corintios 10:4, donde Pablo explica quién era la roca espiritual."
      }
    ],
    "funSuccessMessages": [
      "¡Jazak Ve'ematz! ¡Eres valiente como Moisés frente al mar!",
      "¡Qué alegría! Estás aprendiendo a confiar en el Pan vivo, Yeshúa.",
      "¡Muy bien! El Shabat y el maná te enseñan a descansar en Dios."
    ],
    "funErrorMessages": [
      "¡Ánimo! Hasta Moisés tuvo que aprender a confiar paso a paso.",
      "No te preocupes, vuelve a intentarlo. ¡Dios siempre tiene una nueva oportunidad!",
      "¡Tranquilo! Como el maná, la respuesta correcta llega cada mañana."
    ]
  },
  "parasha-17-yitro": {
    "topicId": "parasha-17-yitro",
    "realWorldHook": "¿Alguna vez tu papá o tu profe te dio un consejo que al principio no entendiste, pero después te salvó de un gran lío? En Bolivia, cuando el micro está lleno y alguien te dice \"pasá por atrás\", ese consejo sencillo evita el caos. Hoy veremos cómo Jetró, el suegro de Moisés, le dio un consejo sabio que organizó a todo un pueblo, y cómo Dios mismo dio los Diez Mandamientos con amor.",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué la parashá se llama Yitró si el personaje principal es Moisés y Dios? ¿Y qué significa ese nombre raro?",
      "profeExplain": "¡Excelente pregunta, Mateo! Yitró (יִתְרוֹ) significa \"Jetro (abundancia)\", y aunque parezca extraño, la Torá nombra la parashá así porque Jetró, el suegro de Moisés, fue quien trajo abundancia de sabiduría al aconsejarle cómo organizar al pueblo. En Éxodo 18:1–20:26 vemos su consejo, la llegada al monte Sinaí y la entrega de los Diez Mandamientos. La Haftará (Isaías 6:1–7:6; 9:5–6) y el Brit Hadashá (Mateo 5:17–28; 1 Pedro 2:9–10) nos muestran que Yeshúa vino a dar plenitud a la Torá y nos hace reino de sacerdotes.",
      "mateoAha": "¡Aha! Entonces Yitró significa \"abundancia\" porque el consejo sabio de Jetró multiplicó la bendición para todo Israel, y nosotros también podemos ser abundancia para otros cuando compartimos sabiduría y seguimos los mandamientos con amor."
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2317+%C2%B7+SHEMOT+%28%C3%89XODO%29&title=Yitr%C3%B3+%C2%B7+%D7%99%D6%B4%D7%AA%D6%B0%D7%A8%D7%95%D6%B9&left=%22Jetro+%28abundancia%29%22&arrow=%F0%9F%93%9C&right=%C3%89xodo+18%3A1%E2%80%9320%3A26&footer=Haftar%C3%A1%3A+Isa%C3%ADas+6%3A1%E2%80%937%3A6%3B+9%3A5%E2%80%936+%C2%B7+Brit+Hadash%C3%A1%3A+Mateo+5%3A17%E2%80%9328%3B+1+Pedro+2%3A9%E2%80%9310",
    "visualDiagramCaption": "Parashá #17 Yitró (יִתְרוֹ): \"Jetro (abundancia)\" — Éxodo 18:1–20:26 · Haftará: Isaías 6:1–7:6; 9:5–6 · Brit Hadashá: Mateo 5:17–28; 1 Pedro 2:9–10.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Jetro, el suegro sabio",
        "detail": "Jetro era sacerdote de Madián y suegro de Moisés. Cuando escuchó todo lo que Dios había hecho por Israel, vino con la esposa e hijos de Moisés para celebrar.\nJetro reconoció: \"Bendito sea el Señor, que os ha librado de mano de los egipcios\" (Éx 18:10).\nAl día siguiente, vio que Moisés se sentaba desde la mañana hasta la noche para juzgar al pueblo, y le dijo: \"No es bueno lo que haces; desfallecerás\" (Éx 18:17-18).\nLe aconsejó nombrar jueces capaces y temerosos de Dios para delegar, y así Moisés podría enseñar la Torá y estar más disponible.\nMoisés escuchó el consejo y lo puso en práctica: ¡la abundancia de sabiduría de Jetró bendijo a todo el pueblo!"
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Israel, reino de sacerdotes",
        "detail": "Dios llamó a Moisés al monte Sinaí y le dijo: \"Vosotros seréis mi especial tesoro sobre todos los pueblos... y me seréis un reino de sacerdotes y gente santa\" (Éx 19:5-6).\nUn sacerdote es alguien que representa a Dios ante la gente y a la gente ante Dios. Israel debía ser un puente de bendición para las naciones.\nEn 1 Pedro 2:9-10, Pedro aplica esto a los seguidores de Yeshúa: \"linaje escogido, real sacerdocio, nación santa, pueblo adquirido por Dios\".\n¡Nosotros también somos llamados a ser luz y bendición en nuestro colegio, familia y barrio!\nNo es un privilegio para presumir, sino una responsabilidad para servir con amor."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Los Diez Mandamientos con amor",
        "detail": "Dios habló todas estas palabras desde el monte Sinaí, entre truenos y fuego, pero con un propósito de amor: \"Yo soy el Señor tu Dios, que te saqué de la tierra de Egipto\" (Éx 20:2).\nLos primeros cuatro mandamientos nos enseñan a amar a Dios sobre todas las cosas; los otros seis, a amar al prójimo como a nosotros mismos.\nYeshúa dijo: \"No penséis que he venido para abrogar la ley o los profetas; no he venido para abrogar, sino para cumplir\" (Mateo 5:17).\nÉl nos muestra que los mandamientos no son reglas frías, sino la forma de vivir en libertad y bendición.\nEn Mateo 5:21-28, Yeshúa profundiza: no solo \"no matarás\", sino también no guardar enojo; no solo \"no adulterarás\", sino cuidar el corazón."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: El consejo de Jetró",
        "problemLatex": "Moisés juzgaba al pueblo desde la mañana hasta la noche. Jetró le aconsejó delegar en jueces capaces. Si Moisés atendía a 600 personas al día y delegaba a 10 jueces, ¿cuántas personas atendería cada juez si se repartieran por igual?",
        "stepsLatex": [
          "Dividimos el total de personas entre el número de jueces: $600 \\div 10 = 60$.",
          "Cada juez atendería 60 personas, y Moisés podría dedicarse a enseñar la Torá y descansar."
        ],
        "finalAnswerLatex": "Cada juez atendería $60$ personas."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria: Presupuesto para el Shabat",
        "problemLatex": "Una familia en Bolivia quiere preparar una cena especial de Shabat. Tienen Bs. 200. Compran pan trenzado (jalá) por Bs. 25, vino para kidush por Bs. 40, y velas por Bs. 10. Si quieren invitar a 3 amigos y gastar Bs. 15 por persona en comida adicional, ¿les alcanza el presupuesto? ¿Cuánto les sobra o falta?",
        "stepsLatex": [
          "Sumamos los gastos fijos: $25 + 40 + 10 = 75$ Bs.",
          "Calculamos el gasto para los 3 amigos: $3 \\times 15 = 45$ Bs.",
          "Sumamos todo: $75 + 45 = 120$ Bs.",
          "Restamos del presupuesto total: $200 - 120 = 80$ Bs."
        ],
        "finalAnswerLatex": "Sí les alcanza. Les sobran $80$ Bs. ¡Pueden compartir con alegría y aún ahorrar!"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Ver los mandamientos como reglas frías",
      "wrongLatex": "Pensar: \"Los Diez Mandamientos son solo una lista de prohibiciones para que no me divierta\".",
      "rightTitle": "Forma correcta: Ver los mandamientos como expresión de amor",
      "rightLatex": "Entender: \"Dios nos dio los mandamientos porque nos ama y quiere que vivamos en libertad, como un padre que cuida a sus hijos\".",
      "whyItHappens": "A veces olvidamos que la Torá comienza con \"Yo soy el Señor tu Dios, que te saqué de Egipto\", es decir, primero el amor y la liberación, luego la instrucción. Yeshúa nos recuerda que el amor es el centro de todo."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre Yitró (יִתְרוֹ)?",
      "options": [
        "Jetro (abundancia)",
        "Montaña sagrada",
        "Luz del mundo"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Muy bien! Yitró significa \"Jetro (abundancia)\", y nos recuerda la abundancia de sabiduría que trajo su consejo.",
      "retryFeedback": "Casi. Revisa el gráfico: Yitró (יִתְרוֹ) se traduce como \"Jetro (abundancia)\"."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué nos dice 1 Pedro 2:9-10 sobre los seguidores de Yeshúa?",
        "options": [
          "Que somos un reino de sacerdotes y nación santa",
          "Que debemos guardar solo los mandamientos sociales",
          "Que ya no necesitamos la Torá"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Exacto! Pedro nos llama linaje escogido, real sacerdocio, nación santa, pueblo adquirido por Dios.",
        "retryFeedback": "Vuelve a leer 1 Pedro 2:9-10: somos llamados a ser reino de sacerdotes y nación santa."
      }
    ],
    "funSuccessMessages": [
      "¡Jazak Ve'ematz! ¡Eres un campeón de la Torá!",
      "¡Yeshúa te da fuerzas para seguir adelante!",
      "¡Muy bien! Estás brillando como luz en tu colegio."
    ],
    "funErrorMessages": [
      "¡Ánimo! Equivocarse es parte de aprender. ¡Inténtalo de nuevo!",
      "No te preocupes, la Torá es un camino de crecimiento. ¡Sigue adelante!",
      "¡Tú puedes! Recuerda que el amor de Dios te acompaña siempre."
    ]
  },
  "parasha-18-mishpatim": {
    "topicId": "parasha-18-mishpatim",
    "realWorldHook": "¿Alguna vez en el colegio te tocó mediar en una pelea entre amigos o en tu casa tuviste que repartir la merienda en partes justas? ¡La Parashá Mishpatim es justo eso: el manual de Dios para vivir en justicia, cuidado y amor!",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué la Torá tiene tantas leyes sobre cosas cotidianas como préstamos, bueyes y extranjeros? ¿No es demasiado detalle?",
      "profeExplain": "¡Mira el gráfico, Mateo! La Parashá #18 se llama Mishpatim (מִשְׁפָּטִים), que significa 'Juicios / Ordenanzas', y abarca Éxodo 21:1–24:18. Ahí Dios no solo da reglas religiosas, sino también leyes civiles para que la justicia social, la protección al extranjero y al huérfano sean reales. Además, la Haftará (Jeremías 34:8–22; 33:25–26) y el Brit Hadashá (Mateo 5:38–48; Hebreos 9:18–22) nos muestran que todo apunta a Yeshúa y al Nuevo Pacto.",
      "mateoAha": "¡Aha! Entonces Mishpatim no es una lista fría de reglas, sino el amor de Dios hecho justicia concreta para todos, ¡y nos prepara para entender la sangre del pacto que Yeshúa cumplió!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2318+%C2%B7+SHEMOT+%28%C3%89XODO%29&title=Mishpatim+%C2%B7+%D7%9E%D6%B4%D7%A9%D6%B0%D7%81%D7%A4%D6%B8%D6%BC%D7%98%D6%B4%D7%99%D7%9D&left=%22Juicios+%2F+Ordenanzas%22&arrow=%F0%9F%93%9C&right=%C3%89xodo+21%3A1%E2%80%9324%3A18&footer=Haftar%C3%A1%3A+Jerem%C3%ADas+34%3A8%E2%80%9322%3B+33%3A25%E2%80%9326+%C2%B7+Brit+Hadash%C3%A1%3A+Mateo+5%3A38%E2%80%9348%3B+Hebreos+9%3A18%E2%80%9322",
    "visualDiagramCaption": "Parashá #18 Mishpatim (מִשְׁפָּטִים): \"Juicios / Ordenanzas\" — Éxodo 21:1–24:18 · Haftará: Jeremías 34:8–22; 33:25–26 · Brit Hadashá: Mateo 5:38–48; Hebreos 9:18–22.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El nombre Mishpatim: Juicios con corazón",
        "detail": "Mishpatim (מִשְׁפָּטִים) viene de la raíz שָׁפַט (shafat), que significa 'juzgar' o 'gobernar con justicia'.\nNo son reglas inventadas por hombres, sino ordenanzas del Rey del universo para que la vida en comunidad sea justa y amorosa.\nEn Bolivia, cuando en tu curso se hace una fila para recibir la merienda o se reparte la plata de una rifa, Mishpatim nos enseña a hacerlo con transparencia y sin favoritismos.\nDios no da estas leyes para agobiarnos, sino para protegernos y enseñarnos a amar al prójimo como a nosotros mismos."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Justicia social: extranjero, huérfano y pobre",
        "detail": "Éxodo 22:21-22 dice: 'No afligirás ni oprimirás al extranjero... a ninguna viuda ni huérfano afligiréis'.\nDios se identifica con los vulnerables: Él escucha el clamor del que no tiene voz.\nEn tu barrio o colegio, ¿hay alguien que es nuevo, que viene de otra ciudad o que está pasando un mal momento? Mishpatim te llama a ser su defensor, no su burlón.\nSi tienes Bs. 20 de mesada, puedes apartar Bs. 2 para ayudar a alguien que lo necesita, o compartir tu recreo con el que está solo. ¡La justicia se mide en acciones concretas!"
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Las tres fiestas de peregrinación y la sangre del pacto",
        "detail": "Éxodo 23:14-17 ordena celebrar tres fiestas al año: Panes Sin Levadura (Pesaj), Primicias (Shavuot) y Cosecha (Sukot).\nSon momentos para recordar que todo lo que tenemos viene de Dios y para compartir con los demás.\nLuego, en Éxodo 24:8, Moisés rocía la sangre del pacto sobre el pueblo diciendo: 'He aquí la sangre del pacto que YHVH ha hecho con vosotros'.\nEsa sangre prefigura la copa del Nuevo Pacto que Yeshúa instituyó en Mateo 26:28: 'Esta es mi sangre del nuevo pacto, que por muchos es derramada para perdón de los pecados'.\nHebreos 9:18-22 nos explica que sin derramamiento de sangre no hay perdón, y que Yeshúa es el mediador perfecto de ese pacto eterno."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: Préstamo justo",
        "problemLatex": "Un amigo te pide prestados Bs. 50 para comprar sus útiles. Según Mishpatim (Éx 22:25), ¿qué actitud debes tener al prestar?",
        "stepsLatex": [
          "1. Revisa tu corazón: prestas para ayudar, no para aprovecharte.",
          "2. No cobres intereses abusivos ni te aproveches de su necesidad.",
          "3. Acuerden una fecha clara y justa para devolver el dinero."
        ],
        "finalAnswerLatex": "Prestar con generosidad y sin usura, buscando el bien del prójimo."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria: El caso del extranjero en el aula",
        "problemLatex": "Llega un estudiante nuevo de otra ciudad a tu colegio. Algunos se burlan de su acento. Según Éxodo 22:21 y Mateo 5:38-48, ¿cómo debes actuar como discípulo de Yeshúa?",
        "stepsLatex": [
          "1. Recuerda que Israel también fue extranjero en Egipto: Dios nos llama a empatizar.",
          "2. No respondas con burla ni venganza, sino con amabilidad y defensa al oprimido.",
          "3. Invítalo a sentarse contigo, comparte tu merienda (quizás un pan con queso) y hazlo sentir parte del grupo.",
          "4. Ora por los que se burlan, como enseña Yeshúa en Mateo 5:44."
        ],
        "finalAnswerLatex": "Actuar con justicia y amor, protegiendo al extranjero y venciendo el mal con el bien."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Ver Mishpatim como reglas frías",
      "wrongLatex": "Pensar: 'Solo debo cumplir las leyes para que Dios no se enoje, pero no me importa cómo me siento ni cómo trato a los demás.'",
      "rightTitle": "Forma correcta: Leyes con amor y propósito",
      "rightLatex": "Entender: 'Cada mishpat es una expresión del amor de Dios; me llama a amar a mi prójimo con acciones concretas y a reflejar a Yeshúa.'",
      "whyItHappens": "A veces separamos la ley del amor, pero Yeshúa nos enseñó que toda la Torá se resume en amar a Dios y al prójimo (Mateo 22:37-40)."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre Mishpatim?",
      "options": [
        "Juicios / Ordenanzas",
        "Sacrificios / Ofrendas",
        "Cantos / Alabanzas"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Mishpatim significa 'Juicios / Ordenanzas', y son las leyes civiles que Dios dio para vivir en justicia.",
      "retryFeedback": "Pista: es la misma palabra que aparece en Éxodo 21:1, donde Dios da 'estos juicios'."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿A quiénes protege especialmente Mishpatim según Éxodo 22:21-22?",
        "options": [
          "A los ricos y poderosos",
          "Al extranjero, huérfano y viuda",
          "Solo a los sacerdotes"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Dios se identifica con los vulnerables y nos llama a defenderlos.",
        "retryFeedback": "Lee Éxodo 22:21-22: Dios menciona al extranjero, al huérfano y a la viuda."
      },
      {
        "prompt": "⚡ ¿Qué prefigura la sangre del pacto en Éxodo 24:8?",
        "options": [
          "La copa del Nuevo Pacto en la sangre de Yeshúa",
          "La construcción del Templo",
          "La fiesta de Sukot"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Correcto! Yeshúa dijo en Mateo 26:28: 'Esta es mi sangre del nuevo pacto'.",
        "retryFeedback": "Pista: Hebreos 9:18-22 conecta la sangre del pacto con el sacrificio perfecto de Yeshúa."
      }
    ],
    "funSuccessMessages": [
      "¡Jazak Ve'ematz! ¡Eres un campeón de la justicia bíblica!",
      "¡Excelente! Mishpatim ahora está grabado en tu corazón con amor.",
      "¡Muy bien! Estás aprendiendo a vivir el pacto con Yeshúa en lo cotidiano."
    ],
    "funErrorMessages": [
      "¡Ánimo! Vuelve a leer el paso y lo lograrás, ¡Dios te da sabiduría!",
      "No te desanimes, ¡los errores son escalones para aprender la Torá!",
      "¡Tranquilo! Respira, ora y vuelve a intentarlo, ¡Yeshúa te acompaña!"
    ]
  },
  "parasha-19-teruma": {
    "topicId": "parasha-19-teruma",
    "realWorldHook": "¿Alguna vez has ayudado a construir algo especial con tu familia o amigos, como una casita de madera o un rincón de oración? En esta parashá, Dios le pide al pueblo de Israel que traiga ofrendas voluntarias para construir el Mishkán, un lugar donde Él habitaría en medio de ellos. ¡Y lo mejor es que cada ofrenda era elevada con amor!",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué Dios quería que el pueblo le trajera oro, plata y telas para hacer un tabernáculo? ¿No es más fácil orar desde cualquier lugar?",
      "profeExplain": "¡Excelente pregunta, Mateo! En la parashá Terumá (תְּרוּמָה), que significa 'Ofrenda elevada', Dios le dice a Moisés que tome una ofrenda voluntaria de cada persona cuyo corazón lo impulse. Con esos materiales —oro, plata, bronce, telas, pieles, madera y aceite— se construyó el Mishkán, el santuario donde Dios habitaría en medio de Israel, tal como leemos en Éxodo 25:1–27:19. La Haftará (1 Reyes 5:26–6:13) nos muestra que Salomón también construyó un templo para Dios, y Hebreos 8:1–6; 9:1–11 nos enseña que Yeshúa es el verdadero sumo sacerdote del santuario celestial. Así que no es solo una lista de reglas, sino el deseo de Dios de estar cerca de su pueblo.",
      "mateoAha": "¡Aha! Entonces Terumá no es solo dar cosas, sino levantar el corazón hacia Dios para que Él viva entre nosotros. ¡Y Yeshúa es el cumplimiento de ese deseo!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2319+%C2%B7+SHEMOT+%28%C3%89XODO%29&title=Terum%C3%A1+%C2%B7+%D7%AA%D6%B0%D6%BC%D7%A8%D7%95%D6%BC%D7%9E%D6%B8%D7%94&left=%22Ofrenda+elevada%22&arrow=%F0%9F%93%9C&right=%C3%89xodo+25%3A1%E2%80%9327%3A19&footer=Haftar%C3%A1%3A+1+Reyes+5%3A26%E2%80%936%3A13+%C2%B7+Brit+Hadash%C3%A1%3A+Hebreos+8%3A1%E2%80%936%3B+9%3A1%E2%80%9311",
    "visualDiagramCaption": "Parashá #19 Terumá (תְּרוּמָה): \"Ofrenda elevada\" — Éxodo 25:1–27:19 · Haftará: 1 Reyes 5:26–6:13 · Brit Hadashá: Hebreos 8:1–6; 9:1–11.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Terumá: una ofrenda elevada y voluntaria",
        "detail": "La palabra hebrea תְּרוּמָה (Terumá) significa 'ofrenda elevada' o 'porción apartada'.\nNo era un impuesto obligatorio, sino una invitación: 'De todo hombre cuyo corazón le mueva a dar, tomaréis mi ofrenda' (Éx 25:2).\nDios quería que el pueblo diera con alegría, no por obligación.\nEn Bolivia, cuando damos nuestra mesada en Bs. para una causa de Dios, también lo hacemos con amor y no por presión.\nLa ofrenda elevada nos recuerda que todo lo que tenemos viene de Dios y lo elevamos a Él."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Los materiales del Mishkán y su significado",
        "detail": "El pueblo trajo oro, plata, bronce, telas de colores, lino fino, pieles de carnero teñidas de rojo, madera de acacia y aceite para el candelabro.\nCada material tenía un propósito específico en el diseño del Tabernáculo.\nEl oro representaba la realeza y la divinidad; la plata, la redención; el bronce, el juicio.\nLas telas y pieles mostraban la protección y la separación entre lo santo y lo común.\nLa madera de acacia era resistente y abundante en el desierto, símbolo de la humanidad que Dios transforma.\nTodo fue dado voluntariamente y con excelencia para la casa de Dios."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "El Arca, la Mesa y la Menorá: tres muebles sagrados",
        "detail": "El Arca del Pacto era un cofre de madera de acacia recubierto de oro, con dos querubines en la tapa. Dentro estaban las tablas de la Ley, el maná y la vara de Aarón.\nLa Mesa de los Panes de la Proposición tenía doce panes, representando a las doce tribus de Israel, siempre delante de Dios.\nLa Menorá era un candelabro de oro de siete brazos, que simbolizaba la luz de Dios y su presencia entre su pueblo.\nEstos muebles nos enseñan que Dios quiere estar en medio de nosotros, guiarnos con su Palabra, alimentarnos y alumbrarnos.\nYeshúa dijo: 'Yo soy la luz del mundo' (Jn 8:12), cumpliendo así el simbolismo de la Menorá."
      },
      {
        "badge": "4️⃣ Paso clave",
        "title": "Conexión con la Haftará, el Brit Hadashá y Yeshúa",
        "detail": "La Haftará (1 Reyes 5:26–6:13) nos cuenta cómo Salomón construyó el Templo en Jerusalén, siguiendo el modelo del Tabernáculo. Dios le prometió: 'Habitaré en medio de los hijos de Israel' (1 Rey 6:13).\nEn el Brit Hadashá, Hebreos 8:1–6; 9:1–11 explica que el Tabernáculo terrenal era una figura del santuario celestial, y que Yeshúa es el Sumo Sacerdote que ministra en el verdadero santuario.\nJuan 1:14 dice: 'Y el Verbo se hizo carne y habitó entre nosotros', usando la palabra 'tabernáculo'. Yeshúa es el Mishkán vivo, el lugar donde Dios habita entre los hombres.\nPor eso, Terumá no es solo historia antigua: nos invita a preparar nuestro corazón como un santuario para que Yeshúa more en nosotros."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: Ofrenda voluntaria",
        "problemLatex": "En la parashá Terumá, Dios pide una ofrenda voluntaria. Si un niño en Bolivia tiene Bs. 50 de mesada y decide dar Bs. 10 como ofrenda elevada, ¿qué porcentaje de su mesada está dando?",
        "stepsLatex": [
          "Identificamos la cantidad total: Bs. 50.",
          "Identificamos la ofrenda: Bs. 10.",
          "Calculamos el porcentaje: (10 / 50) × 100 = 20%."
        ],
        "finalAnswerLatex": "Está dando el 20% de su mesada como ofrenda elevada."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: Presupuesto para el Mishkán",
        "problemLatex": "Imagina que un grupo de jóvenes en Bolivia quiere construir una maqueta del Mishkán. Necesitan comprar madera de acacia por Bs. 120, tela fina por Bs. 80 y pintura dorada por Bs. 50. Si entre todos reunieron Bs. 300 en ofrendas voluntarias, ¿cuánto dinero les sobra después de las compras?",
        "stepsLatex": [
          "Sumamos los costos: 120 + 80 + 50 = Bs. 250.",
          "Restamos del total reunido: 300 - 250 = Bs. 50.",
          "El sobrante puede usarse para más materiales o para ayudar a alguien."
        ],
        "finalAnswerLatex": "Les sobran Bs. 50."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver solo reglas frías",
      "wrongLatex": "Pensar que Terumá es solo una lista de materiales y medidas sin relación con el amor de Dios.",
      "rightTitle": "Forma correcta: ver el corazón de Dios",
      "rightLatex": "Entender que Terumá es una invitación a dar voluntariamente para que Dios habite en medio de su pueblo, y que Yeshúa es el cumplimiento de ese deseo.",
      "whyItHappens": "A veces nos enfocamos en los detalles técnicos y olvidamos que detrás de cada mandato está el amor de Dios y su plan de salvación en Yeshúa."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa la palabra hebrea Terumá?",
      "options": [
        "Ofrenda elevada",
        "Tabernáculo portátil",
        "Ley escrita"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! Terumá significa 'ofrenda elevada', una porción que se aparta y se eleva para Dios con amor.",
      "retryFeedback": "Casi. Recuerda que Terumá se relaciona con levantar una ofrenda voluntaria para el Señor."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál de estos muebles del Mishkán tenía siete brazos y simbolizaba la luz de Dios?",
        "options": [
          "El Arca del Pacto",
          "La Menorá",
          "La Mesa de los Panes"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! La Menorá era el candelabro de siete brazos que representaba la luz y la presencia de Dios.",
        "retryFeedback": "Inténtalo de nuevo. Piensa en el candelabro de oro que alumbraba el lugar santo."
      },
      {
        "prompt": "⚡ ¿Qué nos enseña Hebreos 8:1–6 sobre Yeshúa en relación con el Tabernáculo?",
        "options": [
          "Que Yeshúa es el Sumo Sacerdote del santuario celestial",
          "Que el Tabernáculo terrenal ya no tiene importancia",
          "Que solo los sacerdotes pueden entrar al cielo"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Exacto! Yeshúa es nuestro Sumo Sacerdote que ministra en el verdadero santuario, del cual el terrenal era figura.",
        "retryFeedback": "Vuelve a leer Hebreos 8:1–6. Yeshúa cumple el rol de Sumo Sacerdote en el cielo."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Estás entendiendo el corazón de Terumá. ¡Jazak Ve'ematz!",
      "¡Muy bien! Dios se alegra cuando damos con corazón dispuesto.",
      "¡Felicidades! Yeshúa es el Mishkán vivo que habita entre nosotros."
    ],
    "funErrorMessages": [
      "¡No te desanimes! Vuelve a intentarlo, la Torá es un tesoro que se descubre paso a paso.",
      "¡Ánimo! Cada error es una oportunidad para aprender más de Dios.",
      "¡Sigue adelante! Recuerda que Terumá nos invita a elevar el corazón."
    ]
  },
  "parasha-20-tetzave": {
    "topicId": "parasha-20-tetzave",
    "realWorldHook": "¿Alguna vez te pidieron hacer algo y sonó a regla fría, pero en realidad era porque te querían mucho? En esta parashá, Dios le dice a Moshé: «Y mandarás»... ¡pero ese mandato es puro amor! Vamos a descubrir cómo el aceite, las vestiduras y el pectoral nos hablan de Yeshúa, nuestro Sumo Sacerdote que lleva tu nombre en su corazón.",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué Dios le dice a Moshé «Y mandarás» si suena a pura orden? ¿No es como cuando mi mamá me dice «ordená tu cuarto» y yo sé que es porque me ama?",
      "profeExplain": "¡Exacto, Mateo! Tetzavé (תְּצַוֶּה) significa «Y mandarás», y aparece en Éxodo 27:20–30:10. Ahí Dios manda traer aceite puro para la Menorá, hacer las vestiduras sagradas con el Efod y el Pectoral de 12 piedras, y consagrar a Aarón. Todo ese «mandato» es una carta de amor: Dios quiere estar cerca de su pueblo, y por eso instruye cada detalle. La Haftará (Ezequiel 43:10–27) y el Brit Hadashá (Hebreos 7:23–28; Filipenses 4:10–20) nos muestran que Yeshúa es el Sumo Sacerdote perfecto que cumple todo eso por nosotros.",
      "mateoAha": "¡Aha! Entonces «Y mandarás» no es una lista fría de reglas, sino el amor de Dios que nos enseña a vivir cerca de Él. ¡Yeshúa lleva nuestros nombres en su corazón!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2320+%C2%B7+SHEMOT+%28%C3%89XODO%29&title=Tetzav%C3%A9+%C2%B7+%D7%AA%D6%B0%D6%BC%D7%A6%D6%B7%D7%95%D6%B6%D6%BC%D7%94&left=%22Y+mandar%C3%A1s%22&arrow=%F0%9F%93%9C&right=%C3%89xodo+27%3A20%E2%80%9330%3A10&footer=Haftar%C3%A1%3A+Ezequiel+43%3A10%E2%80%9327+%C2%B7+Brit+Hadash%C3%A1%3A+Hebreos+7%3A23%E2%80%9328%3B+Filipenses+4%3A10%E2%80%9320",
    "visualDiagramCaption": "Parashá #20 Tetzavé (תְּצַוֶּה): \"Y mandarás\" — Éxodo 27:20–30:10 · Haftará: Ezequiel 43:10–27 · Brit Hadashá: Hebreos 7:23–28; Filipenses 4:10–20.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El aceite puro y la Menorá",
        "detail": "Dios le dijo a Moshé: «Y mandarás a los hijos de Israel que te traigan aceite puro de olivas machacadas para el alumbrado, para hacer arder continuamente la lámpara» (Éxodo 27:20).\n\nLa Menorá no se apagaba nunca: era señal de que la luz de Dios siempre está con su pueblo.\n\nEl aceite puro habla de un corazón limpio y del Ruaj HaKodesh (Espíritu Santo) que nos ilumina.\n\nYeshúa dijo: «Yo soy la luz del mundo» (Juan 8:12). ¡Él es la luz que nunca se apaga!\n\nHoy, en tu colegio o en tu casa, puedes ser una lucecita: decir la verdad, ser amable, ayudar sin que te lo pidan. ¡Eso es aceite puro para la Menorá!"
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Las vestiduras sagradas: Efod y Pectoral",
        "detail": "Dios mandó hacer vestiduras especiales para Aarón y sus hijos: el Efod, el Pectoral, la túnica, el turbante y el cinturón (Éxodo 28).\n\nEl Pectoral tenía 12 piedras preciosas, una por cada tribu de Israel, y estaban sobre el corazón del sumo sacerdote.\n\nEso significa que el sacerdote llevaba al pueblo ante Dios ¡siempre, sobre su corazón!\n\nCada piedra era distinta, pero todas estaban juntas en el mismo pectoral: así Dios nos ama a cada uno y nos une como familia.\n\nYeshúa, nuestro Sumo Sacerdote, lleva tu nombre sobre su corazón continuamente (Hebreos 7:25). ¡Nunca se olvida de ti!"
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "La consagración de Aarón y el altar del incienso",
        "detail": "Dios mandó consagrar a Aarón y a sus hijos con aceite de unción, sacrificios y siete días de preparación (Éxodo 29).\n\nTambién mandó hacer el altar del incienso, donde se quemaba perfume delante de Dios (Éxodo 30:1-10).\n\nEl incienso representa nuestras oraciones que suben a Dios como perfume agradable (Salmo 141:2).\n\nLa consagración nos recuerda que servir a Dios no es cualquier cosa: requiere preparación, obediencia y amor.\n\nHoy, cuando oras en tu cuarto o antes de un examen, tu oración es como ese incienso: sube al trono de Dios y Él la recibe con cariño."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: Contando las piedras del Pectoral",
        "problemLatex": "El Pectoral del sumo sacerdote tenía 12 piedras preciosas, una por cada tribu de Israel. Si cada piedra costaba 50 Bs. en el mercado de joyas, ¿cuánto costaba todo el Pectoral?",
        "stepsLatex": [
          "Número de piedras: 12",
          "Costo de cada piedra: 50 Bs.",
          "Multiplicamos: $12 \\times 50 = 600$"
        ],
        "finalAnswerLatex": "El Pectoral costaba 600 Bs. en total. ¡Y eso que era solo el valor de las piedras! Dios no escatimó en amor para llevar a su pueblo sobre el corazón."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria: Presupuesto para aceite de la Menorá",
        "problemLatex": "En la comunidad de tu barrio quieren preparar una actividad especial y necesitan aceite de oliva puro para una menorá. Cada frasco cuesta 35 Bs. y necesitan 8 frascos. Si tienen un presupuesto de 300 Bs., ¿les alcanza? ¿Cuánto les sobra o les falta?",
        "stepsLatex": [
          "Costo total: $8 \\times 35 = 280$ Bs.",
          "Presupuesto disponible: 300 Bs.",
          "Comparamos: $300 - 280 = 20$ Bs. sobrantes."
        ],
        "finalAnswerLatex": "Sí les alcanza, y les sobran 20 Bs. ¡Pueden comprar el aceite y aún les queda para una vela de Shabat! Así como el aceite puro se prepara con cuidado, nosotros también podemos administrar lo que Dios nos da con sabiduría."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Ver la Torá como reglas frías",
      "wrongLatex": "«Tetzavé es solo una lista de órdenes: trae aceite, haz vestiduras, consagra a Aarón... ¡qué aburrido!»",
      "rightTitle": "Forma correcta: Ver el amor detrás de cada mandato",
      "rightLatex": "«Tetzavé es el corazón de Dios diciendo: quiero estar cerca de ustedes; por eso les doy luz, vestiduras y un sacerdote que los represente. ¡Todo apunta a Yeshúa!»",
      "whyItHappens": "A veces leemos la Biblia como un manual de reglas y nos olvidamos de que cada mandato nace del amor de un Padre que quiere lo mejor para sus hijos."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre «Tetzavé»?",
      "options": [
        "Y mandarás",
        "Y amarás",
        "Y cantarás"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! Tetzavé (תְּצַוֶּה) significa «Y mandarás». Pero ese mandato es una expresión del amor de Dios, no una regla fría.",
      "retryFeedback": "Casi. Revisa el título de la parashá: viene de la raíz hebrea que significa «mandar». ¡Inténtalo otra vez!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué llevaba el sumo sacerdote sobre su corazón?",
        "options": [
          "Una lista de reglas",
          "Las 12 piedras con los nombres de las tribus de Israel",
          "Una corona de oro"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! El Pectoral tenía 12 piedras preciosas, una por cada tribu, y estaba sobre el corazón del sacerdote. Así Yeshúa lleva tu nombre sobre su corazón.",
        "retryFeedback": "Pista: el Pectoral tenía piedras preciosas y representaba a las tribus de Israel. ¡Vuelve a intentarlo!"
      },
      {
        "prompt": "⚡ ¿Qué nos enseña la Menorá con aceite puro?",
        "options": [
          "Que debemos apagar la luz para ahorrar",
          "Que la luz de Dios nunca se apaga y Yeshúa es la luz del mundo",
          "Que el aceite es solo para cocinar"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! La Menorá ardía continuamente, simbolizando que la luz de Dios siempre está con nosotros. Yeshúa dijo: «Yo soy la luz del mundo».",
        "retryFeedback": "Pista: la Menorá nunca se apagaba. ¿Qué significa eso para nosotros hoy? ¡Inténtalo de nuevo!"
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! ¡Estás brillando como la Menorá!",
      "¡Muy bien! ¡Yeshúa lleva tu nombre en su corazón y tú lo llevas en el tuyo!",
      "¡Genial! ¡Jazak Ve'ematz, sigue adelante con valentía!"
    ],
    "funErrorMessages": [
      "¡Ánimo! Hasta los sabios se equivocan a veces. ¡Vuelve a intentarlo!",
      "¡No te rindas! La Torá es un tesoro que se descubre paso a paso.",
      "¡Tranquilo! Dios te ama y te ayuda a aprender. ¡Inténtalo otra vez!"
    ]
  },
  "parasha-21-ki-tisa": {
    "topicId": "parasha-21-ki-tisa",
    "realWorldHook": "¿Alguna vez te pidieron en el colegio una lista de todos los estudiantes para una actividad especial? ¡Cada uno tenía que dar algo, aunque sea poquito, para que todos participaran! En la Parashá Ki Tisá, Dios pide un censo muy especial: cada persona da medio siclo, no para comprar nada, sino para recordar que todos somos iguales ante Él y que Él nos cuida.",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué Dios pide que cada uno dé medio siclo cuando se hace el censo? ¿No es como una lista de reglas frías?",
      "profeExplain": "¡Qué buena pregunta, Mateo! Mira el gráfico: dice \"Ki Tisá · כִּי תִשָּׂא\" que significa \"Cuando tomes cuenta\", y apunta a Éxodo 30:11–34:35. Ese medio siclo no era un impuesto cualquiera: era un recordatorio de que todos, ricos y pobres, valemos lo mismo ante Dios y que Él nos redime. Además, la Haftará (1 Reyes 18:1–39) y el Brit Hadashá (2 Corintios 3:7–18; Lucas 11:14–20) nos muestran que Dios no quiere reglas frías, sino corazones que lo buscan con amor y confianza.",
      "mateoAha": "¡Aha! Entonces Ki Tisá no es solo una lista de reglas, sino una invitación a recordar que Dios nos cuenta a todos por igual y quiere un corazón dispuesto, como el de Yeshúa que intercede por nosotros."
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2321+%C2%B7+SHEMOT+%28%C3%89XODO%29&title=Ki+Tis%C3%A1+%C2%B7+%D7%9B%D6%B4%D6%BC%D7%99+%D7%AA%D6%B4%D7%A9%D6%B8%D6%BC%D7%82%D7%90&left=%22Cuando+tomes+cuenta%22&arrow=%F0%9F%93%9C&right=%C3%89xodo+30%3A11%E2%80%9334%3A35&footer=Haftar%C3%A1%3A+1+Reyes+18%3A1%E2%80%9339+%C2%B7+Brit+Hadash%C3%A1%3A+2+Corintios+3%3A7%E2%80%9318%3B+Lucas+11%3A14%E2%80%9320",
    "visualDiagramCaption": "Parashá #21 Ki Tisá (כִּי תִשָּׂא): \"Cuando tomes cuenta\" — Éxodo 30:11–34:35 · Haftará: 1 Reyes 18:1–39 · Brit Hadashá: 2 Corintios 3:7–18; Lucas 11:14–20.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El medio siclo: todos iguales ante Dios",
        "detail": "En Éxodo 30:11-16, Dios le dice a Moisés que cuando haga el censo de los hijos de Israel, cada uno dará un rescate por su vida: medio siclo.\nNo importa si eras rico o pobre, todos daban exactamente lo mismo.\nEsto enseñaba que ante Dios todos tenemos el mismo valor y que nuestra vida necesita redención.\nHoy, en Bolivia, cuando en el colegio hacemos una colecta para ayudar a un compañero, todos aportamos algo, aunque sea poquito, y así recordamos que juntos somos familia."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "El Shabat: señal perpetua de confianza",
        "detail": "Dios le recuerda a Moisés que el Shabat es una señal entre Él y su pueblo para siempre (Éxodo 31:12-17).\nGuardar el Shabat no es solo descansar, sino confiar en que Dios provee y que nosotros no somos máquinas de trabajar.\nEs un día para estar con la familia, orar, estudiar la Torá y alegrarnos.\nEn Bolivia, aunque el ritmo de la semana sea fuerte, el Shabat nos invita a frenar, compartir una comida especial y recordar que Dios es nuestro Creador."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "El becerro de oro y la intercesión de Moisés",
        "detail": "Mientras Moisés estaba en el monte Sinaí, el pueblo se impacientó e hizo un becerro de oro para adorarlo (Éxodo 32).\nDios se enojó muchísimo, pero Moisés intercedió por el pueblo, ofreciendo incluso su propia vida para que fueran perdonados.\nMoisés subió de nuevo al monte y Dios le reveló sus 13 atributos de misericordia (Éxodo 34:6-7): Dios es compasivo, clemente, lento para la ira y grande en amor.\nAsí como Moisés intercedió, Yeshúa HaMashíaj intercede por nosotros ante el Padre, ofreciendo su vida para salvarnos."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: el medio siclo y la igualdad",
        "problemLatex": "En la antigüedad, un siclo equivalía a unos 11 gramos de plata. Si cada israelita debía dar medio siclo, ¿cuántos gramos de plata daba cada uno?",
        "stepsLatex": [
          "Un siclo = 11 gramos de plata.",
          "Medio siclo = 11 ÷ 2 = 5.5 gramos.",
          "Cada persona daba 5.5 gramos de plata, sin importar si era rico o pobre."
        ],
        "finalAnswerLatex": "Cada israelita daba 5.5 gramos de plata (medio siclo)."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: el censo y la colecta",
        "problemLatex": "Imagina que en tu comunidad hay 120 personas y cada una da medio siclo. Si un siclo equivale a 20 Bs., ¿cuánto dinero se recauda en total?",
        "stepsLatex": [
          "Cada persona da medio siclo = 20 Bs. ÷ 2 = 10 Bs.",
          "Total de personas = 120.",
          "Recaudación total = 120 × 10 Bs. = 1200 Bs."
        ],
        "finalAnswerLatex": "Se recaudan 1200 Bs. en total."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver la Torá como reglas frías",
      "wrongLatex": "Pensar que Ki Tisá es solo una lista de mandamientos sin amor, como si Dios solo quisiera nuestro dinero o nuestras acciones externas.",
      "rightTitle": "Forma correcta: la Torá revela el corazón de Dios",
      "rightLatex": "Entender que cada mandamiento, como el medio siclo o el Shabat, es una invitación a confiar en Dios, a recordar que Él nos redime y a vivir en comunidad con amor.",
      "whyItHappens": "A veces leemos la Biblia como un manual de reglas y olvidamos que detrás de cada mandato está el corazón amoroso de Dios y la obra de Yeshúa que nos acerca a Él."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre Ki Tisá?",
      "options": [
        "Cuando tomes cuenta",
        "Cuando hagas sacrificios",
        "Cuando guardes el Shabat"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Ki Tisá (כִּי תִשָּׂא) significa \"Cuando tomes cuenta\", y nos recuerda que Dios nos cuenta a todos por igual.",
      "retryFeedback": "Casi... Revisa el título de la parashá: Ki Tisá se traduce como \"Cuando tomes cuenta\". ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué hizo Moisés cuando el pueblo pecó con el becerro de oro?",
        "options": [
          "Se enojó y los abandonó",
          "Intercedió por el pueblo ofreciendo su vida",
          "Hizo otro becerro de oro"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Moisés intercedió por el pueblo, reflejando a Yeshúa que intercede por nosotros.",
        "retryFeedback": "Pista: Moisés amó al pueblo y pidió perdón a Dios por ellos. ¡Vuelve a intentarlo!"
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Estás aprendiendo a ver el amor de Dios en cada mandamiento. ¡Jazak Ve'ematz!",
      "¡Muy bien! Ki Tisá nos enseña que todos somos iguales ante Dios y que Él siempre nos da una segunda oportunidad.",
      "¡Genial! Recuerda que Yeshúa intercede por nosotros como Moisés lo hizo por Israel."
    ],
    "funErrorMessages": [
      "¡Ánimo! No te preocupes, repasa el paso y verás que todo tiene sentido. ¡Tú puedes!",
      "Casi lo tienes. Recuerda que la Torá no es una lista fría, sino el corazón de Dios para nosotros. ¡Sigue adelante!",
      "No pasa nada, vuelve a intentarlo. Dios es compasivo y lento para la ira, ¡igual que nos enseña Ki Tisá!"
    ]
  },
  "parasha-22-vayakhel": {
    "topicId": "parasha-22-vayakhel",
    "realWorldHook": "¿Alguna vez has juntado Bs. con tus amigos para un regalo sorpresa? ¡Qué alegría cuando todos dan con amor! En esta parashá, el pueblo de Israel hizo algo parecido: juntaron oro, plata y telas para construir un lugar donde Dios viviría entre ellos. ¡Y todo fue voluntario y con el corazón contento!",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué Dios pidió que todos trajeran cosas para el Tabernáculo? ¿No bastaba con que Moisés lo hiciera solo?",
      "profeExplain": "¡Excelente pregunta, Mateo! La parashá se llama Vayakhel, que significa 'Y congregó', porque Moisés reunió a todo el pueblo, no solo a los líderes. En Éxodo 35:1–38:20 vemos que Dios quería que cada persona participara con generosidad voluntaria, desde el que tenía oro hasta el que tenía pelo de cabra. Así, todos juntos edificaron la morada de Dios, y Bezalel fue lleno del Espíritu para dirigir la obra. La Haftará (1 Reyes 7:40–50) y el Brit Hadashá (2 Corintios 9:6–15; Hebreos 9:1–11) nos recuerdan que Dios ama al dador alegre y que Yeshúa es el verdadero Tabernáculo entre nosotros.",
      "mateoAha": "¡Aha! Entonces Vayakhel me enseña que Dios no quiere que yo solo escuche, sino que participe con alegría y generosidad, usando los dones que Él me dio, como Bezalel. ¡Y todo apunta a Yeshúa, que vino a habitar entre nosotros!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2322+%C2%B7+SHEMOT+%28%C3%89XODO%29&title=Vayakhel+%C2%B7+%D7%95%D6%B7%D7%99%D6%B7%D6%BC%D7%A7%D6%B0%D7%94%D6%B5%D7%9C&left=%22Y+congreg%C3%B3%22&arrow=%F0%9F%93%9C&right=%C3%89xodo+35%3A1%E2%80%9338%3A20&footer=Haftar%C3%A1%3A+1+Reyes+7%3A40%E2%80%9350+%C2%B7+Brit+Hadash%C3%A1%3A+2+Corintios+9%3A6%E2%80%9315%3B+Hebreos+9%3A1%E2%80%9311",
    "visualDiagramCaption": "Parashá #22 Vayakhel (וַיַּקְהֵל): \"Y congregó\" — Éxodo 35:1–38:20 · Haftará: 1 Reyes 7:40–50 · Brit Hadashá: 2 Corintios 9:6–15; Hebreos 9:1–11.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El Shabat: descanso y congregación",
        "detail": "La parashá comienza con Moisés reuniendo a toda la congregación de Israel (Éxodo 35:1).\nAntes de hablar de la construcción, Dios recuerda el mandamiento del Shabat: seis días trabajarás, pero el séptimo será santo para ustedes.\nEl Shabat no es una carga, sino un regalo: un día para descansar, adorar y estar con la familia y la comunidad.\nEn Bolivia, el Shabat puede ser un tiempo especial para dejar el celular, compartir una comida con la familia y recordar que Dios nos creó y nos ama.\nYeshúa también guardó el Shabat y nos enseña que Él es el Señor del Shabat (Marcos 2:28)."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Generosidad voluntaria: cada corazón dispuesto",
        "detail": "Moisés pidió al pueblo que trajeran ofrendas para el Tabernáculo: oro, plata, bronce, telas, pieles, aceite y especias (Éxodo 35:5-9).\nLa clave es que debían traer 'de corazón dispuesto', no por obligación.\nEl pueblo respondió con tanta generosidad que tuvieron que detener las ofrendas porque sobraba (Éxodo 36:5-7).\nEsto nos enseña que Dios valora la actitud del corazón más que la cantidad.\nEn nuestra vida diaria, podemos dar de nuestra mesada en Bs., compartir nuestros útiles escolares o ayudar a un amigo necesitado con alegría, sin esperar nada a cambio.\nEl Brit Hadashá lo confirma: 'Dios ama al dador alegre' (2 Corintios 9:7)."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Bezalel: lleno del Espíritu para servir",
        "detail": "Dios escogió a Bezalel, hijo de Uri, de la tribu de Judá, y lo llenó del Espíritu de Dios con sabiduría, entendimiento y conocimiento para toda clase de obra (Éxodo 35:30-31).\nTambién eligió a Aholiab y a otros artesanos para trabajar juntos.\nEl Espíritu de Dios no solo está para hablar o profetizar, sino también para dar habilidades artísticas, técnicas y de liderazgo.\nSi te gusta dibujar, construir, programar, cocinar o enseñar, ¡esos dones pueden ser usados para la gloria de Dios!\nYeshúa, el Hijo de Dios, fue lleno del Espíritu sin medida (Juan 3:34) y nos da dones para edificar su cuerpo, la comunidad de fe.\nLa Haftará (1 Reyes 7:40-50) muestra a Hiram, un artesano hábil, trabajando en el templo de Salomón, recordándonos que Dios usa personas con talentos para su obra."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: Ofrenda voluntaria",
        "problemLatex": "En la clase de la escuela dominical, 5 niños deciden juntar Bs. para comprar una Biblia de regalo para un amigo. Cada uno da lo que puede: Ana da Bs. 10, Beto Bs. 5, Carlos Bs. 8, Daniel Bs. 12 y Ester Bs. 5. ¿Cuánto juntaron en total?",
        "stepsLatex": [
          "Sumamos las ofrendas: 10 + 5 + 8 + 12 + 5",
          "10 + 5 = 15; 15 + 8 = 23; 23 + 12 = 35; 35 + 5 = 40",
          "El total es Bs. 40"
        ],
        "finalAnswerLatex": "Juntaron Bs. 40 en total. ¡Cada uno dio con alegría!"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: Presupuesto para el Tabernáculo",
        "problemLatex": "Imagina que tu grupo de jóvenes quiere construir una maqueta del Tabernáculo. Necesitan comprar materiales: madera por Bs. 150, telas por Bs. 80 y pintura por Bs. 70. Si 10 jóvenes aportan Bs. 30 cada uno, ¿les alcanza? ¿Cuánto sobra o falta?",
        "stepsLatex": [
          "Costo total: 150 + 80 + 70 = Bs. 300",
          "Aporte total: 10 × 30 = Bs. 300",
          "Comparación: 300 - 300 = Bs. 0",
          "Les alcanza exactamente, no sobra ni falta."
        ],
        "finalAnswerLatex": "Sí, les alcanza justo: Bs. 300. ¡Qué buena organización, como Bezalel!"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Ver la parashá como una lista fría de reglas",
      "wrongLatex": "Pensar: 'Vayakhel solo son instrucciones de construcción y reglas del Shabat, sin amor ni relación con Dios.'",
      "rightTitle": "Forma correcta: Ver el amor de Dios y la obra de Yeshúa",
      "rightLatex": "Entender: 'Vayakhel muestra un Dios que desea habitar con su pueblo y que nos invita a participar con generosidad y dones del Espíritu, todo apuntando a Yeshúa, el Tabernáculo viviente.'",
      "whyItHappens": "A veces leemos la Biblia solo como un manual de reglas y olvidamos que cada mandato nace del amor de Dios y nos prepara para conocer a Yeshúa."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre 'Vayakhel'?",
      "options": [
        "Y congregó",
        "Y construyó",
        "Y descansó"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Vayakhel significa 'Y congregó', porque Moisés reunió a todo el pueblo para participar en la obra de Dios.",
      "retryFeedback": "Casi. Recuerda que la parashá empieza con Moisés reuniendo a la congregación. ¿Qué palabra describe eso?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Quién fue lleno del Espíritu para dirigir la construcción del Tabernáculo?",
        "options": [
          "Moisés",
          "Bezalel",
          "Aarón"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Bezalel fue lleno del Espíritu de Dios con sabiduría y habilidad para toda la obra.",
        "retryFeedback": "Pista: Dios escogió a un artesano de la tribu de Judá. Su nombre empieza con B."
      },
      {
        "prompt": "⚡ ¿Qué nos enseña el Brit Hadashá sobre dar?",
        "options": [
          "Que debemos dar solo si nos sobra",
          "Que Dios ama al dador alegre",
          "Que solo los ricos deben dar"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! 2 Corintios 9:7 dice que Dios ama al dador alegre, no al que da por obligación.",
        "retryFeedback": "Vuelve a leer 2 Corintios 9:6-15. Allí se menciona cómo debe ser la actitud al dar."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Estás construyendo tu fe con sabiduría como Bezalel. ¡Jazak Ve'ematz!",
      "¡Muy bien! Cada paso que das con alegría edifica la morada de Dios en tu corazón.",
      "¡Genial! Yeshúa se alegra cuando participas con generosidad y amor."
    ],
    "funErrorMessages": [
      "¡Ánimo! Equivocarse es parte de aprender. Vuelve a intentarlo con calma.",
      "No te preocupes, repasa el paso y verás que pronto lo entenderás. ¡Tú puedes!",
      "Recuerda: Dios nos ama y nos ayuda a crecer. ¡Sigue adelante!"
    ]
  },
  "parasha-23-pekudei": {
    "topicId": "parasha-23-pekudei",
    "realWorldHook": "¿Alguna vez has tenido que rendir cuentas de tu mesada o del dinero que te dieron para una compra en el colegio? En la Parashá Pekudei, el pueblo de Israel hace una rendición de cuentas súper transparente de todo el oro, la plata y el bronce que usaron para construir el Tabernáculo. ¡Y lo mejor es que al final, la Gloria de Dios llena el santuario!",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué la Torá dedica tanto espacio a contar cuánto oro y plata se usó? ¿No es solo una lista aburrida?",
      "profeExplain": "¡Mateo, qué buena pregunta! Mira el gráfico: dice 'Pekudei · פְקוּדֵי', que significa 'Cuentas / Registros', y abarca Éxodo 38:21–40:38. No es una lista fría: es la prueba de que el pueblo fue honesto y generoso con lo que Dios les pidió. Además, la Haftará (1 Reyes 7:51–8:21) y el Brit Hadashá (Apocalipsis 15:5–8; Juan 1:14) nos muestran que cuando la obra se hace según el diseño divino, la presencia del Eterno llena el santuario, como pasó con Yeshúa, el Verbo hecho carne.",
      "mateoAha": "¡Aha! Entonces Pekudei no es solo contar monedas, sino mostrar que cuando somos transparentes y obedientes, Dios mismo viene a habitar entre nosotros. ¡Qué emocionante!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2323+%C2%B7+SHEMOT+%28%C3%89XODO%29&title=Pekudei+%C2%B7+%D7%A4%D6%B0%D7%A7%D7%95%D6%BC%D7%93%D6%B5%D7%99&left=%22Cuentas+%2F+Registros%22&arrow=%F0%9F%93%9C&right=%C3%89xodo+38%3A21%E2%80%9340%3A38&footer=Haftar%C3%A1%3A+1+Reyes+7%3A51%E2%80%938%3A21+%C2%B7+Brit+Hadash%C3%A1%3A+Apocalipsis+15%3A5%E2%80%938%3B+Juan+1%3A14",
    "visualDiagramCaption": "Parashá #23 Pekudei (פְקוּדֵי): \"Cuentas / Registros\" — Éxodo 38:21–40:38 · Haftará: 1 Reyes 7:51–8:21 · Brit Hadashá: Apocalipsis 15:5–8; Juan 1:14.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El nombre de la Parashá: Pekudei",
        "detail": "Pekudei (פְקוּדֵי) viene de la raíz hebrea פקד, que significa 'contar, registrar, visitar'.\nEn Éxodo 38:21 leemos: 'Estas son las cuentas del Tabernáculo, el Tabernáculo del Testimonio, que fueron contadas por mandato de Moisés'.\nNo es una simple lista: es un acto de transparencia y responsabilidad delante de Dios y del pueblo.\nAsí como cuando en el colegio te piden rendir cuentas de la plata que te dieron para una excursión, aquí se rinde cuentas de cada material usado en la casa de Dios."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Los materiales y la generosidad del pueblo",
        "detail": "Se registró todo el oro, la plata y el bronce que el pueblo ofrendó voluntariamente.\nEl oro se usó para el Arca, el propiciatorio, los querubines, el candelabro, los utensilios, etc.\nLa plata se usó para las bases del santuario y las columnas.\nEl bronce para el altar del holocausto, la rejilla, los utensilios y el atrio.\nTodo fue dado con corazón generoso, no por obligación, sino por amor a Dios.\nEsto nos enseña que Dios valora la transparencia y la generosidad, no solo el dinero en sí."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "El levantamiento del Tabernáculo en Nisán",
        "detail": "En Éxodo 40:1-2 Dios le dice a Moisés: 'En el día primero del mes primero levantarás el Tabernáculo del Testimonio'.\nEse mes es Nisán, el mes de la redención (Pésaj).\nMoisés levantó el Tabernáculo exactamente como Dios lo había mandado: cada tabla, cada cortina, cada utensilio en su lugar.\nLa obediencia detallada muestra amor y respeto por la presencia de Dios.\nCuando terminaron la obra, la nube cubrió el Tabernáculo y la Gloria (Kavod) de Adonai llenó el santuario (Éxodo 40:34-35).\n¡Qué momento tan emocionante! Dios mismo vino a habitar entre su pueblo."
      },
      {
        "badge": "4️⃣ Paso clave",
        "title": "Conexión con la Haftará y el Brit Hadashá",
        "detail": "La Haftará (1 Reyes 7:51–8:21) nos cuenta que cuando Salomón terminó de construir el Templo, trajo las cosas consagradas por David y la Gloria de Dios llenó la casa.\nEn el Brit Hadashá, Apocalipsis 15:5-8 muestra el santuario celestial lleno de la gloria de Dios, y Juan 1:14 nos dice que 'el Verbo se hizo carne y habitó entre nosotros, y vimos su gloria'.\nYeshúa es el Tabernáculo perfecto: en Él, Dios vino a vivir entre nosotros.\nAsí como la Gloria llenó el Tabernáculo, el Espíritu de Yeshúa quiere llenar tu vida cuando le abres tu corazón."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: Transparencia en las cuentas",
        "problemLatex": "Imagina que en tu grupo juvenil de Bolivia recolectaron Bs. 1200 para una actividad. Si gastaron Bs. 850, ¿cuánto queda y cómo lo reportarías?",
        "stepsLatex": [
          "Total recolectado: Bs. 1200",
          "Gastado: Bs. 850",
          "Restante: $1200 - 850 = 350$ Bs.",
          "Reporte transparente: 'Recolectamos Bs. 1200, gastamos Bs. 850, quedan Bs. 350 para la próxima actividad'."
        ],
        "finalAnswerLatex": "Quedan Bs. 350 y se reporta con claridad, como en Pekudei."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: Generosidad y obediencia",
        "problemLatex": "En la construcción del Tabernáculo se usaron 29 talentos y 730 siclos de oro (Éxodo 38:24). Si un talento equivale a 3000 siclos, ¿cuántos siclos de oro se usaron en total? (Redondea a siclos enteros).",
        "stepsLatex": [
          "1 talento = 3000 siclos",
          "29 talentos = $29 \\times 3000 = 87000$ siclos",
          "Sumamos los 730 siclos: $87000 + 730 = 87730$ siclos",
          "Total de siclos de oro: 87730"
        ],
        "finalAnswerLatex": "Se usaron 87,730 siclos de oro, todo registrado con transparencia."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Ver la Torá como una lista fría de reglas",
      "wrongLatex": "Pensar: 'Pekudei es solo un montón de números y materiales, no tiene nada que ver con amar a Dios ni con Yeshúa'.",
      "rightTitle": "Forma correcta: La Torá revela el amor de Dios y apunta a Yeshúa",
      "rightLatex": "Entender: 'Pekudei muestra la transparencia, la generosidad y la obediencia que agradan a Dios, y todo el Tabernáculo nos habla de Yeshúa, en quien la Gloria de Dios habita entre nosotros'.",
      "whyItHappens": "A veces leemos la Biblia como si fuera un libro de historia o de matemáticas, pero cada detalle está inspirado para enseñarnos el carácter de Dios y su plan de redención en Yeshúa."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre 'Pekudei'?",
      "options": [
        "Cuentas / Registros",
        "Luz / Lámpara",
        "Desierto / Prueba"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Pekudei significa 'Cuentas / Registros' y nos enseña la importancia de la transparencia.",
      "retryFeedback": "Casi. Revisa el título de la Parashá: viene de la raíz que significa contar o registrar."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué llenó el Tabernáculo cuando Moisés terminó de levantarlo?",
        "options": [
          "Una gran multitud",
          "La Gloria (Kavod) de Adonai",
          "Un ejército de ángeles"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! La nube y la Gloria de Dios llenaron el santuario, mostrando su presencia.",
        "retryFeedback": "Vuelve a leer Éxodo 40:34-35: la nube cubrió el Tabernáculo y la Gloria de Adonai lo llenó."
      },
      {
        "prompt": "⚡ ¿En qué libro del Brit Hadashá se dice que el Verbo se hizo carne y habitó entre nosotros?",
        "options": [
          "Apocalipsis",
          "Juan",
          "1 Reyes"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! Juan 1:14 nos muestra a Yeshúa como el Tabernáculo vivo.",
        "retryFeedback": "Pista: es el mismo libro que dice 'En el principio era el Verbo'."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Estás aprendiendo a ser transparente como en Pekudei. ¡Jazak Ve'ematz!",
      "¡Muy bien! La Gloria de Dios quiere llenar tu vida. ¡Sigue así!"
    ],
    "funErrorMessages": [
      "¡No te desanimes! Vuelve a revisar el texto y lo lograrás. ¡Ánimo!",
      "¡Casi lo tienes! Recuerda que Pekudei nos enseña a ser honestos y detallistas. ¡Inténtalo otra vez!"
    ]
  },
  "parasha-24-vayikra": {
    "topicId": "parasha-24-vayikra",
    "realWorldHook": "¿Alguna vez te llamaron por tu nombre y sentiste que era importante? En Bolivia, cuando tu mamá te llama para comer, o tu profe te llama al pizarrón, algo dentro de ti se mueve. Así empieza Vayikrá: Dios llama a Moisés por su nombre, y le enseña cómo acercarse a Él con amor.",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué Dios llama a Moisés justo antes de dar tantas reglas sobre ofrendas? ¿No es un poco raro?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: dice 'Vayikrá · וַיִּקְרָא' que significa 'Y llamó', y a la derecha 'Levítico 1:1–5:26'. Eso nos muestra que Dios no empieza con una lista fría, sino con una llamada personal. Como dice la Haftará en Isaías 43:21–44:23, Él nos formó para alabanza, y en Hebreos 10:1–14 y Romanos 12:1–2 vemos que todo apunta a Yeshúa.",
      "mateoAha": "¡Aha! Entonces Vayikrá no es solo reglas: es Dios llamándome por mi nombre para acercarme a Él con amor, y cada ofrenda me recuerda a Yeshúa."
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2324+%C2%B7+VAYIKR%C3%81+%28LEV%C3%8DTICO%29&title=Vayikr%C3%A1+%C2%B7+%D7%95%D6%B7%D7%99%D6%B4%D6%BC%D7%A7%D6%B0%D7%A8%D6%B8%D7%90&left=%22Y+llam%C3%B3%22&arrow=%F0%9F%93%9C&right=Lev%C3%ADtico+1%3A1%E2%80%935%3A26&footer=Haftar%C3%A1%3A+Isa%C3%ADas+43%3A21%E2%80%9344%3A23+%C2%B7+Brit+Hadash%C3%A1%3A+Hebreos+10%3A1%E2%80%9314%3B+Romanos+12%3A1%E2%80%932",
    "visualDiagramCaption": "Parashá #24 Vayikrá (וַיִּקְרָא): \"Y llamó\" — Levítico 1:1–5:26 · Haftará: Isaías 43:21–44:23 · Brit Hadashá: Hebreos 10:1–14; Romanos 12:1–2.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El nombre Vayikrá: Dios te llama",
        "detail": "Vayikrá (וַיִּקְרָא) significa 'Y llamó'.\nDios llamó a Moisés desde la tienda de reunión.\nNo es un grito lejano: es una invitación personal.\nAsí como tu profe te llama por tu nombre en el colegio, Dios te llama a ti.\nÉl quiere que te acerques, no que te escondas.\nPor eso la Torá empieza con una llamada antes de las instrucciones."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Korban: la palabra clave es 'acercarse'",
        "detail": "Korban (קָרְבָּן) viene de la raíz karav, que significa 'acercarse'.\nNo es un simple regalo: es un puente para acercarte a Dios.\nLas 5 clases de ofrendas son:\n1) Holocausto (Olah): entrega total.\n2) Ofrenda de cereal (Minjá): lo sencillo y cotidiano.\n3) Ofrenda de paz (Shelamim): comunión y gratitud.\n4) Ofrenda por el pecado (Jatat): limpieza y perdón.\n5) Ofrenda por la culpa (Asham): reparar el daño.\nCada una enseña un aspecto de cómo volver a Dios."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Yeshúa: la entrega perfecta que todas apuntan",
        "detail": "Hebreos 10:1–14 dice que la Torá tiene sombra de lo bueno que venía.\nLos korbanot no salvaban por sí solos: señalaban a Yeshúa.\nÉl es el Holocausto perfecto: entrega total.\nÉl es la Minjá: vida sencilla y obediente.\nÉl es la Paz: nos reconcilia con Dios.\nÉl es el Pecado y la Culpa: carga nuestro error y repara.\nRomanos 12:1–2 nos invita a responder: ofrecer nuestro cuerpo como sacrificio vivo.\nEso es acercarse de verdad, como dice Vayikrá."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: reconocer el korban",
        "problemLatex": "Un chico lleva su mesada de Bs. 50 al templo para una ofrenda de paz. ¿Qué está haciendo según Vayikrá?",
        "stepsLatex": [
          "La ofrenda de paz (Shelamim) expresa gratitud y comunión con Dios.",
          "El chico no solo da dinero: busca acercarse a Dios con un corazón agradecido.",
          "Korban significa 'acercarse', así que su acción es un puente de amor."
        ],
        "finalAnswerLatex": "Está presentando una ofrenda de paz (Shelamim) para acercarse a Dios con gratitud."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: aplicar Vayikrá a la vida diaria",
        "problemLatex": "En el colegio, un compañero rompió sin querer el cuaderno de otro y quiere reparar el daño. ¿Qué ofrenda de Vayikrá se parece más a lo que debe hacer, y cómo lo conecta con Yeshúa?",
        "stepsLatex": [
          "La ofrenda por la culpa (Asham) enseña a reparar el daño y compensar.",
          "El compañero debe pedir perdón y reponer el cuaderno (por ejemplo, comprar uno nuevo de Bs. 15).",
          "Yeshúa es nuestra Asham perfecta: Él reparó nuestro daño ante Dios.",
          "Nosotros respondemos como Romanos 12:1–2: ofreciendo nuestra vida para hacer el bien."
        ],
        "finalAnswerLatex": "Debe actuar como una ofrenda por la culpa (Asham): pedir perdón y reparar el daño, imitando a Yeshúa que nos reconcilió con Dios."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver Vayikrá como reglas frías",
      "wrongLatex": "Pensar: 'Vayikrá es solo una lista de sacrificios y reglas sin amor, no tiene nada que ver conmigo ni con Yeshúa.'",
      "rightTitle": "Forma correcta: Vayikrá es una invitación a acercarse",
      "rightLatex": "Entender: 'Vayikrá significa Y llamó; cada korban es una forma de acercarse a Dios, y todo apunta a Yeshúa, quien nos acerca al Padre.'",
      "whyItHappens": "Porque leemos rápido y nos quedamos con la superficie, olvidando que la Torá es la voz amorosa de Dios que nos llama por nombre."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa la palabra hebrea Vayikrá?",
      "options": [
        "Y llamó",
        "Y sacrificó",
        "Y caminó"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Vayikrá (וַיִּקְרָא) significa 'Y llamó', mostrando que Dios toma la iniciativa para acercarnos a Él.",
      "retryFeedback": "Pista: es la primera palabra de Levítico y suena a 'llamar'."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿De qué raíz viene la palabra korban?",
        "options": [
          "Karav (acercarse)",
          "Kadosh (santo)",
          "Baraj (bendecir)"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Korban viene de karav, 'acercarse', porque cada ofrenda es un puente hacia Dios.",
        "retryFeedback": "Pista: piensa en la palabra 'acercarse' en hebreo."
      },
      {
        "prompt": "⚡ Según Hebreos 10:1–14, ¿a quién señalan los sacrificios de Vayikrá?",
        "options": [
          "A Moisés",
          "A Yeshúa HaMashíaj",
          "A los sacerdotes"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! Los korbanot son sombra de la entrega perfecta de Yeshúa.",
        "retryFeedback": "Pista: el Brit Hadashá dice que la Torá tiene sombra de lo bueno que venía."
      }
    ],
    "funSuccessMessages": [
      "¡Jazak Ve'ematz! ¡Eres un campeón de la Torá!",
      "¡Qué alegría! Yeshúa te llama y tú respondes con valentía.",
      "¡Muy bien! Cada paso te acerca más al corazón del Padre."
    ],
    "funErrorMessages": [
      "¡Ánimo! Hasta Moisés necesitó que Dios lo llamara varias veces. Vuelve a intentar.",
      "No te preocupes, el korban también nos enseña a volver y reparar. ¡Inténtalo de nuevo!",
      "¡Tranquilo! Dios te llama con ternura; respira y lee otra vez."
    ]
  },
  "parasha-25-tzav": {
    "topicId": "parasha-25-tzav",
    "realWorldHook": "¿Alguna vez encendiste una fogata en el colegio o en el campo y te pidieron que no se apague? En la Parashá Tzav, Dios ordena que el fuego del altar nunca se apague. ¡Es como mantener encendida la llama de la amistad con Él todos los días!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué Dios ordena que el fuego del altar arda siempre? ¿No es cansador estar avivándolo todo el tiempo?",
      "profeExplain": "¡Excelente pregunta, Mateo! En la Parashá #25 Tzav (צַו), que significa 'Ordena', Dios manda en Levítico 6:13 que el fuego arda continuamente sobre el altar. Ese fuego nos recuerda que nuestra devoción a Dios debe ser constante, como una llama que no se apaga. La Haftará (Jeremías 7:21–8:3; 9:22–23) y el Brit Hadashá (Marcos 12:28–34; Hebreos 9:11–14) nos enseñan que lo más importante es amar a Dios con todo el corazón y amar al prójimo, y que Yeshúa es nuestro Sumo Sacerdote que nos acerca a Él.",
      "mateoAha": "¡Aha! Entonces el fuego continuo es como mantener viva mi amistad con Dios cada día, no solo los domingos. ¡Y Yeshúa es el sacerdote perfecto que hace posible esa cercanía!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2325+%C2%B7+VAYIKR%C3%81+%28LEV%C3%8DTICO%29&title=Tzav+%C2%B7+%D7%A6%D6%B7%D7%95&left=%22Ordena%22&arrow=%F0%9F%93%9C&right=Lev%C3%ADtico+6%3A1%E2%80%938%3A36&footer=Haftar%C3%A1%3A+Jerem%C3%ADas+7%3A21%E2%80%938%3A3%3B+9%3A22%E2%80%9323+%C2%B7+Brit+Hadash%C3%A1%3A+Marcos+12%3A28%E2%80%9334%3B+Hebreos+9%3A11%E2%80%9314",
    "visualDiagramCaption": "Parashá #25 Tzav (צַו): \"Ordena\" — Levítico 6:1–8:36 · Haftará: Jeremías 7:21–8:3; 9:22–23 · Brit Hadashá: Marcos 12:28–34; Hebreos 9:11–14.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El fuego que nunca se apaga",
        "detail": "En Levítico 6:13 Dios ordena: 'El fuego arderá continuamente sobre el altar; no se apagará'.\nEsto significa que los sacerdotes debían mantener la llama encendida día y noche.\nPara nosotros hoy, es un recordatorio de que nuestra relación con Dios no es solo para el Shabat o los días especiales.\nEs como cuando cuidas una fogata en un campamento: si no le pones leña, se apaga.\nAsí también, si no oramos, leemos la Torá y hacemos buenas obras cada día, nuestra fe se enfría.\nPero con pequeños actos de amor y obediencia, mantenemos viva la llama."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "La ofrenda de gratitud (Todá)",
        "detail": "En Levítico 7:12 se habla de la ofrenda de gratitud, llamada en hebreo 'Todá'.\nNo era solo un sacrificio, sino una expresión de corazón agradecido por todo lo que Dios hace.\nHoy podemos ofrecer 'todá' cuando damos gracias antes de comer, cuando agradecemos a nuestros padres, o cuando compartimos lo que tenemos.\nPor ejemplo, si recibes tu mesada en Bs. y decides apartar una parte para ayudar a alguien, eso es una ofrenda de gratitud.\nLa gratitud enciende el fuego de la alegría en nuestro corazón."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "La consagración de los sacerdotes",
        "detail": "En Levítico 8:1–36 se describe cómo Moisés consagró a Aarón y a sus hijos como sacerdotes.\nFue un proceso de siete días, con vestiduras especiales, aceite y sacrificios.\nEsto nos enseña que servir a Dios requiere preparación y dedicación.\nNosotros también somos llamados a ser 'sacerdotes' en nuestras casas y colegios, mostrando el amor de Dios.\nYeshúa HaMashíaj es nuestro Sumo Sacerdote perfecto (Hebreos 9:11–14), que nos limpia y nos permite acercarnos a Dios.\n¡Jazak Ve'ematz! Sé fuerte y valiente para vivir consagrado a Él."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: mantener el fuego",
        "problemLatex": "Si cada día oras 5 minutos y lees un versículo, ¿cuántos minutos de oración acumulas en una semana?",
        "stepsLatex": [
          "Días de la semana: 7",
          "Minutos por día: 5",
          "Multiplicamos: $7 \\times 5 = 35$"
        ],
        "finalAnswerLatex": "En una semana acumulas $35$ minutos de oración. ¡Eso es mantener el fuego encendido!"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: ofrenda de gratitud",
        "problemLatex": "Tienes Bs. 50 de mesada. Decides dar el 10% como ofrenda de gratitud. ¿Cuánto das?",
        "stepsLatex": [
          "El 10% de Bs. 50 es $50 \\times 0.10 = 5$",
          "Entonces das Bs. 5",
          "Te quedan Bs. 45 para tus gastos"
        ],
        "finalAnswerLatex": "Das Bs. 5 como ofrenda de gratitud. ¡Eso es un corazón agradecido!"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver las reglas como algo frío",
      "wrongLatex": "Pensar: 'Solo debo cumplir reglas porque sí, sin amor'",
      "rightTitle": "Forma correcta: reglas con amor",
      "rightLatex": "Entender: 'Las reglas son la forma de amar a Dios y al prójimo'",
      "whyItHappens": "A veces olvidamos que cada mandato de la Torá es una invitación a una relación viva con Dios, no una simple lista de obligaciones."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre 'Tzav'?",
      "options": [
        "Ordena",
        "Fuego",
        "Gratitud"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! Tzav (צַו) significa 'Ordena', como Dios ordena en Levítico.",
      "retryFeedback": "Casi. Revisa el título de la parashá: Tzav se traduce como 'Ordena'."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué nos enseña el fuego continuo del altar?",
        "options": [
          "Que debemos mantener viva nuestra devoción diaria",
          "Que solo hay que orar en Shabat",
          "Que el fuego es peligroso"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! El fuego continuo nos llama a una relación constante con Dios.",
        "retryFeedback": "Pista: piensa en cómo se mantiene encendida una fogata todos los días."
      },
      {
        "prompt": "⚡ ¿Quién es nuestro Sumo Sacerdote perfecto según Hebreos?",
        "options": [
          "Moisés",
          "Aarón",
          "Yeshúa HaMashíaj"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Exacto! Yeshúa es nuestro Sumo Sacerdote que nos acerca a Dios.",
        "retryFeedback": "Lee Hebreos 9:11–14: allí se habla de un sacerdote mejor."
      }
    ],
    "funSuccessMessages": [
      "¡Fuego encendido! 🔥 ¡Sigue así, campeón!",
      "¡Excelente! Tu devoción brilla como el altar. ✨",
      "¡Jazak Ve'ematz! ¡Eres fuerte y valiente! 💪"
    ],
    "funErrorMessages": [
      "¡No te apagues! Vuelve a intentarlo con ánimo. 🔥",
      "Tranquilo, hasta los sacerdotes necesitaban avivar el fuego. ¡Sigue! 💫",
      "¡Ánimo! Cada error es una chispa para aprender. 🌟"
    ]
  },
  "parasha-26-shemini": {
    "topicId": "parasha-26-shemini",
    "realWorldHook": "¿Alguna vez te pasó que en el colegio te dijeron \"no mezcles esto con aquello\" y no entendías por qué? En la Parashá Sheminí, Dios nos enseña a discernir entre lo santo y lo profano, ¡y hasta nos da reglas de comida que hoy nos ayudan a cuidar nuestro cuerpo y nuestra fe!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué la Torá habla tanto de comida y de fuego raro? ¿No es solo para los grandes?",
      "profeExplain": "¡Muy buena pregunta, Mateo! Mira el gráfico: Sheminí significa \"Octavo\" y abarca Levítico 9:1–11:47. Ahí vemos el inicio del servicio en el octavo día, el fuego extraño de Nadab y Abiú, y las leyes de santidad alimentaria. Todo esto nos enseña a discernir entre lo santo y lo profano, como dice la Haftará en 2 Samuel 6:1–7:17 y el Brit Hadashá en 1 Pedro 1:14–16 y Hechos 10:9–16.",
      "mateoAha": "¡Aha! Entonces Sheminí no es una lista fría de reglas, sino una invitación a vivir con santidad y amor, discerniendo lo santo de lo profano. ¡Como dice 1 Pedro 1:16: \"Sean santos, porque Yo soy santo\"!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2326+%C2%B7+VAYIKR%C3%81+%28LEV%C3%8DTICO%29&title=Shemin%C3%AD+%C2%B7+%D7%A9%D6%B0%D6%BC%D7%81%D7%9E%D6%B4%D7%99%D7%A0%D6%B4%D7%99&left=%22Octavo%22&arrow=%F0%9F%93%9C&right=Lev%C3%ADtico+9%3A1%E2%80%9311%3A47&footer=Haftar%C3%A1%3A+2+Samuel+6%3A1%E2%80%937%3A17+%C2%B7+Brit+Hadash%C3%A1%3A+1+Pedro+1%3A14%E2%80%9316%3B+Hechos+10%3A9%E2%80%9316",
    "visualDiagramCaption": "Parashá #26 Sheminí (שְּׁמִינִי): \"Octavo\" — Levítico 9:1–11:47 · Haftará: 2 Samuel 6:1–7:17 · Brit Hadashá: 1 Pedro 1:14–16; Hechos 10:9–16.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El octavo día: comienza el servicio",
        "detail": "En Levítico 9:1, Dios llama a Moisés y le dice que al octavo día se inicie el servicio del Tabernáculo.\n\n¿Por qué el octavo día? Porque después de siete días de preparación, viene la plenitud.\n\nEs como cuando en Bolivia estudias toda la semana para un examen y el día ocho (o el día de la prueba) presentas todo lo aprendido.\n\nAquí, Aarón y los sacerdotes ofrecen sacrificios y la gloria de Dios se manifiesta.\n\nPero atención: el fuego debe ser el que Dios manda, no uno inventado."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "El fuego extraño de Nadab y Abiú",
        "detail": "Levítico 10:1-2 cuenta que Nadab y Abiú, hijos de Aarón, tomaron sus incensarios y pusieron fuego extraño, que Dios no había ordenado.\n\nY salió fuego de delante de Jehová y los consumió.\n\nEsto nos enseña que no podemos acercarnos a Dios a nuestra manera, sino como Él lo pide.\n\nEn la vida diaria, es como si en un examen quisieras usar una fórmula inventada en vez de la que el profe enseñó: ¡no funciona!\n\nDios quiere que le sirvamos con reverencia y obediencia, no con creatividad desordenada."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Kashrut: discernir entre lo santo y lo profano",
        "detail": "Levítico 11 nos da las leyes de animales limpios e inmundos.\n\nNo es solo una lista de reglas, sino una forma de enseñarnos a discernir entre lo santo y lo profano.\n\nCada vez que eliges qué comer, recuerdas que perteneces a Dios y que Él te llama a ser santo.\n\nYeshúa HaMashíaj dijo que no es lo que entra por la boca lo que contamina al hombre, sino lo que sale del corazón (Marcos 7:19).\n\nPero el principio de santidad sigue vigente: ¡seamos santos en todo, porque Él es santo!"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: discernir lo santo y lo profano",
        "problemLatex": "En tu colegio te ofrecen dos actividades el Shabat: un partido de fútbol con amigos (que no es pecado, pero te aleja de la reunión) y estudiar la Torá con tu familia. ¿Cuál eliges para santificar el día?",
        "stepsLatex": [
          "Paso 1: Reconoce que el Shabat es santo para Dios (Génesis 2:3).",
          "Paso 2: Evalúa qué actividad te acerca más a Dios y a tu familia en ese día.",
          "Paso 3: Elige estudiar la Torá con tu familia, y si puedes, juega fútbol otro día."
        ],
        "finalAnswerLatex": "Eliges estudiar la Torá con tu familia, porque el Shabat es santo y nos enseña a discernir entre lo santo y lo profano."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: mayordomía y santidad",
        "problemLatex": "Tienes Bs. 100 para la semana. En el mercado te ofrecen comida no kosher (cerdo) a Bs. 20, y comida kosher (pollo) a Bs. 30. Además, quieres dar Bs. 10 de ofrenda. ¿Cómo administras tu dinero para vivir en santidad según Sheminí?",
        "stepsLatex": [
          "Paso 1: Aparta primero la ofrenda de Bs. 10 (Proverbios 3:9).",
          "Paso 2: Elige la comida kosher (pollo) por Bs. 30, obedeciendo Levítico 11.",
          "Paso 3: Te quedan Bs. 60 para el resto de la semana. Úsalos con sabiduría y gratitud."
        ],
        "finalAnswerLatex": "Ofrenda Bs. 10, compras pollo kosher por Bs. 30 y te quedan Bs. 60 para los demás gastos. Así vives en santidad y mayordomía."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver la Kashrut como una lista fría",
      "wrongLatex": "Pensar: \"No como cerdo solo porque me lo prohíben, pero no me importa amar a Dios ni a mi prójimo\".",
      "rightTitle": "Forma correcta: santidad con amor",
      "rightLatex": "Entender: \"No como cerdo porque pertenezco a Dios y quiero agradarle, y eso me impulsa a amar y servir como Yeshúa\".",
      "whyItHappens": "A veces separamos las reglas del amor de Dios, pero Sheminí nos enseña que la santidad nace del amor y la obediencia a Él."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre \"Sheminí\"?",
      "options": [
        "Octavo",
        "Fuego",
        "Santo"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Sheminí significa \"Octavo\" y se refiere al octavo día de la consagración sacerdotal.",
      "retryFeedback": "Pista: piensa en el número que viene después del siete."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué nos enseña el fuego extraño de Nadab y Abiú?",
        "options": [
          "Que podemos adorar a Dios como queramos",
          "Que debemos acercarnos a Dios como Él manda",
          "Que el fuego es peligroso"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Dios quiere reverencia y obediencia, no creatividad desordenada en su servicio.",
        "retryFeedback": "Pista: recuerda que ellos hicieron algo que Dios no había ordenado."
      },
      {
        "prompt": "⚡ ¿Qué versículo del Brit Hadashá nos recuerda \"Sean santos, porque Yo soy santo\"?",
        "options": [
          "1 Pedro 1:16",
          "Hechos 10:15",
          "2 Samuel 7:16"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Correcto! 1 Pedro 1:16 cita Levítico 11:44 y nos llama a vivir en santidad.",
        "retryFeedback": "Pista: es una carta del apóstol Pedro."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Estás discerniendo lo santo y lo profano como un verdadero discípulo de Yeshúa. ¡Jazak Ve'ematz!",
      "¡Muy bien! Sheminí te enseña a vivir con santidad y amor. ¡Sigue así!"
    ],
    "funErrorMessages": [
      "¡Ánimo! Repasa el paso y vuelve a intentarlo. La santidad es un camino de aprendizaje.",
      "No te preocupes, todos nos equivocamos. ¡Inténtalo de nuevo con alegría!"
    ]
  },
  "parasha-27-tazria": {
    "topicId": "parasha-27-tazria",
    "realWorldHook": "¿Alguna vez te salió un granito o una mancha en la piel y te dio miedo que fuera algo grave? En la Parashá Tazría, Dios nos enseña que Él se interesa hasta en los detalles más pequeños de nuestro cuerpo y nos da un camino para volver a estar limpios y cerca de Él.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué la Torá habla tanto de manchas en la piel y de cuarentena después de tener un bebé? ¿No es demasiado detalle?",
      "profeExplain": "¡Muy buena pregunta, Mateo! Mira el gráfico: Tazría (תַזְרִיעַ) significa 'Cuando conciba' y abarca Levítico 12:1–13:59. Ahí vemos que Dios cuida el nacimiento y también la salud del campamento, y la Haftará (2 Reyes 4:42–5:19) y el Brit Hadashá (Lucas 2:21–24; Mateo 8:1–4) nos muestran que Yeshúa trae limpieza y restauración.",
      "mateoAha": "¡Aha! Entonces Tazría no es una lista fría de reglas, sino el amor de Dios que nos enseña a cuidar el cuerpo, la comunidad y a buscar la limpieza que viene de Él."
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2327+%C2%B7+VAYIKR%C3%81+%28LEV%C3%8DTICO%29&title=Tazr%C3%ADa+%C2%B7+%D7%AA%D6%B7%D7%96%D6%B0%D7%A8%D6%B4%D7%99%D7%A2%D6%B7&left=%22Cuando+conciba%22&arrow=%F0%9F%93%9C&right=Lev%C3%ADtico+12%3A1%E2%80%9313%3A59&footer=Haftar%C3%A1%3A+2+Reyes+4%3A42%E2%80%935%3A19+%C2%B7+Brit+Hadash%C3%A1%3A+Lucas+2%3A21%E2%80%9324%3B+Mateo+8%3A1%E2%80%934",
    "visualDiagramCaption": "Parashá #27 Tazría (תַזְרִיעַ): \"Cuando conciba\" — Levítico 12:1–13:59 · Haftará: 2 Reyes 4:42–5:19 · Brit Hadashá: Lucas 2:21–24; Mateo 8:1–4.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El nombre de la Parashá: Tazría",
        "detail": "La palabra hebrea תַזְרִיעַ (Tazría) viene de la raíz זרע (zera, semilla) y significa 'Cuando conciba' o 'Cuando dé a luz'.\n\nEn Levítico 12:1–2 Dios le habla a Moisés sobre la mujer que da a luz.\n\nNo es un tema cualquiera: Dios se interesa por el comienzo de la vida.\n\nCada bebé que nace en Bolivia, en Santa Cruz, en La Paz o en el campo, es un regalo del Creador.\n\nPor eso la Torá dedica tiempo a enseñar cómo cuidar a la mamá y al bebé."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "La circuncisión al octavo día",
        "detail": "Levítico 12:3 dice que al octavo día se circuncida al niño.\n\nLa circuncisión (Brit Milá) es la señal del pacto que Dios hizo con Abraham (Génesis 17).\n\nEn Lucas 2:21–24 vemos que Yeshúa fue circuncidado al octavo día y presentado en el Templo.\n\nAsí Yeshúa cumplió la Torá desde bebé.\n\nPara nosotros hoy, la circuncisión del corazón es escuchar y obedecer a Dios con amor (Deuteronomio 10:16)."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "La purificación de la mamá",
        "detail": "Después del nacimiento, la Torá da un tiempo de purificación para la madre (Levítico 12:4–8).\n\nNo es un castigo, sino un tiempo de cuidado y descanso.\n\nAl final ella trae una ofrenda: un cordero o, si no alcanza el dinero, dos tórtolas o dos palominos.\n\nDios es misericordioso con los que tienen menos recursos.\n\nEn Bolivia, si una familia no tiene mucho dinero, Dios no la rechaza; Él mira el corazón."
      },
      {
        "badge": "4️⃣ Paso clave",
        "title": "La tzaraat: diagnóstico sacerdotal",
        "detail": "Levítico 13 habla de la tzaraat (צָרַעַת), una afección de la piel que podía ser señal de impureza espiritual.\n\nEl sacerdote examinaba la mancha con mucho cuidado.\n\nSi era tzaraat, la persona debía salir del campamento por un tiempo.\n\nEsto enseñaba a la comunidad a cuidarse y a buscar limpieza.\n\nNo era el sacerdote quien sanaba, sino Dios; el sacerdote solo diagnosticaba y declaraba limpio o impuro."
      },
      {
        "badge": "5️⃣ Paso clave",
        "title": "Yeshúa y el leproso",
        "detail": "En Mateo 8:1–4, un hombre con lepra se acerca a Yeshúa y le dice: 'Señor, si quieres, puedes limpiarme'.\n\nYeshúa extiende la mano, lo toca y dice: 'Quiero, sé limpio'.\n\nInmediatamente queda limpio.\n\nLuego Yeshúa le dice: 'Ve y muéstrale al sacerdote, y presenta la ofrenda que ordenó Moisés'.\n\nYeshúa no vino a abolir la Torá, sino a cumplirla y a traer la verdadera limpieza."
      },
      {
        "badge": "6️⃣ Paso clave",
        "title": "La Haftará: 2 Reyes 4:42–5:19",
        "detail": "La Haftará nos cuenta dos historias:\n\n1) Eliseo alimenta a cien hombres con veinte panes (2 Reyes 4:42–44).\n\n2) Naamán, un general leproso, es sanado al sumergirse siete veces en el Jordán (2 Reyes 5:1–19).\n\nNaamán quería hacer algo grande, pero Dios le pidió algo sencillo.\n\nAl obedecer, quedó limpio.\n\nAsí también nosotros aprendemos que la limpieza viene de Dios y requiere humildad."
      },
      {
        "badge": "7️⃣ Paso clave",
        "title": "Aplicación para hoy",
        "detail": "Tazría nos enseña a cuidar nuestro cuerpo, a respetar los tiempos de descanso y a buscar limpieza espiritual.\n\nSi tienes una herida o una mancha, no te avergüences; busca ayuda.\n\nSi has hecho algo malo, no te escondas; acércate a Dios y pide perdón.\n\nYeshúa sigue tocando y limpiando a los que se acercan con fe.\n\n¡Jazak Ve'ematz! Sé fuerte y valiente, porque Dios está contigo."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: el nombre de la Parashá",
        "problemLatex": "¿Qué significa la palabra hebrea תַזְרִיעַ (Tazría) y qué versículos abarca esta Parashá?",
        "stepsLatex": [
          "La palabra תַזְרִיעַ viene de la raíz זרע (zera, semilla) y significa 'Cuando conciba'.",
          "La Parashá Tazría abarca Levítico 12:1–13:59."
        ],
        "finalAnswerLatex": "Tazría significa 'Cuando conciba' y abarca Levítico 12:1–13:59."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: Yeshúa y el leproso",
        "problemLatex": "Según Mateo 8:1–4, ¿qué le dijo Yeshúa al leproso que hiciera después de sanarlo, y por qué es importante?",
        "stepsLatex": [
          "Yeshúa le dijo: 'Ve y muéstrale al sacerdote, y presenta la ofrenda que ordenó Moisés'.",
          "Esto muestra que Yeshúa cumplió la Torá y no la abolió.",
          "También enseña que la limpieza verdadera viene de Dios y debe ser verificada según la Torá."
        ],
        "finalAnswerLatex": "Yeshúa le dijo que se presentara al sacerdote y ofreciera lo que Moisés ordenó, cumpliendo así la Torá."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Pensar que Tazría es solo una lista fría de reglas sobre manchas y cuarentenas, sin relación con el amor de Dios ni con Yeshúa.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Entender que Tazría muestra el cuidado de Dios por la vida, la salud y la limpieza, y que Yeshúa es quien trae la limpieza definitiva.",
      "whyItHappens": "Porque a veces leemos la Torá como un reglamento y olvidamos que cada mandamiento es una expresión del amor de Dios por nosotros."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre de la Parashá Tazría?",
      "options": [
        "Cuando conciba",
        "Cuando camines",
        "Cuando descanses"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! Tazría (תַזְרִיעַ) significa 'Cuando conciba', porque habla del nacimiento y la purificación.",
      "retryFeedback": "Casi. Revisa el primer paso: la palabra viene de la raíz זרע (semilla) y se traduce 'Cuando conciba'."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿A quién envió Yeshúa al leproso después de sanarlo?",
        "options": [
          "Al sacerdote",
          "Al rey",
          "A su familia"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Yeshúa lo envió al sacerdote, conforme a la Torá (Mateo 8:4).",
        "retryFeedback": "Pista: Yeshúa le dijo que se mostrara al sacerdote y presentara la ofrenda que ordenó Moisés."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Estás aprendiendo a ver el amor de Dios en cada detalle de la Torá.",
      "¡Muy bien! Tazría nos recuerda que Dios cuida de nosotros desde el nacimiento.",
      "¡Genial! Yeshúa es quien nos limpia y nos acerca al Padre."
    ],
    "funErrorMessages": [
      "¡No te desanimes! Vuelve a leer el paso y lo lograrás.",
      "¡Ánimo! La Torá es profunda, pero con paciencia la entenderás cada vez mejor.",
      "¡Tú puedes! Recuerda que Dios está contigo en cada aprendizaje."
    ]
  },
  "parasha-28-metzora": {
    "topicId": "parasha-28-metzora",
    "realWorldHook": "¿Alguna vez te enfermaste y tuviste que quedarte en casa sin ver a tus amigos? En Bolivia, cuando alguien se contagia de gripe o varicela, todos se cuidan. La Parashá Metzorá nos enseña cómo Dios limpia y restaura a las personas y hasta las casas, ¡como un médico celestial que no solo cura el cuerpo sino también el corazón!",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué en Metzorá se habla de dos aves, madera de cedro e hisopo para limpiar a un afectado de tzaraat? ¿No bastaba con orar?",
      "profeExplain": "¡Excelente pregunta, Mateo! Mira el gráfico: Parashá #28 Metzorá (מְּצֹרָע) significa 'El afectado (de tzaraat)' y abarca Levítico 14:1–15:33. Ahí Dios da un ritual con dos aves, madera de cedro e hisopo para mostrar que la limpieza viene de Él y que la restauración es completa: el ave que se sacrifica representa la entrega, y la que se suelta simboliza la libertad y la vida nueva. La Haftará (2 Reyes 7:3–20) y el Brit Hadashá (Marcos 5:25–34; Lucas 17:11–19) nos muestran que Yeshúa trae esa misma restauración total.",
      "mateoAha": "¡Aha! Entonces Metzorá no es solo una lista de reglas frías, sino el amor de Dios que nos limpia y nos devuelve la alegría de estar con los demás. ¡Yeshúa es el que hace posible esa limpieza completa!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2328+%C2%B7+VAYIKR%C3%81+%28LEV%C3%8DTICO%29&title=Metzor%C3%A1+%C2%B7+%D7%9E%D6%B0%D6%BC%D7%A6%D6%B9%D7%A8%D6%B8%D7%A2&left=%22El+afectado+%28de+tzaraat%29%22&arrow=%F0%9F%93%9C&right=Lev%C3%ADtico+14%3A1%E2%80%9315%3A33&footer=Haftar%C3%A1%3A+2+Reyes+7%3A3%E2%80%9320+%C2%B7+Brit+Hadash%C3%A1%3A+Marcos+5%3A25%E2%80%9334%3B+Lucas+17%3A11%E2%80%9319",
    "visualDiagramCaption": "Parashá #28 Metzorá (מְּצֹרָע): \"El afectado (de tzaraat)\" — Levítico 14:1–15:33 · Haftará: 2 Reyes 7:3–20 · Brit Hadashá: Marcos 5:25–34; Lucas 17:11–19.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "¿Qué es Metzorá y el tzaraat?",
        "detail": "Metzorá (מְּצֹרָע) significa 'El afectado (de tzaraat)'.\nEl tzaraat no era solo una enfermedad de la piel; era una señal espiritual que requería aislamiento y luego purificación.\nDios no quería que el afectado se quedara fuera para siempre: por eso da un ritual de restauración.\nEn Levítico 14:1–15:33 vemos cómo Dios se involucra en la limpieza de la persona, de su casa y de su cuerpo.\nAsí como hoy en Bolivia cuando alguien se recupera de una enfermedad contagiosa, vuelve a su familia y amigos con alegría."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "El ritual de las dos aves, cedro e hisopo",
        "detail": "Para purificar al afectado, el sacerdote tomaba dos aves vivas, madera de cedro, un paño escarlata e hisopo (Levítico 14:4).\nUna ave se sacrificaba sobre agua viva, y la otra se mojaba en la sangre y se soltaba al campo para llevar la impureza lejos.\nLa madera de cedro representa firmeza y altura; el hisopo, humildad y limpieza; el paño escarlata, la sangre que cubre.\nTodo esto apunta a Yeshúa: Él se entregó por nosotros y nos da libertad para vivir una vida nueva.\n¡No son reglas frías! Cada elemento habla del amor de Dios que restaura."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Purificación de la casa y del cuerpo",
        "detail": "Levítico 14:33–53 enseña que si la tzaraat aparecía en una casa, también había un ritual de limpieza con dos aves, cedro, escarlata e hisopo.\nDios se interesa por nuestro entorno: la casa donde vivimos, el colegio, la familia.\nLuego, Levítico 15 habla de flujos corporales y cómo se purifican, mostrando que Dios cuida hasta los detalles íntimos de la vida.\nEn Marcos 5:25–34, Yeshúa sana a la mujer con flujo de sangre, mostrando que Él trae la restauración completa que la Torá anunciaba.\nEn Lucas 17:11–19, los diez leprosos son limpiados y solo uno vuelve a agradecer; Yeshúa nos llama a vivir con gratitud."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: contar los elementos del ritual",
        "problemLatex": "En Levítico 14:4 se mencionan dos aves, madera de cedro, paño escarlata e hisopo. ¿Cuántos elementos diferentes se usan en total?",
        "stepsLatex": [
          "Aves: 2 (pero son del mismo tipo, así que contamos 'aves' como 1 elemento distinto).",
          "Madera de cedro: 1 elemento.",
          "Paño escarlata: 1 elemento.",
          "Hisopo: 1 elemento.",
          "Total de elementos distintos: $1 + 1 + 1 + 1 = 4$."
        ],
        "finalAnswerLatex": "Se usan 4 elementos distintos: aves, madera de cedro, paño escarlata e hisopo."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: presupuesto para una limpieza simbólica",
        "problemLatex": "Un grupo de jóvenes quiere representar el ritual de Metzorá en un campamento. Necesitan comprar: 2 aves (Bs. 15 cada una), 1 trozo de madera de cedro (Bs. 20), 1 paño escarlata (Bs. 10) y 1 manojo de hisopo (Bs. 5). Si tienen Bs. 100, ¿les alcanza? ¿Cuánto les sobra o falta?",
        "stepsLatex": [
          "Costo de las aves: $2 \\times 15 = 30$ Bs.",
          "Costo de la madera de cedro: 20 Bs.",
          "Costo del paño escarlata: 10 Bs.",
          "Costo del hisopo: 5 Bs.",
          "Total: $30 + 20 + 10 + 5 = 65$ Bs.",
          "Comparación: $100 - 65 = 35$ Bs. Les sobran 35 Bs."
        ],
        "finalAnswerLatex": "Sí les alcanza. Les sobran Bs. 35."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver solo reglas frías",
      "wrongLatex": "Pensar que Metzorá es solo una lista de prohibiciones y rituales sin sentido, como si Dios no se interesara en la persona.",
      "rightTitle": "Forma correcta: ver el amor de Dios y a Yeshúa",
      "rightLatex": "Entender que cada ritual de Metzorá muestra el deseo de Dios de limpiarnos, restaurarnos y darnos vida nueva, y que Yeshúa es el cumplimiento perfecto de esa restauración.",
      "whyItHappens": "A veces leemos la Torá con prisa y olvidamos que cada mandamiento es una expresión del amor de Dios por nosotros. Metzorá nos invita a mirar más allá de la regla y ver el corazón del Padre."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre 'Metzorá'?",
      "options": [
        "El afectado (de tzaraat)",
        "La casa limpia",
        "El sacerdote santo"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Metzorá (מְּצֹרָע) significa 'El afectado (de tzaraat)', y la parashá nos enseña cómo Dios lo restaura.",
      "retryFeedback": "Casi. Revisa el título de la parashá: Metzorá se traduce como 'El afectado (de tzaraat)'."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué ave se soltaba al campo en el ritual de purificación?",
        "options": [
          "La que se sacrificaba",
          "La que se mojaba en la sangre y se soltaba viva",
          "Ninguna, solo se usaban palomas"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Una ave se sacrificaba y la otra se soltaba viva, simbolizando la libertad y la vida nueva que Dios da.",
        "retryFeedback": "Pista: en Levítico 14:7, una ave se soltaba al campo después de mojarla en la sangre de la otra."
      },
      {
        "prompt": "⚡ ¿Qué historia del Brit Hadashá muestra la restauración completa que Yeshúa trae, relacionada con Metzorá?",
        "options": [
          "La creación del mundo",
          "La sanidad de la mujer con flujo de sangre y los diez leprosos",
          "El diluvio de Noé"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! Marcos 5:25–34 y Lucas 17:11–19 muestran a Yeshúa restaurando a la mujer y a los leprosos, cumpliendo lo que Metzorá anunciaba.",
        "retryFeedback": "Vuelve a leer las referencias del Brit Hadashá: Marcos 5:25–34 y Lucas 17:11–19."
      }
    ],
    "funSuccessMessages": [
      "¡Jazak Ve'ematz! ¡Eres un campeón de la Torá!",
      "¡Excelente! Yeshúa te da entendimiento y alegría.",
      "¡Muy bien! Sigue brillando como lumbrera en el camino."
    ],
    "funErrorMessages": [
      "¡Ánimo! Equivocarse es parte de aprender; inténtalo de nuevo con alegría.",
      "No te preocupes, vuelve a leer el paso y verás que lo lograrás.",
      "¡Tú puedes! La Torá es un tesoro que se descubre paso a paso."
    ]
  },
  "parasha-29-ajarei-mot": {
    "topicId": "parasha-29-ajarei-mot",
    "realWorldHook": "¿Alguna vez te pidieron perdón por algo grande y no sabías cómo empezar? En Bolivia, cuando la familia se pelea por la herencia o por un malentendido, a veces hace falta un “día de arreglar todo”. La Parashá Ajarei Mot nos enseña que Dios diseñó un día especial para limpiar, perdonar y empezar de nuevo. ¡Y lo mejor: nos muestra a Yeshúa como el perdón perfecto!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en Ajarei Mot se habla tanto de sangre y de un lugar santísimo? ¿No es un poco raro para nosotros hoy?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: Ajarei Mot significa “Después de la muerte” y abarca Levítico 16:1–18:30. Allí el sumo sacerdote entraba una vez al año al Lugar Santísimo con sangre para expiar los pecados del pueblo. La Haftará de Ezequiel 22:1–19 y Hebreos 9:11–28 nos muestran que Yeshúa entró una vez para siempre en el Lugar Santísimo celestial, logrando redención eterna. ¡No es una lista fría de reglas, es el amor de Dios que nos limpia!",
      "mateoAha": "¡Aha! Entonces la sangre y el Lugar Santísimo no son cosas raras, sino el plan de Dios para perdonarnos de verdad. ¡Yeshúa es el sacrificio perfecto que nos da un nuevo comienzo!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2329+%C2%B7+VAYIKR%C3%81+%28LEV%C3%8DTICO%29&title=Ajarei+Mot+%C2%B7+%D7%90%D6%B7%D7%97%D6%B2%D7%A8%D6%B5%D7%99+%D7%9E%D7%95%D6%B9%D7%AA&left=%22Despu%C3%A9s+de+la+muerte%22&arrow=%F0%9F%93%9C&right=Lev%C3%ADtico+16%3A1%E2%80%9318%3A30&footer=Haftar%C3%A1%3A+Ezequiel+22%3A1%E2%80%9319+%C2%B7+Brit+Hadash%C3%A1%3A+Hebreos+9%3A11%E2%80%9328%3B+Romanos+10%3A4%E2%80%9310",
    "visualDiagramCaption": "Parashá #29 Ajarei Mot (אַחֲרֵי מוֹת): \"Después de la muerte\" — Levítico 16:1–18:30 · Haftará: Ezequiel 22:1–19 · Brit Hadashá: Hebreos 9:11–28; Romanos 10:4–10.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El nombre y el contexto",
        "detail": "Ajarei Mot (אַחֲרֵי מוֹת) significa “Después de la muerte”.\nSe llama así porque la parashá comienza recordando la muerte de los hijos de Aarón (Levítico 16:1).\nDios le habla a Moisés después de ese trágico evento para enseñar cómo acercarse correctamente a Él.\nNo es una historia de castigo sin sentido, sino una lección de reverencia y amor: Dios quiere que nos acerquemos a Él con respeto y confianza.\nEn Bolivia, cuando alguien muere en la familia, todos se reúnen y se cuidan unos a otros. Así también Dios cuida a su pueblo y le enseña el camino correcto."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "El servicio de Yom Kipur",
        "detail": "Yom Kipur es el Día de la Expiación, el día más santo del calendario bíblico.\nEl sumo sacerdote se bañaba, se vestía con ropas santas y ofrecía sacrificios por sus propios pecados y por los del pueblo.\nLuego entraba al Lugar Santísimo, detrás del velo, donde solo él podía entrar una vez al año.\nAllí rociaba la sangre del sacrificio sobre el propiciatorio para limpiar los pecados de Israel.\nTambién enviaba un macho cabrío al desierto (el chivo expiatorio) llevando simbólicamente las culpas del pueblo.\nTodo esto enseñaba que el pecado tiene consecuencias y que se necesita un sustituto para el perdón."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Yeshúa, el sacrificio perfecto",
        "detail": "Hebreos 9:11–28 nos explica que Yeshúa es el Sumo Sacerdote perfecto.\nÉl no entró en un santuario hecho por manos humanas, sino en el Lugar Santísimo celestial.\nNo ofreció sangre de animales, sino su propia sangre, una vez para siempre, logrando redención eterna.\nRomanos 10:4–10 nos dice que la justicia de Dios está disponible para todos los que creen en Él.\nAsí, Ajarei Mot nos lleva directamente a Yeshúa: el perdón que Dios siempre quiso darnos."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: El significado del nombre",
        "problemLatex": "¿Qué significa el nombre de la Parashá Ajarei Mot y qué nos enseña sobre el amor de Dios?",
        "stepsLatex": [
          "Ajarei Mot (אַחֲרֵי מוֹת) se traduce como “Después de la muerte”.",
          "La parashá comienza después de la muerte de los hijos de Aarón, mostrando que Dios corrige con amor para enseñar reverencia.",
          "Dios no se queda en el castigo, sino que da instrucciones para que el pueblo pueda acercarse a Él y recibir perdón."
        ],
        "finalAnswerLatex": "Ajarei Mot significa “Después de la muerte” y nos enseña que Dios, aun después de un error grave, ofrece un camino de perdón y restauración."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: Yom Kipur y Yeshúa",
        "problemLatex": "Explica cómo el servicio de Yom Kipur en Levítico 16 se conecta con Hebreos 9:11–28 y con la vida diaria de un joven en Bolivia.",
        "stepsLatex": [
          "En Levítico 16, el sumo sacerdote entraba una vez al año al Lugar Santísimo con sangre de animales para expiar los pecados del pueblo.",
          "Hebreos 9:11–28 muestra que Yeshúa entró una vez para siempre en el Lugar Santísimo celestial con su propia sangre, logrando redención eterna.",
          "En la vida diaria, esto significa que cuando un joven comete un error (por ejemplo, mentir a sus padres o copiar en un examen), puede arrepentirse y confiar en el perdón de Yeshúa, no en reglas frías.",
          "Además, el perdón recibido nos motiva a perdonar a otros y a vivir con honestidad, como agradecimiento por la redención eterna."
        ],
        "finalAnswerLatex": "Yom Kipur era una sombra del sacrificio perfecto de Yeshúa. Él nos da perdón eterno y nos llama a vivir perdonando y siendo honestos cada día."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Pensar que Ajarei Mot es solo una lista de reglas frías y castigos, sin amor ni conexión con Yeshúa.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Entender que cada regla y sacrificio apunta al amor de Dios y a Yeshúa, quien nos limpia y nos da un nuevo comienzo.",
      "whyItHappens": "A veces leemos la Torá como un manual de prohibiciones y olvidamos que todo fue diseñado para acercarnos a Dios y mostrarnos su plan de salvación en el Mesías."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre de la Parashá Ajarei Mot?",
      "options": [
        "Después de la muerte",
        "Antes de la vida",
        "En el desierto"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Ajarei Mot significa “Después de la muerte” y nos recuerda que Dios siempre ofrece un camino de restauración.",
      "retryFeedback": "Pista: la parashá comienza recordando la muerte de los hijos de Aarón. ¿Qué palabra hebrea suena a “después”?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Quién entró en el Lugar Santísimo celestial con su propia sangre?",
        "options": [
          "Moisés",
          "Yeshúa HaMashíaj",
          "El sumo sacerdote Aarón"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Hebreos 9:12 dice que Yeshúa entró una vez para siempre, logrando redención eterna.",
        "retryFeedback": "Pista: lee Hebreos 9:11–12. No fue un animal ni un hombre común, sino el Mesías."
      }
    ],
    "funSuccessMessages": [
      "¡Jazak Ve'ematz! ¡Eres un campeón de la Torá!",
      "¡Excelente! Yeshúa te da un nuevo comienzo cada día.",
      "¡Muy bien! Estás entendiendo el corazón de Ajarei Mot."
    ],
    "funErrorMessages": [
      "¡Ánimo! Hasta los sabios repasan. Vuelve a intentarlo.",
      "No te preocupes, cada error es una oportunidad para aprender. ¡Sigue adelante!",
      "¡Tranquilo! La Torá es un tesoro que se descubre paso a paso."
    ]
  },
  "parasha-30-kedoshim": {
    "topicId": "parasha-30-kedoshim",
    "realWorldHook": "¿Alguna vez viste a alguien hacer trampa con la balanza en el mercado de tu barrio? En Bolivia, cuando compramos papa o fruta, confiamos en que la pesa sea justa. La Parashá Kedoshim nos enseña que ser \"santos\" no es solo rezar, sino vivir con honestidad y amor en cada detalle, ¡como usar bien la balanza y hablar con cariño!",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué la Torá habla de pesas justas y de no chismear? ¿No son cosas muy pequeñas para ser \"santo\"?",
      "profeExplain": "¡Excelente pregunta, Mateo! Mira el gráfico: dice \"Kedoshim · קְדֹשִׁים\" que significa \"Santos / Consagrados\", y apunta a Levítico 19:1–20:27. Ahí Dios nos enseña que la santidad se vive en lo cotidiano: honrando a tus padres, usando pesas justas en el mercado y amando a tu prójimo como a ti mismo. Yeshúa mismo citó Levítico 19:18 como el segundo gran mandamiento, y Santiago 2:8–13 nos recuerda que la ley real es amar al prójimo sin favoritismos.",
      "mateoAha": "¡Aha! Entonces ser santo es ser justo y amoroso en lo pequeño, ¡como usar bien la balanza y no chismear! ¡Jazak Ve'ematz!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2330+%C2%B7+VAYIKR%C3%81+%28LEV%C3%8DTICO%29&title=Kedoshim+%C2%B7+%D7%A7%D6%B0%D7%93%D6%B9%D7%A9%D6%B4%D7%81%D7%99%D7%9D&left=%22Santos+%2F+Consagrados%22&arrow=%F0%9F%93%9C&right=Lev%C3%ADtico+19%3A1%E2%80%9320%3A27&footer=Haftar%C3%A1%3A+Am%C3%B3s+9%3A7%E2%80%9315+%C2%B7+Brit+Hadash%C3%A1%3A+Mateo+22%3A34%E2%80%9340%3B+Santiago+2%3A8%E2%80%9313",
    "visualDiagramCaption": "Parashá #30 Kedoshim (קְדֹשִׁים): \"Santos / Consagrados\" — Levítico 19:1–20:27 · Haftará: Amós 9:7–15 · Brit Hadashá: Mateo 22:34–40; Santiago 2:8–13.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "¿Qué significa Kedoshim?",
        "detail": "La palabra hebrea קְדֹשִׁים (Kedoshim) viene de la raíz קדש (kadosh), que significa \"santo\" o \"apartado para Dios\".\nNo es una santidad aburrida de reglas frías, sino una vida distinta, llena de amor y justicia.\nDios le dice a Israel: \"Santos seréis, porque santo soy yo, Adonai tu Dios\" (Levítico 19:2).\nEso significa que cada área de nuestra vida —colegio, familia, amistades, dinero— debe reflejar el carácter de Dios.\nSer santo es parecerse a Él en la forma en que tratamos a los demás."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "La ética práctica de la santidad",
        "detail": "Levítico 19 está lleno de mandamientos concretos para la vida diaria:\n- Honrar a los padres y guardar el Shabat (v. 3).\n- No robar, no mentir, no jurar falsamente (v. 11-12).\n- No oprimir al jornalero ni retener su salario (v. 13).\n- Usar pesas y medidas justas en el comercio (v. 35-36).\n- No chismear ni poner tropiezo al prójimo (v. 16).\n- Amar al prójimo como a ti mismo (v. 18).\nCada mandamiento muestra que la santidad se mide en cómo tratamos a los demás, especialmente a los más vulnerables."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Yeshúa y la Haftará: amor que resume la Torá",
        "detail": "Yeshúa citó Levítico 19:18 como el segundo gran mandamiento: \"Amarás a tu prójimo como a ti mismo\" (Mateo 22:39).\nÉl enseñó que toda la Torá y los Profetas dependen de amar a Dios y al prójimo.\nLa Haftará (Amós 9:7-15) promete restauración y esperanza: Dios no olvida a su pueblo.\nSantiago 2:8-13 llama a este mandamiento \"la ley real\" y nos anima a cumplirla sin favoritismos.\nAsí, Kedoshim nos conecta con Yeshúa: la santidad verdadera nace del amor de Dios derramado en nuestro corazón."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: pesas justas en el mercado",
        "problemLatex": "En el mercado de tu barrio, un vendedor usa una balanza trucada que marca 1 kg cuando en realidad hay 900 g. Si vendes 5 kg de papa a Bs. 7 el kilo, ¿cuánto dinero está ganando injustamente?",
        "stepsLatex": [
          "Peso real por kilo: 900 g = 0.9 kg.",
          "Diferencia por kilo: 1 kg - 0.9 kg = 0.1 kg = 100 g.",
          "En 5 kg, la diferencia total es 5 × 0.1 kg = 0.5 kg = 500 g.",
          "Dinero injusto: 0.5 kg × Bs. 7/kg = Bs. 3.50."
        ],
        "finalAnswerLatex": "El vendedor está ganando injustamente Bs. 3.50. La Torá nos llama a usar pesas justas (Levítico 19:35-36)."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: amor al prójimo en el colegio",
        "problemLatex": "En tu colegio, un compañero nuevo trae Bs. 20 para el recreo. Otro estudiante le ofrece cambiarle un billete de Bs. 20 por dos monedas de Bs. 5, diciéndole que \"es un buen negocio\". ¿Qué enseña Levítico 19:18 y cómo debes actuar?",
        "stepsLatex": [
          "Levítico 19:18 dice: \"Amarás a tu prójimo como a ti mismo\".",
          "El cambio ofrecido es injusto: Bs. 20 vale más que Bs. 10.",
          "Amar al prójimo es protegerlo de un engaño, no aprovecharse de su ignorancia.",
          "Debes advertirle al compañero nuevo y explicarle el valor real del dinero."
        ],
        "finalAnswerLatex": "Debes actuar con justicia y amor: advertir al compañero nuevo que el cambio es injusto. Así cumples \"Amarás a tu prójimo como a ti mismo\" (Levítico 19:18; Mateo 22:39)."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver la santidad como reglas frías",
      "wrongLatex": "Pensar: \"Ser santo es solo no hacer cosas malas y cumplir una lista de reglas, sin amor ni relación con Dios\".",
      "rightTitle": "Forma correcta: santidad con amor y relación",
      "rightLatex": "Entender: \"La santidad es vivir el amor de Dios en cada área: honrar, ser justo, no chismear y amar al prójimo como a ti mismo (Levítico 19:18; Mateo 22:39)\".",
      "whyItHappens": "A veces separamos las reglas del amor de Dios, pero Yeshúa nos enseña que toda la Torá se resume en amar a Dios y al prójimo. La santidad verdadera nace de una relación viva con Él."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa la palabra hebrea Kedoshim?",
      "options": [
        "Santos / Consagrados",
        "Leyes / Mandamientos",
        "Amor / Compasión"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Kedoshim (קְדֹשִׁים) significa \"Santos / Consagrados\", y nos llama a vivir apartados para Dios en lo cotidiano.",
      "retryFeedback": "Casi. Recuerda que Kedoshim viene de la raíz kadosh, que significa \"santo\" o \"apartado para Dios\"."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué mandamiento de Levítico 19 citó Yeshúa como el segundo más grande?",
        "options": [
          "No robarás",
          "Amarás a tu prójimo como a ti mismo",
          "Guardarás el Shabat"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Yeshúa citó Levítico 19:18 en Mateo 22:39 como el segundo gran mandamiento.",
        "retryFeedback": "Pista: Yeshúa dijo que toda la Torá depende de amar a Dios y amar al prójimo. ¿Cuál de esas opciones es?"
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Estás aprendiendo a vivir la santidad con amor, ¡como un verdadero Kedoshim!",
      "¡Jazak Ve'ematz! ¡Sigue adelante con valentía y amor al prójimo!",
      "¡Muy bien! La Torá cobra vida cuando la practicas con justicia y cariño."
    ],
    "funErrorMessages": [
      "¡Ánimo! La santidad es un camino de aprendizaje; vuelve a intentarlo con calma.",
      "No te preocupes, repasa el paso y verás que pronto lo entiendes. ¡Tú puedes!",
      "Recuerda: Dios nos ama y nos ayuda a crecer. ¡Inténtalo de nuevo!"
    ]
  },
  "parasha-31-emor": {
    "topicId": "parasha-31-emor",
    "realWorldHook": "¿Sabías que en Bolivia tenemos feriados y fiestas patrias que nos recuerdan quiénes somos? ¡Pues la Torá también tiene un calendario de fiestas divinas, las 7 Fiestas del Eterno, que son como citas especiales con Él! En esta parashá, Emor, Dios le dice a Moisés: \"¡Habla!\" y le enseña cómo vivir en santidad y celebrar Sus fiestas.",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué la parashá se llama Emor y qué significa \"Habla / Di\"? ¿Acaso Dios solo quería dar órdenes?",
      "profeExplain": "¡Buena pregunta, Mateo! Emor (אֱמֹר) significa \"Habla\" o \"Di\", y aparece en Levítico 21:1, donde el Eterno le dice a Moisés que hable a los sacerdotes sobre la santidad. Pero no es una lista fría de reglas: es como un padre amoroso que te instruye para que seas feliz y vivas bien. En Levítico 21:1–24:23, Dios nos enseña dos tesoros: la santidad sacerdotal y el calendario de las 7 Fiestas (Moadim), que son citas proféticas que apuntan a Yeshúa HaMashíaj. La Haftará (Ezequiel 44:15–31) y el Brit Hadashá (Colosenses 2:16–17; 1 Corintios 15:20–23) nos confirman que estas fiestas son sombra de lo que viene y que Yeshúa es el centro.",
      "mateoAha": "¡Aha! Entonces Emor no es solo \"habla\", sino \"habla con amor\" para enseñarnos a ser santos y a celebrar las fiestas que nos recuerdan a Yeshúa. ¡Qué genial!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2331+%C2%B7+VAYIKR%C3%81+%28LEV%C3%8DTICO%29&title=Emor+%C2%B7+%D7%90%D6%B1%D7%9E%D6%B9%D7%A8&left=%22Habla+%2F+Di%22&arrow=%F0%9F%93%9C&right=Lev%C3%ADtico+21%3A1%E2%80%9324%3A23&footer=Haftar%C3%A1%3A+Ezequiel+44%3A15%E2%80%9331+%C2%B7+Brit+Hadash%C3%A1%3A+Colosenses+2%3A16%E2%80%9317%3B+1+Corintios+15%3A20%E2%80%9323",
    "visualDiagramCaption": "Parashá #31 Emor (אֱמֹר): \"Habla / Di\" — Levítico 21:1–24:23 · Haftará: Ezequiel 44:15–31 · Brit Hadashá: Colosenses 2:16–17; 1 Corintios 15:20–23.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Emor: La santidad sacerdotal",
        "detail": "La parashá comienza con Dios diciendo a Moisés: \"Habla a los sacerdotes, los hijos de Aarón, y diles...\" (Levítico 21:1).\nLos sacerdotes debían ser santos, apartados para el servicio del Eterno.\nNo podían contaminarse con los muertos, excepto por familiares cercanos.\nTampoco podían casarse con mujeres profanas ni ejercer el sacerdocio si tenían defectos físicos.\nEsto nos enseña que quienes sirven a Dios deben cuidar su conducta y su corazón.\nHoy, como creyentes en Yeshúa, somos llamados a ser santos en nuestra vida diaria: en el colegio, con los amigos, en la familia.\nLa santidad no es aburrida, es vivir con excelencia y amor."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Las 7 Fiestas del Eterno (Moadim)",
        "detail": "Dios estableció un calendario de fiestas sagradas, llamadas Moadim (citas).\n1. Shabat: cada semana, un día de descanso y adoración.\n2. Pésaj (Pascua): recuerda la liberación de Egipto; apunta a la muerte de Yeshúa.\n3. Primicias (Bikkurim): la primera cosecha; apunta a la resurrección de Yeshúa.\n4. Shavuot (Pentecostés): la entrega de la Torá y el derramamiento del Espíritu Santo.\n5. Yom Teruá (Fiesta de las Trompetas): un llamado a despertar; apunta al retorno de Yeshúa.\n6. Yom Kipur (Día del Perdón): arrepentimiento y expiación; apunta a la obra redentora de Yeshúa.\n7. Sucot (Fiesta de las Cabañas): recuerda la protección en el desierto; apunta al reinado mesiánico.\nCada fiesta es una cita profética que nos habla de Yeshúa HaMashíaj."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Conexión con Yeshúa y las Escrituras",
        "detail": "La Haftará (Ezequiel 44:15–31) habla de los sacerdotes levitas que guardarán la santidad del santuario.\nEl Brit Hadashá nos dice en Colosenses 2:16–17 que las fiestas son \"sombra de lo que ha de venir, pero la realidad es Yeshúa\".\nY en 1 Corintios 15:20–23, Pablo declara que Yeshúa resucitó como primicias de los que durmieron.\nAsí, las fiestas de Emor no son rituales vacíos, sino profecías vivas que se cumplen en Yeshúa.\nComo jóvenes en Bolivia, podemos celebrar estas fiestas con gozo, recordando que somos parte del pueblo de Dios."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: Contando las fiestas",
        "problemLatex": "Enumera las 7 Fiestas del Eterno mencionadas en Levítico 23 y escribe una palabra clave para cada una.",
        "stepsLatex": [
          "1. Shabat: descanso.",
          "2. Pésaj: liberación.",
          "3. Primicias: resurrección.",
          "4. Shavuot: Espíritu Santo.",
          "5. Yom Teruá: trompetas.",
          "6. Yom Kipur: perdón.",
          "7. Sucot: cabañas."
        ],
        "finalAnswerLatex": "Las 7 fiestas son: Shabat, Pésaj, Primicias, Shavuot, Yom Teruá, Yom Kipur y Sucot."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: Presupuesto para celebrar Shabat",
        "problemLatex": "Tienes Bs. 100 para preparar una cena de Shabat. Compras pan trenzado (jalá) por Bs. 15, jugo de uva por Bs. 20 y velas por Bs. 10. ¿Cuánto te queda para el resto de la comida?",
        "stepsLatex": [
          "1. Suma los gastos: 15 + 20 + 10 = Bs. 45.",
          "2. Resta del presupuesto: 100 - 45 = Bs. 55.",
          "3. Te quedan Bs. 55 para el resto de la comida."
        ],
        "finalAnswerLatex": "Te quedan Bs. 55 para completar la cena de Shabat. ¡Shabat Shalom!"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Ver las fiestas como reglas frías",
      "wrongLatex": "Pensar que Emor es solo una lista de prohibiciones y rituales sin amor.",
      "rightTitle": "Forma correcta: Ver las fiestas como citas de amor con Dios",
      "rightLatex": "Entender que cada fiesta es una oportunidad para encontrarnos con el Eterno y recordar a Yeshúa.",
      "whyItHappens": "A veces leemos la Torá como un reglamento, pero Dios nos habla con amor para darnos vida abundante."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa la palabra hebrea Emor?",
      "options": [
        "Habla / Di",
        "Santidad",
        "Fiesta"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Emor significa \"Habla\" o \"Di\", y nos recuerda que Dios nos habla con amor.",
      "retryFeedback": "Casi. Revisa el inicio de la parashá: Dios le dice a Moisés \"Habla...\""
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál de estas fiestas apunta a la resurrección de Yeshúa?",
        "options": [
          "Pésaj",
          "Primicias",
          "Yom Kipur"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Primicias (Bikkurim) es figura de la resurrección de Yeshúa, como dice 1 Corintios 15:20.",
        "retryFeedback": "Pista: Es la fiesta de la primera cosecha, que se celebra al día siguiente del Shabat durante Pésaj."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Estás aprendiendo a celebrar las fiestas del Eterno con alegría.",
      "¡Jazak Ve'ematz! ¡Sé fuerte y valiente, campeón de la Torá!",
      "¡Muy bien! Yeshúa es el centro de todas las fiestas."
    ],
    "funErrorMessages": [
      "¡Ánimo! Vuelve a intentarlo, cada error es un escalón para aprender.",
      "No te preocupes, repasa el paso y verás que pronto lo dominas.",
      "¡Tranquilo! La Torá es un tesoro que se descubre paso a paso."
    ]
  },
  "parasha-32-behar": {
    "topicId": "parasha-32-behar",
    "realWorldHook": "¿Sabías que en Bolivia cuando alguien pierde su terreno o su casita, un familiar cercano puede ayudarlo a recuperarlo? En la Parashá Behar el Eterno nos enseña algo parecido: cada 50 años, en el Jubileo, las tierras vuelven a su familia original y los esclavos salen libres. ¡Es como un gran reinicio de amor y justicia!",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué el Eterno manda descansar la tierra un año entero y liberar a los esclavos cada 50 años? ¿No sería mejor trabajar siempre?",
      "profeExplain": "¡Qué buena pregunta, Mateo! Mira el gráfico: dice \"Behar · בְּהַר\" que significa \"En el monte\", y a la derecha apunta a Levítico 25:1–26:2. Allí el Eterno le explica a Moshé en el monte Sinaí que la tierra también necesita Shabat: cada 7 años se descansa (Shemitá), y cada 50 años llega el Yovel, el Jubileo, donde se proclama libertad y cada familia recupera su herencia. La Haftará (Jeremías 32:6–27) y el Brit Hadashá (Lucas 4:16–21; Gálatas 6:1–10) nos muestran que Yeshúa es el cumplimiento de ese Jubileo: Él trae libertad de verdad.",
      "mateoAha": "¡Aha! Entonces Behar no es solo una lista de reglas frías, sino el plan de amor del Eterno para que nadie se quede sin tierra, sin libertad ni sin esperanza. ¡Y Yeshúa es el Jubileo viviente!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2332+%C2%B7+VAYIKR%C3%81+%28LEV%C3%8DTICO%29&title=Behar+%C2%B7+%D7%91%D6%B0%D6%BC%D7%94%D6%B7%D7%A8&left=%22En+el+monte%22&arrow=%F0%9F%93%9C&right=Lev%C3%ADtico+25%3A1%E2%80%9326%3A2&footer=Haftar%C3%A1%3A+Jerem%C3%ADas+32%3A6%E2%80%9327+%C2%B7+Brit+Hadash%C3%A1%3A+Lucas+4%3A16%E2%80%9321%3B+G%C3%A1latas+6%3A1%E2%80%9310",
    "visualDiagramCaption": "Parashá #32 Behar (בְּהַר): \"En el monte\" — Levítico 25:1–26:2 · Haftará: Jeremías 32:6–27 · Brit Hadashá: Lucas 4:16–21; Gálatas 6:1–10.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El monte Sinaí: el lugar del encuentro",
        "detail": "La Parashá se llama Behar (בְּהַר), que significa \"En el monte\".\nEl Eterno habló a Moshé en el monte Sinaí, no en un palacio ni en una oficina, sino en un lugar alto y apartado.\nAllí le dio instrucciones muy especiales para el pueblo de Israel.\nEs como cuando en Bolivia subimos a un cerro para orar y sentirnos cerca del Eterno.\nEl monte nos recuerda que las leyes de Dios vienen del cielo, no de los hombres.\nPor eso, cada mandato de Behar es una carta de amor del Eterno para su pueblo."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "El Shabat de la tierra: Shemitá",
        "detail": "El Eterno ordenó que cada siete años la tierra descanse: es el año de Shemitá.\nDurante ese año no se siembra ni se cosecha lo que crece solo; se deja descansar la tierra.\nLo que nazca por sí mismo será para los pobres y para los animales.\nEs como cuando en tu casa apagas el celular un día para descansar y recargar energías.\nLa tierra también necesita su Shabat para producir mejor después.\nEsto nos enseña a confiar en que el Eterno proveerá, aunque no trabajemos ese año."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "El Yovel: el Jubileo de libertad",
        "detail": "Cada 50 años, después de siete semanas de años (7×7=49), se santifica el año 50: es el Yovel o Jubileo.\nEn ese año se proclama libertad en toda la tierra.\nCada persona regresa a su propiedad original y a su familia.\nLos esclavos son liberados y las deudas se perdonan.\nEs como un reinicio general: nadie se queda sin hogar ni sin esperanza.\nEl Yovel nos muestra el corazón justo y misericordioso del Eterno."
      },
      {
        "badge": "4️⃣ Paso clave",
        "title": "El Goel: el pariente redentor",
        "detail": "Si alguien empobrecía y vendía su tierra, un pariente cercano podía rescatarla: ese pariente se llama Goel (redentor).\nEl Goel paga el precio para que la tierra vuelva a la familia.\nTambién podía rescatar a un familiar que se había vendido como esclavo.\nEsto nos enseña que el Eterno usa a personas cercanas para ayudar y restaurar.\nYeshúa es nuestro Goel supremo: Él pagó el precio para rescatarnos y devolvernos la herencia eterna.\n¡Qué hermoso saber que nunca estamos solos en la dificultad!"
      },
      {
        "badge": "5️⃣ Paso clave",
        "title": "La Haftará: Jeremías y la compra de un campo",
        "detail": "La Haftará de Behar es Jeremías 32:6–27.\nAllí el profeta Jeremías compra un campo en Anatot como señal de esperanza, aunque Jerusalén estaba sitiada.\nEl Eterno le dice que aún después del exilio, la tierra volverá a ser comprada y habitada.\nEsto conecta con el Jubileo: el Eterno siempre restaura lo que parece perdido.\nAunque hoy veas problemas en tu familia o en tu colegio, el Eterno tiene planes de restauración.\n¡Su fidelidad es más grande que cualquier crisis!"
      },
      {
        "badge": "6️⃣ Paso clave",
        "title": "Yeshúa proclama el Jubileo",
        "detail": "En Lucas 4:16–21, Yeshúa va a la sinagoga de Nazaret y lee Isaías 61:1-2: \"El Espíritu del Eterno está sobre mí... para proclamar libertad a los cautivos\".\nLuego dice: \"Hoy se ha cumplido esta Escritura delante de vosotros\".\nYeshúa es el Jubileo encarnado: Él trae libertad espiritual, perdón y restauración.\nEn Gálatas 6:1–10 se nos llama a restaurar con mansedumbre a los que fallan, cumpliendo así la ley de Mashíaj.\nEso es vivir el Jubileo cada día: perdonar, ayudar y sembrar bondad.\n¡Yeshúa nos invita a ser agentes de libertad y restauración!"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: contar los años del Jubileo",
        "problemLatex": "Si el año 1 es el primer año después de entrar a la tierra, ¿cuál es el año del primer Jubileo? (Recuerda: 7 semanas de años + 1)",
        "stepsLatex": [
          "Cada semana de años tiene 7 años: 7 × 7 = 49 años.",
          "El año 50 es el Jubileo, después de los 49 años.",
          "Entonces, si empezamos en el año 1, el primer Jubileo es el año 50."
        ],
        "finalAnswerLatex": "El primer Jubileo es el año 50."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: el Goel y la restauración",
        "problemLatex": "Un hombre en Bolivia tiene una deuda de Bs. 5000 y vende su terreno. Su primo, como Goel, paga la deuda para recuperar el terreno. ¿Qué nos enseña esto sobre Yeshúa?",
        "stepsLatex": [
          "El Goel es un pariente cercano que paga el precio para rescatar lo perdido.",
          "Yeshúa es nuestro Goel: Él pagó con su vida para rescatarnos del pecado.",
          "Así como el terreno vuelve a la familia, Yeshúa nos devuelve la herencia eterna.",
          "Debemos imitar ese amor ayudando a otros a restaurarse (Gálatas 6:1)."
        ],
        "finalAnswerLatex": "Yeshúa es nuestro Pariente Redentor que paga el precio para restaurarnos y darnos libertad."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver solo reglas frías",
      "wrongLatex": "Behar = lista de leyes sobre tierra y esclavos, sin amor ni Yeshúa.",
      "rightTitle": "Forma correcta: ley de amor y restauración",
      "rightLatex": "Behar = el Eterno enseña justicia y misericordia; Yeshúa cumple el Jubileo de libertad espiritual.",
      "whyItHappens": "A veces leemos la Torá como un manual de reglas y olvidamos que cada mandato nace del amor del Eterno y apunta a Yeshúa. ¡Behar es una invitación a confiar y restaurar!"
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa Behar?",
      "options": [
        "En el monte",
        "En el desierto",
        "En la ciudad"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Behar (בְּהַר) significa \"En el monte\", porque el Eterno habló a Moshé en el monte Sinaí.",
      "retryFeedback": "Pista: la Parashá se llama así por el lugar donde el Eterno dio estas instrucciones. ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cada cuántos años se celebraba el Jubileo (Yovel)?",
        "options": [
          "Cada 7 años",
          "Cada 50 años",
          "Cada 100 años"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! El Jubileo era cada 50 años, después de siete semanas de años (7×7=49).",
        "retryFeedback": "Pista: son siete semanas de años más uno. ¡Vuelve a intentar!"
      },
      {
        "prompt": "⚡ ¿Quién es nuestro Goel (Pariente Redentor) según el Brit Hadashá?",
        "options": [
          "Moshé",
          "Yeshúa HaMashíaj",
          "El profeta Jeremías"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! Yeshúa es nuestro Goel, quien pagó el precio para rescatarnos y darnos libertad.",
        "retryFeedback": "Pista: Él proclamó libertad en Nazaret y cumplió el Jubileo. ¡Inténtalo otra vez!"
      }
    ],
    "funSuccessMessages": [
      "¡Jazak Ve'ematz! ¡Eres un campeón del Jubileo!",
      "¡Excelente! El Eterno te da sabiduría y valentía.",
      "¡Muy bien! Yeshúa te sonríe y te anima a seguir."
    ],
    "funErrorMessages": [
      "¡Ánimo! Cada error es una oportunidad para aprender y crecer.",
      "¡No te rindas! El Eterno está contigo, inténtalo de nuevo.",
      "¡Tú puedes! Recuerda: el Jubileo es tiempo de restauración."
    ]
  },
  "parasha-33-bejukotai": {
    "topicId": "parasha-33-bejukotai",
    "realWorldHook": "¿Alguna vez tus papás te dieron una mesada de Bs. 50 y te dijeron: \"cuídala y úsala bien\"? Así es Bejukotai: Dios nos da bendiciones y nos pide caminar en sus estatutos, no por obligación fría, sino por amor. ¡Acompáñanos a descubrir cómo la obediencia trae vida y alegría!",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué la parashá se llama Bejukotai, \"En mis estatutos\"? ¿Acaso Dios solo quiere reglas?",
      "profeExplain": "¡Qué buena pregunta, Mateo! Mira el gráfico: Bejukotai (בְּחֻקֹּתַי) significa \"En mis estatutos\" y abarca Levítico 26:3–27:34. La Haftará es Jeremías 16:19–17:14 y el Brit Hadashá incluye Juan 14:15–23 y 2 Corintios 6:16. Dios no da reglas frías: Él dice: \"Andaré entre ustedes y seré su Dios\" (Lv 26:12), y Yeshúa nos recuerda: \"Si me aman, guardarán mis mandamientos\" (Juan 14:15).",
      "mateoAha": "¡Aha! Entonces los estatutos no son una lista fría, sino la forma de caminar cerca de Dios y recibir sus bendiciones. ¡Jazak Ve'ematz!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2333+%C2%B7+VAYIKR%C3%81+%28LEV%C3%8DTICO%29&title=Bejukotai+%C2%B7+%D7%91%D6%B0%D6%BC%D7%97%D6%BB%D7%A7%D6%B9%D6%BC%D7%AA%D6%B7%D7%99&left=%22En+mis+estatutos%22&arrow=%F0%9F%93%9C&right=Lev%C3%ADtico+26%3A3%E2%80%9327%3A34&footer=Haftar%C3%A1%3A+Jerem%C3%ADas+16%3A19%E2%80%9317%3A14+%C2%B7+Brit+Hadash%C3%A1%3A+Juan+14%3A15%E2%80%9323%3B+2+Corintios+6%3A16",
    "visualDiagramCaption": "Parashá #33 Bejukotai (בְּחֻקֹּתַי): \"En mis estatutos\" — Levítico 26:3–27:34 · Haftará: Jeremías 16:19–17:14 · Brit Hadashá: Juan 14:15–23; 2 Corintios 6:16.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El nombre Bejukotai: estatutos con amor",
        "detail": "Bejukotai (בְּחֻקֹּתַי) significa \"En mis estatutos\".\nNo son reglas inventadas por hombres, sino las instrucciones de amor de Dios para que vivamos bien.\nEn Levítico 26:3 Dios dice: \"Si andan en mis estatutos y guardan mis mandamientos y los cumplen...\".\nCaminar en sus estatutos es como seguir el mapa que nos lleva a la bendición.\nYeshúa lo resumió así: \"Si me aman, guardarán mis mandamientos\" (Juan 14:15).\nNo es obligación fría, es respuesta de amor."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Las bendiciones de la obediencia",
        "detail": "Dios promete bendiciones concretas: lluvia a su tiempo, cosechas abundantes, paz en la tierra, y su presencia entre su pueblo.\nLevítico 26:12 dice: \"Andaré entre ustedes y seré su Dios, y ustedes serán mi pueblo\".\nEsa es la mayor bendición: la cercanía de Dios.\nEn Bolivia, esto se ve cuando una familia obedece a Dios y vive en paz, aunque tenga pruebas.\nLa obediencia no es para ganar el amor de Dios, sino para disfrutar de la vida que Él diseñó."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "La disciplina restauradora y los votos",
        "detail": "Si el pueblo se aleja, Dios advierte de consecuencias, pero no para destruir, sino para restaurar.\nÉl recuerda su pacto y no los abandona (Lv 26:44-45).\nLa disciplina de Dios es como la corrección de un padre amoroso: duele, pero nos acerca de nuevo.\nAdemás, Levítico 27 habla de votos consagrados: cuando prometemos algo a Dios, debemos cumplirlo con seriedad.\nYeshúa nos enseña a vivir en obediencia amorosa, no por miedo, sino por gratitud.\n2 Corintios 6:16 nos recuerda: \"Seré su Dios, y ellos serán mi pueblo\"."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: Bendición por obedecer",
        "problemLatex": "Según Levítico 26:3-4, ¿qué promete Dios si su pueblo anda en sus estatutos?",
        "stepsLatex": [
          "Leer Levítico 26:3: \"Si andan en mis estatutos...\"",
          "Leer Levítico 26:4: \"entonces les daré sus lluvias a su tiempo, y la tierra dará su producto...\"",
          "Identificar las bendiciones: lluvia, cosecha, fruto de los árboles."
        ],
        "finalAnswerLatex": "Dios promete lluvia a su tiempo, cosechas abundantes y fruto de los árboles. ¡Bendiciones concretas por caminar en sus estatutos!"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria: Presupuesto y obediencia",
        "problemLatex": "Mateo recibe Bs. 100 de mesada. Decide apartar Bs. 10 para una ofrenda especial y Bs. 20 para ayudar a un compañero necesitado. ¿Qué porcentaje de su mesada está usando para bendecir a otros? Si además quiere ahorrar Bs. 30, ¿cuánto le queda para sus gastos personales?",
        "stepsLatex": [
          "Ofrenda: Bs. 10 + ayuda: Bs. 20 = Bs. 30 para bendecir a otros.",
          "Porcentaje para bendecir: (30 / 100) × 100% = 30%.",
          "Ahorro: Bs. 30. Total usado: Bs. 30 + Bs. 30 = Bs. 60.",
          "Le queda para gastos personales: Bs. 100 - Bs. 60 = Bs. 40."
        ],
        "finalAnswerLatex": "Mateo usa el 30% para bendecir a otros y le quedan Bs. 40 para sus gastos personales. ¡Así se administra con obediencia y amor!"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver los estatutos como reglas frías",
      "wrongLatex": "Pensar: \"Debo obedecer para que Dios me ame\" o \"Si fallo, Dios me castiga sin misericordia\".",
      "rightTitle": "Forma correcta: estatutos como camino de amor y restauración",
      "rightLatex": "Entender: \"Obedezco porque Dios me ama y quiere lo mejor para mí; si fallo, Él me corrige y restaura\" (Lv 26:44; Juan 14:15).",
      "whyItHappens": "A veces olvidamos que Dios es un Padre amoroso y vemos sus mandamientos como una lista fría. Pero Bejukotai nos recuerda que Él desea habitar entre nosotros y bendecirnos."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa Bejukotai?",
      "options": [
        "En mis estatutos",
        "En mis caminos",
        "En mis mandamientos"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Bejukotai (בְּחֻקֹּתַי) significa \"En mis estatutos\". ¡Muy bien!",
      "retryFeedback": "Casi. Revisa el nombre hebreo: Bejukotai viene de \"jok\" (estatuto). ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué promete Dios en Levítico 26:12?",
        "options": [
          "Andaré entre ustedes y seré su Dios",
          "Les daré riquezas sin medida",
          "Les quitaré todas las pruebas"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Correcto! Dios promete su presencia: \"Andaré entre ustedes y seré su Dios\". ¡Qué bendición!",
        "retryFeedback": "Vuelve a leer Levítico 26:12. La promesa más grande es la presencia de Dios con su pueblo."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Estás caminando en los estatutos con alegría. ¡Jazak Ve'ematz!",
      "¡Muy bien! La obediencia trae bendición y la presencia de Dios te acompaña.",
      "¡Felicidades! Recuerda: Yeshúa dijo: \"Si me aman, guardarán mis mandamientos\" (Juan 14:15)."
    ],
    "funErrorMessages": [
      "¡Ánimo! Equivocarse es parte de aprender. Vuelve a intentarlo con confianza.",
      "No te desanimes. Dios es paciente y nos ayuda a crecer. ¡Inténtalo otra vez!",
      "¡Tú puedes! Revisa la pista y sigue adelante. ¡Jazak Ve'ematz!"
    ]
  },
  "parasha-34-bamidbar": {
    "topicId": "parasha-34-bamidbar",
    "realWorldHook": "¿Alguna vez te perdiste en un lugar lleno de gente y no sabías dónde pararte? En el campamento de Israel, cada familia tenía su lugar exacto alrededor del Tabernáculo, ¡como cuando en el colegio formamos filas ordenadas para entrar al aula!",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué Dios hizo un censo tan detallado de las tribus? ¿No es solo una lista de números?",
      "profeExplain": "¡Muy buena pregunta, Mateo! Mira el gráfico: Bamidbar significa \"En el desierto\", y ahí Dios organizó a las 12 tribus alrededor del Tabernáculo. Cada tribu tenía un lugar y una tarea, como los miembros de un cuerpo. En Números 1:1–4:20 vemos que Dios los contó uno por uno, no como números fríos, sino como hijos amados con un propósito único.",
      "mateoAha": "¡Aha! Entonces el censo no era para presumir cuántos eran, sino para mostrar que cada uno importa y tiene un lugar especial cerca de Dios. ¡Como en mi salón, cada compañero tiene su sitio y su don!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2334+%C2%B7+BAMIDBAR+%28N%C3%9AMEROS%29&title=Bamidbar+%C2%B7+%D7%91%D6%B0%D6%BC%D7%9E%D6%B4%D7%93%D6%B0%D7%91%D6%B7%D6%BC%D7%A8&left=%22En+el+desierto%22&arrow=%F0%9F%93%9C&right=N%C3%BAmeros+1%3A1%E2%80%934%3A20&footer=Haftar%C3%A1%3A+Oseas+2%3A1%E2%80%9322+%C2%B7+Brit+Hadash%C3%A1%3A+1+Corintios+12%3A12%E2%80%9327%3B+Apocalipsis+7%3A1%E2%80%938",
    "visualDiagramCaption": "Parashá #34 Bamidbar (בְּמִדְבַּר): \"En el desierto\" — Números 1:1–4:20 · Haftará: Oseas 2:1–22 · Brit Hadashá: 1 Corintios 12:12–27; Apocalipsis 7:1–8.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El desierto: lugar de encuentro",
        "detail": "Bamidbar (בְּמִדְבַּר) significa \"En el desierto\".\nNo es un lugar vacío y triste, sino el escenario donde Dios habla cara a cara con su pueblo.\nAllí, en el desierto, Dios le dice a Moisés: \"Cuenta a los hijos de Israel...\" (Números 1:2).\nEl desierto nos enseña a depender de Dios cada día, como cuando en Bolivia esperamos la lluvia para los cultivos.\nDios no los sacó de Egipto para dejarlos perdidos, sino para organizarlos como una familia alrededor de su presencia."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "El censo: cada uno cuenta",
        "detail": "Dios ordenó contar a los varones de 20 años para arriba, aptos para la guerra.\nPero no era solo un número: cada nombre representaba una familia, una historia, un futuro.\nAsí como en tu colegio el profesor pasa lista y sabe quién está presente, Dios conoce a cada uno de sus hijos.\nEl censo mostraba que Israel era un ejército ordenado, pero también un pueblo amado.\nEn 1 Corintios 12:12–27, Pablo nos recuerda que todos somos miembros del Cuerpo de Mashíaj, y cada uno es necesario."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "El campamento: orden alrededor del Tabernáculo",
        "detail": "Las 12 tribus acampaban alrededor del Tabernáculo, con los levitas en el centro.\nCada tribu tenía su bandera y su lugar asignado (Números 2).\nEl Tabernáculo era el centro: la presencia de Dios en medio de su pueblo.\nAsí como en una familia boliviana todos se sientan alrededor de la mesa, Dios quería que su pueblo viviera alrededor de Él.\nEsto nos enseña que la comunidad se construye cuando Yeshúa está en el centro."
      },
      {
        "badge": "4️⃣ Paso clave",
        "title": "Los levitas: servicio y cuidado",
        "detail": "Los levitas fueron apartados para cuidar el Tabernáculo y ayudar a los sacerdotes.\nNo recibieron heredad de tierra, porque su herencia era el servicio a Dios.\nEllos desarmaban, transportaban y armaban el Tabernáculo en cada etapa del viaje.\nSu trabajo era humilde pero esencial: sin ellos, el culto no funcionaba.\nEn el Brit Hadashá, Yeshúa nos enseña que el que sirve es el más grande (Marcos 10:43-45)."
      },
      {
        "badge": "5️⃣ Paso clave",
        "title": "Conexión con la Haftará y el Brit Hadashá",
        "detail": "La Haftará (Oseas 2:1–22) habla de restauración: Dios vuelve a llamar a su pueblo \"hijos del Dios viviente\".\nAunque el desierto parecía castigo, Dios prometía un futuro de esperanza.\nEn Apocalipsis 7:1–8, vemos un censo celestial: 144,000 sellados de las tribus de Israel.\nEsto nos recuerda que Dios sigue contando a su pueblo y guardando un lugar para cada uno.\nYeshúa HaMashíaj es el centro de ese campamento eterno, y en Él todos tenemos parte."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: contar y ordenar",
        "problemLatex": "En el campamento de Israel, la tribu de Judá tenía 74,600 hombres. Si se suman los de Isacar (54,400) y Zabulón (57,400), ¿cuántos hombres había en el campamento del este?",
        "stepsLatex": [
          "Sumamos los tres números: $74,600 + 54,400 + 57,400$.",
          "Primero $74,600 + 54,400 = 129,000$.",
          "Luego $129,000 + 57,400 = 186,400$."
        ],
        "finalAnswerLatex": "En el campamento del este había $186,400$ hombres."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: presupuesto para el campamento",
        "problemLatex": "La comunidad de jóvenes de tu barrio en Bolivia quiere organizar un campamento de 3 días. Cada día cuesta Bs. 50 por persona. Si asisten 15 jóvenes, ¿cuánto necesitan en total? Y si tienen Bs. 2,000, ¿cuánto les sobra o falta?",
        "stepsLatex": [
          "Costo por persona por 3 días: $50 \\times 3 = 150$ Bs.",
          "Costo total para 15 jóvenes: $150 \\times 15 = 2,250$ Bs.",
          "Comparación con el presupuesto: $2,250 - 2,000 = 250$ Bs. Faltan 250 Bs."
        ],
        "finalAnswerLatex": "Necesitan Bs. 2,250; les faltan Bs. 250 para completar el presupuesto."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver solo números fríos",
      "wrongLatex": "Pensar que Bamidbar es solo una lista de reglas y censos sin amor: \"Dios solo quiere contar cuántos somos y darnos órdenes\".",
      "rightTitle": "Forma correcta: ver el corazón de Dios",
      "rightLatex": "Entender que cada número representa una persona amada, con un lugar y un propósito alrededor de la presencia de Dios, como los miembros del Cuerpo de Mashíaj (1 Corintios 12:12–27).",
      "whyItHappens": "A veces leemos la Torá como un libro de historia o de reglas, y olvidamos que Dios nos habla con ternura. Él nos cuenta porque le importamos, no para hacernos sentir un número."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa la palabra hebrea Bamidbar?",
      "options": [
        "En el desierto",
        "En la ciudad",
        "En el monte"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Bamidbar significa \"En el desierto\", el lugar donde Dios organizó a su pueblo alrededor de su presencia.",
      "retryFeedback": "Casi... recuerda el título de la parashá: Bamidbar se traduce como \"En el desierto\". ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Quiénes acampaban más cerca del Tabernáculo?",
        "options": [
          "Los levitas",
          "La tribu de Judá",
          "Los extranjeros"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Los levitas estaban en el centro, encargados de cuidar el Tabernáculo y servir a Dios.",
        "retryFeedback": "Pista: eran los encargados del servicio del Tabernáculo, no tenían heredad de tierra. ¡Vuelve a intentar!"
      },
      {
        "prompt": "⚡ ¿Qué nos enseña 1 Corintios 12:12–27 sobre el campamento?",
        "options": [
          "Que todos somos miembros del Cuerpo de Mashíaj y cada uno es importante",
          "Que solo los más fuertes importan",
          "Que debemos competir por el primer lugar"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Correcto! Así como cada tribu tenía su lugar, cada miembro del Cuerpo de Mashíaj es necesario y amado.",
        "retryFeedback": "Recuerda: Pablo compara la comunidad con un cuerpo, donde todos los miembros son necesarios. ¡Inténtalo otra vez!"
      }
    ],
    "funSuccessMessages": [
      "¡Jazak Ve'ematz! ¡Eres valiente y sabio como un hijo del desierto!",
      "¡Excelente! Dios te cuenta entre sus elegidos, ¡sigue así!",
      "¡Muy bien! Yeshúa te da un lugar especial en su campamento."
    ],
    "funErrorMessages": [
      "¡Ánimo! Hasta Moisés tuvo que aprender a contar; ¡inténtalo de nuevo!",
      "No te desanimes, en el desierto también se aprende. ¡Vuelve a intentar!",
      "¡Tranquilo! Dios tiene paciencia contigo, como con Israel en el desierto."
    ]
  },
  "parasha-35-naso": {
    "topicId": "parasha-35-naso",
    "realWorldHook": "¿Alguna vez has sentido que una bendición de alguien te cambia el día? En Bolivia, cuando un abuelo te dice 'Dios te bendiga' antes de ir al colegio, ¡algo especial pasa! Hoy descubriremos la bendición más famosa de la Torá, la que los sacerdotes daban al pueblo, y veremos cómo Yeshúa nos trae esa misma luz y Shalom.",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué en Nasó se habla de un voto de nazireo y de la bendición de los sacerdotes? ¿No son cosas muy distintas?",
      "profeExplain": "¡Buena pregunta, Mateo! En Nasó (נָשֹׂא), que significa 'Eleva / Toma cuenta', el Eterno nos enseña dos tesoros: primero, el voto del nazireo, una forma especial de dedicarse a Él; y segundo, la Bendición Sacerdotal (Birkat Kohanim) en Números 6:24–26, donde los sacerdotes elevan las manos y pronuncian la luz del rostro del Eterno y su Shalom sobre el pueblo. Esta parashá abarca Números 4:21–7:89, y se conecta con la Haftará de Jueces 13:2–25 (el nacimiento de Sansón, otro nazireo) y con el Brit Hadashá en Hechos 21:23–26 y Lucas 1:11–17 (el anuncio a Zacarías).",
      "mateoAha": "¡Aha! Entonces Nasó nos enseña que dedicarse a Dios (como el nazireo) y recibir su bendición (la Birkat Kohanim) van juntos: ¡es elevar nuestra vida hacia Él y recibir su luz y Shalom!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2335+%C2%B7+BAMIDBAR+%28N%C3%9AMEROS%29&title=Nas%C3%B3+%C2%B7+%D7%A0%D6%B8%D7%A9%D6%B9%D7%82%D7%90&left=%22Eleva+%2F+Toma+cuenta%22&arrow=%F0%9F%93%9C&right=N%C3%BAmeros+4%3A21%E2%80%937%3A89&footer=Haftar%C3%A1%3A+Jueces+13%3A2%E2%80%9325+%C2%B7+Brit+Hadash%C3%A1%3A+Hechos+21%3A23%E2%80%9326%3B+Lucas+1%3A11%E2%80%9317",
    "visualDiagramCaption": "Parashá #35 Nasó (נָשֹׂא): \"Eleva / Toma cuenta\" — Números 4:21–7:89 · Haftará: Jueces 13:2–25 · Brit Hadashá: Hechos 21:23–26; Lucas 1:11–17.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El voto del nazireo: dedicación especial",
        "detail": "En Números 6:1–21, el Eterno da instrucciones para el nazireo (נָזִיר), alguien que se aparta voluntariamente para Él por un tiempo.\n\nTres cosas importantes:\n1. No beber vino ni bebida fermentada.\n2. No cortar su cabello.\n3. No tocar cadáveres.\n\nEsto no era una regla fría, sino una forma de decir: 'Quiero estar cerca de ti, Eterno'. En Bolivia, un joven puede dedicar tiempo especial a Dios, por ejemplo, ayunando de redes sociales o levantándose temprano para orar. ¡No es por obligación, sino por amor!\n\nLa Haftará (Jueces 13) nos cuenta que Sansón fue nazireo desde el vientre, y en Lucas 1:11–17, Juan el Bautista también tuvo un llamado especial de dedicación. Yeshúa mismo fue apartado para la misión más grande."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "La Bendición Sacerdotal (Birkat Kohanim)",
        "detail": "En Números 6:24–26 encontramos las palabras que los sacerdotes, hijos de Aarón, debían pronunciar sobre el pueblo:\n\n'YHVH te bendiga y te guarde;\nYHVH haga resplandecer su rostro sobre ti y tenga de ti misericordia;\nYHVH alce sobre ti su rostro y te dé Shalom.'\n\nEsta bendición tiene tres partes, cada una con el Nombre del Eterno:\n1. Bendición y protección.\n2. Luz del rostro y gracia.\n3. Shalom (paz completa).\n\nNo es un simple deseo, es una declaración de que Dios mismo se involucra en nuestra vida. En Bolivia, cuando un padre bendice a sus hijos en Shabat, está reflejando esta bendición sacerdotal. Yeshúa, nuestro Sumo Sacerdote, nos trae esa luz y Shalom (Juan 14:27)."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Las ofrendas de los príncipes y la unidad",
        "detail": "En Números 7:1–89, los líderes de las 12 tribus traen ofrendas para la dedicación del Tabernáculo. Cada uno trae lo mismo: un plato de plata, un jarro de plata, una cuchara de oro, animales para holocausto y sacrificio por el pecado.\n\nAunque eran 12, todos participaron con generosidad. Esto nos enseña que en la comunidad de fe, cada uno aporta según sus posibilidades, pero todos son importantes. En Bolivia, podemos ver esto cuando en la congregación todos cooperan para una actividad: unos traen comida, otros ayudan con la limpieza, otros oran. ¡La unidad se construye con la participación de todos!\n\nAdemás, esta parashá nos recuerda que la presencia de Dios habita en medio de su pueblo cuando hay obediencia y corazón dispuesto."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: Contando las bendiciones",
        "problemLatex": "La Bendición Sacerdotal tiene tres partes. Si un sacerdote la pronuncia sobre 5 personas, ¿cuántas bendiciones individuales se imparten en total?",
        "stepsLatex": [
          "Cada persona recibe las tres partes de la bendición: protección, luz y Shalom.",
          "Multiplicamos: $3 \\times 5 = 15$.",
          "Entonces, se imparten 15 bendiciones individuales."
        ],
        "finalAnswerLatex": "15 bendiciones individuales."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: Presupuesto para una ofrenda comunitaria",
        "problemLatex": "En tu congregación en Bolivia, quieren reunir una ofrenda especial como los príncipes de Números 7. Cada uno de los 12 jóvenes aporta Bs. 50. Si además reciben una donación de Bs. 200, ¿cuánto dinero reunirán en total?",
        "stepsLatex": [
          "Aporte de los 12 jóvenes: $12 \\times 50 = 600$ Bs.",
          "Sumamos la donación: $600 + 200 = 800$ Bs.",
          "El total reunido es 800 Bs."
        ],
        "finalAnswerLatex": "800 Bs."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver la Torá como reglas frías",
      "wrongLatex": "Pensar que Nasó es solo una lista de prohibiciones para el nazireo y fórmulas para los sacerdotes, sin conexión con el amor de Dios.",
      "rightTitle": "Forma correcta: ver el corazón de Dios",
      "rightLatex": "Entender que cada mandato es una invitación a acercarnos a Él: el nazireo se dedica por amor, y la bendición sacerdotal es Dios mismo brillando sobre nosotros con Shalom.",
      "whyItHappens": "A veces leemos la Biblia como un manual de reglas y olvidamos que detrás de cada instrucción está el corazón amoroso del Eterno y la obra de Yeshúa HaMashíaj."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre 'Nasó'?",
      "options": [
        "Eleva / Toma cuenta",
        "Camina / Viaja",
        "Canta / Alaba"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Nasó (נָשֹׂא) significa 'Eleva / Toma cuenta', y nos invita a elevar nuestra vida hacia Dios.",
      "retryFeedback": "Casi. Revisa el título de la parashá: Nasó se traduce como 'Eleva / Toma cuenta'."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuántas partes tiene la Bendición Sacerdotal en Números 6:24–26?",
        "options": [
          "Una sola",
          "Dos partes",
          "Tres partes"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Muy bien! Son tres partes: protección, luz del rostro y Shalom.",
        "retryFeedback": "Vuelve a leer Números 6:24–26: verás tres declaraciones con el Nombre del Eterno."
      },
      {
        "prompt": "⚡ ¿Qué personaje del Brit Hadashá fue nazireo desde el vientre, según Lucas 1:11–17?",
        "options": [
          "Juan el Bautista",
          "Pedro",
          "Pablo"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Correcto! Juan el Bautista tuvo un llamado especial de dedicación desde antes de nacer.",
        "retryFeedback": "Lee Lucas 1:11–17: el ángel anuncia el nacimiento de un niño que sería apartado para el Eterno."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Estás elevando tu entendimiento como Nasó nos enseña. ¡Jazak Ve'ematz!",
      "¡Muy bien! La luz del rostro del Eterno brilla sobre ti con Shalom.",
      "¡Genial! Cada paso que das te acerca más a la bendición sacerdotal."
    ],
    "funErrorMessages": [
      "¡Ánimo! No te preocupes, vuelve a intentarlo. La Torá es un tesoro que se descubre paso a paso.",
      "¡Tranquilo! Equivocarse es parte de aprender. ¡Sigue adelante con valentía!",
      "¡No te rindas! Recuerda que el Eterno te bendice y te guarda siempre."
    ]
  },
  "parasha-36-behaaloteja": {
    "topicId": "parasha-36-behaaloteja",
    "realWorldHook": "¿Alguna vez te quedaste sin batería en medio de una noche oscura o se fue la luz en tu casa en Bolivia? ¡Qué alivio cuando alguien enciende una luz! En la Parashá Behaalotejá descubrimos cómo Dios nos da luz, segundas oportunidades y valentía para seguir adelante.",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué la Torá habla tanto de encender la Menorá y de trompetas de plata? ¿No son solo cosas antiguas?",
      "profeExplain": "¡Excelente pregunta, Mateo! Mira el gráfico: Behaalotejá significa \"Cuando enciendas\" y abarca Números 8:1–12:16. Ahí Dios le dice a Moisés que Aarón encienda las siete lámparas de la Menorá para que den luz hacia adelante. También se habla de Pésaj Shení, una segunda oportunidad para celebrar la Pascua, y de trompetas de plata para convocar al pueblo. La Haftará (Zacarías 2:14–4:7) y el Brit Hadashá (Juan 8:12; Hebreos 3:1–6) nos muestran que Yeshúa es la Luz del mundo y nuestro Sumo Sacerdote fiel.",
      "mateoAha": "¡Aha! Entonces encender la Menorá no es solo un ritual: ¡es un recordatorio de que Dios nos da luz, segundas oportunidades y nos llama a ser valientes! ¡Jazak Ve'ematz!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2336+%C2%B7+BAMIDBAR+%28N%C3%9AMEROS%29&title=Behaalotej%C3%A1+%C2%B7+%D7%91%D6%B0%D6%BC%D7%94%D6%B7%D7%A2%D6%B2%D7%9C%D6%B9%D7%AA%D6%B0%D7%9A%D6%B8&left=%22Cuando+enciendas%22&arrow=%F0%9F%93%9C&right=N%C3%BAmeros+8%3A1%E2%80%9312%3A16&footer=Haftar%C3%A1%3A+Zacar%C3%ADas+2%3A14%E2%80%934%3A7+%C2%B7+Brit+Hadash%C3%A1%3A+Juan+8%3A12%3B+Hebreos+3%3A1%E2%80%936",
    "visualDiagramCaption": "Parashá #36 Behaalotejá (בְּהַעֲלֹתְךָ): \"Cuando enciendas\" — Números 8:1–12:16 · Haftará: Zacarías 2:14–4:7 · Brit Hadashá: Juan 8:12; Hebreos 3:1–6.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "La Menorá: luz que se eleva",
        "detail": "En Números 8:1–4, Dios le dice a Moisés: \"Habla a Aarón y dile: Cuando enciendas las lámparas, las siete lámparas alumbrarán hacia adelante del candelabro\".\nLa palabra Behaalotejá viene de \"subir\" o \"elevar\": la luz debía elevarse, no quedarse escondida.\nAsí como en tu casa encendemos una lámpara para estudiar o para no tropezar, Dios quiere que su luz ilumine nuestro camino diario.\nYeshúa dijo: \"Yo soy la luz del mundo\" (Juan 8:12). Esa luz nos ayuda a tomar buenas decisiones en el colegio, con amigos y en familia.\nNo es una regla fría: es el amor de Dios que nos guía y nos da esperanza."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Pésaj Shení: segunda oportunidad",
        "detail": "En Números 9:1–14, algunos israelitas no pudieron celebrar la Pascua porque estaban ritualmente impuros.\nEllos preguntaron a Moisés, y Dios dio una solución: un mes después podrían celebrar Pésaj Shení, la \"segunda Pascua\".\nEsto nos enseña que Dios es misericordioso y da segundas oportunidades. Si te equivocaste en un examen o fallaste con un amigo, ¡puedes intentarlo de nuevo con la ayuda de Dios!\nEn Bolivia, cuando reprobamos una materia o perdemos una oportunidad, podemos pedir ayuda y esforzarnos otra vez. Dios no nos descarta.\nYeshúa es nuestra Pascua (1 Corintios 5:7) y nos ofrece perdón y un nuevo comienzo."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Trompetas de plata y humildad de Moisés",
        "detail": "En Números 10:1–10, Dios ordena hacer dos trompetas de plata para convocar a la comunidad y para las fiestas.\nEl sonido de las trompetas recordaba al pueblo que Dios estaba con ellos y que debían reunirse.\nMás adelante, en Números 12, María y Aarón hablan contra Moisés, pero Moisés era muy humilde, más que cualquier hombre sobre la tierra (Números 12:3).\nLa humildad de Moisés nos enseña a no buscar siempre tener la razón, sino a confiar en Dios y escuchar a los demás.\nEn el Brit Hadashá, Hebreos 3:1–6 compara a Moisés con Yeshúa: Moisés fue fiel como siervo, pero Yeshúa es fiel como Hijo sobre la casa de Dios. ¡Qué privilegio pertenecer a su familia!"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: encender la luz",
        "problemLatex": "Imagina que tienes 7 lámparas en una Menorá y cada una debe apuntar hacia adelante. Si enciendes 3 lámparas, ¿cuántas faltan por encender?",
        "stepsLatex": [
          "Total de lámparas: $7$.",
          "Lámparas encendidas: $3$.",
          "Restamos: $7 - 3 = 4$."
        ],
        "finalAnswerLatex": "Faltan $4$ lámparas por encender. ¡Así como la Menorá, podemos llevar luz a los demás!"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria: segunda oportunidad",
        "problemLatex": "En tu colegio en Bolivia, un examen de matemáticas vale 100 puntos y necesitas 60 para aprobar. Sacaste 45. Si tienes una segunda oportunidad (como Pésaj Shení) y en el examen de recuperación sacas 75, ¿cuál es tu promedio final si el profesor promedia ambas notas?",
        "stepsLatex": [
          "Nota 1: $45$.",
          "Nota 2: $75$.",
          "Suma: $45 + 75 = 120$.",
          "Promedio: $120 \\div 2 = 60$."
        ],
        "finalAnswerLatex": "Tu promedio final es $60$, ¡aprobaste! Dios nos da segundas oportunidades para crecer y esforzarnos."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver la Torá como reglas frías",
      "wrongLatex": "Pensar: \"Behaalotejá es solo una lista de instrucciones sobre lámparas y trompetas, sin amor ni significado para mí.\"",
      "rightTitle": "Forma correcta: ver el amor de Dios y a Yeshúa",
      "rightLatex": "Entender: \"La Menorá nos recuerda que Yeshúa es la Luz del mundo; Pésaj Shení nos muestra la gracia de una segunda oportunidad; las trompetas nos llaman a congregarnos; y la humildad de Moisés nos enseña a servir con amor.\"",
      "whyItHappens": "A veces leemos la Biblia rápido y olvidamos que cada mandato tiene un propósito de amor. Dios no nos da reglas para fastidiarnos, sino para guiarnos a una vida plena con Él."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre Behaalotejá?",
      "options": [
        "Cuando enciendas",
        "Cuando viajes",
        "Cuando cantes"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Behaalotejá significa \"Cuando enciendas\", y nos habla de encender la Menorá para dar luz.",
      "retryFeedback": "Casi. Revisa el título de la parashá: se trata de encender las lámparas."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué nos enseña Pésaj Shení?",
        "options": [
          "Que solo hay una oportunidad en la vida",
          "Que Dios da segundas oportunidades",
          "Que la Pascua ya no se celebra"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Pésaj Shení es la segunda Pascua, una muestra de la gracia y misericordia de Dios.",
        "retryFeedback": "Piénsalo: los israelitas no pudieron celebrar la Pascua a tiempo, pero Dios les dio otra fecha. ¡Eso es una segunda oportunidad!"
      },
      {
        "prompt": "⚡ ¿A quién compara Hebreos 3:1–6 con Moisés?",
        "options": [
          "A Aarón",
          "A Josué",
          "A Yeshúa"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Correcto! Yeshúa es fiel como Hijo sobre la casa de Dios, mientras Moisés fue fiel como siervo.",
        "retryFeedback": "Lee Hebreos 3:1–6: allí se habla de Yeshúa como el Hijo fiel."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! ¡Estás encendiendo tu luz como la Menorá!",
      "¡Muy bien! ¡Jazak Ve'ematz, sigue adelante con valentía!",
      "¡Genial! Yeshúa es tu luz y tu segunda oportunidad."
    ],
    "funErrorMessages": [
      "¡No te rindas! Recuerda: Pésaj Shení nos enseña que siempre hay una segunda oportunidad.",
      "¡Ánimo! Vuelve a intentarlo, la luz de Dios te guía.",
      "¡Tranquilo! Moisés era humilde y aprendía paso a paso. ¡Tú también puedes!"
    ]
  },
  "parasha-37-shelaj": {
    "topicId": "parasha-37-shelaj",
    "realWorldHook": "¿Alguna vez te pidieron ir a un lugar nuevo y te dio miedo? En Bolivia, cuando alguien te invita a una aventura (como subir al teleférico o ir a una feria lejana), puedes sentir nervios. ¡Pero la fe en Dios nos da valentía! Hoy aprenderemos cómo los espías de Israel enfrentaron el miedo y cómo los Tzitzit nos recuerdan confiar en Él.",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué la Parashá se llama Shelaj (שְׁלַח) y qué significa 'Envía'?",
      "profeExplain": "¡Excelente pregunta, Mateo! Shelaj (שְׁלַח) significa 'Envía', y esta parashá (Números 13:1–15:41) comienza cuando Dios envía a 12 espías a explorar la Tierra Prometida. Diez de ellos regresaron con miedo, pero Josué y Caleb confiaron en Dios. Además, la Haftará (Josué 2:1–24) nos muestra a Rajab, una mujer valiente que confió en el Dios de Israel, y el Brit Hadashá (Hebreos 3:7–4:2; Mateo 9:20–22) nos enseña a caminar por fe y no por temor, como la mujer que tocó el Tzitzit del manto de Yeshúa y fue sanada.",
      "mateoAha": "¡Aha! Entonces 'Shelaj' nos recuerda que Dios nos envía a vivir con fe, no con miedo, y que los Tzitzit nos ayudan a recordar Sus mandamientos. ¡Qué emocionante!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2337+%C2%B7+BAMIDBAR+%28N%C3%9AMEROS%29&title=Shelaj+%C2%B7+%D7%A9%D6%B0%D7%81%D7%9C%D6%B7%D7%97&left=%22Env%C3%ADa%22&arrow=%F0%9F%93%9C&right=N%C3%BAmeros+13%3A1%E2%80%9315%3A41&footer=Haftar%C3%A1%3A+Josu%C3%A9+2%3A1%E2%80%9324+%C2%B7+Brit+Hadash%C3%A1%3A+Hebreos+3%3A7%E2%80%934%3A2%3B+Mateo+9%3A20%E2%80%9322",
    "visualDiagramCaption": "Parashá #37 Shelaj (שְׁלַח): \"Envía\" — Números 13:1–15:41 · Haftará: Josué 2:1–24 · Brit Hadashá: Hebreos 3:7–4:2; Mateo 9:20–22.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El envío de los espías",
        "detail": "Dios le dijo a Moisés: 'Envía hombres a explorar la tierra de Canaán' (Números 13:1-2).\nSe eligieron 12 líderes, uno por cada tribu de Israel.\nSu misión: ver la tierra, sus frutos, sus ciudades y su gente.\nDespués de 40 días, regresaron con uvas gigantes, granadas e higos.\nPero diez de ellos sintieron miedo y dijeron: '¡La gente es demasiado fuerte!'\nSolo Josué y Caleb confiaron en que Dios les daría la victoria."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Fe vs. temor",
        "detail": "El pueblo escuchó el reporte de miedo y se desanimó.\nDios se entristeció porque no confiaron en Él después de tantos milagros.\nComo consecuencia, esa generación no entró a la Tierra Prometida.\nPero Josué y Caleb fueron valientes y dijeron: '¡Dios está con nosotros!'\nLa lección: caminar por fe significa confiar en Dios aunque las circunstancias parezcan difíciles."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Los Tzitzit: recordatorio de amor",
        "detail": "Dios ordenó a los israelitas hacer flecos (Tzitzit) en las esquinas de sus vestidos (Números 15:37-41).\nAl verlos, recordarían todos los mandamientos de Dios y los cumplirían.\nNo son una regla fría, sino una señal de amor y pertenencia al pueblo de Dios.\nYeshúa mismo usó Tzitzit, y una mujer enferma tocó el borde de su manto y fue sanada (Mateo 9:20-22).\nAsí, los Tzitzit nos conectan con Yeshúa y nos recuerdan vivir con fe."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: confiar en Dios",
        "problemLatex": "Si tienes que presentar un examen difícil y sientes miedo, ¿qué harías siguiendo el ejemplo de Josué y Caleb?",
        "stepsLatex": [
          "Recuerda que Dios está contigo y te da fuerzas.",
          "Estudia con dedicación y ora pidiendo sabiduría.",
          "Enfrenta el examen con valentía, confiando en que Dios te ayudará."
        ],
        "finalAnswerLatex": "Confiar en Dios y actuar con valentía, como Josué y Caleb."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: los Tzitzit en la vida diaria",
        "problemLatex": "Imagina que tienes Bs. 20 para comprar un regalo a un amigo. Ves un llavero con Tzitzit que cuesta Bs. 15, pero también quieres comprarle un dulce de Bs. 5. ¿Cómo aplicas el mandamiento de los Tzitzit para recordar a Dios en tus decisiones?",
        "stepsLatex": [
          "Reconocer que los Tzitzit nos recuerdan los mandamientos de Dios, como amar al prójimo.",
          "Decidir comprar el llavero con Tzitzit (Bs. 15) y el dulce (Bs. 5), usando todo el presupuesto para bendecir a tu amigo.",
          "Explicar a tu amigo que el llavero con Tzitzit te recordó elegir con amor y fe."
        ],
        "finalAnswerLatex": "Usar los Tzitzit como recordatorio para tomar decisiones basadas en el amor de Dios, bendiciendo a otros."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver los Tzitzit como reglas frías",
      "wrongLatex": "Pensar: 'Debo usar Tzitzit solo porque es una orden, sin entender su propósito.'",
      "rightTitle": "Forma correcta: recordatorio de amor y fe",
      "rightLatex": "Entender: 'Los Tzitzit me recuerdan el amor de Dios y me animan a seguir a Yeshúa con fe.'",
      "whyItHappens": "A veces olvidamos que los mandamientos de Dios son expresiones de Su amor y no simples reglas. Los Tzitzit nos ayudan a recordar Su presencia y a vivir con valentía."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre de la Parashá 'Shelaj'?",
      "options": [
        "Enviar",
        "Recordar",
        "Caminar"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! Shelaj (שְׁלַח) significa 'Envía', y nos recuerda que Dios envía a sus siervos con propósito.",
      "retryFeedback": "Casi. Revisa el título de la parashá: Shelaj se traduce como 'Envía'."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Quiénes fueron los dos espías que confiaron en Dios?",
        "options": [
          "Josué y Caleb",
          "Moisés y Aarón",
          "Pedro y Juan"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Josué y Caleb fueron valientes y confiaron en las promesas de Dios.",
        "retryFeedback": "Pista: fueron los únicos que dijeron '¡Dios está con nosotros!'"
      },
      {
        "prompt": "⚡ ¿Qué mujer tocó el Tzitzit del manto de Yeshúa y fue sanada?",
        "options": [
          "La mujer samaritana",
          "La mujer con flujo de sangre",
          "María Magdalena"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! La mujer que había estado enferma por 12 años tocó el borde del manto de Yeshúa y fue sanada (Mateo 9:20-22).",
        "retryFeedback": "Pista: sucedió cuando Yeshúa iba camino a casa de Jairo."
      }
    ],
    "funSuccessMessages": [
      "¡Jazak Ve'ematz! ¡Sé fuerte y valiente, como Josué y Caleb!",
      "¡Excelente! Estás caminando por fe y no por temor. ¡Sigue así!"
    ],
    "funErrorMessages": [
      "¡No te desanimes! La fe crece paso a paso. ¡Inténtalo de nuevo!",
      "Recuerda: Dios está contigo. ¡Vuelve a intentarlo con valentía!"
    ]
  },
  "parasha-38-koraj": {
    "topicId": "parasha-38-koraj",
    "realWorldHook": "¿Alguna vez viste a alguien que quiere mandar en el grupo sin que le toque, como cuando en el colegio alguien se autoproclama líder del equipo de fútbol sin que el profe lo elija? En la Parashá de Koraj pasa algo así: un hombre llamado Coré se rebela contra la autoridad que Dios delegó en Moshé y Aarón. ¡Pero Dios tiene una señal increíble para mostrar quién es el sacerdote que Él aprueba!",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué Koraj se enojó tanto con Moshé y Aarón? ¿No era suficiente que todos pudieran acercarse a Dios?",
      "profeExplain": "¡Excelente pregunta, Mateo! Mira el gráfico: la Parashá #38 se llama Koraj (קֹרַח), que significa \"Coré\", y abarca Números 16:1–18:32. Koraj era un levita que quiso el sacerdocio, pero Dios ya había delegado esa autoridad en Aarón. La Haftará (1 Samuel 11:14–12:22) nos recuerda que Dios es quien establece líderes, y en el Brit Hadashá (Judas 1:11; Hebreos 9:4) se menciona a Koraj como ejemplo de rebelión y la vara de Aarón que floreció como señal del sacerdocio aprobado.",
      "mateoAha": "¡Aha! Entonces Koraj no entendió que Dios elige a sus líderes, y la vara de Aarón que floreció con almendras fue la prueba de que Dios lo aprobaba. ¡No es solo una lista de reglas, es el amor de Dios que nos guía!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2338+%C2%B7+BAMIDBAR+%28N%C3%9AMEROS%29&title=Koraj+%C2%B7+%D7%A7%D6%B9%D7%A8%D6%B7%D7%97&left=%22Cor%C3%A9%22&arrow=%F0%9F%93%9C&right=N%C3%BAmeros+16%3A1%E2%80%9318%3A32&footer=Haftar%C3%A1%3A+1+Samuel+11%3A14%E2%80%9312%3A22+%C2%B7+Brit+Hadash%C3%A1%3A+Judas+1%3A11%3B+Hebreos+9%3A4",
    "visualDiagramCaption": "Parashá #38 Koraj (קֹרַח): \"Coré\" — Números 16:1–18:32 · Haftará: 1 Samuel 11:14–12:22 · Brit Hadashá: Judas 1:11; Hebreos 9:4.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "¿Quién era Koraj y qué quería?",
        "detail": "Koraj era un levita, de la familia de Coat, primo de Moshé y Aarón.\nÉl ya tenía un lugar especial en el servicio del Tabernáculo, pero quería más: quería ser sacerdote.\nJunto con Datán, Abiram y On, reunió a 250 líderes de Israel para rebelarse contra Moshé y Aarón.\nDijeron: '¡Ustedes se han excedido! Toda la congregación es santa, y Dios está entre ellos. ¿Por qué se elevan sobre la asamblea de Dios?' (Números 16:3).\nPero el problema no era que todos fueran santos, sino que Koraj no aceptaba la autoridad que Dios había delegado."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "La prueba de las varas y el florecimiento",
        "detail": "Dios le dijo a Moshé que tomara una vara de cada tribu, doce varas, y escribiera el nombre de cada líder en su vara.\nLa vara de Leví llevaría el nombre de Aarón.\nLas pusieron delante de Dios en el Tabernáculo, y al día siguiente la vara de Aarón había florecido: brotó, dio flores y almendras maduras (Números 17:8).\nEsa vara seca que volvió a florecer fue la señal de que Dios aprobaba a Aarón como sumo sacerdote.\n¡Imagina la cara de todos al ver una vara muerta que de repente da fruto! Es como si Dios dijera: 'Yo soy el que da vida y elijo a mis siervos'."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Lecciones para hoy: autoridad, humildad y resurrección",
        "detail": "Koraj nos enseña que rebelarse contra la autoridad que Dios establece es peligroso.\nPero también nos muestra que Dios es paciente y da señales claras para confirmar a sus líderes.\nLa vara de Aarón que floreció es un símbolo de resurrección: Dios puede dar vida donde no la hay.\nYeshúa HaMashíaj es el Sumo Sacerdote perfecto, aprobado por Dios, y en Él tenemos vida nueva.\nEn nuestra vida diaria, respetar a los líderes que Dios pone (padres, maestros, líderes de la congregación) es parte de confiar en Dios.\nY si alguna vez sentimos celos o queremos el lugar de otro, recordemos a Koraj y busquemos la humildad."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: ¿Quién eligió Dios?",
        "problemLatex": "Según Números 17, ¿qué señal mostró que Dios aprobaba a Aarón como sacerdote?",
        "stepsLatex": [
          "Dios pidió una vara por cada tribu y la de Aarón representaba a Leví.",
          "Las varas se colocaron delante de Dios en el Tabernáculo.",
          "Al día siguiente, la vara de Aarón floreció con flores y almendras."
        ],
        "finalAnswerLatex": "La vara de Aarón floreció con almendras, señal de que Dios lo aprobaba."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: aplicación a la vida diaria",
        "problemLatex": "En el colegio, un compañero quiere ser líder del grupo sin que el profesor lo haya elegido y empieza a causar división. ¿Qué enseñanza de Koraj nos ayuda a responder?",
        "stepsLatex": [
          "Koraj se rebeló contra la autoridad delegada por Dios (Moshé y Aarón).",
          "Dios mostró que Él elige a los líderes, como con la vara de Aarón.",
          "Debemos respetar la autoridad establecida y no causar división por ambición personal."
        ],
        "finalAnswerLatex": "Respetar la autoridad delegada y buscar la unidad, confiando en que Dios establece líderes."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver la Torá como reglas frías",
      "wrongLatex": "Pensar que Koraj solo nos deja una lista de reglas sin amor ni propósito.",
      "rightTitle": "Forma correcta: ver el amor de Dios y a Yeshúa",
      "rightLatex": "Entender que Dios corrige con amor y nos señala a Yeshúa, el Sumo Sacerdote que da vida.",
      "whyItHappens": "Porque a veces leemos la Biblia solo como un manual de reglas y olvidamos que Dios quiere una relación de amor con nosotros."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre Koraj (קֹרַח)?",
      "options": [
        "Coré",
        "Rebelión",
        "Sacerdote"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! Koraj significa 'Coré', y así se llama esta parashá.",
      "retryFeedback": "Casi. Revisa el título de la parashá: Koraj (קֹרַח) se traduce como 'Coré'."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué le pasó a la vara de Aarón?",
        "options": [
          "Se secó más",
          "Floreció y dio almendras",
          "Se partió en dos"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! La vara de Aarón floreció con almendras como señal de aprobación divina.",
        "retryFeedback": "Pista: Dios mostró vida donde no la había. ¿Qué creció en la vara?"
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! ¡Estás aprendiendo como un verdadero discípulo de Yeshúa!",
      "¡Jazak Ve'ematz! ¡Sigue así, campeón!"
    ],
    "funErrorMessages": [
      "¡Ánimo! Equivocarse es parte de aprender. ¡Inténtalo de nuevo!",
      "No te preocupes, vuelve a leer el paso y lo lograrás. ¡Tú puedes!"
    ]
  },
  "parasha-39-jukat": {
    "topicId": "parasha-39-jukat",
    "realWorldHook": "¿Alguna vez te dieron una orden que no entendías del todo, pero igual la obedeciste porque confiabas en quien te la dio? En Bolivia, cuando un adulto te dice \"no cruces la calle sin mirar\", no siempre ves el peligro, pero sabes que es por amor. En la Parashá Jukat descubriremos que Dios nos da estatutos que parecen misteriosos, pero siempre esconden vida y amor.",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué la Torá llama a esta parashá \"Jukat\", que significa \"Estatuto / Decreto\"? ¿No son solo reglas difíciles de entender?",
      "profeExplain": "¡Excelente pregunta, Mateo! Mira el gráfico: dice \"Jukat · חֻקַּת\", que significa \"Estatuto / Decreto\", y abarca Números 19:1–22:1. Un juk es un decreto que no siempre entendemos con la lógica humana, como la vaca alazana o la serpiente de bronce, pero cuando lo obedecemos con fe, vemos el amor de Dios y la sombra de Yeshúa. La Haftará de Jueces 11:1–33 y el Brit Hadashá en Juan 3:14–16 y Hebreos 9:13–14 nos muestran que todo apunta a Él.",
      "mateoAha": "¡Aha! Entonces Jukat no es una lista fría de reglas, sino una invitación a confiar en Dios y descubrir a Yeshúa escondido en cada estatuto. ¡Jazak Ve'ematz!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2339+%C2%B7+BAMIDBAR+%28N%C3%9AMEROS%29&title=Jukat+%C2%B7+%D7%97%D6%BB%D7%A7%D6%B7%D6%BC%D7%AA&left=%22Estatuto+%2F+Decreto%22&arrow=%F0%9F%93%9C&right=N%C3%BAmeros+19%3A1%E2%80%9322%3A1&footer=Haftar%C3%A1%3A+Jueces+11%3A1%E2%80%9333+%C2%B7+Brit+Hadash%C3%A1%3A+Juan+3%3A14%E2%80%9316%3B+Hebreos+9%3A13%E2%80%9314",
    "visualDiagramCaption": "Parashá #39 Jukat (חֻקַּת): \"Estatuto / Decreto\" — Números 19:1–22:1 · Haftará: Jueces 11:1–33 · Brit Hadashá: Juan 3:14–16; Hebreos 9:13–14.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "La vaca alazana: purificación que no entendemos",
        "detail": "En Números 19:1–22, Dios ordena sacrificar una vaca roja perfecta y usar sus cenizas mezcladas con agua para purificar a quien tocó un muerto.\n\nParece extraño, ¿no? Pero es un juk, un decreto que nos enseña que el pecado y la muerte contaminan, y que solo Dios puede limpiarnos.\n\nAsí como en Bolivia cuando lavamos la ropa con detergente especial para manchas difíciles, aquí Dios provee un remedio especial para la mancha más grave: la muerte.\n\nHebreos 9:13–14 nos dice que si la ceniza de la vaca purificaba el cuerpo, ¡cuánto más la sangre de Yeshúa purificará nuestra conciencia!"
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Las aguas de Meribá: confiar en la roca",
        "detail": "El pueblo de Israel llegó a Cades y no había agua. Se quejaron contra Moisés y Dios le dijo: \"Toma la vara y habla a la roca\".\n\nPero Moisés, enojado, golpeó la roca dos veces. El agua salió, pero Dios le dijo que no entraría a la Tierra Prometida.\n\n¿Por qué tan severo? Porque la roca representa a Yeshúa (1 Corintios 10:4). Golpear la roca otra vez era como volver a crucificar al Mesías.\n\nNos enseña que Dios es santo y que debemos obedecer con fe, no con enojo. En nuestra vida diaria, cuando las cosas se ponen difíciles, en lugar de quejarnos y golpear, ¡hablemos con la Roca!"
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "La serpiente de bronce: mirar y vivir",
        "detail": "El pueblo siguió quejándose y Dios envió serpientes ardientes. Muchos morían. Entonces Moisés oró y Dios le dijo: \"Haz una serpiente de bronce y ponla en un asta; el que la mire vivirá\".\n\n¡Qué extraño! Una serpiente, símbolo de maldición, levantada para dar vida. Pero Yeshúa mismo lo explicó en Juan 3:14–16: \"Como Moisés levantó la serpiente en el desierto, así es necesario que el Hijo del Hombre sea levantado, para que todo aquel que en Él cree tenga vida eterna\".\n\nLa serpiente representaba el pecado juzgado; Yeshúa se hizo pecado por nosotros y fue levantado en la cruz. Mirar a Él es creer y recibir vida.\n\nEn Bolivia, cuando miramos una señal de tránsito que dice \"Pare\", obedecemos y evitamos un accidente. Mirar a Yeshúa es la señal de vida eterna."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: Entendiendo el Juk",
        "problemLatex": "¿Qué significa la palabra hebrea \"Jukat\" y por qué es importante en esta parashá?",
        "stepsLatex": [
          "Jukat (חֻקַּת) viene de la raíz juk, que significa \"estatuto\" o \"decreto\".",
          "Es un mandato que no siempre comprendemos con la razón, pero que Dios da por amor.",
          "En esta parashá incluye la vaca alazana, las aguas de Meribá y la serpiente de bronce."
        ],
        "finalAnswerLatex": "Jukat significa \"Estatuto / Decreto\" y nos enseña a confiar en Dios aunque no entendamos todo, porque Sus mandatos siempre traen vida."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: Aplicando Jukat a la vida diaria",
        "problemLatex": "Un amigo te dice: \"¿Por qué guardas el Shabat? Es una regla anticuada\". ¿Cómo le explicarías el significado de un juk usando la serpiente de bronce?",
        "stepsLatex": [
          "Le explicaría que el Shabat es un juk, un decreto que Dios nos dio para nuestro bien, aunque a veces no veamos la razón inmediata.",
          "Le contaría que la serpiente de bronce parecía extraña, pero el que la miraba vivía; así, obedecer el Shabat nos da vida y descanso.",
          "Le diría que todo juk nos apunta a Yeshúa, quien nos da vida eterna y nos ayuda a confiar en Dios."
        ],
        "finalAnswerLatex": "Le diría: \"El Shabat es un juk, como la serpiente de bronce: no siempre lo entendemos, pero cuando lo obedecemos con fe, recibimos vida. Yeshúa es la razón de nuestra obediencia\"."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Ver los jukim como reglas frías",
      "wrongLatex": "\\text{Pensar: \"Jukat son solo reglas sin sentido; Dios es duro y no le importo\"}",
      "rightTitle": "Forma correcta: Ver el amor de Dios en cada juk",
      "rightLatex": "\\text{Entender: \"Jukat es un decreto de amor; cada estatuto me acerca a Yeshúa y me da vida\"}",
      "whyItHappens": "Porque a veces juzgamos las reglas de Dios con nuestra lógica limitada y olvidamos que Él ve el panorama completo. Cuando confiamos en Su amor, descubrimos que Sus mandatos son para nuestro bien."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa la palabra hebrea \"Jukat\"?",
      "options": [
        "Estatuto / Decreto",
        "Amor / Misericordia",
        "Guerra / Batalla"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Jukat significa \"Estatuto / Decreto\", un mandato que Dios nos da por amor aunque no siempre lo entendamos.",
      "retryFeedback": "Casi. Recuerda: Jukat viene de la raíz juk, que se traduce como estatuto o decreto. ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué representaba la serpiente de bronce levantada en el desierto?",
        "options": [
          "Un castigo por quejarse",
          "Una sombra de Yeshúa levantado en la cruz",
          "Un amuleto de protección"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Yeshúa mismo dijo en Juan 3:14 que así como Moisés levantó la serpiente, Él sería levantado para dar vida eterna.",
        "retryFeedback": "Pista: Yeshúa explicó que la serpiente era una figura de Su crucifixión. ¡Vuelve a intentarlo!"
      }
    ],
    "funSuccessMessages": [
      "¡Jazak Ve'ematz! ¡Eres un campeón de la Torá!",
      "¡Excelente! Yeshúa se alegra cuando aprendes Sus estatutos con amor.",
      "¡Muy bien! Ahora puedes explicar Jukat a tus amigos en el colegio."
    ],
    "funErrorMessages": [
      "¡Ánimo! Hasta Moisés tuvo que aprender a confiar en la Roca. ¡Inténtalo otra vez!",
      "No te preocupes, los jukim a veces parecen misteriosos, pero con Yeshúa todo se aclara. ¡Sigue adelante!",
      "¡Tranquilo! La serpiente de bronce nos enseña a mirar a Yeshúa y seguir. ¡Vuelve a intentarlo!"
    ]
  },
  "parasha-40-balak": {
    "topicId": "parasha-40-balak",
    "realWorldHook": "¿Alguna vez alguien intentó hacerte daño o habló mal de ti, pero Dios lo transformó en bendición? En esta parashá, un rey llamado Balac contrata a un profeta para maldecir al pueblo de Israel, pero Dios sorprende a todos: ¡la maldición se convierte en bendición! Y en medio de todo, una asna que habla y una profecía sobre la Estrella de Jacob que apunta directo a Yeshúa.",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué Balac quería maldecir a Israel? ¿Y qué tiene que ver la Estrella de Jacob con Yeshúa?",
      "profeExplain": "¡Excelente pregunta, Mateo! Mira el gráfico: la Parashá #40 se llama Balak (בָּלָק), que significa \"Balac (devastador)\", y abarca Números 22:2–25:9. Balac, rey de Moab, tenía miedo de Israel y contrató a Balaam para que los maldijera, pero Dios puso bendición en su boca. La Haftará (Miqueas 5:6–6:8) y el Brit Hadashá (Mateo 2:1–12; 2 Pedro 2:15–16) nos muestran que la profecía de la Estrella de Jacob (Números 24:17) guió a los sabios de oriente hasta Yeshúa, el Mesías rey.",
      "mateoAha": "¡Aha! Entonces, aunque Balac quiso devastar a Israel, Dios usó incluso a un profeta pagano para bendecir y anunciar al Mesías. ¡La Estrella de Jacob es Yeshúa!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2340+%C2%B7+BAMIDBAR+%28N%C3%9AMEROS%29&title=Balak+%C2%B7+%D7%91%D6%B8%D6%BC%D7%9C%D6%B8%D7%A7&left=%22Balac+%28devastador%29%22&arrow=%F0%9F%93%9C&right=N%C3%BAmeros+22%3A2%E2%80%9325%3A9&footer=Haftar%C3%A1%3A+Miqueas+5%3A6%E2%80%936%3A8+%C2%B7+Brit+Hadash%C3%A1%3A+Mateo+2%3A1%E2%80%9312%3B+2+Pedro+2%3A15%E2%80%9316",
    "visualDiagramCaption": "Parashá #40 Balak (בָּלָק): \"Balac (devastador)\" — Números 22:2–25:9 · Haftará: Miqueas 5:6–6:8 · Brit Hadashá: Mateo 2:1–12; 2 Pedro 2:15–16.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El miedo de Balac y la contratación de Balaam",
        "detail": "Balac, rey de Moab, vio que Israel era muy numeroso y se llenó de miedo.\n\nEntonces mandó llamar a Balaam, un profeta de Mesopotamia, para que maldijera a Israel.\n\nLe ofreció dinero y honor, pero Balaam dijo que solo hablaría lo que Dios le dijera.\n\nDios le dijo a Balaam: «No vayas con ellos, porque Israel es bendecido».\n\nPero Balac insistió, y Balaam terminó yendo, aunque Dios le advirtió que solo hablara Su palabra."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "La asna que habla y el ángel del Señor",
        "detail": "En el camino, el ángel del Señor se paró delante de Balaam con una espada desenvainada.\n\nLa asna lo vio y se apartó tres veces, pero Balaam la golpeó.\n\nEntonces Dios abrió la boca de la asna y ella le habló a Balaam: «¿Qué te he hecho para que me golpees?».\n\nBalaam discutió con ella, y luego Dios abrió los ojos de Balaam para que viera al ángel.\n\nEl ángel le dijo: «Si no te hubieras detenido, te habría matado, pero a ella la habría dejado viva».\n\nBalaam reconoció su pecado y se humilló."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Las profecías de bendición y la Estrella de Jacob",
        "detail": "Balac llevó a Balaam a varios lugares para que maldijera a Israel.\n\nPero cada vez que Balaam abría la boca, Dios ponía bendición en lugar de maldición.\n\nBalaam dijo: «No he visto iniquidad en Jacob, ni he visto perversidad en Israel; el Señor su Dios está con él».\n\nLuego profetizó: «Saldrá Estrella de Jacob, y se levantará cetro de Israel» (Números 24:17).\n\nEsta profecía apunta a Yeshúa, el Mesías rey, y guió a los sabios de oriente en Mateo 2:1–12.\n\nAunque Balac quiso devastar, Dios convirtió todo en bendición y anuncio de esperanza."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: ¿Bendición o maldición?",
        "problemLatex": "Balac le pidió a Balaam que maldijera a Israel. ¿Qué respondió Dios?",
        "stepsLatex": [
          "Dios le dijo a Balaam: «No vayas con ellos, porque Israel es bendecido» (Números 22:12).",
          "Cuando Balaam intentó maldecir, Dios puso bendición en su boca (Números 23:8-10).",
          "Balaam declaró: «He aquí, bendecir he recibido; bendeciré, y no lo revocaré» (Números 23:20)."
        ],
        "finalAnswerLatex": "Dios bendijo a Israel y no permitió que Balaam lo maldijera."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: La Estrella de Jacob y Yeshúa",
        "problemLatex": "¿Cómo se relaciona la profecía de Números 24:17 con el nacimiento de Yeshúa?",
        "stepsLatex": [
          "Balaam profetizó: «Saldrá Estrella de Jacob, y se levantará cetro de Israel» (Números 24:17).",
          "En Mateo 2:1-12, unos magos de oriente vieron una estrella y vinieron a adorar al Rey de los judíos que había nacido.",
          "La estrella los guió hasta Yeshúa, cumpliendo la profecía de la Estrella de Jacob.",
          "Además, 2 Pedro 2:15-16 menciona a Balaam como ejemplo de quien amó el camino de injusticia, pero fue reprendido por una asna que habló."
        ],
        "finalAnswerLatex": "La Estrella de Jacob anunció a Yeshúa, el Mesías rey, a quien los sabios de oriente adoraron."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver la parashá como una lista fría de reglas",
      "wrongLatex": "Pensar que Balak solo enseña que no debemos maldecir, sin ver el amor de Dios y la gracia de Yeshúa.",
      "rightTitle": "Forma correcta: ver el amor de Dios y la gracia de Yeshúa",
      "rightLatex": "Entender que Dios protege y bendice a Su pueblo, y que la profecía de la Estrella de Jacob nos lleva a Yeshúa, el Mesías.",
      "whyItHappens": "A veces leemos la Torá solo como reglas, pero cada historia nos muestra el corazón amoroso de Dios y Su plan de salvación en Yeshúa."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre Balak (בָּלָק)?",
      "options": [
        "Balac (devastador)",
        "Bendición",
        "Estrella"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! Balak significa \"Balac (devastador)\", pero Dios convirtió su plan en bendición.",
      "retryFeedback": "Casi. Recuerda que el nombre Balak se traduce como \"Balac (devastador)\"."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué profetizó Balaam acerca del Mesías?",
        "options": [
          "Que nacería en Belén",
          "Que saldría una Estrella de Jacob",
          "Que sería un profeta como Moisés"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Balaam profetizó: «Saldrá Estrella de Jacob» (Números 24:17).",
        "retryFeedback": "Pista: la profecía habla de una estrella que sale de Jacob."
      },
      {
        "prompt": "⚡ ¿Qué hizo la asna de Balaam cuando vio al ángel?",
        "options": [
          "Habló y reprendió a Balaam",
          "Se echó a dormir",
          "Salió corriendo y se perdió"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Exacto! Dios abrió la boca de la asna y ella habló a Balaam.",
        "retryFeedback": "Lee Números 22:28: la asna le habló a Balaam."
      }
    ],
    "funSuccessMessages": [
      "¡Jazak Ve'ematz! ¡Eres valiente como Balaam cuando se humilló!",
      "¡Excelente! La Estrella de Jacob brilla en tu corazón.",
      "¡Muy bien! Dios siempre convierte maldiciones en bendiciones."
    ],
    "funErrorMessages": [
      "¡Ánimo! Hasta la asna de Balaam habló, ¡tú también puedes aprender esto!",
      "No te preocupes, vuelve a intentarlo. ¡La Torá es un tesoro!",
      "¡Tranquilo! Dios es paciente y te ayuda a entender."
    ]
  },
  "parasha-41-pinjas": {
    "topicId": "parasha-41-pinjas",
    "realWorldHook": "¿Alguna vez defendiste a un amigo en el colegio aunque te dio miedo? ¡Eso es valentía! En la Parashá de esta semana, Pinjás se armó de valor para defender el honor de Dios, y Dios le dio un pacto de paz. Además, veremos cómo Dios reparte la herencia con justicia y elige a un nuevo líder para Su pueblo.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué Pinjás recibió un pacto de paz si usó una lanza? ¿No es contradictorio?",
      "profeExplain": "¡Buena pregunta, Mateo! Pinjás (פִּינְחָס), que significa 'Finees', actuó con celo santo para detener una plaga que estaba destruyendo al pueblo. En Números 25:10–30:1 vemos que Dios no solo lo detuvo, sino que le dio un pacto de paz porque su acción fue motivada por amor a Dios y a Su pueblo. Así como en la Haftará (1 Reyes 18:46–19:21) Elías también defendió la fe con valentía, y en el Brit Hadashá Yeshúa mostró celo por la casa de Su Padre (Juan 2:13–17) y compasión como pastor (Marcos 6:34).",
      "mateoAha": "¡Aha! Entonces la valentía por Dios no es violencia, sino defender lo correcto con amor y celo santo. ¡Jazak Ve'ematz!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2341+%C2%B7+BAMIDBAR+%28N%C3%9AMEROS%29&title=Pinj%C3%A1s+%C2%B7+%D7%A4%D6%B4%D6%BC%D7%99%D7%A0%D6%B0%D7%97%D6%B8%D7%A1&left=%22Finees%22&arrow=%F0%9F%93%9C&right=N%C3%BAmeros+25%3A10%E2%80%9330%3A1&footer=Haftar%C3%A1%3A+1+Reyes+18%3A46%E2%80%9319%3A21+%C2%B7+Brit+Hadash%C3%A1%3A+Juan+2%3A13%E2%80%9317%3B+Marcos+6%3A34",
    "visualDiagramCaption": "Parashá #41 Pinjás (פִּינְחָס): \"Finees\" — Números 25:10–30:1 · Haftará: 1 Reyes 18:46–19:21 · Brit Hadashá: Juan 2:13–17; Marcos 6:34.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El celo santo de Pinjás",
        "detail": "Pinjás vio que el pueblo estaba pecando con idolatría y inmoralidad, y se llenó de celo por Dios.\n\nTomó una lanza y detuvo la plaga que había matado a miles.\n\nDios lo llamó 'celoso de mi celo' y le dio un pacto de paz y sacerdocio perpetuo.\n\nEsto nos enseña que defender la verdad de Dios requiere valentía, pero siempre con amor y respeto."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "La herencia justa para las hijas de Zelofehad",
        "detail": "Las hijas de Zelofehad se acercaron a Moisés porque su padre había muerto sin hijos varones.\n\nEllas pidieron heredad entre los hermanos de su padre.\n\nMoisés consultó a Dios, y Dios dijo: 'Las hijas de Zelofehad hablan rectamente'.\n\nAsí, Dios estableció una ley justa para que las mujeres también heredaran, mostrando que Su justicia incluye a todos."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "El nombramiento de Josué como sucesor",
        "detail": "Moisés sabía que pronto moriría, y oró a Dios pidiendo un pastor que guiara al pueblo.\n\nDios eligió a Josué (Yehoshúa), hijo de Nun, un hombre lleno del Espíritu.\n\nMoisés le impuso las manos y le dio autoridad delante de Eleazar y de toda la congregación.\n\nEsto apunta a Yeshúa, el Buen Pastor que guía a Su pueblo con amor y verdad."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: El pacto de paz",
        "problemLatex": "¿Qué recibió Pinjás de parte de Dios después de su acción valiente?",
        "stepsLatex": [
          "Dios habló a Moisés diciendo: 'Pinjás ha apartado mi ira'.",
          "Por eso, Dios le dio un pacto de paz.",
          "Este pacto incluía el sacerdocio perpetuo para él y su descendencia."
        ],
        "finalAnswerLatex": "Pinjás recibió un pacto de paz y el sacerdocio perpetuo."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: Herencia justa",
        "problemLatex": "Las hijas de Zelofehad reclamaron su derecho a la herencia. ¿Qué hizo Moisés y qué respondió Dios?",
        "stepsLatex": [
          "Las hijas explicaron que su padre había muerto sin hijos varones.",
          "Moisés llevó el caso delante de Dios.",
          "Dios respondió: 'Las hijas de Zelofehad hablan rectamente; les darás heredad entre los hermanos de su padre'."
        ],
        "finalAnswerLatex": "Moisés consultó a Dios, y Dios ordenó que se les diera herencia, estableciendo justicia para las mujeres."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Pensar que Pinjás actuó por ira o violencia, y que Dios aprueba la violencia.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Pinjás actuó con celo santo para detener el pecado y la plaga, motivado por amor a Dios y a Su pueblo.",
      "whyItHappens": "A veces confundimos la valentía con la agresión, pero la Biblia muestra que el celo por Dios debe ir acompañado de amor y justicia."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre 'Pinjás'?",
      "options": [
        "Finees",
        "Valiente",
        "Sacerdote"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! Pinjás (פִּינְחָס) significa 'Finees'.",
      "retryFeedback": "Casi. Recuerda que el nombre hebreo de Pinjás se traduce como 'Finees'."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué hizo Moisés cuando las hijas de Zelofehad pidieron herencia?",
        "options": [
          "Les dijo que no",
          "Consultó a Dios",
          "Les dio la tierra de inmediato"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Moisés consultó a Dios y Él respondió con justicia.",
        "retryFeedback": "Pista: Moisés siempre buscaba la dirección de Dios."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Estás aprendiendo a defender la verdad con valentía y amor. ¡Jazak Ve'ematz!",
      "¡Muy bien! Como Pinjás, puedes ser valiente por Dios en tu colegio y familia."
    ],
    "funErrorMessages": [
      "¡Ánimo! Repasa la historia y verás que Dios siempre premia la fidelidad.",
      "No te desanimes, sigue intentando. ¡La Torá es un tesoro que se descubre paso a paso!"
    ]
  },
  "parasha-42-matot": {
    "topicId": "parasha-42-matot",
    "realWorldHook": "¿Alguna vez prometiste algo a un amigo y luego te dio flojera cumplirlo? En Bolivia, cuando decimos \"te doy mi palabra\" en el colegio o en la familia, eso pesa muchísimo. Esta parashá nos enseña que nuestro \"sí\" debe ser un \"sí\" de verdad, y que cuando nos comprometemos con nuestros hermanos, ¡vamos todos juntos!",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué la parashá se llama Matot y qué tiene que ver con las varas y las tribus?",
      "profeExplain": "¡Excelente pregunta, Mateo! Matot (מַּטּוֹת) significa \"Tribus / Varas\", y en Números 30:2–32:42 vemos cómo las tribus de Rubén y Gad se comprometen a luchar junto a sus hermanos antes de recibir su tierra. La Haftará de Jeremías 1:1–2:3 y el Brit Hadashá en Mateo 5:33–37 y Santiago 5:12 nos recuerdan que nuestra palabra empeñada es sagrada, como una vara firme que sostiene la confianza.",
      "mateoAha": "¡Aha! Entonces Matot me enseña que mi palabra vale mucho: si digo \"sí\", cumplo; y si digo \"no\", también soy honesto. ¡Y que el compromiso con mis hermanos es de verdad, no solo de labios!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2342+%C2%B7+BAMIDBAR+%28N%C3%9AMEROS%29&title=Matot+%C2%B7+%D7%9E%D6%B7%D6%BC%D7%98%D6%BC%D7%95%D6%B9%D7%AA&left=%22Tribus+%2F+Varas%22&arrow=%F0%9F%93%9C&right=N%C3%BAmeros+30%3A2%E2%80%9332%3A42&footer=Haftar%C3%A1%3A+Jerem%C3%ADas+1%3A1%E2%80%932%3A3+%C2%B7+Brit+Hadash%C3%A1%3A+Mateo+5%3A33%E2%80%9337%3B+Santiago+5%3A12",
    "visualDiagramCaption": "Parashá #42 Matot (מַּטּוֹת): \"Tribus / Varas\" — Números 30:2–32:42 · Haftará: Jeremías 1:1–2:3 · Brit Hadashá: Mateo 5:33–37; Santiago 5:12.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El peso de la palabra empeñada",
        "detail": "En Números 30:2 leemos: \"Si un hombre hace un voto a Adonai o jura obligarse con un juramento, no profanará su palabra; hará conforme a todo lo que salió de su boca\".\nEsto significa que cuando prometemos algo, sea a Dios o a las personas, debemos cumplirlo.\nEn Bolivia, si le prometes a tu mamá que lavarás los platos antes de ir a jugar fútbol, ¡esa promesa es sagrada!\nYeshúa lo reforzó en Mateo 5:33–37: que nuestro \"sí\" sea sí y nuestro \"no\" sea no.\nNo necesitamos jurar para que nos crean; la integridad de nuestra palabra es nuestro mejor testimonio."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Compromiso solidario: ¡juntos o no vamos!",
        "detail": "Las tribus de Rubén y Gad querían quedarse en la tierra de Galaad, al este del Jordán, porque era buena para sus ganados.\nPero Moisés les dijo: \"¿Y por qué desaniman a sus hermanos?\" (Números 32:7).\nEllos respondieron con un compromiso valiente: \"Iremos armados delante de los hijos de Israel... no volveremos a nuestras casas hasta que los hijos de Israel hayan tomado posesión de su heredad\" (Números 32:17-18).\nAsí aprendemos que no podemos buscar solo nuestro bienestar; debemos apoyar a nuestros hermanos hasta que todos lleguen a la meta.\nEn el colegio, si un compañero necesita ayuda con una tarea, ¡no lo dejamos solo! Jazak Ve'ematz, ¡sé fuerte y valiente para apoyar!"
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Matot: varas que sostienen y guían",
        "detail": "La palabra Matot también significa \"varas\" o \"bastones\", como los que usaban los líderes de las tribus.\nUna vara sirve para sostener, para guiar y para defender.\nAsí, cada tribu era como una vara que sostenía al pueblo en el desierto.\nHoy, nuestra palabra firme es como una vara que sostiene la confianza en la familia y la comunidad.\nYeshúa es nuestra vara de salvación: en Él nuestro \"sí\" cobra fuerza y nuestro compromiso con los demás se vuelve amor verdadero.\nRecuerda: no es una lista fría de reglas, sino el amor de Dios que nos enseña a ser personas íntegras."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: promesa cumplida",
        "problemLatex": "Mateo le promete a su amigo que le prestará su bicicleta el sábado para ir al parque. El sábado llega y Mateo tiene flojera. ¿Qué debe hacer según Matot?",
        "stepsLatex": [
          "Mateo recordó Números 30:2: \"no profanará su palabra\".",
          "Su \"sí\" debe ser \"sí\" (Mateo 5:37).",
          "Decide cumplir su promesa y presta la bicicleta con alegría."
        ],
        "finalAnswerLatex": "Mateo cumple su promesa porque su palabra es sagrada. ¡Así se construye la confianza!"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: compromiso con los hermanos",
        "problemLatex": "En el colegio, un grupo de estudiantes quiere hacer una feria para recaudar fondos para una compañera enferma. Algunos dicen: \"Yo ayudo solo si me dan la mejor parte de la ganancia\". Según el ejemplo de Rubén y Gad en Matot, ¿cómo deben actuar?",
        "stepsLatex": [
          "Rubén y Gad se comprometieron a luchar junto a sus hermanos antes de recibir su herencia (Números 32:17-18).",
          "El compromiso solidario significa apoyar sin buscar solo el beneficio propio.",
          "Los estudiantes deben organizarse para ayudar a su compañera, dejando de lado intereses egoístas."
        ],
        "finalAnswerLatex": "Deben comprometerse a trabajar juntos por el bien de su compañera, sin condiciones egoístas. ¡Eso es amor solidario!"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Pensar que Matot es solo una lista de reglas sobre votos y promesas, sin relación con el amor de Dios ni con Yeshúa.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Entender que Matot nos enseña que nuestra palabra refleja el carácter de Dios: fiel, amoroso y comprometido con su pueblo. Yeshúa es el modelo perfecto de integridad.",
      "whyItHappens": "A veces leemos la Torá como un reglamento frío y olvidamos que cada mandamiento está lleno del amor de Dios y apunta a Yeshúa HaMashíaj."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa la palabra hebrea Matot?",
      "options": [
        "Tribus / Varas",
        "Montañas",
        "Estrellas"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Muy bien! Matot (מַּטּוֹת) significa \"Tribus / Varas\", y nos recuerda que cada tribu era como una vara que sostenía al pueblo.",
      "retryFeedback": "Casi... Recuerda que Matot se relaciona con las tribus y las varas que usaban sus líderes. ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué hicieron Rubén y Gad antes de recibir su tierra?",
        "options": [
          "Se quedaron tranquilos sin ayudar",
          "Se comprometieron a luchar con sus hermanos",
          "Vendieron sus ganados"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! Rubén y Gad prometieron ir armados delante de sus hermanos hasta que todos tuvieran su heredad. ¡Eso es compromiso solidario!",
        "retryFeedback": "Vuelve a leer Números 32:17-18. Ellos no se quedaron de brazos cruzados, ¡se comprometieron a ayudar!"
      }
    ],
    "funSuccessMessages": [
      "¡Jazak Ve'ematz! ¡Tu palabra es firme como una vara!",
      "¡Excelente! Estás aprendiendo a decir \"sí\" con integridad, como Yeshúa nos enseña.",
      "¡Muy bien! Recuerda: tu \"sí\" sea \"sí\" y tu \"no\" sea \"no\". ¡Sigue así!"
    ],
    "funErrorMessages": [
      "¡Ánimo! Equivocarse es parte de aprender. Vuelve a intentarlo con valentía.",
      "No te desanimes, ¡la Torá es un tesoro que descubrimos paso a paso!",
      "¡Tranquilo! Pide ayuda al Profe Selah y verás que pronto lo entenderás."
    ]
  },
  "parasha-43-masei": {
    "topicId": "parasha-43-masei",
    "realWorldHook": "¿Alguna vez has hecho un viaje largo en flota o en auto por las carreteras de Bolivia y has contado las paradas? En la Parashá Masei, el pueblo de Israel hace un recuento de sus 42 jornadas por el desierto, ¡como si tuvieran un mapa lleno de recuerdos! Y al final, Dios les muestra dónde vivir y cómo protegerse.",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué la Torá se toma el trabajo de enumerar todas las paradas del desierto? ¿No sería más fácil decir 'viajaron y llegaron'?",
      "profeExplain": "¡Excelente pregunta, Mateo! La Parashá #43 Masei (מַסְעֵי), que significa \"Jornadas / Etapas\", está en Números 33:1–36:13. Allí Dios hace un recuento de las 42 jornadas desde Egipto hasta las fronteras de la Tierra Prometida, como un mapa de fidelidad. Además, la Haftará (Jeremías 2:4–28; 3:4) y el Brit Hadashá (Hebreos 6:18–20; Santiago 4:1–12) nos recuerdan que Dios es nuestro refugio seguro en cada etapa.",
      "mateoAha": "¡Aha! Entonces Masei no es solo una lista de lugares, sino un recordatorio de que Dios estuvo con Israel en cada parada y que Yeshúa es nuestra Ciudad de Refugio hoy."
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2343+%C2%B7+BAMIDBAR+%28N%C3%9AMEROS%29&title=Masei+%C2%B7+%D7%9E%D6%B7%D7%A1%D6%B0%D7%A2%D6%B5%D7%99&left=%22Jornadas+%2F+Etapas%22&arrow=%F0%9F%93%9C&right=N%C3%BAmeros+33%3A1%E2%80%9336%3A13&footer=Haftar%C3%A1%3A+Jerem%C3%ADas+2%3A4%E2%80%9328%3B+3%3A4+%C2%B7+Brit+Hadash%C3%A1%3A+Hebreos+6%3A18%E2%80%9320%3B+Santiago+4%3A1%E2%80%9312",
    "visualDiagramCaption": "Parashá #43 Masei (מַסְעֵי): \"Jornadas / Etapas\" — Números 33:1–36:13 · Haftará: Jeremías 2:4–28; 3:4 · Brit Hadashá: Hebreos 6:18–20; Santiago 4:1–12.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El viaje de las 42 jornadas",
        "detail": "El pueblo de Israel salió de Egipto y caminó por el desierto durante 40 años.\nLa Torá enumera 42 paradas, desde Ramsés hasta las llanuras de Moab.\nCada parada tenía un propósito: aprender a confiar en Dios.\nAunque a veces se quejaban, Dios nunca los abandonó.\nAsí como en un viaje en flota por Bolivia, cada parada es una oportunidad para recordar la fidelidad de Dios."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Fronteras de la Tierra Prometida",
        "detail": "Dios le mostró a Moisés los límites de la tierra que iban a heredar.\nAl norte, el Monte Hor; al sur, el desierto de Zin; al oeste, el Mar Grande; al este, el Jordán.\nLes recordó que la tierra era un regalo, no una conquista por su fuerza.\nDebían repartirla entre las tribus y familias, con justicia.\nEsto nos enseña que Dios tiene un plan y un lugar para cada uno de nosotros."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Las 6 Ciudades de Refugio",
        "detail": "Dios ordenó apartar 6 ciudades para refugio: 3 al este del Jordán y 3 al oeste.\nSi alguien mataba a otra persona sin intención, podía huir a una de estas ciudades y estar seguro.\nAllí debía permanecer hasta la muerte del Sumo Sacerdote.\nEstas ciudades nos hablan de Yeshúa, nuestro Sumo Sacerdote, en quien encontramos refugio y libertad.\nEn Hebreos 6:18–20 se nos dice que tenemos esperanza segura y firme en Él."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: Contando las jornadas",
        "problemLatex": "Si el pueblo de Israel tuvo 42 jornadas y ya habían pasado 15, ¿cuántas jornadas les faltaban para completar el recorrido?",
        "stepsLatex": [
          "Total de jornadas: 42",
          "Jornadas ya pasadas: 15",
          "Restar: $42 - 15 = 27$"
        ],
        "finalAnswerLatex": "Les faltaban 27 jornadas."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: Ciudades de refugio y presupuesto",
        "problemLatex": "En la Parashá Masei se apartaron 6 ciudades de refugio. Si cada ciudad necesitaba 500 Bs. para mantener su puerta abierta y señalizada, ¿cuánto dinero se necesitaba en total? Si la comunidad reunió 2.800 Bs., ¿cuánto faltó o sobró?",
        "stepsLatex": [
          "Costo total: $6 \\times 500 = 3000$ Bs.",
          "Dinero reunido: 2800 Bs.",
          "Diferencia: $3000 - 2800 = 200$ Bs."
        ],
        "finalAnswerLatex": "Se necesitaban 3000 Bs. y faltaron 200 Bs. para completar."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Ver la Torá como una lista fría de reglas",
      "wrongLatex": "Pensar que Masei es solo un montón de nombres y números sin amor de Dios.",
      "rightTitle": "Forma correcta: Ver el amor de Dios en cada etapa",
      "rightLatex": "Reconocer que cada jornada y cada ciudad de refugio muestran el cuidado de Dios y apuntan a Yeshúa.",
      "whyItHappens": "A veces leemos la Biblia rápido y nos perdemos el mensaje de amor. Pero Dios quiere que veamos su fidelidad en cada detalle."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre 'Masei'?",
      "options": [
        "Jornadas / Etapas",
        "Ciudades de Refugio",
        "Fronteras de la Tierra"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Masei significa 'Jornadas / Etapas', y nos recuerda el viaje del pueblo de Israel.",
      "retryFeedback": "Casi. Masei se traduce como 'Jornadas / Etapas'. ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuántas ciudades de refugio se apartaron según Números 35?",
        "options": [
          "3 ciudades",
          "6 ciudades",
          "12 ciudades"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Fueron 6 ciudades de refugio, 3 al este y 3 al oeste del Jordán.",
        "retryFeedback": "Pista: Lee Números 35:6. Son más de 3 pero menos de 12."
      }
    ],
    "funSuccessMessages": [
      "¡Jazak Ve'ematz! ¡Eres valiente y fuerte en Yeshúa!",
      "¡Excelente! Cada paso que das te acerca más a la Tierra Prometida.",
      "¡Muy bien! Dios está contigo en cada jornada, como estuvo con Israel."
    ],
    "funErrorMessages": [
      "¡Ánimo! Hasta los israelitas se perdieron a veces, pero Dios siempre los guió. ¡Sigue adelante!",
      "No te preocupes, vuelve a intentarlo. La Torá es un mapa, y los mapas se leen con calma.",
      "¡Tranquilo! Cada error es una parada más en tu viaje de aprendizaje."
    ]
  },
  "parasha-44-devarim": {
    "topicId": "parasha-44-devarim",
    "realWorldHook": "¿Alguna vez tu mamá o tu papá te recordaron una promesa que Dios les cumplió? En Bolivia, cuando alguien te dice \"acuérdate de lo que pasó\", no es para regañarte, ¡es para que tengas valentía! Hoy Moisés hace eso con todo el pueblo antes de entrar a la Tierra Prometida.",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué Moisés repite tantas palabras antes de cruzar el Jordán? ¿No es mejor solo caminar y ya?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: la parashá se llama Devarim (דְּבָרִים), que significa \"Palabras\", y abarca Deuteronomio 1:1–3:22. Moisés usa sus palabras para recordarles todo lo que Dios hizo en el desierto, desde la salida de Egipto hasta los 40 años de cuidado. Así como en la Haftará (Isaías 1:1–27) y en el Brit Hadashá (Hechos 7:51–60; Juan 15:1–8) se nos llama a escuchar y permanecer en la Palabra, Moisés les dice: \"¡Recuerden, para que no tengan miedo al cruzar!\"",
      "mateoAha": "¡Aha! Entonces recordar las palabras de Dios es como tener un mapa y una brújula antes de una aventura. ¡Si recuerdo lo que Dios ya hizo, puedo ser valiente para lo que viene!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2344+%C2%B7+DEVARIM+%28DEUTERONOMIO%29&title=Devarim+%C2%B7+%D7%93%D6%B0%D6%BC%D7%91%D6%B8%D7%A8%D6%B4%D7%99%D7%9D&left=%22Palabras%22&arrow=%F0%9F%93%9C&right=Deuteronomio+1%3A1%E2%80%933%3A22&footer=Haftar%C3%A1%3A+Isa%C3%ADas+1%3A1%E2%80%9327+%C2%B7+Brit+Hadash%C3%A1%3A+Hechos+7%3A51%E2%80%9360%3B+Juan+15%3A1%E2%80%938",
    "visualDiagramCaption": "Parashá #44 Devarim (דְּבָרִים): \"Palabras\" — Deuteronomio 1:1–3:22 · Haftará: Isaías 1:1–27 · Brit Hadashá: Hechos 7:51–60; Juan 15:1–8.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Devarim: Palabras que dan vida",
        "detail": "La parashá se llama Devarim (דְּבָרִים), que en hebreo significa \"Palabras\".\nNo son palabras vacías: son las palabras de Moisés al pueblo antes de entrar a la Tierra Prometida.\nMoisés les recuerda cómo Dios los sacó de Egipto, cómo los cuidó en el desierto y cómo les dio victorias.\nEn Deuteronomio 1:1–3:22, Moisés habla como un papá que antes de un viaje largo dice: \"Acuérdate de todo lo que Dios hizo por ti\".\nAsí como en Bolivia cuando tu abuela te cuenta historias de la familia para que no olvides quién eres, Moisés cuenta la historia del pueblo para que no olviden quién es su Dios.\nYeshúa también dijo: \"Si permanecen en mí y mis palabras permanecen en ustedes, pedirán lo que quieran y se les concederá\" (Juan 15:7).\nLas palabras de Dios son como una mochila llena de provisiones para el camino."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Recordar para no tener miedo",
        "detail": "Moisés recuerda que el pueblo tenía miedo de los gigantes y de las ciudades fortificadas (Deuteronomio 1:28).\nPero también les recuerda: \"No teman ni se asusten de ellos. El Señor tu Dios, que va delante de ti, Él peleará por ustedes\" (Deuteronomio 1:29-30).\nRecordar las victorias pasadas (como la salida de Egipto y la derrota de Sehón y Og) les da valentía para cruzar el Jordán.\nEn la vida diaria, cuando tienes un examen difícil o una situación en el colegio, recordar cómo Dios te ayudó antes te da fuerzas.\nLa Haftará (Isaías 1:1–27) también llama a escuchar la Palabra de Dios y a limpiar el corazón, no solo a hacer ritos vacíos.\nEn Hechos 7:51–60, Esteban recuerda la historia del pueblo y les muestra que resistir al Espíritu Santo es no escuchar la Palabra.\nYeshúa es la vid verdadera (Juan 15:1-8): si permanecemos en Él, damos fruto y no tenemos miedo."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Palabras que se convierten en acción",
        "detail": "Moisés no solo habla: también organiza jueces y líderes para que el pueblo tenga justicia (Deuteronomio 1:9-18).\nLas palabras de Dios no son para quedarse en la cabeza, sino para vivirlas con hechos.\nCuando recuerdas una promesa de Dios, esa promesa te impulsa a actuar con fe y valentía.\nEn Bolivia, si tu papá te promete algo y luego te recuerda su promesa, tú actúas confiando en que la cumplirá.\nAsí, las palabras de Devarim nos enseñan a escuchar, recordar y obedecer con amor, no por miedo.\nYeshúa dijo: \"El que permanece en mí y yo en él, ese da mucho fruto\" (Juan 15:5).\n¡Jazak Ve'ematz! ¡Sé fuerte y valiente! Porque las palabras de Dios son tu fortaleza."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: Recordar las victorias de Dios",
        "problemLatex": "En Deuteronomio 2:24-37, Moisés recuerda cómo Dios les dio victoria sobre Sehón, rey de Hesbón. Si el pueblo recuerda esa victoria, ¿qué actitud debe tener ante el próximo desafío?",
        "stepsLatex": [
          "Paso 1: Identificar la victoria pasada: Dios ya les dio la tierra de Sehón.",
          "Paso 2: Reconocer que Dios no cambia: el mismo Dios que dio esa victoria estará con ellos.",
          "Paso 3: Concluir que deben actuar con valentía y fe, no con miedo."
        ],
        "finalAnswerLatex": "Deben tener valentía y confianza en Dios, recordando Su fidelidad pasada."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria: Presupuesto y fidelidad",
        "problemLatex": "Un joven boliviano tiene Bs. 100 para su mesada. Quiere comprar un regalo de Bs. 70 para su mamá, pero le preocupa quedarse sin dinero para el pasaje del colegio (Bs. 20). Recordando Deuteronomio 1:29-31, ¿cómo debe aplicar la lección de Devarim para tomar su decisión?",
        "stepsLatex": [
          "Paso 1: Recordar que Dios ha sido fiel en el pasado con las necesidades diarias (como el maná en el desierto).",
          "Paso 2: Hacer cuentas: Bs. 100 - Bs. 70 = Bs. 30, que alcanza para el pasaje de Bs. 20 y quedan Bs. 10.",
          "Paso 3: Decidir con fe y sabiduría, confiando en que Dios proveerá lo necesario, sin gastar más de lo que tiene."
        ],
        "finalAnswerLatex": "Puede comprar el regalo de Bs. 70 y aún le quedan Bs. 30 para el pasaje y una pequeña ofrenda, confiando en la fidelidad de Dios."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Ver la Torá como reglas frías",
      "wrongLatex": "Pensar: \"Devarim es solo una lista de mandamientos y castigos, sin amor ni relación con Dios.\"",
      "rightTitle": "Forma correcta: Palabras de amor y fidelidad",
      "rightLatex": "Entender: \"Devarim son las palabras de un Dios que ama, que recuerda Su pacto y llama a Su pueblo a confiar en Él y a vivir con valentía.\"",
      "whyItHappens": "A veces leemos la Biblia como un manual de reglas y olvidamos que cada mandamiento nace del amor de Dios y apunta a Yeshúa, quien nos da vida y fruto."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre Devarim?",
      "options": [
        "Palabras",
        "Desierto",
        "Montaña"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Devarim (דְּבָרִים) significa \"Palabras\". Son las palabras de Moisés que recuerdan la fidelidad de Dios.",
      "retryFeedback": "Casi. Piensa en lo que Moisés estaba diciendo al pueblo antes de cruzar el Jordán: eran sus palabras."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué nos enseña Deuteronomio 1:29-30 sobre el miedo?",
        "options": [
          "Que debemos huir",
          "Que Dios pelea por nosotros",
          "Que debemos ignorar el peligro"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Moisés recuerda que el Señor su Dios va delante de ellos y pelea por ellos. ¡Eso da valentía!",
        "retryFeedback": "Vuelve a leer Deuteronomio 1:29-30: Dios mismo les dice que no teman porque Él está con ellos."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! ¡Estás recordando las palabras de vida como un verdadero discípulo de Yeshúa!",
      "¡Jazak Ve'ematz! ¡Sigue adelante con valentía y fe!",
      "¡Muy bien! Las palabras de Dios son tu fortaleza."
    ],
    "funErrorMessages": [
      "¡Ánimo! Recuerda: equivocarse es parte de aprender. ¡Vuelve a intentarlo!",
      "¡No te desanimes! Moisés también repitió las palabras varias veces para que el pueblo las recordara.",
      "¡Tranquilo! Respira, ora y vuelve a leer. ¡Dios te da sabiduría!"
    ]
  },
  "parasha-45-vaetjanan": {
    "topicId": "parasha-45-vaetjanan",
    "realWorldHook": "¿Alguna vez le pediste a tu papá o mamá algo con muchas ganas, casi de rodillas, y te dijeron que sí? En Bolivia, cuando alguien suplica de corazón, hasta el más duro se ablanda. Hoy veremos cómo Moshé le suplicó a Dios y cómo Dios nos enseña a amarlo con todo el corazón.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué la parashá se llama Vaetjanán, que significa 'Y supliqué'? ¿Acaso Dios no escuchó a Moshé?",
      "profeExplain": "¡Excelente pregunta, Mateo! Mira el gráfico: la parashá #45 se llama Vaetjanán (וָאֶתְחַנַּן), que significa 'Y supliqué', y abarca Deuteronomio 3:23–7:11. Ahí Moshé le suplica a Dios que lo deje entrar a la Tierra Prometida, pero Dios le dice que no; sin embargo, le muestra su gloria y le da los Diez Mandamientos y el Shemá Israel. La Haftará es Isaías 40:1–26 y el Brit Hadashá incluye Marcos 12:28–34 y Mateo 4:1–11, donde Yeshúa nos enseña que el Shemá es el mandamiento más grande.",
      "mateoAha": "¡Aha! Entonces Vaetjanán no es solo 'suplicar', sino aprender que aunque Dios no siempre nos da lo que pedimos, siempre nos da algo mejor: su amor y sus mandamientos para vivir felices."
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2345+%C2%B7+DEVARIM+%28DEUTERONOMIO%29&title=Vaetjan%C3%A1n+%C2%B7+%D7%95%D6%B8%D7%90%D6%B6%D7%AA%D6%B0%D7%97%D6%B7%D7%A0%D6%B7%D6%BC%D7%9F&left=%22Y+supliqu%C3%A9%22&arrow=%F0%9F%93%9C&right=Deuteronomio+3%3A23%E2%80%937%3A11&footer=Haftar%C3%A1%3A+Isa%C3%ADas+40%3A1%E2%80%9326+%C2%B7+Brit+Hadash%C3%A1%3A+Marcos+12%3A28%E2%80%9334%3B+Mateo+4%3A1%E2%80%9311",
    "visualDiagramCaption": "Parashá #45 Vaetjanán (וָאֶתְחַנַּן): \"Y supliqué\" — Deuteronomio 3:23–7:11 · Haftará: Isaías 40:1–26 · Brit Hadashá: Marcos 12:28–34; Mateo 4:1–11.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El nombre de la parashá: Vaetjanán",
        "detail": "La palabra hebrea וָאֶתְחַנַּן (Vaetjanán) viene de la raíz חנן (janán), que significa 'tener gracia, mostrar favor'. Moshé le suplicó a Dios con humildad, reconociendo que no merecía entrar a la tierra, pero confiando en la misericordia divina.\n\nEn Bolivia, cuando un niño pide algo con respeto y humildad, aunque no siempre reciba lo que quiere, aprende a confiar en sus padres. Así Moshé nos enseña a orar con sinceridad y a aceptar la respuesta de Dios, sea sí, no o espera.\n\nEsta parashá nos recuerda que la súplica no es un truco para manipular a Dios, sino una conversación honesta con nuestro Padre celestial."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Los Diez Mandamientos repetidos",
        "detail": "En Deuteronomio 5, Moshé repite los Diez Mandamientos que Dios dio en el Sinaí. No es una simple lista de reglas frías, sino el pacto de amor entre Dios y su pueblo.\n\nCada mandamiento es como un ladrillo que construye una vida bendecida: honrar a Dios, respetar a la familia, cuidar la vida, ser fiel en el matrimonio, no robar, no mentir, no codiciar.\n\nYeshúa mismo los resumió en dos grandes mandamientos: amar a Dios sobre todas las cosas y amar al prójimo como a ti mismo (Marcos 12:28–34). Así que cuando estudies los Diez Mandamientos, recuerda que son la forma de mostrar amor a Dios y a los demás."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "El Shemá Israel: el corazón de la Torá",
        "detail": "Deuteronomio 6:4–5 dice: 'Escucha, Israel, el Eterno es nuestro Dios, el Eterno es uno. Amarás al Eterno tu Dios con todo tu corazón, con toda tu alma y con todas tus fuerzas.'\n\nEsta es la declaración de fe más importante del judaísmo y del mesianismo. Yeshúa la citó como el primer y más grande mandamiento (Marcos 12:29–30).\n\nEl Shemá nos invita a escuchar con atención, no solo con los oídos sino con el corazón. En Bolivia, cuando escuchamos a un amigo o a nuestros padres, demostramos amor. Así también escuchamos a Dios y le respondemos con amor total."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: El Shemá en la vida diaria",
        "problemLatex": "Lee Deuteronomio 6:4–5 y escribe con tus palabras qué significa amar a Dios con todo el corazón.",
        "stepsLatex": [
          "Paso 1: Reconoce que Dios es uno y que merece el primer lugar en tu vida.",
          "Paso 2: Piensa en acciones concretas: orar cada día, obedecer sus mandamientos, agradecerle.",
          "Paso 3: Escribe una frase como: 'Amar a Dios con todo el corazón es ponerlo primero en mis decisiones y tratarlo con todo mi amor.'"
        ],
        "finalAnswerLatex": "Amar a Dios con todo el corazón significa darle el primer lugar en mis pensamientos, palabras y acciones, confiando en Él y obedeciéndolo con alegría."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: Presupuesto y el Shemá",
        "problemLatex": "Tienes Bs. 100 de mesada. Quieres comprar un videojuego de Bs. 80, pero también quieres dar el 10% (Bs. 10) como ofrenda y ahorrar para ayudar a un compañero que necesita Bs. 20 para sus útiles. ¿Cómo aplicas el Shemá al decidir?",
        "stepsLatex": [
          "Paso 1: Reconoce que todo lo que tienes viene de Dios y que amarlo implica administrar con sabiduría.",
          "Paso 2: Calcula: ofrenda Bs. 10, ayuda al compañero Bs. 20, quedan Bs. 70 para el videojuego (no alcanza).",
          "Paso 3: Decide posponer el videojuego, dar la ofrenda y ayudar al compañero, confiando en que Dios proveerá otra oportunidad."
        ],
        "finalAnswerLatex": "Aplico el Shemá amando a Dios primero: doy la ofrenda (Bs. 10), ayudo al compañero (Bs. 20) y ahorro los Bs. 70 restantes para más adelante, demostrando que Dios está primero que mis gustos."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver los mandamientos como reglas frías",
      "wrongLatex": "Cumplir los Diez Mandamientos solo por obligación, sin amor ni relación con Dios.",
      "rightTitle": "Forma correcta: mandamientos como expresión de amor",
      "rightLatex": "Guardar los mandamientos porque amamos a Dios y queremos agradarle, como dice Yeshúa en Marcos 12:30-31.",
      "whyItHappens": "A veces pensamos que ser buen chico es solo no hacer cosas malas, pero la Torá nos enseña que la obediencia nace del amor y la gratitud hacia Dios."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa la palabra hebrea Vaetjanán?",
      "options": [
        "Y supliqué",
        "Y canté",
        "Y caminé"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Vaetjanán significa 'Y supliqué', porque Moshé le rogó a Dios con humildad.",
      "retryFeedback": "Casi. Recuerda que la parashá se llama así por la súplica de Moshé a Dios. Vuelve a intentarlo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el mandamiento más grande según Yeshúa?",
        "options": [
          "Amar a Dios con todo el corazón",
          "No robar",
          "Guardar el Shabat"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Yeshúa citó el Shemá (Deuteronomio 6:4-5) como el primer y más grande mandamiento.",
        "retryFeedback": "Pista: Yeshúa lo dijo en Marcos 12:29-30. ¡Inténtalo de nuevo!"
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Estás aprendiendo a escuchar con el corazón, como el Shemá nos enseña. ¡Jazak Ve'ematz!",
      "¡Muy bien! Ahora puedes compartir con tus amigos lo que significa Vaetjanán. ¡Sigue así!"
    ],
    "funErrorMessages": [
      "¡No te desanimes! Hasta Moshé tuvo que suplicar varias veces. Vuelve a intentarlo con calma.",
      "¡Ánimo! Equivocarse es parte de aprender. Recuerda: Dios siempre escucha nuestras súplicas."
    ]
  },
  "parasha-46-ekev": {
    "topicId": "parasha-46-ekev",
    "realWorldHook": "¿Alguna vez te pasó que alguien te dijo: «por cuanto cumpliste tu palabra, te daré una sorpresa»? En Bolivia, cuando un amigo cumple su promesa de guardarte un pan de la tienda o devolverte tus Bs. de la mesada, decimos: «¡por cuanto cumpliste, te toca!». Pues la Parashá Ekev empieza justo así: «Por cuanto escuches estas ordenanzas...» (Deuteronomio 7:12).",
    "comic": {
      "mateoAsk": "Profe, ¿por qué la parashá se llama Ekev, que suena a «talón»? ¿Acaso Dios nos sigue los pasos?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: la parashá #46 se llama Ekev (עֵקֶב), que significa «Por cuanto / Talón», y abarca Deuteronomio 7:12–11:25. La Haftará es Isaías 49:14–51:3, y en el Brit Hadashá leemos Mateo 4:4 y Romanos 2:28–29. Ekev nos enseña que cuando escuchamos y guardamos la Palabra de Dios, la bendición viene «por cuanto» Él es fiel, no por una lista fría de reglas.",
      "mateoAha": "¡Aha! Entonces Ekev me recuerda que la bendición llega «por cuanto» Dios cumple su promesa, y que debo seguir sus pasos como un talón que no se separa del pie. ¡Jazak Ve'ematz!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2346+%C2%B7+DEVARIM+%28DEUTERONOMIO%29&title=Ekev+%C2%B7+%D7%A2%D6%B5%D7%A7%D6%B6%D7%91&left=%22Por+cuanto+%2F+Tal%C3%B3n%22&arrow=%F0%9F%93%9C&right=Deuteronomio+7%3A12%E2%80%9311%3A25&footer=Haftar%C3%A1%3A+Isa%C3%ADas+49%3A14%E2%80%9351%3A3+%C2%B7+Brit+Hadash%C3%A1%3A+Mateo+4%3A4%3B+Romanos+2%3A28%E2%80%9329",
    "visualDiagramCaption": "Parashá #46 Ekev (עֵקֶב): \"Por cuanto / Talón\" — Deuteronomio 7:12–11:25 · Haftará: Isaías 49:14–51:3 · Brit Hadashá: Mateo 4:4; Romanos 2:28–29.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Ekev: «Por cuanto» y «Talón»",
        "detail": "La palabra hebrea Ekev (עֵקֶב) tiene dos sabores:\nPrimero, significa «por cuanto» o «a causa de»: Dios bendice cuando escuchamos su voz.\nSegundo, viene de la raíz «talón» (akev): como el talón que sigue al pie, así nosotros seguimos los pasos de Dios.\nEn Deuteronomio 7:12 leemos: «Por cuanto oyereis estas ordenanzas...».\nNo es una lista fría de reglas: es la respuesta de amor a un Dios que primero nos amó.\nYeshúa nos recuerda en Mateo 4:4 que «no solo de pan vivirá el hombre, sino de toda palabra que sale de la boca de Dios».\nAsí que Ekev nos invita a caminar pegaditos a la Palabra, como el talón al pie."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Gratitud tras comer: Birkat HaMazón",
        "detail": "En Deuteronomio 8:10 dice: «Y comerás y te saciarás, y bendecirás a Adonai tu Dios por la buena tierra que te ha dado».\nDespués de comer, el pueblo judío bendice a Dios con Birkat HaMazón (la bendición de la comida).\nNo se trata de una fórmula vacía: es reconocer que el pan en tu mesa viene de Él.\nEn Bolivia, cuando tu mamá te sirve un plato de silpancho o una api con pastel, puedes decir: «¡Gracias, Adonai, por este alimento!».\nEsa gratitud cambia el corazón y nos libra de la queja.\nYeshúa también dio gracias antes de multiplicar los panes (Mateo 14:19)."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "La circuncisión del corazón",
        "detail": "Deuteronomio 10:16 dice: «Circuncidad, pues, el prepucio de vuestro corazón».\nNo se refiere a un rito externo, sino a quitar todo lo que endurece el corazón: orgullo, rencor, desobediencia.\nEn Romanos 2:28–29, Pablo explica que el verdadero judío lo es por dentro, con circuncisión del corazón, en espíritu y no en letra.\nEs como limpiar una yuca para cocinarla: hay que quitar la cáscara dura para que quede blanda y sabrosa.\nAsí, Ekev nos llama a un corazón tierno que escucha y obedece por amor.\nYeshúa nos da un corazón nuevo por medio de su Espíritu."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: Ekev en la vida diaria",
        "problemLatex": "Mateo recibe Bs. 50 de mesada. Su papá le dice: «Por cuanto guardaste tu cuarto toda la semana, te doy Bs. 10 extra». ¿Qué significa «por cuanto» en esta situación?",
        "stepsLatex": [
          "La palabra Ekev (עֵקֶב) significa «por cuanto» o «a causa de».",
          "El papá de Mateo le da el extra porque Mateo cumplió con guardar su cuarto.",
          "Así, la bendición viene como respuesta a la obediencia, no como un pago frío, sino como muestra de amor."
        ],
        "finalAnswerLatex": "«Por cuanto» indica la razón o motivo: Mateo recibe Bs. 10 extra porque cumplió. En Ekev, Dios bendice «por cuanto» escuchamos su voz."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: gratitud y circuncisión del corazón",
        "problemLatex": "Después de almorzar, tu familia te da Bs. 20 para que compres pan. Antes de comer, ¿cómo aplicarías Deuteronomio 8:10 y 10:16? Escribe dos acciones concretas.",
        "stepsLatex": [
          "Deuteronomio 8:10 nos enseña a bendecir a Dios después de comer: puedes dar gracias en voz alta por el pan y por la familia.",
          "Deuteronomio 10:16 nos llama a circuncidar el corazón: puedes revisar si hay rencor o queja y perdonar antes de sentarte a la mesa.",
          "Romanos 2:29 confirma que la circuncisión del corazón es en espíritu, no solo en lo externo.",
          "Yeshúa en Mateo 4:4 nos recuerda que la Palabra es nuestro verdadero sustento."
        ],
        "finalAnswerLatex": "Acción 1: Dar gracias a Adonai después de comer (Birkat HaMazón). Acción 2: Perdonar y quitar el orgullo del corazón antes de compartir la mesa. Así vivimos Ekev con amor y gratitud."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: lista fría de reglas",
      "wrongLatex": "Cumplir las ordenanzas solo por obligación, sin amor ni gratitud, como si Dios fuera un jefe exigente.",
      "rightTitle": "Forma correcta: obediencia con amor",
      "rightLatex": "Escuchar la voz de Dios con corazón agradecido, sabiendo que Él nos amó primero y que Yeshúa es nuestro sustento.",
      "whyItHappens": "A veces olvidamos que la Torá es la instrucción de un Padre amoroso, no un reglamento frío. Ekev nos recuerda que la bendición viene «por cuanto» Dios es fiel y nosotros respondemos con amor."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa la palabra hebrea Ekev?",
      "options": [
        "Talón / Por cuanto",
        "Pan / Comida",
        "Corazón / Amor"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Muy bien! Ekev (עֵקֶב) significa «por cuanto» y también se relaciona con «talón», como seguir los pasos de Dios.",
      "retryFeedback": "Casi. Recuerda que Ekev suena a «talón» y también significa «por cuanto». ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué cita Yeshúa de Deuteronomio 8:3 en Mateo 4:4?",
        "options": [
          "No solo de pan vivirá el hombre",
          "Amarás a tu prójimo",
          "Circuncidad el corazón"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Exacto! Yeshúa citó Deuteronomio 8:3: «No solo de pan vivirá el hombre, sino de toda palabra que sale de la boca de Dios».",
        "retryFeedback": "Pista: Yeshúa estaba en el desierto y habló del verdadero sustento. ¡Vuelve a intentar!"
      }
    ],
    "funSuccessMessages": [
      "¡Ekev logrado! Tu corazón sigue los pasos de la Palabra. ¡Jazak Ve'ematz!",
      "¡Excelente! Como el talón al pie, te mantienes firme en la Torá y en Yeshúa.",
      "¡Muy bien! La gratitud y la circuncisión del corazón son tu marca."
    ],
    "funErrorMessages": [
      "¡Ánimo! Hasta el talón necesita un paso a la vez. Vuelve a intentarlo.",
      "No te preocupes, sigue caminando. La Palabra de Dios es tu sustento.",
      "¡Tranquilo! Ekev nos enseña a seguir adelante con amor. ¡Inténtalo otra vez!"
    ]
  },
  "parasha-47-ree": {
    "topicId": "parasha-47-ree",
    "realWorldHook": "¿Alguna vez viste dos caminos en el colegio y no sabías cuál elegir? En Bolivia, cada día tomamos decisiones: ¿comparto mi recreo o me lo guardo? ¿Le creo a ese video viral o lo reviso con la Palabra? La Parashá Reé nos enseña a MIRAR con atención y elegir la bendición.",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué la Torá dice 'Reé' (Mira) si todos tenemos ojos? ¿No es obvio ver?",
      "profeExplain": "¡Excelente pregunta, Mateo! En la Parashá #47, Reé (רְאֵה) significa 'Mira / Observa', y abarca Deuteronomio 11:26–16:17. No es solo ver con los ojos, sino mirar con el corazón y discernir. La Haftará (Isaías 54:11–55:5) y el Brit Hadashá (Juan 7:37–52; 1 Juan 4:1–6) nos enseñan a probar todo y abrir la mano al necesitado.",
      "mateoAha": "¡Aha! Entonces 'Reé' es como usar lentes espirituales: mirar la bendición, mirar al hermano necesitado y mirar si la enseñanza viene de Dios. ¡Jazak Ve'ematz!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2347+%C2%B7+DEVARIM+%28DEUTERONOMIO%29&title=Re%C3%A9+%C2%B7+%D7%A8%D6%B0%D7%90%D6%B5%D7%94&left=%22Mira+%2F+Observa%22&arrow=%F0%9F%93%9C&right=Deuteronomio+11%3A26%E2%80%9316%3A17&footer=Haftar%C3%A1%3A+Isa%C3%ADas+54%3A11%E2%80%9355%3A5+%C2%B7+Brit+Hadash%C3%A1%3A+Juan+7%3A37%E2%80%9352%3B+1+Juan+4%3A1%E2%80%936",
    "visualDiagramCaption": "Parashá #47 Reé (רְאֵה): \"Mira / Observa\" — Deuteronomio 11:26–16:17 · Haftará: Isaías 54:11–55:5 · Brit Hadashá: Juan 7:37–52; 1 Juan 4:1–6.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Reé: Mirar con atención",
        "detail": "La palabra hebrea Reé (רְאֵה) viene de la raíz 'ver'.\nNo es un simple mirar; es observar con cuidado y discernir.\nEn Deuteronomio 11:26 Dios dice: 'Mira, yo pongo delante de ti bendición y maldición'.\nEs como cuando en el colegio te dan a elegir entre dos caminos: uno te lleva a la vida y otro a problemas.\nDios no nos obliga; nos muestra claramente para que elijamos bien.\nYeshúa también dijo: 'El que tiene oídos para oír, oiga' (Mateo 11:15).\nReé nos invita a abrir los ojos del corazón y ver la bendición que Dios nos ofrece cada día."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Bendición y maldición: Elige la vida",
        "detail": "En Deuteronomio 11:27-28, la bendición viene por obedecer la voz de Dios, y la maldición por apartarse de Sus caminos.\nNo es que Dios sea malo, sino que Él respeta nuestra libertad.\nEs como si tu papá te dice: 'Si estudias, tendrás buenas notas; si no, repetirás el año'.\nLa bendición no es solo cosas materiales, es paz, familia, propósito.\nEn Bolivia, podemos elegir bendecir a otros con una sonrisa, compartir la merienda, decir la verdad aunque cueste.\nYeshúa es el camino de bendición: 'Yo soy el camino, la verdad y la vida' (Juan 14:6).\nElegir la bendición es elegir a Yeshúa cada día."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Discernir falsos profetas y abrir la mano",
        "detail": "Deuteronomio 13 nos advierte sobre falsos profetas que quieren alejarnos de Dios.\nHoy también hay voces que dicen ser de Dios pero no coinciden con la Escritura.\nPor eso 1 Juan 4:1 dice: 'Probemos los espíritus, porque muchos falsos profetas han salido por el mundo'.\nLa prueba es la Palabra fiel: si una enseñanza no lleva a Yeshúa y a la Torá, no es de Dios.\nAdemás, Deuteronomio 15:7-11 nos manda abrir la mano al hermano necesitado.\nEn Bolivia, si tienes Bs. 20 para tu recreo, puedes compartir Bs. 5 con alguien que no tiene.\nNo es dar por obligación, sino con corazón generoso, como Dios nos da cada día.\nYeshúa dijo: 'Más bienaventurado es dar que recibir' (Hechos 20:35)."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: Elegir la bendición",
        "problemLatex": "En el colegio, Mateo tiene Bs. 30 para su recreo. Ve que un compañero no tiene nada para comer. ¿Qué haría según Reé?",
        "stepsLatex": [
          "Reé significa 'mirar con atención' y ver la necesidad del otro.",
          "Deuteronomio 15:7 dice: 'No endurezcas tu corazón ni cierres tu mano a tu hermano pobre'.",
          "Mateo puede compartir Bs. 10 con su compañero y aún le quedan Bs. 20 para él.",
          "Así elige la bendición de dar con amor."
        ],
        "finalAnswerLatex": "Mateo comparte Bs. 10 y elige la bendición de la generosidad."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: Probar una enseñanza",
        "problemLatex": "Un video viral dice: 'Dios quiere que solo te preocupes por ti mismo y no compartas con nadie'. Según Reé y 1 Juan 4:1-6, ¿qué debes hacer?",
        "stepsLatex": [
          "Reé nos enseña a observar y discernir entre bendición y maldición.",
          "1 Juan 4:1 dice: 'No creáis a todo espíritu, sino probad los espíritus si son de Dios'.",
          "La enseñanza del video contradice Deuteronomio 15:7-11, que manda abrir la mano al necesitado.",
          "Por lo tanto, ese video es falso y no viene de Dios."
        ],
        "finalAnswerLatex": "Rechazar el video y seguir la Palabra que nos llama a compartir con amor."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Ver la Torá como reglas frías",
      "wrongLatex": "Pensar: 'Reé solo es una lista de reglas: no hagas esto, haz aquello, y ya está'.",
      "rightTitle": "Forma correcta: Reé con amor y Yeshúa",
      "rightLatex": "Entender: 'Reé me invita a mirar el corazón de Dios, que es amor, y a seguir a Yeshúa, quien cumple la Torá por amor'.",
      "whyItHappens": "A veces olvidamos que cada mandamiento es una invitación a amar a Dios y al prójimo, no una carga fría."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa la palabra hebrea Reé?",
      "options": [
        "Mira / Observa",
        "Camina / Corre",
        "Habla / Grita"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Reé (רְאֵה) significa 'Mira / Observa', y nos llama a discernir con atención.",
      "retryFeedback": "Pista: Es una palabra que usamos cuando queremos que alguien preste atención a algo importante."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Según Deuteronomio 15:7-11, ¿qué debemos hacer con el hermano necesitado?",
        "options": [
          "Cerrar la mano y guardar todo",
          "Abrir la mano y prestar con generosidad",
          "Ignorarlo para no gastar"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! La Torá nos llama a abrir la mano y ser generosos con el necesitado.",
        "retryFeedback": "Pista: Reé nos enseña a mirar la necesidad y actuar con amor, no con egoísmo."
      },
      {
        "prompt": "⚡ ¿Cómo probamos si una enseñanza viene de Dios?",
        "options": [
          "Porque tiene muchos likes en redes",
          "Porque coincide con la Escritura y lleva a Yeshúa",
          "Porque lo dice alguien famoso"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! 1 Juan 4:1 nos dice que probemos los espíritus, y la prueba es la Palabra fiel que lleva a Yeshúa.",
        "retryFeedback": "Pista: La Biblia nos da el criterio: todo debe estar de acuerdo con la Torá y los profetas, y señalar a Yeshúa."
      }
    ],
    "funSuccessMessages": [
      "¡Reé con atención y elige la bendición! ¡Jazak Ve'ematz!",
      "¡Muy bien! Estás mirando con los ojos del corazón, como nos enseña Yeshúa.",
      "¡Excelente! Abriste la mano y discerniste con sabiduría. ¡Sigue así!"
    ],
    "funErrorMessages": [
      "¡Ánimo! Reé significa mirar de nuevo; vuelve a intentarlo con calma.",
      "No te preocupes, hasta los mejores discípulos necesitan repasar. ¡Inténtalo otra vez!",
      "Recuerda: Reé es observar con atención. Lee de nuevo y verás la respuesta."
    ]
  },
  "parasha-48-shoftim": {
    "topicId": "parasha-48-shoftim",
    "realWorldHook": "¿Alguna vez viste una injusticia en el colegio o en tu barrio y pensaste \"¡eso no es justo!\"? En Bolivia, cuando algo no es justo, queremos que alguien escuche y arregle las cosas. La Parashá Shoftim nos enseña que Dios es el primero en querer justicia y nos llama a ser personas justas en cada decisión, grande o pequeña.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué la Torá habla tanto de jueces y justicia? ¿No es eso solo para abogados y gente grande?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: la Parashá #48 se llama Shoftim, que significa \"Jueces\", y abarca Deuteronomio 16:18–21:9. Ahí Dios manda poner jueces justos y nos da la regla de oro: \"Justicia, justicia perseguirás\". Además, la Haftará de Isaías 51:12–52:12 y el Brit Hadashá en Hechos 3:22–26 y Juan 1:19–27 nos muestran que Dios prometió un Profeta como Moisés, y Pedro nos dice que ese Profeta es Yeshúa.",
      "mateoAha": "¡Aha! Entonces Shoftim no es solo para jueces de tribunal, sino para mí también: cuando digo la verdad, cuando comparto mi mesada en Bs. con justicia y cuando escucho a Yeshúa, el Profeta prometido."
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2348+%C2%B7+DEVARIM+%28DEUTERONOMIO%29&title=Shoftim+%C2%B7+%D7%A9%D6%B9%D7%81%D7%A4%D6%B0%D7%98%D6%B4%D7%99%D7%9D&left=%22Jueces%22&arrow=%F0%9F%93%9C&right=Deuteronomio+16%3A18%E2%80%9321%3A9&footer=Haftar%C3%A1%3A+Isa%C3%ADas+51%3A12%E2%80%9352%3A12+%C2%B7+Brit+Hadash%C3%A1%3A+Hechos+3%3A22%E2%80%9326%3B+Juan+1%3A19%E2%80%9327",
    "visualDiagramCaption": "Parashá #48 Shoftim (שֹׁפְטִים): \"Jueces\" — Deuteronomio 16:18–21:9 · Haftará: Isaías 51:12–52:12 · Brit Hadashá: Hechos 3:22–26; Juan 1:19–27.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Shoftim: jueces justos en la puerta",
        "detail": "La palabra hebrea Shoftim (שֹׁפְטִים) significa \"jueces\".\nDios ordena en Deuteronomio 16:18 poner jueces y oficiales en todas las ciudades, para que juzguen al pueblo con justicia.\nNo debían torcer el derecho ni aceptar sobornos.\nLa regla de oro está en Deuteronomio 16:20: \"Justicia, justicia perseguirás\".\nEn Bolivia, eso se traduce en no hacer trampa en el examen, no quedarse con lo que no es tuyo y defender al compañero que es tratado injustamente.\nJesús (Yeshúa) dijo: \"Así que todo lo que queráis que los hombres hagan con vosotros, así también haced vosotros con ellos\" (Mateo 7:12)."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "El rey y el Profeta prometido",
        "detail": "En Shoftim también se habla del rey que Dios elegiría para Israel.\nEl rey no debía acumular caballos, ni mujeres, ni plata y oro en abundancia (Deuteronomio 17:16-17).\nDebía escribir para sí una copia de la Torá y leerla todos los días para aprender a temer a Dios.\nAsí el liderazgo no es para sentirse superior, sino para servir con humildad.\nLuego Dios promete un Profeta semejante a Moisés: \"A él oiréis\" (Deuteronomio 18:15).\nPedro, en Hechos 3:22-26, aplica esta promesa directamente a Yeshúa: Él es el Profeta que debemos escuchar.\nJuan 1:19-27 muestra a Juan el Bautista diciendo que él no es el Profeta, sino que viene después de él."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Justicia con amor y esperanza mesiánica",
        "detail": "Shoftim no es una lista fría de reglas.\nCada mandato de justicia nace del amor de Dios, que quiere que vivamos en paz y dignidad.\nLa Haftará de Isaías 51:12–52:12 anuncia consuelo y liberación para Sion: \"Despierta, despierta, vístete de poder, oh Sion\".\nDios promete que su justicia y salvación se acercan.\nYeshúa es el cumplimiento de esa esperanza: el Juez justo y el Profeta prometido.\nCuando seguimos a Yeshúa, aprendemos a hacer justicia con misericordia, sin orgullo y con valentía.\n¡Jazak Ve'ematz! (¡Sé fuerte y valiente!) porque la justicia empieza en el corazón y se nota en tus acciones."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: repartir la mesada con justicia",
        "problemLatex": "Mateo recibe Bs. 70 de mesada. Quiere comprar un regalo para su mamá y compartir con su hermanito. Si da Bs. 20 a su hermanito y guarda Bs. 15 para una ofrenda, ¿cuánto le queda para el regalo?",
        "stepsLatex": [
          "Total de mesada: Bs. 70",
          "Resta lo que da a su hermanito: 70 - 20 = 50",
          "Resta lo que guarda para la ofrenda: 50 - 15 = 35",
          "Le quedan Bs. 35 para el regalo."
        ],
        "finalAnswerLatex": "Le quedan Bs. 35 para el regalo. ¡Justicia y generosidad van juntas!"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: decisión justa en el colegio",
        "problemLatex": "En un examen, Mateo ve que su amigo copia. El amigo le dice: \"Si no dices nada, te invito un refresco de Bs. 10\". Mateo recuerda Deuteronomio 16:20: \"Justicia, justicia perseguirás\". ¿Qué debe hacer Mateo y por qué?",
        "stepsLatex": [
          "Reconocer que aceptar el soborno es injusto y va contra la Torá.",
          "Decidir no aceptar el refresco de Bs. 10.",
          "Hablar con su amigo con amor y animarlo a estudiar con honestidad.",
          "Si es necesario, informar al profesor para que se haga justicia, sin venganza."
        ],
        "finalAnswerLatex": "Mateo debe rechazar el soborno y actuar con justicia, porque Dios nos llama a perseguir la justicia con valentía y amor. ¡Jazak Ve'ematz!"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver Shoftim como reglas frías",
      "wrongLatex": "Pensar: \"Shoftim es solo una lista de leyes para jueces; no tiene que ver conmigo ni con Yeshúa\".",
      "rightTitle": "Forma correcta: justicia con amor y Yeshúa",
      "rightLatex": "Entender: \"Shoftim me llama a hacer justicia con amor, y Yeshúa es el Profeta prometido a quien debo escuchar\".",
      "whyItHappens": "A veces separamos la Torá de Yeshúa y olvidamos que toda la Escritura habla de Él. Shoftim nos muestra el corazón justo de Dios y nos lleva a Yeshúa, el Juez y Profeta perfecto."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa la palabra hebrea Shoftim?",
      "options": [
        "Jueces",
        "Reyes",
        "Profetas"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Muy bien! Shoftim significa \"Jueces\", y la Parashá nos enseña a vivir con justicia.",
      "retryFeedback": "Pista: es el nombre de la Parashá y tiene que ver con personas que deciden lo justo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿A quién aplica Pedro la promesa del Profeta semejante a Moisés (Deuteronomio 18:15)?",
        "options": [
          "A Moisés mismo",
          "A Yeshúa",
          "A Juan el Bautista"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Excelente! Pedro dice en Hechos 3:22-26 que Yeshúa es el Profeta prometido.",
        "retryFeedback": "Pista: lee Hechos 3:22-26 y verás a quién señala Pedro."
      },
      {
        "prompt": "⚡ ¿Cuál es la regla de oro de Shoftim en Deuteronomio 16:20?",
        "options": [
          "\"Amarás a tu prójimo como a ti mismo\"",
          "\"Justicia, justicia perseguirás\"",
          "\"Honra a tu padre y a tu madre\""
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! \"Justicia, justicia perseguirás\" es el corazón de Shoftim.",
        "retryFeedback": "Pista: está en Deuteronomio 16:20 y repite la palabra \"justicia\"."
      }
    ],
    "funSuccessMessages": [
      "¡Eres un juez justo como Shoftim! ¡Sigue así, campeón!",
      "¡Muy bien! La justicia y la misericordia van de la mano con Yeshúa.",
      "¡Jazak Ve'ematz! ¡Sé fuerte y valiente en hacer lo justo!"
    ],
    "funErrorMessages": [
      "¡Ánimo! Equivocarse es parte de aprender; vuelve a intentarlo con calma.",
      "No te preocupes, la Torá nos enseña paso a paso. ¡Inténtalo de nuevo!",
      "¡Tú puedes! Recuerda: \"Justicia, justicia perseguirás\"."
    ]
  },
  "parasha-49-ki-tetze": {
    "topicId": "parasha-49-ki-tetze",
    "realWorldHook": "¿Alguna vez encontraste algo perdido en el colegio o en la calle y no sabías si quedártelo o devolverlo? En Bolivia, devolver lo que no es tuyo es una prueba de honestidad. ¡La Parashá Ki Tetzé nos enseña exactamente eso y mucho más!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué la Torá dedica tantos mandamientos a cosas cotidianas como devolver un objeto perdido o usar pesas justas?",
      "profeExplain": "¡Excelente pregunta, Mateo! Ki Tetzé significa 'Cuando salgas' y contiene 74 mitzvot, desde Deuteronomio 21:10 hasta 25:19. La Haftará de Isaías 54:1-10 y el Brit Hadashá en Gálatas 3:10-14 y Mateo 5:31-32 nos muestran que cada mandamiento refleja el amor de Dios y apunta a Yeshúa.",
      "mateoAha": "¡Aha! Entonces cada regla, desde devolver lo perdido hasta usar pesas exactas, es una forma de amar a Dios y al prójimo con hechos concretos."
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2349+%C2%B7+DEVARIM+%28DEUTERONOMIO%29&title=Ki+Tetz%C3%A9+%C2%B7+%D7%9B%D6%B4%D6%BC%D7%99%D6%BE%D7%AA%D6%B5%D7%A6%D6%B5%D7%90&left=%22Cuando+salgas%22&arrow=%F0%9F%93%9C&right=Deuteronomio+21%3A10%E2%80%9325%3A19&footer=Haftar%C3%A1%3A+Isa%C3%ADas+54%3A1%E2%80%9310+%C2%B7+Brit+Hadash%C3%A1%3A+G%C3%A1latas+3%3A10%E2%80%9314%3B+Mateo+5%3A31%E2%80%9332",
    "visualDiagramCaption": "Parashá #49 Ki Tetzé (כִּי־תֵצֵא): \"Cuando salgas\" — Deuteronomio 21:10–25:19 · Haftará: Isaías 54:1–10 · Brit Hadashá: Gálatas 3:10–14; Mateo 5:31–32.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El nombre de la Parashá",
        "detail": "Ki Tetzé (כִּי־תֵצֵא) significa 'Cuando salgas'.\n\nLa Torá usa esta frase para hablar de cuando salgas a la guerra o a la vida diaria.\n\nNo es solo un tema militar: es una invitación a vivir con ética en cada salida, en el colegio, en la calle, en la casa.\n\nAsí como un chico sale de su casa cada mañana, Dios nos da instrucciones para ese viaje cotidiano."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "74 mandamientos, un solo corazón",
        "detail": "Esta parashá tiene más mandamientos que cualquier otra: 74 mitzvot.\n\nHabla de familia, de justicia, de compasión por los animales, de pesas y medidas exactas.\n\nPor ejemplo: si encuentras un objeto perdido, debes devolverlo; si ves un animal caído, debes ayudarlo.\n\nCada mandamiento es una oportunidad de demostrar amor a Dios y al prójimo."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Conexión con Yeshúa y la Haftará",
        "detail": "La Haftará (Isaías 54:1-10) habla de consuelo y restauración para Israel.\n\nEn Gálatas 3:13, Pablo cita Deuteronomio 21:23: 'Maldito todo el que es colgado en un madero'.\n\nYeshúa llevó nuestra maldición para darnos bendición.\n\nMateo 5:31-32 nos recuerda que Yeshúa profundiza el mandamiento sobre el divorcio, mostrando que la Torá apunta a la fidelidad y al amor."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: Devolver lo perdido",
        "problemLatex": "Encuentras una billetera con 50 Bs. en el patio del colegio. ¿Qué debes hacer según Deuteronomio 22:1-3?",
        "stepsLatex": [
          "Reconocer que el objeto no es tuyo.",
          "Buscar al dueño o entregarlo a una autoridad escolar.",
          "No quedártelo aunque nadie te vea."
        ],
        "finalAnswerLatex": "Devolver la billetera con los 50 Bs. a su dueño o a la dirección del colegio."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: Pesas justas en el mercado",
        "problemLatex": "Un vendedor en el mercado usa una balanza que siempre marca 100 gramos de más a su favor. ¿Qué dice Deuteronomio 25:13-16 sobre esto?",
        "stepsLatex": [
          "La Torá prohíbe tener pesas y medidas falsas.",
          "Usar medidas exactas es un mandamiento de justicia.",
          "Engañar con la balanza es abominación ante Dios."
        ],
        "finalAnswerLatex": "Debe usar pesas exactas y justas; no puede engañar al comprador."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Ver la Torá como una lista fría de reglas",
      "wrongLatex": "Cumplir los mandamientos solo por obligación, sin amor ni relación con Dios.",
      "rightTitle": "Forma correcta: Mandamientos como expresión de amor",
      "rightLatex": "Cada mitzvá es una oportunidad de amar a Dios y al prójimo, y apunta a Yeshúa.",
      "whyItHappens": "A veces olvidamos que la Torá es la instrucción amorosa de un Padre, no un reglamento frío. Yeshúa nos ayuda a vivirla con corazón."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa el nombre 'Ki Tetzé'?",
      "options": [
        "Cuando salgas",
        "Cuando entres",
        "Cuando ores"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! Ki Tetzé significa 'Cuando salgas', y nos enseña a vivir con ética en cada salida.",
      "retryFeedback": "Pista: La palabra 'tetzé' viene de la raíz que significa 'salir'."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuántos mandamientos tiene aproximadamente la Parashá Ki Tetzé?",
        "options": [
          "10",
          "74",
          "613"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Ki Tetzé tiene 74 mitzvot, la parashá con más mandamientos.",
        "retryFeedback": "Pista: Es el número más alto entre todas las parashot."
      },
      {
        "prompt": "⚡ ¿Qué cita Pablo de Deuteronomio 21:23 en Gálatas 3:13?",
        "options": [
          "'Amarás a tu prójimo como a ti mismo'",
          "'Maldito todo el que es colgado en un madero'",
          "'No matarás'"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! Pablo muestra que Yeshúa llevó nuestra maldición al ser colgado en el madero.",
        "retryFeedback": "Pista: Se encuentra al final de Deuteronomio 21."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Estás viviendo la Torá con corazón.",
      "¡Muy bien! Cada mandamiento te acerca más a Yeshúa.",
      "¡Felicidades! Eres un buen administrador de lo que Dios te da."
    ],
    "funErrorMessages": [
      "¡Ánimo! Repasa el paso y vuelve a intentarlo.",
      "No te preocupes, todos aprendemos. ¡Sigue adelante!",
      "Recuerda: la Torá es amor en acción. ¡Inténtalo de nuevo!"
    ]
  },
  "parasha-50-ki-tavo": {
    "topicId": "parasha-50-ki-tavo",
    "realWorldHook": "¿Alguna vez recibiste una mesada en Bs. y lo primero que hiciste fue comprar algo rico para compartir en familia? ¡Eso es gratitud en acción! En Ki Tavó, el Eterno nos enseña a entrar a la Tierra Prometida con un corazón agradecido y lleno de alegría.",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué la Torá dice 'Ki Tavó' que significa 'Cuando entres'? ¿Acaso no es solo una lista de reglas para cuando lleguemos a la tierra?",
      "profeExplain": "¡Muy buena pregunta, Mateo! Mira el gráfico: dice 'Ki Tavó · כִּי־תָבוֹא' que significa 'Cuando entres', y apunta a Deuteronomio 26:1–29:8. No es una lista fría, sino una invitación a entrar con gratitud, ofreciendo las primicias y sirviendo con alegría. La Haftará de Isaías 60:1–22 y el Brit Hadashá en Lucas 24:44–53 y Romanos 11:16 nos muestran que todo apunta a Yeshúa, la raíz santa que nos sostiene.",
      "mateoAha": "¡Aha! Entonces Ki Tavó no es solo 'entrar a la tierra', sino entrar con un corazón agradecido y alegre, reconociendo que todo viene de Dios y que Yeshúa es nuestra raíz. ¡Jazak Ve'ematz!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2350+%C2%B7+DEVARIM+%28DEUTERONOMIO%29&title=Ki+Tav%C3%B3+%C2%B7+%D7%9B%D6%B4%D6%BC%D7%99%D6%BE%D7%AA%D6%B8%D7%91%D7%95%D6%B9%D7%90&left=%22Cuando+entres%22&arrow=%F0%9F%93%9C&right=Deuteronomio+26%3A1%E2%80%9329%3A8&footer=Haftar%C3%A1%3A+Isa%C3%ADas+60%3A1%E2%80%9322+%C2%B7+Brit+Hadash%C3%A1%3A+Lucas+24%3A44%E2%80%9353%3B+Romanos+11%3A16",
    "visualDiagramCaption": "Parashá #50 Ki Tavó (כִּי־תָבוֹא): \"Cuando entres\" — Deuteronomio 26:1–29:8 · Haftará: Isaías 60:1–22 · Brit Hadashá: Lucas 24:44–53; Romanos 11:16.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El nombre de la parashá: Ki Tavó",
        "detail": "Ki Tavó (כִּי־תָבוֹא) significa 'Cuando entres'.\nEs la parashá número 50 de la Torá, en el libro de Deuteronomio (Devarim).\nDios le habla a Israel justo antes de entrar a la Tierra Prometida.\nNo es un simple 'llegar', sino entrar con una actitud de gratitud y obediencia.\nLa palabra 'entrar' nos recuerda que cada nuevo día, cada nuevo ciclo escolar, cada Shabat es una oportunidad para entrar con alegría y con Dios."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "La ofrenda de primicias: gratitud en acción",
        "detail": "Cuando Israel entrara a la tierra, debía traer las primicias de sus frutos al santuario.\nAl presentarlas, declaraba: 'Un arameo errante fue mi padre' (Dt 26:5), recordando la historia de Jacob y la fidelidad de Dios.\nLuego confesaba que Dios los sacó de Egipto con mano fuerte y les dio una tierra que fluye leche y miel.\nAsí, la ofrenda no era un simple trámite, sino un acto de memoria y gratitud.\nHoy, nosotros también podemos ofrecer nuestras 'primicias': nuestro tiempo, talentos, y hasta nuestra mesada en Bs. para ayudar a otros."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Montes Gerizim y Ebal: bendiciones y maldiciones",
        "detail": "En la parashá, Dios ordena que al entrar a la tierra, seis tribus se paren en el monte Gerizim para bendecir al pueblo, y seis en el monte Ebal para pronunciar las maldiciones.\nEsto enseñaba que la obediencia trae bendición y la desobediencia consecuencias.\nPero no es para asustarnos, sino para mostrarnos que Dios desea lo mejor para nosotros.\nLa clave está en servir al Eterno con alegría y buen corazón por la abundancia de todas las cosas (Dt 28:47).\nNo se trata de cumplir reglas frías, sino de amar a Dios y a Yeshúa, nuestra raíz santa (Romanos 11:16)."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: ofrenda de primicias",
        "problemLatex": "Un chico recibe su mesada de Bs. 100 y decide apartar el 10% (Bs. 10) como primicia para una ofrenda especial de gratitud. ¿Cuánto le queda para sus gastos?",
        "stepsLatex": [
          "Identificamos el total de la mesada: Bs. 100.",
          "Calculamos el 10%: $100 \\times 0.10 = 10$ Bs.",
          "Restamos la ofrenda del total: $100 - 10 = 90$ Bs."
        ],
        "finalAnswerLatex": "Le quedan Bs. 90 para sus gastos. ¡Ofrendar con alegría no nos quita, nos bendice!"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: alegría en el servicio",
        "problemLatex": "En Deuteronomio 28:47 se nos dice que debemos servir al Eterno con alegría y buen corazón por la abundancia de todas las cosas. Si un joven tiene Bs. 200 y decide usar Bs. 50 para bendecir a un necesitado, ¿qué porcentaje de su dinero está dando?",
        "stepsLatex": [
          "El total es Bs. 200.",
          "La parte dada es Bs. 50.",
          "Calculamos el porcentaje: $\\frac{50}{200} \\times 100 = 25\\%$.",
          "Conclusión: está dando el 25% con alegría."
        ],
        "finalAnswerLatex": "Está dando el 25% de su dinero. ¡Servir con alegría es un acto de amor que agrada a Dios y refleja a Yeshúa!"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver la Torá como reglas frías",
      "wrongLatex": "Pensar que Ki Tavó es solo una lista de mandamientos que debemos cumplir por obligación, sin amor ni gratitud.",
      "rightTitle": "Forma correcta: servir con alegría y amor",
      "rightLatex": "Entender que Ki Tavó nos invita a entrar con gratitud, ofreciendo primicias y sirviendo con alegría porque Dios nos ama y Yeshúa es nuestra raíz.",
      "whyItHappens": "A veces olvidamos que la Torá es la instrucción amorosa de un Padre, y no un simple reglamento. Cuando miramos a Yeshúa, todo cobra sentido y alegría."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa 'Ki Tavó'?",
      "options": [
        "Cuando salgas",
        "Cuando entres",
        "Cuando camines"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Ki Tavó significa 'Cuando entres', y nos recuerda entrar a cada etapa con gratitud y alegría.",
      "retryFeedback": "Casi. Revisa el título de la parashá: se trata de 'entrar' a la Tierra Prometida."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué debía hacer Israel al entrar a la tierra según Deuteronomio 26?",
        "options": [
          "Traer las primicias y recordar la fidelidad de Dios",
          "Construir un palacio",
          "Olvidar su historia"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! La ofrenda de primicias era un acto de gratitud y memoria.",
        "retryFeedback": "Pista: se trata de ofrecer lo primero de la cosecha y recordar cómo Dios los sacó de Egipto."
      },
      {
        "prompt": "⚡ ¿Cómo debemos servir al Eterno según Deuteronomio 28:47?",
        "options": [
          "Con tristeza y obligación",
          "Con alegría y buen corazón",
          "Solo cuando nos conviene"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! Servir con alegría y buen corazón por la abundancia de todas las cosas.",
        "retryFeedback": "Vuelve a leer Deuteronomio 28:47: habla de alegría y buen corazón."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! ¡Estás entrando con alegría y gratitud, como Ki Tavó nos enseña!",
      "¡Muy bien! ¡Jazak Ve'ematz! Sigue sirviendo con amor y alegría.",
      "¡Genial! Yeshúa es nuestra raíz santa y nos da fuerzas para servir con gozo."
    ],
    "funErrorMessages": [
      "¡Ánimo! No te desanimes, vuelve a intentarlo. La Torá es luz para nuestro camino.",
      "¡Tranquilo! Cada error es una oportunidad para aprender. ¡Sigue adelante con alegría!",
      "¡No pasa nada! Recuerda: servir a Dios es un gozo, no una carga. ¡Inténtalo de nuevo!"
    ]
  },
  "parasha-51-nitzavim": {
    "topicId": "parasha-51-nitzavim",
    "realWorldHook": "¿Alguna vez te quedaste de pie en el colegio, firme, aunque te temblaban las piernas? En Bolivia, cuando hay que defender una buena causa o decir la verdad aunque cueste, ¡estar de pie es todo un reto! Hoy descubriremos que Dios nos invita a estar firmes, pero no solos: Él nos sostiene con su amor y su promesa.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué la parashá se llama Nitzavim, que significa 'están firmes'? ¿Es que Dios nos pide quedarnos quietecitos como estatuas?",
      "profeExplain": "¡Qué buena pregunta, Mateo! Mira el gráfico: dice 'Nitzavim · נִצָּבִים', que significa 'Están firmes (de pie)', y apunta a Deuteronomio 29:9–30:20. No es quedarse quietos como estatuas, sino estar de pie, con valentía, delante de Dios y de los demás, sabiendo que Él renueva su pacto con todas las generaciones. Además, la Haftará (Isaías 61:10–63:9) y el Brit Hadashá (Romanos 10:6–13; Hebreos 12:15) nos muestran que esa firmeza se basa en la Palabra que está cerca de nosotros, en nuestra boca y corazón, y en Yeshúa HaMashíaj.",
      "mateoAha": "¡Aha! Entonces estar firme es como cuando en el colegio defiendo a un compañero aunque me dé miedo, pero sabiendo que Dios está conmigo y que su Palabra me acompaña siempre. ¡Jazak Ve'ematz!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2351+%C2%B7+DEVARIM+%28DEUTERONOMIO%29&title=Nitzavim+%C2%B7+%D7%A0%D6%B4%D7%A6%D6%B8%D6%BC%D7%91%D6%B4%D7%99%D7%9D&left=%22Est%C3%A1n+firmes+%28de+pie%29%22&arrow=%F0%9F%93%9C&right=Deuteronomio+29%3A9%E2%80%9330%3A20&footer=Haftar%C3%A1%3A+Isa%C3%ADas+61%3A10%E2%80%9363%3A9+%C2%B7+Brit+Hadash%C3%A1%3A+Romanos+10%3A6%E2%80%9313%3B+Hebreos+12%3A15",
    "visualDiagramCaption": "Parashá #51 Nitzavim (נִצָּבִים): \"Están firmes (de pie)\" — Deuteronomio 29:9–30:20 · Haftará: Isaías 61:10–63:9 · Brit Hadashá: Romanos 10:6–13; Hebreos 12:15.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Nitzavim: Están de pie",
        "detail": "La parashá se llama נִצָּבִים (Nitzavim), que significa 'Están firmes (de pie)'.\nEn Deuteronomio 29:9, Moisés dice: 'Ustedes están hoy todos de pie delante de Adonai su Dios'.\nNo es una posición de descanso, sino de compromiso y valentía.\nImagina que en tu colegio te toca leer la Biblia en el acto cívico: aunque te tiemblen las manos, te pones de pie y lees con firmeza.\nAsí estamos nosotros delante de Dios: firmes, pero sabiendo que Él nos sostiene."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Un pacto para todas las generaciones",
        "detail": "En Deuteronomio 29:10-15, Moisés incluye en el pacto a los líderes, a los niños, a los extranjeros y a los que aún no habían nacido.\nDios no hace un trato solo con los adultos importantes: ¡también contigo, que tienes 10, 13 o 16 años!\nEl pacto no es una lista fría de reglas, sino una relación de amor: Dios se compromete a ser tu Dios y tú a caminar con Él.\nEs como cuando en familia se hace una promesa que incluye a todos: abuelos, papás, hijos y hasta los que vienen después.\nPor eso, aunque a veces falles, puedes volver a Él: el pacto sigue abierto."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Teshuvá: Volver al corazón",
        "detail": "En Deuteronomio 30:1-10, Dios promete que si el pueblo se aparta y luego se arrepiente (Teshuvá), Él los hará volver y tendrá compasión.\nTeshuvá no es solo pedir perdón de labios: es dar media vuelta y volver a Dios con todo el corazón.\nDios incluso promete circuncidar el corazón para que podamos amarlo de verdad.\nEs como cuando te equivocas con un amigo, le pides perdón sinceramente y la amistad se restaura.\nAsí es Dios: siempre está dispuesto a recibirte de nuevo."
      },
      {
        "badge": "4️⃣ Paso clave",
        "title": "La Palabra está muy cerca",
        "detail": "En Deuteronomio 30:11-14, Moisés dice que el mandamiento no está en el cielo ni al otro lado del mar, sino muy cerca: en tu boca y en tu corazón.\nNo necesitas hacer cosas imposibles para agradar a Dios; su Palabra está a tu alcance.\nEl apóstol Pablo cita este pasaje en Romanos 10:6-13 para mostrarnos que la justicia por la fe está cerca, en la persona de Yeshúa HaMashíaj.\nJesús mismo es la Palabra viva que nos acerca a Dios.\nPor eso, cuando lees la Torá o hablas con Yeshúa, no estás haciendo algo lejano: ¡estás tocando el corazón de Dios!"
      },
      {
        "badge": "5️⃣ Paso clave",
        "title": "Escoge la vida",
        "detail": "En Deuteronomio 30:15-20, Dios pone delante del pueblo la vida y el bien, la muerte y el mal, y les dice: 'Escoge, pues, la vida'.\nNo es una elección entre cosas malas y buenas, sino entre la vida plena con Dios y la muerte lejos de Él.\nEscoger la vida es amar a Adonai, escuchar su voz y aferrarte a Él.\nEs como cuando en tu casa decides pasar tiempo con tu familia en lugar de encerrarte en el celular: eliges lo que da vida.\nY esa elección se renueva cada día, con la ayuda de Yeshúa."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: ¿Qué significa Nitzavim?",
        "problemLatex": "Explica con tus palabras qué significa la palabra hebrea נִצָּבִים (Nitzavim) y cómo se relaciona con Deuteronomio 29:9.",
        "stepsLatex": [
          "La palabra נִצָּבִים (Nitzavim) viene de la raíz נָצַב (natzav), que significa 'estar de pie, firme, erguido'.",
          "En Deuteronomio 29:9, Moisés dice: 'Ustedes están hoy todos de pie delante de Adonai su Dios'.",
          "Estar de pie delante de Dios implica compromiso, valentía y disposición para escuchar y obedecer.",
          "No es una postura pasiva, sino activa: como un soldado que se presenta ante su comandante."
        ],
        "finalAnswerLatex": "Nitzavim significa 'están firmes (de pie)'. En Deuteronomio 29:9, el pueblo está de pie delante de Dios para renovar el pacto, mostrando compromiso y valentía."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: La Palabra cerca de ti",
        "problemLatex": "Según Deuteronomio 30:11-14 y Romanos 10:6-13, ¿dónde está la Palabra de Dios y qué implica para tu vida diaria? Da un ejemplo concreto con algo que puedas hacer esta semana.",
        "stepsLatex": [
          "Deuteronomio 30:11-14 dice que el mandamiento no está en el cielo ni al otro lado del mar, sino muy cerca: en tu boca y en tu corazón.",
          "Pablo cita este pasaje en Romanos 10:6-13 para enseñar que la justicia por la fe está cerca, en Yeshúa HaMashíaj, a quien podemos invocar y confesar con la boca y creer en el corazón.",
          "Esto implica que no necesitas hacer cosas imposibles para acercarte a Dios; su Palabra está a tu alcance cada día.",
          "Ejemplo concreto: esta semana, en lugar de distraerte con el celular, puedes dedicar 10 minutos a leer un salmo o a hablar con Yeshúa antes de dormir, reconociendo que Él está cerca."
        ],
        "finalAnswerLatex": "La Palabra está cerca, en tu boca y en tu corazón. Implica que puedes relacionarte con Dios cada día sin excusas; por ejemplo, orando y leyendo la Biblia en tu casa, sabiendo que Yeshúa está contigo."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver la Torá como reglas frías",
      "wrongLatex": "Pensar: 'Nitzavim es solo una lista de mandamientos que debo cumplir para que Dios me quiera. Si fallo, Dios se enoja y me castiga.'",
      "rightTitle": "Forma correcta: un pacto de amor con Yeshúa",
      "rightLatex": "Entender: 'Nitzavim es una invitación a estar de pie con Dios, quien me ama y me da su Palabra cerca de mí. Yeshúa me ayuda a vivir en ese pacto y a volver a Él cuando fallo.'",
      "whyItHappens": "A veces olvidamos que la Torá nace del amor de Dios y que Yeshúa es el centro. Cuando separamos las reglas del amor, todo se vuelve pesado y frío."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa la palabra hebrea Nitzavim?",
      "options": [
        "Sentados y tranquilos",
        "Están firmes (de pie)",
        "Corriendo velozmente"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Nitzavim significa 'están firmes (de pie)', como el pueblo que se presenta delante de Dios para renovar el pacto.",
      "retryFeedback": "Casi. Recuerda que en Deuteronomio 29:9 el pueblo está de pie delante de Adonai. ¿Cuál opción describe esa postura?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Dónde dice Deuteronomio 30:14 que está la Palabra de Dios?",
        "options": [
          "En el cielo, muy lejos",
          "En tu boca y en tu corazón",
          "Solo en el templo de Jerusalén"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! La Palabra está muy cerca: en tu boca y en tu corazón. Pablo lo recuerda en Romanos 10.",
        "retryFeedback": "Vuelve a leer Deuteronomio 30:14. No está lejos, sino cerca de ti."
      },
      {
        "prompt": "⚡ ¿Qué nos enseña Yeshúa HaMashíaj sobre la Palabra de Dios?",
        "options": [
          "Que está lejos y es difícil de alcanzar",
          "Que Él mismo es la Palabra viva que nos acerca al Padre",
          "Que solo los adultos pueden entenderla"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! Yeshúa es la Palabra viva, y por medio de Él la Palabra está cerca de nosotros.",
        "retryFeedback": "Piensa en Juan 1:14: Yeshúa es la Palabra que se hizo carne. ¿Qué opción refleja eso?"
      }
    ],
    "funSuccessMessages": [
      "¡Jazak Ve'ematz! ¡Estás firme como un roble en el pacto de Dios!",
      "¡Excelente! La Palabra está cerca de ti y Yeshúa te sonríe.",
      "¡Muy bien! Escogiste la vida y eso alegra el corazón de Adonai."
    ],
    "funErrorMessages": [
      "¡Ánimo! Hasta los héroes de la Biblia se equivocaron alguna vez. Vuelve a intentarlo.",
      "No te desanimes: la Palabra está cerca de ti, solo necesitas un poquito más de atención.",
      "¡Tranquilo! Respira, lee de nuevo y verás que lo lograrás. ¡Yeshúa te acompaña!"
    ]
  },
  "parasha-52-vayelej": {
    "topicId": "parasha-52-vayelej",
    "realWorldHook": "¿Alguna vez tuviste que despedirte de alguien que te enseñó mucho, como un profe o un abuelo, y sentiste ese nudo en la garganta? Moisés también se estaba despidiendo de su pueblo después de 40 años de caminar juntos. Pero antes de irse, les dejó un mensaje gigante: ¡No tengan miedo, porque Dios camina con ustedes!",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué Moisés le dice a Josué 'Jazak veEmatz'? ¿Acaso Josué tenía miedo de ser el nuevo líder?",
      "profeExplain": "¡Exacto, Mateo! En la Parashá #52 Vayelej (וַיֵּלֶךְ), que significa 'Y fue / Caminó', Moisés le dice a Josué: 'Jazak veEmatz — Esfuérzate y sé valiente'. Moisés ya tenía 120 años y sabía que no entraría a la Tierra Prometida, pero le recordó a Josué y a todo Israel que Dios nunca los dejaría ni los desampararía. Por eso la Haftará (Oseas 14:2–10; Miqueas 7:18–20) y Hebreos 13:5–8 repiten esa misma promesa: 'No te dejaré ni te desampararé'. ¡Es como cuando tu papá te dice 'confía, yo estoy contigo' antes de un examen!",
      "mateoAha": "¡Aha! Entonces Vayelej no es solo un montón de reglas, sino una promesa de que Dios camina conmigo siempre, ¡como Moisés con Josué! ¡Jazak veEmatz!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2352+%C2%B7+DEVARIM+%28DEUTERONOMIO%29&title=Vayelej+%C2%B7+%D7%95%D6%B7%D7%99%D6%B5%D6%BC%D7%9C%D6%B6%D7%9A%D6%B0&left=%22Y+fue+%2F+Camin%C3%B3%22&arrow=%F0%9F%93%9C&right=Deuteronomio+31%3A1%E2%80%9331%3A30&footer=Haftar%C3%A1%3A+Oseas+14%3A2%E2%80%9310%3B+Miqueas+7%3A18%E2%80%9320+%C2%B7+Brit+Hadash%C3%A1%3A+Hebreos+13%3A5%E2%80%938",
    "visualDiagramCaption": "Parashá #52 Vayelej (וַיֵּלֶךְ): \"Y fue / Caminó\" — Deuteronomio 31:1–31:30 · Haftará: Oseas 14:2–10; Miqueas 7:18–20 · Brit Hadashá: Hebreos 13:5–8.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Moisés se despide y anima a Josué",
        "detail": "Moisés ya era muy anciano, tenía 120 años, y Dios le dijo que no cruzaría el Jordán.\nPero Moisés no se quedó lamentándose: reunió a todo el pueblo y les habló con valentía.\nLe dijo a Josué delante de todos: 'Jazak veEmatz — Esfuérzate y sé valiente'.\nLe recordó que Dios mismo caminaría delante de ellos y nunca los dejaría.\nAsí como un profe de Bolivia anima a su alumno antes de una olimpiada, Moisés animó a Josué antes de la gran misión."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "La Torá se lee en comunidad: Hakhel",
        "detail": "Moisés ordenó algo muy especial: cada 7 años, en la Fiesta de Sucot, todo el pueblo se reuniría para escuchar la Torá.\nHombres, mujeres, niños y hasta los extranjeros que vivían con ellos debían escuchar.\nEsto se llama Hakhel (הַקְהֵל), que significa 'reunir a la asamblea'.\nLa idea era que nadie olvidara las palabras de Dios y que todos aprendieran a temerle y obedecerle.\nEs como cuando en el colegio hacemos una lectura comunitaria, pero aquí era la Palabra de Dios la que unía a todos."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Dios se revela y Moisés escribe el cántico",
        "detail": "Dios le dijo a Moisés que se acercaba el día de su muerte y que el pueblo pronto entraría a la tierra prometida.\nPero también le advirtió que el pueblo se olvidaría de Él y se iría tras otros dioses.\nPor eso Dios le pidió a Moisés que escribiera un cántico (shirá) y lo enseñara a los israelitas.\nEse cántico sería un testigo contra ellos cuando se alejaran.\nMoisés obedeció y escribió la Torá y el cántico, y los entregó a los sacerdotes y ancianos.\nAsí, la Palabra de Dios quedó como un tesoro para todas las generaciones."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: ¿Qué significa Vayelej?",
        "problemLatex": "¿Qué significa la palabra hebrea Vayelej (וַיֵּלֶךְ) y a qué libro de la Torá pertenece esta parashá?",
        "stepsLatex": [
          "La palabra Vayelej viene de la raíz hebrea הלך (halaj), que significa 'caminar' o 'ir'.",
          "En la Torá, Vayelej es la parashá número 52 y se encuentra en el libro de Deuteronomio (Devarim), capítulo 31.",
          "El nombre de la parashá se toma de las primeras palabras: 'Vayelej Moshé' — 'Y fue Moisés'."
        ],
        "finalAnswerLatex": "Vayelej significa 'Y fue / Caminó' y pertenece a Deuteronomio 31:1–31:30."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: La promesa de compañía divina",
        "problemLatex": "En Deuteronomio 31:6, Moisés le dice a Josué: 'Esfuérzate y sé valiente... porque el Señor tu Dios te acompañará; no te dejará ni te desamparará'. ¿Cómo se conecta esta promesa con Hebreos 13:5–8 y con tu vida diaria en Bolivia?",
        "stepsLatex": [
          "Deuteronomio 31:6 es la promesa original: Dios nunca abandona a su pueblo.",
          "Hebreos 13:5 cita esa misma promesa: 'No te dejaré, ni te desampararé', mostrando que sigue vigente para los creyentes en Yeshúa.",
          "Hebreos 13:8 añade que Yeshúa HaMashíaj es el mismo ayer, hoy y por siempre.",
          "En tu vida diaria, cuando tengas miedo de un examen, de una mudanza o de una situación difícil en el colegio, puedes recordar que Dios camina contigo, igual que con Josué."
        ],
        "finalAnswerLatex": "La promesa de Deuteronomio 31:6 se repite en Hebreos 13:5 y se cumple en Yeshúa: Dios nunca te deja solo, ni en Bolivia ni en ningún lugar."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver la Torá como una lista fría de reglas",
      "wrongLatex": "Pensar: 'Vayelej solo son mandamientos y reglas que debo cumplir para que Dios me quiera'.",
      "rightTitle": "Forma correcta: la Torá es una carta de amor con promesas",
      "rightLatex": "Entender: 'Vayelej me recuerda que Dios me ama, camina conmigo y me da valentía como a Josué, y que Yeshúa es la prueba viva de ese amor'.",
      "whyItHappens": "A veces leemos la Biblia como si fuera un reglamento de colegio, pero en realidad es la historia de un Dios que nos acompaña y nos llama a caminar con Él."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué le dijo Moisés a Josué para animarlo?",
      "options": [
        "Jazak veEmatz — Esfuérzate y sé valiente",
        "Shalom aleijem — La paz sea contigo",
        "Lej lejá — Vete de tu tierra"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Muy bien! Moisés le dijo a Josué 'Jazak veEmatz', que significa 'Esfuérzate y sé valiente', porque Dios estaría con él.",
      "retryFeedback": "Casi. Recuerda que Moisés animó a Josué con una frase de valentía. ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué es el Hakhel?",
        "options": [
          "Una fiesta de cosecha",
          "La lectura pública de la Torá cada 7 años",
          "Un tipo de sacrificio"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! Hakhel es la reunión de todo el pueblo para escuchar la Torá cada 7 años, como Moisés ordenó.",
        "retryFeedback": "No exactamente. Hakhel tiene que ver con reunir a la comunidad para escuchar la Palabra de Dios. ¡Sigue intentando!"
      },
      {
        "prompt": "⚡ ¿Qué promesa de Vayelej se repite en Hebreos 13:5?",
        "options": [
          "No te dejaré ni te desampararé",
          "Amarás a tu prójimo como a ti mismo",
          "Honra a tu padre y a tu madre"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Exacto! Hebreos 13:5 cita la promesa de Deuteronomio 31:6: 'No te dejaré ni te desampararé'.",
        "retryFeedback": "Esa promesa está en Deuteronomio 31:6 y se repite en Hebreos. ¡Vuelve a intentarlo!"
      }
    ],
    "funSuccessMessages": [
      "¡Jazak veEmatz! ¡Eres un campeón de la Torá!",
      "¡Excelente! Dios camina contigo siempre, ¡sigue así!",
      "¡Muy bien! Como Josué, estás listo para la aventura."
    ],
    "funErrorMessages": [
      "¡Ánimo! Hasta Moisés necesitó ánimo al principio. ¡Inténtalo otra vez!",
      "No pasa nada, camina de nuevo y verás que lo logras. ¡Tú puedes!",
      "Recuerda: 'No te dejaré ni te desampararé'. ¡Sigue adelante!"
    ]
  },
  "parasha-53-haazinu": {
    "topicId": "parasha-53-haazinu",
    "realWorldHook": "¿Alguna vez escuchaste una canción que te quedó grabada y te dio fuerzas en un examen difícil? En Bolivia, cuando estamos en la fila para el recreo o en el trufi, a veces tarareamos algo que nos anima. Hoy vamos a escuchar el Cántico de Moisés, una canción profética que Dios mismo inspiró para que su pueblo nunca olvide quién es Él.",
    "comic": {
      "mateoAsk": "Profe Selah, ¿por qué Moisés canta en vez de solo dar reglas? ¿No sería más fácil una lista de normas?",
      "profeExplain": "¡Excelente pregunta, Mateo! En la Parashá #53 Haazinu (הַאֲזִינוּ), que significa \"Escuchen (presten oído)\", Moisés entona un cántico en Deuteronomio 32:1–32:52. No es una lista fría, sino una canción que conecta con la Haftará (2 Samuel 22:1–51) y con el Brit Hadashá (Romanos 10:19; Apocalipsis 15:2–4), donde los redimidos cantan el Cántico de Moisés y el Cántico del Cordero. Así, la Torá nos enseña que la fidelidad de Dios es como una Roca perfecta, y que su amor merece ser cantado, no solo obedecido.",
      "mateoAha": "¡Aha! Entonces Haazinu me enseña a escuchar con atención y a responder con un corazón que canta, porque Dios es mi Roca firme y Yeshúa es el Cordero que me hace cantar de alegría."
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2353+%C2%B7+DEVARIM+%28DEUTERONOMIO%29&title=Haazinu+%C2%B7+%D7%94%D6%B7%D7%90%D6%B2%D7%96%D6%B4%D7%99%D7%A0%D7%95%D6%BC&left=%22Escuchen+%28presten+o%C3%ADdo%29%22&arrow=%F0%9F%93%9C&right=Deuteronomio+32%3A1%E2%80%9332%3A52&footer=Haftar%C3%A1%3A+2+Samuel+22%3A1%E2%80%9351+%C2%B7+Brit+Hadash%C3%A1%3A+Romanos+10%3A19%3B+Apocalipsis+15%3A2%E2%80%934",
    "visualDiagramCaption": "Parashá #53 Haazinu (הַאֲזִינוּ): \"Escuchen (presten oído)\" — Deuteronomio 32:1–32:52 · Haftará: 2 Samuel 22:1–51 · Brit Hadashá: Romanos 10:19; Apocalipsis 15:2–4.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El nombre de la Parashá: Haazinu",
        "detail": "La palabra hebrea Haazinu (הַאֲזִינוּ) significa \"Escuchen (presten oído)\".\nEs la primera palabra de Deuteronomio 32:1, donde Moisés llama al cielo y a la tierra como testigos.\nEscuchar en la Biblia no es solo oír con los oídos, sino prestar atención con el corazón y obedecer.\nEn Bolivia, cuando tu mamá te dice \"¡escúchame bien!\", no quiere que solo oigas su voz, sino que entiendas y actúes.\nAsí Dios nos invita a escuchar su cántico para recordar su fidelidad."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "El Cántico de Moisés: una profecía cantada",
        "detail": "En Deuteronomio 32:1–32:52, Moisés canta un poema profético que narra la historia de Israel.\nEl cántico habla de Dios como la Roca perfecta (Deuteronomio 32:4), de su fidelidad y de cómo el pueblo a veces se olvida de Él.\nTambién anuncia que Dios tendrá compasión de sus siervos y que las naciones se regocijarán con su pueblo (Deuteronomio 32:43).\nEste cántico no es para condenar, sino para enseñar y corregir con amor, como un padre que canta a sus hijos.\nYeshúa mismo, en el Brit Hadashá, nos recuerda que la Torá habla de Él (Romanos 10:19; Apocalipsis 15:2–4)."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "La Roca perfecta y la fidelidad en las pruebas",
        "detail": "Moisés describe a Dios como \"la Roca\" (Deuteronomio 32:4): firme, segura, inmutable.\nEn las pruebas de la vida, como un examen difícil o una discusión con un amigo, podemos apoyarnos en esa Roca.\nLa Haftará (2 Samuel 22:1–51) también llama a Dios \"mi roca y mi fortaleza\" (2 Samuel 22:2).\nEl cántico nos anima a no confiar en nuestras propias fuerzas, sino en la fidelidad de Dios.\nEn Apocalipsis 15:3, los redimidos cantan el Cántico de Moisés y el Cántico del Cordero, mostrando que la historia de la salvación culmina en Yeshúa HaMashíaj."
      },
      {
        "badge": "4️⃣ Paso clave",
        "title": "Conexión con Yeshúa HaMashíaj y las naciones",
        "detail": "El cántico de Haazinu anuncia que las naciones se regocijarán con el pueblo de Dios (Deuteronomio 32:43).\nEn Romanos 10:19, Pablo cita este cántico para mostrar que la salvación también alcanza a los gentiles.\nYeshúa es la Roca que nos sostiene y el Cordero que nos redime; por eso podemos cantar con alegría.\nEn Bolivia, somos parte de esas naciones que se regocijan porque conocemos al Mesías.\nCantar el Cántico de Moisés y el Cántico del Cordero es reconocer que Dios es fiel y que su amor nos une."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: Escuchar y recordar",
        "problemLatex": "Mateo escucha en la Parashá Haazinu que Dios es la Roca perfecta (Deuteronomio 32:4). ¿Qué significa eso para su vida diaria?",
        "stepsLatex": [
          "Paso 1: Mateo presta atención a la palabra hebrea Haazinu, que significa \"Escuchen (presten oído)\".",
          "Paso 2: Reconoce que Dios es firme como una roca, no cambia y siempre cumple sus promesas.",
          "Paso 3: Decide apoyarse en Dios cuando tenga un examen difícil o una discusión con un amigo."
        ],
        "finalAnswerLatex": "Mateo confía en Dios como su Roca perfecta y escucha su enseñanza con el corazón."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria: Presupuesto y fidelidad",
        "problemLatex": "Mateo recibe Bs. 100 de mesada. Quiere comprar un regalo para su mamá (Bs. 40), ahorrar para un libro (Bs. 30) y compartir con un amigo necesitado (Bs. 20). ¿Cómo puede aplicar la fidelidad de Dios como Roca en sus decisiones?",
        "stepsLatex": [
          "Paso 1: Mateo escucha la voz de Dios (Haazinu) y recuerda que Dios es fiel; él también quiere ser fiel en lo poco.",
          "Paso 2: Calcula: Bs. 40 + Bs. 30 + Bs. 20 = Bs. 90, y le quedan Bs. 10 para una ofrenda o ahorro extra.",
          "Paso 3: Decide no gastar en caprichos y confía en que Dios proveerá lo necesario, como una Roca firme."
        ],
        "finalAnswerLatex": "Mateo usa su mesada con fidelidad: Bs. 40 regalo, Bs. 30 ahorro, Bs. 20 compartir y Bs. 10 ofrenda, confiando en Dios como su Roca."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver la Torá como una lista fría de reglas",
      "wrongLatex": "Pensar: \"Haazinu es solo un montón de normas que debo cumplir para que Dios me quiera, sin amor ni Yeshúa.\"",
      "rightTitle": "Forma correcta: escuchar con amor y cantar con alegría",
      "rightLatex": "Entender: \"Haazinu me invita a escuchar con atención y a responder con un corazón que canta, porque Dios es mi Roca y Yeshúa me salva.\"",
      "whyItHappens": "A veces separamos la obediencia del amor, pero la Torá nos muestra que Dios primero nos ama y nos llama a escuchar su voz con alegría."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa la palabra hebrea Haazinu?",
      "options": [
        "Escuchen (presten oído)",
        "Canten con alegría",
        "Recuerden la ley"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Haazinu significa \"Escuchen (presten oído)\", y nos llama a prestar atención con el corazón.",
      "retryFeedback": "Casi. Vuelve a leer Deuteronomio 32:1 y fíjate en la primera palabra."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿En qué libro del Brit Hadashá se menciona que los redimidos cantan el Cántico de Moisés y el Cántico del Cordero?",
        "options": [
          "Romanos",
          "Apocalipsis",
          "2 Samuel"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Apocalipsis 15:2–4 muestra a los redimidos cantando ambos cánticos.",
        "retryFeedback": "Pista: es el último libro de la Biblia y habla de los redimidos en el cielo."
      }
    ],
    "funSuccessMessages": [
      "¡Jazak Ve'ematz! ¡Eres valiente y escuchas con el corazón!",
      "¡Excelente! Tu corazón canta como los redimidos en Apocalipsis 15:3.",
      "¡Muy bien! Dios es tu Roca y Yeshúa tu alegría."
    ],
    "funErrorMessages": [
      "¡Ánimo! Vuelve a escuchar con atención, como dice Haazinu.",
      "No te preocupes, la Roca es firme; inténtalo otra vez.",
      "¡Tú puedes! Presta oído y verás la respuesta."
    ]
  },
  "parasha-54-vezot-haberaja": {
    "topicId": "parasha-54-vezot-haberaja",
    "realWorldHook": "¿Alguna vez despediste a un profe o a un amigo con un abrazo y palabras bonitas? Moisés hizo algo parecido: antes de subir al monte Nebo, bendijo a cada tribu con cariño. ¡Y hoy descubriremos que esa bendición sigue viva en Yeshúa!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué Moisés bendice a cada tribu por separado? ¿No podía dar una sola bendición general?",
      "profeExplain": "¡Buena pregunta, Mateo! En la Parashá #54, Vezot HaBerajá (וְזֹאת הַבְּרָכָה), que significa \"Y esta es la bendición\", Moisés reparte bendiciones personalizadas a las 12 tribus antes de despedirse. Es como cuando un papá da un consejo especial a cada hijo. Y fíjate: en Deuteronomio 33:1–34:12 vemos que Moisés sube al monte Nebo y luego la Torá se cierra para volver a Bereshit. La Haftará (Josué 1:1–18) nos muestra que Dios no abandona a su pueblo, y en Mateo 17:1–9, Yeshúa se transfigura junto a Moisés y Elías, uniendo la Torá y los Profetas. ¡Increíble!",
      "mateoAha": "¡Aha! Entonces Vezot HaBerajá no es solo una lista de bendiciones, sino el amor de Dios que se despide con ternura y se cumple en Yeshúa. ¡Jazak Ve'ematz!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=parasha&badge=PARASH%C3%81+%2354+%C2%B7+DEVARIM+%28DEUTERONOMIO%29&title=Vezot+HaBeraj%C3%A1+%C2%B7+%D7%95%D6%B0%D7%96%D6%B9%D7%90%D7%AA+%D7%94%D6%B7%D7%91%D6%B0%D6%BC%D7%A8%D6%B8%D7%9B%D6%B8%D7%94&left=%22Y+esta+es+la+bendici%C3%B3n%22&arrow=%F0%9F%93%9C&right=Deuteronomio+33%3A1%E2%80%9334%3A12&footer=Haftar%C3%A1%3A+Josu%C3%A9+1%3A1%E2%80%9318+%C2%B7+Brit+Hadash%C3%A1%3A+Mateo+17%3A1%E2%80%939%3B+Judas+1%3A9",
    "visualDiagramCaption": "Parashá #54 Vezot HaBerajá (וְזֹאת הַבְּרָכָה): \"Y esta es la bendición\" — Deuteronomio 33:1–34:12 · Haftará: Josué 1:1–18 · Brit Hadashá: Mateo 17:1–9; Judas 1:9.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El nombre hebreo: Vezot HaBerajá",
        "detail": "La parashá se llama וְזֹאת הַבְּרָכָה (Vezot HaBerajá), que significa \"Y esta es la bendición\".\nEs la última parashá del libro de Deuteronomio (Devarim).\nMoisés, antes de morir, bendice al pueblo de Israel tribu por tribu.\nCada bendición es como un abrazo de Dios para cada familia.\nAsí como en Bolivia un papá bendice a sus hijos antes de un viaje, Moisés bendice a las 12 tribus."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "La despedida de Moisés en el monte Nebo",
        "detail": "Moisés sube al monte Nebo, frente a Jericó, y Dios le muestra toda la Tierra Prometida.\nAunque Moisés no entra, ve la promesa cumplida desde lejos.\nLuego muere a los 120 años, con los ojos aún brillantes y fuerzas intactas.\nEl pueblo lo llora 30 días.\nPero la historia no termina: Josué toma el liderazgo, como leemos en la Haftará (Josué 1:1–18).\nDios le dice a Josué: \"¡Jazak Ve'ematz!\" (¡Sé fuerte y valiente!)."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Conexión con Yeshúa y la Transfiguración",
        "detail": "En Mateo 17:1–9, Yeshúa sube a un monte con Pedro, Jacobo y Juan.\nAllí se transfigura: su rostro brilla como el sol.\nAparecen Moisés (la Torá) y Elías (los Profetas) conversando con Él.\nEsto muestra que toda la Torá y los Profetas apuntan a Yeshúa.\nLa bendición de Moisés se cumple en el Mesías, quien nos da vida eterna.\nAdemás, Judas 1:9 menciona que el arcángel Miguel discutió con el diablo por el cuerpo de Moisés, mostrando que Dios cuida hasta los detalles finales."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: Bendición personalizada",
        "problemLatex": "Imagina que tienes 3 hermanos y tu papá te da Bs. 30 para compartir. ¿Cómo lo repartes de manera justa y con cariño, como Moisés bendijo a cada tribu?",
        "stepsLatex": [
          "Paso 1: Reconoce que cada hermano tiene necesidades diferentes.",
          "Paso 2: Decide dar Bs. 10 a cada uno, pero si uno necesita más, puedes ajustar con amor.",
          "Paso 3: Acompaña cada entrega con una palabra de ánimo, como Moisés hizo con cada tribu."
        ],
        "finalAnswerLatex": "La bendición no es solo dinero, es el amor con que lo das. ¡Así bendijo Moisés a Israel!"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: Bendición y transfiguración",
        "problemLatex": "En Mateo 17:1–9, ¿quiénes aparecen con Yeshúa en el monte y qué representan?",
        "stepsLatex": [
          "Paso 1: Lee Mateo 17:3: aparecen Moisés y Elías.",
          "Paso 2: Moisés representa la Torá (los primeros 5 libros).",
          "Paso 3: Elías representa a los Profetas.",
          "Paso 4: Ambos confirman que Yeshúa es el centro de las Escrituras."
        ],
        "finalAnswerLatex": "Moisés (Torá) y Elías (Profetas) aparecen con Yeshúa, mostrando que Él es el cumplimiento de toda la Biblia."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: ver la Torá como reglas frías",
      "wrongLatex": "Pensar que Vezot HaBerajá es solo una lista de bendiciones sin amor, como un examen de matemáticas sin corazón.",
      "rightTitle": "Forma correcta: la Torá es amor en acción",
      "rightLatex": "Entender que cada bendición de Moisés refleja el corazón de Dios y se cumple en Yeshúa, quien nos ama y nos guía.",
      "whyItHappens": "A veces leemos la Biblia rápido y olvidamos que cada mandato y bendición viene de un Padre que nos ama. ¡Respira y mira el amor detrás de cada palabra!"
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa Vezot HaBerajá?",
      "options": [
        "Y esta es la bendición",
        "Y esta es la ley",
        "Y este es el camino"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Vezot HaBerajá significa \"Y esta es la bendición\", el título de nuestra parashá.",
      "retryFeedback": "Casi. Recuerda que la palabra hebrea Berajá se relaciona con bendecir. ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Quiénes aparecen con Yeshúa en la transfiguración?",
        "options": [
          "Abraham e Isaac",
          "Moisés y Elías",
          "David y Salomón"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Moisés y Elías representan la Torá y los Profetas.",
        "retryFeedback": "Pista: uno dio la Torá y el otro fue un profeta valiente. ¡Vuelve a intentar!"
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Estás aprendiendo como un verdadero discípulo de Yeshúa. ¡Jazak Ve'ematz!",
      "¡Bravo! La bendición de Moisés brilla en tu corazón. Sigue así."
    ],
    "funErrorMessages": [
      "¡Ánimo! Equivocarse es parte de aprender. Vuelve a intentarlo con calma.",
      "No te preocupes, la Torá nos enseña paso a paso. ¡Inténtalo otra vez!"
    ]
  }
};
