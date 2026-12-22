import {
  buildDecimalGridRecipe,
  buildMetricStairsRecipe,
  buildRuleOfThreeRecipe
} from './svgDiagramResolver';

export type MathAppliedTemplateId =
  // Campamento 1: Operaciones Básicas (Suma, Resta, Multiplicación y División)
  | 'BAS_SUMA_LLEVADAS'
  | 'BAS_RESTA_PRESTAMO'
  | 'BAS_MULTIPLICACION'
  | 'BAS_DIVISION_RESIDUO'
  | 'BAS_PROBLEMAS_4_OPS'
  // Campamento 2: Decimales, Fracciones y Porcentajes
  | 'DEC_VALOR_POSICIONAL'
  | 'DEC_SUMA_RESTA'
  | 'DEC_MULT_DIV'
  | 'DEC_FRAC_PORCENTAJE'
  | 'DEC_DESCUENTOS_IVA'
  // Campamento: Sistemas de Unidades y Conversiones
  | 'UNI_LONGITUD'
  | 'UNI_MASA_CAPACIDAD'
  | 'UNI_TIEMPO'
  | 'UNI_AREA_VOLUMEN'
  | 'UNI_INGLES_VELOCIDAD'
  // Campamento: Regla de Tres y Proporcionalidad
  | 'R3_RAZONES_PROPORCIONES'
  | 'R3_SIMPLE_DIRECTA'
  | 'R3_SIMPLE_INVERSA'
  | 'R3_COMPUESTA'
  | 'R3_REPARTO_ESCALAS';

export interface GeneratedMathAppliedOption {
  readonly id: string;
  readonly label: 'A' | 'B' | 'C' | 'D';
  readonly textLatex: string;
  readonly isCorrect: boolean;
  readonly explanationLatex: string;
}

export interface GeneratedMathAppliedQuestion {
  readonly id: string;
  readonly templateId: MathAppliedTemplateId;
  readonly questionLatex: string;
  readonly diagramImageUrl?: string;
  readonly options: ReadonlyArray<GeneratedMathAppliedOption>;
  readonly stepByStepSolution: string;
  readonly goldenRule: string;
  readonly lifelineHint: string;
}

interface RawChoice {
  readonly text: string;
  readonly isCorrect: boolean;
  readonly explanation: string;
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickOne<T>(arr: ReadonlyArray<T>): T {
  return arr[randInt(0, arr.length - 1)];
}

function formatNum(value: number, maxDecimals: number = 3): string {
  const fixed = Number(value.toFixed(maxDecimals));
  return String(fixed);
}

function shuffleChoices(
  choices: ReadonlyArray<RawChoice>,
  seedId: string
): ReadonlyArray<GeneratedMathAppliedOption> {
  const unique: RawChoice[] = [];
  const seen = new Set<string>();
  for (const c of choices) {
    if (!seen.has(c.text)) {
      seen.add(c.text);
      unique.push(c);
    }
  }
  while (unique.length < 4) {
    const fallbackText = `${randInt(11, 99)}`;
    if (!seen.has(fallbackText)) {
      seen.add(fallbackText);
      unique.push({
        text: fallbackText,
        isCorrect: false,
        explanation: 'Distractor numérico: revisa el orden de las operaciones o la posición de la coma.'
      });
    }
  }
  const pool = [...unique.slice(0, 4)];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const labels: ReadonlyArray<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
  return pool.map((c, idx) => ({
    id: `${seedId}-opt-${labels[idx]}`,
    label: labels[idx],
    textLatex: c.text,
    isCorrect: c.isCorrect,
    explanationLatex: c.explanation
  }));
}

export class MathAppliedCampGeneratorService {
  public static generateBatch(params: {
    readonly templateIds: ReadonlyArray<MathAppliedTemplateId>;
    readonly count: number;
  }): ReadonlyArray<GeneratedMathAppliedQuestion> {
    const pool = params.templateIds.length > 0 ? params.templateIds : (['DEC_VALOR_POSICIONAL'] as const);
    const results: GeneratedMathAppliedQuestion[] = [];
    for (let i = 0; i < params.count; i++) {
      const tpl = pool[i % pool.length];
      results.push(this.generateOne(tpl, i));
    }
    return results;
  }

  private static generateOne(
    templateId: MathAppliedTemplateId,
    index: number
  ): GeneratedMathAppliedQuestion {
    const uid = `mat-app-${templateId.toLowerCase()}-${Date.now()}-${index}-${randInt(100, 999)}`;

    switch (templateId) {
      case 'BAS_SUMA_LLEVADAS':
        return this.buildBasSumaLlevadas(uid);
      case 'BAS_RESTA_PRESTAMO':
        return this.buildBasRestaPrestamo(uid);
      case 'BAS_MULTIPLICACION':
        return this.buildBasMultiplicacion(uid);
      case 'BAS_DIVISION_RESIDUO':
        return this.buildBasDivisionResiduo(uid);
      case 'BAS_PROBLEMAS_4_OPS':
        return this.buildBasProblemas4Ops(uid);
      case 'DEC_VALOR_POSICIONAL':
        return this.buildDecValorPosicional(uid);
      case 'DEC_SUMA_RESTA':
        return this.buildDecSumaResta(uid);
      case 'DEC_MULT_DIV':
        return this.buildDecMultDiv(uid);
      case 'DEC_FRAC_PORCENTAJE':
        return this.buildDecFracPorcentaje(uid);
      case 'DEC_DESCUENTOS_IVA':
        return this.buildDecDescuentosIva(uid);
      case 'UNI_LONGITUD':
        return this.buildUniLongitud(uid);
      case 'UNI_MASA_CAPACIDAD':
        return this.buildUniMasaCapacidad(uid);
      case 'UNI_TIEMPO':
        return this.buildUniTiempo(uid);
      case 'UNI_AREA_VOLUMEN':
        return this.buildUniAreaVolumen(uid);
      case 'UNI_INGLES_VELOCIDAD':
        return this.buildUniInglesVelocidad(uid);
      case 'R3_RAZONES_PROPORCIONES':
        return this.buildR3RazonesProporciones(uid);
      case 'R3_SIMPLE_DIRECTA':
        return this.buildR3SimpleDirecta(uid);
      case 'R3_SIMPLE_INVERSA':
        return this.buildR3SimpleInversa(uid);
      case 'R3_COMPUESTA':
        return this.buildR3Compuesta(uid);
      case 'R3_REPARTO_ESCALAS':
        return this.buildR3RepartoEscalas(uid);
    }
  }

  // ==================== CAMPAMENTO 1: OPERACIONES BÁSICAS (+, −, ×, ÷) ====================

