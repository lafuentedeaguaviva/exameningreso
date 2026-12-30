import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones de expansión profunda de Matemáticas (Factorización II, Trigonometría, Exponencial y Logaritmos)
 */
export const CAMP_MAT_EXPANSION_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-mat-fac-agrupacion": {
    "topicId": "tema-mat-fac-agrupacion",
    "realWorldHook": "¿Alguna vez has querido agrupar tus figuritas o tus monedas en bolsitas y te das cuenta de que no todas tienen el mismo dibujo? ¡Así funciona la factorización por agrupación! Es como armar parejas que comparten algo en común para luego descubrir un patrón escondido.",
    "comic": {
      "mateoAsk": "Profe, ¿qué hago si en una expresión como ax + ay + bx + by no hay un factor común para todos los términos?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: tenemos ax + ay + bx + by. Agrupamos en parejas: (ax + ay) y (bx + by). En la primera pareja sacamos factor común 'a' y queda a(x+y); en la segunda sacamos 'b' y queda b(x+y). ¡Ambos paréntesis son idénticos! Luego sacamos el paréntesis repetido (x+y) y nos queda (x+y)(a+b).",
      "mateoAha": "¡Ah, ya entendí! Agrupo en parejas, saco factor común en cada una y si los paréntesis quedan iguales, los saco como factor común. ¡Es como ordenar 4 amigos en dos equipos y ver que ambos llevan la misma camiseta!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=math&badge=FACTORIZACI%C3%93N+%C2%B7+CASO+II&title=ax+%2B+ay+%2B+bx+%2B+by&left=a%28x%2By%29+%2B+b%28x%2By%29&right=%28x+%2B+y%29%28a+%2B+b%29&footer=Agrupa+en+parejas+y+saca+el+par%C3%A9ntesis+repetido",
    "visualDiagramCaption": "Factor común por agrupación: ax + ay + bx + by = a(x+y) + b(x+y) = (x+y)(a+b).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Agrupa los términos en parejas",
        "detail": "Cuando no hay factor común para todos, separa la expresión en dos grupos de dos términos cada uno.\nPor ejemplo: ax + ay + bx + by → (ax + ay) + (bx + by).\nElige parejas que tengan algo en común, como una letra repetida."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Saca factor común en cada pareja",
        "detail": "En el primer grupo (ax + ay), el factor común es 'a': queda a(x + y).\nEn el segundo grupo (bx + by), el factor común es 'b': queda b(x + y).\nAhora la expresión es a(x + y) + b(x + y)."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Extrae el paréntesis repetido",
        "detail": "Observa que ambos términos tienen el mismo paréntesis (x + y).\nEse paréntesis es el factor común más grande.\nSácalo: (x + y)(a + b).\n¡Listo! La expresión está factorizada."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Factoriza por agrupación: $2x + 2y + 3x + 3y$",
        "stepsLatex": [
          "Agrupamos: $(2x + 2y) + (3x + 3y)$",
          "En el primer grupo, factor común 2: $2(x + y)$",
          "En el segundo grupo, factor común 3: $3(x + y)$",
          "Ahora tenemos: $2(x + y) + 3(x + y)$",
          "Sacamos el paréntesis común $(x + y)$: $(x + y)(2 + 3)$",
          "Simplificamos: $(x + y)(5)$ o $5(x + y)$"
        ],
        "finalAnswerLatex": "$5(x + y)$"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "En una tienda de Bolivia, un cliente compra $3$ camisetas de $x$ bolivianos cada una y $3$ pantalones de $y$ bolivianos cada uno. Otro cliente compra $4$ camisetas de $x$ bolivianos y $4$ pantalones de $y$ bolivianos. Expresa el costo total factorizado por agrupación.",
        "stepsLatex": [
          "Costo total: $3x + 3y + 4x + 4y$",
          "Agrupamos: $(3x + 3y) + (4x + 4y)$",
          "Factor común en el primer grupo: $3(x + y)$",
          "Factor común en el segundo grupo: $4(x + y)$",
          "Expresión: $3(x + y) + 4(x + y)$",
          "Sacamos el paréntesis común: $(x + y)(3 + 4)$",
          "Simplificamos: $(x + y)(7)$ o $7(x + y)$"
        ],
        "finalAnswerLatex": "$7(x + y)$ bolivianos"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Al sacar factor común un signo menos, no cambiar los signos interiores: $-2(x - y)$ en lugar de $-2(x + y)$",
      "rightTitle": "Forma correcta",
      "rightLatex": "Al sacar factor común negativo, cambia los signos: $-2(x + y)$",
      "whyItHappens": "Porque al distribuir el signo menos, cada término dentro del paréntesis cambia de signo. Si no lo haces, la expresión no es equivalente."
    },
    "miniCheck": {
      "prompt": "⚡ Pregunta rápida: ¿Qué debes hacer después de sacar factor común en cada pareja?",
      "options": [
        "Sumar los factores comunes",
        "Verificar que los paréntesis internos sean idénticos",
        "Multiplicar los paréntesis"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Si los paréntesis internos son idénticos, puedes sacarlos como factor común.",
      "retryFeedback": "Recuerda: el objetivo es que ambos paréntesis queden iguales para poder extraerlos."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Segunda pregunta: En $ax + ay + bx + by$, ¿cuál es el paréntesis común después de agrupar?",
        "options": [
          "$(a + b)$",
          "$(x + y)$",
          "$(a + x)$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! El paréntesis común es $(x + y)$.",
        "retryFeedback": "Revisa: en $a(x+y) + b(x+y)$, el paréntesis que se repite es $(x+y)$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la agrupación de términos.",
      "¡Excelente trabajo! Sigue así.",
      "¡Perfecto! Ahora puedes factorizar como un experto."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa los pasos y vuelve a intentarlo.",
      "¡Ánimo! La práctica te hará dominar esto.",
      "Casi lo tienes, concéntrate en los signos."
    ]
  },
  "tema-mat-fac-tcp": {
    "topicId": "tema-mat-fac-tcp",
    "realWorldHook": "¿Sabías que en una feria en La Paz puedes encontrar un trinomio cuadrado perfecto escondido en el precio de una docena de empanadas? ¡Hoy aprenderás a reconocerlo y factorizarlo como un campeón!",
    "comic": {
      "mateoAsk": "Profe, ¿cómo sé si un trinomio como x² + 6x + 9 es cuadrado perfecto?",
      "profeExplain": "Mira el gráfico: el trinomio es x² + 6x + 9. Sacamos raíz cuadrada al primero y al último: x y 3. Luego verificamos que el doble producto sea 2 · x · 3 = 6x, ¡que coincide con el término central! Entonces escribimos (x + 3)².",
      "mateoAha": "¡Aha! Entonces solo debo verificar que el término del medio sea el doble producto de las raíces."
    },
    "visualDiagramUrl": "svg://visual-card?theme=math&badge=TRINOMIO+CUADRADO+PERFECTO&title=x%C2%B2+%2B+6x+%2B+9&left=2+%C2%B7+x+%C2%B7+3+%3D+6x&right=%28x+%2B+3%29%C2%B2&footer=Verifica+que+el+medio+sea+el+doble+producto+de+las+ra%C3%ADces",
    "visualDiagramCaption": "Trinomio cuadrado perfecto: x² + 6x + 9 tiene raíces x y 3, 2·x·3 = 6x → (x + 3)².",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Identifica los términos",
        "detail": "Observa el trinomio: tiene tres términos.\nEl primero y el último deben ser cuadrados perfectos.\nPor ejemplo, en x² + 6x + 9, x² es cuadrado de x, y 9 es cuadrado de 3."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Saca raíces cuadradas",
        "detail": "Calcula la raíz cuadrada del primer término: √(x²) = x.\nCalcula la raíz cuadrada del último término: √9 = 3.\nEsas raíces serán los términos del binomio."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Verifica el término central",
        "detail": "Multiplica las dos raíces y luego duplica: 2 · x · 3 = 6x.\nCompara con el término central del trinomio: si coincide, es TCP.\nSi no coincide, no es trinomio cuadrado perfecto."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Factoriza $x^2 + 6x + 9$.",
        "stepsLatex": [
          "Raíz del primer término: $\\sqrt{x^2} = x$",
          "Raíz del último término: $\\sqrt{9} = 3$",
          "Verificamos: $2 \\cdot x \\cdot 3 = 6x$, coincide con el término central.",
          "Entonces: $(x + 3)^2$"
        ],
        "finalAnswerLatex": "$(x + 3)^2$"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Factoriza $4y^2 + 12y + 9$.",
        "stepsLatex": [
          "Raíz del primer término: $\\sqrt{4y^2} = 2y$",
          "Raíz del último término: $\\sqrt{9} = 3$",
          "Verificamos: $2 \\cdot 2y \\cdot 3 = 12y$, coincide con el término central.",
          "Entonces: $(2y + 3)^2$"
        ],
        "finalAnswerLatex": "$(2y + 3)^2$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "$x^2 + 5x + 4 = (x + 2)^2$",
      "rightTitle": "Forma correcta",
      "rightLatex": "$x^2 + 5x + 4$ no es TCP porque $2 \\cdot x \\cdot 2 = 4x \\neq 5x$. Se factoriza como $(x+1)(x+4)$.",
      "whyItHappens": "A veces nos apuramos y no verificamos que el término central sea el doble producto de las raíces. ¡Siempre hay que comprobar!"
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estos trinomios es un trinomio cuadrado perfecto?",
      "options": [
        "$x^2 + 4x + 4$",
        "$x^2 + 5x + 6$",
        "$x^2 + 7x + 10$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! $x^2 + 4x + 4$ cumple: raíces $x$ y $2$, y $2 \\cdot x \\cdot 2 = 4x$.",
      "retryFeedback": "Casi. Recuerda verificar que el término central sea el doble producto de las raíces."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es la factorización de $9a^2 + 6a + 1$?",
        "options": [
          "$(3a + 1)^2$",
          "$(3a - 1)^2$",
          "$(9a + 1)^2$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $9a^2 + 6a + 1 = (3a + 1)^2$ porque $2 \\cdot 3a \\cdot 1 = 6a$.",
        "retryFeedback": "Revisa las raíces: $\\sqrt{9a^2} = 3a$ y $\\sqrt{1} = 1$. Luego verifica el doble producto."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! ¡Eres un maestro del TCP!",
      "¡Genial! ¡Factorizaste como un profesional!"
    ],
    "funErrorMessages": [
      "¡No te rindas! Revisa el paso de verificación.",
      "¡Casi lo tienes! Vuelve a intentarlo con calma."
    ]
  },
  "tema-mat-fac-cubos": {
    "topicId": "tema-mat-fac-cubos",
    "realWorldHook": "¿Sabías que en una tienda de Cochabamba un cliente compró un cubo de madera de 3 cm y otro de 2 cm? ¡Y quería saber cuánto material necesitaba para hacer una caja que los contenga a ambos! Eso es como sumar cubos: $3^3 + 2^3$. ¡Hoy aprenderás a factorizar sumas y diferencias de cubos con el truco MOP!",
    "comic": {
      "mateoAsk": "Profe, ¿cómo factorizo $x^3 + 8$? Me confundo con los signos y no sé si va un 2 o un 3 en el medio.",
      "profeExplain": "¡Tranquilo, Mateo! Mira el gráfico: tenemos $x^3 + 8 = x^3 + 2^3$. Las raíces son $x$ y $2$. Armamos un paréntesis corto con el mismo signo: $(x + 2)$, y un paréntesis largo con signo opuesto en el medio y siempre positivo al final: $(x^2 - 2x + 4)$. ¡Y listo! La regla de signos es Mismo · Opuesto · Siempre positivo.",
      "mateoAha": "¡Aha! Entonces el paréntesis corto lleva el mismo signo que la expresión original, y el largo lleva el signo opuesto en el medio y positivo al final. ¡El truco MOP me salva!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=math&badge=SUMA+Y+DIFERENCIA+DE+CUBOS&title=x%C2%B3+%2B+8+%3D+x%C2%B3+%2B+2%C2%B3&left=Ra%C3%ADces%3A+x+y+2&right=%28x+%2B+2%29%28x%C2%B2+%E2%88%92+2x+%2B+4%29&footer=Regla+de+signos%3A+Mismo+%C2%B7+Opuesto+%C2%B7+Siempre+positivo",
    "visualDiagramCaption": "Suma de cubos: x³ + 8 = (x + 2)(x² − 2x + 4) con la regla MOP.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Identifica si es suma o diferencia de cubos",
        "detail": "Para usar la fórmula, necesitas dos términos que sean cubos perfectos.\n\nPor ejemplo: $x^3 + 8$ es suma de cubos porque $x^3$ es el cubo de $x$, y $8$ es el cubo de $2$ (ya que $2^3 = 8$).\n\nSi es una resta, como $x^3 - 27$, también es diferencia de cubos porque $27 = 3^3$.\n\nSiempre revisa que ambos términos tengan raíz cúbica exacta."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Saca la raíz cúbica de cada término",
        "detail": "Calcula la raíz cúbica de cada término por separado.\n\nPara $x^3 + 8$:\nLa raíz cúbica de $x^3$ es $x$.\nLa raíz cúbica de $8$ es $2$.\n\nEsas dos raíces serán $a$ y $b$ en la fórmula.\n\nEn el gráfico ves: Raíces: $x$ y $2$."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Aplica la regla MOP para los signos",
        "detail": "La regla MOP dice: Mismo signo en el paréntesis corto, Opuesto en el medio del paréntesis largo, y Positivo al final.\n\nPara $x^3 + 8$ (suma):\nParéntesis corto: $(x + 2)$ (mismo signo: +).\nParéntesis largo: $(x^2 - 2x + 4)$ (opuesto en el medio: -, y positivo al final: +).\n\nPara una diferencia, como $x^3 - 27$:\nParéntesis corto: $(x - 3)$ (mismo signo: -).\nParéntesis largo: $(x^2 + 3x + 9)$ (opuesto en el medio: +, y positivo al final: +).\n\n¡Así de fácil!"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: suma de cubos",
        "problemLatex": "Factoriza $x^3 + 8$.",
        "stepsLatex": [
          "Identificamos: $x^3$ es cubo de $x$, y $8$ es cubo de $2$.",
          "Raíces: $a = x$, $b = 2$.",
          "Paréntesis corto: $(x + 2)$ (mismo signo).",
          "Paréntesis largo: $(x^2 - 2x + 4)$ (opuesto en el medio, positivo al final)."
        ],
        "finalAnswerLatex": "$(x + 2)(x^2 - 2x + 4)$"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: diferencia de cubos",
        "problemLatex": "Factoriza $27y^3 - 64$.",
        "stepsLatex": [
          "Reconocemos cubos: $27y^3 = (3y)^3$, $64 = 4^3$.",
          "Raíces: $a = 3y$, $b = 4$.",
          "Paréntesis corto: $(3y - 4)$ (mismo signo: -).",
          "Paréntesis largo: $(9y^2 + 12y + 16)$ (opuesto en el medio: +, positivo al final: +)."
        ],
        "finalAnswerLatex": "$(3y - 4)(9y^2 + 12y + 16)$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: poner un 2 delante de $ab$",
      "wrongLatex": "$x^3 + 8 = (x + 2)(x^2 - 2\\cdot 2x + 4)$  ❌",
      "rightTitle": "Forma correcta: en cubos es solo $ab$",
      "rightLatex": "$x^3 + 8 = (x + 2)(x^2 - 2x + 4)$  ✅",
      "whyItHappens": "Es común confundir con el caso de diferencia de cuadrados donde aparece $2ab$. En cubos, el término del medio es simplemente $ab$, no $2ab$."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el paréntesis largo correcto para $x^3 + 8$?",
      "options": [
        "$(x^2 - 2x + 4)$",
        "$(x^2 + 2x + 4)$",
        "$(x^2 - 4x + 4)$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! El paréntesis largo lleva signo opuesto en el medio (−) y positivo al final (+), y el término del medio es $2x$ (no $4x$).",
      "retryFeedback": "Recuerda la regla MOP: Mismo signo en el corto, Opuesto en el medio del largo, y Positivo al final. Además, el término del medio es $ab$, no $2ab$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es la factorización de $x^3 - 27$?",
        "options": [
          "$(x - 3)(x^2 + 3x + 9)$",
          "$(x + 3)(x^2 - 3x + 9)$",
          "$(x - 3)(x^2 - 3x + 9)$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Para diferencia de cubos, el paréntesis corto lleva el mismo signo (−) y el largo lleva signo opuesto en el medio (+).",
        "retryFeedback": "Aplica MOP: Mismo signo en el corto, Opuesto en el medio del largo, Positivo al final. Las raíces son $x$ y $3$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la suma y diferencia de cubos con el truco MOP.",
      "¡Excelente trabajo! Ahora puedes factorizar cubos como un experto.",
      "¡Sigue así! La regla MOP te acompañará siempre."
    ],
    "funErrorMessages": [
      "¡No te rindas! Revisa la regla MOP y vuelve a intentarlo.",
      "¡Casi! Recuerda que en cubos el término del medio es $ab$, no $2ab$.",
      "¡Ánimo! Practica un poco más y lo lograrás."
    ]
  },
  "tema-mat-fac-ruffini": {
    "topicId": "tema-mat-fac-ruffini",
    "realWorldHook": "¿Alguna vez has tenido que repartir Bs. 120 entre tus amigos y quieres saber si sobra algo? La Regla de Ruffini es como una calculadora mágica para dividir polinomios y descubrir factores exactos sin complicarte.",
    "comic": {
      "mateoAsk": "Profe, ¿cómo puedo factorizar rápido un polinomio de grado 3 como x³ − 6x² + 11x − 6?",
      "profeExplain": "¡Muy fácil, Mateo! Usamos la Regla de Ruffini: probamos divisores del término independiente, que es −6. Si probamos x = 1, el resto es 0, entonces (x − 1) es factor. Luego seguimos con el polinomio que queda y obtenemos (x − 1)(x − 2)(x − 3).",
      "mateoAha": "¡Ah! Entonces la Regla de Ruffini es como ir pelando una cebolla: sacamos un factor a la vez hasta llegar al núcleo."
    },
    "visualDiagramUrl": "svg://visual-card?theme=math&badge=REGLA+DE+RUFFINI+%28GRADO+3%29&title=P%28x%29+%3D+x%C2%B3+%E2%88%92+6x%C2%B2+%2B+11x+%E2%88%92+6&left=Ra%C3%ADz+x+%3D+1+%E2%86%92+resto+0&right=%28x+%E2%88%92+1%29%28x+%E2%88%92+2%29%28x+%E2%88%92+3%29&footer=Prueba+divisores+del+t%C3%A9rmino+independiente+hasta+obtener+resto+0",
    "visualDiagramCaption": "Regla de Ruffini: P(x) = x³ − 6x² + 11x − 6 da resto 0 con x = 1 y factoriza (x−1)(x−2)(x−3).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Prepara la tabla de Ruffini",
        "detail": "Escribe los coeficientes del polinomio en orden descendente de grado.\nSi falta algún término, escribe un 0 en su lugar.\nPor ejemplo, para x³ − 6x² + 11x − 6, los coeficientes son: 1, −6, 11, −6.\nLuego coloca el posible valor de x = r a la izquierda."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Baja el primer coeficiente y multiplica",
        "detail": "Baja el primer coeficiente (1) sin cambios.\nMultiplícalo por r y coloca el resultado debajo del siguiente coeficiente.\nSuma en columna y repite el proceso hasta el final.\nEl último número que obtengas es el resto."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Interpreta el resto y sigue factorizando",
        "detail": "Si el resto es 0, entonces (x − r) es un factor exacto.\nLos números anteriores al resto son los coeficientes del polinomio cociente, que tiene un grado menos.\nRepite el proceso con el nuevo polinomio hasta factorizarlo completamente."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Factoriza $P(x) = x^3 - 6x^2 + 11x - 6$ usando la Regla de Ruffini.",
        "stepsLatex": [
          "Coeficientes: $1, -6, 11, -6$. Probamos $r=1$:",
          "Tabla: $1$ (baja), $1\\cdot1=1$, $-6+1=-5$, $-5\\cdot1=-5$, $11-5=6$, $6\\cdot1=6$, $-6+6=0$. Resto $0$.",
          "Cociente: $x^2 -5x +6$. Factorizamos: $(x-2)(x-3)$.",
          "Por tanto, $P(x) = (x-1)(x-2)(x-3)$."
        ],
        "finalAnswerLatex": "$(x-1)(x-2)(x-3)$"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Un ingreso mensual (en Bs.) está modelado por $I(x) = x^3 - 4x^2 + x + 6$. Si $x=2$ es un divisor exacto, factoriza completamente el polinomio.",
        "stepsLatex": [
          "Coeficientes: $1, -4, 1, 6$. Probamos $r=2$:",
          "Tabla: $1$ (baja), $1\\cdot2=2$, $-4+2=-2$, $-2\\cdot2=-4$, $1-4=-3$, $-3\\cdot2=-6$, $6-6=0$. Resto $0$.",
          "Cociente: $x^2 -2x -3$. Factorizamos: $(x-3)(x+1)$.",
          "Entonces $I(x) = (x-2)(x-3)(x+1)$."
        ],
        "finalAnswerLatex": "$(x-2)(x-3)(x+1)$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Para $P(x)=x^3 - 6x + 11x - 6$ (falta $x^2$), escribir coeficientes $1, -6, 11, -6$ sin el cero.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Escribir coeficientes $1, 0, -6, 11, -6$ (con el cero en el lugar de $x^2$).",
      "whyItHappens": "Porque olvidamos que el polinomio debe estar completo y ordenado; si falta un término, su coeficiente es 0 y debemos incluirlo para no desalinear la tabla."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa que el resto sea 0 al aplicar la Regla de Ruffini con $x = r$?",
      "options": [
        "Que $(x - r)$ es un factor del polinomio.",
        "Que el polinomio no tiene raíces.",
        "Que el polinomio es de grado 2."
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Si el resto es 0, entonces $(x - r)$ divide exactamente al polinomio, por lo que es un factor.",
      "retryFeedback": "Recuerda: el resto 0 indica que la división es exacta, así que $(x - r)$ es un factor. ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué debes hacer si falta un término en el polinomio antes de usar la Regla de Ruffini?",
        "options": [
          "Escribir un 0 en su lugar.",
          "Ignorarlo y seguir.",
          "Cambiar el signo de los coeficientes."
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Siempre escribe un 0 para el coeficiente faltante y así mantener el orden correcto.",
        "retryFeedback": "Pista: si falta un término, su coeficiente es 0. Debes incluirlo para no equivocarte en la tabla."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la Regla de Ruffini como un experto.",
      "¡Excelente trabajo! Factorizar polinomios es pan comido.",
      "¡Sigue así! Cada factor que encuentras es un paso más cerca del núcleo."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa los pasos y vuelve a intentarlo.",
      "¡Ánimo! La práctica hace al maestro. Prueba de nuevo con calma.",
      "¡Casi lo tienes! Recuerda incluir los ceros para los términos faltantes."
    ]
  },
  "tema-mat-trig-lados": {
    "topicId": "tema-mat-trig-lados",
    "realWorldHook": "¿Alguna vez te perdiste en tu barrio y tuviste que ubicar la casa de enfrente y la de al lado? ¡Eso es justo lo que hacemos con los lados de un triángulo rectángulo! Antes de usar seno, coseno o tangente, necesitas saber quién es quién: la hipotenusa, el cateto opuesto y el cateto adyacente.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué el cateto opuesto a veces es el de abajo y a veces el de arriba? ¡Me confundo!",
      "profeExplain": "Mira el triángulo 3–4–5: la hipotenusa H = 5 siempre está frente al ángulo de 90°. Si miramos desde el ángulo θ, el lado CO = 3 está enfrente (opuesto) y el lado CA = 4 es el vecino (adyacente). Así que no importa si el dibujo gira: lo que importa es desde qué ángulo estás mirando.",
      "mateoAha": "¡Ah! Entonces el opuesto y el adyacente dependen del ángulo que elijo, pero la hipotenusa siempre es la misma. ¡Es como señalar la casa de enfrente y la de al lado desde donde estoy parado!"
    },
    "visualDiagramUrl": "svg://pitagoras?a=CO+%3D+3&b=CA+%3D+4&c=H+%3D+5",
    "visualDiagramCaption": "Triángulo rectángulo 3–4–5: Hipotenusa H = 5 frente a 90°, CO = 3 frente a θ y CA = 4 vecino de θ.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Identifica la hipotenusa",
        "detail": "La hipotenusa es el lado más largo del triángulo rectángulo.\nSiempre está frente al ángulo de 90° (el ángulo recto).\nEn el triángulo 3–4–5, la hipotenusa es H = 5.\nNo importa desde qué ángulo mires, la hipotenusa nunca cambia."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Encuentra el cateto opuesto",
        "detail": "El cateto opuesto (CO) es el lado que está frente al ángulo θ que estás considerando.\nSi θ es el ángulo entre los lados 4 y 5, entonces el lado opuesto es CO = 3.\nSi cambias de ángulo, el opuesto puede cambiar.\nSiempre pregúntate: ¿desde dónde estoy mirando?"
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Ubica el cateto adyacente",
        "detail": "El cateto adyacente (CA) es el lado que está pegado al ángulo θ, pero que no es la hipotenusa.\nEn el mismo triángulo, si θ está entre 4 y 5, el adyacente es CA = 4.\nEs como el vecino de al lado: comparte el vértice del ángulo θ.\nRecuerda: adyacente = vecino."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "En un triángulo rectángulo, la hipotenusa mide $5$, y desde cierto ángulo $\\theta$, el cateto opuesto mide $3$ y el adyacente mide $4$. Identifica $H$, $CO$ y $CA$.",
        "stepsLatex": [
          "La hipotenusa es el lado frente al ángulo de $90^\\circ$: $H = 5$.",
          "El cateto opuesto está frente a $\\theta$: $CO = 3$.",
          "El cateto adyacente es el vecino de $\\theta$: $CA = 4$."
        ],
        "finalAnswerLatex": "$H = 5$, $CO = 3$, $CA = 4$."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Un carpintero en La Paz corta un triángulo rectángulo de madera con lados $6$, $8$ y $10$ cm. Si el ángulo $\\theta$ está entre el lado de $8$ cm y la hipotenusa, ¿cuánto miden la hipotenusa, el cateto opuesto y el cateto adyacente?",
        "stepsLatex": [
          "La hipotenusa es el lado más largo, frente al ángulo recto: $H = 10$ cm.",
          "El ángulo $\\theta$ está entre el lado de $8$ cm y la hipotenusa; el lado frente a $\\theta$ es el de $6$ cm, así que $CO = 6$ cm.",
          "El lado vecino a $\\theta$ (que no es la hipotenusa) es el de $8$ cm, entonces $CA = 8$ cm."
        ],
        "finalAnswerLatex": "$H = 10$ cm, $CO = 6$ cm, $CA = 8$ cm."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Creer que el cateto opuesto es siempre el lado vertical, sin importar el ángulo $\\theta$.",
      "rightTitle": "Forma correcta",
      "rightLatex": "El cateto opuesto es el que está frente al ángulo $\\theta$ que se está usando. Si cambias de ángulo, el opuesto y el adyacente pueden intercambiarse.",
      "whyItHappens": "Porque en muchos dibujos el lado vertical parece 'el de enfrente', pero la posición depende de desde dónde miramos. ¡Siempre hay que fijarse en el ángulo $\\theta$!"
    },
    "miniCheck": {
      "prompt": "⚡ En un triángulo rectángulo, ¿cuál es la hipotenusa?",
      "options": [
        "El lado más corto",
        "El lado frente al ángulo de 90°",
        "El lado pegado al ángulo θ"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! La hipotenusa siempre está frente al ángulo recto y es el lado más largo.",
      "retryFeedback": "Casi. Recuerda: la hipotenusa es el lado que está enfrente del ángulo de 90°."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si cambias el ángulo θ, ¿qué lado puede cambiar entre opuesto y adyacente?",
        "options": [
          "La hipotenusa",
          "Los catetos",
          "Ninguno"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! La hipotenusa no cambia, pero los catetos opuesto y adyacente dependen del ángulo θ.",
        "retryFeedback": "Piensa: la hipotenusa siempre está frente a 90°, pero los catetos cambian según el ángulo que elijas."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya tienes el mapa completo para usar seno, coseno y tangente.",
      "¡Eres un experto en identificar lados! Ahora sí puedes lanzarte a la trigonometría."
    ],
    "funErrorMessages": [
      "¡Tranquilo! Revisa desde qué ángulo estás mirando y vuelve a intentarlo.",
      "No pasa nada, sigue practicando: pronto lo verás tan claro como la casa de enfrente."
    ]
  },
  "tema-mat-trig2-reciprocas": {
    "topicId": "tema-mat-trig2-reciprocas",
    "realWorldHook": "¿Sabías que en una feria en La Paz, si un puesto vende 3 de cada 5 empanadas son de queso, la razón inversa sería 5 de cada 3? ¡Así funcionan las razones recíprocas! Son como mirar la misma situación desde otro ángulo.",
    "comic": {
      "mateoAsk": "Profe, si sen θ = 3/5, ¿cómo se calcula csc θ? ¿Es como dar vuelta la fracción?",
      "profeExplain": "¡Exacto, Mateo! En la tarjeta dice: si sen θ = 3/5, entonces su recíproca csc θ = 5/3. Porque csc = 1/sen, así que solo invertimos la fracción. Además, recuerda que sec = 1/cos y cot = 1/tan.",
      "mateoAha": "¡Ah, ya entendí! Las recíprocas son como los mismos amigos parados de cabeza: conservan su signo, solo giran la fracción."
    },
    "visualDiagramUrl": "svg://visual-card?theme=math&badge=RAZONES+REC%C3%8DPROCAS&title=csc+%C2%B7+sec+%C2%B7+cot&left=sen+%CE%B8+%3D+3%2F5&right=csc+%CE%B8+%3D+5%2F3&footer=csc+%3D+1%2Fsen+%C2%B7+sec+%3D+1%2Fcos+%C2%B7+cot+%3D+1%2Ftan",
    "visualDiagramCaption": "Razones recíprocas: si sen θ = 3/5 entonces su recíproca csc θ = 5/3.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Identifica las parejas recíprocas",
        "detail": "Cada razón trigonométrica tiene su pareja inversa:\n- Seno y cosecante: csc θ = 1 / sen θ\n- Coseno y secante: sec θ = 1 / cos θ\n- Tangente y cotangente: cot θ = 1 / tan θ\n\nEs como si cada una tuviera su 'amigo espejo' que se obtiene dando vuelta la fracción."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Calcula la recíproca invirtiendo la fracción",
        "detail": "Si conoces el valor de una razón, su recíproca es simplemente 1 dividido por ese valor.\nPor ejemplo, si sen θ = 3/5, entonces csc θ = 1 / (3/5) = 5/3.\n\nRecuerda: el número de arriba y el de abajo se intercambian."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Reduce ángulos mayores a 90° al primer cuadrante",
        "detail": "Para ángulos en el II, III o IV cuadrante, usamos el ángulo de referencia (el ángulo agudo que forma con el eje horizontal).\n\nPor ejemplo, para 150°, el ángulo de referencia es 30° (180° - 150°).\nLuego, aplicamos las razones recíprocas con ese ángulo y ajustamos el signo según el cuadrante."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Si $\\cos(\\theta) = \\frac{4}{5}$, ¿cuánto vale $\\sec(\\theta)$?",
        "stepsLatex": [
          "Recordamos que $\\sec(\\theta) = \\frac{1}{\\cos(\\theta)}$.",
          "Sustituimos: $\\sec(\\theta) = \\frac{1}{4/5} = \\frac{5}{4}$."
        ],
        "finalAnswerLatex": "$\\sec(\\theta) = \\frac{5}{4}$"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "En un triángulo rectángulo, $\\tan(\\alpha) = \\frac{7}{24}$. Calcula $\\cot(\\alpha)$ y luego reduce $\\cot(150°)$ al primer cuadrante.",
        "stepsLatex": [
          "Para $\\cot(\\alpha)$, usamos $\\cot(\\alpha) = \\frac{1}{\\tan(\\alpha)} = \\frac{24}{7}$.",
          "Para $\\cot(150°)$, el ángulo de referencia es $30°$ (180° - 150°).",
          "En el II cuadrante, la cotangente es negativa, entonces $\\cot(150°) = -\\cot(30°)$.",
          "Sabemos que $\\cot(30°) = \\sqrt{3}$, por lo tanto $\\cot(150°) = -\\sqrt{3}$."
        ],
        "finalAnswerLatex": "$\\cot(\\alpha) = \\frac{24}{7}$ y $\\cot(150°) = -\\sqrt{3}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "$\\sec(\\theta) = \\frac{1}{\\sin(\\theta)}$",
      "rightTitle": "Forma correcta",
      "rightLatex": "$\\sec(\\theta) = \\frac{1}{\\cos(\\theta)}$",
      "whyItHappens": "Es común confundir la secante con la cosecante. Recuerda: la secante va con el coseno (sec = 1/cos) y la cosecante con el seno (csc = 1/sen)."
    },
    "miniCheck": {
      "prompt": "⚡ Si $\\sin(\\theta) = \\frac{2}{3}$, ¿cuál es el valor de $\\csc(\\theta)$?",
      "options": [
        "$\\frac{2}{3}$",
        "$\\frac{3}{2}$",
        "$\\frac{1}{3}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Muy bien! La cosecante es la recíproca del seno, así que invertimos la fracción: $\\csc(\\theta) = \\frac{3}{2}$.",
      "retryFeedback": "Casi. Recuerda que $\\csc(\\theta) = \\frac{1}{\\sin(\\theta)}$. Invierte la fracción $\\frac{2}{3}$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es la razón recíproca de la tangente?",
        "options": [
          "Secante",
          "Cosecante",
          "Cotangente"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Correcto! La cotangente es la recíproca de la tangente: $\\cot = \\frac{1}{\\tan}$.",
        "retryFeedback": "Piensa: la recíproca de la tangente se llama cotangente. ¡Inténtalo de nuevo!"
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas las razones recíprocas.",
      "¡Genial! Estás como pez en el agua con las inversas.",
      "¡Sigue así! Cada vez te sale mejor."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Los errores son parte de aprender.",
      "¡Ánimo! Revisa la regla y vuelve a intentarlo.",
      "¡Tú puedes! Practica un poco más y lo lograrás."
    ]
  },
  "tema-mat-fun-exponencial": {
    "topicId": "tema-mat-fun-exponencial",
    "realWorldHook": "¿Sabías que si ahorras Bs. 1 el primer día y cada día duplicas lo que tenías, en solo 10 días tendrías Bs. 512? ¡Eso es crecimiento exponencial! En esta lección descubrirás cómo una función con la x en el exponente puede hacer que los números crezcan a toda velocidad.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en la función f(x) = 2ˣ, cuando x = 3 el resultado es 8 y no 6? Si multiplico 2 por 3 me da 6, ¿no?",
      "profeExplain": "¡Buena pregunta, Mateo! En la función exponencial f(x) = 2ˣ, la variable x está en el exponente, así que no multiplicamos la base por x, sino que elevamos la base a la potencia x. Por eso, cuando x = 0, 2⁰ = 1, y cuando x = 3, 2³ = 8. ¡El crecimiento es rápido porque la base se multiplica por sí misma x veces!",
      "mateoAha": "¡Ah, ya entendí! Entonces en f(x) = 2ˣ, si x = 3, es 2 × 2 × 2 = 8, no 2 × 3 = 6. ¡La clave es elevar, no multiplicar!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=math&badge=FUNCI%C3%93N+EXPONENCIAL&title=f%28x%29+%3D+2%CB%A3&left=x+%3D+0+%E2%86%92+2%E2%81%B0+%3D+1&right=x+%3D+3+%E2%86%92+2%C2%B3+%3D+8&footer=Crecimiento+r%C3%A1pido%3A+la+variable+x+est%C3%A1+en+el+exponente",
    "visualDiagramCaption": "Función exponencial f(x) = 2ˣ: para x = 0 vale 1 y para x = 3 vale 8.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Identifica la base y el exponente",
        "detail": "En una función exponencial, la forma general es f(x) = bˣ.\nLa letra b es la base (un número positivo distinto de 1).\nLa letra x es el exponente (la variable independiente).\nPor ejemplo, en f(x) = 2ˣ, la base es 2 y el exponente es x.\n¡Ojo! La x está arriba, no al lado."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Evalúa la función para un valor de x",
        "detail": "Para encontrar f(x) cuando x tiene un valor específico, reemplaza ese valor en el exponente.\nPor ejemplo, si x = 3 en f(x) = 2ˣ, escribes f(3) = 2³.\nLuego calculas la potencia: 2³ = 2 × 2 × 2 = 8.\nNo multipliques la base por el exponente (2 × 3 = 6), eso sería incorrecto."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Recuerda el caso especial x = 0",
        "detail": "Cualquier número (distinto de cero) elevado a la potencia 0 es igual a 1.\nEntonces, si x = 0, f(0) = b⁰ = 1.\nPor ejemplo, en f(x) = 2ˣ, f(0) = 2⁰ = 1.\nEsto es útil para gráficar y entender el crecimiento."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Dada la función $f(x) = 3^x$, calcula $f(2)$ y $f(0)$.",
        "stepsLatex": [
          "Para $x = 2$: $f(2) = 3^2 = 3 \\times 3 = 9$.",
          "Para $x = 0$: $f(0) = 3^0 = 1$ (recuerda que cualquier número elevado a 0 es 1)."
        ],
        "finalAnswerLatex": "$f(2) = 9$ y $f(0) = 1$."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Un ahorro en Bolivia crece según la función $f(x) = 2^x$, donde $x$ es el número de días y $f(x)$ es el dinero en Bolivianos (Bs.). Si hoy tienes Bs. 1 y cada día duplicas lo que tenías, ¿cuánto tendrás después de 5 días?",
        "stepsLatex": [
          "Identificamos la función: $f(x) = 2^x$, con $x = 5$ días.",
          "Reemplazamos: $f(5) = 2^5$.",
          "Calculamos: $2^5 = 2 \\times 2 \\times 2 \\times 2 \\times 2 = 32$."
        ],
        "finalAnswerLatex": "Después de 5 días tendrás Bs. 32."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "$f(x) = 2^x$, para $x = 3$: $2 \\times 3 = 6$ (incorrecto).",
      "rightTitle": "Forma correcta",
      "rightLatex": "$f(x) = 2^x$, para $x = 3$: $2^3 = 2 \\times 2 \\times 2 = 8$ (correcto).",
      "whyItHappens": "Es común confundir la potencia con la multiplicación. Pero en una potencia, la base se multiplica por sí misma tantas veces como indica el exponente."
    },
    "miniCheck": {
      "prompt": "⚡ Si $f(x) = 4^x$, ¿cuál es el valor de $f(2)$?",
      "options": [
        "8",
        "16",
        "6"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Muy bien! $4^2 = 4 \\times 4 = 16$. No caíste en la trampa de multiplicar 4 por 2.",
      "retryFeedback": "Casi. Recuerda que $4^2$ significa 4 multiplicado por sí mismo dos veces: $4 \\times 4$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuánto vale $f(0)$ si $f(x) = 5^x$?",
        "options": [
          "0",
          "1",
          "5"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! Cualquier número (distinto de cero) elevado a 0 es 1.",
        "retryFeedback": "Pista: recuerda que $b^0 = 1$ para cualquier base $b$ distinta de cero."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la función exponencial.",
      "¡Sigue así! Cada paso te acerca a la maestría.",
      "¡Excelente trabajo! La exponencial no tiene secretos para ti."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa el paso a paso y vuelve a intentarlo.",
      "¡Ánimo! Los errores son oportunidades para aprender.",
      "¡Tú puedes! Recuerda que la clave está en elevar, no en multiplicar."
    ]
  },
  "tema-mat-log-cambio-base": {
    "topicId": "tema-mat-log-cambio-base",
    "realWorldHook": "¿Alguna vez quisiste saber cuántos años tarda tu dinero en duplicarse? Con logaritmos y cambio de base puedes resolverlo en segundos. ¡Y en Bolivia, con Bs., también funciona!",
    "comic": {
      "mateoAsk": "Profe, ¿cómo calculo log₂(8) si mi calculadora solo tiene log y ln?",
      "profeExplain": "¡Buena pregunta! Usamos la fórmula de cambio de base: log₂(8) = log(8) / log(2). Como 2³ = 8, el resultado es 3. Recuerda: log es base 10 y ln es base e ≈ 2.718.",
      "mateoAha": "¡Ah! Entonces la base siempre va abajo en la fracción: log del número dividido entre log de la base."
    },
    "visualDiagramUrl": "svg://visual-card?theme=math&badge=CAMBIO+DE+BASE&title=log%E2%82%82%288%29+%3D+log%288%29+%2F+log%282%29&left=2%C2%B3+%3D+8&right=log%E2%82%82%288%29+%3D+3&footer=log+%3D+base+10+%C2%B7+ln+%3D+base+e+%E2%89%88+2.718",
    "visualDiagramCaption": "Cambio de base: log₂(8) = log(8) / log(2) = 3 porque 2³ = 8.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Identifica la base y el argumento",
        "detail": "En log_b(N), la base es b y el argumento es N.\nSi no ves base, es 10: log(N) = log₁₀(N).\nSi ves ln, es base e: ln(N) = log_e(N).\nEjemplo: log₂(8) tiene base 2 y argumento 8."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Aplica la fórmula de cambio de base",
        "detail": "La fórmula es: log_b(N) = log(N) / log(b).\nEscribes el logaritmo del argumento arriba.\nEscribes el logaritmo de la base abajo.\nPuedes usar log (base 10) o ln (base e) en tu calculadora.\nEjemplo: log₂(8) = log(8) / log(2)."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Calcula y simplifica",
        "detail": "Usa tu calculadora para obtener log(8) y log(2).\nDivide: log(8) / log(2) ≈ 0.903 / 0.301 ≈ 3.\nEl resultado es 3 porque 2³ = 8.\n¡Listo! Ya calculaste un logaritmo en otra base."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Calcula $\\log_2(8)$ usando cambio de base.",
        "stepsLatex": [
          "Identificamos: base $b=2$, argumento $N=8$.",
          "Aplicamos la fórmula: $\\log_2(8) = \\frac{\\log(8)}{\\log(2)}$.",
          "Calculamos: $\\log(8) \\approx 0.903$, $\\log(2) \\approx 0.301$.",
          "Dividimos: $0.903 / 0.301 \\approx 3$."
        ],
        "finalAnswerLatex": "$\\log_2(8) = 3$"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Si depositas Bs. 1000 en una cuenta que duplica tu dinero cada año, ¿cuántos años pasarán para tener Bs. 8000? Usa $\\log_2(8)$.",
        "stepsLatex": [
          "Queremos resolver $2^t = 8$, donde $t$ es el número de años.",
          "Aplicamos logaritmo base 2: $t = \\log_2(8)$.",
          "Cambio de base: $\\log_2(8) = \\frac{\\log(8)}{\\log(2)}$.",
          "Calculamos: $\\frac{0.903}{0.301} \\approx 3$."
        ],
        "finalAnswerLatex": "Pasarán aproximadamente 3 años."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "$\\log_2(8) = \\frac{\\log(2)}{\\log(8)}$",
      "rightTitle": "Forma correcta",
      "rightLatex": "$\\log_2(8) = \\frac{\\log(8)}{\\log(2)}$",
      "whyItHappens": "Es fácil confundirse y poner la base arriba, pero recuerda: la base es el cimiento, siempre va abajo en la fracción."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la forma correcta de cambiar de base para $\\log_3(9)$?",
      "options": [
        "$\\frac{\\log(9)}{\\log(3)}$",
        "$\\frac{\\log(3)}{\\log(9)}$",
        "$\\log(9) \\cdot \\log(3)$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! La base va abajo: $\\log_3(9) = \\frac{\\log(9)}{\\log(3)}$.",
      "retryFeedback": "Casi. Recuerda: el argumento va arriba y la base abajo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿A qué es igual $\\ln(e)$?",
        "options": [
          "1",
          "0",
          "e"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $\\ln(e) = 1$ porque $e^1 = e$.",
        "retryFeedback": "Piensa: $\\ln$ es logaritmo base $e$. ¿A qué exponente elevas $e$ para obtener $e$?"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas el cambio de base.",
      "¡Excelente! La base siempre abajo, ¡bien hecho!",
      "¡Fantástico! Sigue así."
    ],
    "funErrorMessages": [
      "¡Ánimo! Revisa la fórmula y vuelve a intentar.",
      "No te preocupes, la práctica hace al maestro.",
      "¡Casi! Recuerda: base abajo, argumento arriba."
    ]
  },
  "tema-mat-log-ecuaciones": {
    "topicId": "tema-mat-log-ecuaciones",
    "realWorldHook": "¿Alguna vez has olvidado la contraseña de tu caja fuerte? Las ecuaciones logarítmicas son como la llave inversa: si sabes el resultado y la base, puedes encontrar el número secreto. ¡Vamos a abrir esa caja fuerte matemática!",
    "comic": {
      "mateoAsk": "Profe, ¿cómo resuelvo log₃(x) = 2? Me confunde eso de que el logaritmo sea el exponente.",
      "profeExplain": "Mira, Mateo: log₃(x) = 2 significa que 3 elevado a qué potencia da x. Para despejar x, pasamos a forma exponencial: x = 3² = 9. Así de fácil: la base 3 empuja al exponente 2. Y siempre verifica que el argumento sea mayor que 0, ¡y 9 lo es!",
      "mateoAha": "¡Ah, ya entendí! Solo convierto el logaritmo a su forma exponencial y listo. Y no me olvido de revisar que x sea positiva."
    },
    "visualDiagramUrl": "svg://visual-card?theme=math&badge=ECUACI%C3%93N+LOGAR%C3%8DTMICA&title=log%E2%82%83%28x%29+%3D+2&left=Forma+exponencial&right=x+%3D+3%C2%B2+%3D+9&footer=Verifica+siempre+que+el+argumento+sea+mayor+que+0",
    "visualDiagramCaption": "Ecuación logarítmica: log₃(x) = 2 pasa a forma exponencial x = 3² = 9.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Entiende qué es un logaritmo",
        "detail": "Un logaritmo responde a la pregunta: ¿a qué exponente debo elevar la base para obtener el argumento?\nPor ejemplo, log₃(9) = 2 porque 3² = 9.\nLa base es 3, el argumento es 9 y el resultado es 2.\nSiempre que veas log_b(x) = y, recuerda que b^y = x."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Convierte a forma exponencial",
        "detail": "Para despejar x en log_b(x) = y, simplemente reescribe la ecuación como x = b^y.\nLa base b se convierte en la base de la potencia, y el resultado y se convierte en el exponente.\nAsí, log₃(x) = 2 se transforma en x = 3².\nLuego calculas la potencia: 3² = 9, entonces x = 9."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Verifica que el argumento sea positivo",
        "detail": "El logaritmo solo existe para números positivos, es decir, x > 0.\nDespués de resolver, revisa que tu solución cumpla esta condición.\nSi obtienes un número negativo o cero, esa solución no es válida.\nEn log₃(x) = 2, x = 9, que es positivo, así que la solución es correcta."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Resuelve $\\log_2(x) = 3$.",
        "stepsLatex": [
          "Paso 1: Convertimos a forma exponencial: $x = 2^3$.",
          "Paso 2: Calculamos la potencia: $2^3 = 8$.",
          "Paso 3: Verificamos que $x = 8 > 0$, así que es válida."
        ],
        "finalAnswerLatex": "$x = 8$"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Un ahorro en el banco crece según la ecuación $\\log_5(2x + 1) = 2$. ¿Cuál es el valor de $x$?",
        "stepsLatex": [
          "Paso 1: Convertimos a forma exponencial: $2x + 1 = 5^2$.",
          "Paso 2: Calculamos $5^2 = 25$, entonces $2x + 1 = 25$.",
          "Paso 3: Despejamos $x$: $2x = 24$, luego $x = 12$.",
          "Paso 4: Verificamos el argumento: $2(12) + 1 = 25 > 0$, así que es válida."
        ],
        "finalAnswerLatex": "$x = 12$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "$\\log_2(x) = -1 \\Rightarrow x = 2^{-1} = \\frac{1}{2}$ (¡pero $x$ debe ser positivo!)",
      "rightTitle": "Forma correcta",
      "rightLatex": "$\\log_2(x) = -1 \\Rightarrow x = 2^{-1} = \\frac{1}{2}$, y como $\\frac{1}{2} > 0$, sí es válida.",
      "whyItHappens": "A veces olvidamos que el argumento del logaritmo debe ser positivo, pero en este caso $\\frac{1}{2}$ sí lo es. El error sería aceptar un valor negativo o cero."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la solución de $\\log_4(x) = 2$?",
      "options": [
        "$x = 8$",
        "$x = 16$",
        "$x = 2$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! $\\log_4(x) = 2$ significa $x = 4^2 = 16$. Y 16 es positivo, así que es correcto.",
      "retryFeedback": "Recuerda: la base 4 se eleva al exponente 2. ¿Cuánto es $4^2$?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si $\\log_3(x) = -1$, ¿cuál es el valor de $x$?",
        "options": [
          "$x = -3$",
          "$x = \\frac{1}{3}$",
          "$x = 0$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $x = 3^{-1} = \\frac{1}{3}$, que es positivo y válido.",
        "retryFeedback": "Recuerda que $b^{-1} = \\frac{1}{b}$. Además, $x$ debe ser positivo."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Has abierto la caja fuerte logarítmica.",
      "¡Excelente! La llave inversa funcionó perfecto.",
      "¡Sigue así! Cada logaritmo es un reto resuelto."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa la conversión a forma exponencial.",
      "¡Ánimo! Verifica siempre que el argumento sea positivo.",
      "¡Inténtalo de nuevo! La práctica te hará experto."
    ]
  }
};
