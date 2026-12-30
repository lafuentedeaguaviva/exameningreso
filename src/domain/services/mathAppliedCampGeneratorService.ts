import {
  buildColumnMathRecipe,
  buildDecimalGridRecipe,
  buildMetricStairsRecipe,
  buildRuleOfThreeRecipe
} from './svgDiagramResolver';

export type MathAppliedTemplateId =
  // Campamento 1: Operaciones Básicas (Suma, Resta, Multiplicación y División)
  | 'BAS_VALOR_POSICIONAL'
  | 'BAS_SUMA_LLEVADAS'
  | 'BAS_RESTA_PRESTAMO'
  | 'BAS_RESTA_CEROS'
  | 'BAS_PROBLEMAS_SUMA_RESTA'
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
  | 'R3_REPARTO_ESCALAS'
  // Campamentos especializados: Fracciones, Porcentajes, Álgebra, Factorización, Ecuaciones, 3D y Trig 2
  | 'FRAC_VISUAL_EQUIV'
  | 'FRAC_MULT_DIV'
  | 'PCT_CALCULO_RAPIDO'
  | 'ALG_TERMINOS_SEMEJANTES'
  | 'ALG_PRODUCTOS_NOTABLES'
  | 'ALG_FACTOR_COMUN_DIF'
  | 'ALG_ECUACIONES_FRACC'
  | 'ALG_CUADRATICA_FORMULA'
  | 'ALG_SISTEMAS_PROBLEMAS'
  | 'GEO3D_PRISMAS_CUBOS'
  | 'GEO3D_CONO_ESFERA'
  | 'TRIG2_IDENTIDAD_PITAGORICA'
  | 'TRIG2_LEY_SENOS'
  | 'TRIG2_APLICACIONES_ALTURAS'
  // Currículo Bolivia + Matific: Enteros, Polinomios, Estadística, Funciones y Educación Financiera
  | 'ARI_ENTEROS_SIGNOS'
  | 'ALG_VALOR_NUMERICO'
  | 'EST_MEDIA_PROMEDIO'
  | 'EST_MEDIANA_MODA'
  | 'EST_PROBABILIDAD_BASICA'
  | 'FUN_RECTA_PENDIENTE'
  | 'FUN_PARABOLA_VERTICE'
  | 'FIN_PRESUPUESTO_AHORRO'
  | 'FIN_COMPARAR_OFERTAS'
  | 'FIN_INTERES_SIMPLE'
  // Bloque A: Lecciones específicas de Mult/Div, Fracciones (MCM, Mixtas, Homogéneas) y Decimales
  | 'BAS_MULT_DOS_CIFRAS'
  | 'BAS_DIV_DOS_CIFRAS'
  | 'FRAC_PROPIA_IMPROPIA_MIXTA'
  | 'FRAC_HOMOGENEAS'
  | 'FRAC_MCM_HETEROGENEAS'
  | 'FRAC_MULTIPLICACION_SOLA'
  | 'FRAC_DIVISION_PROBLEMAS'
  | 'DEC_DIVISION_SOLA'
  | 'DEC_REDONDEO_COMPARACION'
  // Bloque B: Aritmética Secundaria, Factorización Casos I-VII, Ecuaciones y Sistemas 2x2
  | 'ARI_PRIMOS_DIVISIBILIDAD'
  | 'ARI_POTENCIAS_RAICES'
  | 'FAC_FACTOR_COMUN'
  | 'FAC_ASPA_SIMPLE'
  | 'EC_PARENTESIS_DISTRIBUTIVA'
  | 'EC_PLANTEO_INECUACIONES'
  | 'SIS_SUSTITUCION'
  | 'SIS_IGUALACION'
  // Bloque C: Geometría Plana (Ángulos y Cuadriláteros), 3D (Esfera) y Trigonometría (Cuadrantes y Ley de Cosenos)
  | 'GEO_ANGULOS_PARALELAS'
  | 'GEO_CUADRILATEROS_POLIGONOS'
  | 'GEO3D_ESFERA_AREA_TOTAL'
  | 'TRIG1_SIGNOS_CUADRANTES'
  | 'TRIG2_LEY_COSENOS'
  // Bloque D: Cierre completo de Porcentajes, Álgebra, Estadística y Funciones/Logaritmos
  | 'PCT_HALLAR_TOTAL_VARIACION'
  | 'ALG_MULT_DIV_MONOMIOS'
  | 'EST_FRECUENCIAS_RANGO'
  | 'FUN_DOMINIO_EVALUACION'
  | 'FUN_PROPIEDADES_LOGARITMOS'
  | 'FAC_AGRUPACION'
  | 'FAC_TCP'
  | 'FAC_SUMA_DIF_CUBOS'
  | 'FAC_RUFFINI'
  | 'TRIG1_CATETOS_HIPOTENUSA'
  | 'TRIG2_RECIPROCAS_REDUCCION'
  | 'FUN_EXPONENCIAL'
  | 'LOG_CAMBIO_BASE'
  | 'LOG_ECUACIONES';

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
      case 'BAS_VALOR_POSICIONAL':
        return this.buildBasValorPosicional(uid);
      case 'BAS_SUMA_LLEVADAS':
        return this.buildBasSumaLlevadas(uid);
      case 'BAS_RESTA_PRESTAMO':
        return this.buildBasRestaPrestamo(uid);
      case 'BAS_RESTA_CEROS':
        return this.buildBasRestaCeros(uid);
      case 'BAS_PROBLEMAS_SUMA_RESTA':
        return this.buildBasProblemasSumaResta(uid);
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
      case 'FRAC_VISUAL_EQUIV':
        return this.buildFracVisualEquiv(uid);
      case 'FRAC_MULT_DIV':
        return this.buildFracMultDiv(uid);
      case 'PCT_CALCULO_RAPIDO':
        return this.buildPctCalculoRapido(uid);
      case 'ALG_TERMINOS_SEMEJANTES':
        return this.buildAlgTerminosSemejantes(uid);
      case 'ALG_PRODUCTOS_NOTABLES':
        return this.buildAlgProductosNotables(uid);
      case 'ALG_FACTOR_COMUN_DIF':
        return this.buildAlgFactorComunDif(uid);
      case 'ALG_ECUACIONES_FRACC':
        return this.buildAlgEcuacionesFracc(uid);
      case 'ALG_CUADRATICA_FORMULA':
        return this.buildAlgCuadraticaFormula(uid);
      case 'ALG_SISTEMAS_PROBLEMAS':
        return this.buildAlgSistemasProblemas(uid);
      case 'GEO3D_PRISMAS_CUBOS':
        return this.buildGeo3dPrismasCubos(uid);
      case 'GEO3D_CONO_ESFERA':
        return this.buildGeo3dConoEsfera(uid);
      case 'TRIG2_IDENTIDAD_PITAGORICA':
        return this.buildTrig2IdentidadPitagorica(uid);
      case 'TRIG2_LEY_SENOS':
        return this.buildTrig2LeySenos(uid);
      case 'TRIG2_APLICACIONES_ALTURAS':
        return this.buildTrig2AplicacionesAlturas(uid);
      case 'ARI_ENTEROS_SIGNOS':
        return this.buildAriEnterosSignos(uid);
      case 'ALG_VALOR_NUMERICO':
        return this.buildAlgValorNumerico(uid);
      case 'EST_MEDIA_PROMEDIO':
        return this.buildEstMediaPromedio(uid);
      case 'EST_MEDIANA_MODA':
        return this.buildEstMedianaModa(uid);
      case 'EST_PROBABILIDAD_BASICA':
        return this.buildEstProbabilidadBasica(uid);
      case 'FUN_RECTA_PENDIENTE':
        return this.buildFunRectaPendiente(uid);
      case 'FUN_PARABOLA_VERTICE':
        return this.buildFunParabolaVertice(uid);
      case 'FIN_PRESUPUESTO_AHORRO':
        return this.buildFinPresupuestoAhorro(uid);
      case 'FIN_COMPARAR_OFERTAS':
        return this.buildFinCompararOfertas(uid);
      case 'FIN_INTERES_SIMPLE':
        return this.buildFinInteresSimple(uid);
      case 'BAS_MULT_DOS_CIFRAS':
        return this.buildBasMultDosCifras(uid);
      case 'BAS_DIV_DOS_CIFRAS':
        return this.buildBasDivDosCifras(uid);
      case 'FRAC_PROPIA_IMPROPIA_MIXTA':
        return this.buildFracPropiaImpropiaMixta(uid);
      case 'FRAC_HOMOGENEAS':
        return this.buildFracHomogeneas(uid);
      case 'FRAC_MCM_HETEROGENEAS':
        return this.buildFracMcmHeterogeneas(uid);
      case 'FRAC_MULTIPLICACION_SOLA':
        return this.buildFracMultiplicacionSola(uid);
      case 'FRAC_DIVISION_PROBLEMAS':
        return this.buildFracDivisionProblemas(uid);
      case 'DEC_DIVISION_SOLA':
        return this.buildDecDivisionSola(uid);
      case 'DEC_REDONDEO_COMPARACION':
        return this.buildDecRedondeoComparacion(uid);
      case 'ARI_PRIMOS_DIVISIBILIDAD':
        return this.buildAriPrimosDivisibilidad(uid);
      case 'ARI_POTENCIAS_RAICES':
        return this.buildAriPotenciasRaices(uid);
      case 'FAC_FACTOR_COMUN':
        return this.buildFacFactorComun(uid);
      case 'FAC_ASPA_SIMPLE':
        return this.buildFacAspaSimple(uid);
      case 'EC_PARENTESIS_DISTRIBUTIVA':
        return this.buildEcParentesisDistributiva(uid);
      case 'EC_PLANTEO_INECUACIONES':
        return this.buildEcPlanteoInecuaciones(uid);
      case 'SIS_SUSTITUCION':
        return this.buildSisSustitucion(uid);
      case 'SIS_IGUALACION':
        return this.buildSisIgualacion(uid);
      case 'GEO_ANGULOS_PARALELAS':
        return this.buildGeoAngulosParalelas(uid);
      case 'GEO_CUADRILATEROS_POLIGONOS':
        return this.buildGeoCuadrilaterosPoligonos(uid);
      case 'GEO3D_ESFERA_AREA_TOTAL':
        return this.buildGeo3dEsferaAreaTotal(uid);
      case 'TRIG1_SIGNOS_CUADRANTES':
        return this.buildTrig1SignosCuadrantes(uid);
      case 'TRIG2_LEY_COSENOS':
        return this.buildTrig2LeyCosenos(uid);
      case 'PCT_HALLAR_TOTAL_VARIACION':
        return this.buildPctHallarTotalVariacion(uid);
      case 'ALG_MULT_DIV_MONOMIOS':
        return this.buildAlgMultDivMonomios(uid);
      case 'EST_FRECUENCIAS_RANGO':
        return this.buildEstFrecuenciasRango(uid);
      case 'FUN_DOMINIO_EVALUACION':
        return this.buildFunDominioEvaluacion(uid);
      case 'FUN_PROPIEDADES_LOGARITMOS':
        return this.buildFunPropiedadesLogaritmos(uid);
      case 'FAC_AGRUPACION':
        return this.buildFacAgrupacion(uid);
      case 'FAC_TCP':
        return this.buildFacTcp(uid);
      case 'FAC_SUMA_DIF_CUBOS':
        return this.buildFacSumaDifCubos(uid);
      case 'FAC_RUFFINI':
        return this.buildFacRuffini(uid);
      case 'TRIG1_CATETOS_HIPOTENUSA':
        return this.buildTrig1CatetosHipotenusa(uid);
      case 'TRIG2_RECIPROCAS_REDUCCION':
        return this.buildTrig2ReciprocasReduccion(uid);
      case 'FUN_EXPONENCIAL':
        return this.buildFunExponencial(uid);
      case 'LOG_CAMBIO_BASE':
        return this.buildLogCambioBase(uid);
      case 'LOG_ECUACIONES':
        return this.buildLogEcuaciones(uid);
    }
  }

  // ==================== CAMPAMENTO 1: OPERACIONES BÁSICAS (+, −, ×, ÷) ====================

  private static buildBasValorPosicional(uid: string): GeneratedMathAppliedQuestion {
    const mode = pickOne(['VALOR_RELATIVO', 'DESCOMPOSICION', 'COMPOSICION_CEROS', 'COMPARAR'] as const);

    if (mode === 'VALOR_RELATIVO') {
      const c = randInt(2, 9);
      const d = randInt(1, 8);
      const u = randInt(1, 9);
      const num = c * 100 + d * 10 + u;
      const askHundreds = randInt(0, 1) === 0;
      const digit = askHundreds ? c : d;
      const posName = askHundreds ? 'centenas (C)' : 'decenas (D)';
      const relVal = askHundreds ? c * 100 : d * 10;
      const wrong1 = digit;
      const wrong2 = askHundreds ? c * 10 : d * 100;
      const wrong3 = relVal + u;

      return {
        id: uid,
        templateId: 'BAS_VALOR_POSICIONAL',
        questionLatex: `En el número **$${num}$**, ¿cuál es el **valor relativo** (cuánto vale por su posición) del dígito **$${digit}$**?`,
        options: shuffleChoices(
          [
            { text: `$${relVal}$`, isCorrect: true, explanation: `Correcto: el dígito $${digit}$ está en la columna de las ${posName}, por eso vale $${relVal}$.` },
            { text: `$${wrong1}$`, isCorrect: false, explanation: `$${wrong1}$ es su valor absoluto (el dígito solo), no su valor según la columna que ocupa.` },
            { text: `$${wrong2}$`, isCorrect: false, explanation: `Confundiste la columna: $${digit}$ está en ${posName}.` },
            { text: `$${wrong3}$`, isCorrect: false, explanation: `Solo preguntamos por el dígito $${digit}$, sin sumarle las unidades ($${u}$).` }
          ],
          uid
        ),
        stepByStepSolution: `1. Ubicamos el número $${num}$ en la tabla de valor posicional de derecha a izquierda: **U = $${u}$**, **D = $${d}$**, **C = $${c}$**.\n2. Buscamos la columna del dígito **$${digit}$**: está en las **${posName}**.\n3. Como cada ${askHundreds ? 'centena vale $100$' : 'decena vale $10$'}, multiplicamos: $${digit} \\times ${askHundreds ? 100 : 10} = ${relVal}$.`,
        goldenRule: 'Valor absoluto = el dígito solo · Valor relativo = el dígito multiplicado por el valor de su columna (1, 10, 100, 1000).',
        lifelineHint: `Cuenta las columnas desde la derecha (U, D, C) hasta llegar al dígito ${digit}.`
      };
    }

    if (mode === 'DESCOMPOSICION') {
      const c = randInt(2, 9);
      const d = randInt(1, 9);
      const u = randInt(1, 9);
      const num = c * 100 + d * 10 + u;
      return {
        id: uid,
        templateId: 'BAS_VALOR_POSICIONAL',
        questionLatex: `¿Cuál es la **descomposición aditiva** correcta del número **$${num}$**?`,
        options: shuffleChoices(
          [
            { text: `$${c * 100} + ${d * 10} + ${u}$`, isCorrect: true, explanation: `Correcto: $${c}$ C ($${c * 100}$) + $${d}$ D ($${d * 10}$) + $${u}$ U ($${u}$) = $${num}$.` },
            { text: `$${c} + ${d} + ${u}$`, isCorrect: false, explanation: `Sumaste los dígitos sueltos ($${c + d + u}$) sin respetar su posición.` },
            { text: `$${c * 100} + ${d} + ${u * 10}$`, isCorrect: false, explanation: `Intercambiaste las decenas ($${d * 10}$) con las unidades ($${u}$).` },
            { text: `$${c * 10} + ${d * 10} + ${u}$`, isCorrect: false, explanation: `La primera cifra ($${c}$) está en centenas ($\\times 100$), no en decenas ($\\times 10$).` }
          ],
          uid
        ),
        stepByStepSolution: `1. Separamos $${num}$ por columnas de izquierda a derecha:\n2. **$${c}$ Centenas** $= ${c} \\times 100 = ${c * 100}$.\n3. **$${d}$ Decenas** $= ${d} \\times 10 = ${d * 10}$.\n4. **$${u}$ Unidades** $= ${u}$.\n5. Sumamos: $${c * 100} + ${d * 10} + ${u} = ${num}$.`,
        goldenRule: 'Para descomponer un número, convierte cada dígito a su valor en unidades según su columna (C×100, D×10, U×1).',
        lifelineHint: `Empieza por el ${c} (centenas = ${c * 100}) y sigue con decenas y unidades.`
      };
    }

    if (mode === 'COMPOSICION_CEROS') {
      const dm = randInt(1, 6);
      const um = randInt(2, 9);
      const d = randInt(1, 9);
      const u = randInt(1, 9);
      const ans = dm * 10000 + um * 1000 + d * 10 + u;
      const trapNoZero = Number(`${dm}${um}${d}${u}`);
      const trapEndZero = dm * 10000 + um * 1000 + d * 100 + u;
      const trapSwap = dm * 10000 + um * 1000 + u * 10 + d;

      return {
        id: uid,
        templateId: 'BAS_VALOR_POSICIONAL',
        questionLatex: `Escribe el número que corresponde a: **$${dm}\\text{ DM} + ${um}\\text{ UM} + 0\\text{ C} + ${d}\\text{ D} + ${u}\\text{ U}$**`,
        options: shuffleChoices(
          [
            { text: `$${ans}$`, isCorrect: true, explanation: `Correcto: manteniendo el $0$ en las centenas (C) se forma $${ans}$.` },
            { text: `$${trapNoZero}$`, isCorrect: false, explanation: `Borraste el $0$ de las centenas y el número bajó a 4 cifras ($${trapNoZero}$). ¡El cero guarda el lugar!` },
            { text: `$${trapEndZero}$`, isCorrect: false, explanation: `Pusiste el $${d}$ en las centenas en lugar de las decenas.` },
            { text: `$${trapSwap}$`, isCorrect: false, explanation: `Invertiste las decenas ($${d}$) y las unidades ($${u}$).` }
          ],
          uid
        ),
        stepByStepSolution: `1. Dibujamos las 5 casillas de la tabla de valor posicional: **DM | UM | C | D | U**.\n2. Colocamos cada dígito en su casilla: **${dm} | ${um} | 0 | ${d} | ${u}**.\n3. El **$0$** en las centenas es obligatorio para guardar la posición vacía.\n4. Al unir las 5 cifras leemos: **$${ans}$**.`,
        goldenRule: 'Nunca borres un 0 intermedio: cada columna vacía lleva 0 para que las cifras mayores no pierdan su valor.',
        lifelineHint: 'Dibuja 5 casillas (DM, UM, C, D, U) y pon un 0 en la casilla de las centenas (C).'
      };
    }

    // COMPARAR
    const a = 3005;
    const b = 3050;
    const c = 3500;
    const d = 305;
    return {
      id: uid,
      templateId: 'BAS_VALOR_POSICIONAL',
      questionLatex: `¿Cuál de estos números con ceros es **el MAYOR**?`,
      options: shuffleChoices(
        [
          { text: `$${c}$`, isCorrect: true, explanation: `Correcto: ambos tienen $3$ UM, pero $${c}$ tiene $5$ centenas ($500$), mientras que $${b}$ y $${a}$ tienen $0$ centenas.` },
          { text: `$${b}$`, isCorrect: false, explanation: `$${b}$ tiene $0$ centenas y $5$ decenas ($50$), que es menor que $5$ centenas ($500$).` },
          { text: `$${a}$`, isCorrect: false, explanation: `$${a}$ tiene $0$ centenas y $0$ decenas; solo tiene $5$ unidades.` },
          { text: `$${d}$`, isCorrect: false, explanation: `$${d}$ solo tiene $3$ cifras (no llega a unidades de mil).` }
        ],
        uid
      ),
      stepByStepSolution: `1. Primero contamos cuántas cifras tiene cada número: $${d}$ tiene solo 3 cifras, así que es el menor.\n2. Comparamos los de 4 cifras empezando por la columna más alta (**UM**): todos empiezan con $3$ ($3000$).\n3. Pasamos a las **Centenas (C)**: $${c}$ tiene **$5$ centenas ($500$)**, mientras que $${b}$ y $${a}$ tienen $0$ centenas.\n4. Por lo tanto, el mayor es **$${c}$**.`,
      goldenRule: 'Para comparar números, primero gana el que tenga más cifras; si empatan, compara de izquierda a derecha columna por columna.',
      lifelineHint: 'Compara primero la columna de la izquierda (UM) y luego las centenas (C).'
    };
  }

  private static buildBasSumaLlevadas(uid: string): GeneratedMathAppliedQuestion {
    const a = randInt(148, 489);
    const b = randInt(157, 398);
    const ans = a + b;
    const trapNoCarry = ans - 10;
    const trapExtraCarry = ans + 10;
    const trapMinus = Math.abs(a - b);

    const uA = a % 10;
    const uB = b % 10;
    const sumU = uA + uB;
    const carry1 = Math.floor(sumU / 10);
    const dA = Math.floor(a / 10) % 10;
    const dB = Math.floor(b / 10) % 10;
    const sumD = dA + dB + carry1;
    const carry2 = Math.floor(sumD / 10);
    const cA = Math.floor(a / 100);
    const cB = Math.floor(b / 100);
    const sumC = cA + cB + carry2;

    return {
      id: uid,
      templateId: 'BAS_SUMA_LLEVADAS',
      questionLatex: `Resuelve esta **suma vertical** empezando por la derecha (columna **U**):`,
      diagramImageUrl: buildColumnMathRecipe(a, b, '+', { showAnswer: false }),
      options: shuffleChoices(
        [
          {
            text: `$${ans}$`,
            isCorrect: true,
            explanation: `Correcto: unidades $${uA}+${uB}=${sumU}$ (llevas $${carry1}$), decenas $${dA}+${dB}+${carry1}=${sumD}$ (llevas $${carry2}$) y centenas $${cA}+${cB}+${carry2}=${sumC}$ → $${ans}$.`
          },
          {
            text: `$${trapNoCarry}$`,
            isCorrect: false,
            explanation: `Olvidaste sumar el $+1$ que llevabas de la columna de las unidades.`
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
      stepByStepSolution: `1. **Unidades (derecha):** $${uA} + ${uB} = ${sumU}$. Dejamos el **$${sumU % 10}$** abajo y subimos **$+${carry1}$** a las decenas.\n2. **Decenas (centro):** $${dA} + ${dB} + ${carry1}\\text{ (que llevamos)} = ${sumD}$. Dejamos el **$${sumD % 10}$** abajo y subimos **$+${carry2}$** a las centenas.\n3. **Centenas (izquierda):** $${cA} + ${cB} + ${carry2}\\text{ (que llevamos)} = ${sumC}$.\n4. **Resultado final:** $${a} + ${b} = ${ans}$.`,
      goldenRule: 'Siempre empieza sumando por la derecha (unidades) y nunca olvides anotar el +1 que llevas arriba.',
      lifelineHint: `Empieza por la derecha sumando $${uA} + ${uB} = ${sumU}$. ¿Qué dígito queda abajo y qué número sube?`
    };
  }

  private static buildBasRestaPrestamo(uid: string): GeneratedMathAppliedQuestion {
    const pairs: ReadonlyArray<readonly [number, number]> = [
      [432, 158],
      [524, 167],
      [641, 275],
      [713, 248],
      [825, 369],
      [912, 456],
      [543, 187],
      [634, 259],
      [721, 346],
      [842, 478]
    ];
    const [minuend, subtrahend] = pickOne(pairs);
    const ans = minuend - subtrahend;
    const trapNoBorrowDec = ans + 10;
    const trapNoBorrowCent = ans + 100;
    const trapAdd = minuend + subtrahend;

    return {
      id: uid,
      templateId: 'BAS_RESTA_PRESTAMO',
      questionLatex: `Resuelve esta **resta vertical** pidiendo prestado 1 al vecino cuando el de arriba es menor:`,
      diagramImageUrl: buildColumnMathRecipe(minuend, subtrahend, '-', { showAnswer: false }),
      options: shuffleChoices(
        [
          {
            text: `$${ans}$`,
            isCorrect: true,
            explanation: `Correcto: $${minuend} - ${subtrahend} = ${ans}$ (comprobación: $${ans} + ${subtrahend} = ${minuend}$).`
          },
          {
            text: `$${trapNoBorrowDec}$`,
            isCorrect: false,
            explanation: `Olvidaste restarle 1 a las decenas después de prestar a las unidades.`
          },
          {
            text: `$${trapNoBorrowCent}$`,
            isCorrect: false,
            explanation: `Olvidaste descontar el 1 que prestó la centena.`
          },
          {
            text: `$${trapAdd}$`,
            isCorrect: false,
            explanation: `Sumaste ambos números en lugar de restarlos.`
          }
        ],
        uid
      ),
      stepByStepSolution: `1. Empieza por las unidades: como el dígito de arriba es menor, pide 1 prestado a las decenas (+10).\n2. Recuerda bajar en 1 al vecino que prestó antes de restar la siguiente columna.\n3. Resultado: $${ans}$ (verifica: $${ans} + ${subtrahend} = ${minuend}$).`,
      goldenRule: 'El vecino de la izquierda presta 1 (baja −1) y tu columna recibe +10.',
      lifelineHint: `Resta columna por columna de derecha a izquierda y comprueba sumando tu respuesta + ${subtrahend}.`
    };
  }

  private static buildBasRestaCeros(uid: string): GeneratedMathAppliedQuestion {
    const minuend = pickOne([400, 500, 600, 700, 800, 1000]);
    const subtrahend = randInt(124, minuend - 115);
    const ans = minuend - subtrahend;
    const trapNoBorrow = ans + 10;
    const trapWrongBorrow = ans + 100;
    const trapAdd = minuend + subtrahend;

    return {
      id: uid,
      templateId: 'BAS_RESTA_CEROS',
      questionLatex: `Resuelve esta **resta vertical con ceros** (usa el Truco Ninja: resta 1 a ambos números):`,
      diagramImageUrl: buildColumnMathRecipe(minuend, subtrahend, '-', { showAnswer: false }),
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

  private static buildBasProblemasSumaResta(uid: string): GeneratedMathAppliedQuestion {
    const item1 = pickOne([18, 24, 27, 32, 35]);
    const item2 = pickOne([14, 16, 19, 23, 28]);
    const totalSpent = item1 + item2;
    const paidWith = totalSpent < 80 ? 100 : 200;
    const change = paidWith - totalSpent;

    return {
      id: uid,
      templateId: 'BAS_PROBLEMAS_SUMA_RESTA',
      questionLatex: `En la feria escolar compras un cuaderno de **Bs. ${item1}** y un estuche de **Bs. ${item2}**. Si pagas con un billete de **Bs. ${paidWith}**, ¿cuánto cambio te devuelven?`,
      options: shuffleChoices(
        [
          {
            text: `Bs. $${change}$`,
            isCorrect: true,
            explanation: `Correcto: gastas $${item1} + ${item2} = \\text{Bs. } ${totalSpent}$, y tu cambio es $${paidWith} - ${totalSpent} = \\text{Bs. } ${change}$.`
          },
          {
            text: `Bs. $${totalSpent}$`,
            isCorrect: false,
            explanation: `Bs. ${totalSpent} es lo que gastaste en total, pero la pregunta pide el CAMBIO que te devuelven.`
          },
          {
            text: `Bs. $${paidWith - item1}$`,
            isCorrect: false,
            explanation: `Solo restaste el cuaderno y olvidaste sumar el estuche de Bs. ${item2}.`
          },
          {
            text: `Bs. $${change + 10}$`,
            isCorrect: false,
            explanation: `Revisa la resta con préstamo: $${paidWith} - ${totalSpent} = ${change}$.`
          }
        ],
        uid
      ),
      stepByStepSolution: `1. Sumamos las compras: $${item1} + ${item2} = ${totalSpent}$ Bs.\n2. Restamos al billete: $${paidWith} - ${totalSpent} = ${change}$ Bs (Truco: $${paidWith - 1} - ${totalSpent - 1} = ${change}$).`,
      goldenRule: 'Primero SUMA todo lo que compras, luego RESTA ese total al billete con el que pagas.',
      lifelineHint: `Suma primero ${item1} + ${item2}, y luego réstalo de ${paidWith}.`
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
    const a = pickOne([0.4, 0.6, 0.7, 0.8, 1.2, 1.4, 1.5, 2.3, 2.5, 3.2]);
    const b = pickOne([0.2, 0.3, 0.4, 0.5, 0.6]);
    const ans = Number((a * b).toFixed(2));
    const trapCommaRight = Number((ans * 10).toFixed(2));
    const trapCommaLeft = Number((ans / 10).toFixed(3));
    const trapSum = Number((a + b).toFixed(2));

    return {
      id: uid,
      templateId: 'DEC_MULT_DIV',
      questionLatex: `Resuelve la multiplicación de decimales (cuenta las cifras decimales al final):\n$$${a} \\times ${b}$$`,
      options: shuffleChoices(
        [
          {
            text: `$${formatNum(ans, 2)}$`,
            isCorrect: true,
            explanation: `Correcto: multiplicamos como enteros ($${Math.round(a * 10)} \\times ${Math.round(b * 10)} = ${Math.round(a * 10) * Math.round(b * 10)}$) y contamos 2 lugares decimales → $${formatNum(ans, 2)}$.`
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
    const wrongPct1 = item.pct === 50 ? 20 : Math.max(5, 100 - item.pct);
    const wrongPct2 = Math.min(95, item.pct + 10);
    const rawWrong3 = Math.max(5, Math.round(item.pct / 2));
    const wrongPct3 = rawWrong3 === wrongPct1 || rawWrong3 === wrongPct2 ? item.pct - 5 : rawWrong3;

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
    const ratioPairs: ReadonlyArray<readonly [number, number]> = [
      [2, 3],
      [2, 5],
      [3, 4],
      [3, 5],
      [3, 7],
      [4, 5],
      [4, 7],
      [5, 8]
    ];
    const [a, b] = pickOne(ratioPairs);
    const k = pickOne([2, 3, 4, 5].filter(v => v !== a));
    const c = a * k;
    const x = b * k;
    const trapAdd = b + (c - a);
    const trapProd = a * b !== x && a * b !== trapAdd ? a * b : x + b;
    const trapOff = x - b !== trapAdd && x - b !== trapProd && x - b > 0 ? x - b : x + a;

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
            text: `$x = ${trapAdd}$`,
            isCorrect: false,
            explanation: `Trampa clásica: en proporciones se MULTIPLICA por el mismo factor ($\\times ${k}$), NO se suma la diferencia.`
          },
          {
            text: `$x = ${trapProd}$`,
            isCorrect: false,
            explanation: `Revisa el producto cruzado: $${a} \\cdot x = ${b} \\cdot ${c}$.`
          },
          {
            text: `$x = ${trapOff}$`,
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

  // ==================== FRACCIONES, PORCENTAJES, ÁLGEBRA, 3D Y TRIGONOMETRÍA 2 ====================

  private static buildFracVisualEquiv(uid: string): GeneratedMathAppliedQuestion {
    const bank = [
      { raw: '6/8', simp: '3/4', pct: 75, t1: '2/3', t2: '3/8', t3: '1/2' },
      { raw: '4/10', simp: '2/5', pct: 40, t1: '1/5', t2: '4/5', t3: '2/10' },
      { raw: '9/12', simp: '3/4', pct: 75, t1: '3/6', t2: '2/3', t3: '1/4' },
      { raw: '6/10', simp: '3/5', pct: 60, t1: '2/5', t2: '3/10', t3: '4/5' }
    ];
    const item = pickOne(bank);
    const [rn, rd] = item.raw.split('/');
    const [sn, sd] = item.simp.split('/');
    return {
      id: uid,
      templateId: 'FRAC_VISUAL_EQUIV',
      questionLatex: `Simplifica la fracción $\\frac{${rn}}{${rd}}$ a su forma irreducible equivalente:`,
      diagramImageUrl: buildDecimalGridRecipe(item.pct, `${item.raw} = ?`),
      options: shuffleChoices(
        [
          { text: `$\\frac{${sn}}{${sd}}$`, isCorrect: true, explanation: `Correcto: dividiendo numerador y denominador por su MCD obtenemos $\\frac{${sn}}{${sd}}$.` },
          { text: `$\\frac{${item.t1.split('/')[0]}}{${item.t1.split('/')[1]}}$`, isCorrect: false, explanation: `Divide arriba y abajo por el MISMO número.` },
          { text: `$\\frac{${item.t2.split('/')[0]}}{${item.t2.split('/')[1]}}$`, isCorrect: false, explanation: `Solo simplificaste el numerador y olvidaste dividir el denominador.` },
          { text: `$\\frac{${item.t3.split('/')[0]}}{${item.t3.split('/')[1]}}$`, isCorrect: false, explanation: `Esa fracción no representa la misma porción.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Buscamos un divisor común para $${rn}$ y $${rd}$.\n2. Dividimos ambos por ese mismo número → $\\frac{${sn}}{${sd}}$.`,
      goldenRule: 'Para simplificar una fracción, divide numerador y denominador por el MISMO número.',
      lifelineHint: `Prueba dividiendo ${rn} y ${rd} entre 2 o entre 3.`
    };
  }

  private static buildFracMultDiv(uid: string): GeneratedMathAppliedQuestion {
    const isDiv = randInt(0, 1) === 1;
    if (!isDiv) {
      const a = pickOne([2, 3, 4]);
      const b = pickOne([5, 7]);
      const c = pickOne([1, 2, 3]);
      const d = pickOne([3, 5]);
      return {
        id: uid,
        templateId: 'FRAC_MULT_DIV',
        questionLatex: `Multiplica las fracciones:\n$$\\frac{${a}}{${b}} \\times \\frac{${c}}{${d}}$$`,
        options: shuffleChoices(
          [
            { text: `$\\frac{${a * c}}{${b * d}}$`, isCorrect: true, explanation: `Correcto: en multiplicación se multiplica recto: $\\frac{${a}\\times ${c}}{${b}\\times ${d}} = \\frac{${a * c}}{${b * d}}$.` },
            { text: `$\\frac{${a * d}}{${b * c}}$`, isCorrect: false, explanation: `Multiplicaste en cruz (eso es para dividir, no para multiplicar).` },
            { text: `$\\frac{${a + c}}{${b + d}}$`, isCorrect: false, explanation: `Sumaste en lugar de multiplicar.` },
            { text: `$\\frac{${a * c}}{${b + d}}$`, isCorrect: false, explanation: `También debes multiplicar los denominadores ($${b}\\times ${d}$).` }
          ],
          uid
        ),
        stepByStepSolution: `1. Numerador por numerador: $${a} \\times ${c} = ${a * c}$.\n2. Denominador por denominador: $${b} \\times ${d} = ${b * d}$ → $\\frac{${a * c}}{${b * d}}$.`,
        goldenRule: 'Multiplicar fracciones = RECTO (arriba×arriba, abajo×abajo). Dividir = EN CRUZ (o voltea la segunda y multiplica).',
        lifelineHint: 'Multiplica los dos números de arriba y los dos números de abajo.'
      };
    }

    const a = pickOne([2, 3]);
    const b = pickOne([5, 7]);
    const c = pickOne([1, 3]);
    const d = pickOne([2, 4]);
    return {
      id: uid,
      templateId: 'FRAC_MULT_DIV',
      questionLatex: `Divide las fracciones:\n$$\\frac{${a}}{${b}} \\div \\frac{${c}}{${d}}$$`,
      options: shuffleChoices(
        [
          { text: `$\\frac{${a * d}}{${b * c}}$`, isCorrect: true, explanation: `Correcto: multiplicamos en cruz (o volteamos la segunda): $\\frac{${a}\\times ${d}}{${b}\\times ${c}} = \\frac{${a * d}}{${b * c}}$.` },
          { text: `$\\frac{${a * c}}{${b * d}}$`, isCorrect: false, explanation: `Multiplicaste recto, pero en división se voltea la segunda fracción.` },
          { text: `$\\frac{${b * c}}{${a * d}}$`, isCorrect: false, explanation: `Invertiste el resultado final.` },
          { text: `$\\frac{${a + d}}{${b + c}}$`, isCorrect: false, explanation: `Recuerda multiplicar en cruz, no sumar.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Volteamos la segunda fracción y multiplicamos: $\\frac{${a}}{${b}} \\times \\frac{${d}}{${c}} = \\frac{${a * d}}{${b * c}}$.`,
      goldenRule: 'Dividir fracciones = multiplica en CRUZ (o invierte la 2ª fracción y multiplica recto).',
      lifelineHint: `Calcula (${a} × ${d}) arriba y (${b} × ${c}) abajo.`
    };
  }

  private static buildPctCalculoRapido(uid: string): GeneratedMathAppliedQuestion {
    const pct = pickOne([10, 20, 25, 30, 50]);
    const base = pickOne([60, 80, 120, 200, 300, 400]);
    const ans = (pct * base) / 100;
    return {
      id: uid,
      templateId: 'PCT_CALCULO_RAPIDO',
      questionLatex: `Calcula mentalmente: ¿cuánto es el **${pct}% de ${base}**?`,
      options: shuffleChoices(
        [
          { text: `$${ans}$`, isCorrect: true, explanation: `Correcto: $\\frac{${pct}}{100} \\times ${base} = ${ans}$.` },
          { text: `$${ans * 10}$`, isCorrect: false, explanation: `Olvidaste dividir entre 100.` },
          { text: `$${Math.max(1, ans / 2)}$`, isCorrect: false, explanation: `Revisa el cálculo: 10% de ${base} es ${base / 10}.` },
          { text: `$${base - ans}$`, isCorrect: false, explanation: `Calculaste el porcentaje restante (${100 - pct}%).` }
        ],
        uid
      ),
      stepByStepSolution: `1. El $10\\%$ de $${base}$ es $${base / 10}$.\n2. Multiplicamos por $${pct / 10}$ → $${ans}$.`,
      goldenRule: 'Para hallar el 10% solo quita un cero (o corre la coma 1 lugar); luego multiplica.',
      lifelineHint: `Halla primero el 10% de ${base} (que es ${base / 10}).`
    };
  }

  private static buildAlgTerminosSemejantes(uid: string): GeneratedMathAppliedQuestion {
    const a = randInt(3, 8);
    const b = randInt(3, 7);
    const c = randInt(2, 7);
    const d = pickOne([1, 2, 3, 4, 5].filter(v => v !== b));
    const xRes = a + c;
    const yRes = b - d;
    const fmtY = (val: number): string => {
      if (val === 1) return '+ y';
      if (val === -1) return '- y';
      return val > 0 ? `+ ${val}y` : `- ${Math.abs(val)}y`;
    };
    const dTerm = d === 1 ? 'y' : `${d}y`;
    const ySign = fmtY(yRes);
    const xDiff = a - c === 0 ? a + 1 : a - c;
    return {
      id: uid,
      templateId: 'ALG_TERMINOS_SEMEJANTES',
      questionLatex: `Reduce términos semejantes:\n$$(${a}x + ${b}y) + (${c}x - ${dTerm})$$`,
      options: shuffleChoices(
        [
          { text: `$${xRes}x ${ySign}$`, isCorrect: true, explanation: `Correcto: sumamos $x$ con $x$ ($${a}+${c}=${xRes}$) y $y$ con $y$ ($${b}-${d}=${yRes}$).` },
          { text: `$${xRes + yRes}xy$`, isCorrect: false, explanation: `Nunca puedes mezclar $x$ con $y$ en una suma algebraica.` },
          { text: `$${xRes}x + ${b + d}y$`, isCorrect: false, explanation: `Sumaste los coeficientes de $y$ en vez de restar $${b} - ${d}$.` },
          { text: `$${xDiff}x ${ySign}$`, isCorrect: false, explanation: `Restaste las $x$ en vez de sumar $${a} + ${c}$.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Agrupamos las $x$: $${a}x + ${c}x = ${xRes}x$.\n2. Agrupamos las $y$: $${b}y - ${dTerm} = ${yRes === 1 ? 'y' : yRes === -1 ? '-y' : `${yRes}y`}$.\n3. Resultado: $${xRes}x ${ySign}$.`,
      goldenRule: 'Solo puedes sumar o restar términos con la MISMA letra y el MISMO exponente (manzanas con manzanas).',
      lifelineHint: 'Suma por separado los números que acompañan a x y los que acompañan a y.'
    };
  }

  private static buildAlgProductosNotables(uid: string): GeneratedMathAppliedQuestion {
    const k = pickOne([3, 4, 5, 6, 7]);
    return {
      id: uid,
      templateId: 'ALG_PRODUCTOS_NOTABLES',
      questionLatex: `Desarrolla el binomio al cuadrado:\n$$(x + ${k})^2$$`,
      options: shuffleChoices(
        [
          { text: `$x^2 + ${2 * k}x + ${k * k}$`, isCorrect: true, explanation: `Correcto: $(a+b)^2 = a^2 + 2ab + b^2 = x^2 + ${2 * k}x + ${k * k}$.` },
          { text: `$x^2 + ${k * k}$`, isCorrect: false, explanation: `¡Trampa clásica! Olvidaste el doble producto del medio ($2\\cdot x\\cdot ${k} = ${2 * k}x$).` },
          { text: `$x^2 + ${k}x + ${k * k}$`, isCorrect: false, explanation: `El término del medio es el DOBLE producto ($2\\cdot ${k} = ${2 * k}$), no solo ${k}.` },
          { text: `$x^2 + ${2 * k}x + ${2 * k}$`, isCorrect: false, explanation: `El último término es $${k}^2 = ${k * k}$, no $2\\cdot ${k}$.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Cuadrado del primero: $x^2$.\n2. Doble del primero por el segundo: $2(x)(${k}) = ${2 * k}x$.\n3. Cuadrado del segundo: $${k}^2 = ${k * k}$.`,
      goldenRule: '$(a + b)^2 = a^2 + 2ab + b^2$. ¡Nunca olvides el término central $2ab$!',
      lifelineHint: `Calcula el doble de ${k} para el término con x, y ${k}×${k} para el último número.`
    };
  }

  private static buildAlgFactorComunDif(uid: string): GeneratedMathAppliedQuestion {
    const k = pickOne([3, 4, 5, 6, 7, 9]);
    return {
      id: uid,
      templateId: 'ALG_FACTOR_COMUN_DIF',
      questionLatex: `Factoriza la diferencia de cuadrados:\n$$x^2 - ${k * k}$$`,
      options: shuffleChoices(
        [
          { text: `$(x + ${k})(x - ${k})$`, isCorrect: true, explanation: `Correcto: $a^2 - b^2 = (a+b)(a-b) = (x+${k})(x-${k})$.` },
          { text: `$(x - ${k})^2$`, isCorrect: false, explanation: `$(x-${k})^2 = x^2 - ${2 * k}x + ${k * k}$, no es igual a $x^2 - ${k * k}$.` },
          { text: `$(x + ${k})^2$`, isCorrect: false, explanation: `Debe llevar un signo $+$ y un signo $-$ para que se anule el término central.` },
          { text: `$(x - ${k * k})(x + 1)$`, isCorrect: false, explanation: `Debes sacar la raíz cuadrada de $${k * k}$, que es $${k}$.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Raíz de $x^2$ es $x$; raíz de $${k * k}$ es $${k}$.\n2. Escribimos suma por diferencia: $(x + ${k})(x - ${k})$.`,
      goldenRule: 'Diferencia de cuadrados: $a^2 - b^2 = (a + b)(a - b)$.',
      lifelineHint: `Saca la raíz cuadrada de ${k * k} y pon un paréntesis con + y otro con −.`
    };
  }

  private static buildAlgEcuacionesFracc(uid: string): GeneratedMathAppliedQuestion {
    const d = pickOne([2, 3, 4, 5]);
    const b = pickOne([2, 3, 4]);
    const c = pickOne([5, 6, 7, 8]);
    const x = (c - b) * d;
    return {
      id: uid,
      templateId: 'ALG_ECUACIONES_FRACC',
      questionLatex: `Resuelve la ecuación con fracción:\n$$\\frac{x}{${d}} + ${b} = ${c}$$`,
      options: shuffleChoices(
        [
          { text: `$x = ${x}$`, isCorrect: true, explanation: `Correcto: $\\frac{x}{${d}} = ${c - b} \\Rightarrow x = ${c - b} \\times ${d} = ${x}$.` },
          { text: `$x = ${(c + b) * d}$`, isCorrect: false, explanation: `Sumaste ${b} en vez de restarlo al otro lado.` },
          { text: `$x = ${c - b}$`, isCorrect: false, explanation: `Olvidaste multiplicar por el denominador $${d}$.` },
          { text: `$x = ${Math.max(1, x - d)}$`, isCorrect: false, explanation: `Revisa la multiplicación: $(${c} - ${b}) \\times ${d} = ${x}$.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Restamos $${b}$ a ambos lados: $\\frac{x}{${d}} = ${c - b}$.\n2. Multiplicamos ambos lados por $${d}$: $x = ${c - b} \\times ${d} = ${x}$.`,
      goldenRule: 'Primero despeja sumas/restas, luego pasa el denominador multiplicando al otro lado.',
      lifelineHint: `Resta ${c} − ${b} primero, y el resultado multiplícalo por ${d}.`
    };
  }

  private static buildAlgCuadraticaFormula(uid: string): GeneratedMathAppliedQuestion {
    const bank = [
      { eq: 'x^2 - 5x + 6 = 0', ans: 'x = 2 \\text{ y } x = 3', t1: 'x = -2 \\text{ y } x = -3', t2: 'x = 1 \\text{ y } x = 6', t3: 'x = 2 \\text{ y } x = -3', step: '(x - 2)(x - 3) = 0 → x = 2 y x = 3.' },
      { eq: 'x^2 - 7x + 12 = 0', ans: 'x = 3 \\text{ y } x = 4', t1: 'x = -3 \\text{ y } x = -4', t2: 'x = 2 \\text{ y } x = 6', t3: 'x = 3 \\text{ y } x = -4', step: '(x - 3)(x - 4) = 0 → x = 3 y x = 4.' },
      { eq: 'x^2 - x - 6 = 0', ans: 'x = 3 \\text{ y } x = -2', t1: 'x = -3 \\text{ y } x = 2', t2: 'x = 6 \\text{ y } x = -1', t3: 'x = 3 \\text{ y } x = 2', step: '(x - 3)(x + 2) = 0 → x = 3 y x = -2.' }
    ];
    const s = pickOne(bank);
    return {
      id: uid,
      templateId: 'ALG_CUADRATICA_FORMULA',
      questionLatex: `Halla las dos soluciones (raíces) de la ecuación cuadrática:\n$$${s.eq}$$`,
      options: shuffleChoices(
        [
          { text: `$${s.ans}$`, isCorrect: true, explanation: `Correcto: factorizando ${s.step}` },
          { text: `$${s.t1}$`, isCorrect: false, explanation: `¡Cuidado con los signos! Si $(x - r) = 0$, la raíz es $+r$, no $-r$.` },
          { text: `$${s.t2}$`, isCorrect: false, explanation: `Esos números no cumplen la suma del término central.` },
          { text: `$${s.t3}$`, isCorrect: false, explanation: `Revisa el producto de los signos de ambas raíces.` }
        ],
        uid
      ),
      stepByStepSolution: s.step,
      goldenRule: 'Ecuación de 2° grado: factoriza $(x-r_1)(x-r_2)=0$ o aplica $x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}$.',
      lifelineHint: 'Sustituye mentalmente los valores de las opciones en la ecuación para verificar cuál da 0.'
    };
  }

  private static buildAlgSistemasProblemas(uid: string): GeneratedMathAppliedQuestion {
    const x = pickOne([6, 7, 8, 9]);
    const y = pickOne([2, 3, 4]);
    const sum = x + y;
    const diff = x - y;
    return {
      id: uid,
      templateId: 'ALG_SISTEMAS_PROBLEMAS',
      questionLatex: `La suma de dos números es **${sum}** y su diferencia es **${diff}**. ¿Cuál es el número **mayor**?`,
      options: shuffleChoices(
        [
          { text: `$${x}$`, isCorrect: true, explanation: `Correcto: sumando las ecuaciones $2x = ${sum + diff} \\Rightarrow x = ${x}$ (y el menor es $${y}$).` },
          { text: `$${y}$`, isCorrect: false, explanation: `$${y}$ es el número MENOR, pero la pregunta pide el MAYOR.` },
          { text: `$${sum + diff}$`, isCorrect: false, explanation: `Olvidaste dividir entre 2 ($2x = ${sum + diff}$).` },
          { text: `$${x + 1}$`, isCorrect: false, explanation: `Verifica: $${x} + ${y} = ${sum}$ y $${x} - ${y} = ${diff}$.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Planteamos: $x + y = ${sum}$ y $x - y = ${diff}$.\n2. Sumamos ambas: $2x = ${sum + diff} \\Rightarrow x = ${x}$.`,
      goldenRule: 'Si te dan suma $S$ y diferencia $D$: el mayor es $\\frac{S+D}{2}$ y el menor es $\\frac{S-D}{2}$.',
      lifelineHint: `Suma ${sum} + ${diff} y divide el resultado entre 2.`
    };
  }

  private static buildGeo3dPrismasCubos(uid: string): GeneratedMathAppliedQuestion {
    const a = pickOne([2, 3, 4, 5, 7]);
    const vol = a * a * a;
    const trapFace = a * a;
    const trapSurf = 6 * a * a;
    const trapLin = 3 * a !== trapFace ? 3 * a : 4 * a;
    return {
      id: uid,
      templateId: 'GEO3D_PRISMAS_CUBOS',
      questionLatex: `¿Cuál es el **volumen** de un cubo cuya arista mide **$a = ${a}\\text{ cm}$**?`,
      options: shuffleChoices(
        [
          { text: `$${vol}\\text{ cm}^3$`, isCorrect: true, explanation: `Correcto: $V = a^3 = ${a}^3 = ${vol}\\text{ cm}^3$.` },
          { text: `$${trapFace}\\text{ cm}^3$`, isCorrect: false, explanation: `$${a}^2 = ${trapFace}$ es el área de UNA cara, no el volumen 3D.` },
          { text: `$${trapSurf}\\text{ cm}^3$`, isCorrect: false, explanation: `$6a^2$ es el área superficial total, no el volumen.` },
          { text: `$${trapLin}\\text{ cm}^3$`, isCorrect: false, explanation: `Multiplicaste linealmente en vez de elevar al cubo ($${a}\\times ${a}\\times ${a}$).` }
        ],
        uid
      ),
      stepByStepSolution: `1. Fórmula del cubo: $V = a \\times a \\times a = a^3$.\n2. $V = ${a}^3 = ${vol}\\text{ cm}^3$.`,
      goldenRule: 'Volumen del cubo: $V = a^3$. Volumen del prisma rectangular: $V = \\text{largo} \\times \\text{ancho} \\times \\text{alto}$.',
      lifelineHint: `Multiplica ${a} × ${a} × ${a}.`
    };
  }

  private static buildGeo3dConoEsfera(uid: string): GeneratedMathAppliedQuestion {
    const r = pickOne([3, 6, 9]);
    const h = pickOne([4, 5, 7, 8]);
    const volCoef = (r * r * h) / 3;
    const cylCoef = r * r * h;
    const trap1 = r * h !== volCoef ? r * h : 2 * volCoef;
    const trap2 = 2 * volCoef !== trap1 ? 2 * volCoef : volCoef + h;
    return {
      id: uid,
      templateId: 'GEO3D_CONO_ESFERA',
      questionLatex: `Calcula el volumen de un **cono** de radio **$r = ${r}\\text{ cm}$** y altura **$h = ${h}\\text{ cm}$** (deja $\\pi$ indicado):`,
      options: shuffleChoices(
        [
          { text: `$${volCoef}\\pi\\text{ cm}^3$`, isCorrect: true, explanation: `Correcto: $V_{\\text{cono}} = \\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi(${r}^2)(${h}) = ${volCoef}\\pi$.` },
          { text: `$${cylCoef}\\pi\\text{ cm}^3$`, isCorrect: false, explanation: `¡Trampa clásica! Olvidaste dividir entre 3 (ese es el volumen del cilindro).` },
          { text: `$${trap1}\\pi\\text{ cm}^3$`, isCorrect: false, explanation: `Olvidaste elevar el radio al cuadrado ($r^2$) o aplicar el factor $\\frac{1}{3}$.` },
          { text: `$${trap2}\\pi\\text{ cm}^3$`, isCorrect: false, explanation: `Revisa la fórmula del cono: lleva factor $\\frac{1}{3}$.` }
        ],
        uid
      ),
      stepByStepSolution: `1. El cono es exactamente la tercera parte de un cilindro: $V = \\frac{\\pi r^2 h}{3}$.\n2. $V = \\frac{\\pi (${r * r})(${h})}{3} = ${volCoef}\\pi\\text{ cm}^3$.`,
      goldenRule: 'Todo cuerpo terminado en punta (cono o pirámide) divide entre 3: $V = \\frac{A_{\\text{base}} \\cdot h}{3}$.',
      lifelineHint: `Calcula ${r}² × ${h} y divide entre 3.`
    };
  }

  private static buildTrig2IdentidadPitagorica(uid: string): GeneratedMathAppliedQuestion {
    const bank = [
      { given: '\\sin\\theta = \\frac{3}{5}', ask: '\\cos\\theta', ans: '\\frac{4}{5}', t1: '\\frac{2}{5}', t2: '\\frac{3}{4}', t3: '\\frac{5}{4}', step: '\\cos\\theta = \\sqrt{1 - (3/5)^2} = \\sqrt{16/25} = 4/5.' },
      { given: '\\cos\\theta = \\frac{4}{5}', ask: '\\sin\\theta', ans: '\\frac{3}{5}', t1: '\\frac{1}{5}', t2: '\\frac{4}{3}', t3: '\\frac{5}{3}', step: '\\sin\\theta = \\sqrt{1 - (4/5)^2} = \\sqrt{9/25} = 3/5.' },
      { given: '\\cos\\theta = \\frac{5}{13}', ask: '\\sin\\theta', ans: '\\frac{12}{13}', t1: '\\frac{8}{13}', t2: '\\frac{5}{12}', t3: '\\frac{13}{12}', step: '\\sin\\theta = \\sqrt{1 - (5/13)^2} = \\sqrt{144/169} = 12/13.' },
      { given: '\\sin\\theta = \\frac{12}{13}', ask: '\\cos\\theta', ans: '\\frac{5}{13}', t1: '\\frac{1}{13}', t2: '\\frac{12}{5}', t3: '\\frac{13}{5}', step: '\\cos\\theta = \\sqrt{1 - (12/13)^2} = \\sqrt{25/169} = 5/13.' },
      { given: '\\sin\\theta = \\frac{8}{17}', ask: '\\cos\\theta', ans: '\\frac{15}{17}', t1: '\\frac{9}{17}', t2: '\\frac{8}{15}', t3: '\\frac{17}{15}', step: '\\cos\\theta = \\sqrt{1 - (8/17)^2} = \\sqrt{225/289} = 15/17.' },
      { given: '\\cos\\theta = \\frac{7}{25}', ask: '\\sin\\theta', ans: '\\frac{24}{25}', t1: '\\frac{18}{25}', t2: '\\frac{7}{24}', t3: '\\frac{25}{24}', step: '\\sin\\theta = \\sqrt{1 - (7/25)^2} = \\sqrt{576/625} = 24/25.' }
    ];
    const s = pickOne(bank);
    return {
      id: uid,
      templateId: 'TRIG2_IDENTIDAD_PITAGORICA',
      questionLatex: `Si $\\theta$ es un ángulo agudo y $${s.given}$, usa la identidad $\\sin^2\\theta + \\cos^2\\theta = 1$ para hallar $${s.ask}$:`,
      options: shuffleChoices(
        [
          { text: `$${s.ans}$`, isCorrect: true, explanation: `Correcto: ${s.step}` },
          { text: `$${s.t1}$`, isCorrect: false, explanation: `Restaste directo $1 - \\text{fracción}$ sin elevar al cuadrado ni sacar raíz.` },
          { text: `$${s.t2}$`, isCorrect: false, explanation: `Ese valor corresponde a una razón entre catetos (tangente/cotangente).` },
          { text: `$${s.t3}$`, isCorrect: false, explanation: `El seno y el coseno nunca pueden ser mayores que 1.` }
        ],
        uid
      ),
      stepByStepSolution: s.step,
      goldenRule: 'Identidad fundamental: $\\sin^2\\theta + \\cos^2\\theta = 1$ (Pitágoras en el círculo unitario).',
      lifelineHint: 'Recuerda las ternas pitagóricas 3-4-5, 5-12-13, 8-15-17 y 7-24-25.'
    };
  }

  private static buildTrig2LeySenos(uid: string): GeneratedMathAppliedQuestion {
    const a = pickOne([6, 8, 10, 12]);
    // a / sen(30°) = b / sen(90°) => a / (1/2) = b / 1 => b = 2a
    const b = 2 * a;
    return {
      id: uid,
      templateId: 'TRIG2_LEY_SENOS',
      questionLatex: `Por la Ley de Senos ($\\frac{a}{\\sin A} = \\frac{b}{\\sin B}$), si $a = ${a}$, $A = 30^\\circ$ y $B = 90^\\circ$, ¿cuánto vale $b$?`,
      options: shuffleChoices(
        [
          { text: `$b = ${b}$`, isCorrect: true, explanation: `Correcto: $\\frac{${a}}{1/2} = \\frac{b}{1} \\Rightarrow b = ${b}$.` },
          { text: `$b = ${a / 2}$`, isCorrect: false, explanation: `Dividiste entre 2 en vez de dividir entre $1/2$ (que multiplica por 2).` },
          { text: `$b = ${a}$`, isCorrect: false, explanation: `Como $B > A$, el lado $b$ debe ser mayor que $a$.` },
          { text: `$b = ${a * 3}$`, isCorrect: false, explanation: `Revisa los valores: $\\sin 30^\\circ = 1/2$ y $\\sin 90^\\circ = 1$.` }
        ],
        uid
      ),
      stepByStepSolution: `1. $\\frac{${a}}{\\sin 30^\\circ} = \\frac{b}{\\sin 90^\\circ} \\Rightarrow \\frac{${a}}{0.5} = \\frac{b}{1}$.\n2. $b = ${b}$.`,
      goldenRule: 'Ley de Senos: $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$.',
      lifelineHint: 'Sustituye sen(30°) = 0.5 y sen(90°) = 1.'
    };
  }

  private static buildTrig2AplicacionesAlturas(uid: string): GeneratedMathAppliedQuestion {
    const dist = pickOne([10, 15, 20, 25]);
    // Con ángulo de elevación 45°, tan(45°) = 1 => altura = distancia
    return {
      id: uid,
      templateId: 'TRIG2_APLICACIONES_ALTURAS',
      questionLatex: `Desde un punto a **${dist} metros** de la base de un árbol, observas su punta con un ángulo de elevación de **$45^\\circ$**. ¿Cuál es la altura del árbol?`,
      options: shuffleChoices(
        [
          { text: `$${dist}\\text{ m}$`, isCorrect: true, explanation: `Correcto: $\\tan(45^\\circ) = \\frac{h}{${dist}} = 1 \\Rightarrow h = ${dist}\\text{ m}$.` },
          { text: `$${dist * 2}\\text{ m}$`, isCorrect: false, explanation: `Recuerda que $\\tan 45^\\circ = 1$, por lo que altura y base son iguales.` },
          { text: `$${dist / 2}\\text{ m}$`, isCorrect: false, explanation: `Usaste $\\sin 30^\\circ$ en vez de $\\tan 45^\\circ = 1$.` },
          { text: `$${dist + 5}\\text{ m}$`, isCorrect: false, explanation: `En un triángulo rectángulo de $45^\\circ$, ambos catetos miden lo mismo.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Usamos tangente: $\\tan(45^\\circ) = \\frac{\\text{altura}}{\\text{distancia}}$.\n2. Como $\\tan(45^\\circ) = 1$, la altura es exactamente igual a la distancia: $${dist}\\text{ m}$.`,
      goldenRule: 'Para hallar alturas con distancia horizontal y ángulo de elevación: $h = d \\cdot \\tan(\\theta)$.',
      lifelineHint: 'En un ángulo de 45°, tan(45°) = 1.'
    };
  }

  // ==================== CURRÍCULO BOLIVIA + MATIFIC ====================

  private static buildAriEnterosSignos(uid: string): GeneratedMathAppliedQuestion {
    const isMult = randInt(0, 1) === 1;
    if (isMult) {
      const a = -pickOne([3, 4, 5, 6]);
      const b = -pickOne([2, 3, 4, 5]);
      const ans = a * b;
      return {
        id: uid,
        templateId: 'ARI_ENTEROS_SIGNOS',
        questionLatex: `Aplica la ley de signos en la multiplicación:\n$$(${a}) \\times (${b})$$`,
        options: shuffleChoices(
          [
            { text: `$+${ans}$`, isCorrect: true, explanation: `Correcto: menos por menos da MÁS → $(${a})(${b}) = +${ans}$.` },
            { text: `$-${ans}$`, isCorrect: false, explanation: `¡Trampa clásica! Signos iguales multiplicados siempre dan POSITIVO ($-$ por $-$ = $+$).` },
            { text: `$${a + b}$`, isCorrect: false, explanation: `Sumaste los números en lugar de multiplicarlos.` },
            { text: `$+${Math.abs(a) + Math.abs(b)}$`, isCorrect: false, explanation: `Multiplica los valores absolutos ($${Math.abs(a)}\\times ${Math.abs(b)}$), no los sumes.` }
          ],
          uid
        ),
        stepByStepSolution: `1. Ley de signos: $(-) \\times (-) = (+)$.\n2. Multiplicamos: $${Math.abs(a)} \\times ${Math.abs(b)} = ${ans}$ → $+${ans}$.`,
        goldenRule: 'Multiplicación/División de signos: iguales = POSITIVO ($+$); distintos = NEGATIVO ($-$).',
        lifelineHint: 'Recuerda: "el enemigo de mi enemigo es mi amigo" → (−) × (−) = (+).'
      };
    }

    const debt = randInt(6, 12);
    const pay = randInt(2, debt - 2);
    const ans = -debt + pay;
    return {
      id: uid,
      templateId: 'ARI_ENTEROS_SIGNOS',
      questionLatex: `Resuelve la suma de números enteros (deudas y pagos):\n$$-${debt} + ${pay}$$`,
      options: shuffleChoices(
        [
          { text: `$${ans}$`, isCorrect: true, explanation: `Correcto: debes ${debt} y pagas ${pay}, todavía debes ${Math.abs(ans)} → $${ans}$.` },
          { text: `$+${Math.abs(ans)}$`, isCorrect: false, explanation: `El resultado lleva el signo del número con mayor valor absoluto ($-${debt}$).` },
          { text: `$-${debt + pay}$`, isCorrect: false, explanation: `Como tienen signos distintos, se RESTAN sus valores, no se suman.` },
          { text: `$+${debt + pay}$`, isCorrect: false, explanation: `Error de signo y operación: resta ${debt} − ${pay} y conserva el signo del mayor.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Signos distintos se restan: $${debt} - ${pay} = ${Math.abs(ans)}$.\n2. Gana el signo del mayor ($-${debt}$) → $${ans}$.`,
      goldenRule: 'Suma de enteros: signos distintos se RESTAN y queda el signo del número más grande.',
      lifelineHint: `Piensa en dinero: debes Bs. ${debt} y pagas Bs. ${pay}. ¿Sigues debiendo?`
    };
  }

  private static buildAlgValorNumerico(uid: string): GeneratedMathAppliedQuestion {
    const a = pickOne([2, 3, 4]);
    const b = pickOne([3, 5, 7]);
    const x = pickOne([2, 3, 4]);
    const ans = a * x * x + b;
    return {
      id: uid,
      templateId: 'ALG_VALOR_NUMERICO',
      questionLatex: `Halla el valor numérico del polinomio $P(x) = ${a}x^2 + ${b}$ cuando **$x = ${x}$**:`,
      options: shuffleChoices(
        [
          { text: `$${ans}$`, isCorrect: true, explanation: `Correcto: primero la potencia $${x}^2 = ${x * x}$, luego $${a}(${x * x}) + ${b} = ${ans}$.` },
          { text: `$${(a * x) * (a * x) + b}$`, isCorrect: false, explanation: `¡Trampa clásica! Multiplicaste $${a}\\times ${x}$ antes de elevar al cuadrado. Primero siempre va el exponente.` },
          { text: `$${a * x + b}$`, isCorrect: false, explanation: `Olvidaste elevar $x$ al cuadrado ($${x}^2 = ${x * x}$).` },
          { text: `$${a * x * x}$`, isCorrect: false, explanation: `Olvidaste sumar el término $+${b}$.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Sustituimos $x = ${x}$: $P(${x}) = ${a}(${x})^2 + ${b}$.\n2. Primero potencia: $${x}^2 = ${x * x}$.\n3. Multiplicamos y sumamos: $${a} \\times ${x * x} + ${b} = ${ans}$.`,
      goldenRule: 'En valor numérico, el exponente SIEMPRE se calcula antes que la multiplicación.',
      lifelineHint: `Calcula primero ${x}² = ${x * x}, luego multiplica por ${a} y suma ${b}.`
    };
  }

  private static buildEstMediaPromedio(uid: string): GeneratedMathAppliedQuestion {
    const sets = [
      { nums: [60, 70, 80, 90], avg: 75 },
      { nums: [50, 70, 80, 100], avg: 75 },
      { nums: [65, 75, 85, 95], avg: 80 },
      { nums: [70, 80, 90, 100], avg: 85 }
    ];
    const s = pickOne(sets);
    const sum = s.nums.reduce((acc, v) => acc + v, 0);
    return {
      id: uid,
      templateId: 'EST_MEDIA_PROMEDIO',
      questionLatex: `Un estudiante obtuvo las notas **${s.nums.join(', ')}** en 4 exámenes. ¿Cuál es su **promedio (media aritmética)**?`,
      options: shuffleChoices(
        [
          { text: `$${s.avg}$`, isCorrect: true, explanation: `Correcto: suma = $${sum}$, dividido entre 4 exámenes = $${s.avg}$.` },
          { text: `$${s.avg + 5}$`, isCorrect: false, explanation: `Revisa la división: $${sum} \\div 4 = ${s.avg}$.` },
          { text: `$${s.avg - 5}$`, isCorrect: false, explanation: `Revisa la suma de las 4 notas ($${sum}$).` },
          { text: `$${sum}$`, isCorrect: false, explanation: `$${sum}$ es la suma total; falta dividir entre la cantidad de datos (4).` }
        ],
        uid
      ),
      stepByStepSolution: `1. Sumamos las 4 notas: $${s.nums.join(' + ')} = ${sum}$.\n2. Dividimos entre 4: $${sum} \\div 4 = ${s.avg}$.`,
      goldenRule: 'Media (Promedio) = $\\frac{\\text{Suma de todos los datos}}{\\text{Cantidad de datos}}$.',
      lifelineHint: `Suma los 4 números y divide el resultado entre 4.`
    };
  }

  private static buildEstMedianaModa(uid: string): GeneratedMathAppliedQuestion {
    const isModa = randInt(0, 1) === 1;
    if (isModa) {
      const modaCases = [
        { list: '12, 14, 13, 14, 15, 14, 12', ans: 14, d1: 12, d2: 13, d3: 15, count: 3 },
        { list: '7, 9, 8, 7, 10, 7, 9', ans: 7, d1: 9, d2: 8, d3: 10, count: 3 },
        { list: '20, 18, 22, 18, 19, 18, 20', ans: 18, d1: 20, d2: 19, d3: 22, count: 3 },
        { list: '5, 6, 4, 6, 8, 6, 5', ans: 6, d1: 5, d2: 4, d3: 8, count: 3 }
      ];
      const c = pickOne(modaCases);
      return {
        id: uid,
        templateId: 'EST_MEDIANA_MODA',
        questionLatex: `En el siguiente conjunto de datos: **${c.list}**, ¿cuál es la **Moda**?`,
        options: shuffleChoices(
          [
            { text: `$${c.ans}$`, isCorrect: true, explanation: `Correcto: el número ${c.ans} es el que MÁS veces se repite (${c.count} veces).` },
            { text: `$${c.d1}$`, isCorrect: false, explanation: `El ${c.d1} se repite 2 veces, pero ${c.ans} se repite ${c.count} veces.` },
            { text: `$${c.d2}$`, isCorrect: false, explanation: `El ${c.d2} solo aparece una vez.` },
            { text: `$${c.d3}$`, isCorrect: false, explanation: `${c.d3} es el valor máximo, no el más repetido.` }
          ],
          uid
        ),
        stepByStepSolution: `1. Contamos repeticiones: ${c.ans} aparece ${c.count} veces (ganador).\n2. Moda = $${c.ans}$.`,
        goldenRule: 'Moda = el dato que está "de moda" (el que MÁS se repite).',
        lifelineHint: 'Cuenta cuál número aparece más veces en la lista.'
      };
    }

    const medianaCases = [
      { raw: '18, 12, 25, 14, 20', sorted: '12, 14, 18, 20, 25', ans: 18, midRaw: 25, d2: 14, d3: 20 },
      { raw: '9, 4, 15, 7, 11', sorted: '4, 7, 9, 11, 15', ans: 9, midRaw: 15, d2: 7, d3: 11 },
      { raw: '30, 10, 50, 20, 40', sorted: '10, 20, 30, 40, 50', ans: 30, midRaw: 50, d2: 20, d3: 40 },
      { raw: '16, 8, 24, 12, 19', sorted: '8, 12, 16, 19, 24', ans: 16, midRaw: 24, d2: 12, d3: 19 }
    ];
    const m = pickOne(medianaCases);
    return {
      id: uid,
      templateId: 'EST_MEDIANA_MODA',
      questionLatex: `Halla la **Mediana** de los datos: **${m.raw}** (¡recuerda ordenarlos primero!):`,
      options: shuffleChoices(
        [
          { text: `$${m.ans}$`, isCorrect: true, explanation: `Correcto: ordenados son ${m.sorted} → el valor justo al medio es ${m.ans}.` },
          { text: `$${m.midRaw}$`, isCorrect: false, explanation: `¡Trampa clásica! Elegiste el que estaba al medio SIN ordenar la lista primero.` },
          { text: `$${m.d2}$`, isCorrect: false, explanation: `${m.d2} queda en segundo lugar al ordenar de menor a mayor.` },
          { text: `$${m.d3}$`, isCorrect: false, explanation: `${m.d3} queda en cuarto lugar al ordenar de menor a mayor.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Ordenamos de menor a mayor: $${m.sorted}$.\n2. El dato central (posición 3 de 5) es $${m.ans}$.`,
      goldenRule: 'Mediana = el dato del MEDIO después de ordenar de menor a mayor.',
      lifelineHint: 'Ordena los 5 números de menor a mayor y toma el tercero.'
    };
  }

  private static buildEstProbabilidadBasica(uid: string): GeneratedMathAppliedQuestion {
    const scenarios = [
      { q: 'Lanzas un dado normal (caras 1 al 6). ¿Cuál es la probabilidad de sacar un número **par** (2, 4 o 6)?', ans: '1/2 (50%)', t1: '1/6', t2: '1/3', t3: '2/3', step: 'Hay 3 casos favorables (2, 4, 6) de 6 totales: 3/6 = 1/2 = 50%.' },
      { q: 'En una bolsa hay **3 pelotas rojas** y **5 azules**. Si sacas 1 sin mirar, ¿cuál es la probabilidad de que sea **roja**?', ans: '3/8', t1: '3/5', t2: '5/8', t3: '1/3', step: 'Total de pelotas = 3 + 5 = 8. Probabilidad de roja = 3/8.' },
      { q: 'En una caja hay **4 fichas verdes** y **6 amarillas**. Si sacas 1 al azar, ¿cuál es la probabilidad de sacar una **verde**?', ans: '4/10 (40%)', t1: '4/6', t2: '6/10', t3: '1/4', step: 'Total = 4 + 6 = 10 fichas. Probabilidad = 4/10 = 40%.' },
      { q: 'Lanzas un dado normal (1 al 6). ¿Cuál es la probabilidad de sacar un número **mayor que 4** (5 o 6)?', ans: '2/6 (1/3)', t1: '4/6', t2: '1/6', t3: '3/6', step: 'Solo 5 y 6 son mayores que 4 (2 casos favorables de 6): 2/6 = 1/3.' },
      { q: 'Una ruleta tiene **8 sectores iguales**: 2 rojos, 3 azules y 3 amarillos. ¿Cuál es la probabilidad de caer en **rojo**?', ans: '2/8 (25%)', t1: '2/6', t2: '3/8', t3: '1/2', step: 'Hay 2 sectores rojos de 8 totales: 2/8 = 1/4 = 25%.' },
      { q: 'En un curso hay **5 niños** y **7 niñas**. Si eligen 1 representante al azar, ¿cuál es la probabilidad de que sea **niño**?', ans: '5/12', t1: '5/7', t2: '7/12', t3: '1/5', step: 'Total de estudiantes = 5 + 7 = 12. Probabilidad = 5/12.' }
    ];
    const s = pickOne(scenarios);
    return {
      id: uid,
      templateId: 'EST_PROBABILIDAD_BASICA',
      questionLatex: s.q,
      options: shuffleChoices(
        [
          { text: s.ans, isCorrect: true, explanation: `Correcto: ${s.step}` },
          { text: s.t1, isCorrect: false, explanation: `Revisa el denominador: siempre va el TOTAL de casos posibles.` },
          { text: s.t2, isCorrect: false, explanation: `Cuenta los casos favorables (los que pide la pregunta).` },
          { text: s.t3, isCorrect: false, explanation: `Divide casos favorables entre casos totales.` }
        ],
        uid
      ),
      stepByStepSolution: s.step,
      goldenRule: 'Regla de Laplace: $P = \\frac{\\text{Casos Favorables}}{\\text{Casos Totales}}$.',
      lifelineHint: 'Divide lo que quieres que salga entre el total de posibilidades.'
    };
  }

  private static buildFunRectaPendiente(uid: string): GeneratedMathAppliedQuestion {
    const m = pickOne([2, 3, -2, 4]);
    const b = pickOne([1, -3, 5, -1]);
    const bStr = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
    return {
      id: uid,
      templateId: 'FUN_RECTA_PENDIENTE',
      questionLatex: `En la función lineal $y = ${m}x ${bStr}$, ¿cuál es la **pendiente ($m$)** y el **corte con el eje Y ($b$)**?`,
      options: shuffleChoices(
        [
          { text: `$m = ${m},\\; b = ${b}$`, isCorrect: true, explanation: `Correcto: en $y = mx + b$, el número con $x$ es la pendiente ($${m}$) y el número suelto es el corte ($${b}$).` },
          { text: `$m = ${b},\\; b = ${m}$`, isCorrect: false, explanation: `Los invertiste: la pendiente $m$ SIEMPRE es el coeficiente que multiplica a $x$.` },
          { text: `$m = ${-m},\\; b = ${b}$`, isCorrect: false, explanation: `Cambiaste el signo de la pendiente.` },
          { text: `$m = ${m},\\; b = ${-b}$`, isCorrect: false, explanation: `Conserva el signo del término independiente $${b}$.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Comparamos con $y = mx + b$.\n2. $m = ${m}$ (inclinación) y $b = ${b}$ (corte vertical).`,
      goldenRule: 'En $y = mx + b$: $m$ es la pendiente (acompaña a $x$) y $b$ es donde corta al eje vertical $Y$.',
      lifelineHint: 'La pendiente m es siempre el número pegado a la x.'
    };
  }

  private static buildFunParabolaVertice(uid: string): GeneratedMathAppliedQuestion {
    const h = pickOne([1, 2, 3, -2]);
    const k = pickOne([-4, -1, 2, 5]);
    const hExpr = h >= 0 ? `x - ${h}` : `x + ${Math.abs(h)}`;
    const kExpr = k >= 0 ? `+ ${k}` : `- ${Math.abs(k)}`;
    return {
      id: uid,
      templateId: 'FUN_PARABOLA_VERTICE',
      questionLatex: `¿Cuál es el vértice $V(h, k)$ de la parábola $y = (${hExpr})^2 ${kExpr}$?`,
      options: shuffleChoices(
        [
          { text: `$V(${h}, ${k})$`, isCorrect: true, explanation: `Correcto: en $y = (x-h)^2 + k$, a $h$ se le cambia el signo y $k$ conserva su signo → $(${h}, ${k})$.` },
          { text: `$V(${-h}, ${k})$`, isCorrect: false, explanation: `¡Trampa clásica! Dentro del paréntesis el signo de $h$ se invierte.` },
          { text: `$V(${h}, ${-k})$`, isCorrect: false, explanation: `A $k$ (el número de afuera) NO se le cambia el signo.` },
          { text: `$V(${k}, ${h})$`, isCorrect: false, explanation: `Invertiste las coordenadas $(x, y)$.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Igualamos el paréntesis a 0: $${hExpr} = 0 \\Rightarrow h = ${h}$.\n2. El valor afuera es $k = ${k}$ → $V(${h}, ${k})$.`,
      goldenRule: 'Vértice de $y = a(x - h)^2 + k$: dentro del paréntesis cambia signo ($h$), afuera mantiene signo ($k$).',
      lifelineHint: '¿Qué valor de x hace que el paréntesis valga 0? Ese es h.'
    };
  }

  private static buildFinPresupuestoAhorro(uid: string): GeneratedMathAppliedQuestion {
    const allowance = pickOne([50, 80, 100, 120]);
    const spend = pickOne([20, 30, 40]);
    const savePerWeek = allowance - spend;
    const weeks = pickOne([3, 4, 5]);
    const totalSaved = savePerWeek * weeks;
    return {
      id: uid,
      templateId: 'FIN_PRESUPUESTO_AHORRO',
      questionLatex: `Recibes **Bs. ${allowance}** por semana para tus gastos. Si gastas **Bs. ${spend}** cada semana y ahorras el resto, ¿cuánto tendrás ahorrado en **${weeks} semanas**?`,
      options: shuffleChoices(
        [
          { text: `Bs. $${totalSaved}$`, isCorrect: true, explanation: `Correcto: ahorras $${allowance} - ${spend} = \\text{Bs. } ${savePerWeek}$ por semana × ${weeks} semanas = Bs. $${totalSaved}$.` },
          { text: `Bs. $${savePerWeek}$`, isCorrect: false, explanation: `Bs. ${savePerWeek} es lo que ahorras en 1 sola semana; falta multiplicar por ${weeks} semanas.` },
          { text: `Bs. $${allowance * weeks}$`, isCorrect: false, explanation: `Olvidaste restar los Bs. ${spend} que gastas cada semana.` },
          { text: `Bs. $${spend * weeks}$`, isCorrect: false, explanation: `Eso es lo que GASTASTE en ${weeks} semanas, no lo que ahorraste.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Ahorro semanal = $${allowance} - ${spend} = ${savePerWeek}$ Bs.\n2. En ${weeks} semanas = $${savePerWeek} \\times ${weeks} = ${totalSaved}$ Bs.`,
      goldenRule: 'Ahorro = Ingresos − Gastos. Multiplica tu ahorro semanal por el número de semanas para planear metas.',
      lifelineHint: `Calcula primero cuánto te sobra en 1 semana (${allowance} − ${spend}) y multiplícalo por ${weeks}.`
    };
  }

  private static buildFinCompararOfertas(uid: string): GeneratedMathAppliedQuestion {
    const offers = [
      { item: 'jugos', qtyA: 3, unitA: 8, qtyB: 5, unitB: 7, winner: 'B' as const },
      { item: 'cuadernos', qtyA: 4, unitA: 9, qtyB: 6, unitB: 8, winner: 'B' as const },
      { item: 'yogures', qtyA: 2, unitA: 6, qtyB: 5, unitB: 7, winner: 'A' as const },
      { item: 'lápices', qtyA: 6, unitA: 3, qtyB: 4, unitB: 4, winner: 'A' as const },
      { item: 'empanadas', qtyA: 3, unitA: 7, qtyB: 6, unitB: 6, winner: 'B' as const },
      { item: 'barras de cereal', qtyA: 4, unitA: 5, qtyB: 3, unitB: 6, winner: 'A' as const }
    ];
    const o = pickOne(offers);
    const totalA = o.qtyA * o.unitA;
    const totalB = o.qtyB * o.unitB;
    const isB = o.winner === 'B';
    return {
      id: uid,
      templateId: 'FIN_COMPARAR_OFERTAS',
      questionLatex: `En el mercado hay 2 ofertas de **${o.item}**:\n- **Oferta A:** ${o.qtyA} ${o.item} por **Bs. ${totalA}**\n- **Oferta B:** ${o.qtyB} ${o.item} por **Bs. ${totalB}**\n¿Cuál oferta conviene más (es más barata por unidad)?`,
      options: shuffleChoices(
        [
          {
            text: `Oferta B (Bs. ${o.unitB} c/u)`,
            isCorrect: isB,
            explanation: isB
              ? `Correcto: Oferta A cuesta $${totalA} \\div ${o.qtyA} = \\text{Bs. } ${o.unitA}$ c/u; Oferta B cuesta $${totalB} \\div ${o.qtyB} = \\text{Bs. } ${o.unitB}$ c/u. ¡Conviene la B!`
              : `Cada unidad en B sale a Bs. ${o.unitB}, más caro que en A (Bs. ${o.unitA} c/u).`
          },
          {
            text: `Oferta A (Bs. ${o.unitA} c/u)`,
            isCorrect: !isB,
            explanation: !isB
              ? `Correcto: Oferta A cuesta $${totalA} \\div ${o.qtyA} = \\text{Bs. } ${o.unitA}$ c/u; Oferta B cuesta $${totalB} \\div ${o.qtyB} = \\text{Bs. } ${o.unitB}$ c/u. ¡Conviene la A!`
              : `Cada unidad en A sale a Bs. ${o.unitA}, más caro que en B (Bs. ${o.unitB} c/u).`
          },
          { text: 'Cuestan exactamente igual', isCorrect: false, explanation: `Divide el precio entre la cantidad en cada oferta: Bs. ${o.unitA} vs. Bs. ${o.unitB}.` },
          { text: 'No se puede saber', isCorrect: false, explanation: `Sí se puede: calcula el precio unitario dividiendo precio ÷ cantidad.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Precio unitario A = $${totalA} \\div ${o.qtyA} = ${o.unitA}$ Bs/u.\n2. Precio unitario B = $${totalB} \\div ${o.qtyB} = ${o.unitB}$ Bs/u.\n3. Conviene la **Oferta ${o.winner}** porque cuesta menos por unidad.`,
      goldenRule: 'Para saber qué oferta conviene más, calcula siempre el PRECIO UNITARIO = Precio Total ÷ Cantidad.',
      lifelineHint: `Divide ${totalA} ÷ ${o.qtyA} y compáralo con ${totalB} ÷ ${o.qtyB}.`
    };
  }

  private static buildFinInteresSimple(uid: string): GeneratedMathAppliedQuestion {
    const capital = pickOne([200, 400, 500, 1000]);
    const rate = pickOne([5, 10]);
    const years = pickOne([2, 3]);
    const interest = (capital * rate * years) / 100;
    return {
      id: uid,
      templateId: 'FIN_INTERES_SIMPLE',
      questionLatex: `Depositas **Bs. ${capital}** en una cuenta de ahorro escolar que paga **${rate}% de interés simple anual**. ¿Cuánto dinero extra (interés) ganarás en **${years} años**?`,
      options: shuffleChoices(
        [
          { text: `Bs. $${interest}$`, isCorrect: true, explanation: `Correcto: $I = \\frac{${capital} \\times ${rate} \\times ${years}}{100} = \\text{Bs. } ${interest}$.` },
          { text: `Bs. $${interest / years}$`, isCorrect: false, explanation: `Ese es el interés de 1 solo año; falta multiplicar por ${years} años.` },
          { text: `Bs. $${capital + interest}$`, isCorrect: false, explanation: `Ese es el monto TOTAL (capital + interés); la pregunta solo pide el dinero EXTRA ganado.` },
          { text: `Bs. $${interest * 10}$`, isCorrect: false, explanation: `Olvidaste dividir el porcentaje entre 100.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Fórmula de interés simple: $I = C \\cdot r \\cdot t$.\n2. $I = ${capital} \\times \\frac{${rate}}{100} \\times ${years} = ${interest}$ Bs.`,
      goldenRule: 'Interés simple: $I = \\frac{\\text{Capital} \\times \\text{Tasa (\\%)} \\times \\text{Tiempo}}{100}$.',
      lifelineHint: `Calcula el ${rate}% de ${capital} (1 año) y multiplícalo por ${years} años.`
    };
  }

  // ==================== BLOQUE A: LECCIONES ESPECÍFICAS ====================

  private static buildBasMultDosCifras(uid: string): GeneratedMathAppliedQuestion {
    const a = randInt(14, 48);
    const b = randInt(12, 29);
    const units = b % 10;
    const tens = Math.floor(b / 10) * 10;
    const p1 = a * units;
    const p2 = a * tens;
    const ans = a * b;
    const forgotZero = p1 + a * Math.floor(b / 10);
    return {
      id: uid,
      templateId: 'BAS_MULT_DOS_CIFRAS',
      questionLatex: `Multiplica por 2 cifras (recuerda el cero escalera al pasar a las decenas): $$${a} \\times ${b}$$`,
      options: shuffleChoices(
        [
          { text: `$${ans}$`, isCorrect: true, explanation: `Correcto: $${a} \\times ${units} = ${p1}$ y $${a} \\times ${tens} = ${p2}$ → $${p1} + ${p2} = ${ans}$.` },
          { text: `$${forgotZero}$`, isCorrect: false, explanation: `Olvidaste correr un lugar (poner el 0) al multiplicar por la decena $${tens}$.` },
          { text: `$${ans + 10}$`, isCorrect: false, explanation: `Error de llevada en las decenas: revisa la suma parcial $${p1} + ${p2}$.` },
          { text: `$${Math.max(10, ans - a)}$`, isCorrect: false, explanation: `Multiplicaste por ${b - 1} en lugar de ${b}.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Multiplicamos por las unidades: $${a} \\times ${units} = ${p1}$.\n2. Multiplicamos por las decenas (agregando un 0): $${a} \\times ${tens} = ${p2}$.\n3. Sumamos ambos resultados: $${p1} + ${p2} = ${ans}$.`,
      goldenRule: 'Al multiplicar por la segunda cifra (decenas), SIEMPRE deja un espacio (o 0) a la derecha antes de sumar.',
      lifelineHint: `Separa ${b} en ${tens} + ${units}: calcula ${a}×${tens} y súmale ${a}×${units}.`
    };
  }

  private static buildBasDivDosCifras(uid: string): GeneratedMathAppliedQuestion {
    const divisor = pickOne([12, 15, 16, 18, 24, 25]);
    const quotient = randInt(6, 18);
    const dividend = divisor * quotient;
    return {
      id: uid,
      templateId: 'BAS_DIV_DOS_CIFRAS',
      questionLatex: `Calcula la división exacta con divisor de 2 cifras: $$${dividend} \\div ${divisor}$$`,
      options: shuffleChoices(
        [
          { text: `$${quotient}$`, isCorrect: true, explanation: `Correcto: $${divisor} \\times ${quotient} = ${dividend}$.` },
          { text: `$${quotient + 1}$`, isCorrect: false, explanation: `Comprueba: $${divisor} \\times ${quotient + 1} = ${divisor * (quotient + 1)}$ (se pasa de ${dividend}).` },
          { text: `$${Math.max(2, quotient - 1)}$`, isCorrect: false, explanation: `Comprueba: $${divisor} \\times ${quotient - 1} = ${divisor * (quotient - 1)}$ (falta ${divisor}).` },
          { text: `$${quotient + 2}$`, isCorrect: false, explanation: `Demasiado grande: $${divisor} \\times ${quotient + 2} = ${divisor * (quotient + 2)}$.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Estimamos cuántas veces cabe $${divisor}$ en $${dividend}$.\n2. Probamos $${divisor} \\times ${quotient} = ${dividend}$.\n3. Residuo = 0 → Cociente exacto = **${quotient}**.`,
      goldenRule: 'Usa la prueba inversa para verificar al instante: Cociente × Divisor debe dar el Dividendo.',
      lifelineHint: `Piensa: ¿qué número multiplicado por ${divisor} termina igual que ${dividend}?`
    };
  }

  private static buildFracPropiaImpropiaMixta(uid: string): GeneratedMathAppliedQuestion {
    const den = pickOne([3, 4, 5, 6, 7]);
    const whole = randInt(1, 4);
    const validRems = Array.from({ length: den - 1 }, (_, i) => i + 1).filter(
      r => r !== whole && r !== den - r
    );
    const rem = validRems.length > 0 ? pickOne(validRems) : randInt(1, den - 1);
    const num = whole * den + rem;
    const toMixed = randInt(0, 1) === 0;

    if (toMixed) {
      const altRem = den - rem !== rem ? den - rem : (rem % (den - 1)) + 1;
      const altWhole = rem !== whole ? rem : whole + 2;
      return {
        id: uid,
        templateId: 'FRAC_PROPIA_IMPROPIA_MIXTA',
        questionLatex: `Convierte la fracción impropia a **número mixto** (entero + fracción): $$\\frac{${num}}{${den}}$$`,
        options: shuffleChoices(
          [
            { text: `$${whole}\\frac{${rem}}{${den}}$`, isCorrect: true, explanation: `Correcto: $${num} \\div ${den} = ${whole}$ enteros y sobran $${rem}$ → $${whole}\\frac{${rem}}{${den}}$.` },
            { text: `$${altWhole}\\frac{${whole}}{${den}}$`, isCorrect: false, explanation: `Invertiste o cambiaste el entero ($${whole}$) con el numerador ($${rem}$).` },
            { text: `$${whole + 1}\\frac{${rem}}{${den}}$`, isCorrect: false, explanation: `Con ${whole + 1} enteros ya tendrías ${(whole + 1) * den} partes, que se pasa de ${num}.` },
            { text: `$${whole}\\frac{${altRem}}{${den}}$`, isCorrect: false, explanation: `El residuo es $${num} - ${whole * den} = ${rem}$, no $${altRem}$.` }
          ],
          uid
        ),
        stepByStepSolution: `1. Dividimos numerador entre denominador: $${num} \\div ${den} = ${whole}$ y sobra $${rem}$.\n2. El cociente ($${whole}$) es el entero, el residuo ($${rem}$) va arriba y el denominador ($${den}$) se mantiene → $${whole}\\frac{${rem}}{${den}}$.`,
        goldenRule: 'Fracción impropia → Mixto: divide numerador ÷ denominador. Cociente = entero, Residuo = nuevo numerador.',
        lifelineHint: `¿Cuántas veces completas cabe ${den} dentro de ${num}? Lo que sobra queda arriba.`
      };
    }

    const trapMulWrong = whole * rem + den !== num && whole * rem + den !== whole + rem ? whole * rem + den : num + den;
    return {
      id: uid,
      templateId: 'FRAC_PROPIA_IMPROPIA_MIXTA',
      questionLatex: `Convierte el número mixto a **fracción impropia**: $$${whole}\\frac{${rem}}{${den}}$$`,
      options: shuffleChoices(
        [
          { text: `$\\frac{${num}}{${den}}$`, isCorrect: true, explanation: `Correcto: $(${whole} \\times ${den}) + ${rem} = ${num}$ → $\\frac{${num}}{${den}}$.` },
          { text: `$\\frac{${whole + rem}}{${den}}$`, isCorrect: false, explanation: `Sumaste el entero con el numerador sin multiplicar por el denominador $${den}$.` },
          { text: `$\\frac{${trapMulWrong}}{${den}}$`, isCorrect: false, explanation: `Se multiplica entero × denominador y luego se suma el numerador.` },
          { text: `$\\frac{${num}}{${whole === den ? den + 1 : whole}}$`, isCorrect: false, explanation: `El denominador SIEMPRE se mantiene igual ($${den}$).` }
        ],
        uid
      ),
      stepByStepSolution: `1. Multiplicamos el entero por el denominador: $${whole} \\times ${den} = ${whole * den}$.\n2. Sumamos el numerador: $${whole * den} + ${rem} = ${num}$.\n3. Mantenemos el denominador $${den}$ → $\\frac{${num}}{${den}}$.`,
      goldenRule: 'Mixto → Impropia: $(\\text{Entero} \\times \\text{Denominador}) + \\text{Numerador}$, manteniendo el mismo denominador.',
      lifelineHint: `Multiplica ${whole} × ${den} y súmale ${rem}.`
    };
  }

  private static buildFracHomogeneas(uid: string): GeneratedMathAppliedQuestion {
    const den = pickOne([5, 7, 8, 9, 10, 12]);
    const isAdd = randInt(0, 1) === 0;
    const a = isAdd ? randInt(1, Math.floor(den / 2)) : randInt(Math.ceil(den / 2) + 1, den - 1);
    const b = isAdd ? randInt(1, den - a - 1) : randInt(1, a - 1);
    const resNum = isAdd ? a + b : a - b;
    const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));
    const g = gcd(resNum, den);
    const simpNum = resNum / g;
    const simpDen = den / g;
    const correctLatex = `$\\frac{${simpNum}}{${simpDen}}$`;
    const wrongSumDen = `$\\frac{${resNum}}{${isAdd ? den * 2 : 1}}$`;

    return {
      id: uid,
      templateId: 'FRAC_HOMOGENEAS',
      questionLatex: `Resuelve la operación con **fracciones homogéneas** (igual denominador) y simplifica si es posible: $$\\frac{${a}}{${den}} ${isAdd ? '+' : '-'} \\frac{${b}}{${den}}$$`,
      options: shuffleChoices(
        [
          { text: correctLatex, isCorrect: true, explanation: `Correcto: se conserva el denominador $${den}$ y operamos arriba: $${a} ${isAdd ? '+' : '-'} ${b} = ${resNum}$${g > 1 ? `, simplificado = $\\frac{${simpNum}}{${simpDen}}$` : ''}.` },
          { text: wrongSumDen, isCorrect: false, explanation: `¡Trampa clásica! NUNCA se suman ni se restan los denominadores cuando son iguales.` },
          { text: `$\\frac{${resNum + 1}}{${den}}$`, isCorrect: false, explanation: `Revisa la cuenta de los numeradores: $${a} ${isAdd ? '+' : '-'} ${b} = ${resNum}$.` },
          { text: `$\\frac{${Math.max(1, resNum - 1)}}{${den}}$`, isCorrect: false, explanation: `Te faltó o sobró 1 en el numerador.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Como ambas fracciones tienen el mismo denominador ($${den}$), lo copiamos igual.\n2. Operamos solo arriba: $${a} ${isAdd ? '+' : '-'} ${b} = ${resNum}$ → $\\frac{${resNum}}{${den}}$${g > 1 ? `.\n3. Simplificamos dividiendo entre ${g}: $\\frac{${simpNum}}{${simpDen}}$.` : '.'}`,
      goldenRule: 'Fracciones homogéneas: conserva el MISMO denominador y solo suma o resta los numeradores.',
      lifelineHint: `El número de abajo (${den}) NO cambia. Solo calcula ${a} ${isAdd ? '+' : '-'} ${b}.`
    };
  }

  private static buildFracMcmHeterogeneas(uid: string): GeneratedMathAppliedQuestion {
    const scenarios = [
      { a: 1, b: 4, c: 1, d: 6, op: '+' as const, mcm: 12, num1: 3, num2: 2, resN: 5, resD: 12 },
      { a: 5, b: 6, c: 1, d: 4, op: '-' as const, mcm: 12, num1: 10, num2: 3, resN: 7, resD: 12 },
      { a: 1, b: 3, c: 1, d: 6, op: '+' as const, mcm: 6, num1: 2, num2: 1, resN: 1, resD: 2 },
      { a: 3, b: 4, c: 1, d: 8, op: '-' as const, mcm: 8, num1: 6, num2: 1, resN: 5, resD: 8 },
      { a: 2, b: 5, c: 3, d: 10, op: '+' as const, mcm: 10, num1: 4, num2: 3, resN: 7, resD: 10 },
      { a: 5, b: 8, c: 1, d: 6, op: '-' as const, mcm: 24, num1: 15, num2: 4, resN: 11, resD: 24 }
    ];
    const s = pickOne(scenarios);
    const wrongDirect = `$\\frac{${s.op === '+' ? s.a + s.c : Math.abs(s.a - s.c)}}{${s.op === '+' ? s.b + s.d : Math.abs(s.b - s.d)}}$`;

    const rawResN = s.op === '+' ? s.num1 + s.num2 : s.num1 - s.num2;
    const trapOffN = rawResN + 1 !== s.a + s.c ? rawResN + 1 : rawResN + 2;

    return {
      id: uid,
      templateId: 'FRAC_MCM_HETEROGENEAS',
      questionLatex: `Resuelve usando el **Mínimo Común Múltiplo (MCM)** de los denominadores y simplifica: $$\\frac{${s.a}}{${s.b}} ${s.op} \\frac{${s.c}}{${s.d}}$$`,
      options: shuffleChoices(
        [
          { text: `$\\frac{${s.resN}}{${s.resD}}$`, isCorrect: true, explanation: `Correcto: $\\text{MCM}(${s.b}, ${s.d}) = ${s.mcm}$. Convertimos a $\\frac{${s.num1}}{${s.mcm}} ${s.op} \\frac{${s.num2}}{${s.mcm}} = \\frac{${rawResN}}{${s.mcm}}$ = $\\frac{${s.resN}}{${s.resD}}$.` },
          { text: wrongDirect, isCorrect: false, explanation: `¡Error clásico! No puedes sumar/restar denominadores directo sin hallar primero el MCM.` },
          { text: `$\\frac{${trapOffN}}{${s.mcm}}$`, isCorrect: false, explanation: `Revisa el paso de dividir el MCM ($${s.mcm}$) entre cada denominador y multiplicar por su numerador.` },
          { text: `$\\frac{${s.a + s.c}}{${s.mcm}}$`, isCorrect: false, explanation: `Hallaste bien el MCM ($${s.mcm}$), pero olvidaste multiplicar cada numerador por su factor.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Hallamos el $\\text{MCM}(${s.b}, ${s.d}) = ${s.mcm}$.\n2. Dividimos ${s.mcm} entre cada denominador y multiplicamos arriba: $\\frac{${s.num1}}{${s.mcm}} ${s.op} \\frac{${s.num2}}{${s.mcm}}$.\n3. Operamos arriba: $\\frac{${s.op === '+' ? s.num1 + s.num2 : s.num1 - s.num2}}{${s.mcm}}$${s.resD !== s.mcm ? ` = $\\frac{${s.resN}}{${s.resD}}$` : ''}.`,
      goldenRule: 'Con MCM: 1) Halla MCM de denominadores, 2) Divide el MCM por el de abajo y multiplica por el de arriba, 3) Suma/resta.',
      lifelineHint: `El MCM de ${s.b} y ${s.d} es ${s.mcm}. Convierte ambas fracciones a denominador ${s.mcm}.`
    };
  }

  private static buildFracMultiplicacionSola(uid: string): GeneratedMathAppliedQuestion {
    const isOfQuantity = randInt(0, 1) === 0;
    if (isOfQuantity) {
      const den = pickOne([4, 5, 6, 8]);
      const num = randInt(2, den - 1);
      const mult = randInt(3, 12);
      const total = den * mult * 2;
      const ans = (num * total) / den;
      return {
        id: uid,
        templateId: 'FRAC_MULTIPLICACION_SOLA',
        questionLatex: `Calcula la fracción de una cantidad (la palabra **"de"** significa multiplicar): $$\\frac{${num}}{${den}} \\text{ de } ${total}$$`,
        options: shuffleChoices(
          [
            { text: `$${ans}$`, isCorrect: true, explanation: `Correcto: dividimos $${total} \\div ${den} = ${total / den}$ y multiplicamos por $${num}$ → $${ans}$.` },
            { text: `$${total / den}$`, isCorrect: false, explanation: `Ese valor es solo $\\frac{1}{${den}}$ de ${total}; falta multiplicar por ${num}.` },
            { text: `$${ans + den}$`, isCorrect: false, explanation: `Revisa la multiplicación $(${total} \\div ${den}) \\times ${num}$.` },
            { text: `$${Math.round((den * total) / num)}$`, isCorrect: false, explanation: `Invertiste la fracción: se divide entre el de abajo (${den}) y se multiplica por el de arriba (${num}).` }
          ],
          uid
        ),
        stepByStepSolution: `1. Dividimos el total entre el denominador: $${total} \\div ${den} = ${total / den}$.\n2. Multiplicamos por el numerador: $${total / den} \\times ${num} = ${ans}$.`,
        goldenRule: 'La palabra "DE" en fracciones significa MULTIPLICAR: divide por el de abajo y multiplica por el de arriba.',
        lifelineHint: `Primero calcula ${total} ÷ ${den} y luego multiplica el resultado por ${num}.`
      };
    }

    const a = pickOne([2, 3, 4]);
    const b = pickOne([5, 7]);
    const c = pickOne([3, 5]);
    const d = pickOne([4, 8]);
    const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));
    const rawN = a * c;
    const rawD = b * d;
    const g = gcd(rawN, rawD);
    return {
      id: uid,
      templateId: 'FRAC_MULTIPLICACION_SOLA',
      questionLatex: `Multiplica las fracciones (recto: numerador×numerador y denominador×denominador) y simplifica: $$\\frac{${a}}{${b}} \\times \\frac{${c}}{${d}}$$`,
      options: shuffleChoices(
        [
          { text: `$\\frac{${rawN / g}}{${rawD / g}}$`, isCorrect: true, explanation: `Correcto: $\\frac{${a}\\times ${c}}{${b}\\times ${d}} = \\frac{${rawN}}{${rawD}}$${g > 1 ? ` = $\\frac{${rawN / g}}{${rawD / g}}$` : ''}.` },
          { text: `$\\frac{${a * d}}{${b * c}}$`, isCorrect: false, explanation: `Multiplicaste en cruz (eso es solo para DIVISIÓN). En multiplicación se multiplica recto.` },
          { text: `$\\frac{${a + c}}{${b + d}}$`, isCorrect: false, explanation: `Sumaste los números en lugar de multiplicarlos.` },
          { text: `$\\frac{${rawN / g + 1}}{${rawD / g}}$`, isCorrect: false, explanation: `Revisa la multiplicación del numerador: $${a} \\times ${c} = ${rawN}$.` }
        ],
        uid
      ),
      stepByStepSolution: `1. En multiplicación de fracciones se multiplica **en línea recta** (arriba con arriba, abajo con abajo).\n2. Numerador: $${a} \\times ${c} = ${rawN}$. Denominador: $${b} \\times ${d} = ${rawD}$, quedando $\\frac{${rawN}}{${rawD}}$.\n3. ${g > 1 ? `Simplificamos dividiendo arriba y abajo entre ${g}: $\\frac{${rawN} \\div ${g}}{${rawD} \\div ${g}} = \\frac{${rawN / g}}{${rawD / g}}$.` : `La fracción $\\frac{${rawN}}{${rawD}}$ ya es irreducible.`}`,
      goldenRule: 'Multiplicación de fracciones = RECTO (arriba × arriba y abajo × abajo).',
      lifelineHint: `Multiplica ${a}×${c} arriba y ${b}×${d} abajo.`
    };
  }

  private static buildFracDivisionProblemas(uid: string): GeneratedMathAppliedQuestion {
    const a = pickOne([2, 3, 4]);
    const b = pickOne([3, 5]);
    const c = pickOne([1, 2]);
    const d = pickOne([4, 5, 7]);
    const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));
    const rawN = a * d;
    const rawD = b * c;
    const g = gcd(rawN, rawD);
    return {
      id: uid,
      templateId: 'FRAC_DIVISION_PROBLEMAS',
      questionLatex: `Divide las fracciones (invierte la segunda fracción y multiplica recto) y simplifica: $$\\frac{${a}}{${b}} \\div \\frac{${c}}{${d}}$$`,
      options: shuffleChoices(
        [
          { text: `$\\frac{${rawN / g}}{${rawD / g}}$`, isCorrect: true, explanation: `Correcto: $\\frac{${a}}{${b}} \\times \\frac{${d}}{${c}} = \\frac{${rawN}}{${rawD}}$${g > 1 ? ` = $\\frac{${rawN / g}}{${rawD / g}}$` : ''}.` },
          { text: `$\\frac{${a * c}}{${b * d}}$`, isCorrect: false, explanation: `Multiplicaste recto sin invertir la segunda fracción.` },
          { text: `$\\frac{${rawD / g}}{${rawN / g}}$`, isCorrect: false, explanation: `Invertiste la primera fracción en vez de la segunda.` },
          { text: `$\\frac{${rawN / g + 1}}{${rawD / g}}$`, isCorrect: false, explanation: `Revisa el producto cruzado $${a} \\times ${d} = ${rawN}$.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Conservamos la primera fracción ($\\frac{${a}}{${b}}$), cambiamos $\\div$ por $\\times$ e invertimos la segunda ($\\frac{${d}}{${c}}$): $\\frac{${a}}{${b}} \\times \\frac{${d}}{${c}}$.\n2. Multiplicamos en línea recta: arriba $${a} \\times ${d} = ${rawN}$, abajo $${b} \\times ${c} = ${rawD}$, obteniendo $\\frac{${rawN}}{${rawD}}$.\n3. ${g > 1 ? `Simplificamos dividiendo ambos entre ${g}: $\\frac{${rawN / g}}{${rawD / g}}$.` : `La fracción $\\frac{${rawN}}{${rawD}}$ ya es irreducible.`}`,
      goldenRule: 'División de fracciones: "Conserva, Cambia a ×, Voltea la segunda" (o multiplica en cruz).',
      lifelineHint: `Voltea la segunda fracción a ${d}/${c} y multiplica recto.`
    };
  }

  private static buildDecDivisionSola(uid: string): GeneratedMathAppliedQuestion {
    const cases = [
      { a: '4.8', b: '0.4', ans: '12', wrong1: '1.2', wrong2: '0.12', wrong3: '24', step: '48 ÷ 4 = 12' },
      { a: '6', b: '0.5', ans: '12', wrong1: '3', wrong2: '1.2', wrong3: '30', step: '60 ÷ 5 = 12' },
      { a: '7.5', b: '1.5', ans: '5', wrong1: '0.5', wrong2: '50', wrong3: '4.5', step: '75 ÷ 15 = 5' },
      { a: '3.6', b: '0.6', ans: '6', wrong1: '0.6', wrong2: '60', wrong3: '3', step: '36 ÷ 6 = 6' },
      { a: '9.6', b: '0.8', ans: '12', wrong1: '1.2', wrong2: '8', wrong3: '14', step: '96 ÷ 8 = 12' }
    ];
    const item = pickOne(cases);
    return {
      id: uid,
      templateId: 'DEC_DIVISION_SOLA',
      questionLatex: `Divide los decimales (corre la coma igual en ambos números para quitar la coma del divisor): $$${item.a} \\div ${item.b}$$`,
      options: shuffleChoices(
        [
          { text: `$${item.ans}$`, isCorrect: true, explanation: `Correcto: al correr 1 lugar la coma en ambos números queda $${item.step}$.` },
          { text: `$${item.wrong1}$`, isCorrect: false, explanation: `Corriste la coma solo en el divisor o pusiste una coma extra al resultado.` },
          { text: `$${item.wrong2}$`, isCorrect: false, explanation: `Verifica cuántas veces cabe ${item.b} dentro de ${item.a}.` },
          { text: `$${item.wrong3}$`, isCorrect: false, explanation: `Revisa la división entera equivalente: $${item.step}$.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Multiplicamos dividendo y divisor por 10 para eliminar la coma del divisor.\n2. Nos queda la división exacta: $${item.step}$.`,
      goldenRule: 'Para dividir con coma en el divisor, corre la coma el MISMO número de lugares en ambos números.',
      lifelineHint: `Multiplica los dos números por 10 para que desaparezca la coma: queda ${item.step.split('=')[0]}.`
    };
  }

  private static buildDecRedondeoComparacion(uid: string): GeneratedMathAppliedQuestion {
    const isCompare = randInt(0, 1) === 0;
    if (isCompare) {
      const pairs = [
        { opts: ['0.6', '0.58', '0.09', '0.499'], ans: '0.6', exp: '$0.6 = 0.600$, que es mayor que $0.580$, $0.499$ y $0.090$.' },
        { opts: ['0.5', '0.25', '0.45', '0.08'], ans: '0.5', exp: '$0.5 = 0.50$, que es mayor que $0.45$, $0.25$ y $0.08$.' },
        { opts: ['1.2', '1.19', '1.08', '1.15'], ans: '1.2', exp: '$1.2 = 1.20$, que le gana a $1.19$, $1.15$ y $1.08$.' }
      ];
      const p = pickOne(pairs);
      return {
        id: uid,
        templateId: 'DEC_REDONDEO_COMPARACION',
        questionLatex: `¿Cuál de los siguientes números decimales es el **MAYOR**? *(Tip: rellena con ceros para compararlos con la misma cantidad de cifras)*`,
        options: shuffleChoices(
          p.opts.map(o => ({
            text: `$${o}$`,
            isCorrect: o === p.ans,
            explanation: o === p.ans ? `Correcto: ${p.exp}` : `Cuidado con la trampa visual: tener más cifras no lo hace mayor. ${p.exp}`
          })),
          uid
        ),
        stepByStepSolution: `1. Igualamos la cantidad de decimales agregando ceros a la derecha.\n2. ${p.exp}`,
        goldenRule: 'Para comparar decimales, agrega ceros a la derecha hasta que todos tengan el mismo largo (0.5 = 0.50 > 0.25).',
        lifelineHint: 'Agrégale ceros a la derecha al número más corto (ej. 0.5 → 0.50) y compara.'
      };
    }

    const rounds = [
      { raw: '3.47', ans: '3.5', w1: '3.4', w2: '3.40', w3: '4.0', why: 'Como la centésima es 7 (≥ 5), el 4 sube a 5 → 3.5.' },
      { raw: '6.82', ans: '6.8', w1: '6.9', w2: '7.0', w3: '6.0', why: 'Como la centésima es 2 (< 5), el 8 se queda igual → 6.8.' },
      { raw: '2.36', ans: '2.4', w1: '2.3', w2: '2.0', w3: '3.0', why: 'Como la centésima es 6 (≥ 5), el 3 sube a 4 → 2.4.' }
    ];
    const r = pickOne(rounds);
    return {
      id: uid,
      templateId: 'DEC_REDONDEO_COMPARACION',
      questionLatex: `Redondea el número decimal **$${r.raw}$** a las **décimas** (1 cifra después de la coma):`,
      options: shuffleChoices(
        [
          { text: `$${r.ans}$`, isCorrect: true, explanation: `Correcto: ${r.why}` },
          { text: `$${r.w1}$`, isCorrect: false, explanation: `Revisa la cifra que sigue a las décimas: ${r.why}` },
          { text: `$${r.w2}$`, isCorrect: false, explanation: `No redondees al entero; la pregunta pide a las DÉCIMAS (1 cifra tras la coma).` },
          { text: `$${r.w3}$`, isCorrect: false, explanation: `Demasiado lejos de ${r.raw}.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Miramos la cifra siguiente (centésimas).\n2. ${r.why}`,
      goldenRule: 'Regla del redondeo: si la cifra siguiente es 5 o más (5, 6, 7, 8, 9), sube +1; si es menor que 5, se queda igual.',
      lifelineHint: 'Mira el segundo número después de la coma: ¿es 5 o mayor?'
    };
  }

  // ==================== BLOQUE B: SECUNDARIA MEDIA ====================

  private static buildAriPrimosDivisibilidad(uid: string): GeneratedMathAppliedQuestion {
    const items = [
      {
        q: '¿Cuál es la **descomposición en factores primos** de **$36$**?',
        ans: '$2^2 \\times 3^2$',
        w1: '$4 \\times 9$',
        w2: '$2 \\times 3^3$',
        w3: '$2^3 \\times 3$',
        exp: '$36 = 2 \\times 18 = 2 \\times 2 \\times 9 = 2^2 \\times 3^2$. (4 y 9 no son primos).'
      },
      {
        q: '¿Cuál es la **descomposición en factores primos** de **$60$**?',
        ans: '$2^2 \\times 3 \\times 5$',
        w1: '$4 \\times 15$',
        w2: '$2 \\times 3^2 \\times 5$',
        w3: '$2^3 \\times 3 \\times 5$',
        exp: '$60 = 2 \\times 30 = 2^2 \\times 15 = 2^2 \\times 3 \\times 5$.'
      },
      {
        q: 'Según los criterios de divisibilidad, ¿cuál número es divisible por **3** y por **5** al mismo tiempo?',
        ans: '$135$',
        w1: '$125$',
        w2: '$123$',
        w3: '$140$',
        exp: '$135$ termina en 5 (divisible por 5) y la suma de sus cifras es $1+3+5=9$ (múltiplo de 3).'
      },
      {
        q: '¿Cuál de los siguientes números es **primo** (solo divisible por 1 y por sí mismo)?',
        ans: '$29$',
        w1: '$27$',
        w2: '$21$',
        w3: '$33$',
        exp: '$29$ solo se divide por 1 y 29 ($27=3\\times 9$, $21=3\\times 7$, $33=3\\times 11$).'
      }
    ];
    const item = pickOne(items);
    return {
      id: uid,
      templateId: 'ARI_PRIMOS_DIVISIBILIDAD',
      questionLatex: item.q,
      options: shuffleChoices(
        [
          { text: item.ans, isCorrect: true, explanation: `Correcto: ${item.exp}` },
          { text: item.w1, isCorrect: false, explanation: `Revisa: ${item.exp}` },
          { text: item.w2, isCorrect: false, explanation: `No cumple el criterio: ${item.exp}` },
          { text: item.w3, isCorrect: false, explanation: `Comprueba multiplicando los factores: ${item.exp}` }
        ],
        uid
      ),
      stepByStepSolution: `1. Aplicamos divisibilidad (2: par, 3: suma de cifras múltiplo de 3, 5: termina en 0 o 5).\n2. ${item.exp}`,
      goldenRule: 'Número primo = solo tiene 2 divisores (1 y él mismo). Divisible por 3 si la suma de sus cifras es múltiplo de 3.',
      lifelineHint: 'Recuerda: un factor primo NO puede dividirse más (2, 3, 5, 7, 11...).'
    };
  }

  private static buildAriPotenciasRaices(uid: string): GeneratedMathAppliedQuestion {
    const items = [
      { q: 'Calcula: $$\\sqrt{144} + 2^3$$', ans: '$20$', w1: '$18$', w2: '$22$', w3: '$78$', exp: '$\\sqrt{144} = 12$ y $2^3 = 8$ → $12 + 8 = 20$.' },
      { q: 'Calcula: $$\\sqrt{81} + 3^2$$', ans: '$18$', w1: '$15$', w2: '$12$', w3: '$90$', exp: '$\\sqrt{81} = 9$ y $3^2 = 9$ → $9 + 9 = 18$.' },
      { q: 'Calcula: $$\\sqrt[3]{27} + 5^2$$', ans: '$28$', w1: '$34$', w2: '$13$', w3: '$19$', exp: '$\\sqrt[3]{27} = 3$ (porque $3^3=27$) y $5^2 = 25$ → $3 + 25 = 28$.' },
      { q: 'Calcula: $$\\sqrt{64} \\times 2^2$$', ans: '$32$', w1: '$16$', w2: '$12$', w3: '$64$', exp: '$\\sqrt{64} = 8$ y $2^2 = 4$ → $8 \\times 4 = 32$.' }
    ];
    const item = pickOne(items);
    return {
      id: uid,
      templateId: 'ARI_POTENCIAS_RAICES',
      questionLatex: item.q,
      options: shuffleChoices(
        [
          { text: item.ans, isCorrect: true, explanation: `Correcto: ${item.exp}` },
          { text: item.w1, isCorrect: false, explanation: `Cuidado: $2^3$ es $2\\times 2\\times 2 = 8$, NO $2\\times 3$. ${item.exp}` },
          { text: item.w2, isCorrect: false, explanation: `Revisa cada raíz y potencia por separado: ${item.exp}` },
          { text: item.w3, isCorrect: false, explanation: `La raíz cuadrada busca un número que multiplicado por sí mismo dé el radicando. ${item.exp}` }
        ],
        uid
      ),
      stepByStepSolution: `1. Resolvemos primero raíces y potencias por separado.\n2. ${item.exp}`,
      goldenRule: 'Potencia = multiplicar la base por sí misma ($2^3 = 2\\cdot 2\\cdot 2 = 8$). Raíz = operación inversa.',
      lifelineHint: 'Calcula primero la raíz y la potencia por separado, y al final opera los resultados.'
    };
  }

  private static buildFacFactorComun(uid: string): GeneratedMathAppliedQuestion {
    const items = [
      { q: 'Factoriza sacando el **Factor Común (Caso I)**: $$6x^2 + 9x$$', ans: '$3x(2x + 3)$', w1: '$3(2x^2 + 3x)$', w2: '$6x(x + 3)$', w3: '$3x(2x + 9)$', exp: 'El MCD de 6 y 9 es 3; la letra repetida de menor exponente es $x$ → $3x(2x + 3)$.' },
      { q: 'Factoriza sacando el **Factor Común (Caso I)**: $$8a^2 - 12a$$', ans: '$4a(2a - 3)$', w1: '$2a(4a - 6)$', w2: '$4a(2a - 12)$', w3: '$4(2a^2 - 3a)$', exp: 'El MCD de 8 y 12 es 4 y la letra común es $a$ → $4a(2a - 3)$.' },
      { q: 'Factoriza sacando el **Factor Común (Caso I)**: $$5x^3 + 10x^2$$', ans: '$5x^2(x + 2)$', w1: '$5x(x^2 + 2x)$', w2: '$5x^2(x + 10)$', w3: '$10x^2(x + 1)$', exp: 'MCD(5,10) = 5 y menor exponente $x^2$ → $5x^2(x + 2)$.' },
      { q: 'Factoriza sacando el **Factor Común (Caso I)**: $$12y^2 + 18y$$', ans: '$6y(2y + 3)$', w1: '$3y(4y + 6)$', w2: '$6y(2y + 18)$', w3: '$6(2y^2 + 3y)$', exp: 'MCD(12,18) = 6 y letra común $y$ → $6y(2y + 3)$.' }
    ];
    const item = pickOne(items);
    return {
      id: uid,
      templateId: 'FAC_FACTOR_COMUN',
      questionLatex: item.q,
      options: shuffleChoices(
        [
          { text: item.ans, isCorrect: true, explanation: `Correcto: ${item.exp}` },
          { text: item.w1, isCorrect: false, explanation: `Factorización incompleta: aún puedes sacar un divisor o letra más grande. ${item.exp}` },
          { text: item.w2, isCorrect: false, explanation: `Olvidaste dividir el segundo término entre el factor común.` },
          { text: item.w3, isCorrect: false, explanation: `Te faltó sacar la letra común fuera del paréntesis.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Hallamos el MCD de los números y la letra repetida con MENOR exponente.\n2. ${item.exp}`,
      goldenRule: 'Caso I (Factor Común): saca el MCD de los números + letras repetidas con su MENOR exponente.',
      lifelineHint: 'Comprueba multiplicando el término de afuera por cada término del paréntesis.'
    };
  }

  private static buildFacAspaSimple(uid: string): GeneratedMathAppliedQuestion {
    const items = [
      { q: 'Factoriza el trinomio **$ax^2 + bx + c$** (Aspa Simple): $$2x^2 + 5x + 2$$', ans: '$(2x + 1)(x + 2)$', w1: '$(2x + 2)(x + 1)$', w2: '$(2x - 1)(x - 2)$', w3: '$(x + 1)(x + 2)$', exp: 'Aspa: $(2x)(2) + (x)(1) = 4x + x = 5x$ → $(2x + 1)(x + 2)$.' },
      { q: 'Factoriza el trinomio **$ax^2 + bx + c$** (Aspa Simple): $$3x^2 + 7x + 2$$', ans: '$(3x + 1)(x + 2)$', w1: '$(3x + 2)(x + 1)$', w2: '$(3x - 1)(x - 2)$', w3: '$(x + 3)(x + 2)$', exp: 'Aspa: $(3x)(2) + (x)(1) = 6x + x = 7x$ → $(3x + 1)(x + 2)$.' },
      { q: 'Factoriza el trinomio **$ax^2 + bx + c$** (Aspa Simple): $$2x^2 + 7x + 3$$', ans: '$(2x + 1)(x + 3)$', w1: '$(2x + 3)(x + 1)$', w2: '$(2x - 1)(x - 3)$', w3: '$(x + 2)(x + 3)$', exp: 'Aspa: $(2x)(3) + (x)(1) = 6x + x = 7x$ → $(2x + 1)(x + 3)$.' },
      { q: 'Factoriza el trinomio **$ax^2 + bx + c$** (Aspa Simple): $$3x^2 + 8x + 4$$', ans: '$(3x + 2)(x + 2)$', w1: '$(3x + 4)(x + 1)$', w2: '$(3x - 2)(x - 2)$', w3: '$(x + 3)(x + 4)$', exp: 'Aspa: $(3x)(2) + (x)(2) = 6x + 2x = 8x$ → $(3x + 2)(x + 2)$.' }
    ];
    const item = pickOne(items);
    return {
      id: uid,
      templateId: 'FAC_ASPA_SIMPLE',
      questionLatex: item.q,
      options: shuffleChoices(
        [
          { text: item.ans, isCorrect: true, explanation: `Correcto: ${item.exp}` },
          { text: item.w1, isCorrect: false, explanation: `Si multiplicas en aspa esa opción, NO te da el término central. ${item.exp}` },
          { text: item.w2, isCorrect: false, explanation: `Los signos negativos darían término central negativo.` },
          { text: item.w3, isCorrect: false, explanation: `El primer término debe multiplicar $a x^2$, no $x^2$.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Descomponemos el primer término ($ax^2$) y el último ($c$).\n2. ${item.exp}`,
      goldenRule: 'Aspa Simple: el producto en cruz de los extremos debe sumar exactamente el término central $bx$.',
      lifelineHint: 'Prueba multiplicar los extremos en cruz y verifica cuál suma el término del medio.'
    };
  }

  private static buildEcParentesisDistributiva(uid: string): GeneratedMathAppliedQuestion {
    const k = pickOne([2, 3, 4]);
    const xVal = randInt(2, 8);
    const inner = randInt(1, 5);
    const isPlus = randInt(0, 1) === 0;
    const rhs = isPlus ? k * (xVal + inner) : k * (xVal - inner);
    const expr = `${k}(x ${isPlus ? '+' : '-'} ${inner}) = ${rhs}`;
    const forgotDist = isPlus ? Math.round((rhs - inner) / k) : Math.round((rhs + inner) / k);
    const trap1 = forgotDist === xVal || forgotDist === xVal + 1 || forgotDist === Math.max(1, xVal - 1) ? xVal + 2 : forgotDist;

    return {
      id: uid,
      templateId: 'EC_PARENTESIS_DISTRIBUTIVA',
      questionLatex: `Resuelve la ecuación con paréntesis aplicando propiedad distributiva: $$${expr}$$`,
      options: shuffleChoices(
        [
          { text: `$x = ${xVal}$`, isCorrect: true, explanation: `Correcto: $${k}x ${isPlus ? '+' : '-'} ${k * inner} = ${rhs} \\Rightarrow ${k}x = ${k * xVal} \\Rightarrow x = ${xVal}$.` },
          { text: `$x = ${trap1}$`, isCorrect: false, explanation: `¡Trampa clásica! Olvidaste multiplicar el $${k}$ también por el $${inner}$ dentro del paréntesis.` },
          { text: `$x = ${xVal + 1}$`, isCorrect: false, explanation: `Reemplaza $x=${xVal + 1}$ en la ecuación y verás que no da ${rhs}.` },
          { text: `$x = ${Math.max(1, xVal - 1)}$`, isCorrect: false, explanation: `Revisa el despeje final dividiendo entre $${k}$.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Aplicamos distributiva (o dividimos ambos lados entre ${k}): $x ${isPlus ? '+' : '-'} ${inner} = ${rhs / k}$.\n2. Despejamos $x = ${xVal}$.`,
      goldenRule: 'En $k(x + a) = c$: el número de afuera multiplica a TODOS los términos de adentro (o pasa dividiendo a $c$).',
      lifelineHint: `Divide primero ${rhs} ÷ ${k} para quitar el paréntesis de golpe.`
    };
  }

  private static buildEcPlanteoInecuaciones(uid: string): GeneratedMathAppliedQuestion {
    const items = [
      {
        q: 'Traduce y resuelve: *"El doble de un número aumentado en 5 es igual a 19"*. ¿Cuál es el número?',
        ans: '$7$',
        w1: '$12$',
        w2: '$9$',
        w3: '$6$',
        exp: '$2x + 5 = 19 \\Rightarrow 2x = 14 \\Rightarrow x = 7$.'
      },
      {
        q: 'Traduce y resuelve: *"El triple de la edad de Ana menos 4 es 26"*. ¿Cuántos años tiene Ana?',
        ans: '$10$',
        w1: '$8$',
        w2: '$12$',
        w3: '$7$',
        exp: '$3x - 4 = 26 \\Rightarrow 3x = 30 \\Rightarrow x = 10$.'
      },
      {
        q: 'Resuelve la inecuación lineal: $$2x - 3 > 7$$',
        ans: '$x > 5$',
        w1: '$x > 2$',
        w2: '$x < 5$',
        w3: '$x > 10$',
        exp: '$2x > 7 + 3 \\Rightarrow 2x > 10 \\Rightarrow x > 5$.'
      },
      {
        q: 'Resuelve la inecuación lineal: $$3x + 2 \\le 17$$',
        ans: '$x \\le 5$',
        w1: '$x \\le 6$',
        w2: '$x \\ge 5$',
        w3: '$x \\le 15$',
        exp: '$3x \\le 17 - 2 \\Rightarrow 3x \\le 15 \\Rightarrow x \\le 5$.'
      }
    ];
    const item = pickOne(items);
    return {
      id: uid,
      templateId: 'EC_PLANTEO_INECUACIONES',
      questionLatex: item.q,
      options: shuffleChoices(
        [
          { text: item.ans, isCorrect: true, explanation: `Correcto: ${item.exp}` },
          { text: item.w1, isCorrect: false, explanation: `Revisa el signo al pasar el número al otro lado: ${item.exp}` },
          { text: item.w2, isCorrect: false, explanation: `Cuidado con el sentido de la desigualdad o la división final: ${item.exp}` },
          { text: item.w3, isCorrect: false, explanation: `Olvidaste dividir entre el coeficiente de $x$: ${item.exp}` }
        ],
        uid
      ),
      stepByStepSolution: `1. Planteamos la expresión algebraica.\n2. ${item.exp}`,
      goldenRule: 'Doble = $2x$, Triple = $3x$, Aumentado = $+$, Disminuido = $-$. En inecuaciones se despeja igual que en ecuaciones.',
      lifelineHint: 'Pasa el número suelto al otro lado con signo contrario y luego divide.'
    };
  }

  private static buildSisSustitucion(uid: string): GeneratedMathAppliedQuestion {
    const k = pickOne([2, 3, 4]);
    const xVal = randInt(2, 7);
    const yVal = k * xVal;
    const sum = xVal + yVal;
    const trapDiv = Math.round(sum / k);
    const trapOff = trapDiv === xVal + 1 ? xVal + 2 : xVal + 1;
    const trapDivSafe = trapDiv === xVal || trapDiv === yVal ? sum : trapDiv;
    return {
      id: uid,
      templateId: 'SIS_SUSTITUCION',
      questionLatex: `Resuelve por el **Método de Sustitución** (reemplaza $y$ en la segunda ecuación): $$\\begin{cases} y = ${k}x \\\\ x + y = ${sum} \\end{cases}$$ ¿Cuánto vale **$x$**?`,
      options: shuffleChoices(
        [
          { text: `$x = ${xVal}$`, isCorrect: true, explanation: `Correcto: sustituimos $y = ${k}x$ → $x + ${k}x = ${sum} \\Rightarrow ${k + 1}x = ${sum} \\Rightarrow x = ${xVal}$.` },
          { text: `$x = ${yVal}$`, isCorrect: false, explanation: `${yVal} es el valor de $y$, no de $x$.` },
          { text: `$x = ${trapDivSafe}$`, isCorrect: false, explanation: `Al sumar $x + ${k}x$ obtienes $${k + 1}x$ (no $${k}x$).` },
          { text: `$x = ${trapOff}$`, isCorrect: false, explanation: `Comprueba: si $x=${trapOff}$, $y=${k * trapOff}$ y sumarían ${(k + 1) * trapOff}.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Reemplazamos $y = ${k}x$ dentro de $x + y = ${sum}$.\n2. Queda $x + ${k}x = ${sum} \\Rightarrow ${k + 1}x = ${sum} \\Rightarrow x = ${xVal}$ (y $y = ${yVal}$).`,
      goldenRule: 'Método de Sustitución: ideal cuando una letra YA está despejada. Reemplázala en la otra ecuación.',
      lifelineHint: `Cambia la letra y por ${k}x en la segunda ecuación: te queda x + ${k}x = ${sum}.`
    };
  }

  private static buildSisIgualacion(uid: string): GeneratedMathAppliedQuestion {
    const xVal = randInt(2, 7);
    const b1 = randInt(2, 6);
    const yVal = xVal + b1;
    const b2 = 2 * xVal - yVal; // so y = 2x - b2
    const eq2 = b2 >= 0 ? `y = 2x - ${b2}` : `y = 2x + ${Math.abs(b2)}`;
    const trapPlus = yVal === xVal + 2 ? xVal + 3 : xVal + 2;
    return {
      id: uid,
      templateId: 'SIS_IGUALACION',
      questionLatex: `Resuelve por el **Método de Igualación** (iguala ambas expresiones de $y$): $$\\begin{cases} y = x + ${b1} \\\\ ${eq2} \\end{cases}$$ ¿Cuánto vale **$x$**?`,
      options: shuffleChoices(
        [
          { text: `$x = ${xVal}$`, isCorrect: true, explanation: `Correcto: igualamos $x + ${b1} = ${eq2.replace('y = ', '')} \\Rightarrow x = ${xVal}$ (y $y = ${yVal}$).` },
          { text: `$x = ${yVal}$`, isCorrect: false, explanation: `${yVal} es el valor de $y$; la pregunta pide $x$.` },
          { text: `$x = ${trapPlus}$`, isCorrect: false, explanation: `Reemplaza en ambas ecuaciones para comprobar que den el mismo $y$.` },
          { text: `$x = ${Math.max(1, xVal - 1)}$`, isCorrect: false, explanation: `Revisa los signos al juntar las $x$ en un lado y los números en el otro.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Como ambas ecuaciones dicen "$y = \\dots$", las igualamos: $x + ${b1} = ${eq2.replace('y = ', '')}$.\n2. Despejamos $x = ${xVal}$ y verificamos $y = ${yVal}$.`,
      goldenRule: 'Método de Igualación: si las dos ecuaciones tienen la misma letra despejada, iguala sus lados derechos.',
      lifelineHint: `Escribe la ecuación de una sola letra: x + ${b1} = ${eq2.replace('y = ', '')} y despeja x.`
    };
  }

  // ==================== BLOQUE C: GEOMETRÍA Y TRIGONOMETRÍA ====================

  private static buildGeoAngulosParalelas(uid: string): GeneratedMathAppliedQuestion {
    const mode = pickOne(['COMP', 'SUP', 'VERT'] as const);
    if (mode === 'COMP') {
      const a = pickOne([25, 30, 35, 42, 55, 65]);
      const ans = 90 - a;
      return {
        id: uid,
        templateId: 'GEO_ANGULOS_PARALELAS',
        questionLatex: `Dos ángulos son **complementarios** (suman $90^\\circ$). Si uno mide **$${a}^\\circ$**, ¿cuánto mide su complemento?`,
        options: shuffleChoices(
          [
            { text: `$${ans}^\\circ$`, isCorrect: true, explanation: `Correcto: $90^\\circ - ${a}^\\circ = ${ans}^\\circ$.` },
            { text: `$${180 - a}^\\circ$`, isCorrect: false, explanation: `Restaste de $180^\\circ$ (eso es SUPLEMENTO). Complementarios suman $90^\\circ$.` },
            { text: `$${ans + 10}^\\circ$`, isCorrect: false, explanation: `Revisa la resta $90 - ${a}$.` },
            { text: `$${a}^\\circ$`, isCorrect: false, explanation: `Solo serían iguales si ambos midieran $45^\\circ$.` }
          ],
          uid
        ),
        stepByStepSolution: `1. Ángulos complementarios suman $90^\\circ$.\n2. $90^\\circ - ${a}^\\circ = ${ans}^\\circ$.`,
        goldenRule: 'Complementarios = $90^\\circ$ (C de 90°). Suplementarios = $180^\\circ$ (S de 180°).',
        lifelineHint: `Resta 90° − ${a}°.`
      };
    }

    if (mode === 'SUP') {
      const a = pickOne([40, 55, 70, 110, 125, 140]);
      const ans = 180 - a;
      const trapComp = Math.abs(90 - a) !== ans ? Math.abs(90 - a) : 90;
      return {
        id: uid,
        templateId: 'GEO_ANGULOS_PARALELAS',
        questionLatex: `Dos ángulos sobre una misma línea recta son **suplementarios** (suman $180^\\circ$). Si uno mide **$${a}^\\circ$**, ¿cuánto mide el otro?`,
        options: shuffleChoices(
          [
            { text: `$${ans}^\\circ$`, isCorrect: true, explanation: `Correcto: $180^\\circ - ${a}^\\circ = ${ans}^\\circ$.` },
            { text: `$${trapComp}^\\circ$`, isCorrect: false, explanation: `Usaste $90^\\circ$ (complemento) en lugar de $180^\\circ$ (suplemento).` },
            { text: `$${ans + 10}^\\circ$`, isCorrect: false, explanation: `Revisa la resta $180 - ${a}$.` },
            { text: `$${360 - a}^\\circ$`, isCorrect: false, explanation: `Una línea recta mide media vuelta ($180^\\circ$), no una vuelta completa ($360^\\circ$).` }
          ],
          uid
        ),
        stepByStepSolution: `1. Ángulos suplementarios forman media vuelta ($180^\\circ$).\n2. $180^\\circ - ${a}^\\circ = ${ans}^\\circ$.`,
        goldenRule: 'Ángulos sobre una recta suman $180^\\circ$ (Suplementarios).',
        lifelineHint: `Resta 180° − ${a}°.`
      };
    }

    const a = pickOne([48, 62, 75, 115, 130]);
    return {
      id: uid,
      templateId: 'GEO_ANGULOS_PARALELAS',
      questionLatex: `Al cruzarse dos rectas en forma de X, un ángulo mide **$${a}^\\circ$**. ¿Cuánto mide el ángulo **opuesto por el vértice**?`,
      options: shuffleChoices(
        [
          { text: `$${a}^\\circ$`, isCorrect: true, explanation: `Correcto: los ángulos opuestos por el vértice siempre son IGUALES ($${a}^\\circ$).` },
          { text: `$${180 - a}^\\circ$`, isCorrect: false, explanation: `$${180 - a}^\\circ$ es el ángulo vecino (adyacente), no el opuesto.` },
          { text: `$${Math.abs(90 - a)}^\\circ$`, isCorrect: false, explanation: `No son complementarios; los opuestos por el vértice son espejos idénticos.` },
          { text: `$${a * 2}^\\circ$`, isCorrect: false, explanation: `No se duplica; mide exactamente igual.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Los ángulos opuestos por el vértice son siempre congruentes (iguales).\n2. Respuesta: $${a}^\\circ$.`,
      goldenRule: 'Opuestos por el vértice = siempre IGUALES. Vecinos sobre la recta = suman $180^\\circ$.',
      lifelineHint: 'Dos ángulos frente a frente en una X siempre miden exactamente lo mismo.'
    };
  }

  private static buildGeoCuadrilaterosPoligonos(uid: string): GeneratedMathAppliedQuestion {
    const mode = pickOne(['TRAPECIO', 'ROMBO', 'POLIGONO'] as const);
    if (mode === 'TRAPECIO') {
      const B = pickOne([10, 12, 14]);
      const b = pickOne([4, 6, 8]);
      const h = pickOne([4, 5, 6]);
      const area = ((B + b) * h) / 2;
      return {
        id: uid,
        templateId: 'GEO_CUADRILATEROS_POLIGONOS',
        questionLatex: `Calcula el **área de un trapecio** con base mayor $B = ${B}\\text{ cm}$, base menor $b = ${b}\\text{ cm}$ y altura $h = ${h}\\text{ cm}$:`,
        options: shuffleChoices(
          [
            { text: `$${area}\\text{ cm}^2$`, isCorrect: true, explanation: `Correcto: $A = \\frac{(${B} + ${b}) \\times ${h}}{2} = \\frac{${B + b} \\times ${h}}{2} = ${area}\\text{ cm}^2$.` },
            { text: `$${(B + b) * h}\\text{ cm}^2$`, isCorrect: false, explanation: `Olvidaste dividir entre 2 la suma de las bases.` },
            { text: `$${B * h}\\text{ cm}^2$`, isCorrect: false, explanation: `Usaste solo la base mayor como si fuera rectángulo.` },
            { text: `$${B + b + h}\\text{ cm}^2$`, isCorrect: false, explanation: `Sumaste los lados en vez de aplicar la fórmula de área.` }
          ],
          uid
        ),
        stepByStepSolution: `1. Escribimos la fórmula del área del trapecio: $A = \\frac{(B + b) \\cdot h}{2}$.\n2. Sumamos las dos bases: $B + b = ${B} + ${b} = ${B + b}$.\n3. Multiplicamos por la altura ($${h}$) y dividimos entre $2$: $A = \\frac{${B + b} \\times ${h}}{2} = \\frac{${(B + b) * h}}{2} = ${area}\\text{ cm}^2$.`,
        goldenRule: 'Área del trapecio = promedio de sus bases por la altura: $A = \\frac{(B+b)\\cdot h}{2}$.',
        lifelineHint: `Suma ${B} + ${b}, divide entre 2 y multiplica por ${h}.`
      };
    }

    if (mode === 'ROMBO') {
      const D = pickOne([8, 10, 12]);
      const d = pickOne([4, 6]);
      const area = (D * d) / 2;
      return {
        id: uid,
        templateId: 'GEO_CUADRILATEROS_POLIGONOS',
        questionLatex: `Calcula el **área de un rombo** cuyas diagonales miden $D = ${D}\\text{ cm}$ y $d = ${d}\\text{ cm}$:`,
        options: shuffleChoices(
          [
            { text: `$${area}\\text{ cm}^2$`, isCorrect: true, explanation: `Correcto: $A = \\frac{D \\times d}{2} = \\frac{${D} \\times ${d}}{2} = ${area}\\text{ cm}^2$.` },
            { text: `$${D * d}\\text{ cm}^2$`, isCorrect: false, explanation: `Olvidaste dividir entre 2.` },
            { text: `$${D + d}\\text{ cm}^2$`, isCorrect: false, explanation: `Las diagonales se multiplican y se dividen entre 2, no se suman.` },
            { text: `$${area + 4}\\text{ cm}^2$`, isCorrect: false, explanation: `Revisa la multiplicación $\\frac{${D} \\times ${d}}{2}$.` }
          ],
          uid
        ),
        stepByStepSolution: `1. Fórmula del área del rombo: $A = \\frac{D \\cdot d}{2}$.\n2. Multiplicamos las diagonales: $${D} \\times ${d} = ${D * d}$.\n3. Dividimos entre $2$: $A = \\frac{${D * d}}{2} = ${area}\\text{ cm}^2$.`,
        goldenRule: 'Área del rombo = producto de diagonales dividido entre 2: $A = \\frac{D \\cdot d}{2}$.',
        lifelineHint: `Multiplica ${D} × ${d} y divide entre 2.`
      };
    }

    const poly = pickOne([
      { name: 'pentágono (5 lados)', n: 5, ans: 540 },
      { name: 'hexágono (6 lados)', n: 6, ans: 720 },
      { name: 'octágono (8 lados)', n: 8, ans: 1080 }
    ]);
    return {
      id: uid,
      templateId: 'GEO_CUADRILATEROS_POLIGONOS',
      questionLatex: `¿Cuánto suman todos los **ángulos internos** de un **${poly.name}**?`,
      options: shuffleChoices(
        [
          { text: `$${poly.ans}^\\circ$`, isCorrect: true, explanation: `Correcto: $S = (${poly.n} - 2) \\times 180^\\circ = ${poly.n - 2} \\times 180^\\circ = ${poly.ans}^\\circ$.` },
          { text: `$${poly.n * 180}^\\circ$`, isCorrect: false, explanation: `Olvidaste restar 2 al número de lados antes de multiplicar por $180^\\circ$.` },
          { text: `$${poly.ans - 180}^\\circ$`, isCorrect: false, explanation: `Te faltó sumar un triángulo de $180^\\circ$.` },
          { text: `$360^\\circ$`, isCorrect: false, explanation: `$360^\\circ$ es la suma de los ángulos EXTERNOS (o internos de un cuadrilátero).` }
        ],
        uid
      ),
      stepByStepSolution: `1. Fórmula de suma de ángulos internos: $S = (n - 2) \\times 180^\\circ$.\n2. Restamos $2$ al número de lados ($n = ${poly.n}$): $${poly.n} - 2 = ${poly.n - 2}$ triángulos internos.\n3. Multiplicamos por $180^\\circ$: $${poly.n - 2} \\times 180^\\circ = ${poly.ans}^\\circ$.`,
      goldenRule: 'Suma de ángulos internos de un polígono de $n$ lados: $(n - 2) \\times 180^\\circ$.',
      lifelineHint: `Resta 2 a ${poly.n} y multiplica por 180°.`
    };
  }

  private static buildGeo3dEsferaAreaTotal(uid: string): GeneratedMathAppliedQuestion {
    const isSphere = randInt(0, 1) === 0;
    if (isSphere) {
      const r = pickOne([3, 6, 9]);
      const volCoeff = (4 * r * r * r) / 3;
      const halfVol = volCoeff / 2;
      const cubeCoeff = r * r * r;
      const areaCoeff =
        4 * r * r !== volCoeff && 4 * r * r !== halfVol && 4 * r * r !== cubeCoeff
          ? 4 * r * r
          : 4 * r * r * r;
      return {
        id: uid,
        templateId: 'GEO3D_ESFERA_AREA_TOTAL',
        questionLatex: `Calcula el **volumen de una esfera** de radio $r = ${r}\\text{ cm}$ (en términos de $\\pi$):`,
        options: shuffleChoices(
          [
            { text: `$${volCoeff}\\pi\\text{ cm}^3$`, isCorrect: true, explanation: `Correcto: $V = \\frac{4}{3}\\pi (${r}^3) = \\frac{4}{3}\\pi (${cubeCoeff}) = ${volCoeff}\\pi\\text{ cm}^3$.` },
            { text: `$${areaCoeff}\\pi\\text{ cm}^3$`, isCorrect: false, explanation: `Revisa los factores de la fórmula del volumen de la esfera ($\\frac{4}{3}\\pi r^3$).` },
            { text: `$${cubeCoeff}\\pi\\text{ cm}^3$`, isCorrect: false, explanation: `Olvidaste multiplicar por el factor $\\frac{4}{3}$.` },
            { text: `$${halfVol}\\pi\\text{ cm}^3$`, isCorrect: false, explanation: `Revisa la fórmula: es $\\frac{4}{3}\\pi r^3$, no $\\frac{2}{3}\\pi r^3$.` }
          ],
          uid
        ),
        stepByStepSolution: `1. Fórmula del volumen de la esfera: $V = \\frac{4}{3}\\pi r^3$.\n2. Elevamos el radio ($r = ${r}$) al cubo: $${r}^3 = ${r} \\times ${r} \\times ${r} = ${cubeCoeff}$.\n3. Multiplicamos por $4$ y dividimos entre $3$: $\\frac{4 \\times ${cubeCoeff}}{3} = \\frac{${4 * cubeCoeff}}{3} = ${volCoeff}$.\n4. Resultado exacto: $V = ${volCoeff}\\pi\\text{ cm}^3$.`,
        goldenRule: 'Esfera: Volumen = $\\frac{4}{3}\\pi r^3$ · Área Superficial = $4\\pi r^2$.',
        lifelineHint: `Eleva ${r} al cubo (${r * r * r}), multiplica por 4 y divide entre 3.`
      };
    }

    const a = pickOne([2, 3, 4, 5, 7]);
    const surf = 6 * a * a;
    return {
      id: uid,
      templateId: 'GEO3D_ESFERA_AREA_TOTAL',
      questionLatex: `Si quieres envolver con papel de regalo un **cubo** de arista $a = ${a}\\text{ cm}$, ¿cuál es su **área superficial total** (6 caras)?`,
      options: shuffleChoices(
        [
          { text: `$${surf}\\text{ cm}^2$`, isCorrect: true, explanation: `Correcto: cada cara mide $${a}^2 = ${a * a}\\text{ cm}^2$ × 6 caras = $${surf}\\text{ cm}^2$.` },
          { text: `$${a * a * a}\\text{ cm}^2$`, isCorrect: false, explanation: `$a^3$ es el VOLUMEN (lo de adentro), no el área de las 6 caras.` },
          { text: `$${a * a}\\text{ cm}^2$`, isCorrect: false, explanation: `Esa es el área de 1 sola cara; un cubo tiene 6 caras.` },
          { text: `$${4 * a * a}\\text{ cm}^2$`, isCorrect: false, explanation: `Te faltaron la tapa superior y la base (son 6 caras en total).` }
        ],
        uid
      ),
      stepByStepSolution: `1. Área de 1 cara = $${a}^2 = ${a * a}\\text{ cm}^2$.\n2. Área total (6 caras) = $6 \\times ${a * a} = ${surf}\\text{ cm}^2$.`,
      goldenRule: 'Área total de un cubo = $6 \\cdot a^2$ (6 caras cuadradas iguales).',
      lifelineHint: `Calcula el área de 1 cara (${a}×${a}) y multiplícala por 6.`
    };
  }

  private static buildTrig1SignosCuadrantes(uid: string): GeneratedMathAppliedQuestion {
    const items = [
      { q: 'En el **Cuadrante II** ($90^\\circ < \\theta < 180^\\circ$), ¿cuál razón trigonométrica es **POSITIVA**?', ans: '$\\sin(\\theta)$', w1: '$\\cos(\\theta)$', w2: '$\\tan(\\theta)$', w3: 'Todas son negativas', exp: 'En el Cuadrante II, $y > 0$ (arriba) y $x < 0$ (izquierda), por eso solo $\\sin(\\theta)$ es positivo.' },
      { q: 'En el **Cuadrante III** ($180^\\circ < \\theta < 270^\\circ$), ¿cuál razón trigonométrica es **POSITIVA**?', ans: '$\\tan(\\theta)$', w1: '$\\sin(\\theta)$', w2: '$\\cos(\\theta)$', w3: 'Ninguna', exp: 'En el Cuadrante III ambos son negativos ($- / - = +$), así que $\\tan(\\theta)$ es positiva.' },
      { q: 'En el **Cuadrante IV** ($270^\\circ < \\theta < 360^\\circ$), ¿cuál razón trigonométrica es **POSITIVA**?', ans: '$\\cos(\\theta)$', w1: '$\\sin(\\theta)$', w2: '$\\tan(\\theta)$', w3: 'Todas son positivas', exp: 'En el Cuadrante IV, $x > 0$ (derecha) y $y < 0$ (abajo), por eso solo $\\cos(\\theta)$ es positivo.' },
      { q: '¿Qué signo tiene **$\\cos(120^\\circ)$** (Cuadrante II)?', ans: 'Negativo ($-$)', w1: 'Positivo ($+$)', w2: 'Cero ($0$)', w3: 'Indefinido', exp: '$120^\\circ$ está en el Cuadrante II (a la izquierda del eje $y$), por tanto el coseno es negativo ($-1/2$).' }
    ];
    const item = pickOne(items);
    return {
      id: uid,
      templateId: 'TRIG1_SIGNOS_CUADRANTES',
      questionLatex: item.q,
      options: shuffleChoices(
        [
          { text: item.ans, isCorrect: true, explanation: `Correcto: ${item.exp}` },
          { text: item.w1, isCorrect: false, explanation: `Recuerda la mnemotecnia "Todas Sin TaCos" (I: Todas, II: Seno, III: Tan, IV: Cos). ${item.exp}` },
          { text: item.w2, isCorrect: false, explanation: `Revisa el signo de $x$ (coseno) y $y$ (seno) en ese cuadrante.` },
          { text: item.w3, isCorrect: false, explanation: `En cada cuadrante siempre hay al menos una razón positiva.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Mnemotecnia de positivos por cuadrante: **I: Todas · II: Seno · III: Tangente · IV: Coseno** ("Todas Sin TaCos").\n2. ${item.exp}`,
      goldenRule: 'Positivos por cuadrante: I = Todas, II = Seno, III = Tangente, IV = Coseno ("Todas Sin TaCos").',
      lifelineHint: 'Piensa en el plano cartesiano: Seno = altura (y), Coseno = horizontal (x).'
    };
  }

  private static buildTrig2LeyCosenos(uid: string): GeneratedMathAppliedQuestion {
    const items = [
      { a: 3, b: 8, angle: 60, cosVal: '1/2', cSq: 49, c: 7 },
      { a: 5, b: 8, angle: 60, cosVal: '1/2', cSq: 49, c: 7 },
      { a: 3, b: 5, angle: 120, cosVal: '-1/2', cSq: 49, c: 7 },
      { a: 6, b: 8, angle: 90, cosVal: '0', cSq: 100, c: 10 }
    ];
    const s = pickOne(items);
    return {
      id: uid,
      templateId: 'TRIG2_LEY_COSENOS',
      questionLatex: `Aplica la **Ley de Cosenos** ($c^2 = a^2 + b^2 - 2ab\\cos C$) si $a = ${s.a}$, $b = ${s.b}$ y el ángulo entre ellos es $C = ${s.angle}^\\circ$ ($\\cos ${s.angle}^\\circ = ${s.cosVal}$). ¿Cuánto mide el lado **$c$**?`,
      options: shuffleChoices(
        [
          { text: `$c = ${s.c}$`, isCorrect: true, explanation: `Correcto: $c^2 = ${s.a}^2 + ${s.b}^2 - 2(${s.a})(${s.b})(${s.cosVal}) = ${s.cSq} \\Rightarrow c = \\sqrt{${s.cSq}} = ${s.c}$.` },
          { text: `$c = ${s.cSq}$`, isCorrect: false, explanation: `Olvidaste sacar la raíz cuadrada al final ($\\sqrt{${s.cSq}} = ${s.c}$).` },
          { text: `$c = ${s.a + s.b}$`, isCorrect: false, explanation: `No puedes sumar los lados directo; aplica $c^2 = a^2 + b^2 - 2ab\\cos C$.` },
          { text: `$c = ${s.c + 2}$`, isCorrect: false, explanation: `Revisa el signo del término $-2ab\\cos C$.` }
        ],
        uid
      ),
      stepByStepSolution: `1. $c^2 = ${s.a}^2 + ${s.b}^2 - 2(${s.a})(${s.b})(${s.cosVal}) = ${s.cSq}$.\n2. Sacamos raíz: $c = \\sqrt{${s.cSq}} = ${s.c}$.`,
      goldenRule: 'Ley de Cosenos: $c^2 = a^2 + b^2 - 2ab\\cos C$ (es Pitágoras generalizado para cualquier ángulo).',
      lifelineHint: `Sustituye a=${s.a}, b=${s.b}, cos C=${s.cosVal} y al final saca la raíz cuadrada.`
    };
  }

  // ==================== BLOQUE D: CIERRE TOTAL DE MATEMÁTICAS ====================

  private static buildPctHallarTotalVariacion(uid: string): GeneratedMathAppliedQuestion {
    const items = [
      {
        q: 'Si **20%** de un curso son **6 estudiantes**, ¿cuántos estudiantes hay en total (el **100%**)?',
        ans: '$30$ estudiantes',
        w1: '$12$ estudiantes',
        w2: '$26$ estudiantes',
        w3: '$60$ estudiantes',
        exp: 'Como $20\\%$ cabe 5 veces en $100\\%$, multiplicamos $6 \\times 5 = 30$ estudiantes.'
      },
      {
        q: 'El precio de un cuaderno subió de **Bs. 20** a **Bs. 25**. ¿En qué **porcentaje** aumentó?',
        ans: '$25\\%$',
        w1: '$5\\%$',
        w2: '$20\\%$',
        w3: '$15\\%$',
        exp: 'Subió Bs. 5 sobre el precio original de Bs. 20: $\\frac{5}{20} = \\frac{1}{4} = 25\\%$.'
      },
      {
        q: 'Si **25%** de tus ahorros son **Bs. 40**, ¿cuánto es tu ahorro total (**100%**)?',
        ans: 'Bs. $160$',
        w1: 'Bs. $100$',
        w2: 'Bs. $80$',
        w3: 'Bs. $200$',
        exp: '$25\\%$ es la cuarta parte: multiplicamos $40 \\times 4 = \\text{Bs. } 160$.'
      }
    ];
    const item = pickOne(items);
    return {
      id: uid,
      templateId: 'PCT_HALLAR_TOTAL_VARIACION',
      questionLatex: item.q,
      options: shuffleChoices(
        [
          { text: item.ans, isCorrect: true, explanation: `Correcto: ${item.exp}` },
          { text: item.w1, isCorrect: false, explanation: `Revisa la proporción respecto al 100%: ${item.exp}` },
          { text: item.w2, isCorrect: false, explanation: `Cuidado con tomar el valor nuevo como base en vez del original. ${item.exp}` },
          { text: item.w3, isCorrect: false, explanation: `Comprueba usando regla de tres: ${item.exp}` }
        ],
        uid
      ),
      stepByStepSolution: `1. Identificamos el valor base (100%) o la diferencia.\n2. ${item.exp}`,
      goldenRule: 'Variación % = $\\frac{\\text{Cambio}}{\\text{Valor Inicial}} \\times 100\\%$. Para hallar el 100%, usa regla de tres.',
      lifelineHint: 'Pregúntate: ¿cuántas veces cabe ese porcentaje dentro del 100%?'
    };
  }

  private static buildAlgMultDivMonomios(uid: string): GeneratedMathAppliedQuestion {
    const items = [
      {
        q: 'Multiplica el monomio por el polinomio (propiedad distributiva): $$3x(2x + 5)$$',
        ans: '$6x^2 + 15x$',
        w1: '$6x + 15x$',
        w2: '$6x^2 + 5$',
        w3: '$5x^2 + 8x$',
        exp: '$3x \\cdot 2x = 6x^2$ (se suman exponentes $1+1=2$) y $3x \\cdot 5 = 15x$.'
      },
      {
        q: 'Divide los monomios (divide coeficientes y resta exponentes): $$\\frac{12x^5}{3x^2}$$',
        ans: '$4x^3$',
        w1: '$4x^7$',
        w2: '$9x^3$',
        w3: '$4x^{2.5}$',
        exp: '$12 \\div 3 = 4$ y $x^{5-2} = x^3$ → $4x^3$.'
      },
      {
        q: 'Multiplica los monomios: $$(4x^3)(3x^2)$$',
        ans: '$12x^5$',
        w1: '$12x^6$',
        w2: '$7x^5$',
        w3: '$7x^6$',
        exp: 'Multiplicas los números ($4\\times 3 = 12$) y SUMAS los exponentes ($3+2=5$) → $12x^5$.'
      }
    ];
    const item = pickOne(items);
    return {
      id: uid,
      templateId: 'ALG_MULT_DIV_MONOMIOS',
      questionLatex: item.q,
      options: shuffleChoices(
        [
          { text: item.ans, isCorrect: true, explanation: `Correcto: ${item.exp}` },
          { text: item.w1, isCorrect: false, explanation: `Revisa los exponentes: en multiplicación se SUMAN y en división se RESTAN. ${item.exp}` },
          { text: item.w2, isCorrect: false, explanation: `Los coeficientes (números grandes) se multiplican o dividen normal. ${item.exp}` },
          { text: item.w3, isCorrect: false, explanation: `Revisa el cálculo de coeficientes y exponentes por separado.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Operamos números con números.\n2. Operamos letras iguales sumando exponentes (si multiplicas) o restándolos (si divides).\n3. ${item.exp}`,
      goldenRule: 'Monomios: Números se multiplican/dividen normal; exponentes de la misma letra se SUMAN (×) o RESTAN (÷).',
      lifelineHint: 'Haz dos pasos: primero los números grandes, después los exponentes de x.'
    };
  }

  private static buildEstFrecuenciasRango(uid: string): GeneratedMathAppliedQuestion {
    const items = [
      {
        q: 'En una encuesta a **20 estudiantes**, **5** eligieron Fútbol. ¿Cuál es la **frecuencia relativa en porcentaje** de Fútbol?',
        ans: '$25\\%$',
        w1: '$5\\%$',
        w2: '$20\\%$',
        w3: '$40\\%$',
        exp: 'Frecuencia relativa = $\\frac{5}{20} = 0.25 = 25\\%$.'
      },
      {
        q: 'Las temperaturas de 5 días fueron: **$12^\\circ, 18^\\circ, 15^\\circ, 24^\\circ, 16^\\circ$**. ¿Cuál es el **Rango** (amplitud de los datos)?',
        ans: '$12^\\circ$',
        w1: '$16^\\circ$',
        w2: '$24^\\circ$',
        w3: '$6^\\circ$',
        exp: 'Rango = Dato mayor − Dato menor = $24 - 12 = 12^\\circ$.'
      },
      {
        q: 'En una tabla de frecuencias, si de **50 personas** hay **15** que prefieren Matemática, ¿qué porcentaje representan?',
        ans: '$30\\%$',
        w1: '$15\\%$',
        w2: '$35\\%$',
        w3: '$25\\%$',
        exp: '$\\frac{15}{50} = \\frac{30}{100} = 30\\%$.'
      }
    ];
    const item = pickOne(items);
    return {
      id: uid,
      templateId: 'EST_FRECUENCIAS_RANGO',
      questionLatex: item.q,
      options: shuffleChoices(
        [
          { text: item.ans, isCorrect: true, explanation: `Correcto: ${item.exp}` },
          { text: item.w1, isCorrect: false, explanation: `No confundas frecuencia absoluta con porcentaje. ${item.exp}` },
          { text: item.w2, isCorrect: false, explanation: `Revisa la fórmula: ${item.exp}` },
          { text: item.w3, isCorrect: false, explanation: `Comprueba la división o resta: ${item.exp}` }
        ],
        uid
      ),
      stepByStepSolution: `1. Frecuencia relativa % = $(\\text{parte} \\div \\text{total}) \\times 100$. Rango = Máximo − Mínimo.\n2. ${item.exp}`,
      goldenRule: 'Frecuencia relativa (%) = $\\frac{f}{N} \\times 100\\%$ · Rango = $\\text{Máximo} - \\text{Mínimo}$.',
      lifelineHint: 'Si pide porcentaje, divide la parte entre el total y multiplica por 100. Si pide rango, resta mayor − menor.'
    };
  }

  private static buildFunDominioEvaluacion(uid: string): GeneratedMathAppliedQuestion {
    const items = [
      {
        q: 'Dada la función **$f(x) = 2x^2 - 3$**, ¿cuánto vale **$f(3)$**?',
        ans: '$15$',
        w1: '$33$',
        w2: '$9$',
        w3: '$12$',
        exp: '$f(3) = 2(3^2) - 3 = 2(9) - 3 = 18 - 3 = 15$.'
      },
      {
        q: '¿Qué valor de $x$ está **PROHIBIDO** en el dominio de la función **$f(x) = \\frac{5}{x - 4}$**?',
        ans: '$x = 4$',
        w1: '$x = 0$',
        w2: '$x = 5$',
        w3: '$x = -4$',
        exp: 'No se puede dividir entre cero: $x - 4 = 0 \\Rightarrow x = 4$ queda fuera del dominio.'
      },
      {
        q: 'Para la función **$f(x) = \\sqrt{x - 2}$** en los números reales, ¿cuál es su **dominio**?',
        ans: '$x \\ge 2$',
        w1: '$x \\ge 0$',
        w2: '$x > 0$',
        w3: 'Todos los reales',
        exp: 'Lo de adentro de una raíz cuadrada no puede ser negativo: $x - 2 \\ge 0 \\Rightarrow x \\ge 2$.'
      }
    ];
    const item = pickOne(items);
    return {
      id: uid,
      templateId: 'FUN_DOMINIO_EVALUACION',
      questionLatex: item.q,
      options: shuffleChoices(
        [
          { text: item.ans, isCorrect: true, explanation: `Correcto: ${item.exp}` },
          { text: item.w1, isCorrect: false, explanation: `Revisa las dos restricciones del dominio (denominador ≠ 0 y raíz ≥ 0). ${item.exp}` },
          { text: item.w2, isCorrect: false, explanation: `Verifica sustituyendo el valor en la función: ${item.exp}` },
          { text: item.w3, isCorrect: false, explanation: `Cuidado con el signo al despejar: ${item.exp}` }
        ],
        uid
      ),
      stepByStepSolution: `1. Dominio = valores permitidos de $x$ (no dividir entre 0, no sacar raíz par de negativos).\n2. ${item.exp}`,
      goldenRule: 'Reglas de Dominio: 1) Denominador $\\neq 0$. 2) Dentro de raíz par $\\ge 0$.',
      lifelineHint: 'Pregunta clave: ¿qué número hace cero el denominador o negativo lo de la raíz?'
    };
  }

  private static buildFunPropiedadesLogaritmos(uid: string): GeneratedMathAppliedQuestion {
    const items = [
      {
        q: 'Aplica la propiedad del producto ($\\log_b(A) + \\log_b(B) = \\log_b(A\\cdot B)$): $$\\log_2(4) + \\log_2(2)$$',
        ans: '$3$',
        w1: '$6$',
        w2: '$8$',
        w3: '$2$',
        exp: '$\\log_2(4 \\times 2) = \\log_2(8) = 3$ (porque $2^3 = 8$).'
      },
      {
        q: 'Aplica la propiedad del cociente ($\\log_b(A) - \\log_b(B) = \\log_b(A/B)$): $$\\log_3(27) - \\log_3(3)$$',
        ans: '$2$',
        w1: '$8$',
        w2: '$9$',
        w3: '$4$',
        exp: '$\\log_3(27/3) = \\log_3(9) = 2$ (porque $3^2 = 9$).'
      },
      {
        q: 'Aplica la propiedad de la potencia ($\\log_b(A^n) = n\\cdot\\log_b(A)$): $$\\log_{10}(10^5)$$',
        ans: '$5$',
        w1: '$50$',
        w2: '$10$',
        w3: '$1$',
        exp: 'El exponente 5 baja multiplicando: $5 \\cdot \\log_{10}(10) = 5 \\cdot 1 = 5$.'
      }
    ];
    const item = pickOne(items);
    return {
      id: uid,
      templateId: 'FUN_PROPIEDADES_LOGARITMOS',
      questionLatex: item.q,
      options: shuffleChoices(
        [
          { text: item.ans, isCorrect: true, explanation: `Correcto: ${item.exp}` },
          { text: item.w1, isCorrect: false, explanation: `Recuerda que la suma de logaritmos MULTIPLICA los argumentos, no los suma. ${item.exp}` },
          { text: item.w2, isCorrect: false, explanation: `El resultado del logaritmo es el EXPONENTE, no el argumento. ${item.exp}` },
          { text: item.w3, isCorrect: false, explanation: `Verifica elevando la base al exponente: ${item.exp}` }
        ],
        uid
      ),
      stepByStepSolution: `1. Suma de logs → multiplica argumentos; resta → divide argumentos; potencia → baja multiplicando.\n2. ${item.exp}`,
      goldenRule: '$\\log(A\\cdot B) = \\log A + \\log B$ · $\\log(A/B) = \\log A - \\log B$ · $\\log(A^n) = n\\log A$.',
      lifelineHint: 'Junta los argumentos primero y luego pregunta: ¿a qué exponente elevo la base?'
    };
  }

  private static buildFacAgrupacion(uid: string): GeneratedMathAppliedQuestion {
    const items = [
      {
        q: 'Factoriza por **agrupación de términos** (Caso II): $$ax + ay + bx + by$$',
        ans: '$(x + y)(a + b)$',
        w1: '$(a + x)(b + y)$',
        w2: '$(x - y)(a + b)$',
        w3: '$(x + y)(a - b)$',
        exp: 'Agrupamos: $a(x + y) + b(x + y)$.\nLuego sacamos el paréntesis repetido: $(x + y)(a + b)$.'
      },
      {
        q: 'Factoriza por **agrupación de términos**: $$2x^2 + 6x + xy + 3y$$',
        ans: '$(x + 3)(2x + y)$',
        w1: '$(x + 2)(3x + y)$',
        w2: '$(2x + 3)(x + y)$',
        w3: '$(x - 3)(2x + y)$',
        exp: 'Agrupamos: $2x(x + 3) + y(x + 3)$.\nSacamos el factor común $(x + 3)$: $(x + 3)(2x + y)$.'
      },
      {
        q: 'Factoriza agrupando: $$3m + 3n + pm + pn$$',
        ans: '$(m + n)(3 + p)$',
        w1: '$(m - n)(3 + p)$',
        w2: '$(3m + p)(n + 3)$',
        w3: '$(m + p)(n + 3)$',
        exp: 'Agrupamos: $3(m + n) + p(m + n) = (m + n)(3 + p)$.'
      }
    ];
    const item = pickOne(items);
    return {
      id: uid,
      templateId: 'FAC_AGRUPACION',
      questionLatex: item.q,
      options: shuffleChoices(
        [
          { text: item.ans, isCorrect: true, explanation: `Correcto:\n${item.exp}` },
          { text: item.w1, isCorrect: false, explanation: `Verifica multiplicando los paréntesis; no coincide con el polinomio inicial.\n${item.exp}` },
          { text: item.w2, isCorrect: false, explanation: `Revisa los signos y coeficientes al agrupar en parejas.\n${item.exp}` },
          { text: item.w3, isCorrect: false, explanation: `Todos los signos originales son positivos en este grupo.\n${item.exp}` }
        ],
        uid
      ),
      stepByStepSolution: `1. Forma 2 parejas con algo en común.\n2. Saca el factor común de cada pareja.\n3. ${item.exp}`,
      goldenRule: 'En agrupación, los dos paréntesis que quedan adentro deben ser IDÉNTICOS.',
      lifelineHint: 'Agrupa los 2 primeros términos y los 2 últimos, y saca factor común en cada pareja.'
    };
  }

  private static buildFacTcp(uid: string): GeneratedMathAppliedQuestion {
    const k = pickOne([2, 3, 4, 5, 6]);
    const sign = pickOne(['+', '-'] as const);
    const b = 2 * k;
    const c = k * k;
    const ans = `$(x ${sign} ${k})^2$`;
    const otherSign = sign === '+' ? '-' : '+';
    return {
      id: uid,
      templateId: 'FAC_TCP',
      questionLatex: `Factoriza este **Trinomio Cuadrado Perfecto** (Caso III): $$x^2 ${sign} ${b}x + ${c}$$`,
      options: shuffleChoices(
        [
          { text: ans, isCorrect: true, explanation: `Correcto: $\\sqrt{x^2}=x$, $\\sqrt{${c}}=${k}$ y $2\\cdot x\\cdot ${k}=${b}x$.` },
          { text: `$(x ${otherSign} ${k})^2$`, isCorrect: false, explanation: `El signo del medio lo manda el término central (${sign}${b}x).` },
          { text: `$(x + ${k})(x - ${k})$`, isCorrect: false, explanation: 'Eso sería una diferencia de cuadrados ($x^2 - ' + c + '$), no un trinomio.' },
          { text: `$(x ${sign} ${c})^2$`, isCorrect: false, explanation: `Olvidaste sacar la raíz cuadrada de ${c}, que es ${k}.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Sacamos raíz del primero: $\\sqrt{x^2} = x$.\n2. Sacamos raíz del último: $\\sqrt{${c}} = ${k}$.\n3. Verificamos el medio: $2 \\cdot x \\cdot ${k} = ${b}x$.\n4. Copiamos el signo del medio: $${ans.replace(/\$/g, '')}$.`,
      goldenRule: '$a^2 \\pm 2ab + b^2 = (a \\pm b)^2$.',
      lifelineHint: `Calcula la raíz cuadrada de ${c} y verifica si su doble es ${b}.`
    };
  }

  private static buildFacSumaDifCubos(uid: string): GeneratedMathAppliedQuestion {
    const k = pickOne([2, 3, 4]);
    const k3 = k * k * k;
    const k2 = k * k;
    const isSum = pickOne([true, false]);
    const op = isSum ? '+' : '-';
    const midSign = isSum ? '-' : '+';
    const ans = `$(x ${op} ${k})(x^2 ${midSign} ${k}x + ${k2})$`;
    return {
      id: uid,
      templateId: 'FAC_SUMA_DIF_CUBOS',
      questionLatex: `Factoriza esta **${isSum ? 'suma' : 'diferencia'} de cubos** (Caso IX): $$x^3 ${op} ${k3}$$`,
      options: shuffleChoices(
        [
          { text: ans, isCorrect: true, explanation: `Correcto: raíces cúbicas son $x$ y $${k}$. Regla de signos: mismo (${op}), opuesto (${midSign}), siempre $+$.` },
          { text: `$(x ${op} ${k})(x^2 ${op} ${k}x + ${k2})$`, isCorrect: false, explanation: `El signo del término central del segundo paréntesis siempre es el OPUESTO al primero (${midSign}).` },
          { text: `$(x ${op} ${k})(x^2 ${midSign} ${2 * k}x + ${k2})$`, isCorrect: false, explanation: 'En cubos el término central es $ab$ (sin el 2), no $2ab$.' },
          { text: `$(x ${op} ${k})^3$`, isCorrect: false, explanation: `$(x ${op} ${k})^3$ tiene 4 términos al desarrollarse, no 2.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Raíz cúbica de $x^3$ es $x$; raíz cúbica de ${k3} es ${k}.\n2. Primer paréntesis (mismo signo): $(x ${op} ${k})$.\n3. Segundo paréntesis (opuesto, siempre $+$): $(x^2 ${midSign} ${k}x + ${k2})$.`,
      goldenRule: '$a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)$ (Mismo · Opuesto · Positivo).',
      lifelineHint: `Primero halla la raíz cúbica de ${k3} (¿qué número multiplicado 3 veces da ${k3}?).`
    };
  }

  private static buildFacRuffini(uid: string): GeneratedMathAppliedQuestion {
    const items = [
      {
        q: 'Usa la **Regla de Ruffini** para hallar una raíz (donde el resto da $0$) de: $$P(x) = x^3 - 6x^2 + 11x - 6$$',
        ans: '$x = 1$ (factor $x - 1$)',
        w1: '$x = -1$ (factor $x + 1$)',
        w2: '$x = 4$ (factor $x - 4$)',
        w3: '$x = 5$ (factor $x - 5$)',
        exp: 'Al probar $x = 1$: $1 - 6 + 11 - 6 = 0$. El factor es $(x - 1)$.'
      },
      {
        q: 'Si al dividir $P(x) = x^3 - 2x^2 - x + 2$ entre $(x - 1)$ por Ruffini el resto es $0$, ¿cómo queda factorizado?',
        ans: '$(x - 1)(x - 2)(x + 1)$',
        w1: '$(x + 1)(x + 2)(x + 1)$',
        w2: '$(x - 1)(x^2 + 2)$',
        w3: '$(x - 1)(x - 3)(x + 1)$',
        exp: 'El cociente de Ruffini es $x^2 - x - 2 = (x - 2)(x + 1)$.\nResultado: $(x - 1)(x - 2)(x + 1)$.'
      },
      {
        q: '¿Qué valor NO puede ser una raíz entera de $P(x) = x^3 + 2x^2 - 5x - 6$ según el criterio de divisores?',
        ans: '$x = 4$ (no divide a $-6$)',
        w1: '$x = 2$',
        w2: '$x = -1$',
        w3: '$x = 3$',
        exp: 'Solo probamos divisores del término independiente ($-6$): $\\pm 1, \\pm 2, \\pm 3, \\pm 6$.'
      }
    ];
    const item = pickOne(items);
    return {
      id: uid,
      templateId: 'FAC_RUFFINI',
      questionLatex: item.q,
      options: shuffleChoices(
        [
          { text: item.ans, isCorrect: true, explanation: `Correcto:\n${item.exp}` },
          { text: item.w1, isCorrect: false, explanation: `Si evalúas ese número no da resto 0.\n${item.exp}` },
          { text: item.w2, isCorrect: false, explanation: `Revisa los divisores del término independiente.\n${item.exp}` },
          { text: item.w3, isCorrect: false, explanation: `Vuelve a sumar y multiplicar paso a paso en la tabla de Ruffini.\n${item.exp}` }
        ],
        uid
      ),
      stepByStepSolution: `1. Lista los divisores del término independiente.\n2. Evalúa o aplica Ruffini hasta que el resto sea $0$.\n3. ${item.exp}`,
      goldenRule: 'Si $x = r$ da resto $0$ en Ruffini, entonces $(x - r)$ es factor exacto.',
      lifelineHint: 'Recuerda que si pruebas $x = 1$, el resto es igual a la suma de los coeficientes.'
    };
  }

  private static buildTrig1CatetosHipotenusa(uid: string): GeneratedMathAppliedQuestion {
    const items = [
      {
        q: 'En un triángulo rectángulo, el lado que está siempre **al frente del ángulo recto ($90^\\circ$)** y es el más largo se llama:',
        ans: 'Hipotenusa ($H$)',
        w1: 'Cateto Opuesto ($CO$)',
        w2: 'Cateto Adyacente ($CA$)',
        w3: 'Altura exterior',
        exp: 'La hipotenusa siempre mira al ángulo de $90^\\circ$ y es el lado más largo.'
      },
      {
        q: 'Si te paras en el ángulo $\\theta$, ¿cómo se llama el cateto que **está al frente** (sin tocar $\\theta$)?',
        ans: 'Cateto Opuesto ($CO$)',
        w1: 'Cateto Adyacente ($CA$)',
        w2: 'Hipotenusa ($H$)',
        w3: 'Diagonal mayor',
        exp: 'Opuesto significa "en frente": no toca el vértice del ángulo $\\theta$.'
      },
      {
        q: 'En un triángulo rectángulo $3$–$4$–$5$, si el ángulo $\\theta$ está pegado al cateto $4$ y frente al cateto $3$, ¿cuánto valen $CO$, $CA$ y $H$?',
        ans: '$CO = 3$, $CA = 4$, $H = 5$',
        w1: '$CO = 4$, $CA = 3$, $H = 5$',
        w2: '$CO = 5$, $CA = 4$, $H = 3$',
        w3: '$CO = 3$, $CA = 5$, $H = 4$',
        exp: 'El lado más largo ($5$) es $H$. El de en frente ($3$) es $CO$. El vecino ($4$) es $CA$.'
      }
    ];
    const item = pickOne(items);
    return {
      id: uid,
      templateId: 'TRIG1_CATETOS_HIPOTENUSA',
      questionLatex: item.q,
      options: shuffleChoices(
        [
          { text: item.ans, isCorrect: true, explanation: `Correcto: ${item.exp}` },
          { text: item.w1, isCorrect: false, explanation: `Ubícate en el ángulo primero. ${item.exp}` },
          { text: item.w2, isCorrect: false, explanation: `La hipotenusa siempre es el lado más largo frente a $90^\\circ$. ${item.exp}` },
          { text: item.w3, isCorrect: false, explanation: `Revisa qué lado toca a $\\theta$ y cuál está al frente. ${item.exp}` }
        ],
        uid
      ),
      stepByStepSolution: `1. Busca el ángulo de $90^\\circ$: el lado de enfrente es $H$.\n2. Párate en $\\theta$: el lado de enfrente es $CO$, y el que queda a tu lado es $CA$.\n3. ${item.exp}`,
      goldenRule: '$H$ = frente a $90^\\circ$ · $CO$ = frente a $\\theta$ · $CA$ = vecino de $\\theta$.',
      lifelineHint: 'Primero señala el cuadradito de $90^\\circ$ para ubicar la hipotenusa.'
    };
  }

  private static buildTrig2ReciprocasReduccion(uid: string): GeneratedMathAppliedQuestion {
    const items = [
      {
        q: 'Si $\\sin(\\theta) = \\frac{3}{5}$, ¿cuánto vale la **cosecante** $\\csc(\\theta)$?',
        ans: '$\\frac{5}{3}$',
        w1: '$\\frac{3}{5}$',
        w2: '$\\frac{4}{5}$',
        w3: '$\\frac{5}{4}$',
        exp: 'La cosecante es la recíproca (dada vuelta) del seno: $\\csc(\\theta) = \\frac{1}{\\sin(\\theta)} = \\frac{5}{3}$.'
      },
      {
        q: 'Si $\\cos(\\theta) = \\frac{1}{2}$, ¿cuánto vale la **secante** $\\sec(\\theta)$?',
        ans: '$2$',
        w1: '$\\frac{1}{2}$',
        w2: '$-2$',
        w3: '$\\frac{\\sqrt{3}}{2}$',
        exp: 'La secante es la recíproca del coseno: $\\sec(\\theta) = \\frac{1}{1/2} = 2$.'
      },
      {
        q: 'Reduce al primer cuadrante: ¿a cuánto equivale $\\sin(150^\\circ)$?',
        ans: '$\\sin(30^\\circ) = \\frac{1}{2}$',
        w1: '$-\\sin(30^\\circ) = -\\frac{1}{2}$',
        w2: '$\\cos(30^\\circ) = \\frac{\\sqrt{3}}{2}$',
        w3: '$1$',
        exp: '$150^\\circ$ está en el II cuadrante (donde seno es $+$) y su ángulo de referencia es $180^\\circ - 150^\\circ = 30^\\circ$.'
      }
    ];
    const item = pickOne(items);
    return {
      id: uid,
      templateId: 'TRIG2_RECIPROCAS_REDUCCION',
      questionLatex: item.q,
      options: shuffleChoices(
        [
          { text: item.ans, isCorrect: true, explanation: `Correcto: ${item.exp}` },
          { text: item.w1, isCorrect: false, explanation: `Recuerda voltear la fracción o revisar el signo del cuadrante. ${item.exp}` },
          { text: item.w2, isCorrect: false, explanation: `No confundas seno con coseno. ${item.exp}` },
          { text: item.w3, isCorrect: false, explanation: `Verifica usando $\\csc = 1/\\sin$, $\\sec = 1/\\cos$, $\\cot = 1/\\tan$. ${item.exp}` }
        ],
        uid
      ),
      stepByStepSolution: `1. Recíprocas: $\\csc = \\frac{1}{\\sin}$, $\\sec = \\frac{1}{\\cos}$, $\\cot = \\frac{1}{\\tan}$.\n2. ${item.exp}`,
      goldenRule: 'Solo da vuelta la fracción (numerador ↔ denominador) manteniendo el signo.',
      lifelineHint: 'Recuerda: Seno va con Cosecante, Coseno va con Secante, Tangente va con Cotangente.'
    };
  }

  private static buildFunExponencial(uid: string): GeneratedMathAppliedQuestion {
    const base = pickOne([2, 3]);
    const exp = pickOne([2, 3, 4]);
    const realExp = base === 3 && exp === 4 ? 3 : exp;
    const val = Math.pow(base, realExp);
    return {
      id: uid,
      templateId: 'FUN_EXPONENCIAL',
      questionLatex: `Dada la función exponencial $$f(x) = ${base}^x$$ calcula **$f(${realExp})$**:`,
      options: shuffleChoices(
        [
          { text: `$${val}$`, isCorrect: true, explanation: `Correcto: $${base}^{${realExp}} = ${Array(realExp).fill(base).join(' \\times ')} = ${val}$.` },
          { text: `$${base * realExp}$`, isCorrect: false, explanation: `Trampa clásica: no es multiplicar $${base} \\times ${realExp}$, es elevar $${base}$ a la ${realExp}.` },
          { text: `$${Math.pow(realExp, base)}$`, isCorrect: false, explanation: `Invertiste la base y el exponente.` },
          { text: `$${val + base}$`, isCorrect: false, explanation: `Revisa la multiplicación repetida de la base $${base}$.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Reemplazamos $x = ${realExp}$ en el exponente.\n2. $f(${realExp}) = ${base}^{${realExp}} = ${val}$.`,
      goldenRule: 'En $f(x) = b^x$, la $x$ es el EXPONENTE (multiplicas la base $x$ veces).',
      lifelineHint: `Multiplica el número ${base} por sí mismo ${realExp} veces.`
    };
  }

  private static buildLogCambioBase(uid: string): GeneratedMathAppliedQuestion {
    const items = [
      {
        q: '¿Cuál es el valor del logaritmo decimal **$\\log(1000)$** (base $10$ oculta)?',
        ans: '$3$',
        w1: '$10$',
        w2: '$100$',
        w3: '$4$',
        exp: 'Cuando no se escribe base, es base $10$: $10^3 = 1000 \\Rightarrow \\log(1000) = 3$.'
      },
      {
        q: '¿Cuál es la fórmula correcta de **cambio de base** para calcular $\\log_2(8)$ usando $\\log$?',
        ans: '$\\frac{\\log(8)}{\\log(2)} = 3$',
        w1: '$\\frac{\\log(2)}{\\log(8)}$',
        w2: '$\\log(8) - \\log(2)$',
        w3: '$\\log(8 \\div 2)$',
        exp: 'El argumento ($8$) siempre va ARRIBA y la base ($2$) siempre va ABAJO: $\\log_b(N) = \\frac{\\log(N)}{\\log(b)}$.'
      },
      {
        q: '¿Cuánto vale el logaritmo natural **$\\ln(e^4)$**?',
        ans: '$4$',
        w1: '$e$',
        w2: '$1$',
        w3: '$4e$',
        exp: 'El logaritmo natural $\\ln$ tiene base $e$, así que $\\ln(e^4) = 4$.'
      }
    ];
    const item = pickOne(items);
    return {
      id: uid,
      templateId: 'LOG_CAMBIO_BASE',
      questionLatex: item.q,
      options: shuffleChoices(
        [
          { text: item.ans, isCorrect: true, explanation: `Correcto: ${item.exp}` },
          { text: item.w1, isCorrect: false, explanation: `Recuerda qué va arriba y qué va abajo en el cambio de base. ${item.exp}` },
          { text: item.w2, isCorrect: false, explanation: `No confundas cambio de base con resta de logaritmos. ${item.exp}` },
          { text: item.w3, isCorrect: false, explanation: `La base oculta de $\\log$ es $10$ y la de $\\ln$ es $e$. ${item.exp}` }
        ],
        uid
      ),
      stepByStepSolution: `1. Recuerda: $\\log_b(N) = \\frac{\\log N}{\\log b}$.\n2. ${item.exp}`,
      goldenRule: 'El de ARRIBA es el argumento; la BASE se queda ABAJO.',
      lifelineHint: 'Si no ves base en $\\log$, la base es $10$. En $\\ln$, la base es $e$.'
    };
  }

  private static buildLogEcuaciones(uid: string): GeneratedMathAppliedQuestion {
    const base = pickOne([2, 3, 5]);
    const y = pickOne([2, 3]);
    const xVal = Math.pow(base, y);
    return {
      id: uid,
      templateId: 'LOG_ECUACIONES',
      questionLatex: `Resuelve la ecuación logarítmica para encontrar $x$: $$\\log_${base}(x) = ${y}$$`,
      options: shuffleChoices(
        [
          { text: `$x = ${xVal}$`, isCorrect: true, explanation: `Correcto: pasamos a forma exponencial $x = ${base}^{${y}} = ${xVal}$.` },
          { text: `$x = ${base * y}$`, isCorrect: false, explanation: `No multipliques base por resultado; el resultado es el EXPONENTE.` },
          { text: `$x = ${Math.pow(y, base)}$`, isCorrect: false, explanation: `La base de la potencia debe ser $${base}$, no $${y}$.` },
          { text: `$x = ${base + y}$`, isCorrect: false, explanation: `Recuerda convertir a potencia: $x = b^y$.` }
        ],
        uid
      ),
      stepByStepSolution: `1. Convertimos a forma exponencial: $\\log_b(x) = y \\iff x = b^y$.\n2. $x = ${base}^{${y}} = ${xVal}$.\n3. Verificamos que $x > 0$: $${xVal} > 0$ ✓.`,
      goldenRule: '$\\log_b(x) = y \\iff x = b^y$ (y siempre verifica $x > 0$).',
      lifelineHint: `La base ${base} empuja al ${y} como su exponente: $x = ${base}^{${y}}$.`
    };
  }
}