  private static buildBasSumaLlevadas(uid: string): GeneratedMathAppliedQuestion {
    const a = randInt(148, 489);
    const b = randInt(157, 398);
    const ans = a + b;
    const trapNoCarry = ans - 10;
    const trapExtraCarry = ans + 10;
    const trapMinus = Math.abs(a - b);

    return {
      id: uid,
      templateId: 'BAS_SUMA_LLEVADAS',
      questionLatex: `Resuelve la suma con llevadas:\n$$${a} + ${b}$$`,
      options: shuffleChoices(
        [
          {
            text: `$${ans}$`,
            isCorrect: true,
            explanation: `Correcto: sumando unidades, decenas y centenas con sus llevadas obtenemos $${ans}$.`
          },
          {
            text: `$${trapNoCarry}$`,
            isCorrect: false,
            explanation: `Olvidaste sumar 1 decena que llevabas de las unidades.`
          },
          {
            text: `$${trapExtraCarry}$`,
            isCorrect: false,
            explanation: `Sumaste una decena de más en la columna del medio.`
          },
          {
            text: `$${trapMinus}$`,
            isCorrect: false,
            explanation: `Restaste los números en lugar de sumarlos.`
          }
        ],
        uid
      ),
      stepByStepSolution: `1. Suma unidades con unidades (si pasa de 9, anota la unidad y lleva 1 a las decenas).\n2. Suma decenas + lo que llevabas.\n3. Suma centenas + lo que llevabas → $${a} + ${b} = ${ans}$.`,
      goldenRule: 'Siempre empieza sumando por la derecha (unidades) y nunca olvides anotar el 1 que llevas arriba.',
      lifelineHint: 'Abre el ✏️ Borrador y coloca los números uno debajo del otro alineados a la derecha.'
    };
  }

  private static buildBasRestaPrestamo(uid: string): GeneratedMathAppliedQuestion {
    const minuend = pickOne([400, 500, 600, 700, 800, 1000]);
    const subtrahend = randInt(124, minuend - 115);
    const ans = minuend - subtrahend;
    const trapNoBorrow = ans + 10;
    const trapWrongBorrow = ans + 100;
    const trapAdd = minuend + subtrahend;

    return {
      id: uid,
      templateId: 'BAS_RESTA_PRESTAMO',
      questionLatex: `Calcula esta resta con ceros (préstamo):\n$$${minuend} - ${subtrahend}$$`,
      options: shuffleChoices(
        [
          {
            text: `$${ans}$`,
            isCorrect: true,
            explanation: `Correcto: $${ans} + ${subtrahend} = ${minuend}$.`
          },
          {
            text: `$${trapNoBorrow}$`,
            isCorrect: false,
            explanation: `Trampa clásica con ceros: recuerda que el cero del medio se convierte en 9 al prestar 1.`
          },
          {
            text: `$${trapWrongBorrow}$`,
            isCorrect: false,
            explanation: `Olvidaste descontar el 1 que prestó la centena.`
          },
          {
            text: `$${trapAdd}$`,
            isCorrect: false,
            explanation: `Sumaste en lugar de restar.`
          }
        ],
        uid
      ),
      stepByStepSolution: `1. Truco rápido para restar a ceros: resta 1 a ambos números ($${minuend - 1} - ${subtrahend - 1}$) ¡y ya no hay que prestar!\n2. Resultado: $${ans}$.\n3. Verificación: $${ans} + ${subtrahend} = ${minuend}$.`,
      goldenRule: 'Truco mágico para restar a 500 o 1000: réstale 1 a ambos números (ej. 500−168 = 499−167) y resta sin prestar.',
      lifelineHint: `Prueba el truco: calcula ${minuend - 1} − ${subtrahend - 1} y te dará exactamente lo mismo.`
    };
  }

  private static buildBasMultiplicacion(uid: string): GeneratedMathAppliedQuestion {
    const a = randInt(12, 36);
    const b = pickOne([4, 6, 7, 8, 9, 12]);
    const ans = a * b;
    const trapOff = ans + a;
    const trapMinus = Math.max(1, ans - b);
    const trapAdd = a + b;

    return {
      id: uid,
      templateId: 'BAS_MULTIPLICACION',
      questionLatex: `Resuelve la multiplicación:\n$$${a} \\times ${b}$$`,
      options: shuffleChoices(
        [
          {
            text: `$${ans}$`,
            isCorrect: true,
            explanation: `Correcto: $${a} \\times ${b} = ${ans}$.`
          },
          {
            text: `$${trapOff}$`,
            isCorrect: false,
            explanation: `Multiplicaste por $${b + 1}$ en vez de $${b}$.`
          },
          {
            text: `$${trapMinus}$`,
            isCorrect: false,
            explanation: `Revisa las llevadas al multiplicar las decenas.`
          },
          {
            text: `$${trapAdd}$`,
            isCorrect: false,
            explanation: `Sumaste los factores en lugar de multiplicarlos.`
          }
        ],
        uid
      ),
      stepByStepSolution: `1. Descompón $${a} = ${Math.floor(a / 10) * 10} + ${a % 10}$.\n2. Multiplica cada parte por $${b}$: $${Math.floor(a / 10) * 10 * b} + ${(a % 10) * b} = ${ans}$.`,
      goldenRule: 'Para multiplicar mentalmente, descompón en decenas y unidades: $24 \\times 6 = (20\\times 6) + (4\\times 6)$.',
      lifelineHint: `Multiplica primero ${Math.floor(a / 10) * 10} × ${b} y súmale ${a % 10} × ${b}.`
    };
  }

  private static buildBasDivisionResiduo(uid: string): GeneratedMathAppliedQuestion {
    const divisor = pickOne([4, 5, 6, 7, 8, 9]);
    const quotient = randInt(6, 15);
    const remainder = randInt(0, divisor - 1);
    const dividend = divisor * quotient + remainder;

    if (remainder === 0) {
      return {
        id: uid,
        templateId: 'BAS_DIVISION_RESIDUO',
        questionLatex: `Resuelve la división exacta:\n$$${dividend} \\div ${divisor}$$`,
        options: shuffleChoices(
          [
            {
              text: `$${quotient}$`,
              isCorrect: true,
              explanation: `Correcto: $${quotient} \\times ${divisor} = ${dividend}$.`
            },
            {
              text: `$${quotient + 1}$`,
              isCorrect: false,
              explanation: `$${quotient + 1} \\times ${divisor} = ${(quotient + 1) * divisor}$ (se pasa de $${dividend}$).`
            },
            {
              text: `$${Math.max(1, quotient - 1)}$`,
              isCorrect: false,
              explanation: `$${Math.max(1, quotient - 1)} \\times ${divisor} = ${Math.max(1, quotient - 1) * divisor}$ (le falta).`
            },
            {
              text: `$${quotient + 2}$`,
              isCorrect: false,
              explanation: `Revisa la tabla del $${divisor}$.`
            }
          ],
          uid
        ),
        stepByStepSolution: `1. Buscamos qué número multiplicado por $${divisor}$ da exactamente $${dividend}$.\n2. $${quotient} \\times ${divisor} = ${dividend}$ → resultado: $${quotient}$.`,
        goldenRule: 'Prueba de la división: $\\text{Dividendo} = \\text{Divisor} \\times \\text{Cociente} + \\text{Residuo}$.',
        lifelineHint: `Multiplica cada opción por ${divisor} hasta que te dé exactamente ${dividend}.`
      };
    }

    return {
      id: uid,
      templateId: 'BAS_DIVISION_RESIDUO',
      questionLatex: `Al repartir **${dividend} caramelos** en partes iguales entre **${divisor} niños**, ¿cuántos caramelos recibe cada niño y cuántos **sobran (residuo)**?`,
      options: shuffleChoices(
        [
          {
            text: `${quotient} cada uno y sobran ${remainder}`,
            isCorrect: true,
            explanation: `Correcto: $${divisor} \\times ${quotient} = ${divisor * quotient}$, y $${dividend} - ${divisor * quotient} = ${remainder}$ de residuo.`
          },
          {
            text: `${quotient} cada uno y sobra ${remainder === 1 ? 2 : 1}`,
            isCorrect: false,
            explanation: `El cociente está bien, pero vuelve a restar $${dividend} - ${divisor * quotient}$.`
          },
          {
            text: `${quotient + 1} cada uno y sobran ${remainder}`,
            isCorrect: false,
            explanation: `$${divisor} \\times ${quotient + 1} = ${divisor * (quotient + 1)}$, se pasa de ${dividend}.`
          },
          {
            text: `${Math.max(1, quotient - 1)} cada uno y sobran ${remainder + divisor}`,
            isCorrect: false,
            explanation: `El residuo nunca puede ser mayor o igual que el divisor (${divisor}).`
          }
        ],
        uid
      ),
      stepByStepSolution: `1. Buscamos el múltiplo de $${divisor}$ más cercano a $${dividend}$ sin pasarse: $${divisor} \\times ${quotient} = ${divisor * quotient}$.\n2. Restamos para hallar el residuo: $${dividend} - ${divisor * quotient} = ${remainder}$.`,
      goldenRule: 'El residuo SIEMPRE debe ser menor que el divisor ($r < d$).',
      lifelineHint: `Calcula ${divisor} × ${quotient} y mira cuánto falta para llegar a ${dividend}.`
    };
  }

