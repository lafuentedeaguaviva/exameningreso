import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas "Cero Saltos" generadas con DeepSeek y auditadas para camp-mat-geo-espacio.
 * Archivo modular autogenerado por scripts/generate-rich-math-lessons.mjs
 */
export const CAMP_MAT_GEO_ESPACIO_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-mat-geo3d-cubos": {
    "topicId": "tema-mat-geo3d-cubos",
    "realWorldHook": "Cuando compras una caja de salteñas o una pizza familiar, el volumen de la caja nos dice cuánto espacio hay adentro. En Bolivia, los transportistas calculan el volumen de carga de una flota para saber cuántas cajas de mercadería pueden llevar. Hasta al llenar una piscina o un tanque de agua, el volumen es la clave.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué el volumen de un cubo de 4 cm es 64 y no 12? Si multiplico 4 por 3 me da 12, ¿no debería ser así?",
      "profeExplain": "Imagina que tienes una caja y quieres llenarla con cubitos de 1 cm³. Primero colocas una capa de 4×4 = 16 cubitos. Luego necesitas 4 capas de esas para llenar la altura, así que multiplicas 16×4 = 64. No es 4×3 porque la altura también es 4, no 3.",
      "mateoAha": "¡Ah! Entonces el volumen es largo × ancho × alto, y como en el cubo todo mide 4, es 4×4×4 = 64. ¡Ya entendí!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ ¿Qué es el volumen?",
        "title": "El volumen mide el espacio ocupado en 3D",
        "detail": "El **volumen** es la cantidad de espacio que hay dentro de un cuerpo geométrico. Se mide en unidades cúbicas: $\\text{cm}^3$, $\\text{m}^3$, etc. Un cubito de $1\\text{ cm}$ por lado tiene volumen $1\\text{ cm}^3$. Llenar una caja es contar cuántos de esos cubitos caben."
      },
      {
        "badge": "2️⃣ Fórmula del prisma rectangular",
        "title": "$V = \\text{largo} \\times \\text{ancho} \\times \\text{alto}$",
        "detail": "Para un prisma rectangular (una caja), el volumen se calcula multiplicando sus tres dimensiones: **largo**, **ancho** y **alto**. Si la base es un rectángulo de área $A_{\\text{base}} = \\text{largo} \\times \\text{ancho}$, entonces $V = A_{\\text{base}} \\times \\text{alto}$. Esto funciona porque primero contamos los cubitos de una capa y luego multiplicamos por el número de capas."
      },
      {
        "badge": "3️⃣ Caso especial: el cubo",
        "title": "En un cubo, $V = a^3$",
        "detail": "Un **cubo** es un prisma donde todas las aristas son iguales. Si la arista mide $a$, entonces largo = ancho = alto = $a$. Por lo tanto, $V = a \\times a \\times a = a^3$. **Cuidado**: $a^3$ no es $3a$; es $a$ multiplicado por sí mismo tres veces."
      },
      {
        "badge": "4️⃣ Contando cubitos: la idea visual",
        "title": "Volumen como número de cubitos de $1\\text{ cm}^3$",
        "detail": "Imagina una caja de $4\\text{ cm}$ de largo, $4\\text{ cm}$ de ancho y $4\\text{ cm}$ de alto. En la base caben $4 \\times 4 = 16$ cubitos de $1\\text{ cm}^3$. Como la altura es $4\\text{ cm}$, hay $4$ capas. Entonces el total de cubitos es $16 \\times 4 = 64$. Por eso $V = 64\\text{ cm}^3$."
      },
      {
        "badge": "5️⃣ Unidades cúbicas",
        "title": "El volumen siempre en unidades cúbicas",
        "detail": "Si las medidas están en centímetros, el volumen queda en $\\text{cm}^3$. Si están en metros, en $\\text{m}^3$. **Nunca** olvides el exponente 3. Por ejemplo, $4\\text{ cm} \\times 4\\text{ cm} \\times 4\\text{ cm} = 64\\text{ cm}^3$, no $64\\text{ cm}$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Volumen de un cubo",
        "problemLatex": "Calcula el volumen de un cubo cuya arista mide $4\\text{ cm}$.",
        "stepsLatex": [
          "Identificamos que es un cubo, así que todas las aristas miden $a = 4\\text{ cm}$.",
          "Aplicamos la fórmula del volumen del cubo: $V = a^3 = a \\times a \\times a$.",
          "Sustituimos: $V = 4 \\times 4 \\times 4$.",
          "Multiplicamos paso a paso: $4 \\times 4 = 16$, luego $16 \\times 4 = 64$.",
          "El volumen es $64\\text{ cm}^3$."
        ],
        "finalAnswerLatex": "$V = 64\\text{ cm}^3$"
      },
      {
        "level": "EXAMEN",
        "title": "Volumen de un prisma rectangular",
        "problemLatex": "Una caja de cartón tiene $10\\text{ cm}$ de largo, $5\\text{ cm}$ de ancho y $8\\text{ cm}$ de alto. ¿Cuál es su volumen?",
        "stepsLatex": [
          "Identificamos las dimensiones: largo $= 10\\text{ cm}$, ancho $= 5\\text{ cm}$, alto $= 8\\text{ cm}$.",
          "La fórmula del volumen para un prisma rectangular es $V = \\text{largo} \\times \\text{ancho} \\times \\text{alto}$.",
          "Sustituimos: $V = 10 \\times 5 \\times 8$.",
          "Multiplicamos: $10 \\times 5 = 50$, luego $50 \\times 8 = 400$.",
          "El volumen es $400\\text{ cm}^3$."
        ],
        "finalAnswerLatex": "$V = 400\\text{ cm}^3$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: multiplicar por 3 en lugar de elevar al cubo",
      "wrongLatex": "$V = 4 \\times 3 = 12\\text{ cm}^3$ (incorrecto)",
      "rightTitle": "Forma correcta: elevar al cubo",
      "rightLatex": "$V = 4^3 = 4 \\times 4 \\times 4 = 64\\text{ cm}^3$",
      "whyItHappens": "Es común confundir el exponente 3 con multiplicar por 3. Pero $a^3$ significa multiplicar $a$ por sí mismo tres veces, no multiplicar por 3. Para blindarte, recuerda que el volumen de un cubo se llena con cubitos: necesitas $a$ cubitos en cada dimensión, por eso $a \\times a \\times a$."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el volumen de un cubo de arista $3\\text{ cm}$?",
      "options": [
        "$9\\text{ cm}^3$",
        "$27\\text{ cm}^3$",
        "$6\\text{ cm}^3$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! $3^3 = 3 \\times 3 \\times 3 = 27$. El volumen es $27\\text{ cm}^3$.",
      "retryFeedback": "Casi. Recuerda que el volumen de un cubo es arista al cubo: $3 \\times 3 \\times 3$, no $3 \\times 3$ ni $3 \\times 2$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Un prisma rectangular tiene $2\\text{ cm}$ de largo, $3\\text{ cm}$ de ancho y $4\\text{ cm}$ de alto. ¿Cuál es su volumen?",
        "options": [
          "$9\\text{ cm}^3$",
          "$24\\text{ cm}^3$",
          "$12\\text{ cm}^3$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $2 \\times 3 \\times 4 = 24$. El volumen es $24\\text{ cm}^3$.",
        "retryFeedback": "Revisa la multiplicación: $2 \\times 3 = 6$ y $6 \\times 4 = 24$. No olvides multiplicar las tres dimensiones."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas el volumen como un campeón.",
      "¡Genial! Estás midiendo el espacio como un arquitecto.",
      "¡Perfecto! Sigue así y llenarás cualquier caja sin problema."
    ],
    "funErrorMessages": [
      "No te preocupes, el volumen es como un rompecabezas: poco a poco le agarras el truco.",
      "Tranquilo, revisa la fórmula y verás que es más fácil de lo que parece."
    ]
  },
  "tema-mat-geometria-espacio": {
    "topicId": "tema-mat-geometria-espacio",
    "realWorldHook": "En Bolivia, cuando compras un balde de pintura, una lata de leche o un tanque de agua, estás usando cilindros. Saber su volumen te ayuda a calcular cuánta pintura necesitas para una pared, cuánta agua cabe en un tanque o cuánta gaseosa hay en una botella.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué para el volumen del cilindro se usa $r^2$ y no simplemente $2r$? Si el radio es 3, ¿no sería $2 \\cdot 3 = 6$?",
      "profeExplain": "Imagina que tienes una torre de monedas de Bs. 1. El área de una moneda es $π r^2$, no $π (2r)$. Si duplicas el radio, el área se cuadruplica, como si cada moneda fuera cuatro veces más grande. Luego apilas muchas monedas iguales: el volumen es el área de una moneda por la altura de la torre.",
      "mateoAha": "¡Ah! Entonces $r^2$ es el área de la base, y multiplicar por $h$ es como apilar monedas. ¡Ya entendí!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Área de la base",
        "title": "Área del círculo: $A = \\pi r^2$",
        "detail": "La base de un cilindro es un círculo. Su área se calcula con **$A = \\pi r^2$**, donde $r$ es el radio (la mitad del diámetro). **No es $2r$**; elevar al cuadrado significa multiplicar $r$ por sí mismo: $r^2 = r \\cdot r$."
      },
      {
        "badge": "2️⃣ Altura del cilindro",
        "title": "Altura $h$: distancia entre las bases",
        "detail": "La altura $h$ es la distancia perpendicular entre la base inferior y la superior. En un cilindro recto, es simplemente la longitud del lado vertical. **Asegúrate de usar la misma unidad** para radio y altura."
      },
      {
        "badge": "3️⃣ Volumen como apilamiento",
        "title": "Volumen = Área de la base × altura",
        "detail": "Imagina que apilas monedas idénticas: cada moneda tiene área $\\pi r^2$. Si apilas $h$ monedas (o una torre de altura $h$), el volumen total es **$V = (\\pi r^2) \\cdot h$**. Esta es la fórmula clave: $V = \\pi r^2 h$."
      },
      {
        "badge": "4️⃣ Orden de operaciones",
        "title": "Primero el cuadrado, luego multiplica",
        "detail": "Al calcular $\\pi r^2 h$, primero eleva $r$ al cuadrado, luego multiplica por $\\pi$ y finalmente por $h$. **No olvides los paréntesis** si usas calculadora: $\\pi \\cdot (r^2) \\cdot h$."
      },
      {
        "badge": "5️⃣ Unidades cúbicas",
        "title": "El volumen se expresa en unidades cúbicas",
        "detail": "Si el radio y la altura están en centímetros, el volumen queda en **centímetros cúbicos ($\\text{cm}^3$)**. Si están en metros, en metros cúbicos ($\\text{m}^3$). **Siempre incluye la unidad cúbica** en tu respuesta."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Cilindro con radio 3 y altura 5",
        "problemLatex": "Calcula el volumen de un cilindro con radio $r = 3\\ \\text{cm}$ y altura $h = 5\\ \\text{cm}$. Usa $\\pi \\approx 3.14$.",
        "stepsLatex": [
          "Paso 1: Calcula el área de la base: $A = \\pi r^2 = \\pi \\cdot (3)^2 = \\pi \\cdot 9 = 9\\pi$.",
          "Paso 2: Multiplica por la altura: $V = A \\cdot h = 9\\pi \\cdot 5 = 45\\pi$.",
          "Paso 3: Si usas $\\pi \\approx 3.14$, entonces $V \\approx 45 \\cdot 3.14 = 141.3\\ \\text{cm}^3$."
        ],
        "finalAnswerLatex": "$V = 45\\pi\\ \\text{cm}^3 \\approx 141.3\\ \\text{cm}^3$"
      },
      {
        "level": "EXAMEN",
        "title": "Tanque de agua cilíndrico",
        "problemLatex": "Un tanque de agua tiene forma de cilindro con diámetro $d = 8\\ \\text{dm}$ y altura $h = 10\\ \\text{dm}$. ¿Cuál es su volumen en litros? (1 dm³ = 1 litro). Usa $\\pi \\approx 3.14$.",
        "stepsLatex": [
          "Paso 1: El radio es la mitad del diámetro: $r = \\frac{d}{2} = \\frac{8}{2} = 4\\ \\text{dm}$.",
          "Paso 2: Área de la base: $A = \\pi r^2 = \\pi \\cdot (4)^2 = 16\\pi\\ \\text{dm}^2$.",
          "Paso 3: Volumen: $V = A \\cdot h = 16\\pi \\cdot 10 = 160\\pi\\ \\text{dm}^3$.",
          "Paso 4: Con $\\pi \\approx 3.14$: $V \\approx 160 \\cdot 3.14 = 502.4\\ \\text{dm}^3$. Como $1\\ \\text{dm}^3 = 1\\ \\text{L}$, el volumen es $502.4\\ \\text{L}$."
        ],
        "finalAnswerLatex": "$V \\approx 502.4\\ \\text{L}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: usar $2r$ en lugar de $r^2$",
      "wrongLatex": "Si $r = 3$, calcular $\\pi \\cdot (2r) \\cdot h = \\pi \\cdot 6 \\cdot 5 = 30\\pi$ (incorrecto).",
      "rightTitle": "Forma correcta: usar $r^2$",
      "rightLatex": "$V = \\pi r^2 h = \\pi \\cdot (3^2) \\cdot 5 = \\pi \\cdot 9 \\cdot 5 = 45\\pi$.",
      "whyItHappens": "Es común confundir el área del círculo con el perímetro ($2\\pi r$). El área es $\\pi r^2$, que crece con el cuadrado del radio. Para blindarte, recuerda: **el área de un círculo es pi por radio al cuadrado**, no pi por diámetro."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la fórmula correcta para el volumen de un cilindro?",
      "options": [
        "$V = \\pi r^2 h$",
        "$V = 2\\pi r h$",
        "$V = \\pi r h^2$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! El volumen es el área de la base ($\\pi r^2$) multiplicada por la altura $h$.",
      "retryFeedback": "Casi. Recuerda: primero el área del círculo base, que es $\\pi r^2$, y luego multiplicas por la altura $h$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si duplicas el radio de un cilindro manteniendo la misma altura, ¿qué pasa con su volumen?",
        "options": [
          "Se duplica",
          "Se cuadruplica",
          "Se mantiene igual"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! El volumen es proporcional a $r^2$, así que si $r$ se duplica, $r^2$ se cuadruplica y el volumen también.",
        "retryFeedback": "Piensa: el volumen depende de $r^2$. Si $r$ se hace el doble, $r^2$ se hace $(2r)^2 = 4r^2$, o sea cuatro veces más."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas el volumen del cilindro.",
      "¡Genial! Ese cálculo está perfecto.",
      "¡Sigue así! Estás apilando monedas como un experto."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa el paso del área de la base.",
      "Casi lo tienes, recuerda elevar el radio al cuadrado."
    ]
  },
  "tema-mat-geo3d-cono": {
    "topicId": "tema-mat-geo3d-cono",
    "realWorldHook": "En Bolivia, cuando compras un cono de helado o ves una pirámide en un parque, estás frente a cuerpos que terminan en punta. También al calcular la capacidad de un embudo o el volumen de una porción de pizza en forma de cono, aparece el famoso factor $\\frac{1}{3}$.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué el volumen del cono es solo un tercio del cilindro? ¡Si tienen la misma base y altura, deberían tener el mismo volumen!",
      "profeExplain": "Imagina que tienes un vaso cilíndrico y un cono de helado con la misma base y altura. Si llenas el cono con agua y lo viertes en el vaso, necesitas exactamente 3 conos para llenarlo. Es como si el cono fuera la tercera parte del cilindro, ¡la punta le quita dos tercios!",
      "mateoAha": "¡Ah! Entonces el cono es como un cilindro al que le sacaron dos tercios de arriba. ¡Por eso se divide entre 3!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ La idea del factor $\\frac{1}{3}$",
        "title": "Todo cuerpo con punta es la tercera parte de su cuerpo recto correspondiente",
        "detail": "Un **cono** es la tercera parte de un **cilindro** con la misma base y altura. Una **pirámide** es la tercera parte de un **prisma** con la misma base y altura. Esta relación se debe a que al cortar el cuerpo recto en tres partes y reordenarlas, se forma el cuerpo con punta. **Siempre se multiplica por $\\frac{1}{3}$**."
      },
      {
        "badge": "2️⃣ Fórmula del volumen del cono",
        "title": "$V_{\\text{cono}} = \\frac{1}{3} \\pi r^2 h$",
        "detail": "El área de la base circular es $\\pi r^2$. El volumen del cilindro sería $\\pi r^2 h$. Como el cono es la tercera parte, **dividimos entre 3**: $V = \\frac{1}{3} \\pi r^2 h$. Aquí $r$ es el radio de la base y $h$ la altura perpendicular."
      },
      {
        "badge": "3️⃣ Fórmula del volumen de la pirámide",
        "title": "$V_{\\text{pirámide}} = \\frac{1}{3} A_{\\text{base}} \\cdot h$",
        "detail": "Para cualquier pirámide, el volumen es **un tercio del área de la base por la altura**. Si la base es un cuadrado de lado $L$, $A_{\\text{base}} = L^2$. Si es un triángulo, $A_{\\text{base}} = \\frac{b \\cdot a}{2}$. La altura $h$ es la distancia perpendicular desde la base hasta el vértice (punta)."
      },
      {
        "badge": "4️⃣ Cálculo paso a paso",
        "title": "Aplicar la fórmula sin saltos",
        "detail": "Primero calcula el área de la base. Luego multiplica por la altura. Finalmente divide entre 3 (o multiplica por $\\frac{1}{3}$). **Nunca olvides el $\\frac{1}{3}$**. Si usas $\\pi$, puedes dejarlo indicado o usar $\\pi \\approx 3.14$ según lo pida el problema."
      },
      {
        "badge": "5️⃣ Verificación con la analogía",
        "title": "Tres conos llenan un cilindro",
        "detail": "Si tienes un cono y un cilindro con la misma base y altura, el volumen del cilindro es $3$ veces el del cono. **Comprueba**: $V_{\\text{cilindro}} = \\pi r^2 h$, $V_{\\text{cono}} = \\frac{1}{3} \\pi r^2 h$. Al multiplicar el volumen del cono por $3$ obtienes el del cilindro. Esta es la mejor forma de recordar el factor $\\frac{1}{3}$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Volumen de un cono con radio y altura dados",
        "problemLatex": "Calcula el volumen de un cono con radio $r = 3\\,\\text{cm}$ y altura $h = 5\\,\\text{cm}$. Usa $\\pi \\approx 3.14$.",
        "stepsLatex": [
          "Identificamos los datos: $r = 3$, $h = 5$.",
          "Calculamos el área de la base: $A_{\\text{base}} = \\pi r^2 = \\pi \\cdot 3^2 = 9\\pi$.",
          "Multiplicamos por la altura: $9\\pi \\cdot 5 = 45\\pi$.",
          "Dividimos entre 3: $V = \\frac{45\\pi}{3} = 15\\pi$.",
          "Si usamos $\\pi \\approx 3.14$: $V \\approx 15 \\cdot 3.14 = 47.1\\,\\text{cm}^3$."
        ],
        "finalAnswerLatex": "$V = 15\\pi \\approx 47.1\\,\\text{cm}^3$"
      },
      {
        "level": "EXAMEN",
        "title": "Volumen de una pirámide con base cuadrada",
        "problemLatex": "Una pirámide tiene base cuadrada de lado $6\\,\\text{cm}$ y altura $10\\,\\text{cm}$. ¿Cuál es su volumen?",
        "stepsLatex": [
          "Calculamos el área de la base cuadrada: $A_{\\text{base}} = L^2 = 6^2 = 36\\,\\text{cm}^2$.",
          "Multiplicamos por la altura: $36 \\cdot 10 = 360\\,\\text{cm}^3$.",
          "Dividimos entre 3: $V = \\frac{360}{3} = 120\\,\\text{cm}^3$.",
          "Verificamos: el prisma correspondiente tendría volumen $360\\,\\text{cm}^3$, y $120$ es su tercera parte. ¡Correcto!"
        ],
        "finalAnswerLatex": "$V = 120\\,\\text{cm}^3$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: olvidar dividir entre 3",
      "wrongLatex": "Cono con $r=3$, $h=5$: $V = \\pi \\cdot 3^2 \\cdot 5 = 45\\pi$ (incorrecto, es el volumen del cilindro).",
      "rightTitle": "Forma correcta: aplicar el factor $\\frac{1}{3}$",
      "rightLatex": "Cono con $r=3$, $h=5$: $V = \\frac{1}{3} \\pi \\cdot 3^2 \\cdot 5 = \\frac{45\\pi}{3} = 15\\pi$.",
      "whyItHappens": "Es fácil confundir la fórmula del cono con la del cilindro porque ambas usan $\\pi r^2 h$. Para blindarte, recuerda la analogía: **tres conos llenan un cilindro**, así que el volumen del cono es siempre la tercera parte. Antes de responder, pregúntate: ¿este cuerpo termina en punta? Si sí, divide entre 3."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el volumen de un cono con radio $2$ y altura $6$? (deja $\\pi$ indicado)",
      "options": [
        "$8\\pi$",
        "$24\\pi$",
        "$12\\pi$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! $V = \\frac{1}{3}\\pi(2^2)(6) = \\frac{1}{3}\\pi(4)(6) = \\frac{24\\pi}{3} = 8\\pi$. Aplicaste correctamente el factor $\\frac{1}{3}$.",
      "retryFeedback": "Casi. Recuerda: primero $\\pi r^2 h = \\pi \\cdot 4 \\cdot 6 = 24\\pi$, luego divide entre 3. $24\\pi / 3 = 8\\pi$. ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Una pirámide tiene base cuadrada de lado $3$ y altura $4$. ¿Cuál es su volumen?",
        "options": [
          "$36$",
          "$12$",
          "$18$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $A_{\\text{base}} = 3^2 = 9$, luego $9 \\cdot 4 = 36$, y $36/3 = 12$. El factor $\\frac{1}{3}$ está presente.",
        "retryFeedback": "Revisa: el área de la base cuadrada es $3^2=9$. Multiplica por la altura $4$: $9 \\cdot 4 = 36$. Luego divide entre 3: $36/3 = 12$. ¡Esa es la respuesta!"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas el factor $\\frac{1}{3}$.",
      "¡Excelente! Tus cálculos de volumen están en punta.",
      "¡Bravo! Ahora puedes calcular volúmenes de conos y pirámides sin dudar."
    ],
    "funErrorMessages": [
      "No te preocupes, es común olvidar el $\\frac{1}{3}$. Revisa la analogía de los tres conos.",
      "Casi lo tienes. Recuerda: todo cuerpo con punta lleva el factor $\\frac{1}{3}$. ¡Sigue intentando!"
    ]
  },
  "tema-mat-geo3d-esfera": {
    "topicId": "tema-mat-geo3d-esfera",
    "realWorldHook": "En Bolivia, cuando compras una pelota de fútbol en el mercado, el vendedor te habla del tamaño (radio) y del cuero que la cubre. Para inflarla necesitas saber cuánto aire le cabe (volumen) y para forrarla con cuero necesitas el área superficial. Lo mismo pasa al calcular la capacidad de un tanque esférico de agua o al envolver una esfera de chocolate para una salteña.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué la fórmula del área de la esfera es $4\\pi r^2$ y la del volumen es $\\frac{4}{3}\\pi r^3$? ¿No que ambas usan el radio?",
      "profeExplain": "Imagina un balón de fútbol: el área es el cuero que lo cubre por fuera (como una cáscara), mientras que el volumen es el aire que llena su interior. La cáscara crece con el cuadrado del radio, pero el aire crece con el cubo, por eso las fórmulas son diferentes.",
      "mateoAha": "¡Ah! Entonces el área es como la envoltura y el volumen es lo que está adentro. ¡Ya no las voy a confundir!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Entender qué es una esfera",
        "title": "La esfera y su radio $r$",
        "detail": "Una **esfera** es un cuerpo redondo perfecto en 3D, como una pelota. El **radio** $r$ es la distancia desde el centro hasta cualquier punto de la superficie. Todas las esferas quedan determinadas por su radio."
      },
      {
        "badge": "2️⃣ Área superficial: el cuero que la cubre",
        "title": "Fórmula del área: $A = 4\\pi r^2$",
        "detail": "El **área superficial** mide la cantidad de material necesario para cubrir la esfera por fuera, en unidades cuadradas ($\\text{cm}^2$). La fórmula $A = 4\\pi r^2$ viene de que la superficie esférica equivale a **4 círculos** del mismo radio. Por eso aparece el $4$ y el radio al cuadrado."
      },
      {
        "badge": "3️⃣ Volumen: el aire que contiene",
        "title": "Fórmula del volumen: $V = \\frac{4}{3}\\pi r^3$",
        "detail": "El **volumen** mide el espacio interno, en unidades cúbicas ($\\text{cm}^3$). La fórmula $V = \\frac{4}{3}\\pi r^3$ se obtiene al sumar infinitas capas esféricas; el factor $\\frac{4}{3}$ ajusta el cálculo y el radio se eleva al **cubo** porque estamos en 3D."
      },
      {
        "badge": "4️⃣ No confundir área con volumen",
        "title": "Diferencia clave: $r^2$ vs $r^3$",
        "detail": "El área usa $r^2$ (dos dimensiones) y el volumen usa $r^3$ (tres dimensiones). Además, el área lleva $4$ mientras el volumen lleva $\\frac{4}{3}$. **Truco**: si el resultado debe ser en $\\text{cm}^2$, es área; si es en $\\text{cm}^3$, es volumen."
      },
      {
        "badge": "5️⃣ Aplicación a otras figuras",
        "title": "Cubo: área total $A = 6a^2$",
        "detail": "Para un cubo de arista $a$, el área total es la suma de sus 6 caras cuadradas: $A = 6a^2$. El volumen es $V = a^3$. Así como en la esfera, el área usa $a^2$ y el volumen $a^3$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Esfera con radio 3 cm",
        "problemLatex": "Calcula el área superficial y el volumen de una esfera de radio $r = 3\\,\\text{cm}$. Usa $\\pi \\approx 3.14$.",
        "stepsLatex": [
          "**Paso 1:** Identificar el radio: $r = 3\\,\\text{cm}$.",
          "**Paso 2:** Calcular el área con $A = 4\\pi r^2$. Primero $r^2 = 3^2 = 9$. Luego $A = 4 \\cdot \\pi \\cdot 9 = 36\\pi\\,\\text{cm}^2$. Con $\\pi \\approx 3.14$: $A \\approx 36 \\cdot 3.14 = 113.04\\,\\text{cm}^2$.",
          "**Paso 3:** Calcular el volumen con $V = \\frac{4}{3}\\pi r^3$. Primero $r^3 = 3^3 = 27$. Luego $V = \\frac{4}{3} \\cdot \\pi \\cdot 27 = 36\\pi\\,\\text{cm}^3$. Con $\\pi \\approx 3.14$: $V \\approx 36 \\cdot 3.14 = 113.04\\,\\text{cm}^3$."
        ],
        "finalAnswerLatex": "$A = 36\\pi\\,\\text{cm}^2 \\approx 113.04\\,\\text{cm}^2$; $V = 36\\pi\\,\\text{cm}^3 \\approx 113.04\\,\\text{cm}^3$."
      },
      {
        "level": "EXAMEN",
        "title": "Problema aplicado: envolver una esfera",
        "problemLatex": "Quieres envolver una esfera de radio $r = 5\\,\\text{cm}$ con papel. ¿Cuánto papel necesitas? Si el papel cuesta Bs. 0.10 por $\\text{cm}^2$, ¿cuál es el costo total? Usa $\\pi \\approx 3.14$.",
        "stepsLatex": [
          "**Paso 1:** El papel necesario es el área superficial: $A = 4\\pi r^2$.",
          "**Paso 2:** Sustituir $r = 5$: $r^2 = 25$. Entonces $A = 4 \\cdot \\pi \\cdot 25 = 100\\pi\\,\\text{cm}^2$. Con $\\pi \\approx 3.14$: $A \\approx 100 \\cdot 3.14 = 314\\,\\text{cm}^2$.",
          "**Paso 3:** Calcular el costo: $314\\,\\text{cm}^2 \\cdot \\text{Bs. }0.10/\\text{cm}^2 = \\text{Bs. }31.40$.",
          "**Paso 4:** Verificar que no se pidió volumen. El volumen sería $V = \\frac{4}{3}\\pi (125) = \\frac{500}{3}\\pi \\approx 523.33\\,\\text{cm}^3$, pero no es necesario para el papel."
        ],
        "finalAnswerLatex": "Se necesitan $314\\,\\text{cm}^2$ de papel, con un costo de Bs. 31.40."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: usar la fórmula de volumen para el área",
      "wrongLatex": "Para $r=3$, calcular área como $\\frac{4}{3}\\pi (3)^3 = 36\\pi\\,\\text{cm}^2$ (incorrecto, da unidades cúbicas).",
      "rightTitle": "Forma correcta: usar $A = 4\\pi r^2$",
      "rightLatex": "Para $r=3$, $A = 4\\pi (3)^2 = 36\\pi\\,\\text{cm}^2$ (correcto).",
      "whyItHappens": "Ocurre porque ambas fórmulas tienen un $4$ y un $\\pi$, y es fácil mezclar el exponente. Para blindarte, pregúntate: ¿estoy midiendo superficie (cuadrado) o capacidad (cubo)?"
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la fórmula del área superficial de una esfera de radio $r$?",
      "options": [
        "$A = 4\\pi r^2$",
        "$A = \\frac{4}{3}\\pi r^3$",
        "$A = 2\\pi r^2$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! El área superficial es $4\\pi r^2$, como el cuero que cubre la esfera.",
      "retryFeedback": "Casi. Recuerda: el área mide la superficie externa y usa $r^2$, no $r^3$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si duplicas el radio de una esfera, ¿qué pasa con su volumen?",
        "options": [
          "Se duplica",
          "Se multiplica por 8",
          "Se multiplica por 4"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! El volumen es proporcional a $r^3$; si $r$ se duplica, $V$ se multiplica por $2^3 = 8$.",
        "retryFeedback": "Piensa: el volumen depende de $r^3$. Si $r$ pasa de $r$ a $2r$, entonces $(2r)^3 = 8r^3$."
      }
    ],
    "funSuccessMessages": [
      "¡Eres un maestro de las esferas!",
      "¡Perfecto! Ya distingues área de volumen.",
      "¡Genial! Sigue así."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundir las fórmulas. Revisa si el resultado debe ir en $\\text{cm}^2$ o $\\text{cm}^3$.",
      "Casi lo tienes. Recuerda: el área usa $r^2$ y el volumen $r^3$."
    ]
  }
};
