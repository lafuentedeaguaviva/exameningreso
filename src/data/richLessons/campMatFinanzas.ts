import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas "Cero Saltos" generadas con DeepSeek y auditadas para camp-mat-finanzas.
 * Archivo modular autogenerado por scripts/generate-rich-math-lessons.mjs
 */
export const CAMP_MAT_FINANZAS_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-mat-fin-ahorro": {
    "topicId": "tema-mat-fin-ahorro",
    "realWorldHook": "Cada semana recibes tu mesada o el dinero para tus gastos en el colegio. Si no calculas bien cuánto entra y cuánto sale, nunca sabrás cuánto puedes ahorrar para comprarte ese celular, unos audífonos o ir al paseo de fin de año con tus amigos.",
    "comic": {
      "mateoAsk": "Profe, yo recibo Bs. 100 cada semana, pero al final nunca me queda nada. ¿Cómo hago para ahorrar si todo se me va en salteñas y pasajes?",
      "profeExplain": "Mateo, piensa en tu alcancía como un balde con una fuga: primero tienes que saber cuánta agua entra (ingresos) y cuánta se escapa por los agujeros (gastos). El ahorro es el agua que queda dentro, y si la multiplicas por las semanas, llenas el balde hasta la meta.",
      "mateoAha": "¡Ah! Entonces no es guardar lo que sobra, sino calcular lo que queda después de restar los gastos y multiplicarlo por las semanas."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Identifica tus ingresos",
        "title": "Ingresos semanales: $I$",
        "detail": "Suma todo el dinero que recibes en una semana: mesada, propinas, ventas de empanadas, etc. Por ejemplo, si recibes Bs. 100 de mesada y Bs. 20 por vender salteñas, tus ingresos son $I = 100 + 20 = 120$ Bs. **Anota siempre este número al inicio de la semana.**"
      },
      {
        "badge": "2️⃣ Suma tus gastos",
        "title": "Gastos semanales: $G$",
        "detail": "Haz una lista de todos los gastos de la semana: pasajes, comida, cuadernos, salidas. Por ejemplo: pasajes Bs. 20, salteñas Bs. 15, cuaderno Bs. 5. Suma: $G = 20 + 15 + 5 = 40$ Bs. **Sé honesto y no olvides los gastos pequeños.**"
      },
      {
        "badge": "3️⃣ Calcula el ahorro semanal",
        "title": "Ahorro semanal: $A = I - G$",
        "detail": "Resta los gastos de los ingresos: $A = 120 - 40 = 80$ Bs. Este es el dinero que realmente te queda cada semana. **Si el resultado es negativo, estás gastando más de lo que recibes y debes ajustar.**"
      },
      {
        "badge": "4️⃣ Define tu meta y calcula las semanas",
        "title": "Meta de ahorro: $M$ y semanas: $S = \\frac{M}{A}$",
        "detail": "Supón que quieres comprar unos audífonos de Bs. 400. Entonces $M = 400$. Para saber cuántas semanas necesitas, divide la meta entre el ahorro semanal: $S = \\frac{400}{80} = 5$ semanas. **Si el resultado no es entero, redondea hacia arriba porque no puedes ahorrar fracciones de semana.**"
      },
      {
        "badge": "5️⃣ Verifica tu plan",
        "title": "Comprobación: $A \\times S = M$",
        "detail": "Multiplica el ahorro semanal por las semanas para ver si alcanzas la meta: $80 \\times 5 = 400$ Bs. ¡Exacto! **Siempre verifica que el producto coincida con la meta; si no, revisa tus cálculos.**"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ahorro semanal y meta sencilla",
        "problemLatex": "Recibes Bs. 100 de mesada cada semana. Gastas Bs. 40 en pasajes y comida. ¿Cuánto ahorras por semana? Si quieres comprar un cuaderno digital de Bs. 240, ¿en cuántas semanas lo lograrás?",
        "stepsLatex": [
          "Ingresos semanales: $I = 100$ Bs.",
          "Gastos semanales: $G = 40$ Bs.",
          "Ahorro semanal: $A = I - G = 100 - 40 = 60$ Bs.",
          "Meta: $M = 240$ Bs.",
          "Semanas necesarias: $S = \\frac{M}{A} = \\frac{240}{60} = 4$ semanas.",
          "Verificación: $60 \\times 4 = 240$ Bs. ¡Correcto!"
        ],
        "finalAnswerLatex": "Ahorras Bs. 60 por semana y necesitas 4 semanas para alcanzar Bs. 240."
      },
      {
        "level": "EXAMEN",
        "title": "Presupuesto con gastos variables y meta",
        "problemLatex": "Mateo recibe Bs. 150 cada semana por su mesada y trabajos ocasionales. Sus gastos semanales son: pasajes Bs. 30, alimentación Bs. 50, materiales del colegio Bs. 20 y salidas Bs. 25. Si quiere ahorrar para una bicicleta de Bs. 900, ¿cuántas semanas necesitará? Además, si decide reducir sus salidas a Bs. 10, ¿cuántas semanas ahorrará?",
        "stepsLatex": [
          "Ingresos semanales: $I = 150$ Bs.",
          "Gastos originales: $G = 30 + 50 + 20 + 25 = 125$ Bs.",
          "Ahorro semanal original: $A = 150 - 125 = 25$ Bs.",
          "Semanas para la bicicleta: $S = \\frac{900}{25} = 36$ semanas.",
          "Si reduce salidas a Bs. 10, nuevos gastos: $G' = 30 + 50 + 20 + 10 = 110$ Bs.",
          "Nuevo ahorro semanal: $A' = 150 - 110 = 40$ Bs.",
          "Nuevas semanas: $S' = \\frac{900}{40} = 22.5$ semanas. Como no se puede fraccionar, redondeamos a 23 semanas.",
          "Verificación: $40 \\times 23 = 920$ Bs., que supera la meta de 900 Bs."
        ],
        "finalAnswerLatex": "Con gastos originales necesitará 36 semanas; reduciendo salidas, necesitará 23 semanas (redondeando hacia arriba)."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Multiplicar todo el ingreso sin restar gastos",
      "wrongLatex": "Si recibes Bs. 100 y quieres ahorrar para Bs. 400, erróneamente calculas $\\frac{400}{100} = 4$ semanas, ignorando que gastas Bs. 40 cada semana.",
      "rightTitle": "Forma correcta: Restar gastos primero",
      "rightLatex": "Ahorro semanal = $100 - 40 = 60$ Bs. Luego $\\frac{400}{60} \\approx 6.67$, redondeando a 7 semanas.",
      "whyItHappens": "Olvidamos que no todo el ingreso está disponible para ahorrar; los gastos son inevitables. Para blindarte, escribe siempre la fórmula $A = I - G$ antes de dividir."
    },
    "miniCheck": {
      "prompt": "⚡ Si tus ingresos semanales son Bs. 80 y tus gastos son Bs. 30, ¿cuál es tu ahorro semanal?",
      "options": [
        "Bs. 110",
        "Bs. 50",
        "Bs. 30"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Restaste correctamente: $80 - 30 = 50$ Bs. Ese es tu ahorro semanal.",
      "retryFeedback": "Casi. Recuerda que el ahorro es ingresos menos gastos: $80 - 30$. Intenta de nuevo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si ahorras Bs. 50 por semana y quieres juntar Bs. 300, ¿cuántas semanas necesitas?",
        "options": [
          "6 semanas",
          "5 semanas",
          "7 semanas"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $300 \\div 50 = 6$ semanas. ¡Meta alcanzada!",
        "retryFeedback": "Revisa la división: $300 \\div 50$. Piensa cuántas veces cabe 50 en 300."
      }
    ],
    "funSuccessMessages": [
      "¡Eres un crack del ahorro!",
      "¡Meta financiera desbloqueada!",
      "¡Sigue así, tu alcancía te lo agradece!"
    ],
    "funErrorMessages": [
      "Tranquilo, los errores son parte del aprendizaje. Revisa la resta y vuelve a intentar.",
      "Casi lo tienes. Recuerda: primero ingresos, luego gastos, y la diferencia es el ahorro."
    ]
  },
  "tema-mat-fin-ofertas": {
    "topicId": "tema-mat-fin-ofertas",
    "realWorldHook": "En el mercado de tu ciudad, en el supermercado o en la tienda de la esquina, ves ofertas como '3 salteñas por Bs. 15' o '5 empanadas por Bs. 20'. Para saber cuál te conviene más, necesitas comparar el precio por unidad, no solo el precio total. Esto te ayuda a ahorrar en el día a día y a tomar decisiones inteligentes con tu dinero.",
    "comic": {
      "mateoAsk": "Profe, si un paquete de 3 jugos cuesta Bs. 24 y otro de 5 jugos cuesta Bs. 35, ¿no es más barato el de 3 porque cuesta menos en total?",
      "profeExplain": "Imagina que compras jugos para compartir con tus amigos. No importa cuánto pagas en total, sino cuánto te cuesta cada jugo individualmente. Es como comparar el precio de una salteña suelta con el de un paquete de 3: necesitas saber el precio por salteña.",
      "mateoAha": "¡Ah! Entonces el de 5 jugos es más barato por jugo, aunque pague más en total. ¡Tengo que dividir!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Entender el precio unitario",
        "title": "¿Qué es el precio unitario?",
        "detail": "El **precio unitario** es lo que cuesta **una sola unidad** de un producto. Se calcula dividiendo el **precio total** entre la **cantidad de unidades**. Así puedes comparar ofertas con diferentes tamaños de paquete."
      },
      {
        "badge": "2️⃣ Fórmula del precio unitario",
        "title": "$\\text{Precio Unitario} = \\frac{\\text{Precio Total}}{\\text{Cantidad}}$",
        "detail": "Esta fórmula te da el costo por unidad. Por ejemplo, si pagas Bs. 24 por 3 jugos, divides $24 \\div 3 = 8$. Eso significa que cada jugo cuesta Bs. 8. **Siempre divide el precio total entre la cantidad**."
      },
      {
        "badge": "3️⃣ Comparar ofertas",
        "title": "Compara los precios unitarios",
        "detail": "Para saber qué oferta conviene más, calcula el precio unitario de cada una y **compara los resultados**. El que tenga el **precio unitario más bajo** es la mejor oferta. No te dejes llevar solo por el precio total."
      },
      {
        "badge": "4️⃣ Ejemplo con jugos",
        "title": "Oferta A: 3 jugos por Bs. 24 vs. Oferta B: 5 jugos por Bs. 35",
        "detail": "Calcula: Oferta A: $24 \\div 3 = 8$ Bs. por jugo. Oferta B: $35 \\div 5 = 7$ Bs. por jugo. Como $7 < 8$, la **Oferta B** es más barata por unidad, aunque el precio total sea mayor."
      },
      {
        "badge": "5️⃣ Cuidado con la trampa",
        "title": "No elijas solo por el precio total",
        "detail": "La trampa común es pensar que el paquete más barato en total es siempre el mejor. **Siempre calcula el precio unitario** para comparar correctamente. A veces pagar más en total te da más producto y un mejor precio por unidad."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Comparar salteñas",
        "problemLatex": "En el mercado, un paquete de 3 salteñas cuesta Bs. 15 y un paquete de 5 salteñas cuesta Bs. 20. ¿Cuál oferta tiene el precio unitario más bajo?",
        "stepsLatex": [
          "Calcula el precio unitario del paquete de 3: $15 \\div 3 = 5$ Bs. por salteña.",
          "Calcula el precio unitario del paquete de 5: $20 \\div 5 = 4$ Bs. por salteña.",
          "Compara: $4 < 5$, así que el paquete de 5 tiene el precio unitario más bajo."
        ],
        "finalAnswerLatex": "El paquete de 5 salteñas es más conveniente porque cada salteña cuesta Bs. 4 en lugar de Bs. 5."
      },
      {
        "level": "EXAMEN",
        "title": "Ofertas de cuadernos",
        "problemLatex": "Una librería ofrece: 2 cuadernos por Bs. 10, 4 cuadernos por Bs. 18 y 6 cuadernos por Bs. 24. ¿Cuál es la mejor oferta? Calcula el precio unitario de cada una.",
        "stepsLatex": [
          "Oferta 1: $10 \\div 2 = 5$ Bs. por cuaderno.",
          "Oferta 2: $18 \\div 4 = 4.5$ Bs. por cuaderno.",
          "Oferta 3: $24 \\div 6 = 4$ Bs. por cuaderno.",
          "Compara: $4 < 4.5 < 5$, así que la oferta de 6 cuadernos por Bs. 24 tiene el precio unitario más bajo."
        ],
        "finalAnswerLatex": "La mejor oferta es 6 cuadernos por Bs. 24, con un precio unitario de Bs. 4 por cuaderno."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Elegir solo por precio total",
      "wrongLatex": "Paquete A: 3 jugos por Bs. 24 (total Bs. 24) vs. Paquete B: 5 jugos por Bs. 35 (total Bs. 35). Elegir A porque Bs. 24 < Bs. 35.",
      "rightTitle": "Forma correcta: Comparar precio unitario",
      "rightLatex": "Paquete A: $24 \\div 3 = 8$ Bs./jugo. Paquete B: $35 \\div 5 = 7$ Bs./jugo. Como $7 < 8$, el Paquete B es mejor.",
      "whyItHappens": "Es natural pensar que pagar menos en total es mejor, pero eso ignora la cantidad. Para blindarte, **siempre divide** antes de decidir."
    },
    "miniCheck": {
      "prompt": "⚡ Si un paquete de 4 empanadas cuesta Bs. 12 y otro de 6 empanadas cuesta Bs. 18, ¿cuál tiene el precio unitario más bajo?",
      "options": [
        "El paquete de 4 empanadas",
        "El paquete de 6 empanadas",
        "Ambos tienen el mismo precio unitario"
      ],
      "correctIndex": 2,
      "successFeedback": "¡Correcto! $12 \\div 4 = 3$ Bs. y $18 \\div 6 = 3$ Bs. Ambos cuestan Bs. 3 por empanada.",
      "retryFeedback": "Casi. Calcula el precio unitario de cada paquete: divide el precio total entre la cantidad de empanadas."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Un paquete de 2 gaseosas cuesta Bs. 10 y otro de 3 gaseosas cuesta Bs. 12. ¿Cuál es la mejor oferta?",
        "options": [
          "El paquete de 2 gaseosas",
          "El paquete de 3 gaseosas",
          "No se puede determinar"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $10 \\div 2 = 5$ Bs. por gaseosa y $12 \\div 3 = 4$ Bs. por gaseosa. El de 3 es más barato por unidad.",
        "retryFeedback": "Recuerda dividir: precio total entre cantidad. Luego compara los resultados."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya sabes comparar ofertas como un experto.",
      "¡Genial! Ahora puedes ahorrar dinero en tus compras.",
      "¡Perfecto! El precio unitario es tu mejor aliado."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la división: precio total entre cantidad.",
      "Casi lo tienes. Recuerda que el precio unitario es el costo por una sola unidad."
    ]
  },
  "tema-mat-fin-interes": {
    "topicId": "tema-mat-fin-interes",
    "realWorldHook": "Cuando guardas tus ahorros en una libreta de ahorro del banco o en una cooperativa, el dinero crece gracias al interés. Por ejemplo, si ahorras para comprar una salteña o una pizza, el banco te paga un extra por tener tu dinero guardado. En Bolivia, muchas familias usan el interés simple para planificar sus ahorros y cumplir metas como un viaje o comprar cuadernos.",
    "comic": {
      "mateoAsk": "Profe, si guardo Bs. 500 en el banco al 10% anual, ¿al final del año tendré Bs. 500 o Bs. 550? ¿Y si lo dejo 2 años?",
      "profeExplain": "Imagina que el banco es como un amigo que te paga una 'renta' por cuidar tu dinero. Esa renta es un porcentaje de lo que guardaste, y se calcula por cada año. Así, el interés es solo la renta extra, no tu capital.",
      "mateoAha": "¡Ah! Entonces el interés es como la propina que me dan por prestar mi dinero, y mi capital sigue siendo mío."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Entiende la fórmula",
        "title": "Fórmula del interés simple: $I = \\frac{C \\cdot r \\cdot t}{100}$",
        "detail": "El interés ($I$) se calcula multiplicando el **capital inicial** ($C$), la **tasa de interés anual** ($r$ en porcentaje) y el **tiempo en años** ($t$), y luego dividiendo entre 100. Esto funciona porque la tasa está en porcentaje, así que dividir entre 100 la convierte a decimal. Por ejemplo, si $C=500$, $r=10$, $t=2$, entonces $I = \\frac{500 \\cdot 10 \\cdot 2}{100}$."
      },
      {
        "badge": "2️⃣ Identifica los datos",
        "title": "Reconoce $C$, $r$ y $t$ en el problema",
        "detail": "Antes de calcular, extrae los datos: **Capital inicial** ($C$) es el dinero que depositas, **tasa** ($r$) es el porcentaje anual (sin el signo %), y **tiempo** ($t$) son los años. Si el tiempo está en meses, conviértelo a años dividiendo entre 12. Por ejemplo, 6 meses = $\\frac{6}{12} = 0.5$ años."
      },
      {
        "badge": "3️⃣ Multiplica sin saltos",
        "title": "Multiplica $C \\cdot r \\cdot t$ paso a paso",
        "detail": "Primero multiplica $C \\cdot r$: $500 \\cdot 10 = 5000$. Luego multiplica por $t$: $5000 \\cdot 2 = 10000$. Finalmente divide entre 100: $\\frac{10000}{100} = 100$. Así obtienes el interés ganado: **Bs. 100**."
      },
      {
        "badge": "4️⃣ Distingue interés de monto total",
        "title": "El interés es solo la ganancia; el monto total es $C + I$",
        "detail": "El interés ($I$) es lo que el banco te paga extra. El **monto total** ($M$) es tu capital más el interés: $M = C + I$. En el ejemplo, $M = 500 + 100 = 600$ Bs. Si la pregunta pide '¿cuánto tendrás en total?', debes sumar; si pide '¿cuánto interés ganaste?', solo da $I$."
      },
      {
        "badge": "5️⃣ Verifica con la lógica",
        "title": "Comprueba que el interés sea razonable",
        "detail": "Si la tasa es del 10% anual, en un año el interés es $10\\%$ de $C$: $0.10 \\cdot 500 = 50$. En 2 años, $50 \\cdot 2 = 100$. Coincide con la fórmula. Siempre puedes calcular el interés anual primero y luego multiplicar por los años para verificar."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Interés simple en 2 años",
        "problemLatex": "Calcula el interés simple que genera un capital de Bs. 500 al $10\\%$ anual durante 2 años.",
        "stepsLatex": [
          "Identificamos: $C = 500$, $r = 10$, $t = 2$.",
          "Aplicamos la fórmula: $I = \\frac{C \\cdot r \\cdot t}{100} = \\frac{500 \\cdot 10 \\cdot 2}{100}$.",
          "Multiplicamos: $500 \\cdot 10 = 5000$; luego $5000 \\cdot 2 = 10000$.",
          "Dividimos: $\\frac{10000}{100} = 100$."
        ],
        "finalAnswerLatex": "El interés ganado es $I = 100$ Bs."
      },
      {
        "level": "EXAMEN",
        "title": "Interés simple con tiempo en meses",
        "problemLatex": "Una cooperativa paga una tasa de interés simple del $8\\%$ anual. Si depositas Bs. 1200 durante 6 meses, ¿cuánto interés ganarás?",
        "stepsLatex": [
          "Identificamos: $C = 1200$, $r = 8$, $t = 6$ meses. Convertimos a años: $t = \\frac{6}{12} = 0.5$ años.",
          "Aplicamos la fórmula: $I = \\frac{1200 \\cdot 8 \\cdot 0.5}{100}$.",
          "Multiplicamos: $1200 \\cdot 8 = 9600$; luego $9600 \\cdot 0.5 = 4800$.",
          "Dividimos: $\\frac{4800}{100} = 48$."
        ],
        "finalAnswerLatex": "El interés ganado es $I = 48$ Bs."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Sumar el capital al interés cuando solo piden interés",
      "wrongLatex": "Si $C=500$, $r=10\\%$, $t=2$, el interés es $I=100$. Error: responder $500+100=600$ Bs cuando la pregunta pide solo el interés.",
      "rightTitle": "Forma correcta: identificar qué se pide",
      "rightLatex": "Si la pregunta dice '¿cuánto interés ganaste?', la respuesta es $I=100$ Bs. Si dice '¿cuánto tendrás en total?', entonces $M=500+100=600$ Bs.",
      "whyItHappens": "Confundimos el interés con el monto total porque pensamos en el dinero que tendremos al final. Para evitarlo, lee con cuidado: si la pregunta usa 'interés', 'ganancia' o 'renta', solo calcula $I$; si usa 'monto total' o 'saldo final', suma $C+I$."
    },
    "miniCheck": {
      "prompt": "⚡ Si depositas Bs. 800 al $5\\%$ anual durante 3 años, ¿cuál es el interés simple ganado?",
      "options": [
        "$I = 120$ Bs",
        "$I = 920$ Bs",
        "$I = 40$ Bs"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! Aplicaste $I = \\frac{800 \\cdot 5 \\cdot 3}{100} = \\frac{12000}{100} = 120$ Bs. El interés es solo la ganancia, no el total.",
      "retryFeedback": "Revisa la fórmula: $I = \\frac{C \\cdot r \\cdot t}{100}$. Multiplica $800 \\cdot 5 = 4000$, luego $4000 \\cdot 3 = 12000$, y divide entre 100. El resultado es 120 Bs. No sumes el capital."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el monto total después de 2 años si el capital es Bs. 1000 y el interés simple ganado es Bs. 200?",
        "options": [
          "Bs. 200",
          "Bs. 1200",
          "Bs. 1000"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! El monto total es $M = C + I = 1000 + 200 = 1200$ Bs.",
        "retryFeedback": "Recuerda: el monto total incluye el capital inicial más el interés. Suma $1000 + 200 = 1200$ Bs."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Dominas el interés simple como un experto en finanzas.",
      "¡Muy bien! Cada cálculo correcto te acerca a ser un genio de los ahorros.",
      "¡Felicidades! El banco te pagaría una renta por tu cerebro matemático."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la fórmula y los datos. ¡Puedes lograrlo!",
      "Casi lo tienes. Recuerda distinguir entre interés y monto total. ¡Sigue intentando!"
    ]
  }
};