  private static buildBasProblemas4Ops(uid: string): GeneratedMathAppliedQuestion {
    const unitPrice = pickOne([12, 15, 18, 25]);
    const qty = pickOne([3, 4, 5]);
    const totalCost = unitPrice * qty;
    const paidWith = totalCost < 100 ? 100 : 200;
    const change = paidWith - totalCost;

    return {
      id: uid,
      templateId: 'BAS_PROBLEMAS_4_OPS',
      questionLatex: `Compras **${qty} libros** a **Bs. ${unitPrice}** cada uno y pagas con un billete de **Bs. ${paidWith}**. ¿Cuánto cambio te deben devolver?`,
      options: shuffleChoices(
        [
          {
            text: `Bs. $${change}$`,
            isCorrect: true,
            explanation: `Correcto: gastas $${qty} \\times ${unitPrice} = \\text{Bs. } ${totalCost}$, y tu cambio es $${paidWith} - ${totalCost} = \\text{Bs. } ${change}$.`
          },
          {
            text: `Bs. $${totalCost}$`,
            isCorrect: false,
            explanation: `Bs. ${totalCost} es lo que cuesta tu compra, pero la pregunta pide cuánto CAMBIO te devuelven.`
          },
          {
            text: `Bs. $${paidWith - unitPrice}$`,
            isCorrect: false,
            explanation: `Solo cobraste 1 libro en vez de multiplicar por ${qty} libros.`
          },
          {
            text: `Bs. $${change + 10}$`,
            isCorrect: false,
            explanation: `Revisa la resta con préstamo: $${paidWith} - ${totalCost} = ${change}$.`
          }
        ],
        uid
      ),
      stepByStepSolution: `1. Paso 1 (Multiplicación): costo total = $${qty} \\times ${unitPrice} = ${totalCost}$ Bs.\n2. Paso 2 (Resta): cambio = $${paidWith} - ${totalCost} = ${change}$ Bs.`,
      goldenRule: 'En problemas cotidianos: (1) multiplica para hallar el total gastado, (2) resta al billete con el que pagas.',
      lifelineHint: `Primero calcula cuánto cuestan los ${qty} libros juntos (${qty} × ${unitPrice}) y réstalo de ${paidWith}.`
    };
  }

  // ==================== CAMPAMENTO 2: DECIMALES, FRACCIONES Y PORCENTAJES ====================

  private static buildDecValorPosicional(uid: string): GeneratedMathAppliedQuestion {
    const filled = pickOne([7, 15, 24, 35, 42, 58, 63, 75, 84, 90]);
    const decimalStr = (filled / 100).toFixed(2);
    const wrongTenths = filled < 10 ? `0.${filled}` : `${filled}.0`;
    const wrongThousandths = (filled / 1000).toFixed(3);
    const wrongComplement = ((100 - filled) / 100).toFixed(2);

    return {
      id: uid,
      templateId: 'DEC_VALOR_POSICIONAL',
      questionLatex: `Observa la cuadrícula de **100 centésimas**. Si hay **${filled} cuadritos pintados**, ¿qué número decimal representa la parte sombreada?`,
      diagramImageUrl: buildDecimalGridRecipe(filled, '¿Decimal?'),
      options: shuffleChoices(
        [
          {
            text: `$${decimalStr}$`,
            isCorrect: true,
            explanation: `Correcto: ${filled} de 100 centésimas se escribe $${filled}/100 = ${decimalStr}$.`
          },
          {
            text: `$${wrongTenths}$`,
            isCorrect: false,
            explanation: `Cuidado con el valor posicional: el primer lugar tras la coma son décimas (filas de 10), no centésimas.`
          },
          {
            text: `$${wrongThousandths}$`,
            isCorrect: false,
            explanation: `Ese número representa milésimas ($/1000$), pero el tablero tiene 100 cuadritos.`
          },
          {
            text: `$${wrongComplement}$`,
            isCorrect: false,
            explanation: `Ese valor corresponde a la parte SIN pintar ($100 - ${filled} = ${100 - filled}$).`
          }
        ],
        uid
      ),
      stepByStepSolution: `1. Total de cuadritos del tablero = $100$.\n2. Cuadritos pintados = $${filled}$.\n3. Dividimos entre 100 corriendo la coma 2 lugares a la izquierda: $${filled} \\div 100 = ${decimalStr}$.`,
      goldenRule: 'Centésimas = 2 cifras después de la coma (dividir entre 100).',
      lifelineHint: 'Cuenta cuántos cuadritos están pintados y corre la coma 2 espacios hacia la izquierda.'
    };
  }

  private static buildDecSumaResta(uid: string): GeneratedMathAppliedQuestion {
    const isAdd = randInt(0, 1) === 1;
    const aInt = randInt(4, 18);
    const aDec = pickOne([2, 5, 7, 8]);
    const bInt = randInt(1, Math.max(2, aInt - 2));
    const bDec = pickOne([15, 25, 35, 45, 75]);
    const a = Number(`${aInt}.${aDec}`);
    const b = Number(`${bInt}.${bDec}`);
    const ans = isAdd ? Number((a + b).toFixed(2)) : Number((a - b).toFixed(2));
    const opSymbol = isAdd ? '+' : '-';

    // Trampa clásica: no alinear la coma (sumar aDec como centésimas)
    const unalignedA = aInt + aDec / 100;
    const trapUnaligned = isAdd
      ? Number((unalignedA + b).toFixed(2))
      : Number(Math.abs(unalignedA - b).toFixed(2));
    const trapOffByOne = Number((ans + 1).toFixed(2));
    const trapOpposite = isAdd
      ? Number(Math.abs(a - b).toFixed(2))
      : Number((a + b).toFixed(2));

    return {
      id: uid,
      templateId: 'DEC_SUMA_RESTA',
      questionLatex: `Calcula alineando correctamente la coma decimal:\n$$${a.toFixed(1)} ${opSymbol} ${b.toFixed(2)}$$`,
      options: shuffleChoices(
        [
          {
            text: `$${ans.toFixed(2)}$`,
            isCorrect: true,
            explanation: `Correcto: completamos con cero ($${a.toFixed(2)} ${opSymbol} ${b.toFixed(2)} = ${ans.toFixed(2)}$).`
          },
          {
            text: `$${trapUnaligned.toFixed(2)}$`,
            isCorrect: false,
            explanation: `Trampa clásica: pusiste el ${aDec} en las centésimas en vez de completar $${a.toFixed(1)} = ${a.toFixed(2)}$.`
          },
          {
            text: `$${trapOffByOne.toFixed(2)}$`,
            isCorrect: false,
            explanation: `Revisa el acarreo (lo que llevas o prestas) al pasar por la coma decimal.`
          },
          {
            text: `$${trapOpposite.toFixed(2)}$`,
            isCorrect: false,
            explanation: `Aplicaste la operación contraria (${isAdd ? 'restaste' : 'sumaste'}).`
          }
        ],
        uid
      ),
      stepByStepSolution: `1. Igualamos la cantidad de cifras decimales agregando un cero al final: $${a.toFixed(1)} = ${a.toFixed(2)}$.\n2. Alineamos coma debajo de coma:\n$$${a.toFixed(2)} ${opSymbol} ${b.toFixed(2)} = ${ans.toFixed(2)}$$`,
      goldenRule: 'En suma y resta de decimales, la coma SIEMPRE va en columna; rellena huecos con ceros.',
      lifelineHint: `Escribe ${a.toFixed(1)} como ${a.toFixed(2)} antes de operar.`
    };
  }

