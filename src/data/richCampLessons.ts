import { buildColumnMathRecipe } from '../domain/services/svgDiagramResolver';
import { GENERATED_RICH_MATH_LESSONS } from './richLessons';
import type {
  RichCampLessonContent,
  RichLessonMiniCheck,
  RichLessonStep,
  RichLessonVideo,
  RichTrapComparison,
  RichWorkedExample
} from '../types/richLesson';

export type {
  RichCampLessonContent,
  RichLessonMiniCheck,
  RichLessonStep,
  RichLessonVideo,
  RichTrapComparison,
  RichWorkedExample
};

/**
 * Registro unificado de lecciones ricas "Cero Saltos".
 * Combina los módulos generados por campamento (src/data/richLessons/)
 * con las lecciones artesanales de Campamento 1 (Suma y Resta).
 */
export const RICH_CAMP_LESSONS: Record<string, RichCampLessonContent> = {
  ...GENERATED_RICH_MATH_LESSONS,
  'tema-mat-bas-valor-posicional': {
    topicId: 'tema-mat-bas-valor-posicional',
    realWorldHook:
      'No es lo mismo tener Bs. 35, Bs. 305 o Bs. 3 050 aunque usen dígitos parecidos: todo depende de en qué columna está cada dígito y dónde va el cero. Dominar el valor posicional es la base para que nunca más alinees mal una suma o una resta.',
    deepExplanation: {
      title: '¿Por qué un mismo número vale distinto según dónde se siente?',
      paragraphs: [
        'En nuestro sistema numérico solo existen $10$ símbolos ($0, 1, 2, 3, 4, 5, 6, 7, 8, 9$), pero con ellos podemos escribir números gigantes. ¿El secreto? **Cada columna vale $10$ veces más que la columna de su derecha**.',
        'Imagina un edificio de columnas: la columna de la derecha (Unidades) vale $1$ (como monedas de Bs. 1). Si juntas $10$ monedas, las cambias por $1$ billete de Bs. 10 en la columna vecina (Decenas). Si juntas $10$ billetes de Bs. 10, pasas a las Centenas (Bs. 100).',
        'Por eso en $358$, el $3$ no vale tres monedas: está en la columna de las Centenas, así que vale **$300$**. Y si una columna está vacía (como las centenas en $34\\,072$), **el $0$ es obligatorio** para que nadie se corra de lugar.'
      ]
    },
    comic: {
      mateoAsk:
        'Profe, en el número $358$, ¿por qué dicen que el $3$ vale $300$ si yo solo veo un $3$?',
      profeExplain:
        '¡Porque el valor de un dígito depende de su **columna**! En $358$, el $8$ está en Unidades ($8 \\times 1$), el $5$ en Decenas ($5 \\times 10 = 50$) y el $3$ en Centenas ($3 \\times 100 = 300$). ¡Es como billetes de Bs. 100, Bs. 10 y monedas de Bs. 1!',
      mateoAha:
        '¡Ah! Entonces $358 = 300 + 50 + 8$. ¡Y si falta una columna en medio, pongo un $0$ para que no se corran las demás!'
    },
    detailedSteps: [
      {
        badge: '1️⃣ Unidades y Decenas (Agrupar de 10 en 10)',
        title: '$10$ unidades sueltas = $1$ decena ($1\\text{ D}$) · $47 = 4\\text{ D} + 7\\text{ U} = 40 + 7$',
        detail:
          'Contamos de 1 en 1 hasta 9 (unidades sueltas). Al juntar $10$, armamos $1$ grupo llamado **Decena (D)**. Así puedes descomponer ($47 = 40 + 7$) y componer ($40 + 7 \\to 47$).'
      },
      {
        badge: '2️⃣ Centenas (3 cifras)',
        title: '$10$ decenas = $1$ centena ($1\\text{ C} = 100$) · $358 = 3\\text{ C} + 5\\text{ D} + 8\\text{ U}$',
        detail:
          'Su descomposición aditiva es $358 = 300 + 50 + 8$. Cada salto hacia la izquierda multiplica el valor de la columna por $10$.'
      },
      {
        badge: '3️⃣ Miles y Tabla de Posiciones (4 y 5 cifras)',
        title: '$10\\text{ C} = 1\\text{ UM}$ ($1000$) · $10\\text{ UM} = 1\\text{ DM}$ ($10\\,000$)',
        detail:
          'Tabla de derecha a izquierda: **DM | UM | C | D | U**. Ejemplo: $34\\,512 = 3\\text{ DM} + 4\\text{ UM} + 5\\text{ C} + 1\\text{ D} + 2\\text{ U}$.'
      },
      {
        badge: '4️⃣ Valor Absoluto vs. Valor Relativo',
        title: 'Valor absoluto = dígito solo · Valor relativo = dígito según su columna',
        detail:
          'En $358$: el **valor absoluto** del $3$ es $3$, pero su **valor relativo** es $300$. Para **comparar** dos números, gana el que tenga más cifras; si empatan, compara de izquierda a derecha.'
      },
      {
        badge: '5️⃣ El 0 como guardián de columna',
        title: 'Ceros internos y finales ($3\\,005$ vs. $3\\,500$)',
        detail:
          'Si te dan $3\\text{ DM} + 4\\text{ UM} + 0\\text{ C} + 7\\text{ D} + 2\\text{ U}$, el $0$ en las centenas es obligatorio: **$34\\,072$** (si lo borras queda $3\\,472$, ¡error grave!).'
      }
    ],
    progressiveExamples: [
      {
        level: 'BASICO',
        title: 'Descomponer y hallar valor relativo de 358',
        problemLatex: 'Descompón $358$ en forma aditiva e indica el valor relativo del $3$ y del $5$.',
        stepsLatex: [
          'Ubicamos cada cifra de derecha a izquierda: $8$ en Unidades (U), $5$ en Decenas (D), $3$ en Centenas (C).',
          'Multiplicamos cada dígito por su columna: $3 \\times 100 = 300$, $5 \\times 10 = 50$, $8 \\times 1 = 8$.',
          'Escribimos la descomposición aditiva: $358 = 300 + 50 + 8$.'
        ],
        finalAnswerLatex: '$300 + 50 + 8$ (el $3$ vale $300$ y el $5$ vale $50$)'
      },
      {
        level: 'EXAMEN',
        title: 'Componer con ceros internos y comparar',
        problemLatex: 'Escribe el número $3\\text{ DM} + 4\\text{ UM} + 0\\text{ C} + 7\\text{ D} + 2\\text{ U}$ y compara cuál es mayor entre $3\\,005$ y $3\\,500$.',
        stepsLatex: [
          'Llenamos las 5 columnas de la tabla (DM | UM | C | D | U): `3 | 4 | 0 | 7 | 2`.',
          'El $0$ en C guarda la columna vacía → el número es **$34\\,072$**.',
          'Comparamos $3\\,005$ vs. $3\\,500$: ambos tienen $3$ UM, pero $3\\,500$ tiene $5$ centenas ($500$) y $3\\,005$ tiene $0$ centenas.'
        ],
        finalAnswerLatex: '$34\\,072$; y el mayor es $3\\,500$'
      }
    ],
    trapComparison: {
      wrongTitle: 'Error típico: Borrar el 0 intermedio al componer',
      wrongLatex: '3\\text{ DM} + 4\\text{ UM} + 0\\text{ C} + 7\\text{ D} + 2\\text{ U} \\rightarrow 3\\,472',
      rightTitle: 'Forma correcta: Mantener el 0 en la columna vacía',
      rightLatex: '3\\text{ DM} + 4\\text{ UM} + 0\\text{ C} + 7\\text{ D} + 2\\text{ U} = 34\\,072',
      whyItHappens:
        'Pensamos que el cero "no vale nada", pero en el mapa del número el cero sostiene las columnas de la izquierda en su lugar.'
    },
    miniCheck: {
      prompt: '⚡ Prueba rápida: En el número $4\\,729$, ¿cuál es el valor relativo del dígito $7$?',
      options: ['7', '70', '700'],
      correctIndex: 2,
      successFeedback: '¡Exacto! El $7$ está en la columna de las centenas (C), así que vale $700$.',
      retryFeedback: 'Cuenta desde la derecha: 9 (U), 2 (D), 7 (C). Las centenas valen $\\times 100$.'
    },
    extraMiniChecks: [
      {
        prompt: '⚡ ¿Qué número se forma con $5\\text{ UM} + 0\\text{ C} + 3\\text{ D} + 8\\text{ U}$?',
        options: ['538', '5 038', '5 308'],
        correctIndex: 1,
        successFeedback: '¡Perfecto! El 0 en las centenas guarda el espacio: $5\\,038$.',
        retryFeedback: 'Dibuja 4 casillas (UM | C | D | U) y coloca el 0 en C: `5 | 0 | 3 | 8`.'
      }
    ],
    funSuccessMessages: [
      '¡Mapa del número dominado!',
      '¡Excelente! Ningún cero te engaña.',
      '¡Ya lees cualquier número por columnas!'
    ],
    funErrorMessages: [
      '¡Casi! Dibuja las columnas DM | UM | C | D | U de derecha a izquierda:',
      '¡Buen intento! Revisa en qué columna está cada dígito:'
    ]
  },
  'tema-mat-bas-suma': {
    topicId: 'tema-mat-bas-suma',
    realWorldHook:
      'Cada vez que sumas los precios de dos cosas en el supermercado o calculas tu puntaje total en un videojuego, usas la suma vertical con llevadas. Dominarla rápido te da seguridad para todo lo que viene en matemáticas.',
    deepExplanation: {
      title: '¿Qué significa realmente "llevar 1" cuando sumamos?',
      paragraphs: [
        'En una columna solo cabe un dígito del $0$ al $9$. Cuando sumas las Unidades y te da $10$ o más (por ejemplo $8 + 7 = 15$), **no puedes escribir el $15$ completo abajo de las Unidades**, porque el $1$ de ese $15$ en realidad es $1$ decena ($10$ unidades).',
        'Entonces haces un cambio justo: dejas las $5$ monedas sueltas en Unidades y pasas $1$ billete de Bs. 10 arriba de la columna de las Decenas. ¡Por eso se anota un $1$ pequeño arriba!',
        'Luego, al sumar la columna de las Decenas, **no olvides sumar ese $1$ que llevaste** junto con los otros números de esa columna.'
      ]
    },
    comic: {
      mateoAsk: 'Profe, sumé 8 + 7 y me salió 15… ¿pongo el 15 completo abajo?',
      profeExplain: '¡No! Solo cabe 1 número por columna. Dejas el 5 abajo y subes el +1 arriba de la columna de al lado.',
      mateoAha: '¡Qué fácil! El de atrás se queda abajo y el 1 sube arriba.'
    },
    visualDiagramUrl: buildColumnMathRecipe(268, 157, '+', { showAnswer: true }),
    visualDiagramCaption: 'Suma siempre en vertical, de derecha (U) hacia izquierda (C).',
    detailedSteps: [
      {
        badge: '1️⃣ Valor posicional (Alinear por la derecha)',
        title: 'Unidades (U) con Unidades · Decenas (D) con Decenas · Centenas (C) con Centenas',
        detail: 'Aunque un número tenga $2$ cifras (ej. $58$) y otro tenga $3$ cifras (ej. $124$), SIEMPRE se alinean por la **derecha** (la columna de las Unidades).'
      },
      {
        badge: '2️⃣ Suma de 2 cifras llevando (Por qué sube +1)',
        title: 'Cuando $U + U \\ge 10$, cambias $10$ monedas de Bs. $1$ por $1$ billete de Bs. $10$',
        detail: 'En $8 + 7 = 15$, dejas el **$5$** abajo y subes el **$+1$** rojo a las Decenas. ¡No es magia: $15$ son $1$ decena y $5$ unidades!'
      },
      {
        badge: '3️⃣ Suma de 3 o más cifras',
        title: 'De derecha (U) a izquierda (D → C → UM), una columna a la vez',
        detail: 'En $268 + 157$: Unidades $8+7=15$ (queda $5$, sube $+1$); Decenas $6+5+1=12$ (queda $2$, sube $+1$); Centenas $2+1+1=4$ → **$425$**.'
      },
      {
        badge: '4️⃣ Varios números arriba (3 o más sumandos)',
        title: 'Si la columna suma $20$ o más, ¡sube $+2$!',
        detail: 'En $124 + 58 + 309$: Unidades $4+8+9=21$ → dejas el **$1$** y subes **$+2$** a las Decenas. Luego sumas $2+5+0+2=9$, y Centenas $1+3=4$ → **$491$**.'
      }
    ],
    progressiveExamples: [
      {
        level: 'BASICO',
        title: 'Suma de 2 cifras con llevada',
        problemLatex: 'Calcula $47 + 36$.',
        stepsLatex: [
          'Alineamos por la derecha: $7$ debajo del $6$ (U) y $4$ debajo del $3$ (D).',
          'Unidades (derecha): $7 + 6 = 13$. Como pasa de $9$, dejamos $3$ abajo y subimos $+1$ arriba del $4$.',
          'Decenas (izquierda): $4 + 3 + 1\\text{ (que llevamos)} = 8$.'
        ],
        finalAnswerLatex: '$83$'
      },
      {
        level: 'EXAMEN',
        title: 'Suma vertical de 3 sumandos (con llevada de +2)',
        problemLatex: 'Calcula $124 + 58 + 309$ alineando por la derecha.',
        stepsLatex: [
          'Alineamos unidades bajo unidades ($4, 8, 9$), decenas ($2, 5, 0$) y centenas ($1, \\text{vacío}, 3$).',
          'Columna U: $4 + 8 + 9 = 21$. Dejamos el **$1$** y subimos **$+2$** a la columna de las decenas.',
          'Columna D: $2 + 5 + 0 + 2\\text{ (que llevamos)} = 9$. No pasa de $9$, así que no llevamos nada.',
          'Columna C: $1 + 3 = 4$. Resultado completo: **$491$**.'
        ],
        finalAnswerLatex: '$491$'
      }
    ],
    trapComparison: {
      wrongTitle: 'Error típico: Escribir el 15 completo abajo',
      wrongLatex: '268 + 157 \\rightarrow 31115 \\text{ (sin llevar)}',
      rightTitle: 'Forma correcta: Dejar la unidad (5) y subir el +1',
      rightLatex: '8+7=15 \\Rightarrow \\text{queda } 5, \\text{ sube } +1 \\Rightarrow 425',
      whyItHappens:
        'Al escribir rápido olvidamos que cada columna solo acepta un dígito del 0 al 9.'
    },
    miniCheck: {
      prompt: '⚡ Prueba rápida (sin nota): Si sumas $7 + 8 = 15$, ¿qué número sube arriba?',
      options: ['Sube el 1', 'Sube el 5', 'Ninguno'],
      correctIndex: 0,
      successFeedback: '¡Exacto! El 5 queda abajo y el 1 sube arriba.',
      retryFeedback: '¡Casi! En el 15, el 5 queda abajo y el 1 sube a la columna vecina.'
    },
    funSuccessMessages: [
      '¡Genial! ¡Sumaste perfecto!',
      '¡Crack! Ningún +1 se te escapó.',
      '¡Súper bien! Ya dominas la suma vertical.'
    ],
    funErrorMessages: [
      '¡Ups! Seguro se te olvidó sumar un +1 arriba. Mira cómo era:',
      '¡No pasa nada! Revisa la columna del medio con calma:'
    ]
  },

  'tema-mat-bas-resta-prestamo': {
    topicId: 'tema-mat-bas-resta-prestamo',
    realWorldHook:
      'Imagina que vas a la tienda con **Bs. 52** en tu bolsillo (5 billetes de Bs. 10 y 2 monedas de Bs. 1) y quieres comprar algo que cuesta **Bs. 27**. Tienes dinero suficiente, ¿verdad? Pero cuando la señora te pide **7 monedas sueltas**, tú solo tienes **2 monedas**. ¿Qué haces? ¡Cambias 1 billete de Bs. 10 por 10 monedas! Eso es exactamente "pedir prestado" en la resta.',
    deepExplanation: {
      title: '¿Por qué funciona "pedir prestado" y por qué NO se puede restar al revés?',
      paragraphs: [
        'Muchas veces, cuando vemos $52 - 27$ en vertical, en la columna de la derecha aparece el $2$ arriba y el $7$ abajo. Un error súper común es decir: *"Como a 2 no le puedo quitar 7, entonces hago $7 - 2 = 5$"*. **¡Cuidado!** En una resta, el número de arriba es lo que **tienes** y el de abajo es lo que **pagas**. No puedes voltearlos.',
        'La solución es igualita a usar dinero real: si solo tienes $2$ monedas de Bs. 1, vas a tu bolsillo de al lado (las Decenas, donde tienes $5$ billetes de Bs. 10), **sacas $1$ billete** y lo cambias por $10$ monedas de Bs. 1.',
        'Por eso ocurren **dos cosas al mismo tiempo**: el vecino que prestó baja en $1$ (de $5$ pasa a $4$), y tu columna recibe $+10$ (de $2$ pasa a $12$). No desapareció dinero ni apareció magia: solo **cambiaste un billete grande por monedas sueltas** para poder pagar $12 - 7 = 5$.'
      ]
    },
    interactiveVisualKey: 'BORROW_SUBTRACTION',
    comic: {
      mateoAsk: 'Profe, en 432 − 158, ¿cómo le resto 8 al 2 si el 2 es más pequeño?',
      profeExplain: '¡Le pides prestado 1 al vecino de la izquierda! El 3 baja a 2 y tu 2 recibe +10, volviéndose 12.',
      mateoAha: '¡Ah! Ahora 12 − 8 = 4. Solo debo recordar que el vecino bajó en 1.'
    },
    visualDiagramUrl: buildColumnMathRecipe(432, 158, '-', { showAnswer: true }),
    visualDiagramCaption: 'Cuando el número de arriba es menor, el vecino de la izquierda presta 1 (+10 a tu columna).',
    detailedSteps: [
      {
        badge: '1️⃣ Unidades (Derecha)',
        title: '$2 < 8 \\Rightarrow$ pide 1 al vecino $3$',
        detail: 'El $3$ queda en **$2$** y el $2$ se vuelve **$12$**. Restas $12 - 8 = \\mathbf{4}$.'
      },
      {
        badge: '2️⃣ Decenas (Centro)',
        title: '$2 < 5 \\Rightarrow$ pide 1 al vecino $4$',
        detail: 'El $4$ queda en **$3$** y el $2$ se vuelve **$12$**. Restas $12 - 5 = \\mathbf{7}$.'
      },
      {
        badge: '3️⃣ Centenas (Izquierda)',
        title: '$3 - 1 = 2$',
        detail: '¡Listo! El resultado es **$274$**. Comprueba: $274 + 158 = 432$.'
      }
    ],
    progressiveExamples: [
      {
        level: 'BASICO',
        title: 'Resta con un préstamo',
        problemLatex: 'Calcula $64 - 29$.',
        stepsLatex: [
          'Unidades: $4 < 9$, pide 1 al $6$. El $6$ baja a $5$ y el $4$ sube a $14$.',
          'Restamos: $14 - 9 = 5$ y $5 - 2 = 3$.'
        ],
        finalAnswerLatex: '$35$'
      },
      {
        level: 'EXAMEN',
        title: 'Resta con doble préstamo',
        problemLatex: 'Calcula $432 - 158$.',
        stepsLatex: [
          'Unidades: $2 < 8$, pide al $3$ (baja a $2$) $\\Rightarrow 12 - 8 = 4$.',
          'Decenas: $2 < 5$, pide al $4$ (baja a $3$) $\\Rightarrow 12 - 5 = 7$.',
          'Centenas: $3 - 1 = 2$.'
        ],
        finalAnswerLatex: '$274$'
      }
    ],
    trapComparison: {
      wrongTitle: 'Error típico: Restar "al revés" (8 − 2 = 6)',
      wrongLatex: '432 - 158 \\rightarrow \\text{restar } 8 - 2 = 6 \\text{ (Incorrecto)}',
      rightTitle: 'Forma correcta: Pedir prestado +10 al vecino',
      rightLatex: '12 - 8 = 4 \\text{ (y el vecino baja 1)} \\Rightarrow 274',
      whyItHappens:
        'Para evitar pedir prestado, nuestro cerebro voltea los números. Siempre resta ARRIBA menos ABAJO.'
    },
    miniCheck: {
      prompt: '⚡ Prueba rápida (sin nota): En $52 - 17$, el $5$ presta 1 al $2$. ¿En qué números se convierten?',
      options: ['El 5 baja a 4 y el 2 sube a 12', 'El 5 sigue en 5 y el 2 sube a 12', 'Se resta 7 − 2 = 5'],
      correctIndex: 0,
      successFeedback: '¡Exacto! El vecino 5 baja a 4 y el 2 recibe +10 para volverse 12.',
      retryFeedback: '¡Ojo! El vecino que presta SIEMPRE baja en 1 (5→4) y tu columna suma +10 (2→12).'
    },
    funSuccessMessages: [
      '¡Préstamo perfecto! Ya dominas pedir prestado al vecino.',
      '¡Genial! No olvidaste bajarle 1 al vecino.',
      '¡Súper bien! Tu resta vertical está impecable.'
    ],
    funErrorMessages: [
      '¡Casi! Revisa si le bajaste 1 al vecino que prestó:',
      '¡No pasa nada! Recuerda: si el de arriba es menor, suma +10 y baja 1 al vecino:'
    ]
  },

  'tema-mat-bas-resta': {
    topicId: 'tema-mat-bas-resta',
    realWorldHook:
      'Cuando pagas con un billete redondo de Bs. 100 o Bs. 200 (lleno de ceros), pedir prestado columna por columna suele causar errores. El Truco Ninja (−1) elimina todos los ceros de golpe.',
    deepExplanation: {
      title: '¿Por qué funciona el Truco Ninja de bajar 1 a ambos números?',
      paragraphs: [
        'Restar significa **medir la distancia** entre dos números. Imagina que estás en el escalón $500$ y tu amigo en el escalón $168$: la distancia entre ustedes es $500 - 168$.',
        'Si **los dos** bajan exactamente $1$ escalón al mismo tiempo (tú bajas a $499$ y tu amigo baja a $167$), ¡la distancia entre ustedes sigue siendo exactamente la misma!',
        'La magia es que $499$ está lleno de **nueves** ($9$), y ningún dígito de abajo es mayor que $9$. Así restas $499 - 167 = 332$ directo, **sin pedir prestado ni una sola vez**.'
      ]
    },
    comic: {
      mateoAsk: 'Profe, siempre me confundo al restar 500 − 168 con tantos ceros…',
      profeExplain: '¡Truco Ninja! Bájale 1 a los dos números: 500 pasa a 499 y 168 pasa a 167. ¡Ya no hay ceros!',
      mateoAha: '¡Increíble! 499 − 167 se resta directo sin prestar nada: ¡332!'
    },
    visualDiagramUrl: buildColumnMathRecipe(500, 168, '-', { showAnswer: true, trick: true }),
    visualDiagramCaption: 'Bajar 1 a ambos números elimina todos los ceros y da el mismo resultado.',
    detailedSteps: [
      {
        badge: '1️⃣ Baja 1 a ambos',
        title: '$500 \\rightarrow 499$ y $168 \\rightarrow 167$',
        detail: '¡Adiós ceros! Ahora todos los números de arriba son grandes.'
      },
      {
        badge: '2️⃣ Resta directo',
        title: '$9-7=2$ · $9-6=3$ · $4-1=3$',
        detail: 'Resta columna por columna sin prestar nada → **$332$**.'
      },
      {
        badge: '3️⃣ Comprueba',
        title: '$332 + 168 = 500$',
        detail: 'Si al sumar vuelve a dar $500$, ¡tu resta está 100% perfecta!'
      }
    ],
    progressiveExamples: [
      {
        level: 'BASICO',
        title: 'Resta con ceros usando Truco Ninja',
        problemLatex: 'Calcula $300 - 142$.',
        stepsLatex: [
          'Bajamos $1$ a ambos: $300 \\to 299$ y $142 \\to 141$.',
          'Restamos directo: $299 - 141 = 158$.'
        ],
        finalAnswerLatex: '$158$'
      },
      {
        level: 'EXAMEN',
        title: 'Billete grande con triple cero',
        problemLatex: 'Calcula $1000 - 364$.',
        stepsLatex: [
          'Bajamos $1$ a ambos: $1000 \\to 999$ y $364 \\to 363$.',
          'Restamos columna por columna: $9-3=6$, $9-6=3$, $9-3=6$.'
        ],
        finalAnswerLatex: '$636$'
      }
    ],
    trapComparison: {
      wrongTitle: 'Error típico: Bajar 1 solo al número de arriba',
      wrongLatex: '500 - 168 \\rightarrow 499 - 168 = 331 \\text{ (Incorrecto)}',
      rightTitle: 'Forma correcta: Bajar 1 a LOS DOS números',
      rightLatex: '500 - 168 = 499 - 167 = 332',
      whyItHappens:
        'Si solo cambias el de arriba, alteras la diferencia. Al bajar 1 a ambos, la distancia entre ellos no cambia.'
    },
    miniCheck: {
      prompt: '⚡ Prueba rápida (sin nota): Con el Truco Ninja (−1 a ambos), $600 - 245$ se vuelve:',
      options: ['599 − 244', '599 − 245', '601 − 244'],
      correctIndex: 0,
      successFeedback: '¡Perfecto! Le bajaste 1 a los dos (600→599 y 245→244).',
      retryFeedback: '¡Ojo! Recuerda bajarle 1 a LOS DOS números para que no cambie el resultado.'
    },
    funSuccessMessages: [
      '¡Truco Ninja perfecto!',
      '¡Esos ceros ya son pan comido!',
      '¡Excelente resta!'
    ],
    funErrorMessages: [
      '¡Ups! Los ceros intentaron engañarte. Usa el truco de bajar 1 a ambos:',
      '¡Casi! Comprueba sumando tu respuesta con el número de abajo:'
    ]
  },

  'tema-mat-bas-suma-resta-prob': {
    topicId: 'tema-mat-bas-suma-resta-prob',
    realWorldHook:
      'En el recreo o en el mercado siempre haces dos pasos sin darte cuenta: primero sumas todo lo que llevas en tu bolsa y luego restas al billete con el que pagas.',
    deepExplanation: {
      title: '¿Cómo saber si hay que sumar, restar o hacer las dos cosas?',
      paragraphs: [
        'Lee el problema como si fuera una película: primero pregúntate **qué está pasando**. Si estás juntando cosas que compraste o ganaste, ese paso es una **suma**.',
        'Después lee con mucha atención **la pregunta final**: si te piden *"¿cuánto cambio te devuelven?"*, *"¿cuánto falta?"* o *"¿cuánto te queda?"*, entonces necesitas una **resta** usando el total que ya sumaste.',
        'El secreto para no fallar nunca es **ordenar en Paso 1 y Paso 2** antes de hacer cuentas, y al final revisar que tu respuesta responda exactamente a la pregunta.'
      ]
    },
    comic: {
      mateoAsk: 'Llevé Bs. 100 y compré algo de Bs. 24 y otro de Bs. 18… ¿sumo o resto?',
      profeExplain: '¡Fácil! Primero SUMAS lo que compras (24 + 18 = 42 Bs). Luego RESTAS a tu billete (100 − 42 = 58 Bs).',
      mateoAha: '¡Claro! Primero sumo mi carrito y al final resto al billete.'
    },
    visualDiagramUrl:
      'svg://bar-chart?bars=Compra1(Bs24):24,Compra2(Bs18):18,Gastado(Bs42):42,Cambio(Bs58):58&title=FERIA+CON+BILLETE+DE+BS+100',
    visualDiagramCaption: 'Paso 1: sumas tus compras (24 + 18 = 42 Bs). Paso 2: restas a Bs. 100 → Bs. 58 de cambio.',
    detailedSteps: [
      {
        badge: '1️⃣ Suma tus compras',
        title: '$24 + 18 = 42$ Bs',
        detail: 'Junta primero todo lo que vas a pagar en la tienda.'
      },
      {
        badge: '2️⃣ Resta al billete',
        title: '$100 - 42$',
        detail: 'Usa el Truco Ninja: $99 - 41 = 58$ Bs.'
      },
      {
        badge: '3️⃣ Responde lo pedido',
        title: 'Cambio = Bs. $58$',
        detail: 'Fíjate siempre si piden el **total gastado** o el **cambio**.'
      }
    ],
    progressiveExamples: [
      {
        level: 'BASICO',
        title: 'Calcular el cambio de una compra',
        problemLatex: 'Compras un cuaderno de Bs. $15$ y un lápiz de Bs. $7$. Pagas con Bs. $50$. ¿Cuánto cambio recibes?',
        stepsLatex: [
          'Total gastado: $15 + 7 = 22$ Bs.',
          'Cambio: $50 - 22 = 28$ Bs.'
        ],
        finalAnswerLatex: 'Bs. $28$'
      },
      {
        level: 'EXAMEN',
        title: 'Problema de dos pasos con ahorro',
        problemLatex: 'Tenías Bs. $85$, te regalan Bs. $35$, y luego gastas Bs. $48$ en una mochila. ¿Cuánto te queda?',
        stepsLatex: [
          'Primero sumamos lo que tienes en total: $85 + 35 = 120$ Bs.',
          'Restamos el gasto: $120 - 48 = 72$ Bs.'
        ],
        finalAnswerLatex: 'Bs. $72$'
      }
    ],
    trapComparison: {
      wrongTitle: 'Error típico: Responder el total gastado en vez del cambio',
      wrongLatex: '24 + 18 = 42 \\Rightarrow \\text{Respuesta: 42 Bs (faltó restar de 100)}',
      rightTitle: 'Forma correcta: Leer la pregunta final (¿piden gasto o cambio?)',
      rightLatex: '100 - (24 + 18) = 100 - 42 = 58\\text{ Bs}',
      whyItHappens:
        'Al terminar el primer cálculo nos emocionamos y olvidamos el segundo paso del problema.'
    },
    miniCheck: {
      prompt: '⚡ Prueba rápida (sin nota): Compras algo de Bs. 12 y otro de Bs. 8. Pagas con Bs. 50. ¿Cuánto cambio te dan?',
      options: ['Bs. 20', 'Bs. 30', 'Bs. 38'],
      correctIndex: 1,
      successFeedback: '¡Exacto! Gastaste 20 Bs y tu cambio es 50 − 20 = Bs. 30.',
      retryFeedback: '¡Casi! Primero suma 12 + 8 = 20 (gastado), luego réstalo de 50.'
    },
    funSuccessMessages: [
      '¡Perfecto! Ya nadie te da mal el cambio.',
      '¡Súper claro! Elegiste bien qué sumar y qué restar.',
      '¡Crack en problemas de la vida real!'
    ],
    funErrorMessages: [
      '¡Ups! Revisa si la pregunta pedía lo gastado o el cambio sobrante:',
      '¡Buen intento! Separa el problema en 2 pasitos (primero suma, luego resta):'
    ]
  }
};
