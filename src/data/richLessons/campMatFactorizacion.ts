import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas "Cero Saltos" generadas con DeepSeek y auditadas para camp-mat-factorizacion.
 * Archivo modular autogenerado por scripts/generate-rich-math-lessons.mjs
 */
export const CAMP_MAT_FACTORIZACION_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-mat-fac-comun": {
    "topicId": "tema-mat-fac-comun",
    "realWorldHook": "Cuando compras 6 cuadernos a Bs. 2 cada uno y 9 bolígrafos a Bs. 1 cada uno, el costo total es $6(2) + 9(1) = 12 + 9 = 21$ bolivianos. Si quieres repartir el gasto en partes iguales entre 3 amigos, puedes escribir el total como $3(2\\cdot 2 + 3\\cdot 1) = 3(4+3)=3(7)=21$. Así, el factor común 3 aparece en la vida diaria.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en $6x^2 + 9x$ no puedo sacar solo el 3? ¿No basta con eso?",
      "profeExplain": "Imagina que todos tus amigos llevan la misma mochila (la $x$) y además cada uno lleva 3 cuadernos. Si solo sacas los cuadernos, las mochilas siguen mezcladas. Para ordenar todo, debes sacar la mochila común y los cuadernos comunes: el factor común completo es $3x$.",
      "mateoAha": "¡Ah! Entonces debo sacar el número y la letra que se repiten con el menor exponente. ¡El factor común es $3x$!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: identificar el MCD de los coeficientes",
        "title": "El MCD de los números",
        "detail": "Para $6x^2 + 9x$, los coeficientes son 6 y 9. El **Máximo Común Divisor (MCD)** de 6 y 9 es 3, porque 3 divide a ambos y es el mayor posible. Este 3 será parte del factor común."
      },
      {
        "badge": "2️⃣ Paso clave: identificar la letra común con menor exponente",
        "title": "La variable común con menor exponente",
        "detail": "Los términos tienen $x^2$ y $x$. La letra $x$ aparece en ambos, pero con exponentes 2 y 1. El **menor exponente** es 1, así que el factor común de las letras es $x^1 = x$. Si un término no tiene la letra, no se puede sacar como factor común."
      },
      {
        "badge": "3️⃣ Paso clave: construir el factor común completo",
        "title": "Factor común = MCD × variable común",
        "detail": "Multiplicamos el MCD (3) por la variable común ($x$): el factor común es $3x$. Este es el que colocaremos **fuera del paréntesis**."
      },
      {
        "badge": "4️⃣ Paso clave: dividir cada término entre el factor común",
        "title": "Dividir para obtener los términos del paréntesis",
        "detail": "Para el primer término: $\\frac{6x^2}{3x} = 2x$. Para el segundo: $\\frac{9x}{3x} = 3$. Estos resultados van **dentro del paréntesis**, sumados: $(2x + 3)$."
      },
      {
        "badge": "5️⃣ Paso clave: escribir la factorización y verificar",
        "title": "Expresión factorizada",
        "detail": "La factorización es $3x(2x + 3)$. Para verificar, multiplicamos: $3x \\cdot 2x = 6x^2$ y $3x \\cdot 3 = 9x$. Sumando: $6x^2 + 9x$, que es la expresión original. ¡Correcto!"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Factor común monomio simple",
        "problemLatex": "Factoriza $8a^3 + 12a^2$.",
        "stepsLatex": [
          "Paso 1: Hallar el MCD de los coeficientes 8 y 12. Los divisores de 8: 1,2,4,8; de 12: 1,2,3,4,6,12. El mayor común es 4.",
          "Paso 2: La variable común es $a$, con exponentes 3 y 2. El menor exponente es 2, así que el factor común de letras es $a^2$.",
          "Paso 3: El factor común completo es $4a^2$.",
          "Paso 4: Dividir cada término entre $4a^2$: $\\frac{8a^3}{4a^2} = 2a$ y $\\frac{12a^2}{4a^2} = 3$.",
          "Paso 5: Escribir la factorización: $4a^2(2a + 3)$."
        ],
        "finalAnswerLatex": "$4a^2(2a + 3)$"
      },
      {
        "level": "EXAMEN",
        "title": "Factor común con tres términos y coeficientes grandes",
        "problemLatex": "Factoriza completamente $18x^4y^2 - 24x^3y^3 + 30x^2y^4$.",
        "stepsLatex": [
          "Paso 1: MCD de 18, 24 y 30. Descomponemos: $18=2\\cdot3^2$, $24=2^3\\cdot3$, $30=2\\cdot3\\cdot5$. El MCD es $2\\cdot3=6$.",
          "Paso 2: Variable $x$: exponentes 4, 3, 2. El menor es 2, así que $x^2$ es factor común.",
          "Paso 3: Variable $y$: exponentes 2, 3, 4. El menor es 2, así que $y^2$ es factor común.",
          "Paso 4: Factor común completo: $6x^2y^2$.",
          "Paso 5: Dividir cada término entre $6x^2y^2$: $\\frac{18x^4y^2}{6x^2y^2}=3x^2$; $\\frac{-24x^3y^3}{6x^2y^2}=-4xy$; $\\frac{30x^2y^4}{6x^2y^2}=5y^2$.",
          "Paso 6: Escribir la factorización: $6x^2y^2(3x^2 - 4xy + 5y^2)$."
        ],
        "finalAnswerLatex": "$6x^2y^2(3x^2 - 4xy + 5y^2)$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: sacar un factor incompleto",
      "wrongLatex": "$6x^2 + 9x = 3(2x^2 + 3x)$",
      "rightTitle": "Forma correcta: sacar el factor común completo",
      "rightLatex": "$6x^2 + 9x = 3x(2x + 3)$",
      "whyItHappens": "A veces solo nos fijamos en el número y olvidamos la letra común. Para blindarte, revisa siempre: ¿hay un número que divide a todos? ¿hay una letra que aparece en todos con su menor exponente? Si ambas respuestas son sí, el factor común debe incluirlas."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el factor común de $10m^3 + 15m^2$?",
      "options": [
        "$5m^2$",
        "$5m^3$",
        "$10m^2$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! El MCD de 10 y 15 es 5, y la letra común con menor exponente es $m^2$. Factor común: $5m^2$.",
      "retryFeedback": "Casi. Recuerda: el MCD de 10 y 15 es 5, y la letra común debe llevar el menor exponente, que es 2. Inténtalo de nuevo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Factoriza $7x^2y + 14xy^2$.",
        "options": [
          "$7xy(x + 2y)$",
          "$7xy(x + 2y^2)$",
          "$7x^2y(1 + 2y)$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! El factor común es $7xy$; al dividir queda $x + 2y$.",
        "retryFeedback": "Revisa: el MCD de 7 y 14 es 7; la letra común es $xy$ con menor exponente. Divide cada término entre $7xy$."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas el factor común monomio.",
      "¡Gran trabajo! Ahora puedes simplificar expresiones como un experto.",
      "¡Sigue así! El factor común es la base de toda factorización."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa el MCD y la letra común con menor exponente.",
      "Casi lo tienes. Recuerda dividir cada término entre el factor común completo."
    ]
  },
  "tema-mat-prod-notables": {
    "topicId": "tema-mat-prod-notables",
    "realWorldHook": "Cuando en Bolivia compras un terreno cuadrado de lado $(x + 3)$ metros, su área total no es solo $x^2 + 9$, sino que incluye dos franjas rectangulares de $3x$ cada una. Lo mismo pasa al calcular el espacio para una pizza cuadrada que crece en ambos lados o al diseñar una cancha con márgenes adicionales.",
    "comic": {
      "mateoAsk": "Profe, si tengo $(x + 3)^2$, ¿no es simplemente $x^2 + 9$? ¿Por qué aparece ese $6x$?",
      "profeExplain": "Imagina un cuadrado dividido en 4 piezas: un cuadrado grande, dos rectángulos medianos y un cuadrado pequeño. Esos dos rectángulos son el término central $2ab$; si los olvidas, tu área queda incompleta.",
      "mateoAha": "¡Ah! Entonces el $6x$ son las dos franjas que faltaban. ¡No puedo saltármelas!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ La regla de oro",
        "title": "Fórmula del binomio al cuadrado: $(a + b)^2 = a^2 + 2ab + b^2$",
        "detail": "Elevar un binomio al cuadrado **siempre** da tres términos: el cuadrado del primero, el **doble producto** del primero por el segundo, y el cuadrado del segundo. Esta fórmula es la base para no olvidar el término central."
      },
      {
        "badge": "2️⃣ ¿Por qué aparece el doble producto?",
        "title": "Demostración geométrica: $(a+b)^2 = a^2 + ab + ab + b^2$",
        "detail": "Un cuadrado de lado $(a+b)$ se divide en 4 piezas: un cuadrado de área $a^2$, dos rectángulos de área $ab$ cada uno, y un cuadrado de área $b^2$. Sumando: $a^2 + ab + ab + b^2 = a^2 + 2ab + b^2$. **Los dos rectángulos iguales** son el término central."
      },
      {
        "badge": "3️⃣ Aplica la fórmula paso a paso",
        "title": "Ejemplo: $(x + 3)^2$",
        "detail": "Identifica $a = x$ y $b = 3$. Luego: $a^2 = x^2$; $2ab = 2 \\cdot x \\cdot 3 = 6x$; $b^2 = 3^2 = 9$. Sumando: $x^2 + 6x + 9$. **Nunca olvides el $6x$**."
      },
      {
        "badge": "4️⃣ Cuidado con los signos",
        "title": "Si es $(a - b)^2$, el término central es negativo: $a^2 - 2ab + b^2$",
        "detail": "Porque $b$ se resta, el doble producto lleva signo menos. Ejemplo: $(x - 4)^2 = x^2 - 2 \\cdot x \\cdot 4 + 4^2 = x^2 - 8x + 16$. **El signo del término central sigue al signo entre los términos**."
      },
      {
        "badge": "5️⃣ Verificación con números",
        "title": "Comprueba con valores numéricos",
        "detail": "Si $x = 2$, entonces $(2+3)^2 = 5^2 = 25$. Con la fórmula: $2^2 + 6(2) + 9 = 4 + 12 + 9 = 25$. **¡Coincide!** Así puedes verificar que no olvidaste el término central."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Binomio al cuadrado simple",
        "problemLatex": "Expande $(x + 5)^2$.",
        "stepsLatex": [
          "Identificamos $a = x$ y $b = 5$.",
          "Cuadrado del primero: $a^2 = x^2$.",
          "Doble producto: $2ab = 2 \\cdot x \\cdot 5 = 10x$.",
          "Cuadrado del segundo: $b^2 = 5^2 = 25$.",
          "Sumamos: $x^2 + 10x + 25$."
        ],
        "finalAnswerLatex": "$(x + 5)^2 = x^2 + 10x + 25$"
      },
      {
        "level": "EXAMEN",
        "title": "Binomio con coeficiente y signo negativo",
        "problemLatex": "Expande $(3x - 2)^2$.",
        "stepsLatex": [
          "Identificamos $a = 3x$ y $b = 2$ (con signo menos en el medio).",
          "Cuadrado del primero: $(3x)^2 = 9x^2$.",
          "Doble producto con signo: $-2 \\cdot (3x) \\cdot 2 = -12x$.",
          "Cuadrado del segundo: $2^2 = 4$.",
          "Sumamos: $9x^2 - 12x + 4$."
        ],
        "finalAnswerLatex": "$(3x - 2)^2 = 9x^2 - 12x + 4$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: olvidar el término central",
      "wrongLatex": "$(x + 3)^2 = x^2 + 9$",
      "rightTitle": "Forma correcta: incluir el doble producto",
      "rightLatex": "$(x + 3)^2 = x^2 + 2(x)(3) + 3^2 = x^2 + 6x + 9$",
      "whyItHappens": "Olvidamos que al elevar al cuadrado, cada término se multiplica por el otro **dos veces** (una en cada dirección). Para blindarte, dibuja siempre el cuadrado dividido en 4 piezas o repite en voz alta: 'primero al cuadrado, doble producto, segundo al cuadrado'."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el término central en $(x + 7)^2$?",
      "options": [
        "$7x$",
        "$14x$",
        "$49x$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! El término central es $2 \\cdot x \\cdot 7 = 14x$. ¡No olvidaste el doble!",
      "retryFeedback": "Casi. Recuerda que el término central es el **doble producto**: $2 \\cdot x \\cdot 7$. ¿Cuánto es?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el resultado de $(2x + 3)^2$?",
        "options": [
          "$4x^2 + 9$",
          "$4x^2 + 12x + 9$",
          "$4x^2 + 6x + 9$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $(2x)^2 = 4x^2$, el doble producto es $2 \\cdot 2x \\cdot 3 = 12x$, y $3^2 = 9$. ¡Perfecto!",
        "retryFeedback": "Revisa el término central: debe ser $2 \\cdot (2x) \\cdot 3 = 12x$. ¿Cuál opción lo tiene?"
      }
    ],
    "funSuccessMessages": [
      "¡Eres un maestro del binomio al cuadrado!",
      "¡Exacto! El término central ya no se te escapa.",
      "¡Brillante! Sigue así, sin saltarte pasos."
    ],
    "funErrorMessages": [
      "Tranquilo, es común olvidar el término central. ¡Vamos de nuevo!",
      "Casi lo tienes. Recuerda: el doble producto siempre está presente."
    ]
  },
  "tema-mat-dif-cuadrados": {
    "topicId": "tema-mat-dif-cuadrados",
    "realWorldHook": "En Bolivia, cuando compras un terreno cuadrado y luego le recortas una parte cuadrada para hacer un patio, el área restante se calcula con una diferencia de cuadrados. También aparece al simplificar gastos: si tienes Bs. $x^2$ y gastas Bs. $25$, lo que queda se factoriza como $(x+5)(x-5)$ para ver rápidamente dos cantidades que multiplicadas dan ese resto.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué $x^2 - 25$ se factoriza como $(x+5)(x-5)$ y no como $(x-5)(x-5)$? ¡Si los dos son cuadrados, no entiendo por qué uno lleva más y otro menos!",
      "profeExplain": "Imagina un cierre relámpago Mashal: al abrirlo, las dos mitades son espejos, una con $+$ y otra con $-$. Si ambas llevaran el mismo signo, al multiplicar no se cancelaría el término del medio; en cambio, con $+$ y $-$ los términos $+5x$ y $-5x$ se anulan y queda solo $x^2 - 25$.",
      "mateoAha": "¡Ah! ¡Es como abrir un cierre relámpago en dos mitades espejo: una suma y una resta que se cancelan en el centro!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Reconoce la forma",
        "title": "Diferencia de cuadrados: $a^2 - b^2$",
        "detail": "Debes ver **dos términos que sean cuadrados perfectos** separados por un signo **menos**. Por ejemplo, $x^2 - 25$: $x^2$ es el cuadrado de $x$, y $25$ es el cuadrado de $5$. Si hay un signo $+$ en medio, como $x^2 + 25$, **no** se aplica esta regla en los números reales."
      },
      {
        "badge": "2️⃣ Saca las raíces",
        "title": "Identifica $a$ y $b$: $a = \\sqrt{a^2}$, $b = \\sqrt{b^2}$",
        "detail": "Toma la raíz cuadrada de cada cuadrado perfecto. En $x^2 - 25$, la raíz de $x^2$ es $x$ (o sea $a = x$) y la raíz de $25$ es $5$ (o sea $b = 5$). **Siempre usa la raíz positiva** para escribir la factorización."
      },
      {
        "badge": "3️⃣ Escribe suma por diferencia",
        "title": "Fórmula: $a^2 - b^2 = (a + b)(a - b)$",
        "detail": "Coloca las raíces en dos paréntesis: uno con **suma** $(a + b)$ y otro con **resta** $(a - b)$. El orden de los paréntesis no importa porque la multiplicación es conmutativa. Así, $x^2 - 25 = (x + 5)(x - 5)$."
      },
      {
        "badge": "4️⃣ Verifica multiplicando",
        "title": "Comprobación: $(a + b)(a - b) = a^2 - b^2$",
        "detail": "Multiplica usando la propiedad distributiva: $(a + b)(a - b) = a(a - b) + b(a - b) = a^2 - ab + ab - b^2$. Los términos $-ab$ y $+ab$ **se cancelan**, y queda $a^2 - b^2$. Por eso la regla funciona."
      },
      {
        "badge": "5️⃣ Cuidado con la trampa",
        "title": "Suma de cuadrados: $a^2 + b^2$ no se factoriza así",
        "detail": "Si ves $x^2 + 25$, **no** es $(x+5)(x-5)$ porque eso daría $x^2 - 25$. En los números reales, una suma de cuadrados no se puede factorizar con esta regla; se queda como está o se usa otra técnica (como suma de cubos, que no aplica aquí)."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Factorizar $x^2 - 25$",
        "problemLatex": "Factoriza completamente: $x^2 - 25$.",
        "stepsLatex": [
          "Paso 1: Reconoce que $x^2$ es el cuadrado de $x$ y $25$ es el cuadrado de $5$. Hay un signo menos entre ellos, así que es diferencia de cuadrados.",
          "Paso 2: Identifica $a = x$ y $b = 5$.",
          "Paso 3: Aplica la fórmula $a^2 - b^2 = (a + b)(a - b)$: $(x + 5)(x - 5)$.",
          "Paso 4: Verifica multiplicando: $(x + 5)(x - 5) = x^2 - 5x + 5x - 25 = x^2 - 25$. ¡Correcto!"
        ],
        "finalAnswerLatex": "$(x + 5)(x - 5)$"
      },
      {
        "level": "EXAMEN",
        "title": "Factorizar $9x^2 - 16y^2$",
        "problemLatex": "Factoriza completamente: $9x^2 - 16y^2$.",
        "stepsLatex": [
          "Paso 1: Verifica que ambos términos son cuadrados perfectos: $9x^2 = (3x)^2$ y $16y^2 = (4y)^2$. Hay signo menos, así que es diferencia de cuadrados.",
          "Paso 2: Identifica $a = 3x$ y $b = 4y$.",
          "Paso 3: Aplica la fórmula: $(3x + 4y)(3x - 4y)$.",
          "Paso 4: Comprueba multiplicando: $(3x + 4y)(3x - 4y) = 9x^2 - 12xy + 12xy - 16y^2 = 9x^2 - 16y^2$. Los términos del medio se cancelan."
        ],
        "finalAnswerLatex": "$(3x + 4y)(3x - 4y)$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: aplicar la regla a una suma",
      "wrongLatex": "$x^2 + 25 = (x + 5)(x - 5)$ ❌ (esto daría $x^2 - 25$, no $x^2 + 25$)",
      "rightTitle": "Forma correcta",
      "rightLatex": "$x^2 + 25$ no se factoriza como diferencia de cuadrados en los reales; se deja así o se usa otra técnica. La regla solo aplica cuando hay **resta**: $x^2 - 25 = (x + 5)(x - 5)$ ✅",
      "whyItHappens": "El cerebro ve dos cuadrados y quiere aplicar la fórmula automáticamente, pero olvida que el signo menos es esencial. Para blindarte, **siempre verifica multiplicando**: si al multiplicar no obtienes el binomio original, la factorización es incorrecta."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la factorización correcta de $x^2 - 49$?",
      "options": [
        "$(x + 7)(x - 7)$",
        "$(x - 7)(x - 7)$",
        "$(x + 7)(x + 7)$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! $x^2 - 49$ es diferencia de cuadrados: raíz de $x^2$ es $x$, raíz de $49$ es $7$, y se escribe suma por diferencia: $(x+7)(x-7)$.",
      "retryFeedback": "Casi. Recuerda que en diferencia de cuadrados siempre va **suma por diferencia**. Si usas dos restas o dos sumas, el término del medio no se cancela. Intenta de nuevo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Se puede factorizar $x^2 + 16$ usando diferencia de cuadrados?",
        "options": [
          "Sí, como $(x+4)(x-4)$",
          "No, porque es una suma de cuadrados",
          "Sí, como $(x+4)(x+4)$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! La diferencia de cuadrados solo aplica cuando hay un signo menos entre los cuadrados. $x^2 + 16$ no se factoriza así en los reales.",
        "retryFeedback": "Piénsalo: la fórmula es $a^2 - b^2 = (a+b)(a-b)$. Si hay un signo $+$, como en $x^2 + 16$, no se puede usar esa regla. La respuesta correcta es que no se factoriza con diferencia de cuadrados."
      }
    ],
    "funSuccessMessages": [
      "¡Relámpago factorizado! ⚡",
      "¡Cierre abierto con éxito! 🔓",
      "¡Diferencia de cuadrados dominada! 🎯"
    ],
    "funErrorMessages": [
      "Tranquilo, revisa el signo: ¿es resta o suma?",
      "Recuerda verificar multiplicando; así nunca fallas."
    ]
  },
  "tema-mat-factorizacion": {
    "topicId": "tema-mat-factorizacion",
    "realWorldHook": "En Bolivia, cuando compras salteñas y empanadas para compartir, el precio total y la cantidad de productos forman un trinomio que puedes factorizar para saber cuántos de cada uno compraste. También al calcular áreas de terrenos o al resolver problemas de viajes en flota, aparece este trinomio.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces los números que suman y multiplican son positivos y otras veces negativos? Me confundo con los signos.",
      "profeExplain": "Mira, es como armar un rompecabezas: el producto $c$ te dice si las piezas son del mismo signo (positivo) o de signos opuestos (negativo), y la suma $b$ te dice cuál es el signo del número mayor. Es como cuando compras salteñas y empanadas: si el total es positivo, ambas cuestan positivo; si es negativo, una es más cara que la otra.",
      "mateoAha": "¡Ah! Entonces el signo de $c$ me dice si los números son del mismo signo o no, y el de $b$ me dice cuál es el mayor. ¡Ya entendí!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Entender la forma",
        "title": "El trinomio $x^2 + bx + c$",
        "detail": "Un trinomio de la forma $x^2 + bx + c$ tiene **tres términos**: el cuadrado de $x$, un término con $x$ y un número constante. Por ejemplo, $x^2 + 5x + 6$. Aquí $b=5$ y $c=6$. **La meta** es escribirlo como el producto de dos binomios: $(x + p)(x + q)$."
      },
      {
        "badge": "2️⃣ Paso clave: La regla de oro",
        "title": "Relación entre $p$, $q$, $b$ y $c$",
        "detail": "Si multiplicamos $(x+p)(x+q)$ obtenemos $x^2 + (p+q)x + pq$. **Comparando** con $x^2 + bx + c$, vemos que $p+q = b$ y $pq = c$. Es decir, **buscamos dos números que sumados den $b$ y multiplicados den $c$**."
      },
      {
        "badge": "3️⃣ Paso clave: El signo de $c$",
        "title": "¿Mismo signo o signos opuestos?",
        "detail": "Si $c$ es **positivo**, entonces $p$ y $q$ tienen el **mismo signo** (ambos positivos o ambos negativos). Si $c$ es **negativo**, entonces $p$ y $q$ tienen **signos opuestos** (uno positivo y uno negativo). Esto reduce las posibilidades."
      },
      {
        "badge": "4️⃣ Paso clave: El signo de $b$",
        "title": "¿Cuál es el mayor?",
        "detail": "Si $c$ es positivo y $b$ es positivo, ambos números son positivos. Si $c$ es positivo y $b$ es negativo, ambos son negativos. Si $c$ es negativo, el signo de $b$ indica el signo del número con **mayor valor absoluto**. Por ejemplo, si $b=5$ (positivo), el número positivo es el mayor en valor absoluto."
      },
      {
        "badge": "5️⃣ Paso clave: Encontrar los números",
        "title": "Listar factores de $c$ y probar sumas",
        "detail": "Hacemos una lista de **pares de factores** de $c$ (sin importar el signo) y probamos cuál suma $b$ (con los signos adecuados). Por ejemplo, para $x^2 + 5x + 6$: factores de $6$: $1$ y $6$ (suma $7$), $2$ y $3$ (suma $5$). Como $b=5$, los números son $2$ y $3$. **Verificamos**: $2+3=5$ y $2\\cdot3=6$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Factorizar $x^2 + 7x + 12$",
        "problemLatex": "Factoriza el trinomio $x^2 + 7x + 12$.",
        "stepsLatex": [
          "Identificamos $b=7$ y $c=12$. Buscamos dos números que sumen $7$ y multipliquen $12$.",
          "Como $c=12$ es positivo, los números tienen el mismo signo. Como $b=7$ es positivo, ambos son positivos.",
          "Listamos pares de factores de $12$: $1$ y $12$ (suma $13$), $2$ y $6$ (suma $8$), $3$ y $4$ (suma $7$).",
          "Los números son $3$ y $4$, porque $3+4=7$ y $3\\cdot4=12$.",
          "Escribimos la factorización: $(x+3)(x+4)$."
        ],
        "finalAnswerLatex": "$(x+3)(x+4)$"
      },
      {
        "level": "EXAMEN",
        "title": "Factorizar $x^2 - 5x - 14$",
        "problemLatex": "Factoriza el trinomio $x^2 - 5x - 14$.",
        "stepsLatex": [
          "Identificamos $b=-5$ y $c=-14$. Buscamos dos números que sumen $-5$ y multipliquen $-14$.",
          "Como $c=-14$ es negativo, los números tienen signos opuestos.",
          "Como $b=-5$ es negativo, el número con mayor valor absoluto es negativo.",
          "Listamos pares de factores de $14$: $1$ y $14$ (diferencia $13$), $2$ y $7$ (diferencia $5$).",
          "Para que la suma sea $-5$, los números son $-7$ y $2$, porque $-7+2=-5$ y $(-7)\\cdot2=-14$.",
          "Escribimos la factorización: $(x-7)(x+2)$."
        ],
        "finalAnswerLatex": "$(x-7)(x+2)$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Confundir los signos de las raíces",
      "wrongLatex": "Si $(x+2)(x+3)=0$, creer que las soluciones son $x=2$ y $x=3$.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Si $(x+2)(x+3)=0$, entonces $x+2=0$ o $x+3=0$, así que $x=-2$ o $x=-3$.",
      "whyItHappens": "Es común olvidar que al igualar a cero, el número dentro del binomio cambia de signo. Para blindarte, **siempre iguala cada factor a cero y despeja $x$**."
    },
    "miniCheck": {
      "prompt": "⚡ Para factorizar $x^2 + 9x + 20$, ¿qué dos números necesitas?",
      "options": [
        "$4$ y $5$",
        "$2$ y $10$",
        "$-4$ y $-5$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! $4+5=9$ y $4\\cdot5=20$. Esos son los números.",
      "retryFeedback": "Casi. Recuerda: deben sumar $9$ y multiplicar $20$. Prueba con $4$ y $5$: $4+5=9$, $4\\cdot5=20$. ¡Esa es!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si $c$ es negativo en $x^2 + bx + c$, ¿qué puedes decir de los dos números?",
        "options": [
          "Tienen el mismo signo",
          "Tienen signos opuestos",
          "Ambos son negativos"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! Si el producto es negativo, los números tienen signos opuestos.",
        "retryFeedback": "Piénsalo: si multiplicas dos números y el resultado es negativo, ¿qué signos deben tener? ¡Uno positivo y uno negativo!"
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas la factorización de trinomios.",
      "¡Muy bien! Sigue así, cada vez más rápido.",
      "¡Perfecto! Ahora puedes desarmar cualquier trinomio."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa los signos y vuelve a intentar.",
      "Casi lo tienes, recuerda la regla de oro: suma $b$, multiplica $c$."
    ]
  },
  "tema-mat-fac-aspa": {
    "topicId": "tema-mat-fac-aspa",
    "realWorldHook": "En Bolivia, cuando compras salteñas y empanadas para una reunión, el costo total depende de dos tipos de productos con precios distintos. Expresar ese gasto como $2x^2 + 5x + 2$ y factorizarlo te ayuda a entender rápidamente cuánto gastas según la cantidad de cada uno. También aparece al calcular áreas de terrenos o al distribuir cuadernos en cajas.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en $2x^2 + 5x + 2$ no puedo poner $(2x+2)(x+1)$? Si multiplico $2x$ por $x$ me da $2x^2$, y $2$ por $1$ me da $2$... ¡parece que funciona!",
      "profeExplain": "Mateo, es como armar una X con dos caminos: si multiplicas en cruz los extremos, deben sumar el número del medio. En tu intento, $(2x)(1) + (x)(2) = 2x + 2x = 4x$, no $5x$. La X no cierra.",
      "mateoAha": "¡Ah! Entonces la suma en cruz debe dar exactamente $5x$, no solo los extremos. ¡Ya entendí!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Descomponer los extremos",
        "title": "Descomponer $ax^2$ y $c$ en dos factores cada uno",
        "detail": "Escribimos $ax^2$ como producto de dos términos con $x$: por ejemplo, $2x^2 = (2x)(x)$. Luego escribimos $c$ como producto de dos números: $2 = (1)(2)$. **Colocamos estos factores en dos columnas**, una para los términos con $x$ y otra para los números."
      },
      {
        "badge": "2️⃣ Paso clave: Multiplicar en aspa (cruz)",
        "title": "Producto en cruz de los extremos = término central $bx$",
        "detail": "Multiplicamos el primer término de la columna izquierda por el segundo de la derecha, y el segundo de la izquierda por el primero de la derecha. **Luego sumamos esos dos productos**. Esa suma debe ser igual al término central $bx$ (sin el signo, o con signo si es negativo)."
      },
      {
        "badge": "3️⃣ Paso clave: Verificar la suma",
        "title": "La suma en cruz debe dar exactamente $bx$",
        "detail": "Si la suma coincide con $bx$, hemos encontrado los factores. Si no coincide, **cambiamos el orden o los factores** de $c$ (o de $ax^2$) y probamos de nuevo. No hay que desesperarse: es como probar combinaciones hasta que la X cierre."
      },
      {
        "badge": "4️⃣ Paso clave: Escribir los paréntesis en línea horizontal",
        "title": "Los factores se leen en fila, no en diagonal",
        "detail": "Los dos términos de la primera columna forman el primer paréntesis, y los de la segunda columna forman el segundo paréntesis. **Se leen en línea recta horizontal**, no en cruz. Por ejemplo, si las columnas son $(2x, 1)$ y $(x, 2)$, los paréntesis son $(2x+1)(x+2)$."
      },
      {
        "badge": "5️⃣ Paso clave: Comprobar multiplicando",
        "title": "Multiplicar los paréntesis para verificar",
        "detail": "Multiplicamos los binomios usando la propiedad distributiva: $(2x+1)(x+2) = 2x(x) + 2x(2) + 1(x) + 1(2) = 2x^2 + 4x + x + 2 = 2x^2 + 5x + 2$. **Si obtenemos el trinomio original, la factorización es correcta**."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Factorizar $2x^2 + 7x + 3$",
        "problemLatex": "Factorizar el trinomio $2x^2 + 7x + 3$ usando el método del aspa simple.",
        "stepsLatex": [
          "Descomponemos $2x^2$ como $(2x)(x)$ y $3$ como $(1)(3)$. Colocamos en columnas: izquierda $2x$ y $x$; derecha $1$ y $3$.",
          "Multiplicamos en cruz: $(2x)(3) = 6x$ y $(x)(1) = x$. Sumamos: $6x + x = 7x$. ¡Coincide con el término central $7x$!",
          "Escribimos los paréntesis en línea horizontal: $(2x + 1)(x + 3)$.",
          "Comprobamos: $(2x+1)(x+3) = 2x^2 + 6x + x + 3 = 2x^2 + 7x + 3$. Correcto."
        ],
        "finalAnswerLatex": "$(2x + 1)(x + 3)$"
      },
      {
        "level": "EXAMEN",
        "title": "Factorizar $6x^2 - 7x + 2$",
        "problemLatex": "Factorizar el trinomio $6x^2 - 7x + 2$ usando el aspa simple. (Cuidado con los signos).",
        "stepsLatex": [
          "Descomponemos $6x^2$ como $(3x)(2x)$ y $2$ como $(-1)(-2)$ porque el término central es negativo y el último positivo. Colocamos: izquierda $3x$ y $2x$; derecha $-1$ y $-2$.",
          "Multiplicamos en cruz: $(3x)(-2) = -6x$ y $(2x)(-1) = -2x$. Sumamos: $-6x + (-2x) = -8x$. No coincide con $-7x$.",
          "Probamos otra combinación: $6x^2$ como $(6x)(x)$ y $2$ como $(-1)(-2)$. Cruz: $(6x)(-2) = -12x$ y $(x)(-1) = -x$. Suma: $-13x$. Tampoco.",
          "Probamos $6x^2$ como $(3x)(2x)$ y $2$ como $(-2)(-1)$ (cambiando orden). Cruz: $(3x)(-1) = -3x$ y $(2x)(-2) = -4x$. Suma: $-7x$. ¡Coincide!",
          "Escribimos los paréntesis en línea horizontal: $(3x - 2)(2x - 1)$. Comprobamos: $(3x-2)(2x-1) = 6x^2 -3x -4x +2 = 6x^2 -7x +2$. Correcto."
        ],
        "finalAnswerLatex": "$(3x - 2)(2x - 1)$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Leer los paréntesis en diagonal",
      "wrongLatex": "Si las columnas son $(2x, 1)$ y $(x, 2)$, escribir $(2x+2)(x+1)$ en lugar de $(2x+1)(x+2)$.",
      "rightTitle": "Forma correcta: Leer en línea horizontal",
      "rightLatex": "Los factores se leen en fila: $(2x+1)(x+2)$.",
      "whyItHappens": "Es fácil confundirse y tomar los términos en diagonal porque la cruz nos hace pensar en diagonales. Para blindarte, después de escribir los paréntesis, **multiplica mentalmente el primer término de cada paréntesis** y verifica que dé $ax^2$; luego multiplica los últimos y verifica que dé $c$."
    },
    "miniCheck": {
      "prompt": "⚡ En el aspa simple para $3x^2 + 10x + 8$, si descompones $3x^2$ como $(3x)(x)$ y $8$ como $(2)(4)$, ¿cuál es la suma en cruz?",
      "options": [
        "$(3x)(4) + (x)(2) = 12x + 2x = 14x$",
        "$(3x)(2) + (x)(4) = 6x + 4x = 10x$",
        "$(3x)(8) + (x)(1) = 24x + x = 25x$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! La suma en cruz es $6x + 4x = 10x$, que coincide con el término central. ¡Has encontrado los factores!",
      "retryFeedback": "Casi. Recuerda multiplicar en cruz: primer término de la izquierda por segundo de la derecha, y segundo de la izquierda por primero de la derecha. Luego suma."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si al factorizar $2x^2 + 5x + 2$ obtienes las columnas $(2x, 1)$ y $(x, 2)$, ¿cómo escribes los paréntesis?",
        "options": [
          "$(2x+2)(x+1)$",
          "$(2x+1)(x+2)$",
          "$(2x+x)(1+2)$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Los paréntesis se leen en línea horizontal: $(2x+1)(x+2)$.",
        "retryFeedback": "Recuerda: los términos de la primera columna van en el primer paréntesis y los de la segunda en el segundo, en el mismo orden. No los leas en diagonal."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! La X cerró perfectamente.",
      "¡Eso es! Ya dominas el aspa simple.",
      "¡Genial! Sigue así, cada vez más rápido."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundirse al inicio. Revisa la suma en cruz.",
      "Casi lo tienes. Recuerda que los paréntesis se leen en línea horizontal, no en diagonal."
    ]
  }
};
