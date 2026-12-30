import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas "Cero Saltos" generadas con DeepSeek y auditadas para camp-mat-trig-2.
 * Archivo modular autogenerado por scripts/generate-rich-math-lessons.mjs
 */
export const CAMP_MAT_TRIG_2_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-mat-trig2-identidad": {
    "topicId": "tema-mat-trig2-identidad",
    "realWorldHook": "Cuando un carpintero en Santa Cruz corta una rampa para una puerta, o cuando un estudiante de La Paz ajusta la inclinación de una antena parabólica, necesita saber cuánto mide un lado del triángulo rectángulo conociendo solo otro lado y la hipotenusa. La identidad pitagórica $\\sin^2\\theta + \\cos^2\\theta = 1$ es la herramienta que permite calcular esa medida sin medir directamente, usando solo una razón trigonométrica.",
    "comic": {
      "mateoAsk": "Profe, si sé que $\\sin\\theta = 3/5$, ¿por qué no puedo simplemente restar $1 - 3/5 = 2/5$ para hallar el coseno? ¿No que la identidad dice que suman 1?",
      "profeExplain": "Imagina que tienes una escalera de 5 metros apoyada en una pared. El seno es la altura que alcanza (3 m) y el coseno es la distancia del pie de la escalera a la pared. La identidad pitagórica es el teorema de Pitágoras: $3^2 + 4^2 = 5^2$. Si divides todo entre $5^2$, obtienes $(3/5)^2 + (4/5)^2 = 1$. Por eso hay que elevar al cuadrado antes de restar, ¡no es una simple resta!",
      "mateoAha": "¡Ah! Entonces $\\sin^2\\theta$ es como el área de un cuadrado de lado $\\sin\\theta$, no el seno a secas. ¡Tengo que elevar al cuadrado primero!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ La identidad madre",
        "title": "De Pitágoras al círculo unitario: $\\sin^2\\theta + \\cos^2\\theta = 1$",
        "detail": "En un triángulo rectángulo con hipotenusa $1$, los catetos miden $\\sin\\theta$ y $\\cos\\theta$. Por Pitágoras: $(\\sin\\theta)^2 + (\\cos\\theta)^2 = 1^2$. Escribimos $\\sin^2\\theta$ para abreviar $(\\sin\\theta)^2$. **Esta es la identidad fundamental**."
      },
      {
        "badge": "2️⃣ Despejar el coseno",
        "title": "Si conoces $\\sin\\theta$, entonces $\\cos\\theta = \\sqrt{1 - \\sin^2\\theta}$",
        "detail": "De $\\sin^2\\theta + \\cos^2\\theta = 1$, restamos $\\sin^2\\theta$ a ambos lados: $\\cos^2\\theta = 1 - \\sin^2\\theta$. Luego sacamos raíz cuadrada: $\\cos\\theta = \\pm\\sqrt{1 - \\sin^2\\theta}$. **El signo depende del cuadrante**, pero en ángulos agudos (0° a 90°) el coseno es positivo."
      },
      {
        "badge": "3️⃣ Despejar el seno",
        "title": "Si conoces $\\cos\\theta$, entonces $\\sin\\theta = \\sqrt{1 - \\cos^2\\theta}$",
        "detail": "Análogamente, de $\\sin^2\\theta + \\cos^2\\theta = 1$ restamos $\\cos^2\\theta$: $\\sin^2\\theta = 1 - \\cos^2\\theta$. Sacando raíz: $\\sin\\theta = \\pm\\sqrt{1 - \\cos^2\\theta}$. **Otra vez, el signo se decide según el cuadrante**; para ángulos agudos, positivo."
      },
      {
        "badge": "4️⃣ El error común: no elevar al cuadrado",
        "title": "¡Cuidado! $\\sin^2\\theta$ no es $\\sin\\theta$",
        "detail": "Si $\\sin\\theta = 3/5$, **primero eleva al cuadrado**: $(3/5)^2 = 9/25$. Luego resta de 1: $1 - 9/25 = 16/25$. Finalmente saca raíz: $\\sqrt{16/25} = 4/5$. **Nunca hagas $1 - 3/5$ directamente**, porque estarías mezclando el seno con su cuadrado."
      },
      {
        "badge": "5️⃣ Verificación con ternas pitagóricas",
        "title": "Las ternas 3-4-5 y 5-12-13 son atajos",
        "detail": "Si $\\sin\\theta = 3/5$, el cateto opuesto es 3 y la hipotenusa 5. Por Pitágoras, el cateto adyacente es $\\sqrt{5^2 - 3^2} = \\sqrt{25 - 9} = \\sqrt{16} = 4$. Entonces $\\cos\\theta = 4/5$. **Las ternas pitagóricas te dan la respuesta sin calcular raíces**."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Hallar coseno con seno conocido",
        "problemLatex": "Si $\\sin\\theta = \\frac{3}{5}$ y $\\theta$ es agudo, halla $\\cos\\theta$.",
        "stepsLatex": [
          "Partimos de la identidad: $\\sin^2\\theta + \\cos^2\\theta = 1$.",
          "Sustituimos $\\sin\\theta = \\frac{3}{5}$: $\\left(\\frac{3}{5}\\right)^2 + \\cos^2\\theta = 1$.",
          "Elevamos al cuadrado: $\\frac{9}{25} + \\cos^2\\theta = 1$.",
          "Despejamos: $\\cos^2\\theta = 1 - \\frac{9}{25} = \\frac{25}{25} - \\frac{9}{25} = \\frac{16}{25}$.",
          "Sacamos raíz cuadrada: $\\cos\\theta = \\sqrt{\\frac{16}{25}} = \\frac{4}{5}$ (positivo porque $\\theta$ es agudo)."
        ],
        "finalAnswerLatex": "$\\cos\\theta = \\frac{4}{5}$"
      },
      {
        "level": "EXAMEN",
        "title": "Problema aplicado con trampa de cuadrante",
        "problemLatex": "En un triángulo rectángulo, $\\cos\\theta = \\frac{5}{13}$ y $\\theta$ está en el segundo cuadrante. Halla $\\sin\\theta$ y verifica la identidad.",
        "stepsLatex": [
          "Usamos $\\sin^2\\theta = 1 - \\cos^2\\theta$.",
          "Sustituimos $\\cos\\theta = \\frac{5}{13}$: $\\sin^2\\theta = 1 - \\left(\\frac{5}{13}\\right)^2 = 1 - \\frac{25}{169}$.",
          "Restamos: $1 = \\frac{169}{169}$, entonces $\\sin^2\\theta = \\frac{169}{169} - \\frac{25}{169} = \\frac{144}{169}$.",
          "Raíz cuadrada: $\\sin\\theta = \\pm\\sqrt{\\frac{144}{169}} = \\pm\\frac{12}{13}$. En el segundo cuadrante, el seno es positivo, así que $\\sin\\theta = \\frac{12}{13}$.",
          "Verificación: $\\sin^2\\theta + \\cos^2\\theta = \\left(\\frac{12}{13}\\right)^2 + \\left(\\frac{5}{13}\\right)^2 = \\frac{144}{169} + \\frac{25}{169} = \\frac{169}{169} = 1$. ✓"
        ],
        "finalAnswerLatex": "$\\sin\\theta = \\frac{12}{13}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: restar sin elevar al cuadrado",
      "wrongLatex": "Si $\\sin\\theta = \\frac{3}{5}$, hacer $\\cos\\theta = 1 - \\frac{3}{5} = \\frac{2}{5}$ (¡INCORRECTO!).",
      "rightTitle": "Forma correcta: elevar, restar y sacar raíz",
      "rightLatex": "$\\cos\\theta = \\sqrt{1 - \\left(\\frac{3}{5}\\right)^2} = \\sqrt{1 - \\frac{9}{25}} = \\sqrt{\\frac{16}{25}} = \\frac{4}{5}$.",
      "whyItHappens": "El error surge de olvidar que la identidad involucra $\\sin^2\\theta$, no $\\sin\\theta$. Para blindarte, **siempre escribe el cuadrado primero** y verifica con una terna pitagórica conocida (3-4-5, 5-12-13)."
    },
    "miniCheck": {
      "prompt": "⚡ Si $\\sin\\theta = \\frac{5}{13}$ y $\\theta$ es agudo, ¿cuál es $\\cos\\theta$?",
      "options": [
        "$\\frac{12}{13}$",
        "$\\frac{8}{13}$",
        "$\\frac{5}{12}$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! $\\cos\\theta = \\sqrt{1 - (5/13)^2} = \\sqrt{1 - 25/169} = \\sqrt{144/169} = 12/13$. La terna 5-12-13 te lo confirma.",
      "retryFeedback": "Casi. Recuerda elevar al cuadrado: $(5/13)^2 = 25/169$, luego $1 - 25/169 = 144/169$, y la raíz es $12/13$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si $\\cos\\theta = \\frac{8}{17}$ y $\\theta$ es agudo, ¿cuánto vale $\\sin\\theta$?",
        "options": [
          "$\\frac{15}{17}$",
          "$\\frac{9}{17}$",
          "$\\frac{8}{15}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $\\sin\\theta = \\sqrt{1 - (8/17)^2} = \\sqrt{1 - 64/289} = \\sqrt{225/289} = 15/17$. Terna 8-15-17.",
        "retryFeedback": "Revisa: $(8/17)^2 = 64/289$, entonces $1 - 64/289 = 225/289$, y $\\sqrt{225/289} = 15/17$."
      }
    ],
    "funSuccessMessages": [
      "¡Identidad dominada! Ya puedes hallar seno o coseno con un solo dato.",
      "¡Excelente! Las ternas pitagóricas son tus aliadas.",
      "¡Cero saltos! Cada paso bien calculado."
    ],
    "funErrorMessages": [
      "Tranquilo, es común olvidar el cuadrado. Revisa el paso 4: eleva antes de restar.",
      "No pasa nada. Vuelve a la identidad: $\\sin^2\\theta + \\cos^2\\theta = 1$ y despeja con calma."
    ]
  },
  "tema-mat-trig2-ley-senos": {
    "topicId": "tema-mat-trig2-ley-senos",
    "realWorldHook": "Cuando un topógrafo en Bolivia necesita medir el ancho de un río sin cruzarlo, forma un triángulo con dos puntos en la orilla y un punto en la otra orilla, y usa la Ley de Senos para calcular la distancia inaccesible. También se usa para calcular la altura de una montaña o la distancia entre dos ciudades en un mapa, conociendo ángulos y una distancia base.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué no puedo usar el teorema de Pitágoras para resolver cualquier triángulo? ¿No basta con saber que la suma de ángulos es 180°?",
      "profeExplain": "Pitágoras solo funciona en triángulos rectángulos, como una cancha de fútbol con esquina recta. La Ley de Senos es como una regla universal: en cualquier triángulo, cada lado es proporcional al seno de su ángulo opuesto, como si cada lado 'hablara' con su ángulo frente a él.",
      "mateoAha": "¡Ah! Entonces si conozco un lado y su ángulo opuesto, puedo encontrar los otros lados usando esa proporción."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ La regla de oro",
        "title": "Ley de Senos: $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$",
        "detail": "En **cualquier triángulo** (no solo rectángulos), si llamamos $a, b, c$ a los lados y $A, B, C$ a los ángulos **opuestos** respectivos, entonces cada lado dividido entre el seno de su ángulo opuesto da el mismo valor. Esta constante es el diámetro de la circunferencia circunscrita, pero eso no lo necesitamos ahora. Lo importante: **lado y ángulo deben estar enfrentados**."
      },
      {
        "badge": "2️⃣ Identificar pares correctos",
        "title": "Cada lado con su ángulo OPUESTO",
        "detail": "Para usar la ley, debemos emparejar correctamente: el lado $a$ está frente al ángulo $A$, el lado $b$ frente a $B$, y $c$ frente a $C$. **Nunca** emparejes un lado con un ángulo adyacente (que comparte un vértice con el lado). Por ejemplo, en un triángulo con vértices $A, B, C$, el lado $a$ es el segmento $BC$, opuesto a $A$."
      },
      {
        "badge": "3️⃣ Conocer senos de ángulos comunes",
        "title": "Valores que debes recordar: $\\sin 30^\\circ = 0.5$, $\\sin 90^\\circ = 1$, $\\sin 45^\\circ \\approx 0.707$",
        "detail": "Para aplicar la ley, necesitas calcular senos. Los más usados: $\\sin 30^\\circ = \\frac{1}{2} = 0.5$, $\\sin 45^\\circ = \\frac{\\sqrt{2}}{2} \\approx 0.707$, $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2} \\approx 0.866$, $\\sin 90^\\circ = 1$. Si el ángulo no es común, usa calculadora en modo grados (DEG)."
      },
      {
        "badge": "4️⃣ Resolver para un lado desconocido",
        "title": "Despejar la incógnita: $b = \\frac{a \\cdot \\sin B}{\\sin A}$",
        "detail": "Si conocemos $a, A$ y $B$, y queremos $b$, partimos de $\\frac{a}{\\sin A} = \\frac{b}{\\sin B}$. Multiplicamos ambos lados por $\\sin B$: $b = \\frac{a \\cdot \\sin B}{\\sin A}$. **Siempre multiplica cruzado con cuidado**: $a \\cdot \\sin B = b \\cdot \\sin A$, luego despeja $b$."
      },
      {
        "badge": "5️⃣ Resolver para un ángulo desconocido",
        "title": "Despejar el ángulo: $\\sin B = \\frac{b \\cdot \\sin A}{a}$",
        "detail": "Si conocemos $a, A$ y $b$, y queremos $B$, de $\\frac{a}{\\sin A} = \\frac{b}{\\sin B}$ multiplicamos cruzado: $a \\cdot \\sin B = b \\cdot \\sin A$, entonces $\\sin B = \\frac{b \\cdot \\sin A}{a}$. Luego usamos la función inversa $\\sin^{-1}$ (arcoseno) para hallar $B$. **Ojo**: la calculadora debe estar en grados."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Encontrar un lado con Ley de Senos",
        "problemLatex": "En el triángulo $ABC$, se conocen $a = 8$, $A = 30^\\circ$ y $B = 90^\\circ$. Halla el lado $b$.",
        "stepsLatex": [
          "Identificamos los pares: lado $a=8$ con ángulo opuesto $A=30^\\circ$; lado $b$ con ángulo opuesto $B=90^\\circ$.",
          "Aplicamos la Ley de Senos: $\\frac{a}{\\sin A} = \\frac{b}{\\sin B}$.",
          "Sustituimos: $\\frac{8}{\\sin 30^\\circ} = \\frac{b}{\\sin 90^\\circ}$.",
          "Calculamos los senos: $\\sin 30^\\circ = 0.5$, $\\sin 90^\\circ = 1$.",
          "Entonces: $\\frac{8}{0.5} = \\frac{b}{1}$. Como $8 \\div 0.5 = 16$, queda $16 = b$.",
          "Por lo tanto, $b = 16$."
        ],
        "finalAnswerLatex": "$b = 16$"
      },
      {
        "level": "EXAMEN",
        "title": "Problema aplicado con trampa de emparejamiento",
        "problemLatex": "Un topógrafo en Bolivia quiere medir la distancia entre dos puntos $A$ y $B$ en lados opuestos de un río. Desde un punto $C$ en una orilla, mide el ángulo $\\angle ACB = 60^\\circ$ y la distancia $AC = 50$ m. Si el ángulo $\\angle BAC = 45^\\circ$, ¿cuál es la distancia $AB$? (Nota: el lado $AB$ es opuesto al ángulo $C$).",
        "stepsLatex": [
          "Dibujamos el triángulo $ABC$: $AC = 50$ m (lado $b$), ángulo en $C$ = $60^\\circ$ (opuesto al lado $c = AB$), ángulo en $A$ = $45^\\circ$ (opuesto al lado $a = BC$).",
          "Cuidado: el lado $AC$ es opuesto al ángulo $B$, no al $A$ ni al $C$. Entonces $b = 50$ y $B$ es el ángulo en $B$.",
          "Primero hallamos el ángulo $B$: suma de ángulos $= 180^\\circ$, entonces $B = 180^\\circ - 60^\\circ - 45^\\circ = 75^\\circ$.",
          "Ahora emparejamos correctamente: queremos $c = AB$, opuesto a $C = 60^\\circ$. Conocemos $b = AC = 50$, opuesto a $B = 75^\\circ$.",
          "Aplicamos Ley de Senos: $\\frac{b}{\\sin B} = \\frac{c}{\\sin C}$.",
          "Sustituimos: $\\frac{50}{\\sin 75^\\circ} = \\frac{c}{\\sin 60^\\circ}$.",
          "Calculamos senos: $\\sin 75^\\circ \\approx 0.9659$, $\\sin 60^\\circ \\approx 0.8660$.",
          "Entonces: $\\frac{50}{0.9659} \\approx 51.765 = \\frac{c}{0.8660}$.",
          "Multiplicamos: $c = 51.765 \\times 0.8660 \\approx 44.83$ m.",
          "Por lo tanto, la distancia $AB \\approx 44.83$ m."
        ],
        "finalAnswerLatex": "$AB \\approx 44.83\\ \\text{m}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: emparejar lado con ángulo adyacente",
      "wrongLatex": "En el triángulo con $a=8$, $A=30^\\circ$, $B=90^\\circ$, alguien podría escribir $\\frac{8}{\\sin 90^\\circ} = \\frac{b}{\\sin 30^\\circ}$ (emparejando $a$ con $B$ en lugar de $A$).",
      "rightTitle": "Forma correcta: lado con su ángulo opuesto",
      "rightLatex": "$\\frac{8}{\\sin 30^\\circ} = \\frac{b}{\\sin 90^\\circ} \\Rightarrow \\frac{8}{0.5} = \\frac{b}{1} \\Rightarrow b = 16$.",
      "whyItHappens": "Es fácil confundirse porque los ángulos y lados están cerca en el dibujo. Para blindarte, **siempre marca con un color** el lado y su ángulo opuesto (el que está enfrente, no el que comparte vértice). Antes de aplicar la fórmula, escribe la pareja: 'lado $a$ ↔ ángulo $A$'."
    },
    "miniCheck": {
      "prompt": "⚡ En un triángulo, el lado $a$ está opuesto al ángulo $A$. Si $a=10$ y $A=30^\\circ$, ¿cuál es el valor de $\\frac{a}{\\sin A}$?",
      "options": [
        "$5$",
        "$10$",
        "$20$"
      ],
      "correctIndex": 2,
      "successFeedback": "¡Correcto! $\\frac{10}{\\sin 30^\\circ} = \\frac{10}{0.5} = 20$. Esa es la constante de proporcionalidad.",
      "retryFeedback": "Casi. Recuerda que $\\sin 30^\\circ = 0.5$. Entonces $10 \\div 0.5 = 20$. ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si en un triángulo $\\frac{a}{\\sin A} = 12$ y $\\sin B = 0.8$, ¿cuánto vale el lado $b$?",
        "options": [
          "$b = 9.6$",
          "$b = 12$",
          "$b = 15$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $b = 12 \\cdot \\sin B = 12 \\times 0.8 = 9.6$.",
        "retryFeedback": "Revisa: la constante es 12, entonces $b = 12 \\cdot \\sin B$. Multiplica $12 \\times 0.8 = 9.6$."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! La Ley de Senos ya no tiene secretos para ti.",
      "¡Gran trabajo! Estás dominando las proporciones en triángulos.",
      "¡Sigue así! Cada paso te acerca a resolver cualquier triángulo."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundir los pares. Revisa que el lado y el ángulo estén opuestos.",
      "¡Ánimo! Vuelve a dibujar el triángulo y marca los ángulos opuestos antes de aplicar la fórmula."
    ]
  },
  "tema-mat-trig2-ley-cosenos": {
    "topicId": "tema-mat-trig2-ley-cosenos",
    "realWorldHook": "En Bolivia, cuando un topógrafo mide un terreno triangular desde dos esquinas y el ángulo entre ellas, usa la Ley de Cosenos para calcular el tercer lado sin cruzar el terreno. También la usan los carpinteros al construir techos inclinados o los estudiantes al resolver problemas de navegación en los ríos.",
    "comic": {
      "mateoAsk": "Profe, si conozco dos lados y el ángulo entre ellos, ¿por qué no puedo usar simplemente Pitágoras?",
      "profeExplain": "Pitágoras solo funciona cuando el ángulo es de $90^\\circ$. La Ley de Cosenos es como Pitágoras pero con un descuento o recargo: el término $-2ab\\cos C$ ajusta el resultado según cuánto se aleje el ángulo de $90^\\circ$.",
      "mateoAha": "¡Ah! Entonces si el ángulo es de $60^\\circ$, el coseno es $0.5$ y resto ese ajuste. Si es de $120^\\circ$, el coseno es negativo y sumo. ¡Tiene sentido!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Fórmula clave",
        "title": "Ley de Cosenos: $c^2 = a^2 + b^2 - 2ab\\cos C$",
        "detail": "El lado $c$ es el que está **opuesto** al ángulo $C$. Los lados $a$ y $b$ son los que forman el ángulo $C$. Si $C=90^\\circ$, $\\cos 90^\\circ=0$ y la fórmula se reduce a $c^2=a^2+b^2$ (Pitágoras)."
      },
      {
        "badge": "2️⃣ Identificar datos",
        "title": "Reconocer lados y ángulo entre ellos (LAL)",
        "detail": "Debes tener **dos lados y el ángulo comprendido** entre ellos. Por ejemplo, si $a=3$, $b=8$ y $C=60^\\circ$, entonces $C$ es el ángulo entre $a$ y $b$, y $c$ es el lado opuesto a $C$."
      },
      {
        "badge": "3️⃣ Calcular el coseno",
        "title": "Evaluar $\\cos C$ con calculadora o valores notables",
        "detail": "Para ángulos comunes: $\\cos 60^\\circ=0.5$, $\\cos 120^\\circ=-0.5$, $\\cos 45^\\circ\\approx0.707$. **Cuidado con el signo**: si $C>90^\\circ$, el coseno es negativo y el término $-2ab\\cos C$ se vuelve positivo."
      },
      {
        "badge": "4️⃣ Sustituir y operar",
        "title": "Reemplazar en la fórmula y hacer las multiplicaciones",
        "detail": "Primero calcula $a^2$ y $b^2$, luego $2ab\\cos C$. **No olvides la raíz cuadrada al final** para obtener $c$, no $c^2$."
      },
      {
        "badge": "5️⃣ Verificar con Pitágoras",
        "title": "Si $C=90^\\circ$, la fórmula debe dar $c^2=a^2+b^2$",
        "detail": "Usa este caso como **prueba rápida** de que estás aplicando bien la fórmula. Si $C=90^\\circ$ y no obtienes Pitágoras, revisa signos o datos."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico con ángulo de $60^\\circ$",
        "problemLatex": "Dados $a=3$, $b=8$ y $C=60^\\circ$, halla el lado $c$.",
        "stepsLatex": [
          "Identificamos: $a=3$, $b=8$, $C=60^\\circ$. El lado opuesto es $c$.",
          "Aplicamos la fórmula: $c^2 = a^2 + b^2 - 2ab\\cos C$.",
          "Sustituimos: $c^2 = 3^2 + 8^2 - 2(3)(8)\\cos 60^\\circ$.",
          "Calculamos: $3^2=9$, $8^2=64$, $\\cos 60^\\circ=0.5$.",
          "Entonces: $c^2 = 9 + 64 - 2(3)(8)(0.5) = 73 - 24 = 49$.",
          "Sacamos raíz cuadrada: $c = \\sqrt{49} = 7$."
        ],
        "finalAnswerLatex": "$c = 7$"
      },
      {
        "level": "EXAMEN",
        "title": "Problema con ángulo obtuso y trampa de signo",
        "problemLatex": "En un terreno triangular, dos lados miden $5\\,\\text{m}$ y $7\\,\\text{m}$ y el ángulo entre ellos es de $120^\\circ$. ¿Cuánto mide el tercer lado?",
        "stepsLatex": [
          "Datos: $a=5$, $b=7$, $C=120^\\circ$. Buscamos $c$ (lado opuesto a $C$).",
          "Fórmula: $c^2 = a^2 + b^2 - 2ab\\cos C$.",
          "Sustituimos: $c^2 = 5^2 + 7^2 - 2(5)(7)\\cos 120^\\circ$.",
          "Calculamos: $5^2=25$, $7^2=49$, $\\cos 120^\\circ = -0.5$.",
          "Entonces: $c^2 = 25 + 49 - 2(5)(7)(-0.5) = 74 + 35 = 109$.",
          "Raíz cuadrada: $c = \\sqrt{109} \\approx 10.44\\,\\text{m}$."
        ],
        "finalAnswerLatex": "$c \\approx 10.44\\,\\text{m}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: olvidar la raíz cuadrada",
      "wrongLatex": "Calcular $c^2=49$ y responder $c=49$ (en vez de $c=7$).",
      "rightTitle": "Forma correcta",
      "rightLatex": "Después de obtener $c^2=49$, aplicar $c=\\sqrt{49}=7$.",
      "whyItHappens": "La fórmula da $c^2$, no $c$. Es común emocionarse con el resultado y olvidar el último paso. **Blindaje**: escribe siempre $c=\\sqrt{\\text{resultado}}$ como paso obligatorio."
    },
    "miniCheck": {
      "prompt": "⚡ Si $C=90^\\circ$, ¿qué término desaparece en la Ley de Cosenos?",
      "options": [
        "$a^2$",
        "$-2ab\\cos C$",
        "$b^2$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Como $\\cos 90^\\circ=0$, el término $-2ab\\cos C$ se anula y queda $c^2=a^2+b^2$ (Pitágoras).",
      "retryFeedback": "Casi. Recuerda que $\\cos 90^\\circ=0$, así que el término que contiene $\\cos C$ es el que desaparece."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ En la Ley de Cosenos, si $C=120^\\circ$, ¿el término $-2ab\\cos C$ se suma o se resta?",
        "options": [
          "Se resta porque $\\cos 120^\\circ$ es positivo",
          "Se suma porque $\\cos 120^\\circ$ es negativo",
          "No se altera"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $\\cos 120^\\circ=-0.5$, entonces $-2ab(-0.5)=+ab$, se suma.",
        "retryFeedback": "Pista: $\\cos 120^\\circ$ es negativo. Al multiplicar por $-2ab$, el signo cambia y se suma."
      }
    ],
    "funSuccessMessages": [
      "¡Crack! La Ley de Cosenos ya es tu aliada.",
      "¡Excelente! Ese ajuste con el coseno lo dominas.",
      "¡Genial! Ahora puedes medir terrenos sin cruzar el río."
    ],
    "funErrorMessages": [
      "Tranquilo, revisa el signo del coseno y la raíz cuadrada final.",
      "Casi. Recuerda: la fórmula da $c^2$, no $c$. ¡Saca la raíz!"
    ]
  },
  "tema-mat-trig2-alturas": {
    "topicId": "tema-mat-trig2-alturas",
    "realWorldHook": "Cuando quieres saber la altura de un edificio en La Paz o de un árbol en el campo, no necesitas subir con una cinta métrica: basta con medir la distancia horizontal desde donde estás y el ángulo de elevación con un teodolito o una app. Con la tangente, calculas la altura en segundos.",
    "comic": {
      "mateoAsk": "Profe, si estoy a 15 metros de un edificio y veo la cima con un ángulo de 45°, ¿cómo sé la altura sin subir? ¿Uso seno, coseno o tangente?",
      "profeExplain": "Imagina que el edificio y tu sombra forman un triángulo rectángulo: la distancia horizontal es un cateto y la altura es el otro. La tangente es la razón que conecta directamente esos dos catetos: $\\tan(\\theta) = \\frac{\\text{altura}}{\\text{distancia}}$. A 45°, la tangente vale 1, así que altura y distancia son iguales.",
      "mateoAha": "¡Ah! Entonces la tangente es como el puente entre lo que mido en el suelo y lo que quiero saber arriba."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Identifica el triángulo rectángulo",
        "title": "Dibuja el escenario y marca los catetos",
        "detail": "Coloca un punto en el suelo (tu posición) y otro en la base del edificio. La **distancia horizontal** $d$ es el cateto adyacente al ángulo de elevación $\\theta$. La **altura** $h$ es el cateto opuesto. La línea de visión hasta la cima es la hipotenusa. El ángulo $\\theta$ se mide desde la horizontal hacia arriba."
      },
      {
        "badge": "2️⃣ Elige la razón trigonométrica correcta",
        "title": "Tangente: $\\tan(\\theta) = \\frac{\\text{opuesto}}{\\text{adyacente}}$",
        "detail": "Como conocemos la distancia horizontal (adyacente) y queremos la altura (opuesto), usamos **tangente**. Seno relaciona opuesto con hipotenusa; coseno relaciona adyacente con hipotenusa. Si no conoces la hipotenusa, no uses seno ni coseno."
      },
      {
        "badge": "3️⃣ Despeja la altura",
        "title": "$h = d \\cdot \\tan(\\theta)$",
        "detail": "Partimos de $\\tan(\\theta) = \\frac{h}{d}$. Multiplicamos ambos lados por $d$: $d \\cdot \\tan(\\theta) = h$. Así, **la altura es la distancia horizontal multiplicada por la tangente del ángulo**."
      },
      {
        "badge": "4️⃣ Calcula la tangente del ángulo",
        "title": "Usa calculadora en grados o valores notables",
        "detail": "Asegúrate de que tu calculadora esté en **grados** (DEG). Valores clave: $\\tan(45^\\circ)=1$, $\\tan(30^\\circ)=\\frac{\\sqrt{3}}{3}\\approx 0.577$, $\\tan(60^\\circ)=\\sqrt{3}\\approx 1.732$. Para ángulos no notables, usa la tecla $\\tan$."
      },
      {
        "badge": "5️⃣ Multiplica y verifica unidades",
        "title": "Multiplica distancia por tangente",
        "detail": "Sustituye $d$ y $\\tan(\\theta)$ en $h = d \\cdot \\tan(\\theta)$. La tangente no tiene unidades, así que la altura queda en las mismas unidades que la distancia (metros, por ejemplo). **Revisa que el resultado sea razonable**: si el ángulo es menor a 45°, la altura será menor que la distancia; si es mayor, será mayor."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Altura de un árbol con ángulo de 45°",
        "problemLatex": "Desde un punto a $12\\text{ m}$ de la base de un árbol, se observa la copa con un ángulo de elevación de $45^\\circ$. ¿Cuál es la altura del árbol?",
        "stepsLatex": [
          "Identificamos: distancia horizontal $d = 12\\text{ m}$, ángulo $\\theta = 45^\\circ$, altura $h = ?$",
          "Usamos la tangente: $\\tan(45^\\circ) = \\frac{h}{12}$",
          "Sabemos que $\\tan(45^\\circ) = 1$, entonces $1 = \\frac{h}{12}$",
          "Multiplicamos por 12: $h = 12 \\cdot 1 = 12\\text{ m}$"
        ],
        "finalAnswerLatex": "$h = 12\\text{ m}$"
      },
      {
        "level": "EXAMEN",
        "title": "Altura de un edificio con ángulo de 60°",
        "problemLatex": "Un estudiante está a $20\\text{ m}$ de la base de un edificio y mide un ángulo de elevación de $60^\\circ$ hasta la azotea. ¿Cuál es la altura del edificio? (Usa $\\sqrt{3} \\approx 1.732$).",
        "stepsLatex": [
          "Datos: $d = 20\\text{ m}$, $\\theta = 60^\\circ$, $h = ?$",
          "Planteamos: $\\tan(60^\\circ) = \\frac{h}{20}$",
          "Sabemos que $\\tan(60^\\circ) = \\sqrt{3} \\approx 1.732$, entonces $1.732 = \\frac{h}{20}$",
          "Multiplicamos por 20: $h = 20 \\cdot 1.732 = 34.64\\text{ m}$"
        ],
        "finalAnswerLatex": "$h \\approx 34.64\\text{ m}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Usar seno o coseno cuando solo tienes los catetos",
      "wrongLatex": "Con $d=15\\text{ m}$ y $\\theta=45^\\circ$, usar $\\sin(45^\\circ)=\\frac{h}{15}$ daría $h=15\\cdot\\frac{\\sqrt{2}}{2}\\approx 10.61\\text{ m}$ (incorrecto).",
      "rightTitle": "Usar tangente: relaciona directamente los dos catetos",
      "rightLatex": "$\\tan(45^\\circ)=\\frac{h}{15} \\Rightarrow h=15\\cdot 1=15\\text{ m}$ (correcto).",
      "whyItHappens": "Es común confundir las razones trigonométricas y usar seno o coseno por costumbre. Para blindarte, pregúntate: **¿qué lados conozco y qué lado quiero?** Si son los dos catetos (horizontal y vertical), la razón es tangente. Seno y coseno siempre involucran la hipotenusa."
    },
    "miniCheck": {
      "prompt": "⚡ Si conoces la distancia horizontal al suelo y el ángulo de elevación, ¿qué razón trigonométrica usas para hallar la altura?",
      "options": [
        "Seno",
        "Coseno",
        "Tangente"
      ],
      "correctIndex": 2,
      "successFeedback": "¡Exacto! La tangente relaciona el cateto opuesto (altura) con el cateto adyacente (distancia horizontal).",
      "retryFeedback": "Casi. Recuerda: seno y coseno usan la hipotenusa, que no conoces. La tangente usa los dos catetos que sí tienes."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si $d = 10\\text{ m}$ y $\\theta = 45^\\circ$, ¿cuál es la altura?",
        "options": [
          "$5\\text{ m}$",
          "$10\\text{ m}$",
          "$10\\sqrt{2}\\text{ m}$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! A 45°, $\\tan(45^\\circ)=1$, así que $h = 10 \\cdot 1 = 10\\text{ m}$.",
        "retryFeedback": "Revisa: $\\tan(45^\\circ)=1$, entonces la altura es igual a la distancia. $10 \\cdot 1 = 10\\text{ m}$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya puedes medir edificios sin subirte.",
      "¡Exacto! La tangente es tu mejor aliada.",
      "¡Perfecto! Sigue así, vas dominando la trigonometría."
    ],
    "funErrorMessages": [
      "No te preocupes, es un error común. Revisa qué lados conoces y cuál quieres.",
      "Casi. Recuerda: si no usas la hipotenusa, la razón es tangente."
    ]
  }
};
