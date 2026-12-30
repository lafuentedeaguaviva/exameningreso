import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas "Cero Saltos" generadas con DeepSeek y auditadas para la Escuela de Física (30 temas completos).
 * Archivo generado por scripts/generate-rich-physics-lessons.mjs
 */
export const CAMP_FISICA_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-niv-fis-magnitudes": {
    "topicId": "tema-niv-fis-magnitudes",
    "realWorldHook": "Cuando viajas de La Paz a El Alto, ves letreros que dicen '3.5 km'. ¿Sabes cuántos metros caminarías? En las carreteras de Bolivia, las distancias entre pueblos se miden en kilómetros, pero en Física necesitamos metros para calcular velocidades. ¡Aprende a convertir km a m como cambiar un billete de Bs. 100 por monedas de Bs. 1!",
    "comic": {
      "mateoAsk": "Profe, si el letrero dice que faltan 3.5 km para mi casa, ¿eso cuántos metros es? ¿Multiplico por 100 o por 1000?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira la escalera de longitud: para bajar de kilómetros (km) a metros (m) multiplicamos por 1000. Es como cambiar un billete grande de Bs. 100 por monedas de Bs. 1: un billete de Bs. 100 vale 100 monedas de Bs. 1. Aquí, 1 km vale 1000 m. Entonces, 3.5 km × 1000 = 3500 m. ¡Son 3500 metros!",
      "mateoAha": "¡Ah! Entonces 3.5 km son 3500 m, como cambiar un billete de Bs. 100 por 100 monedas de Bs. 1. ¡Ya entendí!"
    },
    "visualDiagramUrl": "svg://metric-stairs?from=km&to=m&family=length",
    "visualDiagramCaption": "Escalera de longitud: bajar de km a m multiplica por 1000 (3.5 km = 3500 m).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: La regla de oro",
        "title": "La regla de oro: $1\\text{ km} = 1000\\text{ m}$",
        "detail": "Para convertir de kilómetros a metros, **multiplicamos por 1000**.\nEsto es porque la palabra 'kilo' significa mil.\nAsí que 1 km tiene 1000 metros."
      },
      {
        "badge": "2️⃣ Paso clave: Multiplicar por 1000",
        "title": "Convertir km a m: multiplicar por 1000",
        "detail": "Si tienes una distancia en km, solo multiplica por 1000.\nPor ejemplo: $3.5\\text{ km} \\times 1000 = 3500\\text{ m}$.\n**Siempre multiplica por 1000**, no por 100."
      },
      {
        "badge": "3️⃣ Paso clave: La escalera de longitud",
        "title": "La escalera de longitud: bajar de km a m",
        "detail": "Imagina una escalera: arriba están los km, abajo los m.\nPara bajar de km a m, **bajas un escalón y multiplicas por 1000**.\nPara subir de m a km, divides entre 1000."
      },
      {
        "badge": "4️⃣ Paso clave: Ejemplo con decimales",
        "title": "Ejemplo: convertir $3.5\\text{ km}$ a metros",
        "detail": "Tomamos el número 3.5 y lo multiplicamos por 1000.\n$3.5 \\times 1000 = 3500$.\nEntonces, $3.5\\text{ km} = 3500\\text{ m}$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Convertir 2 km a metros",
        "problemLatex": "Convierte $2\\text{ km}$ a metros.",
        "stepsLatex": [
          "Usamos la regla: $1\\text{ km} = 1000\\text{ m}$.",
          "Multiplicamos: $2 \\times 1000 = 2000$.",
          "Entonces, $2\\text{ km} = 2000\\text{ m}$."
        ],
        "finalAnswerLatex": "$2\\text{ km} = 2000\\text{ m}$"
      },
      {
        "level": "EXAMEN",
        "title": "Convertir 0.75 km a metros",
        "problemLatex": "Un letrero dice que faltan $0.75\\text{ km}$ para llegar a la plaza. ¿Cuántos metros son?",
        "stepsLatex": [
          "Regla: $1\\text{ km} = 1000\\text{ m}$.",
          "Multiplicamos: $0.75 \\times 1000 = 750$.",
          "Entonces, $0.75\\text{ km} = 750\\text{ m}$."
        ],
        "finalAnswerLatex": "$0.75\\text{ km} = 750\\text{ m}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: multiplicar por 100",
      "wrongLatex": "$3.5\\text{ km} \\times 100 = 350\\text{ m}$ (¡Incorrecto!)",
      "rightTitle": "Forma correcta: multiplicar por 1000",
      "rightLatex": "$3.5\\text{ km} \\times 1000 = 3500\\text{ m}$ (¡Correcto!)",
      "whyItHappens": "A veces confundimos 'kilo' con 'cien', pero 'kilo' significa mil. Recuerda: 1 km = 1000 m, así que siempre multiplica por 1000."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuántos metros hay en $1\\text{ km}$?",
      "options": [
        "100 m",
        "1000 m",
        "10 m"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! 1 km = 1000 m. ¡Muy bien!",
      "retryFeedback": "Casi. Recuerda que 'kilo' significa mil. Entonces 1 km = 1000 m."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si tienes $2.5\\text{ km}$, ¿cuántos metros son?",
        "options": [
          "250 m",
          "2500 m",
          "25 m"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! $2.5 \\times 1000 = 2500$ m.",
        "retryFeedback": "Multiplica por 1000: $2.5 \\times 1000 = 2500$ m. ¡Inténtalo de nuevo!"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la conversión de km a m.",
      "¡Excelente! Ahora puedes medir distancias largas como un físico.",
      "¡Muy bien! Sigue así, campeón."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la regla: 1 km = 1000 m.",
      "¡Tú puedes! Recuerda multiplicar por 1000, no por 100."
    ]
  },
  "tema-niv-fis-longitud-cm": {
    "topicId": "tema-niv-fis-longitud-cm",
    "realWorldHook": "Cuando compras un cuaderno en la librería, el vendedor mide con una regla si es de 20 cm o 30 cm. Cuando te mides la estatura, usas metros y centímetros. ¡Y hasta para cortar el hilo para coser un botón necesitas milímetros!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces multiplicamos por 100 y a veces por 10? ¡Me confundo con los centímetros y milímetros!",
      "profeExplain": "Mira la escalera de longitud: cada escalón baja multiplica por 10 o 100. Para bajar de metros a centímetros, como hay dos escalones (m → dm → cm), multiplicamos por 100. Por eso $2.4\\text{ m} = 2.4 \\times 100 = 240\\text{ cm}$. Y para bajar de centímetros a milímetros, multiplicamos por 10. ¡Es como cambiar 1 boliviano en 100 centavos!",
      "mateoAha": "¡Ah! Entonces $2.4\\text{ m}$ son $240\\text{ cm}$, y $240\\text{ cm}$ son $2400\\text{ mm}$. ¡Ya entendí la escalera!"
    },
    "visualDiagramUrl": "svg://metric-stairs?from=m&to=cm&family=length",
    "visualDiagramCaption": "Escalera de longitud pequeña: 1 m = 100 cm (2.4 m = 240 cm).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: entender la escalera",
        "title": "De metro a centímetro hay dos escalones: $\\times 10$ y $\\times 10$",
        "detail": "Un metro es la unidad grande. Para bajar a decímetros divides en 10 partes iguales.\nLuego, para bajar a centímetros divides cada decímetro en 10 partes.\nEntonces, **1 metro = 100 centímetros**."
      },
      {
        "badge": "2️⃣ Paso clave: multiplicar por 100",
        "title": "Para convertir metros a centímetros: $\\text{cm} = \\text{m} \\times 100$",
        "detail": "Si tienes $2.4\\text{ m}$, multiplicas por 100.\n$2.4 \\times 100 = 240$.\nEntonces, **$2.4\\text{ m} = 240\\text{ cm}$**."
      },
      {
        "badge": "3️⃣ Paso clave: de centímetros a milímetros",
        "title": "Para convertir centímetros a milímetros: $\\text{mm} = \\text{cm} \\times 10$",
        "detail": "Cada centímetro se divide en 10 milímetros.\nSi tienes $240\\text{ cm}$, multiplicas por 10.\n$240 \\times 10 = 2400$.\nEntonces, **$240\\text{ cm} = 2400\\text{ mm}$**."
      },
      {
        "badge": "4️⃣ Paso clave: truco de la escalera",
        "title": "Bajar la escalera es multiplicar; subir es dividir",
        "detail": "Para ir de metros a centímetros bajas dos escalones: multiplicas por 100.\nPara ir de centímetros a metros subes dos escalones: divides entre 100.\nPor ejemplo, $240\\text{ cm} \\div 100 = 2.4\\text{ m}$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Convertir metros a centímetros",
        "problemLatex": "Convierte $3.5\\text{ m}$ a centímetros.",
        "stepsLatex": [
          "Usamos la regla: $1\\text{ m} = 100\\text{ cm}$.",
          "Multiplicamos: $3.5 \\times 100 = 350$.",
          "Entonces, $3.5\\text{ m} = 350\\text{ cm}$."
        ],
        "finalAnswerLatex": "$350\\text{ cm}$"
      },
      {
        "level": "EXAMEN",
        "title": "Convertir centímetros a milímetros y a metros",
        "problemLatex": "Un lápiz mide $18\\text{ cm}$. ¿Cuántos milímetros mide? ¿Y cuántos metros?",
        "stepsLatex": [
          "Para centímetros a milímetros: $1\\text{ cm} = 10\\text{ mm}$.",
          "Multiplicamos: $18 \\times 10 = 180\\text{ mm}$.",
          "Para centímetros a metros: $1\\text{ m} = 100\\text{ cm}$, así que dividimos entre 100.",
          "$18 \\div 100 = 0.18\\text{ m}$."
        ],
        "finalAnswerLatex": "$180\\text{ mm}$ y $0.18\\text{ m}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Convertir $2.4\\text{ m}$ a cm multiplicando por 1000: $2.4 \\times 1000 = 2400\\text{ cm}$ (¡incorrecto!)",
      "rightTitle": "Forma correcta",
      "rightLatex": "Convertir $2.4\\text{ m}$ a cm multiplicando por 100: $2.4 \\times 100 = 240\\text{ cm}$",
      "whyItHappens": "Confundimos la escalera de longitud con la de kilómetros a metros (que es $\\times 1000$). Para metros a centímetros solo bajamos dos escalones, por eso multiplicamos por 100. Recuerda: $1\\text{ m} = 100\\text{ cm}$."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuántos centímetros hay en $1.5\\text{ m}$?",
      "options": [
        "$15\\text{ cm}$",
        "$150\\text{ cm}$",
        "$1500\\text{ cm}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! $1.5 \\times 100 = 150\\text{ cm}$. La escalera de metros a centímetros baja dos escalones, por eso multiplicamos por 100.",
      "retryFeedback": "Casi. Recuerda: $1\\text{ m} = 100\\text{ cm}$. Multiplica $1.5$ por 100."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si un cuaderno mide $25\\text{ cm}$, ¿cuántos milímetros mide?",
        "options": [
          "$250\\text{ mm}$",
          "$25\\text{ mm}$",
          "$2500\\text{ mm}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $25 \\times 10 = 250\\text{ mm}$. Cada centímetro tiene 10 milímetros.",
        "retryFeedback": "Pista: de centímetros a milímetros multiplicamos por 10. Entonces $25 \\times 10 = ?$"
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas la escalera de longitud.",
      "¡Genial! Ahora puedes medir cualquier cosa con confianza.",
      "¡Sigue así! La práctica te hace experto en medidas."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundirse. Revisa la escalera: de metros a centímetros se multiplica por 100.",
      "¡Tú puedes! Recuerda: $1\\text{ m} = 100\\text{ cm}$ y $1\\text{ cm} = 10\\text{ mm}$."
    ]
  },
  "tema-niv-fis-tiempo": {
    "topicId": "tema-niv-fis-tiempo",
    "realWorldHook": "Cuando tomas el celular para ver cuánto falta para que salga tu micro, o cuando la olla arrocera marca 3 minutos para el arroz, estás usando minutos y segundos. En Bolivia, hasta el reloj de la plaza o el cronómetro de la cancha cuentan de 60 en 60, ¡no de 100 en 100!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué el reloj no cuenta de 100 en 100? Si 1 minuto tuviera 100 segundos, ¡sería más fácil multiplicar!",
      "profeExplain": "¡Buena pregunta, Mateo! Mira, el reloj es como un juego con reglas antiguas: cada vez que el segundero da una vuelta completa, cuenta 60 pasitos, no 100. Por eso, si quieres pasar 3 minutos a segundos, multiplicas 3 por 60. Así: 3 min × 60 = 180 s. ¡Exactamente como en la recta numérica que ves aquí: de 0 saltamos 180 segundos!",
      "mateoAha": "¡Ah! Entonces 3 minutos son 180 segundos, no 300. ¡El reloj cuenta de 60 en 60 y ya!"
    },
    "visualDiagramUrl": "svg://number-line?start=0&jump=180&label=3+min+%C3%97+60+%3D+180+s",
    "visualDiagramCaption": "Reloj en base 60: 3 minutos multiplicados por 60 segundos dan 180 s.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: entender la regla de oro",
        "title": "La regla de oro: $1\\text{ min} = 60\\text{ s}$",
        "detail": "Cada vez que ves **1 minuto** en el reloj, en realidad están pasando **60 segundos**.\nEsto es porque el segundero da **60 pasitos** para completar una vuelta.\nAsí que para pasar de minutos a segundos, **multiplicas por 60**."
      },
      {
        "badge": "2️⃣ Paso clave: multiplicar por 60",
        "title": "De minutos a segundos: multiplicar por $60$",
        "detail": "Si tienes $3\\text{ min}$, multiplicas:\n$$3 \\times 60 = 180$$\nEl resultado está en **segundos**: $180\\text{ s}$.\nSiempre escríbelo con la unidad **s** para no confundirte."
      },
      {
        "badge": "3️⃣ Paso clave: visualizar con la recta numérica",
        "title": "Saltos de 60 en 60",
        "detail": "Imagina una recta numérica donde cada salto grande son **60 segundos**.\nPara 3 minutos, das **3 saltos**:\n$0 \\to 60 \\to 120 \\to 180$.\nPor eso, $3\\text{ min} = 180\\text{ s}$."
      },
      {
        "badge": "4️⃣ Paso clave: evitar la trampa",
        "title": "No multipliques por $100$",
        "detail": "Un error común es pensar que 1 minuto tiene 100 segundos.\nPero el reloj no es decimal, ¡es **base 60**!\nSi multiplicas por 100, obtienes $3 \\times 100 = 300\\text{ s}$, que es **incorrecto**.\nLa respuesta correcta es $180\\text{ s}$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Convertir minutos a segundos",
        "problemLatex": "Convierte $5\\text{ min}$ a segundos.",
        "stepsLatex": [
          "Paso 1: Recordar la regla de oro: $1\\text{ min} = 60\\text{ s}$.",
          "Paso 2: Multiplicar la cantidad de minutos por $60$: $5 \\times 60$.",
          "Paso 3: Calcular: $5 \\times 60 = 300$.",
          "Paso 4: Escribir la unidad: $300\\text{ s}$."
        ],
        "finalAnswerLatex": "$5\\text{ min} = 300\\text{ s}$"
      },
      {
        "level": "EXAMEN",
        "title": "Convertir y comparar tiempos",
        "problemLatex": "Un micro tarda $2\\text{ min}$ en llegar a la parada y otro tarda $150\\text{ s}$. ¿Cuál llega primero? Convierte a segundos para comparar.",
        "stepsLatex": [
          "Paso 1: Convertir $2\\text{ min}$ a segundos: $2 \\times 60 = 120\\text{ s}$.",
          "Paso 2: Comparar: $120\\text{ s}$ (primer micro) vs $150\\text{ s}$ (segundo micro).",
          "Paso 3: El que tiene menor tiempo llega primero: $120\\text{ s} < 150\\text{ s}$.",
          "Paso 4: El primer micro llega primero."
        ],
        "finalAnswerLatex": "El micro que tarda $2\\text{ min}$ (120 s) llega primero."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: multiplicar por 100",
      "wrongLatex": "$3\\text{ min} \\times 100 = 300\\text{ s}$ (incorrecto)",
      "rightTitle": "Forma correcta: multiplicar por 60",
      "rightLatex": "$3\\text{ min} \\times 60 = 180\\text{ s}$ (correcto)",
      "whyItHappens": "Estamos acostumbrados al sistema decimal (de 10 en 10) y pensamos que 1 minuto tiene 100 segundos. Pero el reloj usa base 60: cada minuto tiene 60 segundos. Para no equivocarte, recuerda siempre: **minutos a segundos se multiplica por 60**."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuántos segundos hay en $2\\text{ min}$?",
      "options": [
        "$200\\text{ s}$",
        "$120\\text{ s}$",
        "$60\\text{ s}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! $2 \\times 60 = 120\\text{ s}$. ¡Muy bien!",
      "retryFeedback": "Casi. Recuerda: cada minuto tiene 60 segundos, así que multiplica $2 \\times 60$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si conviertes $4\\text{ min}$ a segundos, ¿cuál es el resultado correcto?",
        "options": [
          "$400\\text{ s}$",
          "$240\\text{ s}$",
          "$64\\text{ s}$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Sí! $4 \\times 60 = 240\\text{ s}$. ¡Sigue así!",
        "retryFeedback": "Pista: multiplica $4$ por $60$, no por $100$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la conversión de minutos a segundos.",
      "¡Excelente! El reloj de 60 en 60 ya no tiene secretos para ti.",
      "¡Muy bien! Ahora puedes calcular tiempos como un experto."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundirse con el 100. Recuerda: el reloj cuenta de 60 en 60.",
      "¡Tú puedes! Vuelve a intentarlo, solo multiplica por 60."
    ]
  },
  "tema-niv-fis-tiempo-horas": {
    "topicId": "tema-niv-fis-tiempo-horas",
    "realWorldHook": "Cuando ves la duración de una clase, un partido de fútbol o el tiempo que tardas en llegar al colegio, suele estar en horas o minutos. Pero en Física, para calcular velocidades o aceleraciones, necesitamos trabajar con segundos. ¡Aprender a convertir horas a segundos te ayuda a entender desde cuántos segundos dura un recreo hasta cuánto tarda un cohete en despegar!",
    "comic": {
      "mateoAsk": "Profe, si mi reloj marca 2 horas, ¿eso ya son 2 horas en segundos? ¿O tengo que hacer algo más?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira, una hora tiene 60 minutos, y cada minuto tiene 60 segundos. Entonces, si multiplicas 60 por 60, obtienes 3600 segundos en una hora. Por eso, 2 horas son 2 veces 3600, o sea 7200 segundos. Como ves en la recta numérica: de 0 a 7200 saltamos 2 horas, porque cada hora son 3600 segundos.",
      "mateoAha": "¡Ah! Entonces 2 horas son 7200 segundos, ¡como dos saltos de 3600 en la recta!"
    },
    "visualDiagramUrl": "svg://number-line?start=0&jump=7200&label=2+h+%C3%97+3600+%3D+7200+s",
    "visualDiagramCaption": "Reloj en horas: 1 hora son 3600 s, así que 2 h = 7200 s.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: entender las relaciones",
        "title": "Relaciones básicas: $1\\text{ h} = 60\\text{ min}$ y $1\\text{ min} = 60\\text{ s}$",
        "detail": "Una hora tiene 60 minutos.\nCada minuto tiene 60 segundos.\nAsí que para pasar de horas a segundos, necesitas usar las dos relaciones."
      },
      {
        "badge": "2️⃣ Paso clave: multiplicar para obtener segundos",
        "title": "Fórmula: $1\\text{ h} = 60 \\times 60 = 3600\\text{ s}$",
        "detail": "Multiplica 60 minutos por 60 segundos por minuto.\n$60 \\times 60 = 3600$.\nPor lo tanto, **1 hora = 3600 segundos**."
      },
      {
        "badge": "3️⃣ Paso clave: convertir cualquier número de horas",
        "title": "Para convertir $n$ horas a segundos: $n \\times 3600$",
        "detail": "Si tienes $n$ horas, multiplicas ese número por 3600.\nPor ejemplo, para 2 horas: $2 \\times 3600 = 7200$ segundos.\nAsí de simple."
      },
      {
        "badge": "4️⃣ Paso clave: evitar la trampa",
        "title": "No confundas: $n \\times 60$ da minutos, no segundos",
        "detail": "Multiplicar por 60 convierte horas a minutos.\nPara segundos, necesitas multiplicar por 3600.\nRecuerda: **1 h = 3600 s**."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Convertir 3 horas a segundos",
        "problemLatex": "Convierte $3\\text{ h}$ a segundos.",
        "stepsLatex": [
          "Paso 1: Recordar que $1\\text{ h} = 3600\\text{ s}$.",
          "Paso 2: Multiplicar: $3 \\times 3600 = 10800$.",
          "Paso 3: El resultado es $10800\\text{ s}$."
        ],
        "finalAnswerLatex": "$3\\text{ h} = 10800\\text{ s}$"
      },
      {
        "level": "EXAMEN",
        "title": "Convertir 1 hora y 30 minutos a segundos",
        "problemLatex": "Convierte $1\\text{ h}$ y $30\\text{ min}$ a segundos.",
        "stepsLatex": [
          "Paso 1: Convertir la hora a segundos: $1\\text{ h} = 3600\\text{ s}$.",
          "Paso 2: Convertir los minutos a segundos: $30\\text{ min} \\times 60 = 1800\\text{ s}$.",
          "Paso 3: Sumar: $3600 + 1800 = 5400\\text{ s}$."
        ],
        "finalAnswerLatex": "$1\\text{ h } 30\\text{ min} = 5400\\text{ s}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: multiplicar por 60 en vez de 3600",
      "wrongLatex": "$2\\text{ h} \\times 60 = 120$ (esto da minutos, no segundos)",
      "rightTitle": "Forma correcta: multiplicar por 3600",
      "rightLatex": "$2\\text{ h} \\times 3600 = 7200\\text{ s}$",
      "whyItHappens": "Es fácil confundir los factores porque 60 convierte horas a minutos, pero para segundos necesitas dos pasos: horas a minutos y luego minutos a segundos. Recuerda siempre que 1 hora = 3600 segundos."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuántos segundos hay en 1 hora?",
      "options": [
        "60 s",
        "3600 s",
        "7200 s"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! 1 hora tiene 60 minutos y cada minuto 60 segundos, así que 60 × 60 = 3600 segundos.",
      "retryFeedback": "Casi. Recuerda: 1 hora = 60 minutos, y 1 minuto = 60 segundos. Multiplica 60 × 60."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuántos segundos hay en 2 horas?",
        "options": [
          "120 s",
          "3600 s",
          "7200 s"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Muy bien! 2 horas son 2 × 3600 = 7200 segundos.",
        "retryFeedback": "Pista: multiplica 2 por 3600. ¿Cuánto es?"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la conversión de horas a segundos.",
      "¡Excelente! Ahora puedes convertir cualquier tiempo a segundos.",
      "¡Sigue así! La Física se te hará más fácil."
    ],
    "funErrorMessages": [
      "No te preocupes, repasa la regla: 1 h = 3600 s.",
      "Tranquilo, vuelve a intentarlo. ¡Tú puedes!"
    ]
  },
  "tema-niv-fis-masa": {
    "topicId": "tema-niv-fis-masa",
    "realWorldHook": "Cuando compras arroz en el mercado de Bolivia, la balanza marca kilogramos, pero muchas recetas usan gramos. Saber convertir entre kg y g te ayuda a comprar la cantidad exacta y a no confundirte con las medidas.",
    "comic": {
      "mateoAsk": "Profe, si compro 2.5 kg de arroz, ¿cuántos gramos son? ¿Multiplico por 100 o por 1000?",
      "profeExplain": "Mira la escalera de masa: 1 kg equivale a 1000 g. Entonces, para pasar de kg a g, multiplicas por 1000. Así, 2.5 kg son 2.5 × 1000 = 2500 g. ¡Como si tuvieras 2 bolsas de 1000 g y media bolsa de 500 g!",
      "mateoAha": "¡Ah! Entonces 2.5 kg son 2500 g, no 250 g. ¡Multiplico por 1000!"
    },
    "visualDiagramUrl": "svg://metric-stairs?from=kg&to=g&family=mass",
    "visualDiagramCaption": "Escalera de masa: 1 kg equivale a 1000 g (2.5 kg = 2500 g).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: entender la masa",
        "title": "La masa mide cuánta materia tiene un objeto",
        "detail": "La masa es la cantidad de materia que tiene algo, como el arroz en una bolsa.\nSe mide en kilogramos (kg) o gramos (g).\n**1 kg = 1000 g** es la regla de oro."
      },
      {
        "badge": "2️⃣ Paso clave: convertir de kg a g",
        "title": "Para pasar de kg a g, multiplicas por 1000",
        "detail": "Si tienes la masa en kg y quieres en g, usas la fórmula:\n$$m_{\\text{g}} = m_{\\text{kg}} \\times 1000$$\nPor ejemplo, si tienes 2.5 kg, multiplicas 2.5 por 1000."
      },
      {
        "badge": "3️⃣ Paso clave: hacer la multiplicación",
        "title": "Multiplicar por 1000 es correr la coma tres lugares",
        "detail": "2.5 × 1000 = 2500.\nPuedes pensarlo como 2.5 × 10 × 10 × 10 = 2500.\n**El resultado es 2500 g**."
      },
      {
        "badge": "4️⃣ Paso clave: verificar con la escalera",
        "title": "La escalera de masa te ayuda a recordar",
        "detail": "En la escalera, de kg a g bajas un escalón y multiplicas por 1000.\nAsí, 2.5 kg se convierte en 2500 g.\n**Siempre revisa que el número crezca al pasar a unidad más pequeña**."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Convertir 3 kg a gramos",
        "problemLatex": "Convierte $3\\text{ kg}$ a gramos.",
        "stepsLatex": [
          "Usamos la regla: $1\\text{ kg} = 1000\\text{ g}$.",
          "Multiplicamos: $3 \\times 1000 = 3000$.",
          "Entonces, $3\\text{ kg} = 3000\\text{ g}$."
        ],
        "finalAnswerLatex": "$3000\\text{ g}$"
      },
      {
        "level": "EXAMEN",
        "title": "Convertir 0.75 kg a gramos y sumar 250 g",
        "problemLatex": "Convierte $0.75\\text{ kg}$ a gramos y súmale $250\\text{ g}$. ¿Cuántos gramos en total?",
        "stepsLatex": [
          "Convertimos $0.75\\text{ kg}$ a gramos: $0.75 \\times 1000 = 750\\text{ g}$.",
          "Sumamos $250\\text{ g}$: $750 + 250 = 1000\\text{ g}$.",
          "El total es $1000\\text{ g}$, que equivale a $1\\text{ kg}$."
        ],
        "finalAnswerLatex": "$1000\\text{ g}$ (o $1\\text{ kg}$)"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: multiplicar por 100",
      "wrongLatex": "$2.5 \\times 100 = 250\\text{ g}$ (incorrecto)",
      "rightTitle": "Forma correcta: multiplicar por 1000",
      "rightLatex": "$2.5 \\times 1000 = 2500\\text{ g}$ (correcto)",
      "whyItHappens": "A veces confundimos el factor porque pensamos en centímetros o en porcentajes. Recuerda: **kilo** significa 1000, así que siempre multiplicas por 1000 al pasar de kg a g."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuántos gramos hay en $1.5\\text{ kg}$?",
      "options": [
        "$150\\text{ g}$",
        "$1500\\text{ g}$",
        "$15000\\text{ g}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! $1.5 \\times 1000 = 1500\\text{ g}$. Multiplicaste por 1000, ¡muy bien!",
      "retryFeedback": "Casi. Recuerda que 1 kg = 1000 g, así que multiplica 1.5 por 1000. ¿Cuánto es?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si tienes $0.5\\text{ kg}$ de azúcar y $300\\text{ g}$ de harina, ¿cuántos gramos en total?",
        "options": [
          "$800\\text{ g}$",
          "$350\\text{ g}$",
          "$530\\text{ g}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Exacto! $0.5\\text{ kg} = 500\\text{ g}$, más $300\\text{ g}$ son $800\\text{ g}$.",
        "retryFeedback": "Primero convierte $0.5\\text{ kg}$ a gramos: $0.5 \\times 1000 = 500\\text{ g}$. Luego suma $300\\text{ g}$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la conversión de kg a g.",
      "¡Eres un experto en masa!",
      "¡Sigue así, lo estás haciendo perfecto!"
    ],
    "funErrorMessages": [
      "No te preocupes, repasemos la regla: 1 kg = 1000 g.",
      "Casi lo tienes, vuelve a intentarlo con calma."
    ]
  },
  "tema-niv-fis-masa-tonelada": {
    "topicId": "tema-niv-fis-masa-tonelada",
    "realWorldHook": "Cuando ves un camión cargado de papa en el mercado de Cochabamba, su peso se mide en toneladas. También cuando viajas a la Luna, la nave pesa muchas toneladas. ¡Las toneladas nos ayudan a medir cosas gigantes!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué dicen que un camión pesa 4 toneladas? ¿No sería mejor decir 4000 kilos?",
      "profeExplain": "¡Buena pregunta, Mateo! Imagina que tienes 4000 bolsas de arroz de 1 kilo cada una. Eso es muchísimo, ¿no? Para no decir números tan grandes, usamos la tonelada. Una tonelada es como un grupo de 1000 kilos. Entonces, si el camión pesa 4 toneladas, eso es como tener 4 grupos de 1000 kilos: 4 × 1000 = 4000 kg. ¡Así de fácil!",
      "mateoAha": "¡Ah! Entonces 4 toneladas son 4000 kilos, como 4000 bolsas de arroz. ¡Ya entendí!"
    },
    "visualDiagramUrl": "svg://metric-stairs?from=t&to=kg&family=mass",
    "visualDiagramCaption": "Masa grande: 1 tonelada equivale a 1000 kg (4 t = 4000 kg).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: entender la tonelada",
        "title": "La tonelada es una unidad grande: $1\\text{ t} = 1000\\text{ kg}$",
        "detail": "La tonelada (t) se usa para medir cosas muy pesadas, como camiones o elefantes.\n**Una tonelada equivale a 1000 kilogramos**.\nEs como si juntaras 1000 bolsas de arroz de 1 kg cada una."
      },
      {
        "badge": "2️⃣ Paso clave: convertir de toneladas a kilogramos",
        "title": "Para pasar de toneladas a kg, multiplicas por 1000",
        "detail": "Si tienes una cantidad en toneladas, solo multiplicas por 1000.\n**Fórmula:** $\\text{kg} = \\text{t} \\times 1000$.\nPor ejemplo, si son 4 toneladas: $4 \\times 1000 = 4000\\text{ kg}$."
      },
      {
        "badge": "3️⃣ Paso clave: aplicar a un camión",
        "title": "Un camión de 4 toneladas pesa $4000\\text{ kg}$",
        "detail": "Imagina un camión que lleva 4 toneladas de carga.\nPara saber cuántos kilos son, multiplicamos: $4 \\times 1000 = 4000$.\n**Entonces, el camión lleva 4000 kg**, que es lo mismo que 4000 bolsas de arroz de 1 kg."
      },
      {
        "badge": "4️⃣ Paso clave: evitar la confusión",
        "title": "No confundas: 1 tonelada NO es 100 kg",
        "detail": "A veces la gente piensa que 1 tonelada son 100 kg, pero es un error.\n**1 tonelada = 1000 kg**, no 100 kg.\nRecuerda: la palabra 'tonelada' suena a 'tonel' (grande), así que son 1000 kg."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Convertir toneladas a kilogramos",
        "problemLatex": "Un elefante pesa $5\\text{ t}$. ¿Cuántos kilogramos pesa?",
        "stepsLatex": [
          "Paso 1: Identificar la cantidad en toneladas: $5\\text{ t}$.",
          "Paso 2: Multiplicar por 1000: $5 \\times 1000 = 5000$.",
          "Paso 3: Escribir la respuesta en kg: $5000\\text{ kg}$."
        ],
        "finalAnswerLatex": "$5000\\text{ kg}$"
      },
      {
        "level": "EXAMEN",
        "title": "Problema con trampa: comparar pesos",
        "problemLatex": "Un camión lleva $3\\text{ t}$ de papa y una camioneta lleva $2500\\text{ kg}$ de papa. ¿Cuál lleva más peso?",
        "stepsLatex": [
          "Paso 1: Convertir las toneladas del camión a kg: $3 \\times 1000 = 3000\\text{ kg}$.",
          "Paso 2: Comparar: $3000\\text{ kg}$ (camión) vs $2500\\text{ kg}$ (camioneta).",
          "Paso 3: El camión lleva más porque $3000 > 2500$."
        ],
        "finalAnswerLatex": "El camión lleva más peso ($3000\\text{ kg}$)."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir 1 tonelada con 100 kg",
      "wrongLatex": "Si $1\\text{ t} = 100\\text{ kg}$, entonces $4\\text{ t} = 4 \\times 100 = 400\\text{ kg}$ (¡Incorrecto!)",
      "rightTitle": "Forma correcta: 1 tonelada = 1000 kg",
      "rightLatex": "$1\\text{ t} = 1000\\text{ kg}$, entonces $4\\text{ t} = 4 \\times 1000 = 4000\\text{ kg}$ (¡Correcto!)",
      "whyItHappens": "A veces olvidamos que 'tonelada' es una unidad muy grande y pensamos que son 100 kg. Para no equivocarte, recuerda que 1 tonelada son 1000 kg, como 1000 bolsas de arroz de 1 kg."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuántos kilogramos hay en $2\\text{ t}$?",
      "options": [
        "$200\\text{ kg}$",
        "$2000\\text{ kg}$",
        "$20\\text{ kg}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! $2 \\times 1000 = 2000\\text{ kg}$. ¡Muy bien!",
      "retryFeedback": "Casi. Recuerda que 1 tonelada son 1000 kg. Multiplica $2 \\times 1000$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si un camión pesa $3\\text{ t}$ y otro pesa $2500\\text{ kg}$, ¿cuál pesa más?",
        "options": [
          "El de $3\\text{ t}$",
          "El de $2500\\text{ kg}$",
          "Pesan igual"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Exacto! $3\\text{ t} = 3000\\text{ kg}$, que es más que $2500\\text{ kg}$.",
        "retryFeedback": "Pista: convierte las toneladas a kg para comparar. $3 \\times 1000 = 3000\\text{ kg}$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas las toneladas.",
      "¡Eres un experto en pesos grandes!",
      "¡Sigue así, lo estás haciendo increíble!"
    ],
    "funErrorMessages": [
      "No te preocupes, repasemos: 1 tonelada = 1000 kg.",
      "¡Tú puedes! Vuelve a intentarlo con calma."
    ]
  },
  "tema-niv-fis-masa-volumen": {
    "topicId": "tema-niv-fis-masa-volumen",
    "realWorldHook": "Cuando compras una gaseosa de 2 litros en el mercado de tu barrio, estás comprando exactamente 2000 mililitros de líquido. En la cocina, cuando sigues una receta y dice 'agrega 250 mL de leche', estás usando esta misma equivalencia. Y en el hospital, una jeringa de 10 mL mide con precisión cuánto medicamento dar a un bebé.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en la botella de refresco dice 2 L pero en la receta de cocina dice 2000 mL? ¿No es lo mismo?",
      "profeExplain": "¡Exacto, Mateo! Es lo mismo, solo que con diferentes unidades. Mira el gráfico: una botella de 1 L tiene 1000 mL, así que una de 2 L tiene 2000 mL. Es como tener 2 billetes de Bs. 1000: tienes Bs. 2000 en total. Aquí, 1 L = 1000 mL, entonces 2 L = 2000 mL. Y además, 1 mL es igual a 1 cm³, así que 2000 mL = 2000 cm³. ¡Todo calza perfecto!",
      "mateoAha": "¡Ah! Entonces 2 litros son 2000 mililitros, ¡como dos billetes de mil!"
    },
    "visualDiagramUrl": "svg://physics-fluid?mode=density&a=2+L&b=2000+mL&c=1+L+%3D+1000+mL",
    "visualDiagramCaption": "Volumen cotidiano: 1 Litro equivale a 1000 mL (o 1000 cm³), así que 2 L = 2000 mL.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Entiende qué es el volumen",
        "title": "El volumen mide el espacio que ocupa un líquido",
        "detail": "El volumen es la cantidad de espacio que ocupa algo, como el agua en una botella.\nSe mide en litros (L) o mililitros (mL).\n**1 litro es como una botella grande de refresco**, y 1 mililitro es una gotita muy pequeña."
      },
      {
        "badge": "2️⃣ La equivalencia clave",
        "title": "$1\\text{ L} = 1000\\text{ mL}$",
        "detail": "Un litro equivale a mil mililitros.\nEsto es como decir que **1 billete de Bs. 1000** equivale a **1000 monedas de Bs. 1**.\nAsí que si tienes 1 L, tienes 1000 mL."
      },
      {
        "badge": "3️⃣ Relación con centímetros cúbicos",
        "title": "$1\\text{ mL} = 1\\text{ cm}^3$",
        "detail": "Un mililitro es exactamente el volumen de un cubito de 1 cm por lado.\nEntonces, **1000 mL = 1000 cm³**.\nPor eso, $1\\text{ L} = 1000\\text{ mL} = 1000\\text{ cm}^3$."
      },
      {
        "badge": "4️⃣ Convierte litros a mililitros",
        "title": "Multiplica por 1000",
        "detail": "Para pasar de litros a mililitros, multiplicas la cantidad de litros por 1000.\nEjemplo: $2\\text{ L} \\times 1000 = 2000\\text{ mL}$.\n**Siempre multiplica por 1000**, no por 100."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Convertir 3 litros a mililitros",
        "problemLatex": "Una jarra contiene $3\\text{ L}$ de agua. ¿Cuántos mililitros son?",
        "stepsLatex": [
          "Sabemos que $1\\text{ L} = 1000\\text{ mL}$.",
          "Multiplicamos: $3\\text{ L} \\times 1000 = 3000\\text{ mL}$.",
          "Entonces, $3\\text{ L} = 3000\\text{ mL}$."
        ],
        "finalAnswerLatex": "$3000\\text{ mL}$"
      },
      {
        "level": "EXAMEN",
        "title": "Volumen de una botella de 2 L en cm³",
        "problemLatex": "Una botella de refresco tiene $2\\text{ L}$ de capacidad. ¿Cuál es su volumen en centímetros cúbicos?",
        "stepsLatex": [
          "Primero convertimos litros a mililitros: $2\\text{ L} \\times 1000 = 2000\\text{ mL}$.",
          "Luego, recordamos que $1\\text{ mL} = 1\\text{ cm}^3$.",
          "Por lo tanto, $2000\\text{ mL} = 2000\\text{ cm}^3$."
        ],
        "finalAnswerLatex": "$2000\\text{ cm}^3$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: multiplicar por 100",
      "wrongLatex": "$2\\text{ L} \\times 100 = 200\\text{ mL}$ (incorrecto)",
      "rightTitle": "Forma correcta: multiplicar por 1000",
      "rightLatex": "$2\\text{ L} \\times 1000 = 2000\\text{ mL}$ (correcto)",
      "whyItHappens": "A veces confundimos el factor de conversión porque pensamos en centenas (100) en lugar de miles (1000). Recuerda: **1 litro tiene 1000 mililitros**, así que siempre multiplica por 1000."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuántos mililitros hay en $1\\text{ L}$?",
      "options": [
        "100 mL",
        "1000 mL",
        "10 mL"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! 1 litro equivale a 1000 mililitros.",
      "retryFeedback": "Casi. Recuerda que 1 L = 1000 mL, no 100 ni 10."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si una botella tiene $2\\text{ L}$, ¿cuántos centímetros cúbicos son?",
        "options": [
          "200 cm³",
          "2000 cm³",
          "20 cm³"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! 2 L = 2000 mL = 2000 cm³.",
        "retryFeedback": "Pista: primero convierte a mL y luego a cm³. 1 mL = 1 cm³."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas las conversiones de volumen.",
      "¡Genial! Ahora puedes medir líquidos como un experto.",
      "¡Fantástico! Sigue así, vas muy bien."
    ],
    "funErrorMessages": [
      "No te preocupes, repasa la equivalencia: 1 L = 1000 mL.",
      "Tranquilo, vuelve a intentarlo. ¡Tú puedes!"
    ]
  },
  "tema-niv-fis-volumen-m3": {
    "topicId": "tema-niv-fis-volumen-m3",
    "realWorldHook": "Cuando en tu casa llenan el tanque de agua en el techo, o cuando van a la piscina municipal, o cuando compran una cisterna para la escuela, están midiendo volúmenes grandes. En Bolivia usamos metros cúbicos (m³) y litros (L) para saber cuánta agua cabe. ¡Y ojo: 1 m³ no es 1 litro, sino 1000 litros!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué dicen que el tanque de la casa es de 3 metros cúbicos? ¿No sería más fácil decir que es de 3 litros?",
      "profeExplain": "¡Buena pregunta, Mateo! Imagina una caja gigante de 1 metro de ancho, 1 metro de largo y 1 metro de alto. Esa caja es un metro cúbico (1 m³). Si la llenas con botellas de 1 litro, ¿cuántas caben? ¡Exactamente 1000 botellas! Por eso, 1 m³ = 1000 L. Entonces, un tanque de 3 m³ guarda 3 × 1000 = 3000 L. ¡Como 3000 botellas de refresco de 1 litro!",
      "mateoAha": "¡Ahhh! Entonces 3 m³ son 3000 litros, ¡no 3 litros! ¡Qué barbaridad!"
    },
    "visualDiagramUrl": "svg://physics-fluid?mode=density&a=3+m%C2%B3&b=3000+L&c=1+m%C2%B3+%3D+1000+L",
    "visualDiagramCaption": "Volumen grande: 1 metro cúbico (m³) guarda 1000 Litros, así que 3 m³ = 3000 L.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Entender el metro cúbico",
        "title": "El metro cúbico ($m^3$) es una caja de $1\\,m \\times 1\\,m \\times 1\\,m$",
        "detail": "Imagina una caja gigante con **1 metro de ancho**, **1 metro de largo** y **1 metro de alto**.\nEsa caja ocupa un espacio llamado **metro cúbico** ($1\\,m^3$).\nEs como un cubo grande que podrías poner en el techo de tu casa."
      },
      {
        "badge": "2️⃣ Paso clave: ¿Cuántos litros caben en 1 m³?",
        "title": "En $1\\,m^3$ caben exactamente $1000$ litros",
        "detail": "Si llenas esa caja con botellas de **1 litro**, necesitas **1000 botellas** para llenarla.\nPor eso: $$1\\,m^3 = 1000\\,L$$.\n**Regla de oro:** de metros cúbicos a litros, multiplicas por $1000$."
      },
      {
        "badge": "3️⃣ Paso clave: Convertir de m³ a litros",
        "title": "Para pasar de $m^3$ a $L$, multiplica por $1000$",
        "detail": "Si tienes un volumen en metros cúbicos, solo multiplica por $1000$.\nPor ejemplo, si el tanque es de $3\\,m^3$:\n$$3 \\times 1000 = 3000\\,L$$.\nAsí de fácil."
      },
      {
        "badge": "4️⃣ Paso clave: Aplicar a tanques y piscinas",
        "title": "Ejemplo: tanque de $3\\,m^3$ guarda $3000\\,L$",
        "detail": "Un tanque de agua de $3\\,m^3$ puede almacenar **3000 litros**.\nEso es como **3000 botellas de 1 litro**.\nSi una familia usa 200 litros por día, ese tanque dura **15 días**."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Convertir volumen de tanque",
        "problemLatex": "Un tanque de agua tiene un volumen de $5\\,m^3$. ¿Cuántos litros de agua puede guardar?",
        "stepsLatex": [
          "Paso 1: Recordar la regla de oro: $1\\,m^3 = 1000\\,L$.",
          "Paso 2: Multiplicar el volumen en $m^3$ por $1000$: $$5 \\times 1000 = 5000$$.",
          "Paso 3: Escribir la respuesta con unidades: $5000\\,L$."
        ],
        "finalAnswerLatex": "$5000\\,L$"
      },
      {
        "level": "EXAMEN",
        "title": "Piscina y cisterna",
        "problemLatex": "Una piscina tiene forma de caja rectangular con $4\\,m$ de largo, $3\\,m$ de ancho y $2\\,m$ de profundidad. ¿Cuántos litros de agua caben en la piscina?",
        "stepsLatex": [
          "Paso 1: Calcular el volumen en metros cúbicos: $$V = \\text{largo} \\times \\text{ancho} \\times \\text{profundidad}$$",
          "Paso 2: Sustituir los valores: $$V = 4\\,m \\times 3\\,m \\times 2\\,m = 24\\,m^3$$",
          "Paso 3: Convertir a litros multiplicando por $1000$: $$24 \\times 1000 = 24000\\,L$$"
        ],
        "finalAnswerLatex": "$24000\\,L$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: creer que $1\\,m^3 = 1\\,L$",
      "wrongLatex": "Si un tanque es de $3\\,m^3$, pensar que guarda $3\\,L$.",
      "rightTitle": "Forma correcta: $1\\,m^3 = 1000\\,L$",
      "rightLatex": "Un tanque de $3\\,m^3$ guarda $3 \\times 1000 = 3000\\,L$.",
      "whyItHappens": "A veces confundimos el metro cúbico con el litro porque ambos miden volumen, pero el metro cúbico es mucho más grande. Para no equivocarte, recuerda siempre: **1 m³ = 1000 L**."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuántos litros hay en $2\\,m^3$?",
      "options": [
        "$2\\,L$",
        "$200\\,L$",
        "$2000\\,L$"
      ],
      "correctIndex": 2,
      "successFeedback": "¡Correcto! $2\\,m^3 \\times 1000 = 2000\\,L$. ¡Muy bien!",
      "retryFeedback": "Casi. Recuerda que cada metro cúbico tiene 1000 litros. Multiplica $2 \\times 1000$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si una cisterna guarda $5000\\,L$, ¿cuántos metros cúbicos son?",
        "options": [
          "$5\\,m^3$",
          "$50\\,m^3$",
          "$500\\,m^3$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Exacto! Para pasar de litros a $m^3$ divides entre 1000: $5000 \\div 1000 = 5\\,m^3$.",
        "retryFeedback": "Para convertir litros a metros cúbicos, divide entre 1000. ¿Cuánto es $5000 \\div 1000$?"
      }
    ],
    "funSuccessMessages": [
      "¡Eres un experto en volúmenes grandes!",
      "¡Así se hace! Ya puedes calcular tanques y piscinas.",
      "¡Genial! Ahora sabes que 1 m³ = 1000 L."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la regla de oro: 1 m³ = 1000 L.",
      "Tranquilo, vuelve a intentarlo. ¡Tú puedes!"
    ]
  },
  "tema-niv-fis-masa-vs-peso": {
    "topicId": "tema-niv-fis-masa-vs-peso",
    "realWorldHook": "Cuando viajas en un avión o subes a una montaña, sientes que tu cuerpo pesa menos aunque sigues siendo el mismo. En Bolivia, si compras 1 kg de arroz en el mercado, ese kilogramo es masa, no peso. Y si algún día viajas a la Luna, tu masa de 40 kg seguirá siendo 40 kg, pero tu peso será mucho menor.",
    "comic": {
      "mateoAsk": "Profe, si voy a la Luna, ¿mi peso cambia? ¿O sigo pesando lo mismo?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: en la Tierra tu masa es de 40 kg y la gravedad es g = 10 m/s², así que tu peso es W = 400 N. En la Luna tu masa sigue siendo 40 kg, pero la gravedad es menor, así que tu peso sería aproximadamente 66.7 N. La masa no cambia, el peso sí.",
      "mateoAha": "¡Ah! Entonces mi masa es como mi cuerpo, y el peso es cuánto me jala la gravedad. En la Luna la gravedad jala menos."
    },
    "visualDiagramUrl": "svg://physics-free-body?m=40+kg&w=W+%3D+400+N&up=Tierra+g%3D10&mu=Luna%3A+m%3D40kg",
    "visualDiagramCaption": "Tu masa (40 kg) no cambia en la Luna, pero en la Tierra (g = 10) tu peso es W = 400 N.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Masa: cuánta materia tienes",
        "title": "La masa se mide en kilogramos (kg) y no cambia",
        "detail": "La masa es la cantidad de materia de tu cuerpo. Se mide en **kilogramos (kg)**.\nSi tienes 40 kg en la Tierra, en la Luna también tienes **40 kg**.\nEs como contar cuántos huesos y músculos tienes: siempre son los mismos."
      },
      {
        "badge": "2️⃣ Peso: la fuerza de la gravedad",
        "title": "El peso se mide en Newtons (N) y depende de la gravedad",
        "detail": "El peso es la fuerza con que un planeta te jala hacia abajo. Se mide en **Newtons (N)**.\nLa fórmula es: $$W = m \\cdot g$$\nDonde $m$ es tu masa en kg y $g$ es la gravedad del lugar en m/s²."
      },
      {
        "badge": "3️⃣ Gravedad en la Tierra",
        "title": "En la Tierra, $g \\approx 10\\, \\text{m/s}^2$",
        "detail": "En la Tierra, la gravedad es aproximadamente **10 m/s²**.\nEntonces, si tu masa es 40 kg, tu peso es:\n$$W = 40 \\times 10 = 400\\, \\text{N}$$\nEso significa que la Tierra te jala con una fuerza de 400 Newtons."
      },
      {
        "badge": "4️⃣ Gravedad en la Luna",
        "title": "En la Luna, $g \\approx 1.67\\, \\text{m/s}^2$",
        "detail": "En la Luna, la gravedad es mucho menor: aproximadamente **1.67 m/s²**.\nSi tu masa sigue siendo 40 kg, tu peso en la Luna es:\n$$W = 40 \\times 1.67 \\approx 66.7\\, \\text{N}$$\n¡La Luna te jala casi 6 veces menos que la Tierra!"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Calcula tu peso en la Tierra",
        "problemLatex": "Un estudiante tiene una masa de $50\\, \\text{kg}$. ¿Cuál es su peso en la Tierra? (Usa $g = 10\\, \\text{m/s}^2$).",
        "stepsLatex": [
          "Identificamos la masa: $m = 50\\, \\text{kg}$.",
          "Usamos la fórmula del peso: $W = m \\cdot g$.",
          "Sustituimos: $W = 50 \\times 10 = 500\\, \\text{N}$."
        ],
        "finalAnswerLatex": "El peso del estudiante en la Tierra es $500\\, \\text{N}$."
      },
      {
        "level": "EXAMEN",
        "title": "Peso en la Luna y comparación",
        "problemLatex": "Si el mismo estudiante de $50\\, \\text{kg}$ viaja a la Luna, donde $g = 1.67\\, \\text{m/s}^2$, ¿cuál es su peso en la Luna? ¿Cuántas veces es menor que en la Tierra?",
        "stepsLatex": [
          "La masa no cambia: $m = 50\\, \\text{kg}$.",
          "Calculamos el peso en la Luna: $W_{\\text{Luna}} = 50 \\times 1.67 = 83.5\\, \\text{N}$.",
          "Comparamos con el peso en la Tierra: $W_{\\text{Tierra}} = 50 \\times 10 = 500\\, \\text{N}$.",
          "Dividimos: $500 / 83.5 \\approx 6$. El peso en la Luna es aproximadamente 6 veces menor."
        ],
        "finalAnswerLatex": "En la Luna, su peso es $83.5\\, \\text{N}$, que es aproximadamente 6 veces menor que en la Tierra."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: decir 'peso 40 kg'",
      "wrongLatex": "Decir: \"Mi peso es 40 kg\" (incorrecto, porque 40 kg es masa).",
      "rightTitle": "Forma correcta: distinguir masa y peso",
      "rightLatex": "Decir: \"Mi masa es 40 kg y mi peso en la Tierra es 400 N\".",
      "whyItHappens": "En la vida diaria usamos 'peso' para referirnos a la masa, pero en Física son magnitudes diferentes. La masa se mide en kg y el peso en Newtons. Para evitar el error, pregúntate: ¿estoy hablando de la cantidad de materia (kg) o de la fuerza de gravedad (N)?"
    },
    "miniCheck": {
      "prompt": "⚡ Si tu masa es de 60 kg, ¿cuál es tu peso en la Tierra? (g = 10 m/s²)",
      "options": [
        "60 N",
        "600 N",
        "6 N"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! Usaste W = m·g = 60 × 10 = 600 N. La masa en kg se multiplica por la gravedad para obtener el peso en Newtons.",
      "retryFeedback": "Casi. Recuerda que el peso se calcula multiplicando la masa por la gravedad: W = m · g. Intenta de nuevo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si viajas a la Luna, ¿qué cambia: tu masa o tu peso?",
        "options": [
          "Solo la masa",
          "Solo el peso",
          "Ninguno"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! La masa es la cantidad de materia y no cambia. El peso depende de la gravedad del lugar, por eso en la Luna es menor.",
        "retryFeedback": "Piensa: la masa son los huesos y músculos, que son los mismos. El peso es la fuerza con que te jala el planeta, y la Luna jala menos. ¿Cuál cambia?"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la diferencia entre masa y peso.",
      "¡Excelente trabajo! Ahora puedes calcular tu peso en cualquier planeta.",
      "¡Muy bien! Sigue así, la física es divertida."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundir masa y peso. ¡Sigue intentando!",
      "Recuerda: masa en kg, peso en N. ¡Tú puedes!"
    ]
  },
  "tema-niv-fis-notacion-cientifica": {
    "topicId": "tema-niv-fis-notacion-cientifica",
    "realWorldHook": "Cuando miramos la distancia de la Tierra al Sol (150 000 000 km) o el dinero que gasta el gobierno en un proyecto (1 000 000 000 Bs), escribir tantos ceros es cansador y fácil de confundir. Con la notación científica, esos números gigantes se vuelven cortos y claros, como decir \"3 × 10⁵\" en lugar de \"300 000\".",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en el libro escriben $3 \\times 10^5$ en vez de $300\\,000$? ¡Me confunde tanto!",
      "profeExplain": "Mira, Mateo, es como contar los ceros que acompañan al número. En $300\\,000$ tenemos el 3 y después 5 ceros. Entonces decimos que el 3 se multiplica por 10 cinco veces: $3 \\times 10^5$. El exponente positivo, el 5, solo cuenta cuántos lugares saltó la coma para quedar después del 3. ¡Así de fácil!",
      "mateoAha": "¡Ah! Entonces $3 \\times 10^5$ es como decir \"3 con 5 ceros\"."
    },
    "visualDiagramUrl": "svg://number-line?start=0&jump=3&label=3+%C3%97+10%E2%81%B5+%3D+300+000",
    "visualDiagramCaption": "Notación científica positiva: 300 000 tiene 5 ceros después del 3, así que se escribe 3 × 10⁵.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: identificar el número grande",
        "title": "Todo número grande se puede escribir como $a \\times 10^n$",
        "detail": "Primero miramos el número y nos aseguramos de que sea **mayor o igual a 10**.\nPor ejemplo: $300\\,000$ es grande, así que usaremos potencia positiva.\nLa regla de oro: $a \\times 10^{+n}$, donde $1 \\le a < 10$ y $n$ es un número entero positivo."
      },
      {
        "badge": "2️⃣ Paso clave: colocar la coma después del primer dígito",
        "title": "El número $a$ debe estar entre 1 y 9.999...",
        "detail": "En $300\\,000$, el primer dígito es 3.\nColocamos la coma después del 3: $3,00000$ (pero sin coma, solo pensamos en $3$).\nAsí, $a = 3$, que cumple $1 \\le 3 < 10$."
      },
      {
        "badge": "3️⃣ Paso clave: contar cuántos lugares saltó la coma",
        "title": "El exponente $n$ es el número de ceros o saltos",
        "detail": "Desde $300\\,000$ hasta $3$, la coma se mueve **5 lugares** hacia la izquierda.\nCada salto cuenta como un factor de 10.\nEntonces el exponente es $n = 5$."
      },
      {
        "badge": "4️⃣ Paso clave: escribir la potencia positiva",
        "title": "Juntamos todo: $a \\times 10^n$",
        "detail": "Reemplazamos $a = 3$ y $n = 5$.\nQueda: $3 \\times 10^5$.\nVerificamos: $3 \\times 10^5 = 3 \\times 100\\,000 = 300\\,000$. ¡Correcto!"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Convertir 4500 a notación científica",
        "problemLatex": "Escribe $4500$ en notación científica.",
        "stepsLatex": [
          "El número es mayor que 10, así que el exponente será positivo.",
          "Colocamos la coma después del primer dígito: $4,500$.",
          "Contamos los saltos de la coma: de $4500$ a $4,5$ hay 3 lugares (el 5, el 0 y el 0).",
          "Entonces $a = 4,5$ y $n = 3$.",
          "Resultado: $4,5 \\times 10^3$."
        ],
        "finalAnswerLatex": "$4500 = 4,5 \\times 10^3$"
      },
      {
        "level": "EXAMEN",
        "title": "Convertir 72 000 000 a notación científica",
        "problemLatex": "La distancia de la Tierra al Sol es aproximadamente $150\\,000\\,000$ km. Escríbela en notación científica.",
        "stepsLatex": [
          "El número es $150\\,000\\,000$, mayor que 10, exponente positivo.",
          "Colocamos la coma después del primer dígito: $1,50000000$.",
          "Contamos los saltos: desde $150\\,000\\,000$ hasta $1,5$ hay 8 lugares (después del 1: 5,0,0,0,0,0,0,0).",
          "Entonces $a = 1,5$ y $n = 8$.",
          "Resultado: $1,5 \\times 10^8$ km."
        ],
        "finalAnswerLatex": "$150\\,000\\,000\\text{ km} = 1,5 \\times 10^8\\text{ km}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: dejar un número ≥ 10 delante",
      "wrongLatex": "$300\\,000 = 30 \\times 10^4$ (incorrecto porque $30 \\ge 10$)",
      "rightTitle": "Forma correcta: $a$ debe ser menor que 10",
      "rightLatex": "$300\\,000 = 3 \\times 10^5$",
      "whyItHappens": "A veces contamos los ceros y ponemos el número tal cual, pero olvidamos que el coeficiente debe estar entre 1 y 9.999... Para evitar el error, siempre movemos la coma después del primer dígito y contamos los saltos."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estas expresiones está en notación científica correcta para $8000$?",
      "options": [
        "$8 \\times 10^3$",
        "$80 \\times 10^2$",
        "$0,8 \\times 10^4$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! $8 \\times 10^3$ cumple que $8$ está entre 1 y 10, y el exponente positivo indica número grande.",
      "retryFeedback": "Recuerda: el número que multiplica a la potencia debe ser mayor o igual a 1 y menor que 10. Revisa las opciones."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el exponente correcto para escribir $50\\,000$ como $5 \\times 10^n$?",
        "options": [
          "$n = 3$",
          "$n = 4$",
          "$n = 5$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $50\\,000 = 5 \\times 10^4$ porque la coma salta 4 lugares.",
        "retryFeedback": "Cuenta los ceros después del 5: hay 4 ceros, así que el exponente es 4."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas los números gigantes con potencias positivas.",
      "¡Eso es! La notación científica te hace la vida más fácil.",
      "¡Perfecto! Ahora puedes escribir millones sin cansarte."
    ],
    "funErrorMessages": [
      "Tranquilo, revisa si el número delante de la potencia está entre 1 y 10.",
      "Casi. Recuerda que el exponente positivo cuenta los saltos de la coma hacia la izquierda."
    ]
  },
  "tema-niv-fis-notacion-negativa": {
    "topicId": "tema-niv-fis-notacion-negativa",
    "realWorldHook": "¿Sabías que el grosor de un cabello es de unos $0.00007$ metros? ¡Y una bacteria mide $0.000002$ metros! En Bolivia, cuando compramos un grano de arroz o vemos una gota de agua, estamos frente a números diminutos que se escriben con notación científica negativa.",
    "comic": {
      "mateoAsk": "Profe, ¿cómo escribo $0.004$ en notación científica? Me confundo con los ceros y el signo menos.",
      "profeExplain": "Mira, Mateo. Como en el gráfico: en $0.004$ la coma salta 3 lugares a la derecha hasta llegar al $4$. Eso nos da $4 \\times 10^{-3}$. El exponente negativo nos dice que el número es menor que 1, como una bacteria diminuta.",
      "mateoAha": "¡Ah! Entonces $0.004 = 4 \\times 10^{-3}$ porque la coma se movió 3 veces a la derecha y el exponente es negativo."
    },
    "visualDiagramUrl": "svg://number-line?start=0&jump=4&label=4+%C3%97+10%E2%81%BB%C2%B3+%3D+0.004",
    "visualDiagramCaption": "Notación científica negativa: en 0.004 la coma salta 3 lugares a la derecha → 4 × 10⁻³.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: identificar número pequeño",
        "title": "Números menores que 1: $0.004$",
        "detail": "Cuando un número empieza con cero coma algo, es **muy pequeño**.\nPor ejemplo: $0.004$ es menor que 1.\nEstos números se escriben con **exponente negativo** en notación científica."
      },
      {
        "badge": "2️⃣ Paso clave: mover la coma",
        "title": "Saltar la coma a la derecha hasta el primer dígito distinto de cero",
        "detail": "En $0.004$, movemos la coma **3 lugares a la derecha** para que quede después del $4$.\nAsí obtenemos el número $4$.\nCada salto de la coma cambia el exponente."
      },
      {
        "badge": "3️⃣ Paso clave: exponente negativo",
        "title": "El exponente es $-3$ porque movimos la coma 3 veces",
        "detail": "Como movimos la coma **3 lugares a la derecha**, el exponente es **$-3$**.\nLa regla de oro: $a \\times 10^{-n}$ para números menores que 1.\nEntonces: $0.004 = 4 \\times 10^{-3}$."
      },
      {
        "badge": "4️⃣ Paso clave: verificar",
        "title": "Comprobación: $4 \\times 10^{-3} = 0.004$",
        "detail": "Si multiplicamos $4$ por $10^{-3}$, movemos la coma 3 lugares a la izquierda.\n$4 \\times 10^{-3} = 0.004$.\n¡Correcto! El exponente negativo indica que el número es pequeño."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Escribir $0.007$ en notación científica",
        "problemLatex": "Expresa $0.007$ en notación científica.",
        "stepsLatex": [
          "El número es menor que 1, así que el exponente será negativo.",
          "Movemos la coma 3 lugares a la derecha: $0.007 \\rightarrow 7$.",
          "El exponente es $-3$ porque movimos la coma 3 veces.",
          "Entonces: $0.007 = 7 \\times 10^{-3}$."
        ],
        "finalAnswerLatex": "$7 \\times 10^{-3}$"
      },
      {
        "level": "EXAMEN",
        "title": "Convertir $0.00056$ a notación científica",
        "problemLatex": "Escribe $0.00056$ en notación científica.",
        "stepsLatex": [
          "El número es menor que 1, exponente negativo.",
          "Movemos la coma hasta después del primer dígito distinto de cero: $0.00056 \\rightarrow 5.6$.",
          "Contamos los saltos: 4 lugares a la derecha (de 0.00056 a 5.6).",
          "El exponente es $-4$.",
          "Entonces: $0.00056 = 5.6 \\times 10^{-4}$."
        ],
        "finalAnswerLatex": "$5.6 \\times 10^{-4}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: olvidar el signo negativo",
      "wrongLatex": "$0.004 = 4 \\times 10^{3}$ (incorrecto)",
      "rightTitle": "Forma correcta: exponente negativo",
      "rightLatex": "$0.004 = 4 \\times 10^{-3}$",
      "whyItHappens": "A veces olvidamos que al mover la coma a la derecha para números menores que 1, el exponente debe ser negativo. Recuerda: si el número es menor que 1, el exponente es negativo."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la notación científica correcta de $0.002$?",
      "options": [
        "$2 \\times 10^{3}$",
        "$2 \\times 10^{-3}$",
        "$2 \\times 10^{-2}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! $0.002$ es menor que 1, movemos la coma 3 lugares a la derecha y el exponente es $-3$.",
      "retryFeedback": "Casi. Recuerda: para números menores que 1, el exponente es negativo. Cuenta los saltos de la coma."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es la notación científica de $0.00045$?",
        "options": [
          "$4.5 \\times 10^{-4}$",
          "$4.5 \\times 10^{-3}$",
          "$45 \\times 10^{-5}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Movimos la coma 4 lugares a la derecha y el exponente es $-4$.",
        "retryFeedback": "Revisa: la coma se mueve hasta después del primer dígito distinto de cero, y contamos los saltos."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas los números diminutos.",
      "¡Eres un experto en notación científica negativa!",
      "¡Sigue así, lo estás haciendo increíble!"
    ],
    "funErrorMessages": [
      "No te preocupes, los errores nos ayudan a aprender. ¡Inténtalo de nuevo!",
      "Casi lo tienes. Revisa el signo del exponente y cuenta bien los saltos."
    ]
  },
  "tema-niv-fis-notacion-despeje": {
    "topicId": "tema-niv-fis-notacion-despeje",
    "realWorldHook": "Cuando viajas en trufi o en flota, la velocidad es distancia entre tiempo. Si sabes la distancia y la velocidad, puedes calcular cuánto tiempo tardarás. También al comprar en el mercado: si sabes el precio total y cuántos kilos compraste, puedes despejar el precio por kilo.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué si $v = d/t$, para despejar $t$ algunos dicen $t = v/d$ y otros $t = d/v$? ¡Me confundo!",
      "profeExplain": "Mira la balanza de la imagen: a la izquierda está $v \\cdot t$ y a la derecha $d$. Para dejar sola a $t$, quitamos la $v$ que la multiplica. Como $v$ multiplica, pasa dividiendo al otro lado: $t = \\frac{d}{v}$. ¡Exacto!",
      "mateoAha": "¡Ah! Entonces lo que multiplica pasa dividiendo, y lo que divide pasa multiplicando. ¡Es como cruzar el puente con la operación contraria!"
    },
    "visualDiagramUrl": "svg://equation-balance?left=v+%C2%B7+t&right=d&hint=Despeja+t+%3D+d+%2F+v",
    "visualDiagramCaption": "Balanza de despeje: lo que multiplica a un lado (v) pasa dividiendo al otro (t = d / v).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Observa la fórmula",
        "title": "Identifica qué operación une a la variable que quieres despejar",
        "detail": "En $v = \\frac{d}{t}$, la letra $t$ está **dividiendo** a $d$.\nPara dejarla sola, primero multiplicamos ambos lados por $t$:\n$$v \\cdot t = d$$"
      },
      {
        "badge": "2️⃣ Paso clave: Aísla la variable",
        "title": "Pasa lo que multiplica o divide con la operación contraria",
        "detail": "Ahora $t$ está multiplicada por $v$.\nPara dejarla sola, pasamos $v$ dividiendo al otro lado:\n$$t = \\frac{d}{v}$$"
      },
      {
        "badge": "3️⃣ Paso clave: Verifica",
        "title": "Comprueba que la fórmula tiene sentido",
        "detail": "Si $d$ está en metros y $v$ en metros por segundo, entonces $t$ queda en segundos.\n**¡Las unidades te ayudan a saber si despejaste bien!**"
      },
      {
        "badge": "4️⃣ Paso clave: Regla de oro",
        "title": "Lo que multiplica pasa dividiendo; lo que divide pasa multiplicando",
        "detail": "Esta regla funciona para cualquier fórmula.\nSolo recuerda: **la operación contraria** es la clave.\nPor ejemplo, si algo suma, pasa restando; si resta, pasa sumando."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Despejar una variable en una fórmula sencilla",
        "problemLatex": "De la fórmula $F = m \\cdot a$, despeja la masa $m$.",
        "stepsLatex": [
          "La masa $m$ está multiplicada por $a$.",
          "Para dejarla sola, pasamos $a$ dividiendo al otro lado:",
          "$$m = \\frac{F}{a}$$"
        ],
        "finalAnswerLatex": "$m = \\frac{F}{a}$"
      },
      {
        "level": "EXAMEN",
        "title": "Despeje con trampa típica",
        "problemLatex": "De $v = \\frac{d}{t}$, despeja $t$. Luego, si $d = 100\\, \\text{m}$ y $v = 20\\, \\text{m/s}$, calcula $t$.",
        "stepsLatex": [
          "Primero despejamos $t$: multiplicamos ambos lados por $t$:",
          "$$v \\cdot t = d$$",
          "Luego pasamos $v$ dividiendo:",
          "$$t = \\frac{d}{v}$$",
          "Ahora sustituimos los valores: $d = 100\\, \\text{m}$, $v = 20\\, \\text{m/s}$:",
          "$$t = \\frac{100\\, \\text{m}}{20\\, \\text{m/s}} = 5\\, \\text{s}$$"
        ],
        "finalAnswerLatex": "$t = 5\\, \\text{s}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: pasar dividiendo al revés",
      "wrongLatex": "De $v = \\frac{d}{t}$, escribir $t = \\frac{v}{d}$ (incorrecto).",
      "rightTitle": "Forma correcta: multiplicar primero y luego dividir",
      "rightLatex": "De $v = \\frac{d}{t}$, obtener $v \\cdot t = d$ y luego $t = \\frac{d}{v}$.",
      "whyItHappens": "A veces confundimos qué variable está dividiendo y cuál multiplicando. Para evitarlo, imagina la balanza: lo que está abajo (denominador) sube multiplicando, y lo que está multiplicando baja dividiendo."
    },
    "miniCheck": {
      "prompt": "⚡ Si $a = \\frac{b}{c}$, ¿cuál es la forma correcta de despejar $c$?",
      "options": [
        "$c = \\frac{a}{b}$",
        "$c = \\frac{b}{a}$",
        "$c = a \\cdot b$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Muy bien! $c$ está dividiendo, así que pasa multiplicando: $a \\cdot c = b$, y luego $a$ pasa dividiendo: $c = \\frac{b}{a}$.",
      "retryFeedback": "Casi. Recuerda: lo que está dividiendo abajo pasa multiplicando arriba. Luego despeja la otra variable."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ De $P = \\frac{W}{t}$, despeja $t$.",
        "options": [
          "$t = \\frac{P}{W}$",
          "$t = \\frac{W}{P}$",
          "$t = P \\cdot W$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! $t$ está dividiendo, pasa multiplicando: $P \\cdot t = W$, y luego $P$ divide: $t = \\frac{W}{P}$.",
        "retryFeedback": "Piensa: $t$ está en el denominador, así que primero multiplica."
      }
    ],
    "funSuccessMessages": [
      "¡Despejaste como un campeón!",
      "¡La balanza está en equilibrio!",
      "¡Eso es! Las letras ya no te asustan."
    ],
    "funErrorMessages": [
      "Tranquilo, revisa la operación contraria.",
      "Casi lo tienes, vuelve a mirar la balanza."
    ]
  },
  "tema-niv-fis-vec-1d": {
    "topicId": "tema-niv-fis-vec-1d",
    "realWorldHook": "Cuando juegas a jalar la cuerda en el colegio, tu equipo y el rival tiran en sentidos opuestos. Para saber quién gana, no basta con sumar los números: hay que restar las fuerzas. Lo mismo pasa cuando empujas una carretilla en el mercado de La Paz o cuando dos personas empujan una puerta desde lados contrarios.",
    "comic": {
      "mateoAsk": "Profe, si dos fuerzas tiran en sentidos opuestos, ¿por qué no se suman como 18 + 7 = 25 N?",
      "profeExplain": "Mira el gráfico: tenemos una fuerza de 18 N hacia la derecha y otra de 7 N hacia la izquierda. Como van en sentidos opuestos, se restan: 18 N - 7 N = 11 N. La fuerza resultante es 11 N hacia la derecha, porque la fuerza mayor gana. Es como en el juego de jalar la cuerda: tu equipo suma fuerzas y el equipo rival las resta.",
      "mateoAha": "¡Ah! Entonces la resultante es 11 N a la derecha, no 25 N. ¡Tiene sentido!"
    },
    "visualDiagramUrl": "svg://physics-forces-1d?f1=18+N&f2=7+N&res=11+N+der",
    "visualDiagramCaption": "Fuerzas opuestas de 18 N (derecha) y 7 N (izquierda): se restan y ganan 11 N a la derecha.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Escalar vs. Vector",
        "title": "Magnitudes escalares y vectoriales",
        "detail": "Una **magnitud escalar** solo necesita un número y una unidad. Ejemplo: la masa de un kilo de arroz es $1\\,\\text{kg}$.\nUna **magnitud vectorial** necesita número, unidad, dirección y sentido. Ejemplo: una fuerza de $18\\,\\text{N}$ hacia la derecha."
      },
      {
        "badge": "2️⃣ Suma en 1D",
        "title": "Fuerzas en la misma línea",
        "detail": "Si dos fuerzas van en el **mismo sentido**, se suman: $R = A + B$.\nSi van en **sentidos opuestos**, se restan: $R = |A - B|$.\nLa dirección de la resultante es la de la fuerza mayor."
      },
      {
        "badge": "3️⃣ Ejemplo del gráfico",
        "title": "Fuerzas opuestas: $18\\,\\text{N}$ derecha y $7\\,\\text{N}$ izquierda",
        "detail": "Tomamos derecha como positivo: $F_1 = +18\\,\\text{N}$.\nIzquierda como negativo: $F_2 = -7\\,\\text{N}$.\nSumamos algebraicamente: $R = 18 + (-7) = 11\\,\\text{N}$.\nEl signo positivo indica que la resultante es hacia la **derecha**."
      },
      {
        "badge": "4️⃣ Regla de oro",
        "title": "Mismo sentido suma, sentidos opuestos resta",
        "detail": "**Mismo sentido:** $R = A + B$.\n**Sentidos opuestos:** $R = |A - B|$.\nSiempre indica la dirección de la resultante: hacia donde apunta la fuerza mayor."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Dos fuerzas en el mismo sentido",
        "problemLatex": "Un niño empuja una caja con $5\\,\\text{N}$ hacia la derecha y otro niño empuja con $3\\,\\text{N}$ también hacia la derecha. ¿Cuál es la fuerza resultante?",
        "stepsLatex": [
          "Ambas fuerzas van hacia la derecha, mismo sentido.",
          "Aplicamos la regla: $R = A + B$.",
          "Reemplazamos: $R = 5\\,\\text{N} + 3\\,\\text{N} = 8\\,\\text{N}$.",
          "La dirección es hacia la derecha."
        ],
        "finalAnswerLatex": "$R = 8\\,\\text{N}$ hacia la derecha."
      },
      {
        "level": "EXAMEN",
        "title": "Fuerzas opuestas con resultado negativo",
        "problemLatex": "Sobre un bloque actúan dos fuerzas: $4\\,\\text{N}$ hacia la derecha y $9\\,\\text{N}$ hacia la izquierda. Calcula la fuerza resultante e indica su dirección.",
        "stepsLatex": [
          "Elegimos derecha como positivo: $F_1 = +4\\,\\text{N}$, $F_2 = -9\\,\\text{N}$.",
          "Sumamos algebraicamente: $R = 4 + (-9) = -5\\,\\text{N}$.",
          "El signo negativo indica que la resultante apunta hacia la izquierda.",
          "El valor absoluto es $5\\,\\text{N}$."
        ],
        "finalAnswerLatex": "$R = 5\\,\\text{N}$ hacia la izquierda."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: sumar fuerzas opuestas",
      "wrongLatex": "$R = 18\\,\\text{N} + 7\\,\\text{N} = 25\\,\\text{N}$ (incorrecto)",
      "rightTitle": "Forma correcta: restar fuerzas opuestas",
      "rightLatex": "$R = 18\\,\\text{N} - 7\\,\\text{N} = 11\\,\\text{N}$ hacia la derecha",
      "whyItHappens": "A veces pensamos que todas las fuerzas se suman, pero cuando van en sentidos opuestos, se restan porque actúan en direcciones contrarias. Siempre fíjate en la dirección de cada fuerza."
    },
    "miniCheck": {
      "prompt": "⚡ Si dos fuerzas de $10\\,\\text{N}$ y $6\\,\\text{N}$ actúan en sentidos opuestos, ¿cuál es la resultante?",
      "options": [
        "$16\\,\\text{N}$",
        "$4\\,\\text{N}$",
        "$60\\,\\text{N}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! $10 - 6 = 4\\,\\text{N}$. La fuerza mayor es hacia donde apunta la resultante.",
      "retryFeedback": "Casi. Recuerda: sentidos opuestos se restan. Resta el menor del mayor."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Un niño tira de una cuerda con $12\\,\\text{N}$ hacia la izquierda y otro con $5\\,\\text{N}$ hacia la derecha. ¿Cuál es la resultante y su dirección?",
        "options": [
          "$17\\,\\text{N}$ hacia la izquierda",
          "$7\\,\\text{N}$ hacia la izquierda",
          "$7\\,\\text{N}$ hacia la derecha"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $12 - 5 = 7\\,\\text{N}$, y como $12\\,\\text{N}$ es mayor hacia la izquierda, la resultante es hacia la izquierda.",
        "retryFeedback": "Piensa: las fuerzas van en sentidos opuestos, así que se restan. La dirección es la de la fuerza mayor."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la suma de vectores en 1D.",
      "¡Excelente! Ahora puedes calcular fuerzas opuestas sin problema.",
      "¡Lo lograste! Sigue así, campeón."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la dirección de las fuerzas y vuelve a intentar.",
      "Tranquilo, concéntrate en si van en el mismo sentido o en sentidos opuestos."
    ]
  },
  "tema-niv-fis-vectores": {
    "topicId": "tema-niv-fis-vectores",
    "realWorldHook": "Cuando empujas una carretilla con una fuerza hacia adelante y otra hacia arriba, o cuando un barco navega con el viento y la corriente, las fuerzas perpendiculares se combinan como los lados de un triángulo rectángulo. En Bolivia, los ingenieros usan esto para calcular la fuerza resultante en puentes y grúas.",
    "comic": {
      "mateoAsk": "Profe, si empujo con 3 N hacia el este y 4 N hacia el norte, ¿la fuerza total es 7 N?",
      "profeExplain": "¡No, Mateo! Es como caminar 3 cuadras al este y luego 4 al norte: no llegas a 7 cuadras de distancia, sino a 5. Porque los vectores son perpendiculares (90°), usamos el Teorema de Pitágoras: $$R = \\sqrt{3^2 + 4^2} = \\sqrt{9+16} = \\sqrt{25} = 5\\text{ N}$$. La resultante mide 5 N, no 7 N.",
      "mateoAha": "¡Ah! Entonces la diagonal es más corta que la suma, como en el triángulo 3-4-5."
    },
    "visualDiagramUrl": "svg://vector-2d?fx=3&fy=4&label=R%3D5+N",
    "visualDiagramCaption": "Vectores perpendiculares de 3 N y 4 N: por Pitágoras la resultante mide R = 5 N.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Identifica vectores perpendiculares",
        "title": "Ángulo de 90° entre vectores",
        "detail": "Cuando dos vectores forman un ángulo recto (90°), se llaman perpendiculares.\nEn el gráfico, $F_x = 3\\text{ N}$ (este) y $F_y = 4\\text{ N}$ (norte) son perpendiculares.\n**La resultante es la diagonal del rectángulo** que forman."
      },
      {
        "badge": "2️⃣ Aplica el Teorema de Pitágoras",
        "title": "$R = \\sqrt{F_x^2 + F_y^2}$",
        "detail": "El módulo de la resultante se calcula con Pitágoras:\n$$R = \\sqrt{(3)^2 + (4)^2}$$\n$$R = \\sqrt{9 + 16} = \\sqrt{25}$$\n$$R = 5\\text{ N}$$"
      },
      {
        "badge": "3️⃣ Interpreta el resultado",
        "title": "Módulo y dirección",
        "detail": "La resultante mide **5 N**.\nSu dirección se puede calcular con $\\tan\\theta = \\frac{F_y}{F_x} = \\frac{4}{3}$, entonces $\\theta \\approx 53.13°$ respecto al este.\nPero para el módulo, solo necesitas Pitágoras."
      },
      {
        "badge": "4️⃣ Evita el error común",
        "title": "No sumes directamente",
        "detail": "Error típico: $3 + 4 = 7\\text{ N}$.\n**Incorrecto** porque los vectores no son colineales.\nSolo se suman directamente si apuntan en la misma dirección (ángulo 0°)."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Fuerzas perpendiculares simples",
        "problemLatex": "Dos fuerzas perpendiculares de $6\\text{ N}$ y $8\\text{ N}$ actúan sobre un objeto. ¿Cuál es el módulo de la resultante?",
        "stepsLatex": [
          "Identificamos: $F_x = 6\\text{ N}$, $F_y = 8\\text{ N}$, ángulo = 90°.",
          "Aplicamos Pitágoras: $R = \\sqrt{6^2 + 8^2}$",
          "$R = \\sqrt{36 + 64} = \\sqrt{100}$",
          "$R = 10\\text{ N}$"
        ],
        "finalAnswerLatex": "$R = 10\\text{ N}$"
      },
      {
        "level": "EXAMEN",
        "title": "Resultante con vectores perpendiculares y dirección",
        "problemLatex": "Un niño jala una caja con una fuerza de $5\\text{ N}$ hacia el este y otra de $12\\text{ N}$ hacia el norte. Calcula el módulo de la fuerza resultante y el ángulo que forma con el este.",
        "stepsLatex": [
          "Los vectores son perpendiculares: $F_x = 5\\text{ N}$, $F_y = 12\\text{ N}$.",
          "Módulo: $R = \\sqrt{5^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13\\text{ N}$.",
          "Ángulo: $\\tan\\theta = \\frac{F_y}{F_x} = \\frac{12}{5} = 2.4$.",
          "$\\theta = \\arctan(2.4) \\approx 67.38°$ respecto al este."
        ],
        "finalAnswerLatex": "$R = 13\\text{ N}$, $\\theta \\approx 67.38°$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: sumar directamente",
      "wrongLatex": "$R = 3 + 4 = 7\\text{ N}$",
      "rightTitle": "Forma correcta: usar Pitágoras",
      "rightLatex": "$R = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5\\text{ N}$",
      "whyItHappens": "Ocurre porque pensamos que las fuerzas se suman como números, pero los vectores tienen dirección. Solo se suman algebraicamente si son colineales. Para perpendiculares, la resultante es la diagonal del rectángulo."
    },
    "miniCheck": {
      "prompt": "⚡ Si dos vectores perpendiculares miden $9\\text{ N}$ y $12\\text{ N}$, ¿cuánto mide la resultante?",
      "options": [
        "21 N",
        "15 N",
        "7 N"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! $R = \\sqrt{9^2 + 12^2} = \\sqrt{81+144} = \\sqrt{225} = 15\\text{ N}$.",
      "retryFeedback": "Casi. Recuerda usar Pitágoras: $R = \\sqrt{9^2 + 12^2}$. No sumes directamente."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es la resultante de dos fuerzas perpendiculares de $7\\text{ N}$ y $24\\text{ N}$?",
        "options": [
          "31 N",
          "25 N",
          "17 N"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! $R = \\sqrt{7^2 + 24^2} = \\sqrt{49+576} = \\sqrt{625} = 25\\text{ N}$.",
        "retryFeedback": "Pista: usa $R = \\sqrt{7^2 + 24^2}$. El resultado es un número entero."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas los vectores perpendiculares.",
      "¡Eres un crack de Pitágoras!",
      "¡Sigue así, la física es tu aliada!"
    ],
    "funErrorMessages": [
      "No te preocupes, revisa el paso a paso y vuelve a intentar.",
      "Los errores son oportunidades para aprender. ¡Tú puedes!"
    ]
  },
  "tema-niv-fis-vec-comp": {
    "topicId": "tema-niv-fis-vec-comp",
    "realWorldHook": "Cuando un albañil en La Paz empuja una carretilla por una rampa inclinada, la fuerza que hace se reparte en dos direcciones: una parte empuja hacia adelante (horizontal) y otra parte empuja hacia arriba (vertical). También cuando un niño jala un trineo con una cuerda inclinada, la fuerza se descompone en jalar hacia adelante y levantar un poco el trineo. Entender estas componentes ayuda a calcular cuánta fuerza se aprovecha realmente en cada dirección.",
    "comic": {
      "mateoAsk": "Profe, si empujo una caja con una fuerza de 20 N inclinada a 60°, ¿por qué no se mueve con toda esa fuerza hacia adelante? ¿Acaso no son 20 N los que aplico?",
      "profeExplain": "¡Buena pregunta, Mateo! Imagina que la fuerza es como una cuerda que jala una carretilla. Esa fuerza de 20 N apunta a 60° sobre la horizontal. Si dibujas su sombra en el piso, esa sombra es la componente horizontal: $F_x = 20 \\cdot \\cos(60^\\circ) = 20(0.5) = 10\\text{ N}$. Y si dibujas su sombra en la pared, esa sombra es la componente vertical: $F_y = 20 \\cdot \\sin(60^\\circ) = 20(0.866) \\approx 17.3\\text{ N}$. Así que la fuerza se reparte: 10 N empujan hacia adelante y 17.3 N empujan hacia arriba. ¡Por eso no toda la fuerza va hacia adelante!",
      "mateoAha": "¡Ah! Entonces la sombra en el piso es lo que realmente empuja hacia adelante, y la sombra en la pared es lo que levanta. ¡Tengo que usar coseno para lo horizontal y seno para lo vertical!"
    },
    "visualDiagramUrl": "svg://vector-2d?fx=10&fy=17.3&label=F%3D20+N+(60%C2%B0)",
    "visualDiagramCaption": "Fuerza de 20 N a 60°: su sombra horizontal es Fx = 20·cos(60°) = 10 N.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: identificar el ángulo",
        "title": "El ángulo $\\theta$ se mide desde la horizontal",
        "detail": "Siempre que tengas un vector inclinado, ubica el ángulo $\\theta$ que forma con el eje horizontal (como si fuera el piso).\n**Ese ángulo es la referencia para decidir qué función usar.**\nSi el ángulo está con la vertical, primero conviértelo o usa las fórmulas intercambiadas."
      },
      {
        "badge": "2️⃣ Paso clave: componente horizontal",
        "title": "La sombra en el piso: $F_x = F \\cos\\theta$",
        "detail": "La componente horizontal es el cateto **adyacente** al ángulo $\\theta$.\nPor eso se usa el **coseno**: $F_x = F \\cos\\theta$.\nPiensa en la sombra que el vector proyecta sobre el piso."
      },
      {
        "badge": "3️⃣ Paso clave: componente vertical",
        "title": "La sombra en la pared: $F_y = F \\sin\\theta$",
        "detail": "La componente vertical es el cateto **opuesto** al ángulo $\\theta$.\nPor eso se usa el **seno**: $F_y = F \\sin\\theta$.\nPiensa en la sombra que el vector proyecta sobre una pared vertical."
      },
      {
        "badge": "4️⃣ Paso clave: verificar con Pitágoras",
        "title": "Comprobación: $F_x^2 + F_y^2 = F^2$",
        "detail": "Las dos componentes son perpendiculares, así que forman un triángulo rectángulo con el vector original como hipotenusa.\nPuedes comprobar tu resultado con el teorema de Pitágoras: $F_x^2 + F_y^2 = F^2$.\nSi no coincide, revisa si intercambiaste seno y coseno."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Descomponer una fuerza de 20 N a 60°",
        "problemLatex": "Una fuerza de $F = 20\\text{ N}$ actúa formando un ángulo de $60^\\circ$ con la horizontal. Calcula sus componentes horizontal y vertical.",
        "stepsLatex": [
          "Identificamos: $F = 20\\text{ N}$, $\\theta = 60^\\circ$.",
          "Componente horizontal: $F_x = F \\cos\\theta = 20 \\cdot \\cos(60^\\circ) = 20 \\cdot 0.5 = 10\\text{ N}$.",
          "Componente vertical: $F_y = F \\sin\\theta = 20 \\cdot \\sin(60^\\circ) = 20 \\cdot 0.866 \\approx 17.3\\text{ N}$.",
          "Comprobación: $10^2 + 17.3^2 = 100 + 299.29 = 399.29 \\approx 400 = 20^2$. ¡Correcto!"
        ],
        "finalAnswerLatex": "$F_x = 10\\text{ N}$, $F_y \\approx 17.3\\text{ N}$"
      },
      {
        "level": "EXAMEN",
        "title": "Fuerza en rampa con ángulo desde la vertical",
        "problemLatex": "Un bloque es jalado con una fuerza de $50\\text{ N}$ que forma un ángulo de $30^\\circ$ con la vertical. ¿Cuáles son las componentes horizontal y vertical de la fuerza?",
        "stepsLatex": [
          "El ángulo dado es con la vertical, no con la horizontal. Para usar las fórmulas estándar, necesitamos el ángulo con la horizontal: $\\theta = 90^\\circ - 30^\\circ = 60^\\circ$.",
          "Ahora $F = 50\\text{ N}$, $\\theta = 60^\\circ$ (con la horizontal).",
          "Componente horizontal: $F_x = 50 \\cos(60^\\circ) = 50 \\cdot 0.5 = 25\\text{ N}$.",
          "Componente vertical: $F_y = 50 \\sin(60^\\circ) = 50 \\cdot 0.866 \\approx 43.3\\text{ N}$.",
          "Comprobación: $25^2 + 43.3^2 = 625 + 1874.89 = 2499.89 \\approx 2500 = 50^2$. ¡Correcto!"
        ],
        "finalAnswerLatex": "$F_x = 25\\text{ N}$, $F_y \\approx 43.3\\text{ N}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: intercambiar seno y coseno",
      "wrongLatex": "Para $F=20\\text{ N}$ a $60^\\circ$, calcular $F_x = 20 \\sin(60^\\circ) = 17.3\\text{ N}$ y $F_y = 20 \\cos(60^\\circ) = 10\\text{ N}$.",
      "rightTitle": "Forma correcta: coseno para horizontal, seno para vertical",
      "rightLatex": "Para $F=20\\text{ N}$ a $60^\\circ$, $F_x = 20 \\cos(60^\\circ) = 10\\text{ N}$ y $F_y = 20 \\sin(60^\\circ) = 17.3\\text{ N}$.",
      "whyItHappens": "Es fácil confundirse porque a veces recordamos 'seno y coseno' sin pensar en el cateto adyacente u opuesto. Para evitarlo, dibuja siempre el triángulo y pregúntate: ¿el lado que quiero es el que está pegado al ángulo (coseno) o el que está enfrente (seno)?"
    },
    "miniCheck": {
      "prompt": "⚡ Si un vector de $10\\text{ N}$ forma un ángulo de $30^\\circ$ con la horizontal, ¿cuál es su componente horizontal?",
      "options": [
        "$10 \\sin(30^\\circ) = 5\\text{ N}$",
        "$10 \\cos(30^\\circ) \\approx 8.66\\text{ N}$",
        "$10 \\tan(30^\\circ) \\approx 5.77\\text{ N}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! La componente horizontal usa coseno porque es el cateto adyacente al ángulo. $10 \\cos(30^\\circ) \\approx 8.66\\text{ N}$.",
      "retryFeedback": "Casi. Recuerda: la sombra en el piso (horizontal) se calcula con coseno. ¿Cuál opción usa coseno?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Un vector de $8\\text{ N}$ forma un ángulo de $45^\\circ$ con la horizontal. ¿Cuál es su componente vertical?",
        "options": [
          "$8 \\cos(45^\\circ) \\approx 5.66\\text{ N}$",
          "$8 \\sin(45^\\circ) \\approx 5.66\\text{ N}$",
          "$8 \\tan(45^\\circ) = 8\\text{ N}$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! La componente vertical usa seno: $8 \\sin(45^\\circ) \\approx 5.66\\text{ N}$. En 45° seno y coseno son iguales, pero la fórmula correcta es con seno.",
        "retryFeedback": "Piensa: la sombra en la pared (vertical) se calcula con seno. ¿Cuál opción usa seno?"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la descomposición de vectores.",
      "¡Eres un crack de las componentes!",
      "¡Perfecto! Ahora puedes ver las sombras de cualquier fuerza."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundirse al inicio. ¡Sigue practicando!",
      "Casi lo tienes. Recuerda: horizontal con coseno, vertical con seno. ¡Inténtalo de nuevo!"
    ]
  },
  "tema-niv-fis-vec-suma-analitica": {
    "topicId": "tema-niv-fis-vec-suma-analitica",
    "realWorldHook": "Cuando empujas una carretilla en el mercado de La Paz, o cuando un niño jala una cuerda en el recreo, las fuerzas no siempre van en la misma dirección. Para saber cuánto empuje total hay, sumamos las componentes horizontales y verticales por separado, como cuando ordenas billetes de Bs. 10 y monedas de Bs. 1 en pilas distintas antes de contar tu plata.",
    "comic": {
      "mateoAsk": "Profe, si tengo dos fuerzas, una de 6 N hacia la derecha y otra de 8 N hacia arriba, ¿la fuerza total es 14 N? ¿O cómo se suma eso?",
      "profeExplain": "¡Buena pregunta, Mateo! No se suman directamente porque apuntan en direcciones distintas. Es como si tuvieras 6 billetes de Bs. 10 en una pila y 8 monedas de Bs. 1 en otra: no puedes decir que tienes 14 billetes, sino que tienes 6 en horizontal y 8 en vertical. En Física, sumamos las componentes X (6 N) y las componentes Y (8 N) por separado. Luego, para hallar la resultante R, usamos el teorema de Pitágoras: $$R = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ N}$$. ¡Así que la fuerza total es 10 N, no 14 N!",
      "mateoAha": "¡Ah! Entonces primero sumo las X, luego las Y, y al final uso Pitágoras como si fuera un triángulo rectángulo. ¡Qué fácil!"
    },
    "visualDiagramUrl": "svg://vector-2d?fx=6&fy=8&label=R%3D10+N",
    "visualDiagramCaption": "Con Rx = 6 N y Ry = 8 N, Pitágoras nos da la resultante final R = 10 N.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Descomponer cada vector",
        "title": "Cada vector tiene una parte horizontal ($F_x$) y una vertical ($F_y$)",
        "detail": "Si un vector $F$ tiene magnitud $F$ y ángulo $\\theta$ respecto a la horizontal, entonces:\n$$F_x = F \\cos\\theta$$\n$$F_y = F \\sin\\theta$$\n**Ejemplo:** Si $F = 10\\text{ N}$ y $\\theta = 37^\\circ$, entonces $F_x = 10\\cos 37^\\circ \\approx 8\\text{ N}$ y $F_y = 10\\sin 37^\\circ \\approx 6\\text{ N}$."
      },
      {
        "badge": "2️⃣ Sumar todas las componentes X",
        "title": "Suma algebraica de las componentes horizontales: $R_x = \\sum F_x$",
        "detail": "Suma con cuidado los signos: hacia la derecha positivo, hacia la izquierda negativo.\n**Ejemplo:** Si tienes $F_{1x} = 6\\text{ N}$ y $F_{2x} = -2\\text{ N}$, entonces $R_x = 6 + (-2) = 4\\text{ N}$."
      },
      {
        "badge": "3️⃣ Sumar todas las componentes Y",
        "title": "Suma algebraica de las componentes verticales: $R_y = \\sum F_y$",
        "detail": "Hacia arriba positivo, hacia abajo negativo.\n**Ejemplo:** Si $F_{1y} = 8\\text{ N}$ y $F_{2y} = -3\\text{ N}$, entonces $R_y = 8 + (-3) = 5\\text{ N}$."
      },
      {
        "badge": "4️⃣ Calcular la resultante con Pitágoras",
        "title": "La magnitud de la resultante: $R = \\sqrt{R_x^2 + R_y^2}$",
        "detail": "Como $R_x$ y $R_y$ son perpendiculares, forman un triángulo rectángulo.\n**Ejemplo:** Con $R_x = 6\\text{ N}$ y $R_y = 8\\text{ N}$:\n$$R = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ N}$$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Suma de dos vectores perpendiculares",
        "problemLatex": "Un niño jala una caja con una fuerza de $6\\text{ N}$ hacia la derecha y otra de $8\\text{ N}$ hacia arriba. ¿Cuál es la magnitud de la fuerza resultante?",
        "stepsLatex": [
          "Componente horizontal: $R_x = 6\\text{ N}$ (derecha, positivo).",
          "Componente vertical: $R_y = 8\\text{ N}$ (arriba, positivo).",
          "Aplicamos Pitágoras: $$R = \\sqrt{R_x^2 + R_y^2} = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ N}$$."
        ],
        "finalAnswerLatex": "$R = 10\\text{ N}$"
      },
      {
        "level": "EXAMEN",
        "title": "Suma de tres vectores con ángulos",
        "problemLatex": "Tres fuerzas actúan sobre un objeto: $F_1 = 10\\text{ N}$ a $0^\\circ$, $F_2 = 5\\text{ N}$ a $90^\\circ$ y $F_3 = 8\\text{ N}$ a $180^\\circ$. Calcula la magnitud de la resultante.",
        "stepsLatex": [
          "Descomponemos cada vector:\n$F_{1x} = 10\\cos 0^\\circ = 10\\text{ N}$, $F_{1y} = 10\\sin 0^\\circ = 0\\text{ N}$.\n$F_{2x} = 5\\cos 90^\\circ = 0\\text{ N}$, $F_{2y} = 5\\sin 90^\\circ = 5\\text{ N}$.\n$F_{3x} = 8\\cos 180^\\circ = -8\\text{ N}$, $F_{3y} = 8\\sin 180^\\circ = 0\\text{ N}$.",
          "Sumamos componentes X: $R_x = 10 + 0 + (-8) = 2\\text{ N}$.",
          "Sumamos componentes Y: $R_y = 0 + 5 + 0 = 5\\text{ N}$.",
          "Pitágoras: $$R = \\sqrt{2^2 + 5^2} = \\sqrt{4 + 25} = \\sqrt{29} \\approx 5.39\\text{ N}$$."
        ],
        "finalAnswerLatex": "$R \\approx 5.39\\text{ N}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: sumar directamente las magnitudes",
      "wrongLatex": "Si $F_1 = 6\\text{ N}$ (derecha) y $F_2 = 8\\text{ N}$ (arriba), sumar $6 + 8 = 14\\text{ N}$ es incorrecto porque no son colineales.",
      "rightTitle": "Forma correcta: sumar componentes por separado",
      "rightLatex": "$R_x = 6\\text{ N}$, $R_y = 8\\text{ N}$, entonces $R = \\sqrt{6^2 + 8^2} = 10\\text{ N}$.",
      "whyItHappens": "Es común pensar que las fuerzas se suman como números, pero al tener direcciones distintas, debemos usar sus componentes. La suma vectorial respeta la dirección: solo se suman las componentes que apuntan en el mismo eje."
    },
    "miniCheck": {
      "prompt": "⚡ Si $R_x = 3\\text{ N}$ y $R_y = 4\\text{ N}$, ¿cuál es la magnitud de la resultante?",
      "options": [
        "$7\\text{ N}$",
        "$5\\text{ N}$",
        "$1\\text{ N}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! $R = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5\\text{ N}$. ¡Muy bien!",
      "retryFeedback": "Casi. Recuerda que debes usar Pitágoras: $R = \\sqrt{R_x^2 + R_y^2}$. Intenta de nuevo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si un vector tiene $F_x = -5\\text{ N}$ y $F_y = 12\\text{ N}$, ¿cuál es su magnitud?",
        "options": [
          "$13\\text{ N}$",
          "$7\\text{ N}$",
          "$17\\text{ N}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Correcto! $R = \\sqrt{(-5)^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13\\text{ N}$. El signo negativo no afecta porque se eleva al cuadrado.",
        "retryFeedback": "Revisa: eleva al cuadrado cada componente (el signo negativo desaparece) y luego suma. $R = \\sqrt{(-5)^2 + 12^2}$. ¡Tú puedes!"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la suma de vectores por componentes.",
      "¡Excelente trabajo! Ahora puedes calcular resultantes como un profesional.",
      "¡Muy bien! Sigue así, la práctica te hará experto."
    ],
    "funErrorMessages": [
      "No te preocupes, es normal confundirse al principio. Repasa los pasos y verás que es fácil.",
      "¡Ánimo! Cada error es una oportunidad para aprender. Vuelve a intentarlo con calma."
    ]
  },
  "tema-niv-fis-dist-desp": {
    "topicId": "tema-niv-fis-dist-desp",
    "realWorldHook": "Cuando caminas al mercado y luego regresas a casa, tu distancia recorrida es todo lo que caminaste, pero tu desplazamiento es solo la línea recta desde tu casa hasta el mercado. En un viaje en teleférico en La Paz, la distancia por las cabinas puede ser larga, pero el desplazamiento es la distancia en línea recta entre las estaciones.",
    "comic": {
      "mateoAsk": "Profe, si voy al mercado y vuelvo, ¿por qué dicen que mi desplazamiento es cero si caminé un montón?",
      "profeExplain": "Mira, Mateo, es como cuando avanzas 50 m al este y luego regresas 20 m al oeste. La distancia total que caminaste es 50 m + 20 m = 70 m. Pero tu desplazamiento neto es solo desde donde empezaste hasta donde terminaste: 50 m - 20 m = 30 m hacia el este. Si dieras una vuelta completa a una cancha de 400 m, la distancia sería 400 m, pero el desplazamiento sería 0 m porque vuelves al mismo punto.",
      "mateoAha": "¡Ah! Entonces la distancia es todo el camino y el desplazamiento es solo el cambio de posición final menos inicial."
    },
    "visualDiagramUrl": "svg://number-line?start=0&jump=50&label=50m+ida+-+20m+vuelta+%3D+30m",
    "visualDiagramCaption": "Avanzas 50 m y regresas 20 m: distancia total = 70 m, desplazamiento neto = 30 m.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Entender distancia",
        "title": "Distancia recorrida = suma de todos los tramos",
        "detail": "La distancia es como contar los pasos que das: si caminas 50 m al este y luego 20 m al oeste, sumas **50 m + 20 m = 70 m**.\nNo importa la dirección, siempre sumas los valores absolutos de cada tramo.\nEs la longitud total de la trayectoria."
      },
      {
        "badge": "2️⃣ Paso clave: Entender desplazamiento",
        "title": "Desplazamiento = posición final menos posición inicial",
        "detail": "El desplazamiento es un vector que apunta desde el inicio hasta el final.\nSe calcula como **$\\Delta x = x_f - x_i$**.\nEn el ejemplo, si empiezas en 0, avanzas 50 m al este (posición +50 m) y luego 20 m al oeste (posición +30 m), el desplazamiento es **$30\\,\\text{m} - 0\\,\\text{m} = 30\\,\\text{m}$** hacia el este."
      },
      {
        "badge": "3️⃣ Paso clave: Dirección y signo",
        "title": "El desplazamiento tiene signo según la dirección",
        "detail": "Elegimos un eje positivo, por ejemplo, el este.\nAvanzar al este es positivo (+), al oeste es negativo (-).\nAsí, 50 m al este es +50 m, y 20 m al oeste es -20 m.\nEl desplazamiento neto es **$+50\\,\\text{m} + (-20\\,\\text{m}) = +30\\,\\text{m}$**, es decir, 30 m al este."
      },
      {
        "badge": "4️⃣ Paso clave: Comparar distancia y desplazamiento",
        "title": "Distancia y desplazamiento no son lo mismo",
        "detail": "La distancia siempre es positiva y suma todos los tramos.\nEl desplazamiento puede ser positivo, negativo o cero, y solo considera el cambio neto de posición.\nEn una vuelta completa a una cancha de 400 m, la distancia es 400 m, pero el desplazamiento es 0 m porque vuelves al punto inicial."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: ida y vuelta",
        "problemLatex": "Un estudiante camina 30 m al norte y luego 10 m al sur. ¿Cuál es la distancia recorrida y cuál es el desplazamiento neto?",
        "stepsLatex": [
          "Distancia = suma de tramos: $30\\,\\text{m} + 10\\,\\text{m} = 40\\,\\text{m}$.",
          "Desplazamiento: tomamos norte como positivo. $x_i = 0$, $x_f = 30\\,\\text{m} - 10\\,\\text{m} = 20\\,\\text{m}$.",
          "$\\Delta x = x_f - x_i = 20\\,\\text{m} - 0\\,\\text{m} = 20\\,\\text{m}$ hacia el norte."
        ],
        "finalAnswerLatex": "Distancia = $40\\,\\text{m}$; Desplazamiento = $20\\,\\text{m}$ al norte."
      },
      {
        "level": "EXAMEN",
        "title": "Ejemplo nivel examen: trayectoria con regreso",
        "problemLatex": "Un ciclista viaja 100 m al este, luego 40 m al oeste, y finalmente 20 m al este. Calcula la distancia total recorrida y el desplazamiento neto.",
        "stepsLatex": [
          "Distancia = $100\\,\\text{m} + 40\\,\\text{m} + 20\\,\\text{m} = 160\\,\\text{m}$.",
          "Desplazamiento: este positivo. $x_i = 0$. Posición final: $100\\,\\text{m} - 40\\,\\text{m} + 20\\,\\text{m} = 80\\,\\text{m}$.",
          "$\\Delta x = 80\\,\\text{m} - 0\\,\\text{m} = 80\\,\\text{m}$ al este."
        ],
        "finalAnswerLatex": "Distancia = $160\\,\\text{m}$; Desplazamiento = $80\\,\\text{m}$ al este."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir distancia con desplazamiento",
      "wrongLatex": "Si avanzas 50 m al este y regresas 20 m al oeste, decir que el desplazamiento es $70\\,\\text{m}$ (sumar todo).",
      "rightTitle": "Forma correcta: restar los tramos en sentido opuesto",
      "rightLatex": "Desplazamiento = $50\\,\\text{m} - 20\\,\\text{m} = 30\\,\\text{m}$ al este. Distancia = $50\\,\\text{m} + 20\\,\\text{m} = 70\\,\\text{m}$.",
      "whyItHappens": "Es común pensar que el desplazamiento es la suma de todo lo caminado, pero el desplazamiento solo mira el cambio neto de posición. Para evitar el error, pregúntate: ¿dónde empecé y dónde terminé? La distancia es el camino total."
    },
    "miniCheck": {
      "prompt": "⚡ Si caminas 100 m al este y luego 100 m al oeste, ¿cuál es tu desplazamiento neto?",
      "options": [
        "200 m",
        "0 m",
        "100 m al este"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Volviste al punto inicial, así que el desplazamiento neto es 0 m. La distancia recorrida fue 200 m, pero el desplazamiento es cero.",
      "retryFeedback": "Pista: el desplazamiento solo considera la posición final menos la inicial. Si vuelves al mismo lugar, ¿cuánto cambió tu posición?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Un auto recorre 80 m al norte y luego 30 m al sur. ¿Cuál es su desplazamiento neto?",
        "options": [
          "110 m al norte",
          "50 m al norte",
          "50 m al sur"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! El desplazamiento neto es 80 m - 30 m = 50 m al norte. La distancia total sería 110 m.",
        "retryFeedback": "Recuerda: el desplazamiento es la resta de los tramos en direcciones opuestas. Toma norte como positivo."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas distancia y desplazamiento.",
      "¡Excelente trabajo! Sigue así.",
      "¡Perfecto! Ahora puedes diferenciar trayectoria y cambio neto."
    ],
    "funErrorMessages": [
      "No te preocupes, es normal confundirse al principio. Repasa los pasos y verás que es fácil.",
      "Casi lo tienes. Recuerda: distancia suma todo, desplazamiento solo el cambio neto."
    ]
  },
  "tema-niv-fis-mru-basico": {
    "topicId": "tema-niv-fis-mru-basico",
    "realWorldHook": "Cuando viajas en un trufi por la avenida en La Paz, si sabes a qué velocidad va y cuánto tiempo pasa, puedes calcular la distancia que recorrió. También sirve para saber cuánto avanza un ciclista en el parque o una moto en la carretera.",
    "comic": {
      "mateoAsk": "Profe, si voy en bicicleta a 15 m/s durante 4 segundos, ¿cómo sé cuántos metros avancé? ¿Multiplico o sumo?",
      "profeExplain": "¡Buena pregunta, Mateo! Imagina que cada segundo avanzas 15 metros, como si dieras pasos gigantes de 15 m. En 4 segundos, avanzas 15 metros cuatro veces: 15 + 15 + 15 + 15 = 60 metros. Pero más rápido es multiplicar: $d = v \\cdot t = 15 \\times 4 = 60\\text{ m}$. Así que avanzaste 60 metros, como muestra el gráfico.",
      "mateoAha": "¡Ah! Entonces multiplicar es como sumar muchas veces la misma velocidad. ¡15 por 4 es 60 metros!"
    },
    "visualDiagramUrl": "svg://physics-motion?mode=mru&v=15+m%2Fs&t=4+s&d=60+m",
    "visualDiagramCaption": "MRU distancia: a v = 15 m/s constante durante t = 4 s, recorres d = 60 m.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Entiende qué es velocidad constante",
        "title": "Velocidad constante: $v = \\text{constante}$",
        "detail": "En el MRU, la velocidad no cambia: siempre avanzas la misma distancia en cada segundo.\nPor ejemplo, $v = 15\\text{ m/s}$ significa que **cada segundo recorres 15 metros**.\nNo importa si pasan 1, 2 o 4 segundos, siempre vas a 15 m/s."
      },
      {
        "badge": "2️⃣ La fórmula clave: distancia = velocidad × tiempo",
        "title": "$d = v \\cdot t$",
        "detail": "La distancia ($d$) se calcula multiplicando la velocidad ($v$) por el tiempo ($t$).\nSi la velocidad está en m/s y el tiempo en segundos, la distancia sale en metros.\n**Siempre multiplica**, no sumes ni dividas."
      },
      {
        "badge": "3️⃣ Aplica los datos del gráfico",
        "title": "Con $v = 15\\text{ m/s}$ y $t = 4\\text{ s}$:",
        "detail": "Reemplaza en la fórmula: $d = 15 \\times 4$.\nMultiplica: $15 \\times 4 = 60$.\nEntonces, $d = 60\\text{ m}$.\n**El móvil avanzó 60 metros**."
      },
      {
        "badge": "4️⃣ Verifica las unidades",
        "title": "Unidades: $\\text{m/s} \\times \\text{s} = \\text{m}$",
        "detail": "Los segundos se cancelan: $\\frac{\\text{m}}{\\text{s}} \\times \\text{s} = \\text{m}$.\nPor eso el resultado queda en metros.\nSi te dan la velocidad en km/h y el tiempo en horas, la distancia saldrá en km."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Calcular distancia con velocidad y tiempo",
        "problemLatex": "Un ciclista viaja a $v = 10\\text{ m/s}$ durante $t = 6\\text{ s}$. ¿Qué distancia recorre?",
        "stepsLatex": [
          "Fórmula: $d = v \\cdot t$",
          "Reemplaza: $d = 10 \\times 6$",
          "Multiplica: $d = 60\\text{ m}$"
        ],
        "finalAnswerLatex": "$d = 60\\text{ m}$"
      },
      {
        "level": "EXAMEN",
        "title": "Distancia con cambio de unidades",
        "problemLatex": "Un auto viaja a $v = 72\\text{ km/h}$ durante $t = 30\\text{ min}$. ¿Cuántos metros recorre?",
        "stepsLatex": [
          "Convierte la velocidad: $72\\text{ km/h} = 72 \\div 3.6 = 20\\text{ m/s}$",
          "Convierte el tiempo: $30\\text{ min} = 30 \\times 60 = 1800\\text{ s}$",
          "Aplica la fórmula: $d = 20 \\times 1800 = 36000\\text{ m}$"
        ],
        "finalAnswerLatex": "$d = 36000\\text{ m}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: sumar en vez de multiplicar",
      "wrongLatex": "$d = 15 + 4 = 19\\text{ m}$",
      "rightTitle": "Forma correcta: multiplicar",
      "rightLatex": "$d = 15 \\times 4 = 60\\text{ m}$",
      "whyItHappens": "A veces confundimos la operación porque pensamos que la distancia es solo sumar velocidad y tiempo. Pero la velocidad ya indica metros por cada segundo, así que hay que multiplicar por el número de segundos. **Recuerda: distancia = velocidad × tiempo**."
    },
    "miniCheck": {
      "prompt": "⚡ Si un móvil va a $v = 8\\text{ m/s}$ durante $t = 5\\text{ s}$, ¿qué distancia recorre?",
      "options": [
        "$13\\text{ m}$",
        "$40\\text{ m}$",
        "$3\\text{ m}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! $8 \\times 5 = 40$ metros. Multiplicaste correctamente.",
      "retryFeedback": "Casi. Recuerda que la distancia se obtiene multiplicando velocidad por tiempo: $8 \\times 5$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Un tren va a $v = 20\\text{ m/s}$ durante $t = 3\\text{ s}$. ¿Cuántos metros avanza?",
        "options": [
          "$60\\text{ m}$",
          "$23\\text{ m}$",
          "$6.67\\text{ m}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $20 \\times 3 = 60$ metros.",
        "retryFeedback": "Pista: multiplica $20 \\times 3$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la fórmula de distancia en MRU.",
      "¡Excelente! Multiplicar velocidad por tiempo es pan comido.",
      "¡Sigue así! Cada vez te sale más rápido."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la fórmula: $d = v \\cdot t$.",
      "Tranquilo, vuelve a intentarlo. ¡Tú puedes!"
    ]
  },
  "tema-niv-fis-mru-velocidad-tiempo": {
    "topicId": "tema-niv-fis-mru-velocidad-tiempo",
    "realWorldHook": "Cuando viajas en trufi o en tu bicicleta por las calles de La Paz, siempre quieres saber a qué velocidad vas o cuánto tiempo tardarás en llegar. Con estas fórmulas puedes calcularlo fácilmente, ¡sin adivinar!",
    "comic": {
      "mateoAsk": "Profe, si sé que recorrí 120 metros en 6 segundos, ¿cómo hago para saber mi velocidad? ¿Y si quiero saber el tiempo? Me confundo con las fórmulas.",
      "profeExplain": "Mira, Mateo, imagina un triángulo mágico con tres letras: arriba la d (distancia), abajo a la izquierda la v (velocidad) y abajo a la derecha la t (tiempo). Si quieres la velocidad, tapa la v con tu dedo: te queda d dividido entre t. Entonces, con tus números: d = 120 m y t = 6 s, v = 120 ÷ 6 = 20 m/s. ¡Así de simple! Si quieres el tiempo, tapas la t y te queda d dividido entre v. ¡El triángulo te dice qué operación hacer!",
      "mateoAha": "¡Ah! Entonces solo tengo que tapar la letra que busco y ver si me queda multiplicar o dividir. ¡Qué fácil!"
    },
    "visualDiagramUrl": "svg://physics-motion?mode=mru&v=20+m%2Fs&t=6+s&d=120+m",
    "visualDiagramCaption": "MRU velocidad: si recorres d = 120 m en t = 6 s, tu velocidad es v = 120 ÷ 6 = 20 m/s.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: El triángulo mágico",
        "title": "El triángulo mágico: $d$, $v$, $t$",
        "detail": "Dibuja un triángulo y coloca la **d** arriba, la **v** abajo a la izquierda y la **t** abajo a la derecha.\nPara encontrar una magnitud, **tapa con tu dedo** la letra que buscas.\nLo que queda te indica la operación: si quedan dos letras una al lado de la otra, se multiplican; si una está sobre otra, se dividen."
      },
      {
        "badge": "2️⃣ Paso clave: Calcular velocidad",
        "title": "Fórmula de velocidad: $v = \\frac{d}{t}$",
        "detail": "Si conoces la **distancia** $d$ y el **tiempo** $t$, tapa la $v$ en el triángulo.\nTe queda $d$ sobre $t$, así que divides: $v = \\frac{d}{t}$.\nPor ejemplo, si $d = 120\\text{ m}$ y $t = 6\\text{ s}$, entonces $v = \\frac{120}{6} = 20\\text{ m/s}$."
      },
      {
        "badge": "3️⃣ Paso clave: Calcular tiempo",
        "title": "Fórmula de tiempo: $t = \\frac{d}{v}$",
        "detail": "Si conoces la **distancia** $d$ y la **velocidad** $v$, tapa la $t$ en el triángulo.\nTe queda $d$ sobre $v$, así que divides: $t = \\frac{d}{v}$.\nPor ejemplo, si $d = 120\\text{ m}$ y $v = 20\\text{ m/s}$, entonces $t = \\frac{120}{20} = 6\\text{ s}$."
      },
      {
        "badge": "4️⃣ Paso clave: Unidades correctas",
        "title": "Unidades de velocidad: $\\text{m/s}$",
        "detail": "La velocidad se mide en **metros por segundo** ($\\text{m/s}$) si la distancia está en metros y el tiempo en segundos.\nSi usas kilómetros y horas, la velocidad será en $\\text{km/h}$.\nSiempre revisa que las unidades sean coherentes antes de calcular."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Calcular velocidad en MRU",
        "problemLatex": "Un ciclista recorre una distancia de $d = 120\\text{ m}$ en un tiempo de $t = 6\\text{ s}$. ¿Cuál es su velocidad?",
        "stepsLatex": [
          "Identificamos los datos: $d = 120\\text{ m}$, $t = 6\\text{ s}$.",
          "Usamos la fórmula de velocidad: $v = \\frac{d}{t}$.",
          "Sustituimos: $v = \\frac{120\\text{ m}}{6\\text{ s}}$.",
          "Calculamos: $v = 20\\text{ m/s}$."
        ],
        "finalAnswerLatex": "$v = 20\\text{ m/s}$"
      },
      {
        "level": "EXAMEN",
        "title": "Calcular tiempo con trampa de unidades",
        "problemLatex": "Un auto viaja a una velocidad constante de $v = 20\\text{ m/s}$ y debe recorrer una distancia de $d = 120\\text{ m}$. ¿Cuánto tiempo tardará?",
        "stepsLatex": [
          "Identificamos los datos: $d = 120\\text{ m}$, $v = 20\\text{ m/s}$.",
          "Usamos la fórmula de tiempo: $t = \\frac{d}{v}$.",
          "Sustituimos: $t = \\frac{120\\text{ m}}{20\\text{ m/s}}$.",
          "Calculamos: $t = 6\\text{ s}$."
        ],
        "finalAnswerLatex": "$t = 6\\text{ s}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: dividir al revés",
      "wrongLatex": "Para $d = 120\\text{ m}$ y $t = 6\\text{ s}$, calcular $v = \\frac{t}{d} = \\frac{6}{120} = 0.05\\text{ m/s}$ (incorrecto).",
      "rightTitle": "Forma correcta: dividir distancia entre tiempo",
      "rightLatex": "Para $d = 120\\text{ m}$ y $t = 6\\text{ s}$, calcular $v = \\frac{d}{t} = \\frac{120}{6} = 20\\text{ m/s}$ (correcto).",
      "whyItHappens": "A veces confundimos el orden porque no recordamos bien la fórmula. El triángulo mágico nos ayuda: si tapamos la $v$, queda $d$ sobre $t$, así que siempre es distancia dividida entre tiempo. ¡Practica con el triángulo y no te equivocarás!"
    },
    "miniCheck": {
      "prompt": "⚡ Si un objeto recorre $d = 100\\text{ m}$ en $t = 5\\text{ s}$, ¿cuál es su velocidad?",
      "options": [
        "$v = 20\\text{ m/s}$",
        "$v = 500\\text{ m/s}$",
        "$v = 0.05\\text{ m/s}$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Usaste $v = \\frac{d}{t} = \\frac{100}{5} = 20\\text{ m/s}$. ¡Muy bien!",
      "retryFeedback": "Casi. Recuerda que la velocidad es distancia dividida entre tiempo: $v = \\frac{d}{t}$. Inténtalo de nuevo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si un auto va a $v = 30\\text{ m/s}$ y recorre $d = 150\\text{ m}$, ¿cuánto tiempo tarda?",
        "options": [
          "$t = 5\\text{ s}$",
          "$t = 4500\\text{ s}$",
          "$t = 0.2\\text{ s}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Correcto! $t = \\frac{d}{v} = \\frac{150}{30} = 5\\text{ s}$. ¡Sigue así!",
        "retryFeedback": "Revisa la fórmula: el tiempo es distancia dividida entre velocidad: $t = \\frac{d}{v}$. Vuelve a intentarlo."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas el triángulo mágico.",
      "¡Eres un experto en MRU!",
      "¡Sigue así, cada vez te sale mejor!"
    ],
    "funErrorMessages": [
      "No te preocupes, equivocarse es parte de aprender. Revisa el triángulo mágico y vuelve a intentar.",
      "Casi lo tienes. Recuerda tapar la letra que buscas para saber si multiplicas o divides."
    ]
  },
  "tema-niv-fis-cinematica": {
    "topicId": "tema-niv-fis-cinematica",
    "realWorldHook": "Cuando viajas en un trufi por la avenida en La Paz, el velocímetro marca en km/h, pero si quieres saber cuántos metros avanzas en pocos segundos (por ejemplo, para frenar a tiempo), necesitas convertir esa velocidad a m/s. Lo mismo pasa cuando ves un partido de fútbol: la velocidad del balón se da en km/h, pero para calcular dónde caerá en 2 segundos, necesitas m/s.",
    "comic": {
      "mateoAsk": "Profe, si el velocímetro dice 72 km/h y el tiempo está en segundos, ¿puedo multiplicar directo 72 por 5?",
      "profeExplain": "¡Cuidado, Mateo! No puedes mezclar peras con manzanas. 72 km/h habla en kilómetros por hora, pero el tiempo está en segundos. Primero debemos traducir la velocidad a metros por segundo. El factor mágico es 3.6: dividimos 72 entre 3.6 y obtenemos 20 m/s. Ahora sí, con v = 20 m/s y t = 5 s, aplicamos d = v · t = 20 × 5 = 100 m. ¡El móvil recorre 100 metros en esos 5 segundos!",
      "mateoAha": "¡Ah! Primero divido entre 3.6 para hablar en metros por segundo, y recién multiplico por los segundos. ¡Así sí tiene sentido!"
    },
    "visualDiagramUrl": "svg://physics-motion?mode=mru&v=20+m%2Fs&t=5+s&d=100+m",
    "visualDiagramCaption": "A v = 20 m/s constante (72 km/h ÷ 3.6) durante t = 5 s, el móvil recorre d = 100 m.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Entiende las unidades",
        "title": "Velocidad en km/h vs. m/s",
        "detail": "La velocidad puede expresarse en **kilómetros por hora (km/h)** o en **metros por segundo (m/s)**.\nEn Bolivia, los velocímetros de autos y trufis suelen estar en km/h, pero en Física usamos mucho m/s porque el tiempo se mide en segundos.\n**No puedes multiplicar km/h por segundos directamente**: obtendrías un resultado sin sentido."
      },
      {
        "badge": "2️⃣ El factor mágico 3.6",
        "title": "Conversión: $\\text{km/h} \\div 3.6 = \\text{m/s}$",
        "detail": "Para pasar de km/h a m/s, **divide entre 3.6**.\n¿Por qué 3.6? Porque 1 km = 1000 m y 1 h = 3600 s, entonces:\n$$1\\,\\text{km/h} = \\frac{1000\\,\\text{m}}{3600\\,\\text{s}} = \\frac{1}{3.6}\\,\\text{m/s}$$\nAsí que dividir entre 3.6 es como multiplicar por 1/3.6."
      },
      {
        "badge": "3️⃣ Aplica la fórmula del MRU",
        "title": "Distancia: $d = v \\cdot t$",
        "detail": "En el Movimiento Rectilíneo Uniforme (MRU), la velocidad es constante.\nLa distancia recorrida se calcula como **velocidad por tiempo**:\n$$d = v \\cdot t$$\nPero **ambas magnitudes deben estar en unidades compatibles**: si el tiempo está en segundos, la velocidad debe estar en m/s."
      },
      {
        "badge": "4️⃣ Ejemplo completo",
        "title": "De km/h a metros recorridos",
        "detail": "Un móvil viaja a $72\\,\\text{km/h}$ durante $5\\,\\text{s}$.\nPaso 1: Convertir velocidad: $72 \\div 3.6 = 20\\,\\text{m/s}$.\nPaso 2: Aplicar fórmula: $d = 20\\,\\text{m/s} \\times 5\\,\\text{s} = 100\\,\\text{m}$.\n**Resultado: recorre 100 metros**."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Convertir y calcular distancia",
        "problemLatex": "Un ciclista viaja a $36\\,\\text{km/h}$ durante $10\\,\\text{s}$. ¿Cuántos metros recorre?",
        "stepsLatex": [
          "Convertir velocidad: $36 \\div 3.6 = 10\\,\\text{m/s}$.",
          "Aplicar fórmula: $d = v \\cdot t = 10\\,\\text{m/s} \\times 10\\,\\text{s}$.",
          "Calcular: $d = 100\\,\\text{m}$."
        ],
        "finalAnswerLatex": "$d = 100\\,\\text{m}$"
      },
      {
        "level": "EXAMEN",
        "title": "Trampa: mezclar unidades",
        "problemLatex": "Un auto va a $90\\,\\text{km/h}$ y frena en $4\\,\\text{s}$. ¿Qué distancia recorre antes de detenerse? (Supón velocidad constante durante ese tiempo).",
        "stepsLatex": [
          "¡Cuidado! La velocidad está en km/h y el tiempo en segundos. Primero convierte: $90 \\div 3.6 = 25\\,\\text{m/s}$.",
          "Ahora usa $d = v \\cdot t = 25\\,\\text{m/s} \\times 4\\,\\text{s}$.",
          "Calcula: $d = 100\\,\\text{m}$."
        ],
        "finalAnswerLatex": "$d = 100\\,\\text{m}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: multiplicar directo",
      "wrongLatex": "$d = 72 \\times 5 = 360$ (unidades incorrectas: km/h × s = km·s/h, no metros)",
      "rightTitle": "Forma correcta: convertir primero",
      "rightLatex": "$72\\,\\text{km/h} \\div 3.6 = 20\\,\\text{m/s}$; luego $d = 20 \\times 5 = 100\\,\\text{m}$",
      "whyItHappens": "Olvidamos que las unidades deben ser compatibles. Es como sumar billetes de Bs. 100 con monedas de 50 centavos sin cambiarlas primero al mismo valor. Siempre revisa que la velocidad y el tiempo estén en el mismo sistema (m/s y s, o km/h y h)."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la velocidad en m/s de un auto que viaja a $54\\,\\text{km/h}$?",
      "options": [
        "$54\\,\\text{m/s}$",
        "$15\\,\\text{m/s}$",
        "$194.4\\,\\text{m/s}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! $54 \\div 3.6 = 15\\,\\text{m/s}$. Dividir entre 3.6 es la clave.",
      "retryFeedback": "Casi. Recuerda: para pasar de km/h a m/s, divide entre 3.6. ¿Cuánto es $54 \\div 3.6$?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si un móvil va a $20\\,\\text{m/s}$ durante $3\\,\\text{s}$, ¿qué distancia recorre?",
        "options": [
          "$60\\,\\text{m}$",
          "$6.67\\,\\text{m}$",
          "$23\\,\\text{m}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $d = 20 \\times 3 = 60\\,\\text{m}$.",
        "retryFeedback": "Revisa la fórmula: $d = v \\cdot t$. Multiplica $20 \\times 3$."
      }
    ],
    "funSuccessMessages": [
      "¡Eres un traductor de unidades experto!",
      "¡Dominaste el factor 3.6!",
      "¡MRU sin enredos, genial!"
    ],
    "funErrorMessages": [
      "Tranquilo, revisa las unidades antes de multiplicar.",
      "Recuerda: primero convierte a m/s si el tiempo está en segundos."
    ]
  },
  "tema-niv-fis-acel-concepto": {
    "topicId": "tema-niv-fis-acel-concepto",
    "realWorldHook": "Cuando viajas en un trufi o en el teleférico en La Paz, sientes cómo cambia tu velocidad: al arrancar te empujan hacia atrás y al frenar hacia adelante. La aceleración mide justamente eso: cuánto cambia tu velocidad en cada segundo. También la usan los ingenieros para diseñar carreteras seguras en Bolivia.",
    "comic": {
      "mateoAsk": "Profe, si un auto va a 12 m/s, ¿eso ya es su aceleración? ¿No es lo mismo?",
      "profeExplain": "¡Buena pregunta, Mateo! No es lo mismo. La velocidad te dice qué tan rápido vas (12 m/s), pero la aceleración te dice qué tan rápido cambia esa velocidad. Mira el gráfico: el auto pasa de 0 m/s a 12 m/s en 3 segundos. Para saber su aceleración dividimos el cambio de velocidad entre el tiempo: $$a = \\frac{12 - 0}{3} = 4\\text{ m/s}^2$$. Eso significa que cada segundo su velocidad aumenta en 4 m/s. ¡Como subir el volumen de 2 en 2 cada segundo: 0, 2, 4, 6... pero aquí es de 4 en 4: 0, 4, 8, 12!",
      "mateoAha": "¡Ah! Entonces 4 m/s² quiere decir que en cada segundo la velocidad sube 4 m/s. ¡No es lo mismo que ir a 12 m/s!"
    },
    "visualDiagramUrl": "svg://physics-motion?mode=mruv&v=0+%E2%86%92+12+m%2Fs&t=3+s&d=4+m%2Fs%C2%B2",
    "visualDiagramCaption": "Acelerar a 4 m/s² significa que en 3 s la velocidad sube de 0 a 12 m/s.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Entender qué es la aceleración",
        "title": "La aceleración mide el cambio de velocidad en cada segundo: $a = \\frac{\\Delta v}{t}$",
        "detail": "La velocidad ($v$) indica qué tan rápido te mueves, en $\\text{m/s}$.\nLa aceleración ($a$) indica qué tan rápido cambia la velocidad, en $\\text{m/s}^2$.\n**Cambio de velocidad**: $\\Delta v = v_f - v_0$ (velocidad final menos velocidad inicial).\n**Tiempo**: $t$ es el tiempo que tarda ese cambio, en segundos."
      },
      {
        "badge": "2️⃣ Paso clave: Fórmula de la aceleración",
        "title": "$$a = \\frac{v_f - v_0}{t}$$",
        "detail": "Esta fórmula sirve para cualquier movimiento con aceleración constante.\n$v_f$ = velocidad final (m/s)\n$v_0$ = velocidad inicial (m/s)\n$t$ = tiempo (s)\nEl resultado sale en $\\text{m/s}^2$ (metros por segundo al cuadrado)."
      },
      {
        "badge": "3️⃣ Paso clave: Interpretar el resultado",
        "title": "Si $a = 4\\text{ m/s}^2$, la velocidad aumenta 4 m/s cada segundo",
        "detail": "Empiezas en $0\\text{ m/s}$.\nAl segundo 1: $4\\text{ m/s}$.\nAl segundo 2: $8\\text{ m/s}$.\nAl segundo 3: $12\\text{ m/s}$.\n**Cada segundo suma 4 m/s** a la velocidad."
      },
      {
        "badge": "4️⃣ Paso clave: No confundir unidades",
        "title": "Velocidad en $\\text{m/s}$ vs aceleración en $\\text{m/s}^2$",
        "detail": "Velocidad: $\\text{m/s}$ (metros por segundo).\nAceleración: $\\text{m/s}^2$ (metros por segundo al cuadrado).\n**Truco**: si divides $\\text{m/s}$ entre $\\text{s}$, obtienes $\\text{m/s}^2$.\nEjemplo: $\\frac{12\\text{ m/s}}{3\\text{ s}} = 4\\text{ m/s}^2$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Calcular aceleración simple",
        "problemLatex": "Un auto pasa de $0\\text{ m/s}$ a $12\\text{ m/s}$ en $3\\text{ s}$. ¿Cuál es su aceleración?",
        "stepsLatex": [
          "Identificamos: $v_0 = 0\\text{ m/s}$, $v_f = 12\\text{ m/s}$, $t = 3\\text{ s}$.",
          "Aplicamos la fórmula: $$a = \\frac{v_f - v_0}{t}$$",
          "Reemplazamos: $$a = \\frac{12 - 0}{3} = \\frac{12}{3} = 4\\text{ m/s}^2$$"
        ],
        "finalAnswerLatex": "$a = 4\\text{ m/s}^2$"
      },
      {
        "level": "EXAMEN",
        "title": "Aceleración con frenado (trampa de signo)",
        "problemLatex": "Un ciclista va a $10\\text{ m/s}$ y frena hasta $4\\text{ m/s}$ en $2\\text{ s}$. ¿Cuál es su aceleración?",
        "stepsLatex": [
          "Identificamos: $v_0 = 10\\text{ m/s}$, $v_f = 4\\text{ m/s}$, $t = 2\\text{ s}$.",
          "Aplicamos la fórmula: $$a = \\frac{v_f - v_0}{t}$$",
          "Reemplazamos: $$a = \\frac{4 - 10}{2} = \\frac{-6}{2} = -3\\text{ m/s}^2$$",
          "El signo negativo indica que la velocidad disminuye (frenado)."
        ],
        "finalAnswerLatex": "$a = -3\\text{ m/s}^2$ (frenando)"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir velocidad con aceleración",
      "wrongLatex": "Decir que un auto que va a $12\\text{ m/s}$ tiene aceleración de $12\\text{ m/s}^2$.",
      "rightTitle": "Forma correcta: calcular el cambio de velocidad entre el tiempo",
      "rightLatex": "Si pasa de $0$ a $12\\text{ m/s}$ en $3\\text{ s}$, entonces $a = \\frac{12-0}{3} = 4\\text{ m/s}^2$.",
      "whyItHappens": "Es común pensar que la velocidad y la aceleración son lo mismo porque ambas usan metros y segundos. Pero la aceleración es el cambio de velocidad por segundo. Fíjate en las unidades: $\\text{m/s}$ vs $\\text{m/s}^2$. Si divides velocidad entre tiempo, obtienes aceleración."
    },
    "miniCheck": {
      "prompt": "⚡ Si un auto acelera a $2\\text{ m/s}^2$, ¿cuánto aumenta su velocidad cada segundo?",
      "options": [
        "$2\\text{ m/s}$",
        "$2\\text{ m/s}^2$",
        "$4\\text{ m/s}$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! La aceleración de $2\\text{ m/s}^2$ significa que cada segundo la velocidad sube $2\\text{ m/s}$.",
      "retryFeedback": "Casi. Recuerda: la aceleración te dice cuántos m/s cambia la velocidad en cada segundo. Si es $2\\text{ m/s}^2$, entonces cada segundo suma $2\\text{ m/s}$ a la velocidad."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Un móvil pasa de $5\\text{ m/s}$ a $15\\text{ m/s}$ en $4\\text{ s}$. ¿Cuál es su aceleración?",
        "options": [
          "$2.5\\text{ m/s}^2$",
          "$5\\text{ m/s}^2$",
          "$10\\text{ m/s}^2$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $a = \\frac{15-5}{4} = \\frac{10}{4} = 2.5\\text{ m/s}^2$.",
        "retryFeedback": "Revisa la fórmula: $a = \\frac{v_f - v_0}{t}$. Resta las velocidades y divide entre el tiempo."
      }
    ],
    "funSuccessMessages": [
      "¡Eres un crack de la aceleración!",
      "¡Sigue así, vas volando!",
      "¡Perfecto! Ahora dominas el cambio de velocidad."
    ],
    "funErrorMessages": [
      "Tranquilo, la aceleración es como subir el volumen: paso a paso.",
      "No pasa nada, repasemos juntos: velocidad es m/s, aceleración es m/s²."
    ]
  },
  "tema-niv-fis-mruv": {
    "topicId": "tema-niv-fis-mruv",
    "realWorldHook": "Cuando un trufi arranca en la avenida y acelera, o cuando una moto sale de la línea de partida, necesitas saber a qué velocidad irá después de unos segundos. En Bolivia, los choferes calculan mentalmente cuánto acelerar para alcanzar a subir una cuesta o para frenar a tiempo antes de un bache.",
    "comic": {
      "mateoAsk": "Profe, si un auto parte del reposo y acelera a 4 m/s² durante 3 segundos, ¿cómo sé a qué velocidad va al final? ¿Multiplico nomás 4 por 3?",
      "profeExplain": "¡Casi, Mateo! Multiplicar 4 por 3 te da el **salto** de velocidad: 12 m/s. Pero como partió del reposo (v₀ = 0), la velocidad final es exactamente ese salto: v_f = 0 + 4·3 = 12 m/s. Es como tu alcancía: empiezas con 0 bolivianos y cada segundo metes 4 bolivianos; en 3 segundos tienes 12 bolivianos. Si ya tuvieras algo de plata al inicio, se lo sumas.",
      "mateoAha": "¡Ah! Entonces la velocidad final es la que tenía al principio más lo que ganó acelerando. ¡Fácil!"
    },
    "visualDiagramUrl": "svg://physics-motion?mode=mruv&v=0+%E2%86%92+12+m%2Fs&t=3+s&d=4+m%2Fs%C2%B2",
    "visualDiagramCaption": "Velocidad final: partiendo del reposo con a = 4 m/s² durante 3 s, alcanza vf = 12 m/s.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: entender la fórmula",
        "title": "La regla de oro: $v_f = v_0 + a \\cdot t$",
        "detail": "Esta fórmula dice que la **velocidad final** ($v_f$) es igual a la **velocidad inicial** ($v_0$) más el **cambio de velocidad** que produce la aceleración ($a$) durante el tiempo ($t$).\nCada símbolo representa una magnitud física: $v_f$ y $v_0$ se miden en metros por segundo (m/s), $a$ en metros por segundo al cuadrado (m/s²) y $t$ en segundos (s)."
      },
      {
        "badge": "2️⃣ Paso clave: identificar los datos",
        "title": "¿Qué me dan y qué me piden?",
        "detail": "Antes de calcular, escribe lo que conoces: $v_0$, $a$ y $t$. Lo que te piden es $v_f$.\nSi el problema dice \"parte del reposo\", entonces $v_0 = 0$.\nSi no lo dice, busca la velocidad inicial en el enunciado."
      },
      {
        "badge": "3️⃣ Paso clave: calcular el salto de velocidad",
        "title": "Multiplica aceleración por tiempo: $a \\cdot t$",
        "detail": "El producto $a \\cdot t$ te da cuántos m/s de velocidad gana (o pierde) el móvil en ese tiempo.\nPor ejemplo, si $a = 4\\,\\text{m/s}^2$ y $t = 3\\,\\text{s}$, entonces $a \\cdot t = 4 \\cdot 3 = 12\\,\\text{m/s}$.\nEse es el **cambio** de velocidad."
      },
      {
        "badge": "4️⃣ Paso clave: sumar la velocidad inicial",
        "title": "Suma $v_0$ al cambio: $v_f = v_0 + a \\cdot t$",
        "detail": "Ahora suma la velocidad inicial al cambio que calculaste.\nSi $v_0 = 0$, entonces $v_f = 0 + 12 = 12\\,\\text{m/s}$.\nSi $v_0$ no es cero, por ejemplo $v_0 = 5\\,\\text{m/s}$, entonces $v_f = 5 + 12 = 17\\,\\text{m/s}$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Auto que parte del reposo",
        "problemLatex": "Un auto parte del reposo con una aceleración de $4\\,\\text{m/s}^2$ durante $3\\,\\text{s}$. ¿Cuál es su velocidad final?",
        "stepsLatex": [
          "Datos: $v_0 = 0\\,\\text{m/s}$, $a = 4\\,\\text{m/s}^2$, $t = 3\\,\\text{s}$.",
          "Calculamos el cambio de velocidad: $a \\cdot t = 4 \\cdot 3 = 12\\,\\text{m/s}$.",
          "Aplicamos la fórmula: $v_f = v_0 + a \\cdot t = 0 + 12 = 12\\,\\text{m/s}$."
        ],
        "finalAnswerLatex": "$v_f = 12\\,\\text{m/s}$"
      },
      {
        "level": "EXAMEN",
        "title": "Moto que ya venía con velocidad",
        "problemLatex": "Una moto que viaja a $5\\,\\text{m/s}$ acelera a $2\\,\\text{m/s}^2$ durante $6\\,\\text{s}$. ¿A qué velocidad termina?",
        "stepsLatex": [
          "Datos: $v_0 = 5\\,\\text{m/s}$, $a = 2\\,\\text{m/s}^2$, $t = 6\\,\\text{s}$.",
          "Cambio de velocidad: $a \\cdot t = 2 \\cdot 6 = 12\\,\\text{m/s}$.",
          "Velocidad final: $v_f = v_0 + a \\cdot t = 5 + 12 = 17\\,\\text{m/s}$."
        ],
        "finalAnswerLatex": "$v_f = 17\\,\\text{m/s}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: olvidar la velocidad inicial",
      "wrongLatex": "Si un móvil parte con $v_0 = 5\\,\\text{m/s}$ y acelera a $2\\,\\text{m/s}^2$ por $6\\,\\text{s}$, calcular solo $a \\cdot t = 2 \\cdot 6 = 12\\,\\text{m/s}$ y decir que $v_f = 12\\,\\text{m/s}$.",
      "rightTitle": "Forma correcta: sumar $v_0$",
      "rightLatex": "$v_f = v_0 + a \\cdot t = 5 + 2 \\cdot 6 = 5 + 12 = 17\\,\\text{m/s}$.",
      "whyItHappens": "Es fácil olvidar la velocidad inicial cuando el problema no dice \"parte del reposo\". Para evitarlo, siempre escribe los datos y pregúntate: ¿ya venía con velocidad? Si sí, súmala."
    },
    "miniCheck": {
      "prompt": "⚡ Si un ciclista parte del reposo y acelera a $3\\,\\text{m/s}^2$ durante $4\\,\\text{s}$, ¿cuál es su velocidad final?",
      "options": [
        "$12\\,\\text{m/s}$",
        "$7\\,\\text{m/s}$",
        "$0\\,\\text{m/s}$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! $v_f = 0 + 3 \\cdot 4 = 12\\,\\text{m/s}$. Multiplicaste aceleración por tiempo y sumaste la velocidad inicial (que era cero).",
      "retryFeedback": "Casi. Recuerda: $v_f = v_0 + a \\cdot t$. Si parte del reposo, $v_0 = 0$, así que solo multiplica $3 \\cdot 4$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Un tren que viaja a $10\\,\\text{m/s}$ acelera a $2\\,\\text{m/s}^2$ durante $5\\,\\text{s}$. ¿Cuál es su velocidad final?",
        "options": [
          "$10\\,\\text{m/s}$",
          "$20\\,\\text{m/s}$",
          "$12\\,\\text{m/s}$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $v_f = 10 + 2 \\cdot 5 = 10 + 10 = 20\\,\\text{m/s}$. No olvidaste sumar la velocidad inicial.",
        "retryFeedback": "Revisa: $v_f = v_0 + a \\cdot t$. Aquí $v_0 = 10$, $a = 2$, $t = 5$. Calcula $2 \\cdot 5$ y luego suma 10."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas la fórmula de velocidad final.",
      "¡Genial! Ahora puedes calcular la velocidad de cualquier móvil que acelera.",
      "¡Lo lograste! Sigue así, campeón."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa los pasos y vuelve a intentarlo. ¡Tú puedes!",
      "Casi lo tienes. Recuerda sumar la velocidad inicial si no es cero. ¡Sigue practicando!"
    ]
  },
  "tema-niv-fis-mruv-distancia": {
    "topicId": "tema-niv-fis-mruv-distancia",
    "realWorldHook": "Cuando un trufi arranca en la avenida y va acelerando, no avanza lo mismo en el primer segundo que en el tercero. Para saber cuántos metros recorre mientras acelera, usamos una fórmula especial: $d = v_0 t + \\frac{1}{2} a t^2$. ¡Así puedes calcular desde cuánto avanza un auto hasta cuánto sube un ascensor!",
    "comic": {
      "mateoAsk": "Profe, si un auto parte del reposo y acelera a 4 m/s² durante 3 segundos, ¿puedo usar $d = v \\cdot t$? Pero no sé qué velocidad poner si va cambiando...",
      "profeExplain": "¡Buena pregunta, Mateo! Como la velocidad cambia, no podemos usar $d = v \\cdot t$ directamente. Usamos la fórmula $d = v_0 t + \\frac{1}{2} a t^2$. En nuestro gráfico, el auto parte del reposo ($v_0 = 0$), acelera a $a = 4\\,\\text{m/s}^2$ durante $t = 3\\,\\text{s}$. Entonces: $$d = \\frac{1}{2} \\cdot 4 \\cdot (3^2) = 2 \\cdot 9 = 18\\,\\text{m}$$. ¡Avanza 18 metros!",
      "mateoAha": "¡Ah! Entonces el $\\frac{1}{2}$ y el $t^2$ son clave. ¡Ya entendí!"
    },
    "visualDiagramUrl": "svg://physics-motion?mode=mruv&v=a+%3D+4+m%2Fs%C2%B2&t=3+s&d=18+m",
    "visualDiagramCaption": "Distancia acelerada: con a = 4 m/s² y t = 3 s desde el reposo, d = ½(4)(3²) = 18 m.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: La fórmula del MRUV",
        "title": "Distancia con aceleración constante: $d = v_0 t + \\frac{1}{2} a t^2$",
        "detail": "Cuando un objeto acelera, su velocidad cambia cada segundo.\nPor eso la distancia no es simplemente velocidad por tiempo.\nLa fórmula incluye $v_0$ (velocidad inicial), $a$ (aceleración) y $t$ (tiempo).\n**Si parte del reposo, $v_0 = 0$, la fórmula se simplifica a $d = \\frac{1}{2} a t^2$.**"
      },
      {
        "badge": "2️⃣ Paso clave: Identificar los datos",
        "title": "¿Qué nos dan y qué nos piden?",
        "detail": "En el ejemplo del gráfico: $v_0 = 0$ (parte del reposo), $a = 4\\,\\text{m/s}^2$, $t = 3\\,\\text{s}$.\nNos piden la distancia $d$.\n**Siempre anota los datos con sus unidades para no confundirte.**"
      },
      {
        "badge": "3️⃣ Paso clave: Sustituir y calcular",
        "title": "Aplicar la fórmula paso a paso",
        "detail": "Como $v_0 = 0$, usamos $d = \\frac{1}{2} a t^2$.\nSustituimos: $d = \\frac{1}{2} \\cdot 4 \\cdot (3)^2$.\nPrimero el cuadrado: $3^2 = 9$.\nLuego multiplicamos: $\\frac{1}{2} \\cdot 4 = 2$.\nFinalmente: $d = 2 \\cdot 9 = 18\\,\\text{m}$.\n**El resultado es 18 metros.**"
      },
      {
        "badge": "4️⃣ Paso clave: Interpretar el resultado",
        "title": "¿Qué significa 18 m?",
        "detail": "En 3 segundos, el auto recorrió 18 metros.\nEso es como cruzar una cancha de fútbol sala (que mide unos 20 m).\n**La distancia aumenta más rápido que el tiempo porque la velocidad va creciendo.**"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: Auto que acelera desde el reposo",
        "problemLatex": "Un auto parte del reposo con aceleración $a = 2\\,\\text{m/s}^2$ durante $t = 5\\,\\text{s}$. ¿Cuántos metros recorre?",
        "stepsLatex": [
          "Datos: $v_0 = 0$, $a = 2\\,\\text{m/s}^2$, $t = 5\\,\\text{s}$.",
          "Fórmula: $d = \\frac{1}{2} a t^2$.",
          "Sustituimos: $d = \\frac{1}{2} \\cdot 2 \\cdot (5)^2$.",
          "Calculamos: $5^2 = 25$, $\\frac{1}{2} \\cdot 2 = 1$, entonces $d = 1 \\cdot 25 = 25\\,\\text{m}$."
        ],
        "finalAnswerLatex": "$d = 25\\,\\text{m}$"
      },
      {
        "level": "EXAMEN",
        "title": "Ejemplo examen: Auto que ya venía con velocidad",
        "problemLatex": "Un auto viaja a $v_0 = 10\\,\\text{m/s}$ y acelera a $a = 3\\,\\text{m/s}^2$ durante $t = 4\\,\\text{s}$. ¿Cuántos metros recorre?",
        "stepsLatex": [
          "Datos: $v_0 = 10\\,\\text{m/s}$, $a = 3\\,\\text{m/s}^2$, $t = 4\\,\\text{s}$.",
          "Fórmula completa: $d = v_0 t + \\frac{1}{2} a t^2$.",
          "Sustituimos: $d = 10 \\cdot 4 + \\frac{1}{2} \\cdot 3 \\cdot (4)^2$.",
          "Calculamos: $10 \\cdot 4 = 40$; $4^2 = 16$; $\\frac{1}{2} \\cdot 3 \\cdot 16 = 1.5 \\cdot 16 = 24$.",
          "Sumamos: $d = 40 + 24 = 64\\,\\text{m}$."
        ],
        "finalAnswerLatex": "$d = 64\\,\\text{m}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: olvidar el $\\frac{1}{2}$ o el $t^2$",
      "wrongLatex": "Con $a = 4\\,\\text{m/s}^2$ y $t = 3\\,\\text{s}$ desde el reposo, calcular $d = 4 \\cdot 3^2 = 36\\,\\text{m}$ (olvidó dividir entre 2). O calcular $d = \\frac{1}{2} \\cdot 4 \\cdot 3 = 6\\,\\text{m}$ (olvidó elevar al cuadrado).",
      "rightTitle": "Forma correcta",
      "rightLatex": "$d = \\frac{1}{2} \\cdot 4 \\cdot (3)^2 = 2 \\cdot 9 = 18\\,\\text{m}$.",
      "whyItHappens": "Es común olvidar el $\\frac{1}{2}$ porque parece un detalle pequeño, o olvidar elevar al cuadrado porque estamos apurados. **Siempre escribe la fórmula completa y sustituye con calma, verificando cada operación.**"
    },
    "miniCheck": {
      "prompt": "⚡ Si un objeto parte del reposo y acelera a $6\\,\\text{m/s}^2$ durante $2\\,\\text{s}$, ¿cuál es la distancia?",
      "options": [
        "$d = 12\\,\\text{m}$",
        "$d = 24\\,\\text{m}$",
        "$d = 6\\,\\text{m}$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! $d = \\frac{1}{2} \\cdot 6 \\cdot (2)^2 = 3 \\cdot 4 = 12\\,\\text{m}$. ¡Muy bien!",
      "retryFeedback": "Casi. Recuerda usar $d = \\frac{1}{2} a t^2$ y elevar el tiempo al cuadrado. Inténtalo de nuevo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Un ciclista parte del reposo y acelera a $2\\,\\text{m/s}^2$ durante $4\\,\\text{s}$. ¿Cuántos metros recorre?",
        "options": [
          "$8\\,\\text{m}$",
          "$16\\,\\text{m}$",
          "$32\\,\\text{m}$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! $d = \\frac{1}{2} \\cdot 2 \\cdot (4)^2 = 1 \\cdot 16 = 16\\,\\text{m}$.",
        "retryFeedback": "Revisa: $d = \\frac{1}{2} a t^2$. Sustituye $a=2$, $t=4$ y calcula con calma."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la distancia acelerada.",
      "¡Eres un crack del MRUV!",
      "¡Sigue así, cada vez lo haces mejor!"
    ],
    "funErrorMessages": [
      "No te preocupes, los errores nos ayudan a aprender. Revisa la fórmula y vuelve a intentar.",
      "¡Tú puedes! Solo recuerda el $\\frac{1}{2}$ y el $t^2$. Inténtalo otra vez."
    ]
  },
  "tema-niv-fis-mruv-frenado": {
    "topicId": "tema-niv-fis-mruv-frenado",
    "realWorldHook": "Cuando viajas en un minibús por la avenida en La Paz y el chofer frena de golpe porque el semáforo cambió a rojo, sientes cómo tu cuerpo se va hacia adelante. Eso pasa porque el vehículo está desacelerando: su velocidad disminuye cada segundo hasta llegar a cero. Entender el frenado te ayuda a calcular cuánto tiempo y distancia necesita un auto para detenerse y así evitar accidentes.",
    "comic": {
      "mateoAsk": "Profe, si un auto va a 20 m/s y frena con aceleración de 5 m/s², ¿por qué no sumamos la aceleración a la velocidad? ¿No debería ir más rápido?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira, cuando frenas, la aceleración va en contra del movimiento, por eso tiene signo negativo. Es como si cada segundo le quitaras velocidad al auto. En el gráfico ves que empieza a 20 m/s y pierde 5 m/s cada segundo: en el primer segundo baja a 15 m/s, luego a 10 m/s, después a 5 m/s y al cuarto segundo llega a 0 m/s. Por eso usamos la fórmula $v_f = v_0 - a \\cdot t$. Si reemplazas: $0 = 20 - 5 \\cdot t$, despejas $t = \\frac{20}{5} = 4$ segundos. ¡Exacto, como en el gráfico!",
      "mateoAha": "¡Ah! Entonces la aceleración negativa es como un freno que le resta velocidad cada segundo, y por eso el tiempo se calcula dividiendo la velocidad inicial entre la aceleración. ¡Ya entendí!"
    },
    "visualDiagramUrl": "svg://physics-motion?mode=mruv&v=20+%E2%86%92+0+m%2Fs&t=4+s&d=-5+m%2Fs%C2%B2",
    "visualDiagramCaption": "Frenado: si vas a 20 m/s y pierdes 5 m/s cada segundo, te detienes en t = 4 s.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Entiende qué es frenar",
        "title": "Aceleración negativa: $a$ va en contra del movimiento",
        "detail": "Cuando un auto frena, su velocidad **disminuye** con el tiempo.\nLa aceleración se define como el cambio de velocidad entre el tiempo: $a = \\frac{v_f - v_0}{t}$.\nSi frena, $v_f$ es menor que $v_0$, entonces $a$ resulta **negativa**.\nPor eso en las fórmulas usamos el signo menos: $v_f = v_0 - a \\cdot t$ (donde $a$ es el valor positivo de la desaceleración)."
      },
      {
        "badge": "2️⃣ Fórmula clave del frenado",
        "title": "Velocidad final después de frenar: $v_f = v_0 - a \\cdot t$",
        "detail": "Esta fórmula te dice la velocidad que tendrá el móvil después de un tiempo $t$ frenando con desaceleración $a$.\n$v_0$ es la velocidad inicial (positiva).\n$a$ es la magnitud de la desaceleración (positiva).\nEl signo menos indica que **restamos** velocidad cada segundo."
      },
      {
        "badge": "3️⃣ Tiempo para detenerse por completo",
        "title": "Cuando $v_f = 0$: $t = \\frac{v_0}{a}$",
        "detail": "Si el auto frena hasta detenerse, la velocidad final es cero: $v_f = 0$.\nReemplazamos en la fórmula: $0 = v_0 - a \\cdot t$.\nDespejamos $t$: $a \\cdot t = v_0$ → $t = \\frac{v_0}{a}$.\nAsí calculas el **tiempo de frenado** con solo dividir la velocidad inicial entre la desaceleración."
      },
      {
        "badge": "4️⃣ Distancia recorrida al frenar",
        "title": "Distancia hasta detenerse: $d = v_0 \\cdot t - \\frac{1}{2} a \\cdot t^2$",
        "detail": "Si quieres saber cuántos metros avanza el auto mientras frena, usas la fórmula de posición para MRUV.\n$d = v_0 \\cdot t - \\frac{1}{2} a \\cdot t^2$ (con signo menos porque la aceleración se opone).\nTambién puedes usar la fórmula sin tiempo: $v_f^2 = v_0^2 - 2 a \\cdot d$.\nCuando $v_f = 0$: $0 = v_0^2 - 2 a \\cdot d$ → $d = \\frac{v_0^2}{2a}$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Frenado sencillo",
        "problemLatex": "Un auto viaja a $v_0 = 20\\text{ m/s}$ y frena con una desaceleración de $a = 5\\text{ m/s}^2$. ¿Cuánto tiempo tarda en detenerse?",
        "stepsLatex": [
          "Identificamos los datos: $v_0 = 20\\text{ m/s}$, $a = 5\\text{ m/s}^2$, $v_f = 0$ (se detiene).",
          "Usamos la fórmula del tiempo de frenado: $t = \\frac{v_0}{a}$.",
          "Reemplazamos: $t = \\frac{20}{5} = 4\\text{ s}$."
        ],
        "finalAnswerLatex": "El auto tarda $4\\text{ s}$ en detenerse."
      },
      {
        "level": "EXAMEN",
        "title": "Frenado con distancia",
        "problemLatex": "Un ciclista va a $v_0 = 12\\text{ m/s}$ y frena con $a = 3\\text{ m/s}^2$. ¿Qué distancia recorre antes de detenerse?",
        "stepsLatex": [
          "Datos: $v_0 = 12\\text{ m/s}$, $a = 3\\text{ m/s}^2$, $v_f = 0$.",
          "Calculamos el tiempo de frenado: $t = \\frac{v_0}{a} = \\frac{12}{3} = 4\\text{ s}$.",
          "Usamos la fórmula de distancia: $d = v_0 \\cdot t - \\frac{1}{2} a \\cdot t^2$.",
          "Reemplazamos: $d = 12 \\cdot 4 - \\frac{1}{2} \\cdot 3 \\cdot (4)^2$.",
          "Resolvemos: $d = 48 - \\frac{1}{2} \\cdot 3 \\cdot 16 = 48 - 24 = 24\\text{ m}$.",
          "También se puede usar $d = \\frac{v_0^2}{2a} = \\frac{12^2}{2 \\cdot 3} = \\frac{144}{6} = 24\\text{ m}$."
        ],
        "finalAnswerLatex": "El ciclista recorre $24\\text{ m}$ antes de detenerse."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: sumar la aceleración",
      "wrongLatex": "Si un auto va a $20\\text{ m/s}$ y frena con $a=5\\text{ m/s}^2$, algunos escriben: $v_f = 20 + 5 \\cdot t$. Luego para $v_f=0$: $0 = 20 + 5t$ → $t = -4\\text{ s}$ (¡imposible!).",
      "rightTitle": "Forma correcta: restar la aceleración",
      "rightLatex": "La aceleración va en contra del movimiento, entonces: $v_f = 20 - 5 \\cdot t$. Para $v_f=0$: $0 = 20 - 5t$ → $5t = 20$ → $t = 4\\text{ s}$.",
      "whyItHappens": "Es común olvidar que al frenar la aceleración es negativa. Para evitarlo, pregúntate: ¿la velocidad está aumentando o disminuyendo? Si disminuye, usa el signo menos en la fórmula."
    },
    "miniCheck": {
      "prompt": "⚡ Si un móvil viaja a $v_0 = 30\\text{ m/s}$ y frena con $a = 6\\text{ m/s}^2$, ¿cuánto tiempo tarda en detenerse?",
      "options": [
        "5 s",
        "6 s",
        "4 s"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! Usaste $t = \\frac{v_0}{a} = \\frac{30}{6} = 5\\text{ s}$.",
      "retryFeedback": "Casi. Recuerda la fórmula: $t = \\frac{v_0}{a}$. Divide $30$ entre $6$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Un auto va a $v_0 = 15\\text{ m/s}$ y frena con $a = 3\\text{ m/s}^2$. ¿Qué distancia recorre hasta detenerse?",
        "options": [
          "37.5 m",
          "45 m",
          "30 m"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Usaste $d = \\frac{v_0^2}{2a} = \\frac{15^2}{2 \\cdot 3} = \\frac{225}{6} = 37.5\\text{ m}$.",
        "retryFeedback": "Pista: primero calcula el tiempo o usa la fórmula $d = \\frac{v_0^2}{2a}$."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas el frenado en MRUV.",
      "¡Genial! Ahora puedes calcular tiempos y distancias de frenado.",
      "¡Muy bien! Sigue así, la física es como andar en bici."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la fórmula y los signos. ¡Inténtalo de nuevo!",
      "Los errores son parte del aprendizaje. Vuelve a leer el paso y verás que es fácil."
    ]
  },
  "tema-niv-fis-caida-libre": {
    "topicId": "tema-niv-fis-caida-libre",
    "realWorldHook": "Cuando dejas caer una pelota desde el techo de tu casa o cuando un albañil suelta un ladrillo desde lo alto de una obra, ocurre una caída libre. Entender estas fórmulas te ayuda a calcular, por ejemplo, desde qué altura cayó una maceta si escuchaste el golpe 2 segundos después, o a qué velocidad impacta un objeto que se deja caer desde un edificio en Bolivia.",
    "comic": {
      "mateoAsk": "Profe, si suelto una piedra desde una torre, ¿cómo puedo saber qué altura tiene la torre si solo cronometro el tiempo que tarda en caer?",
      "profeExplain": "¡Buena pregunta, Mateo! En caída libre, la Tierra le regala a la piedra $10\\,\\text{m/s}$ de velocidad extra por cada segundo que cae. Si la piedra cae durante $3\\,\\text{s}$, su velocidad final es $v_f = 10 \\cdot 3 = 30\\,\\text{m/s}$. Y la altura recorrida no es simplemente velocidad por tiempo, porque la velocidad va aumentando. La fórmula correcta es $h = \\frac{1}{2} g t^2 = 5t^2$. Para $t = 3\\,\\text{s}$, $h = 5 \\cdot (3^2) = 5 \\cdot 9 = 45\\,\\text{m}$. ¡Así que la torre tiene $45\\,\\text{m}$ de altura!",
      "mateoAha": "¡Ah! Entonces la altura se calcula con $5t^2$, no con $10t$. ¡Ya entendí!"
    },
    "visualDiagramUrl": "svg://physics-motion?mode=fall&v=10+m%2Fs%C2%B2&t=3+s&d=45+m",
    "visualDiagramCaption": "En 3 s de caída libre (g = 10 m/s²), el objeto cae h = 45 m.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Aceleración constante",
        "title": "En caída libre, la aceleración es $g = 10\\,\\text{m/s}^2$",
        "detail": "La gravedad de la Tierra atrae a todos los objetos hacia abajo con la misma aceleración, sin importar su masa.\nEn Bolivia, para simplificar, usamos $g = 10\\,\\text{m/s}^2$.\nEsto significa que **cada segundo, la velocidad aumenta en $10\\,\\text{m/s}$**."
      },
      {
        "badge": "2️⃣ Paso clave: Velocidad final",
        "title": "Velocidad final: $v_f = g \\cdot t$",
        "detail": "Si el objeto parte del reposo ($v_0 = 0$), su velocidad después de un tiempo $t$ es:\n$$v_f = g \\cdot t$$\nPor ejemplo, si $t = 3\\,\\text{s}$, entonces $v_f = 10 \\cdot 3 = 30\\,\\text{m/s}$.\n**La velocidad aumenta linealmente con el tiempo**."
      },
      {
        "badge": "3️⃣ Paso clave: Altura recorrida",
        "title": "Altura: $h = \\frac{1}{2} g t^2 = 5t^2$",
        "detail": "La distancia recorrida no es $v \\cdot t$ porque la velocidad cambia. Se usa la fórmula de MRUV:\n$$h = v_0 t + \\frac{1}{2} g t^2$$\nComo $v_0 = 0$, queda:\n$$h = \\frac{1}{2} g t^2 = 5t^2$$\nPara $t = 3\\,\\text{s}$: $h = 5 \\cdot (3^2) = 5 \\cdot 9 = 45\\,\\text{m}$."
      },
      {
        "badge": "4️⃣ Paso clave: Relación entre $h$ y $v_f$",
        "title": "Ecuación útil: $v_f^2 = 2gh$",
        "detail": "Si no tienes el tiempo, puedes relacionar velocidad y altura:\n$$v_f^2 = 2gh$$\nDespejando $h$: $h = \\frac{v_f^2}{2g}$.\nPor ejemplo, si $v_f = 30\\,\\text{m/s}$, $h = \\frac{30^2}{2 \\cdot 10} = \\frac{900}{20} = 45\\,\\text{m}$.\n**Esta fórmula es muy útil en exámenes**."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Cálculo de altura y velocidad",
        "problemLatex": "Se suelta una pelota desde una ventana y tarda $2\\,\\text{s}$ en llegar al suelo. Calcula la altura de la ventana y la velocidad con que impacta. Usa $g = 10\\,\\text{m/s}^2$.",
        "stepsLatex": [
          "Datos: $t = 2\\,\\text{s}$, $g = 10\\,\\text{m/s}^2$, $v_0 = 0$.",
          "Altura: $h = 5t^2 = 5 \\cdot (2^2) = 5 \\cdot 4 = 20\\,\\text{m}$.",
          "Velocidad final: $v_f = g \\cdot t = 10 \\cdot 2 = 20\\,\\text{m/s}$."
        ],
        "finalAnswerLatex": "$h = 20\\,\\text{m}$, $v_f = 20\\,\\text{m/s}$"
      },
      {
        "level": "EXAMEN",
        "title": "Tiempo de caída desde una altura conocida",
        "problemLatex": "Un objeto se deja caer desde una altura de $80\\,\\text{m}$. ¿Cuánto tiempo tarda en llegar al suelo y con qué velocidad impacta? ($g = 10\\,\\text{m/s}^2$)",
        "stepsLatex": [
          "Usamos $h = 5t^2$: $80 = 5t^2$.",
          "Despejamos $t^2$: $t^2 = \\frac{80}{5} = 16$.",
          "Entonces $t = \\sqrt{16} = 4\\,\\text{s}$.",
          "Velocidad final: $v_f = g \\cdot t = 10 \\cdot 4 = 40\\,\\text{m/s}$."
        ],
        "finalAnswerLatex": "$t = 4\\,\\text{s}$, $v_f = 40\\,\\text{m/s}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: usar $h = g \\cdot t$",
      "wrongLatex": "Para $t = 3\\,\\text{s}$: $h = 10 \\cdot 3 = 30\\,\\text{m}$ (incorrecto).",
      "rightTitle": "Forma correcta: $h = 5t^2$",
      "rightLatex": "Para $t = 3\\,\\text{s}$: $h = 5 \\cdot (3^2) = 45\\,\\text{m}$ (correcto).",
      "whyItHappens": "Es común olvidar que la velocidad cambia y que la distancia depende del cuadrado del tiempo. La fórmula $h = g \\cdot t$ solo daría la distancia si la velocidad fuera constante, pero en caída libre la velocidad aumenta. **Siempre usa $h = 5t^2$**."
    },
    "miniCheck": {
      "prompt": "⚡ Si un objeto cae libremente durante $4\\,\\text{s}$, ¿cuál es su velocidad final? ($g = 10\\,\\text{m/s}^2$)",
      "options": [
        "$20\\,\\text{m/s}$",
        "$40\\,\\text{m/s}$",
        "$80\\,\\text{m/s}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! $v_f = g \\cdot t = 10 \\cdot 4 = 40\\,\\text{m/s}$.",
      "retryFeedback": "Recuerda: la velocidad aumenta $10\\,\\text{m/s}$ por cada segundo. Multiplica $10$ por el tiempo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué altura recorre un objeto en caída libre durante $2\\,\\text{s}$? ($g = 10\\,\\text{m/s}^2$)",
        "options": [
          "$10\\,\\text{m}$",
          "$20\\,\\text{m}$",
          "$40\\,\\text{m}$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $h = 5t^2 = 5 \\cdot (2^2) = 5 \\cdot 4 = 20\\,\\text{m}$.",
        "retryFeedback": "Usa la fórmula $h = 5t^2$. Eleva el tiempo al cuadrado y multiplica por 5."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas la caída libre.",
      "¡Genial! Sigue así, vas muy bien.",
      "¡Perfecto! Ahora puedes calcular alturas y velocidades."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la fórmula y vuelve a intentarlo.",
      "Casi lo tienes, recuerda que la altura usa $t^2$ y se divide entre 2."
    ]
  },
  "tema-niv-fis-tiro-vert": {
    "topicId": "tema-niv-fis-tiro-vert",
    "realWorldHook": "Cuando lanzas una pelota al aire en el patio del colegio, o cuando un jugador de fútbol hace un saque de arco, la pelota sube y baja. Saber cuánto tiempo tarda en subir y en volver es clave para atraparla o calcular dónde caerá. En Bolivia, hasta en el fútbol de la calle usamos esta física sin darnos cuenta.",
    "comic": {
      "mateoAsk": "Profe, si lanzo una pelota hacia arriba con 30 m/s, ¿cuánto tarda en subir y cuánto en volver a mi mano? ¿Es el mismo tiempo?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira, la gravedad le quita velocidad a la pelota: cada segundo le resta 10 m/s. Si empieza con 30 m/s, después de 1 segundo tiene 20 m/s, luego 10 m/s, y a los 3 segundos se queda con 0 m/s justo en la cima. Ese es el tiempo de subida: $t_s = \\frac{30}{10} = 3\\text{ s}$. Como la bajada es simétrica, tarda otros 3 segundos en caer, así que el tiempo total de vuelo es $6\\text{ s}$. Es como subir una cuesta pagando peaje de 10 m/s cada segundo; cuando se acaba la velocidad, empieza la bajada.",
      "mateoAha": "¡Ah! Entonces el tiempo de vuelo es el doble del tiempo de subida: 6 segundos en total. ¡Ya entendí!"
    },
    "visualDiagramUrl": "svg://physics-motion?mode=up&v=30+m%2Fs&t=3+s&d=6+s+vuelo",
    "visualDiagramCaption": "Lanzado hacia arriba con v₀ = 30 m/s, sube en ts = 3 s y su tiempo total de vuelo es 6 s.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: entender la gravedad",
        "title": "La gravedad resta $10\\text{ m/s}$ cada segundo",
        "detail": "En la Tierra, la gravedad $g \\approx 10\\text{ m/s}^2$ (para cálculos escolares).\nEso significa que **cada segundo**, la velocidad hacia arriba disminuye en $10\\text{ m/s}$.\nSi lanzas con $v_0 = 30\\text{ m/s}$, después de 1 s tiene $20\\text{ m/s}$, a los 2 s tiene $10\\text{ m/s}$, y a los 3 s tiene $0\\text{ m/s}$."
      },
      {
        "badge": "2️⃣ Paso clave: tiempo de subida",
        "title": "Fórmula del tiempo de subida: $t_s = \\frac{v_0}{g}$",
        "detail": "El tiempo que tarda en llegar a la cima (donde $v = 0$) se calcula dividiendo la velocidad inicial entre la gravedad.\n$$t_s = \\frac{v_0}{g}$$\nCon $v_0 = 30\\text{ m/s}$ y $g = 10\\text{ m/s}^2$:\n$$t_s = \\frac{30}{10} = 3\\text{ s}$$\n**El tiempo de subida es 3 segundos.**"
      },
      {
        "badge": "3️⃣ Paso clave: tiempo total de vuelo",
        "title": "El tiempo de vuelo es el doble: $t_{\\text{vuelo}} = 2 \\cdot t_s$",
        "detail": "Como la pelota sube y baja con la misma gravedad, la bajada es simétrica: tarda lo mismo en subir que en bajar.\nPor eso, el tiempo total de vuelo es:\n$$t_{\\text{vuelo}} = 2 \\cdot t_s$$\n$$t_{\\text{vuelo}} = 2 \\times 3 = 6\\text{ s}$$\n**La pelota tarda 6 segundos en volver a tu mano.**"
      },
      {
        "badge": "4️⃣ Paso clave: verificar con la lógica",
        "title": "¿Por qué es simétrico?",
        "detail": "Imagina que lanzas la pelota y la grabas en video. Si lo reproduces al revés, la bajada se ve igual que la subida pero al revés.\nLa gravedad actúa igual hacia abajo en ambos tramos, así que **el tiempo de subida y el de bajada son iguales**.\nPor eso $t_{\\text{vuelo}} = 2 \\cdot t_s$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Lanzamiento con 20 m/s",
        "problemLatex": "Se lanza una pelota hacia arriba con $v_0 = 20\\text{ m/s}$. Calcula el tiempo de subida y el tiempo total de vuelo. Usa $g = 10\\text{ m/s}^2$.",
        "stepsLatex": [
          "Paso 1: Identificar datos: $v_0 = 20\\text{ m/s}$, $g = 10\\text{ m/s}^2$.",
          "Paso 2: Calcular tiempo de subida: $t_s = \\frac{v_0}{g} = \\frac{20}{10} = 2\\text{ s}$.",
          "Paso 3: Calcular tiempo de vuelo: $t_{\\text{vuelo}} = 2 \\cdot t_s = 2 \\times 2 = 4\\text{ s}$."
        ],
        "finalAnswerLatex": "$t_s = 2\\text{ s}$, $t_{\\text{vuelo}} = 4\\text{ s}$"
      },
      {
        "level": "EXAMEN",
        "title": "Trampa: confundir tiempo de subida con tiempo de vuelo",
        "problemLatex": "Un estudiante lanza una piedra hacia arriba con $v_0 = 40\\text{ m/s}$. Él dice que la piedra tarda $4\\text{ s}$ en volver a su mano. ¿Es correcto? Calcula el tiempo de subida y el tiempo total de vuelo. Usa $g = 10\\text{ m/s}^2$.",
        "stepsLatex": [
          "Paso 1: Calcular tiempo de subida: $t_s = \\frac{40}{10} = 4\\text{ s}$.",
          "Paso 2: El tiempo de vuelo es el doble: $t_{\\text{vuelo}} = 2 \\times 4 = 8\\text{ s}$.",
          "Paso 3: El estudiante confundió $t_s$ con $t_{\\text{vuelo}}$. La piedra tarda $8\\text{ s}$ en volver, no $4\\text{ s}$."
        ],
        "finalAnswerLatex": "No es correcto. $t_s = 4\\text{ s}$, $t_{\\text{vuelo}} = 8\\text{ s}$."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: usar $t_s$ como tiempo total",
      "wrongLatex": "Si $v_0 = 30\\text{ m/s}$, entonces $t_{\\text{vuelo}} = \\frac{30}{10} = 3\\text{ s}$ (incorrecto).",
      "rightTitle": "Forma correcta: multiplicar por 2",
      "rightLatex": "Si $v_0 = 30\\text{ m/s}$, $t_s = \\frac{30}{10} = 3\\text{ s}$, y $t_{\\text{vuelo}} = 2 \\times 3 = 6\\text{ s}$.",
      "whyItHappens": "Es fácil olvidar que la pelota también debe bajar. La fórmula $t_s = v_0/g$ solo da el tiempo de subida. Para el tiempo total, hay que duplicarlo. Siempre pregúntate: ¿me piden solo subir o subir y bajar?"
    },
    "miniCheck": {
      "prompt": "⚡ Si lanzas una pelota con $v_0 = 50\\text{ m/s}$, ¿cuál es el tiempo de subida? (usa $g = 10\\text{ m/s}^2$)",
      "options": [
        "$5\\text{ s}$",
        "$10\\text{ s}$",
        "$2.5\\text{ s}$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! $t_s = 50/10 = 5\\text{ s}$. Ese es el tiempo para llegar a la cima.",
      "retryFeedback": "Casi. Recuerda: divide la velocidad inicial entre 10. $50 \\div 10 = 5$. ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si una pelota tarda $4\\text{ s}$ en subir, ¿cuánto tarda en total en volver al suelo?",
        "options": [
          "$4\\text{ s}$",
          "$8\\text{ s}$",
          "$2\\text{ s}$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! El tiempo total es el doble del tiempo de subida: $2 \\times 4 = 8\\text{ s}$.",
        "retryFeedback": "Piensa: si subir tarda 4 s, bajar también tarda 4 s. Entonces el total es 4 + 4 = 8 s. ¡Tú puedes!"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas el tiro vertical.",
      "¡Eres un crack de la física!",
      "¡Sigue así, cada vez lo haces mejor!"
    ],
    "funErrorMessages": [
      "No te preocupes, equivocarse es parte de aprender. ¡Inténtalo otra vez!",
      "Casi lo tienes. Revisa la fórmula y vuelve a probar."
    ]
  },
  "tema-niv-fis-tiro-altura": {
    "topicId": "tema-niv-fis-tiro-altura",
    "realWorldHook": "Cuando pateas un balón hacia arriba en la cancha del barrio, o cuando lanzas una piedra al aire, te has preguntado ¿hasta qué altura subirá? En Bolivia, los jóvenes juegan fútbol y básquetbol, y entender la altura máxima ayuda a predecir dónde caerá la pelota. También los ingenieros usan esto para diseñar fuentes de agua o calcular la trayectoria de cohetes experimentales.",
    "comic": {
      "mateoAsk": "Profe, si lanzo una pelota hacia arriba con velocidad de 30 m/s, ¿cómo sé qué altura máxima alcanza? ¿Es solo multiplicar velocidad por tiempo?",
      "profeExplain": "¡Buena pregunta, Mateo! No es solo multiplicar. Imagina que la pelota sube frenando por la gravedad. La fórmula es $h_{\\max} = \\frac{v_0^2}{2g}$. Con $v_0 = 30\\text{ m/s}$ y $g = 10\\text{ m/s}^2$, tenemos $2g = 20$. Entonces $h_{\\max} = \\frac{30^2}{20} = \\frac{900}{20} = 45\\text{ m}$. ¡Como ves, la velocidad va al cuadrado! Por eso, si pateas más fuerte, la altura crece muchísimo.",
      "mateoAha": "¡Ah! Entonces elevo la velocidad al cuadrado y divido entre 20. ¡Con 30 m/s llega a 45 metros, casi como un edificio de 15 pisos!"
    },
    "visualDiagramUrl": "svg://physics-motion?mode=up&v=30+m%2Fs&t=3+s&d=45+m",
    "visualDiagramCaption": "Altura máxima: con v₀ = 30 m/s, alcanza h máx = 30² ÷ 20 = 45 m.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Entiende el movimiento",
        "title": "¿Qué es el tiro vertical?",
        "detail": "Cuando lanzas algo hacia arriba, la gravedad lo frena hasta que se detiene en el punto más alto.\nEn ese instante, su velocidad es $0\\text{ m/s}$.\nLa altura máxima es la distancia desde el punto de lanzamiento hasta ese punto más alto."
      },
      {
        "badge": "2️⃣ La fórmula clave",
        "title": "Fórmula de altura máxima: $h_{\\max} = \\frac{v_0^2}{2g}$",
        "detail": "La velocidad inicial $v_0$ se eleva al cuadrado.\nLa gravedad $g$ en Bolivia la tomamos como $10\\text{ m/s}^2$ para simplificar.\nEntonces $2g = 20\\text{ m/s}^2$.\nPor eso la regla de oro es: $h_{\\max} = \\frac{v_0^2}{20}$."
      },
      {
        "badge": "3️⃣ Aplica con números",
        "title": "Ejemplo: $v_0 = 30\\text{ m/s}$",
        "detail": "Primero eleva al cuadrado: $30^2 = 900$.\nLuego divide entre 20: $\\frac{900}{20} = 45$.\nLa altura máxima es $45\\text{ m}$.\n¡Eso es como lanzar una pelota desde la plaza y que llegue a la azotea de un edificio de 15 pisos!"
      },
      {
        "badge": "4️⃣ Cuidado con la trampa",
        "title": "Errores comunes",
        "detail": "No olvides elevar $v_0$ al cuadrado: $30^2$ no es $30$.\nNo dividas entre $10$; debe ser entre $20$ porque es $2g$.\nSi divides entre 10 obtendrías $90\\text{ m}$, que es el doble y ¡incorrecto!"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Altura máxima con velocidad inicial de 20 m/s",
        "problemLatex": "Se lanza una pelota hacia arriba con $v_0 = 20\\text{ m/s}$. ¿Cuál es su altura máxima? Usa $g = 10\\text{ m/s}^2$.",
        "stepsLatex": [
          "Identifica la fórmula: $h_{\\max} = \\frac{v_0^2}{2g}$",
          "Sustituye $v_0 = 20$ y $2g = 20$: $h_{\\max} = \\frac{20^2}{20}$",
          "Calcula $20^2 = 400$ y divide: $\\frac{400}{20} = 20$"
        ],
        "finalAnswerLatex": "$h_{\\max} = 20\\text{ m}$"
      },
      {
        "level": "EXAMEN",
        "title": "Altura máxima con velocidad inicial de 25 m/s y trampa",
        "problemLatex": "Un estudiante lanza una piedra hacia arriba con $v_0 = 25\\text{ m/s}$. Si por error divide entre $g$ en lugar de $2g$, ¿qué altura obtendría? ¿Cuál es la altura correcta?",
        "stepsLatex": [
          "Cálculo erróneo: $h_{\\text{error}} = \\frac{25^2}{10} = \\frac{625}{10} = 62.5\\text{ m}$",
          "Cálculo correcto: $h_{\\max} = \\frac{25^2}{20} = \\frac{625}{20} = 31.25\\text{ m}$",
          "La altura correcta es $31.25\\text{ m}$, no $62.5\\text{ m}$."
        ],
        "finalAnswerLatex": "Altura correcta: $31.25\\text{ m}$; altura errónea: $62.5\\text{ m}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: dividir entre $g$ en vez de $2g$",
      "wrongLatex": "Con $v_0 = 30\\text{ m/s}$: $h = \\frac{30^2}{10} = \\frac{900}{10} = 90\\text{ m}$ (incorrecto)",
      "rightTitle": "Forma correcta: dividir entre $2g$",
      "rightLatex": "Con $v_0 = 30\\text{ m/s}$: $h_{\\max} = \\frac{30^2}{20} = \\frac{900}{20} = 45\\text{ m}$ (correcto)",
      "whyItHappens": "Es fácil olvidar el factor 2 porque la fórmula de energía cinética tiene $\\frac{1}{2}$, pero aquí la gravedad aparece como $2g$ al despejar. Recuerda: la regla de oro es dividir entre 20, no entre 10."
    },
    "miniCheck": {
      "prompt": "⚡ Si lanzas una pelota con $v_0 = 10\\text{ m/s}$, ¿cuál es su altura máxima? (Usa $g = 10\\text{ m/s}^2$)",
      "options": [
        "$5\\text{ m}$",
        "$10\\text{ m}$",
        "$20\\text{ m}$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! $h_{\\max} = \\frac{10^2}{20} = \\frac{100}{20} = 5\\text{ m}$. ¡Muy bien!",
      "retryFeedback": "Casi. Recuerda elevar $10$ al cuadrado y dividir entre $20$. $10^2 = 100$, y $100 \\div 20 = 5$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué pasa con la altura máxima si duplicas la velocidad inicial?",
        "options": [
          "Se duplica",
          "Se cuadruplica",
          "Se mantiene igual"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! Como la velocidad va al cuadrado, al duplicarla, la altura se multiplica por 4.",
        "retryFeedback": "Piensa: si $v_0$ se duplica, $v_0^2$ se multiplica por 4. Por eso la altura se cuadruplica."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la altura máxima.",
      "¡Eres un crack de la física!",
      "¡Sigue así, cada vez más alto!"
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la fórmula y vuelve a intentar.",
      "¡Tranquilo! La práctica te hará experto."
    ]
  },
  "tema-niv-fis-parabolico": {
    "topicId": "tema-niv-fis-parabolico",
    "realWorldHook": "Cuando pateas una pelota desde una mesa o cuando un avión suelta una caja de ayuda, el movimiento es horizontal al inicio y luego cae. En Bolivia, los niños juegan a lanzar piedritas al río desde un puente y ven cómo avanzan mientras caen. ¡Es física en acción!",
    "comic": {
      "mateoAsk": "Profe, si lanzo una pelota horizontalmente desde una mesa, ¿por qué no cae justo debajo de mi mano? ¿Acaso el aire la empuja?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: la pelota sale con $v_x = 15\\,\\text{m/s}$ y en $2\\,\\text{s}$ avanza $x = 30\\,\\text{m}$ mientras cae por la gravedad. Es como caminar mirando al frente mientras sueltas una moneda: la moneda cae al suelo pero sigue avanzando contigo. En el eje X no hay gravedad, así que avanza parejo (MRU); en el eje Y cae libremente.",
      "mateoAha": "¡Ah! Entonces la gravedad solo afecta la caída, no el avance horizontal. ¡Por eso la pelota no cae justo debajo!"
    },
    "visualDiagramUrl": "svg://projectile-motion?v0=15+m%2Fs&angle=0&h=30+m",
    "visualDiagramCaption": "Tiro horizontal: sale a vx = 15 m/s y en 2 s avanza x = 30 m mientras cae por la gravedad.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Separar los ejes",
        "title": "En tiro horizontal, el movimiento se separa en dos ejes independientes: $X$ y $Y$.",
        "detail": "En el eje $X$ no hay gravedad, así que la velocidad horizontal $v_x$ es constante (MRU).\nEn el eje $Y$ la gravedad actúa, así que es caída libre con aceleración $g = 9.8\\,\\text{m/s}^2$ (aproximamos a $10\\,\\text{m/s}^2$).\n**Cada eje se calcula por separado** y luego se combinan si es necesario."
      },
      {
        "badge": "2️⃣ Paso clave: Ecuaciones de cada eje",
        "title": "Eje $X$: $x = v_x \\cdot t$ \\quad Eje $Y$: $h = \\frac{1}{2} g t^2 \\approx 5t^2$",
        "detail": "Para el eje $X$: la distancia horizontal es velocidad horizontal por tiempo.\nPara el eje $Y$: la altura de caída es $5t^2$ (usando $g \\approx 10\\,\\text{m/s}^2$).\n**Ojo**: en $Y$ la velocidad inicial vertical es cero porque sale horizontalmente."
      },
      {
        "badge": "3️⃣ Paso clave: Tiempo compartido",
        "title": "El tiempo $t$ es el mismo para ambos ejes.",
        "detail": "La pelota tarda lo mismo en avanzar horizontalmente que en caer.\nSi conocemos la altura $h$, podemos hallar $t$ con $h = 5t^2$ y luego usar ese $t$ en $x = v_x \\cdot t$.\n**El tiempo es el puente entre los dos ejes**."
      },
      {
        "badge": "4️⃣ Paso clave: Ejemplo del gráfico",
        "title": "Con $v_x = 15\\,\\text{m/s}$ y $t = 2\\,\\text{s}$: $x = 15 \\times 2 = 30\\,\\text{m}$",
        "detail": "En $2\\,\\text{s}$, la pelota avanza $30\\,\\text{m}$ horizontalmente.\nMientras tanto, cae una altura $h = 5(2)^2 = 20\\,\\text{m}$.\n**Así se ve en el gráfico**: la trayectoria es una curva llamada parábola."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Cálculo de distancia horizontal",
        "problemLatex": "Una pelota sale horizontalmente de una mesa con $v_x = 10\\,\\text{m/s}$. Si tarda $3\\,\\text{s}$ en caer, ¿qué distancia horizontal recorre?",
        "stepsLatex": [
          "Datos: $v_x = 10\\,\\text{m/s}$, $t = 3\\,\\text{s}$.",
          "Fórmula: $x = v_x \\cdot t$.",
          "Sustituyendo: $x = 10 \\times 3 = 30\\,\\text{m}$."
        ],
        "finalAnswerLatex": "$x = 30\\,\\text{m}$"
      },
      {
        "level": "EXAMEN",
        "title": "Altura de caída y tiempo",
        "problemLatex": "Un avión vuela horizontalmente a $v_x = 100\\,\\text{m/s}$ y suelta una caja desde $h = 500\\,\\text{m}$. ¿Cuánto tiempo tarda en caer y qué distancia horizontal recorre? (Usa $g = 10\\,\\text{m/s}^2$).",
        "stepsLatex": [
          "Para el eje Y: $h = 5t^2$.",
          "Sustituyendo: $500 = 5t^2$.",
          "Despejando: $t^2 = 100 \\Rightarrow t = 10\\,\\text{s}$.",
          "Para el eje X: $x = v_x \\cdot t = 100 \\times 10 = 1000\\,\\text{m}$."
        ],
        "finalAnswerLatex": "$t = 10\\,\\text{s}$, $x = 1000\\,\\text{m}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: incluir gravedad en el eje X",
      "wrongLatex": "Calcular $x = v_x t + \\frac{1}{2} g t^2$ (¡INCORRECTO!)",
      "rightTitle": "Forma correcta: en X no hay gravedad",
      "rightLatex": "$x = v_x \\cdot t$ (sin término de aceleración)",
      "whyItHappens": "A veces confundimos porque en caída libre usamos $\\frac{1}{2}gt^2$, pero eso es solo para el eje Y. En el eje X la velocidad es constante, no hay aceleración. **Recuerda**: la gravedad solo actúa verticalmente."
    },
    "miniCheck": {
      "prompt": "⚡ En un tiro horizontal, ¿qué tipo de movimiento tiene el eje X?",
      "options": [
        "MRU (velocidad constante)",
        "MRUA (aceleración constante)",
        "Caída libre"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! En el eje X no hay gravedad, así que la velocidad horizontal es constante: MRU.",
      "retryFeedback": "Casi. Piensa: ¿la gravedad actúa hacia adelante? No, solo hacia abajo. Entonces en X no hay aceleración."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si una pelota sale horizontalmente con $v_x = 20\\,\\text{m/s}$ y cae durante $4\\,\\text{s}$, ¿cuánto avanza horizontalmente?",
        "options": [
          "$80\\,\\text{m}$",
          "$40\\,\\text{m}$",
          "$20\\,\\text{m}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $x = v_x \\cdot t = 20 \\times 4 = 80\\,\\text{m}$.",
        "retryFeedback": "Revisa la fórmula: $x = v_x \\cdot t$. Multiplica $20 \\times 4$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas el tiro horizontal.",
      "¡Eres un crack de la física!",
      "¡Sigue así, cada vez lo haces mejor!"
    ],
    "funErrorMessages": [
      "No te preocupes, revisa los pasos y vuelve a intentarlo.",
      "Los errores son parte del aprendizaje, ¡sigue adelante!"
    ]
  },
  "tema-niv-fis-parabolico-oblicuo": {
    "topicId": "tema-niv-fis-parabolico-oblicuo",
    "realWorldHook": "Cuando un jugador de fútbol patea un tiro libre o cuando lanzas una piedra al río, el balón o la piedra siguen una trayectoria curva llamada tiro parabólico oblicuo. En Bolivia, verás esto en cada partido de fútbol en el estadio Hernando Siles o cuando alguien lanza una pelota en el parque. Entender cómo separar la velocidad inicial en dos partes te ayuda a predecir dónde caerá el balón y si entrará al arco.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué cuando pateo el balón con fuerza y ángulo, a veces va muy alto y otras veces muy lejos? ¿No debería ir siempre igual si pateo con la misma fuerza?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira, cuando pateas con una velocidad inicial de $v_0 = 20\\text{ m/s}$ a un ángulo de $30^\\circ$, esa velocidad se divide en dos: una parte empuja hacia adelante, la cancha, y otra hacia arriba, el cielo. La parte hacia adelante es $v_x = v_0 \\cos 30^\\circ$ y la parte hacia arriba es $v_y = v_0 \\sin 30^\\circ$. Como $\\sin 30^\\circ = 0.5$, entonces $v_y = 20 \\times 0.5 = 10\\text{ m/s}$. Esa es la velocidad con la que sube. La gravedad le quita $10\\text{ m/s}$ cada segundo, así que sube durante $1\\text{ s}$ y luego baja. Por eso el balón sigue una curva: hacia adelante va siempre a la misma velocidad, pero hacia arriba frena y luego acelera hacia abajo.",
      "mateoAha": "¡Ah! Entonces la velocidad total no es la que uso para todo, sino que tengo que separarla en horizontal y vertical. ¡Por eso a veces va más lejos o más alto según el ángulo!"
    },
    "visualDiagramUrl": "svg://projectile-motion?v0=20+m%2Fs&angle=30&h=h_max",
    "visualDiagramCaption": "Tiro oblicuo: con v₀ = 20 m/s a 30°, vy = 20·sen(30°) = 10 m/s y sube en 1 s.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Separar la velocidad inicial",
        "title": "La velocidad inicial $v_0$ se descompone en $v_x$ y $v_y$",
        "detail": "Imagina que la velocidad inicial es una flecha inclinada. Esa flecha se puede ver como la suma de dos flechas: una horizontal y otra vertical.\nLa flecha horizontal es $v_x = v_0 \\cos\\theta$ y la vertical es $v_y = v_0 \\sin\\theta$.\n**Siempre** usa el coseno para lo horizontal y el seno para lo vertical."
      },
      {
        "badge": "2️⃣ Paso clave: Movimiento horizontal (MRU)",
        "title": "En horizontal, la velocidad $v_x$ es constante",
        "detail": "Una vez que separas $v_x$, esta no cambia porque no hay aceleración horizontal (ignoramos el aire).\nEntonces, la distancia horizontal se calcula como en MRU: $x = v_x \\cdot t$.\n**La $v_x$ es la que determina qué tan lejos llega el balón**."
      },
      {
        "badge": "3️⃣ Paso clave: Movimiento vertical (Tiro Vertical)",
        "title": "En vertical, la velocidad $v_y$ cambia por la gravedad",
        "detail": "La parte vertical se comporta como un tiro vertical: la gravedad ($g = 10\\text{ m/s}^2$) frena la subida y luego acelera la bajada.\nEl tiempo de subida se calcula con $t_s = \\frac{v_y}{g}$.\n**La $v_y$ es la que determina la altura máxima y el tiempo que el balón está en el aire**."
      },
      {
        "badge": "4️⃣ Paso clave: Tiempo total y alcance",
        "title": "El tiempo total es el doble del tiempo de subida (si parte y llega al mismo nivel)",
        "detail": "Si el balón sale y cae al mismo nivel, el tiempo total es $t_{\\text{total}} = 2 \\cdot t_s$.\nEl alcance horizontal máximo es $x_{\\text{max}} = v_x \\cdot t_{\\text{total}}$.\n**Así, con $v_0 = 20\\text{ m/s}$ y $\\theta = 30^\\circ$, $v_y = 10\\text{ m/s}$, $t_s = 1\\text{ s}$, entonces $t_{\\text{total}} = 2\\text{ s}$ y $v_x = 20 \\cos 30^\\circ \\approx 17.32\\text{ m/s}$, así que $x_{\\text{max}} \\approx 34.64\\text{ m}$**."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Separar velocidad inicial",
        "problemLatex": "Un balón se patea con $v_0 = 20\\text{ m/s}$ a un ángulo de $30^\\circ$. Calcula $v_x$ y $v_y$.",
        "stepsLatex": [
          "Identificamos: $v_0 = 20\\text{ m/s}$, $\\theta = 30^\\circ$.",
          "Usamos $v_x = v_0 \\cos\\theta = 20 \\cdot \\cos 30^\\circ = 20 \\cdot 0.866 \\approx 17.32\\text{ m/s}$.",
          "Usamos $v_y = v_0 \\sin\\theta = 20 \\cdot \\sin 30^\\circ = 20 \\cdot 0.5 = 10\\text{ m/s}$."
        ],
        "finalAnswerLatex": "$v_x \\approx 17.32\\text{ m/s}$, $v_y = 10\\text{ m/s}$."
      },
      {
        "level": "EXAMEN",
        "title": "Tiempo de vuelo y alcance",
        "problemLatex": "Con los datos del ejemplo anterior ($v_0 = 20\\text{ m/s}$, $\\theta = 30^\\circ$), calcula el tiempo total de vuelo y el alcance horizontal máximo. Usa $g = 10\\text{ m/s}^2$.",
        "stepsLatex": [
          "Ya tenemos $v_y = 10\\text{ m/s}$ y $v_x \\approx 17.32\\text{ m/s}$.",
          "Tiempo de subida: $t_s = \\frac{v_y}{g} = \\frac{10}{10} = 1\\text{ s}$.",
          "Tiempo total: $t_{\\text{total}} = 2 \\cdot t_s = 2\\text{ s}$.",
          "Alcance horizontal: $x_{\\text{max}} = v_x \\cdot t_{\\text{total}} = 17.32 \\cdot 2 \\approx 34.64\\text{ m}$."
        ],
        "finalAnswerLatex": "$t_{\\text{total}} = 2\\text{ s}$, $x_{\\text{max}} \\approx 34.64\\text{ m}$."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: usar $v_0$ directamente",
      "wrongLatex": "Calcular el tiempo de subida como $t_s = \\frac{v_0}{g} = \\frac{20}{10} = 2\\text{ s}$ (incorrecto).",
      "rightTitle": "Forma correcta: usar $v_y$",
      "rightLatex": "$v_y = v_0 \\sin\\theta = 20 \\cdot 0.5 = 10\\text{ m/s}$, entonces $t_s = \\frac{v_y}{g} = \\frac{10}{10} = 1\\text{ s}$.",
      "whyItHappens": "Es común olvidar que la velocidad inicial está inclinada y que solo la componente vertical influye en el tiempo de subida. Para evitar el error, siempre separa primero $v_x$ y $v_y$ usando coseno y seno."
    },
    "miniCheck": {
      "prompt": "⚡ Si un balón se patea con $v_0 = 20\\text{ m/s}$ a $30^\\circ$, ¿cuál es su velocidad vertical inicial $v_y$?",
      "options": [
        "$v_y = 20\\text{ m/s}$",
        "$v_y = 10\\text{ m/s}$",
        "$v_y = 17.32\\text{ m/s}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! $v_y = v_0 \\sin\\theta = 20 \\cdot 0.5 = 10\\text{ m/s}$. Esa es la parte que sube.",
      "retryFeedback": "Casi. Recuerda que $v_y$ se calcula con el seno del ángulo: $v_y = v_0 \\sin\\theta$. Prueba de nuevo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Con $v_y = 10\\text{ m/s}$ y $g = 10\\text{ m/s}^2$, ¿cuánto tiempo tarda el balón en alcanzar su altura máxima?",
        "options": [
          "$t_s = 0.5\\text{ s}$",
          "$t_s = 1\\text{ s}$",
          "$t_s = 2\\text{ s}$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $t_s = \\frac{v_y}{g} = \\frac{10}{10} = 1\\text{ s}$. Ese es el tiempo de subida.",
        "retryFeedback": "Revisa la fórmula: $t_s = \\frac{v_y}{g}$. Sustituye $v_y = 10$ y $g = 10$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la separación de la velocidad inicial.",
      "¡Eso es! Ahora puedes predecir la trayectoria de cualquier balón.",
      "¡Perfecto! Sigue así, cada vez lo haces mejor."
    ],
    "funErrorMessages": [
      "No te preocupes, es normal confundirse al principio. Vuelve a revisar el paso de separar $v_x$ y $v_y$.",
      "Casi lo tienes. Recuerda que el seno se usa para la vertical y el coseno para la horizontal."
    ]
  },
  "tema-niv-fis-estatica": {
    "topicId": "tema-niv-fis-estatica",
    "realWorldHook": "Cuando cuelgas una mochila de 6 kg en una cuerda, la cuerda debe aguantar exactamente 60 N para que no caiga. En los mercados de Bolivia, cuando pesas 1 kg de arroz en una balanza, estás midiendo masa, pero el peso que siente la balanza es de 10 N. ¡La estática está en todas partes!",
    "comic": {
      "mateoAsk": "Profe, si un bloque tiene masa de 6 kg, ¿por qué a veces dicen que pesa 60 N y otras veces 6 kg? ¡Me confundo!",
      "profeExplain": "Mira, Mateo, es como cuando compras 1 kg de arroz en el mercado: la masa es 1 kg, pero el peso que sientes al levantarlo es de 10 N porque la Tierra lo atrae con esa fuerza. En el gráfico, el bloque de 6 kg cuelga en reposo: su peso es $W = 60\\,\\text{N}$ hacia abajo, y la cuerda lo jala hacia arriba con una tensión $T = 60\\,\\text{N}$. Como está quieto, las fuerzas se equilibran: $\\sum F = 0$. ¡La masa es 6 kg, pero el peso y la tensión son 60 N!",
      "mateoAha": "¡Ah! Entonces la masa es cuánta materia hay (6 kg) y el peso es la fuerza con que la Tierra la atrae (60 N). ¡Son diferentes!"
    },
    "visualDiagramUrl": "svg://physics-free-body?m=6+kg&w=W+%3D+60+N&up=T+%3D+60+N",
    "visualDiagramCaption": "Bloque de 6 kg en reposo: su peso es W = 60 N y la tensión T lo equilibra con 60 N.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Masa vs. Peso",
        "title": "La masa es la cantidad de materia; el peso es la fuerza gravitacional: $W = m \\cdot g$",
        "detail": "La **masa** ($m$) se mide en kilogramos (kg) y no cambia aunque viajes a la Luna.\nEl **peso** ($W$) es la fuerza con que la Tierra atrae al objeto y se mide en Newtons (N).\nEn Bolivia, usamos $g = 10\\,\\text{m/s}^2$ para simplificar.\nAsí, un bloque de $6\\,\\text{kg}$ tiene un peso de $W = 6 \\times 10 = 60\\,\\text{N}$."
      },
      {
        "badge": "2️⃣ Fuerza Normal",
        "title": "La fuerza normal ($N$) es la que ejerce una superficie hacia arriba, perpendicular a ella.",
        "detail": "Cuando un objeto está sobre una mesa, la mesa empuja hacia arriba con una fuerza **normal** $N$.\nSi el objeto está en reposo sobre una superficie horizontal y no hay otras fuerzas verticales, entonces $N = W$.\nPor ejemplo, si el bloque de $6\\,\\text{kg}$ está sobre una mesa, $N = 60\\,\\text{N}$ hacia arriba."
      },
      {
        "badge": "3️⃣ Tensión",
        "title": "La tensión ($T$) es la fuerza que ejerce una cuerda o cable, siempre jalando.",
        "detail": "Si el bloque de $6\\,\\text{kg}$ cuelga de una cuerda en reposo, la cuerda ejerce una **tensión** $T$ hacia arriba.\nPara que esté en equilibrio, $T$ debe igualar al peso: $T = W = 60\\,\\text{N}$.\nAsí, la cuerda jala hacia arriba con $60\\,\\text{N}$ y el peso jala hacia abajo con $60\\,\\text{N}$."
      },
      {
        "badge": "4️⃣ Equilibrio: $\\sum F = 0$",
        "title": "En equilibrio, la suma de todas las fuerzas es cero: $\\sum F = 0$.",
        "detail": "Esto significa que las fuerzas hacia arriba igualan a las fuerzas hacia abajo, y las fuerzas hacia la derecha igualan a las de la izquierda.\nPara el bloque colgando: $T - W = 0 \\Rightarrow T = W = 60\\,\\text{N}$.\nPara el bloque sobre mesa: $N - W = 0 \\Rightarrow N = W = 60\\,\\text{N}$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Peso de un objeto",
        "problemLatex": "Un bloque tiene masa $m = 6\\,\\text{kg}$. Calcula su peso en Newtons usando $g = 10\\,\\text{m/s}^2$.",
        "stepsLatex": [
          "Fórmula: $W = m \\cdot g$",
          "Sustituimos: $W = 6\\,\\text{kg} \\times 10\\,\\text{m/s}^2$",
          "Multiplicamos: $W = 60\\,\\text{N}$"
        ],
        "finalAnswerLatex": "$W = 60\\,\\text{N}$"
      },
      {
        "level": "EXAMEN",
        "title": "Tensión en equilibrio",
        "problemLatex": "Un bloque de $6\\,\\text{kg}$ cuelga en reposo de una cuerda. ¿Cuál es la tensión en la cuerda? ($g = 10\\,\\text{m/s}^2$)",
        "stepsLatex": [
          "El bloque está en equilibrio, así que $\\sum F = 0$.",
          "Fuerzas verticales: tensión $T$ hacia arriba y peso $W$ hacia abajo.",
          "Ecuación: $T - W = 0 \\Rightarrow T = W$.",
          "Calculamos el peso: $W = m \\cdot g = 6 \\times 10 = 60\\,\\text{N}$.",
          "Por lo tanto, $T = 60\\,\\text{N}$."
        ],
        "finalAnswerLatex": "$T = 60\\,\\text{N}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir masa con peso",
      "wrongLatex": "Si preguntan por el peso o la tensión, responder $6\\,\\text{kg}$ o $6\\,\\text{N}$.",
      "rightTitle": "Forma correcta: usar $W = m \\cdot g$",
      "rightLatex": "Para $m = 6\\,\\text{kg}$ y $g = 10\\,\\text{m/s}^2$, $W = 60\\,\\text{N}$. La tensión en equilibrio es $T = 60\\,\\text{N}$.",
      "whyItHappens": "Es común pensar que la masa y el peso son lo mismo porque en la vida diaria decimos 'pesa 6 kg'. Pero en Física, la masa es en kg y el peso es en Newtons. Recuerda: el peso es una fuerza y se calcula con $W = m \\cdot g$."
    },
    "miniCheck": {
      "prompt": "⚡ Si un objeto tiene masa de $2\\,\\text{kg}$, ¿cuál es su peso en la Tierra? ($g = 10\\,\\text{m/s}^2$)",
      "options": [
        "$2\\,\\text{N}$",
        "$20\\,\\text{N}$",
        "$0.2\\,\\text{N}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! $W = m \\cdot g = 2 \\times 10 = 20\\,\\text{N}$. La masa es 2 kg, pero el peso es 20 N.",
      "retryFeedback": "Casi. Recuerda multiplicar la masa por $g$: $2 \\times 10 = 20$. ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Un bloque de $3\\,\\text{kg}$ está sobre una mesa horizontal. ¿Cuál es la fuerza normal que ejerce la mesa? ($g = 10\\,\\text{m/s}^2$)",
        "options": [
          "$3\\,\\text{N}$",
          "$30\\,\\text{N}$",
          "$0\\,\\text{N}$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! La fuerza normal iguala al peso: $N = W = 3 \\times 10 = 30\\,\\text{N}$.",
        "retryFeedback": "Pista: la mesa empuja hacia arriba con una fuerza igual al peso. Calcula $W = 3 \\times 10 = 30\\,\\text{N}$. ¡Tú puedes!"
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas masa vs. peso.",
      "¡Genial! La estática no tiene secretos para ti.",
      "¡Sigue así! Cada vez entiendes mejor el equilibrio."
    ],
    "funErrorMessages": [
      "No te preocupes, es normal confundirse al principio. ¡Repasa el paso 1 y verás!",
      "¡Ánimo! La masa y el peso son diferentes, pero con práctica lo recordarás."
    ]
  },
  "tema-niv-fis-dinamica": {
    "topicId": "tema-niv-fis-dinamica",
    "realWorldHook": "Cuando empujas un carrito de supermercado en el mercado de La Paz, sientes que si va lleno cuesta más moverlo que si está vacío. También cuando viajas en un micro lleno, el motor hace más fuerza para acelerar. ¡La Segunda Ley de Newton explica por qué!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué cuando empujo mi carrito lleno de papas me cuesta más avanzar que cuando está vacío?",
      "profeExplain": "¡Exacto, Mateo! Esa es la Segunda Ley de Newton. Mira el gráfico: tenemos una fuerza neta de $24\\,\\text{N}$ empujando un carrito de $4\\,\\text{kg}$. La aceleración se calcula dividiendo la fuerza entre la masa: $$a = \\frac{F}{m} = \\frac{24}{4} = 6\\,\\text{m/s}^2$$. Si el carrito estuviera más lleno, su masa sería mayor y la aceleración sería menor. Es como empujar un carrito vacío: acelera mucho más rápido que uno lleno.",
      "mateoAha": "¡Ah! Entonces a mayor masa, menor aceleración si la fuerza es la misma. ¡Tiene sentido!"
    },
    "visualDiagramUrl": "svg://physics-free-body?m=4+kg&w=40+N&up=F+%3D+24+N&mu=a+%3D+6+m%2Fs%C2%B2",
    "visualDiagramCaption": "Fuerza neta F = 24 N sobre m = 4 kg produce aceleración a = 6 m/s².",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Fuerza neta",
        "title": "La fuerza neta es la suma de todas las fuerzas",
        "detail": "La **fuerza neta** ($F_{\\text{neta}}$) es el resultado de sumar todas las fuerzas que actúan sobre un objeto, considerando su dirección.\nSi empujas hacia la derecha con $24\\,\\text{N}$ y no hay otras fuerzas, la fuerza neta es $24\\,\\text{N}$.\nSi hay fricción, por ejemplo de $4\\,\\text{N}$ hacia la izquierda, la fuerza neta sería $24 - 4 = 20\\,\\text{N}$."
      },
      {
        "badge": "2️⃣ Paso clave: Masa",
        "title": "La masa es la cantidad de materia y se mide en kg",
        "detail": "La **masa** ($m$) es cuánta materia tiene un objeto. Se mide en kilogramos ($\\text{kg}$).\nEn el gráfico, la masa es $4\\,\\text{kg}$.\nMás masa significa más inercia: cuesta más cambiar su movimiento."
      },
      {
        "badge": "3️⃣ Paso clave: Aceleración",
        "title": "La aceleración es el cambio de velocidad y se mide en $\\text{m/s}^2$",
        "detail": "La **aceleración** ($a$) indica cuánto cambia la velocidad en cada segundo. Se mide en metros por segundo al cuadrado ($\\text{m/s}^2$).\nEn el gráfico, la aceleración es $6\\,\\text{m/s}^2$.\nEso significa que cada segundo, la velocidad aumenta en $6\\,\\text{m/s}$."
      },
      {
        "badge": "4️⃣ Paso clave: Fórmula",
        "title": "Segunda Ley de Newton: $F_{\\text{neta}} = m \\cdot a$",
        "detail": "La fórmula relaciona fuerza neta, masa y aceleración:\n$$F_{\\text{neta}} = m \\cdot a$$\nPara encontrar la aceleración, despejamos:\n$$a = \\frac{F_{\\text{neta}}}{m}$$\nEn el gráfico: $a = \\frac{24}{4} = 6\\,\\text{m/s}^2$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Calcular aceleración con fuerza neta y masa",
        "problemLatex": "Un carrito de $4\\,\\text{kg}$ recibe una fuerza neta de $24\\,\\text{N}$. ¿Cuál es su aceleración?",
        "stepsLatex": [
          "Identificamos los datos: $F_{\\text{neta}} = 24\\,\\text{N}$, $m = 4\\,\\text{kg}$.",
          "Usamos la fórmula despejada: $a = \\frac{F_{\\text{neta}}}{m}$.",
          "Sustituimos: $a = \\frac{24}{4} = 6\\,\\text{m/s}^2$."
        ],
        "finalAnswerLatex": "$a = 6\\,\\text{m/s}^2$"
      },
      {
        "level": "EXAMEN",
        "title": "Calcular fuerza neta a partir de masa y aceleración",
        "problemLatex": "Un carrito de $4\\,\\text{kg}$ acelera a $6\\,\\text{m/s}^2$. ¿Cuál es la fuerza neta que actúa sobre él?",
        "stepsLatex": [
          "Identificamos los datos: $m = 4\\,\\text{kg}$, $a = 6\\,\\text{m/s}^2$.",
          "Usamos la fórmula: $F_{\\text{neta}} = m \\cdot a$.",
          "Sustituimos: $F_{\\text{neta}} = 4 \\cdot 6 = 24\\,\\text{N}$."
        ],
        "finalAnswerLatex": "$F_{\\text{neta}} = 24\\,\\text{N}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: multiplicar fuerza por masa",
      "wrongLatex": "Si $F = 24\\,\\text{N}$ y $m = 4\\,\\text{kg}$, un error común es hacer $a = F \\cdot m = 24 \\cdot 4 = 96\\,\\text{m/s}^2$. ¡Incorrecto!",
      "rightTitle": "Forma correcta: dividir fuerza entre masa",
      "rightLatex": "La aceleración se calcula como $a = \\frac{F}{m} = \\frac{24}{4} = 6\\,\\text{m/s}^2$.",
      "whyItHappens": "A veces confundimos la fórmula y pensamos que la aceleración es directamente proporcional a la masa, pero es al revés: a mayor masa, menor aceleración para la misma fuerza. Recuerda: $a = F / m$."
    },
    "miniCheck": {
      "prompt": "⚡ Si duplicamos la fuerza neta sobre un objeto mientras mantenemos su masa constante, ¿qué pasa con su aceleración?",
      "options": [
        "Se duplica",
        "Se reduce a la mitad",
        "No cambia"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! La aceleración es directamente proporcional a la fuerza neta: si la fuerza se duplica, la aceleración también se duplica.",
      "retryFeedback": "Pista: Revisa la fórmula $a = F / m$. Si $F$ aumenta al doble y $m$ es la misma, ¿qué pasa con $a$?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si la masa de un objeto se duplica pero la fuerza neta se mantiene igual, ¿qué pasa con su aceleración?",
        "options": [
          "Se duplica",
          "Se reduce a la mitad",
          "No cambia"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! La aceleración es inversamente proporcional a la masa: si la masa se duplica, la aceleración se reduce a la mitad.",
        "retryFeedback": "Pista: En $a = F / m$, si $m$ aumenta al doble, el denominador se hace más grande, así que $a$ se hace más pequeño."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la Segunda Ley de Newton.",
      "¡Sigue así! La física es tu aliada.",
      "¡Perfecto! Ahora puedes explicar por qué cuesta empujar un carrito lleno."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la fórmula y vuelve a intentarlo. ¡Tú puedes!",
      "Casi lo tienes. Recuerda: la aceleración se calcula dividiendo fuerza entre masa."
    ]
  },
  "tema-niv-fis-rozamiento": {
    "topicId": "tema-niv-fis-rozamiento",
    "realWorldHook": "Cuando empujas una caja de arroz en el mercado de La Paz o frenas tu bicicleta en una bajada, el rozamiento es esa fuerza que se opone al movimiento. Sin ella, no podrías caminar ni detenerte en una bajada.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué es tan difícil arrastrar una caja pesada en el piso? ¿El rozamiento depende solo del peso?",
      "profeExplain": "Mira, Mateo. Imagina que la caja de 5 kg es como un bloque de cemento. El piso ejerce una fuerza Normal N = 50 N hacia arriba, que es como el piso 'apretando' la caja. El coeficiente μ = 0.3 mide qué tan áspera es la superficie. La fricción es como un freno invisible: fr = μ × N = 0.3 × 50 N = 15 N. Esa es la fuerza que se opone al deslizamiento.",
      "mateoAha": "¡Ah! Entonces primero calculo la Normal con el peso (N = m·g = 5 kg × 10 m/s² = 50 N) y luego multiplico por μ. ¡No es solo multiplicar μ por la masa!"
    },
    "visualDiagramUrl": "svg://physics-free-body?m=5+kg&w=N+%3D+50+N&up=fr+%3D+15+N&mu=%CE%BC+%3D+0.3",
    "visualDiagramCaption": "Caja de 5 kg (Normal N = 50 N) con coeficiente μ = 0.3 genera fricción fr = 15 N.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Entender la Normal",
        "title": "La fuerza Normal $N$ es el peso en superficie horizontal: $N = m \\cdot g$",
        "detail": "En un piso plano, la Normal equilibra el peso.\n**Peso = masa × gravedad**.\nCon $m = 5\\,\\text{kg}$ y $g = 10\\,\\text{m/s}^2$, $N = 5 \\times 10 = 50\\,\\text{N}$."
      },
      {
        "badge": "2️⃣ Paso clave: Coeficiente de rozamiento",
        "title": "El coeficiente $\\mu$ mide la aspereza entre superficies",
        "detail": "Es un número sin unidades que depende de los materiales.\nPor ejemplo, $\\mu = 0.3$ para madera sobre concreto.\n**No confundir con la masa**."
      },
      {
        "badge": "3️⃣ Paso clave: Fórmula de fricción",
        "title": "La fuerza de rozamiento es $f_r = \\mu \\cdot N$",
        "detail": "Multiplicamos el coeficiente por la Normal.\n**Siempre se opone al movimiento**.\nCon $\\mu = 0.3$ y $N = 50\\,\\text{N}$: $f_r = 0.3 \\times 50 = 15\\,\\text{N}$."
      },
      {
        "badge": "4️⃣ Paso clave: Verificar unidades",
        "title": "La fricción se mide en Newtons ($\\text{N}$)",
        "detail": "El resultado debe tener unidades de fuerza.\n**$\\mu$ no tiene unidades**, así que $\\mu \\cdot N$ da Newtons.\n$15\\,\\text{N}$ es una fuerza comparable al peso de $1.5\\,\\text{kg}$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Caja en el piso",
        "problemLatex": "Una caja de $5\\,\\text{kg}$ está en un piso horizontal con $\\mu = 0.3$. Calcula la fuerza de rozamiento. Usa $g = 10\\,\\text{m/s}^2$.",
        "stepsLatex": [
          "Paso 1: Calcula la Normal: $N = m \\cdot g = 5 \\times 10 = 50\\,\\text{N}$.",
          "Paso 2: Aplica la fórmula: $f_r = \\mu \\cdot N = 0.3 \\times 50$.",
          "Paso 3: Multiplica: $f_r = 15\\,\\text{N}$."
        ],
        "finalAnswerLatex": "$f_r = 15\\,\\text{N}$"
      },
      {
        "level": "EXAMEN",
        "title": "Caja con fuerza aplicada",
        "problemLatex": "Una caja de $5\\,\\text{kg}$ en un piso horizontal con $\\mu = 0.3$ es empujada con una fuerza horizontal de $20\\,\\text{N}$. ¿Se mueve? Calcula la fuerza de rozamiento y compárala. Usa $g = 10\\,\\text{m/s}^2$.",
        "stepsLatex": [
          "Paso 1: Normal: $N = m \\cdot g = 5 \\times 10 = 50\\,\\text{N}$.",
          "Paso 2: Fricción: $f_r = \\mu \\cdot N = 0.3 \\times 50 = 15\\,\\text{N}$.",
          "Paso 3: Compara: la fuerza aplicada $20\\,\\text{N}$ es mayor que $15\\,\\text{N}$, entonces la caja se mueve."
        ],
        "finalAnswerLatex": "$f_r = 15\\,\\text{N}$; como $20\\,\\text{N} > 15\\,\\text{N}$, la caja se mueve."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "$f_r = \\mu \\cdot m = 0.3 \\times 5 = 1.5\\,\\text{N}$ (incorrecto)",
      "rightTitle": "Forma correcta",
      "rightLatex": "$N = m \\cdot g = 5 \\times 10 = 50\\,\\text{N}$; $f_r = \\mu \\cdot N = 0.3 \\times 50 = 15\\,\\text{N}$",
      "whyItHappens": "Es común olvidar multiplicar la masa por la gravedad para obtener la Normal. Recuerda: la fricción depende de la fuerza Normal, no directamente de la masa."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la fuerza Normal de una caja de $5\\,\\text{kg}$ en un piso horizontal? (usa $g = 10\\,\\text{m/s}^2$)",
      "options": [
        "$5\\,\\text{N}$",
        "$50\\,\\text{N}$",
        "$0.5\\,\\text{N}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! La Normal es el peso: $N = m \\cdot g = 5 \\times 10 = 50\\,\\text{N}$.",
      "retryFeedback": "Casi. Recuerda que la Normal en piso horizontal es igual al peso: multiplica masa por gravedad."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si $\\mu = 0.3$ y $N = 50\\,\\text{N}$, ¿cuánto vale la fuerza de rozamiento?",
        "options": [
          "$15\\,\\text{N}$",
          "$1.5\\,\\text{N}$",
          "$150\\,\\text{N}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Exacto! $f_r = \\mu \\cdot N = 0.3 \\times 50 = 15\\,\\text{N}$.",
        "retryFeedback": "Revisa la multiplicación: $0.3 \\times 50$ es como $3 \\times 5 = 15$ pero con un cero menos."
      }
    ],
    "funSuccessMessages": [
      "¡Eres un crack de la fricción!",
      "¡Dominas el rozamiento como un ingeniero!",
      "¡Sigue así, vas perfecto!"
    ],
    "funErrorMessages": [
      "Tranquilo, el rozamiento es invisible pero se calcula paso a paso.",
      "No pasa nada, repasemos la Normal y luego multiplicamos por μ."
    ]
  },
  "tema-niv-fis-plano-inclinado": {
    "topicId": "tema-niv-fis-plano-inclinado",
    "realWorldHook": "Cuando subes una rampa en tu colegio o empujas una carretilla por una cuesta, sientes que una parte de tu peso te jala hacia abajo. En Bolivia, las rampas de las minas o los caminos de montaña son ejemplos reales de planos inclinados. ¡Hoy aprenderás a calcular esa fuerza que te hace deslizar!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en una rampa inclinada el peso se divide en dos? ¿No es una sola fuerza hacia abajo?",
      "profeExplain": "¡Buena pregunta, Mateo! Imagina un bloque de 4 kg en una rampa de 30°. Su peso total es W = 40 N, pero como la rampa está inclinada, ese peso se reparte en dos efectos: uno que lo empuja hacia abajo de la rampa (Wx) y otro que lo aprieta contra la rampa (N). Para la componente que desliza usamos el seno: Wx = 40 · sen(30°) = 40 · 0.5 = 20 N. Y la normal es N = 40 · cos(30°) ≈ 34.6 N. ¡Así que la parte que lo hace deslizar es 20 N!",
      "mateoAha": "¡Ah! Entonces en una rampa, la componente que desliza se calcula con seno, no con coseno. ¡Ya entendí!"
    },
    "visualDiagramUrl": "svg://inclined-plane?angle=30&mass=4+kg&f=Wx+%3D+20+N",
    "visualDiagramCaption": "Bloque de 4 kg (W = 40 N) en rampa de 30°: desliza con Wx = 40·sen(30°) = 20 N.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: El peso total",
        "title": "El peso es la fuerza con que la Tierra atrae al objeto: $W = mg$",
        "detail": "La masa $m$ se mide en kg y la gravedad $g$ es aproximadamente $10\\, \\text{m/s}^2$ en Bolivia.\nPor ejemplo, un bloque de $4\\, \\text{kg}$ tiene un peso de $W = 4 \\cdot 10 = 40\\, \\text{N}$.\n**El peso siempre apunta hacia abajo**, sin importar la rampa."
      },
      {
        "badge": "2️⃣ Paso clave: Descomponer el peso",
        "title": "En un plano inclinado, el peso se divide en dos componentes: $W_x$ y $W_y$",
        "detail": "La componente **paralela a la rampa** es $W_x = W \\sin\\theta$.\nLa componente **perpendicular a la rampa** es $W_y = W \\cos\\theta$.\nEl ángulo $\\theta$ es el de inclinación de la rampa."
      },
      {
        "badge": "3️⃣ Paso clave: La normal",
        "title": "La fuerza normal $N$ equilibra a $W_y$: $N = W \\cos\\theta$",
        "detail": "La normal es la fuerza que la rampa ejerce sobre el bloque, perpendicular a la superficie.\nComo no hay movimiento perpendicular a la rampa, $N = W_y = W \\cos\\theta$.\n**La normal no es igual al peso** cuando hay inclinación."
      },
      {
        "badge": "4️⃣ Paso clave: Componente que desliza",
        "title": "La componente que desliza es $W_x = W \\sin\\theta$",
        "detail": "Esta es la fuerza que empuja al bloque hacia abajo de la rampa.\nSi la rampa es más empinada (mayor $\\theta$), $\\sin\\theta$ crece y $W_x$ aumenta.\n**En un plano inclinado, la componente que desliza usa seno**."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Bloque en rampa de 30°",
        "problemLatex": "Un bloque de $4\\, \\text{kg}$ está en una rampa de $30^\\circ$. Calcula $W_x$ y $N$. Usa $g = 10\\, \\text{m/s}^2$.",
        "stepsLatex": [
          "Peso total: $W = mg = 4 \\cdot 10 = 40\\, \\text{N}$",
          "Componente que desliza: $W_x = W \\sin(30^\\circ) = 40 \\cdot 0.5 = 20\\, \\text{N}$",
          "Normal: $N = W \\cos(30^\\circ) = 40 \\cdot 0.866 \\approx 34.6\\, \\text{N}$"
        ],
        "finalAnswerLatex": "$W_x = 20\\, \\text{N}$, $N \\approx 34.6\\, \\text{N}$"
      },
      {
        "level": "EXAMEN",
        "title": "Rampa con ángulo desconocido",
        "problemLatex": "Un bloque de $10\\, \\text{kg}$ en una rampa tiene una componente que desliza de $50\\, \\text{N}$. ¿Cuál es el ángulo de inclinación? Usa $g = 10\\, \\text{m/s}^2$.",
        "stepsLatex": [
          "Peso total: $W = mg = 10 \\cdot 10 = 100\\, \\text{N}$",
          "Fórmula: $W_x = W \\sin\\theta \\Rightarrow 50 = 100 \\sin\\theta$",
          "Despejar: $\\sin\\theta = 0.5 \\Rightarrow \\theta = 30^\\circ$"
        ],
        "finalAnswerLatex": "$\\theta = 30^\\circ$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: usar coseno para la componente que desliza",
      "wrongLatex": "$W_x = W \\cos\\theta = 40 \\cos(30^\\circ) \\approx 34.6\\, \\text{N}$ (incorrecto)",
      "rightTitle": "Forma correcta: usar seno para la componente que desliza",
      "rightLatex": "$W_x = W \\sin\\theta = 40 \\sin(30^\\circ) = 20\\, \\text{N}$ (correcto)",
      "whyItHappens": "Es común confundir seno y coseno porque en el plano horizontal la normal es $W$ y la componente horizontal es cero. Pero en un plano inclinado, el ángulo se mide respecto a la horizontal, y la componente paralela a la rampa usa seno. **Recuerda: desliza con seno, normal con coseno**."
    },
    "miniCheck": {
      "prompt": "⚡ En un plano inclinado, ¿qué componente del peso hace que el bloque deslice hacia abajo?",
      "options": [
        "$W \\cos\\theta$",
        "$W \\sin\\theta$",
        "$W$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! La componente que desliza es $W \\sin\\theta$. La normal es $W \\cos\\theta$.",
      "retryFeedback": "Casi. Recuerda: en plano inclinado, la componente paralela a la rampa usa seno. ¿Cuál crees que es?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si duplicas el ángulo de inclinación (de 30° a 60°), ¿qué pasa con la componente que desliza $W_x$?",
        "options": [
          "Aumenta",
          "Disminuye",
          "Se mantiene igual"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Al aumentar el ángulo, $\\sin\\theta$ crece, entonces $W_x$ aumenta.",
        "retryFeedback": "Piensa: $\\sin(60^\\circ) = 0.866$ es mayor que $\\sin(30^\\circ) = 0.5$. ¿Entonces $W_x$ aumenta o disminuye?"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la descomposición del peso en rampas.",
      "¡Excelente! Ahora puedes calcular fuerzas en planos inclinados.",
      "¡Muy bien! Sigue así, la física es como subir una rampa: paso a paso."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundir seno y coseno. Repasa la regla: desliza con seno, normal con coseno.",
      "¡Tú puedes! Vuelve a intentarlo, revisa el paso a paso y verás que es más fácil de lo que parece."
    ]
  },
  "tema-niv-fis-trabajo-pot": {
    "topicId": "tema-niv-fis-trabajo-pot",
    "realWorldHook": "Cuando empujas una carretilla de verduras en el mercado de La Paz o cuando subes una caja de refrescos por la escalera de tu casa, estás haciendo trabajo mecánico. En Física, el trabajo depende de la fuerza que aplicas y de la distancia que logras mover el objeto. ¡Y se mide en Joules (J), la misma unidad de la energía!",
    "comic": {
      "mateoAsk": "Profe, si empujo una pared con todas mis fuerzas y no se mueve, ¿por qué decís que no hago trabajo? ¡Yo me canso igual!",
      "profeExplain": "¡Buena pregunta, Mateo! En Física, el trabajo mecánico se calcula con $W = F \\cdot d$. Si empujas una caja con una fuerza de $30\\,\\text{N}$ y la mueves $4\\,\\text{m}$, el trabajo es $W = 30 \\times 4 = 120\\,\\text{J}$. Pero si empujas una pared y no se mueve, la distancia es $d = 0$, así que $W = 30 \\times 0 = 0\\,\\text{J}$. Aunque te canses, en Física no hiciste trabajo sobre la pared. Es como cuando soplas una vela: haces fuerza, pero si la vela no se mueve, no hay trabajo mecánico.",
      "mateoAha": "¡Ah! Entonces el trabajo es cero si no hay movimiento, aunque me duelan los brazos. ¡Tiene sentido!"
    },
    "visualDiagramUrl": "svg://physics-free-body?m=F+%3D+30+N&w=W+%3D+120+J&up=d+%3D+4+m",
    "visualDiagramCaption": "Trabajo mecánico: una fuerza de 30 N moviendo una caja 4 m realiza W = 120 J.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Entender qué es trabajo",
        "title": "El trabajo mecánico es fuerza por distancia: $W = F \\cdot d$",
        "detail": "El trabajo ($W$) es la energía que transferís cuando una fuerza ($F$) mueve un objeto una distancia ($d$) en la misma dirección de la fuerza.\nLa fórmula es: $W = F \\cdot d$.\nLa fuerza se mide en newtons (N) y la distancia en metros (m).\nEl resultado se mide en Joules (J), que es $\\text{N} \\cdot \\text{m}$."
      },
      {
        "badge": "2️⃣ Paso clave: Unidades y significado de Joule",
        "title": "1 Joule = 1 Newton × 1 metro",
        "detail": "Un Joule (J) es una unidad pequeña de energía. Por ejemplo, levantar una manzana de $100\\,\\text{g}$ a $1\\,\\text{m}$ de altura requiere aproximadamente $1\\,\\text{J}$.\nEn Bolivia, cuando compras un kilo de arroz, estás levantando unos $10\\,\\text{N}$ de fuerza. Si lo levantas $1\\,\\text{m}$, haces $10\\,\\text{J}$ de trabajo."
      },
      {
        "badge": "3️⃣ Paso clave: Condiciones para que haya trabajo",
        "title": "Debe haber fuerza Y desplazamiento en la misma dirección",
        "detail": "Para que el trabajo sea distinto de cero, la fuerza debe aplicarse en la misma dirección en que se mueve el objeto.\nSi empujas una caja hacia adelante y se mueve hacia adelante, hay trabajo positivo.\nSi empujas una pared y no se mueve ($d = 0$), el trabajo es cero.\nSi llevas una mochila al hombro y caminas horizontalmente, la fuerza que haces hacia arriba no realiza trabajo porque no hay desplazamiento vertical."
      },
      {
        "badge": "4️⃣ Paso clave: Cálculo directo con la fórmula",
        "title": "Aplica $W = F \\cdot d$ con los datos del gráfico",
        "detail": "En el gráfico, una fuerza de $30\\,\\text{N}$ empuja una caja y la mueve $4\\,\\text{m}$.\nEntonces: $W = 30\\,\\text{N} \\times 4\\,\\text{m} = 120\\,\\text{J}$.\nEl trabajo realizado es $120\\,\\text{J}$. ¡Esa es la energía que se transfirió a la caja!"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Trabajo al empujar una caja",
        "problemLatex": "Una fuerza de $30\\,\\text{N}$ empuja una caja una distancia de $4\\,\\text{m}$. ¿Cuál es el trabajo realizado?",
        "stepsLatex": [
          "Identifica los datos: $F = 30\\,\\text{N}$, $d = 4\\,\\text{m}$.",
          "Usa la fórmula: $W = F \\cdot d$.",
          "Sustituye: $W = 30 \\times 4$.",
          "Calcula: $W = 120\\,\\text{J}$."
        ],
        "finalAnswerLatex": "$W = 120\\,\\text{J}$"
      },
      {
        "level": "EXAMEN",
        "title": "Trabajo con fuerza en dirección del movimiento",
        "problemLatex": "Un estudiante empuja un carrito de compras con una fuerza de $50\\,\\text{N}$ en la misma dirección del movimiento, desplazándolo $8\\,\\text{m}$. ¿Cuánto trabajo realizó?",
        "stepsLatex": [
          "Datos: $F = 50\\,\\text{N}$, $d = 8\\,\\text{m}$.",
          "La fuerza y el desplazamiento están en la misma dirección, así que el trabajo es positivo.",
          "Fórmula: $W = F \\cdot d$.",
          "Sustituye: $W = 50 \\times 8 = 400\\,\\text{J}$."
        ],
        "finalAnswerLatex": "$W = 400\\,\\text{J}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: dividir en lugar de multiplicar",
      "wrongLatex": "$W = \\frac{F}{d} = \\frac{30}{4} = 7.5\\,\\text{J}$ (incorrecto)",
      "rightTitle": "Forma correcta: multiplicar fuerza por distancia",
      "rightLatex": "$W = F \\cdot d = 30 \\times 4 = 120\\,\\text{J}$ (correcto)",
      "whyItHappens": "A veces confundimos la fórmula con otras que tienen división, como la presión ($P = F/A$). Para evitar el error, recuerda que el trabajo es energía transferida y debe crecer si aumentas la fuerza o la distancia. Si divides, al aumentar la distancia el trabajo disminuiría, lo cual no tiene sentido físico."
    },
    "miniCheck": {
      "prompt": "⚡ Si empujas una pared con una fuerza de $100\\,\\text{N}$ y no se mueve, ¿cuál es el trabajo realizado?",
      "options": [
        "$100\\,\\text{J}$",
        "$0\\,\\text{J}$",
        "$50\\,\\text{J}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Como la distancia es $d = 0$, el trabajo es $W = 100 \\times 0 = 0\\,\\text{J}$. Aunque te canses, en Física no hiciste trabajo sobre la pared.",
      "retryFeedback": "Pista: Recuerda que el trabajo depende de la distancia. Si no hay movimiento, ¿cuánto vale $d$?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el trabajo si una fuerza de $20\\,\\text{N}$ mueve un objeto $5\\,\\text{m}$ en la misma dirección?",
        "options": [
          "$4\\,\\text{J}$",
          "$100\\,\\text{J}$",
          "$25\\,\\text{J}$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $W = 20 \\times 5 = 100\\,\\text{J}$. Multiplicaste correctamente.",
        "retryFeedback": "Pista: Usa $W = F \\cdot d$. Multiplica $20$ por $5$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas el trabajo mecánico.",
      "¡Excelente! Ahora puedes calcular la energía transferida al mover objetos.",
      "¡Sigue así! La física es como un juego de fuerzas y distancias."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la fórmula y los datos. ¡La práctica te hará experto!",
      "Casi lo tienes. Recuerda que el trabajo es fuerza por distancia, no división."
    ]
  },
  "tema-niv-fis-potencia-mec": {
    "topicId": "tema-niv-fis-potencia-mec",
    "realWorldHook": "Cuando subes una caja de arroz de 10 kg al segundo piso, no es lo mismo hacerlo en 1 minuto que en 10 minutos. La potencia mide qué tan rápido haces ese trabajo. En Bolivia, los motores de las lanchas en el lago Titicaca o las bicicletas que suben a La Paz tienen potencia distinta: ¡y eso se calcula con $P = W/t$!",
    "comic": {
      "mateoAsk": "Profe, si hago el mismo trabajo subiendo cajas, ¿por qué a veces me canso más? ¿No es el mismo trabajo?",
      "profeExplain": "¡Exacto, Mateo! El trabajo es el mismo, pero la potencia cambia. Mira el gráfico: un motor hace un trabajo de $W = 120\\,\\text{J}$ en un tiempo de $t = 4\\,\\text{s}$. Para saber su potencia dividimos: $$P = \\frac{120\\,\\text{J}}{4\\,\\text{s}} = 30\\,\\text{W}$$. Así como subir 10 cajas en 1 minuto requiere 10 veces más potencia que subirlas en 10 minutos, este motor entrega 30 Watts porque hace el trabajo rápido.",
      "mateoAha": "¡Ah! Entonces la potencia es como la velocidad del trabajo: ¡entre más rápido, más potencia!"
    },
    "visualDiagramUrl": "svg://physics-free-body?m=W+%3D+120+J&w=t+%3D+4+s&up=P+%3D+30+W",
    "visualDiagramCaption": "Potencia mecánica: realizar W = 120 J en t = 4 s desarrolla una potencia P = 30 W.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: entender qué es potencia",
        "title": "La potencia mide la rapidez con que se hace un trabajo: $P = \\frac{W}{t}$",
        "detail": "El **trabajo** ($W$) es la energía que usas para mover algo, se mide en **Joules (J)**.\nEl **tiempo** ($t$) es lo que tardas, en **segundos (s)**.\nLa **potencia** ($P$) es el trabajo dividido entre el tiempo: $$P = \\frac{W}{t}$$\nSe mide en **Watts (W)**, que es lo mismo que **Joule por segundo (J/s)**."
      },
      {
        "badge": "2️⃣ Paso clave: identificar los datos",
        "title": "En el ejemplo del gráfico: $W = 120\\,\\text{J}$ y $t = 4\\,\\text{s}$",
        "detail": "El motor realiza un trabajo de **120 Joules**.\nEse trabajo lo hace en **4 segundos**.\nLo que queremos saber es la **potencia** en Watts."
      },
      {
        "badge": "3️⃣ Paso clave: aplicar la fórmula",
        "title": "Dividimos trabajo entre tiempo: $P = \\frac{120}{4}$",
        "detail": "Escribimos la fórmula: $$P = \\frac{W}{t}$$\nReemplazamos los valores: $$P = \\frac{120\\,\\text{J}}{4\\,\\text{s}}$$\nRealizamos la división: $$P = 30\\,\\text{W}$$"
      },
      {
        "badge": "4️⃣ Paso clave: interpretar el resultado",
        "title": "La potencia del motor es $30\\,\\text{W}$",
        "detail": "Esto significa que el motor hace **30 Joules de trabajo cada segundo**.\nCada segundo que pasa, entrega 30 J de energía mecánica.\n¡Eso es tener potencia!"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Potencia de una persona subiendo una caja",
        "problemLatex": "Una persona realiza un trabajo de $W = 200\\,\\text{J}$ al subir una caja en $t = 10\\,\\text{s}$. ¿Cuál es su potencia?",
        "stepsLatex": [
          "Datos: $W = 200\\,\\text{J}$, $t = 10\\,\\text{s}$",
          "Fórmula: $P = \\frac{W}{t}$",
          "Reemplazamos: $P = \\frac{200}{10}$",
          "Calculamos: $P = 20\\,\\text{W}$"
        ],
        "finalAnswerLatex": "$P = 20\\,\\text{W}$"
      },
      {
        "level": "EXAMEN",
        "title": "Potencia de un motor que hace trabajo en minutos",
        "problemLatex": "Un motor realiza un trabajo de $W = 3600\\,\\text{J}$ en $t = 2\\,\\text{min}$. ¿Cuál es su potencia en Watts?",
        "stepsLatex": [
          "Convertimos el tiempo a segundos: $t = 2\\,\\text{min} \\times 60\\,\\text{s/min} = 120\\,\\text{s}$",
          "Fórmula: $P = \\frac{W}{t}$",
          "Reemplazamos: $P = \\frac{3600\\,\\text{J}}{120\\,\\text{s}}$",
          "Calculamos: $P = 30\\,\\text{W}$"
        ],
        "finalAnswerLatex": "$P = 30\\,\\text{W}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: multiplicar trabajo por tiempo",
      "wrongLatex": "Si $W = 120\\,\\text{J}$ y $t = 4\\,\\text{s}$, hacer $P = 120 \\times 4 = 480\\,\\text{W}$ (¡incorrecto!)",
      "rightTitle": "Forma correcta: dividir trabajo entre tiempo",
      "rightLatex": "$P = \\frac{120\\,\\text{J}}{4\\,\\text{s}} = 30\\,\\text{W}$",
      "whyItHappens": "A veces confundimos la fórmula y pensamos que la potencia es trabajo por tiempo. Pero la potencia es **trabajo dividido entre tiempo**: si haces el mismo trabajo en menos tiempo, la potencia aumenta. Por eso se divide, no se multiplica."
    },
    "miniCheck": {
      "prompt": "⚡ Si un motor hace un trabajo de $W = 100\\,\\text{J}$ en $t = 5\\,\\text{s}$, ¿cuál es su potencia?",
      "options": [
        "$20\\,\\text{W}$",
        "$500\\,\\text{W}$",
        "$105\\,\\text{W}$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Muy bien! Dividiste $100/5 = 20\\,\\text{W}$. La potencia es trabajo entre tiempo.",
      "retryFeedback": "Casi. Recuerda que la potencia se calcula dividiendo trabajo entre tiempo: $P = W/t$. Intenta de nuevo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Un motor hace $W = 600\\,\\text{J}$ en $t = 2\\,\\text{min}$. ¿Cuál es su potencia en Watts? (Pista: convierte minutos a segundos)",
        "options": [
          "$300\\,\\text{W}$",
          "$5\\,\\text{W}$",
          "$1200\\,\\text{W}$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! Convertiste $2\\,\\text{min} = 120\\,\\text{s}$ y luego $P = 600/120 = 5\\,\\text{W}$.",
        "retryFeedback": "Revisa la conversión de unidades: $2\\,\\text{min} = 120\\,\\text{s}$. Luego divide $600/120$."
      }
    ],
    "funSuccessMessages": [
      "¡Eres un crack de la potencia!",
      "¡Vas volando! Sigue así.",
      "¡Potencia al máximo!"
    ],
    "funErrorMessages": [
      "Tranquilo, la potencia es trabajo entre tiempo. ¡Tú puedes!",
      "No pasa nada, revisa la fórmula y vuelve a intentar."
    ]
  },
  "tema-niv-fis-energia": {
    "topicId": "tema-niv-fis-energia",
    "realWorldHook": "Cuando pateas una pelota en el patio del colegio, le das energía de movimiento (cinética). Cuando esa pelota sube por los aires, esa energía se convierte en energía de altura (potencial). En Bolivia, en los teleféricos de La Paz, la energía potencial por la altura se transforma en energía cinética al bajar, ¡y por eso sentimos esa sensación de velocidad!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué si pateo la pelota más fuerte, va mucho más lejos? ¿No que la energía depende solo de la masa y la velocidad?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira, la energía cinética depende de la velocidad al cuadrado. En el gráfico vemos un objeto de 2 kg que viaja a 6 m/s. Su energía cinética es: $$E_c = \\frac{1}{2} m v^2 = \\frac{1}{2} (2\\,\\text{kg}) (6\\,\\text{m/s})^2 = 36\\,\\text{J}$$. Si duplicas la velocidad a 12 m/s, la energía no se duplica, ¡se cuadruplica! Por eso una pelota pateada fuerte puede hacer más daño.",
      "mateoAha": "¡Ah! Entonces si voy al doble de velocidad en mi bicicleta, la energía cinética es cuatro veces mayor. ¡Por eso es más difícil frenar!"
    },
    "visualDiagramUrl": "svg://physics-energy?mode=ec-ep&m=2+kg&v=6+m%2Fs&ec=36+J",
    "visualDiagramCaption": "Objeto de 2 kg viajando a 6 m/s tiene energía cinética Ec = 36 J.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Energía cinética",
        "title": "Fórmula de la energía cinética: $E_c = \\frac{1}{2} m v^2$",
        "detail": "La energía cinética es la energía que tiene un objeto por estar en movimiento.\nDepende de la **masa** ($m$) y de la **velocidad** ($v$) al cuadrado.\nCuanto más rápido va un objeto, más energía cinética tiene."
      },
      {
        "badge": "2️⃣ Energía potencial",
        "title": "Fórmula de la energía potencial gravitatoria: $E_p = m g h$",
        "detail": "La energía potencial es la energía almacenada por la altura.\nDepende de la **masa** ($m$), la **gravedad** ($g \\approx 9.8\\,\\text{m/s}^2$) y la **altura** ($h$).\nCuanto más alto está un objeto, más energía potencial tiene."
      },
      {
        "badge": "3️⃣ Unidades",
        "title": "La unidad de energía es el Joule (J)",
        "detail": "En el Sistema Internacional, la energía se mide en **joules** (J).\nUn joule es aproximadamente la energía necesaria para levantar una manzana (de unos 100 g) a 1 metro de altura.\nEn Bolivia, cuando compras una factura de luz, se mide en kilovatios-hora (kWh), que también es energía."
      },
      {
        "badge": "4️⃣ Conservación",
        "title": "La energía se transforma: $E_c + E_p = \\text{constante}$",
        "detail": "En un sistema sin rozamiento, la energía mecánica total se conserva.\nLa energía potencial se puede convertir en cinética y viceversa.\nPor ejemplo, en una montaña rusa, arriba hay mucha $E_p$ y poca $E_c$; abajo es al revés."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Calcular energía cinética",
        "problemLatex": "Un objeto de $2\\,\\text{kg}$ se mueve a $6\\,\\text{m/s}$. ¿Cuál es su energía cinética?",
        "stepsLatex": [
          "Identificamos los datos: $m = 2\\,\\text{kg}$, $v = 6\\,\\text{m/s}$.",
          "Aplicamos la fórmula: $E_c = \\frac{1}{2} m v^2$.",
          "Sustituimos: $E_c = \\frac{1}{2} (2) (6^2) = \\frac{1}{2} (2) (36) = 36\\,\\text{J}$."
        ],
        "finalAnswerLatex": "$E_c = 36\\,\\text{J}$"
      },
      {
        "level": "EXAMEN",
        "title": "Energía potencial y cinética juntas",
        "problemLatex": "Una pelota de $0.5\\,\\text{kg}$ se deja caer desde una altura de $10\\,\\text{m}$. ¿Cuál es su energía potencial inicial? ¿Y su energía cinética justo antes de tocar el suelo? (Usa $g = 9.8\\,\\text{m/s}^2$).",
        "stepsLatex": [
          "Energía potencial inicial: $E_p = m g h = (0.5)(9.8)(10) = 49\\,\\text{J}$.",
          "Por conservación de la energía, la energía potencial inicial se convierte en energía cinética justo antes de tocar el suelo.",
          "Entonces, $E_c = 49\\,\\text{J}$."
        ],
        "finalAnswerLatex": "$E_p = 49\\,\\text{J}$, $E_c = 49\\,\\text{J}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: olvidar elevar al cuadrado",
      "wrongLatex": "$E_c = \\frac{1}{2} m v = \\frac{1}{2} (2)(6) = 6\\,\\text{J}$ (incorrecto)",
      "rightTitle": "Forma correcta: elevar al cuadrado",
      "rightLatex": "$E_c = \\frac{1}{2} m v^2 = \\frac{1}{2} (2)(6^2) = 36\\,\\text{J}$",
      "whyItHappens": "Es común olvidar el cuadrado porque en otras fórmulas la velocidad no se eleva al cuadrado. Recuerda: en la energía cinética, la velocidad va al cuadrado. Siempre escribe $v^2$ y calcula primero el cuadrado."
    },
    "miniCheck": {
      "prompt": "⚡ Si duplicas la velocidad de un objeto, ¿qué pasa con su energía cinética?",
      "options": [
        "Se duplica",
        "Se cuadruplica",
        "Se mantiene igual"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Como la energía cinética depende de $v^2$, al duplicar $v$, la energía se multiplica por 4.",
      "retryFeedback": "Casi. Recuerda que la velocidad está al cuadrado en la fórmula $E_c = \\frac{1}{2} m v^2$. Si $v$ se hace el doble, $v^2$ se hace el cuádruple."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Un objeto de 2 kg está a 5 m de altura. ¿Cuál es su energía potencial? (Usa $g = 10\\,\\text{m/s}^2$).",
        "options": [
          "10 J",
          "100 J",
          "50 J"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $E_p = m g h = (2)(10)(5) = 100\\,\\text{J}$.",
        "retryFeedback": "Revisa la fórmula: $E_p = m g h$. Multiplica masa por gravedad por altura."
      }
    ],
    "funSuccessMessages": [
      "¡Eres un crack de la energía!",
      "¡Sigue así, dominas la física!",
      "¡Perfecto! La energía no se crea ni se destruye, ¡solo se transforma!"
    ],
    "funErrorMessages": [
      "¡Tranquilo! Los errores son oportunidades para aprender.",
      "Revisa la fórmula y vuelve a intentarlo, ¡tú puedes!"
    ]
  },
  "tema-niv-fis-conservacion": {
    "topicId": "tema-niv-fis-conservacion",
    "realWorldHook": "Cuando subes una pelota a la cima de una rampa o cuando un niño se lanza por un tobogán, la energía potencial que tiene arriba se convierte en energía cinética abajo. En Bolivia, en los parques de diversiones o en las bicicletas que bajan una cuesta, ocurre esta transformación sin que nos demos cuenta.",
    "comic": {
      "mateoAsk": "Profe, si dejo caer una piedra desde 20 metros, ¿de verdad llega al suelo a 20 m/s? ¿Y no importa si la piedra es grande o chica?",
      "profeExplain": "¡Exacto, Mateo! Sin fricción, toda la energía potencial arriba se convierte en energía cinética abajo. Como la energía potencial es $mgh$ y la cinética es $\\frac{1}{2}mv^2$, al igualarlas la masa se cancela. Así, $v = \\sqrt{2gh}$. Con $h = 20\\text{ m}$ y $g = 10\\text{ m/s}^2$, $v = \\sqrt{2(10)(20)} = \\sqrt{400} = 20\\text{ m/s}$. ¡La masa no importa! Es como cambiar un billete de Bs 20 de un bolsillo a otro: el valor total se conserva.",
      "mateoAha": "¡Ah! Entonces la masa se cancela y solo importan la altura y la gravedad. ¡Qué fácil!"
    },
    "visualDiagramUrl": "svg://physics-energy?mode=cons&m=20+m&v=20+m%2Fs&ec=Ep+%3D+Ec",
    "visualDiagramCaption": "Sin fricción, al caer desde h = 20 m toda la Ep se transforma en Ec con v = 20 m/s.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Energía potencial",
        "title": "La energía potencial gravitatoria es $E_p = mgh$",
        "detail": "La energía potencial depende de la masa $m$, la gravedad $g$ y la altura $h$.\nEs como el dinero que tienes guardado en el banco: mientras más alto estés, más energía potencial tienes.\nEn Bolivia, $g \\approx 10\\text{ m/s}^2$ para simplificar."
      },
      {
        "badge": "2️⃣ Paso clave: Energía cinética",
        "title": "La energía cinética es $E_c = \\frac{1}{2}mv^2$",
        "detail": "La energía cinética depende de la masa y de la velocidad al cuadrado.\nEs como el dinero que llevas en el bolsillo para gastar: cuanto más rápido te mueves, más energía cinética tienes.\nEl cuadrado hace que si duplicas la velocidad, la energía cinética se cuadruplique."
      },
      {
        "badge": "3️⃣ Paso clave: Conservación de la energía",
        "title": "Sin fricción: $E_p = E_c$",
        "detail": "Si no hay rozamiento, toda la energía potencial se convierte en cinética.\nIgualamos: $mgh = \\frac{1}{2}mv^2$.\nLa masa $m$ aparece en ambos lados y se cancela, quedando $gh = \\frac{1}{2}v^2$."
      },
      {
        "badge": "4️⃣ Paso clave: Despejar la velocidad",
        "title": "Despejando: $v = \\sqrt{2gh}$",
        "detail": "Multiplicamos por 2: $2gh = v^2$.\nSacamos raíz cuadrada: $v = \\sqrt{2gh}$.\nEsta fórmula solo depende de la altura y la gravedad, ¡no de la masa!"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Caída desde 20 m",
        "problemLatex": "Una pelota cae desde una altura de $20\\text{ m}$ sin fricción. ¿Con qué velocidad llega al suelo? Usa $g = 10\\text{ m/s}^2$.",
        "stepsLatex": [
          "Identificamos: $h = 20\\text{ m}$, $g = 10\\text{ m/s}^2$.",
          "Aplicamos la fórmula: $v = \\sqrt{2gh}$.",
          "Sustituimos: $v = \\sqrt{2 \\cdot 10 \\cdot 20} = \\sqrt{400}$.",
          "Calculamos la raíz: $v = 20\\text{ m/s}$."
        ],
        "finalAnswerLatex": "$v = 20\\text{ m/s}$"
      },
      {
        "level": "EXAMEN",
        "title": "Dos masas diferentes",
        "problemLatex": "Se dejan caer dos bolas, una de $1\\text{ kg}$ y otra de $5\\text{ kg}$, desde una altura de $20\\text{ m}$ sin fricción. ¿Cuál llega con mayor velocidad al suelo? Calcula ambas velocidades.",
        "stepsLatex": [
          "Para la bola de $1\\text{ kg}$: $v = \\sqrt{2 \\cdot 10 \\cdot 20} = \\sqrt{400} = 20\\text{ m/s}$.",
          "Para la bola de $5\\text{ kg}$: $v = \\sqrt{2 \\cdot 10 \\cdot 20} = \\sqrt{400} = 20\\text{ m/s}$.",
          "Ambas llegan con la misma velocidad porque la masa se cancela en la fórmula."
        ],
        "finalAnswerLatex": "Ambas llegan con $v = 20\\text{ m/s}$. La masa no afecta la velocidad final."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: olvidar la raíz cuadrada",
      "wrongLatex": "Calcular $v = 2gh = 2 \\cdot 10 \\cdot 20 = 400\\text{ m/s}$ (incorrecto).",
      "rightTitle": "Forma correcta: aplicar la raíz cuadrada",
      "rightLatex": "$v = \\sqrt{2gh} = \\sqrt{2 \\cdot 10 \\cdot 20} = \\sqrt{400} = 20\\text{ m/s}$.",
      "whyItHappens": "A veces se olvida que la velocidad está al cuadrado en la energía cinética, por eso hay que sacar raíz cuadrada al final. Recuerda: $v^2 = 2gh$, entonces $v = \\sqrt{2gh}$."
    },
    "miniCheck": {
      "prompt": "⚡ Si un objeto cae desde el doble de altura, ¿qué pasa con su velocidad final? (sin fricción)",
      "options": [
        "Se duplica",
        "Se multiplica por $\\sqrt{2}$",
        "Se cuadruplica"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! La velocidad es proporcional a la raíz cuadrada de la altura. Si $h$ se duplica, $v$ se multiplica por $\\sqrt{2}$.",
      "retryFeedback": "Casi. Recuerda que $v = \\sqrt{2gh}$. Si $h$ se duplica, dentro de la raíz queda $2 \\cdot 2gh$, entonces la velocidad se multiplica por $\\sqrt{2}$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué energía tiene un objeto en el punto más alto de su caída si parte del reposo?",
        "options": [
          "Solo energía cinética",
          "Solo energía potencial",
          "Mitad potencial y mitad cinética"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! En el punto más alto, si parte del reposo, toda su energía es potencial gravitatoria.",
        "retryFeedback": "Piensa: si está quieto arriba, no tiene velocidad, entonces no tiene energía cinética. Toda su energía es potencial."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la conservación de la energía.",
      "¡Excelente! La masa se cancela y tú lo entendiste.",
      "¡Muy bien! Ahora puedes calcular velocidades de caída sin problemas."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la fórmula $v = \\sqrt{2gh}$ y vuelve a intentarlo.",
      "Casi lo tienes. Recuerda que la masa no importa en la velocidad final."
    ]
  },
  "tema-niv-fis-dens-pres": {
    "topicId": "tema-niv-fis-dens-pres",
    "realWorldHook": "¿Alguna vez te has preguntado por qué una moneda de Bs 5 se hunde en el agua mientras que un pedazo de madera flota? O por qué un globo lleno de helio se eleva. La densidad explica estas diferencias y muchas más en la vida diaria en Bolivia, desde cómo flotan los barcos en el lago Titicaca hasta por qué el aceite se separa del agua en la cocina.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué si tengo 20 gramos de masa en 4 centímetros cúbicos, la densidad es 5 g/cm³? ¿No debería ser otra cosa?",
      "profeExplain": "Mira Mateo, la densidad es como qué tan apretada está la masa. Imagina que tienes 20 gramos de masa (como 20 granitos de arroz) y los metes en un cubito de 4 cm³. Si los aprietas bien, cada cm³ tendrá 5 gramos. Por eso dividimos: 20 entre 4 es 5. Así que la densidad es 5 g/cm³. Es como si en cada cachito de volumen hubiera 5 gramos de masa.",
      "mateoAha": "¡Ah! Entonces la densidad me dice cuánta masa hay en cada cm³. Si es 5, es más denso que el agua (1 g/cm³), por eso se hundiría."
    },
    "visualDiagramUrl": "svg://physics-fluid?mode=density&a=m+%3D+20+g&b=V+%3D+4+cm%C2%B3&c=%CF%81+%3D+5+g%2Fcm%C2%B3",
    "visualDiagramCaption": "20 g de masa en 4 cm³ de volumen tienen densidad ρ = 5 g/cm³.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Entiende qué es densidad",
        "title": "La densidad es masa dividida entre volumen: $\\rho = \\frac{m}{V}$",
        "detail": "La densidad ($\\rho$, se lee 'rho') nos dice **cuánta masa hay en cada unidad de volumen**.\nEs como preguntar: ¿cuántos gramos de materia caben en 1 cm³?\nPor eso se calcula dividiendo la masa total entre el volumen total."
      },
      {
        "badge": "2️⃣ Unidades y valores clave",
        "title": "Unidades comunes: $\\text{g/cm}^3$ o $\\text{kg/m}^3$. El agua pura tiene $\\rho = 1\\,\\text{g/cm}^3 = 1000\\,\\text{kg/m}^3$",
        "detail": "En el laboratorio usamos gramos y centímetros cúbicos: $\\text{g/cm}^3$.\nEn construcciones o industrias usamos kilogramos y metros cúbicos: $\\text{kg/m}^3$.\n**El agua pura** es nuestra referencia: $1\\,\\text{g/cm}^3$ (o $1000\\,\\text{kg/m}^3$)."
      },
      {
        "badge": "3️⃣ ¿Flota o se hunde?",
        "title": "Compara la densidad del objeto con la del agua: si $\\rho_{\\text{obj}} < \\rho_{\\text{agua}}$, flota; si $\\rho_{\\text{obj}} > \\rho_{\\text{agua}}$, se hunde",
        "detail": "Si un objeto es **menos denso** que el agua (como la madera, $\\rho \\approx 0.6\\,\\text{g/cm}^3$), flota.\nSi es **más denso** (como una moneda, $\\rho \\approx 8.9\\,\\text{g/cm}^3$), se hunde.\nSi tienen igual densidad, queda suspendido (como un huevo en agua con sal)."
      },
      {
        "badge": "4️⃣ Ejemplo base: masa 20 g en volumen 4 cm³",
        "title": "Calcula: $\\rho = \\frac{20\\,\\text{g}}{4\\,\\text{cm}^3} = 5\\,\\text{g/cm}^3$",
        "detail": "Dividimos la masa entre el volumen:\n$$\\rho = \\frac{20}{4} = 5\\,\\text{g/cm}^3$$\n**5 g/cm³ es mayor que 1 g/cm³**, así que este material se hundiría en agua."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Calcula la densidad de un bloque",
        "problemLatex": "Un bloque de metal tiene una masa de $50\\,\\text{g}$ y ocupa un volumen de $10\\,\\text{cm}^3$. ¿Cuál es su densidad?",
        "stepsLatex": [
          "Identificamos los datos: $m = 50\\,\\text{g}$, $V = 10\\,\\text{cm}^3$.",
          "Aplicamos la fórmula: $\\rho = \\frac{m}{V}$.",
          "Sustituimos: $\\rho = \\frac{50}{10} = 5\\,\\text{g/cm}^3$."
        ],
        "finalAnswerLatex": "$\\rho = 5\\,\\text{g/cm}^3$"
      },
      {
        "level": "EXAMEN",
        "title": "Densidad y flotación en agua",
        "problemLatex": "Un objeto tiene una masa de $200\\,\\text{g}$ y un volumen de $250\\,\\text{cm}^3$. ¿Flotará o se hundirá en agua pura ($\\rho_{\\text{agua}} = 1\\,\\text{g/cm}^3$)? Justifica.",
        "stepsLatex": [
          "Calculamos la densidad del objeto: $\\rho = \\frac{200}{250} = 0.8\\,\\text{g/cm}^3$.",
          "Comparamos con la densidad del agua: $0.8 < 1$.",
          "Como la densidad del objeto es menor que la del agua, el objeto flotará."
        ],
        "finalAnswerLatex": "Flota, porque $\\rho_{\\text{obj}} = 0.8\\,\\text{g/cm}^3 < 1\\,\\text{g/cm}^3$."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: multiplicar masa por volumen",
      "wrongLatex": "$\\rho = m \\times V = 20 \\times 4 = 80\\,\\text{g/cm}^3$ (incorrecto)",
      "rightTitle": "Forma correcta: dividir masa entre volumen",
      "rightLatex": "$\\rho = \\frac{m}{V} = \\frac{20}{4} = 5\\,\\text{g/cm}^3$ (correcto)",
      "whyItHappens": "A veces confundimos la fórmula y multiplicamos en lugar de dividir. Recuerda: la densidad es masa **por** unidad de volumen, eso significa división. Piensa: si tienes más volumen para la misma masa, la densidad debe ser menor, y eso solo pasa si divides."
    },
    "miniCheck": {
      "prompt": "⚡ Si un objeto tiene masa $30\\,\\text{g}$ y volumen $15\\,\\text{cm}^3$, ¿cuál es su densidad?",
      "options": [
        "$2\\,\\text{g/cm}^3$",
        "$45\\,\\text{g/cm}^3$",
        "$0.5\\,\\text{g/cm}^3$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Dividiste $30 \\div 15 = 2$. La densidad es $2\\,\\text{g/cm}^3$.",
      "retryFeedback": "Casi. Recuerda que la densidad es masa dividida entre volumen: $30 \\div 15$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Un material tiene densidad $0.7\\,\\text{g/cm}^3$. ¿Flotará en agua?",
        "options": [
          "Sí, porque es menos denso que el agua",
          "No, porque es más denso que el agua",
          "Depende de la masa"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $0.7 < 1$, así que flota.",
        "retryFeedback": "Piensa: el agua tiene densidad $1\\,\\text{g/cm}^3$. Si el material tiene $0.7$, es menor, entonces flota."
      }
    ],
    "funSuccessMessages": [
      "¡Densidad calculada con éxito! Eres un experto en apretar masa.",
      "¡Excelente! Ya sabes si flota o se hunde.",
      "¡Genial! La densidad no tiene secretos para ti."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la fórmula: $\\rho = m/V$.",
      "Casi lo tienes, recuerda dividir masa entre volumen."
    ]
  },
  "tema-niv-fis-presion-solida": {
    "topicId": "tema-niv-fis-presion-solida",
    "realWorldHook": "¿Alguna vez viste que una aguja pincha fácil pero una tabla ancha no te hace daño aunque te pares encima? Eso pasa porque la presión depende de qué tan repartida está la fuerza. En Bolivia, cuando caminas por la nieve en el altiplano con raquetas anchas, no te hundes; pero con zapatillas normales sí. ¡La presión está en todas partes!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué si clavo un clavo con la punta hacia abajo entra fácil, pero si lo pongo con la cabeza plana no entra?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira, la fuerza es la misma, pero el área cambia. En el gráfico vemos una fuerza de 100 N sobre un área de 2 m², y eso da una presión de 50 Pa. Si el área fuera más pequeña, como la punta de un clavo, la presión sería enorme. Es como pisar la nieve: con raquetas anchas repartes tu peso en más área y la presión baja, por eso no te hundes. Con zapatillas el área es pequeña y la presión es alta, por eso te hundes.",
      "mateoAha": "¡Ah! Entonces la presión es como la fuerza pero concentrada en un espacio pequeño. ¡Por eso la aguja pincha!"
    },
    "visualDiagramUrl": "svg://physics-free-body?m=A+%3D+2+m%C2%B2&w=F+%3D+100+N&up=P+%3D+50+Pa",
    "visualDiagramCaption": "Fuerza de 100 N apoyada sobre un área de 2 m² produce una presión P = 50 Pa.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Entender qué es presión",
        "title": "La presión mide la fuerza repartida en un área: $P = \\frac{F}{A}$",
        "detail": "La **presión** nos dice cuánta fuerza actúa sobre cada metro cuadrado de superficie.\nSe calcula dividiendo la fuerza entre el área: $P = \\frac{F}{A}$.\nSus unidades son **Pascales (Pa)**, que equivalen a $\\text{N/m}^2$."
      },
      {
        "badge": "2️⃣ Paso clave: Identificar fuerza y área",
        "title": "La fuerza se mide en Newtons (N) y el área en metros cuadrados (m²)",
        "detail": "La **fuerza** es un empuje o tirón, como el peso de un objeto. Se mide en **Newtons (N)**.\nEl **área** es la superficie sobre la que actúa esa fuerza, medida en **metros cuadrados (m²)**.\nPor ejemplo, si empujas una caja con 100 N sobre una superficie de 2 m², esos son tus datos."
      },
      {
        "badge": "3️⃣ Paso clave: Aplicar la fórmula",
        "title": "Dividimos la fuerza entre el área: $P = \\frac{100\\,\\text{N}}{2\\,\\text{m}^2} = 50\\,\\text{Pa}$",
        "detail": "Reemplazamos los valores en la fórmula: $P = \\frac{100}{2}$.\nEl resultado es $50$.\nLa unidad es Pascal (Pa), así que la presión es **$50\\,\\text{Pa}$**."
      },
      {
        "badge": "4️⃣ Paso clave: Interpretar el resultado",
        "title": "Una presión de $50\\,\\text{Pa}$ significa que hay $50\\,\\text{N}$ de fuerza por cada metro cuadrado",
        "detail": "Imagina que divides la superficie en cuadrados de $1\\,\\text{m}^2$.\nEn cada uno de esos cuadrados hay una fuerza de $50\\,\\text{N}$ empujando.\nSi el área fuera más pequeña, la presión sería mayor; si el área fuera más grande, la presión sería menor."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Calculando la presión de una caja",
        "problemLatex": "Una caja ejerce una fuerza de $200\\,\\text{N}$ sobre una superficie de $4\\,\\text{m}^2$. ¿Cuál es la presión?",
        "stepsLatex": [
          "Identificamos los datos: $F = 200\\,\\text{N}$, $A = 4\\,\\text{m}^2$.",
          "Usamos la fórmula: $P = \\frac{F}{A}$.",
          "Reemplazamos: $P = \\frac{200}{4} = 50\\,\\text{Pa}$."
        ],
        "finalAnswerLatex": "$P = 50\\,\\text{Pa}$"
      },
      {
        "level": "EXAMEN",
        "title": "Presión de una aguja vs. una tabla",
        "problemLatex": "Una aguja ejerce una fuerza de $10\\,\\text{N}$ sobre un área de $0.01\\,\\text{m}^2$. Una tabla ejerce la misma fuerza sobre un área de $0.5\\,\\text{m}^2$. ¿Cuál ejerce mayor presión y cuánto?",
        "stepsLatex": [
          "Para la aguja: $P_{\\text{aguja}} = \\frac{10}{0.01} = 1000\\,\\text{Pa}$.",
          "Para la tabla: $P_{\\text{tabla}} = \\frac{10}{0.5} = 20\\,\\text{Pa}$.",
          "Comparamos: $1000\\,\\text{Pa} > 20\\,\\text{Pa}$, así que la aguja ejerce mayor presión."
        ],
        "finalAnswerLatex": "La aguja ejerce mayor presión: $1000\\,\\text{Pa}$ frente a $20\\,\\text{Pa}$ de la tabla."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: multiplicar fuerza por área",
      "wrongLatex": "$P = F \\times A = 100 \\times 2 = 200\\,\\text{Pa}$ (incorrecto)",
      "rightTitle": "Forma correcta: dividir fuerza entre área",
      "rightLatex": "$P = \\frac{F}{A} = \\frac{100}{2} = 50\\,\\text{Pa}$ (correcto)",
      "whyItHappens": "A veces confundimos la fórmula y pensamos que la presión es fuerza por área. Pero la presión es fuerza **repartida** entre el área, por eso se divide. Recuerda: si el área es más grande, la presión disminuye."
    },
    "miniCheck": {
      "prompt": "⚡ Si duplicas la fuerza pero mantienes el área, ¿qué pasa con la presión?",
      "options": [
        "Se duplica",
        "Se reduce a la mitad",
        "No cambia"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! La presión es directamente proporcional a la fuerza. Si la fuerza se duplica, la presión también se duplica.",
      "retryFeedback": "Casi. Piensa: $P = F/A$. Si $F$ aumenta al doble y $A$ sigue igual, ¿qué pasa con $P$?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si mantienes la fuerza pero reduces el área a la mitad, ¿qué pasa con la presión?",
        "options": [
          "Se duplica",
          "Se reduce a la mitad",
          "No cambia"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! La presión es inversamente proporcional al área. Si el área se reduce a la mitad, la presión se duplica.",
        "retryFeedback": "Recuerda: $P = F/A$. Si $A$ se hace más pequeña, el denominador disminuye, así que $P$ aumenta."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la presión en sólidos.",
      "¡Eso es! Sigue así, vas muy bien.",
      "¡Perfecto! La presión ya no tiene secretos para ti."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la fórmula y vuelve a intentarlo.",
      "Casi lo tienes, recuerda dividir fuerza entre área."
    ]
  },
  "tema-niv-fis-fluidos": {
    "topicId": "tema-niv-fis-fluidos",
    "realWorldHook": "Cuando buceas en el Lago Titicaca o cuando bajas al fondo de una piscina, sientes que el agua te aprieta más. Eso es la presión hidrostática: el agua que tienes encima pesa y empuja. En Bolivia, los buzos del Titicaca y los ingenieros que diseñan represas deben calcularla para no tener accidentes.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué cuando me sumerjo en la piscina siento más presión en los oídos mientras más abajo voy? ¿No que el agua es ligera?",
      "profeExplain": "¡Buena pregunta, Mateo! Imagina que estás en el Lago Titicaca. A 4 metros de profundidad, tienes encima una columna de agua de 4 metros de alto. Esa columna pesa muchísimo. La presión hidrostática se calcula con $P = \\rho \\cdot g \\cdot h$. Para agua pura, $\\rho = 1000\\,\\text{kg/m}^3$ y $g = 10\\,\\text{m/s}^2$. Si $h = 4\\,\\text{m}$, entonces $P = 1000 \\times 10 \\times 4 = 40\\,000\\,\\text{Pa}$, que es igual a $40\\,\\text{kPa}$. Por eso, cada metro extra aumenta la presión en $10\\,\\text{kPa}$. ¡No es que el agua sea ligera, es que pesa mucho cuando hay harta!",
      "mateoAha": "¡Ah! Entonces a 4 metros de profundidad la presión es 40 kPa, como si cargara 40 bolsas de un kilo sobre cada centímetro cuadrado. ¡Ahora sí entiendo!"
    },
    "visualDiagramUrl": "svg://physics-fluid?mode=hydro&a=h+%3D+4+m&b=P+%3D+40+kPa&c=Agua+1000",
    "visualDiagramCaption": "A h = 4 m de profundidad en agua (1000 kg/m³), la presión hidrostática es 40 kPa.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: La fórmula",
        "title": "Presión hidrostática: $P = \\rho \\cdot g \\cdot h$",
        "detail": "La presión ($P$) depende de tres cosas:\n- $\\rho$ (rho): densidad del líquido, en $\\text{kg/m}^3$. Para agua pura es $1000\\,\\text{kg/m}^3$.\n- $g$: gravedad, aproximadamente $10\\,\\text{m/s}^2$ en Bolivia.\n- $h$: profundidad desde la superficie hasta el punto, en metros.\n**Multiplica esos tres valores** y obtienes la presión en Pascales (Pa)."
      },
      {
        "badge": "2️⃣ Paso clave: Unidades y significado",
        "title": "¿Qué es un Pascal (Pa)?",
        "detail": "Un Pascal es una unidad muy pequeña de presión: $1\\,\\text{Pa} = 1\\,\\text{N/m}^2$.\nEs como repartir la fuerza de $1$ newton (el peso de una manzana pequeña) sobre un cuadrado de $1$ metro de lado.\nPor eso, para presiones grandes usamos el kiloPascal (kPa): $1\\,\\text{kPa} = 1000\\,\\text{Pa}$."
      },
      {
        "badge": "3️⃣ Paso clave: Aplicar la fórmula",
        "title": "Ejemplo: $h = 4\\,\\text{m}$ en agua",
        "detail": "Datos: $\\rho = 1000\\,\\text{kg/m}^3$, $g = 10\\,\\text{m/s}^2$, $h = 4\\,\\text{m}$.\n$P = 1000 \\times 10 \\times 4$\n$P = 40\\,000\\,\\text{Pa}$\nPara pasar a kPa, divide entre $1000$: $40\\,000 / 1000 = 40\\,\\text{kPa}$.\n**Resultado: $P = 40\\,\\text{kPa}$**."
      },
      {
        "badge": "4️⃣ Paso clave: Regla práctica",
        "title": "Cada metro de agua suma $10\\,\\text{kPa}$",
        "detail": "Como $\\rho \\times g = 1000 \\times 10 = 10\\,000$, entonces $P = 10\\,000 \\times h$.\nSi $h$ está en metros, $P$ sale en Pa.\nPara obtener kPa directamente: $P(\\text{kPa}) = 10 \\times h(\\text{m})$.\nAsí, a $4\\,\\text{m}$: $P = 10 \\times 4 = 40\\,\\text{kPa}$. ¡Fácil!"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Presión a 2 metros de profundidad",
        "problemLatex": "¿Cuál es la presión hidrostática a $h = 2\\,\\text{m}$ de profundidad en agua pura? ($\\rho = 1000\\,\\text{kg/m}^3$, $g = 10\\,\\text{m/s}^2$).",
        "stepsLatex": [
          "Identificamos: $\\rho = 1000\\,\\text{kg/m}^3$, $g = 10\\,\\text{m/s}^2$, $h = 2\\,\\text{m}$.",
          "Aplicamos la fórmula: $P = \\rho \\cdot g \\cdot h$.",
          "$P = 1000 \\times 10 \\times 2 = 20\\,000\\,\\text{Pa}$.",
          "Convertimos a kPa: $20\\,000 / 1000 = 20\\,\\text{kPa}$."
        ],
        "finalAnswerLatex": "$P = 20\\,\\text{kPa}$"
      },
      {
        "level": "EXAMEN",
        "title": "Presión en el fondo de una piscina",
        "problemLatex": "Una piscina tiene $3\\,\\text{m}$ de profundidad y está llena de agua pura. ¿Cuál es la presión hidrostática en el fondo? Expresa el resultado en kPa y en Pa.",
        "stepsLatex": [
          "Datos: $\\rho = 1000\\,\\text{kg/m}^3$, $g = 10\\,\\text{m/s}^2$, $h = 3\\,\\text{m}$.",
          "$P = \\rho \\cdot g \\cdot h = 1000 \\times 10 \\times 3$.",
          "$P = 30\\,000\\,\\text{Pa}$.",
          "En kPa: $30\\,000 / 1000 = 30\\,\\text{kPa}$."
        ],
        "finalAnswerLatex": "$P = 30\\,000\\,\\text{Pa} = 30\\,\\text{kPa}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir Pa con kPa",
      "wrongLatex": "Si $P = 40\\,000\\,\\text{Pa}$, escribir $P = 40\\,\\text{Pa}$ (olvidando dividir entre 1000).",
      "rightTitle": "Forma correcta: convertir unidades",
      "rightLatex": "$P = 40\\,000\\,\\text{Pa} = 40\\,\\text{kPa}$ porque $1\\,\\text{kPa} = 1000\\,\\text{Pa}$.",
      "whyItHappens": "Es fácil olvidar que 1 kPa son 1000 Pa. Para evitarlo, siempre que veas 'k' piensa en 'mil'. Si tienes Pa y quieres kPa, divide entre 1000; si tienes kPa y quieres Pa, multiplica por 1000."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la presión hidrostática a $5\\,\\text{m}$ de profundidad en agua pura? ($\\rho = 1000\\,\\text{kg/m}^3$, $g = 10\\,\\text{m/s}^2$)",
      "options": [
        "$50\\,\\text{Pa}$",
        "$50\\,\\text{kPa}$",
        "$500\\,\\text{kPa}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! $P = 1000 \\times 10 \\times 5 = 50\\,000\\,\\text{Pa} = 50\\,\\text{kPa}$. Cada metro suma 10 kPa, así que 5 metros suman 50 kPa.",
      "retryFeedback": "Casi. Recuerda: $P = \\rho \\cdot g \\cdot h$. Multiplica $1000 \\times 10 \\times 5$ y luego convierte a kPa dividiendo entre 1000."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si la presión hidrostática en agua es $30\\,\\text{kPa}$, ¿a qué profundidad estamos? ($\\rho = 1000\\,\\text{kg/m}^3$, $g = 10\\,\\text{m/s}^2$)",
        "options": [
          "$3\\,\\text{m}$",
          "$30\\,\\text{m}$",
          "$300\\,\\text{m}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Despejamos $h = P / (\\rho g)$. Pero cuidado: $P$ debe estar en Pa. $30\\,\\text{kPa} = 30\\,000\\,\\text{Pa}$. Entonces $h = 30\\,000 / (1000 \\times 10) = 3\\,\\text{m}$.",
        "retryFeedback": "Pista: primero convierte $30\\,\\text{kPa}$ a Pa multiplicando por 1000. Luego usa $h = P / (\\rho g)$."
      }
    ],
    "funSuccessMessages": [
      "¡Eres un crack de la presión hidrostática!",
      "¡Sigue así, dominas la fórmula!",
      "¡Perfecto! Ya puedes bucear en el Titicaca sin miedo."
    ],
    "funErrorMessages": [
      "Tranquilo, revisa las unidades: ¿Pa o kPa?",
      "Casi lo tienes, vuelve a multiplicar $\\rho \\times g \\times h$."
    ]
  },
  "tema-niv-fis-pascal": {
    "topicId": "tema-niv-fis-pascal",
    "realWorldHook": "Cuando vas al mecánico y levantan un auto enorme con un gato hidráulico, o cuando en una represa el agua empuja con fuerza, ahí está el Principio de Pascal y el Empuje de Arquímedes. En Bolivia, los mineros usan prensas hidráulicas para ajustar piezas, y en el lago Titicaca los botes flotan gracias al empuje del agua.",
    "comic": {
      "mateoAsk": "Profe, ¿cómo hace un gato hidráulico para levantar un auto que pesa más de 1000 kg si yo solo empujo con mi brazo?",
      "profeExplain": "¡Buena pregunta, Mateo! Imagina una prensa hidráulica como una palanca hecha de líquido. En el pistón pequeño aplicas una fuerza de 20 N sobre un área de 2 cm². Esa presión se transmite igual a todo el líquido. En el pistón grande, que tiene 10 cm² (5 veces más área), la fuerza se multiplica por 5: 20 N × 5 = 100 N. ¡Por eso puedes levantar cosas pesadas con poca fuerza!",
      "mateoAha": "¡Ah! Entonces la fuerza se multiplica porque el área es más grande, ¡no porque sume áreas!"
    },
    "visualDiagramUrl": "svg://physics-fluid?mode=pascal&a=20+N&b=2+cm%C2%B2&c=100+N&d=10+cm%C2%B2",
    "visualDiagramCaption": "Prensa hidráulica: 20 N en 2 cm² se multiplican a 100 N en el pistón de 10 cm².",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Presión",
        "title": "La presión es fuerza repartida en área: $P = \\frac{F}{A}$",
        "detail": "La presión (P) es cuánta fuerza (F) empuja sobre cada pedacito de área (A).\nSe mide en pascales (Pa). 1 Pa = 1 N/m².\nEjemplo: si empujas con 20 N sobre 2 cm², la presión es grande porque el área es pequeña."
      },
      {
        "badge": "2️⃣ Paso clave: Principio de Pascal",
        "title": "En un líquido encerrado, la presión se transmite igual en todas direcciones: $P_1 = P_2$",
        "detail": "Si aplicas presión en un punto de un líquido encerrado, esa misma presión llega a todos los puntos.\nPor eso: $\\frac{F_1}{A_1} = \\frac{F_2}{A_2}$.\nEsto permite multiplicar fuerzas usando áreas diferentes."
      },
      {
        "badge": "3️⃣ Paso clave: Prensa hidráulica",
        "title": "Fórmula de la prensa: $\\frac{F_1}{A_1} = \\frac{F_2}{A_2}$",
        "detail": "Despejamos la fuerza grande: $F_2 = F_1 \\times \\frac{A_2}{A_1}$.\nEl cociente $\\frac{A_2}{A_1}$ es el factor de multiplicación.\nEjemplo: $F_1 = 20\\,\\text{N}$, $A_1 = 2\\,\\text{cm}^2$, $A_2 = 10\\,\\text{cm}^2$.\n$F_2 = 20 \\times \\frac{10}{2} = 20 \\times 5 = 100\\,\\text{N}$."
      },
      {
        "badge": "4️⃣ Paso clave: Empuje de Arquímedes",
        "title": "Empuje: $E = \\rho_{\\text{liq}} \\, g \\, V_{\\text{sum}}$",
        "detail": "Todo cuerpo sumergido recibe un empuje hacia arriba igual al peso del líquido desalojado.\n$\\rho_{\\text{liq}}$ es la densidad del líquido (kg/m³), $g$ es la gravedad (9.8 m/s²), $V_{\\text{sum}}$ es el volumen sumergido (m³).\nSi el empuje iguala al peso, el objeto flota."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Prensa hidráulica sencilla",
        "problemLatex": "En una prensa hidráulica, el pistón pequeño tiene área $A_1 = 2\\,\\text{cm}^2$ y recibe una fuerza $F_1 = 20\\,\\text{N}$. El pistón grande tiene área $A_2 = 10\\,\\text{cm}^2$. ¿Qué fuerza $F_2$ se obtiene?",
        "stepsLatex": [
          "Usamos la fórmula de Pascal: $\\frac{F_1}{A_1} = \\frac{F_2}{A_2}$.",
          "Despejamos $F_2$: $F_2 = F_1 \\times \\frac{A_2}{A_1}$.",
          "Sustituimos: $F_2 = 20\\,\\text{N} \\times \\frac{10\\,\\text{cm}^2}{2\\,\\text{cm}^2} = 20 \\times 5 = 100\\,\\text{N}$."
        ],
        "finalAnswerLatex": "$F_2 = 100\\,\\text{N}$"
      },
      {
        "level": "EXAMEN",
        "title": "Empuje y flotación",
        "problemLatex": "Un bloque de madera de volumen $V = 0.002\\,\\text{m}^3$ flota en agua dulce ($\\rho = 1000\\,\\text{kg/m}^3$). Si está sumergido la mitad de su volumen, ¿cuál es el empuje que recibe? Usa $g = 9.8\\,\\text{m/s}^2$.",
        "stepsLatex": [
          "El volumen sumergido es la mitad: $V_{\\text{sum}} = \\frac{0.002}{2} = 0.001\\,\\text{m}^3$.",
          "Aplicamos Arquímedes: $E = \\rho \\, g \\, V_{\\text{sum}}$.",
          "Sustituimos: $E = 1000 \\times 9.8 \\times 0.001 = 9.8\\,\\text{N}$."
        ],
        "finalAnswerLatex": "$E = 9.8\\,\\text{N}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: sumar áreas",
      "wrongLatex": "$F_2 = F_1 + (A_2 - A_1) = 20 + (10 - 2) = 28\\,\\text{N}$",
      "rightTitle": "Forma correcta: multiplicar por el cociente",
      "rightLatex": "$F_2 = F_1 \\times \\frac{A_2}{A_1} = 20 \\times \\frac{10}{2} = 100\\,\\text{N}$",
      "whyItHappens": "Es común pensar que si el área aumenta, la fuerza aumenta sumando la diferencia. Pero la presión se conserva, así que la fuerza crece proporcionalmente al área: se multiplica por el cociente $A_2/A_1$."
    },
    "miniCheck": {
      "prompt": "⚡ Si en una prensa hidráulica el área grande es 4 veces la pequeña, ¿cuántas veces se multiplica la fuerza?",
      "options": [
        "4 veces",
        "2 veces",
        "8 veces"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! La fuerza se multiplica por el cociente de áreas: $A_2/A_1 = 4$.",
      "retryFeedback": "Pista: recuerda que $F_2 = F_1 \\times (A_2/A_1)$. Si $A_2$ es 4 veces $A_1$, el cociente es 4."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Un objeto flota en agua. ¿Qué relación hay entre el empuje y su peso?",
        "options": [
          "El empuje es mayor que el peso",
          "El empuje es igual al peso",
          "El empuje es menor que el peso"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! Para que flote en equilibrio, el empuje iguala al peso.",
        "retryFeedback": "Pista: si el empuje fuera mayor, subiría; si fuera menor, se hundiría. Para flotar quieto, deben ser iguales."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la prensa hidráulica.",
      "¡Excelente! Pascal estaría orgulloso.",
      "¡Muy bien! Sigue así, científico."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la fórmula y vuelve a intentar.",
      "Casi lo tienes, recuerda que la presión se transmite igual."
    ]
  },
  "tema-niv-fis-termodinamica": {
    "topicId": "tema-niv-fis-termodinamica",
    "realWorldHook": "¿Alguna vez viste el pronóstico del tiempo en la tele y dijeron \"hoy hará 27°C en Santa Cruz\"? Esa temperatura también se puede escribir como 300 K, y los científicos la usan para calcular cosas como cuánto se calienta el aire o si el agua hervirá. En Bolivia, cuando cocinas en el altiplano a 4000 metros, el agua hierve a menos de 100°C, y para entender por qué necesitas la escala Kelvin.",
    "comic": {
      "mateoAsk": "Profe, si la escala Kelvin es 273 unidades mayor que Celsius, ¿por qué cuando convierto 27°C a Kelvin me da 300 K? ¿No debería ser 27 - 273?",
      "profeExplain": "¡Buena pregunta, Mateo! Imagina que la escala Celsius y la Kelvin son dos escaleras. La escalera Celsius tiene su cero en el escalón 273 de la escalera Kelvin. Entonces, si estás en el escalón 27 de Celsius, para saber tu posición en Kelvin subes 273 escalones: 27 + 273 = 300. Por eso 27°C equivale a 300 K. Siempre se suma 273, nunca se resta.",
      "mateoAha": "¡Ah! Entonces Kelvin siempre está 273 escalones más arriba. ¡Sumar 273 es como subir esos escalones!"
    },
    "visualDiagramUrl": "svg://physics-thermal?mode=scales&c=27+%C2%B0C&k=300+K",
    "visualDiagramCaption": "Conversión térmica: 27 °C + 273 = 300 K.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: entender las escalas",
        "title": "La escala Celsius y la escala Kelvin",
        "detail": "La escala Celsius (°C) es la que usamos todos los días en Bolivia para el clima.\nLa escala Kelvin (K) es la que usan los científicos en termodinámica porque empieza en el cero absoluto, la temperatura más fría posible.\nEl cero absoluto es 0 K, que equivale a -273°C."
      },
      {
        "badge": "2️⃣ Paso clave: la regla de oro",
        "title": "Fórmula para convertir de °C a K: $T(\\text{K}) = T(^\\circ\\text{C}) + 273$",
        "detail": "Para pasar de grados Celsius a Kelvin, **siempre sumas 273**.\nLa fórmula es: $T(\\text{K}) = T(^\\circ\\text{C}) + 273$.\nPor ejemplo, si tienes 27°C, entonces $T = 27 + 273 = 300\\text{ K}$."
      },
      {
        "badge": "3️⃣ Paso clave: convertir de K a °C",
        "title": "Fórmula inversa: $T(^\\circ\\text{C}) = T(\\text{K}) - 273$",
        "detail": "Si tienes Kelvin y quieres Celsius, **restas 273**.\nLa fórmula es: $T(^\\circ\\text{C}) = T(\\text{K}) - 273$.\nPor ejemplo, 300 K equivalen a $300 - 273 = 27^\\circ\\text{C}$."
      },
      {
        "badge": "4️⃣ Paso clave: la trampa común",
        "title": "No confundas la dirección de la conversión",
        "detail": "Un error típico es restar 273 cuando pasas de °C a K.\nRecuerda: **de °C a K se suma**, de K a °C se resta.\nPiensa en la analogía Mashal: Kelvin arranca 273 escalones abajo del cero de Celsius, así que para ir de Celsius a Kelvin subes 273 escalones."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Convertir 27°C a Kelvin",
        "problemLatex": "Convierte $27^\\circ\\text{C}$ a Kelvin usando la fórmula $T(\\text{K}) = T(^\\circ\\text{C}) + 273$.",
        "stepsLatex": [
          "Paso 1: Identificar la temperatura en Celsius: $T(^\\circ\\text{C}) = 27$.",
          "Paso 2: Aplicar la fórmula: $T(\\text{K}) = 27 + 273$.",
          "Paso 3: Sumar: $T(\\text{K}) = 300$."
        ],
        "finalAnswerLatex": "$27^\\circ\\text{C} = 300\\text{ K}$"
      },
      {
        "level": "EXAMEN",
        "title": "Convertir 300 K a Celsius y comparar",
        "problemLatex": "Un termómetro marca $300\\text{ K}$. ¿Cuál es su temperatura en grados Celsius? Luego, si la temperatura aumenta en $10^\\circ\\text{C}$, ¿cuál será la nueva temperatura en Kelvin?",
        "stepsLatex": [
          "Paso 1: Convertir 300 K a °C: $T(^\\circ\\text{C}) = 300 - 273 = 27^\\circ\\text{C}$.",
          "Paso 2: Aumentar 10°C: nueva temperatura en °C = $27 + 10 = 37^\\circ\\text{C}$.",
          "Paso 3: Convertir a Kelvin: $T(\\text{K}) = 37 + 273 = 310\\text{ K}$."
        ],
        "finalAnswerLatex": "$300\\text{ K} = 27^\\circ\\text{C}$; nueva temperatura: $310\\text{ K}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: restar 273",
      "wrongLatex": "Para convertir $27^\\circ\\text{C}$ a Kelvin, restan: $27 - 273 = -246\\text{ K}$ (¡incorrecto!)",
      "rightTitle": "Forma correcta: sumar 273",
      "rightLatex": "Para convertir $27^\\circ\\text{C}$ a Kelvin, suman: $27 + 273 = 300\\text{ K}$ (¡correcto!)",
      "whyItHappens": "Ocurre porque confunden la dirección de la conversión. Recuerda: Kelvin siempre es 273 unidades mayor que Celsius, así que de °C a K se suma, y de K a °C se resta."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la temperatura en Kelvin de $0^\\circ\\text{C}$?",
      "options": [
        "$0\\text{ K}$",
        "$273\\text{ K}$",
        "$-273\\text{ K}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! $0^\\circ\\text{C} + 273 = 273\\text{ K}$. El cero Celsius está 273 escalones arriba del cero absoluto.",
      "retryFeedback": "Casi. Recuerda que para pasar de °C a K se suma 273. Entonces $0 + 273 = 273\\text{ K}$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si conviertes $100^\\circ\\text{C}$ a Kelvin, ¿qué obtienes?",
        "options": [
          "$100\\text{ K}$",
          "$373\\text{ K}$",
          "$-173\\text{ K}$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $100 + 273 = 373\\text{ K}$. Esa es la temperatura de ebullición del agua a nivel del mar.",
        "retryFeedback": "Pista: suma 273 a 100. $100 + 273 = 373\\text{ K}$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la conversión de °C a K.",
      "¡Sigue así! La termodinámica se te da muy bien.",
      "¡Perfecto! Ahora puedes convertir temperaturas como un científico."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundirse al principio. Recuerda: de °C a K se suma 273.",
      "¡Tú puedes! Vuelve a intentarlo, solo es cuestión de practicar la suma."
    ]
  },
  "tema-niv-fis-calor-sens": {
    "topicId": "tema-niv-fis-calor-sens",
    "realWorldHook": "Cuando calentás agua para el mate o para cocinar en Bolivia, necesitás saber cuánta energía (calor) hay que darle. Por ejemplo, para hervir 2 litros de agua para el té, usás la fórmula del calor sensible. ¡Es como calcular cuánto gas o electricidad vas a gastar!",
    "comic": {
      "mateoAsk": "Profe, si caliento 100 g de agua de 20 °C a 50 °C, ¿cuánto calor necesito? No entiendo bien eso de ΔT.",
      "profeExplain": "¡Buena pregunta, Mateo! Mirá el gráfico: tenemos 100 g de agua, y la temperatura cambia de 20 °C a 50 °C. La diferencia es ΔT = 50 - 20 = 30 °C. Como el calor específico del agua es 1 cal/(g·°C), multiplicamos: Q = 100 g × 1 cal/(g·°C) × 30 °C = 3000 cal. ¡Exactamente lo que muestra el gráfico!",
      "mateoAha": "¡Ah! Entonces ΔT es solo la diferencia de temperatura, no la temperatura final. ¡Y multiplicando masa por calor específico por ΔT obtengo las calorías!"
    },
    "visualDiagramUrl": "svg://physics-thermal?mode=heat&c=100+g&k=30+%C2%B0C&q=3000+cal",
    "visualDiagramCaption": "Calentar 100 g de agua en ΔT = 30 °C requiere Q = 3000 cal.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Entiende qué es calor sensible",
        "title": "El calor sensible cambia la temperatura sin cambiar de estado",
        "detail": "El calor sensible es la energía que absorbemos o cedemos para que una sustancia cambie su temperatura.\n**No hay cambio de estado** (como de líquido a gas).\nPor ejemplo, calentar agua líquida de 20 °C a 50 °C es calor sensible."
      },
      {
        "badge": "2️⃣ La fórmula clave",
        "title": "$Q = m \\cdot c \\cdot \\Delta T$",
        "detail": "Donde:\n- $Q$ = calor (en calorías, cal)\n- $m$ = masa (en gramos, g)\n- $c$ = calor específico (cal/(g·°C))\n- $\\Delta T = T_f - T_i$ = cambio de temperatura (en °C)\n**Siempre usa la diferencia**, no solo la temperatura final."
      },
      {
        "badge": "3️⃣ Calor específico del agua",
        "title": "Para el agua: $c = 1 \\text{ cal/(g·°C)}$",
        "detail": "El agua es especial: su calor específico es 1 cal/(g·°C).\nEso significa que **1 gramo de agua necesita 1 caloría para subir 1 °C**.\nOtros materiales tienen otros valores (por ejemplo, el hierro tiene $c \\approx 0.11$)."
      },
      {
        "badge": "4️⃣ Calcula ΔT correctamente",
        "title": "$\\Delta T = T_f - T_i$",
        "detail": "Resta la temperatura inicial de la final.\nSi el agua va de 20 °C a 50 °C:\n$\\Delta T = 50 - 20 = 30\\,^\\circ\\text{C}$.\n**No uses 50 °C directamente**; eso es un error común."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Calentar agua para el mate",
        "problemLatex": "¿Cuánto calor se necesita para calentar $200\\text{ g}$ de agua desde $25^\\circ\\text{C}$ hasta $75^\\circ\\text{C}$?",
        "stepsLatex": [
          "Identifica los datos: $m = 200\\text{ g}$, $T_i = 25^\\circ\\text{C}$, $T_f = 75^\\circ\\text{C}$, $c = 1\\text{ cal/(g·°C)}$.",
          "Calcula $\\Delta T = T_f - T_i = 75 - 25 = 50^\\circ\\text{C}$.",
          "Aplica la fórmula: $Q = m \\cdot c \\cdot \\Delta T = 200 \\times 1 \\times 50 = 10000\\text{ cal}$."
        ],
        "finalAnswerLatex": "$Q = 10000\\text{ cal}$"
      },
      {
        "level": "EXAMEN",
        "title": "Enfriamiento del agua",
        "problemLatex": "Si $500\\text{ g}$ de agua se enfrían de $80^\\circ\\text{C}$ a $20^\\circ\\text{C}$, ¿cuánto calor cede al ambiente? (Indica si es positivo o negativo).",
        "stepsLatex": [
          "Datos: $m = 500\\text{ g}$, $T_i = 80^\\circ\\text{C}$, $T_f = 20^\\circ\\text{C}$, $c = 1\\text{ cal/(g·°C)}$.",
          "Calcula $\\Delta T = T_f - T_i = 20 - 80 = -60^\\circ\\text{C}$.",
          "Aplica la fórmula: $Q = m \\cdot c \\cdot \\Delta T = 500 \\times 1 \\times (-60) = -30000\\text{ cal}$.",
          "El signo negativo indica que el agua **cede** calor al ambiente."
        ],
        "finalAnswerLatex": "$Q = -30000\\text{ cal}$ (cede $30000\\text{ cal}$)"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: usar $T_f$ en vez de $\\Delta T$",
      "wrongLatex": "Para $100\\text{ g}$ de agua de $20^\\circ\\text{C}$ a $50^\\circ\\text{C}$: $Q = 100 \\times 1 \\times 50 = 5000\\text{ cal}$ (incorrecto).",
      "rightTitle": "Forma correcta: usar $\\Delta T = T_f - T_i$",
      "rightLatex": "$\\Delta T = 50 - 20 = 30^\\circ\\text{C}$; $Q = 100 \\times 1 \\times 30 = 3000\\text{ cal}$ (correcto).",
      "whyItHappens": "Es fácil confundirse y poner solo la temperatura final porque es el número que más resalta. Pero el calor depende del **cambio**, no del valor absoluto. Siempre calcula primero $\\Delta T$."
    },
    "miniCheck": {
      "prompt": "⚡ Si calientas $50\\text{ g}$ de agua de $10^\\circ\\text{C}$ a $30^\\circ\\text{C}$, ¿cuál es el valor de $\\Delta T$?",
      "options": [
        "$30^\\circ\\text{C}$",
        "$20^\\circ\\text{C}$",
        "$10^\\circ\\text{C}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! $\\Delta T = 30 - 10 = 20^\\circ\\text{C}$. Así se calcula la diferencia de temperatura.",
      "retryFeedback": "Casi. Recuerda que $\\Delta T$ es la diferencia entre la temperatura final y la inicial: $30 - 10$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuánto calor se necesita para calentar $100\\text{ g}$ de agua en $10^\\circ\\text{C}$? (Usa $c = 1\\text{ cal/(g·°C)}$)",
        "options": [
          "$1000\\text{ cal}$",
          "$100\\text{ cal}$",
          "$10\\text{ cal}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $Q = 100 \\times 1 \\times 10 = 1000\\text{ cal}$.",
        "retryFeedback": "Revisa la fórmula: $Q = m \\cdot c \\cdot \\Delta T$. Multiplica $100 \\times 1 \\times 10$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas el calor sensible.",
      "¡Eso es! Sigue así, vas muy bien.",
      "¡Perfecto! Ahora puedes calcular cuánta energía necesitas para calentar agua."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundirse al principio. Revisa el paso a paso.",
      "¡Ánimo! Vuelve a mirar la fórmula y verás que es más fácil de lo que parece."
    ]
  },
  "tema-niv-fis-gases-ideales": {
    "topicId": "tema-niv-fis-gases-ideales",
    "realWorldHook": "Cuando inflas las llantas de tu bicicleta con la bomba, estás comprimiendo el aire: a menor volumen, mayor presión. Y cuando dejas una pelota de fútbol al sol, el aire adentro se calienta y la presión aumenta, por eso puede reventar. En Bolivia, en las minas de Potosí, los gases subterráneos se comportan así con los cambios de temperatura y presión.",
    "comic": {
      "mateoAsk": "Profe, si aprieto el aire de una jeringa tapada, ¿por qué se pone tan duro el émbolo? ¿Y por qué si la caliento se mueve solo?",
      "profeExplain": "¡Exacto, Mateo! Es como una llanta de bicicleta: si la aplastas a la mitad de su volumen, el aire adentro se comprime y la presión se duplica. Mira el gráfico: tenemos un gas a $P_1 = 2\\text{ atm}$ y $V_1 = 6\\text{ L}$. Si lo comprimimos a $V_2 = 3\\text{ L}$ sin cambiar la temperatura, la presión sube a $P_2 = 4\\text{ atm}$. Porque $P_1 V_1 = P_2 V_2$: $2 \\times 6 = 4 \\times 3 = 12$. La presión y el volumen son inversamente proporcionales cuando la temperatura no cambia.",
      "mateoAha": "¡Ah! Entonces si reduzco el volumen a la mitad, la presión se duplica. ¡Como apretar un globo!"
    },
    "visualDiagramUrl": "svg://physics-fluid?mode=boyle&a=2+atm+%C2%B7+6+L&b=V%E2%82%82+%3D+3+L&c=P%E2%82%82+%3D+4+atm",
    "visualDiagramCaption": "Ley de Boyle: comprimir de 6 L a 3 L duplica la presión de 2 atm a 4 atm.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: La regla de oro",
        "title": "Ecuación general de los gases ideales: $\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}$",
        "detail": "Esta fórmula relaciona presión ($P$), volumen ($V$) y temperatura ($T$) de un gas encerrado.\n**La temperatura SIEMPRE debe estar en Kelvin (K)**, nunca en grados Celsius (°C).\nPara convertir: $T(K) = T(°C) + 273$."
      },
      {
        "badge": "2️⃣ Paso clave: Ley de Boyle (T constante)",
        "title": "Si la temperatura no cambia: $P_1 V_1 = P_2 V_2$",
        "detail": "Cuando $T_1 = T_2$, la ecuación general se simplifica a $P_1 V_1 = P_2 V_2$.\nEsto significa que **presión y volumen son inversamente proporcionales**: si uno sube, el otro baja en la misma proporción.\nEjemplo: si $V$ se reduce a la mitad, $P$ se duplica."
      },
      {
        "badge": "3️⃣ Paso clave: Ley de Charles (P constante)",
        "title": "Si la presión no cambia: $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$",
        "detail": "Cuando $P_1 = P_2$, la ecuación general queda $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$.\n**Volumen y temperatura absoluta son directamente proporcionales**: si calientas el gas, se expande; si lo enfrías, se contrae.\nRecuerda: la temperatura debe estar en Kelvin."
      },
      {
        "badge": "4️⃣ Paso clave: Convertir a Kelvin",
        "title": "Conversión obligatoria: $T(K) = T(°C) + 273$",
        "detail": "Antes de usar cualquier fórmula, convierte las temperaturas a Kelvin.\nEjemplo: $27°C = 27 + 273 = 300\\text{ K}$.\n**Nunca uses grados Celsius directamente** en las ecuaciones de gases."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ley de Boyle: compresión a temperatura constante",
        "problemLatex": "Un gas ocupa $6\\text{ L}$ a $2\\text{ atm}$. Si se comprime a $3\\text{ L}$ sin cambiar la temperatura, ¿cuál es la nueva presión?",
        "stepsLatex": [
          "Datos: $P_1 = 2\\text{ atm}$, $V_1 = 6\\text{ L}$, $V_2 = 3\\text{ L}$, $T$ constante.",
          "Usamos Ley de Boyle: $P_1 V_1 = P_2 V_2$.",
          "Despejamos $P_2$: $P_2 = \\frac{P_1 V_1}{V_2}$.",
          "Sustituimos: $P_2 = \\frac{2 \\times 6}{3} = \\frac{12}{3} = 4\\text{ atm}$."
        ],
        "finalAnswerLatex": "$P_2 = 4\\text{ atm}$"
      },
      {
        "level": "EXAMEN",
        "title": "Ley combinada con cambio de temperatura",
        "problemLatex": "Un gas a $2\\text{ atm}$ y $6\\text{ L}$ y $27°C$ se calienta a $127°C$ y se comprime a $3\\text{ L}$. ¿Cuál es la nueva presión?",
        "stepsLatex": [
          "Convertimos temperaturas a Kelvin: $T_1 = 27 + 273 = 300\\text{ K}$, $T_2 = 127 + 273 = 400\\text{ K}$.",
          "Usamos la ecuación general: $\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}$.",
          "Despejamos $P_2$: $P_2 = \\frac{P_1 V_1 T_2}{T_1 V_2}$.",
          "Sustituimos: $P_2 = \\frac{2 \\times 6 \\times 400}{300 \\times 3} = \\frac{4800}{900} = \\frac{16}{3} \\approx 5.33\\text{ atm}$."
        ],
        "finalAnswerLatex": "$P_2 \\approx 5.33\\text{ atm}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: usar grados Celsius",
      "wrongLatex": "Si $T_1 = 27°C$ y $T_2 = 127°C$, usar directamente: $\\frac{2 \\times 6}{27} = \\frac{P_2 \\times 3}{127}$ → $P_2 = \\frac{2 \\times 6 \\times 127}{27 \\times 3} \\approx 18.8\\text{ atm}$ (¡incorrecto!)",
      "rightTitle": "Forma correcta: convertir a Kelvin",
      "rightLatex": "$T_1 = 27 + 273 = 300\\text{ K}$, $T_2 = 127 + 273 = 400\\text{ K}$. Luego: $P_2 = \\frac{2 \\times 6 \\times 400}{300 \\times 3} = \\frac{4800}{900} \\approx 5.33\\text{ atm}$.",
      "whyItHappens": "Es común olvidar que las leyes de los gases usan temperatura absoluta (Kelvin). Al usar Celsius, los resultados son absurdos. Siempre convierte primero: $K = °C + 273$."
    },
    "miniCheck": {
      "prompt": "⚡ Si duplicas la temperatura absoluta de un gas manteniendo la presión constante, ¿qué pasa con su volumen?",
      "options": [
        "Se duplica",
        "Se reduce a la mitad",
        "No cambia"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! Según la Ley de Charles, a presión constante, el volumen es directamente proporcional a la temperatura absoluta. Si $T$ se duplica, $V$ también.",
      "retryFeedback": "Pista: recuerda la Ley de Charles: $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$. Si $T$ aumenta al doble, ¿qué debe pasar con $V$ para mantener la igualdad?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Un gas a $300\\text{ K}$ ocupa $2\\text{ L}$. Si la temperatura baja a $150\\text{ K}$ (presión constante), ¿cuál es el nuevo volumen?",
        "options": [
          "$1\\text{ L}$",
          "$4\\text{ L}$",
          "$2\\text{ L}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! A presión constante, $V$ y $T$ son directamente proporcionales. Si $T$ se reduce a la mitad, $V$ también: $2\\text{ L} \\to 1\\text{ L}$.",
        "retryFeedback": "Usa la Ley de Charles: $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$. Despeja $V_2$ y sustituye: $V_2 = V_1 \\times \\frac{T_2}{T_1} = 2 \\times \\frac{150}{300}$."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas las leyes de los gases.",
      "¡Genial! Sigue así, científico.",
      "¡Perfecto! Ahora puedes explicar por qué las llantas se inflan en verano."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la conversión a Kelvin.",
      "Casi lo tienes, recuerda que la temperatura debe estar en Kelvin."
    ]
  },
  "tema-niv-fis-coulomb": {
    "topicId": "tema-niv-fis-coulomb",
    "realWorldHook": "Cuando frotas un globo con tu chompa y lo acercas a pedacitos de papel, ¡los atraes como por arte de magia! Eso es la fuerza eléctrica. También la usas cuando enchufas tu celular: las cargas que se mueven por el cable son las que te permiten cargarlo. Y en Bolivia, los rayos durante las tormentas son descargas eléctricas gigantes donde las cargas se atraen y repelen con fuerzas enormes.",
    "comic": {
      "mateoAsk": "Profe, si acerco dos cargas y luego las alejo al doble de distancia, ¿la fuerza se hace la mitad? ¿O cómo?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira, la fuerza eléctrica no baja así nomás: baja con el CUADRADO de la distancia. En el gráfico vemos que si la fuerza inicial es de 20 N y duplicamos la distancia (2r), la nueva fuerza es 5 N. ¿Ves? 20 dividido entre 4 da 5. Es como si al alejar los imanes al doble, su fuerza cayera 4 veces más rápido. Por eso la fórmula es $F = k\\frac{|q_1 q_2|}{r^2}$: la $r$ va al cuadrado.",
      "mateoAha": "¡Ah! Entonces si duplico la distancia, la fuerza se divide entre 4, no entre 2. ¡Ya entendí!"
    },
    "visualDiagramUrl": "svg://physics-circuits?mode=coulomb&r1=F+%3D+20+N&r2=2r&req=5+N",
    "visualDiagramCaption": "Ley de Coulomb: si la distancia se duplica (2r), la fuerza de 20 N baja 4 veces a 5 N.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Cargas y signos",
        "title": "Cargas iguales se repelen, cargas opuestas se atraen",
        "detail": "Las cargas eléctricas pueden ser positivas (+) o negativas (−).\n**Si son del mismo signo, se repelen** (se empujan).\n**Si son de signo contrario, se atraen** (se jalan).\nEsto es como dos imanes: polos iguales se repelen, polos distintos se atraen."
      },
      {
        "badge": "2️⃣ La fórmula de Coulomb",
        "title": "La fuerza depende de las cargas y de la distancia al cuadrado",
        "detail": "La Ley de Coulomb se escribe así:\n$$F = k\\frac{|q_1 q_2|}{r^2}$$\nDonde:\n- $F$ es la fuerza eléctrica (en newtons, N).\n- $k$ es una constante ($9\\times10^9\\,\\text{N·m}^2/\\text{C}^2$).\n- $q_1$ y $q_2$ son las cargas (en coulombs, C).\n- $r$ es la distancia entre las cargas (en metros, m).\n**Ojo:** la distancia va al cuadrado en el denominador."
      },
      {
        "badge": "3️⃣ Ley inversa del cuadrado",
        "title": "Si duplicas la distancia, la fuerza se divide entre 4",
        "detail": "Como $r$ está al cuadrado, si la distancia se hace el doble ($2r$), entonces:\n$$(2r)^2 = 4r^2$$\nEso significa que la fuerza nueva será la fuerza original dividida entre 4.\n**Ejemplo del gráfico:** si $F = 20\\,\\text{N}$ y $r$ se duplica a $2r$:\n$$F_{\\text{nueva}} = \\frac{20}{2^2} = \\frac{20}{4} = 5\\,\\text{N}$$\n¡La fuerza bajó de 20 N a 5 N!"
      },
      {
        "badge": "4️⃣ Cómo usar la regla de oro",
        "title": "Regla práctica: $F \\propto \\frac{1}{r^2}$",
        "detail": "Si la distancia se multiplica por un factor $n$, la fuerza se divide entre $n^2$.\n- Si $r$ se duplica ($n=2$), $F$ se divide entre $4$.\n- Si $r$ se triplica ($n=3$), $F$ se divide entre $9$.\n- Si $r$ se reduce a la mitad ($n=1/2$), $F$ se multiplica por $4$.\n**Siempre usa el cuadrado del factor de cambio en la distancia.**"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Duplicando la distancia",
        "problemLatex": "Dos cargas sienten una fuerza de $20\\,\\text{N}$ cuando están a una distancia $r$. Si la distancia se duplica a $2r$, ¿cuál es la nueva fuerza?",
        "stepsLatex": [
          "La fuerza inicial es $F_1 = 20\\,\\text{N}$ con distancia $r$.",
          "La nueva distancia es $r_2 = 2r$.",
          "Como $F \\propto 1/r^2$, la fuerza nueva es $F_2 = F_1 \\cdot \\left(\\frac{r}{2r}\\right)^2 = 20 \\cdot \\frac{1}{4}$.",
          "$F_2 = \\frac{20}{4} = 5\\,\\text{N}$."
        ],
        "finalAnswerLatex": "$F_2 = 5\\,\\text{N}$"
      },
      {
        "level": "EXAMEN",
        "title": "Triplicando la distancia con trampa",
        "problemLatex": "Si la fuerza entre dos cargas es $36\\,\\text{N}$ a cierta distancia $r$, ¿qué fuerza habrá si la distancia se triplica a $3r$? (Cuidado: no dividas entre 3, ¡usa el cuadrado!)",
        "stepsLatex": [
          "Fuerza inicial $F_1 = 36\\,\\text{N}$, distancia $r$.",
          "Nueva distancia $r_2 = 3r$.",
          "La fuerza nueva: $F_2 = F_1 \\cdot \\left(\\frac{r}{3r}\\right)^2 = 36 \\cdot \\frac{1}{9}$.",
          "$F_2 = \\frac{36}{9} = 4\\,\\text{N}$."
        ],
        "finalAnswerLatex": "$F_2 = 4\\,\\text{N}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: dividir entre 2",
      "wrongLatex": "Si $F=20\\,\\text{N}$ y $r$ se duplica, incorrectamente: $F_{\\text{nueva}} = \\frac{20}{2} = 10\\,\\text{N}$.",
      "rightTitle": "Forma correcta: dividir entre $2^2=4$",
      "rightLatex": "Si $F=20\\,\\text{N}$ y $r$ se duplica: $F_{\\text{nueva}} = \\frac{20}{2^2} = \\frac{20}{4} = 5\\,\\text{N}$.",
      "whyItHappens": "Es fácil olvidar que la distancia está elevada al cuadrado en la fórmula. Para no equivocarte, pregúntate: ¿la distancia se multiplicó por 2? Entonces la fuerza se divide entre $2^2=4$."
    },
    "miniCheck": {
      "prompt": "⚡ Si la distancia entre dos cargas se duplica, ¿qué le pasa a la fuerza eléctrica?",
      "options": [
        "Se divide entre 2",
        "Se divide entre 4",
        "Se multiplica por 2"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Como la distancia va al cuadrado, al duplicarse la fuerza se divide entre $2^2=4$.",
      "retryFeedback": "Casi. Recuerda que en la fórmula la distancia está al cuadrado: $r^2$. Si $r$ se hace $2r$, entonces $(2r)^2 = 4r^2$, así que la fuerza se divide entre 4."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si la fuerza inicial es $80\\,\\text{N}$ y la distancia se triplica, ¿cuál es la nueva fuerza?",
        "options": [
          "$80/3 \\approx 26.7\\,\\text{N}$",
          "$80/9 \\approx 8.9\\,\\text{N}$",
          "$80\\times 3 = 240\\,\\text{N}$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Al triplicar la distancia, la fuerza se divide entre $3^2=9$: $80/9 \\approx 8.9\\,\\text{N}$.",
        "retryFeedback": "Piensa: si la distancia se multiplica por 3, la fuerza se divide entre $3^2=9$. Entonces $80/9 \\approx 8.9\\,\\text{N}$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la ley inversa del cuadrado.",
      "¡Eso es! La fuerza eléctrica no es lineal, ¡es cuadrática!",
      "¡Perfecto! Ahora puedes predecir cómo cambia la fuerza al mover las cargas."
    ],
    "funErrorMessages": [
      "No te preocupes, es común olvidar el cuadrado. ¡Sigue practicando!",
      "Casi lo tienes. Recuerda: la distancia va al cuadrado en el denominador."
    ]
  },
  "tema-niv-fis-electricidad": {
    "topicId": "tema-niv-fis-electricidad",
    "realWorldHook": "Cuando cargas tu celular, la corriente que pasa por el cable depende del voltaje del cargador y de la resistencia del circuito. En Bolivia, los cargadores suelen ser de 220 V, y si usas un cable muy delgado (mucha resistencia), el celular carga lento o se calienta. ¡La Ley de Ohm explica por qué!",
    "comic": {
      "mateoAsk": "Profe, si tengo una pila de 12 V y una resistencia de 4 Ω, ¿cuánta corriente pasa? ¿Multiplico 12 por 4 o divido?",
      "profeExplain": "¡Buena pregunta, Mateo! Imagina que el voltaje es como la presión del agua en una tubería, la corriente es el caudal que sale por el caño y la resistencia es lo angosto de la tubería. En nuestro circuito, la presión es de 12 V y la tubería tiene una resistencia de 4 Ω. Para saber el caudal, dividimos la presión entre la resistencia: $$I = \\frac{V}{R} = \\frac{12}{4} = 3\\text{ A}$$. Así que circulan 3 amperios.",
      "mateoAha": "¡Ah! Entonces la corriente es 3 A, no 48. ¡Divido, no multiplico!"
    },
    "visualDiagramUrl": "svg://ohm-circuit?v=12+V&r=4+%CE%A9&i=3+A",
    "visualDiagramCaption": "Ley de Ohm: con V = 12 V y R = 4 Ω, circula una corriente I = 3 A.",
    "detailedSteps": [
      {
        "badge": "1️⃣ La fórmula clave",
        "title": "Ley de Ohm: $V = I \\cdot R$",
        "detail": "El voltaje ($V$) es igual a la corriente ($I$) multiplicada por la resistencia ($R$).\n**Voltaje** se mide en voltios (V), **corriente** en amperios (A) y **resistencia** en ohmios ($\\Omega$).\nEsta fórmula relaciona las tres magnitudes en cualquier circuito."
      },
      {
        "badge": "2️⃣ Despejar la corriente",
        "title": "Si buscas corriente: $I = \\frac{V}{R}$",
        "detail": "Para despejar $I$, dividimos ambos lados entre $R$:\n$$V = I \\cdot R \\quad \\Rightarrow \\quad I = \\frac{V}{R}$$\nAsí, si conoces el voltaje y la resistencia, divides para hallar la corriente."
      },
      {
        "badge": "3️⃣ Despejar la resistencia",
        "title": "Si buscas resistencia: $R = \\frac{V}{I}$",
        "detail": "Para despejar $R$, dividimos ambos lados entre $I$:\n$$V = I \\cdot R \\quad \\Rightarrow \\quad R = \\frac{V}{I}$$\nÚtil cuando conoces el voltaje y la corriente, y quieres saber la resistencia."
      },
      {
        "badge": "4️⃣ El triángulo mágico",
        "title": "Truco del triángulo V-I-R",
        "detail": "Dibuja un triángulo y coloca $V$ arriba, $I$ abajo a la izquierda y $R$ abajo a la derecha.\nTapa la magnitud que buscas: si tapas $V$, queda $I \\cdot R$; si tapas $I$, queda $V/R$; si tapas $R$, queda $V/I$.\n¡Así recuerdas las tres fórmulas en segundos!"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Calcular corriente con voltaje y resistencia",
        "problemLatex": "Un circuito tiene un voltaje de $12\\text{ V}$ y una resistencia de $4\\,\\Omega$. ¿Cuál es la corriente?",
        "stepsLatex": [
          "Identificamos los datos: $V = 12\\text{ V}$, $R = 4\\,\\Omega$.",
          "Usamos la fórmula despejada para corriente: $I = \\frac{V}{R}$.",
          "Sustituimos: $I = \\frac{12}{4} = 3\\text{ A}$."
        ],
        "finalAnswerLatex": "$I = 3\\text{ A}$"
      },
      {
        "level": "EXAMEN",
        "title": "Calcular voltaje con corriente y resistencia",
        "problemLatex": "Si por una resistencia de $5\\,\\Omega$ circula una corriente de $2\\text{ A}$, ¿qué voltaje hay entre sus extremos?",
        "stepsLatex": [
          "Datos: $I = 2\\text{ A}$, $R = 5\\,\\Omega$.",
          "La fórmula de voltaje es $V = I \\cdot R$.",
          "Multiplicamos: $V = 2 \\cdot 5 = 10\\text{ V}$."
        ],
        "finalAnswerLatex": "$V = 10\\text{ V}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: multiplicar V por R",
      "wrongLatex": "Si $V = 12\\text{ V}$ y $R = 4\\,\\Omega$, calcular $I = 12 \\cdot 4 = 48\\text{ A}$ (¡incorrecto!)",
      "rightTitle": "Forma correcta: dividir V entre R",
      "rightLatex": "$I = \\frac{V}{R} = \\frac{12}{4} = 3\\text{ A}$",
      "whyItHappens": "A veces confundimos la fórmula y multiplicamos en lugar de dividir. Recuerda el triángulo: para la corriente, tapa la I y verás V sobre R. ¡Siempre divide!"
    },
    "miniCheck": {
      "prompt": "⚡ Si un circuito tiene $V = 6\\text{ V}$ y $R = 2\\,\\Omega$, ¿cuál es la corriente?",
      "options": [
        "$3\\text{ A}$",
        "$12\\text{ A}$",
        "$4\\text{ A}$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! $I = \\frac{6}{2} = 3\\text{ A}$. ¡Aplicaste bien la fórmula!",
      "retryFeedback": "Casi. Recuerda que $I = V / R$. Divide 6 entre 2."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si $I = 4\\text{ A}$ y $R = 3\\,\\Omega$, ¿cuál es el voltaje?",
        "options": [
          "$12\\text{ V}$",
          "$7\\text{ V}$",
          "$1.33\\text{ V}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $V = I \\cdot R = 4 \\cdot 3 = 12\\text{ V}$.",
        "retryFeedback": "Revisa: para voltaje multiplicas corriente por resistencia."
      }
    ],
    "funSuccessMessages": [
      "¡Eres un crack de la electricidad!",
      "¡La Ley de Ohm no tiene secretos para ti!",
      "¡Sigue así, futuro ingeniero!"
    ],
    "funErrorMessages": [
      "Tranquilo, repasa el triángulo y lo lograrás.",
      "No te preocupes, la práctica te hará experto."
    ]
  },
  "tema-niv-fis-circuitos": {
    "topicId": "tema-niv-fis-circuitos",
    "realWorldHook": "Cuando conectas luces en tu casa o cargas tu celular, los cables y resistencias se combinan en serie o en paralelo. En Bolivia, los técnicos electricistas usan estas reglas para calcular cuánta resistencia total hay en un circuito y evitar que se quemen los aparatos.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué si conecto dos resistencias en paralelo la resistencia total es más pequeña que cada una? ¡No entiendo!",
      "profeExplain": "Mira, Mateo. Imagina que tienes dos peajes en una carretera. Si están en serie, uno tras otro, el freno total es la suma: $R_{\\text{eq}} = R_1 + R_2$. Pero si abres dos carriles en paralelo, el tráfico se reparte y el freno total disminuye. En el gráfico tenemos $6\\,\\Omega$ y $3\\,\\Omega$ en paralelo. La fórmula es $R_{\\text{eq}} = \\frac{R_1 R_2}{R_1 + R_2}$. Reemplazando: $R_{\\text{eq}} = \\frac{6 \\times 3}{6 + 3} = \\frac{18}{9} = 2\\,\\Omega$. ¡La resistencia total es $2\\,\\Omega$, menor que $3\\,\\Omega$ y $6\\,\\Omega$!",
      "mateoAha": "¡Ah! Entonces en paralelo la corriente tiene más caminos y por eso la resistencia baja. ¡Tiene sentido!"
    },
    "visualDiagramUrl": "svg://physics-circuits?mode=parallel&r1=6+%CE%A9&r2=3+%CE%A9&req=2+%CE%A9",
    "visualDiagramCaption": "Resistencias de 6 Ω y 3 Ω en paralelo equivalen a Req = 2 Ω.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Serie",
        "title": "En serie, las resistencias se suman: $R_{\\text{eq}} = R_1 + R_2$",
        "detail": "Cuando las resistencias están una tras otra, la corriente pasa por todas.\nLa resistencia total es la **suma directa**.\nEjemplo: $6\\,\\Omega$ y $3\\,\\Omega$ en serie dan $R_{\\text{eq}} = 6 + 3 = 9\\,\\Omega$."
      },
      {
        "badge": "2️⃣ Paso clave: Paralelo",
        "title": "En paralelo, la resistencia total disminuye: $R_{\\text{eq}} = \\frac{R_1 R_2}{R_1 + R_2}$",
        "detail": "Cuando las resistencias están en caminos separados, la corriente se reparte.\nLa fórmula para dos resistencias en paralelo es $R_{\\text{eq}} = \\frac{R_1 R_2}{R_1 + R_2}$.\nEjemplo: $6\\,\\Omega$ y $3\\,\\Omega$ en paralelo dan $R_{\\text{eq}} = \\frac{6 \\times 3}{6 + 3} = \\frac{18}{9} = 2\\,\\Omega$."
      },
      {
        "badge": "3️⃣ Paso clave: Comparación",
        "title": "Serie vs Paralelo: $R_{\\text{serie}} > R_{\\text{paralelo}}$",
        "detail": "En serie, la resistencia total es **mayor** que cualquiera de las resistencias individuales.\nEn paralelo, la resistencia total es **menor** que la más pequeña de las resistencias.\nEsto se debe a que en paralelo hay más caminos para la corriente."
      },
      {
        "badge": "4️⃣ Paso clave: Fórmula general para paralelo",
        "title": "Para varias resistencias en paralelo: $\\frac{1}{R_{\\text{eq}}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\cdots$",
        "detail": "Si tienes más de dos resistencias en paralelo, usa la fórmula de los inversos.\nPara dos resistencias, es más rápido usar $R_{\\text{eq}} = \\frac{R_1 R_2}{R_1 + R_2}$.\nRecuerda: la resistencia equivalente en paralelo siempre es menor que la menor resistencia."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Dos resistencias en serie",
        "problemLatex": "Calcula la resistencia equivalente de $4\\,\\Omega$ y $5\\,\\Omega$ conectadas en serie.",
        "stepsLatex": [
          "En serie, las resistencias se suman: $R_{\\text{eq}} = R_1 + R_2$.",
          "Reemplazamos: $R_{\\text{eq}} = 4\\,\\Omega + 5\\,\\Omega$.",
          "Sumamos: $R_{\\text{eq}} = 9\\,\\Omega$."
        ],
        "finalAnswerLatex": "$R_{\\text{eq}} = 9\\,\\Omega$"
      },
      {
        "level": "EXAMEN",
        "title": "Combinación mixta",
        "problemLatex": "Tres resistencias: $6\\,\\Omega$ y $3\\,\\Omega$ en paralelo, y ese conjunto en serie con $4\\,\\Omega$. Calcula la resistencia equivalente total.",
        "stepsLatex": [
          "Primero resolvemos el paralelo entre $6\\,\\Omega$ y $3\\,\\Omega$: $R_p = \\frac{6 \\times 3}{6 + 3} = \\frac{18}{9} = 2\\,\\Omega$.",
          "Luego, ese resultado $2\\,\\Omega$ está en serie con $4\\,\\Omega$: $R_{\\text{eq}} = 2\\,\\Omega + 4\\,\\Omega$.",
          "Sumamos: $R_{\\text{eq}} = 6\\,\\Omega$."
        ],
        "finalAnswerLatex": "$R_{\\text{eq}} = 6\\,\\Omega$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: sumar resistencias en paralelo",
      "wrongLatex": "Si tienes $6\\,\\Omega$ y $3\\,\\Omega$ en paralelo y sumas: $R_{\\text{eq}} = 6 + 3 = 9\\,\\Omega$ (¡incorrecto!).",
      "rightTitle": "Forma correcta: usar la fórmula de paralelo",
      "rightLatex": "$R_{\\text{eq}} = \\frac{6 \\times 3}{6 + 3} = \\frac{18}{9} = 2\\,\\Omega$.",
      "whyItHappens": "Es común confundir serie con paralelo. Recuerda: en paralelo, la corriente se divide y la resistencia total siempre es menor que la más pequeña. Usa la fórmula $\\frac{R_1 R_2}{R_1 + R_2}$ para dos resistencias en paralelo."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la resistencia equivalente de $10\\,\\Omega$ y $15\\,\\Omega$ en paralelo?",
      "options": [
        "$25\\,\\Omega$",
        "$6\\,\\Omega$",
        "$5\\,\\Omega$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! $R_{\\text{eq}} = \\frac{10 \\times 15}{10 + 15} = \\frac{150}{25} = 6\\,\\Omega$. La resistencia total es menor que $10\\,\\Omega$ y $15\\,\\Omega$.",
      "retryFeedback": "Casi. Recuerda la fórmula: $R_{\\text{eq}} = \\frac{R_1 R_2}{R_1 + R_2}$. Intenta de nuevo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si tienes $2\\,\\Omega$ y $2\\,\\Omega$ en paralelo, ¿cuál es la resistencia equivalente?",
        "options": [
          "$4\\,\\Omega$",
          "$1\\,\\Omega$",
          "$2\\,\\Omega$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! $R_{\\text{eq}} = \\frac{2 \\times 2}{2 + 2} = \\frac{4}{4} = 1\\,\\Omega$. En paralelo, dos resistencias iguales dan la mitad.",
        "retryFeedback": "Pista: usa la fórmula $R_{\\text{eq}} = \\frac{R_1 R_2}{R_1 + R_2}$ con $R_1 = 2\\,\\Omega$ y $R_2 = 2\\,\\Omega$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la diferencia entre serie y paralelo.",
      "¡Excelente! Ahora puedes calcular resistencias como un técnico electricista.",
      "¡Muy bien! Sigue así, la física se te da de maravilla."
    ],
    "funErrorMessages": [
      "No te preocupes, es normal confundirse al principio. Revisa la fórmula y vuelve a intentarlo.",
      "¡Ánimo! Cada error te acerca más a entender. Practica con calma."
    ]
  },
  "tema-niv-fis-pot-opt": {
    "topicId": "tema-niv-fis-pot-opt",
    "realWorldHook": "Cuando en tu casa prendes la ducha eléctrica o el foco, estás usando potencia eléctrica. Y al final del mes, tu familia paga en Bolivianos (Bs.) según los kWh que consumió. ¡Entender esto te ayuda a cuidar la luz y la plata!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en la factura de luz me cobran en Bs. si el foco dice 440 W? No entiendo cómo se relaciona eso.",
      "profeExplain": "Mira, Mateo: el foco de la imagen tiene un voltaje de $220\\,\\text{V}$ y por él pasa una corriente de $2\\,\\text{A}$. La potencia se calcula multiplicando voltaje por corriente: $P = V \\cdot I = 220 \\times 2 = 440\\,\\text{W}$. Esa potencia es lo que consume el foco por segundo. Pero la factura cobra la energía acumulada durante horas, medida en kilovatios-hora (kWh). Es como comprar arroz: el foco es la velocidad a la que comes, y la factura es el total de arroz que comiste en el mes.",
      "mateoAha": "¡Ah! Entonces $440\\,\\text{W}$ es la potencia del foco, y para pagar en Bs. debo multiplicar por las horas que lo uso y convertir a kWh. ¡Ya entendí!"
    },
    "visualDiagramUrl": "svg://ohm-circuit?v=220+V&r=I+%3D+2+A&i=P+%3D+440+W",
    "visualDiagramCaption": "Foco de 220 V con corriente I = 2 A consume una potencia P = 440 W.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Potencia eléctrica",
        "title": "Fórmula de potencia: $P = V \\cdot I$",
        "detail": "La potencia ($P$) se mide en Watts (W) y nos dice qué tan rápido un aparato gasta electricidad.\nSe calcula multiplicando el voltaje ($V$, en voltios) por la corriente ($I$, en amperios).\n**Ejemplo del foco:** $V = 220\\,\\text{V}$, $I = 2\\,\\text{A}$ → $P = 220 \\times 2 = 440\\,\\text{W}$."
      },
      {
        "badge": "2️⃣ Energía consumida",
        "title": "Energía en kWh: $E(\\text{kWh}) = P(\\text{kW}) \\cdot t(\\text{h})$",
        "detail": "La energía que cobra la factura se mide en kilovatios-hora (kWh).\nPara calcularla, pasa la potencia de W a kW dividiendo entre 1000, y multiplica por el tiempo en horas.\n**Ejemplo:** Una ducha de $2\\,\\text{kW}$ usada $3\\,\\text{h}$ consume $E = 2 \\times 3 = 6\\,\\text{kWh}$."
      },
      {
        "badge": "3️⃣ Costo en Bolivianos",
        "title": "Costo = Energía (kWh) × precio por kWh",
        "detail": "El precio del kWh varía, pero supongamos que cuesta Bs. 1 por kWh (solo como ejemplo).\nMultiplica la energía consumida por ese precio.\n**Ejemplo:** $6\\,\\text{kWh} \\times \\text{Bs. } 1/\\text{kWh} = \\text{Bs. } 6$."
      },
      {
        "badge": "4️⃣ Resumen y trampa",
        "title": "No confundas potencia con resistencia",
        "detail": "La potencia es $P = V \\cdot I$, no $V / I$.\nDividir $V/I$ da la resistencia (Ley de Ohm), no la potencia.\n**Recuerda:** Para la factura, primero calcula la potencia, luego la energía en kWh y finalmente el costo en Bs."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Potencia de un foco",
        "problemLatex": "Un foco conectado a $220\\,\\text{V}$ tiene una corriente de $2\\,\\text{A}$. ¿Cuál es su potencia?",
        "stepsLatex": [
          "Identificamos: $V = 220\\,\\text{V}$, $I = 2\\,\\text{A}$.",
          "Aplicamos la fórmula: $P = V \\cdot I$.",
          "$P = 220 \\times 2 = 440\\,\\text{W}$."
        ],
        "finalAnswerLatex": "$P = 440\\,\\text{W}$"
      },
      {
        "level": "EXAMEN",
        "title": "Costo de una ducha eléctrica",
        "problemLatex": "Una ducha eléctrica de $2\\,\\text{kW}$ se usa $3\\,\\text{h}$ al día. Si el kWh cuesta Bs. 1, ¿cuánto se paga por ese uso?",
        "stepsLatex": [
          "Potencia en kW: $P = 2\\,\\text{kW}$.",
          "Tiempo: $t = 3\\,\\text{h}$.",
          "Energía: $E = P \\cdot t = 2 \\times 3 = 6\\,\\text{kWh}$.",
          "Costo: $6\\,\\text{kWh} \\times \\text{Bs. } 1/\\text{kWh} = \\text{Bs. } 6$."
        ],
        "finalAnswerLatex": "Costo = $\\text{Bs. } 6$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: dividir V entre I",
      "wrongLatex": "$P = \\frac{V}{I} = \\frac{220}{2} = 110\\,\\text{W}$ (incorrecto)",
      "rightTitle": "Forma correcta: multiplicar V por I",
      "rightLatex": "$P = V \\cdot I = 220 \\times 2 = 440\\,\\text{W}$ (correcto)",
      "whyItHappens": "Es común confundir la fórmula de potencia con la de resistencia ($R = V/I$). Para potencia, siempre multiplica voltaje por corriente. Recuerda: potencia es energía por tiempo, y se obtiene con $P = V \\cdot I$."
    },
    "miniCheck": {
      "prompt": "⚡ Si un aparato tiene $V = 110\\,\\text{V}$ y $I = 5\\,\\text{A}$, ¿cuál es su potencia?",
      "options": [
        "$P = 22\\,\\text{W}$",
        "$P = 550\\,\\text{W}$",
        "$P = 115\\,\\text{W}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Multiplicaste $110 \\times 5 = 550\\,\\text{W}$. Esa es la potencia.",
      "retryFeedback": "Casi. Recuerda que la potencia se calcula multiplicando voltaje por corriente: $P = V \\cdot I$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Un foco de $100\\,\\text{W}$ está encendido $10\\,\\text{h}$. ¿Cuánta energía consume en kWh?",
        "options": [
          "$1\\,\\text{kWh}$",
          "$10\\,\\text{kWh}$",
          "$1000\\,\\text{kWh}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $100\\,\\text{W} = 0.1\\,\\text{kW}$, entonces $E = 0.1 \\times 10 = 1\\,\\text{kWh}$.",
        "retryFeedback": "Pista: primero convierte los Watts a kilovatios dividiendo entre 1000, luego multiplica por las horas."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya sabes calcular potencia y costo de luz.",
      "¡Eso es! Ahora puedes entender tu factura de electricidad.",
      "¡Perfecto! Sigue así, dominas la potencia eléctrica."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la fórmula: $P = V \\cdot I$.",
      "Tranquilo, vuelve a intentarlo. Recuerda que para energía en kWh, divides los W entre 1000 y multiplicas por horas."
    ]
  },
  "tema-niv-fis-ondas": {
    "topicId": "tema-niv-fis-ondas",
    "realWorldHook": "Cuando escuchas música en tu celular o cuando hablas con alguien, las ondas de sonido viajan por el aire. En Bolivia, si estás en el Salar de Uyuni, el sonido viaja casi igual, pero si estás en el altiplano a 4000 metros, el aire es menos denso y el sonido es un poco más lento. También cuando lanzas una piedra a un lago, las ondas se propagan y puedes medir su velocidad.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué si agito más rápido la cuerda, la onda avanza más rápido? ¿No que la velocidad depende del medio?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira, en una cuerda, si agitas más rápido (mayor frecuencia) pero mantienes la misma tensión, la velocidad de la onda no cambia; lo que cambia es la longitud de onda. Pero en el gráfico que ves, tenemos una onda con longitud de onda λ = 2 m y frecuencia f = 5 Hz. Si multiplicamos λ por f, obtenemos v = 2 m × 5 Hz = 10 m/s. Es como si dieras 5 pasos por segundo y cada paso mide 2 metros: avanzas 10 metros en un segundo. La velocidad depende del medio, pero si el medio es el mismo, al aumentar la frecuencia, la longitud de onda disminuye para que el producto λ·f se mantenga constante. En este caso, con esos valores, la velocidad es 10 m/s.",
      "mateoAha": "¡Ah! Entonces la velocidad es el producto de la longitud de onda por la frecuencia, y si una aumenta, la otra disminuye para mantener la misma velocidad en el mismo medio."
    },
    "visualDiagramUrl": "svg://physics-optic-wave?mode=wave&lambda=2+m&freq=5+Hz",
    "visualDiagramCaption": "Onda con longitud λ = 2 m y frecuencia f = 5 Hz viaja a v = 10 m/s.",
    "detailedSteps": [
      {
        "badge": "1️⃣ ¿Qué es una onda?",
        "title": "Una onda transporta energía sin transportar materia",
        "detail": "Imagina una fila de personas pasando una pelota: la pelota (energía) viaja, pero las personas (materia) solo se mueven un poco y vuelven a su lugar.\nEn una onda, las partículas del medio vibran pero no viajan con la onda.\n**La onda lleva energía de un punto a otro**."
      },
      {
        "badge": "2️⃣ Longitud de onda ($\\lambda$)",
        "title": "Longitud de onda: distancia entre dos crestas consecutivas",
        "detail": "La longitud de onda, que se escribe con la letra griega lambda ($\\lambda$), es la distancia que hay entre dos puntos iguales de la onda, por ejemplo, de cresta a cresta.\nSe mide en metros (m).\nEn el gráfico, $\\lambda = 2\\text{ m}$: cada onda completa mide 2 metros."
      },
      {
        "badge": "3️⃣ Frecuencia ($f$)",
        "title": "Frecuencia: número de ondas que pasan por segundo",
        "detail": "La frecuencia ($f$) indica cuántas ondas completas pasan por un punto en un segundo.\nSe mide en Hertz (Hz), que es lo mismo que 1/s.\nEn el gráfico, $f = 5\\text{ Hz}$: pasan 5 ondas completas cada segundo."
      },
      {
        "badge": "4️⃣ Velocidad de la onda ($v$)",
        "title": "Fórmula clave: $v = \\lambda \\cdot f$",
        "detail": "La velocidad de la onda ($v$) se calcula multiplicando la longitud de onda por la frecuencia.\n$$v = \\lambda \\cdot f$$\nUnidades: $\\lambda$ en metros (m), $f$ en Hertz (Hz), entonces $v$ sale en metros por segundo (m/s).\nEn el gráfico: $v = 2\\text{ m} \\times 5\\text{ Hz} = 10\\text{ m/s}$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Calcula la velocidad de una onda",
        "problemLatex": "Una onda tiene longitud de onda $\\lambda = 3\\text{ m}$ y frecuencia $f = 4\\text{ Hz}$. ¿Cuál es su velocidad?",
        "stepsLatex": [
          "Identificamos los datos: $\\lambda = 3\\text{ m}$, $f = 4\\text{ Hz}$.",
          "Aplicamos la fórmula: $v = \\lambda \\cdot f$.",
          "Sustituimos: $v = 3\\text{ m} \\times 4\\text{ Hz} = 12\\text{ m/s}$."
        ],
        "finalAnswerLatex": "$v = 12\\text{ m/s}$"
      },
      {
        "level": "EXAMEN",
        "title": "Calcula la frecuencia a partir de la velocidad",
        "problemLatex": "Una onda viaja a $v = 20\\text{ m/s}$ y tiene una longitud de onda $\\lambda = 5\\text{ m}$. ¿Cuál es su frecuencia?",
        "stepsLatex": [
          "Datos: $v = 20\\text{ m/s}$, $\\lambda = 5\\text{ m}$.",
          "Despejamos $f$ de la fórmula $v = \\lambda \\cdot f$: $f = \\frac{v}{\\lambda}$.",
          "Sustituimos: $f = \\frac{20\\text{ m/s}}{5\\text{ m}} = 4\\text{ Hz}$."
        ],
        "finalAnswerLatex": "$f = 4\\text{ Hz}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: dividir en vez de multiplicar",
      "wrongLatex": "Si $\\lambda = 2\\text{ m}$ y $f = 5\\text{ Hz}$, calcular $v = \\frac{f}{\\lambda} = \\frac{5}{2} = 2.5\\text{ m/s}$ (incorrecto).",
      "rightTitle": "Forma correcta: multiplicar $\\lambda \\cdot f$",
      "rightLatex": "$v = \\lambda \\cdot f = 2\\text{ m} \\times 5\\text{ Hz} = 10\\text{ m/s}$.",
      "whyItHappens": "A veces confundimos la fórmula y pensamos que la velocidad es frecuencia entre longitud de onda. Recuerda: la velocidad es cuántos metros avanza en un segundo, y eso se obtiene multiplicando los metros por onda por las ondas por segundo. ¡Multiplica siempre!"
    },
    "miniCheck": {
      "prompt": "⚡ Si una onda tiene $\\lambda = 4\\text{ m}$ y $f = 3\\text{ Hz}$, ¿cuál es su velocidad?",
      "options": [
        "$v = 12\\text{ m/s}$",
        "$v = 7\\text{ m/s}$",
        "$v = 0.75\\text{ m/s}$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Multiplicaste $4 \\times 3 = 12$. La velocidad es $12\\text{ m/s}$.",
      "retryFeedback": "Casi. Recuerda que $v = \\lambda \\cdot f$. Multiplica $4\\text{ m}$ por $3\\text{ Hz}$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si una onda viaja a $v = 30\\text{ m/s}$ y su frecuencia es $f = 6\\text{ Hz}$, ¿cuál es su longitud de onda?",
        "options": [
          "$\\lambda = 5\\text{ m}$",
          "$\\lambda = 180\\text{ m}$",
          "$\\lambda = 0.2\\text{ m}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Despejaste $\\lambda = \\frac{v}{f} = \\frac{30}{6} = 5\\text{ m}$.",
        "retryFeedback": "Revisa la fórmula: $v = \\lambda \\cdot f$, entonces $\\lambda = \\frac{v}{f}$. Divide $30$ entre $6$."
      }
    ],
    "funSuccessMessages": [
      "¡Eres un crack de las ondas!",
      "¡Sigue así, dominas la fórmula!",
      "¡Perfecto! Ahora puedes calcular velocidades de onda."
    ],
    "funErrorMessages": [
      "No te preocupes, repasa la fórmula y vuelve a intentar.",
      "Casi lo tienes, revisa si multiplicaste o dividiste."
    ]
  },
  "tema-niv-fis-ondas-optica": {
    "topicId": "tema-niv-fis-ondas-optica",
    "realWorldHook": "Cuando te miras en el espejo del baño o cuando ves el reflejo de las luces de un auto en un charco, la luz rebota siguiendo la ley de reflexión. En Bolivia, los choferes usan espejos retrovisores para ver detrás, y los rayos de luz rebotan con el mismo ángulo. ¡Entender esto te ayuda a comprender cómo funcionan los espejos y por qué te ves igual en un espejo plano!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué cuando me paro frente a un espejo, la luz rebota con el mismo ángulo? ¿No debería cambiar?",
      "profeExplain": "¡Buena pregunta, Mateo! Imagina que juegas billar en el salón de tu casa: si lanzas la bola contra la banda con un ángulo de 35°, rebota con ese mismo ángulo de 35°. Con la luz pasa igual: si un rayo llega al espejo formando un ángulo de 35° con la línea perpendicular (la normal), sale reflejado a 35° respecto a esa misma normal. En el gráfico ves exactamente eso: θᵢ = 35° y θᵣ = 35°.",
      "mateoAha": "¡Ah! Entonces la luz rebota como una bola de billar: mismo ángulo de entrada y salida, siempre medido desde la normal."
    },
    "visualDiagramUrl": "svg://physics-optic-wave?mode=mirror&angle=35&lambda=2+m&freq=5+Hz",
    "visualDiagramCaption": "Ley de Reflexión en espejo plano: si incide a θᵢ = 35°, se refleja a θᵣ = 35°.",
    "detailedSteps": [
      {
        "badge": "1️⃣ La normal",
        "title": "La línea perpendicular al espejo: $\\text{normal}$",
        "detail": "La **normal** es una línea imaginaria perpendicular (a 90°) a la superficie del espejo en el punto donde choca la luz.\nSiempre medimos los ángulos desde esta línea, no desde el espejo.\nEn el gráfico, la normal es la línea punteada vertical."
      },
      {
        "badge": "2️⃣ Ángulo de incidencia",
        "title": "Ángulo de incidencia: $\\theta_i$",
        "detail": "Es el ángulo entre el rayo que llega y la normal.\nEn el ejemplo del gráfico, $\\theta_i = 35^\\circ$.\nSe mide desde la normal hacia el rayo incidente."
      },
      {
        "badge": "3️⃣ Ley de reflexión",
        "title": "Ley de reflexión: $\\theta_i = \\theta_r$",
        "detail": "El rayo reflejado sale con el mismo ángulo que el incidente, pero medido desde la normal.\nEntonces, si $\\theta_i = 35^\\circ$, entonces $\\theta_r = 35^\\circ$.\nEsta igualdad es la **ley de reflexión**."
      },
      {
        "badge": "4️⃣ Ángulo con la superficie",
        "title": "Cuidado: el ángulo con el espejo es $90^\\circ - \\theta$",
        "detail": "Si el rayo incidente forma $35^\\circ$ con la normal, entonces forma $90^\\circ - 35^\\circ = 55^\\circ$ con la superficie del espejo.\nNo confundas: la ley usa el ángulo con la normal, no con el espejo."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Reflexión simple",
        "problemLatex": "Un rayo de luz incide sobre un espejo plano con un ángulo de $40^\\circ$ respecto a la normal. ¿Cuál es el ángulo de reflexión?",
        "stepsLatex": [
          "Identificamos: $\\theta_i = 40^\\circ$ (ángulo con la normal).",
          "Aplicamos la ley de reflexión: $\\theta_r = \\theta_i$.",
          "Entonces: $\\theta_r = 40^\\circ$."
        ],
        "finalAnswerLatex": "$\\theta_r = 40^\\circ$"
      },
      {
        "level": "EXAMEN",
        "title": "Ángulo con la superficie",
        "problemLatex": "Un rayo de luz forma un ángulo de $50^\\circ$ con la superficie de un espejo plano. ¿Cuál es el ángulo de reflexión medido desde la normal?",
        "stepsLatex": [
          "El ángulo con la superficie es $50^\\circ$, pero la ley usa el ángulo con la normal.",
          "Calculamos el ángulo de incidencia: $\\theta_i = 90^\\circ - 50^\\circ = 40^\\circ$.",
          "Por ley de reflexión: $\\theta_r = \\theta_i = 40^\\circ$."
        ],
        "finalAnswerLatex": "$\\theta_r = 40^\\circ$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: medir desde el espejo",
      "wrongLatex": "Si el rayo forma $35^\\circ$ con la normal, erróneamente decimos que $\\theta_i = 90^\\circ - 35^\\circ = 55^\\circ$ y que $\\theta_r = 55^\\circ$.",
      "rightTitle": "Forma correcta: medir desde la normal",
      "rightLatex": "El ángulo con la normal es $\\theta_i = 35^\\circ$, entonces $\\theta_r = 35^\\circ$.",
      "whyItHappens": "Es común confundir la superficie del espejo con la normal. Recuerda: la normal es perpendicular al espejo, y los ángulos siempre se miden desde ella. Dibuja siempre la normal para no equivocarte."
    },
    "miniCheck": {
      "prompt": "⚡ Si un rayo incide con un ángulo de $25^\\circ$ respecto a la normal, ¿cuál es el ángulo de reflexión?",
      "options": [
        "$25^\\circ$",
        "$65^\\circ$",
        "$90^\\circ$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! La ley de reflexión dice que el ángulo de reflexión es igual al de incidencia, medido desde la normal.",
      "retryFeedback": "Casi. Recuerda: el ángulo de reflexión se mide desde la normal y es igual al de incidencia. Si el incidente es $25^\\circ$, el reflejado también."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Un rayo forma $60^\\circ$ con la superficie del espejo. ¿Cuál es su ángulo de incidencia respecto a la normal?",
        "options": [
          "$60^\\circ$",
          "$30^\\circ$",
          "$90^\\circ$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! El ángulo con la normal es $90^\\circ - 60^\\circ = 30^\\circ$.",
        "retryFeedback": "Pista: la normal es perpendicular al espejo, así que el ángulo con la normal y el ángulo con la superficie suman $90^\\circ$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la ley de reflexión.",
      "¡Perfecto! La luz rebota como tú quieres.",
      "¡Excelente! Ahora puedes predecir reflexiones."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa siempre desde dónde mides el ángulo.",
      "Casi lo tienes, recuerda que la normal es perpendicular al espejo."
    ]
  }
};
