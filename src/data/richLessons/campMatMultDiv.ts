import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas "Cero Saltos" generadas con DeepSeek y auditadas para camp-mat-mult-div.
 * Archivo modular autogenerado por scripts/generate-rich-math-lessons.mjs
 */
export const CAMP_MAT_MULT_DIV_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-mat-bas-mult": {
    "topicId": "tema-mat-bas-mult",
    "realWorldHook": "Cuando compras 6 salteñas a Bs. 4 cada una, o cuando en la feria te ofrecen 7 cuadernos a Bs. 3 cada uno, estás multiplicando por una cifra. También al calcular cuántas sillas hay en 8 filas de 12 sillas cada una, usas la multiplicación por una cifra para resolverlo rápido.",
    "comic": {
      "mateoAsk": "Profe, cuando multiplico 34 por 7, ¿por qué a veces me olvido de sumar lo que llevaba? ¿No es mejor solo multiplicar y ya?",
      "profeExplain": "Mira, es como si tuvieras 34 kg de papa y los divides en dos costales: uno de 30 kg y otro de 4 kg. Multiplicas cada costal por 7 y luego sumas los resultados. Si te olvidas de sumar el costal de 30 kg, te falta una parte. Las llevadas son como ese costal que no puedes olvidar.",
      "mateoAha": "¡Ah! Entonces la llevada es como el costal grande que debo sumar al final. ¡Ya no se me va a olvidar!"
    },
    "visualDiagramUrl": "svg://column-math?a=34&b=7&op=%C3%97&ans=1",
    "visualDiagramCaption": "34 × 7 = (30 × 7) + (4 × 7) = 210 + 28 = 238.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Descomponer el número",
        "title": "Descomponer en decenas y unidades: $34 = 30 + 4$",
        "detail": "Todo número de dos cifras se puede separar en **decenas** y **unidades**. Por ejemplo, $34$ tiene **3 decenas** (que son $30$) y **4 unidades**. Así, $34 = 30 + 4$. Esta descomposición nos permite multiplicar por partes más pequeñas y fáciles."
      },
      {
        "badge": "2️⃣ Multiplicar cada parte",
        "title": "Multiplicar las decenas y las unidades por separado: $30 \\times 7$ y $4 \\times 7$",
        "detail": "Multiplicamos cada parte por el número de una cifra. Primero las decenas: $30 \\times 7 = 210$ (porque $3 \\times 7 = 21$ y le agregamos un cero). Luego las unidades: $4 \\times 7 = 28$. **Cada multiplicación es sencilla** porque son números pequeños."
      },
      {
        "badge": "3️⃣ Sumar los resultados",
        "title": "Sumar los productos parciales: $210 + 28 = 238$",
        "detail": "Ahora sumamos los dos resultados: $210 + 28$. Sumamos las unidades: $0 + 8 = 8$; las decenas: $1 + 2 = 3$; las centenas: $2 + 0 = 2$. El resultado es $238$. **Esta suma final es obligatoria**; si se olvida, la respuesta queda incompleta."
      },
      {
        "badge": "4️⃣ Método con llevadas",
        "title": "Multiplicar con llevadas: $34 \\times 7$",
        "detail": "Otra forma es multiplicar directamente y **anotar la llevada**. Multiplicamos las unidades: $4 \\times 7 = 28$. Escribimos $8$ y **llevamos $2$** (que son 2 decenas). Luego multiplicamos las decenas: $3 \\times 7 = 21$, y **sumamos la llevada**: $21 + 2 = 23$. Escribimos $23$. El resultado es $238$. **La llevada siempre se suma** al producto de las decenas."
      },
      {
        "badge": "5️⃣ Verificar con suma repetida",
        "title": "Comprobar el resultado sumando repetidamente: $34 + 34 + 34 + 34 + 34 + 34 + 34$",
        "detail": "Para estar seguros, podemos sumar $34$ siete veces: $34 + 34 = 68$; $68 + 34 = 102$; $102 + 34 = 136$; $136 + 34 = 170$; $170 + 34 = 204$; $204 + 34 = 238$. **Coincide con el resultado anterior**. Esta verificación es útil cuando dudamos."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Multiplicación por una cifra sin llevadas",
        "problemLatex": "Calcula $23 \\times 3$.",
        "stepsLatex": [
          "Descomponemos: $23 = 20 + 3$.",
          "Multiplicamos las decenas: $20 \\times 3 = 60$.",
          "Multiplicamos las unidades: $3 \\times 3 = 9$.",
          "Sumamos: $60 + 9 = 69$."
        ],
        "finalAnswerLatex": "$23 \\times 3 = 69$"
      },
      {
        "level": "EXAMEN",
        "title": "Multiplicación con llevadas y verificación",
        "problemLatex": "En una flota, cada fila tiene 4 asientos. Si hay 28 filas, ¿cuántos asientos hay en total? Calcula $28 \\times 4$.",
        "stepsLatex": [
          "Descomponemos: $28 = 20 + 8$.",
          "Multiplicamos las decenas: $20 \\times 4 = 80$.",
          "Multiplicamos las unidades: $8 \\times 4 = 32$.",
          "Sumamos: $80 + 32 = 112$.",
          "Verificamos con el método de llevadas: $8 \\times 4 = 32$, escribimos 2 y llevamos 3; $2 \\times 4 = 8$, más la llevada $3$ es $11$; escribimos 11. Resultado: $112$."
        ],
        "finalAnswerLatex": "Hay $112$ asientos en total."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Olvidar sumar la llevada",
      "wrongLatex": "$34 \\times 7$: $4 \\times 7 = 28$ (escribo 8, llevo 2); $3 \\times 7 = 21$ (pero olvido sumar el 2); escribo 21. Resultado incorrecto: $218$.",
      "rightTitle": "Forma correcta: Sumar la llevada",
      "rightLatex": "$34 \\times 7$: $4 \\times 7 = 28$ (escribo 8, llevo 2); $3 \\times 7 = 21$; sumo la llevada: $21 + 2 = 23$; escribo 23. Resultado correcto: $238$.",
      "whyItHappens": "El error ocurre porque nos concentramos en multiplicar y olvidamos que la llevada representa decenas que deben sumarse al producto de las decenas. Para evitarlo, **siempre anota la llevada** arriba de la cifra de las decenas y súmala al final."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el resultado correcto de $24 \\times 6$?",
      "options": [
        "$144$",
        "$124$",
        "$138$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Muy bien! $24 \\times 6 = (20 \\times 6) + (4 \\times 6) = 120 + 24 = 144$.",
      "retryFeedback": "Casi. Recuerda descomponer: $20 \\times 6 = 120$ y $4 \\times 6 = 24$. Luego suma: $120 + 24 = 144$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si multiplicas $37 \\times 5$, ¿cuál es el resultado?",
        "options": [
          "$185$",
          "$175$",
          "$195$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Exacto! $37 \\times 5 = (30 \\times 5) + (7 \\times 5) = 150 + 35 = 185$.",
        "retryFeedback": "Revisa: $30 \\times 5 = 150$ y $7 \\times 5 = 35$. Suma: $150 + 35 = 185$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la multiplicación por una cifra.",
      "¡Excelente! Tus cálculos están perfectos.",
      "¡Sigue así! La práctica te hará experto."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la llevada y vuelve a intentarlo.",
      "Casi lo tienes, recuerda sumar la llevada al final."
    ]
  },
  "tema-mat-bas-mult-2c": {
    "topicId": "tema-mat-bas-mult-2c",
    "realWorldHook": "Cuando compras 24 salteñas a Bs. 13 cada una, o cuando calculas cuántos cuadernos hay en 15 paquetes de 12 unidades, necesitas multiplicar por 2 cifras. En una flota que viaja a 45 km/h durante 12 horas, también usas esta multiplicación para saber la distancia total.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en la segunda fila tengo que poner un cero a la derecha? ¿No es más fácil multiplicar normal y ya?",
      "profeExplain": "Imagina que estás apilando dos filas de ladrillos: la primera fila son las unidades y la segunda fila son las decenas. Si no dejas el espacio del cero, los ladrillos de las decenas se caen encima de las unidades y todo se desalinea. Ese cero es como un escalón que separa los dos pisos.",
      "mateoAha": "¡Ah! Entonces el cero es el escalón que hace que la segunda fila empiece en las decenas, no en las unidades."
    },
    "visualDiagramUrl": "svg://column-math?a=24&b=13&op=%C3%97&ans=1",
    "visualDiagramCaption": "24 × 13 = (24 × 3) + (24 × 10) = 72 + 240 = 312.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Multiplica por las unidades",
        "title": "Primero multiplica el número de arriba por la cifra de las unidades (la de la derecha).",
        "detail": "Toma el número de dos cifras (por ejemplo, $24$) y multiplícalo por la cifra de las unidades del segundo número (por ejemplo, $3$ en $13$). Escribe el resultado en la primera fila, alineado a la derecha. **No olvides llevar las decenas si el producto pasa de 9**."
      },
      {
        "badge": "2️⃣ Multiplica por las decenas",
        "title": "Luego multiplica el número de arriba por la cifra de las decenas (la de la izquierda).",
        "detail": "Ahora multiplica $24$ por la cifra de las decenas del segundo número (el $1$ en $13$). Pero antes de escribir el resultado, **coloca un cero a la derecha** (o deja un espacio) para que este producto empiece en la columna de las decenas. Así estás multiplicando por $10$, no por $1$."
      },
      {
        "badge": "3️⃣ Suma las dos filas",
        "title": "Suma los productos parciales como si fueran dos números normales.",
        "detail": "Coloca el segundo producto debajo del primero, respetando la alineación: el cero del segundo producto debe quedar debajo de las unidades del primero. Luego suma columna por columna, de derecha a izquierda. **El resultado final es la suma de ambos productos parciales**."
      },
      {
        "badge": "4️⃣ Verifica con la propiedad distributiva",
        "title": "Comprueba que $24 \\times 13 = 24 \\times (10 + 3) = 24 \\times 10 + 24 \\times 3$.",
        "detail": "Esto te ayuda a entender por qué el cero es obligatorio: $24 \\times 10 = 240$ (que termina en cero) y $24 \\times 3 = 72$. Al sumar $240 + 72 = 312$. **El cero en la segunda fila representa ese $10$ que multiplica a las decenas**."
      },
      {
        "badge": "5️⃣ Practica con otro ejemplo",
        "title": "Aplica el mismo proceso con $35 \\times 26$.",
        "detail": "Primero $35 \\times 6 = 210$ (unidades). Luego $35 \\times 2 = 70$, pero como son decenas, escribimos $700$ (con cero al final). Sumamos $210 + 700 = 910$. **El cero es la escalera que separa las unidades de las decenas**."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Multiplicación de dos cifras sin llevar",
        "problemLatex": "Calcula $12 \\times 23$.",
        "stepsLatex": [
          "Multiplicamos por las unidades: $12 \\times 3 = 36$. Escribimos $36$ en la primera fila.",
          "Multiplicamos por las decenas: $12 \\times 2 = 24$. Como son decenas, escribimos $240$ (con un cero a la derecha) en la segunda fila, alineado de modo que el $0$ quede bajo el $6$.",
          "Sumamos: $36 + 240 = 276$."
        ],
        "finalAnswerLatex": "$12 \\times 23 = 276$"
      },
      {
        "level": "EXAMEN",
        "title": "Multiplicación con llevadas y cero intermedio",
        "problemLatex": "Un paquete de cuadernos cuesta Bs. 47. ¿Cuánto cuestan 15 paquetes?",
        "stepsLatex": [
          "Multiplicamos por las unidades: $47 \\times 5 = 235$. Escribimos $235$ en la primera fila.",
          "Multiplicamos por las decenas: $47 \\times 1 = 47$. Como son decenas, escribimos $470$ (con cero al final) en la segunda fila, alineado de modo que el $0$ quede bajo el $5$.",
          "Sumamos: $235 + 470 = 705$.",
          "Por lo tanto, 15 paquetes cuestan Bs. 705."
        ],
        "finalAnswerLatex": "Bs. 705"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: olvidar el cero en las decenas",
      "wrongLatex": "Para $24 \\times 13$: $24 \\times 3 = 72$; $24 \\times 1 = 24$; suman $72 + 24 = 96$ (incorrecto).",
      "rightTitle": "Forma correcta: poner el cero en las decenas",
      "rightLatex": "Para $24 \\times 13$: $24 \\times 3 = 72$; $24 \\times 10 = 240$; suman $72 + 240 = 312$.",
      "whyItHappens": "Olvidamos que la cifra de las decenas representa decenas, no unidades. Al no poner el cero, estamos sumando $24$ unidades en lugar de $240$. Para blindarte, siempre pregúntate: '¿Estoy multiplicando por decenas? Entonces el resultado debe terminar en cero'."
    },
    "miniCheck": {
      "prompt": "⚡ En la multiplicación $34 \\times 12$, ¿qué número se escribe en la segunda fila antes de sumar?",
      "options": [
        "$34$",
        "$340$",
        "$68$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! La segunda fila es $34 \\times 10 = 340$, por eso lleva el cero.",
      "retryFeedback": "Casi. Recuerda que la cifra de las decenas del $12$ es $1$, pero representa $10$. Entonces $34 \\times 10 = 340$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el resultado correcto de $23 \\times 14$?",
        "options": [
          "$322$",
          "$92$",
          "$230$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $23 \\times 4 = 92$ y $23 \\times 10 = 230$; $92 + 230 = 322$.",
        "retryFeedback": "Revisa: $23 \\times 4 = 92$ (unidades) y $23 \\times 10 = 230$ (decenas). Suma $92 + 230 = 322$."
      }
    ],
    "funSuccessMessages": [
      "¡Escalera de ceros dominada!",
      "¡Productos parciales perfectos!",
      "¡Cero obligatorio recordado!"
    ],
    "funErrorMessages": [
      "Tranquilo, el cero es el escalón que estamos aprendiendo a poner.",
      "Revisa si la segunda fila empieza en las decenas: debe llevar un cero al final."
    ]
  },
  "tema-mat-bas-div": {
    "topicId": "tema-mat-bas-div",
    "realWorldHook": "Cuando compras salteñas para compartir con tus amigos o cuando repartes cuadernos en el colegio, necesitas saber cuántos le toca a cada uno y si sobra algo. En una flota, si viajan 53 personas en buses de 6 asientos, necesitas 8 buses llenos y 5 personas en otro bus, ¡pero siempre el residuo es menor que el divisor!",
    "comic": {
      "mateoAsk": "Profe, si reparto 26 caramelos entre 4 amigos, ¿por qué no puedo darles 7 a cada uno? ¡7 por 4 es 28, y solo tengo 26!",
      "profeExplain": "Imagina que tienes 26 caramelos y 4 bolsitas. Si pones 7 en cada bolsita, necesitarías 28 caramelos, pero solo tienes 26. Entonces, lo máximo que puedes poner en cada bolsita es 6, porque 6 por 4 es 24, y te sobran 2 caramelos que ya no alcanzan para otra ronda. Ese sobrante es el residuo, y siempre debe ser menor que el número de bolsitas (el divisor).",
      "mateoAha": "¡Ah! Entonces el residuo es lo que sobra después de repartir lo más posible, y nunca puede ser mayor o igual que el divisor porque si no, aún podríamos repartir más."
    },
    "visualDiagramUrl": "svg://column-math?a=26&b=4&op=%C3%B7&ans=1",
    "visualDiagramCaption": "26 caramelos entre 4 bolsitas: 6 en cada una y sobran 2 (residuo < divisor).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Entender la división",
        "title": "Dividir es repartir en partes iguales",
        "detail": "La división nos dice cuántas veces cabe un número (divisor) en otro (dividendo). El resultado es el **cociente**, y lo que sobra es el **residuo**. Por ejemplo, si tenemos 53 caramelos y los repartimos entre 6 amigos, queremos saber cuántos caramelos recibe cada uno y cuántos sobran."
      },
      {
        "badge": "2️⃣ La regla de oro",
        "title": "$\\text{Dividendo} = \\text{Divisor} \\times \\text{Cociente} + \\text{Residuo}$",
        "detail": "Esta fórmula siempre se cumple. El dividendo es el total a repartir, el divisor es entre cuántos repartimos, el cociente es lo que recibe cada uno, y el residuo es lo que sobra. Además, el residuo **siempre debe ser menor que el divisor**; si no, podríamos repartir una vez más."
      },
      {
        "badge": "3️⃣ Cómo dividir paso a paso",
        "title": "Buscar el cociente por tanteo",
        "detail": "Para dividir, buscamos un número (cociente) que multiplicado por el divisor se acerque lo más posible al dividendo sin pasarse. Luego restamos para encontrar el residuo. Por ejemplo, para $53 \\div 6$, probamos con 8 porque $6 \\times 8 = 48$, que es menor que 53; con 9 sería $6 \\times 9 = 54$, que se pasa."
      },
      {
        "badge": "4️⃣ Verificar el residuo",
        "title": "El residuo debe ser menor que el divisor",
        "detail": "Después de restar, el residuo debe cumplir $r < d$. Si el residuo es mayor o igual que el divisor, significa que el cociente es demasiado pequeño y debemos aumentarlo. Por ejemplo, si al dividir 53 entre 6 obtenemos residuo 5, como $5 < 6$, está correcto."
      },
      {
        "badge": "5️⃣ Prueba de la división",
        "title": "Comprobar con la regla de oro",
        "detail": "Para verificar que la división está bien, multiplicamos el divisor por el cociente y sumamos el residuo. El resultado debe ser igual al dividendo. Por ejemplo, $6 \\times 8 + 5 = 48 + 5 = 53$, que coincide con el dividendo original."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "División exacta: 24 ÷ 4",
        "problemLatex": "Resuelve $24 \\div 4$ e indica el cociente y el residuo.",
        "stepsLatex": [
          "Buscamos un número que multiplicado por 4 dé 24. Probamos con 6: $4 \\times 6 = 24$.",
          "Como el resultado es exactamente 24, no sobra nada. Entonces el residuo es 0.",
          "Verificamos: $4 \\times 6 + 0 = 24 + 0 = 24$, que es el dividendo."
        ],
        "finalAnswerLatex": "Cociente = $6$, Residuo = $0$."
      },
      {
        "level": "EXAMEN",
        "title": "División con residuo: 53 ÷ 6",
        "problemLatex": "Divide $53 \\div 6$ y comprueba con la prueba de la división.",
        "stepsLatex": [
          "Buscamos el mayor número que multiplicado por 6 no supere 53. Probamos con 8: $6 \\times 8 = 48$ (con 9 sería $6 \\times 9 = 54$, que se pasa).",
          "Restamos para hallar el residuo: $53 - 48 = 5$.",
          "Verificamos que el residuo sea menor que el divisor: $5 < 6$, correcto.",
          "Aplicamos la prueba: $6 \\times 8 + 5 = 48 + 5 = 53$, que es el dividendo."
        ],
        "finalAnswerLatex": "Cociente = $8$, Residuo = $5$. Comprobación: $6 \\times 8 + 5 = 53$."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Dejar un residuo mayor o igual que el divisor",
      "wrongLatex": "En $53 \\div 6$, si decimos cociente $7$ y residuo $11$: $6 \\times 7 + 11 = 42 + 11 = 53$, pero $11 > 6$, ¡incorrecto!",
      "rightTitle": "Forma correcta: Aumentar el cociente hasta que el residuo sea menor que el divisor",
      "rightLatex": "En $53 \\div 6$, cociente $8$ y residuo $5$: $6 \\times 8 + 5 = 48 + 5 = 53$, y $5 < 6$. ¡Correcto!",
      "whyItHappens": "Ocurre porque a veces nos detenemos antes de tiempo al buscar el cociente. Para blindarnos, siempre verificamos que el residuo sea menor que el divisor; si no, aumentamos el cociente en 1 y restamos el divisor al residuo."
    },
    "miniCheck": {
      "prompt": "⚡ Si divides $29$ entre $5$, ¿cuál es el residuo correcto?",
      "options": [
        "$4$",
        "$5$",
        "$6$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! $5 \\times 5 = 25$ y $29 - 25 = 4$. El residuo es $4$, que es menor que $5$.",
      "retryFeedback": "Casi. Recuerda que el residuo debe ser menor que el divisor. Prueba con $5 \\times 5 = 25$ y resta: $29 - 25 = 4$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el cociente de $38 \\div 7$?",
        "options": [
          "$4$",
          "$5$",
          "$6$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $7 \\times 5 = 35$, que es lo más cercano a $38$ sin pasarse. El cociente es $5$ y el residuo $3$.",
        "retryFeedback": "Intenta de nuevo. Busca un número que multiplicado por $7$ dé cerca de $38$ sin superarlo. $7 \\times 5 = 35$ funciona."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la división con residuo.",
      "¡Excelente trabajo! Sigue así.",
      "¡Perfecto! Ahora puedes repartir como un experto."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa el paso a paso y vuelve a intentarlo.",
      "Casi lo tienes. Recuerda verificar que el residuo sea menor que el divisor."
    ]
  },
  "tema-mat-bas-div-2c": {
    "topicId": "tema-mat-bas-div-2c",
    "realWorldHook": "Cuando en Bolivia compras al por mayor, por ejemplo, quieres saber cuántas salteñas de Bs. 12 puedes comprar con Bs. 180, o cuántos cuadernos de Bs. 15 entran en Bs. 195, necesitas dividir entre dos cifras. Estimar el cociente te ayuda a decidir rápido sin calculadora.",
    "comic": {
      "mateoAsk": "Profe, cuando divido entre 15 o 25, ¿cómo sé por cuál número empezar a probar? Me pierdo con tantas posibilidades.",
      "profeExplain": "Es como si tuvieras Bs. 180 y cada libro cuesta Bs. 15: preguntas '¿cuántos billetes de 15 caben en 180?'. Primero estimas con números redondos: 15 está cerca de 10, así que 180 entre 10 da 18; pero como 15 es más grande, el cociente será menor, alrededor de 12. Luego pruebas y ajustas.",
      "mateoAha": "¡Ah! Entonces estimo con números fáciles y después compruebo multiplicando. ¡Eso es todo!"
    },
    "visualDiagramUrl": "svg://column-math?a=180&b=15&op=%C3%B7&ans=1",
    "visualDiagramCaption": "Bs. 180 entre libros de Bs. 15 = 12 libros exactos (15 × 12 = 180).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Entender la división",
        "title": "La división responde: ¿cuántas veces cabe el divisor en el dividendo?",
        "detail": "Si tenemos $195 \\div 15$, buscamos un número $c$ tal que $15 \\times c = 195$. Ese número $c$ es el **cociente**. La **regla de oro** es comprobar: si $\\text{Cociente} \\times \\text{Divisor} = \\text{Dividendo}$, la división es exacta."
      },
      {
        "badge": "2️⃣ Paso clave: Estimar con números redondos",
        "title": "Redondea el divisor para hacerlo fácil",
        "detail": "Para $195 \\div 15$, redondeamos $15$ a $10$ o $20$. Con $10$: $195 \\div 10 \\approx 19.5$, pero como $15$ es mayor que $10$, el cociente real será menor. Con $20$: $195 \\div 20 \\approx 9.75$, pero como $15$ es menor que $20$, el cociente real será mayor. Así que el cociente está entre $10$ y $19$. Probamos con $10$: $15 \\times 10 = 150$. Faltan $195 - 150 = 45$. Ahora $45 \\div 15 = 3$. Entonces $10 + 3 = 13$. Comprobamos: $15 \\times 13 = 195$. ¡Exacto!"
      },
      {
        "badge": "3️⃣ Paso clave: Ajustar el cociente",
        "title": "Prueba, multiplica y ajusta",
        "detail": "Si al multiplicar el cociente estimado por el divisor nos pasamos del dividendo, bajamos el cociente; si nos falta, lo subimos. Por ejemplo, en $180 \\div 12$: estimamos $180 \\div 10 = 18$, pero $12 \\times 18 = 216 > 180$, así que bajamos a $15$: $12 \\times 15 = 180$. ¡Correcto!"
      },
      {
        "badge": "4️⃣ Paso clave: División con resto",
        "title": "Si no es exacta, el resto debe ser menor que el divisor",
        "detail": "En $200 \\div 15$: probamos $13$: $15 \\times 13 = 195$, sobran $5$. Como $5 < 15$, el cociente es $13$ y el resto $5$. Comprobamos: $15 \\times 13 + 5 = 195 + 5 = 200$. ¡Perfecto!"
      },
      {
        "badge": "5️⃣ Paso clave: Verificación final",
        "title": "Siempre comprueba multiplicando",
        "detail": "Después de obtener el cociente, multiplica $\\text{Cociente} \\times \\text{Divisor}$ y suma el resto si lo hay. Debe dar exactamente el dividendo. Esta es la **regla de oro** que evita errores."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "División exacta entre 12",
        "problemLatex": "Calcula $144 \\div 12$.",
        "stepsLatex": [
          "Estimamos: $12$ está cerca de $10$, entonces $144 \\div 10 \\approx 14.4$. Pero como $12 > 10$, el cociente será un poco menor, alrededor de $12$.",
          "Probamos con $12$: $12 \\times 12 = 144$. ¡Exacto!",
          "Comprobamos: $12 \\times 12 = 144$, que es el dividendo."
        ],
        "finalAnswerLatex": "$144 \\div 12 = 12$"
      },
      {
        "level": "EXAMEN",
        "title": "División con resto y verificación",
        "problemLatex": "¿Cuál es el cociente y el resto de $250 \\div 15$?",
        "stepsLatex": [
          "Estimamos: $15$ está entre $10$ y $20$. $250 \\div 10 = 25$, $250 \\div 20 = 12.5$. El cociente está entre $12$ y $25$.",
          "Probamos con $16$: $15 \\times 16 = 240$. Sobran $250 - 240 = 10$. Como $10 < 15$, el cociente es $16$ y el resto $10$.",
          "Verificamos: $15 \\times 16 + 10 = 240 + 10 = 250$. ¡Correcto!"
        ],
        "finalAnswerLatex": "Cociente $= 16$, resto $= 10$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: No comprobar multiplicando",
      "wrongLatex": "Decir que $195 \\div 15 = 12$ sin verificar. Pero $15 \\times 12 = 180 \\neq 195$.",
      "rightTitle": "Forma correcta: Comprobar siempre",
      "rightLatex": "$195 \\div 15 = 13$ porque $15 \\times 13 = 195$. La multiplicación confirma el resultado.",
      "whyItHappens": "A veces confiamos en la primera estimación y no verificamos. Para blindarte, **siempre** multiplica cociente por divisor y compara con el dividendo. Si no coincide, ajusta."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el cociente de $180 \\div 12$?",
      "options": [
        "12",
        "15",
        "18"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! $12 \\times 15 = 180$, así que el cociente es $15$.",
      "retryFeedback": "Casi. Recuerda que $12 \\times 15 = 180$. Si probaste $12$, $12 \\times 12 = 144$, que es menor. Si probaste $18$, $12 \\times 18 = 216$, que se pasa. La respuesta correcta es $15$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el resto de $200 \\div 15$?",
        "options": [
          "0",
          "5",
          "10"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $15 \\times 13 = 195$, y $200 - 195 = 5$. El resto es $5$.",
        "retryFeedback": "Revisa: $15 \\times 13 = 195$, entonces sobran $5$. Si pensaste $0$, $15 \\times 13 = 195 \\neq 200$. Si pensaste $10$, $15 \\times 12 = 180$, sobran $20$, pero $20 > 15$, así que el cociente sería $13$. La respuesta es $5$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Estás dominando la división por dos cifras.",
      "¡Excelente! La comprobación te hace invencible.",
      "¡Sigue así! Cada paso te acerca a la maestría."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la multiplicación y ajusta. ¡Tú puedes!",
      "Casi lo tienes. Recuerda estimar con números redondos y comprobar. ¡Inténtalo de nuevo!"
    ]
  },
  "tema-mat-bas-problemas": {
    "topicId": "tema-mat-bas-problemas",
    "realWorldHook": "Cuando vas a la tienda del barrio a comprar salteñas para tu familia o cuando pagas el pasaje de la flota con un billete de Bs. 50, necesitas saber cuánto gastas en total y cuánto cambio te deben devolver. También cuando repartes cuadernos entre tus compañeros o calculas cuántas empanadas comprar para una reunión.",
    "comic": {
      "mateoAsk": "Profe, si compro 4 cuadernos de Bs. 15 y pago con Bs. 100, ¿por qué a veces me confundo y respondo Bs. 60 en vez de Bs. 40?",
      "profeExplain": "Imagina que vas a la librería con un billete de Bs. 100. Primero multiplicas para saber cuánto gastas en los 4 cuadernos: $4 \\times 15 = 60$. Luego restas ese gasto al billete para saber cuánto te queda de cambio: $100 - 60 = 40$. Son dos pasos distintos: uno calcula lo que pagas y otro lo que te devuelven.",
      "mateoAha": "¡Ah! Primero multiplico lo que compro y después resto al billete para saber el cambio. ¡No es lo mismo el gasto que el cambio!"
    },
    "visualDiagramUrl": "svg://bar-chart?bars=Gasto(4x15):60,Cambio(Bs40):40&title=LIBRERIA+CON+BILLETE+DE+BS+100",
    "visualDiagramCaption": "Paso 1: 4 × 15 = Bs. 60 gastados. Paso 2: 100 − 60 = Bs. 40 de cambio.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Lee y entiende la pregunta",
        "title": "¿Qué me están preguntando exactamente?",
        "detail": "Antes de calcular, lee la pregunta final. Si dice **'¿cuánto pagas en total?'** o **'¿cuánto gastas?'**, buscarás el **total gastado** (usarás multiplicación o suma). Si dice **'¿cuánto cambio te dan?'** o **'¿cuánto te devuelven?'**, buscarás la **diferencia** entre lo que pagas con y el gasto (usarás resta)."
      },
      {
        "badge": "2️⃣ Identifica la operación para el gasto",
        "title": "Multiplicar para totales repetidos, sumar para juntar",
        "detail": "Si compras **varios artículos del mismo precio**, multiplicas: por ejemplo, 4 cuadernos a Bs. 15 cada uno → $4 \\times 15 = 60$ Bs. Si compras **artículos de distintos precios**, sumas: por ejemplo, un cuaderno de Bs. 15 y un lápiz de Bs. 5 → $15 + 5 = 20$ Bs."
      },
      {
        "badge": "3️⃣ Calcula el cambio con una resta",
        "title": "Cambio = lo que entregas − lo que gastas",
        "detail": "El cambio se obtiene restando el gasto total al billete o monto que entregas. Por ejemplo, si pagas con Bs. 100 y gastas Bs. 60, el cambio es $100 - 60 = 40$ Bs. **Siempre resta el gasto al billete**, no al revés, porque el cambio es lo que sobra."
      },
      {
        "badge": "4️⃣ Dividir para repartir en partes iguales",
        "title": "División: reparto equitativo",
        "detail": "Si el problema dice **'repartir en partes iguales'** o **'¿cuánto le toca a cada uno?'**, usas división. Por ejemplo, repartir Bs. 60 entre 4 amigos: $60 \\div 4 = 15$ Bs. cada uno. La división también sirve para saber cuántos grupos caben: si tienes Bs. 60 y cada salteña cuesta Bs. 15, ¿cuántas puedes comprar? $60 \\div 15 = 4$ salteñas."
      },
      {
        "badge": "5️⃣ Verifica con la operación inversa",
        "title": "Comprueba tu respuesta",
        "detail": "Siempre puedes verificar: si compraste 4 cuadernos a Bs. 15 y el gasto fue Bs. 60, multiplica $4 \\times 15 = 60$ ✓. Si el cambio fue Bs. 40, suma gasto + cambio: $60 + 40 = 100$ ✓, que es el billete entregado. **Esta verificación te asegura que no te equivocaste de operación**."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Compra de empanadas y cambio",
        "problemLatex": "Compras 3 empanadas a Bs. 8 cada una y pagas con un billete de Bs. 50. ¿Cuánto cambio te devuelven?",
        "stepsLatex": [
          "Paso 1: Calculamos el gasto total. Como son 3 empanadas del mismo precio, multiplicamos: $3 \\times 8 = 24$ Bs.",
          "Paso 2: Calculamos el cambio. Restamos el gasto al billete: $50 - 24 = 26$ Bs.",
          "Paso 3: Verificamos. Gasto + cambio = $24 + 26 = 50$ Bs, que coincide con el billete. ✓"
        ],
        "finalAnswerLatex": "El cambio es $\\mathbf{26}$ Bs."
      },
      {
        "level": "EXAMEN",
        "title": "Reparto de cuadernos y compra con descuento",
        "problemLatex": "En una librería, cada cuaderno cuesta Bs. 12. Si compras 5 cuadernos y pagas con Bs. 100, ¿cuánto cambio recibes? Luego, con ese cambio, decides comprar salteñas a Bs. 5 cada una. ¿Cuántas salteñas puedes comprar y cuánto dinero te sobra?",
        "stepsLatex": [
          "Paso 1: Gasto en cuadernos: $5 \\times 12 = 60$ Bs.",
          "Paso 2: Cambio después de pagar: $100 - 60 = 40$ Bs.",
          "Paso 3: Con Bs. 40 compras salteñas de Bs. 5. Para saber cuántas caben, dividimos: $40 \\div 5 = 8$ salteñas exactas.",
          "Paso 4: Como la división es exacta, no sobra dinero: $40 - (8 \\times 5) = 40 - 40 = 0$ Bs. Verificación: $8 \\times 5 = 40$ ✓."
        ],
        "finalAnswerLatex": "Puedes comprar $\\mathbf{8}$ salteñas y te sobran $\\mathbf{0}$ Bs."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Responder el gasto total en vez del cambio",
      "wrongLatex": "Si compras 4 cuadernos a Bs. 15 y pagas con Bs. 100, responder $4 \\times 15 = 60$ Bs. como cambio. ❌",
      "rightTitle": "Forma correcta: Calcular gasto y luego restar al billete",
      "rightLatex": "Gasto: $4 \\times 15 = 60$ Bs. Cambio: $100 - 60 = 40$ Bs. ✓",
      "whyItHappens": "A veces nos emocionamos con la multiplicación y olvidamos leer la pregunta final. Para blindarte, **subraya la pregunta** antes de calcular y pregúntate: '¿me piden lo que gasto o lo que me devuelven?'."
    },
    "miniCheck": {
      "prompt": "⚡ Si compras 2 sándwiches a Bs. 10 cada uno y pagas con Bs. 50, ¿qué operación usas para saber cuánto cambio te dan?",
      "options": [
        "Multiplicar $2 \\times 10$ y luego restar $50 - 20$",
        "Solo restar $50 - 10$",
        "Solo multiplicar $2 \\times 10$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Primero multiplicas para hallar el gasto total ($2 \\times 10 = 20$) y luego restas al billete ($50 - 20 = 30$) para obtener el cambio.",
      "retryFeedback": "Casi. Recuerda que necesitas dos pasos: primero el gasto total (multiplicación) y luego el cambio (resta al billete)."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Tienes Bs. 60 y quieres comprar salteñas de Bs. 15 cada una. ¿Cuántas salteñas puedes comprar como máximo?",
        "options": [
          "4 salteñas",
          "3 salteñas",
          "5 salteñas"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Divides $60 \\div 15 = 4$. Puedes comprar 4 salteñas exactas.",
        "retryFeedback": "Revisa: la división $60 \\div 15$ te da el número de salteñas. Intenta calcularlo de nuevo."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas el arte de calcular gastos y cambios como un experto en la feria.",
      "¡Excelente! Ahora puedes ir de compras con toda confianza.",
      "¡Perfecto! Tus operaciones están más afiladas que un lápiz nuevo."
    ],
    "funErrorMessages": [
      "Tranquilo, es común confundirse. Vuelve a leer la pregunta final y verifica si te piden gasto o cambio.",
      "No pasa nada, revisa los pasos: primero calcula el gasto total y luego el cambio. ¡Tú puedes!"
    ]
  }
};