  private static buildDecMultDiv(uid: string): GeneratedMathAppliedQuestion {
    const isMult = randInt(0, 1) === 1;
    if (isMult) {
      const a = pickOne([0.4, 0.6, 0.8, 1.2, 1.5, 2.5]);
      const b = pickOne([0.2, 0.3, 0.5, 0.4]);
      const ans = Number((a * b).toFixed(2));
      const trapCommaRight = Number((ans * 10).toFixed(2));
      const trapCommaLeft = Number((ans / 10).toFixed(3));
      const trapSum = Number((a + b).toFixed(2));

      return {
        id: uid,
        templateId: 'DEC_MULT_DIV',
        questionLatex: `Resuelve la multiplicación de decimales:\n$$${a} \\times ${b}$$`,
        options: shuffleChoices(
          [
            {
              text: `$${formatNum(ans, 2)}$`,
              isCorrect: true,
              explanation: `Correcto: multiplicamos como enteros y contamos 2 lugares decimales en total → $${formatNum(ans, 2)}$.`
            },
            {
              text: `$${formatNum(trapCommaRight, 2)}$`,
              isCorrect: false,
              explanation: `Olvidaste contar una cifra decimal: ambos factores tienen 1 decimal ($1 + 1 = 2$ decimales).`
            },
            {
              text: `$${formatNum(trapCommaLeft, 3)}$`,
              isCorrect: false,
              explanation: `Corriste la coma un lugar de más hacia la izquierda.`
            },
            {
              text: `$${formatNum(trapSum, 2)}$`,
              isCorrect: false,
              explanation: `Sumaste los números en lugar de multiplicarlos.`
            }
          ],
          uid
        ),
        stepByStepSolution: `1. Multiplicamos ignorando la coma: $${Math.round(a * 10)} \\times ${Math.round(b * 10)} = ${Math.round(a * 10) * Math.round(b * 10)}$.\n2. Contamos decimales: $1 + 1 = 2$ lugares.\n3. Colocamos la coma: $${formatNum(ans, 2)}$.`,
        goldenRule: 'Multiplica como enteros y al final suma la cantidad de cifras decimales de ambos factores.',
        lifelineHint: `Multiplica ${Math.round(a * 10)} × ${Math.round(b * 10)} y luego corre la coma 2 lugares a la izquierda.`
      };
    }

    // División con divisor decimal exacto
    const divisor = pickOne([0.2, 0.4, 0.5, 0.25]);
    const quotient = pickOne([6, 8, 12, 15, 20]);
    const dividend = Number((divisor * quotient).toFixed(2));

    return {
      id: uid,
      templateId: 'DEC_MULT_DIV',
      questionLatex: `Resuelve la división con divisor decimal:\n$$${formatNum(dividend, 2)} \\div ${divisor}$$`,
      options: shuffleChoices(
        [
          {
            text: `$${quotient}$`,
            isCorrect: true,
            explanation: `Correcto: multiplicando ambos por 100 (o 10), eliminamos la coma del divisor y obtenemos $${quotient}$.`
          },
          {
            text: `$${formatNum(quotient / 10, 2)}$`,
            isCorrect: false,
            explanation: `Al dividir entre un número menor que 1 (como $${divisor}$), el resultado se hace MÁS GRANDE, no más pequeño.`
          },
          {
            text: `$${quotient * 10}$`,
            isCorrect: false,
            explanation: `Multiplicaste el dividendo por 10 una vez de más.`
          },
          {
            text: `$${formatNum(dividend * divisor, 2)}$`,
            isCorrect: false,
            explanation: `Multiplicaste en lugar de dividir.`
          }
        ],
        uid
      ),
      stepByStepSolution: `1. Eliminamos la coma del divisor corriendo ambos números los mismos lugares a la derecha.\n2. Verificamos: $${quotient} \\times ${divisor} = ${formatNum(dividend, 2)}$.\n3. Resultado: $${quotient}$.`,
      goldenRule: 'Para dividir entre un decimal, corre la coma a la derecha en AMBOS números la misma cantidad de lugares.',
      lifelineHint: `Piensa: ¿qué número multiplicado por ${divisor} te da ${formatNum(dividend, 2)}?`
    };
  }

  private static buildDecFracPorcentaje(uid: string): GeneratedMathAppliedQuestion {
    const bank: ReadonlyArray<{ frac: string; dec: string; pct: number }> = [
      { frac: '1/4', dec: '0.25', pct: 25 },
      { frac: '3/4', dec: '0.75', pct: 75 },
      { frac: '1/5', dec: '0.20', pct: 20 },
      { frac: '2/5', dec: '0.40', pct: 40 },
      { frac: '3/5', dec: '0.60', pct: 60 },
      { frac: '4/5', dec: '0.80', pct: 80 },
      { frac: '1/2', dec: '0.50', pct: 50 },
      { frac: '3/10', dec: '0.30', pct: 30 }
    ];
    const item = pickOne(bank);
    const wrongPct1 = Math.max(5, 100 - item.pct);
    const wrongPct2 = Math.min(95, item.pct + 10);
    const wrongPct3 = Math.max(5, Math.round(item.pct / 2));

    return {
      id: uid,
      templateId: 'DEC_FRAC_PORCENTAJE',
      questionLatex: `¿A qué porcentaje equivale la fracción $\\frac{${item.frac.split('/')[0]}}{${item.frac.split('/')[1]}}$ (o el decimal $${item.dec}$)?`,
      diagramImageUrl: buildDecimalGridRecipe(item.pct, `${item.frac} = ? %`),
      options: shuffleChoices(
        [
          {
            text: `$${item.pct}\\%$`,
            isCorrect: true,
            explanation: `Correcto: $${item.frac} = ${item.dec} = ${item.dec} \\times 100\\% = ${item.pct}\\%$.`
          },
          {
            text: `$${wrongPct1}\\%$`,
            isCorrect: false,
            explanation: `Ese es el porcentaje que FALTA para llegar a 100%.`
          },
          {
            text: `$${wrongPct2}\\%$`,
            isCorrect: false,
            explanation: `Divide el numerador entre el denominador y multiplica por 100.`
          },
          {
            text: `$${wrongPct3}\\%$`,
            isCorrect: false,
            explanation: `Error de cálculo: revisa cuántos cuadritos de 100 están pintados.`
          }
        ],
        uid
      ),
      stepByStepSolution: `1. Dividimos numerador entre denominador: $${item.frac} = ${item.dec}$.\n2. Multiplicamos por 100 para pasar a porcentaje: $${item.dec} \\times 100 = ${item.pct}\\%$.`,
      goldenRule: 'Fracción → Decimal (divides) → Porcentaje (multiplicas × 100).',
      lifelineHint: 'Cuenta cuántos cuadritos de 100 están pintados en el gráfico.'
    };
  }

