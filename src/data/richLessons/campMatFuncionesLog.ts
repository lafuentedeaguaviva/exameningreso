import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas "Cero Saltos" generadas con DeepSeek y auditadas para camp-mat-funciones-log.
 * Archivo modular autogenerado por scripts/generate-rich-math-lessons.mjs
 */
export const CAMP_MAT_FUNCIONES_LOG_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-mat-fun-dominio": {
    "topicId": "tema-mat-fun-dominio",
    "realWorldHook": "Cuando recargas tu celular en un puesto de la calle, la máquina solo acepta monedas de Bs. 1 o Bs. 2; si metes una de Bs. 5, no funciona. Así mismo, una función matemática solo acepta ciertos valores de $x$: su dominio son las 'monedas válidas' que no rompen las reglas. En Bolivia, calcular el dominio es clave para saber, por ejemplo, qué días puedes vender salteñas sin que se acabe la masa o a qué hora pasa la flota sin que el chofer se quede dormido.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en $f(x) = \\frac{5}{x-4}$ no puedo usar $x=4$? Si solo reemplazo, ¿no debería salir un número?",
      "profeExplain": "Imagina que la función es una máquina expendedora de salteñas: el dominio son las monedas que acepta. Si metes una moneda de Bs. 5, la máquina se atasca porque no está diseñada para eso. En $f(x)=\\frac{5}{x-4}$, $x=4$ es como meter una moneda prohibida: haría $5/0$, y dividir entre cero no tiene sentido.",
      "mateoAha": "¡Ah! Entonces $x=4$ está prohibido porque rompe la máquina. El dominio es la lista de monedas que sí funcionan."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Evaluar una función",
        "title": "Sustituir $x$ por un número y calcular con orden",
        "detail": "Para evaluar $f(x)$ en un valor $a$, reemplazamos **cada $x$** por $a$ y respetamos la **jerarquía de operaciones**: primero paréntesis, luego potencias, después multiplicaciones/divisiones y al final sumas/restas. Por ejemplo, en $f(x)=2x^2+1$, si $x=3$, primero elevamos al cuadrado: $3^2=9$; luego multiplicamos: $2\\cdot 9=18$; finalmente sumamos: $18+1=19$. Así $f(3)=19$."
      },
      {
        "badge": "2️⃣ Ley del denominador",
        "title": "Denominador $\\neq 0$: prohibido dividir entre cero",
        "detail": "Si la función tiene una fracción, el denominador **nunca puede ser cero**. Para encontrar los valores prohibidos, planteamos la ecuación $\\text{denominador}=0$ y resolvemos. En $f(x)=\\frac{5}{x-4}$, igualamos $x-4=0$, de donde $x=4$. Ese valor queda **excluido** del dominio. El dominio es todos los reales menos $4$: $\\mathbb{R}\\setminus\\{4\\}$."
      },
      {
        "badge": "3️⃣ Ley de la raíz par",
        "title": "Dentro de raíz cuadrada $\\ge 0$: nada negativo",
        "detail": "Si la función tiene una raíz de índice par (como $\\sqrt{\\ }$), lo que está **dentro** debe ser mayor o igual a cero. Planteamos la inecuación $\\text{interior}\\ge 0$ y resolvemos. En $f(x)=\\sqrt{x-2}$, exigimos $x-2\\ge 0$, es decir $x\\ge 2$. El dominio es $[2,\\infty)$. Si el interior es negativo, la raíz no es real."
      },
      {
        "badge": "4️⃣ Combinar restricciones",
        "title": "Dominio con varias reglas a la vez",
        "detail": "Cuando una función tiene denominador y raíz, aplicamos **ambas leyes** y tomamos la **intersección** de los conjuntos permitidos. Por ejemplo, en $f(x)=\\frac{\\sqrt{x-1}}{x-3}$: la raíz exige $x-1\\ge 0\\Rightarrow x\\ge 1$; el denominador exige $x-3\\neq 0\\Rightarrow x\\neq 3$. El dominio es $[1,\\infty)\\setminus\\{3\\}$, es decir todos los $x\\ge 1$ excepto $3$."
      },
      {
        "badge": "5️⃣ Verificar con un valor",
        "title": "Comprobar si un número pertenece al dominio",
        "detail": "Para saber si $a$ está en el dominio, lo sustituimos y verificamos que **no** aparezca división entre cero ni raíz par de negativo. En $f(x)=\\frac{5}{x-4}$, probamos $x=4$: $f(4)=\\frac{5}{4-4}=\\frac{5}{0}$, indefinido, así que $4$ no está. Probamos $x=5$: $f(5)=\\frac{5}{5-4}=\\frac{5}{1}=5$, válido. Así confirmamos que $5$ sí está en el dominio."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Evaluar y encontrar dominio de una fracción",
        "problemLatex": "Dada $f(x)=\\frac{3}{x-2}$, a) evalúa $f(5)$; b) halla el dominio.",
        "stepsLatex": [
          "Para $f(5)$, sustituimos $x=5$: $f(5)=\\frac{3}{5-2}$.",
          "Calculamos el denominador: $5-2=3$, entonces $f(5)=\\frac{3}{3}=1$.",
          "Para el dominio, el denominador no puede ser cero: $x-2\\neq 0$.",
          "Resolvemos: $x\\neq 2$. El dominio es $\\mathbb{R}\\setminus\\{2\\}$."
        ],
        "finalAnswerLatex": "$f(5)=1$ y Dominio $=\\mathbb{R}\\setminus\\{2\\}$."
      },
      {
        "level": "EXAMEN",
        "title": "Dominio con raíz y denominador",
        "problemLatex": "Halla el dominio de $f(x)=\\frac{\\sqrt{x+1}}{x-4}$ y evalúa $f(3)$.",
        "stepsLatex": [
          "La raíz exige que el interior sea no negativo: $x+1\\ge 0$.",
          "Resolvemos: $x\\ge -1$.",
          "El denominador no puede ser cero: $x-4\\neq 0$, entonces $x\\neq 4$.",
          "Combinamos: $x\\ge -1$ y $x\\neq 4$. Dominio: $[-1,\\infty)\\setminus\\{4\\}$.",
          "Para $f(3)$: $f(3)=\\frac{\\sqrt{3+1}}{3-4}=\\frac{\\sqrt{4}}{-1}=\\frac{2}{-1}=-2$."
        ],
        "finalAnswerLatex": "Dominio $=[-1,\\infty)\\setminus\\{4\\}$ y $f(3)=-2$."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: multiplicar antes de elevar al cuadrado",
      "wrongLatex": "En $f(x)=2x^2$, con $x=3$, hacer $2\\cdot 3=6$ y luego $6^2=36$ (incorrecto).",
      "rightTitle": "Forma correcta: primero la potencia",
      "rightLatex": "En $f(x)=2x^2$, con $x=3$: primero $3^2=9$, luego $2\\cdot 9=18$.",
      "whyItHappens": "La jerarquía de operaciones dice que las potencias van antes que las multiplicaciones. El error ocurre por apuro; para blindarte, escribe siempre los paréntesis: $2(x^2)$ y resuelve de adentro hacia afuera."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el dominio de $f(x)=\\frac{7}{x+3}$?",
      "options": [
        "$\\mathbb{R}\\setminus\\{-3\\}$",
        "$\\mathbb{R}\\setminus\\{3\\}$",
        "$\\mathbb{R}\\setminus\\{0\\}$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! El denominador $x+3$ se hace cero cuando $x=-3$, así que ese valor se excluye.",
      "retryFeedback": "Casi. Plantea $x+3=0$ y despeja: $x=-3$. Ese es el valor prohibido, no $3$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el dominio de $f(x)=\\sqrt{x-5}$?",
        "options": [
          "$x\\ge 5$",
          "$x\\le 5$",
          "$x\\neq 5$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! La raíz cuadrada exige que $x-5\\ge 0$, entonces $x\\ge 5$.",
        "retryFeedback": "Revisa: lo de adentro de la raíz debe ser mayor o igual a cero. Plantea $x-5\\ge 0$ y despeja."
      }
    ],
    "funSuccessMessages": [
      "¡Dominio dominado! 🎯",
      "¡Máquina expendedora funcionando perfecto! 🥟",
      "¡Cero saltos, cero errores! 🚀"
    ],
    "funErrorMessages": [
      "Tranquilo, revisa la jerarquía de operaciones y vuelve a intentar. 💪",
      "Casi lo tienes: recuerda que el denominador no puede ser cero y la raíz no acepta negativos. ¡Sigue!"
    ]
  },
  "tema-mat-fun-recta": {
    "topicId": "tema-mat-fun-recta",
    "realWorldHook": "Cuando pides un taxi en La Paz, la tarifa base (banderazo) es como $b$ y lo que sube por cada kilómetro es $m$. En una cancha de fútbol, la pendiente de una rampa nos dice qué tan empinada es, y en una cuenta de luz, el cargo fijo y el costo por kWh siguen una función lineal.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en $y = 5 - 2x$ la pendiente es $-2$ y no $5$? ¡Si el $5$ está primero!",
      "profeExplain": "Imagina que $y = mx + b$ es como un taxi: primero te cobran la tarifa base $b$ (que puede ser negativa si te dan un descuento) y luego suman $m$ por cada kilómetro. En $y = 5 - 2x$, el $5$ es la tarifa base $b$ y el $-2$ es lo que cambia por kilómetro, o sea $m$. El orden en que se escribe no importa, lo que importa es el signo que acompaña a la $x$.",
      "mateoAha": "¡Ah! Entonces $m$ siempre es el número que multiplica a la $x$, aunque esté después. ¡El $5$ es $b$!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Identificar $m$ y $b$",
        "title": "La forma $y = mx + b$",
        "detail": "Toda recta se escribe como $y = mx + b$, donde **$m$ es la pendiente** (cuánto sube o baja $y$ por cada unidad que avanza $x$) y **$b$ es el corte con el eje $Y$** (el valor de $y$ cuando $x=0$). Si la ecuación viene como $y = 5 - 2x$, reescríbela como $y = -2x + 5$ para ver que $m = -2$ y $b = 5$."
      },
      {
        "badge": "2️⃣ Calcular la pendiente",
        "title": "$m = \\frac{\\text{cambio en } y}{\\text{cambio en } x}$",
        "detail": "Si tienes dos puntos $(x_1, y_1)$ y $(x_2, y_2)$, la pendiente es $m = \\frac{y_2 - y_1}{x_2 - x_1}$. Por ejemplo, entre $(1, 3)$ y $(4, 9)$: $m = \\frac{9 - 3}{4 - 1} = \\frac{6}{3} = 2$. **Siempre resta en el mismo orden** para no equivocarte de signo."
      },
      {
        "badge": "3️⃣ Hallar el corte con el eje $Y$",
        "title": "Sustituir $x = 0$",
        "detail": "El corte vertical $b$ es el valor de $y$ cuando $x = 0$. En $y = 3x - 2$, si $x = 0$, entonces $y = 3(0) - 2 = -2$. Así que $b = -2$. **Siempre sustituye $x=0$** para confirmar $b$."
      },
      {
        "badge": "4️⃣ Escribir la ecuación",
        "title": "Armar $y = mx + b$",
        "detail": "Con $m$ y $b$ conocidos, la ecuación es $y = mx + b$. Por ejemplo, si $m = 4$ y $b = -1$, entonces $y = 4x - 1$. **Verifica** que al sustituir $x=0$ obtengas $y=-1$."
      },
      {
        "badge": "5️⃣ Interpretar la pendiente",
        "title": "Signo y valor de $m$",
        "detail": "Si $m > 0$, la recta sube de izquierda a derecha; si $m < 0$, baja; si $m = 0$, es horizontal. Cuanto mayor sea $|m|$, más empinada es. En $y = -2x + 5$, $m = -2$ indica que por cada unidad que avanzas en $x$, $y$ baja 2 unidades."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Identificar $m$ y $b$ en $y = 3x - 2$",
        "problemLatex": "Dada la ecuación $y = 3x - 2$, identifica la pendiente $m$ y el corte con el eje $Y$, $b$.",
        "stepsLatex": [
          "La ecuación está en la forma $y = mx + b$. Aquí el número que multiplica a $x$ es $3$, así que $m = 3$.",
          "El término independiente (sin $x$) es $-2$, así que $b = -2$.",
          "Verificación: si $x = 0$, $y = 3(0) - 2 = -2$, que coincide con $b$."
        ],
        "finalAnswerLatex": "$m = 3$, $b = -2$"
      },
      {
        "level": "EXAMEN",
        "title": "Ecuación con términos reordenados",
        "problemLatex": "En la ecuación $y = 5 - 2x$, ¿cuál es la pendiente y cuál es el corte con el eje $Y$?",
        "stepsLatex": [
          "Reescribimos la ecuación en la forma $y = mx + b$: $y = -2x + 5$.",
          "El coeficiente de $x$ es $-2$, por lo tanto $m = -2$.",
          "El término independiente es $5$, por lo tanto $b = 5$.",
          "Verificación: si $x = 0$, $y = 5 - 2(0) = 5$, que coincide con $b$."
        ],
        "finalAnswerLatex": "$m = -2$, $b = 5$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: intercambiar $m$ y $b$",
      "wrongLatex": "En $y = 5 - 2x$, creer que $m = 5$ y $b = -2$.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Reescribir como $y = -2x + 5$, entonces $m = -2$ y $b = 5$.",
      "whyItHappens": "El orden en que se escriben los términos confunde: parece que el primer número es la pendiente, pero la pendiente es el coeficiente de $x$. Para blindarte, siempre localiza el número que multiplica a $x$ y el término sin $x$."
    },
    "miniCheck": {
      "prompt": "⚡ En la ecuación $y = 7 - 4x$, ¿cuál es la pendiente $m$?",
      "options": [
        "$7$",
        "$-4$",
        "$4$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! La pendiente es el coeficiente de $x$, que es $-4$. El $7$ es el corte con el eje $Y$.",
      "retryFeedback": "Casi. Recuerda que la pendiente es el número que multiplica a $x$. En $y = 7 - 4x$, el término con $x$ es $-4x$, así que $m = -4$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si una recta pasa por $(0, 3)$ y $(2, 7)$, ¿cuál es su pendiente?",
        "options": [
          "$2$",
          "$3$",
          "$4$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $m = \\frac{7-3}{2-0} = \\frac{4}{2} = 2$.",
        "retryFeedback": "Revisa la fórmula: $m = \\frac{y_2 - y_1}{x_2 - x_1}$. Con $(0,3)$ y $(2,7)$: $\\frac{7-3}{2-0} = \\frac{4}{2} = 2$."
      }
    ],
    "funSuccessMessages": [
      "¡Pendiente dominada! Ya puedes leer cualquier recta.",
      "¡Excelente! $m$ y $b$ ya no tienen secretos para ti.",
      "¡Genial! Ahora sí puedes interpretar la tarifa de un taxi como una función lineal."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundir el orden. Vuelve a identificar el coeficiente de $x$.",
      "Casi lo tienes. Recuerda reescribir la ecuación como $y = mx + b$ antes de identificar $m$ y $b$."
    ]
  },
  "tema-mat-fun-parabola": {
    "topicId": "tema-mat-fun-parabola",
    "realWorldHook": "Cuando lanzas una pelota en el recreo o ves una salteña volar por los aires, su trayectoria dibuja una parábola. El vértice es el punto más alto (o más bajo) de esa curva, y saber calcularlo te ayuda a predecir dónde caerá o cuál es la altura máxima. En Bolivia, los arquitectos usan parábolas para diseñar puentes y canchas, y los estudiantes lo aplican en física para calcular trayectorias.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en $y = (x - 2)^2 - 4$ el vértice es $(2, -4)$ y no $(-2, -4)$? ¡Si el paréntesis dice menos 2!",
      "profeExplain": "Imagina que el paréntesis es una balanza: para que $x - 2$ sea cero, necesitas que $x$ sea $2$. Ese $2$ es el valor que hace que la parábola toque su punto más bajo o más alto. Es como el número que equilibra la balanza.",
      "mateoAha": "¡Ah! Entonces el vértice es el punto de equilibrio, y por eso cambio el signo del número dentro del paréntesis."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Forma canónica",
        "title": "La ecuación $y = a(x - h)^2 + k$",
        "detail": "Toda parábola se puede escribir en esta forma. Aquí **$a$** controla si abre hacia arriba ($a>0$) o hacia abajo ($a<0$). Los números **$h$** y **$k$** son las coordenadas del vértice: $V(h, k)$."
      },
      {
        "badge": "2️⃣ El signo de $h$",
        "title": "Cambio de signo dentro del paréntesis",
        "detail": "En la expresión $(x - h)^2$, el número que resta se toma con **signo opuesto** para el vértice. Si ves $(x - 2)^2$, entonces $h = 2$. Si ves $(x + 3)^2$, entonces $h = -3$. Esto pasa porque el vértice ocurre cuando el paréntesis vale cero: $x - h = 0 \\Rightarrow x = h$."
      },
      {
        "badge": "3️⃣ El valor de $k$",
        "title": "El número fuera del paréntesis",
        "detail": "El término $k$ se suma o resta fuera del paréntesis y **mantiene su signo**. En $y = (x - 2)^2 - 4$, $k = -4$. Así, el vértice es $V(2, -4)$."
      },
      {
        "badge": "4️⃣ Vértice directo",
        "title": "Leer el vértice sin cálculos",
        "detail": "Con la forma canónica, el vértice se lee al instante: $V(h, k)$. Solo cambias el signo del número dentro del paréntesis y mantienes el de afuera. Por ejemplo, en $y = 2(x + 1)^2 + 3$, el vértice es $V(-1, 3)$."
      },
      {
        "badge": "5️⃣ ¿Máximo o mínimo?",
        "title": "Depende del signo de $a$",
        "detail": "Si $a > 0$, la parábola abre hacia arriba y el vértice es el **punto mínimo**. Si $a < 0$, abre hacia abajo y el vértice es el **punto máximo**. Por ejemplo, $y = -3(x - 4)^2 + 5$ tiene vértice $V(4, 5)$ y es un máximo porque $a = -3 < 0$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Vértice de una parábola sencilla",
        "problemLatex": "Encuentra el vértice de $y = (x - 3)^2 + 2$.",
        "stepsLatex": [
          "La ecuación está en forma canónica $y = a(x - h)^2 + k$.",
          "Identificamos: $a = 1$, dentro del paréntesis $(x - 3)$ entonces $h = 3$ (cambiamos el signo de $-3$ a $+3$).",
          "El término fuera es $+2$, entonces $k = 2$.",
          "Por lo tanto, el vértice es $V(3, 2)$."
        ],
        "finalAnswerLatex": "$V(3, 2)$"
      },
      {
        "level": "EXAMEN",
        "title": "Vértice con coeficiente y signo negativo",
        "problemLatex": "Determina el vértice y si es máximo o mínimo para $y = -2(x + 1)^2 - 5$.",
        "stepsLatex": [
          "Forma canónica: $y = a(x - h)^2 + k$. Aquí $a = -2$.",
          "Dentro del paréntesis: $(x + 1)$ se escribe como $(x - (-1))$, entonces $h = -1$.",
          "El término fuera es $-5$, entonces $k = -5$.",
          "El vértice es $V(-1, -5)$. Como $a = -2 < 0$, la parábola abre hacia abajo, así que el vértice es un **punto máximo**."
        ],
        "finalAnswerLatex": "$V(-1, -5)$, punto máximo."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: No cambiar el signo de $h$",
      "wrongLatex": "En $y = (x - 2)^2 - 4$, escribir $V(-2, -4)$.",
      "rightTitle": "Forma correcta",
      "rightLatex": "En $y = (x - 2)^2 - 4$, el vértice es $V(2, -4)$.",
      "whyItHappens": "Es común pensar que el número dentro del paréntesis se copia tal cual. Pero el vértice ocurre cuando $x - h = 0$, así que $x = h$. Por eso, si ves $(x - 2)$, $h = 2$. Para blindarte, pregúntate: ¿qué valor de $x$ hace que el paréntesis sea cero?"
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el vértice de $y = (x + 4)^2 - 1$?",
      "options": [
        "$V(4, -1)$",
        "$V(-4, -1)$",
        "$V(-4, 1)$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Cambiaste el signo de $+4$ a $-4$ y mantuviste $-1$.",
      "retryFeedback": "Casi. Recuerda: dentro del paréntesis $(x + 4)$ es como $(x - (-4))$, entonces $h = -4$. El término fuera es $-1$, así que $k = -1$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si $y = -3(x - 5)^2 + 7$, ¿el vértice es máximo o mínimo?",
        "options": [
          "Máximo",
          "Mínimo",
          "No se puede saber"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Como $a = -3 < 0$, la parábola abre hacia abajo y el vértice es un máximo.",
        "retryFeedback": "Pista: el signo de $a$ te dice si abre hacia arriba (mínimo) o hacia abajo (máximo). Aquí $a = -3$, negativo."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas el vértice de la parábola.",
      "¡Excelente! Ese cambio de signo ya no te engaña.",
      "¡Perfecto! Ahora puedes predecir el punto más alto o más bajo."
    ],
    "funErrorMessages": [
      "No te preocupes, es un error común. Revisa el signo dentro del paréntesis.",
      "Casi lo tienes. Recuerda: el vértice es el valor que hace cero el paréntesis."
    ]
  },
  "tema-mat-logaritmos": {
    "topicId": "tema-mat-logaritmos",
    "realWorldHook": "En Bolivia, cuando un negocio como una salteñería duplica sus ventas cada mes, los logaritmos nos dicen en cuántos meses llegará a cierto número de ventas. También los usamos para medir terremotos (escala de Richter) o el crecimiento de una población, y hasta para calcular cuánto tiempo tarda un capital en duplicarse con interés compuesto en un banco.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué no puedo simplemente dividir 8 entre 2 para resolver $\\log_2(8)$? Si 8 dividido 2 es 4, ¿no sería 4 la respuesta?",
      "profeExplain": "Mateo, el logaritmo no es una división, es un **buscador de exponentes**. Piensa en una máquina que solo acepta la base 2 y le preguntas: ¿a qué número debo elevar 2 para que salga 8? La máquina prueba: $2^1=2$, $2^2=4$, $2^3=8$... ¡y ahí está! La respuesta es 3, no 4.",
      "mateoAha": "¡Ah! Entonces $\\log_2(8)$ me dice cuántas veces multiplico 2 por sí mismo para llegar a 8. ¡Es como contar los pasos en una escalera de multiplicaciones!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ La pregunta del logaritmo",
        "title": "¿Qué significa $\\log_b(N) = x$?",
        "detail": "El logaritmo responde a la pregunta: **¿a qué exponente debo elevar la base $b$ para obtener el número $N$?** Por ejemplo, $\\log_2(8)$ pregunta: ¿a qué potencia elevo 2 para que dé 8? La respuesta es 3 porque $2^3 = 8$. **No es una división**, es una búsqueda del exponente."
      },
      {
        "badge": "2️⃣ La regla de oro",
        "title": "Equivalencia fundamental: $\\log_b(N) = x \\iff b^x = N$",
        "detail": "Esta doble flecha significa que las dos expresiones son equivalentes: si el logaritmo vale $x$, entonces la base elevada a $x$ da $N$. **Siempre que veas un logaritmo, puedes reescribirlo como una potencia** para resolverlo. Por ejemplo, $\\log_3(9) = 2$ porque $3^2 = 9$."
      },
      {
        "badge": "3️⃣ Cómo encontrar el exponente",
        "title": "Prueba con potencias sucesivas de la base",
        "detail": "Para calcular $\\log_b(N)$, prueba elevar la base $b$ a exponentes enteros positivos: $b^1, b^2, b^3, \\ldots$ hasta que obtengas $N$. **Si $N$ no es una potencia exacta**, el logaritmo no será un número entero, pero en estos ejercicios básicos siempre lo será. Ejemplo: $\\log_5(25)$: $5^1=5$, $5^2=25$, entonces $\\log_5(25)=2$."
      },
      {
        "badge": "4️⃣ Logaritmos especiales",
        "title": "Logaritmo de 1 y logaritmo de la base",
        "detail": "Dos casos que siempre debes recordar: **$\\log_b(1) = 0$** porque $b^0 = 1$ para cualquier base $b>0, b\\neq1$. Y **$\\log_b(b) = 1$** porque $b^1 = b$. Por ejemplo, $\\log_7(1)=0$ y $\\log_7(7)=1$."
      },
      {
        "badge": "5️⃣ Verificación",
        "title": "Comprueba tu respuesta con la potencia",
        "detail": "Siempre que obtengas un valor para el logaritmo, **verifica elevando la base a ese valor** y comprueba que dé el argumento. Si $\\log_4(64)=3$, entonces $4^3 = 4\\times4\\times4 = 64$. ¡Correcto! Esta verificación evita errores como dividir en lugar de buscar el exponente."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Calcular un logaritmo exacto",
        "problemLatex": "Calcula el valor de $\\log_3(27)$.",
        "stepsLatex": [
          "Preguntamos: ¿a qué exponente $x$ debemos elevar la base $3$ para obtener $27$? Es decir, $3^x = 27$.",
          "Probamos con exponentes enteros: $3^1 = 3$, $3^2 = 9$, $3^3 = 27$.",
          "Como $3^3 = 27$, entonces $x = 3$. Verificamos: $3^3 = 27$."
        ],
        "finalAnswerLatex": "$\\log_3(27) = 3$"
      },
      {
        "level": "EXAMEN",
        "title": "Logaritmo con base fraccionaria",
        "problemLatex": "Calcula el valor de $\\log_{1/2}(8)$.",
        "stepsLatex": [
          "Buscamos $x$ tal que $(\\frac{1}{2})^x = 8$.",
          "Recordamos que $(\\frac{1}{2})^x = \\frac{1}{2^x}$. Entonces la ecuación es $\\frac{1}{2^x} = 8$.",
          "Multiplicamos ambos lados por $2^x$: $1 = 8 \\cdot 2^x$, es decir $2^x = \\frac{1}{8}$.",
          "Pero $\\frac{1}{8} = \\frac{1}{2^3} = 2^{-3}$. Por lo tanto, $2^x = 2^{-3}$, así que $x = -3$.",
          "Verificamos: $(\\frac{1}{2})^{-3} = (2^{-1})^{-3} = 2^{3} = 8$. ¡Correcto!"
        ],
        "finalAnswerLatex": "$\\log_{1/2}(8) = -3$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Dividir el argumento entre la base",
      "wrongLatex": "$\\log_2(8) \\stackrel{?}{=} 8 \\div 2 = 4$",
      "rightTitle": "Forma correcta: Buscar el exponente",
      "rightLatex": "$\\log_2(8) = 3$ porque $2^3 = 8$",
      "whyItHappens": "Confundimos el logaritmo con una división porque vemos dos números y pensamos en repartir. Para blindarte, **siempre reescribe el logaritmo como una potencia** y pregúntate: ¿a qué exponente elevo la base para obtener el argumento? Luego verifica elevando."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el valor de $\\log_5(125)$?",
      "options": [
        "$3$",
        "$25$",
        "$5$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! $\\log_5(125)=3$ porque $5^3 = 125$. Has entendido que el logaritmo busca el exponente.",
      "retryFeedback": "Casi. Recuerda: $\\log_5(125)$ pregunta ¿a qué exponente elevo 5 para obtener 125? Prueba $5^1=5$, $5^2=25$, $5^3=125$. La respuesta es 3, no 25 ni 5."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el valor de $\\log_2(1)$?",
        "options": [
          "$0$",
          "$1$",
          "$2$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $\\log_2(1)=0$ porque $2^0=1$. Recuerda que cualquier base elevada a 0 es 1.",
        "retryFeedback": "Piensa: ¿a qué exponente elevo 2 para que dé 1? $2^1=2$, $2^2=4$... pero $2^0=1$. La respuesta es 0."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas el buscador de exponentes.",
      "¡Genial! Los logaritmos ya no tienen secretos para ti.",
      "¡Perfecto! Sigue así, cada vez más rápido."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundirse al inicio. Recuerda: logaritmo = exponente, no división.",
      "Tranquilo, revisa la regla de oro: $\\log_b(N)=x \\iff b^x=N$. ¡Inténtalo de nuevo!"
    ]
  },
  "tema-mat-log-propiedades": {
    "topicId": "tema-mat-log-propiedades",
    "realWorldHook": "Cuando calculas cuánto crece tu plata en una libreta de ahorro o cuántas salteñas puedes comprar con Bs. 100 si el precio sube cada semana, los logaritmos convierten multiplicaciones gigantes en sumas manejables. En Bolivia, los ingenieros usan estas propiedades para medir la magnitud de un sismo o la intensidad de una señal de internet.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué $\\log_2(4) + \\log_2(2)$ no es $\\log_2(6)$? Si sumo 4 y 2 me da 6, ¿no?",
      "profeExplain": "Imagina que los logaritmos son como escaleras: multiplicar es subir dos escalones, pero el logaritmo te baja un escalón y lo convierte en sumar. Entonces, sumar logaritmos es como juntar dos montones de salteñas en una sola bolsa: el total se multiplica, no se suma.",
      "mateoAha": "¡Ah! Entonces $\\log_2(4) + \\log_2(2)$ es como juntar 4 y 2 en un solo grupo de 8, porque $4 \\times 2 = 8$. ¡Tiene sentido!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Propiedad del producto",
        "title": "$\\log_b(A \\cdot B) = \\log_b A + \\log_b B$",
        "detail": "El logaritmo de un producto es igual a la **suma de los logaritmos** de cada factor. Esto funciona porque si $x = \\log_b A$ y $y = \\log_b B$, entonces $A = b^x$ y $B = b^y$. Al multiplicar: $A \\cdot B = b^x \\cdot b^y = b^{x+y}$. Luego, $\\log_b(A \\cdot B) = x+y = \\log_b A + \\log_b B$. **Nunca sumes los argumentos**; los argumentos se multiplican."
      },
      {
        "badge": "2️⃣ Propiedad del cociente",
        "title": "$\\log_b\\left(\\frac{A}{B}\\right) = \\log_b A - \\log_b B$",
        "detail": "El logaritmo de un cociente es la **resta de los logaritmos**. Si $A = b^x$ y $B = b^y$, entonces $\\frac{A}{B} = \\frac{b^x}{b^y} = b^{x-y}$. Por definición, $\\log_b\\left(\\frac{A}{B}\\right) = x-y = \\log_b A - \\log_b B$. **El orden importa**: el logaritmo del numerador va primero."
      },
      {
        "badge": "3️⃣ Propiedad de la potencia",
        "title": "$\\log_b(A^n) = n \\cdot \\log_b A$",
        "detail": "El logaritmo de una potencia baja el exponente como **multiplicador**. Si $A = b^x$, entonces $A^n = (b^x)^n = b^{nx}$. Así, $\\log_b(A^n) = nx = n \\cdot \\log_b A$. **Solo funciona si el exponente está en todo el argumento**; no aplica a $\\log_b(A) + n$."
      },
      {
        "badge": "4️⃣ Combinar y separar",
        "title": "De suma a producto y viceversa",
        "detail": "Puedes **juntar** dos logaritmos de la misma base en uno solo: $\\log_b A + \\log_b B = \\log_b(A \\cdot B)$. También puedes **separar** un logaritmo de un producto: $\\log_b(A \\cdot B) = \\log_b A + \\log_b B$. Lo mismo para resta y cociente. **La base debe ser la misma** en todos los términos; si no, no se puede aplicar directamente."
      },
      {
        "badge": "5️⃣ Verificación con números",
        "title": "Comprobación paso a paso",
        "detail": "Ejemplo: $\\log_2(4) + \\log_2(2)$. Calculamos cada logaritmo: $\\log_2(4) = 2$ porque $2^2=4$; $\\log_2(2) = 1$ porque $2^1=2$. Sumamos: $2+1=3$. Ahora aplicamos la propiedad: $\\log_2(4) + \\log_2(2) = \\log_2(4 \\cdot 2) = \\log_2(8)$. Como $2^3=8$, $\\log_2(8)=3$. **Coincide**. Si hubiéramos sumado los argumentos: $\\log_2(4+2)=\\log_2(6)$, que no es 3 (es aproximadamente 2.585), **error**."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Juntar logaritmos en una suma",
        "problemLatex": "Simplifica: $\\log_3(9) + \\log_3(3)$.",
        "stepsLatex": [
          "Paso 1: Verificamos que las bases son iguales: ambos son base 3.",
          "Paso 2: Aplicamos la propiedad del producto: $\\log_3(9) + \\log_3(3) = \\log_3(9 \\cdot 3)$.",
          "Paso 3: Multiplicamos los argumentos: $9 \\cdot 3 = 27$, entonces queda $\\log_3(27)$.",
          "Paso 4: Calculamos $\\log_3(27)$: como $3^3 = 27$, el resultado es $3$."
        ],
        "finalAnswerLatex": "$\\log_3(9) + \\log_3(3) = 3$"
      },
      {
        "level": "EXAMEN",
        "title": "Separar y simplificar con potencias",
        "problemLatex": "Expresa como suma de logaritmos: $\\log_5\\left(\\frac{25 \\cdot \\sqrt{5}}{5}\\right)$.",
        "stepsLatex": [
          "Paso 1: Simplificamos la fracción dentro del logaritmo: $\\frac{25 \\cdot \\sqrt{5}}{5} = 5 \\cdot \\sqrt{5}$.",
          "Paso 2: Escribimos $\\sqrt{5}$ como potencia: $\\sqrt{5} = 5^{1/2}$. Entonces el argumento es $5 \\cdot 5^{1/2} = 5^{1 + 1/2} = 5^{3/2}$.",
          "Paso 3: Aplicamos la propiedad de la potencia: $\\log_5(5^{3/2}) = \\frac{3}{2} \\cdot \\log_5(5)$.",
          "Paso 4: Como $\\log_5(5) = 1$, el resultado es $\\frac{3}{2} \\cdot 1 = \\frac{3}{2}$.",
          "Paso 5: También podemos expresarlo como suma: $\\log_5(25) + \\log_5(\\sqrt{5}) - \\log_5(5) = 2 + \\frac{1}{2} - 1 = \\frac{3}{2}$. **Ambos caminos coinciden**."
        ],
        "finalAnswerLatex": "$\\log_5\\left(\\frac{25 \\cdot \\sqrt{5}}{5}\\right) = \\frac{3}{2}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Sumar los argumentos",
      "wrongLatex": "$\\log_2(4) + \\log_2(2) = \\log_2(4+2) = \\log_2(6)$",
      "rightTitle": "Forma correcta: Multiplicar los argumentos",
      "rightLatex": "$\\log_2(4) + \\log_2(2) = \\log_2(4 \\cdot 2) = \\log_2(8) = 3$",
      "whyItHappens": "Confundimos la suma de logaritmos con la suma de argumentos. La propiedad dice que al sumar logaritmos, los argumentos se multiplican. Para blindarte, pregúntate: '¿Estoy sumando logaritmos o sumando números dentro del logaritmo?'. Si es lo primero, multiplica los argumentos."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el resultado de $\\log_2(8) + \\log_2(4)$?",
      "options": [
        "$\\log_2(12)$",
        "$\\log_2(32)$",
        "$5$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! $\\log_2(8) + \\log_2(4) = \\log_2(8 \\cdot 4) = \\log_2(32)$. Aunque $\\log_2(32)=5$, la expresión simplificada es $\\log_2(32)$.",
      "retryFeedback": "Casi. Recuerda: al sumar logaritmos de la misma base, los argumentos se multiplican, no se suman. Entonces $8 \\cdot 4 = 32$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el valor de $\\log_3(27) - \\log_3(9)$?",
        "options": [
          "$\\log_3(3)$",
          "$1$",
          "$\\log_3(18)$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $\\log_3(27) - \\log_3(9) = \\log_3(27/9) = \\log_3(3) = 1$.",
        "retryFeedback": "Revisa: al restar logaritmos de la misma base, los argumentos se dividen: $27/9 = 3$, y $\\log_3(3)=1$."
      }
    ],
    "funSuccessMessages": [
      "¡Dale campeón! Los logaritmos ya son tus aliados.",
      "¡Impecable! Esa propiedad la dominas.",
      "¡Brillante! Así se simplifica con estilo."
    ],
    "funErrorMessages": [
      "Tranquilo, es un error común. Vuelve a revisar la propiedad del producto.",
      "No pasa nada, respira y recuerda: sumar logaritmos es multiplicar argumentos."
    ]
  }
};
