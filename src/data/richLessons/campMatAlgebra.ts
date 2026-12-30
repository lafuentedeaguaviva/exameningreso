import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas "Cero Saltos" generadas con DeepSeek y auditadas para camp-mat-algebra.
 * Archivo modular autogenerado por scripts/generate-rich-math-lessons.mjs
 */
export const CAMP_MAT_ALGEBRA_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-mat-alg-semejantes": {
    "topicId": "tema-mat-alg-semejantes",
    "realWorldHook": "Cuando compras en el mercado de La Paz, sumas el costo de 3 salteñas y 2 empanadas: no puedes decir que son 5 'salteñadas'. En álgebra, solo sumas términos que representan lo mismo (misma letra y exponente).",
    "comic": {
      "mateoAsk": "Profe, ¿por qué no puedo sumar $3x + 4y$ y decir que es $7xy$? Si al final son números, ¿no se suman?",
      "profeExplain": "Imagina que tienes 3 manzanas y 4 peras. No puedes decir que tienes 7 'manzanas-peras'. Cada fruta es un tipo distinto. En álgebra, la letra y el exponente son el 'tipo de fruta': $x$ es manzana, $y$ es pera. Solo sumas las que son del mismo tipo.",
      "mateoAha": "¡Ah! Entonces $3x$ y $4y$ son como manzanas y peras: no se mezclan. Solo sumo $3x + 2x$ porque son todas $x$."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ ¿Qué es un término?",
        "title": "Un término es un monomio: número y letras con exponentes",
        "detail": "Un **término** es una expresión como $5x$, $-3y^2$ o $7$. Tiene un **coeficiente** (el número) y una **parte literal** (las letras con sus exponentes). Por ejemplo, en $5x$, el coeficiente es $5$ y la parte literal es $x$. En $-3y^2$, el coeficiente es $-3$ y la parte literal es $y^2$."
      },
      {
        "badge": "2️⃣ Términos semejantes",
        "title": "Dos términos son semejantes si tienen la misma parte literal",
        "detail": "Dos términos son **semejantes** cuando tienen **exactamente la misma letra y el mismo exponente**. Así, $5x$ y $-2x$ son semejantes porque ambos tienen $x^1$. Pero $5x$ y $5y$ no lo son (letras distintas), y $3x^2$ y $3x$ tampoco (exponentes distintos). La parte literal debe coincidir por completo."
      },
      {
        "badge": "3️⃣ Suma y resta de semejantes",
        "title": "Para sumar o restar términos semejantes, suma o resta sus coeficientes y conserva la parte literal",
        "detail": "La regla es: $ax + cx = (a+c)x$. Por ejemplo, $5x + 3x = (5+3)x = 8x$. Si restas: $7x - 2x = (7-2)x = 5x$. **Nunca cambies la parte literal**; solo operas los números que están delante."
      },
      {
        "badge": "4️⃣ Expresiones con varios términos",
        "title": "Agrupa los términos semejantes antes de sumar o restar",
        "detail": "En una expresión como $5x + 3y + 2x - y$, primero **agrupa** los que tienen $x$ y los que tienen $y$: $(5x + 2x) + (3y - y)$. Luego suma cada grupo por separado: $7x + 2y$. El resultado ya no se puede simplificar más porque $x$ y $y$ no son semejantes."
      },
      {
        "badge": "5️⃣ ¡Cuidado con la trampa!",
        "title": "No puedes combinar términos con distinta parte literal",
        "detail": "Un error común es escribir $7x + 2y = 9xy$. **¡Incorrecto!** $7x$ y $2y$ no son semejantes, así que no se suman. La expresión $7x + 2y$ ya está simplificada. Recuerda: solo se suman los coeficientes de términos con **idéntica** parte literal."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Suma de términos semejantes",
        "problemLatex": "Simplifica: $4x + 7x$",
        "stepsLatex": [
          "Identificamos que ambos términos tienen la misma parte literal: $x$.",
          "Sumamos los coeficientes: $4 + 7 = 11$.",
          "Conservamos la parte literal: $11x$."
        ],
        "finalAnswerLatex": "$11x$"
      },
      {
        "level": "EXAMEN",
        "title": "Expresión con varios términos y resta",
        "problemLatex": "Simplifica: $(6x - 2y) + (3x + 5y) - (x - 4y)$",
        "stepsLatex": [
          "Primero eliminamos los paréntesis: $6x - 2y + 3x + 5y - x + 4y$ (cuidado con el signo menos: cambia los signos interiores).",
          "Agrupamos los términos con $x$: $6x + 3x - x = (6+3-1)x = 8x$.",
          "Agrupamos los términos con $y$: $-2y + 5y + 4y = (-2+5+4)y = 7y$.",
          "Unimos los resultados: $8x + 7y$. No se pueden combinar porque $x$ y $y$ no son semejantes."
        ],
        "finalAnswerLatex": "$8x + 7y$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Sumar términos no semejantes",
      "wrongLatex": "$7x + 2y = 9xy$",
      "rightTitle": "Forma correcta: Dejar la expresión como está",
      "rightLatex": "$7x + 2y$ (no se puede simplificar)",
      "whyItHappens": "Ocurre porque pensamos que todas las letras se pueden multiplicar o sumar, pero en realidad solo se combinan términos con la misma parte literal. Para blindarte, pregúntate siempre: ¿tienen exactamente la misma letra y exponente? Si no, no los sumes."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuáles de estos términos son semejantes?",
      "options": [
        "$3x^2$ y $3x$",
        "$5x$ y $-2x$",
        "$4y$ y $4x$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! $5x$ y $-2x$ tienen la misma parte literal $x^1$, por eso son semejantes.",
      "retryFeedback": "Casi. Recuerda: deben tener la misma letra y el mismo exponente. $3x^2$ y $3x$ tienen exponentes distintos; $4y$ y $4x$ tienen letras distintas."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Simplifica: $2a + 3b + 4a - b$",
        "options": [
          "$6a + 2b$",
          "$9ab$",
          "$6a + 4b$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Agrupaste $2a+4a=6a$ y $3b-b=2b$.",
        "retryFeedback": "Revisa: agrupa los términos con $a$ y los términos con $b$ por separado. $2a+4a=6a$, $3b-b=2b$."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Estás dominando los términos semejantes.",
      "¡Genial! Ya no se te escapan las manzanas y peras.",
      "¡Perfecto! Sigue así, cada vez más claro."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundirse. Recuerda: solo se suman términos con la misma letra y exponente.",
      "Tranquilo, revisa la parte literal antes de sumar. ¡Tú puedes!"
    ]
  },
  "tema-mat-alg-valor-num": {
    "topicId": "tema-mat-alg-valor-num",
    "realWorldHook": "En Bolivia, cuando calculas el costo de una carrera de taxi (Bs. 5 de base más Bs. 2 por kilómetro) o el área de un terreno cuadrado, estás usando polinomios. Por ejemplo, si el lado de un cuadrado mide $x$ metros, su área es $x^2$; si además quieres sumar un bono fijo, tienes $x^2 + b$. Evaluar un polinomio es simplemente reemplazar la letra por el número y hacer las operaciones en orden.",
    "comic": {
      "mateoAsk": "Profe, en $3x^2 + 5$ con $x=2$, ¿por qué no puedo multiplicar primero $3 \\times 2 = 6$ y luego elevar al cuadrado? ¿No da lo mismo?",
      "profeExplain": "Imagina que $x^2$ es como una máquina que primero eleva al cuadrado lo que entra por la ranura $x$. Si metes el 2, la máquina lo eleva: $2^2=4$. Luego el 3 multiplica ese resultado. Si multiplicas antes, estarías metiendo el 6 a la máquina, ¡y eso cambia todo!",
      "mateoAha": "¡Ah! La potencia solo afecta a la $x$, no al coeficiente. Primero elevo, después multiplico."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Identificar el polinomio y el valor de $x$",
        "title": "Polinomio $P(x) = ax^2 + bx + c$ y valor $x = k$",
        "detail": "Un polinomio es una expresión con letras y números. Para evaluarlo, **reemplazas cada letra $x$ por el número $k$ entre paréntesis**. Por ejemplo, si $P(x) = 3x^2 + 5$ y $x = 2$, escribes $P(2) = 3(2)^2 + 5$. Los paréntesis evitan confusiones con signos negativos."
      },
      {
        "badge": "2️⃣ Paso clave: Respetar la jerarquía de operaciones",
        "title": "Primero potencias, luego multiplicaciones, al final sumas y restas",
        "detail": "La regla de oro es: **primero resuelves las potencias**, después las multiplicaciones y divisiones, y al final las sumas y restas. En $3(2)^2 + 5$, la potencia $2^2$ se hace antes que el $3 \\times 2$. Así: $2^2 = 4$, luego $3 \\times 4 = 12$, y finalmente $12 + 5 = 17$."
      },
      {
        "badge": "3️⃣ Paso clave: La potencia afecta solo a la $x$",
        "title": "En $ax^2$, el exponente 2 se aplica únicamente a la $x$",
        "detail": "El coeficiente $a$ no se eleva al cuadrado. Por eso $3x^2$ significa $3 \\cdot (x^2)$, no $(3x)^2$. Si $x=2$, $3x^2 = 3 \\cdot (2^2) = 3 \\cdot 4 = 12$. **Nunca hagas $(3 \\cdot 2)^2 = 36$**, porque eso sería $(3x)^2$, que es otra expresión."
      },
      {
        "badge": "4️⃣ Paso clave: Sustituir con paréntesis si $x$ es negativo",
        "title": "Si $x = -2$, escribe $(-2)$ entre paréntesis",
        "detail": "Cuando el valor de $x$ es negativo, debes ponerlo entre paréntesis para que el exponente afecte a todo el número negativo. Por ejemplo, en $x^2$ con $x=-2$: $(-2)^2 = (-2)\\cdot(-2) = 4$. Si escribieras $-2^2$ sin paréntesis, el resultado sería $-4$, porque el exponente solo afecta al 2. **Siempre usa paréntesis**."
      },
      {
        "badge": "5️⃣ Paso clave: Verificar el resultado final",
        "title": "Revisa cada operación y comprueba con otro método si es posible",
        "detail": "Después de obtener el valor numérico, repasa los pasos: ¿respetaste el orden? ¿Aplicaste bien los signos? Por ejemplo, en $P(x)=2x^2 - 3x + 1$ con $x=3$: $2(3)^2 - 3(3) + 1 = 2(9) - 9 + 1 = 18 - 9 + 1 = 10$. Puedes comprobar sustituyendo en una calculadora o haciendo las operaciones mentalmente de nuevo."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Evaluar un polinomio cuadrático simple",
        "problemLatex": "Calcula el valor numérico de $P(x) = 4x^2 + 2x - 1$ cuando $x = 3$.",
        "stepsLatex": [
          "Sustituimos $x = 3$ en el polinomio: $P(3) = 4(3)^2 + 2(3) - 1$.",
          "Resolvemos primero la potencia: $(3)^2 = 9$. Entonces $P(3) = 4(9) + 2(3) - 1$.",
          "Realizamos las multiplicaciones: $4 \\times 9 = 36$ y $2 \\times 3 = 6$. Así $P(3) = 36 + 6 - 1$.",
          "Sumamos y restamos de izquierda a derecha: $36 + 6 = 42$, y $42 - 1 = 41$."
        ],
        "finalAnswerLatex": "$P(3) = 41$"
      },
      {
        "level": "EXAMEN",
        "title": "Polinomio con exponente cúbico y valor negativo",
        "problemLatex": "Sea $Q(x) = -2x^3 + 5x^2 - x + 7$. Calcula $Q(-2)$.",
        "stepsLatex": [
          "Sustituimos $x = -2$ usando paréntesis: $Q(-2) = -2(-2)^3 + 5(-2)^2 - (-2) + 7$.",
          "Resolvemos las potencias: $(-2)^3 = (-2)\\cdot(-2)\\cdot(-2) = -8$ y $(-2)^2 = (-2)\\cdot(-2) = 4$.",
          "Sustituimos: $Q(-2) = -2(-8) + 5(4) - (-2) + 7$.",
          "Multiplicamos: $-2 \\times (-8) = 16$; $5 \\times 4 = 20$; y $-(-2) = +2$. Entonces $Q(-2) = 16 + 20 + 2 + 7$.",
          "Sumamos: $16 + 20 = 36$; $36 + 2 = 38$; $38 + 7 = 45$."
        ],
        "finalAnswerLatex": "$Q(-2) = 45$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Multiplicar antes de elevar",
      "wrongLatex": "En $3x^2 + 5$ con $x=2$: $3 \\times 2 = 6$, luego $6^2 = 36$, y $36 + 5 = 41$. ¡Incorrecto!",
      "rightTitle": "Forma correcta: Primero la potencia",
      "rightLatex": "En $3x^2 + 5$ con $x=2$: $2^2 = 4$, luego $3 \\times 4 = 12$, y $12 + 5 = 17$. ¡Correcto!",
      "whyItHappens": "Ocurre porque vemos el 3 junto a la $x$ y pensamos que se multiplican antes de aplicar el exponente. Para blindarte, recuerda que el exponente 2 solo afecta a la $x$: $3x^2 = 3 \\cdot (x^2)$. Siempre escribe los paréntesis alrededor de la $x$ antes de elevar."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el primer paso al evaluar $P(x) = 2x^2 + 3$ en $x = 4$?",
      "options": [
        "Multiplicar $2 \\times 4 = 8$",
        "Elevar $4^2 = 16$",
        "Sumar $2 + 3 = 5$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Primero se resuelve la potencia $4^2 = 16$, luego se multiplica por 2 y finalmente se suma 3.",
      "retryFeedback": "Casi. Recuerda la jerarquía: primero potencias, luego multiplicaciones. La potencia es $4^2$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si $x = -3$, ¿cuánto vale $x^2$?",
        "options": [
          "$-9$",
          "$9$",
          "$-6$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $(-3)^2 = (-3)\\cdot(-3) = 9$. El paréntesis es clave.",
        "retryFeedback": "Revisa: el exponente 2 afecta a todo el número negativo. $(-3)^2 = 9$, no $-9$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas el orden de las operaciones en polinomios.",
      "¡Excelente! La máquina polinómica funciona perfectamente contigo.",
      "¡Felicidades! Ahora puedes evaluar cualquier polinomio sin errores."
    ],
    "funErrorMessages": [
      "Tranquilo, es común confundirse al principio. Recuerda: primero la potencia, luego la multiplicación.",
      "No te preocupes, revisa el paso a paso. La potencia solo afecta a la $x$, no al coeficiente."
    ]
  },
  "tema-mat-exponentes": {
    "topicId": "tema-mat-exponentes",
    "realWorldHook": "Cuando calculas cuántos cuadernos hay en 5 cajas con 5 paquetes de 5 cuadernos cada una, estás usando potencias: $5^3$. Y si luego juntas 2 cajas más, multiplicas por $5^2$ y sumas exponentes: $5^3 \\cdot 5^2 = 5^5$. En Bolivia, desde el mercado hasta la sala de computación, las leyes de exponentes simplifican cuentas grandes.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en $x^3 \\cdot x^4$ no multiplico los exponentes y pongo $x^{12}$? Si multiplico $3 \\times 4$ me da 12, ¿no?",
      "profeExplain": "Imagina que $x^3$ es una torre de 3 bloques y $x^4$ es otra torre de 4 bloques. Al multiplicarlas, solo apilas los bloques uno tras otro: tienes 3 + 4 = 7 bloques, no 12. Multiplicar exponentes sería como construir una torre de torres, que es otra operación: $(x^3)^4$.",
      "mateoAha": "¡Ah! Entonces $x^3 \\cdot x^4$ es sumar los contadores de factores, y $(x^3)^4$ es multiplicar porque repito la torre 4 veces."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Producto de potencias con igual base",
        "title": "$a^m \\cdot a^n = a^{m+n}$",
        "detail": "Cuando multiplicas dos potencias con la **misma base**, solo **sumas los exponentes**. ¿Por qué? Porque $a^m$ son $m$ factores $a$ multiplicándose, y $a^n$ son $n$ factores $a$. Al multiplicarlos, juntas todos los factores: $m+n$ factores de $a$. Ejemplo: $x^3 \\cdot x^4 = (x\\cdot x\\cdot x)(x\\cdot x\\cdot x\\cdot x) = x^{3+4} = x^7$."
      },
      {
        "badge": "2️⃣ Cociente de potencias con igual base",
        "title": "$\\frac{a^m}{a^n} = a^{m-n}$ (con $a \\neq 0$)",
        "detail": "Al dividir potencias de la misma base, **restas los exponentes**: el exponente del numerador menos el del denominador. Esto funciona porque cancelas factores comunes. Ejemplo: $\\frac{x^5}{x^2} = \\frac{x\\cdot x\\cdot x\\cdot x\\cdot x}{x\\cdot x} = x^{5-2} = x^3$. Si el exponente de abajo es mayor, el resultado puede tener exponente negativo: $\\frac{x^2}{x^5} = x^{2-5} = x^{-3} = \\frac{1}{x^3}$."
      },
      {
        "badge": "3️⃣ Potencia de una potencia",
        "title": "$(a^m)^n = a^{m\\cdot n}$",
        "detail": "Cuando elevas una potencia a otra potencia, **multiplicas los exponentes**. La razón es que $(a^m)^n$ significa multiplicar $a^m$ por sí mismo $n$ veces. Ejemplo: $(x^3)^2 = x^3 \\cdot x^3 = x^{3+3} = x^6$, que es $x^{3\\cdot 2}$. Otro: $(x^2)^4 = x^2\\cdot x^2\\cdot x^2\\cdot x^2 = x^{2+2+2+2} = x^8 = x^{2\\cdot 4}$."
      },
      {
        "badge": "4️⃣ Potencia de un producto y de un cociente",
        "title": "$(ab)^n = a^n b^n$ y $\\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n}$",
        "detail": "El exponente afecta a **cada factor** dentro del paréntesis. Ejemplo: $(2x)^3 = 2^3 \\cdot x^3 = 8x^3$. Y $\\left(\\frac{x}{2}\\right)^3 = \\frac{x^3}{2^3} = \\frac{x^3}{8}$. Esto se debe a que la potencia es una multiplicación repetida y se distribuye sobre productos y cocientes."
      },
      {
        "badge": "5️⃣ Exponente cero y exponente uno",
        "title": "$a^0 = 1$ (con $a \\neq 0$) y $a^1 = a$",
        "detail": "Cualquier número (o letra) elevado a cero es **1**, excepto $0^0$ que no está definido. ¿Por qué? Porque $\\frac{a^m}{a^m} = a^{m-m} = a^0$, y también $\\frac{a^m}{a^m} = 1$. Ejemplo: $5^0 = 1$, $x^0 = 1$. Y $a^1 = a$ porque es un solo factor."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Simplificar producto y potencia de potencia",
        "problemLatex": "Simplifica: $x^3 \\cdot x^4$ y luego $(x^3)^2$.",
        "stepsLatex": [
          "Para $x^3 \\cdot x^4$: como la base es la misma ($x$), sumamos los exponentes: $3+4=7$. Entonces $x^3 \\cdot x^4 = x^7$.",
          "Para $(x^3)^2$: es potencia de potencia, multiplicamos exponentes: $3\\cdot 2=6$. Entonces $(x^3)^2 = x^6$."
        ],
        "finalAnswerLatex": "$x^3 \\cdot x^4 = x^7$ y $(x^3)^2 = x^6$."
      },
      {
        "level": "EXAMEN",
        "title": "Simplificar expresión combinada con cociente y exponente cero",
        "problemLatex": "Simplifica: $\\frac{(x^2)^3 \\cdot x^4}{x^5}$ y evalúa cuando $x=2$.",
        "stepsLatex": [
          "Primero resolvemos la potencia de potencia: $(x^2)^3 = x^{2\\cdot 3} = x^6$.",
          "Multiplicamos por $x^4$: $x^6 \\cdot x^4 = x^{6+4} = x^{10}$.",
          "Dividimos entre $x^5$: $\\frac{x^{10}}{x^5} = x^{10-5} = x^5$.",
          "Evaluamos con $x=2$: $2^5 = 32$."
        ],
        "finalAnswerLatex": "La expresión simplificada es $x^5$, y para $x=2$ vale $32$."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: multiplicar exponentes en un producto",
      "wrongLatex": "$x^3 \\cdot x^4 = x^{3\\cdot 4} = x^{12}$ (incorrecto)",
      "rightTitle": "Forma correcta: sumar exponentes en un producto",
      "rightLatex": "$x^3 \\cdot x^4 = x^{3+4} = x^7$",
      "whyItHappens": "Confundimos la regla del producto con la de potencia de potencia. Ocurre porque ambas involucran exponentes y parece natural multiplicar. Para blindarte, pregúntate: ¿estoy multiplicando potencias (sumo) o elevando una potencia a otra (multiplico)?"
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el resultado de $x^2 \\cdot x^5$?",
      "options": [
        "$x^{10}$",
        "$x^7$",
        "$x^{3}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! En un producto de potencias con igual base, se suman los exponentes: $2+5=7$.",
      "retryFeedback": "Casi. Recuerda: al multiplicar potencias de la misma base, sumamos los exponentes, no los multiplicamos. $2+5=7$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el resultado de $(x^4)^3$?",
        "options": [
          "$x^7$",
          "$x^{12}$",
          "$x^{64}$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! En potencia de potencia, multiplicamos los exponentes: $4\\cdot 3=12$.",
        "retryFeedback": "Revisa: $(x^4)^3$ significa multiplicar $x^4$ por sí mismo 3 veces, lo que da $x^{4+4+4}=x^{12}$. Multiplicar exponentes es correcto aquí."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Dominas las leyes de exponentes.",
      "¡Genial! Sigue así, cada vez más claro.",
      "¡Perfecto! Las potencias ya no tienen secretos para ti."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundir las reglas. Repasa el paso a paso y vuelve a intentarlo.",
      "¡Ánimo! Cada error es una oportunidad para aprender. Revisa la diferencia entre sumar y multiplicar exponentes."
    ]
  },
  "tema-mat-alg-mult-div": {
    "topicId": "tema-mat-alg-mult-div",
    "realWorldHook": "Cuando compras salteñas a Bs. 3 cada una y quieres saber cuánto gastarás según la cantidad, usas la propiedad distributiva: $3x$ donde $x$ es el número de salteñas. En una flota, si viajas $x$ horas a $60$ km/h, la distancia es $60x$; si luego aumentas la velocidad, multiplicas y divides expresiones algebraicas para calcular tiempos y distancias.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en $3x(2x+5)$ el resultado tiene $x^2$ y no solo $x$? ¡Yo pensé que $x$ por $x$ era $x$!",
      "profeExplain": "Imagina que cada término tiene dos pisos: en la planta baja están los números (coeficientes) y en el segundo piso los exponentes de las letras. Cuando multiplicas, los números de la planta baja se multiplican, y los exponentes del segundo piso se suman porque estás juntando grupos de $x$. Nunca mezcles los pisos.",
      "mateoAha": "¡Ah! Entonces $x$ es como una caja con $1$ exponente, y al multiplicar dos cajas sumo sus exponentes: $1+1=2$. ¡Ya entendí!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Multiplicación de monomios",
        "title": "Multiplica coeficientes y suma exponentes de letras iguales",
        "detail": "Para multiplicar monomios como $3x^2$ y $4x^3$, primero multiplicas los números: $3 \\cdot 4 = 12$. Luego, para la letra $x$, sumas los exponentes: $2+3=5$. El resultado es $12x^5$. **Si una letra no tiene exponente escrito, su exponente es 1** (ej: $x = x^1$)."
      },
      {
        "badge": "2️⃣ Multiplicación de monomio por polinomio",
        "title": "Aplica la propiedad distributiva: multiplica el monomio por cada término del polinomio",
        "detail": "Para $3x(2x+5)$, multiplicas $3x$ por cada término dentro del paréntesis: primero $3x \\cdot 2x$ y luego $3x \\cdot 5$. En cada multiplicación, multiplicas coeficientes y sumas exponentes de letras iguales. **No olvides el signo** si el término es negativo."
      },
      {
        "badge": "3️⃣ División de monomios",
        "title": "Divide coeficientes y resta exponentes de letras iguales",
        "detail": "Para dividir monomios como $\\frac{12x^5}{3x^2}$, divides los números: $12 \\div 3 = 4$. Luego, para la letra $x$, restas los exponentes: $5-2=3$. El resultado es $4x^3$. **El exponente del numerador menos el del denominador**; si el resultado es cero, la letra desaparece ($x^0=1$)."
      },
      {
        "badge": "4️⃣ División de polinomio entre monomio",
        "title": "Divide cada término del polinomio entre el monomio",
        "detail": "Para $\\frac{6x^3 + 9x^2}{3x}$, divides cada término del numerador entre $3x$: $\\frac{6x^3}{3x} + \\frac{9x^2}{3x}$. En cada división, divides coeficientes y restas exponentes. **Cada término se divide por separado**; no se puede dividir solo el primero."
      },
      {
        "badge": "5️⃣ Verificación y signos",
        "title": "Revisa signos y simplifica",
        "detail": "Al multiplicar o dividir, aplica la regla de signos: positivo por positivo es positivo, negativo por negativo es positivo, positivo por negativo es negativo. **Siempre verifica** que hayas sumado o restado exponentes correctamente y que no queden términos semejantes sin combinar."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Multiplicación de monomio por binomio",
        "problemLatex": "Resuelve: $3x(2x + 5)$",
        "stepsLatex": [
          "Paso 1: Aplicamos la propiedad distributiva: multiplicamos $3x$ por cada término dentro del paréntesis: $3x \\cdot 2x + 3x \\cdot 5$.",
          "Paso 2: Multiplicamos $3x \\cdot 2x$: coeficientes $3 \\cdot 2 = 6$; exponentes de $x$: $1+1=2$. Resultado: $6x^2$.",
          "Paso 3: Multiplicamos $3x \\cdot 5$: coeficientes $3 \\cdot 5 = 15$; la $x$ queda con exponente $1$. Resultado: $15x$.",
          "Paso 4: Sumamos los resultados: $6x^2 + 15x$."
        ],
        "finalAnswerLatex": "$6x^2 + 15x$"
      },
      {
        "level": "EXAMEN",
        "title": "División de polinomio entre monomio con signos",
        "problemLatex": "Resuelve: $\\frac{12x^5 - 8x^3}{4x^2}$",
        "stepsLatex": [
          "Paso 1: Dividimos cada término del numerador entre $4x^2$: $\\frac{12x^5}{4x^2} - \\frac{8x^3}{4x^2}$.",
          "Paso 2: Para $\\frac{12x^5}{4x^2}$: coeficientes $12 \\div 4 = 3$; exponentes $5-2=3$. Resultado: $3x^3$.",
          "Paso 3: Para $\\frac{8x^3}{4x^2}$: coeficientes $8 \\div 4 = 2$; exponentes $3-2=1$. Resultado: $2x$.",
          "Paso 4: Unimos los resultados con el signo correspondiente: $3x^3 - 2x$."
        ],
        "finalAnswerLatex": "$3x^3 - 2x$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Olvidar sumar exponentes",
      "wrongLatex": "$3x(2x+5) = 6x + 15x$",
      "rightTitle": "Forma correcta",
      "rightLatex": "$3x(2x+5) = 6x^2 + 15x$",
      "whyItHappens": "Ocurre porque pensamos que $x \\cdot x = x$, pero en realidad $x \\cdot x = x^2$ (exponentes se suman). Para blindarte, recuerda: **cada letra sin exponente tiene exponente 1**, y al multiplicar letras iguales, suma sus exponentes."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el resultado correcto de multiplicar $2x^3 \\cdot 5x^2$?",
      "options": [
        "$10x^5$",
        "$10x^6$",
        "$7x^5$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Multiplicaste coeficientes ($2 \\cdot 5 = 10$) y sumaste exponentes ($3+2=5$).",
      "retryFeedback": "Casi. Recuerda: los coeficientes se multiplican ($2 \\cdot 5 = 10$) y los exponentes de $x$ se suman ($3+2=5$)."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el resultado de dividir $\\frac{15x^4}{3x^2}$?",
        "options": [
          "$5x^2$",
          "$5x^6$",
          "$12x^2$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Dividiste coeficientes ($15 \\div 3 = 5$) y restaste exponentes ($4-2=2$).",
        "retryFeedback": "Revisa: divide los números ($15 \\div 3 = 5$) y resta los exponentes ($4-2=2$)."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas la propiedad distributiva.",
      "¡Genial! Los exponentes ya no son un misterio.",
      "¡Perfecto! Sigue así, cada vez más cerca de ser experto en álgebra."
    ],
    "funErrorMessages": [
      "No te preocupes, es común olvidar sumar exponentes. ¡Inténtalo de nuevo!",
      "Casi lo tienes. Recuerda: letras iguales se multiplican sumando exponentes."
    ]
  }
};