  private static buildDecDescuentosIva(uid: string): GeneratedMathAppliedQuestion {
    const price = pickOne([80, 120, 150, 200, 250, 300, 400]);
    const pct = pickOne([10, 15, 20, 25, 30]);
    const discount = (price * pct) / 100;
    const finalPrice = price - discount;

    return {
      id: uid,
      templateId: 'DEC_DESCUENTOS_IVA',
      questionLatex: `Una mochila escolar cuesta **Bs. ${price}** y en feria vacacional tiene un **${pct}% de descuento**. ¿Cuánto pagarás finalmente?`,
      options: shuffleChoices(
        [
          {
            text: `Bs. $${finalPrice}$`,
            isCorrect: true,
            explanation: `Correcto: el ${pct}% de ${price} es Bs. ${discount}, y $${price} - ${discount} = \\text{Bs. } ${finalPrice}$.`
          },
          {
            text: `Bs. $${discount}$`,
            isCorrect: false,
            explanation: `Trampa clásica: Bs. ${discount} es SOLO lo que te descuentan, no el precio final a pagar.`
          },
          {
            text: `Bs. $${price - pct}$`,
            isCorrect: false,
            explanation: `No puedes restar el porcentaje como si fueran bolivianos (${price} - ${pct}).`
          },
          {
            text: `Bs. $${price + discount}$`,
            isCorrect: false,
            explanation: `Sumaste el porcentaje (recargo) en vez de restarlo (descuento).`
          }
        ],
        uid
      ),
      stepByStepSolution: `1. Calculamos el descuento: $${price} \\times \\frac{${pct}}{100} = ${discount}$ Bs.\n2. Restamos al precio original: $${price} - ${discount} = ${finalPrice}$ Bs.\n(Atajo: paga directamente el $${100 - pct}\\%$ → $${price} \\times ${(100 - pct) / 100} = ${finalPrice}$ Bs.)`,
      goldenRule: 'Precio con descuento = Precio × (1 − %/100). ¡No confundas el descuento con el precio final!',
      lifelineHint: `Calcula primero cuánto es el ${pct}% de ${price} y luego réstalo de ${price}.`
    };
  }

  // ==================== CAMPAMENTO 6: SISTEMAS DE UNIDADES Y CONVERSIONES ====================

  private static buildUniLongitud(uid: string): GeneratedMathAppliedQuestion {
    const scenarios = [
      { val: 2.5, from: 'km', to: 'm', factor: 1000, ans: 2500 },
      { val: 3.4, from: 'm', to: 'cm', factor: 100, ans: 340 },
      { val: 450, from: 'cm', to: 'm', factor: 0.01, ans: 4.5 },
      { val: 1800, from: 'm', to: 'km', factor: 0.001, ans: 1.8 },
      { val: 6.5, from: 'cm', to: 'mm', factor: 10, ans: 65 },
      { val: 120, from: 'mm', to: 'cm', factor: 0.1, ans: 12 }
    ];
    const s = pickOne(scenarios);
    const wrong1 = formatNum(s.ans * 10, 3);
    const wrong2 = formatNum(s.ans / 10, 3);
    const wrong3 = formatNum(s.val / s.factor, 3);

    return {
      id: uid,
      templateId: 'UNI_LONGITUD',
      questionLatex: `Usando la escalera métrica, convierte **$${s.val}\\text{ ${s.from}}$** a **${s.to}**:`,
      diagramImageUrl: buildMetricStairsRecipe(s.from, s.to, 'length'),
      options: shuffleChoices(
        [
          {
            text: `$${formatNum(s.ans, 3)}\\text{ ${s.to}}$`,
            isCorrect: true,
            explanation: `Correcto: $${s.val} \\times ${s.factor} = ${formatNum(s.ans, 3)}\\text{ ${s.to}}$.`
          },
          {
            text: `$${wrong1}\\text{ ${s.to}}$`,
            isCorrect: false,
            explanation: `Te pasaste un escalón de más (factor 10 extra).`
          },
          {
            text: `$${wrong2}\\text{ ${s.to}}$`,
            isCorrect: false,
            explanation: `Te faltó saltar un escalón en la escalera métrica.`
          },
          {
            text: `$${wrong3}\\text{ ${s.to}}$`,
            isCorrect: false,
            explanation: `Hiciste la operación inversa (dividiste en vez de multiplicar, o viceversa).`
          }
        ],
        uid
      ),
      stepByStepSolution: `1. Ubicamos **${s.from}** y **${s.to}** en la escalera: km → hm → dam → m → dm → cm → mm.\n2. ${
        s.factor >= 1
          ? `Bajamos multiplicando por $${s.factor}$`
          : `Subimos dividiendo entre $${Math.round(1 / s.factor)}$`
      }.\n3. Resultado: $${formatNum(s.ans, 3)}\\text{ ${s.to}}$.`,
      goldenRule: 'En la escalera métrica: BAJAR = multiplicar (×10 por escalón) · SUBIR = dividir (÷10 por escalón).',
      lifelineHint: 'Cuenta cuántos escalones hay entre la unidad naranja y la unidad verde en el dibujo.'
    };
  }

  private static buildUniMasaCapacidad(uid: string): GeneratedMathAppliedQuestion {
    const scenarios: ReadonlyArray<{
      val: number;
      from: string;
      to: string;
      family: 'mass' | 'capacity';
      ans: number;
      factorDesc: string;
    }> = [
      { val: 3.5, from: 'kg', to: 'g', family: 'mass', ans: 3500, factorDesc: '× 1000' },
      { val: 2400, from: 'g', to: 'kg', family: 'mass', ans: 2.4, factorDesc: '÷ 1000' },
      { val: 1.75, from: 'L', to: 'mL', family: 'capacity', ans: 1750, factorDesc: '× 1000' },
      { val: 750, from: 'mL', to: 'L', family: 'capacity', ans: 0.75, factorDesc: '÷ 1000' },
      { val: 0.5, from: 'g', to: 'mg', family: 'mass', ans: 500, factorDesc: '× 1000' }
    ];
    const s = pickOne(scenarios);

    return {
      id: uid,
      templateId: 'UNI_MASA_CAPACIDAD',
      questionLatex: `Convierte **$${s.val}\\text{ ${s.from}}$** a **${s.to}**:`,
      diagramImageUrl: buildMetricStairsRecipe(s.from, s.to, s.family),
      options: shuffleChoices(
        [
          {
            text: `$${formatNum(s.ans, 3)}\\text{ ${s.to}}$`,
            isCorrect: true,
            explanation: `Correcto: hay 3 escalones (${s.factorDesc}) → $${formatNum(s.ans, 3)}\\text{ ${s.to}}$.`
          },
          {
            text: `$${formatNum(s.ans * 10, 3)}\\text{ ${s.to}}$`,
            isCorrect: false,
            explanation: `Corriste la coma un lugar de más.`
          },
          {
            text: `$${formatNum(s.ans / 10, 3)}\\text{ ${s.to}}$`,
            isCorrect: false,
            explanation: `Recuerda que "kilo" y "mili" equivalen a 3 escalones ($1000$), no $100$.`
          },
          {
            text: `$${formatNum(s.ans / 100, 4)}\\text{ ${s.to}}$`,
            isCorrect: false,
            explanation: `Revisa la dirección de la conversión en la escalera.`
          }
        ],
        uid
      ),
      stepByStepSolution: `1. Entre **${s.from}** y **${s.to}** hay exactamente 3 escalones ($10^3 = 1000$).\n2. Aplicamos ${s.factorDesc}: $${s.val} \\rightarrow ${formatNum(s.ans, 3)}\\text{ ${s.to}}$.`,
      goldenRule: '1 kg = 1000 g · 1 g = 1000 mg · 1 L = 1000 mL (siempre saltos de 1000).',
      lifelineHint: 'El prefijo "kilo" (k) y "mili" (m) siempre implican un factor de 1000 (3 ceros).'
    };
  }

