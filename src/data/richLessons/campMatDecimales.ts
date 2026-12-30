import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas "Cero Saltos" generadas con DeepSeek y auditadas para camp-mat-decimales.
 * Archivo modular autogenerado por scripts/generate-rich-math-lessons.mjs
 */
export const CAMP_MAT_DECIMALES_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-mat-dec-valor": {
    "topicId": "tema-mat-dec-valor",
    "realWorldHook": "Cuando pagas Bs. 0.35 por una salteña o ves el precio de la gasolina en Bs. 3.74, estás usando decimales. En el tablero de 100 cuadritos, cada cuadrito representa un centavo de boliviano, así que leer bien las décimas y centésimas te ayuda a no confundirte al pagar o al medir.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué $0.7$ y $0.07$ son tan distintos si casi se ven iguales? ¿No es lo mismo siete?",
      "profeExplain": "Imagina que tienes un boliviano en 100 centavos. $0.7$ son 70 centavos (como 7 décimos), pero $0.07$ son solo 7 centavos. La posición de la coma y los ceros cambian el valor, como en un tablero de 100 cuadritos: pintar 70 cuadritos no es lo mismo que pintar 7.",
      "mateoAha": "¡Ah! Entonces $0.7$ es como 70 centavos y $0.07$ es como 7 centavos. ¡El cero intermedio hace toda la diferencia!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ La unidad y sus partes",
        "title": "Un entero se divide en 10, 100 o 1000 partes iguales",
        "detail": "Un número decimal representa **partes de un entero**. Si dividimos 1 boliviano en 10 partes iguales, cada parte es **una décima** ($0.1$). Si lo dividimos en 100 partes, cada parte es **una centésima** ($0.01$). Si lo dividimos en 1000, cada parte es **una milésima** ($0.001$)."
      },
      {
        "badge": "2️⃣ El tablero 10×10",
        "title": "Cada cuadrito del tablero de 100 vale $0.01$",
        "detail": "Dibuja un cuadrado dividido en 10 filas y 10 columnas: hay **100 cuadritos**. Si pintas **un cuadrito**, pintaste $\\frac{1}{100} = 0.01$. Si pintas **24 cuadritos**, pintaste $\\frac{24}{100} = 0.24$. El tablero es una máquina visual para entender las centésimas."
      },
      {
        "badge": "3️⃣ Lectura posicional",
        "title": "Después de la coma: décimas, centésimas, milésimas",
        "detail": "En un número como $0.35$, la primera cifra después de la coma son las **décimas** (3 décimas = $0.3$) y la segunda son las **centésimas** (5 centésimas = $0.05$). Juntas forman $0.35$. La posición de cada cifra le da su valor: no es lo mismo 3 décimas que 3 centésimas."
      },
      {
        "badge": "4️⃣ Regla de oro",
        "title": "1 cifra tras la coma = décimas; 2 cifras = centésimas",
        "detail": "Si el número tiene **una cifra** después de la coma, se lee en **décimas**: $0.7 = \\frac{7}{10}$. Si tiene **dos cifras**, se lee en **centésimas**: $0.07 = \\frac{7}{100}$. Si tiene **tres cifras**, en **milésimas**: $0.007 = \\frac{7}{1000}$. Contar las cifras después de la coma te dice el denominador."
      },
      {
        "badge": "5️⃣ El cero que engaña",
        "title": "El cero intermedio cambia el valor: $0.7 \\neq 0.07$",
        "detail": "$0.7$ equivale a $0.70$ (70 centésimas), porque $0.7 = \\frac{7}{10} = \\frac{70}{100}$. En cambio, $0.07$ son solo 7 centésimas. El cero entre la coma y el 7 empuja al 7 a la posición de las centésimas, haciéndolo **diez veces más pequeño**."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Leer y escribir un decimal con tablero",
        "problemLatex": "Si pintas 24 cuadritos de un tablero de 100, ¿qué número decimal representas?",
        "stepsLatex": [
          "Cada cuadrito vale $\\frac{1}{100} = 0.01$.",
          "24 cuadritos valen $24 \\times 0.01 = 0.24$.",
          "También se escribe como fracción: $\\frac{24}{100} = 0.24$.",
          "Leemos: 24 centésimas, o 2 décimas y 4 centésimas."
        ],
        "finalAnswerLatex": "$0.24$"
      },
      {
        "level": "EXAMEN",
        "title": "Comparar decimales con ceros intermedios",
        "problemLatex": "Ordena de menor a mayor: $0.7$, $0.07$, $0.70$. Explica.",
        "stepsLatex": [
          "Expresamos todos con dos cifras decimales para comparar: $0.7 = 0.70$, $0.07 = 0.07$, $0.70 = 0.70$.",
          "Comparamos: $0.07 < 0.70 = 0.7$.",
          "Por lo tanto, el orden es $0.07$, luego $0.7$ y $0.70$ (que son iguales).",
          "Conclusión: $0.07$ es el menor porque son 7 centésimas; $0.7$ y $0.70$ son 70 centésimas."
        ],
        "finalAnswerLatex": "$0.07 < 0.7 = 0.70$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir $0.7$ con $0.07$",
      "wrongLatex": "Pensar que $0.7 = 0.07$ porque ambos tienen un 7.",
      "rightTitle": "Forma correcta: alinear por posición decimal",
      "rightLatex": "$0.7 = 0.70 = \\frac{70}{100}$; $0.07 = \\frac{7}{100}$. Entonces $0.7 > 0.07$.",
      "whyItHappens": "El cerebro ve el 7 y quiere leer 'siete', pero en decimales la posición importa. Para blindarte, escribe siempre con el mismo número de cifras decimales antes de comparar."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estos números representa 7 centésimas?",
      "options": [
        "$0.7$",
        "$0.07$",
        "$0.007$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! $0.07$ tiene dos cifras decimales, así que son 7 centésimas.",
      "retryFeedback": "Casi. Recuerda: centésimas son dos cifras después de la coma. ¿Cuál tiene dos cifras?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si pintas 70 cuadritos de un tablero de 100, ¿qué decimal es?",
        "options": [
          "$0.07$",
          "$0.7$",
          "$0.70$"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Muy bien! 70 cuadritos son 70 centésimas, que se escribe $0.70$ o $0.7$.",
        "retryFeedback": "Pista: 70 cuadritos de 100 son $\\frac{70}{100}$. ¿Cómo se escribe eso con dos decimales?"
      }
    ],
    "funSuccessMessages": [
      "¡Brillante! Ya dominas las centésimas.",
      "¡Eso es! El tablero 10×10 no tiene secretos para ti.",
      "¡Perfecto! Ahora puedes leer decimales como un experto."
    ],
    "funErrorMessages": [
      "Tranquilo, los ceros a veces engañan. Vuelve a contar las cifras después de la coma.",
      "No pasa nada, revisa la posición: décimas es una cifra, centésimas son dos."
    ]
  },
  "tema-mat-dec-redondeo": {
    "topicId": "tema-mat-dec-redondeo",
    "realWorldHook": "Cuando pagas en la tienda con Bs. 0.50 y Bs. 0.25, o cuando comparas precios en el mercado, necesitas saber cuál es mayor. También al redondear notas o medidas para un proyecto escolar, la regla del 5 te ayuda a decidir.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué dicen que 0.5 es mayor que 0.25? Si 25 tiene más dígitos que 5, ¿no debería ser más grande?",
      "profeExplain": "Imagina que tienes Bs. 0.50 (50 centavos) y tu amigo tiene Bs. 0.25 (25 centavos). Con 50 centavos puedes comprar el doble que con 25. Los ceros a la derecha no cambian el valor: 0.5 es lo mismo que 0.50, y 0.50 es mayor que 0.25.",
      "mateoAha": "¡Ah! Entonces 0.5 es como 50 centavos y 0.25 son 25 centavos. ¡50 es más que 25!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Comparar decimales",
        "title": "Igualar la cantidad de cifras decimales con ceros",
        "detail": "Para comparar dos decimales, primero **igualamos el número de cifras después de la coma** agregando ceros a la derecha del que tenga menos. Así, $0.5$ se convierte en $0.50$ y $0.25$ queda igual. Luego comparamos como si fueran números enteros: $50 > 25$, por lo tanto $0.50 > 0.25$."
      },
      {
        "badge": "2️⃣ Regla del 5 para redondear",
        "title": "Si la cifra siguiente es $\\ge 5$, sumamos 1; si es $< 5$, dejamos igual",
        "detail": "Para redondear a una posición decimal, miramos la cifra inmediata a la derecha. Si es **5 o más**, aumentamos en 1 la cifra que estamos redondeando. Si es **4 o menos**, la dejamos igual. Por ejemplo, para redondear $3.47$ a décimas, miramos la centésima: $7 \\ge 5$, entonces $4$ se convierte en $5$ y obtenemos $3.5$."
      },
      {
        "badge": "3️⃣ Redondear a décimas",
        "title": "Identificar la cifra de las décimas y la siguiente",
        "detail": "En $3.47$, la cifra de las décimas es $4$ (primer decimal) y la de las centésimas es $7$ (segundo decimal). Como $7 \\ge 5$, sumamos $1$ a $4$: $4+1=5$. Las demás cifras a la derecha se eliminan. Resultado: $3.5$."
      },
      {
        "badge": "4️⃣ Redondear a centésimas",
        "title": "Mirar la cifra de las milésimas",
        "detail": "Para redondear $3.472$ a centésimas, la cifra de las centésimas es $7$ y la de las milésimas es $2$. Como $2 < 5$, dejamos $7$ igual y eliminamos lo que sigue. Resultado: $3.47$."
      },
      {
        "badge": "5️⃣ Ordenar decimales",
        "title": "Comparar paso a paso de izquierda a derecha",
        "detail": "Para ordenar $0.5$, $0.25$ y $0.75$, primero igualamos con ceros: $0.50$, $0.25$, $0.75$. Comparamos las décimas: $5$, $2$, $7$. El menor es $0.25$, luego $0.50$, y el mayor $0.75$. Orden: $0.25 < 0.50 < 0.75$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Comparar y redondear",
        "problemLatex": "Compara $0.3$ y $0.25$. Luego redondea $2.36$ a décimas.",
        "stepsLatex": [
          "Igualamos con ceros: $0.3 = 0.30$ y $0.25$ queda igual.",
          "Comparamos: $30 > 25$, entonces $0.30 > 0.25$.",
          "Para redondear $2.36$ a décimas: la décima es $3$, la centésima es $6 \\ge 5$, sumamos $1$: $3+1=4$.",
          "Resultado: $2.4$."
        ],
        "finalAnswerLatex": "$0.3 > 0.25$ y $2.36 \\approx 2.4$"
      },
      {
        "level": "EXAMEN",
        "title": "Problema con trampa",
        "problemLatex": "Un cuaderno cuesta Bs. $12.50$ y otro Bs. $12.5$. ¿Cuál es más caro? Además, redondea Bs. $12.55$ a décimas.",
        "stepsLatex": [
          "Observamos que $12.50$ y $12.5$ son equivalentes porque $12.5 = 12.50$ (agregando un cero).",
          "Por lo tanto, ambos cuadernos cuestan lo mismo: Bs. $12.50$.",
          "Para redondear $12.55$ a décimas: la décima es $5$, la centésima es $5 \\ge 5$, sumamos $1$: $5+1=6$.",
          "Resultado: $12.6$."
        ],
        "finalAnswerLatex": "Cuestan lo mismo: Bs. $12.50$; $12.55 \\approx 12.6$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Creer que más dígitos significa mayor",
      "wrongLatex": "$0.25 > 0.5$ porque $25 > 5$",
      "rightTitle": "Forma correcta: Igualar con ceros y comparar",
      "rightLatex": "$0.5 = 0.50$ y $0.50 > 0.25$",
      "whyItHappens": "Confundimos la cantidad de dígitos con el valor. Para blindarnos, siempre igualamos la cantidad de decimales con ceros antes de comparar."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es mayor: $0.7$ o $0.65$?",
      "options": [
        "$0.7$",
        "$0.65$",
        "Son iguales"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! $0.7 = 0.70$ y $0.70 > 0.65$.",
      "retryFeedback": "Pista: iguala con ceros: $0.7 = 0.70$. Ahora compara $70$ con $65$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Redondea $4.78$ a décimas.",
        "options": [
          "$4.7$",
          "$4.8$",
          "$4.78$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Bien! La centésima es $8 \\ge 5$, así que $7$ sube a $8$: $4.8$.",
        "retryFeedback": "Pista: mira la cifra de las centésimas: $8$. Como $8 \\ge 5$, suma $1$ a las décimas."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas la comparación y el redondeo.",
      "¡Muy bien! Los decimales no tienen secretos para ti.",
      "¡Genial! Sigue así, cada paso cuenta."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundirse. Revisa la regla del 5.",
      "¡Casi! Recuerda igualar con ceros antes de comparar."
    ]
  },
  "tema-mat-dec-suma-resta": {
    "topicId": "tema-mat-dec-suma-resta",
    "realWorldHook": "Cuando compras salteñas y empanadas en el mercado, o pagas el pasaje de la flota, necesitas sumar y restar bolivianos con centavos. Si no alineas bien la coma, podrías pagar de más o recibir mal el vuelto.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en $12.5 - 3.25$ no puedo restar como siempre, poniendo el 5 encima del 5?",
      "profeExplain": "Imagina que tienes billetes de Bs 10 y monedas de Bs 1 y de centavos. No puedes restar monedas de 10 centavos de billetes de 10 bolivianos: cada moneda va en su columna. Alinear la coma es como separar los billetes de las monedas.",
      "mateoAha": "¡Ah! Entonces la coma es como la línea que separa los bolivianos de los centavos, y debo respetar esa columna."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Alinear la coma",
        "title": "Coloca los números de modo que las comas queden una debajo de la otra",
        "detail": "Escribe el primer número y debajo el segundo, de manera que la **coma decimal** de ambos esté en la misma columna vertical. Así, los dígitos de las unidades quedan alineados con unidades, décimas con décimas, etc. Por ejemplo, para $12.5 + 3.25$, escribe $12.5$ arriba y $3.25$ abajo, con las comas alineadas."
      },
      {
        "badge": "2️⃣ Rellenar con ceros",
        "title": "Completa con ceros a la derecha para que ambos tengan la misma cantidad de decimales",
        "detail": "Si un número tiene menos decimales que el otro, agrega **ceros a la derecha** de la parte decimal. Esto no cambia su valor: $12.5 = 12.50$. Así, $12.50$ y $3.25$ tienen dos decimales cada uno y podemos operar columna por columna sin confusión."
      },
      {
        "badge": "3️⃣ Sumar o restar como enteros",
        "title": "Opera dígito por dígito desde la derecha, respetando la columna decimal",
        "detail": "Una vez alineadas las comas y completados los ceros, suma o resta como si fueran números enteros, pero manteniendo la coma en su lugar. Por ejemplo, en $12.50 + 3.25$: suma centésimas $0+5=5$, décimas $5+2=7$, unidades $2+3=5$, decenas $1+0=1$. El resultado es $15.75$."
      },
      {
        "badge": "4️⃣ Bajar la coma",
        "title": "Coloca la coma decimal en el resultado, justo debajo de las comas originales",
        "detail": "Al terminar la operación, baja la coma verticalmente hasta el resultado. En $12.50 - 3.25$: restas centésimas $0-5$ (pides prestado), décimas, etc., y al final colocas la coma en la misma columna. El resultado es $9.25$."
      },
      {
        "badge": "5️⃣ Verificar con ceros",
        "title": "Revisa que el número de decimales coincida y que la coma esté bien ubicada",
        "detail": "Cuenta los decimales del resultado: debe tener la misma cantidad de decimales que el número con más decimales de la operación (después de rellenar con ceros). Si no coincide, revisa la alineación. Por ejemplo, $12.50 - 3.25 = 9.25$ tiene dos decimales, igual que los operandos."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Suma de decimales con ceros",
        "problemLatex": "Calcula $4.5 + 2.75$.",
        "stepsLatex": [
          "Alineamos las comas: escribimos $4.5$ y debajo $2.75$, con las comas en la misma columna.",
          "Rellenamos con un cero: $4.5 = 4.50$.",
          "Sumamos columna por columna desde la derecha: centésimas $0+5=5$; décimas $5+7=12$ (escribimos 2 y llevamos 1); unidades $4+2+1=7$.",
          "El resultado es $7.25$."
        ],
        "finalAnswerLatex": "$4.5 + 2.75 = 7.25$"
      },
      {
        "level": "EXAMEN",
        "title": "Resta con préstamo y ceros",
        "problemLatex": "Un cliente paga con Bs 20.00 una compra de Bs 12.75. ¿Cuánto recibe de vuelto?",
        "stepsLatex": [
          "Planteamos la resta: $20.00 - 12.75$.",
          "Alineamos las comas: $20.00$ arriba y $12.75$ abajo, con las comas alineadas.",
          "Restamos columna por columna: centésimas $0-5$ no se puede, pedimos prestado: $10-5=5$; décimas $9-7=2$; unidades $9-2=7$; decenas $1-1=0$.",
          "El resultado es $7.25$."
        ],
        "finalAnswerLatex": "El vuelto es Bs $7.25$."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Alinear a la derecha sin respetar la coma",
      "wrongLatex": "Restar $12.5 - 3.25$ escribiendo $12.5$ y debajo $3.25$ alineados a la derecha: $12.5$ tiene un decimal, $3.25$ dos; al alinear a la derecha queda $12.5$ sobre $3.25$ con el 5 encima del 5 de .25, y se obtiene $9.25$? En realidad, si se alinea mal, se podría restar $12.5 - 32.5 = -20$ o algo incorrecto. El error común es poner el 5 de $12.5$ encima del 5 de $3.25$ y restar $5-5=0$, luego $2-2=0$, etc., dando $9.00$ o algo así. Mejor mostrar el error concreto: $12.5 - 3.25$ mal alineado: $12.5$ sobre $3.25$ con el 5 encima del 5, se resta $5-5=0$, $2-2=0$, $1-3$ no se puede, etc. Resultado erróneo $9.00$.",
      "rightTitle": "Forma correcta: Alinear la coma y rellenar con cero",
      "rightLatex": "$12.50 - 3.25 = 9.25$",
      "whyItHappens": "Ocurre porque estamos acostumbrados a alinear números enteros a la derecha. Con decimales, la coma indica el valor posicional; si no la alineamos, estamos restando décimas de centésimas. Para blindarse, siempre escribir la coma verticalmente y completar con ceros."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué debes hacer antes de sumar $7.3 + 2.45$?",
      "options": [
        "Alinear los números a la derecha sin importar la coma.",
        "Alinear las comas y agregar un cero a $7.3$ para que sea $7.30$.",
        "Sumar directamente $7.3 + 2.45 = 9.75$ sin alinear."
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Alinear las comas y completar con ceros asegura que sumas décimas con décimas y centésimas con centésimas.",
      "retryFeedback": "Casi. Recuerda que la coma debe quedar una debajo de la otra; si no, estarías sumando valores posicionales distintos."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si restas $5.00 - 2.5$, ¿cuál es el resultado correcto?",
        "options": [
          "$2.5$",
          "$2.50$",
          "$3.5$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $5.00 - 2.50 = 2.50$, que es lo mismo que $2.5$ pero con dos decimales para mantener la precisión.",
        "retryFeedback": "Revisa: al restar, alinea las comas y rellena con ceros: $5.00 - 2.50 = 2.50$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la alineación de la coma.",
      "¡Perfecto! Sumas y restas decimales como un experto.",
      "¡Excelente! La coma ya no es un misterio para ti."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundirse al principio. Recuerda: coma debajo de coma.",
      "Casi lo tienes. Vuelve a alinear las comas y agrega ceros si es necesario."
    ]
  },
  "tema-mat-dec-mult-div": {
    "topicId": "tema-mat-dec-mult-div",
    "realWorldHook": "Cuando compras 3.5 metros de tela a Bs. 12.50 el metro, o cuando calculas el costo de 2.5 kg de salteñas a Bs. 8.40 el kilo, necesitas multiplicar decimales. También al calcular el área de un terreno de 4.2 m por 3.6 m o al repartir una cuenta de restaurante con propina incluida.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en la multiplicación de decimales no alineamos las comas como en la suma? Si tengo $1.5 \\times 0.4$, ¿no debería poner la coma debajo de la coma?",
      "profeExplain": "Mateo, imagina que las comas son como el polvo en un mueble: primero limpias todo (multiplicas como enteros) y al final, cuando ya está brillante, colocas la coma contando cuántos decimales había en total. Es como contar las piezas de un rompecabezas: primero las armas sin mirar el dibujo y al final ves cuántas piezas decimales tenías.",
      "mateoAha": "¡Ah! Entonces primero multiplico como si no hubiera comas y después cuento cuántos números había después de la coma en total. ¡Eso es todo!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Ignora las comas",
        "title": "Multiplica como si fueran números enteros",
        "detail": "Para multiplicar decimales, **primero olvídate de las comas** y multiplica los números como si fueran enteros. Por ejemplo, en $1.5 \\times 0.4$, trabajas con $15 \\times 4$. Esto funciona porque los decimales solo indican la posición de la coma, no cambian el valor de los dígitos."
      },
      {
        "badge": "2️⃣ Paso clave: Cuenta los decimales",
        "title": "Total de cifras decimales = suma de decimales de cada factor",
        "detail": "Cuenta cuántas cifras hay **después de la coma** en cada factor. En $1.5$ hay **1** cifra decimal (el 5). En $0.4$ hay **1** cifra decimal (el 4). El total es $1 + 1 = 2$ cifras decimales. Esta será la cantidad de decimales que tendrá el resultado."
      },
      {
        "badge": "3️⃣ Paso clave: Multiplica los enteros",
        "title": "Realiza la multiplicación normal",
        "detail": "Multiplica los números enteros que obtuviste: $15 \\times 4 = 60$. Asegúrate de escribir el producto completo, sin saltarte pasos. Si son números más grandes, usa el algoritmo de multiplicación que ya conoces."
      },
      {
        "badge": "4️⃣ Paso clave: Coloca la coma",
        "title": "Ubica la coma contando desde la derecha",
        "detail": "En el producto $60$, coloca la coma decimal de modo que queden **2 cifras decimales** (el total que contaste). Cuenta desde la derecha: el 0 es la primera cifra decimal, el 6 es la segunda. Entonces la coma va antes del 6: $0.60$. Si faltan cifras, agrega ceros a la izquierda."
      },
      {
        "badge": "5️⃣ Paso clave: Simplifica si es necesario",
        "title": "Elimina ceros innecesarios al final",
        "detail": "El resultado $0.60$ tiene un cero a la derecha después de la coma, que no cambia el valor. Puedes simplificarlo a $0.6$. **Regla**: los ceros a la derecha de la parte decimal se pueden eliminar; los ceros a la izquierda del número entero no."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Multiplicación de dos decimales sencillos",
        "problemLatex": "Calcula $2.3 \\times 1.2$.",
        "stepsLatex": [
          "**Paso 1:** Ignoramos las comas y multiplicamos los enteros: $23 \\times 12$.",
          "**Paso 2:** Realizamos la multiplicación: $23 \\times 10 = 230$ y $23 \\times 2 = 46$. Sumamos: $230 + 46 = 276$.",
          "**Paso 3:** Contamos las cifras decimales: $2.3$ tiene 1 decimal, $1.2$ tiene 1 decimal. Total: $1 + 1 = 2$ decimales.",
          "**Paso 4:** Colocamos la coma en $276$ para tener 2 decimales: contamos desde la derecha: 6 (primer decimal), 7 (segundo decimal). La coma va antes del 7: $2.76$.",
          "**Paso 5:** El resultado es $2.76$. No hay ceros innecesarios que simplificar."
        ],
        "finalAnswerLatex": "$2.3 \\times 1.2 = 2.76$"
      },
      {
        "level": "EXAMEN",
        "title": "Problema con ceros y simplificación",
        "problemLatex": "Un cuaderno cuesta Bs. $12.50$ y una caja de lápices Bs. $0.75$. ¿Cuánto cuestan 3 cuadernos y 4 cajas de lápices?",
        "stepsLatex": [
          "**Paso 1:** Calculamos el costo de 3 cuadernos: $12.50 \\times 3$. Ignoramos la coma: $1250 \\times 3 = 3750$. Contamos decimales: $12.50$ tiene 2 decimales, $3$ tiene 0. Total: $2 + 0 = 2$ decimales. Colocamos la coma: $37.50$. Simplificamos: $37.5$.",
          "**Paso 2:** Calculamos el costo de 4 cajas de lápices: $0.75 \\times 4$. Ignoramos la coma: $75 \\times 4 = 300$. Contamos decimales: $0.75$ tiene 2 decimales, $4$ tiene 0. Total: $2$ decimales. Colocamos la coma: $3.00$. Simplificamos: $3$.",
          "**Paso 3:** Sumamos los dos costos: $37.5 + 3 = 40.5$.",
          "**Paso 4:** El costo total es Bs. $40.50$, que simplificado es Bs. $40.5$."
        ],
        "finalAnswerLatex": "El costo total es Bs. $40.5$ (o Bs. $40.50$)."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Alinear las comas como en la suma",
      "wrongLatex": "Para $1.5 \\times 0.4$, alguien podría escribir:\\n$\\begin{array}{r} 1.5 \\\\ \\times 0.4 \\\\ \\hline 0.60 \\end{array}$ y luego decir $0.60$. Pero si alinea las comas, está sumando mal, porque en la multiplicación no se alinean.",
      "rightTitle": "Forma correcta: Multiplicar como enteros y contar decimales",
      "rightLatex": "$1.5 \\times 0.4$: ignoramos comas, $15 \\times 4 = 60$. Total de decimales: $1+1=2$. Colocamos coma: $0.60 = 0.6$.",
      "whyItHappens": "Es común confundir la multiplicación con la suma, donde sí se alinean las comas. Para blindarte, recuerda: **en multiplicación, primero multiplicas como enteros y al final cuentas los decimales totales**. No mires las comas hasta el final."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuántas cifras decimales tendrá el resultado de $3.14 \\times 2.5$?",
      "options": [
        "1 cifra decimal",
        "2 cifras decimales",
        "3 cifras decimales"
      ],
      "correctIndex": 2,
      "successFeedback": "¡Exacto! $3.14$ tiene 2 decimales y $2.5$ tiene 1 decimal, total $2+1=3$ cifras decimales.",
      "retryFeedback": "Casi. Cuenta los decimales de cada factor: $3.14$ tiene 2, $2.5$ tiene 1. Súmalos: $2+1=3$. La respuesta correcta es 3 cifras decimales."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si multiplicas $0.2 \\times 0.3$, ¿cuál es el resultado correcto?",
        "options": [
          "$0.6$",
          "$0.06$",
          "$0.006$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $2 \\times 3 = 6$, y como hay $1+1=2$ decimales, el resultado es $0.06$.",
        "retryFeedback": "Revisa: $0.2$ tiene 1 decimal, $0.3$ tiene 1 decimal, total 2 decimales. $2 \\times 3 = 6$, entonces la coma va antes del 6: $0.06$."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas la multiplicación de decimales.",
      "¡Genial! La coma ya no es un problema para ti.",
      "¡Perfecto! Sigue así, cada vez más rápido."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundirse al principio. Revisa el conteo de decimales.",
      "Casi lo tienes. Recuerda: primero multiplica como enteros, luego cuenta los decimales totales."
    ]
  },
  "tema-mat-dec-div": {
    "topicId": "tema-mat-dec-div",
    "realWorldHook": "Cuando en Bolivia compras salteñas al por mayor, el precio por unidad puede ser Bs. 2.50, y si pagas Bs. 30, ¿cuántas salteñas recibes? Divides 30 entre 2.50, pero el divisor tiene coma. Para resolverlo, corres la coma dos lugares a la derecha en ambos números: 3000 ÷ 250 = 12 salteñas. Lo mismo pasa al calcular cuántos litros de refresco de 0.5 L caben en una botella de 3 L, o al repartir Bs. 4.8 entre amigos si cada uno pone Bs. 0.4.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué cuando divido 6 entre 0.5 me sale 12 y no 3? ¡Dividir debería achicar!",
      "profeExplain": "Imagina que tienes 6 panes y cada persona come medio pan (0.5). ¿Cuántas personas pueden comer? Como cada uno come la mitad, alcanza para el doble de personas: 12. Dividir entre un número menor que 1 hace que el resultado crezca, como partir un pan en mitades: obtienes más pedazos.",
      "mateoAha": "¡Ah! Entonces dividir entre 0.5 es como multiplicar por 2. ¡Tiene sentido!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Entiende por qué movemos la coma",
        "title": "La división no cambia si multiplicamos dividendo y divisor por el mismo número",
        "detail": "Si tienes $4.8 \\div 0.4$, esto es lo mismo que $(4.8 \\times 10) \\div (0.4 \\times 10) = 48 \\div 4$. Multiplicar ambos por 10 corre la coma un lugar a la derecha. Así el divisor se vuelve entero y la división es más fácil. **La clave: haz el mismo salto en ambos números**."
      },
      {
        "badge": "2️⃣ Cuenta los decimales del divisor",
        "title": "¿Cuántos lugares hay que correr la coma?",
        "detail": "Mira el divisor (el número que está después del signo $\\div$). Si tiene **un decimal**, corre la coma **un lugar**; si tiene **dos decimales**, corre **dos lugares**, y así. Por ejemplo, en $7.2 \\div 0.12$, el divisor $0.12$ tiene dos decimales, así que corremos la coma dos lugares en ambos números."
      },
      {
        "badge": "3️⃣ Corre la coma en el dividendo y en el divisor",
        "title": "Mismo número de saltos a la derecha",
        "detail": "En $7.2 \\div 0.12$, corremos dos lugares: $7.2 \\times 100 = 720$ y $0.12 \\times 100 = 12$. Ahora la división es $720 \\div 12$. **Si el dividendo no tiene suficientes decimales, agrega ceros** (ej: $7.2$ se convierte en $720$ al multiplicar por 100)."
      },
      {
        "badge": "4️⃣ Divide como números enteros",
        "title": "Ahora el divisor es entero, ¡división normal!",
        "detail": "Con $720 \\div 12$, divides como siempre: $12 \\times 60 = 720$, así que el resultado es $60$. **No olvides que el cociente no necesita coma** porque ya trabajamos con enteros. Si el dividendo original tenía decimales, a veces el cociente los conserva, pero aquí no."
      },
      {
        "badge": "5️⃣ Verifica con la multiplicación",
        "title": "Comprueba tu respuesta multiplicando",
        "detail": "Para estar seguro, multiplica el cociente por el divisor original: $60 \\times 0.12 = 7.2$. ¡Correcto! **Siempre puedes verificar** multiplicando el resultado por el divisor original para obtener el dividendo original."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "División con un decimal en el divisor",
        "problemLatex": "Resuelve $4.8 \\div 0.4$.",
        "stepsLatex": [
          "El divisor $0.4$ tiene un decimal, así que multiplicamos ambos números por $10$: $4.8 \\times 10 = 48$ y $0.4 \\times 10 = 4$.",
          "Ahora la división es $48 \\div 4$.",
          "Dividimos: $48 \\div 4 = 12$.",
          "Verificamos: $12 \\times 0.4 = 4.8$. ¡Correcto!"
        ],
        "finalAnswerLatex": "$12$"
      },
      {
        "level": "EXAMEN",
        "title": "División con dos decimales en el divisor y ceros añadidos",
        "problemLatex": "Resuelve $3.6 \\div 0.15$.",
        "stepsLatex": [
          "El divisor $0.15$ tiene dos decimales, así que multiplicamos ambos por $100$: $3.6 \\times 100 = 360$ y $0.15 \\times 100 = 15$.",
          "Ahora la división es $360 \\div 15$.",
          "Dividimos: $15 \\times 24 = 360$, porque $15 \\times 20 = 300$ y $15 \\times 4 = 60$, entonces $300 + 60 = 360$.",
          "Verificamos: $24 \\times 0.15 = 3.6$. ¡Correcto!"
        ],
        "finalAnswerLatex": "$24$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Creer que dividir siempre achica",
      "wrongLatex": "$6 \\div 0.5 = 3$ (incorrecto)",
      "rightTitle": "Forma correcta: Dividir entre menos de 1 agranda",
      "rightLatex": "$6 \\div 0.5 = 12$ (porque $6 \\times 2 = 12$)",
      "whyItHappens": "Estamos acostumbrados a que dividir entre números enteros achica, pero cuando el divisor es menor que 1, el resultado crece. **Piénsalo como '¿cuántas mitades caben en 6?'**: caben 12 mitades. Para blindarte, recuerda: si divides entre un número menor que 1, el resultado será mayor que el dividendo."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el resultado de $8 \\div 0.2$?",
      "options": [
        "$4$",
        "$16$",
        "$40$"
      ],
      "correctIndex": 2,
      "successFeedback": "¡Exacto! $8 \\div 0.2 = 40$ porque $0.2$ es un quinto, y en 8 hay 40 quintos. Además, $8 \\times 10 = 80$ y $0.2 \\times 10 = 2$, entonces $80 \\div 2 = 40$.",
      "retryFeedback": "Casi. Recuerda que dividir entre $0.2$ es como multiplicar por $5$. Entonces $8 \\times 5 = 40$. También puedes correr la coma: $8 \\div 0.2 \\rightarrow 80 \\div 2 = 40$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el resultado de $5.4 \\div 0.09$?",
        "options": [
          "$6$",
          "$60$",
          "$600$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $5.4 \\div 0.09 = 60$. Corres la coma dos lugares: $540 \\div 9 = 60$.",
        "retryFeedback": "Revisa: el divisor $0.09$ tiene dos decimales, así que multiplicas ambos por $100$: $5.4 \\times 100 = 540$ y $0.09 \\times 100 = 9$. Luego $540 \\div 9 = 60$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la división de decimales.",
      "¡Excelente! Correr la coma es tu superpoder.",
      "¡Muy bien! Sigue así, campeón."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa el paso a paso y vuelve a intentarlo.",
      "Casi lo tienes. Recuerda: mismo salto en ambos números."
    ]
  }
};
