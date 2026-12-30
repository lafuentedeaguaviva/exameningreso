import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas "Cero Saltos" generadas con DeepSeek y auditadas para camp-mat-trigonometria.
 * Archivo modular autogenerado por scripts/generate-rich-math-lessons.mjs
 */
export const CAMP_MAT_TRIGONOMETRIA_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-mat-trig-radianes": {
    "topicId": "tema-mat-trig-radianes",
    "realWorldHook": "Cuando ves la hora en un reloj o mides un ángulo en una cancha de fútbol, usas grados. Pero cuando programas un videojuego, analizas una onda de sonido o estudias el movimiento de un satélite, las computadoras y los científicos usan radianes. En Bolivia, los ingenieros que diseñan puentes o sistemas de navegación GPS también necesitan convertir entre estas dos unidades para que todo funcione con precisión.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué existen dos formas de medir ángulos? Si $180^\\circ$ es media vuelta, ¿por qué dicen que eso es $\\pi$ radianes? ¡Me confunde un montón!",
      "profeExplain": "Imagina que mides una distancia: puedes usar metros o pies. Son dos monedas distintas para el mismo largo. Aquí, los grados y los radianes son dos monedas para medir giros: $180^\\circ$ y $\\pi$ rad son exactamente la misma media vuelta, solo que con distinto nombre.",
      "mateoAha": "¡Ah! Entonces $\\pi$ radianes no es una vuelta completa, ¡es solo media vuelta! Como $180^\\circ$. ¡Ya caigo!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ La equivalencia fundamental",
        "title": "Media vuelta = $180^\\circ$ = $\\pi$ radianes",
        "detail": "Un giro completo son $360^\\circ$. La mitad de ese giro son $180^\\circ$. En radianes, la mitad de un giro completo es $\\pi$ radianes. Por eso la **igualdad clave** es: $180^\\circ = \\pi\\ \\text{rad}$. Esta es la base de todas las conversiones."
      },
      {
        "badge": "2️⃣ De grados a radianes",
        "title": "Multiplicar por $\\frac{\\pi}{180^\\circ}$",
        "detail": "Para convertir grados a radianes, multiplicamos por la fracción $\\frac{\\pi}{180^\\circ}$. Esta fracción vale $1$ porque $\\pi\\ \\text{rad} = 180^\\circ$, así que no cambiamos el valor, solo la unidad. La regla es: $\\text{rad} = \\text{grados} \\cdot \\frac{\\pi}{180^\\circ}$."
      },
      {
        "badge": "3️⃣ De radianes a grados",
        "title": "Multiplicar por $\\frac{180^\\circ}{\\pi}$",
        "detail": "Para el camino inverso, multiplicamos por $\\frac{180^\\circ}{\\pi}$. Esta fracción también vale $1$ porque $180^\\circ = \\pi\\ \\text{rad}$. Así: $\\text{grados} = \\text{rad} \\cdot \\frac{180^\\circ}{\\pi}$. **Siempre** cancelamos las unidades para que quede la unidad deseada."
      },
      {
        "badge": "4️⃣ Simplificar la fracción",
        "title": "Reducir $\\frac{\\text{grados}}{180}$ antes de multiplicar por $\\pi$",
        "detail": "Cuando convertimos de grados a radianes, primero simplificamos la fracción $\\frac{\\text{grados}}{180}$. Por ejemplo, $\\frac{60}{180} = \\frac{1}{3}$. Luego multiplicamos por $\\pi$: $\\frac{1}{3} \\cdot \\pi = \\frac{\\pi}{3}$. Esto evita errores y deja la respuesta más limpia."
      },
      {
        "badge": "5️⃣ Verificación con la equivalencia",
        "title": "Comprobar que $180^\\circ = \\pi$ rad y $360^\\circ = 2\\pi$ rad",
        "detail": "Siempre podemos verificar: si convertimos $180^\\circ$ a radianes, $180 \\cdot \\frac{\\pi}{180} = \\pi$ rad. Si convertimos $360^\\circ$, $360 \\cdot \\frac{\\pi}{180} = 2\\pi$ rad. **Nunca** $\\pi$ rad es $360^\\circ$; $\\pi$ rad es $180^\\circ$. Esta verificación rápida evita la trampa más común."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Convertir $60^\\circ$ a radianes",
        "problemLatex": "Convierte $60^\\circ$ a radianes usando la regla $\\text{rad} = \\text{grados} \\cdot \\frac{\\pi}{180^\\circ}$.",
        "stepsLatex": [
          "Escribimos la fórmula: $\\text{rad} = 60^\\circ \\cdot \\frac{\\pi}{180^\\circ}$.",
          "Simplificamos la fracción $\\frac{60}{180}$: dividimos numerador y denominador entre $60$: $\\frac{60 \\div 60}{180 \\div 60} = \\frac{1}{3}$.",
          "Multiplicamos por $\\pi$: $\\frac{1}{3} \\cdot \\pi = \\frac{\\pi}{3}$ rad.",
          "Verificamos: $\\frac{\\pi}{3}$ rad es un tercio de $\\pi$ rad, que es un tercio de $180^\\circ$, o sea $60^\\circ$. ¡Correcto!"
        ],
        "finalAnswerLatex": "$60^\\circ = \\frac{\\pi}{3}\\ \\text{rad}$"
      },
      {
        "level": "EXAMEN",
        "title": "Convertir $150^\\circ$ a radianes y $\\frac{3\\pi}{4}$ rad a grados",
        "problemLatex": "a) Convierte $150^\\circ$ a radianes. b) Convierte $\\frac{3\\pi}{4}$ rad a grados. c) ¿Cuántos grados son $2\\pi$ rad?",
        "stepsLatex": [
          "a) Para $150^\\circ$: $\\text{rad} = 150^\\circ \\cdot \\frac{\\pi}{180^\\circ}$. Simplificamos $\\frac{150}{180}$ dividiendo entre $30$: $\\frac{150 \\div 30}{180 \\div 30} = \\frac{5}{6}$. Entonces $150^\\circ = \\frac{5\\pi}{6}$ rad.",
          "b) Para $\\frac{3\\pi}{4}$ rad: usamos $\\text{grados} = \\text{rad} \\cdot \\frac{180^\\circ}{\\pi}$. Entonces $\\frac{3\\pi}{4} \\cdot \\frac{180^\\circ}{\\pi}$. Cancelamos $\\pi$: $\\frac{3 \\cdot 180^\\circ}{4} = \\frac{540^\\circ}{4} = 135^\\circ$.",
          "c) Para $2\\pi$ rad: $2\\pi \\cdot \\frac{180^\\circ}{\\pi} = 2 \\cdot 180^\\circ = 360^\\circ$. Esto confirma que $2\\pi$ rad es una vuelta completa.",
          "Verificamos: $150^\\circ$ es $30^\\circ$ menos que $180^\\circ$, y $\\frac{5\\pi}{6}$ es $\\frac{\\pi}{6}$ menos que $\\pi$, o sea $30^\\circ$ menos. $\\frac{3\\pi}{4}$ rad es $135^\\circ$, que es $45^\\circ$ menos que $180^\\circ$. Todo coherente."
        ],
        "finalAnswerLatex": "a) $150^\\circ = \\frac{5\\pi}{6}\\ \\text{rad}$; b) $\\frac{3\\pi}{4}\\ \\text{rad} = 135^\\circ$; c) $2\\pi\\ \\text{rad} = 360^\\circ$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Creer que $\\pi$ rad = $360^\\circ$",
      "wrongLatex": "Convertir $90^\\circ$ a radianes usando $\\pi = 360^\\circ$: $90 \\cdot \\frac{\\pi}{360} = \\frac{\\pi}{4}$ rad. ¡Incorrecto! $\\frac{\\pi}{4}$ rad es $45^\\circ$, no $90^\\circ$.",
      "rightTitle": "Forma correcta: $\\pi$ rad = $180^\\circ$",
      "rightLatex": "Convertir $90^\\circ$ a radianes: $90 \\cdot \\frac{\\pi}{180} = \\frac{\\pi}{2}$ rad. Porque $\\frac{90}{180} = \\frac{1}{2}$, y $\\frac{1}{2}\\pi = \\frac{\\pi}{2}$ rad. Esto es correcto: $\\frac{\\pi}{2}$ rad = $90^\\circ$.",
      "whyItHappens": "Es común confundir $\\pi$ con una vuelta completa porque $\\pi$ aparece en fórmulas de círculos. Pero recuerda: **media vuelta** es $\\pi$ rad, no una vuelta completa. Una vuelta completa es $2\\pi$ rad. Para blindarte, memoriza: $180^\\circ = \\pi$ rad y $360^\\circ = 2\\pi$ rad. Siempre verifica con un ángulo conocido como $90^\\circ = \\frac{\\pi}{2}$ rad."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuántos grados son $\\pi$ radianes?",
      "options": [
        "$90^\\circ$",
        "$180^\\circ$",
        "$360^\\circ$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! $\\pi$ radianes equivalen a $180^\\circ$, que es media vuelta. ¡Muy bien!",
      "retryFeedback": "Casi. Recuerda: $\\pi$ radianes es media vuelta, no una vuelta completa. Una vuelta completa son $2\\pi$ radianes. ¿Cuántos grados es media vuelta?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Convierte $45^\\circ$ a radianes. ¿Cuál es el resultado?",
        "options": [
          "$\\frac{\\pi}{6}$ rad",
          "$\\frac{\\pi}{4}$ rad",
          "$\\frac{\\pi}{3}$ rad"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! $45^\\circ \\cdot \\frac{\\pi}{180^\\circ} = \\frac{45}{180}\\pi = \\frac{1}{4}\\pi = \\frac{\\pi}{4}$ rad. ¡Bien hecho!",
        "retryFeedback": "Revisa la simplificación: $\\frac{45}{180} = \\frac{1}{4}$. Entonces $45^\\circ = \\frac{\\pi}{4}$ rad. ¿Cuál opción coincide?"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la conversión entre grados y radianes.",
      "¡Excelente! $\\pi$ rad = $180^\\circ$ ya está grabado en tu mente.",
      "¡Muy bien! Sigue así, cada conversión es más fácil."
    ],
    "funErrorMessages": [
      "No te preocupes, es normal confundirse al principio. Recuerda: $\\pi$ rad = $180^\\circ$.",
      "Casi lo tienes. Revisa la fracción $\\frac{\\pi}{180}$ y simplifica con calma."
    ]
  },
  "tema-mat-trig-sohcahtoa": {
    "topicId": "tema-mat-trig-sohcahtoa",
    "realWorldHook": "Cuando un albañil en La Paz necesita saber cuánto mide una rampa para subir materiales, o cuando un topógrafo en Santa Cruz calcula la altura de un cerro usando solo la distancia y un ángulo, está usando SOHCAHTOA. También lo usas al calcular la inclinación de una escalera o al diseñar un techo a dos aguas.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces el cateto opuesto es el de abajo y otras veces el de arriba? ¡Me confundo cuando cambia el ángulo!",
      "profeExplain": "Imagina que el ángulo es una persona parada en el triángulo: el cateto opuesto es lo que tiene al frente, el adyacente es lo que tiene al costado, y la hipotenusa es el camino más largo. Si la persona se mueve a otro vértice, cambia lo que ve al frente y al costado.",
      "mateoAha": "¡Ah! Entonces primero ubico el ángulo y desde ahí miro quién está enfrente y quién al lado."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Identifica el ángulo de referencia",
        "title": "El ángulo $\\theta$ es el punto de partida",
        "detail": "Antes de hablar de catetos, **marca con un arco el ángulo agudo** que te dan o que quieres calcular. Ese ángulo será tu 'persona parada'. Sin este paso, todo lo demás es adivinar."
      },
      {
        "badge": "2️⃣ Reconoce los tres lados",
        "title": "Hipotenusa, cateto opuesto y cateto adyacente",
        "detail": "La **hipotenusa** es el lado más largo y siempre está frente al ángulo recto ($90^\\circ$). El **cateto opuesto** es el lado que no toca el ángulo $\\theta$ (está enfrente). El **cateto adyacente** es el lado que toca el ángulo $\\theta$ y no es la hipotenusa (está al costado)."
      },
      {
        "badge": "3️⃣ Aplica SOHCAHTOA",
        "title": "Las tres razones fundamentales",
        "detail": "**SOH**: $\\sin\\theta = \\frac{\\text{CO}}{\\text{H}}$. **CAH**: $\\cos\\theta = \\frac{\\text{CA}}{\\text{H}}$. **TOA**: $\\tan\\theta = \\frac{\\text{CO}}{\\text{CA}}$. Cada letra te dice qué dividir: Seno = Opuesto/Hipotenusa, Coseno = Adyacente/Hipotenusa, Tangente = Opuesto/Adyacente."
      },
      {
        "badge": "4️⃣ Sustituye y calcula",
        "title": "Reemplaza los valores y divide",
        "detail": "Escribe la razón, **sustituye los números** y realiza la división. Por ejemplo, si $\\text{CO}=3$ y $\\text{H}=5$, entonces $\\sin\\theta = \\frac{3}{5} = 0.6$. No olvides que el resultado es un número sin unidades (razón)."
      },
      {
        "badge": "5️⃣ Verifica con el ángulo",
        "title": "Comprueba que el valor tenga sentido",
        "detail": "El seno y el coseno de un ángulo agudo siempre están entre $0$ y $1$. La tangente puede ser mayor que $1$. Si obtienes $\\sin\\theta = 1.2$, algo anda mal: revisa qué lado tomaste como hipotenusa."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Calcular seno, coseno y tangente",
        "problemLatex": "En un triángulo rectángulo, el cateto opuesto al ángulo $\\theta$ mide $6\\,\\text{cm}$ y el cateto adyacente mide $8\\,\\text{cm}$. Calcula $\\sin\\theta$, $\\cos\\theta$ y $\\tan\\theta$.",
        "stepsLatex": [
          "Primero hallamos la hipotenusa con el teorema de Pitágoras: $H^2 = CO^2 + CA^2 = 6^2 + 8^2 = 36 + 64 = 100$, entonces $H = \\sqrt{100} = 10\\,\\text{cm}$.",
          "Seno: $\\sin\\theta = \\frac{CO}{H} = \\frac{6}{10} = 0.6$.",
          "Coseno: $\\cos\\theta = \\frac{CA}{H} = \\frac{8}{10} = 0.8$.",
          "Tangente: $\\tan\\theta = \\frac{CO}{CA} = \\frac{6}{8} = 0.75$."
        ],
        "finalAnswerLatex": "$\\sin\\theta = 0.6$, $\\cos\\theta = 0.8$, $\\tan\\theta = 0.75$."
      },
      {
        "level": "EXAMEN",
        "title": "Altura de una rampa con ángulo",
        "problemLatex": "Una rampa de acceso a un edificio en Cochabamba tiene una longitud de $5\\,\\text{m}$ (hipotenusa) y forma un ángulo de $30^\\circ$ con el suelo. ¿Qué altura alcanza la rampa? Usa $\\sin 30^\\circ = 0.5$.",
        "stepsLatex": [
          "Identificamos: el ángulo es $30^\\circ$, la hipotenusa es $5\\,\\text{m}$, y queremos la altura, que es el cateto opuesto al ángulo (está enfrente del ángulo).",
          "Usamos la razón que relaciona opuesto e hipotenusa: $\\sin\\theta = \\frac{CO}{H}$.",
          "Sustituimos: $\\sin 30^\\circ = \\frac{CO}{5}$. Como $\\sin 30^\\circ = 0.5$, queda $0.5 = \\frac{CO}{5}$.",
          "Despejamos $CO$: $CO = 0.5 \\times 5 = 2.5\\,\\text{m}$."
        ],
        "finalAnswerLatex": "La rampa alcanza una altura de $2.5\\,\\text{m}$."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: intercambiar opuesto y adyacente",
      "wrongLatex": "Si el ángulo cambia de posición, tomar $\\sin\\theta = \\frac{CA}{H}$ en lugar de $\\frac{CO}{H}$.",
      "rightTitle": "Forma correcta: identificar desde el ángulo",
      "rightLatex": "Siempre marcar el ángulo $\\theta$ y desde ahí: el lado que no toca es el opuesto, el que toca (sin ser hipotenusa) es el adyacente. Luego $\\sin\\theta = \\frac{CO}{H}$.",
      "whyItHappens": "Ocurre porque los catetos son fijos, pero 'opuesto' y 'adyacente' dependen del ángulo elegido. Para blindarte, dibuja el ángulo con un arco y señala con flechas: 'enfrente' y 'al lado'."
    },
    "miniCheck": {
      "prompt": "⚡ En un triángulo rectángulo, si el ángulo $\\theta$ está en la base, ¿cuál es el cateto opuesto?",
      "options": [
        "El lado que está al costado del ángulo $\\theta$.",
        "El lado que está enfrente del ángulo $\\theta$.",
        "La hipotenusa."
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! El cateto opuesto es el que está enfrente del ángulo $\\theta$, sin tocarlo.",
      "retryFeedback": "Casi. Recuerda: 'opuesto' significa enfrente. El lado que toca el ángulo (sin ser hipotenusa) es el adyacente."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si $\\text{CO}=4$ y $\\text{H}=5$, ¿cuánto vale $\\sin\\theta$?",
        "options": [
          "$0.8$",
          "$0.6$",
          "$1.25$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $\\sin\\theta = \\frac{4}{5} = 0.8$.",
        "retryFeedback": "Revisa: seno es opuesto sobre hipotenusa. Divide $4 \\div 5$."
      }
    ],
    "funSuccessMessages": [
      "¡SOHCAHTOA dominado!",
      "¡Razones trigonométricas a punto!",
      "¡Eres un crack de los triángulos!"
    ],
    "funErrorMessages": [
      "Tranquilo, revisa qué lado está enfrente del ángulo.",
      "Casi, recuerda: primero ubica el ángulo y luego los lados."
    ]
  },
  "tema-mat-trigonometria": {
    "topicId": "tema-mat-trigonometria",
    "realWorldHook": "Cuando construyes una rampa para subir una carretilla al mercado, o cuando un albañil calcula la inclinación de un techo en una casa de El Alto, aparecen ángulos de $30^\\circ$, $45^\\circ$ y $60^\\circ$. También en los exámenes de ingreso a la universidad, estos ángulos son los favoritos porque sus valores exactos se pueden escribir sin calculadora.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué tengo que memorizar $\\sin 30^\\circ = \\frac{1}{2}$ y $\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$? ¡Siempre los confundo!",
      "profeExplain": "Mira, Mateo: imagina que los ángulos notables son como los tres ingredientes de una salteña: el seno es el relleno (lo que va dentro) y el coseno es la masa (lo que lo envuelve). En $30^\\circ$, el relleno es pequeño ($\\frac{1}{2}$) y la masa es grande ($\\frac{\\sqrt{3}}{2}$). En $60^\\circ$ es al revés: el relleno es grande y la masa pequeña.",
      "mateoAha": "¡Ah! Entonces el seno crece con el ángulo y el coseno decrece. ¡Ya no los confundo!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ El triángulo equilátero partido",
        "title": "De un triángulo equilátero de lado $2$ obtenemos $30^\\circ$ y $60^\\circ$",
        "detail": "Dibuja un triángulo equilátero de lado $2$. Al trazar la altura, lo partimos en dos triángulos rectángulos iguales. La base de cada uno mide $1$ (mitad de $2$), la hipotenusa mide $2$ y la altura la calculamos con Pitágoras: $h^2 + 1^2 = 2^2 \\Rightarrow h^2 = 4 - 1 = 3 \\Rightarrow h = \\sqrt{3}$. Así aparecen los ángulos de $30^\\circ$ (mitad del ángulo de $60^\\circ$) y $60^\\circ$."
      },
      {
        "badge": "2️⃣ El triángulo isósceles rectángulo",
        "title": "De un cuadrado de lado $1$ obtenemos $45^\\circ$",
        "detail": "Toma un cuadrado de lado $1$ y traza su diagonal. Se forman dos triángulos rectángulos isósceles con catetos de $1$ y $1$. La hipotenusa es $d = \\sqrt{1^2 + 1^2} = \\sqrt{2}$. Los ángulos agudos son iguales, y como suman $90^\\circ$, cada uno mide $45^\\circ$."
      },
      {
        "badge": "3️⃣ Seno y coseno en el triángulo de $30^\\circ$ y $60^\\circ$",
        "title": "Definiciones: $\\sin = \\frac{\\text{opuesto}}{\\text{hipotenusa}}$, $\\cos = \\frac{\\text{adyacente}}{\\text{hipotenusa}}$",
        "detail": "En el triángulo con hipotenusa $2$, cateto corto $1$ y cateto largo $\\sqrt{3}$: para $30^\\circ$, el opuesto es $1$ y el adyacente es $\\sqrt{3}$. Entonces $\\sin 30^\\circ = \\frac{1}{2}$ y $\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$. Para $60^\\circ$, el opuesto es $\\sqrt{3}$ y el adyacente es $1$: $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$ y $\\cos 60^\\circ = \\frac{1}{2}$."
      },
      {
        "badge": "4️⃣ Seno y coseno en el triángulo de $45^\\circ$",
        "title": "En $45^\\circ$, opuesto y adyacente son iguales",
        "detail": "En el triángulo con catetos $1$ y $1$, hipotenusa $\\sqrt{2}$: para $45^\\circ$, el opuesto y el adyacente miden $1$. Así $\\sin 45^\\circ = \\frac{1}{\\sqrt{2}}$ y $\\cos 45^\\circ = \\frac{1}{\\sqrt{2}}$. Racionalizando (multiplicando arriba y abajo por $\\sqrt{2}$): $\\frac{1}{\\sqrt{2}} \\cdot \\frac{\\sqrt{2}}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$."
      },
      {
        "badge": "5️⃣ Tangente y el truco de las raíces",
        "title": "Tangente = seno / coseno, y el patrón $\\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}$",
        "detail": "La tangente se obtiene dividiendo: $\\tan 30^\\circ = \\frac{\\sin 30^\\circ}{\\cos 30^\\circ} = \\frac{1/2}{\\sqrt{3}/2} = \\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3}$; $\\tan 45^\\circ = \\frac{\\sqrt{2}/2}{\\sqrt{2}/2} = 1$; $\\tan 60^\\circ = \\frac{\\sqrt{3}/2}{1/2} = \\sqrt{3}$. Para recordar los senos: $\\sin 30^\\circ = \\frac{\\sqrt{1}}{2}$, $\\sin 45^\\circ = \\frac{\\sqrt{2}}{2}$, $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$. Los cosenos son los mismos valores al revés."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Calcular una expresión con ángulos notables",
        "problemLatex": "Calcula el valor exacto de $\\sin 30^\\circ + \\cos 60^\\circ$.",
        "stepsLatex": [
          "Recordamos: $\\sin 30^\\circ = \\frac{1}{2}$ y $\\cos 60^\\circ = \\frac{1}{2}$.",
          "Sumamos: $\\frac{1}{2} + \\frac{1}{2} = \\frac{1+1}{2} = \\frac{2}{2} = 1$."
        ],
        "finalAnswerLatex": "$1$"
      },
      {
        "level": "EXAMEN",
        "title": "Problema con trampa: confundir seno y coseno",
        "problemLatex": "Un estudiante afirma que $\\sin 30^\\circ = \\frac{\\sqrt{3}}{2}$. ¿Es correcto? Si no, calcula el valor correcto y explica el error.",
        "stepsLatex": [
          "El valor correcto es $\\sin 30^\\circ = \\frac{1}{2}$, porque en el triángulo de $30^\\circ$ el cateto opuesto mide $1$ y la hipotenusa $2$.",
          "El valor $\\frac{\\sqrt{3}}{2}$ corresponde a $\\cos 30^\\circ$ (cateto adyacente $\\sqrt{3}$ sobre hipotenusa $2$).",
          "Por tanto, el estudiante confundió seno con coseno. La afirmación es falsa.",
          "La respuesta correcta es $\\sin 30^\\circ = \\frac{1}{2}$."
        ],
        "finalAnswerLatex": "No es correcto; $\\sin 30^\\circ = \\frac{1}{2}$ y $\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir $\\sin 30^\\circ$ con $\\cos 30^\\circ$",
      "wrongLatex": "$\\sin 30^\\circ = \\frac{\\sqrt{3}}{2}$ (incorrecto)",
      "rightTitle": "Forma correcta",
      "rightLatex": "$\\sin 30^\\circ = \\frac{1}{2}$, $\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$",
      "whyItHappens": "Ocurre porque los valores se parecen y se memorizan sin entender el triángulo. Para blindarte, recuerda: en $30^\\circ$ el seno es pequeño ($\\frac{1}{2}$) y el coseno es grande ($\\frac{\\sqrt{3}}{2}$); en $60^\\circ$ es al revés. Dibuja siempre el triángulo de lados $1, \\sqrt{3}, 2$."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el valor exacto de $\\cos 45^\\circ$?",
      "options": [
        "$\\frac{1}{2}$",
        "$\\frac{\\sqrt{2}}{2}$",
        "$\\frac{\\sqrt{3}}{2}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! En el triángulo de $45^\\circ$, $\\cos 45^\\circ = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$.",
      "retryFeedback": "Casi. Recuerda que en $45^\\circ$ los catetos son iguales, entonces $\\cos 45^\\circ = \\frac{1}{\\sqrt{2}}$, que se racionaliza a $\\frac{\\sqrt{2}}{2}$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el valor de $\\tan 60^\\circ$?",
        "options": [
          "$\\frac{\\sqrt{3}}{3}$",
          "$\\sqrt{3}$",
          "$1$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $\\tan 60^\\circ = \\frac{\\sin 60^\\circ}{\\cos 60^\\circ} = \\frac{\\sqrt{3}/2}{1/2} = \\sqrt{3}$.",
        "retryFeedback": "Revisa: $\\tan 60^\\circ = \\frac{\\sqrt{3}/2}{1/2}$. Al dividir, el $2$ se cancela y queda $\\sqrt{3}$."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas los ángulos notables.",
      "¡Eso es! Los valores exactos son tu superpoder.",
      "¡Perfecto! Sigue así, sin calculadora."
    ],
    "funErrorMessages": [
      "No te preocupes, repasa el triángulo de $30^\\circ$ y $60^\\circ$.",
      "Casi lo tienes. Recuerda: seno crece, coseno decrece."
    ]
  },
  "tema-mat-trig-cuadrantes": {
    "topicId": "tema-mat-trig-cuadrantes",
    "realWorldHook": "Cuando un albañil en La Paz usa un nivel de burbuja o un topógrafo mide la inclinación de un terreno, los signos de seno y coseno le dicen si la pendiente sube o baja y si va hacia el este o el oeste. En los videojuegos, los signos de las coordenadas del círculo unitario controlan hacia dónde gira tu personaje. Hasta al pelar una salteña y girarla en la bandeja, los cuadrantes te dicen en qué dirección estás mirando.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces el coseno es negativo si el ángulo es positivo? Si el ángulo es 120°, que es positivo, ¿no debería ser todo positivo?",
      "profeExplain": "Imagina el círculo unitario como una cancha de fútbol vista desde arriba: el eje x es la línea de meta y el eje y es la línea central. El coseno es cuánto te mueves a la derecha (positivo) o a la izquierda (negativo) de la meta; el seno es cuánto te mueves hacia adelante (positivo) o hacia atrás (negativo). En el segundo cuadrante, aunque el ángulo sea positivo, estás a la izquierda de la meta, por eso el coseno es negativo.",
      "mateoAha": "¡Ah! Entonces el signo no depende de si el ángulo es positivo, sino de en qué lado de la cancha caigo. ¡Todas Sin TaCos!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ El círculo unitario",
        "title": "Coordenadas $(x, y) = (\\cos\\theta, \\sin\\theta)$",
        "detail": "Dibuja un círculo de radio 1 centrado en el origen $(0,0)$. Para cualquier ángulo $\\theta$ medido desde el eje $x$ positivo en sentido antihorario, el punto donde termina el ángulo tiene coordenadas $x = \\cos\\theta$ y $y = \\sin\\theta$. **El coseno es la coordenada horizontal** y **el seno es la coordenada vertical**. La tangente es $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$."
      },
      {
        "badge": "2️⃣ Los 4 cuadrantes",
        "title": "Signos de $x$ e $y$ en cada cuadrante",
        "detail": "El plano se divide en cuatro cuadrantes: I (arriba derecha), II (arriba izquierda), III (abajo izquierda), IV (abajo derecha). En el **Cuadrante I**: $x>0$, $y>0$. En el **II**: $x<0$, $y>0$. En el **III**: $x<0$, $y<0$. En el **IV**: $x>0$, $y<0$. Por lo tanto, los signos de coseno ($x$) y seno ($y$) cambian según el cuadrante."
      },
      {
        "badge": "3️⃣ La regla \"Todas Sin TaCos\"",
        "title": "Positivos por cuadrante: I = Todas, II = Seno, III = Tangente, IV = Coseno",
        "detail": "Memoriza la frase **\"Todas Sin TaCos\"** recorriendo los cuadrantes I → II → III → IV. En el **I** todas las funciones son positivas. En el **II** solo el **Seno** es positivo (coseno y tangente negativos). En el **III** solo la **Tangente** es positiva (seno y coseno negativos). En el **IV** solo el **Coseno** es positivo (seno y tangente negativos)."
      },
      {
        "badge": "4️⃣ Ejemplo en Cuadrante II",
        "title": "$120^\\circ$: $\\sin(120^\\circ) > 0$, $\\cos(120^\\circ) < 0$",
        "detail": "El ángulo $120^\\circ$ está entre $90^\\circ$ y $180^\\circ$, así que cae en el **Cuadrante II**. Allí $x<0$ y $y>0$. Por eso $\\cos(120^\\circ) = -\\frac{1}{2} < 0$ y $\\sin(120^\\circ) = \\frac{\\sqrt{3}}{2} > 0$. La tangente es $\\tan(120^\\circ) = \\frac{\\sin}{\\cos} = \\frac{\\sqrt{3}/2}{-1/2} = -\\sqrt{3} < 0$."
      },
      {
        "badge": "5️⃣ Cuidado con la tangente",
        "title": "$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$: signo según seno y coseno",
        "detail": "La tangente es positiva cuando seno y coseno tienen el **mismo signo** (Cuadrantes I y III) y negativa cuando tienen **signos opuestos** (Cuadrantes II y IV). En el Cuadrante III, seno y coseno son ambos negativos, así que su cociente es positivo. **No olvides**: en el Cuadrante II el coseno es negativo, por eso la tangente también es negativa."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Signos en Cuadrante III",
        "problemLatex": "Determina el signo de $\\sin(210^\\circ)$, $\\cos(210^\\circ)$ y $\\tan(210^\\circ)$.",
        "stepsLatex": [
          "El ángulo $210^\\circ$ está entre $180^\\circ$ y $270^\\circ$, por lo tanto está en el **Cuadrante III**.",
          "En el Cuadrante III, según \"Todas Sin TaCos\", solo la **Tangente** es positiva; seno y coseno son negativos.",
          "Entonces: $\\sin(210^\\circ) < 0$, $\\cos(210^\\circ) < 0$ y $\\tan(210^\\circ) > 0$.",
          "Verificación: $\\sin(210^\\circ) = -\\frac{1}{2}$, $\\cos(210^\\circ) = -\\frac{\\sqrt{3}}{2}$, $\\tan(210^\\circ) = \\frac{-1/2}{-\\sqrt{3}/2} = \\frac{1}{\\sqrt{3}} > 0$."
        ],
        "finalAnswerLatex": "$\\sin(210^\\circ) < 0$, $\\cos(210^\\circ) < 0$, $\\tan(210^\\circ) > 0$."
      },
      {
        "level": "EXAMEN",
        "title": "Problema con trampa: coseno en Cuadrante II",
        "problemLatex": "Si $\\theta$ está en el Cuadrante II y $\\sin\\theta = \\frac{3}{5}$, ¿cuál es el valor de $\\cos\\theta$ y $\\tan\\theta$?",
        "stepsLatex": [
          "Usamos la identidad pitagórica: $\\sin^2\\theta + \\cos^2\\theta = 1$.",
          "Sustituimos $\\sin\\theta = \\frac{3}{5}$: $\\left(\\frac{3}{5}\\right)^2 + \\cos^2\\theta = 1 \\Rightarrow \\frac{9}{25} + \\cos^2\\theta = 1$.",
          "Despejamos: $\\cos^2\\theta = 1 - \\frac{9}{25} = \\frac{16}{25}$, entonces $\\cos\\theta = \\pm\\frac{4}{5}$.",
          "Como $\\theta$ está en el Cuadrante II, el coseno es **negativo**: $\\cos\\theta = -\\frac{4}{5}$.",
          "Calculamos la tangente: $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{3/5}{-4/5} = -\\frac{3}{4}$."
        ],
        "finalAnswerLatex": "$\\cos\\theta = -\\frac{4}{5}$, $\\tan\\theta = -\\frac{3}{4}$."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: olvidar el signo negativo del coseno en Cuadrante II",
      "wrongLatex": "Si $\\sin\\theta = \\frac{3}{5}$ y $\\theta$ está en Cuadrante II, escribir $\\cos\\theta = \\frac{4}{5}$ (positivo).",
      "rightTitle": "Forma correcta",
      "rightLatex": "En Cuadrante II el coseno es negativo: $\\cos\\theta = -\\frac{4}{5}$.",
      "whyItHappens": "Olvidamos que el coseno es la coordenada $x$ y en el Cuadrante II $x$ es negativa. Para blindarte, dibuja siempre el círculo unitario y marca el cuadrante antes de calcular."
    },
    "miniCheck": {
      "prompt": "⚡ ¿En qué cuadrante el seno y el coseno son ambos negativos?",
      "options": [
        "Cuadrante I",
        "Cuadrante II",
        "Cuadrante III"
      ],
      "correctIndex": 2,
      "successFeedback": "¡Exacto! En el Cuadrante III, $x<0$ y $y<0$, por eso seno y coseno son negativos. La tangente es positiva.",
      "retryFeedback": "Casi. Recuerda: en el Cuadrante II el seno es positivo y el coseno negativo; en el III ambos son negativos. Revisa \"Todas Sin TaCos\"."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si $\\theta$ está en el Cuadrante IV, ¿qué función trigonométrica es positiva?",
        "options": [
          "Seno",
          "Coseno",
          "Tangente"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! En el Cuadrante IV solo el coseno es positivo (\"TaCos\" termina en Cos).",
        "retryFeedback": "Piensa en la frase: en el Cuadrante IV la única positiva es la que empieza con C... ¡Coseno!"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas los signos en los cuadrantes.",
      "¡Eso es! \"Todas Sin TaCos\" funciona de maravilla.",
      "¡Perfecto! Ahora puedes ubicar cualquier ángulo en el círculo unitario."
    ],
    "funErrorMessages": [
      "No te preocupes, es común olvidar el signo. Vuelve a dibujar el círculo y marca el cuadrante.",
      "Casi lo tienes. Recuerda: el coseno es la coordenada horizontal; en los cuadrantes II y III es negativa."
    ]
  }
};