  private static buildUniTiempo(uid: string): GeneratedMathAppliedQuestion {
    const scenarios = [
      { q: '¿Cuántos **minutos** hay en **$2.5$ horas**?', ans: '150 min', trap1: '250 min', trap2: '125 min', trap3: '120 min', step: '2.5 × 60 = 150 min (¡0.5 horas son 30 min, NO 50 min!).' },
      { q: '¿Cuántos **segundos** hay en **$1.5$ horas**?', ans: '5400 s', trap1: '1500 s', trap2: '3600 s', trap3: '900 s', step: '1 hora = 3600 s; media hora = 1800 s → 3600 + 1800 = 5400 s.' },
      { q: 'Convierte **$210$ minutos** a **horas**:', ans: '3.5 h', trap1: '2.1 h', trap2: '3.3 h', trap3: '4 h', step: '210 ÷ 60 = 3.5 horas (3 horas y 30 minutos).' },
      { q: '¿Cuántas **horas** hay en **$3$ días y medio**?', ans: '84 h', trap1: '72 h', trap2: '78 h', trap3: '96 h', step: '3.5 × 24 = 84 horas.' }
    ];
    const s = pickOne(scenarios);

    return {
      id: uid,
      templateId: 'UNI_TIEMPO',
      questionLatex: s.q,
      options: shuffleChoices(
        [
          { text: `$${s.ans}$`, isCorrect: true, explanation: `Correcto: ${s.step}` },
          { text: `$${s.trap1}$`, isCorrect: false, explanation: `Trampa clásica: el tiempo es base 60 (sexagesimal), NO base 100.` },
          { text: `$${s.trap2}$`, isCorrect: false, explanation: `Revisa cuántos minutos tiene media hora ($30\\text{ min}$) o cuántas horas tiene 1 día ($24\\text{ h}$).` },
          { text: `$${s.trap3}$`, isCorrect: false, explanation: `Faltó sumar o convertir la fracción de tiempo.` }
        ],
        uid
      ),
      stepByStepSolution: s.step,
      goldenRule: 'El tiempo NO es decimal: 1 h = 60 min · 1 min = 60 s · 1 h = 3600 s · 0.5 h = 30 min.',
      lifelineHint: 'Multiplica horas por 60 para obtener minutos, o por 3600 para segundos.'
    };
  }

  private static buildUniAreaVolumen(uid: string): GeneratedMathAppliedQuestion {
    const scenarios = [
      { q: 'Convierte **$2\\text{ m}^2$** a **$\\text{cm}^2$**:', ans: '20000 cm²', trap1: '200 cm²', trap2: '2000 cm²', trap3: '200000 cm²', step: '1 m = 100 cm → 1 m² = (100)² = 10 000 cm² → 2 × 10 000 = 20 000 cm².' },
      { q: 'Un tanque de agua tiene un volumen de **$3.5\\text{ m}^3$**. ¿Cuántos **litros (L)** contiene?', ans: '3500 L', trap1: '350 L', trap2: '35 L', trap3: '35000 L', step: '1 m³ equivale exactamente a 1000 litros → 3.5 × 1000 = 3500 L.' },
      { q: 'Convierte **$4500\\text{ cm}^3$** a **litros (L)**:', ans: '4.5 L', trap1: '45 L', trap2: '0.45 L', trap3: '450 L', step: 'Como 1 L = 1000 cm³ (o mL), dividimos 4500 ÷ 1000 = 4.5 L.' },
      { q: 'Convierte **$50000\\text{ cm}^2$** a **$\\text{m}^2$**:', ans: '5 m²', trap1: '500 m²', trap2: '50 m²', trap3: '0.5 m²', step: 'En áreas cada escalón vale 100 (2 escalones = 10 000) → 50 000 ÷ 10 000 = 5 m².' }
    ];
    const s = pickOne(scenarios);

    return {
      id: uid,
      templateId: 'UNI_AREA_VOLUMEN',
      questionLatex: s.q,
      options: shuffleChoices(
        [
          { text: `${s.ans}`, isCorrect: true, explanation: `Correcto: ${s.step}` },
          { text: `${s.trap1}`, isCorrect: false, explanation: `Trampa clásica: usaste factor lineal (×10 o ×100) en lugar de factor cuadrático (×100 por escalón) o cúbico (×1000).` },
          { text: `${s.trap2}`, isCorrect: false, explanation: `Te faltó un cero al elevar el factor de conversión.` },
          { text: `${s.trap3}`, isCorrect: false, explanation: `Agregaste un cero de más.` }
        ],
        uid
      ),
      stepByStepSolution: s.step,
      goldenRule: 'Áreas ($^2$): cada escalón vale ×100. Volúmenes ($^3$): cada escalón vale ×1000. Además: $1\\text{ m}^3 = 1000\\text{ L}$ y $1\\text{ L} = 1000\\text{ cm}^3$.',
      lifelineHint: 'Recuerda: 1 m² = 10 000 cm² y 1 m³ = 1000 litros.'
    };
  }

  private static buildUniInglesVelocidad(uid: string): GeneratedMathAppliedQuestion {
    const scenarios = [
      { q: 'Un bus viaja a **$72\\text{ km/h}$**. ¿Cuál es su velocidad en **$\\text{m/s}$**?', ans: '20 m/s', trap1: '720 m/s', trap2: '259.2 m/s', trap3: '12 m/s', step: 'Para pasar de km/h a m/s se divide entre 3.6: 72 ÷ 3.6 = 20 m/s.' },
      { q: 'Un atleta corre a **$10\\text{ m/s}$**. ¿A cuántos **$\\text{km/h}$** equivale?', ans: '36 km/h', trap1: '100 km/h', trap2: '2.78 km/h', trap3: '60 km/h', step: 'Para pasar de m/s a km/h se multiplica por 3.6: 10 × 3.6 = 36 km/h.' },
      { q: 'Un televisor mide **$10$ pulgadas** de ancho. Si $1\\text{ pulg} = 2.54\\text{ cm}$, ¿cuántos centímetros son?', ans: '25.4 cm', trap1: '2.54 cm', trap2: '254 cm', trap3: '12.54 cm', step: '10 × 2.54 cm = 25.4 cm.' },
      { q: 'Un automóvil circula a **$108\\text{ km/h}$**. Expresa esa rapidez en **$\\text{m/s}$**:', ans: '30 m/s', trap1: '38.8 m/s', trap2: '18 m/s', trap3: '10.8 m/s', step: '108 ÷ 3.6 = 30 m/s.' }
    ];
    const s = pickOne(scenarios);

    return {
      id: uid,
      templateId: 'UNI_INGLES_VELOCIDAD',
      questionLatex: s.q,
      options: shuffleChoices(
        [
          { text: `${s.ans}`, isCorrect: true, explanation: `Correcto: ${s.step}` },
          { text: `${s.trap1}`, isCorrect: false, explanation: `Revisa el factor mágico 3.6 (para velocidad) o 2.54 cm (para pulgadas).` },
          { text: `${s.trap2}`, isCorrect: false, explanation: `Aplicaste la operación contraria (multiplicaste en vez de dividir).` },
          { text: `${s.trap3}`, isCorrect: false, explanation: `Error aritmético en la conversión.` }
        ],
        uid
      ),
      stepByStepSolution: s.step,
      goldenRule: 'Atajo de velocidad: km/h → m/s (÷ 3.6) · m/s → km/h (× 3.6) · 1 pulg = 2.54 cm.',
      lifelineHint: 'Usa el factor 3.6 para velocidades o 2.54 cm por pulgada.'
    };
  }

