import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas "Cero Saltos" generadas con DeepSeek y auditadas para camp-mat-regla-tres.
 * Archivo modular autogenerado por scripts/generate-rich-math-lessons.mjs
 */
export const CAMP_MAT_REGLA_TRES_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-mat-r3-razones": {
    "topicId": "tema-mat-r3-razones",
    "realWorldHook": "Cuando compras salteñas en la feria, si 3 salteñas cuestan Bs. 15, ¿cuánto costarán 5 salteñas? Las razones y proporciones te permiten calcularlo sin adivinar. También se usan al ajustar recetas de limonada para una fiesta o al comparar distancias en un viaje en flota.",
    "comic": {
      "mateoAsk": "Profe, si tengo $\\frac{3}{5} = \\frac{12}{x}$, ¿por qué no puedo simplemente sumar 9 arriba y abajo para que el 3 se convierta en 12? O sea, $3+9=12$ y $5+9=14$, entonces $x=14$. ¿No es más fácil?",
      "profeExplain": "Mateo, las proporciones son como una receta de limonada: si duplicas los limones pero no el agua, el sabor cambia. Para mantener el mismo sabor, debes multiplicar ambos ingredientes por el mismo número, no sumar. Es como una balanza: si multiplicas un lado por 4, el otro también debe multiplicarse por 4 para que siga equilibrada.",
      "mateoAha": "¡Ah! Entonces si arriba multiplico por 4, abajo también debo multiplicar por 4. ¡No sumar!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ ¿Qué es una razón?",
        "title": "Razón: comparar dos cantidades por división",
        "detail": "Una razón es el cociente entre dos cantidades. Si en una cancha hay 4 jugadores y 6 pelotas, la razón jugadores/pelotas es $\\frac{4}{6}$, que se puede simplificar a $\\frac{2}{3}$. **Siempre se escribe como fracción** y nos dice cuántas veces una cantidad contiene a la otra."
      },
      {
        "badge": "2️⃣ Proporción: igualdad de razones",
        "title": "Proporción: dos razones iguales",
        "detail": "Una proporción es una igualdad entre dos razones: $\\frac{a}{b} = \\frac{c}{d}$. Por ejemplo, $\\frac{2}{3} = \\frac{4}{6}$ porque ambas razones valen lo mismo ($0.666...$). **El signo igual indica que las dos fracciones representan la misma relación**."
      },
      {
        "badge": "3️⃣ Producto cruzado: la regla de oro",
        "title": "Producto cruzado: $\\frac{a}{b} = \\frac{c}{d} \\iff a \\cdot d = b \\cdot c$",
        "detail": "Si multiplicas el numerador de una fracción por el denominador de la otra, obtienes el mismo resultado que al revés. Esto se llama **producto cruzado** y es la herramienta clave para resolver proporciones. Por ejemplo, en $\\frac{2}{3} = \\frac{4}{6}$, $2 \\cdot 6 = 12$ y $3 \\cdot 4 = 12$. ¡Ambos lados son iguales!"
      },
      {
        "badge": "4️⃣ Resolver una proporción",
        "title": "Despejar la incógnita usando producto cruzado",
        "detail": "Para encontrar un valor desconocido en una proporción, aplicamos producto cruzado y luego despejamos. Si $\\frac{3}{5} = \\frac{12}{x}$, entonces $3 \\cdot x = 5 \\cdot 12$. Calculamos $5 \\cdot 12 = 60$, así que $3x = 60$. Dividimos ambos lados entre 3: $x = \\frac{60}{3} = 20$. **Siempre verifica multiplicando en cruz el resultado**."
      },
      {
        "badge": "5️⃣ ¿Por qué no sumar?",
        "title": "Las proporciones son multiplicativas, no aditivas",
        "detail": "Si sumas el mismo número arriba y abajo, cambias la razón. Por ejemplo, $\\frac{3}{5} = 0.6$, pero $\\frac{3+9}{5+9} = \\frac{12}{14} \\approx 0.857$, que no es igual. **Para mantener la igualdad, debes multiplicar (o dividir) ambos términos por el mismo número**. Así, $\\frac{3}{5} = \\frac{3 \\cdot 4}{5 \\cdot 4} = \\frac{12}{20}$, y $x=20$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Encontrar el valor de x en una proporción simple",
        "problemLatex": "Resuelve la proporción: $\\frac{2}{7} = \\frac{8}{x}$.",
        "stepsLatex": [
          "Aplicamos producto cruzado: $2 \\cdot x = 7 \\cdot 8$.",
          "Calculamos $7 \\cdot 8 = 56$, entonces $2x = 56$.",
          "Dividimos ambos lados entre 2: $x = \\frac{56}{2} = 28$.",
          "Verificamos: $\\frac{2}{7} = \\frac{8}{28}$ porque $2 \\cdot 28 = 56$ y $7 \\cdot 8 = 56$. ¡Correcto!"
        ],
        "finalAnswerLatex": "$x = 28$"
      },
      {
        "level": "EXAMEN",
        "title": "Problema de la vida real con trampa",
        "problemLatex": "En una feria, 4 empanadas cuestan Bs. 20. ¿Cuánto costarán 7 empanadas? Si un estudiante sumó Bs. 3 al precio y 3 empanadas más, ¿obtendría el precio correcto? Explica.",
        "stepsLatex": [
          "Planteamos la proporción: $\\frac{4 \\text{ empanadas}}{20 \\text{ Bs.}} = \\frac{7 \\text{ empanadas}}{x \\text{ Bs.}}$.",
          "Producto cruzado: $4 \\cdot x = 20 \\cdot 7$.",
          "Calculamos $20 \\cdot 7 = 140$, entonces $4x = 140$.",
          "Dividimos entre 4: $x = \\frac{140}{4} = 35$ Bs.",
          "El estudiante que sumó Bs. 3 al precio (20+3=23) y 3 empanadas más (4+3=7) obtendría $\\frac{7}{23} \\approx 0.304$, mientras que la razón original es $\\frac{4}{20} = 0.2$. No son iguales, así que el precio correcto es Bs. 35, no Bs. 23."
        ],
        "finalAnswerLatex": "$x = 35$ Bs. La suma no funciona porque las proporciones son multiplicativas."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Sumar el mismo número arriba y abajo",
      "wrongLatex": "$\\frac{3}{5} = \\frac{12}{x} \\Rightarrow$ sumar 9: $\\frac{3+9}{5+9} = \\frac{12}{14} \\Rightarrow x=14$. Pero $\\frac{3}{5}=0.6$ y $\\frac{12}{14}\\approx0.857$, ¡no son iguales!",
      "rightTitle": "Forma correcta: Multiplicar por el mismo factor",
      "rightLatex": "$\\frac{3}{5} = \\frac{12}{x} \\Rightarrow$ producto cruzado: $3x = 5 \\cdot 12 = 60 \\Rightarrow x = \\frac{60}{3} = 20$. Verificación: $\\frac{3}{5} = \\frac{12}{20} = 0.6$.",
      "whyItHappens": "Es tentador sumar porque parece más fácil, pero las proporciones comparan mediante multiplicación. Para blindarte, siempre verifica con el producto cruzado: si $a \\cdot d = b \\cdot c$, entonces la proporción es correcta."
    },
    "miniCheck": {
      "prompt": "⚡ Si $\\frac{5}{8} = \\frac{15}{x}$, ¿cuál es el valor de $x$?",
      "options": [
        "$x = 18$",
        "$x = 24$",
        "$x = 20$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Aplicaste producto cruzado: $5x = 8 \\cdot 15 = 120$, entonces $x = 120/5 = 24$.",
      "retryFeedback": "Casi. Recuerda multiplicar en cruz: $5 \\cdot x = 8 \\cdot 15$. Luego despeja $x$ dividiendo entre 5."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál de las siguientes es una proporción correcta?",
        "options": [
          "$\\frac{2}{3} = \\frac{4}{9}$",
          "$\\frac{2}{3} = \\frac{6}{9}$",
          "$\\frac{2}{3} = \\frac{5}{6}$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $\\frac{2}{3} = \\frac{6}{9}$ porque $2 \\cdot 9 = 18$ y $3 \\cdot 6 = 18$.",
        "retryFeedback": "Revisa el producto cruzado: multiplica el numerador de una fracción por el denominador de la otra. Deben dar lo mismo."
      }
    ],
    "funSuccessMessages": [
      "¡Razón y proporción dominadas!",
      "¡Producto cruzado perfecto!",
      "¡Eres un maestro de las proporciones!"
    ],
    "funErrorMessages": [
      "No te preocupes, las proporciones son multiplicativas, no aditivas. ¡Sigue practicando!",
      "Recuerda: para mantener la igualdad, multiplica ambos lados por el mismo número, no sumes."
    ]
  },
  "tema-mat-r3-directa": {
    "topicId": "tema-mat-r3-directa",
    "realWorldHook": "Cuando compras cuadernos en la feria de tu ciudad, si llevas el doble de cuadernos pagas el doble de bolivianos. Lo mismo pasa al calcular cuánta gasolina necesitas para un viaje en flota: más kilómetros recorridos, más litros de gasolina. La regla de tres simple directa te permite resolver estas situaciones cotidianas en segundos.",
    "comic": {
      "mateoAsk": "Profe, si 4 cuadernos cuestan Bs. 48, ¿cómo hago para saber cuánto cuestan 7 cuadernos? ¿Multiplico 4 por 7 y luego...?",
      "profeExplain": "Imagina que cada cuaderno es un pasaje de flota. Si compras el triple de pasajes, pagas el triple de bolivianos. Esa es la regla de tres directa: las magnitudes suben o bajan juntas, como dos amigos que siempre caminan al mismo ritmo.",
      "mateoAha": "¡Ah! Entonces si compro más cuadernos, pago más, y puedo usar la multiplicación en cruz para encontrar el valor que falta."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Identifica las magnitudes",
        "title": "¿Qué magnitudes están relacionadas?",
        "detail": "Primero reconoce las dos magnitudes: por ejemplo, **cantidad de cuadernos** y **costo en bolivianos**. Verifica que sean **directamente proporcionales**: si compras más cuadernos, el costo aumenta en la misma proporción. Si una sube y la otra baja, no es directa."
      },
      {
        "badge": "2️⃣ Ordena los datos en una tabla",
        "title": "Coloca los valores en dos columnas",
        "detail": "Escribe una tabla con las magnitudes en columnas. En la primera fila pon la pareja de datos conocida: $4$ cuadernos $\\rightarrow$ Bs. $48$. En la segunda fila, el valor que quieres hallar: $7$ cuadernos $\\rightarrow$ $x$ bolivianos. **Asegúrate de que las unidades sean las mismas en cada columna** (por ejemplo, no mezcles kg con gramos)."
      },
      {
        "badge": "3️⃣ Multiplica en cruz",
        "title": "La regla de oro: multiplica en cruz",
        "detail": "Como las magnitudes son directas, los productos cruzados son iguales: $4 \\times x = 7 \\times 48$. Multiplica los números conocidos: $7 \\times 48 = 336$. Entonces la ecuación queda $4x = 336$."
      },
      {
        "badge": "4️⃣ Despeja la incógnita",
        "title": "Divide entre el término que acompaña a $x$",
        "detail": "Para dejar sola a $x$, divide ambos lados entre $4$: $x = \\frac{336}{4}$. Realiza la división: $336 \\div 4 = 84$. Así, $x = 84$ bolivianos."
      },
      {
        "badge": "5️⃣ Verifica la respuesta",
        "title": "Comprueba con la proporción",
        "detail": "Revisa si tiene sentido: si $4$ cuadernos cuestan Bs. $48$, cada cuaderno cuesta $48 \\div 4 = 12$ bolivianos. Entonces $7$ cuadernos costarán $7 \\times 12 = 84$ bolivianos. **¡Coincide!** La respuesta es correcta."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Costo de empanadas",
        "problemLatex": "Si 3 empanadas cuestan Bs. 6, ¿cuánto costarán 5 empanadas?",
        "stepsLatex": [
          "Identificamos las magnitudes: cantidad de empanadas y costo en bolivianos. Son directamente proporcionales porque a más empanadas, mayor costo.",
          "Ordenamos los datos en una tabla: $3$ empanadas $\\rightarrow$ Bs. $6$; $5$ empanadas $\\rightarrow$ $x$ bolivianos.",
          "Multiplicamos en cruz: $3 \\times x = 5 \\times 6$. Calculamos $5 \\times 6 = 30$, entonces $3x = 30$.",
          "Despejamos $x$: $x = \\frac{30}{3} = 10$."
        ],
        "finalAnswerLatex": "$x = 10$ bolivianos."
      },
      {
        "level": "EXAMEN",
        "title": "Viaje en flota y gasolina",
        "problemLatex": "Un automóvil recorre 120 km con 8 litros de gasolina. ¿Cuántos litros necesitará para recorrer 300 km?",
        "stepsLatex": [
          "Las magnitudes son distancia (km) y consumo de gasolina (litros). Son directamente proporcionales: a más distancia, más gasolina.",
          "Organizamos los datos: $120$ km $\\rightarrow$ $8$ litros; $300$ km $\\rightarrow$ $x$ litros.",
          "Multiplicamos en cruz: $120 \\times x = 300 \\times 8$. Calculamos $300 \\times 8 = 2400$, entonces $120x = 2400$.",
          "Despejamos $x$: $x = \\frac{2400}{120} = 20$.",
          "Verificamos: el consumo por km es $8 \\div 120 = \\frac{1}{15}$ litros/km. Para 300 km: $300 \\times \\frac{1}{15} = 20$ litros. ¡Correcto!"
        ],
        "finalAnswerLatex": "$x = 20$ litros."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: mezclar unidades",
      "wrongLatex": "Si 2 kg de arroz cuestan Bs. 10, ¿cuánto costarán 500 g? (Error: poner 500 g en la misma columna que kg y multiplicar en cruz sin convertir: $2 \\times x = 500 \\times 10$).",
      "rightTitle": "Forma correcta: convertir a la misma unidad",
      "rightLatex": "Convertimos 500 g a kg: $500\\text{ g} = 0.5\\text{ kg}$. Luego: $2$ kg $\\rightarrow$ Bs. $10$; $0.5$ kg $\\rightarrow$ $x$. Multiplicamos en cruz: $2x = 0.5 \\times 10 = 5$, entonces $x = \\frac{5}{2} = 2.5$ bolivianos.",
      "whyItHappens": "Es común olvidar que las magnitudes deben estar en las mismas unidades para que la proporción funcione. Para blindarte, antes de multiplicar en cruz, revisa que ambas columnas tengan unidades coherentes; si no, convierte primero."
    },
    "miniCheck": {
      "prompt": "⚡ Si 5 cuadernos cuestan Bs. 60, ¿cuánto costarán 8 cuadernos?",
      "options": [
        "$x = 96$ bolivianos",
        "$x = 100$ bolivianos",
        "$x = 120$ bolivianos"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Multiplicaste en cruz: $5x = 8 \\times 60 = 480$, entonces $x = 480 \\div 5 = 96$.",
      "retryFeedback": "Casi. Recuerda multiplicar en cruz: $5 \\times x = 8 \\times 60$. Luego divide entre 5."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Un tren recorre 180 km en 2 horas. ¿Cuántos km recorrerá en 5 horas?",
        "options": [
          "$x = 360$ km",
          "$x = 450$ km",
          "$x = 540$ km"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $2x = 5 \\times 180 = 900$, entonces $x = 900 \\div 2 = 450$ km.",
        "retryFeedback": "Revisa la multiplicación en cruz: $2 \\times x = 5 \\times 180$. Despeja $x$ dividiendo entre 2."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! La regla de tres directa ya es tu aliada.",
      "¡Perfecto! Sigue así, dominas la proporcionalidad directa.",
      "¡Excelente! Ahora puedes resolver problemas de compras y viajes sin problema."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa si las magnitudes son directas y si las unidades coinciden.",
      "Casi lo tienes. Recuerda multiplicar en cruz y dividir entre el número que acompaña a $x$."
    ]
  },
  "tema-mat-r3-inversa": {
    "topicId": "tema-mat-r3-inversa",
    "realWorldHook": "Cuando en Bolivia contratas obreros para construir un muro, o cuando viajas en flota y quieres saber a qué hora llegarás según la velocidad, te enfrentas a una regla de tres inversa. También al calcular cuántas salteñas puede hornear un equipo si se duplica el número de cocineros.",
    "comic": {
      "mateoAsk": "Profe, si 4 obreros tardan 6 días en hacer un muro, ¿8 obreros tardarán 12 días? ¡Porque son el doble!",
      "profeExplain": "Mateo, piensa en una pizza: si 2 amigos la comen en 10 minutos, ¿4 amigos tardarán 20 minutos? ¡No! Más amigos comen más rápido, así que tardan menos. En la regla de tres inversa, al aumentar una magnitud, la otra disminuye. Por eso multiplicamos en línea recta, no en cruz.",
      "mateoAha": "¡Ah! Entonces si duplico los obreros, el tiempo se reduce a la mitad. ¡Tiene sentido!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Identifica si es inversa",
        "title": "¿Las magnitudes son inversamente proporcionales?",
        "detail": "Si al **aumentar** una magnitud, la otra **disminuye** (y viceversa), es una regla de tres inversa. Ejemplo: más obreros → menos días; más velocidad → menos tiempo. Si ambas aumentan, es directa."
      },
      {
        "badge": "2️⃣ Ordena los datos",
        "title": "Coloca los valores en dos columnas: $A$ y $B$",
        "detail": "Escribe en la primera columna la magnitud que cambia (ej. obreros) y en la segunda la otra (ej. días). Luego, en la misma fila, los valores correspondientes: $A_1$ con $B_1$, y $A_2$ con $x$ (la incógnita)."
      },
      {
        "badge": "3️⃣ Multiplica en línea recta",
        "title": "La regla de oro: $A_1 \\cdot B_1 = A_2 \\cdot x$",
        "detail": "En una regla inversa, **no** se multiplica en cruz. Se multiplican los valores de la **misma fila** (en línea recta): $A_1$ por $B_1$, y $A_2$ por $x$. Luego se igualan: $A_1 \\cdot B_1 = A_2 \\cdot x$."
      },
      {
        "badge": "4️⃣ Despeja la incógnita",
        "title": "Despeja $x$ dividiendo",
        "detail": "Para encontrar $x$, divide ambos lados entre $A_2$: $x = \\frac{A_1 \\cdot B_1}{A_2}$. Asegúrate de que las unidades sean coherentes."
      },
      {
        "badge": "5️⃣ Verifica la lógica",
        "title": "Comprueba que el resultado tenga sentido",
        "detail": "Si $A_2 > A_1$ (más obreros), entonces $x$ debe ser **menor** que $B_1$ (menos días). Si obtienes un valor mayor, revisa si aplicaste mal la fórmula."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Obreros y días",
        "problemLatex": "Si 4 obreros construyen un muro en 6 días, ¿cuántos días tardarán 8 obreros?",
        "stepsLatex": [
          "Identificamos: $A_1=4$ obreros, $B_1=6$ días; $A_2=8$ obreros, $x$ días.",
          "Como más obreros implican menos días, es inversa. Aplicamos $A_1 \\cdot B_1 = A_2 \\cdot x$: $4 \\cdot 6 = 8 \\cdot x$.",
          "Resolvemos: $24 = 8x \\Rightarrow x = \\frac{24}{8} = 3$ días."
        ],
        "finalAnswerLatex": "$x = 3$ días"
      },
      {
        "level": "EXAMEN",
        "title": "Velocidad y tiempo",
        "problemLatex": "Un bus que viaja a $60\\, \\text{km/h}$ tarda 4 horas en cubrir una ruta. ¿Cuánto tardará si viaja a $80\\, \\text{km/h}$?",
        "stepsLatex": [
          "Datos: $A_1=60\\, \\text{km/h}$, $B_1=4\\, \\text{h}$; $A_2=80\\, \\text{km/h}$, $x$ horas.",
          "A mayor velocidad, menor tiempo: relación inversa. Planteamos $60 \\cdot 4 = 80 \\cdot x$.",
          "Resolvemos: $240 = 80x \\Rightarrow x = \\frac{240}{80} = 3$ horas.",
          "Verificamos: $80\\, \\text{km/h}$ es mayor que $60$, y $3\\, \\text{h}$ es menor que $4\\, \\text{h}$. ¡Correcto!"
        ],
        "finalAnswerLatex": "$x = 3$ horas"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Multiplicar en cruz",
      "wrongLatex": "Para 4 obreros → 6 días y 8 obreros → $x$, hacer $4 \\cdot x = 8 \\cdot 6 \\Rightarrow 4x=48 \\Rightarrow x=12$ días.",
      "rightTitle": "Forma correcta: Multiplicar en línea recta",
      "rightLatex": "$4 \\cdot 6 = 8 \\cdot x \\Rightarrow 24=8x \\Rightarrow x=3$ días.",
      "whyItHappens": "Por costumbre de la regla directa, multiplicamos en cruz. Para evitarlo, pregúntate siempre: ¿si aumento una magnitud, la otra baja? Si sí, multiplica en línea recta."
    },
    "miniCheck": {
      "prompt": "⚡ Si 3 máquinas producen 1200 empanadas en 2 horas, ¿cuántas horas tardarán 6 máquinas en producir la misma cantidad?",
      "options": [
        "1 hora",
        "2 horas",
        "4 horas"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Más máquinas implican menos tiempo: $3 \\cdot 2 = 6 \\cdot x \\Rightarrow 6=6x \\Rightarrow x=1$ hora.",
      "retryFeedback": "Pista: Al duplicar las máquinas, el tiempo se reduce a la mitad. Aplica $A_1 \\cdot B_1 = A_2 \\cdot x$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Un grupo de 5 amigos pinta una pared en 8 horas. ¿Cuánto tardarán 10 amigos?",
        "options": [
          "4 horas",
          "8 horas",
          "16 horas"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $5 \\cdot 8 = 10 \\cdot x \\Rightarrow 40=10x \\Rightarrow x=4$ horas.",
        "retryFeedback": "Recuerda: más amigos, menos tiempo. Usa la fórmula inversa."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Has dominado la regla de tres inversa.",
      "¡Excelente! Ahora puedes resolver problemas de obreros y velocidad sin dudar.",
      "¡Perfecto! Sigue así, la lógica inversa ya es tu aliada."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundirse. Revisa si las magnitudes son inversas.",
      "Tranquilo, vuelve a leer el paso 3 y verifica si multiplicaste en línea recta."
    ]
  },
  "tema-mat-r3-compuesta": {
    "topicId": "tema-mat-r3-compuesta",
    "realWorldHook": "En una fábrica de salteñas en La Paz, el dueño necesita saber cuántas salteñas producirán 8 cocineros en 6 horas si 4 cocineros en 5 horas hacen 200 salteñas. También al planificar un viaje en flota, si 3 buses transportan 180 pasajeros en 2 viajes, ¿cuántos pasajeros llevarán 5 buses en 4 viajes? La regla de tres compuesta resuelve estas situaciones con varias magnitudes.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué no puedo simplemente multiplicar o dividir las cantidades? Si tengo más máquinas y más horas, ¿no debería multiplicar todo y ya?",
      "profeExplain": "Imagina que cada máquina es un trabajador y cada hora es un turno. Primero averiguamos cuánto produce un solo trabajador en un solo turno (la unidad). Así, para cualquier cantidad de trabajadores y turnos, solo multiplicas. Es como saber cuántas salteñas hace un cocinero en una hora: luego escalas.",
      "mateoAha": "¡Ah! Entonces primero reduzco a lo más pequeño y después construyo lo grande. ¡Así no me enredo!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Identifica las magnitudes",
        "title": "Magnitudes: máquinas, horas y piezas",
        "detail": "En un problema de regla de tres compuesta intervienen **tres o más magnitudes**. Por ejemplo: número de máquinas, horas de trabajo y piezas producidas. La incógnita es una de ellas. **Escribe todas las magnitudes** y sus valores iniciales y finales."
      },
      {
        "badge": "2️⃣ Calcula el rendimiento unitario",
        "title": "Rendimiento por unidad: $\\text{piezas por máquina por hora}$",
        "detail": "Para reducir a la unidad, divide la cantidad producida entre el producto de las otras magnitudes. Si $M$ máquinas en $H$ horas producen $P$ piezas, entonces **1 máquina en 1 hora produce** $\\frac{P}{M \\cdot H}$ piezas. Este valor es constante si el ritmo de trabajo no cambia."
      },
      {
        "badge": "3️⃣ Multiplica por el nuevo escenario",
        "title": "Nuevo total: $\\text{rendimiento unitario} \\times \\text{nuevas magnitudes}$",
        "detail": "Con el rendimiento unitario, para $M'$ máquinas y $H'$ horas, la producción será $\\left(\\frac{P}{M \\cdot H}\\right) \\times M' \\times H'$. **Multiplica el rendimiento por cada magnitud** que interviene en el nuevo escenario."
      },
      {
        "badge": "4️⃣ Verifica si la relación es directa o inversa",
        "title": "Relación directa o inversa con la incógnita",
        "detail": "Si al aumentar una magnitud, la incógnita también aumenta, es **directa** (se multiplica). Si al aumentar una, la incógnita disminuye, es **inversa** (se divide). En el método de reducción a la unidad esto ya está implícito, pero **verificar** ayuda a detectar errores."
      },
      {
        "badge": "5️⃣ Comprueba con un ejemplo numérico",
        "title": "Verificación: $4$ máquinas, $5$ horas, $200$ piezas",
        "detail": "Rendimiento unitario: $\\frac{200}{4 \\times 5} = \\frac{200}{20} = 10$ piezas por máquina por hora. Para $6$ máquinas en $4$ horas: $10 \\times 6 \\times 4 = 240$ piezas. **Comprueba** que al duplicar máquinas y reducir horas, el resultado tenga sentido."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Producción de empanadas",
        "problemLatex": "Si $3$ cocineros en $4$ horas hacen $120$ empanadas, ¿cuántas empanadas harán $5$ cocineros en $6$ horas?",
        "stepsLatex": [
          "Identificamos magnitudes: cocineros ($C$), horas ($H$), empanadas ($E$). Inicial: $C=3$, $H=4$, $E=120$. Final: $C'=5$, $H'=6$, $E'=?$",
          "Calculamos rendimiento unitario: $\\frac{E}{C \\cdot H} = \\frac{120}{3 \\times 4} = \\frac{120}{12} = 10$ empanadas por cocinero por hora.",
          "Multiplicamos por el nuevo escenario: $E' = 10 \\times C' \\times H' = 10 \\times 5 \\times 6 = 300$ empanadas."
        ],
        "finalAnswerLatex": "$300$ empanadas"
      },
      {
        "level": "EXAMEN",
        "title": "Viaje en flota con pasajeros",
        "problemLatex": "Si $3$ buses transportan $180$ pasajeros en $2$ viajes, ¿cuántos pasajeros transportarán $5$ buses en $4$ viajes? (Supón que cada bus lleva la misma cantidad de pasajeros por viaje).",
        "stepsLatex": [
          "Magnitudes: buses ($B$), viajes ($V$), pasajeros ($P$). Inicial: $B=3$, $V=2$, $P=180$. Final: $B'=5$, $V'=4$, $P'=?$",
          "Rendimiento unitario: $\\frac{P}{B \\cdot V} = \\frac{180}{3 \\times 2} = \\frac{180}{6} = 30$ pasajeros por bus por viaje.",
          "Nuevo total: $P' = 30 \\times B' \\times V' = 30 \\times 5 \\times 4 = 600$ pasajeros.",
          "Verificamos: $5$ buses en $4$ viajes son $20$ viajes-bus; a $30$ pasajeros cada uno, $20 \\times 30 = 600$. Coherente."
        ],
        "finalAnswerLatex": "$600$ pasajeros"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Multiplicar todas las cantidades sin reducir a la unidad",
      "wrongLatex": "Si $3$ cocineros en $4$ horas hacen $120$ empanadas, para $5$ cocineros en $6$ horas: $120 \\times \\frac{5}{3} \\times \\frac{6}{4} = 120 \\times \\frac{5}{3} \\times \\frac{3}{2} = 120 \\times \\frac{5}{2} = 300$. ¡Casualmente da bien! Pero si las relaciones no son directas, falla. Ejemplo: si $2$ máquinas en $3$ horas hacen $60$ piezas, ¿cuántas harán $4$ máquinas en $2$ horas? Multiplicar $60 \\times \\frac{4}{2} \\times \\frac{2}{3} = 60 \\times 2 \\times \\frac{2}{3} = 80$, pero el correcto es $60 \\times \\frac{4}{2} \\times \\frac{3}{2} = 180$? No, espera: el correcto es $60 \\times \\frac{4}{2} \\times \\frac{2}{3} = 80$? Revisemos: rendimiento unitario $\\frac{60}{2 \\times 3}=10$ piezas por máquina por hora. Para $4$ máquinas en $2$ horas: $10 \\times 4 \\times 2 = 80$. Entonces el error no está aquí. El error típico es cuando una magnitud es inversa: si $2$ máquinas en $3$ horas hacen $60$ piezas, ¿cuántas horas necesitan $4$ máquinas para hacer $120$ piezas? La relación máquinas-horas es inversa. Reducir a la unidad evita confusiones.",
      "rightTitle": "Forma correcta: Reducir a la unidad y luego multiplicar",
      "rightLatex": "Rendimiento unitario: $\\frac{60}{2 \\times 3} = 10$ piezas por máquina por hora. Para $4$ máquinas y $120$ piezas, el tiempo es $\\frac{120}{10 \\times 4} = 3$ horas. (No se multiplica directamente $3 \\times \\frac{2}{4} = 1.5$ horas, que sería incorrecto).",
      "whyItHappens": "El error ocurre porque se olvida que algunas magnitudes son inversamente proporcionales. Al reducir a la unidad, se trabaja con una tasa constante que relaciona todas las magnitudes, evitando confusiones. **Blindaje**: siempre calcula el rendimiento por unidad y verifica si al aumentar una magnitud la incógnita debe aumentar o disminuir."
    },
    "miniCheck": {
      "prompt": "⚡ Si $4$ máquinas en $5$ horas producen $200$ piezas, ¿cuál es el rendimiento de $1$ máquina en $1$ hora?",
      "options": [
        "$10$ piezas",
        "$20$ piezas",
        "$40$ piezas"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! $\\frac{200}{4 \\times 5} = \\frac{200}{20} = 10$ piezas por máquina por hora.",
      "retryFeedback": "Casi. Recuerda dividir el total de piezas entre el producto de máquinas y horas: $200 \\div (4 \\times 5)$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si $2$ cocineros en $3$ horas hacen $60$ salteñas, ¿cuántas salteñas harán $4$ cocineros en $2$ horas?",
        "options": [
          "$80$ salteñas",
          "$120$ salteñas",
          "$160$ salteñas"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Exacto! Rendimiento unitario: $\\frac{60}{2 \\times 3}=10$ salteñas por cocinero por hora. Luego $10 \\times 4 \\times 2 = 80$.",
        "retryFeedback": "Revisa: primero calcula cuántas salteñas hace un cocinero en una hora, luego multiplica por $4$ cocineros y $2$ horas."
      }
    ],
    "funSuccessMessages": [
      "¡Eres un maestro de la regla de tres compuesta!",
      "¡Perfecto! Reducir a la unidad es tu superpoder.",
      "¡Genial! Ahora puedes resolver problemas de fábrica y viajes sin enredarte."
    ],
    "funErrorMessages": [
      "Tranquilo, revisa el paso a paso: primero el rendimiento unitario, luego multiplica.",
      "Casi lo tienes. Verifica si alguna magnitud es inversa; reducir a la unidad te salva."
    ]
  },
  "tema-mat-r3-reparto-escalas": {
    "topicId": "tema-mat-r3-reparto-escalas",
    "realWorldHook": "Cuando en tu curso organizan una rifa y quieren repartir la ganancia según lo que cada uno vendió, o cuando mirás un mapa para calcular cuántos kilómetros hay de La Paz a Oruro, estás usando reparto proporcional y escalas. También pasa en la cocina: si una receta para 4 personas lleva 2 tazas de harina, para 10 personas necesitás 5 tazas.",
    "comic": {
      "mateoAsk": "Profe, si repartimos Bs. 200 entre dos amigos que pusieron 2 y 3 fichas, ¿por qué no le damos Bs. 100 a cada uno y ya?",
      "profeExplain": "Imaginate que compran una pizza de 10 porciones: tú pusiste 2 fichas y tu amigo 3 fichas. Cada ficha vale 2 porciones, así que tú recibes 4 y tu amigo 6. En el dinero es igual: cada 'ficha' vale $k = 200 \\div 5 = 40$ bolivianos, y luego multiplicas por las fichas de cada uno.",
      "mateoAha": "¡Ah! Primero hallo cuánto vale una ficha y después multiplico por las fichas de cada uno."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Suma las partes",
        "title": "Suma de partes: $S = a + b + \\dots$",
        "detail": "Antes de repartir, **suma todas las partes** para saber en cuántas 'fichas' se divide el total. Ejemplo: si las partes son 2 y 3, entonces $S = 2 + 3 = 5$. Este número será el denominador para hallar el valor de una parte."
      },
      {
        "badge": "2️⃣ Halla el valor de una parte",
        "title": "Valor de una parte: $k = \\frac{\\text{Total}}{S}$",
        "detail": "Divide el total entre la suma de partes. Ese resultado, $k$, es **cuánto vale una sola parte** (una ficha). Ejemplo: $k = \\frac{200}{5} = 40$ bolivianos. No olvides que $k$ es solo el valor unitario, no la respuesta final."
      },
      {
        "badge": "3️⃣ Multiplica por cada parte",
        "title": "Reparto: $a \\cdot k$ y $b \\cdot k$",
        "detail": "Para cada persona, multiplica su número de partes por $k$. Ejemplo: quien puso 2 fichas recibe $2 \\cdot 40 = 80$ Bs.; quien puso 3 fichas recibe $3 \\cdot 40 = 120$ Bs. **Verifica** que la suma sea el total: $80 + 120 = 200$."
      },
      {
        "badge": "4️⃣ Escala: de cm a km",
        "title": "Escala: $1\\text{ km} = 100\\,000\\text{ cm}$",
        "detail": "En un mapa, la escala indica cuántos cm reales representa 1 cm del dibujo. Para pasar de cm a km, **tacha 5 ceros** (o divide entre $100\\,000$). Ejemplo: $300\\,000\\text{ cm} = 3\\text{ km}$ porque $300\\,000 \\div 100\\,000 = 3$."
      },
      {
        "badge": "5️⃣ Usa la escala en mapas",
        "title": "Distancia real = distancia en mapa $\\times$ escala",
        "detail": "Si en el mapa hay $4\\text{ cm}$ y la escala es $1:50\\,000$, entonces la distancia real es $4 \\cdot 50\\,000 = 200\\,000\\text{ cm}$. Luego tachas 5 ceros: $200\\,000\\text{ cm} = 2\\text{ km}$. **Siempre** multiplica y luego convierte."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Reparto simple entre dos personas",
        "problemLatex": "Repartir Bs. 180 proporcionalmente a 2 y 4.",
        "stepsLatex": [
          "Suma de partes: $S = 2 + 4 = 6$.",
          "Valor de una parte: $k = \\frac{180}{6} = 30$ Bs.",
          "Reparto: $2 \\cdot 30 = 60$ Bs. y $4 \\cdot 30 = 120$ Bs.",
          "Verificación: $60 + 120 = 180$ Bs."
        ],
        "finalAnswerLatex": "Reciben Bs. 60 y Bs. 120."
      },
      {
        "level": "EXAMEN",
        "title": "Reparto con tres partes y escala en mapa",
        "problemLatex": "Tres amigos aportan Bs. 2, Bs. 3 y Bs. 5 para un negocio y ganan Bs. 500. Reparten proporcionalmente. Además, en un mapa a escala $1:200\\,000$, la distancia entre dos pueblos es de $7\\text{ cm}$. ¿Cuál es la distancia real en km?",
        "stepsLatex": [
          "Reparto: suma de partes $S = 2 + 3 + 5 = 10$.",
          "Valor de una parte: $k = \\frac{500}{10} = 50$ Bs.",
          "Reparto: $2 \\cdot 50 = 100$ Bs., $3 \\cdot 50 = 150$ Bs., $5 \\cdot 50 = 250$ Bs. Verificación: $100 + 150 + 250 = 500$ Bs.",
          "Escala: distancia real = $7 \\cdot 200\\,000 = 1\\,400\\,000\\text{ cm}$. Convertir a km: $1\\,400\\,000 \\div 100\\,000 = 14\\text{ km}$."
        ],
        "finalAnswerLatex": "Reparto: Bs. 100, Bs. 150 y Bs. 250. Distancia real: $14\\text{ km}$."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: entregar $k$ como respuesta final",
      "wrongLatex": "Repartir Bs. 200 entre 2 y 3: $k = 200 \\div 5 = 40$. Respuesta: Bs. 40 y Bs. 40 (¡incorrecto!).",
      "rightTitle": "Forma correcta: multiplicar por cada parte",
      "rightLatex": "Repartir Bs. 200 entre 2 y 3: $k = 200 \\div 5 = 40$. Luego $2 \\cdot 40 = 80$ y $3 \\cdot 40 = 120$. Respuesta: Bs. 80 y Bs. 120.",
      "whyItHappens": "Es fácil confundir el valor de una parte con el reparto final. Para blindarte, **siempre** pregúntate: '¿ya multipliqué por las partes de cada persona?'. Y verifica que la suma de los resultados sea igual al total."
    },
    "miniCheck": {
      "prompt": "⚡ Si repartes Bs. 120 proporcionalmente a 1 y 3, ¿cuánto recibe quien tiene 3 partes?",
      "options": [
        "Bs. 30",
        "Bs. 90",
        "Bs. 120"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! $S=1+3=4$, $k=120\\div4=30$, y $3\\cdot30=90$ Bs.",
      "retryFeedback": "Casi. Primero suma las partes ($1+3=4$), halla $k=120\\div4=30$, y luego multiplica por 3. Revisa."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ En un mapa a escala $1:100\\,000$, $5\\text{ cm}$ representan:",
        "options": [
          "$5\\text{ km}$",
          "$50\\text{ km}$",
          "$0.5\\text{ km}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $5\\cdot100\\,000=500\\,000\\text{ cm}$, y al tachar 5 ceros obtienes $5\\text{ km}$.",
        "retryFeedback": "Recuerda: multiplica $5\\cdot100\\,000=500\\,000$ cm y luego divide entre $100\\,000$ para obtener km."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas el reparto proporcional.",
      "¡Genial! La escala no tiene secretos para ti.",
      "¡Perfecto! Sigue así, cada paso cuenta."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la suma de partes y el valor de $k$.",
      "Casi lo tienes. Recuerda multiplicar $k$ por la parte que pide el problema."
    ]
  }
};
