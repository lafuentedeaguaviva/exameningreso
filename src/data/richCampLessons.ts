import { buildColumnMathRecipe } from '../domain/services/svgDiagramResolver';

export interface RichLessonStep {
  readonly badge: string;
  readonly title: string;
  readonly detail: string;
}

export interface RichLessonMiniCheck {
  readonly prompt: string;
  readonly options: ReadonlyArray<string>;
  readonly correctIndex: number;
  readonly successFeedback: string;
  readonly retryFeedback: string;
}

export interface RichCampLessonContent {
  readonly topicId: string;
  readonly comic: {
    readonly mateoAsk: string;
    readonly profeExplain: string;
    readonly mateoAha: string;
  };
  readonly visualDiagramUrl?: string;
  readonly visualDiagramCaption?: string;
  readonly detailedSteps: ReadonlyArray<RichLessonStep>;
  readonly miniCheck: RichLessonMiniCheck;
  readonly funSuccessMessages: ReadonlyArray<string>;
  readonly funErrorMessages: ReadonlyArray<string>;
}

/**
 * Lecciones ultra-claras (Campamento 1: Suma y Resta) con lenguaje sencillo,
 * tableros verticales C·D·U y 1 idea corta por paso.
 */
export const RICH_CAMP_LESSONS: Record<string, RichCampLessonContent> = {
  'tema-mat-bas-suma': {
    topicId: 'tema-mat-bas-suma',
    comic: {
      mateoAsk: 'Profe, sumé 8 + 7 y me salió 15… ¿pongo el 15 completo abajo?',
      profeExplain: '¡No! Solo cabe 1 número por columna. Dejas el 5 abajo y subes el +1 arriba de la columna de al lado.',
      mateoAha: '¡Qué fácil! El de atrás se queda abajo y el 1 sube arriba.'
    },
    visualDiagramUrl: buildColumnMathRecipe(268, 157, '+', { showAnswer: true }),
    visualDiagramCaption: 'Suma siempre en vertical, de derecha (U) hacia izquierda (C).',
    detailedSteps: [
      {
        badge: '1️⃣ Derecha (U)',
        title: '$8 + 7 = 15$',
        detail: 'Pones el **$5$** abajo y subes el **$+1$** rojo a la columna del medio.'
      },
      {
        badge: '2️⃣ Medio (D)',
        title: '$6 + 5 + 1 = 12$',
        detail: 'Pones el **$2$** abajo y subes el **$+1$** rojo a la izquierda.'
      },
      {
        badge: '3️⃣ Izquierda (C)',
        title: '$2 + 1 + 1 = 4$',
        detail: '¡Listo! La respuesta es **$425$**.'
      }
    ],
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
    comic: {
      mateoAsk: 'Llevé Bs. 100 y compré algo de Bs. 24 y otro de Bs. 18… ¿sumo o resto?',
      profeExplain: '¡Fácil! Primero SUMAS lo que compras (24 + 18 = 42 Bs). Luego RESTAS a tu billete (100 − 42 = 58 Bs).',
      mateoAha: '¡Claro! Primero sumo mi carrito y al final resto al billete.'
    },
    visualDiagramUrl: buildColumnMathRecipe(100, 42, '-', { showAnswer: true, trick: true }),
    visualDiagramCaption: 'Paso 1: sumas tus compras (42 Bs). Paso 2: restas a Bs. 100 → Bs. 58 de cambio.',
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
