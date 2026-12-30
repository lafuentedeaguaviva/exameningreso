import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas "Cero Saltos" generadas con DeepSeek y auditadas para camp-mat-geometria.
 * Archivo modular autogenerado por scripts/generate-rich-math-lessons.mjs
 */
export const CAMP_MAT_GEOMETRIA_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-mat-geo-angulos": {
    "topicId": "tema-mat-geo-angulos",
    "realWorldHook": "Cuando doblas una esquina de tu cuaderno para hacer una boleta, o cuando dos calles se cruzan en una esquina de tu barrio, los ángulos complementarios, suplementarios y opuestos aparecen sin que te des cuenta. En Bolivia, los albañiles usan la escuadra de 90° para levantar paredes rectas y los carpinteros calculan ángulos suplementarios para cortar madera que encaje perfecto.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces los ángulos suman 90 y otras veces 180? ¡Me confundo!",
      "profeExplain": "Mira, Mateo: imagina que tienes una pizza. Si la cortas en 4 partes iguales, cada ángulo en el centro es de 90° (como una esquina de tu cuaderno). Si la cortas por la mitad, tienes 180° (como una línea recta). Los complementarios son como dos pedazos que juntos forman una esquina; los suplementarios son como dos pedazos que juntos forman una línea recta.",
      "mateoAha": "¡Ah! ¡Entonces 90° es la esquina y 180° es la línea recta! ¡Ya no me confundo!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Ángulos complementarios",
        "title": "Dos ángulos son complementarios si suman $90^\\circ$",
        "detail": "Si tienes un ángulo $a$ y su complementario $b$, entonces **$a + b = 90^\\circ$**. Para encontrar el complementario de un ángulo, **restas su medida de 90**: $b = 90^\\circ - a$. Por ejemplo, si $a = 35^\\circ$, entonces $b = 90^\\circ - 35^\\circ = 55^\\circ$. **Siempre positivo** y menor que $90^\\circ$."
      },
      {
        "badge": "2️⃣ Ángulos suplementarios",
        "title": "Dos ángulos son suplementarios si suman $180^\\circ$",
        "detail": "Si tienes un ángulo $c$ y su suplementario $d$, entonces **$c + d = 180^\\circ$**. Para encontrar el suplementario, **restas su medida de 180**: $d = 180^\\circ - c$. Por ejemplo, si $c = 130^\\circ$, entonces $d = 180^\\circ - 130^\\circ = 50^\\circ$. **Siempre positivo** y menor que $180^\\circ$."
      },
      {
        "badge": "3️⃣ Ángulos opuestos por el vértice",
        "title": "Cuando dos rectas se cruzan, los ángulos opuestos son iguales",
        "detail": "Al cruzar dos rectas se forman 4 ángulos. Los que están **enfrentados** (opuestos por el vértice) **miden exactamente lo mismo**. Si un ángulo mide $x$, su opuesto también mide $x$. Además, los ángulos **adyacentes** (vecinos) son suplementarios: suman $180^\\circ$. Así, si conoces un ángulo, puedes deducir los otros tres."
      },
      {
        "badge": "4️⃣ Cómo identificar el tipo de ángulo",
        "title": "Pistas para no confundir complementario con suplementario",
        "detail": "**Complementario** viene de 'completar' una **esquina de $90^\\circ$** (como una L). **Suplementario** viene de 'suplemento' que es **media vuelta de $180^\\circ$** (como una línea recta). Si el problema menciona 'esquina', 'perpendicular' o '90°', es complementario. Si menciona 'recta', 'lineal' o '180°', es suplementario."
      },
      {
        "badge": "5️⃣ Resolución de ecuaciones con ángulos",
        "title": "Usa las sumas para plantear ecuaciones y resolver",
        "detail": "Si te dicen que dos ángulos son complementarios y uno es el doble del otro, planteas: $x + 2x = 90^\\circ$. Resuelves: $3x = 90^\\circ \\Rightarrow x = 30^\\circ$. El otro es $2x = 60^\\circ$. **Verifica**: $30^\\circ + 60^\\circ = 90^\\circ$. Para suplementarios, la suma es $180^\\circ$: $x + 2x = 180^\\circ \\Rightarrow 3x = 180^\\circ \\Rightarrow x = 60^\\circ$, y el otro $120^\\circ$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Encontrar el complementario y suplementario",
        "problemLatex": "Si un ángulo mide $40^\\circ$, ¿cuánto mide su complementario y su suplementario?",
        "stepsLatex": [
          "Para el complementario: $90^\\circ - 40^\\circ = 50^\\circ$. Verificamos: $40^\\circ + 50^\\circ = 90^\\circ$.",
          "Para el suplementario: $180^\\circ - 40^\\circ = 140^\\circ$. Verificamos: $40^\\circ + 140^\\circ = 180^\\circ$.",
          "Respuesta: complementario $= 50^\\circ$, suplementario $= 140^\\circ$."
        ],
        "finalAnswerLatex": "$50^\\circ$ y $140^\\circ$"
      },
      {
        "level": "EXAMEN",
        "title": "Ángulos opuestos y adyacentes en rectas cruzadas",
        "problemLatex": "Dos rectas se cruzan formando un ángulo de $65^\\circ$. ¿Cuánto miden los otros tres ángulos?",
        "stepsLatex": [
          "El ángulo opuesto por el vértice mide lo mismo: $65^\\circ$.",
          "Los ángulos adyacentes son suplementarios: $180^\\circ - 65^\\circ = 115^\\circ$.",
          "El otro ángulo adyacente también mide $115^\\circ$ (opuesto al anterior).",
          "Verificación: $65^\\circ + 115^\\circ + 65^\\circ + 115^\\circ = 360^\\circ$ (suma total alrededor del punto)."
        ],
        "finalAnswerLatex": "Los ángulos miden $65^\\circ$, $115^\\circ$, $65^\\circ$ y $115^\\circ$."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Confundir complementario con suplementario",
      "wrongLatex": "Si un ángulo mide $30^\\circ$, su complementario es $180^\\circ - 30^\\circ = 150^\\circ$ (incorrecto).",
      "rightTitle": "Forma correcta",
      "rightLatex": "El complementario de $30^\\circ$ es $90^\\circ - 30^\\circ = 60^\\circ$. El suplementario es $180^\\circ - 30^\\circ = 150^\\circ$.",
      "whyItHappens": "Ocurre porque ambas palabras suenan parecido y ambos son 'complementos'. Para blindarte, recuerda: **complementario** = **esquina** = $90^\\circ$; **suplementario** = **recta** = $180^\\circ$. Dibuja una L y una línea recta mentalmente."
    },
    "miniCheck": {
      "prompt": "⚡ Si dos ángulos son suplementarios y uno mide $75^\\circ$, ¿cuánto mide el otro?",
      "options": [
        "$15^\\circ$",
        "$105^\\circ$",
        "$25^\\circ$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! $180^\\circ - 75^\\circ = 105^\\circ$. Los suplementarios suman $180^\\circ$.",
      "retryFeedback": "Casi. Recuerda: suplementarios suman $180^\\circ$. Resta $75^\\circ$ de $180^\\circ$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ En dos rectas que se cruzan, si un ángulo mide $120^\\circ$, ¿cuánto mide su ángulo opuesto por el vértice?",
        "options": [
          "$60^\\circ$",
          "$120^\\circ$",
          "$240^\\circ$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! Los ángulos opuestos por el vértice son iguales, así que también mide $120^\\circ$.",
        "retryFeedback": "Revisa: los opuestos por el vértice son iguales, no suplementarios. El opuesto mide lo mismo: $120^\\circ$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas los ángulos como un maestro albañil.",
      "¡Perfecto! Esos ángulos no tienen secretos para ti.",
      "¡Excelente! Ahora puedes calcular ángulos en cualquier esquina de Bolivia."
    ],
    "funErrorMessages": [
      "Tranquilo, los ángulos son como las empanadas: hay que practicar para que salgan perfectas.",
      "No te preocupes, repasa la diferencia entre $90^\\circ$ y $180^\\circ$ y vuelve a intentarlo."
    ]
  },
  "tema-mat-geometria-plana": {
    "topicId": "tema-mat-geometria-plana",
    "realWorldHook": "Cuando compras una salteña triangular en La Paz o calculas cuánta pintura necesitas para un techo a dos aguas en Cochabamba, estás usando áreas de triángulos. También cuando ves una señal de tránsito triangular o diseñas un banderín para una cancha en Santa Cruz, los ángulos y áreas triangulares están presentes.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué el área de un triángulo es base por altura entre 2? ¿No sería más fácil solo multiplicar base por altura como en el rectángulo?",
      "profeExplain": "Imagina que tienes un rectángulo de base 10 cm y altura 6 cm. Si lo cortas por una diagonal, obtienes dos triángulos idénticos. Por eso, el área de un triángulo es exactamente la mitad del rectángulo: base por altura dividido entre 2.",
      "mateoAha": "¡Ah! Entonces el triángulo es la mitad de un rectángulo, por eso dividimos entre 2."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ La suma de ángulos: $180^\\circ$",
        "title": "¿Por qué los ángulos internos suman $180^\\circ$?",
        "detail": "Toma cualquier triángulo y recorta sus tres esquinas. Si las juntas por los vértices, forman una línea recta, que mide $180^\\circ$. Por eso, **siempre** $\\alpha + \\beta + \\gamma = 180^\\circ$, sin importar el tamaño o forma del triángulo."
      },
      {
        "badge": "2️⃣ Área: base por altura entre 2",
        "title": "Fórmula del área: $A = \\frac{b \\cdot h}{2}$",
        "detail": "La **base** ($b$) es cualquier lado del triángulo, y la **altura** ($h$) es la distancia perpendicular desde el vértice opuesto a esa base. El área es la mitad del producto de base y altura porque un triángulo es la mitad de un rectángulo con esas mismas dimensiones."
      },
      {
        "badge": "3️⃣ Identificar base y altura",
        "title": "¿Cómo elegir base y altura correctas?",
        "detail": "Elige un lado como base. La altura correspondiente es la línea perpendicular que va desde el vértice opuesto hasta la base (o su prolongación). **La altura siempre es perpendicular a la base**. En un triángulo rectángulo, los catetos son base y altura."
      },
      {
        "badge": "4️⃣ Ejemplo numérico paso a paso",
        "title": "Calcular área con base $10\\text{ cm}$ y altura $6\\text{ cm}$",
        "detail": "Multiplicamos base por altura: $10 \\times 6 = 60$. Luego dividimos entre 2: $60 \\div 2 = 30$. El área es $30\\text{ cm}^2$. **No olvides dividir entre 2**."
      },
      {
        "badge": "5️⃣ Ángulos: encontrar el faltante",
        "title": "Si conoces dos ángulos, halla el tercero",
        "detail": "Usa $\\alpha + \\beta + \\gamma = 180^\\circ$. Si $\\alpha = 50^\\circ$ y $\\beta = 60^\\circ$, entonces $\\gamma = 180^\\circ - 50^\\circ - 60^\\circ = 70^\\circ$. **Siempre resta de 180**."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Área de un triángulo simple",
        "problemLatex": "Calcula el área de un triángulo con base $8\\text{ cm}$ y altura $5\\text{ cm}$.",
        "stepsLatex": [
          "Identificamos: $b = 8\\text{ cm}$, $h = 5\\text{ cm}$.",
          "Multiplicamos base por altura: $8 \\times 5 = 40$.",
          "Dividimos entre 2: $40 \\div 2 = 20$.",
          "El área es $20\\text{ cm}^2$."
        ],
        "finalAnswerLatex": "$A = 20\\text{ cm}^2$"
      },
      {
        "level": "EXAMEN",
        "title": "Triángulo con ángulo faltante y área",
        "problemLatex": "Un triángulo tiene base $12\\text{ cm}$, altura $7\\text{ cm}$, y dos ángulos miden $45^\\circ$ y $65^\\circ$. Calcula su área y el tercer ángulo.",
        "stepsLatex": [
          "Área: $b = 12$, $h = 7$. Multiplicamos: $12 \\times 7 = 84$.",
          "Dividimos entre 2: $84 \\div 2 = 42$. Área = $42\\text{ cm}^2$.",
          "Ángulos: $45^\\circ + 65^\\circ = 110^\\circ$.",
          "Tercer ángulo: $180^\\circ - 110^\\circ = 70^\\circ$."
        ],
        "finalAnswerLatex": "Área = $42\\text{ cm}^2$; tercer ángulo = $70^\\circ$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Olvidar dividir entre 2",
      "wrongLatex": "Área = $10 \\times 6 = 60\\text{ cm}^2$ (incorrecto)",
      "rightTitle": "Forma correcta: Dividir entre 2",
      "rightLatex": "Área = $\\frac{10 \\times 6}{2} = 30\\text{ cm}^2$",
      "whyItHappens": "Es fácil pensar que el área es solo base por altura, como en un rectángulo. Pero el triángulo es la mitad, así que siempre hay que dividir entre 2. Para no olvidarlo, recuerda la analogía del rectángulo cortado por la diagonal."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el área de un triángulo con base $6\\text{ cm}$ y altura $4\\text{ cm}$?",
      "options": [
        "$24\\text{ cm}^2$",
        "$12\\text{ cm}^2$",
        "$10\\text{ cm}^2$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! $6 \\times 4 = 24$, y $24 \\div 2 = 12\\text{ cm}^2$.",
      "retryFeedback": "Casi. Recuerda dividir entre 2: $6 \\times 4 = 24$, luego $24 \\div 2 = 12$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si dos ángulos de un triángulo miden $70^\\circ$ y $50^\\circ$, ¿cuánto mide el tercero?",
        "options": [
          "$60^\\circ$",
          "$70^\\circ$",
          "$80^\\circ$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Exacto! $70 + 50 = 120$, y $180 - 120 = 60^\\circ$.",
        "retryFeedback": "Suma los dos ángulos: $70 + 50 = 120$. Luego resta de 180: $180 - 120 = 60^\\circ$."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Dominas el área y los ángulos de triángulos.",
      "¡Muy bien! Sigue así, cada vez más cerca de la maestría.",
      "¡Perfecto! Ahora puedes calcular áreas triangulares como un profesional."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la fórmula: base por altura entre 2.",
      "Casi lo tienes. Recuerda que los ángulos suman 180° y el área se divide entre 2."
    ]
  },
  "tema-mat-geo-cuadrilateros": {
    "topicId": "tema-mat-geo-cuadrilateros",
    "realWorldHook": "Cuando compras un terreno en forma de trapecio en Cochabamba o calculas cuántas salteñas caben en una bandeja con forma de rombo, necesitas estas fórmulas. También cuando diseñas un letrero con forma de pentágono y quieres saber cuántos grados suman sus ángulos internos para cortar bien los bordes.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en el trapecio y en el rombo siempre hay que dividir entre 2? ¿No sería más fácil solo multiplicar?",
      "profeExplain": "Imagina que el trapecio es un sándwich y el rombo es un rompecabezas de dos triángulos. La fórmula del trapecio es el promedio de las bases por la altura, y el rombo son dos triángulos iguales, por eso aparece el entre 2.",
      "mateoAha": "¡Ah! Entonces el entre 2 es como repartir en dos partes iguales, ¡tiene sentido!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Fórmula del trapecio",
        "title": "Área del trapecio: $\\frac{(B+b)h}{2}$",
        "detail": "Un trapecio tiene dos bases paralelas: la mayor $B$ y la menor $b$, y una altura $h$ perpendicular a ellas. El área se calcula sumando las bases, multiplicando por la altura y dividiendo entre 2. **El entre 2 es clave**: sin él, obtendrías el doble del área."
      },
      {
        "badge": "2️⃣ Fórmula del rombo",
        "title": "Área del rombo: $\\frac{D \\cdot d}{2}$",
        "detail": "El rombo tiene dos diagonales: la mayor $D$ y la menor $d$, que se cortan perpendicularmente. El área es el producto de las diagonales dividido entre 2. **¿Por qué?** Porque un rombo se puede dividir en dos triángulos congruentes usando una diagonal, y cada triángulo tiene área $\\frac{D \\cdot d}{2}$; al sumar dos triángulos iguales, el área total es $D \\cdot d$, pero como son dos, se divide entre 2."
      },
      {
        "badge": "3️⃣ Suma de ángulos internos",
        "title": "Suma de ángulos internos: $(n-2) \\cdot 180^\\circ$",
        "detail": "Para cualquier polígono de $n$ lados, la suma de sus ángulos internos es $(n-2) \\cdot 180^\\circ$. **¿Por qué?** Porque desde un vértice se pueden trazar $n-3$ diagonales que dividen el polígono en $n-2$ triángulos. Cada triángulo suma $180^\\circ$, así que la suma total es $(n-2) \\cdot 180^\\circ$."
      },
      {
        "badge": "4️⃣ Ejemplo de trapecio",
        "title": "Calcular área de un trapecio con $B=8$, $b=5$, $h=4$",
        "detail": "Aplicamos la fórmula: $\\frac{(8+5) \\cdot 4}{2} = \\frac{13 \\cdot 4}{2} = \\frac{52}{2} = 26$. **No olvides dividir entre 2**; si no lo haces, obtendrías 52, que es el doble del área correcta."
      },
      {
        "badge": "5️⃣ Ejemplo de rombo",
        "title": "Calcular área de un rombo con $D=10$, $d=6$",
        "detail": "Aplicamos la fórmula: $\\frac{10 \\cdot 6}{2} = \\frac{60}{2} = 30$. **El entre 2 es obligatorio**; sin él, el resultado sería 60, que es el doble."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Área de un trapecio",
        "problemLatex": "Calcula el área de un trapecio con base mayor $B=10\\,cm$, base menor $b=6\\,cm$ y altura $h=4\\,cm$.",
        "stepsLatex": [
          "Identificamos los datos: $B=10$, $b=6$, $h=4$.",
          "Aplicamos la fórmula: $\\text{Área} = \\frac{(B+b)h}{2}$.",
          "Sustituimos: $\\frac{(10+6) \\cdot 4}{2} = \\frac{16 \\cdot 4}{2} = \\frac{64}{2} = 32$."
        ],
        "finalAnswerLatex": "$\\text{Área} = 32\\,cm^2$"
      },
      {
        "level": "EXAMEN",
        "title": "Área de un rombo y suma de ángulos de un pentágono",
        "problemLatex": "Un rombo tiene diagonales $D=12\\,cm$ y $d=8\\,cm$. Además, un pentágono regular tiene $n=5$ lados. Calcula el área del rombo y la suma de los ángulos internos del pentágono.",
        "stepsLatex": [
          "Para el rombo: $\\text{Área} = \\frac{D \\cdot d}{2} = \\frac{12 \\cdot 8}{2} = \\frac{96}{2} = 48\\,cm^2$.",
          "Para el pentágono: $n=5$, entonces suma de ángulos internos $= (5-2) \\cdot 180^\\circ = 3 \\cdot 180^\\circ = 540^\\circ$.",
          "Verificamos: $48\\,cm^2$ y $540^\\circ$ son correctos."
        ],
        "finalAnswerLatex": "$\\text{Área del rombo} = 48\\,cm^2$; suma de ángulos internos $= 540^\\circ$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: olvidar dividir entre 2",
      "wrongLatex": "Área del trapecio: $(10+6) \\cdot 4 = 64$ (incorrecto, es el doble).",
      "rightTitle": "Forma correcta: dividir entre 2",
      "rightLatex": "Área del trapecio: $\\frac{(10+6) \\cdot 4}{2} = 32$.",
      "whyItHappens": "Es común olvidar el entre 2 porque parece que solo hay que multiplicar. Para blindarte, recuerda que el trapecio es como un triángulo con dos bases, y el rombo son dos triángulos, por eso siempre se divide entre 2."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el área de un rombo con diagonales $D=6$ y $d=4$?",
      "options": [
        "$12$",
        "$24$",
        "$10$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! $\\frac{6 \\cdot 4}{2} = \\frac{24}{2} = 12$. No olvidaste dividir entre 2.",
      "retryFeedback": "Casi. Recuerda que el área del rombo es $\\frac{D \\cdot d}{2}$. Multiplica $6 \\cdot 4 = 24$ y luego divide entre 2."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuánto suman los ángulos internos de un hexágono ($n=6$)?",
        "options": [
          "$720^\\circ$",
          "$540^\\circ$",
          "$360^\\circ$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Exacto! $(6-2) \\cdot 180^\\circ = 4 \\cdot 180^\\circ = 720^\\circ$.",
        "retryFeedback": "Revisa la fórmula: $(n-2) \\cdot 180^\\circ$. Para $n=6$, $(6-2)=4$, y $4 \\cdot 180^\\circ = 720^\\circ$."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Dominas las fórmulas de trapecio y rombo.",
      "¡Muy bien! Ya no se te olvida dividir entre 2.",
      "¡Genial! Sigue así, vas por buen camino."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa el paso a paso y verás que es fácil.",
      "Casi lo tienes, recuerda que el entre 2 es esencial en trapecio y rombo."
    ]
  },
  "tema-mat-pitagoras": {
    "topicId": "tema-mat-pitagoras",
    "realWorldHook": "Cuando un albañil en La Paz apoya una escalera para arreglar el techo, necesita saber exactamente cuánto debe medir la escalera para alcanzar la altura deseada sin quedar corta ni sobrar. También al construir una cancha de fútbol o al medir la diagonal de un terreno, el Teorema de Pitágoras nos da la respuesta exacta.",
    "comic": {
      "mateoAsk": "Profe, si tengo un triángulo rectángulo con catetos de 3 y 4, ¿por qué la hipotenusa es 5 y no 7? Si sumo 3+4 me da 7, ¿no?",
      "profeExplain": "Imagina que la escalera apoyada en la pared forma un triángulo rectángulo: la escalera es la hipotenusa, la pared y el piso son los catetos. La escalera siempre es más larga que cada cateto por separado, pero no es la suma de ellos, sino que su cuadrado es la suma de los cuadrados de los catetos. Es como si la escalera 'combinara' las dos direcciones en una sola diagonal.",
      "mateoAha": "¡Ah! Entonces la hipotenusa no es la suma de los catetos, sino la raíz de la suma de sus cuadrados. ¡Por eso 5 es menor que 7!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Identifica el triángulo rectángulo",
        "title": "Un triángulo rectángulo tiene un ángulo de $90^\\circ$ y lados especiales",
        "detail": "El lado opuesto al ángulo recto se llama **hipotenusa** y es siempre el más largo. Los otros dos lados se llaman **catetos**. En la fórmula, la hipotenusa se representa con $c$ y los catetos con $a$ y $b$."
      },
      {
        "badge": "2️⃣ La regla de oro: $a^2 + b^2 = c^2$",
        "title": "El cuadrado de la hipotenusa es igual a la suma de los cuadrados de los catetos",
        "detail": "Esta es la fórmula del Teorema de Pitágoras. **Elevar al cuadrado** significa multiplicar un número por sí mismo: $3^2 = 3 \\times 3 = 9$. La fórmula relaciona los tres lados: si conoces dos, puedes hallar el tercero."
      },
      {
        "badge": "3️⃣ Despeja la incógnita",
        "title": "Si buscas la hipotenusa, $c = \\sqrt{a^2 + b^2}$; si buscas un cateto, $a = \\sqrt{c^2 - b^2}$",
        "detail": "Para encontrar la hipotenusa, sumamos los cuadrados de los catetos y luego sacamos la **raíz cuadrada**. Para encontrar un cateto, restamos el cuadrado del otro cateto al cuadrado de la hipotenusa y sacamos raíz cuadrada. **Nunca olvides la raíz cuadrada al final**."
      },
      {
        "badge": "4️⃣ Calcula paso a paso",
        "title": "Ejemplo: catetos $3$ y $4$",
        "detail": "Primero elevamos al cuadrado: $3^2 = 9$ y $4^2 = 16$. Sumamos: $9 + 16 = 25$. Luego sacamos la raíz cuadrada: $\\sqrt{25} = 5$. Así, $c = 5$. **La hipotenusa es 5, no 25**."
      },
      {
        "badge": "5️⃣ Reconoce ternas pitagóricas",
        "title": "Ternas como $(3,4,5)$, $(5,12,13)$, $(8,15,17)$ cumplen el teorema",
        "detail": "Estas ternas son combinaciones de números enteros que satisfacen $a^2 + b^2 = c^2$. Si multiplicas una terna por un número, obtienes otra terna: por ejemplo, $(3,4,5) \\times 2 = (6,8,10)$. **Memorizarlas te ahorra tiempo en exámenes**."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Calcular la hipotenusa con catetos 6 y 8",
        "problemLatex": "En un triángulo rectángulo, los catetos miden $6\\text{ cm}$ y $8\\text{ cm}$. ¿Cuánto mide la hipotenusa?",
        "stepsLatex": [
          "Identificamos: $a = 6$, $b = 8$, buscamos $c$.",
          "Elevamos al cuadrado: $6^2 = 36$ y $8^2 = 64$.",
          "Sumamos: $36 + 64 = 100$.",
          "Sacamos raíz cuadrada: $c = \\sqrt{100} = 10$."
        ],
        "finalAnswerLatex": "La hipotenusa mide $10\\text{ cm}$."
      },
      {
        "level": "EXAMEN",
        "title": "Calcular un cateto con hipotenusa 13 y cateto 5",
        "problemLatex": "Una escalera de $13\\text{ m}$ está apoyada contra una pared. Si la base de la escalera está a $5\\text{ m}$ de la pared, ¿a qué altura llega la escalera?",
        "stepsLatex": [
          "La escalera es la hipotenusa: $c = 13$. La distancia al piso es un cateto: $a = 5$. Buscamos el otro cateto $b$ (altura).",
          "Aplicamos $a^2 + b^2 = c^2$: $5^2 + b^2 = 13^2$.",
          "Calculamos: $25 + b^2 = 169$.",
          "Despejamos $b^2$: $b^2 = 169 - 25 = 144$.",
          "Sacamos raíz cuadrada: $b = \\sqrt{144} = 12$."
        ],
        "finalAnswerLatex": "La escalera llega a una altura de $12\\text{ m}$."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: olvidar la raíz cuadrada",
      "wrongLatex": "Catetos $3$ y $4$: $c^2 = 3^2 + 4^2 = 9 + 16 = 25$, y responder $c = 25$.",
      "rightTitle": "Forma correcta: aplicar raíz cuadrada al final",
      "rightLatex": "Catetos $3$ y $4$: $c^2 = 25 \\Rightarrow c = \\sqrt{25} = 5$.",
      "whyItHappens": "Es fácil confundir el cuadrado de la hipotenusa con la hipotenusa misma. Para blindarte, recuerda que la hipotenusa debe ser un número menor que la suma de los catetos pero mayor que cada uno. Si obtienes un número muy grande, revisa si te faltó la raíz."
    },
    "miniCheck": {
      "prompt": "⚡ Si los catetos de un triángulo rectángulo miden $5$ y $12$, ¿cuánto mide la hipotenusa?",
      "options": [
        "$13$",
        "$17$",
        "$169$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! $5^2 + 12^2 = 25 + 144 = 169$, y $\\sqrt{169} = 13$. Es una terna pitagórica famosa.",
      "retryFeedback": "Casi. Recuerda elevar al cuadrado, sumar y luego sacar la raíz cuadrada. $5^2=25$, $12^2=144$, suma $169$, raíz $13$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ En un triángulo rectángulo, la hipotenusa mide $10$ y un cateto mide $6$. ¿Cuánto mide el otro cateto?",
        "options": [
          "$4$",
          "$8$",
          "$16$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! $10^2 - 6^2 = 100 - 36 = 64$, y $\\sqrt{64} = 8$.",
        "retryFeedback": "Revisa: la fórmula es $a^2 + b^2 = c^2$. Si $c=10$ y $a=6$, entonces $b^2 = 100 - 36 = 64$, y $b=8$."
      }
    ],
    "funSuccessMessages": [
      "¡Pitágoras estaría orgulloso!",
      "¡Triángulo perfecto!",
      "¡Cálculo impecable!"
    ],
    "funErrorMessages": [
      "No te preocupes, revisa si sacaste la raíz cuadrada al final.",
      "Recuerda: la hipotenusa es el lado más largo, pero no la suma de los catetos."
    ]
  },
  "tema-mat-circunferencia": {
    "topicId": "tema-mat-circunferencia",
    "realWorldHook": "Cuando compras una pizza en Bolivia, el diámetro decide si alcanza para todos: una pizza de 30 cm de diámetro tiene radio de 15 cm. También al calcular cuánta pintura se necesita para una cancha circular o cuánto alambre para cercar un jardín redondo, usamos área y perímetro con π.",
    "comic": {
      "mateoAsk": "Profe, si me dan el diámetro de una pizza, ¿por qué no puedo usar ese número directamente en la fórmula del área?",
      "profeExplain": "Imagina que el diámetro es el largo total de una salteña de un extremo al otro; el radio es solo la mitad, desde el centro hasta un borde. La fórmula del área necesita ese pedacito, no el total.",
      "mateoAha": "¡Ah! Entonces el radio es como la mitad de la salteña, desde el centro hasta la orilla. ¡Ya entendí!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Radio vs. diámetro",
        "title": "El radio es la mitad del diámetro: $r = \\frac{D}{2}$",
        "detail": "Si el problema te da el diámetro $D$, **divídelo entre 2** para obtener el radio $r$. Por ejemplo, si $D = 10\\text{ cm}$, entonces $r = \\frac{10}{2} = 5\\text{ cm}$. El radio es la distancia desde el centro hasta cualquier punto del borde."
      },
      {
        "badge": "2️⃣ Fórmula del área",
        "title": "Área del círculo: $A = \\pi r^2$",
        "detail": "El área es la superficie interior. Se calcula elevando el radio al cuadrado y multiplicando por $\\pi$. **Nunca uses el diámetro aquí**. Si $r = 5\\text{ cm}$, $A = \\pi \\cdot 5^2 = \\pi \\cdot 25 = 25\\pi\\text{ cm}^2$."
      },
      {
        "badge": "3️⃣ Fórmula del perímetro",
        "title": "Perímetro (circunferencia): $P = 2\\pi r$",
        "detail": "El perímetro es la longitud del borde. Se calcula multiplicando $2$ por $\\pi$ por el radio. También puedes usar $P = \\pi D$ porque $D = 2r$. Ejemplo: si $r = 5\\text{ cm}$, $P = 2\\pi \\cdot 5 = 10\\pi\\text{ cm}$."
      },
      {
        "badge": "4️⃣ Valor de π",
        "title": "Usa $\\pi \\approx 3.14$ o deja el resultado con $\\pi$",
        "detail": "En muchos problemas se pide la respuesta exacta con $\\pi$ (ej. $25\\pi\\text{ cm}^2$). Si necesitas número decimal, usa $\\pi \\approx 3.14$ o $3.1416$. **Pregunta en tu examen si debes dejar $\\pi$ o aproximar**."
      },
      {
        "badge": "5️⃣ Verificación",
        "title": "Revisa que usaste el radio, no el diámetro",
        "detail": "Antes de calcular, escribe claramente $r = \\frac{D}{2}$ si te dieron diámetro. Luego sustituye en $A = \\pi r^2$ y $P = 2\\pi r$. **Un error común es olvidar dividir entre 2**."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Círculo con radio dado",
        "problemLatex": "Calcula el área y el perímetro de un círculo con radio $r = 5\\text{ cm}$. Usa $\\pi \\approx 3.14$.",
        "stepsLatex": [
          "Identificamos el radio: $r = 5\\text{ cm}$.",
          "Área: $A = \\pi r^2 = \\pi \\cdot (5)^2 = \\pi \\cdot 25 = 25\\pi\\text{ cm}^2$. Con $\\pi \\approx 3.14$: $A \\approx 25 \\cdot 3.14 = 78.5\\text{ cm}^2$.",
          "Perímetro: $P = 2\\pi r = 2 \\cdot \\pi \\cdot 5 = 10\\pi\\text{ cm}$. Con $\\pi \\approx 3.14$: $P \\approx 10 \\cdot 3.14 = 31.4\\text{ cm}$."
        ],
        "finalAnswerLatex": "$A = 25\\pi\\text{ cm}^2 \\approx 78.5\\text{ cm}^2$; $P = 10\\pi\\text{ cm} \\approx 31.4\\text{ cm}$."
      },
      {
        "level": "EXAMEN",
        "title": "Problema con diámetro (trampa común)",
        "problemLatex": "Una pizza tiene un diámetro de $30\\text{ cm}$. ¿Cuál es su área? Usa $\\pi \\approx 3.14$.",
        "stepsLatex": [
          "El problema da el diámetro: $D = 30\\text{ cm}$. **Primero hallamos el radio**: $r = \\frac{D}{2} = \\frac{30}{2} = 15\\text{ cm}$.",
          "Ahora usamos la fórmula del área: $A = \\pi r^2 = \\pi \\cdot (15)^2 = \\pi \\cdot 225 = 225\\pi\\text{ cm}^2$.",
          "Con $\\pi \\approx 3.14$: $A \\approx 225 \\cdot 3.14 = 706.5\\text{ cm}^2$.",
          "Verificamos: si hubiéramos usado $D=30$ directamente, obtendríamos $\\pi \\cdot 30^2 = 900\\pi$, que es incorrecto porque el radio es 15, no 30."
        ],
        "finalAnswerLatex": "$A = 225\\pi\\text{ cm}^2 \\approx 706.5\\text{ cm}^2$."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Usar el diámetro en lugar del radio",
      "wrongLatex": "Si $D = 10\\text{ cm}$, calcular $A = \\pi \\cdot 10^2 = 100\\pi\\text{ cm}^2$ (incorrecto).",
      "rightTitle": "Dividir el diámetro entre 2 primero",
      "rightLatex": "Si $D = 10\\text{ cm}$, $r = \\frac{10}{2} = 5\\text{ cm}$, luego $A = \\pi \\cdot 5^2 = 25\\pi\\text{ cm}^2$ (correcto).",
      "whyItHappens": "Es fácil confundir diámetro con radio porque ambos son longitudes del círculo. Para blindarte, **escribe siempre $r = D/2$** antes de usar cualquier fórmula."
    },
    "miniCheck": {
      "prompt": "⚡ Si el diámetro de un círculo es $8\\text{ cm}$, ¿cuál es su radio?",
      "options": [
        "$8\\text{ cm}$",
        "$4\\text{ cm}$",
        "$16\\text{ cm}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! El radio es la mitad del diámetro: $8/2 = 4\\text{ cm}$.",
      "retryFeedback": "Casi. Recuerda que el radio es la mitad del diámetro. Divide $8$ entre $2$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el área de un círculo con radio $3\\text{ cm}$? (deja la respuesta con $\\pi$)",
        "options": [
          "$6\\pi\\text{ cm}^2$",
          "$9\\pi\\text{ cm}^2$",
          "$3\\pi\\text{ cm}^2$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $A = \\pi r^2 = \\pi \\cdot 3^2 = 9\\pi\\text{ cm}^2$.",
        "retryFeedback": "Revisa la fórmula: el área es $\\pi$ por el radio al cuadrado. $3^2 = 9$."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Dominas la diferencia entre radio y diámetro.",
      "¡Genial! Tus cálculos de área y perímetro son correctos.",
      "¡Perfecto! Ya puedes resolver problemas de círculos sin caer en la trampa."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundir radio y diámetro. Repasa el paso 1.",
      "Casi lo tienes. Recuerda dividir el diámetro entre 2 antes de usar la fórmula."
    ]
  }
};