  // ==================== CAMPAMENTO 7: REGLA DE TRES Y PROPORCIONALIDAD ====================

  private static buildR3RazonesProporciones(uid: string): GeneratedMathAppliedQuestion {
    const a = pickOne([2, 3, 4, 5]);
    const b = pickOne([3, 5, 7, 8]);
    const k = pickOne([2, 3, 4, 5]);
    const c = a * k;
    const x = b * k;

    return {
      id: uid,
      templateId: 'R3_RAZONES_PROPORCIONES',
      questionLatex: `Halla el valor de $x$ en la siguiente proporción:\n$$\\frac{${a}}{${b}} = \\frac{${c}}{x}$$`,
      options: shuffleChoices(
        [
          {
            text: `$x = ${x}$`,
            isCorrect: true,
            explanation: `Correcto: multiplicando en cruz, $${a}x = ${b} \\times ${c} \\Rightarrow x = \\frac{${b * c}}{${a}} = ${x}$.`
          },
          {
            text: `$x = ${b + (c - a)}$`,
            isCorrect: false,
            explanation: `Trampa clásica: en proporciones se MULTIPLICA por el mismo factor ($\\times ${k}$), NO se suma la diferencia.`
          },
          {
            text: `$x = ${a * b}$`,
            isCorrect: false,
            explanation: `Multiplicaste numerador y denominador de la misma fracción.`
          },
          {
            text: `$x = ${Math.max(1, x - b)}$`,
            isCorrect: false,
            explanation: `Revisa el factor de amplificación: $${c} \\div ${a} = ${k}$.`
          }
        ],
        uid
      ),
      stepByStepSolution: `1. Propiedad fundamental (producto cruzado): $${a} \\cdot x = ${b} \\cdot ${c}$.\n2. Despejamos: $x = \\frac{${b * c}}{${a}} = ${x}$.\n(Atajo: como $${a} \\times ${k} = ${c}$, entonces $${b} \\times ${k} = ${x}$.)`,
      goldenRule: 'En toda proporción $a/b = c/d$, el producto de extremos es igual al producto de medios ($a\\cdot d = b\\cdot c$).',
      lifelineHint: `Pregúntate: ¿por qué número se multiplicó ${a} para llegar a ${c}? Multiplica ${b} por ese mismo número.`
    };
  }

  private static buildR3SimpleDirecta(uid: string): GeneratedMathAppliedQuestion {
    const unitPrice = pickOne([6, 8, 12, 15, 20]);
    const qty1 = pickOne([3, 4, 5]);
    const qty2 = pickOne([7, 8, 9, 10]);
    const cost1 = unitPrice * qty1;
    const cost2 = unitPrice * qty2;

    return {
      id: uid,
      templateId: 'R3_SIMPLE_DIRECTA',
      questionLatex: `Si **${qty1} cuadernos** cuestan **Bs. ${cost1}**, ¿cuánto costarán **${qty2} cuadernos** iguales?`,
      diagramImageUrl: buildRuleOfThreeRecipe(`${qty1} cuad.`, `Bs. ${cost1}`, `${qty2} cuad.`, 'Bs. x', 'directa'),
      options: shuffleChoices(
        [
          {
            text: `Bs. $${cost2}$`,
            isCorrect: true,
            explanation: `Correcto: es DIRECTA (+ cuadernos → + dinero). $x = \\frac{${qty2} \\times ${cost1}}{${qty1}} = \\text{Bs. } ${cost2}$.`
          },
          {
            text: `Bs. $${Math.round((qty1 * cost1) / qty2)}$`,
            isCorrect: false,
            explanation: `Aplicaste regla de tres INVERSA, pero a más cuadernos debes pagar MÁS, no menos.`
          },
          {
            text: `Bs. $${cost1 + (qty2 - qty1)}$`,
            isCorrect: false,
            explanation: `Sumaste la cantidad de cuadernos como si cada uno costara Bs. 1.`
          },
          {
            text: `Bs. $${cost2 + unitPrice}$`,
            isCorrect: false,
            explanation: `Calculaste el precio para ${qty2 + 1} cuadernos.`
          }
        ],
        uid
      ),
      stepByStepSolution: `1. Analizamos: a **más** cuadernos, **más** dinero → **Regla de Tres Directa** (se multiplica en cruz).\n2. $x = \\frac{${qty2} \\times ${cost1}}{${qty1}} = ${qty2} \\times ${unitPrice} = ${cost2}$ Bs.`,
      goldenRule: 'Regla de Tres Directa (+ con +): multiplica en CRUZ y divide entre el que queda frente a la $x$.',
      lifelineHint: `Calcula primero cuánto cuesta 1 solo cuaderno (${cost1} ÷ ${qty1}) y multiplícalo por ${qty2}.`
    };
  }

  private static buildR3SimpleInversa(uid: string): GeneratedMathAppliedQuestion {
    const scenarios = [
      { w1: 4, d1: 6, w2: 8, d2: 3 },
      { w1: 3, d1: 8, w2: 6, d2: 4 },
      { w1: 5, d1: 12, w2: 10, d2: 6 },
      { w1: 6, d1: 10, w2: 15, d2: 4 },
      { w1: 4, d1: 9, w2: 6, d2: 6 }
    ];
    const s = pickOne(scenarios);
    const trapDirect = Math.round((s.w2 * s.d1) / s.w1);

    return {
      id: uid,
      templateId: 'R3_SIMPLE_INVERSA',
      questionLatex: `**${s.w1} obreros** pintan una escuela en **${s.d1} días**. Si trabajan **${s.w2} obreros** al mismo ritmo, ¿en cuántos días terminarán?`,
      diagramImageUrl: buildRuleOfThreeRecipe(`${s.w1} obreros`, `${s.d1} días`, `${s.w2} obreros`, 'x días', 'inversa'),
      options: shuffleChoices(
        [
          {
            text: `$${s.d2}\\text{ días}$`,
            isCorrect: true,
            explanation: `Correcto: es INVERSA (+ obreros → − días). Multiplicamos recto: $x = \\frac{${s.w1} \\times ${s.d1}}{${s.w2}} = ${s.d2}$ días.`
          },
          {
            text: `$${trapDirect}\\text{ días}$`,
            isCorrect: false,
            explanation: `¡Caíste en la trampa clásica! Aplicaste regla directa: si hay MÁS obreros, NO pueden tardar más días.`
          },
          {
            text: `$${s.d2 + 2}\\text{ días}$`,
            isCorrect: false,
            explanation: `Revisa la división: $(${s.w1} \\times ${s.d1}) \\div ${s.w2} = ${s.d2}$.`
          },
          {
            text: `$${Math.max(1, s.d1 - (s.w2 - s.w1))}\\text{ días}$`,
            isCorrect: false,
            explanation: `No se resta la cantidad de obreros a los días; el producto (obreros × días) es constante.`
          }
        ],
        uid
      ),
      stepByStepSolution: `1. Analizamos: a **más** obreros, **menos** días → **Regla de Tres Inversa** (se multiplica en línea recta).\n2. $${s.w1} \\times ${s.d1} = ${s.w2} \\times x \\Rightarrow x = \\frac{${s.w1 * s.d1}}{${s.w2}} = ${s.d2}$ días.`,
      goldenRule: 'Regla de Tres Inversa (+ con −): multiplica RECTO (fila superior) y divide entre el dato de abajo.',
      lifelineHint: 'Si hay MÁS obreros, ¿tardan más o menos días? Como tardan MENOS, multiplica en línea recta.'
    };
  }

