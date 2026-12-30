import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas "Cero Saltos" generadas con DeepSeek y auditadas para camp-mat-fracciones.
 * Archivo modular autogenerado por scripts/generate-rich-math-lessons.mjs
 */
export const CAMP_MAT_FRACCIONES_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-mat-frac-mixtas": {
    "topicId": "tema-mat-frac-mixtas",
    "realWorldHook": "Cuando compras salteñas en una feria o repartes una pizza con tus amigos, es común hablar de fracciones mixtas: 'comí 1 y 3/4 salteñas' o 'me tocó 2 y 1/2 porciones'. También al medir ingredientes en una receta o al calcular cuántas botellas de 1/2 litro necesitas para llenar una jarra de 3 litros, aparecen estas conversiones.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces escribimos 7/4 y otras veces 1 3/4? ¿No son lo mismo? ¿Y por qué al convertir un mixto a fracción el denominador no cambia?",
      "profeExplain": "Imagina que tienes 7 cuartos de pizza: cada pizza entera tiene 4 cuartos. Si agrupas 4 cuartos formas 1 pizza entera y te sobran 3 cuartos, o sea 1 y 3/4. El denominador (el 'tamaño' de las porciones) nunca cambia porque siempre hablamos de cuartos.",
      "mateoAha": "¡Ah! Entonces 7/4 y 1 3/4 son la misma cantidad, solo que una está 'desarmada' y la otra 'agrupada'."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Fracción propia vs. impropia",
        "title": "¿Qué significa que una fracción sea propia o impropia?",
        "detail": "Una fracción es **propia** si el numerador (arriba) es menor que el denominador (abajo), por ejemplo $\\frac{3}{4}$. Su valor es menor que 1. Es **impropia** si el numerador es mayor o igual que el denominador, por ejemplo $\\frac{7}{4}$ o $\\frac{4}{4}$. Su valor es mayor o igual a 1."
      },
      {
        "badge": "2️⃣ De impropia a mixto: división",
        "title": "Convertir fracción impropia a número mixto",
        "detail": "Para convertir $\\frac{7}{4}$ a mixto, **divide el numerador entre el denominador**: $7 \\div 4$. El cociente ($1$) es el entero, el residuo ($3$) es el nuevo numerador, y el denominador ($4$) se mantiene. Así: $\\frac{7}{4} = 1\\frac{3}{4}$. **El denominador nunca cambia** porque las porciones siguen siendo cuartos."
      },
      {
        "badge": "3️⃣ De mixto a impropia: multiplicar y sumar",
        "title": "Convertir número mixto a fracción impropia",
        "detail": "Para convertir $2\\frac{3}{4}$ a impropia, **multiplica el entero por el denominador y suma el numerador**: $(2 \\times 4) + 3 = 8 + 3 = 11$. El resultado (11) es el nuevo numerador, y el denominador (4) se mantiene. Así: $2\\frac{3}{4} = \\frac{11}{4}$."
      },
      {
        "badge": "4️⃣ ¿Por qué funciona?",
        "title": "Interpretación visual con pizzas",
        "detail": "Si tienes $2\\frac{3}{4}$ pizzas, son 2 pizzas enteras (cada una con 4 cuartos) más 3 cuartos sueltos. En total: $2 \\times 4 = 8$ cuartos de las pizzas enteras, más 3 cuartos = 11 cuartos. Por eso $2\\frac{3}{4} = \\frac{11}{4}$. **Siempre se conserva el denominador** porque seguimos contando cuartos."
      },
      {
        "badge": "5️⃣ Trampa común: cambiar el denominador",
        "title": "El denominador no se toca",
        "detail": "Un error frecuente es pensar que al convertir $2\\frac{3}{4}$ a fracción impropia el denominador cambia, por ejemplo escribir $\\frac{11}{8}$. **¡Cuidado!** El denominador representa el tamaño de las porciones (cuartos, octavos, etc.) y no cambia al agrupar o desagrupar. En $2\\frac{3}{4}$ seguimos hablando de cuartos, así que el denominador es 4."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Convertir $\\frac{9}{4}$ a número mixto",
        "problemLatex": "Convierte la fracción impropia $\\frac{9}{4}$ a número mixto.",
        "stepsLatex": [
          "Dividimos el numerador entre el denominador: $9 \\div 4 = 2$ con residuo $1$.",
          "El cociente $2$ es el entero; el residuo $1$ es el nuevo numerador; el denominador $4$ se mantiene.",
          "Entonces: $\\frac{9}{4} = 2\\frac{1}{4}$."
        ],
        "finalAnswerLatex": "$2\\frac{1}{4}$"
      },
      {
        "level": "EXAMEN",
        "title": "Convertir $3\\frac{2}{5}$ a fracción impropia y verificar",
        "problemLatex": "Convierte el número mixto $3\\frac{2}{5}$ a fracción impropia. Luego, convierte el resultado de vuelta a mixto para comprobar.",
        "stepsLatex": [
          "Para convertir a impropia: multiplicamos el entero por el denominador: $3 \\times 5 = 15$.",
          "Sumamos el numerador: $15 + 2 = 17$. El denominador se mantiene: $5$. Así: $3\\frac{2}{5} = \\frac{17}{5}$.",
          "Para verificar, convertimos $\\frac{17}{5}$ a mixto: $17 \\div 5 = 3$ con residuo $2$.",
          "El cociente $3$ es el entero, el residuo $2$ es el numerador, denominador $5$: $3\\frac{2}{5}$. ¡Coincide!"
        ],
        "finalAnswerLatex": "$\\frac{17}{5}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: cambiar el denominador al convertir mixto a impropia",
      "wrongLatex": "$2\\frac{3}{4} \\rightarrow \\frac{11}{8}$ (incorrecto: se cambió el denominador)",
      "rightTitle": "Forma correcta: mantener el denominador",
      "rightLatex": "$2\\frac{3}{4} = \\frac{(2 \\times 4) + 3}{4} = \\frac{11}{4}$",
      "whyItHappens": "A veces se piensa que al multiplicar el entero por el denominador, el denominador también se multiplica. Pero el denominador solo indica el tipo de porción (cuartos, quintos, etc.) y no cambia. Para blindarte, recuerda: **el denominador es el mismo de la fracción original**."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de las siguientes fracciones es propia?",
      "options": [
        "$\\frac{5}{3}$",
        "$\\frac{3}{5}$",
        "$\\frac{7}{7}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! $\\frac{3}{5}$ es propia porque el numerador (3) es menor que el denominador (5).",
      "retryFeedback": "Casi. Recuerda: una fracción es propia si el número de arriba es menor que el de abajo. Revisa cada opción."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Convierte $\\frac{11}{4}$ a número mixto. ¿Cuál es el resultado?",
        "options": [
          "$2\\frac{3}{4}$",
          "$3\\frac{1}{4}$",
          "$2\\frac{1}{4}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $11 \\div 4 = 2$ con residuo $3$, entonces $2\\frac{3}{4}$.",
        "retryFeedback": "Revisa la división: $11 \\div 4$ da 2 y sobra 3. El entero es 2 y el numerador es 3."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas la conversión entre fracciones impropias y números mixtos.",
      "¡Genial! Sigue así, cada paso te acerca a la maestría.",
      "¡Perfecto! Ahora puedes explicar este tema a tus compañeros."
    ],
    "funErrorMessages": [
      "No te preocupes, los errores son parte del aprendizaje. Revisa el paso a paso y vuelve a intentarlo.",
      "Casi lo tienes. Recuerda que el denominador nunca cambia al convertir. ¡Sigue practicando!"
    ]
  },
  "tema-mat-frac-equiv": {
    "topicId": "tema-mat-frac-equiv",
    "realWorldHook": "Cuando compras una pizza en Bolivia y pides 2 cuartos, en realidad estás pidiendo media pizza. Lo mismo pasa cuando repartes una salteña en partes iguales o cuando ajustas una receta de empanadas para más personas: las fracciones equivalentes te ayudan a expresar la misma cantidad de forma más sencilla.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué $\\frac{2}{4}$ y $\\frac{1}{2}$ son lo mismo si los números son distintos? Me confunde que digan que son iguales.",
      "profeExplain": "Imagina que tienes una pizza y la cortas en 4 partes iguales; si comes 2, comiste la mitad. Si la cortas en 2 partes y comes 1, también comiste la mitad. Son cortes distintos, pero la misma cantidad de pizza.",
      "mateoAha": "¡Ah! Entonces son como dos formas de decir lo mismo, solo que con más o menos pedazos."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ ¿Qué es una fracción equivalente?",
        "title": "Dos fracciones son equivalentes si representan la misma parte del todo: $\\frac{a}{b} = \\frac{c}{d}$ cuando $a \\cdot d = b \\cdot c$.",
        "detail": "Por ejemplo, $\\frac{1}{2}$ y $\\frac{2}{4}$ son equivalentes porque $1 \\cdot 4 = 4$ y $2 \\cdot 2 = 4$. **La multiplicación cruzada da lo mismo**. Esto significa que aunque los números cambien, la porción es idéntica."
      },
      {
        "badge": "2️⃣ Propiedad fundamental de las fracciones",
        "title": "Si multiplicas o divides el numerador y el denominador por el mismo número (distinto de cero), la fracción no cambia: $\\frac{a}{b} = \\frac{a \\cdot k}{b \\cdot k} = \\frac{a \\div k}{b \\div k}$.",
        "detail": "Esto funciona porque estás multiplicando o dividiendo por 1 en forma de fracción: $\\frac{k}{k}=1$. **Nunca cambies solo arriba o solo abajo**, porque alterarías el valor."
      },
      {
        "badge": "3️⃣ Simplificar: dividir hasta lo más simple",
        "title": "Simplificar una fracción es dividir numerador y denominador por su **Máximo Común Divisor (MCD)**.",
        "detail": "El MCD es el número más grande que divide exactamente a ambos. Por ejemplo, para $\\frac{6}{8}$, los divisores de 6 son 1,2,3,6; los de 8 son 1,2,4,8. El mayor común es 2. Dividimos: $\\frac{6 \\div 2}{8 \\div 2} = \\frac{3}{4}$."
      },
      {
        "badge": "4️⃣ Cómo encontrar el MCD paso a paso",
        "title": "Para hallar el MCD, descompón cada número en factores primos y multiplica los factores comunes con su menor exponente.",
        "detail": "Ejemplo: MCD de 12 y 18. Descomponemos: $12 = 2^2 \\cdot 3$, $18 = 2 \\cdot 3^2$. Factores comunes: 2 y 3. El menor exponente de 2 es 1, de 3 es 1. Entonces MCD = $2 \\cdot 3 = 6$. Luego $\\frac{12}{18} = \\frac{12 \\div 6}{18 \\div 6} = \\frac{2}{3}$."
      },
      {
        "badge": "5️⃣ Fracción irreducible",
        "title": "Una fracción está en su **mínima expresión** cuando el MCD del numerador y denominador es 1.",
        "detail": "Por ejemplo, $\\frac{3}{4}$ ya no se puede simplificar porque 3 y 4 no tienen divisores comunes aparte de 1. **Siempre simplifica hasta que no se pueda más** para obtener la forma más limpia."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Simplificar $\\frac{9}{12}$",
        "problemLatex": "Simplifica la fracción $\\frac{9}{12}$ a su mínima expresión.",
        "stepsLatex": [
          "Paso 1: Encontrar el MCD de 9 y 12. Divisores de 9: 1, 3, 9. Divisores de 12: 1, 2, 3, 4, 6, 12. El mayor común es 3.",
          "Paso 2: Dividir numerador y denominador entre 3: $\\frac{9 \\div 3}{12 \\div 3} = \\frac{3}{4}$.",
          "Paso 3: Verificar que $\\frac{3}{4}$ no se puede simplificar más porque 3 y 4 solo comparten el 1."
        ],
        "finalAnswerLatex": "$\\frac{9}{12} = \\frac{3}{4}$"
      },
      {
        "level": "EXAMEN",
        "title": "Simplificar $\\frac{24}{36}$ y comparar",
        "problemLatex": "Simplifica $\\frac{24}{36}$ a su mínima expresión. Luego, determina si $\\frac{24}{36}$ es equivalente a $\\frac{2}{3}$.",
        "stepsLatex": [
          "Paso 1: Hallar el MCD de 24 y 36. Descomponemos: $24 = 2^3 \\cdot 3$, $36 = 2^2 \\cdot 3^2$. Factores comunes: 2 y 3. Menor exponente: $2^2$ y $3^1$. MCD = $2^2 \\cdot 3 = 4 \\cdot 3 = 12$.",
          "Paso 2: Dividir numerador y denominador entre 12: $\\frac{24 \\div 12}{36 \\div 12} = \\frac{2}{3}$.",
          "Paso 3: La fracción simplificada es $\\frac{2}{3}$, que ya es irreducible porque 2 y 3 son primos entre sí.",
          "Paso 4: Comprobar equivalencia con $\\frac{2}{3}$: como obtuvimos exactamente $\\frac{2}{3}$, sí son equivalentes. También se puede verificar con multiplicación cruzada: $24 \\cdot 3 = 72$ y $36 \\cdot 2 = 72$."
        ],
        "finalAnswerLatex": "$\\frac{24}{36} = \\frac{2}{3}$, y sí es equivalente a $\\frac{2}{3}$."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: dividir solo el numerador",
      "wrongLatex": "$\\frac{6}{8} \\rightarrow \\frac{6 \\div 2}{8} = \\frac{3}{8}$ (incorrecto)",
      "rightTitle": "Forma correcta: dividir numerador y denominador",
      "rightLatex": "$\\frac{6}{8} = \\frac{6 \\div 2}{8 \\div 2} = \\frac{3}{4}$",
      "whyItHappens": "A veces nos concentramos en el número de arriba y olvidamos el de abajo. Para blindarte, recuerda que **siempre debes hacer la misma operación arriba y abajo**; imagina que la fracción es una balanza que debe permanecer equilibrada."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de las siguientes fracciones es equivalente a $\\frac{2}{5}$?",
      "options": [
        "$\\frac{4}{10}$",
        "$\\frac{3}{6}$",
        "$\\frac{2}{10}$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! $\\frac{2}{5} = \\frac{2 \\cdot 2}{5 \\cdot 2} = \\frac{4}{10}$. Multiplicaste arriba y abajo por 2.",
      "retryFeedback": "Casi. Recuerda que para obtener una fracción equivalente, debes multiplicar o dividir numerador y denominador por el mismo número. Prueba multiplicar $\\frac{2}{5}$ por $\\frac{2}{2}$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el MCD de 18 y 24?",
        "options": [
          "6",
          "12",
          "2"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! El MCD de 18 y 24 es 6 porque 6 es el mayor número que divide a ambos exactamente.",
        "retryFeedback": "Revisa los divisores: 18: 1,2,3,6,9,18; 24: 1,2,3,4,6,8,12,24. El mayor común es 6."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Estás dominando las fracciones equivalentes.",
      "¡Genial! Simplificar es como ordenar tu cuarto: todo queda más limpio.",
      "¡Perfecto! Ya puedes reducir fracciones como un experto."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa el paso a paso y vuelve a intentarlo.",
      "Los errores son oportunidades para aprender. ¡Sigue adelante!"
    ]
  },
  "tema-mat-frac-homogeneas": {
    "topicId": "tema-mat-frac-homogeneas",
    "realWorldHook": "Cuando compras salteñas en una tienda, si pagas con monedas de Bs. 0.50, cada salteña cuesta 4 de esas monedas. Si compras 3 salteñas y luego 2 más, sumas 12 monedas + 8 monedas = 20 monedas, que son Bs. 10.00. Las fracciones homogéneas funcionan igual: el denominador es el 'tipo de moneda' y no cambia al sumar.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en $\\frac{3}{8} + \\frac{1}{8}$ no sumamos los de abajo y ponemos $\\frac{4}{16}$? Si sumo 3+1=4 y 8+8=16, ¿no es lógico?",
      "profeExplain": "Imagina que tienes 3 octavos de una torta y luego 2 octavos de la misma torta. Si sumaras los denominadores, estarías diciendo que ahora tienes 5 dieciseisavos, ¡pero la torta no se cortó en más pedazos! El denominador es el tamaño del pedazo y no cambia al juntar pedazos del mismo tamaño.",
      "mateoAha": "¡Ah! Entonces el denominador es como el tipo de moneda: si sumo monedas de 50 centavos, el resultado sigue siendo en monedas de 50 centavos, no en monedas de 1 boliviano."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Reconoce fracciones homogéneas",
        "title": "Mismo denominador: $\\frac{a}{d}$ y $\\frac{b}{d}$",
        "detail": "Dos fracciones son **homogéneas** si tienen el **mismo número de abajo** (denominador). Por ejemplo, $\\frac{3}{8}$ y $\\frac{1}{8}$ son homogéneas porque ambas tienen denominador $8$. El denominador representa el **tamaño de las partes** en que se divide el entero."
      },
      {
        "badge": "2️⃣ Suma solo los numeradores",
        "title": "Regla de oro: $\\frac{a}{d} + \\frac{b}{d} = \\frac{a + b}{d}$",
        "detail": "Para sumar fracciones homogéneas, **sumamos los numeradores** (los de arriba) y **copiamos el denominador** (el de abajo) sin cambiarlo. Así: $\\frac{3}{8} + \\frac{1}{8} = \\frac{3+1}{8} = \\frac{4}{8}$. El denominador $8$ se queda igual porque los pedazos siguen siendo octavos."
      },
      {
        "badge": "3️⃣ Resta solo los numeradores",
        "title": "Regla para resta: $\\frac{a}{d} - \\frac{b}{d} = \\frac{a - b}{d}$",
        "detail": "Para restar fracciones homogéneas, **restamos los numeradores** y **copiamos el denominador**. Ejemplo: $\\frac{5}{8} - \\frac{2}{8} = \\frac{5-2}{8} = \\frac{3}{8}$. Otra vez, el denominador no se toca."
      },
      {
        "badge": "4️⃣ Simplifica si es posible",
        "title": "Simplificar: dividir numerador y denominador por el mismo número",
        "detail": "Después de sumar o restar, a veces la fracción se puede **simplificar**. Para ello, buscamos un número que divida exactamente al numerador y al denominador. Por ejemplo, $\\frac{4}{8}$ se simplifica dividiendo entre $4$: $\\frac{4 \\div 4}{8 \\div 4} = \\frac{1}{2}$. La fracción simplificada es equivalente y más sencilla."
      },
      {
        "badge": "5️⃣ Verifica con un dibujo mental",
        "title": "Comprobación visual: pedazos del mismo tamaño",
        "detail": "Imagina una torta dividida en $8$ partes iguales. Si tomas $3$ partes y luego $1$ parte, tienes $4$ partes de octavos, es decir, $\\frac{4}{8}$. Si sumaras denominadores, tendrías $\\frac{4}{16}$, que son pedazos más pequeños, ¡pero la torta no se dividió más! **Siempre verifica que el denominador no cambie**."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Suma de fracciones homogéneas",
        "problemLatex": "Calcula $\\frac{2}{7} + \\frac{3}{7}$ y simplifica si es posible.",
        "stepsLatex": [
          "Los denominadores son iguales ($7$), así que sumamos los numeradores: $2 + 3 = 5$.",
          "Copiamos el denominador: $\\frac{5}{7}$.",
          "La fracción $\\frac{5}{7}$ no se puede simplificar porque $5$ y $7$ no tienen divisores comunes aparte de $1$."
        ],
        "finalAnswerLatex": "$\\frac{5}{7}$"
      },
      {
        "level": "EXAMEN",
        "title": "Resta y simplificación con contexto",
        "problemLatex": "Ana tenía $\\frac{7}{10}$ de una pizza y se comió $\\frac{3}{10}$. ¿Qué fracción de pizza le queda? Simplifica el resultado.",
        "stepsLatex": [
          "Las fracciones son homogéneas (denominador $10$). Restamos los numeradores: $7 - 3 = 4$.",
          "Copiamos el denominador: $\\frac{4}{10}$.",
          "Simplificamos dividiendo numerador y denominador entre $2$: $\\frac{4 \\div 2}{10 \\div 2} = \\frac{2}{5}$.",
          "Verificamos: $\\frac{2}{5}$ es equivalente a $\\frac{4}{10}$ porque $2 \\times 2 = 4$ y $5 \\times 2 = 10$."
        ],
        "finalAnswerLatex": "$\\frac{2}{5}$ de pizza"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Sumar denominadores",
      "wrongLatex": "$\\frac{3}{8} + \\frac{1}{8} = \\frac{3+1}{8+8} = \\frac{4}{16}$",
      "rightTitle": "Forma correcta",
      "rightLatex": "$\\frac{3}{8} + \\frac{1}{8} = \\frac{3+1}{8} = \\frac{4}{8} = \\frac{1}{2}$",
      "whyItHappens": "Ocurre porque pensamos que 'sumar fracciones' es sumar todo: arriba y abajo. Pero el denominador indica el **tipo de parte** y no se suma. Para blindarte, recuerda: **el de abajo se queda igual** cuando los denominadores son iguales."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el resultado correcto de $\\frac{2}{9} + \\frac{4}{9}$?",
      "options": [
        "$\\frac{6}{9}$",
        "$\\frac{6}{18}$",
        "$\\frac{8}{9}$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Sumaste los numeradores $2+4=6$ y mantuviste el denominador $9$. $\\frac{6}{9}$ se puede simplificar a $\\frac{2}{3}$, pero la suma directa es correcta.",
      "retryFeedback": "Casi. Recuerda: cuando los denominadores son iguales, **solo se suman los numeradores** y el denominador se copia igual. Intenta de nuevo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el resultado de $\\frac{5}{12} - \\frac{2}{12}$ simplificado?",
        "options": [
          "$\\frac{3}{12}$",
          "$\\frac{1}{4}$",
          "$\\frac{3}{0}$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $\\frac{5}{12} - \\frac{2}{12} = \\frac{3}{12}$, y al simplificar dividiendo entre $3$ obtienes $\\frac{1}{4}$.",
        "retryFeedback": "Revisa: primero resta los numeradores $5-2=3$ y copia el denominador $12$, luego simplifica $\\frac{3}{12}$ dividiendo entre $3$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! El denominador se quedó quietecito y tú avanzaste.",
      "¡Perfecto! Sumaste como un campeón de fracciones homogéneas.",
      "¡Excelente! Ya dominas el paso rápido sin complicaciones."
    ],
    "funErrorMessages": [
      "Tranquilo, es el error más común. Recuerda: el denominador es el tipo de pedazo y no se suma.",
      "Casi lo tienes. Vuelve a mirar la regla de oro: $\\frac{a}{d} + \\frac{b}{d} = \\frac{a+b}{d}$."
    ]
  },
  "tema-mat-ari-fracciones": {
    "topicId": "tema-mat-ari-fracciones",
    "realWorldHook": "Cuando compras una pizza y quieres compartirla con tus amigos, o cuando en el mercado de La Paz compras medio kilo de papa y un cuarto de kilo de tomate, necesitas sumar fracciones con distintos denominadores. El MCM te ayuda a encontrar la porción común más pequeña para no confundirte con números gigantes.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué no puedo sumar $\\frac{1}{4} + \\frac{1}{6}$ simplemente sumando los de arriba y los de abajo? ¿No sería $\\frac{2}{10}$?",
      "profeExplain": "Imagina que tienes una pizza cortada en 4 partes y otra en 6 partes. No puedes sumar las porciones directamente porque son de tamaños distintos. El MCM es como encontrar un tamaño de porción que sirva para ambas: cortar todo en 12 pedacitos iguales. Así, $\\frac{1}{4}$ se convierte en $\\frac{3}{12}$ y $\\frac{1}{6}$ en $\\frac{2}{12}$, y ahora sí puedes sumar: $\\frac{3}{12} + \\frac{2}{12} = \\frac{5}{12}$.",
      "mateoAha": "¡Ah! Entonces el MCM es como el tamaño de porción común más pequeño. ¡Ya entendí!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Encuentra el MCM",
        "title": "El MCM de los denominadores es el nuevo denominador común",
        "detail": "Para sumar o restar fracciones con distinto denominador, primero halla el **Mínimo Común Múltiplo (MCM)** de los denominadores. Por ejemplo, para $\\frac{1}{4} + \\frac{1}{6}$, los denominadores son 4 y 6. Los múltiplos de 4 son 4, 8, 12, 16...; los de 6 son 6, 12, 18... El menor múltiplo común es **12**. Ese será el nuevo denominador."
      },
      {
        "badge": "2️⃣ Convierte cada fracción",
        "title": "Divide el MCM entre el denominador original y multiplica por el numerador",
        "detail": "Para convertir $\\frac{1}{4}$ a doceavos: divides $12 \\div 4 = 3$ y multiplicas $3 \\times 1 = 3$, así $\\frac{1}{4} = \\frac{3}{12}$. Para $\\frac{1}{6}$: divides $12 \\div 6 = 2$ y multiplicas $2 \\times 1 = 2$, así $\\frac{1}{6} = \\frac{2}{12}$. **Nunca copies el numerador original sin multiplicar**."
      },
      {
        "badge": "3️⃣ Suma o resta los numeradores",
        "title": "Con el mismo denominador, opera solo los numeradores",
        "detail": "Ahora que ambas fracciones tienen el mismo denominador (12), sumas los numeradores: $\\frac{3}{12} + \\frac{2}{12} = \\frac{3+2}{12} = \\frac{5}{12}$. Si fuera resta, restas: $\\frac{3}{12} - \\frac{2}{12} = \\frac{1}{12}$. El denominador **se mantiene**."
      },
      {
        "badge": "4️⃣ Simplifica si es posible",
        "title": "Revisa si la fracción resultante se puede reducir",
        "detail": "Después de operar, verifica si el numerador y el denominador tienen un divisor común. Por ejemplo, si obtienes $\\frac{6}{12}$, divides ambos entre 6 y obtienes $\\frac{1}{2}$. En $\\frac{5}{12}$, como 5 y 12 no tienen divisores comunes (aparte de 1), la fracción ya está simplificada."
      },
      {
        "badge": "5️⃣ Verifica con un ejemplo visual",
        "title": "Comprueba que el resultado tiene sentido",
        "detail": "Si tienes $\\frac{1}{4}$ de pizza y $\\frac{1}{6}$ de otra, en total tienes menos de media pizza. $\\frac{5}{12}$ es aproximadamente 0.416, que es menor que 0.5. **La respuesta es razonable**."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Suma de fracciones con distinto denominador",
        "problemLatex": "Calcula $\\frac{1}{3} + \\frac{1}{4}$.",
        "stepsLatex": [
          "Paso 1: Hallar el MCM de 3 y 4. Múltiplos de 3: 3, 6, 9, 12...; múltiplos de 4: 4, 8, 12... El MCM es 12.",
          "Paso 2: Convertir $\\frac{1}{3}$ a doceavos: $12 \\div 3 = 4$, luego $4 \\times 1 = 4$. Entonces $\\frac{1}{3} = \\frac{4}{12}$.",
          "Paso 3: Convertir $\\frac{1}{4}$ a doceavos: $12 \\div 4 = 3$, luego $3 \\times 1 = 3$. Entonces $\\frac{1}{4} = \\frac{3}{12}$.",
          "Paso 4: Sumar: $\\frac{4}{12} + \\frac{3}{12} = \\frac{4+3}{12} = \\frac{7}{12}$.",
          "Paso 5: Verificar si se puede simplificar: 7 y 12 no tienen divisores comunes, así que $\\frac{7}{12}$ es irreducible."
        ],
        "finalAnswerLatex": "$\\frac{7}{12}$"
      },
      {
        "level": "EXAMEN",
        "title": "Resta de fracciones con distinto denominador y simplificación",
        "problemLatex": "Calcula $\\frac{5}{6} - \\frac{3}{8}$ y simplifica el resultado.",
        "stepsLatex": [
          "Paso 1: Hallar el MCM de 6 y 8. Múltiplos de 6: 6, 12, 18, 24...; múltiplos de 8: 8, 16, 24... El MCM es 24.",
          "Paso 2: Convertir $\\frac{5}{6}$ a veinticuatroavos: $24 \\div 6 = 4$, luego $4 \\times 5 = 20$. Entonces $\\frac{5}{6} = \\frac{20}{24}$.",
          "Paso 3: Convertir $\\frac{3}{8}$ a veinticuatroavos: $24 \\div 8 = 3$, luego $3 \\times 3 = 9$. Entonces $\\frac{3}{8} = \\frac{9}{24}$.",
          "Paso 4: Restar: $\\frac{20}{24} - \\frac{9}{24} = \\frac{20-9}{24} = \\frac{11}{24}$.",
          "Paso 5: Simplificar: 11 y 24 no tienen divisores comunes, así que $\\frac{11}{24}$ es irreducible."
        ],
        "finalAnswerLatex": "$\\frac{11}{24}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: copiar numeradores sin multiplicar",
      "wrongLatex": "$\\frac{1}{4} + \\frac{1}{6} = \\frac{1+1}{12} = \\frac{2}{12}$ (incorrecto)",
      "rightTitle": "Forma correcta: multiplicar cada numerador por el factor correspondiente",
      "rightLatex": "$\\frac{1}{4} = \\frac{3}{12}$, $\\frac{1}{6} = \\frac{2}{12}$, entonces $\\frac{3}{12} + \\frac{2}{12} = \\frac{5}{12}$",
      "whyItHappens": "Es común pensar que solo se cambia el denominador y se dejan los numeradores iguales. Pero al amplificar una fracción, tanto el numerador como el denominador deben multiplicarse por el mismo número. Para blindarte, siempre pregunta: '¿Este numerador representa la misma porción que antes?'"
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el MCM de 4 y 6?",
      "options": [
        "10",
        "12",
        "24"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! El MCM de 4 y 6 es 12 porque es el menor múltiplo común.",
      "retryFeedback": "Casi. Recuerda que el MCM es el menor número que es múltiplo de ambos. Los múltiplos de 4: 4,8,12...; de 6: 6,12... El primero común es 12."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si quieres sumar $\\frac{2}{5} + \\frac{1}{3}$, ¿por cuál número multiplicarías el numerador 2 para convertirlo a quinceavos?",
        "options": [
          "2",
          "3",
          "5"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! El MCM de 5 y 3 es 15. Divides 15 entre 5 para obtener 3, y multiplicas 2 por 3.",
        "retryFeedback": "Revisa: el MCM de 5 y 3 es 15. Para convertir $\\frac{2}{5}$ a quinceavos, divides 15 entre 5 y obtienes 3. Luego multiplicas el numerador 2 por 3."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! El MCM ya no tiene secretos para ti.",
      "¡Muy bien! Estás dominando las fracciones heterogéneas.",
      "¡Genial! Sigue así, cada paso te acerca a la maestría."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa el paso a paso y vuelve a intentarlo.",
      "Los errores son oportunidades para aprender. ¡Sigue adelante!"
    ]
  },
  "tema-mat-frac-mult": {
    "topicId": "tema-mat-frac-mult",
    "realWorldHook": "Cuando compras 3/4 de una pizza para compartir con tus amigos, o cuando calculas cuánto es 3/4 de tus Bs. 80 para un regalo, estás multiplicando fracciones y calculando 'fracción de un total'. También al ajustar una receta para la mitad de los invitados: multiplicas fracciones por cantidades.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué cuando multiplico fracciones a veces me dicen que multiplique en cruz y otras veces recto? ¡Me confundo!",
      "profeExplain": "Mira, Mateo, es como caminar en línea recta: en la multiplicación de fracciones siempre vas recto, arriba con arriba y abajo con abajo. La multiplicación en cruz es solo para sumar o restar fracciones, no para multiplicar.",
      "mateoAha": "¡Ah! Entonces en multiplicación siempre recto, como cuando camino derecho sin cruzar la calle."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Multiplicación recta",
        "title": "Regla de oro: $\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\cdot c}{b \\cdot d}$",
        "detail": "Para multiplicar dos fracciones, multiplicas los numeradores (arriba) entre sí y los denominadores (abajo) entre sí. **No se necesita denominador común**. Por ejemplo: $\\frac{2}{3} \\times \\frac{4}{5} = \\frac{2 \\cdot 4}{3 \\cdot 5} = \\frac{8}{15}$."
      },
      {
        "badge": "2️⃣ La palabra 'DE' significa multiplicar",
        "title": "Calcular $\\frac{a}{b}$ de $N$ es multiplicar $\\frac{a}{b} \\times N$",
        "detail": "Cuando lees 'fracción de un total', esa 'de' se traduce como multiplicación. Así, $\\frac{3}{4}$ de $80$ es $\\frac{3}{4} \\times 80$. Para resolverlo, puedes dividir $80 \\div 4 = 20$ y luego multiplicar $20 \\times 3 = 60$. **Siempre divide primero y multiplica después** para facilitar las cuentas."
      },
      {
        "badge": "3️⃣ Método práctico: divide y multiplica",
        "title": "Para $\\frac{a}{b}$ de $N$: $N \\div b$ y luego $\\times a$",
        "detail": "Este método evita trabajar con fracciones grandes. Primero divides el total entre el denominador (para obtener una parte) y luego multiplicas por el numerador (para obtener las partes que quieres). Ejemplo: $\\frac{2}{5}$ de $35$: $35 \\div 5 = 7$, luego $7 \\times 2 = 14$."
      },
      {
        "badge": "4️⃣ Multiplicación de fracción por un número entero",
        "title": "$\\frac{a}{b} \\times N = \\frac{a \\cdot N}{b}$",
        "detail": "Un número entero $N$ se puede escribir como $\\frac{N}{1}$. Entonces, $\\frac{a}{b} \\times N = \\frac{a}{b} \\times \\frac{N}{1} = \\frac{a \\cdot N}{b \\cdot 1} = \\frac{a \\cdot N}{b}$. Por ejemplo: $\\frac{3}{4} \\times 80 = \\frac{3 \\cdot 80}{4} = \\frac{240}{4} = 60$. También puedes simplificar antes: $80 \\div 4 = 20$, $20 \\times 3 = 60$."
      },
      {
        "badge": "5️⃣ Simplificar antes de multiplicar",
        "title": "Cancelar factores comunes para facilitar",
        "detail": "Antes de multiplicar, puedes simplificar numeradores con denominadores. Por ejemplo: $\\frac{4}{9} \\times \\frac{3}{8}$. Simplificamos $4$ con $8$ (dividiendo entre $4$): queda $1$ y $2$. Simplificamos $3$ con $9$ (dividiendo entre $3$): queda $1$ y $3$. Entonces: $\\frac{1}{3} \\times \\frac{1}{2} = \\frac{1}{6}$. **Esto hace los cálculos más pequeños**."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Multiplicación directa de fracciones",
        "problemLatex": "Calcula $\\frac{2}{3} \\times \\frac{5}{7}$.",
        "stepsLatex": [
          "Multiplicamos los numeradores: $2 \\times 5 = 10$.",
          "Multiplicamos los denominadores: $3 \\times 7 = 21$.",
          "El resultado es $\\frac{10}{21}$. No se puede simplificar más."
        ],
        "finalAnswerLatex": "$\\frac{10}{21}$"
      },
      {
        "level": "EXAMEN",
        "title": "Fracción de un total con contexto",
        "problemLatex": "En una flota de 120 pasajeros, $\\frac{3}{5}$ son estudiantes. ¿Cuántos estudiantes hay?",
        "stepsLatex": [
          "La palabra 'de' indica multiplicación: $\\frac{3}{5} \\times 120$.",
          "Dividimos $120 \\div 5 = 24$ (esto es $\\frac{1}{5}$ de 120).",
          "Multiplicamos por 3: $24 \\times 3 = 72$.",
          "Por lo tanto, hay 72 estudiantes."
        ],
        "finalAnswerLatex": "72 estudiantes"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Multiplicar en cruz",
      "wrongLatex": "Incorrecto: $\\frac{2}{3} \\times \\frac{4}{5} = \\frac{2 \\cdot 5}{3 \\cdot 4} = \\frac{10}{12}$ (multiplicar en cruz).",
      "rightTitle": "Forma correcta: Multiplicar recto",
      "rightLatex": "Correcto: $\\frac{2}{3} \\times \\frac{4}{5} = \\frac{2 \\cdot 4}{3 \\cdot 5} = \\frac{8}{15}$.",
      "whyItHappens": "Confundimos la multiplicación con la suma o resta de fracciones, donde se usa el método en cruz. Para blindarte, recuerda: **en multiplicación, siempre recto: arriba con arriba y abajo con abajo**."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el resultado de $\\frac{1}{2} \\times \\frac{3}{4}$?",
      "options": [
        "$\\frac{3}{8}$",
        "$\\frac{4}{6}$",
        "$\\frac{3}{6}$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Multiplicaste recto: $1 \\times 3 = 3$ y $2 \\times 4 = 8$, dando $\\frac{3}{8}$.",
      "retryFeedback": "Casi. Recuerda multiplicar numeradores entre sí y denominadores entre sí. $1 \\times 3 = 3$ y $2 \\times 4 = 8$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuánto es $\\frac{2}{3}$ de 18?",
        "options": [
          "12",
          "27",
          "6"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Dividiste $18 \\div 3 = 6$ y luego $6 \\times 2 = 12$.",
        "retryFeedback": "Pista: 'de' significa multiplicar. Divide 18 entre 3 y luego multiplica por 2."
      }
    ],
    "funSuccessMessages": [
      "¡Recto y firme! Has multiplicado como un campeón.",
      "¡Excelente! La fracción de un total ya no tiene secretos para ti.",
      "¡Genial! Sigue así, dominas la multiplicación de fracciones."
    ],
    "funErrorMessages": [
      "Tranquilo, revisa si multiplicaste recto: arriba con arriba y abajo con abajo.",
      "No te preocupes, vuelve a intentarlo. Recuerda que 'de' es multiplicar."
    ]
  },
  "tema-mat-frac-mult-div": {
    "topicId": "tema-mat-frac-mult-div",
    "realWorldHook": "Cuando en una receta de salteñas necesitas saber cuántas porciones de $\\frac{1}{4}$ de taza caben en $\\frac{3}{4}$ de taza de caldo, o cuando repartes $\\frac{3}{4}$ de pizza entre amigos que comen $\\frac{1}{8}$ cada uno, estás dividiendo fracciones. En Bolivia, desde calcular cuántos vasos de $\\frac{1}{2}$ litro salen de una botella de $2$ litros hasta dividir terrenos en partes fraccionarias, la división de fracciones aparece en la vida diaria.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué para dividir fracciones tengo que voltear la segunda? ¿No sería más fácil dividir numerador con numerador y denominador con denominador?",
      "profeExplain": "Imagina que tienes $\\frac{3}{4}$ de una empanada y quieres saber cuántos pedazos de $\\frac{1}{8}$ hay. Dividir es preguntar '¿cuántas veces cabe?'. Voltear la segunda fracción es como girar la pregunta: en vez de '¿cuántos $\\frac{1}{8}$ caben?', preguntas '¿cuánto es $\\frac{3}{4}$ multiplicado por $8$?' porque $\\frac{1}{8}$ girado es $8$. Es un truco Mashal: un giro de $180^\\circ$ convierte la división en multiplicación.",
      "mateoAha": "¡Ah! Entonces voltear la segunda fracción es como darle la vuelta a la pregunta para que la multiplicación responda lo mismo."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ ¿Qué significa dividir fracciones?",
        "title": "Dividir es preguntar: ¿cuántas veces cabe la segunda fracción en la primera?",
        "detail": "Si tienes $\\frac{3}{4}$ de pizza y quieres saber cuántas porciones de $\\frac{1}{8}$ hay, divides $\\frac{3}{4} \\div \\frac{1}{8}$. La respuesta es $6$ porque $6 \\times \\frac{1}{8} = \\frac{6}{8} = \\frac{3}{4}$. **Dividir fracciones es encontrar cuántas veces cabe una fracción en otra.**"
      },
      {
        "badge": "2️⃣ La regla 'Conserva, Cambia, Voltea'",
        "title": "Para dividir $\\frac{a}{b} \\div \\frac{c}{d}$: conserva la primera, cambia $\\div$ por $\\times$ y voltea la segunda.",
        "detail": "**Conserva** la primera fracción $\\frac{a}{b}$. **Cambia** el signo de división por multiplicación. **Voltea** la segunda fracción: $\\frac{c}{d}$ se convierte en $\\frac{d}{c}$. Así, $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$. Esto funciona porque dividir por una fracción es lo mismo que multiplicar por su recíproco."
      },
      {
        "badge": "3️⃣ ¿Por qué funciona voltear la segunda?",
        "title": "El recíproco: $\\frac{c}{d} \\times \\frac{d}{c} = 1$",
        "detail": "El recíproco de $\\frac{c}{d}$ es $\\frac{d}{c}$ porque $\\frac{c}{d} \\times \\frac{d}{c} = \\frac{cd}{dc} = 1$. Dividir entre $\\frac{c}{d}$ es como multiplicar por $\\frac{d}{c}$: $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$. **Voltear la segunda fracción es multiplicar por su recíproco.**"
      },
      {
        "badge": "4️⃣ Multiplicación de fracciones: numerador por numerador y denominador por denominador",
        "title": "Después de voltear, multiplica recto: $\\frac{a}{b} \\times \\frac{d}{c} = \\frac{a \\cdot d}{b \\cdot c}$",
        "detail": "Multiplica los numeradores: $a \\times d$. Multiplica los denominadores: $b \\times c$. El resultado es $\\frac{a \\cdot d}{b \\cdot c}$. Por ejemplo, $\\frac{2}{5} \\times \\frac{3}{1} = \\frac{2 \\times 3}{5 \\times 1} = \\frac{6}{5}$. **No se suman los denominadores.**"
      },
      {
        "badge": "5️⃣ Simplifica si es posible",
        "title": "Simplifica el resultado dividiendo numerador y denominador por su máximo común divisor.",
        "detail": "Después de multiplicar, revisa si puedes simplificar. Por ejemplo, $\\frac{6}{8}$ se simplifica a $\\frac{3}{4}$ dividiendo entre $2$. En $\\frac{6}{5}$ no se puede simplificar porque $6$ y $5$ no tienen divisores comunes mayores que $1$. **Siempre simplifica al final.**"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "División simple de fracciones",
        "problemLatex": "Calcula $\\frac{2}{5} \\div \\frac{1}{3}$.",
        "stepsLatex": [
          "Conserva la primera fracción: $\\frac{2}{5}$.",
          "Cambia el signo de división por multiplicación: $\\frac{2}{5} \\times$.",
          "Voltea la segunda fracción: $\\frac{1}{3}$ se convierte en $\\frac{3}{1}$.",
          "Multiplica numeradores: $2 \\times 3 = 6$.",
          "Multiplica denominadores: $5 \\times 1 = 5$.",
          "El resultado es $\\frac{6}{5}$. No se simplifica porque $6$ y $5$ no tienen divisores comunes."
        ],
        "finalAnswerLatex": "$\\frac{6}{5}$"
      },
      {
        "level": "EXAMEN",
        "title": "División de fracciones con simplificación",
        "problemLatex": "Calcula $\\frac{3}{4} \\div \\frac{2}{5}$ y simplifica el resultado.",
        "stepsLatex": [
          "Conserva la primera fracción: $\\frac{3}{4}$.",
          "Cambia el signo de división por multiplicación: $\\frac{3}{4} \\times$.",
          "Voltea la segunda fracción: $\\frac{2}{5}$ se convierte en $\\frac{5}{2}$.",
          "Multiplica numeradores: $3 \\times 5 = 15$.",
          "Multiplica denominadores: $4 \\times 2 = 8$.",
          "El resultado es $\\frac{15}{8}$. Como $15$ y $8$ no tienen divisores comunes, no se simplifica."
        ],
        "finalAnswerLatex": "$\\frac{15}{8}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Voltear la primera fracción en vez de la segunda",
      "wrongLatex": "$\\frac{2}{5} \\div \\frac{1}{3} = \\frac{5}{2} \\times \\frac{1}{3} = \\frac{5}{6}$ (incorrecto)",
      "rightTitle": "Forma correcta: Voltear solo la segunda fracción",
      "rightLatex": "$\\frac{2}{5} \\div \\frac{1}{3} = \\frac{2}{5} \\times \\frac{3}{1} = \\frac{6}{5}$ (correcto)",
      "whyItHappens": "Es común confundirse y voltear la primera fracción porque parece más fácil, pero la regla dice que solo se voltea la segunda. Para blindarte, recuerda: **'Conserva la primera, cambia el signo, voltea la segunda'**. Practica con ejemplos y verifica multiplicando el resultado por la segunda fracción original: debe dar la primera."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el resultado correcto de $\\frac{3}{4} \\div \\frac{2}{5}$?",
      "options": [
        "$\\frac{15}{8}$",
        "$\\frac{6}{20}$",
        "$\\frac{8}{15}$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! Conservaste $\\frac{3}{4}$, cambiaste a multiplicación y volteaste $\\frac{2}{5}$ a $\\frac{5}{2}$. Luego $3 \\times 5 = 15$ y $4 \\times 2 = 8$, dando $\\frac{15}{8}$.",
      "retryFeedback": "Casi. Recuerda: conserva la primera ($\\frac{3}{4}$), cambia $\\div$ por $\\times$, y voltea la segunda ($\\frac{2}{5}$ se vuelve $\\frac{5}{2}$). Multiplica: $3 \\times 5 = 15$ arriba y $4 \\times 2 = 8$ abajo. El resultado es $\\frac{15}{8}$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el resultado de $\\frac{5}{6} \\div \\frac{2}{3}$?",
        "options": [
          "$\\frac{10}{18}$",
          "$\\frac{5}{4}$",
          "$\\frac{4}{5}$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $\\frac{5}{6} \\times \\frac{3}{2} = \\frac{15}{12}$, que simplificado es $\\frac{5}{4}$.",
        "retryFeedback": "Revisa: conserva $\\frac{5}{6}$, cambia a multiplicación y voltea $\\frac{2}{3}$ a $\\frac{3}{2}$. Multiplica: $5 \\times 3 = 15$ y $6 \\times 2 = 12$. Luego simplifica $\\frac{15}{12}$ dividiendo entre $3$: $\\frac{5}{4}$."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas la regla 'Conserva, Cambia, Voltea'.",
      "¡Genial! Dividir fracciones es pan comido para ti.",
      "¡Perfecto! Sigue así y serás un experto en fracciones."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundirse. Recuerda: solo se voltea la segunda fracción.",
      "Casi lo tienes. Vuelve a revisar el paso de voltear: la primera se queda igual."
    ]
  }
};
