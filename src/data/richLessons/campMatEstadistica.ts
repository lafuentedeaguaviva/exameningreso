import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas "Cero Saltos" generadas con DeepSeek y auditadas para camp-mat-estadistica.
 * Archivo modular autogenerado por scripts/generate-rich-math-lessons.mjs
 */
export const CAMP_MAT_ESTADISTICA_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-mat-est-media": {
    "topicId": "tema-mat-est-media",
    "realWorldHook": "Cuando recibes tus notas del colegio y quieres saber tu promedio final, o cuando en una feria de salteñas calculas el precio promedio para saber si te conviene comprar, estás usando la media aritmética. También los profesores la usan para calcular la nota de curso y los comerciantes para saber cuánto ganan en promedio al día.",
    "comic": {
      "mateoAsk": "Profe, si tengo notas 70, 80, 90 y 100, ¿por qué no puedo simplemente sumarlas y decir que mi promedio es 340?",
      "profeExplain": "Imagina que tú y tres amigos ponen sus monedas en una bolsa: tú pones 70, otro 80, otro 90 y otro 100. Si sumas todo hay 340 monedas, pero para repartirlas en partes iguales entre los 4, debes dividir entre 4. Eso es el promedio: repartir la suma total en partes iguales.",
      "mateoAha": "¡Ah! Entonces el promedio es como si todos hubieran puesto la misma cantidad de monedas. ¡Tengo que dividir entre el número de amigos!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Suma total",
        "title": "Suma de todos los datos: $\\text{Suma} = x_1 + x_2 + \\dots + x_n$",
        "detail": "Primero junta todos los valores en una sola suma. Por ejemplo, si tus notas son $70, 80, 90, 100$, sumas: $70 + 80 = 150$, luego $150 + 90 = 240$, y finalmente $240 + 100 = 340$. **La suma total es $340$**. No olvides incluir todos los datos."
      },
      {
        "badge": "2️⃣ Cuenta los datos",
        "title": "Cantidad de datos: $n$",
        "detail": "Cuenta cuántos valores tienes. En el ejemplo hay **4 notas**: $70, 80, 90, 100$. Entonces $n = 4$. Este número es clave porque indica entre cuántos vas a repartir la suma."
      },
      {
        "badge": "3️⃣ Divide",
        "title": "Fórmula del promedio: $\\bar{x} = \\frac{\\text{Suma total}}{n}$",
        "detail": "Ahora divide la suma total entre la cantidad de datos. Con $340$ y $n=4$: $\\bar{x} = \\frac{340}{4}$. Realiza la división: $340 \\div 4 = 85$. **El promedio es $85$**."
      },
      {
        "badge": "4️⃣ Verifica",
        "title": "Comprobación: $\\bar{x} \\cdot n = \\text{Suma total}$",
        "detail": "Para estar seguro, multiplica el promedio por la cantidad de datos: $85 \\cdot 4 = 340$. Como coincide con la suma, el resultado es correcto. **Siempre puedes verificar así**."
      },
      {
        "badge": "5️⃣ Interpreta",
        "title": "El promedio representa el valor equitativo",
        "detail": "El promedio $85$ significa que si todas las notas fueran iguales, cada una valdría $85$. Es como si los 4 amigos hubieran puesto $85$ monedas cada uno en la bolsa. **Así se reparte en partes iguales**."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Promedio de 5 notas",
        "problemLatex": "Calcula el promedio de las notas: $60, 75, 80, 90, 95$.",
        "stepsLatex": [
          "Suma: $60 + 75 = 135$; $135 + 80 = 215$; $215 + 90 = 305$; $305 + 95 = 400$. Suma total = $400$.",
          "Cuenta: hay $5$ notas, entonces $n = 5$.",
          "Divide: $\\bar{x} = \\frac{400}{5} = 80$.",
          "Verifica: $80 \\cdot 5 = 400$, coincide."
        ],
        "finalAnswerLatex": "$\\bar{x} = 80$"
      },
      {
        "level": "EXAMEN",
        "title": "Promedio con datos faltantes",
        "problemLatex": "Un estudiante tiene notas $70, 80, 90$ en tres exámenes. ¿Qué nota necesita en el cuarto examen para que su promedio sea $85$?",
        "stepsLatex": [
          "Sea $x$ la nota del cuarto examen. La suma total será $70 + 80 + 90 + x = 240 + x$.",
          "La cantidad de datos es $4$. El promedio deseado es $85$, entonces: $\\frac{240 + x}{4} = 85$.",
          "Multiplica ambos lados por $4$: $240 + x = 340$.",
          "Resta $240$: $x = 100$.",
          "Verifica: suma $70+80+90+100=340$, dividido entre $4$ es $85$."
        ],
        "finalAnswerLatex": "Necesita $100$ en el cuarto examen."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: olvidar dividir",
      "wrongLatex": "Notas $70, 80, 90, 100$: suma = $340$, y decir que el promedio es $340$.",
      "rightTitle": "Forma correcta: dividir entre la cantidad",
      "rightLatex": "Notas $70, 80, 90, 100$: suma = $340$, dividir entre $4$: $\\frac{340}{4} = 85$.",
      "whyItHappens": "A veces solo sumamos y nos olvidamos de repartir. Para blindarte, recuerda que el promedio es un valor típico, no la suma total. Siempre pregúntate: ¿entre cuántos datos estoy repartiendo?"
    },
    "miniCheck": {
      "prompt": "⚡ Si tienes las notas $80, 90, 100$, ¿cuál es el promedio?",
      "options": [
        "$270$",
        "$90$",
        "$100$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! Sumaste $80+90+100=270$ y dividiste entre $3$: $270/3=90$.",
      "retryFeedback": "Casi. Recuerda que el promedio se obtiene sumando y dividiendo entre la cantidad de datos. Suma: $80+90+100=270$, y divide entre $3$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si el promedio de $4$ números es $75$, ¿cuál es la suma total?",
        "options": [
          "$75$",
          "$300$",
          "$4$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! Multiplicas promedio por cantidad: $75 \\cdot 4 = 300$.",
        "retryFeedback": "Pista: el promedio es la suma dividida entre la cantidad. Para deshacer, multiplica promedio por cantidad: $75 \\cdot 4$."
      }
    ],
    "funSuccessMessages": [
      "¡Eres un maestro del promedio!",
      "¡Promedio calculado con precisión!",
      "¡Sigue así, cada vez más rápido!"
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la suma y la división.",
      "Casi lo tienes, recuerda dividir entre la cantidad de datos."
    ]
  },
  "tema-mat-est-mediana-moda": {
    "topicId": "tema-mat-est-mediana-moda",
    "realWorldHook": "En una tienda de salteñas en La Paz, el dueño quiere saber cuál es el precio más común de venta (moda) y cuál es el precio que divide a los clientes en dos mitades (mediana) para ajustar su estrategia. También, al analizar las notas de un examen en el colegio, la mediana nos dice si la mayoría aprobó o no, y la moda nos muestra la nota que más se repitió.",
    "comic": {
      "mateoAsk": "Profe, si tengo las notas 7, 8, 6, 9, 8, ¿la mediana es 6 porque está en el medio de la lista tal como me las dieron?",
      "profeExplain": "Mateo, imagina que quieres saber quién está en el medio de una fila de estudiantes. Si los dejas como llegaron, el del medio no es realmente el central en estatura. Primero debes ordenarlos del más bajito al más alto, y recién ahí buscas al del centro. Eso es la mediana: el valor central después de ordenar.",
      "mateoAha": "¡Ah! Entonces primero ordeno y luego veo el centro. ¡Y la moda es el que más se repite, como el sabor de empanada que más se vende!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Ordenar los datos",
        "title": "Ordenar de menor a mayor",
        "detail": "Antes de calcular la mediana, **ordena todos los datos de menor a mayor**. Por ejemplo, si tienes $18, 12, 25, 14, 20$, los ordenas así: $12, 14, 18, 20, 25$. Este paso es obligatorio; si no ordenas, el resultado será incorrecto."
      },
      {
        "badge": "2️⃣ Contar los datos",
        "title": "Determinar si la cantidad de datos es par o impar",
        "detail": "Cuenta cuántos datos hay: $n$. Si $n$ es **impar**, la mediana es el valor que queda exactamente en el centro. Si $n$ es **par**, la mediana es el promedio de los dos valores centrales."
      },
      {
        "badge": "3️⃣ Encontrar la mediana (n impar)",
        "title": "Mediana para cantidad impar de datos",
        "detail": "Con $n$ impar, la posición central es $\\frac{n+1}{2}$. Por ejemplo, con $n=5$, la posición es $\\frac{5+1}{2}=3$. El tercer valor de la lista ordenada es la mediana. En $12, 14, 18, 20, 25$, el tercer valor es $18$, así que **Mediana = 18**."
      },
      {
        "badge": "4️⃣ Encontrar la mediana (n par)",
        "title": "Mediana para cantidad par de datos",
        "detail": "Con $n$ par, toma los dos valores centrales (posiciones $\\frac{n}{2}$ y $\\frac{n}{2}+1$) y calcula su promedio: $\\text{Mediana} = \\frac{\\text{valor}_1 + \\text{valor}_2}{2}$. Por ejemplo, en $12, 14, 18, 20$, los centrales son $14$ y $18$, entonces $\\text{Mediana} = \\frac{14+18}{2} = \\frac{32}{2} = 16$."
      },
      {
        "badge": "5️⃣ Calcular la moda",
        "title": "Moda: el valor que más se repite",
        "detail": "La **moda** es el dato que aparece con mayor frecuencia. Si ningún valor se repite, no hay moda. Si dos valores empatan en frecuencia, hay dos modas (bimodal). Por ejemplo, en $12, 14, 18, 20, 25$ todos aparecen una vez, así que **no hay moda**. En $12, 14, 14, 18, 20$, la moda es $14$ porque se repite dos veces."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Mediana y moda de datos simples",
        "problemLatex": "Dados los datos $18, 12, 25, 14, 20$, calcula la mediana y la moda.",
        "stepsLatex": [
          "Ordenamos de menor a mayor: $12, 14, 18, 20, 25$.",
          "Contamos: $n=5$ (impar). La posición central es $\\frac{5+1}{2}=3$.",
          "El tercer valor es $18$, entonces Mediana = $18$.",
          "Frecuencias: cada valor aparece una vez. Ninguno se repite, entonces **no hay moda**."
        ],
        "finalAnswerLatex": "Mediana = $18$; Moda = no hay."
      },
      {
        "level": "EXAMEN",
        "title": "Mediana con datos pares y moda con repeticiones",
        "problemLatex": "En una encuesta sobre el precio en Bs. de una salteña en 6 tiendas se obtuvieron: $8, 10, 8, 12, 10, 8$. Calcula la mediana y la moda.",
        "stepsLatex": [
          "Ordenamos: $8, 8, 8, 10, 10, 12$.",
          "Contamos: $n=6$ (par). Los dos valores centrales son las posiciones $\\frac{6}{2}=3$ y $\\frac{6}{2}+1=4$, es decir, $8$ y $10$.",
          "Calculamos el promedio: $\\text{Mediana} = \\frac{8+10}{2} = \\frac{18}{2} = 9$.",
          "Frecuencias: $8$ aparece 3 veces, $10$ aparece 2 veces, $12$ aparece 1 vez. El más repetido es $8$, entonces Moda = $8$."
        ],
        "finalAnswerLatex": "Mediana = $9$ Bs.; Moda = $8$ Bs."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: elegir el del medio sin ordenar",
      "wrongLatex": "Datos: $18, 12, 25, 14, 20$. Sin ordenar, el del medio (tercero) es $25$. Mediana incorrecta = $25$.",
      "rightTitle": "Forma correcta: ordenar primero",
      "rightLatex": "Ordenados: $12, 14, 18, 20, 25$. El del medio (tercero) es $18$. Mediana correcta = $18$.",
      "whyItHappens": "Es común pensar que el 'del medio' es el que está en la posición central de la lista original, pero la mediana se define sobre los datos ordenados. Para blindarte, **siempre ordena antes de buscar el centro**."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la mediana de los datos $5, 3, 9, 7, 1$?",
      "options": [
        "$3$",
        "$5$",
        "$7$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! Ordenaste $1, 3, 5, 7, 9$ y el central es $5$.",
      "retryFeedback": "Casi. Recuerda ordenar primero: $1, 3, 5, 7, 9$. El tercer valor es $5$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es la moda de $2, 4, 4, 6, 8, 4$?",
        "options": [
          "$2$",
          "$4$",
          "$6$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! El $4$ aparece tres veces, más que cualquier otro.",
        "retryFeedback": "Revisa las frecuencias: el $4$ se repite tres veces, los demás solo una vez."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas la mediana y la moda.",
      "¡Muy bien! Ordenar primero es la clave.",
      "¡Genial! Sigue así, estadístico."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa el orden de los datos.",
      "Casi lo tienes, recuerda contar bien las repeticiones."
    ]
  },
  "tema-mat-est-prob": {
    "topicId": "tema-mat-est-prob",
    "realWorldHook": "Cuando compras una salteña en el recreo, la probabilidad de que te toque la última de carne es como sacar una bolita sin mirar. En una flota de La Paz a Cochabamba, los asientos se asignan al azar: calcular la probabilidad de que te toque ventana es aplicar la misma idea. Hasta en los juegos de feria en la Feria de Alasitas usamos esta regla para saber si vale la pena apostar.",
    "comic": {
      "mateoAsk": "Profe, si en una bolsa hay 3 bolitas rojas y 5 azules, ¿por qué la probabilidad de sacar roja es 3/8 y no 3/5? ¡Si solo hay 5 azules!",
      "profeExplain": "Imagina que la bolsa es una cancha con 8 jugadores: 3 de camiseta roja y 5 de camiseta azul. Si eliges a un jugador al azar, ¿cuántos jugadores hay en total? 8. La probabilidad de que sea rojo es 3 de 8, porque el total de jugadores es 8, no solo los azules.",
      "mateoAha": "¡Ah! El denominador es el total de la bolsa, no solo los otros colores. ¡Ya entendí!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Espacio muestral",
        "title": "El espacio muestral $\\Omega$ es el conjunto de todos los resultados posibles",
        "detail": "Antes de calcular probabilidades, lista **todos** los resultados que pueden ocurrir. Por ejemplo, al lanzar un dado de 6 caras, $\\Omega = \\{1,2,3,4,5,6\\}$. Al lanzar una moneda, $\\Omega = \\{\\text{cara}, \\text{sello}\\}$. Al sacar una bolita de una bolsa con 3 rojas y 5 azules, $\\Omega$ tiene 8 bolitas (aunque no las veas)."
      },
      {
        "badge": "2️⃣ Casos favorables",
        "title": "Los casos favorables son los resultados que cumplen lo que queremos",
        "detail": "Si queremos que salga par en un dado, los casos favorables son $\\{2,4,6\\}$, es decir, **3 casos**. Si queremos sacar bolita roja, los casos favorables son las 3 bolitas rojas. **Cuenta solo los que cumplen la condición**, no los demás."
      },
      {
        "badge": "3️⃣ Fórmula de Laplace",
        "title": "$P(A) = \\frac{\\text{Casos favorables}}{\\text{Casos totales}}$",
        "detail": "La probabilidad clásica de un evento $A$ se calcula dividiendo el número de casos favorables entre el número total de casos posibles. **El denominador siempre es el total del espacio muestral**, no solo los que no son favorables. Así, $P(\\text{par}) = \\frac{3}{6} = \\frac{1}{2}$."
      },
      {
        "badge": "4️⃣ Entre 0 y 1",
        "title": "La probabilidad siempre está entre $0$ y $1$ (o entre $0\\%$ y $100\\%$)",
        "detail": "Si un evento es imposible, $P=0$. Si es seguro, $P=1$. Por ejemplo, $P(\\text{sacar un 7 en un dado de 6}) = \\frac{0}{6} = 0$. $P(\\text{sacar un número del 1 al 6}) = \\frac{6}{6} = 1$. **Nunca puede dar más de 1**; si te da $3/5 = 0.6$, está bien, pero $3/8 = 0.375$ también."
      },
      {
        "badge": "5️⃣ Convertir a porcentaje",
        "title": "Para expresar en porcentaje, multiplica por $100\\%$",
        "detail": "Si $P = \\frac{3}{8}$, entonces $P = 0.375$. Para porcentaje: $0.375 \\times 100\\% = 37.5\\%$. Así, la probabilidad de sacar roja es $37.5\\%$. **Siempre divide primero y luego multiplica por 100**."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Bolsa con bolitas",
        "problemLatex": "En una bolsa hay 3 bolitas rojas y 5 azules. ¿Cuál es la probabilidad de sacar una bolita roja al azar?",
        "stepsLatex": [
          "Paso 1: Contar casos totales. Hay $3 + 5 = 8$ bolitas en total.",
          "Paso 2: Contar casos favorables. Las bolitas rojas son $3$.",
          "Paso 3: Aplicar la fórmula: $P(\\text{roja}) = \\frac{3}{8}$.",
          "Paso 4: Convertir a decimal: $3 \\div 8 = 0.375$. En porcentaje: $0.375 \\times 100\\% = 37.5\\%$."
        ],
        "finalAnswerLatex": "$P(\\text{roja}) = \\frac{3}{8} = 37.5\\%$"
      },
      {
        "level": "EXAMEN",
        "title": "Dado y moneda",
        "problemLatex": "Se lanza un dado de 6 caras y una moneda. ¿Cuál es la probabilidad de obtener un número par en el dado y cara en la moneda?",
        "stepsLatex": [
          "Paso 1: Espacio muestral del dado: $\\{1,2,3,4,5,6\\}$ (6 resultados). Espacio muestral de la moneda: $\\{\\text{cara}, \\text{sello}\\}$ (2 resultados).",
          "Paso 2: Espacio muestral combinado: $6 \\times 2 = 12$ resultados posibles (pares ordenados).",
          "Paso 3: Casos favorables: número par en el dado $\\{2,4,6\\}$ (3 opciones) y cara en la moneda (1 opción). Total favorable: $3 \\times 1 = 3$.",
          "Paso 4: Aplicar fórmula: $P = \\frac{3}{12} = \\frac{1}{4} = 0.25 = 25\\%$."
        ],
        "finalAnswerLatex": "$P(\\text{par y cara}) = \\frac{1}{4} = 25\\%$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: usar solo los otros colores en el denominador",
      "wrongLatex": "$P(\\text{roja}) = \\frac{3}{5}$ (incorrecto, porque 5 son solo las azules)",
      "rightTitle": "Forma correcta: usar el total de casos",
      "rightLatex": "$P(\\text{roja}) = \\frac{3}{8}$ (correcto, porque 8 es el total de bolitas)",
      "whyItHappens": "Es común pensar que el denominador son los 'otros' resultados, pero la probabilidad compara los favorables con **todos** los posibles. Para blindarte, pregúntate siempre: ¿cuál es el total de cosas que pueden salir? Ese es el denominador."
    },
    "miniCheck": {
      "prompt": "⚡ En una urna hay 4 bolas verdes y 6 amarillas. ¿Cuál es la probabilidad de sacar una bola verde?",
      "options": [
        "$\\frac{4}{6}$",
        "$\\frac{4}{10}$",
        "$\\frac{6}{10}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! El total es $4+6=10$, y las verdes son 4, así que $P=\\frac{4}{10}$. ¡Muy bien!",
      "retryFeedback": "Casi. Recuerda que el denominador es el total de bolas: $4+6=10$. Los casos favorables son las verdes: 4. Entonces $P=\\frac{4}{10}$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si lanzas un dado de 6 caras, ¿cuál es la probabilidad de obtener un número mayor que 4?",
        "options": [
          "$\\frac{2}{6}$",
          "$\\frac{4}{6}$",
          "$\\frac{1}{6}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Correcto! Los números mayores que 4 son 5 y 6, o sea 2 casos favorables de 6 totales: $\\frac{2}{6}=\\frac{1}{3}$.",
        "retryFeedback": "Revisa: los números mayores que 4 en un dado son 5 y 6 (2 casos). El total es 6. Entonces $P=\\frac{2}{6}$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la probabilidad clásica.",
      "¡Excelente! El denominador siempre es el total.",
      "¡Muy bien! Sigue así, campeón."
    ],
    "funErrorMessages": [
      "No te preocupes, es un error común. Revisa el denominador: debe ser el total de casos posibles.",
      "Casi lo tienes. Recuerda contar todos los resultados posibles, no solo los que no son favorables."
    ]
  },
  "tema-mat-est-frecuencias": {
    "topicId": "tema-mat-est-frecuencias",
    "realWorldHook": "Cuando en tu curso hacen una encuesta sobre qué comida prefieren para la kermesse, o cuando el profe anota las notas del examen, necesitas resumir esos datos. Las tablas de frecuencia con porcentajes te dicen, por ejemplo, qué porcentaje de estudiantes prefiere salteñas, y el rango te muestra qué tan dispersas están las notas (del más alto al más bajo).",
    "comic": {
      "mateoAsk": "Profe, si en mi curso 5 de 20 alumnos prefieren salteñas, ¿por qué no puedo decir simplemente que la frecuencia es 5? ¿Y para qué sirve restar el máximo menos el mínimo?",
      "profeExplain": "Mira, la frecuencia absoluta es como contar cuántos alumnos hay en la fila: 5. Pero la frecuencia relativa porcentual es como decir qué parte de toda la fila representan: 5 de 20 es como una cuarta parte, o sea 25%. Y el rango es como medir la distancia entre el alumno más alto y el más bajito de la fila: te dice qué tan dispersos están.",
      "mateoAha": "¡Ah! Entonces el porcentaje me dice la proporción y el rango me dice la dispersión. ¡Ya entendí!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Frecuencia absoluta",
        "title": "La frecuencia absoluta $f$ es el conteo directo",
        "detail": "Cuando haces una encuesta, cuentas cuántas veces aparece cada respuesta. Ese número es la **frecuencia absoluta** $f$. Por ejemplo, si 5 estudiantes prefieren salteñas, entonces $f = 5$. Es un número entero que representa **cuántos** eligieron esa opción."
      },
      {
        "badge": "2️⃣ Frecuencia relativa porcentual",
        "title": "Frecuencia relativa % = $\\frac{f}{N} \\times 100\\%$",
        "detail": "Para saber qué **proporción** del total representa esa frecuencia, divides $f$ entre el total de datos $N$ y multiplicas por $100\\%$. Así, si $f=5$ y $N=20$, entonces $\\frac{5}{20} = 0.25$ y $0.25 \\times 100\\% = 25\\%$. Esto significa que el 25% del total prefiere salteñas."
      },
      {
        "badge": "3️⃣ Rango o amplitud",
        "title": "Rango = $\\text{Máximo} - \\text{Mínimo}$",
        "detail": "El **rango** mide qué tan dispersos están los datos numéricos. Se calcula restando el valor más pequeño (mínimo) del valor más grande (máximo). Por ejemplo, si las notas van de 12 a 24, el rango es $24 - 12 = 12$. Un rango grande indica que los datos están muy dispersos; un rango pequeño, que están concentrados."
      },
      {
        "badge": "4️⃣ Tabla de frecuencias completa",
        "title": "Organiza los datos en una tabla con $f$, $\\%$ y acumulados",
        "detail": "Una tabla de frecuencias típica tiene columnas: categoría, frecuencia absoluta $f$, frecuencia relativa $\\frac{f}{N}$, frecuencia porcentual $\\%$, y a veces frecuencia acumulada. La suma de todas las $f$ debe ser $N$, y la suma de todos los porcentajes debe ser $100\\%$ (salvo redondeos)."
      },
      {
        "badge": "5️⃣ Interpretación del rango",
        "title": "El rango indica dispersión, no frecuencia",
        "detail": "El rango no te dice cuántos datos hay, sino **qué tan separados** están. Si dos cursos tienen la misma nota promedio pero uno tiene rango 2 y otro rango 15, el segundo tiene notas más dispersas. Es como comparar la distancia entre el alumno más alto y el más bajito: no importa cuántos alumnos haya, sino la diferencia de alturas."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Frecuencia porcentual y rango simple",
        "problemLatex": "En una encuesta a 20 estudiantes, 5 prefieren salteñas. Calcula la frecuencia relativa porcentual. Además, las notas de un examen van de 12 a 24. Calcula el rango.",
        "stepsLatex": [
          "Identificamos $f = 5$ (frecuencia absoluta) y $N = 20$ (total de estudiantes).",
          "Frecuencia relativa: $\\frac{f}{N} = \\frac{5}{20} = 0.25$.",
          "Frecuencia porcentual: $0.25 \\times 100\\% = 25\\%$.",
          "Para el rango: valor máximo = 24, valor mínimo = 12.",
          "Rango = $24 - 12 = 12$."
        ],
        "finalAnswerLatex": "Frecuencia porcentual = $25\\%$; Rango = $12$."
      },
      {
        "level": "EXAMEN",
        "title": "Tabla de frecuencias y rango con datos agrupados",
        "problemLatex": "Se encuestó a 40 estudiantes sobre su deporte favorito: fútbol (15), básquet (10), vóley (8), otros (7). Construye la tabla de frecuencias porcentuales. Además, las edades de los estudiantes van de 14 a 18 años. Calcula el rango e interpreta.",
        "stepsLatex": [
          "Total $N = 40$. Verificamos: $15+10+8+7 = 40$.",
          "Fútbol: $\\frac{15}{40} = 0.375 \\rightarrow 37.5\\%$.",
          "Básquet: $\\frac{10}{40} = 0.25 \\rightarrow 25\\%$.",
          "Vóley: $\\frac{8}{40} = 0.2 \\rightarrow 20\\%$.",
          "Otros: $\\frac{7}{40} = 0.175 \\rightarrow 17.5\\%$.",
          "Suma de porcentajes: $37.5+25+20+17.5 = 100\\%$.",
          "Rango de edades: máximo 18, mínimo 14, entonces $18 - 14 = 4$ años.",
          "Interpretación: el rango de 4 años indica que las edades están poco dispersas (cercanas entre sí)."
        ],
        "finalAnswerLatex": "Tabla: Fútbol $37.5\\%$, Básquet $25\\%$, Vóley $20\\%$, Otros $17.5\\%$. Rango = $4$ años."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Confundir frecuencia absoluta con porcentaje",
      "wrongLatex": "Decir que la frecuencia de salteñas es $5\\%$ porque 5 estudiantes las prefieren.",
      "rightTitle": "Forma correcta: Calcular el porcentaje",
      "rightLatex": "Frecuencia absoluta $f=5$; porcentaje = $\\frac{5}{20} \\times 100\\% = 25\\%$.",
      "whyItHappens": "Es común pensar que el número de estudiantes ya es el porcentaje, pero el porcentaje depende del total. Para blindarte, pregúntate siempre: ¿este número representa una parte o el total? Si es una parte, divide entre el total y multiplica por 100."
    },
    "miniCheck": {
      "prompt": "⚡ Si en una encuesta a 50 personas, 10 prefieren empanadas, ¿cuál es la frecuencia relativa porcentual?",
      "options": [
        "10%",
        "20%",
        "50%"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! $\\frac{10}{50} = 0.2$ y $0.2 \\times 100\\% = 20\\%$. Has calculado bien la proporción.",
      "retryFeedback": "Casi. Recuerda que el porcentaje es $\\frac{f}{N} \\times 100\\%$. Aquí $f=10$ y $N=50$. Divide y multiplica por 100."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Los datos: 5, 8, 12, 20, 7. ¿Cuál es el rango?",
        "options": [
          "5",
          "15",
          "20"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! El máximo es 20 y el mínimo es 5, entonces $20 - 5 = 15$.",
        "retryFeedback": "Revisa: el rango es la diferencia entre el valor más grande y el más pequeño. Identifica máximo y mínimo y resta."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Dominas la frecuencia porcentual y el rango.",
      "¡Genial! Tus cálculos están perfectos.",
      "¡Sigue así! La estadística se te da muy bien."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa el paso a paso y vuelve a intentarlo.",
      "Casi lo tienes. Recuerda dividir entre el total y multiplicar por 100 para el porcentaje."
    ]
  }
};
