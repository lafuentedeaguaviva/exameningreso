import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas "Cero Saltos" generadas con DeepSeek y auditadas para camp-mat-aritmetica.
 * Archivo modular autogenerado por scripts/generate-rich-math-lessons.mjs
 */
export const CAMP_MAT_ARITMETICA_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-mat-ari-enteros": {
    "topicId": "tema-mat-ari-enteros",
    "realWorldHook": "Cuando revisas tu saldo en el celular y aparece -Bs. 20, sabes que debes ese dinero. En una partida de fútbol, si tu equipo tiene 3 goles a favor y 5 en contra, el balance es -2. Y al comprar salteñas, si pagas con Bs. 50 y gastas Bs. 35, te quedan Bs. 15; pero si gastas Bs. 60, tu saldo es -Bs. 10.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué si debo 5 y debo 3, el resultado es -8 y no +8? ¡Si sumo 5+3=8, pero con signos me confundo!",
      "profeExplain": "Imagina que cada deuda es una piedra que cargas en la espalda. Si ya llevas 5 piedras y te agregan 3 más, cargas 8 piedras: todas son deudas, así que el total es -8. En cambio, si multiplicas dos deudas, es como decir 'me deben 4 veces 3 bolivianos', y eso se convierte en un ingreso positivo: +12.",
      "mateoAha": "¡Ah! Entonces sumar deudas las acumula, pero multiplicar dos negativos las convierte en positivo. ¡Tiene sentido!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Suma de negativos: deudas que se acumulan",
        "title": "Si sumas dos números negativos, el resultado es negativo y se suman sus valores absolutos: $(-a) + (-b) = -(a+b)$",
        "detail": "Piensa en **deudas**: si debes Bs. 8 y luego debes Bs. 5 más, tu deuda total es Bs. 13. Por eso, $(-8) + (-5) = -(8+5) = -13$. **Nunca cambies el signo** cuando sumas negativos: ambos van en la misma dirección (hacia abajo)."
      },
      {
        "badge": "2️⃣ Suma de signos distintos: se restan y gana el mayor",
        "title": "Si sumas un positivo y un negativo, restas sus valores absolutos y conservas el signo del que tiene mayor valor absoluto: $(+a) + (-b) = \\text{signo del mayor} \\cdot |a-b|$",
        "detail": "Ejemplo: tienes Bs. 10 y debes Bs. 7. Te quedan Bs. 3, porque $10 - 7 = 3$ y el positivo (10) es mayor, así que el resultado es $+3$. Si debes Bs. 10 y tienes Bs. 7, te quedan -Bs. 3: $(-10) + 7 = -3$. **Siempre resta el menor del mayor y pon el signo del número con mayor valor absoluto**."
      },
      {
        "badge": "3️⃣ Multiplicación de signos: regla de los signos",
        "title": "Al multiplicar o dividir, signos iguales dan positivo y signos distintos dan negativo: $(+)\\times(+)=+$, $(-)\\times(-)=+$, $(+)\\times(-)=-$, $(-)\\times(+)=-$",
        "detail": "Piensa en **grupos**: $(-4) \\times (-3)$ significa 'el opuesto de 4 grupos de 3 negativos'. Dos negativos se cancelan y queda positivo: $+12$. En cambio, $(+5) \\times (-2) = -10$ porque un positivo por un negativo da negativo. **Memoriza**: mismo signo → positivo; distinto signo → negativo."
      },
      {
        "badge": "4️⃣ Multiplicación con más de dos factores: cuenta los negativos",
        "title": "Si multiplicas varios números, el signo final es positivo si hay un número par de factores negativos, y negativo si hay un número impar",
        "detail": "Ejemplo: $(-2) \\times (-3) \\times (-1)$. Primero $(-2) \\times (-3) = +6$ (dos negativos → positivo). Luego $+6 \\times (-1) = -6$ (positivo por negativo → negativo). Hay **tres negativos (impar)**, así que el resultado es negativo: $-6$. Si fueran cuatro negativos, el resultado sería positivo."
      },
      {
        "badge": "5️⃣ Cuidado: no mezcles reglas de suma y multiplicación",
        "title": "La regla de 'signos distintos se restan' es solo para la suma; en la multiplicación se aplica la regla de los signos",
        "detail": "Error común: pensar que $(-5) + (-3) = +8$ porque 'signos iguales dan positivo'. **Falso**: en la suma, dos negativos se acumulan y dan $-8$. La regla de signos iguales → positivo es solo para multiplicación y división. Para sumar, usa la recta numérica o la analogía de deudas."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Suma de negativos y multiplicación sencilla",
        "problemLatex": "Calcula: a) $(-7) + (-2)$  b) $(-4) \\times (-3)$",
        "stepsLatex": [
          "a) Ambos son negativos: sumamos sus valores absolutos $7 + 2 = 9$ y conservamos el signo negativo: $(-7) + (-2) = -9$.",
          "b) Multiplicamos: signos iguales (negativo por negativo) dan positivo. $4 \\times 3 = 12$, entonces $(-4) \\times (-3) = +12$."
        ],
        "finalAnswerLatex": "a) $-9$  b) $+12$"
      },
      {
        "level": "EXAMEN",
        "title": "Combinación de suma y multiplicación con signos",
        "problemLatex": "Resuelve: $(-6) + (+2) \\times (-3)$",
        "stepsLatex": [
          "Primero la multiplicación (jerarquía de operaciones): $(+2) \\times (-3) = -6$ porque positivo por negativo da negativo.",
          "Ahora sumamos: $(-6) + (-6)$. Ambos son negativos, sumamos valores absolutos $6+6=12$ y conservamos el signo: $-12$.",
          "Verificación: si debes Bs. 6 y además pierdes Bs. 6 (porque 2 veces -3), tu deuda total es Bs. 12 negativos."
        ],
        "finalAnswerLatex": "$-12$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: aplicar regla de multiplicación a la suma",
      "wrongLatex": "$(-5) + (-3) = +8$ (incorrecto)",
      "rightTitle": "Forma correcta: sumar negativos acumula deudas",
      "rightLatex": "$(-5) + (-3) = -(5+3) = -8$",
      "whyItHappens": "Ocurre porque memorizamos 'signos iguales dan positivo' sin distinguir suma de multiplicación. Para blindarte, pregúntate: ¿estoy sumando (acumulando) o multiplicando (agrupando)? Si es suma, usa la recta numérica o deudas; si es multiplicación, usa la regla de signos."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el resultado de $(-8) + (+3)$?",
      "options": [
        "$-5$",
        "$+5$",
        "$-11$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! Signos distintos se restan: $8-3=5$ y gana el signo del mayor (negativo), así que $-5$.",
      "retryFeedback": "Casi. Recuerda: si debes 8 y pagas 3, aún debes 5. Por eso el resultado es negativo: $-5$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el resultado de $(-2) \\times (-5) \\times (-1)$?",
        "options": [
          "$+10$",
          "$-10$",
          "$+7$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Hay tres factores negativos (impar), así que el resultado es negativo: $-10$.",
        "retryFeedback": "Revisa: $(-2)\\times(-5)=+10$, y $+10\\times(-1)=-10$. El número de negativos es impar, por eso el signo final es negativo."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Los signos ya no tienen secretos para ti.",
      "¡Genial! Estás dominando la ley de signos como un campeón.",
      "¡Perfecto! Sigue así, cada vez más claro."
    ],
    "funErrorMessages": [
      "No te preocupes, los signos al inicio confunden a todos. Vuelve a la analogía de deudas y lo verás claro.",
      "Tranquilo, es normal equivocarse. Recuerda: suma acumula, multiplicación agrupa. ¡Inténtalo de nuevo!"
    ]
  },
  "tema-mat-ari-pemdas": {
    "topicId": "tema-mat-ari-pemdas",
    "realWorldHook": "Cuando compras salteñas y gaseosas en el mercado, el vendedor calcula primero el costo de cada producto y luego suma; si no respeta ese orden, te cobraría de más. En una flota, el pasaje se multiplica por el número de pasajeros y luego se suman los gastos extra. Las operaciones combinadas están en cada compra y cada vuelto.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en $4 + 3 \\times 5$ no puedo sumar primero $4+3=7$ y luego multiplicar por $5$? ¡Me da $35$ y no $19$!",
      "profeExplain": "Imagina una fila de prioridades en el banco: los que tienen pase VIP (multiplicación y división) pasan primero, y los demás (suma y resta) esperan su turno. Si dejas pasar a uno sin VIP, se arma el desorden y el resultado cambia.",
      "mateoAha": "¡Ah! Entonces primero atiendo a los VIP: $3 \\times 5 = 15$, y después sumo el $4$: $4 + 15 = 19$. ¡Tiene sentido!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Paréntesis primero",
        "title": "Resuelve lo que está dentro de los paréntesis $(\\,)$",
        "detail": "Los paréntesis son como una burbuja: todo lo que está adentro se resuelve antes que cualquier operación de afuera. Si hay paréntesis anidados, empieza por el más interno. **Ejemplo:** en $2 \\times (3 + 4)$, primero $3+4=7$, luego $2 \\times 7=14$."
      },
      {
        "badge": "2️⃣ Exponentes",
        "title": "Calcula las potencias $a^n$",
        "detail": "Un exponente indica cuántas veces se multiplica la base por sí misma. Se resuelve antes que multiplicaciones, divisiones, sumas y restas. **Ejemplo:** $2^3 = 2 \\times 2 \\times 2 = 8$. Si hay paréntesis con exponente, como $(2+1)^2$, primero resuelves el paréntesis: $3^2=9$."
      },
      {
        "badge": "3️⃣ Multiplicación y división",
        "title": "De izquierda a derecha: $\\times$ y $\\div$ tienen el mismo nivel",
        "detail": "Cuando aparecen multiplicaciones y divisiones seguidas, se resuelven de izquierda a derecha, sin preferir una sobre otra. **Ejemplo:** $20 \\div 4 \\times 2$: primero $20 \\div 4 = 5$, luego $5 \\times 2 = 10$. No hagas primero $4 \\times 2$ porque cambiarías el resultado."
      },
      {
        "badge": "4️⃣ Suma y resta",
        "title": "Al final, de izquierda a derecha: $+$ y $-$",
        "detail": "Una vez resueltos paréntesis, exponentes, multiplicaciones y divisiones, quedan sumas y restas. También se hacen de izquierda a derecha. **Ejemplo:** $10 - 3 + 2$: primero $10-3=7$, luego $7+2=9$."
      },
      {
        "badge": "5️⃣ Verificación",
        "title": "Revisa el orden y comprueba con otro método si es posible",
        "detail": "Antes de dar la respuesta, repasa mentalmente: ¿respeté paréntesis, exponentes, multiplicaciones/divisiones y luego sumas/restas? Si puedes, sustituye los valores en una calculadora científica o usa la propiedad distributiva para confirmar. **Ejemplo:** $4+3\\times5$ debe dar $19$, no $35$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Operación combinada sencilla",
        "problemLatex": "Calcula el valor de $6 + 2 \\times 3$.",
        "stepsLatex": [
          "Paso 1: Identificamos las operaciones: suma y multiplicación. Según PEMDAS, primero resolvemos la multiplicación.",
          "Paso 2: Calculamos $2 \\times 3 = 6$.",
          "Paso 3: Ahora sumamos el resultado con el $6$ inicial: $6 + 6 = 12$."
        ],
        "finalAnswerLatex": "$12$"
      },
      {
        "level": "EXAMEN",
        "title": "Con paréntesis y división",
        "problemLatex": "Resuelve: $20 - (4 + 2) \\times 3 \\div 2$.",
        "stepsLatex": [
          "Paso 1: Resolvemos el paréntesis: $4 + 2 = 6$. La expresión queda $20 - 6 \\times 3 \\div 2$.",
          "Paso 2: Ahora hay multiplicación y división. Se resuelven de izquierda a derecha: primero $6 \\times 3 = 18$. La expresión queda $20 - 18 \\div 2$.",
          "Paso 3: Luego la división: $18 \\div 2 = 9$. La expresión queda $20 - 9$.",
          "Paso 4: Finalmente la resta: $20 - 9 = 11$."
        ],
        "finalAnswerLatex": "$11$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: sumar antes de multiplicar",
      "wrongLatex": "$4 + 3 \\times 5 \\;\\;\\text{(incorrecto si sumas primero)}$: $4+3=7$, luego $7 \\times 5 = 35$.",
      "rightTitle": "Forma correcta: multiplicar primero",
      "rightLatex": "$4 + 3 \\times 5$: primero $3 \\times 5 = 15$, luego $4 + 15 = 19$.",
      "whyItHappens": "Ocurre porque leemos de izquierda a derecha y la suma aparece primero, pero PEMDAS nos recuerda que la multiplicación tiene prioridad. Para blindarte, antes de calcular, encierra mentalmente las multiplicaciones y divisiones como si tuvieran pase VIP."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el resultado correcto de $8 + 2 \\times 4$?",
      "options": [
        "$40$",
        "$16$",
        "$10$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Primero multiplicaste $2 \\times 4 = 8$ y luego sumaste $8 + 8 = 16$. Respetaste la jerarquía.",
      "retryFeedback": "Casi. Recuerda que la multiplicación tiene prioridad: primero $2 \\times 4 = 8$, y después sumas el $8$ inicial. ¿Te animas a intentarlo de nuevo?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el resultado de $15 - 3 \\times 2 + 4$?",
        "options": [
          "$13$",
          "$28$",
          "$10$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Primero $3 \\times 2 = 6$, luego $15 - 6 = 9$, y finalmente $9 + 4 = 13$.",
        "retryFeedback": "Revisa el orden: primero la multiplicación $3 \\times 2 = 6$, después las sumas y restas de izquierda a derecha: $15 - 6 = 9$ y $9 + 4 = 13$."
      }
    ],
    "funSuccessMessages": [
      "¡PEMDAS dominado! Eres un experto en prioridades.",
      "¡Correcto! La jerarquía de operaciones ya no tiene secretos para ti.",
      "¡Excelente! Ahora puedes calcular compras en el mercado sin errores."
    ],
    "funErrorMessages": [
      "Tranquilo, es el error más común. Recuerda: primero paréntesis, luego exponentes, después multiplicaciones y divisiones, y al final sumas y restas.",
      "No te preocupes, revisa el orden paso a paso. ¡La práctica te hará experto!"
    ]
  },
  "tema-mat-ari-primos": {
    "topicId": "tema-mat-ari-primos",
    "realWorldHook": "Cuando compras salteñas en una bandeja de 12 y quieres repartirlas en grupos iguales sin que sobre ninguna, o cuando calculas cada cuántos días coinciden dos flotas que salen cada 6 y 8 días, estás usando números primos y divisibilidad. También al simplificar fracciones en una receta de empanadas o al dividir una pizza en partes iguales.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué tengo que descomponer el 36 en $2 \\times 2 \\times 3 \\times 3$? ¿No basta con decir $4 \\times 9$?",
      "profeExplain": "Mira, los números primos son como los ladrillos Lego más pequeños: no se pueden partir más. Si dejas $4 \\times 9$, son ladrillos armados que aún puedes desarmar en $2 \\times 2$ y $3 \\times 3$. Solo cuando llegas a puros primos tienes la receta única del número.",
      "mateoAha": "¡Ah! Entonces $4 \\times 9$ es como una pared a medio desarmar; tengo que seguir hasta los ladrillos sueltos."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ ¿Qué es un número primo?",
        "title": "Primo: solo divisible por 1 y por sí mismo",
        "detail": "Un número primo es mayor que 1 y tiene exactamente dos divisores: 1 y él mismo. Por ejemplo, $7$ es primo porque solo se divide exactamente entre 1 y 7. En cambio, $6$ no es primo porque también se divide entre 2 y 3. Los primeros primos son $2, 3, 5, 7, 11, 13, 17, 19, 23, \\dots$"
      },
      {
        "badge": "2️⃣ Criterios de divisibilidad",
        "title": "Reglas rápidas para 2, 3 y 5",
        "detail": "**Por 2:** el número termina en cifra par (0,2,4,6,8). **Por 3:** la suma de sus cifras es múltiplo de 3. **Por 5:** termina en 0 o 5. Estas reglas nos ayudan a factorizar sin hacer divisiones largas. Por ejemplo, $36$ termina en 6 (par) y $3+6=9$ (múltiplo de 3), así que es divisible por 2 y por 3."
      },
      {
        "badge": "3️⃣ Descomposición en factores primos",
        "title": "Dividir entre primos hasta llegar a 1",
        "detail": "Para descomponer un número, lo dividimos sucesivamente entre los primos más pequeños posibles (2, 3, 5, 7, ...) hasta obtener 1. Cada división exacta nos da un factor primo. Por ejemplo, para $36$: $36 \\div 2 = 18$, $18 \\div 2 = 9$, $9 \\div 3 = 3$, $3 \\div 3 = 1$. Los divisores usados son $2, 2, 3, 3$, entonces $36 = 2 \\times 2 \\times 3 \\times 3 = 2^2 \\times 3^2$."
      },
      {
        "badge": "4️⃣ La trampa de dejar compuestos",
        "title": "No pares hasta que todos sean primos",
        "detail": "Si escribes $36 = 4 \\times 9$, el 4 y el 9 aún se pueden descomponer: $4 = 2 \\times 2$ y $9 = 3 \\times 3$. La descomposición prima debe tener **solo factores primos**. Por eso $36 = 2^2 \\times 3^2$ es la respuesta correcta. Revisa siempre que ningún factor sea compuesto."
      },
      {
        "badge": "5️⃣ Unicidad de la descomposición",
        "title": "El teorema fundamental de la aritmética",
        "detail": "Todo número compuesto tiene una **única** descomposición en factores primos, sin importar el orden. Por ejemplo, $60 = 2 \\times 2 \\times 3 \\times 5 = 2^2 \\times 3 \\times 5$. Si intentas por otro camino, siempre llegarás a los mismos primos. Esta unicidad es la que permite calcular MCM y MCD de forma segura."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Descomponer 60 en factores primos",
        "problemLatex": "Descompón el número $60$ en factores primos usando divisiones sucesivas.",
        "stepsLatex": [
          "$60$ es par, entonces $60 \\div 2 = 30$.",
          "$30$ es par, entonces $30 \\div 2 = 15$.",
          "$15$ termina en 5, entonces $15 \\div 5 = 3$.",
          "$3$ es primo, entonces $3 \\div 3 = 1$.",
          "Los divisores usados son $2, 2, 5, 3$. Por lo tanto, $60 = 2 \\times 2 \\times 5 \\times 3 = 2^2 \\times 3 \\times 5$."
        ],
        "finalAnswerLatex": "$60 = 2^2 \\times 3 \\times 5$"
      },
      {
        "level": "EXAMEN",
        "title": "Divisibilidad y factorización con trampa",
        "problemLatex": "¿Cuál es la descomposición en factores primos de $84$? Un estudiante escribió $84 = 4 \\times 21$. Explica por qué está incompleto y da la respuesta correcta.",
        "stepsLatex": [
          "El estudiante dejó $4$ y $21$, que son compuestos: $4 = 2 \\times 2$ y $21 = 3 \\times 7$.",
          "Entonces $84 = 4 \\times 21 = (2 \\times 2) \\times (3 \\times 7) = 2 \\times 2 \\times 3 \\times 7$.",
          "Verificamos: $2 \\times 2 = 4$, $4 \\times 3 = 12$, $12 \\times 7 = 84$. Correcto.",
          "Todos los factores son primos: $2, 2, 3, 7$. Por lo tanto, $84 = 2^2 \\times 3 \\times 7$."
        ],
        "finalAnswerLatex": "$84 = 2^2 \\times 3 \\times 7$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: dejar factores compuestos",
      "wrongLatex": "$36 = 4 \\times 9$",
      "rightTitle": "Forma correcta: seguir hasta primos",
      "rightLatex": "$36 = 2 \\times 2 \\times 3 \\times 3 = 2^2 \\times 3^2$",
      "whyItHappens": "A veces nos detenemos cuando vemos números 'conocidos' como 4 o 9, pero aún se pueden dividir. Para blindarte, pregúntate: ¿cada factor es primo? Si no, sigue descomponiendo."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estos números es primo?",
      "options": [
        "$9$",
        "$11$",
        "$15$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! $11$ solo se divide entre 1 y 11. $9$ se divide entre 3 y $15$ entre 3 y 5.",
      "retryFeedback": "Casi. Recuerda: un primo solo tiene dos divisores. Revisa si $9$ o $15$ se pueden dividir entre otro número además de 1 y sí mismos."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es la descomposición prima correcta de $18$?",
        "options": [
          "$2 \\times 9$",
          "$2 \\times 3 \\times 3$",
          "$3 \\times 6$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $18 = 2 \\times 3 \\times 3 = 2 \\times 3^2$. Todos son primos.",
        "retryFeedback": "Ojo: $9$ y $6$ son compuestos. Sigue dividiendo hasta que solo queden primos."
      }
    ],
    "funSuccessMessages": [
      "¡Ladrillo a ladrillo, dominas los primos!",
      "¡Descomposición perfecta! Sigue así.",
      "¡Eres un maestro de los factores primos!"
    ],
    "funErrorMessages": [
      "Tranquilo, los primos son como amigos: hay que conocerlos bien. Vuelve a intentar.",
      "No pasa nada, revisa si algún factor aún se puede dividir. ¡Tú puedes!"
    ]
  },
  "tema-mat-ari-divisibilidad": {
    "topicId": "tema-mat-ari-divisibilidad",
    "realWorldHook": "En Bolivia, cuando tomas una flota que sale cada 6 minutos y otra que sale cada 8 minutos, quieres saber cada cuánto tiempo coinciden en la terminal. O cuando quieres repartir 24 salteñas y 36 empanadas en la mayor cantidad de grupos iguales sin que sobre nada, usas el MCD. ¡El MCM y el MCD están en tu día a día!",
    "comic": {
      "mateoAsk": "Profe, ¿cómo sé si tengo que usar MCM o MCD? A veces me confundo y uso el que no es.",
      "profeExplain": "Piensa en el MCM como dos relojes que suenan a distinto ritmo: quieres saber cuándo vuelven a sonar juntos (coincidencia). El MCD es como repartir caramelos en la mayor cantidad de bolsas iguales sin que sobre nada (reparto).",
      "mateoAha": "¡Ah! MCM para coincidencias, MCD para repartos. ¡Ya me quedó claro!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ ¿Qué es el MCM?",
        "title": "Mínimo Común Múltiplo: el menor número que es múltiplo de ambos.",
        "detail": "El **MCM** de dos números $a$ y $b$ es el múltiplo más pequeño que comparten. Por ejemplo, los múltiplos de 6 son $6, 12, 18, 24, 30, \\dots$ y los de 8 son $8, 16, 24, 32, \\dots$. El primero que coincide es **24**, así que $\\text{MCM}(6,8) = 24$. **Siempre es mayor o igual que el mayor de los números**."
      },
      {
        "badge": "2️⃣ ¿Qué es el MCD?",
        "title": "Máximo Común Divisor: el mayor número que divide a ambos.",
        "detail": "El **MCD** de dos números $a$ y $b$ es el divisor más grande que tienen en común. Los divisores de 24 son $1, 2, 3, 4, 6, 8, 12, 24$ y los de 36 son $1, 2, 3, 4, 6, 9, 12, 18, 36$. El mayor que comparten es **12**, así que $\\text{MCD}(24,36) = 12$. **Siempre es menor o igual que el menor de los números**."
      },
      {
        "badge": "3️⃣ Cómo calcularlos por descomposición",
        "title": "Descomponer en factores primos y tomar potencias.",
        "detail": "Para el **MCM**, descompones ambos números en factores primos y tomas **todos los factores con el mayor exponente**. Para el **MCD**, tomas **solo los factores comunes con el menor exponente**. Ejemplo: $12 = 2^2 \\cdot 3$ y $18 = 2 \\cdot 3^2$. Entonces $\\text{MCM}(12,18) = 2^2 \\cdot 3^2 = 4 \\cdot 9 = 36$ y $\\text{MCD}(12,18) = 2^1 \\cdot 3^1 = 6$."
      },
      {
        "badge": "4️⃣ Regla de oro",
        "title": "$\\text{MCM}(a,b) = \\frac{a \\cdot b}{\\text{MCD}(a,b)}$",
        "detail": "Esta fórmula relaciona ambos conceptos. Si conoces el MCD, puedes hallar el MCM multiplicando los números y dividiendo entre el MCD. **Verifica siempre**: el MCM debe ser múltiplo de ambos y el MCD debe dividir a ambos. Ejemplo: $\\text{MCM}(6,8) = \\frac{6 \\cdot 8}{\\text{MCD}(6,8)} = \\frac{48}{2} = 24$."
      },
      {
        "badge": "5️⃣ ¿Cuándo usar cada uno?",
        "title": "Coincidencias → MCM; Repartos → MCD.",
        "detail": "Usa **MCM** cuando dos eventos periódicos vuelven a coincidir (buses, relojes, alarmas). Usa **MCD** cuando repartes en grupos máximos iguales sin que sobre nada (repartir salteñas, formar equipos). **Truco**: si el problema dice 'cada cuánto coinciden' o 'vuelven a encontrarse', es MCM; si dice 'mayor cantidad de grupos iguales' o 'repartir sin sobrar', es MCD."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "MCM de dos números",
        "problemLatex": "Calcula el $\\text{MCM}(6,8)$ usando la descomposición en factores primos.",
        "stepsLatex": [
          "Descomponemos 6: $6 = 2 \\cdot 3$.",
          "Descomponemos 8: $8 = 2^3$.",
          "Para el MCM tomamos todos los factores primos con el mayor exponente: $2^3 \\cdot 3$.",
          "Calculamos: $2^3 = 8$, entonces $8 \\cdot 3 = 24$."
        ],
        "finalAnswerLatex": "$\\text{MCM}(6,8) = 24$"
      },
      {
        "level": "EXAMEN",
        "title": "Problema de coincidencia y reparto",
        "problemLatex": "En una terminal de La Paz, los buses a Oruro salen cada 6 minutos y los buses a Cochabamba cada 8 minutos. Si ambos salen juntos a las 8:00 a.m., ¿a qué hora vuelven a coincidir? Además, se tienen 24 salteñas y 36 empanadas para repartir en la mayor cantidad de grupos iguales sin que sobre nada. ¿Cuántos grupos se forman y cuántas salteñas y empanadas tiene cada grupo?",
        "stepsLatex": [
          "Para la coincidencia de buses, usamos el MCM: $\\text{MCM}(6,8) = 24$ minutos.",
          "Sumamos 24 minutos a las 8:00 a.m.: $8:00 + 24 \\text{ min} = 8:24$ a.m.",
          "Para el reparto, usamos el MCD: descomponemos $24 = 2^3 \\cdot 3$ y $36 = 2^2 \\cdot 3^2$.",
          "El MCD es $2^2 \\cdot 3 = 4 \\cdot 3 = 12$. Entonces se forman 12 grupos. Cada grupo tendrá $24 \\div 12 = 2$ salteñas y $36 \\div 12 = 3$ empanadas."
        ],
        "finalAnswerLatex": "Los buses coinciden a las 8:24 a.m. Se forman 12 grupos, cada uno con 2 salteñas y 3 empanadas."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Confundir MCM con MCD",
      "wrongLatex": "Para $\\text{MCM}(6,8)$, calcular el MCD y decir que es 2. Pero el MCM debe ser mayor o igual que 8, no 2.",
      "rightTitle": "Forma correcta",
      "rightLatex": "$\\text{MCM}(6,8) = 24$, que es múltiplo de 6 y de 8. El MCD es 2, que divide a ambos.",
      "whyItHappens": "Ocurre porque ambos conceptos usan factores primos y es fácil mezclar. Para blindarte, recuerda: **MCM siempre es ≥ al mayor de los números; MCD siempre es ≤ al menor**. Si tu respuesta no cumple eso, revisa."
    },
    "miniCheck": {
      "prompt": "⚡ Si dos alarmas suenan cada 4 y 6 minutos respectivamente, ¿cada cuánto tiempo vuelven a sonar juntas?",
      "options": [
        "$\\text{MCM}(4,6) = 12$ minutos",
        "$\\text{MCD}(4,6) = 2$ minutos",
        "$\\text{MCM}(4,6) = 24$ minutos"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! El MCM de 4 y 6 es 12, porque 12 es el menor múltiplo común. Las alarmas coinciden cada 12 minutos.",
      "retryFeedback": "Pista: busca el menor número que sea múltiplo de 4 y de 6. Los múltiplos de 4: 4,8,12...; de 6: 6,12... El primero común es 12."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el $\\text{MCD}(24,36)$?",
        "options": [
          "12",
          "6",
          "72"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! El MCD de 24 y 36 es 12, el mayor divisor común.",
        "retryFeedback": "Recuerda: el MCD es el mayor número que divide a ambos. Prueba con 12: $24 \\div 12 = 2$ y $36 \\div 12 = 3$, ambos enteros. ¿Hay uno mayor? No."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Dominas el MCM y MCD como un experto.",
      "¡Genial! Ya sabes cuándo usar cada uno.",
      "¡Perfecto! Sigue así, la práctica te hará maestro."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundirse. Revisa si el problema pide coincidencia (MCM) o reparto (MCD).",
      "¡Ánimo! Vuelve a leer el problema y pregúntate: ¿busco el menor múltiplo común o el mayor divisor común?"
    ]
  },
  "tema-mat-ari-potencias": {
    "topicId": "tema-mat-ari-potencias",
    "realWorldHook": "Cuando compras un terreno cuadrado en Bolivia, necesitas saber cuánto mide cada lado para cercarlo; si el área es de $144\\,\\text{m}^2$, la raíz cuadrada te da $12\\,\\text{m}$ por lado. También al calcular el volumen de una caja cúbica para guardar salteñas o al repartir una pizza en cuadrados perfectos, las potencias y raíces aparecen en la vida diaria.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué $3^2$ no es $6$? Si $3$ por $2$ es $6$, ¿no debería ser lo mismo?",
      "profeExplain": "Mira, Mateo: elevar al cuadrado es como armar un cuadrado con $3$ fichas por lado. Si multiplicas $3\\times 2$ solo pones $2$ filas de $3$, pero un cuadrado necesita $3$ filas de $3$. Por eso $3^2 = 3\\cdot 3 = 9$.",
      "mateoAha": "¡Ah! Entonces el exponente me dice cuántas veces uso la base como factor, no cuántas veces la sumo."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ ¿Qué es una potencia?",
        "title": "Potencia: $a^n = a \\cdot a \\cdot \\ldots \\cdot a$ ($n$ veces)",
        "detail": "La **base** $a$ es el número que se multiplica por sí mismo. El **exponente** $n$ indica cuántas veces aparece la base como factor. Por ejemplo, $2^3 = 2\\cdot 2\\cdot 2 = 8$. **No** es $2\\times 3 = 6$."
      },
      {
        "badge": "2️⃣ Cuadrado perfecto",
        "title": "Cuadrado: $n^2 = n \\cdot n$",
        "detail": "Elevar al cuadrado es multiplicar un número por sí mismo una vez. Geométricamente, es el área de un cuadrado de lado $n$. Así, $5^2 = 5\\cdot 5 = 25$, que es el área de un cuadrado de lado $5$."
      },
      {
        "badge": "3️⃣ Cubo perfecto",
        "title": "Cubo: $n^3 = n \\cdot n \\cdot n$",
        "detail": "Elevar al cubo es multiplicar un número por sí mismo dos veces. Geométricamente, es el volumen de un cubo de arista $n$. Por ejemplo, $4^3 = 4\\cdot 4\\cdot 4 = 64$, el volumen de un cubo de lado $4$."
      },
      {
        "badge": "4️⃣ Raíz cuadrada exacta",
        "title": "$\\sqrt{x} = n$ si $n^2 = x$",
        "detail": "La raíz cuadrada pregunta: ¿qué número, multiplicado por sí mismo, da $x$? Si $\\sqrt{81} = 9$ porque $9^2 = 81$. Solo consideramos la raíz positiva en este contexto."
      },
      {
        "badge": "5️⃣ Raíz cúbica exacta",
        "title": "$\\sqrt[3]{x} = n$ si $n^3 = x$",
        "detail": "La raíz cúbica pregunta: ¿qué número, multiplicado por sí mismo dos veces, da $x$? Por ejemplo, $\\sqrt[3]{27} = 3$ porque $3^3 = 27$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Calcular potencias y raíces simples",
        "problemLatex": "Calcula $\\sqrt{81} + 2^3$.",
        "stepsLatex": [
          "Paso 1: Identificar cada parte: $\\sqrt{81}$ es raíz cuadrada y $2^3$ es potencia.",
          "Paso 2: Calcular $\\sqrt{81}$: buscamos un número que al cuadrado dé $81$. Como $9^2 = 9\\cdot 9 = 81$, entonces $\\sqrt{81} = 9$.",
          "Paso 3: Calcular $2^3$: $2^3 = 2\\cdot 2\\cdot 2 = 8$.",
          "Paso 4: Sumar los resultados: $9 + 8 = 17$."
        ],
        "finalAnswerLatex": "$\\sqrt{81} + 2^3 = 17$"
      },
      {
        "level": "EXAMEN",
        "title": "Problema con trampa de exponente",
        "problemLatex": "Un terreno cuadrado tiene área de $144\\,\\text{m}^2$. Si se quiere cercar, ¿cuántos metros de cerca se necesitan? Además, si se construye un cubo de arista igual al lado del terreno, ¿cuál es su volumen?",
        "stepsLatex": [
          "Paso 1: El área de un cuadrado es lado al cuadrado: $L^2 = 144$. Para hallar el lado, sacamos raíz cuadrada: $L = \\sqrt{144}$.",
          "Paso 2: Calcular $\\sqrt{144}$: buscamos un número que al cuadrado dé $144$. Como $12^2 = 12\\cdot 12 = 144$, entonces $L = 12\\,\\text{m}$.",
          "Paso 3: El perímetro del cuadrado es $4L = 4\\cdot 12 = 48\\,\\text{m}$. Se necesitan $48\\,\\text{m}$ de cerca.",
          "Paso 4: El volumen del cubo de arista $12$ es $12^3 = 12\\cdot 12\\cdot 12$. Primero $12\\cdot 12 = 144$, luego $144\\cdot 12 = 1728$. El volumen es $1728\\,\\text{m}^3$."
        ],
        "finalAnswerLatex": "Se necesitan $48\\,\\text{m}$ de cerca y el volumen del cubo es $1728\\,\\text{m}^3$."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: multiplicar base por exponente",
      "wrongLatex": "$3^2 = 3\\times 2 = 6$ (incorrecto)",
      "rightTitle": "Forma correcta: multiplicación repetida",
      "rightLatex": "$3^2 = 3\\cdot 3 = 9$",
      "whyItHappens": "Confundimos el exponente con un factor de multiplicación. El exponente indica cuántas veces se usa la base como factor, no cuántas veces se suma o multiplica por otro número. Para blindarte, pregúntate: ¿estoy multiplicando la base por sí misma varias veces?"
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el valor de $5^2$?",
      "options": [
        "$10$",
        "$25$",
        "$7$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! $5^2 = 5\\cdot 5 = 25$. Elevar al cuadrado es multiplicar el número por sí mismo.",
      "retryFeedback": "Casi. Recuerda que $5^2$ significa $5$ multiplicado por sí mismo dos veces: $5\\cdot 5$, no $5+5$ ni $5\\times 2$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el valor de $\\sqrt[3]{27}$?",
        "options": [
          "$3$",
          "$9$",
          "$27$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $\\sqrt[3]{27} = 3$ porque $3^3 = 3\\cdot 3\\cdot 3 = 27$.",
        "retryFeedback": "Piensa: ¿qué número multiplicado por sí mismo dos veces da $27$? Prueba con $3$: $3\\cdot 3\\cdot 3 = 27$."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Dominas las potencias y raíces.",
      "¡Genial! Sigue así, cada vez más claro.",
      "¡Perfecto! Ya no caes en la trampa de multiplicar base por exponente."
    ],
    "funErrorMessages": [
      "No te preocupes, es un error común. Recuerda: el exponente indica cuántas veces multiplicas la base por sí misma.",
      "Tranquilo, revisa el paso a paso. La práctica te hará experto."
    ]
  },
  "tema-mat-ari-notacion": {
    "topicId": "tema-mat-ari-notacion",
    "realWorldHook": "Cuando un ingeniero en Bolivia calcula cuántos granos de quinua hay en una cosecha o cuando un estudiante de física anota la distancia de la Tierra al Sol, usa notación científica para escribir números enormes sin perderse en ceros. También sirve para números muy pequeños, como el grosor de una hoja de papel en milímetros.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué no puedo escribir $45 \\times 10^3$ en vez de $4.5 \\times 10^4$? ¡Si son lo mismo!",
      "profeExplain": "Imagina que la coma es un pasajero que debe sentarse exactamente en el asiento 1, entre el 1 y el 9. Si se sienta en el asiento 45, está en el lugar equivocado. La notación científica exige que la coma quede justo detrás del primer dígito, como un número entre 1 y 9.999...",
      "mateoAha": "¡Ah! Entonces la coma debe estar entre el 4 y el 5, no después del 45. ¡Ya entendí!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: La regla de oro",
        "title": "Forma estándar: $a \\times 10^n$ con $1 \\le a < 10$",
        "detail": "En notación científica, el número **$a$** debe ser un decimal con **exactamente un dígito entero** entre 1 y 9 (puede tener decimales después). El exponente **$n$** es un número entero que indica cuántos lugares se movió la coma. **Nunca** se permite $a = 10$ ni $a = 0.5$; siempre $1 \\le a < 10$."
      },
      {
        "badge": "2️⃣ Paso clave: Contar los saltos de la coma",
        "title": "El exponente cuenta los pasos de la coma",
        "detail": "Para transformar un número grande a notación científica, mueve la coma **hacia la izquierda** hasta que quede un solo dígito entre 1 y 9 antes de ella. Cada salto de la coma es **una unidad** en el exponente. Si la coma se mueve a la izquierda, el exponente es **positivo**; si se mueve a la derecha (número pequeño), el exponente es **negativo**."
      },
      {
        "badge": "3️⃣ Paso clave: Verificar el valor",
        "title": "Comprobación: $a \\times 10^n$ debe ser igual al número original",
        "detail": "Siempre puedes comprobar multiplicando: $a \\times 10^n$ significa mover la coma de $a$ **$n$ lugares a la derecha** (si $n>0$) o a la izquierda (si $n<0$). Por ejemplo, $4.5 \\times 10^4 = 4.5 \\times 10000 = 45000$. **Nunca** cambies el valor, solo la escritura."
      },
      {
        "badge": "4️⃣ Paso clave: Números menores que 1",
        "title": "Exponente negativo para números pequeños",
        "detail": "Si el número es menor que 1, como $0.0032$, mueve la coma **hacia la derecha** hasta obtener un número entre 1 y 10. Cada salto a la derecha hace que el exponente sea **negativo**. Ejemplo: $0.0032 \\rightarrow 3.2$ (la coma saltó 3 lugares a la derecha) $\\Rightarrow 3.2 \\times 10^{-3}$."
      },
      {
        "badge": "5️⃣ Paso clave: Trampa común",
        "title": "No dejes dos dígitos antes de la coma",
        "detail": "Escribir $45 \\times 10^3$ es **incorrecto** en notación científica estricta porque $45$ no está entre 1 y 10. La forma correcta es $4.5 \\times 10^4$. **Siempre** ajusta para que $a$ tenga un solo dígito entero."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Convertir 45,000 a notación científica",
        "problemLatex": "Escribe $45\\,000$ en notación científica.",
        "stepsLatex": [
          "Colocamos la coma decimal al final: $45\\,000 = 45\\,000.0$.",
          "Movemos la coma hacia la izquierda hasta que quede un solo dígito entre 1 y 9 antes de ella. Contamos los saltos: de $45000.0$ a $4500.0$ (1), a $450.0$ (2), a $45.0$ (3), a $4.5$ (4). La coma se movió 4 lugares a la izquierda.",
          "El número entre 1 y 10 es $4.5$. Como la coma se movió a la izquierda, el exponente es positivo: $4$. Entonces: $4.5 \\times 10^4$.",
          "Comprobación: $4.5 \\times 10^4 = 4.5 \\times 10000 = 45\\,000$. ✓"
        ],
        "finalAnswerLatex": "$45\\,000 = 4.5 \\times 10^4$"
      },
      {
        "level": "EXAMEN",
        "title": "Convertir 0.00072 y expresar en notación científica",
        "problemLatex": "Escribe $0.00072$ en notación científica y luego multiplícalo por $10^3$ en notación científica.",
        "stepsLatex": [
          "Para $0.00072$: movemos la coma hacia la derecha hasta obtener un número entre 1 y 10. De $0.00072$ a $0.0072$ (1), a $0.072$ (2), a $0.72$ (3), a $7.2$ (4). La coma se movió 4 lugares a la derecha, entonces el exponente es negativo: $-4$. Así: $0.00072 = 7.2 \\times 10^{-4}$.",
          "Ahora multiplicamos por $10^3$: $(7.2 \\times 10^{-4}) \\times 10^3 = 7.2 \\times 10^{-4+3} = 7.2 \\times 10^{-1}$.",
          "El resultado $7.2 \\times 10^{-1}$ ya está en notación científica porque $7.2$ está entre 1 y 10. Su valor decimal es $0.72$.",
          "Comprobación: $0.00072 \\times 1000 = 0.72$. ✓"
        ],
        "finalAnswerLatex": "$0.00072 = 7.2 \\times 10^{-4}$; al multiplicar por $10^3$ se obtiene $7.2 \\times 10^{-1} = 0.72$."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Dejar dos cifras antes de la coma",
      "wrongLatex": "$45\\,000 = 45 \\times 10^3$ (incorrecto)",
      "rightTitle": "Forma correcta",
      "rightLatex": "$45\\,000 = 4.5 \\times 10^4$",
      "whyItHappens": "Es tentador usar el número tal cual y solo contar los ceros, pero la regla exige un solo dígito entero entre 1 y 9. Para blindarte, pregúntate siempre: ¿el número antes de la potencia está entre 1 y 10? Si no, ajusta moviendo la coma una vez más y aumenta el exponente en 1."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de las siguientes expresiones está en notación científica correcta?",
      "options": [
        "$12 \\times 10^3$",
        "$1.2 \\times 10^4$",
        "$0.12 \\times 10^5$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! $1.2 \\times 10^4$ cumple que $1 \\le 1.2 < 10$. Las otras tienen $a$ fuera de rango.",
      "retryFeedback": "Recuerda: el número antes de la potencia debe estar entre 1 y 10. Revisa cada opción."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es la notación científica de $0.0056$?",
        "options": [
          "$5.6 \\times 10^{-3}$",
          "$56 \\times 10^{-4}$",
          "$0.56 \\times 10^{-2}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Moviste la coma 3 lugares a la derecha, por eso el exponente es $-3$.",
        "retryFeedback": "Cuenta los saltos: de $0.0056$ a $5.6$ hay 3 lugares a la derecha, entonces el exponente es negativo. ¿Cuál opción cumple?"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la notación científica.",
      "¡Excelente! La coma saltó justo donde debía.",
      "¡Perfecto! Ahora puedes escribir números enormes sin miedo."
    ],
    "funErrorMessages": [
      "Casi lo tienes. Revisa si el número antes de la potencia está entre 1 y 10.",
      "No te preocupes, cuenta de nuevo los saltos de la coma y ajusta el exponente."
    ]
  }
};