  private static buildR3Compuesta(uid: string): GeneratedMathAppliedQuestion {
    const scenarios = [
      {
        q: '**4 máquinas** producen **200 piezas** en **5 horas**. ¿Cuántas piezas producirán **6 máquinas** en **4 horas**?',
        ans: '240 piezas',
        trap1: '300 piezas',
        trap2: '160 piezas',
        trap3: '375 piezas',
        step: '1 máquina en 1 hora produce $200 \\div (4 \\times 5) = 10$ piezas. Entonces 6 máquinas en 4 horas producen $10 \\times 6 \\times 4 = 240$ piezas.'
      },
      {
        q: '**3 obreros** trabajando **6 horas diarias** terminan una obra en **10 días**. ¿En cuántos días la terminarán **5 obreros** trabajando **6 horas diarias**?',
        ans: '6 días',
        trap1: '16 días',
        trap2: '8 días',
        trap3: '5 días',
        step: 'Como las horas diarias no cambian (6h), 3 obreros × 10 días = 30 días-obrero. Con 5 obreros: $30 \\div 5 = 6$ días.'
      },
      {
        q: '**6 impresoras** imprimen **360 libros** en **4 días**. ¿Cuántos libros imprimirán **4 impresoras** en **5 días**?',
        ans: '300 libros',
        trap1: '450 libros',
        trap2: '240 libros',
        trap3: '320 libros',
        step: '1 impresora en 1 día imprime $360 \\div (6 \\times 4) = 15$ libros. Luego $15 \\times 4 \\times 5 = 300$ libros.'
      }
    ];
    const s = pickOne(scenarios);

    return {
      id: uid,
      templateId: 'R3_COMPUESTA',
      questionLatex: s.q,
      options: shuffleChoices(
        [
          { text: s.ans, isCorrect: true, explanation: `Correcto: ${s.step}` },
          { text: s.trap1, isCorrect: false, explanation: `Invertiste una de las razones (directa vs inversa).` },
          { text: s.trap2, isCorrect: false, explanation: `Olvidaste multiplicar por una de las variables del segundo escenario.` },
          { text: s.trap3, isCorrect: false, explanation: `Revisa el cálculo de la unidad (cuánto hace 1 máquina/persona en 1 hora/día).` }
        ],
        uid
      ),
      stepByStepSolution: s.step,
      goldenRule: 'Truco maestro en Regla de Tres Compuesta: calcula cuánto produce 1 unidad en 1 hora/día, y luego multiplica por el nuevo escenario.',
      lifelineHint: 'Reduce primero a 1 sola máquina o 1 solo obrero por día/hora.'
    };
  }

  private static buildR3RepartoEscalas(uid: string): GeneratedMathAppliedQuestion {
    const isScale = randInt(0, 1) === 1;
    if (isScale) {
      const cmMap = pickOne([3, 4, 5, 6]);
      const realKm = cmMap * 2; // Escala 1 : 200 000 (1 cm = 2 km)
      return {
        id: uid,
        templateId: 'R3_REPARTO_ESCALAS',
        questionLatex: `En un mapa de Bolivia con escala **$1 : 200\\,000$** (donde $1\\text{ cm} = 2\\text{ km}$), la distancia entre dos pueblos es de **${cmMap} cm**. ¿Cuál es la distancia real en kilómetros?`,
        options: shuffleChoices(
          [
            { text: `$${realKm}\\text{ km}$`, isCorrect: true, explanation: `Correcto: $${cmMap} \\times 2\\text{ km} = ${realKm}\\text{ km}$.` },
            { text: `$${realKm * 10}\\text{ km}$`, isCorrect: false, explanation: `Error de ceros: $200\\,000\\text{ cm} = 2\\text{ km}$ (se dividen entre 100 000).` },
            { text: `$${cmMap * 200}\\text{ km}$`, isCorrect: false, explanation: `Confundiste metros con kilómetros.` },
            { text: `$${Math.max(1, realKm - 2)}\\text{ km}$`, isCorrect: false, explanation: `Multiplica los ${cmMap} cm por 2 km cada centímetro.` }
          ],
          uid
        ),
        stepByStepSolution: `1. $1\\text{ cm}$ en el mapa = $200\\,000\\text{ cm}$ reales = $2\\text{ km}$.\n2. Multiplicamos: $${cmMap} \\times 2\\text{ km} = ${realKm}\\text{ km}$.`,
        goldenRule: 'Para pasar una escala de cm a km, tacha 5 ceros ($1\\text{ km} = 100\\,000\\text{ cm}$).',
        lifelineHint: 'Si 1 cm en el mapa son 2 km reales, multiplica los centímetros por 2.'
      };
    }

    // Reparto proporcional
    const k = pickOne([20, 30, 40, 50]);
    const p1 = 2;
    const p2 = 3;
    const total = (p1 + p2) * k;
    const mayor = p2 * k;

    return {
      id: uid,
      templateId: 'R3_REPARTO_ESCALAS',
      questionLatex: `Dos hermanos se reparten **Bs. ${total}** de forma directamente proporcional a **${p1} y ${p2}**. ¿Cuánto recibe el que tiene la parte mayor?`,
      options: shuffleChoices(
        [
          {
            text: `Bs. $${mayor}$`,
            isCorrect: true,
            explanation: `Correcto: suma de partes = $${p1} + ${p2} = 5$. Cada parte vale $${total} \\div 5 = ${k}$. La parte mayor es $3 \\times ${k} = \\text{Bs. } ${mayor}$.`
          },
          {
            text: `Bs. $${p1 * k}$`,
            isCorrect: false,
            explanation: `Esa es la parte MENOR ($2 \\times ${k}$), y la pregunta pide la parte MAYOR.`
          },
          {
            text: `Bs. $${total / 2}$`,
            isCorrect: false,
            explanation: `Dividiste en mitades iguales, pero el reparto es proporcional a 2 y 3.`
          },
          {
            text: `Bs. $${k}$`,
            isCorrect: false,
            explanation: `Bs. ${k} es el valor de 1 sola parte ($k$); falta multiplicar por 3.`
          }
        ],
        uid
      ),
      stepByStepSolution: `1. Sumamos las partes: $${p1} + ${p2} = 5$.\n2. Valor de 1 parte: $k = ${total} \\div 5 = ${k}$ Bs.\n3. Parte mayor: $3 \\times ${k} = ${mayor}$ Bs.`,
      goldenRule: 'Reparto proporcional: (1) Suma las partes, (2) Divide el total entre esa suma para hallar $k$, (3) Multiplica cada parte por $k$.',
      lifelineHint: `Divide ${total} entre (2 + 3 = 5) para saber cuánto vale 1 parte, luego multiplica por 3.`
    };
  }
}
