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
 * Lecciones modelo de alta calidad pedagógica (Campamento 1: Suma y Resta).
 * Diseñadas para replicar este mismo estándar en el resto de campamentos.
 */
export const RICH_CAMP_LESSONS: Record<string, RichCampLessonContent> = {
  'tema-mat-bas-suma': {
    topicId: 'tema-mat-bas-suma',
    comic: {
      mateoAsk: 'Profe, sumé 268 + 157 y en las unidades 8 + 7 me dio 15… ¿pongo el 15 entero ahí abajo?',
      profeExplain: '¡Buenísima pregunta! En cada columna solo cabe 1 dígito. Pon el 5 abajo y el 1 "viaja en ascensor" arriba de las decenas.',
      mateoAha: '¡Ahhh! ¡Ahora entiendo por qué se llama "llevar"! Cada 10 monedas se cambian por 1 billete en la columna vecina.'
    },
    visualDiagramUrl: buildColumnMathRecipe(268, 157, '+', { showAnswer: true }),
    visualDiagramCaption: 'Mira los +1 rojos arriba: así nunca te olvidas de sumarlos.',
    detailedSteps: [
      {
        badge: 'Paso 1 • Unidades (U)',
        title: 'Empieza siempre por la derecha',
        detail: 'Suma $8 + 7 = 15$. Escribes el $5$ en Unidades y subes el $+1$ rojo a las Decenas.'
      },
      {
        badge: 'Paso 2 • Decenas (D)',
        title: 'Suma las decenas + el 1 que llevaste',
        detail: 'Suma $6 + 5 = 11$, y agrega el $+1$ rojo: $11 + 1 = 12$. Escribes $2$ y subes $+1$ a las Centenas.'
      },
      {
        badge: 'Paso 3 • Centenas (C)',
        title: 'Cierra con la última columna',
        detail: 'Suma $2 + 1 = 3$, más el $+1$ rojo = $4$. ¡Resultado final: $425$!'
      }
    ],
    miniCheck: {
      prompt: '⚡ Calentamiento rápido (sin nota): Al sumar $47 + 28$, en las unidades haces $7 + 8 = 15$. ¿Qué número sube a las decenas?',
      options: ['Sube el 1', 'Sube el 5', 'No sube nada'],
      correctIndex: 0,
      successFeedback: '¡Exacto! El 5 se queda en unidades y el 1 sube a las decenas (4 + 2 + 1 = 7 → 75).',
      retryFeedback: '¡Casi! En el número 15, el 5 es la unidad (se queda abajo) y el 1 es la decena (sube arriba).'
    },
    funSuccessMessages: [
      '¡Boom! ¡Acarreo dominado como crack!',
      '¡Exacto! Ningún +1 se te escapó.',
      '¡Nivel ninja en sumas con llevadas!'
    ],
    funErrorMessages: [
      '¡Ups! Seguro un +1 travieso se escondió en las decenas. ¡Mira cómo era!',
      '¡Tranquilo! Hasta los genios olvidan una llevada a veces. Revisa el paso:'
    ]
  },

  'tema-mat-bas-resta': {
    topicId: 'tema-mat-bas-resta',
    comic: {
      mateoAsk: 'Profe, odio restar 500 − 168… hay demasiados ceros y siempre me enredo prestando.',
      profeExplain: '¡Te enseño el Truco Ninja! Réstale 1 a los dos números: 500 se vuelve 499 y 168 se vuelve 167. ¡Cero ceros y cero préstamos!',
      mateoAha: '¡QUÉ TRUCAZO! 499 − 167 se hace de golpe: 9−7=2, 9−6=3, 4−1=3 → ¡332 sin sufrir!'
    },
    visualDiagramUrl: buildColumnMathRecipe(500, 168, '-', { showAnswer: true, trick: true }),
    visualDiagramCaption: 'Si bajas 1 escalón a los dos números, la diferencia sigue siendo idéntica.',
    detailedSteps: [
      {
        badge: 'Paso 1 • Detecta los ceros',
        title: '¿El número de arriba es 400, 500, 600 o 1000?',
        detail: 'En vez de prestar de columna en columna, baja 1 a ambos números: $500 - 1 = 499$ y $168 - 1 = 167$.'
      },
      {
        badge: 'Paso 2 • Resta columna por columna',
        title: 'Ahora todos los dígitos de arriba son 9 (o grandes)',
        detail: 'Unidades: $9 - 7 = 2$ · Decenas: $9 - 6 = 3$ · Centenas: $4 - 1 = 3$.'
      },
      {
        badge: 'Paso 3 • Comprueba sumando',
        title: 'Prueba infalible de 3 segundos',
        detail: 'Suma tu respuesta con el número de abajo: $332 + 168 = 500$. ¡Si vuelve a dar $500$, está 100% perfecto!'
      }
    ],
    miniCheck: {
      prompt: '⚡ Calentamiento rápido (sin nota): Usando el Truco Ninja (−1 a ambos), ¿en qué resta facilísima se convierte $600 - 245$?',
      options: ['599 − 244', '599 − 245', '601 − 244'],
      correctIndex: 0,
      successFeedback: '¡Genial! Le restaste 1 a AMBOS (600→599 y 245→244) y ahora da 355 al instante.',
      retryFeedback: '¡Ojo! Para que el resultado no cambie, tienes que restar 1 a LOS DOS números.'
    },
    funSuccessMessages: [
      '¡Truco Ninja aplicado a la perfección!',
      '¡Esos ceros ya no te asustan!',
      '¡Brutal! Resta limpia y verificada.'
    ],
    funErrorMessages: [
      '¡Ups! Los ceros intentaron engañarte. Prueba bajar 1 a ambos números:',
      '¡Casi! Recuerda comprobar sumando tu respuesta con el número de abajo:'
    ]
  },

  'tema-mat-bas-suma-resta-prob': {
    topicId: 'tema-mat-bas-suma-resta-prob',
    comic: {
      mateoAsk: 'Fui a la feria con Bs. 100, compré un cuaderno de Bs. 24 y una regla de Bs. 18… ¿sumo todo o resto todo?',
      profeExplain: '¡Haces las dos cosas en orden! Primero SUMAS lo que compraste (24 + 18 = 42 Bs) y luego RESTAS al billete de 100 para saber tu cambio.',
      mateoAha: '¡Fácil! Primero sumo mi carrito de compras y al final se lo resto a mi billete.'
    },
    visualDiagramUrl: buildColumnMathRecipe(100, 42, '-', { showAnswer: true, trick: true }),
    visualDiagramCaption: 'Paso 1: sumas tus compras (42 Bs). Paso 2: restas al billete de 100 Bs (58 Bs de cambio).',
    detailedSteps: [
      {
        badge: 'Paso 1 • Suma tu carrito',
        title: 'Junta todos los precios que vas a pagar',
        detail: 'Ejemplo: cuaderno Bs. $24$ + regla Bs. $18$ = total gastado Bs. $42$.'
      },
      {
        badge: 'Paso 2 • Lee bien la pregunta final',
        title: '¿Pide "total gastado" o "cambio que sobra"?',
        detail: 'Si pide cuánto cambio recibes al pagar con Bs. $100$, ahora haces la resta: $100 - 42$.'
      },
      {
        badge: 'Paso 3 • Aplica el truco y verifica',
        title: 'Usa el Truco Ninja: $99 - 41 = 58$',
        detail: 'Comprueba: $58 + 42 = 100$ Bs. ¡Nunca te darán mal el cambio en la tienda!'
      }
    ],
    miniCheck: {
      prompt: '⚡ Calentamiento rápido (sin nota): Compras un jugo de Bs. 12 y una salteña de Bs. 8. Si pagas con un billete de Bs. 50, ¿cuánto cambio te devuelven?',
      options: ['Bs. 20', 'Bs. 30', 'Bs. 38'],
      correctIndex: 1,
      successFeedback: '¡Perfecto! Gastaste 12 + 8 = Bs. 20, y tu cambio es 50 − 20 = Bs. 30.',
      retryFeedback: '¡Casi! Primero suma 12 + 8 = 20 (lo que gastas), y luego réstalo de 50.'
    },
    funSuccessMessages: [
      '¡Excelente! Ya nadie te da mal el cambio.',
      '¡Súper claro! Elegiste las operaciones exactas.',
      '¡Crack total en problemas de la vida real!'
    ],
    funErrorMessages: [
      '¡Ups! Revisa si la pregunta pedía el total gastado o el cambio sobrante:',
      '¡Buen intento! Vamos a separar el problema en 2 pasitos simples:'
    ]
  }
};
