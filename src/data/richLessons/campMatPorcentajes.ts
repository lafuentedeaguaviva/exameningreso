import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas "Cero Saltos" generadas con DeepSeek y auditadas para camp-mat-porcentajes.
 * Archivo modular autogenerado por scripts/generate-rich-math-lessons.mjs
 */
export const CAMP_MAT_PORCENTAJES_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-mat-dec-frac-pct": {
    "topicId": "tema-mat-dec-frac-pct",
    "realWorldHook": "Cuando compras una salteña en la calle, el cartel dice '50% de descuento' y pagas la mitad; en el examen te piden escribir esa misma cantidad como fracción o decimal. En una flota, el pasaje cuesta Bs. 20 y con un recargo del 25% pagas Bs. 25: todo es la misma cantidad escrita en tres idiomas distintos.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué dicen que $\\frac{1}{4}$ es $25\\%$ y no $14\\%$? Si el numerador es 1 y el denominador es 4, ¿no se escribe $14$?",
      "profeExplain": "Imagina que tienes una salteña y la partes en 4 pedazos iguales. Si te comes 1 pedazo, te comiste $\\frac{1}{4}$ de la salteña. Ese pedazo es la cuarta parte, o sea $0.25$, que equivale a $25$ de cada $100$: $25\\%$. La barra de fracción significa división: $1 \\div 4$, no juntar los números.",
      "mateoAha": "¡Ah! Entonces $\\frac{1}{4}$ es dividir 1 entre 4, y eso da $0.25$, que es $25\\%$. ¡Nunca $14\\%$!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ De fracción a decimal",
        "title": "Dividir numerador entre denominador: $\\frac{a}{b} = a \\div b$",
        "detail": "La fracción $\\frac{a}{b}$ significa **a dividido entre b**. Para pasarla a decimal, hacemos la división con cuidado: por ejemplo, $\\frac{3}{4} = 3 \\div 4$. Como 3 no alcanza para 4, ponemos $3.00$ y dividimos: $30 \\div 4 = 7$ con residuo 2, bajamos 0 y $20 \\div 4 = 5$. Así $\\frac{3}{4} = 0.75$. **Siempre divide, nunca juntes los números**."
      },
      {
        "badge": "2️⃣ De decimal a porcentaje",
        "title": "Multiplicar por 100 y agregar el signo $\\%$: $d \\times 100\\%$",
        "detail": "El símbolo $\\%$ significa **'de cada 100'**. Para convertir un decimal a porcentaje, lo multiplicamos por 100 (o corremos la coma dos lugares a la derecha) y le ponemos $\\%$. Ejemplo: $0.75 \\times 100 = 75$, entonces $0.75 = 75\\%$. Otro: $0.2 \\times 100 = 20$, entonces $0.2 = 20\\%$."
      },
      {
        "badge": "3️⃣ De porcentaje a fracción",
        "title": "Escribir el porcentaje sobre 100 y simplificar: $p\\% = \\frac{p}{100}$",
        "detail": "Si tienes $25\\%$, significa $\\frac{25}{100}$. Luego **simplificamos** dividiendo numerador y denominador por el mismo número. $25$ y $100$ se dividen entre $25$: $\\frac{25 \\div 25}{100 \\div 25} = \\frac{1}{4}$. Así $25\\% = \\frac{1}{4}$. Si no se puede simplificar más, se deja así."
      },
      {
        "badge": "4️⃣ De decimal a fracción",
        "title": "Usar el valor posicional: $0.75 = \\frac{75}{100}$ y simplificar",
        "detail": "El decimal $0.75$ tiene dos cifras decimales, así que se escribe como $\\frac{75}{100}$. Simplificamos dividiendo entre $25$: $\\frac{75 \\div 25}{100 \\div 25} = \\frac{3}{4}$. Para $0.2$, una cifra decimal: $\\frac{2}{10}$, simplificamos entre $2$: $\\frac{1}{5}$."
      },
      {
        "badge": "5️⃣ De porcentaje a decimal",
        "title": "Dividir entre 100: $p\\% = p \\div 100$",
        "detail": "Para pasar de porcentaje a decimal, dividimos el número entre 100 (o corremos la coma dos lugares a la izquierda). Ejemplo: $75\\% = 75 \\div 100 = 0.75$. $20\\% = 20 \\div 100 = 0.20$. $50\\% = 50 \\div 100 = 0.50$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Convertir $\\frac{2}{5}$ a decimal y porcentaje",
        "problemLatex": "Expresa la fracción $\\frac{2}{5}$ como decimal y como porcentaje.",
        "stepsLatex": [
          "Dividimos el numerador entre el denominador: $2 \\div 5$. Como 2 no alcanza para 5, escribimos $2.0$ y dividimos: $20 \\div 5 = 4$. Entonces $\\frac{2}{5} = 0.4$.",
          "Para obtener el porcentaje, multiplicamos el decimal por 100: $0.4 \\times 100 = 40$. Le agregamos el signo $\\%$: $40\\%$.",
          "Verificamos: $40\\% = \\frac{40}{100} = \\frac{2}{5}$ al simplificar entre 20. ¡Correcto!"
        ],
        "finalAnswerLatex": "$\\frac{2}{5} = 0.4 = 40\\%$"
      },
      {
        "level": "EXAMEN",
        "title": "Descuento en una salteña",
        "problemLatex": "Una salteña cuesta Bs. 8. Si tiene un descuento del $25\\%$, ¿cuánto se paga? Expresa el descuento como fracción y decimal.",
        "stepsLatex": [
          "Convertimos $25\\%$ a fracción: $25\\% = \\frac{25}{100}$. Simplificamos dividiendo entre 25: $\\frac{25 \\div 25}{100 \\div 25} = \\frac{1}{4}$.",
          "Convertimos $25\\%$ a decimal: $25 \\div 100 = 0.25$.",
          "Calculamos el descuento: $25\\%$ de Bs. 8 es $0.25 \\times 8 = 2$ bolivianos. (También $\\frac{1}{4}$ de 8 es $8 \\div 4 = 2$).",
          "Restamos el descuento al precio original: $8 - 2 = 6$ bolivianos. Se paga Bs. 6."
        ],
        "finalAnswerLatex": "El descuento es $\\frac{1}{4} = 0.25 = 25\\%$ y se paga Bs. $6$."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: juntar numerador y denominador",
      "wrongLatex": "$\\frac{1}{4} = 14\\%$ o $0.14$ (INCORRECTO)",
      "rightTitle": "Forma correcta: dividir",
      "rightLatex": "$\\frac{1}{4} = 1 \\div 4 = 0.25 = 25\\%$",
      "whyItHappens": "Es común pensar que la fracción $\\frac{1}{4}$ se lee como 'uno cuatro' y escribir 14. Pero la barra significa división: el numerador se divide entre el denominador. Para blindarte, siempre haz la división: $1 \\div 4 = 0.25$ y luego multiplica por 100 para el porcentaje."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el decimal equivalente a $\\frac{3}{4}$?",
      "options": [
        "$0.34$",
        "$0.75$",
        "$0.43$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! $\\frac{3}{4} = 3 \\div 4 = 0.75$. Dividiste correctamente.",
      "retryFeedback": "Casi. Recuerda que $\\frac{3}{4}$ significa $3 \\div 4$. Si divides $3.00 \\div 4$, obtienes $0.75$. No juntes los números como 34."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué porcentaje representa $0.20$?",
        "options": [
          "$2\\%$",
          "$20\\%$",
          "$200\\%$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $0.20 \\times 100 = 20$, así que $0.20 = 20\\%$.",
        "retryFeedback": "Revisa: para pasar de decimal a porcentaje multiplicamos por 100. $0.20 \\times 100 = 20$, no 2 ni 200."
      }
    ],
    "funSuccessMessages": [
      "¡Dominas los tres idiomas de las cantidades!",
      "¡Excelente! Fracción, decimal y porcentaje son lo mismo.",
      "¡Así se hace! Ya puedes convertir sin miedo."
    ],
    "funErrorMessages": [
      "Tranquilo, revisa la división: la barra de fracción es dividir.",
      "Casi lo tienes. Recuerda: para porcentaje multiplica por 100 y agrega el signo."
    ]
  },
  "tema-mat-pct-calculo": {
    "topicId": "tema-mat-pct-calculo",
    "realWorldHook": "Cuando compras en el mercado o en una tienda en Bolivia, los descuentos del 10%, 20%, 25% o 50% aparecen en todas partes: en ofertas de salteñas, en la feria, o al calcular la propina. Saber calcularlos mentalmente te permite decidir al instante si una oferta es buena y evitar que te engañen.",
    "comic": {
      "mateoAsk": "Profe, ¿cómo hago para calcular rápido el 20% de 150 si no tengo calculadora? Me confundo con tanto cero.",
      "profeExplain": "Mira, el 10% es como tu billete comodín: si 10% de 300 es 30, entonces 30% son tres billetes de 30, o sea 90. Para el 20%, solo duplicas el billete del 10%.",
      "mateoAha": "¡Ah! Entonces el 10% es solo mover la coma un lugar a la izquierda, y de ahí armo todo lo demás."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ El 10%: divide entre 10",
        "title": "Para hallar el $10\\%$ de un número, divide entre 10 (o quita un cero).",
        "detail": "El porcentaje significa 'de cada 100'. Entonces $10\\% = \\frac{10}{100} = \\frac{1}{10}$. Por eso, el $10\\%$ de $300$ es $300 \\div 10 = 30$. **Solo mueves la coma un lugar a la izquierda**: $300 \\to 30.0$. Si el número tiene decimales, igual: $45 \\div 10 = 4.5$."
      },
      {
        "badge": "2️⃣ El 20%: duplica el 10%",
        "title": "El $20\\%$ es el doble del $10\\%$: $20\\% = 2 \\times 10\\%$.",
        "detail": "Si ya sabes el $10\\%$, solo lo multiplicas por 2. Por ejemplo, $10\\%$ de $150$ es $15$, entonces $20\\%$ de $150$ es $2 \\times 15 = 30$. **Siempre parte del 10%** para no equivocarte."
      },
      {
        "badge": "3️⃣ El 50%: la mitad",
        "title": "El $50\\%$ es la mitad del número: $50\\% = \\frac{50}{100} = \\frac{1}{2}$.",
        "detail": "Para el $50\\%$, simplemente divides entre 2. Por ejemplo, $50\\%$ de $80$ es $80 \\div 2 = 40$. **No necesitas pasar por el 10%**; es un atajo directo."
      },
      {
        "badge": "4️⃣ El 25%: la cuarta parte",
        "title": "El $25\\%$ es la cuarta parte: $25\\% = \\frac{25}{100} = \\frac{1}{4}$.",
        "detail": "Para el $25\\%$, divides entre 4. También puedes hallar la mitad y luego la mitad de esa mitad. Por ejemplo, $25\\%$ de $200$ es $200 \\div 4 = 50$. **Otra forma**: $50\\%$ de $200$ es $100$, y $25\\%$ es la mitad de $100$, o sea $50$."
      },
      {
        "badge": "5️⃣ Combinando: 30% = 10% + 10% + 10%",
        "title": "Para porcentajes como $30\\%$, suma tres veces el $10\\%$.",
        "detail": "Si $10\\%$ de $300$ es $30$, entonces $30\\%$ es $3 \\times 30 = 90$. **Así puedes calcular cualquier múltiplo de 10%** sumando el billete del 10% las veces necesarias. Para $15\\%$, suma el $10\\%$ más la mitad del $10\\%$ (que es $5\\%$)."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Calcular el 20% de 150",
        "problemLatex": "Halla el $20\\%$ de $150$ usando el atajo mental.",
        "stepsLatex": [
          "Paso 1: Hallamos el $10\\%$ de $150$. Para eso dividimos entre 10: $150 \\div 10 = 15$.",
          "Paso 2: El $20\\%$ es el doble del $10\\%$. Entonces multiplicamos $15 \\times 2 = 30$.",
          "Paso 3: Verificamos con la fórmula: $\\frac{20 \\times 150}{100} = \\frac{3000}{100} = 30$. ¡Coincide!"
        ],
        "finalAnswerLatex": "$20\\%$ de $150$ es $30$."
      },
      {
        "level": "EXAMEN",
        "title": "Descuento del 25% en una compra",
        "problemLatex": "Una salteña cuesta Bs. 8. Si hay un descuento del $25\\%$, ¿cuánto pagas finalmente?",
        "stepsLatex": [
          "Paso 1: Calculamos el $25\\%$ de Bs. 8. Como $25\\% = \\frac{1}{4}$, dividimos entre 4: $8 \\div 4 = 2$.",
          "Paso 2: El descuento es de Bs. 2. Entonces el precio final es $8 - 2 = 6$.",
          "Paso 3: Verificamos con la fórmula: $\\frac{25 \\times 8}{100} = \\frac{200}{100} = 2$. El descuento es Bs. 2.",
          "Paso 4: Precio final: $8 - 2 = 6$ bolivianos."
        ],
        "finalAnswerLatex": "Pagas Bs. $6$ por la salteña con descuento."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: olvidar dividir entre 100",
      "wrongLatex": "Para hallar el $20\\%$ de $150$, multiplican $20 \\times 150 = 3000$ y dicen que es $3000$.",
      "rightTitle": "Forma correcta: dividir entre 100",
      "rightLatex": "$20\\%$ de $150 = \\frac{20 \\times 150}{100} = \\frac{3000}{100} = 30$.",
      "whyItHappens": "El símbolo $\\%$ significa 'de cada 100', por eso siempre hay que dividir entre 100. Para no olvidarlo, usa el atajo mental: $10\\%$ es dividir entre 10, y luego escalas."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el $10\\%$ de $250$?",
      "options": [
        "$25$",
        "$2.5$",
        "$2500$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! El $10\\%$ de $250$ es $25$ porque $250 \\div 10 = 25$.",
      "retryFeedback": "Casi. Recuerda que el $10\\%$ es dividir entre 10, así que mueve la coma un lugar a la izquierda: $250 \\to 25$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el $25\\%$ de $80$?",
        "options": [
          "$20$",
          "$40$",
          "$8$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $25\\%$ es la cuarta parte: $80 \\div 4 = 20$.",
        "retryFeedback": "Piensa: $25\\%$ es la cuarta parte. Divide $80$ entre $4$ y obtendrás $20$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas el atajo del 10%.",
      "¡Excelente! Calcular porcentajes mentalmente es pan comido.",
      "¡Perfecto! Ahora puedes ir de compras sin calculadora."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa el paso a paso. ¡Tú puedes!",
      "Casi lo tienes. Recuerda que el 10% es dividir entre 10."
    ]
  },
  "tema-mat-dec-descuentos": {
    "topicId": "tema-mat-dec-descuentos",
    "realWorldHook": "Cuando compras una mochila en oferta en Bolivia, o cuando en una factura te agregan el IVA del 13%, estás usando descuentos y recargos. También al calcular cuánto pagas en una flota con descuento para estudiantes o al comprar salteñas con promoción.",
    "comic": {
      "mateoAsk": "Profe, si una mochila cuesta Bs. 200 y tiene 25% de descuento, ¿el descuento es Bs. 50? Pero ¿cuánto pago al final?",
      "profeExplain": "Exacto, Mateo: el descuento es Bs. 50, pero eso es lo que te ahorras. Lo que pagas es el 75% del precio, o sea Bs. 150. Es como si de cada Bs. 100 pagaras solo Bs. 75.",
      "mateoAha": "¡Ah! Entonces el descuento es lo que me quitan, y el precio final es lo que queda."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Entiende el porcentaje",
        "title": "Porcentaje como fracción de 100",
        "detail": "Un porcentaje es una parte de cada 100. Así, **25% significa 25 de cada 100**, o sea $\\frac{25}{100} = 0.25$. Para calcular un porcentaje de una cantidad, multiplicas la cantidad por el decimal o la fracción."
      },
      {
        "badge": "2️⃣ Calcula el descuento",
        "title": "Monto del descuento = Precio × porcentaje",
        "detail": "El descuento es la **cantidad de dinero que te rebajan**. Se calcula multiplicando el precio original por el porcentaje de descuento en forma decimal: $\\text{Descuento} = \\text{Precio} \\times \\frac{\\%}{100}$."
      },
      {
        "badge": "3️⃣ Calcula el precio final",
        "title": "Precio final = Precio original − Descuento",
        "detail": "Para saber cuánto pagas, **restas el descuento al precio original**: $\\text{Precio final} = \\text{Precio} - \\text{Descuento}$. También puedes usar directamente: $\\text{Precio final} = \\text{Precio} \\times \\left(1 - \\frac{\\%}{100}\\right)$."
      },
      {
        "badge": "4️⃣ Recargos e IVA",
        "title": "Recargo = Precio × porcentaje de recargo",
        "detail": "Un recargo es un **aumento** al precio. Se calcula igual: $\\text{Recargo} = \\text{Precio} \\times \\frac{\\%}{100}$. Luego se suma: $\\text{Precio final} = \\text{Precio} + \\text{Recargo}$. El IVA en Bolivia es del 13%, así que se multiplica por 0.13 y se suma."
      },
      {
        "badge": "5️⃣ Factor directo",
        "title": "Multiplica por el factor (1 ± porcentaje)",
        "detail": "Para descuento: factor = $1 - \\frac{\\%}{100}$. Para recargo: factor = $1 + \\frac{\\%}{100}$. Así, **precio final = precio original × factor**. Esto evita calcular el descuento por separado."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Descuento en una mochila",
        "problemLatex": "Una mochila cuesta Bs. 200 y tiene un descuento del 25%. ¿Cuánto pagas al final?",
        "stepsLatex": [
          "El descuento es $200 \\times 0.25 = 50$ Bs.",
          "El precio final es $200 - 50 = 150$ Bs.",
          "O directamente: $200 \\times (1 - 0.25) = 200 \\times 0.75 = 150$ Bs."
        ],
        "finalAnswerLatex": "Pagas Bs. 150."
      },
      {
        "level": "EXAMEN",
        "title": "Compra con descuento e IVA",
        "problemLatex": "Compras una pizza a Bs. 80 con 10% de descuento y luego te agregan el IVA del 13% sobre el precio con descuento. ¿Cuánto pagas en total?",
        "stepsLatex": [
          "Descuento: $80 \\times 0.10 = 8$ Bs. Precio con descuento: $80 - 8 = 72$ Bs.",
          "IVA: $72 \\times 0.13 = 9.36$ Bs.",
          "Total: $72 + 9.36 = 81.36$ Bs.",
          "O con factores: $80 \\times 0.90 \\times 1.13 = 72 \\times 1.13 = 81.36$ Bs."
        ],
        "finalAnswerLatex": "Pagas Bs. 81.36."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir descuento con precio final",
      "wrongLatex": "Mochila de Bs. 200 con 25% de descuento: responder que pagas Bs. 50 (el descuento).",
      "rightTitle": "Forma correcta: calcular el precio final",
      "rightLatex": "Descuento = $200 \\times 0.25 = 50$ Bs. Precio final = $200 - 50 = 150$ Bs.",
      "whyItHappens": "A veces calculamos el descuento y nos emocionamos con el ahorro, pero la pregunta pide lo que pagas. Para blindarte, lee dos veces: si dice '¿cuánto pagas?', resta el descuento; si dice '¿cuánto ahorras?', ese es el descuento."
    },
    "miniCheck": {
      "prompt": "⚡ Si un cuaderno cuesta Bs. 40 y tiene 10% de descuento, ¿cuánto pagas?",
      "options": [
        "Bs. 4",
        "Bs. 36",
        "Bs. 44"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! El descuento es Bs. 4, pero pagas Bs. 40 - 4 = Bs. 36.",
      "retryFeedback": "Casi: el descuento es Bs. 4, pero la pregunta es cuánto pagas. Resta ese descuento al precio original."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Un producto de Bs. 100 tiene un recargo del 13% (IVA). ¿Cuánto pagas?",
        "options": [
          "Bs. 13",
          "Bs. 113",
          "Bs. 87"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! El IVA es Bs. 13 y se suma: Bs. 100 + 13 = Bs. 113.",
        "retryFeedback": "El recargo es Bs. 13, pero debes sumarlo al precio original para obtener el total."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas descuentos y recargos.",
      "¡Eso es! Ahora puedes calcular ofertas como un experto.",
      "¡Perfecto! Sigue así, cada vez más rápido."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundir descuento con precio final. Vuelve a leer la pregunta.",
      "Casi lo tienes. Recuerda: descuento es lo que te rebajan, precio final es lo que pagas."
    ]
  },
  "tema-mat-pct-variacion": {
    "topicId": "tema-mat-pct-variacion",
    "realWorldHook": "Cuando en el mercado de La Paz un kilo de papa sube de Bs. 8 a Bs. 10, o cuando en una tienda de ropa hay un descuento del 30% y quieres saber el precio original, necesitas calcular variaciones porcentuales y hallar el 100%. También al comparar cuánto aumentó el pasaje de flota de Cochabamba a Santa Cruz.",
    "comic": {
      "mateoAsk": "Profe, si un cuaderno subió de Bs. 20 a Bs. 25, ¿por qué no puedo dividir 5 entre 25? O sea, el cambio es 5, pero ¿entre qué lo divido?",
      "profeExplain": "Imagina que tienes una torta de cumpleaños y le quitas una porción. Para saber qué fracción de la torta quitaste, comparas la porción con la torta ENTERA original, no con lo que quedó. Así, el cambio siempre se compara con el valor INICIAL, como el precio antes del aumento.",
      "mateoAha": "¡Ah! Entonces el denominador siempre es el precio viejo, el inicial. ¡Ya entendí!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Identifica el cambio",
        "title": "Cambio = Valor final - Valor inicial",
        "detail": "Primero calcula cuánto cambió el valor: **resta el valor inicial del valor final**. Si el resultado es positivo, hubo aumento; si es negativo, disminución. Por ejemplo, de Bs. 20 a Bs. 25: $25 - 20 = 5$ Bs. de aumento."
      },
      {
        "badge": "2️⃣ Divide entre el valor inicial",
        "title": "Variación porcentual = $\\frac{\\text{Cambio}}{\\text{Valor inicial}} \\times 100\\%$",
        "detail": "El cambio siempre se compara con el **valor inicial** (el precio antes del cambio). Divide el cambio entre el valor inicial y multiplica por 100 para obtener el porcentaje. Siguiendo el ejemplo: $\\frac{5}{20} = 0.25$, y $0.25 \\times 100\\% = 25\\%$."
      },
      {
        "badge": "3️⃣ Hallar el 100% a partir de un porcentaje",
        "title": "Si conoces una parte y su porcentaje, encuentra el total",
        "detail": "Si sabes que el $20\\%$ de un total es 6, puedes hallar el 100% dividiendo la parte entre el porcentaje (en decimal) o multiplicando por el factor adecuado. **Método 1:** $6 \\div 0.20 = 30$. **Método 2:** como $20\\%$ cabe 5 veces en $100\\%$, multiplicas $6 \\times 5 = 30$."
      },
      {
        "badge": "4️⃣ Verifica con la regla de tres",
        "title": "Proporción: $\\frac{\\text{Parte}}{\\text{Porcentaje}} = \\frac{\\text{Total}}{100}$",
        "detail": "Otra forma segura: si el $20\\%$ es 6, entonces el $100\\%$ es $x$. Planteas $\\frac{6}{20} = \\frac{x}{100}$. Multiplicas cruzado: $6 \\times 100 = 20 \\times x$, es decir $600 = 20x$, y $x = 30$. **Siempre obtienes el mismo resultado**."
      },
      {
        "badge": "5️⃣ Aplica a aumentos y descuentos",
        "title": "Variación porcentual en aumentos y descuentos",
        "detail": "Para un aumento: $\\text{Variación} = \\frac{\\text{Valor final} - \\text{Valor inicial}}{\\text{Valor inicial}} \\times 100\\%$. Para un descuento: si un artículo de Bs. 80 baja a Bs. 60, el cambio es $60 - 80 = -20$ (disminución de 20). La variación es $\\frac{-20}{80} \\times 100\\% = -25\\%$, es decir, **una disminución del 25%**."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Aumento del precio de un cuaderno",
        "problemLatex": "Un cuaderno costaba Bs. 20 y ahora cuesta Bs. 25. ¿Cuál es el porcentaje de aumento?",
        "stepsLatex": [
          "Paso 1: Calculamos el cambio: $25 - 20 = 5$ Bs. (aumento).",
          "Paso 2: Dividimos el cambio entre el valor inicial: $\\frac{5}{20} = 0.25$.",
          "Paso 3: Multiplicamos por $100\\%$: $0.25 \\times 100\\% = 25\\%$."
        ],
        "finalAnswerLatex": "El aumento fue del $25\\%$."
      },
      {
        "level": "EXAMEN",
        "title": "Hallar el precio original con descuento",
        "problemLatex": "Después de un descuento del $20\\%$, una salteña cuesta Bs. 12. ¿Cuál era el precio original?",
        "stepsLatex": [
          "Paso 1: Si el descuento es del $20\\%$, el precio final es el $80\\%$ del precio original. Entonces, $80\\%$ del precio original = Bs. 12.",
          "Paso 2: Convertimos $80\\%$ a decimal: $0.80$. Planteamos $0.80 \\times \\text{original} = 12$.",
          "Paso 3: Despejamos: $\\text{original} = \\frac{12}{0.80} = 15$.",
          "Paso 4: Verificamos: $20\\%$ de 15 es $0.20 \\times 15 = 3$; $15 - 3 = 12$. ¡Correcto!"
        ],
        "finalAnswerLatex": "El precio original era Bs. 15."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Dividir entre el precio nuevo",
      "wrongLatex": "Para el cuaderno que subió de Bs. 20 a Bs. 25, calcular $\\frac{5}{25} = 0.20 = 20\\%$ (incorrecto).",
      "rightTitle": "Forma correcta: Dividir entre el precio inicial",
      "rightLatex": "$\\frac{5}{20} = 0.25 = 25\\%$ (correcto).",
      "whyItHappens": "Es común pensar que el cambio se compara con el precio final porque es el que ves ahora. Pero el porcentaje de cambio siempre se basa en el valor de partida. Para blindarte, pregúntate: '¿Respecto a qué valor cambió?' La respuesta es el valor inicial."
    },
    "miniCheck": {
      "prompt": "⚡ Si un producto sube de Bs. 50 a Bs. 60, ¿cuál es el porcentaje de aumento?",
      "options": [
        "$\\frac{10}{50} \\times 100\\% = 20\\%$",
        "$\\frac{10}{60} \\times 100\\% \\approx 16.67\\%$",
        "$\\frac{60}{50} \\times 100\\% = 120\\%$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! El cambio es 10 y se divide entre el valor inicial 50, dando 20%.",
      "retryFeedback": "Casi. Recuerda: el cambio (10) se divide entre el precio INICIAL (50), no entre el final."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si el $30\\%$ de un total es 18, ¿cuál es el total (100%)?",
        "options": [
          "54",
          "60",
          "6"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $18 \\div 0.30 = 60$.",
        "retryFeedback": "Pista: divide la parte (18) entre el porcentaje en decimal (0.30)."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas la variación porcentual.",
      "¡Genial! Ahora sabes hallar el 100% original.",
      "¡Perfecto! Sigue así, campeón."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa si dividiste entre el valor inicial.",
      "Casi lo tienes, recuerda que el denominador es el precio viejo."
    ]
  }
};
