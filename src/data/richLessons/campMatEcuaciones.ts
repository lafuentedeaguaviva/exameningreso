import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas "Cero Saltos" generadas con DeepSeek y auditadas para camp-mat-ecuaciones.
 * Archivo modular autogenerado por scripts/generate-rich-math-lessons.mjs
 */
export const CAMP_MAT_ECUACIONES_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-mat-ecuaciones-lineales": {
    "topicId": "tema-mat-ecuaciones-lineales",
    "realWorldHook": "Cuando compras salteñas para compartir con tus amigos y quieres saber cuánto cuesta cada una si pagaste Bs. 50 en total y además compraste una gaseosa de Bs. 8, necesitas resolver una ecuación lineal. También al calcular cuántos viajes en flota puedes hacer con cierto presupuesto, o cuántas horas debes estudiar para alcanzar una nota deseada.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué cuando paso un número al otro lado del igual cambia de signo? ¿No sería más fácil solo moverlo sin cambiar nada?",
      "profeExplain": "Imagina una balanza en equilibrio: si en el platillo izquierdo tienes $3x - 7$ y en el derecho $14$, para quitar el $-7$ de la izquierda debes sumar $7$ en ambos platillos. Así la balanza sigue equilibrada y el $-7$ desaparece porque $-7+7=0$. No es magia, es hacer la operación contraria en los dos lados.",
      "mateoAha": "¡Ah! Entonces no es que el número cambie de signo por arte de magia, sino que sumo lo contrario en ambos lados para que se cancele. ¡Tiene sentido!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Entiende la balanza",
        "title": "Una ecuación es una balanza en equilibrio: $izquierda = derecha$",
        "detail": "El signo $=$ significa que lo que hay a la izquierda pesa exactamente lo mismo que lo que hay a la derecha. Si sumas, restas, multiplicas o divides por un número (distinto de cero) en un lado, debes hacer **exactamente lo mismo** en el otro lado para mantener el equilibrio. El objetivo es dejar la incógnita $x$ sola en un platillo."
      },
      {
        "badge": "2️⃣ Aísla el término con x",
        "title": "Quita lo que suma o resta junto a $x$ usando la operación contraria",
        "detail": "Si tienes $ax + b = c$, el término $b$ está sumando (o restando) a $ax$. Para eliminarlo, **suma o resta el opuesto de $b$ en ambos lados**. Por ejemplo, si $b$ es $-7$, sumas $7$ en ambos lados porque $-7+7=0$. Así obtienes $ax = c - b$."
      },
      {
        "badge": "3️⃣ Despeja x dividiendo",
        "title": "Si $ax = d$, divide ambos lados entre $a$ para dejar $x$ sola",
        "detail": "El coeficiente $a$ está multiplicando a $x$. La operación contraria es dividir. Divides **ambos lados** entre $a$ (con $a \\neq 0$): $\\frac{ax}{a} = \\frac{d}{a}$, y como $\\frac{a}{a}=1$, queda $x = \\frac{d}{a}$. Recuerda que $d$ es el resultado después de haber quitado $b$."
      },
      {
        "badge": "4️⃣ Verifica tu solución",
        "title": "Sustituye el valor de $x$ en la ecuación original y comprueba la igualdad",
        "detail": "Reemplaza el valor encontrado en la ecuación original. Si ambos lados dan lo mismo, la solución es correcta. Por ejemplo, en $3x - 7 = 14$, si $x=7$, entonces $3(7)-7 = 21-7 = 14$, que coincide con el lado derecho. **Siempre verifica** para detectar errores de signo o de operaciones."
      },
      {
        "badge": "5️⃣ Fórmula general",
        "title": "Resumen: $ax + b = c \\Rightarrow x = \\frac{c - b}{a}$",
        "detail": "Esta fórmula resume los pasos: primero resta $b$ a ambos lados (o suma su opuesto) para obtener $ax = c - b$, luego divide entre $a$ para obtener $x = \\frac{c - b}{a}$. Úsala como atajo, pero **comprende cada paso** para no equivocarte con los signos."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Resolver una ecuación lineal sencilla",
        "problemLatex": "Resuelve $2x + 5 = 13$.",
        "stepsLatex": [
          "Paso 1: El término $+5$ está sumando a $2x$. Para eliminarlo, restamos $5$ en ambos lados: $2x + 5 - 5 = 13 - 5$.",
          "Paso 2: Simplificamos: $2x = 8$.",
          "Paso 3: El coeficiente $2$ multiplica a $x$. Dividimos ambos lados entre $2$: $\\frac{2x}{2} = \\frac{8}{2}$.",
          "Paso 4: Simplificamos: $x = 4$.",
          "Paso 5: Verificamos: $2(4) + 5 = 8 + 5 = 13$. ¡Correcto!"
        ],
        "finalAnswerLatex": "$x = 4$"
      },
      {
        "level": "EXAMEN",
        "title": "Ecuación con término negativo y verificación",
        "problemLatex": "Resuelve $3x - 7 = 14$ y verifica tu respuesta.",
        "stepsLatex": [
          "Paso 1: El término $-7$ está restando a $3x$. Para eliminarlo, sumamos $7$ en ambos lados: $3x - 7 + 7 = 14 + 7$.",
          "Paso 2: Simplificamos: $3x = 21$.",
          "Paso 3: Dividimos ambos lados entre $3$: $\\frac{3x}{3} = \\frac{21}{3}$.",
          "Paso 4: Simplificamos: $x = 7$.",
          "Paso 5: Verificamos: $3(7) - 7 = 21 - 7 = 14$. Coincide con el lado derecho, así que la solución es correcta."
        ],
        "finalAnswerLatex": "$x = 7$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: olvidar cambiar el signo al trasladar un término",
      "wrongLatex": "En $3x - 7 = 14$, pasar el $-7$ al otro lado como $-7$: $3x = 14 - 7 = 7$, luego $x = \\frac{7}{3}$. **Incorrecto**.",
      "rightTitle": "Forma correcta: sumar 7 en ambos lados",
      "rightLatex": "$3x - 7 + 7 = 14 + 7 \\Rightarrow 3x = 21 \\Rightarrow x = 7$. **Correcto**.",
      "whyItHappens": "El error ocurre porque se piensa que 'pasar' un término es solo moverlo, pero en realidad estamos **sumando o restando** su opuesto en ambos lados. Para blindarte, pregúntate: '¿Qué operación está haciendo este número? ¿Cómo la deshago?' y hazla en los dos lados."
    },
    "miniCheck": {
      "prompt": "⚡ En la ecuación $5x + 2 = 17$, ¿cuál es el primer paso correcto para despejar $x$?",
      "options": [
        "Restar 2 en ambos lados: $5x = 15$",
        "Dividir entre 5 en ambos lados: $x + 2 = \\frac{17}{5}$",
        "Sumar 2 en ambos lados: $5x = 19$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Para eliminar el $+2$ que suma a $5x$, restamos 2 en ambos lados y mantenemos el equilibrio. Luego dividiremos entre 5.",
      "retryFeedback": "Casi. Recuerda que el $+2$ está sumando; para deshacerlo, debes restar 2 en ambos lados, no dividir todavía ni sumar."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si $4x - 3 = 9$, ¿cuál es el valor de $x$?",
        "options": [
          "$x = 3$",
          "$x = 1.5$",
          "$x = 12$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Sumaste 3 en ambos lados: $4x = 12$, y luego dividiste entre 4: $x = 3$.",
        "retryFeedback": "Revisa: primero suma 3 en ambos lados para obtener $4x = 12$, luego divide entre 4. El resultado es $x = 3$."
      }
    ],
    "funSuccessMessages": [
      "¡Balanza equilibrada! Sigue así.",
      "¡Despejaste la x como un campeón!",
      "¡Correcto! La ecuación no tiene secretos para ti."
    ],
    "funErrorMessages": [
      "Tranquilo, revisa si hiciste la misma operación en ambos lados.",
      "Casi lo tienes. Recuerda: lo que haces en un platillo, lo haces en el otro."
    ]
  },
  "tema-mat-ec-parentesis": {
    "topicId": "tema-mat-ec-parentesis",
    "realWorldHook": "Cuando compras 3 combos de salteña + refresco, pagas 3 salteñas y 3 refrescos. En una flota, si el pasaje de adulto es $x$ y el de niño es $x-2$, para 4 adultos y 2 niños el costo total es $4x + 2(x-2)$. Así, las ecuaciones con paréntesis aparecen al calcular gastos, descuentos o mezclas en la vida diaria boliviana.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en $3(x+2)$ no puedo simplemente escribir $3x+2$? Si el 3 está afuera, ¿no solo multiplica a la $x$?",
      "profeExplain": "Imagina que compras 3 combos iguales de (hamburguesa + soda). No recibes 3 hamburguesas y una sola soda, ¿verdad? Recibes 3 hamburguesas Y 3 sodas. La propiedad distributiva es exactamente eso: el número de afuera multiplica a TODO lo que está adentro del paréntesis.",
      "mateoAha": "¡Ah! Entonces el 3 multiplica a la $x$ y también al 2. ¡No puedo dejar al 2 sin multiplicar!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ La regla de oro",
        "title": "Propiedad distributiva: $k(x + a) = kx + ka$",
        "detail": "El número $k$ que está fuera del paréntesis multiplica a **cada término** dentro: primero a $x$ y luego a $a$. **Nunca** se multiplica solo al primero. Esta regla también funciona con resta: $k(x - a) = kx - ka$."
      },
      {
        "badge": "2️⃣ Aplicar la distributiva",
        "title": "Multiplicar el factor externo por cada término interno",
        "detail": "Si tienes $3(x + 2)$, multiplicas $3 \\cdot x = 3x$ y $3 \\cdot 2 = 6$. Luego escribes $3x + 6$. **Verifica** que ambos términos hayan sido multiplicados. Si hay un signo menos, como $5(x - 4)$, queda $5x - 20$."
      },
      {
        "badge": "3️⃣ Resolver la ecuación",
        "title": "Despejar la incógnita después de eliminar paréntesis",
        "detail": "Una vez sin paréntesis, la ecuación es lineal simple. Por ejemplo: $3x + 6 = 21$. Restas 6 a ambos lados: $3x = 15$. Luego divides entre 3: $x = 5$. **Siempre** realiza la misma operación en ambos lados para mantener la igualdad."
      },
      {
        "badge": "4️⃣ Cuando hay paréntesis en ambos lados",
        "title": "Distribuir en cada lado antes de simplificar",
        "detail": "Si la ecuación es $2(x + 3) = 4(x - 1)$, aplicas distributiva en ambos lados: $2x + 6 = 4x - 4$. Luego agrupas términos semejantes: pasa $2x$ al otro lado restando y $-4$ sumando: $6 + 4 = 4x - 2x$, es decir $10 = 2x$, y $x = 5$. **No olvides** distribuir en los dos lados."
      },
      {
        "badge": "5️⃣ Dividir ambos lados (alternativa)",
        "title": "Si el paréntesis está multiplicado por un número, puedes dividir primero",
        "detail": "En $3(x + 2) = 21$, como el 3 multiplica a todo el paréntesis, puedes dividir ambos lados entre 3: $x + 2 = 7$. Luego restas 2: $x = 5$. **Esta estrategia** es útil cuando el número divide exactamente al otro lado. Pero si no divide exacto, es mejor distribuir."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ecuación con paréntesis simple",
        "problemLatex": "Resuelve $4(x + 3) = 28$.",
        "stepsLatex": [
          "Aplicamos la propiedad distributiva: $4 \\cdot x + 4 \\cdot 3 = 28$, es decir $4x + 12 = 28$.",
          "Restamos 12 a ambos lados: $4x = 28 - 12 = 16$.",
          "Dividimos entre 4: $x = \\frac{16}{4} = 4$.",
          "Verificación: $4(4 + 3) = 4 \\cdot 7 = 28$. ¡Correcto!"
        ],
        "finalAnswerLatex": "$x = 4$"
      },
      {
        "level": "EXAMEN",
        "title": "Ecuación con paréntesis en ambos lados y signo negativo",
        "problemLatex": "Resuelve $5(x - 2) = 3(x + 4) - 2$.",
        "stepsLatex": [
          "Distribuimos en el lado izquierdo: $5x - 10$. En el derecho: $3x + 12 - 2$, que simplifica a $3x + 10$. La ecuación queda $5x - 10 = 3x + 10$.",
          "Agrupamos términos con $x$ a un lado: restamos $3x$ a ambos lados: $5x - 3x - 10 = 10$, es decir $2x - 10 = 10$.",
          "Sumamos 10 a ambos lados: $2x = 20$.",
          "Dividimos entre 2: $x = 10$.",
          "Verificación: $5(10 - 2) = 5 \\cdot 8 = 40$; $3(10 + 4) - 2 = 3 \\cdot 14 - 2 = 42 - 2 = 40$. ¡Correcto!"
        ],
        "finalAnswerLatex": "$x = 10$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: olvidar multiplicar el segundo término",
      "wrongLatex": "$3(x + 2) \\rightarrow 3x + 2$ (incorrecto)",
      "rightTitle": "Forma correcta: multiplicar ambos términos",
      "rightLatex": "$3(x + 2) = 3x + 6$",
      "whyItHappens": "El cerebro ve el 3 junto a la $x$ y multiplica solo eso, olvidando que el 2 también está dentro del paréntesis. Para blindarte, **siempre** escribe el paso intermedio: $3 \\cdot x + 3 \\cdot 2$ antes de simplificar."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el resultado correcto de aplicar la propiedad distributiva a $2(x + 5)$?",
      "options": [
        "$2x + 5$",
        "$2x + 10$",
        "$2x + 7$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Multiplicaste $2 \\cdot x = 2x$ y $2 \\cdot 5 = 10$, obteniendo $2x + 10$.",
      "retryFeedback": "Casi. Recuerda que el 2 multiplica a la $x$ y también al 5. Intenta de nuevo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si $3(x - 4) = 15$, ¿cuál es el valor de $x$?",
        "options": [
          "$x = 9$",
          "$x = 7$",
          "$x = 3$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Distribuyes: $3x - 12 = 15$, luego $3x = 27$, y $x = 9$.",
        "retryFeedback": "Revisa la distributiva: $3(x - 4) = 3x - 12$. Luego despeja $x$."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas la distributiva.",
      "¡Genial! Los paréntesis no son problema para ti.",
      "¡Perfecto! Sigue así, cada vez más rápido."
    ],
    "funErrorMessages": [
      "No te preocupes, es un error común. Revisa si multiplicaste ambos términos.",
      "Tranquilo, vuelve a intentarlo. Recuerda: el número de afuera multiplica a TODO lo de adentro."
    ]
  },
  "tema-mat-ec-fracc": {
    "topicId": "tema-mat-ec-fracc",
    "realWorldHook": "Cuando compras salteñas en el mercado y quieres saber cuánto cuesta cada una si el total incluye un envase, o cuando repartes una cuenta de pizza entre amigos y agregas propina, aparecen ecuaciones con fracciones. En Bolivia, calcular el precio unitario de un producto o el aporte de cada uno en una compra grupal es pan de cada día.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué no puedo multiplicar primero por el denominador? Si tengo $\\frac{x}{3} + 2 = 6$, ¿no puedo hacer $x + 2 = 18$?",
      "profeExplain": "Imagina que tienes una caja con $x$ salteñas divididas en 3 grupos y además 2 salteñas sueltas. Si multiplicas todo por 3, también multiplicas las 2 salteñas sueltas, pero eso no es lo que quieres: primero debes quitar esas 2 salteñas sueltas para que la caja quede sola.",
      "mateoAha": "¡Ah! Primero resto el 2, así queda solo $\\frac{x}{3} = 4$, y luego multiplico por 3 para obtener $x = 12$."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Aislar el término con fracción",
        "title": "Primero despeja sumas o restas sueltas",
        "detail": "Si la ecuación tiene un número sumando o restando fuera de la fracción, **pásalo al otro lado con la operación contraria**. Por ejemplo, en $\\frac{x}{3} + 2 = 6$, el $+2$ se convierte en $-2$ al otro lado: $\\frac{x}{3} = 6 - 2 = 4$. Así la fracción queda sola."
      },
      {
        "badge": "2️⃣ Multiplicar por el denominador",
        "title": "El denominador pasa multiplicando",
        "detail": "Cuando tienes $\\frac{x}{d} = k$, el número $d$ que está dividiendo a $x$ **pasa multiplicando al otro lado**: $x = k \\cdot d$. En el ejemplo, $\\frac{x}{3} = 4$ se convierte en $x = 4 \\cdot 3 = 12$."
      },
      {
        "badge": "3️⃣ Verificar la solución",
        "title": "Comprobar siempre en la ecuación original",
        "detail": "Reemplaza el valor de $x$ en la ecuación original para ver si se cumple. Con $x=12$: $\\frac{12}{3} + 2 = 4 + 2 = 6$. **¡Correcto!**"
      },
      {
        "badge": "4️⃣ Ecuaciones con varios términos fraccionarios",
        "title": "Encontrar denominador común",
        "detail": "Si hay fracciones en ambos lados, como $\\frac{x}{2} + \\frac{1}{3} = \\frac{5}{6}$, primero encuentra el **mínimo común múltiplo (MCM)** de los denominadores (2, 3, 6) que es 6. Multiplica toda la ecuación por 6 para eliminar denominadores: $6 \\cdot \\frac{x}{2} + 6 \\cdot \\frac{1}{3} = 6 \\cdot \\frac{5}{6}$, simplificando: $3x + 2 = 5$. Luego resuelve: $3x = 3 \\Rightarrow x = 1$."
      },
      {
        "badge": "5️⃣ Cuidado con signos y paréntesis",
        "title": "Distribuir correctamente al multiplicar",
        "detail": "Si multiplicas toda la ecuación por el denominador, **debes multiplicar cada término**, incluso los que están fuera de la fracción. Por ejemplo, en $\\frac{x}{4} - 3 = 2$, si multiplicas por 4 antes de restar, obtienes $x - 12 = 8$, que también es válido, pero es más propenso a errores. **Recomendación:** primero aísla la fracción y luego multiplica."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ecuación simple con fracción",
        "problemLatex": "Resuelve: $\\frac{x}{5} + 3 = 7$",
        "stepsLatex": [
          "Paso 1: Restar 3 a ambos lados para aislar la fracción: $\\frac{x}{5} = 7 - 3 = 4$.",
          "Paso 2: Multiplicar ambos lados por 5 (el denominador) para despejar $x$: $x = 4 \\cdot 5 = 20$.",
          "Paso 3: Verificar: $\\frac{20}{5} + 3 = 4 + 3 = 7$. ¡Correcto!"
        ],
        "finalAnswerLatex": "$x = 20$"
      },
      {
        "level": "EXAMEN",
        "title": "Ecuación con fracciones en ambos lados y constante",
        "problemLatex": "Resuelve: $\\frac{2x}{3} - \\frac{1}{2} = \\frac{x}{6} + 1$",
        "stepsLatex": [
          "Paso 1: Encontrar el MCM de los denominadores 3, 2 y 6, que es 6. Multiplicar toda la ecuación por 6: $6\\left(\\frac{2x}{3} - \\frac{1}{2}\\right) = 6\\left(\\frac{x}{6} + 1\\right)$.",
          "Paso 2: Distribuir: $6 \\cdot \\frac{2x}{3} - 6 \\cdot \\frac{1}{2} = 6 \\cdot \\frac{x}{6} + 6 \\cdot 1$, simplificando: $4x - 3 = x + 6$.",
          "Paso 3: Restar $x$ a ambos lados: $4x - x - 3 = 6 \\Rightarrow 3x - 3 = 6$. Luego sumar 3: $3x = 9$.",
          "Paso 4: Dividir entre 3: $x = 3$. Verificar: $\\frac{2(3)}{3} - \\frac{1}{2} = 2 - 0.5 = 1.5$; $\\frac{3}{6} + 1 = 0.5 + 1 = 1.5$. ¡Correcto!"
        ],
        "finalAnswerLatex": "$x = 3$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Multiplicar por el denominador sin restar primero",
      "wrongLatex": "En $\\frac{x}{3} + 2 = 6$, multiplicar por 3 directamente: $x + 2 = 18 \\Rightarrow x = 16$. (Incorrecto, porque no se respetó la jerarquía de operaciones).",
      "rightTitle": "Primero restar, luego multiplicar",
      "rightLatex": "En $\\frac{x}{3} + 2 = 6$, restar 2: $\\frac{x}{3} = 4$. Luego multiplicar por 3: $x = 12$.",
      "whyItHappens": "El error ocurre porque se olvida que el 2 también está siendo multiplicado por 3 si se aplica a toda la ecuación, pero como está sumando, no se puede simplemente sumar 2 al otro lado después de multiplicar. Para blindarse: **siempre aislar primero el término con la fracción** y luego multiplicar por el denominador."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el primer paso correcto para resolver $\\frac{x}{4} - 5 = 3$?",
      "options": [
        "Multiplicar por 4 ambos lados para eliminar la fracción.",
        "Sumar 5 a ambos lados para aislar la fracción.",
        "Restar 3 a ambos lados."
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Primero sumas 5 para dejar $\\frac{x}{4}$ sola, luego multiplicas por 4.",
      "retryFeedback": "Casi. Recuerda la analogía Mashal: primero quitas las capas externas (sumas/restas) y al final liberas el denominador."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Resuelve mentalmente: $\\frac{x}{2} + 1 = 4$. ¿Cuánto vale $x$?",
        "options": [
          "$x = 6$",
          "$x = 8$",
          "$x = 2$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $\\frac{x}{2} = 3 \\Rightarrow x = 6$.",
        "retryFeedback": "Revisa: primero resta 1: $\\frac{x}{2} = 3$, luego multiplica por 2: $x = 6$."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas el arte de eliminar denominadores.",
      "¡Genial! Cada paso que das te acerca a la solución perfecta.",
      "¡Muy bien! Sigue así, estás resolviendo como un experto."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundirse. Recuerda: primero aísla la fracción, luego multiplica.",
      "Casi lo tienes. Vuelve a revisar el orden de las operaciones, ¡lo harás mejor la próxima!"
    ]
  },
  "tema-mat-ec-planteo": {
    "topicId": "tema-mat-ec-planteo",
    "realWorldHook": "Cuando en la feria de El Alto compras salteñas y quieres saber cuántas puedes llevar con Bs. 50, o cuando en el colegio necesitas al menos 75 puntos para aprobar, estás usando inecuaciones. Y si un albañil dice 'el doble de ladrillos más 10 es igual a 90', estás traduciendo lenguaje verbal a ecuaciones.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué cuando dice 'el doble de un número más 5' a veces es $2x+5$ y a veces $2(x+5)$? ¡Me confundo!",
      "profeExplain": "Es como pedir una salteña: 'doble salteña con llajua aparte' no es lo mismo que 'doble de salteña con llajua'. La coma y el orden cambian todo. En matemáticas, la palabra 'más' después de 'doble' indica que primero duplicas y luego sumas.",
      "mateoAha": "¡Ah! Entonces 'el doble de (un número más 5)' lleva paréntesis porque primero sumo y luego duplico."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Traducir palabras a símbolos",
        "title": "Diccionario verbal → matemático",
        "detail": "Asigna una letra a lo desconocido: **'un número'** → $x$. Luego reemplaza palabra por palabra: **'doble'** → $2x$, **'triple'** → $3x$, **'aumentado en'** → $+$, **'disminuido en'** → $-$, **'es'** → $=$. Por ejemplo: 'El doble de un número aumentado en 5 es 19' se traduce como $2x + 5 = 19$."
      },
      {
        "badge": "2️⃣ Resolver ecuaciones paso a paso",
        "title": "Despejar la incógnita sin saltos",
        "detail": "Para $2x + 5 = 19$: primero **resta 5** a ambos lados: $2x + 5 - 5 = 19 - 5$ → $2x = 14$. Luego **divide entre 2** ambos lados: $\\frac{2x}{2} = \\frac{14}{2}$ → $x = 7$. Verifica: $2(7)+5=14+5=19$. ✓"
      },
      {
        "badge": "3️⃣ Inecuaciones: misma mecánica, otro símbolo",
        "title": "Despejar como ecuación, pero con $>$, $<$, $\\geq$, $\\leq$",
        "detail": "En $2x - 3 > 7$, suma 3 a ambos lados: $2x - 3 + 3 > 7 + 3$ → $2x > 10$. Divide entre 2 (positivo): $\\frac{2x}{2} > \\frac{10}{2}$ → $x > 5$. **El signo NO cambia** porque dividimos por un número positivo."
      },
      {
        "badge": "4️⃣ Regla de oro para el signo",
        "title": "¿Cuándo se voltea la desigualdad?",
        "detail": "Solo se voltea el signo cuando **multiplicas o divides por un número negativo**. Ejemplo: $-2x > 6$. Divides entre $-2$: $\\frac{-2x}{-2} < \\frac{6}{-2}$ → $x < -3$. El signo $>$ se convirtió en $<$. Si el coeficiente es positivo, el signo se mantiene."
      },
      {
        "badge": "5️⃣ Verificar la solución",
        "title": "Comprobar con un valor de prueba",
        "detail": "Para $x > 5$, elige $x=6$: $2(6)-3 = 12-3 = 9 > 7$ ✓. Elige $x=4$: $2(4)-3 = 8-3 = 5$ que NO es $>7$ ✓. Así confirmas que la desigualdad se cumple solo para valores mayores que 5."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Traducir y resolver una ecuación",
        "problemLatex": "El triple de un número disminuido en 4 es igual a 20. Halla el número.",
        "stepsLatex": [
          "Sea $x$ el número. 'Triple' → $3x$. 'Disminuido en 4' → $-4$. 'Es igual a 20' → $=20$. Ecuación: $3x - 4 = 20$.",
          "Suma 4 a ambos lados: $3x - 4 + 4 = 20 + 4$ → $3x = 24$.",
          "Divide entre 3: $\\frac{3x}{3} = \\frac{24}{3}$ → $x = 8$.",
          "Verifica: $3(8)-4 = 24-4 = 20$ ✓."
        ],
        "finalAnswerLatex": "$x = 8$"
      },
      {
        "level": "EXAMEN",
        "title": "Inecuación con contexto real",
        "problemLatex": "Para aprobar el curso, Ana necesita al menos 75 puntos. Si ya tiene 45 puntos y el examen final vale 30 puntos, ¿cuántos puntos como mínimo debe obtener en el examen para aprobar?",
        "stepsLatex": [
          "Sea $x$ los puntos que obtendrá en el examen. 'Al menos 75' significa $\\geq 75$. La suma de lo que ya tiene más lo que obtendrá debe ser $\\geq 75$: $45 + x \\geq 75$.",
          "Resta 45 a ambos lados: $45 + x - 45 \\geq 75 - 45$ → $x \\geq 30$.",
          "Como el examen vale 30 puntos, el mínimo es 30. Verifica: $45+30=75 \\geq 75$ ✓.",
          "Si obtiene 29: $45+29=74$ que no es $\\geq 75$ ✗."
        ],
        "finalAnswerLatex": "$x \\geq 30$ (debe obtener al menos 30 puntos)"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: voltear el signo cuando el coeficiente es positivo",
      "wrongLatex": "En $2x - 3 > 7$, después de sumar 3: $2x > 10$. Luego dividir entre 2 y **voltear** el signo: $x < 5$ (¡INCORRECTO!).",
      "rightTitle": "Forma correcta: mantener el signo si divides por positivo",
      "rightLatex": "En $2x - 3 > 7$, sumar 3: $2x > 10$. Dividir entre 2 (positivo): $x > 5$. El signo se mantiene.",
      "whyItHappens": "Confundir la regla de voltear el signo solo cuando se multiplica o divide por negativo. Para blindarte, pregúntate: '¿El número por el que divido es negativo?' Si no, el signo queda igual."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la traducción correcta de 'el doble de un número más 5 es 19'?",
      "options": [
        "$2x + 5 = 19$",
        "$2(x + 5) = 19$",
        "$2x = 19 + 5$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! 'El doble de un número' es $2x$, y 'más 5' se suma después: $2x+5=19$.",
      "retryFeedback": "Casi. Recuerda: 'el doble de un número' es $2x$; si dijera 'el doble de (un número más 5)' usarías paréntesis. Aquí el 'más 5' va fuera."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Resuelve la inecuación $3x + 2 < 11$. ¿Cuál es la solución?",
        "options": [
          "$x < 3$",
          "$x > 3$",
          "$x < 9$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Restas 2: $3x < 9$, divides entre 3 (positivo): $x < 3$. El signo se mantiene.",
        "retryFeedback": "Revisa: primero resta 2 a ambos lados: $3x < 9$. Luego divide entre 3 (positivo), el signo no cambia: $x < 3$."
      }
    ],
    "funSuccessMessages": [
      "¡Traducción perfecta! Ya hablas matemáticas.",
      "¡Despejaste sin saltos! Sigue así.",
      "¡Signo correcto! Esa es la regla de oro."
    ],
    "funErrorMessages": [
      "Tranquilo, revisa el diccionario verbal: ¿'doble' es $2x$ o $2+x$?",
      "Casi. Recuerda: solo voltea el signo si divides por un número negativo."
    ]
  },
  "tema-mat-ec-cuadraticas": {
    "topicId": "tema-mat-ec-cuadraticas",
    "realWorldHook": "En Bolivia, las ecuaciones cuadráticas aparecen al calcular el área de un terreno rectangular, al modelar la trayectoria de una pelota de fútbol en una cancha, o al determinar cuántas empanadas se deben vender para cubrir costos y obtener ganancias. Por ejemplo, si el ingreso por ventas de salteñas está dado por $I(x) = -2x^2 + 20x$, resolver $I(x)=0$ nos dice cuántas salteñas se deben vender para no perder ni ganar.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué cuando tengo $(x-2)(x-3)=0$ las soluciones son $x=2$ y $x=3$? ¿No debería ser $x=-2$ y $x=-3$?",
      "profeExplain": "Mira, Mateo: si dos números multiplicados dan cero, al menos uno debe ser cero. Es como si en una cancha dos jugadores se paran en la línea de gol: si el marcador es cero, uno de los dos necesariamente está en cero. Así, si $(x-2)=0$, entonces $x$ debe ser $2$ para que $2-2=0$. No cambiamos el signo, simplemente preguntamos: ¿qué número hace que el paréntesis valga cero?",
      "mateoAha": "¡Ah! Entonces $x=2$ porque $2-2=0$, y $x=3$ porque $3-3=0$. ¡No hay que cambiar el signo, sino encontrar el número que anula cada paréntesis!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Forma general",
        "title": "Toda ecuación cuadrática se escribe como $ax^2 + bx + c = 0$",
        "detail": "Una ecuación de segundo grado tiene la forma **$ax^2 + bx + c = 0$**, donde $a$, $b$ y $c$ son números reales y **$a \\neq 0$**. Por ejemplo, $2x^2 - 5x + 3 = 0$ tiene $a=2$, $b=-5$, $c=3$. Si $a=0$, ya no es cuadrática sino lineal."
      },
      {
        "badge": "2️⃣ Factorización",
        "title": "Si el trinomio se factoriza como $(x - r_1)(x - r_2) = 0$, las raíces son $r_1$ y $r_2$",
        "detail": "Buscamos dos números que multiplicados den $c$ y sumados den $b$ (cuando $a=1$). Luego escribimos **$(x - r_1)(x - r_2) = 0$**. Por la propiedad del producto cero, si un producto es cero, al menos uno de los factores es cero. Así, $x - r_1 = 0$ o $x - r_2 = 0$, de donde **$x = r_1$ o $x = r_2$**."
      },
      {
        "badge": "3️⃣ Fórmula general",
        "title": "Cuando no se factoriza fácil, usamos $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
        "detail": "La fórmula general resuelve cualquier ecuación cuadrática. Primero identificamos $a$, $b$, $c$. Luego calculamos el **discriminante** $\\Delta = b^2 - 4ac$. Si $\\Delta > 0$, hay dos raíces reales; si $\\Delta = 0$, una raíz doble; si $\\Delta < 0$, no hay raíces reales. Después sustituimos en la fórmula y simplificamos con cuidado."
      },
      {
        "badge": "4️⃣ Discriminante",
        "title": "El discriminante $\\Delta = b^2 - 4ac$ nos dice cuántas soluciones reales hay",
        "detail": "Calculamos $\\Delta = b^2 - 4ac$. Si $\\Delta > 0$, la parábola cruza el eje $x$ en dos puntos (dos raíces reales distintas). Si $\\Delta = 0$, toca el eje en un punto (raíz doble). Si $\\Delta < 0$, no cruza el eje (sin raíces reales). Esto nos ayuda a anticipar el resultado antes de resolver."
      },
      {
        "badge": "5️⃣ Verificación",
        "title": "Siempre comprueba sustituyendo las raíces en la ecuación original",
        "detail": "Reemplaza cada raíz en la ecuación original para verificar que se cumple la igualdad. Por ejemplo, si $x=2$ en $x^2 - 5x + 6 = 0$, entonces $2^2 - 5(2) + 6 = 4 - 10 + 6 = 0$. ¡Correcto! Esta práctica evita errores de signo."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Resolver por factorización",
        "problemLatex": "Resuelve la ecuación $x^2 - 5x + 6 = 0$ por factorización.",
        "stepsLatex": [
          "Buscamos dos números que multiplicados den $6$ y sumados den $-5$. Esos números son $-2$ y $-3$, porque $(-2)(-3)=6$ y $(-2)+(-3)=-5$.",
          "Escribimos la factorización: $(x - 2)(x - 3) = 0$.",
          "Aplicamos la propiedad del producto cero: $x - 2 = 0$ o $x - 3 = 0$.",
          "Resolvemos cada ecuación: $x = 2$ o $x = 3$.",
          "Verificamos: si $x=2$, $2^2 -5(2)+6 = 4-10+6=0$; si $x=3$, $3^2 -5(3)+6 = 9-15+6=0$. ¡Correcto!"
        ],
        "finalAnswerLatex": "$x = 2$ y $x = 3$"
      },
      {
        "level": "EXAMEN",
        "title": "Aplicación con fórmula general",
        "problemLatex": "Resuelve la ecuación $2x^2 - 4x - 6 = 0$ usando la fórmula general.",
        "stepsLatex": [
          "Identificamos los coeficientes: $a=2$, $b=-4$, $c=-6$.",
          "Calculamos el discriminante: $\\Delta = b^2 - 4ac = (-4)^2 - 4(2)(-6) = 16 + 48 = 64$.",
          "Como $\\Delta = 64 > 0$, hay dos raíces reales. Aplicamos la fórmula: $x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a} = \\frac{-(-4) \\pm \\sqrt{64}}{2(2)} = \\frac{4 \\pm 8}{4}$.",
          "Calculamos las dos soluciones: $x_1 = \\frac{4 + 8}{4} = \\frac{12}{4} = 3$; $x_2 = \\frac{4 - 8}{4} = \\frac{-4}{4} = -1$.",
          "Verificamos: para $x=3$: $2(3)^2 -4(3) -6 = 18 -12 -6 = 0$; para $x=-1$: $2(-1)^2 -4(-1) -6 = 2 +4 -6 = 0$. ¡Correcto!"
        ],
        "finalAnswerLatex": "$x = 3$ y $x = -1$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: cambiar el signo al resolver el paréntesis",
      "wrongLatex": "De $(x-2)=0$ concluir que $x=-2$ (incorrecto).",
      "rightTitle": "Forma correcta: despejar sumando",
      "rightLatex": "$(x-2)=0 \\Rightarrow x = 2$ (porque $2-2=0$).",
      "whyItHappens": "A veces pensamos que al pasar el $-2$ al otro lado cambia de signo, pero aquí no estamos pasando un término: estamos resolviendo una ecuación donde el paréntesis debe ser cero. La operación correcta es sumar $2$ a ambos lados: $x-2+2=0+2$, entonces $x=2$. Para blindarte, pregúntate siempre: ¿qué número hace que el paréntesis valga cero?"
    },
    "miniCheck": {
      "prompt": "⚡ Si $(x - 4)(x + 1) = 0$, ¿cuáles son las soluciones?",
      "options": [
        "$x = 4$ y $x = -1$",
        "$x = -4$ y $x = 1$",
        "$x = 4$ y $x = 1$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Para que el producto sea cero, $x-4=0$ da $x=4$, y $x+1=0$ da $x=-1$. ¡Muy bien!",
      "retryFeedback": "Casi. Recuerda: si $x-4=0$, entonces $x=4$ (no $-4$). Y si $x+1=0$, entonces $x=-1$ (no $1$). ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuántas soluciones reales tiene la ecuación $x^2 + 4x + 4 = 0$?",
        "options": [
          "Dos soluciones reales distintas",
          "Una solución real doble",
          "Ninguna solución real"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! El discriminante es $\\Delta = 4^2 - 4(1)(4) = 16 - 16 = 0$, por eso hay una raíz doble: $x = -2$.",
        "retryFeedback": "Revisa el discriminante: $\\Delta = b^2 - 4ac = 16 - 16 = 0$. Cuando $\\Delta=0$, hay una sola solución real (doble). ¡Vuelve a intentarlo!"
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas las raíces por factorización.",
      "¡Muy bien! La fórmula general no tiene secretos para ti.",
      "¡Genial! Ahora puedes resolver cualquier ecuación cuadrática."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa el paso de la propiedad del producto cero.",
      "Casi lo tienes, verifica los signos al despejar cada paréntesis."
    ]
  }
};
