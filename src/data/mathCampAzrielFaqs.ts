import type { PredefinedTutorQuestion } from '../domain/services/socraticFaqTutorService';

export interface MathCampFaqEntry {
  readonly campId: string;
  readonly topicPrefixes: ReadonlyArray<string>;
  readonly faqs: ReadonlyArray<PredefinedTutorQuestion>;
}

/**
 * Banco semilla local de 57 dudas frecuentes (3 por cada uno de los 19 campamentos de Matemáticas)
 * para el Ayudante Socrático Azriel ($0 tokens IA).
 */
export const MATH_CAMP_AZRIEL_FAQS: ReadonlyArray<MathCampFaqEntry> = [
  {
    campId: 'camp-mat-basicas',
    topicPrefixes: ['tema-mat-bas-', 'lab-mat-bas-'],
    faqs: [
      {
        id: 'azriel-bas-1',
        label: '¿Por qué el 1 que llevo va en la columna de al lado?',
        category: 'ANALOGIA',
        keywords: ['llevo', 'acarreo', 'columna', 'decena', 'arriba'],
        answerMarkdown:
          'Porque cada columna solo acepta dígitos del **0 al 9**.\n\nCuando juntas **10 monedas de Bs 1**, las cambias por **1 billete de Bs 10** y ese billete se muda a la casa de las decenas (la columna izquierda).',
        tipText: 'Anota siempre el +1 arriba de la columna vecina para no olvidarlo al sumar.'
      },
      {
        id: 'azriel-bas-2',
        label: '¿El Truco Ninja (-1) siempre funciona en restas con ceros?',
        category: 'TRUCO',
        keywords: ['truco', 'ninja', 'ceros', '100', '500', '1000'],
        answerMarkdown:
          '¡Sí! Restar **1** tanto al número de arriba como al de abajo no cambia la distancia entre ellos.\n\nEjemplo:\n$500 - 168$\n$= 499 - 167$\n$= 332$\n\n¡Cero préstamos y el mismo resultado!',
        tipText: 'Úsalo cuando el número de arriba termina en varios ceros (100, 500, 1000).'
      },
      {
        id: 'azriel-bas-3',
        label: '¿Cómo sé si mi resta quedó bien sin usar calculadora?',
        category: 'SOLUCION',
        keywords: ['comprobar', 'verificar', 'resta', 'prueba', 'seguro'],
        answerMarkdown:
          'Usa la **prueba de la suma**: suma tu resultado + el número que restaste.\n\nSi vuelve a darte el número de arriba, ¡tu resta está 100% perfecta!',
        tipText: 'Comprobar te toma 5 segundos y evita errores de préstamo.'
      }
    ]
  },
  {
    campId: 'camp-mat-mult-div',
    topicPrefixes: ['tema-mat-mult-', 'lab-mat-mult-'],
    faqs: [
      {
        id: 'azriel-mult-1',
        label: '¿Por qué al multiplicar por la decena se deja un espacio o un cero?',
        category: 'ANALOGIA',
        keywords: ['espacio', 'cero', 'escalera', 'decena', 'segundo', 'renglon'],
        answerMarkdown:
          'Porque al multiplicar por la segunda cifra (por ejemplo el `3` de `36`), en realidad estás multiplicando por **30** (3 decenas).\n\nEse `0` a la derecha es el escalón que indica que el resultado son decenas.',
        tipText: 'Visualízalo como una escalera: cada nuevo renglón se corre un escalón a la izquierda.'
      },
      {
        id: 'azriel-mult-2',
        label: '¿Qué hago si al dividir el residuo me sale mayor que el divisor?',
        category: 'ERROR_ELEGIDO',
        keywords: ['residuo', 'sobra', 'mayor', 'divisor', 'division'],
        answerMarkdown:
          'Si el residuo es **mayor o igual** que el divisor, significa que todavía alcanzaba para repartir al menos 1 más.\n\nSube en 1 el número del cociente y vuelve a restar.',
        tipText: 'Regla de oro: siempre verifica que residuo < divisor.'
      },
      {
        id: 'azriel-mult-3',
        label: '¿Cuándo se escribe un 0 en medio del cociente al dividir?',
        category: 'SOLUCION',
        keywords: ['cero', 'cociente', 'bajar', 'alcanza', '612'],
        answerMarkdown:
          'Cuando bajas una cifra y **no alcanza** para el divisor, debes escribir **0** en el cociente antes de bajar la cifra siguiente.\n\nPor ejemplo, en $612 \\div 6$, el $1$ no alcanza para $6$, así que pones $0$ y recién bajas el $2$ para formar $12$: resultado $102$.',
        tipText: 'Comprueba siempre multiplicando: cociente × divisor + residuo = dividendo.'
      }
    ]
  },
  {
    campId: 'camp-mat-fracciones',
    topicPrefixes: ['tema-mat-frac-', 'lab-mat-fracciones-'],
    faqs: [
      {
        id: 'azriel-frac-1',
        label: '¿Por qué no puedo sumar los denominadores en una suma de fracciones?',
        category: 'ERROR_ELEGIDO',
        keywords: ['denominador', 'sumar', 'abajo', 'mariposa', 'heterogeneas'],
        answerMarkdown:
          'Porque el denominador es el **tamaño de la porción** (el apellido).\n\nSi sumas $\\frac{1}{2} + \\frac{1}{2}$ pizza, obtienes $\\frac{2}{2} = 1$ pizza entera, ¡no $\\frac{2}{4}$!',
        tipText: 'Solo sumas o restas numeradores cuando los denominadores ya son iguales.'
      },
      {
        id: 'azriel-frac-2',
        label: '¿Cuándo conviene usar Mariposa y cuándo MCM?',
        category: 'TRUCO',
        keywords: ['mariposa', 'mcm', 'cruzado', 'cuando', 'tres'],
        answerMarkdown:
          'Usa **Mariposa** cuando tengas solo **2 fracciones** con denominadores chicos.\n\nUsa **MCM** cuando tengas **3 o más fracciones** o denominadores grandes, para no trabajar con números gigantes.',
        tipText: 'Al final, recuerda siempre simplificar la fracción hasta hacerla irreducible.'
      },
      {
        id: 'azriel-frac-3',
        label: '¿Por qué al dividir fracciones se invierte la segunda fracción?',
        category: 'ANALOGIA',
        keywords: ['dividir', 'invertir', 'vuelta', 'multiplicar', 'cruzado'],
        answerMarkdown:
          'Dividir entre $\\frac{1}{2}$ es preguntar cuántas mitades caben en algo: ¡caben el **doble** ($\times 2$)!\n\nPor eso dividir por $\\frac{a}{b}$ equivale exactamente a multiplicar por su inverso $\\frac{b}{a}$.',
        tipText: 'Conserva la primera fracción, cambia ÷ por × e invierte solo la segunda.'
      }
    ]
  },
  {
    campId: 'camp-mat-decimales',
    topicPrefixes: ['tema-mat-dec-', 'lab-mat-decimales-'],
    faqs: [
      {
        id: 'azriel-dec-1',
        label: '¿Por qué 0.5 es mayor que 0.45 si 45 es más grande que 5?',
        category: 'ANALOGIA',
        keywords: ['mayor', 'comparar', 'ceros', '0.5', '0.45'],
        answerMarkdown:
          'Iguala la cantidad de cifras agregando ceros a la derecha:\n$0.5 = 0.50$ (50 centésimos).\n\nAhora compara:\n$0.50 > 0.45$ ✅.',
        tipText: 'Agregar ceros al final de la parte decimal nunca cambia el valor del número.'
      },
      {
        id: 'azriel-dec-2',
        label: '¿Cómo alineo los números para sumar o restar decimales?',
        category: 'SOLUCION',
        keywords: ['alinear', 'coma', 'suma', 'resta', 'huecos'],
        answerMarkdown:
          'La **coma manda**: coloca coma exactamente debajo de coma.\n\nSi quedan huecos a la derecha (como en $12.5 - 3.78$), rellénalos con ceros ($12.50 - 3.78$) antes de operar.',
        tipText: 'En multiplicación NO alineas la coma; la colocas al final contando los decimales totales.'
      },
      {
        id: 'azriel-dec-3',
        label: '¿Cómo divido cuando el divisor también tiene coma decimal?',
        category: 'TRUCO',
        keywords: ['dividir', 'divisor', 'coma', 'multiplicar', '10'],
        answerMarkdown:
          'Multiplica **ambos** números por 10, 100 o 1000 hasta quitar la coma del divisor.\n\nEjemplo:\n$7.5 \\div 1.5 \\rightarrow 75 \\div 15 = 5$.',
        tipText: 'Lo que corras la coma afuera (divisor), córrelo exactamente igual adentro (dividendo).'
      }
    ]
  },
  {
    campId: 'camp-mat-porcentajes',
    topicPrefixes: ['tema-mat-porc-', 'lab-mat-porcentajes-'],
    faqs: [
      {
        id: 'azriel-porc-1',
        label: '¿Por qué subir 20% y luego bajar 20% no vuelve al precio original?',
        category: 'ERROR_ELEGIDO',
        keywords: ['subir', 'bajar', 'variacion', 'mismo', 'precio'],
        answerMarkdown:
          'Porque el segundo porcentaje se calcula sobre un **nuevo total**.\n\nSi algo cuesta Bs 100:\nSubir 20% → Bs 120.\nBajar 20% de 120 → quitas Bs 24 → quedas en **Bs 96**.',
        tipText: 'Cada porcentaje depende de la base sobre la que se aplica.'
      },
      {
        id: 'azriel-porc-2',
        label: '¿Cómo calculo el precio original si ya me dieron el precio con descuento?',
        category: 'SOLUCION',
        keywords: ['original', '100%', 'inverso', 'descuento', 'dividir'],
        answerMarkdown:
          'Piensa qué porcentaje **sí pagaste**. Si hubo 20% de descuento, pagaste el $80\\% = 0.80$.\n\nDivide el precio rebajado entre $0.80$ para recuperar el 100% original.',
        tipText: 'Nunca sumes el 20% al precio ya rebajado; divide entre el porcentaje pagado.'
      },
      {
        id: 'azriel-porc-3',
        label: '¿Cómo saco el 15% o el 13% de IVA rápido en Bs.?',
        category: 'TRUCO',
        keywords: ['atajo', '10%', '15%', 'iva', '13%', 'mental'],
        answerMarkdown:
          'Para **10%**, corre la coma un lugar a la izquierda.\nPara **5%**, toma la mitad del 10%.\nSuma ambos para tener el **15%**.\n\nPara el **13% (IVA)**, multiplica el monto por $0.13$ (o saca $10\\% + 3 \\times 1\\%$).',
        tipText: 'El 10% y el 1% son tus llaves maestras para cualquier cálculo mental.'
      }
    ]
  },
  {
    campId: 'camp-mat-unidades',
    topicPrefixes: ['tema-mat-uni-', 'lab-mat-unidades-'],
    faqs: [
      {
        id: 'azriel-uni-1',
        label: '¿Cuándo multiplico y cuándo divido en la escalera métrica?',
        category: 'SOLUCION',
        keywords: ['multiplicar', 'dividir', 'escalera', 'bajar', 'subir'],
        answerMarkdown:
          'Si **bajas** de una unidad grande a una más chica (ej. `km` a `m`), **multiplicas** (habrá más unidades).\n\nSi **subes** de chica a grande (ej. `cm` a `m`), **divides**.',
        tipText: 'Cuenta los escalones: cada escalón es ×10 o ÷10 en longitud, masa y capacidad.'
      },
      {
        id: 'azriel-uni-2',
        label: '¿Por qué 1 m² son 10 000 cm² y no 100 cm²?',
        category: 'ANALOGIA',
        keywords: ['area', 'cuadrado', 'm2', 'cm2', '100'],
        answerMarkdown:
          'Porque un cuadrado de $1\\text{ m} \\times 1\\text{ m}$ mide $100\\text{ cm} \\times 100\\text{ cm} = 10\\,000\\text{ cm}^2$.\n\nPor eso en áreas cada escalón vale **×100** (2 ceros) y en volúmenes vale **×1000** (3 ceros).',
        tipText: 'Recuerda también que 1 dm³ equivale exactamente a 1 litro (L).'
      },
      {
        id: 'azriel-uni-3',
        label: '¿Por qué 2.5 horas NO son 2 h 50 min?',
        category: 'ERROR_ELEGIDO',
        keywords: ['horas', 'minutos', 'tiempo', 'sexagesimal', '60'],
        answerMarkdown:
          'Porque las horas funcionan en base **60**, no en base 100.\n\n$0.5\\text{ h} = 0.5 \\times 60 = 30\\text{ min}$, así que $2.5\\text{ h} = 2\\text{ h } 30\\text{ min}$.',
        tipText: 'Multiplica la parte decimal de la hora por 60 para pasarla a minutos.'
      }
    ]
  },
  {
    campId: 'camp-mat-regla-tres',
    topicPrefixes: ['tema-mat-r3-', 'lab-mat-regla-tres-'],
    faqs: [
      {
        id: 'azriel-r3-1',
        label: '¿Cómo sé rápido si una regla de tres es directa o inversa?',
        category: 'SOLUCION',
        keywords: ['directa', 'inversa', 'sentido', 'mas', 'menos'],
        answerMarkdown:
          'Haz la pregunta del sentido:\n- Si **más** de A produce **más** de B (ej. más cuadernos → más Bs.) = **Directa** (multiplicas en cruz).\n- Si **más** de A produce **menos** de B (ej. más obreros → menos días) = **Inversa** (multiplicas en línea).',
        tipText: 'Detente 5 segundos a responder "¿sube o baja?" antes de hacer cuentas.'
      },
      {
        id: 'azriel-r3-2',
        label: '¿Cómo resuelvo una regla de tres compuesta?',
        category: 'TRUCO',
        keywords: ['compuesta', 'tres', 'variables', 'columnas'],
        answerMarkdown:
          'Compara cada columna por separado contra la columna de la incógnita `x` para marcar si es **Directa (D)** o **Inversa (I)**.\n\nLuego arma una sola fracción despejando `x`.',
        tipText: 'Mantén siempre las mismas unidades en cada columna (ej. horas con horas).'
      },
      {
        id: 'azriel-r3-3',
        label: '¿Cómo reparto una cantidad en partes proporcionales?',
        category: 'ANALOGIA',
        keywords: ['reparto', 'proporcional', 'indice', 'escala'],
        answerMarkdown:
          'Calcula primero cuánto vale **1 parte** ($k = \\text{Total} \\div \\text{Suma de partes}$).\n\nLuego multiplica ese valor $k$ por lo que le toca a cada persona.',
        tipText: 'Comprueba al final sumando todas las partes: debe darte el total exacto.'
      }
    ]
  },
  {
    campId: 'camp-mat-aritmetica',
    topicPrefixes: ['tema-mat-ari-', 'lab-mat-aritmetica-'],
    faqs: [
      {
        id: 'azriel-ari-1',
        label: '¿Por qué -3 - 5 da -8 y no +8?',
        category: 'ERROR_ELEGIDO',
        keywords: ['signos', 'negativos', 'menos', 'deuda', 'sumar'],
        answerMarkdown:
          'La regla "menos por menos = más" aplica **solo** al multiplicar o dividir.\n\nEn $-3 - 5$ estás juntando dos deudas: debes Bs 3 y luego debes Bs 5 → en total debes Bs 8 ($-8$).',
        tipText: 'Signos iguales se suman y conservan su signo; signos distintos se restan.'
      },
      {
        id: 'azriel-ari-2',
        label: '¿Cuál es la diferencia entre (-3)² y -3²?',
        category: 'ERROR_ELEGIDO',
        keywords: ['parentesis', 'potencia', 'negativo', 'cuadrado'],
        answerMarkdown:
          'En $(-3)^2$ el exponente afecta también al signo: $(-3)(-3) = +9$.\n\nEn $-3^2$ el signo menos está afuera: $-(3 \\cdot 3) = -9$.',
        tipText: 'Si la base negativa no tiene paréntesis, el signo menos se queda esperando afuera.'
      },
      {
        id: 'azriel-ari-3',
        label: '¿Qué orden sigo en PEMDAS cuando hay multiplicación y división juntas?',
        category: 'SOLUCION',
        keywords: ['pemdas', 'orden', 'jerarquia', 'izquierda', 'derecha'],
        answerMarkdown:
          'Multiplicación y división tienen el **mismo nivel** de prioridad.\n\nCuando aparecen juntas, resuélvelas siempre de **izquierda a derecha** (igual que suma y resta).',
        tipText: 'Paréntesis → Exponentes → Mult/Div → Suma/Resta.'
      }
    ]
  },
  {
    campId: 'camp-mat-algebra',
    topicPrefixes: ['tema-mat-alg-', 'lab-mat-algebra-'],
    faqs: [
      {
        id: 'azriel-alg-1',
        label: '¿Por qué x + x es 2x y no x²?',
        category: 'ANALOGIA',
        keywords: ['semejantes', 'sumar', 'multiplicar', 'x2', '2x'],
        answerMarkdown:
          'Al **sumar** cuentas cuántas cajas iguales tienes: 1 caja $x$ + 1 caja $x$ = 2 cajas ($2x$).\n\nSolo al **multiplicar** $x \\cdot x$ se suman los exponentes y aparece $x^2$.',
        tipText: 'Para sumar o restar términos, la letra y el exponente deben ser idénticos.'
      },
      {
        id: 'azriel-alg-2',
        label: '¿Qué hace un signo menos delante de un paréntesis?',
        category: 'SOLUCION',
        keywords: ['parentesis', 'menos', 'cambiar', 'signo', 'polinomio'],
        answerMarkdown:
          'Multiplica por $-1$ a **todos** los términos de adentro: les cambia el signo.\n\nEjemplo:\n$-(2x^2 - 5x) = -2x^2 + 5x$.',
        tipText: 'Revisa término por término al quitar el paréntesis; no cambies solo el primero.'
      },
      {
        id: 'azriel-alg-3',
        label: '¿Por qué cualquier número distinto de cero elevado a 0 da 1?',
        category: 'TRUCO',
        keywords: ['exponente', 'cero', 'potencia', 'uno', 'x0'],
        answerMarkdown:
          'Por la regla de división de potencias:\n$\\frac{x^3}{x^3} = x^{3-3} = x^0$.\n\nY como cualquier número dividido entre sí mismo es $1$, entonces $x^0 = 1$.',
        tipText: 'Cuidado: $2x^0 = 2(1) = 2$, pero $(2x)^0 = 1$.'
      }
    ]
  },
  {
    campId: 'camp-mat-factorizacion',
    topicPrefixes: ['tema-mat-fac-', 'lab-mat-factorizacion-'],
    faqs: [
      {
        id: 'azriel-fac-1',
        label: '¿Por qué (x + 3)² NO es x² + 9?',
        category: 'ERROR_ELEGIDO',
        keywords: ['binomio', 'cuadrado', 'doble', 'producto', '2ab'],
        answerMarkdown:
          'Porque $(x+3)^2$ significa $(x+3)(x+3)$.\n\nAl multiplicar todos con todos aparece el término central $2(x)(3) = 6x$:\n$(x+3)^2 = x^2 + 6x + 9$.',
        tipText: 'Nunca olvides el doble producto del primero por el segundo: 2ab.'
      },
      {
        id: 'azriel-fac-2',
        label: '¿Cómo sé qué signos van en los paréntesis de x² + bx + c?',
        category: 'SOLUCION',
        keywords: ['trinomio', 'signos', 'parentesis', 'factorizar'],
        answerMarkdown:
          'El primer paréntesis lleva el signo de $b$.\n\nEl segundo paréntesis lleva el producto de los signos de $b$ y $c$.\nAdemás: si $c$ es positivo ambos signos son iguales; si $c$ es negativo uno es $+$ y otro $-$.',
        tipText: 'Comprueba siempre multiplicando mentalmente los dos números: producto = c, suma = b.'
      },
      {
        id: 'azriel-fac-3',
        label: '¿Cómo decido qué método de factorización usar primero?',
        category: 'TRUCO',
        keywords: ['metodo', 'factor', 'comun', 'diferencia', 'aspa'],
        answerMarkdown:
          'Sigue este orden:\n1. ¿Hay **Factor Común**?\n2. Si son **2 términos** restándose → **Diferencia de Cuadrados**.\n3. Si son **3 términos** → **Trinomio** ($x^2+bx+c$ o **Aspa Simple**).',
        tipText: 'Sacar el factor común primero casi siempre vuelve el resto facilísimo.'
      }
    ]
  },
  {
    campId: 'camp-mat-factorizacion-2',
    topicPrefixes: ['tema-mat-factorizacion', 'tema-mat-fac-aspa', 'tema-mat-fac-cubos', 'tema-mat-fac-ruffini', 'lab-mat-factorizacion-2-'],
    faqs: [
      {
        id: 'azriel-fac2-1',
        label: '¿Cómo recuerdo los signos en Suma y Diferencia de Cubos?',
        category: 'TRUCO',
        keywords: ['cubos', 'signos', 'mop', 'suma', 'diferencia'],
        answerMarkdown:
          'Usa el truco **MOP** (Mismo · Opuesto · Positivo):\n- En $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$\n- En $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$',
        tipText: 'En cubos NO va un 2 en el término central: es solo ab.'
      },
      {
        id: 'azriel-fac2-2',
        label: 'En Aspa Simple, ¿cómo leo los paréntesis al final?',
        category: 'ERROR_ELEGIDO',
        keywords: ['aspa', 'simple', 'diagonal', 'horizontal', 'trinomio'],
        answerMarkdown:
          'Compruebas multiplicando en **diagonal (X)** para sumar el término central $bx$, pero al escribir los factores los lees en **línea recta horizontal**.',
        tipText: 'Ejemplo: 2x² + 5x + 2 = (2x + 1)(x + 2).'
      },
      {
        id: 'azriel-fac2-3',
        label: '¿Qué hago si falta un término (como x²) al usar Ruffini?',
        category: 'SOLUCION',
        keywords: ['ruffini', 'cero', 'falta', 'termino', 'grado'],
        answerMarkdown:
          'Si falta un término (por ejemplo $x^3 - 7x + 6$), **rellena ese espacio con $0$** en la tabla: `[1, 0, -7, 6]`.\n\nCuando el resto da $0$ con $x = r$, el factor es $(x - r)$.',
        tipText: 'Prueba siempre primero con los divisores ±1, ±2, ±3 del último número.'
      }
    ]
  },
  {
    campId: 'camp-mat-ecuaciones',
    topicPrefixes: ['tema-mat-ec-', 'lab-mat-ecuaciones-'],
    faqs: [
      {
        id: 'azriel-ec-1',
        label: '¿Por qué cambia la flecha de la inecuación al dividir por un negativo?',
        category: 'ANALOGIA',
        keywords: ['inecuacion', 'voltea', 'negativo', 'desigualdad', 'signo'],
        answerMarkdown:
          'Piensa en dos números: $2 < 5$.\n\nSi multiplicas ambos por $-1$, se vuelven $-2$ y $-5$. Como $-2$ está más a la derecha que $-5$, ahora $-2 > -5$. ¡El orden se invirtió!',
        tipText: 'Al multiplicar o dividir por un número negativo, voltea siempre < por > (y ≤ por ≥).'
      },
      {
        id: 'azriel-ec-2',
        label: '¿Cómo elimino las fracciones en una ecuación sin complicarme?',
        category: 'TRUCO',
        keywords: ['fracciones', 'mcm', 'denominadores', 'ecuacion'],
        answerMarkdown:
          'Calcula el **MCM** de todos los denominadores y multiplica **toda la ecuación** (izquierda y derecha, incluidos los enteros) por ese MCM.\n\nEn un paso desaparecen todas las fracciones.',
        tipText: 'No olvides multiplicar también los términos que no tenían denominador.'
      },
      {
        id: 'azriel-ec-3',
        label: '¿Qué pasa si en la fórmula cuadrática sale un número negativo dentro de la raíz?',
        category: 'SOLUCION',
        keywords: ['discriminante', 'raiz', 'negativo', 'cuadratica', 'soluciones'],
        answerMarkdown:
          'Si $b^2 - 4ac < 0$, la ecuación **no tiene soluciones en los números reales** (en el plano cartesiano la parábola no corta al eje X).',
        tipText: 'Si el discriminante es 0 tiene 1 solución; si es > 0 tiene 2 soluciones reales.'
      }
    ]
  },
  {
    campId: 'camp-mat-sistemas',
    topicPrefixes: ['tema-mat-sis-', 'lab-mat-sistemas-'],
    faqs: [
      {
        id: 'azriel-sis-1',
        label: '¿Cuál método es mejor: reducción, sustitución o igualación?',
        category: 'TRUCO',
        keywords: ['reduccion', 'sustitucion', 'igualacion', 'metodo', 'mejor'],
        answerMarkdown:
          'Todos dan exactamente la misma respuesta:\n- **Reducción:** ideal si ves coeficientes opuestos (como $+y$ y $-y$).\n- **Sustitución:** ideal si una letra ya viene despejada ($y = 2x + 1$).\n- **Igualación:** útil cuando despejaste la misma letra en ambas.',
        tipText: 'Elige el que te ahorre más pasos según la forma del sistema.'
      },
      {
        id: 'azriel-sis-2',
        label: '¿Cómo planteo las dos ecuaciones de un problema con palabras?',
        category: 'SOLUCION',
        keywords: ['plantear', 'problema', 'palabras', 'incognitas', 'monedas'],
        answerMarkdown:
          '1. Nombra las dos cosas que buscas ($x$ e $y$).\n2. Escribe una ecuación con la **cantidad total** ($x + y = \\text{total}$).\n3. Escribe la segunda ecuación con el **valor o dinero** (ej. $10x + 20y = \\text{Bs total}$).',
        tipText: 'Comprueba tus valores finales reemplazándolos en las dos condiciones del enunciado.'
      },
      {
        id: 'azriel-sis-3',
        label: '¿Qué significa gráficamente resolver un sistema 2×2?',
        category: 'ANALOGIA',
        keywords: ['grafica', 'cruce', 'rectas', 'interseccion', 'punto'],
        answerMarkdown:
          'Cada ecuación representa una **recta** en el plano.\n\nLa solución $(x, y)$ es el **punto exacto donde ambas rectas se cruzan**.',
        tipText: 'Si son paralelas no se cruzan (sin solución); si son la misma recta hay infinitas.'
      }
    ]
  },
  {
    campId: 'camp-mat-geometria',
    topicPrefixes: ['tema-mat-geo-', 'lab-mat-geometria-2d'],
    faqs: [
      {
        id: 'azriel-geo-1',
        label: '¿Cuándo sumo y cuándo resto en el Teorema de Pitágoras?',
        category: 'SOLUCION',
        keywords: ['pitagoras', 'sumar', 'restar', 'hipotenusa', 'cateto'],
        answerMarkdown:
          '- Si buscas la **hipotenusa** $c$ (el lado largo frente a 90°): **sumas** ($c = \\sqrt{a^2 + b^2}$).\n- Si buscas un **cateto**: **restas** ($a = \\sqrt{c^2 - b^2}$).',
        tipText: 'La hipotenusa siempre es mayor que cualquiera de los dos catetos.'
      },
      {
        id: 'azriel-geo-2',
        label: '¿Cómo no confundir 2πr con πr² en el círculo?',
        category: 'ANALOGIA',
        keywords: ['circulo', 'circunferencia', 'perimetro', 'area', 'radio'],
        answerMarkdown:
          'Mira el exponente del radio:\n- $2\\pi r$ tiene $r^1$ → mide **longitud** (borde/cerca, en $\\text{cm}$).\n- $\\pi r^2$ tiene $r^2$ → mide **área** (superficie interior, en $\\text{cm}^2$).',
        tipText: 'Si te dan el diámetro, divídelo entre 2 para hallar el radio antes de calcular.'
      },
      {
        id: 'azriel-geo-3',
        label: '¿Cómo calculo un área sombreada?',
        category: 'TRUCO',
        keywords: ['sombreada', 'area', 'restar', 'figura', 'hueco'],
        answerMarkdown:
          'Calcula el área de la **figura grande completa** y réstale el área de la **figura blanca (hueco)** de adentro.',
        tipText: 'Dibuja por separado ambas figuras para no confundir medidas.'
      }
    ]
  },
  {
    campId: 'camp-mat-geo-espacio',
    topicPrefixes: ['tema-mat-geo3d-', 'lab-mat-geometria-3d'],
    faqs: [
      {
        id: 'azriel-3d-1',
        label: '¿Por qué el cono y la pirámide se dividen entre 3 y el cilindro no?',
        category: 'ANALOGIA',
        keywords: ['cono', 'piramide', 'tercio', 'cilindro', 'volumen'],
        answerMarkdown:
          'Si llenas de agua un cono y la vacías en un cilindro de la misma base y altura, necesitas exactamente **3 conos** para llenar el cilindro.\n\nPor eso todo sólido que termina en punta lleva $\\frac{1}{3}$ adelante.',
        tipText: 'Cilindro/Prisma: Base × altura. Cono/Pirámide: (Base × altura) ÷ 3.'
      },
      {
        id: 'azriel-3d-2',
        label: '¿Cómo paso un volumen de cm³ a litros?',
        category: 'TRUCO',
        keywords: ['litros', 'cm3', 'dm3', 'capacidad', '1000'],
        answerMarkdown:
          'Recuerda esta equivalencia clave:\n$1\\text{ litro} = 1\\,000\\text{ cm}^3 = 1\\text{ dm}^3$.\n\nAsí que solo divide los $\\text{cm}^3$ entre $1\\,000$.',
        tipText: 'Y si tu volumen está en m³, multiplica por 1 000 para pasarlo a litros.'
      },
      {
        id: 'azriel-3d-3',
        label: '¿Cuál es la diferencia entre área superficial y volumen?',
        category: 'SOLUCION',
        keywords: ['superficial', 'volumen', 'pintura', 'agua', 'cajas'],
        answerMarkdown:
          '- **Área superficial ($\text{cm}^2$):** cuánto papel necesitas para **forrar** o pintar la caja por fuera.\n- **Volumen ($\text{cm}^3$):** cuánta agua o material **cabe adentro**.',
        tipText: 'Las unidades cuadradas (²) son para área; las cúbicas (³) son para volumen.'
      }
    ]
  },
  {
    campId: 'camp-mat-estadistica',
    topicPrefixes: ['tema-mat-est-', 'lab-mat-estadistica-'],
    faqs: [
      {
        id: 'azriel-est-1',
        label: '¿Qué hago si al buscar la mediana quedan dos números en el centro?',
        category: 'SOLUCION',
        keywords: ['mediana', 'par', 'dos', 'centro', 'ordenar'],
        answerMarkdown:
          'Primero **ordena** los datos de menor a mayor.\n\nSi la cantidad de datos es par, toma los **dos números centrales** y calcula su promedio (súmalos y divide entre 2).',
        tipText: 'Jamás busques la mediana sin haber ordenado la lista antes.'
      },
      {
        id: 'azriel-est-2',
        label: '¿Qué pasa si ningún número se repite al buscar la moda?',
        category: 'ANALOGIA',
        keywords: ['moda', 'repite', 'ninguno', 'amodal', 'bimodal'],
        answerMarkdown:
          'Si todos los datos aparecen una sola vez, el conjunto **no tiene moda** (es amodal).\n\nSi hay dos datos empatados con la mayor frecuencia, se llama **bimodal**.',
        tipText: 'La moda es simplemente el dato más popular.'
      },
      {
        id: 'azriel-est-3',
        label: '¿Puede una probabilidad ser mayor que 1 o mayor que 100%?',
        category: 'ERROR_ELEGIDO',
        keywords: ['probabilidad', 'mayor', 'uno', 'favorables', 'totales'],
        answerMarkdown:
          '¡Nunca! En $P = \\frac{\\text{casos favorables}}{\\text{casos totales}}$, los favorables nunca superan al total.\n\nToda probabilidad está siempre entre **0** (imposible) y **1** (100% seguro).',
        tipText: 'Si te sale > 1, revisa si pusiste los casos totales arriba por error.'
      }
    ]
  },
  {
    campId: 'camp-mat-trigonometria',
    topicPrefixes: ['tema-mat-trig-', 'lab-mat-trig1-'],
    faqs: [
      {
        id: 'azriel-trig-1',
        label: '¿Cómo sé cuál es el cateto opuesto y cuál el adyacente?',
        category: 'SOLUCION',
        keywords: ['opuesto', 'adyacente', 'hipotenusa', 'sohcahtoa', 'angulo'],
        answerMarkdown:
          'Párate en el ángulo que te pide el problema:\n- **Opuesto (CO):** es el lado que miras de frente (no toca al ángulo).\n- **Adyacente (CA):** es el cateto que toca al ángulo.\n- **Hipotenusa (H):** siempre está frente al ángulo de 90°.',
        tipText: 'Usa SOH-CAH-TOA: Sen=O/H, Cos=A/H, Tan=O/A.'
      },
      {
        id: 'azriel-trig-2',
        label: '¿Cómo recuerdo los valores de 30°, 45° y 60° sin memorizarlos a la fuerza?',
        category: 'TRUCO',
        keywords: ['notables', '30', '45', '60', 'tabla', 'raiz'],
        answerMarkdown:
          'Para el **seno** de 30°, 45°, 60°, pon $\\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}$.\n\nPara el **coseno**, ¡es exactamente al revés!: $\\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{1}}{2}$.',
        tipText: 'Y como tan = sen/cos, para 45° da 1.'
      },
      {
        id: 'azriel-trig-3',
        label: '¿Por qué el coseno es negativo en el segundo cuadrante?',
        category: 'ANALOGIA',
        keywords: ['cuadrante', 'signo', 'coseno', 'negativo', 'circulo'],
        answerMarkdown:
          'En el círculo unitario, $\\cos(\\theta)$ es la coordenada horizontal **$x$** y $\\text{sen}(\\theta)$ es la altura **$y$**.\n\nEn el Cuadrante II estás a la **izquierda** del origen ($x < 0$) y **arriba** ($y > 0$), por eso $\\cos < 0$ y $\\text{sen} > 0$.',
        tipText: 'Recuerda: "Todas Sin Tacos" (I: todas +, II: sen +, III: tan +, IV: cos +).'
      }
    ]
  },
  {
    campId: 'camp-mat-trig-2',
    topicPrefixes: ['tema-mat-trig2-', 'lab-mat-trig2-'],
    faqs: [
      {
        id: 'azriel-trig2-1',
        label: '¿Cómo decido rápido entre Ley de Senos y Ley de Cosenos?',
        category: 'TRUCO',
        keywords: ['ley', 'senos', 'cosenos', 'cuando', 'oblicuangulo'],
        answerMarkdown:
          '- **Ley de Senos:** cuando conoces una **pareja completa** (un lado y su ángulo de enfrente).\n- **Ley de Cosenos:** cuando conoces **2 lados y el ángulo en medio** (LAL) o los **3 lados** (LLL).',
        tipText: 'Dibuja el triángulo y marca los datos conocidos antes de elegir la ley.'
      },
      {
        id: 'azriel-trig2-2',
        label: '¿Por qué la Ley de Cosenos se parece tanto a Pitágoras?',
        category: 'ANALOGIA',
        keywords: ['pitagoras', 'cosenos', '90', 'formula'],
        answerMarkdown:
          'Porque $c^2 = a^2 + b^2 - 2ab\\cos(C)$ es un **Pitágoras generalizado**.\n\nCuando $C = 90^\\circ$, $\\cos(90^\\circ) = 0$, el término extra desaparece y queda exactamente $c^2 = a^2 + b^2$.',
        tipText: 'Si no recuerdas el signo en la Ley de Cosenos, recuerda que va restando: -2ab cos(C).'
      },
      {
        id: 'azriel-trig2-3',
        label: '¿Dónde se dibuja el ángulo de depresión?',
        category: 'ERROR_ELEGIDO',
        keywords: ['depresion', 'elevacion', 'horizontal', 'altura'],
        answerMarkdown:
          'Siempre entre la **línea horizontal** de los ojos del observador y la visual hacia abajo.\n\nPor ángulos alternos internos, ese ángulo de depresión es igual al ángulo de elevación desde el suelo.',
        tipText: 'Nunca midas la depresión contra la pared vertical del edificio.'
      }
    ]
  },
  {
    campId: 'camp-mat-funciones-log',
    topicPrefixes: ['tema-mat-fun-', 'lab-mat-funciones-'],
    faqs: [
      {
        id: 'azriel-fun-1',
        label: '¿Qué números están prohibidos en el dominio de una función?',
        category: 'SOLUCION',
        keywords: ['dominio', 'prohibido', 'cero', 'raiz', 'restriccion'],
        answerMarkdown:
          'Vigila dos reglas de oro:\n1. **Denominador ≠ 0:** nunca puedes dividir entre cero.\n2. **Raíz par ≥ 0:** lo que está dentro de una raíz cuadrada no puede ser negativo.',
        tipText: 'Si no hay fracciones con x abajo ni raíces pares, el dominio son todos los reales.'
      },
      {
        id: 'azriel-fun-2',
        label: '¿Cómo sé si el vértice de una parábola es máximo o mínimo?',
        category: 'ANALOGIA',
        keywords: ['vertice', 'parabola', 'maximo', 'minimo', 'concavidad'],
        answerMarkdown:
          'Mira el signo del coeficiente $a$ (el que acompaña a $x^2$):\n- Si $a > 0$, la parábola sonríe ($\\cup$) y el vértice es un **mínimo**.\n- Si $a < 0$, está triste ($\\cap$) y el vértice es un **máximo**.',
        tipText: 'Calcula primero x_v = -b/(2a) y luego evalúa f(x_v) para hallar y_v.'
      },
      {
        id: 'azriel-fun-3',
        label: '¿Por qué log(1) siempre es 0 en cualquier base?',
        category: 'TRUCO',
        keywords: ['logaritmo', 'uno', 'cero', 'base', 'exponente'],
        answerMarkdown:
          'Traduce $\\log_b(1) = x$ a potencia: $b^x = 1$.\n\nComo cualquier base positiva elevada a **0** da **1** ($b^0 = 1$), la respuesta siempre es $0$.',
        tipText: 'Lee todo logaritmo como: "¿a qué exponente elevo la base chiquita para obtener el número grande?".'
      }
    ]
  },
  {
    campId: 'camp-mat-logaritmos',
    topicPrefixes: ['tema-mat-log', 'lab-mat-logaritmos-'],
    faqs: [
      {
        id: 'azriel-log-1',
        label: '¿Qué número va arriba y cuál va abajo en el cambio de base?',
        category: 'TRUCO',
        keywords: ['cambio', 'base', 'log', 'ln', 'arriba', 'abajo'],
        answerMarkdown:
          'La **base** es el cimiento: siempre se queda **abajo**.\n$$\\log_b(N) = \\frac{\\log(N)}{\\log(b)}$$',
        tipText: 'Si no ves número en log, la base es 10. En ln, la base es e ≈ 2.718.'
      },
      {
        id: 'azriel-log-2',
        label: '¿Cómo resuelvo log₃(x) = 2 en dos pasos?',
        category: 'SOLUCION',
        keywords: ['ecuacion', 'logaritmica', 'despejar', 'exponencial'],
        answerMarkdown:
          'Convierte a potencia: la base $3$ empuja al $2$ como exponente.\n$$x = 3^2 = 9$$',
        tipText: 'Verifica siempre que el valor final cumpla x > 0.'
      },
      {
        id: 'azriel-log-3',
        label: '¿Por qué log(4) + log(2) NO es log(6)?',
        category: 'ERROR_ELEGIDO',
        keywords: ['propiedades', 'suma', 'producto', 'cociente', 'argumentos'],
        answerMarkdown:
          'Porque al **sumar** dos logaritmos de la misma base, sus argumentos se **multiplican**:\n$$\\log_2(4) + \\log_2(2) = \\log_2(4 \\times 2) = \\log_2(8) = 3$$',
        tipText: 'Suma → Multiplica · Resta → Divide · Potencia → Baja multiplicando.'
      }
    ]
  },
  {
    campId: 'camp-mat-finanzas',
    topicPrefixes: ['tema-mat-fin-', 'lab-mat-finanzas-'],
    faqs: [
      {
        id: 'azriel-fin-1',
        label: '¿Cómo sé qué oferta del supermercado conviene más en Bs.?',
        category: 'SOLUCION',
        keywords: ['oferta', 'precio', 'unitario', 'conviene', 'barato'],
        answerMarkdown:
          'Calcula el **precio unitario** dividiendo:\n$\\text{Precio en Bs.} \\div \\text{Cantidad (unidades, gramos o mL)}$.\n\nEl que tenga el precio por unidad más bajo es la compra inteligente.',
        tipText: 'No te dejes llevar por el paquete más grande sin dividir primero.'
      },
      {
        id: 'azriel-fin-2',
        label: '¿Por qué debo pasar la tasa de porcentaje a decimal en interés simple?',
        category: 'SOLUCION',
        keywords: ['interes', 'simple', 'tasa', 'decimal', 'formula'],
        answerMarkdown:
          'Porque en $I = C \\cdot r \\cdot t$, un $6\\%$ significa $\\frac{6}{100} = 0.06$.\n\nSi multiplicaras por $6$ sin dividir entre $100$, estarías calculando el $600\\%$ en vez del $6\\%$.',
        tipText: 'Verifica también que la tasa (r) y el tiempo (t) estén en la misma unidad (ej. ambos anuales).'
      },
      {
        id: 'azriel-fin-3',
        label: '¿Qué es un gasto hormiga y cómo lo controlo?',
        category: 'ANALOGIA',
        keywords: ['gasto', 'hormiga', 'ahorro', 'presupuesto', 'bs'],
        answerMarkdown:
          'Son compras pequeñas diarias (dulces, refrescos, recargas extra) de Bs 5 o Bs 10 que parecen invisibles.\n\nSi gastas Bs 8 diarios en hormigas, en 30 días se van **Bs 240** sin darte cuenta.',
        tipText: 'Regla de oro del presupuesto: primero separa tu ahorro, luego organiza tus gastos.'
      }
    ]
  }
];

/**
 * Devuelve las 3 preguntas frecuentes locales de Azriel ($0 tokens)
 * correspondientes al tema o laboratorio de Matemáticas.
 */
export function getLocalMathCampAzrielFaqs(topicOrFamilyId: string): ReadonlyArray<PredefinedTutorQuestion> {
  const id = (topicOrFamilyId || '').toLowerCase();
  if (!id) return [];
  const entry = MATH_CAMP_AZRIEL_FAQS.find(item =>
    item.topicPrefixes.some(prefix => id.startsWith(prefix))
  );
  return entry ? entry.faqs : [];
}
