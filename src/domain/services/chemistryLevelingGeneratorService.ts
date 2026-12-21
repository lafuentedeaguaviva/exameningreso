/**
 * Fábrica determinística de preguntas de Nivelación de Química ($0 tokens IA)
 * con soporte completo para los 6 campos del Método Mashal, fórmulas \ce{...},
 * trampas cognitivas etiquetadas y gráficos SVG químicos livianos.
 */
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { DeepSeekIngestionService } from './deepseekIngestionService';
import {
  PERIODIC_ELEMENTS_EXAM,
  getElementBySymbol
} from '../../data/periodicTableElements';
import {
  buildBohrAtomRecipe,
  buildElementCardRecipe
} from './svgDiagramResolver';

export type ChemistryLevelingTemplateId =
  | 'QUIMICA_MASA_MOLAR'
  | 'QUIMICA_MOLES_GRAMOS'
  | 'QUIMICA_ESTRUCTURA_ATOMICA'
  | 'QUIMICA_NOMENCLATURA_INORGANICA'
  | 'QUIMICA_BALANCEO_ECUACIONES'
  | 'QUIMICA_SOLUCIONES_MOLARIDAD'
  | 'QUIMICA_GASES_IDEALES'
  | 'QUIMICA_ORGANICA_HIDROCARBUROS'
  | 'QUIMICA_PH_ACIDOS_BASES';

export interface ChemistryTemplateDefinition {
  readonly id: ChemistryLevelingTemplateId;
  readonly area: 'ESTEQUIOMETRÍA' | 'ESTRUCTURA ATÓMICA' | 'NOMENCLATURA' | 'FISICOQUÍMICA' | 'QUÍMICA ORGÁNICA';
  readonly topicId: string;
  readonly topicName: string;
  readonly subtopicId: string;
  readonly subtopicName: string;
  readonly conceptFamilyId: string;
  readonly label: string;
}

export interface GeneratedChemistryOption {
  readonly id: string;
  readonly label: 'A' | 'B' | 'C' | 'D';
  readonly textLatex: string;
  readonly isCorrect: boolean;
  readonly cognitiveTrapType: string;
  readonly explanationLatex: string;
}

export interface GeneratedChemistryLevelingQuestion {
  readonly id: string;
  readonly templateId: ChemistryLevelingTemplateId;
  readonly area: 'ESTEQUIOMETRÍA' | 'ESTRUCTURA ATÓMICA' | 'NOMENCLATURA' | 'FISICOQUÍMICA' | 'QUÍMICA ORGÁNICA';
  readonly subjectId: string;
  readonly topicId: string;
  readonly topicName: string;
  readonly subtopicId: string;
  readonly subtopicName: string;
  readonly conceptFamilyId: string;
  readonly difficultyLevel: 1 | 2 | 3 | 4 | 5;
  readonly estimatedSeconds: number;
  readonly questionLatex: string;
  readonly diagramImageUrl?: string;
  readonly options: ReadonlyArray<GeneratedChemistryOption>;
  readonly trapAnalysis: string;
  readonly stepByStepSolution: string;
  readonly examTip: string;
  readonly mashalAnalogy: string;
  readonly goldenRule: string;
  readonly lifelineHint: string;
  readonly bibliographicSource: string;
}

export const CHEMISTRY_LEVELING_TEMPLATES: ReadonlyArray<ChemistryTemplateDefinition> = [
  {
    id: 'QUIMICA_MASA_MOLAR',
    area: 'ESTEQUIOMETRÍA',
    topicId: 'tema-niv-quim-estequiometria',
    topicName: 'Estequiometría y Masa Molar',
    subtopicId: 'sub-niv-quim-masa-molar',
    subtopicName: 'Cálculo de Masa Molar (g/mol)',
    conceptFamilyId: 'fam-niv-quim-masa-molar',
    label: 'Masa Molar de Compuestos'
  },
  {
    id: 'QUIMICA_MOLES_GRAMOS',
    area: 'ESTEQUIOMETRÍA',
    topicId: 'tema-niv-quim-estequiometria',
    topicName: 'Estequiometría y Masa Molar',
    subtopicId: 'sub-niv-quim-moles-gramos',
    subtopicName: 'Conversión Gramos ↔ Moles',
    conceptFamilyId: 'fam-niv-quim-moles-gramos',
    label: 'Conversión Gramos y Moles'
  },
  {
    id: 'QUIMICA_ORGANICA_HIDROCARBUROS',
    area: 'QUÍMICA ORGÁNICA',
    topicId: 'tema-niv-quim-organica',
    topicName: 'Química Orgánica: Hidrocarburos',
    subtopicId: 'sub-niv-quim-alcanos-alquenos',
    subtopicName: 'Fórmula Global de Alcanos, Alquenos y Alquinos',
    conceptFamilyId: 'fam-niv-quim-hidrocarburos',
    label: 'Orgánica · Alcanos, Alquenos y Alquinos'
  },
  {
    id: 'QUIMICA_PH_ACIDOS_BASES',
    area: 'FISICOQUÍMICA',
    topicId: 'tema-niv-quim-acidos-bases',
    topicName: 'Ácidos, Bases y Escala de pH',
    subtopicId: 'sub-niv-quim-ph-poh',
    subtopicName: 'Relación pH + pOH = 14 y Carácter Ácido/Básico',
    conceptFamilyId: 'fam-niv-quim-ph-poh',
    label: 'Fisicoquímica · Escala de pH y pOH'
  },
  {
    id: 'QUIMICA_ESTRUCTURA_ATOMICA',
    area: 'ESTRUCTURA ATÓMICA',
    topicId: 'tema-niv-quim-atomo',
    topicName: 'Estructura Atómica y Tabla Periódica',
    subtopicId: 'sub-niv-quim-bohr-particulas',
    subtopicName: 'Protones, Neutrones y Modelo de Bohr',
    conceptFamilyId: 'fam-niv-quim-atomo-bohr',
    label: 'Átomo, Neutrones y Bohr (SVG)'
  },
  {
    id: 'QUIMICA_NOMENCLATURA_INORGANICA',
    area: 'NOMENCLATURA',
    topicId: 'tema-niv-quim-nomenclatura',
    topicName: 'Nomenclatura Química Inorgánica',
    subtopicId: 'sub-niv-quim-oxidos-acidos-sales',
    subtopicName: 'Óxidos, Hidróxidos, Ácidos y Sales',
    conceptFamilyId: 'fam-niv-quim-nomenclatura',
    label: 'Nomenclatura Inorgánica'
  },
  {
    id: 'QUIMICA_BALANCEO_ECUACIONES',
    area: 'ESTEQUIOMETRÍA',
    topicId: 'tema-niv-quim-reacciones',
    topicName: 'Reacciones Químicas y Balanceo',
    subtopicId: 'sub-niv-quim-balanceo-tanteo',
    subtopicName: 'Balanceo por Tanteo y Suma de Coeficientes',
    conceptFamilyId: 'fam-niv-quim-balanceo',
    label: 'Balanceo de Ecuaciones'
  },
  {
    id: 'QUIMICA_SOLUCIONES_MOLARIDAD',
    area: 'FISICOQUÍMICA',
    topicId: 'tema-niv-quim-soluciones',
    topicName: 'Soluciones y Concentraciones',
    subtopicId: 'sub-niv-quim-molaridad-dilucion',
    subtopicName: 'Molaridad y Diluciones (C1V1 = C2V2)',
    conceptFamilyId: 'fam-niv-quim-soluciones',
    label: 'Molaridad y Diluciones'
  },
  {
    id: 'QUIMICA_GASES_IDEALES',
    area: 'FISICOQUÍMICA',
    topicId: 'tema-niv-quim-gases',
    topicName: 'Estado Gaseoso y Leyes de Gases',
    subtopicId: 'sub-niv-quim-boyle-charles',
    subtopicName: 'Leyes de Boyle y Charles (Kelvin)',
    conceptFamilyId: 'fam-niv-quim-gases',
    label: 'Leyes de Gases (Boyle/Charles)'
  }
];

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom<T>(items: ReadonlyArray<T>): T {
  return items[randInt(0, items.length - 1)];
}

function makeUid(prefix: string): string {
  const rnd = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now().toString(36)}-${rnd}`;
}

interface RawOptionSeed {
  readonly textLatex: string;
  readonly isCorrect: boolean;
  readonly cognitiveTrapType: string;
  readonly explanationLatex: string;
}

function buildBalancedOptions(
  questionId: string,
  correctOption: RawOptionSeed,
  distractors: ReadonlyArray<RawOptionSeed>
): ReadonlyArray<GeneratedChemistryOption> {
  const uniqueDistractors: RawOptionSeed[] = [];
  const seenTexts = new Set<string>([correctOption.textLatex.trim()]);

  for (const d of distractors) {
    const key = d.textLatex.trim();
    if (!seenTexts.has(key)) {
      seenTexts.add(key);
      uniqueDistractors.push(d);
    }
    if (uniqueDistractors.length === 3) break;
  }

  const all: RawOptionSeed[] = [correctOption, ...uniqueDistractors];
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }

  const labels: ReadonlyArray<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
  return all.map((opt, idx) => ({
    id: `${questionId}-opt-${labels[idx].toLowerCase()}`,
    label: labels[idx],
    textLatex: opt.textLatex,
    isCorrect: opt.isCorrect,
    cognitiveTrapType: opt.cognitiveTrapType,
    explanationLatex: opt.explanationLatex
  }));
}

interface CompoundSeed {
  readonly formulaCe: string;
  readonly name: string;
  readonly atoms: ReadonlyArray<{ readonly sym: string; readonly count: number }>;
}

const COMPOUNDS_MOLAR_MASS: ReadonlyArray<CompoundSeed> = [
  { formulaCe: 'H2O', name: 'agua', atoms: [{ sym: 'H', count: 2 }, { sym: 'O', count: 1 }] },
  { formulaCe: 'CO2', name: 'dióxido de carbono', atoms: [{ sym: 'C', count: 1 }, { sym: 'O', count: 2 }] },
  { formulaCe: 'NaOH', name: 'hidróxido de sodio', atoms: [{ sym: 'Na', count: 1 }, { sym: 'O', count: 1 }, { sym: 'H', count: 1 }] },
  { formulaCe: 'H2SO4', name: 'ácido sulfúrico', atoms: [{ sym: 'H', count: 2 }, { sym: 'S', count: 1 }, { sym: 'O', count: 4 }] },
  { formulaCe: 'CaCO3', name: 'carbonato de calcio', atoms: [{ sym: 'Ca', count: 1 }, { sym: 'C', count: 1 }, { sym: 'O', count: 3 }] },
  { formulaCe: 'HNO3', name: 'ácido nítrico', atoms: [{ sym: 'H', count: 1 }, { sym: 'N', count: 1 }, { sym: 'O', count: 3 }] },
  { formulaCe: 'NH3', name: 'amoníaco', atoms: [{ sym: 'N', count: 1 }, { sym: 'H', count: 3 }] },
  { formulaCe: 'Ca(OH)2', name: 'hidróxido de calcio', atoms: [{ sym: 'Ca', count: 1 }, { sym: 'O', count: 2 }, { sym: 'H', count: 2 }] },
  { formulaCe: 'Fe2O3', name: 'óxido férrico', atoms: [{ sym: 'Fe', count: 2 }, { sym: 'O', count: 3 }] },
  { formulaCe: 'Al2O3', name: 'óxido de aluminio', atoms: [{ sym: 'Al', count: 2 }, { sym: 'O', count: 3 }] },
  { formulaCe: 'Na2CO3', name: 'carbonato de sodio', atoms: [{ sym: 'Na', count: 2 }, { sym: 'C', count: 1 }, { sym: 'O', count: 3 }] },
  { formulaCe: 'H3PO4', name: 'ácido fosfórico', atoms: [{ sym: 'H', count: 3 }, { sym: 'P', count: 1 }, { sym: 'O', count: 4 }] }
];

function computeCompoundMass(compound: CompoundSeed): {
  readonly exactMass: number;
  readonly noSubscriptMass: number;
  readonly zSumMass: number;
  readonly breakdown: string;
  readonly dataHint: string;
} {
  let exactMass = 0;
  let noSubscriptMass = 0;
  let zSumMass = 0;
  const steps: string[] = [];
  const dataParts: string[] = [];

  for (const a of compound.atoms) {
    const el = getElementBySymbol(a.sym);
    const m = el?.examAtomicMass ?? 12;
    const z = el?.atomicNumber ?? 6;
    exactMass += m * a.count;
    noSubscriptMass += m;
    zSumMass += z * a.count;
    steps.push(`${a.count} \\times ${m} (${a.sym})`);
    dataParts.push(`${a.sym}=${m}`);
  }

  return {
    exactMass,
    noSubscriptMass,
    zSumMass,
    breakdown: steps.join(' + '),
    dataHint: dataParts.join(', ')
  };
}

function generateMolarMassQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedChemistryLevelingQuestion {
  const tpl = CHEMISTRY_LEVELING_TEMPLATES[0];
  const pool =
    difficulty === 1
      ? COMPOUNDS_MOLAR_MASS.slice(0, 7)
      : COMPOUNDS_MOLAR_MASS.slice(5);
  const comp = pickRandom(pool);
  const { exactMass, noSubscriptMass, zSumMass, breakdown, dataHint } = computeCompoundMass(comp);
  const id = makeUid('q-niv-quim-mm');

  const trap1 = noSubscriptMass !== exactMass ? noSubscriptMass : exactMass - 16;
  const trap2 = zSumMass !== exactMass && zSumMass !== trap1 ? zSumMass : exactMass + 16;
  const trap3 = exactMass + 2;

  const options = buildBalancedOptions(
    id,
    {
      textLatex: `$${exactMass}\\text{ g/mol}$`,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: multiplicando cada masa atómica por su subíndice obtenemos $${breakdown} = ${exactMass}\\text{ g/mol}$.`
    },
    [
      {
        textLatex: `$${trap1}\\text{ g/mol}$`,
        isCorrect: false,
        cognitiveTrapType: 'LECTURA_APRESURADA',
        explanationLatex: `Trampa clásica: sumaste las masas atómicas olvidando multiplicar por los subíndices de la fórmula $\\ce{${comp.formulaCe}}$.`
      },
      {
        textLatex: `$${trap2}\\text{ g/mol}$`,
        isCorrect: false,
        cognitiveTrapType: 'CONCEPTO_CRUZADO',
        explanationLatex: `Error conceptual: usaste el número atómico ($Z$) en lugar de la masa atómica ($A$) o sumaste un oxígeno extra.`
      },
      {
        textLatex: `$${trap3}\\text{ g/mol}$`,
        isCorrect: false,
        cognitiveTrapType: 'ERROR_ARITMETICO',
        explanationLatex: `Desfase aritmético: verifica bien la suma parcial de cada elemento en $\\ce{${comp.formulaCe}}$.`
      }
    ]
  );

  return {
    id,
    templateId: tpl.id,
    area: tpl.area,
    subjectId,
    topicId: tpl.topicId,
    topicName: tpl.topicName,
    subtopicId: tpl.subtopicId,
    subtopicName: tpl.subtopicName,
    conceptFamilyId: tpl.conceptFamilyId,
    difficultyLevel: difficulty,
    estimatedSeconds: 50,
    questionLatex: `Calcula la masa molar del ${comp.name} ($\\ce{${comp.formulaCe}}$). Datos de masa atómica: $${dataHint}$.`,
    options,
    trapAnalysis:
      'El 60% de los errores en masa molar ocurren por olvidar distribuir subíndices (sobre todo fuera de paréntesis) o por confundir el número atómico Z con la masa atómica A.',
    stepByStepSolution: `1. Identificamos cuántos átomos de cada elemento tiene $\\ce{${comp.formulaCe}}$.\n2. Multiplicamos cada cantidad por su masa atómica: $${breakdown}$.\n3. Sumamos los productos: $M = ${exactMass}\\text{ g/mol}$.`,
    examTip:
      'Si ves paréntesis como $\\ce{(OH)2}$, multiplica el subíndice de afuera por CADA elemento de adentro antes de sumar.',
    mashalAnalogy:
      'Calcular la masa molar es como pesar una bolsa de mercado con 2 kilos de papa y 3 de cebolla: multiplicas cantidad por peso unitario y sumas todo.',
    goldenRule:
      'Masa Molar = suma de (cantidad de átomos × masa atómica de cada elemento).',
    lifelineHint: `Cuenta primero cuántos átomos de cada elemento aparecen en $\\ce{${comp.formulaCe}}$ y luego multiplica por: ${dataHint}.`,
    bibliographicSource: 'Fábrica Nivelación Química Selah — Estequiometría'
  };
}

function generateMolesGramsQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedChemistryLevelingQuestion {
  const tpl = CHEMISTRY_LEVELING_TEMPLATES[1];
  const comp = pickRandom(COMPOUNDS_MOLAR_MASS.slice(0, 8));
  const { exactMass, dataHint } = computeCompoundMass(comp);
  const id = makeUid('q-niv-quim-mol');

  const moles = difficulty === 1 ? pickRandom([2, 3, 4, 5]) : pickRandom([0.5, 1.5, 2.5, 4]);
  const grams = Number((moles * exactMass).toFixed(1));
  const askMoles = randInt(0, 1) === 1;

  if (askMoles) {
    const inverted = Number((exactMass / grams).toFixed(2));
    const options = buildBalancedOptions(
      id,
      {
        textLatex: `$${moles}\\text{ mol}$`,
        isCorrect: true,
        cognitiveTrapType: 'NINGUNA',
        explanationLatex: `Correcto: $n = \\frac{m}{M} = \\frac{${grams}}{${exactMass}} = ${moles}\\text{ mol}$.`
      },
      [
        {
          textLatex: `$${Number((moles * 2).toFixed(1))}\\text{ mol}$`,
          isCorrect: false,
          cognitiveTrapType: 'ERROR_ARITMETICO',
          explanationLatex: 'Duplicaste el resultado al dividir incorrectamente entre la masa molar.'
        },
        {
          textLatex: `$${inverted}\\text{ mol}$`,
          isCorrect: false,
          cognitiveTrapType: 'FORMULA_INVERTIDA',
          explanationLatex: 'Invertiste la fórmula haciendo $M / m$ en lugar de $m / M$.'
        },
        {
          textLatex: `$${Number((grams - exactMass > 0 ? grams - exactMass : moles + 1).toFixed(1))}\\text{ mol}$`,
          isCorrect: false,
          cognitiveTrapType: 'CONCEPTO_CRUZADO',
          explanationLatex: 'Los moles se obtienen dividiendo la masa entre la masa molar, no restando.'
        }
      ]
    );

    return {
      id,
      templateId: tpl.id,
      area: tpl.area,
      subjectId,
      topicId: tpl.topicId,
      topicName: tpl.topicName,
      subtopicId: tpl.subtopicId,
      subtopicName: tpl.subtopicName,
      conceptFamilyId: tpl.conceptFamilyId,
      difficultyLevel: difficulty,
      estimatedSeconds: 55,
      questionLatex: `¿Cuántos moles hay en $${grams}\\text{ g}$ de ${comp.name} ($\\ce{${comp.formulaCe}}$)? Datos: $${dataHint}$.`,
      options,
      trapAnalysis:
        'Muchos postulantes invierten la fórmula ($M/m$ en vez de $m/M$) o confunden masa molar con número de moles.',
      stepByStepSolution: `1. Hallamos la masa molar de $\\ce{${comp.formulaCe}}$: $M = ${exactMass}\\text{ g/mol}$.\n2. Aplicamos $n = \\frac{m}{M} = \\frac{${grams}\\text{ g}}{${exactMass}\\text{ g/mol}} = ${moles}\\text{ mol}$.`,
      examTip:
        'Comprueba las unidades: $\\frac{\\text{g}}{\\text{g/mol}} = \\text{mol}$. Si los gramos no se cancelan, invertiste la fórmula.',
      mashalAnalogy:
        'Si cada docena de empanadas pesa 40 g y tienes 120 g, divides 120 entre 40 para saber cuántas docenas (moles) tienes.',
      goldenRule: '$n = \\frac{m}{M}$ (moles = masa en gramos dividido entre masa molar).',
      lifelineHint: `Primero suma la masa molar de $\\ce{${comp.formulaCe}}$ (${exactMass} g/mol) y divide ${grams} entre ese valor.`,
      bibliographicSource: 'Fábrica Nivelación Química Selah — Moles'
    };
  }

  const options = buildBalancedOptions(
    id,
    {
      textLatex: `$${grams}\\text{ g}$`,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: $m = n \\cdot M = ${moles} \\times ${exactMass} = ${grams}\\text{ g}$.`
    },
    [
      {
        textLatex: `$${Number((exactMass / moles).toFixed(1))}\\text{ g}$`,
        isCorrect: false,
        cognitiveTrapType: 'FORMULA_INVERTIDA',
        explanationLatex: 'Dividiste la masa molar entre los moles en lugar de multiplicar $m = n \\cdot M$.'
      },
      {
        textLatex: `$${Number((grams + exactMass).toFixed(1))}\\text{ g}$`,
        isCorrect: false,
        cognitiveTrapType: 'ERROR_ARITMETICO',
        explanationLatex: 'Sumaste un mol adicional al multiplicar.'
      },
      {
        textLatex: `$${exactMass}\\text{ g}$`,
        isCorrect: false,
        cognitiveTrapType: 'LECTURA_APRESURADA',
        explanationLatex: `$${exactMass}\\text{ g}$ corresponde solo a $1\\text{ mol}$, pero el problema pide $${moles}\\text{ mol}$.`
      }
    ]
  );

  return {
    id,
    templateId: tpl.id,
    area: tpl.area,
    subjectId,
    topicId: tpl.topicId,
    topicName: tpl.topicName,
    subtopicId: tpl.subtopicId,
    subtopicName: tpl.subtopicName,
    conceptFamilyId: tpl.conceptFamilyId,
    difficultyLevel: difficulty,
    estimatedSeconds: 50,
    questionLatex: `¿Qué masa en gramos corresponde a $${moles}\\text{ mol}$ de ${comp.name} ($\\ce{${comp.formulaCe}}$)? Datos: $${dataHint}$.`,
    options,
    trapAnalysis:
      'Un error habitual es dejar la masa molar de 1 mol como respuesta final sin multiplicarla por la cantidad de moles.',
    stepByStepSolution: `1. Calculamos $M(\\ce{${comp.formulaCe}}) = ${exactMass}\\text{ g/mol}$.\n2. Multiplicamos: $m = n \\cdot M = ${moles}\\text{ mol} \\times ${exactMass}\\text{ g/mol} = ${grams}\\text{ g}$.`,
    examTip: 'Si te dan moles y piden gramos, siempre MULTIPLICA por la masa molar.',
    mashalAnalogy:
      'Si 1 caja pesa 40 g y compras 3 cajas, multiplicas 3 × 40 para hallar el peso total.',
    goldenRule: '$m = n \\cdot M$ (masa = moles × masa molar).',
    lifelineHint: `Calcula cuánto pesa 1 mol de $\\ce{${comp.formulaCe}}$ y multiplícalo por ${moles}.`,
    bibliographicSource: 'Fábrica Nivelación Química Selah — Moles'
  };
}

function generateAtomicStructureQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedChemistryLevelingQuestion {
  const tpl = CHEMISTRY_LEVELING_TEMPLATES[2];
  const bohrElements = PERIODIC_ELEMENTS_EXAM.filter(
    el => el.atomicNumber >= 3 && el.atomicNumber <= 20 && Number.isInteger(el.examAtomicMass)
  );
  const el = pickRandom(bohrElements);
  const id = makeUid('q-niv-quim-atom');

  const massA = Math.round(el.examAtomicMass);
  const neutrons = massA - el.atomicNumber;
  const valenceElectrons = el.shells[el.shells.length - 1];

  if (difficulty === 1) {
    const diagram = buildElementCardRecipe(
      el.symbol,
      el.atomicNumber,
      massA,
      el.name,
      el.valences
    );
    const options = buildBalancedOptions(
      id,
      {
        textLatex: `$${neutrons}\\text{ neutrones}$`,
        isCorrect: true,
        cognitiveTrapType: 'NINGUNA',
        explanationLatex: `Correcto: $n^0 = A - Z = ${massA} - ${el.atomicNumber} = ${neutrons}$ neutrones.`
      },
      [
        {
          textLatex: `$${el.atomicNumber}\\text{ neutrones}$`,
          isCorrect: false,
          cognitiveTrapType: 'CONCEPTO_CRUZADO',
          explanationLatex: `$${el.atomicNumber}$ es el número atómico ($Z$, protones), no los neutrones.`
        },
        {
          textLatex: `$${massA}\\text{ neutrones}$`,
          isCorrect: false,
          cognitiveTrapType: 'LECTURA_APRESURADA',
          explanationLatex: `$${massA}$ es el número másico ($A = p^+ + n^0$), no solo los neutrones.`
        },
        {
          textLatex: `$${massA + el.atomicNumber}\\text{ neutrones}$`,
          isCorrect: false,
          cognitiveTrapType: 'FORMULA_INVERTIDA',
          explanationLatex: 'Sumaste $A + Z$ en lugar de restar $A - Z$.'
        }
      ]
    );

    return {
      id,
      templateId: tpl.id,
      area: tpl.area,
      subjectId,
      topicId: tpl.topicId,
      topicName: tpl.topicName,
      subtopicId: tpl.subtopicId,
      subtopicName: tpl.subtopicName,
      conceptFamilyId: tpl.conceptFamilyId,
      difficultyLevel: 1,
      estimatedSeconds: 45,
      questionLatex: `Observa la ficha del elemento **${el.name}** ($\\ce{^{${massA}}_{${el.atomicNumber}}${el.symbol}}$). ¿Cuántos neutrones tiene en su núcleo?`,
      diagramImageUrl: diagram,
      options,
      trapAnalysis:
        'Muchos estudiantes confunden el número atómico Z con los neutrones o suman A + Z en vez de restar A - Z.',
      stepByStepSolution: `1. Identificamos $Z = ${el.atomicNumber}$ (protones) y $A = ${massA}$ (masa atómica entera).\n2. Como $A = Z + n^0$, despejamos: $n^0 = ${massA} - ${el.atomicNumber} = ${neutrons}$.`,
      examTip: 'Recuerda el mnemotécnico **Asno**: $A = Z + n^0$ (Arriba = Z + neutrones).',
      mashalAnalogy:
        'El núcleo es una mochila que pesa A kilos y lleva Z piedras rojas (protones); el resto del peso ($A - Z$) son las piedras grises (neutrones).',
      goldenRule: '$n^0 = A - Z$ (neutrones = número másico menos número atómico).',
      lifelineHint: `Resta el número atómico ($Z=${el.atomicNumber}$) al número másico ($A=${massA}$).`,
      bibliographicSource: 'Fábrica Nivelación Química Selah — Estructura Atómica'
    };
  }

  const diagram = buildBohrAtomRecipe(el.symbol, el.atomicNumber, el.shells);
  const options = buildBalancedOptions(
    id,
    {
      textLatex: `$${valenceElectrons}\\text{ electrones de valencia}$`,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: la última capa del modelo de Bohr de ${el.name} ($${el.shells.join('-')}$) contiene $${valenceElectrons}$ electrones.`
    },
    [
      {
        textLatex: `$${el.atomicNumber}\\text{ electrones de valencia}$`,
        isCorrect: false,
        cognitiveTrapType: 'CONCEPTO_CRUZADO',
        explanationLatex: `$${el.atomicNumber}$ es el total de electrones del átomo neutro, no solo los de la última capa.`
      },
      {
        textLatex: `$${el.shells[0]}\\text{ electrones de valencia}$`,
        isCorrect: false,
        cognitiveTrapType: 'LECTURA_APRESURADA',
        explanationLatex: 'Contaste la primera capa interna en lugar de la capa más externa.'
      },
      {
        textLatex: `$${el.shells.length}\\text{ electrones de valencia}$`,
        isCorrect: false,
        cognitiveTrapType: 'CONCEPTO_CRUZADO',
        explanationLatex: `$${el.shells.length}$ es el número de niveles de energía (periodo), no la cantidad de electrones de valencia.`
      }
    ]
  );

  return {
    id,
    templateId: tpl.id,
    area: tpl.area,
    subjectId,
    topicId: tpl.topicId,
    topicName: tpl.topicName,
    subtopicId: tpl.subtopicId,
    subtopicName: tpl.subtopicName,
    conceptFamilyId: tpl.conceptFamilyId,
    difficultyLevel: 2,
    estimatedSeconds: 55,
    questionLatex: `Según el diagrama de Bohr del átomo neutro de **${el.name}** ($Z = ${el.atomicNumber}$), ¿cuántos **electrones de valencia** posee?`,
    diagramImageUrl: diagram,
    options,
    trapAnalysis:
      'Se suele confundir el total de electrones ($Z$) o el número de órbitas (periodo) con los electrones de la última capa.',
    stepByStepSolution: `1. La distribución por capas de ${el.name} es $${el.shells.join(' - ')}$.\n2. Los electrones de valencia son los de la órbita más externa: **${valenceElectrons}**.`,
    examTip: 'El número de capas indica el **periodo**; los electrones de la última capa indican la **valencia**.',
    mashalAnalogy:
      'Los electrones de valencia son como los jugadores en la primera línea de un equipo: son los únicos que interactúan con otros átomos para formar enlaces.',
    goldenRule: 'Electrones de valencia = electrones ubicados en el último nivel de energía.',
    lifelineHint: 'Cuenta únicamente los puntos azules dibujados en el anillo más grande (externo).',
    bibliographicSource: 'Fábrica Nivelación Química Selah — Modelo de Bohr'
  };
}

interface NomenclatureSeed {
  readonly formulaCe: string;
  readonly correctName: string;
  readonly functionType: string;
  readonly wrongNames: ReadonlyArray<{ readonly name: string; readonly reason: string }>;
  readonly explanation: string;
  readonly difficulty: 1 | 2;
}

const NOMENCLATURE_BANK: ReadonlyArray<NomenclatureSeed> = [
  {
    formulaCe: 'Fe2O3',
    correctName: 'Óxido férrico (u óxido de hierro (III))',
    functionType: 'Óxido básico',
    wrongNames: [
      { name: 'Óxido ferroso', reason: 'Ferroso corresponde a la valencia menor (+2, $\\ce{FeO}$), no a +3.' },
      { name: 'Hidróxido férrico', reason: 'Un hidróxido siempre lleva el grupo $\\ce{OH-}$.' },
      { name: 'Peróxido de hierro', reason: 'Aquí el oxígeno actúa con estado de oxidación habitual $-2$, no $-1$.' }
    ],
    explanation: 'Al intercambiar valencias, el Fe actúa con $+3$ (mayor entre $+2$ y $+3$), por lo que termina en **-ico**.',
    difficulty: 1
  },
  {
    formulaCe: 'H2SO4',
    correctName: 'Ácido sulfúrico',
    functionType: 'Ácido oxácido',
    wrongNames: [
      { name: 'Ácido sulfuroso', reason: 'El ácido sulfuroso es $\\ce{H2SO3}$ (azufre con $+4$).' },
      { name: 'Ácido sulfhídrico', reason: 'El ácido sulfhídrico es un hidrácido sin oxígeno: $\\ce{H2S}$.' },
      { name: 'Sulfato de hidrógeno (II)', reason: 'En nomenclatura clásica de ácidos oxácidos el nombre oficial es ácido sulfúrico.' }
    ],
    explanation: 'Con $H=+1$ y $O=-2$, el azufre trabaja con $+6$ (su valencia mayor), formando el ácido **sulfúrico**.',
    difficulty: 1
  },
  {
    formulaCe: 'Ca(OH)2',
    correctName: 'Hidróxido de calcio',
    functionType: 'Hidróxido',
    wrongNames: [
      { name: 'Óxido de calcio', reason: 'El óxido de calcio es $\\ce{CaO}$ (sin grupo $\\ce{OH}$).' },
      { name: 'Hidruro de calcio', reason: 'El hidruro de calcio es $\\ce{CaH2}$, no contiene oxígeno.' },
      { name: 'Carbonato de calcio', reason: 'El carbonato lleva el ion $\\ce{CO3^{2-}}$: $\\ce{CaCO3}$.' }
    ],
    explanation: 'La presencia del grupo hidroxilo $\\ce{(OH)-}$ unido a un metal identifica un **hidróxido**.',
    difficulty: 1
  },
  {
    formulaCe: 'SO3',
    correctName: 'Anhídrido sulfúrico (o trióxido de azufre)',
    functionType: 'Óxido ácido / Anhídrido',
    wrongNames: [
      { name: 'Anhídrido sulfuroso', reason: 'El anhídrido sulfuroso es $\\ce{SO2}$ (azufre con $+4$).' },
      { name: 'Ion sulfito', reason: 'El ion sulfito tiene carga $2-$ ($\\ce{SO3^{2-}}$); aquí es una molécula neutra.' },
      { name: 'Sulfuro de oxígeno', reason: 'El oxígeno es más electronegativo y se nombra como óxido/anhídrido.' }
    ],
    explanation: 'En $\\ce{SO3}$, el oxígeno aporta $3 \\times (-2) = -6$, por lo que el azufre usa su valencia máxima $+6$ (**-ico**).',
    difficulty: 2
  },
  {
    formulaCe: 'NaClO',
    correctName: 'Hipoclorito de sodio',
    functionType: 'Oxisal neutra',
    wrongNames: [
      { name: 'Cloruro de sodio', reason: 'El cloruro de sodio es $\\ce{NaCl}$, sin oxígeno.' },
      { name: 'Clorato de sodio', reason: 'El clorato es $\\ce{NaClO3}$ (cloro con $+5$).' },
      { name: 'Perclorato de sodio', reason: 'El perclorato es $\\ce{NaClO4}$ (cloro con $+7$).' }
    ],
    explanation: 'El cloro trabaja con $+1$ (valencia mínima de $+1,+3,+5,+7$), por lo que el radical $\\ce{ClO-}$ es **hipoclorito**.',
    difficulty: 2
  },
  {
    formulaCe: 'HNO3',
    correctName: 'Ácido nítrico',
    functionType: 'Ácido oxácido',
    wrongNames: [
      { name: 'Ácido nitroso', reason: 'El ácido nitroso es $\\ce{HNO2}$ (nitrógeno con $+3$).' },
      { name: 'Amoníaco', reason: 'El amoníaco es $\\ce{NH3}$.' },
      { name: 'Nitrato de hidrógeno (III)', reason: 'El nitrógeno trabaja aquí con $+5$, no con $+3$.' }
    ],
    explanation: 'En $\\ce{HNO3}$, $1 + x - 6 = 0 \\Rightarrow x = +5$ (valencia mayor del N), por tanto es **ácido nítrico**.',
    difficulty: 2
  }
];

function generateNomenclatureQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedChemistryLevelingQuestion {
  const tpl = CHEMISTRY_LEVELING_TEMPLATES[3];
  const filtered = NOMENCLATURE_BANK.filter(item => item.difficulty === difficulty);
  const item = pickRandom(filtered.length > 0 ? filtered : NOMENCLATURE_BANK);
  const id = makeUid('q-niv-quim-nom');

  const options = buildBalancedOptions(
    id,
    {
      textLatex: item.correctName,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: ${item.explanation}`
    },
    item.wrongNames.map(w => ({
      textLatex: w.name,
      isCorrect: false,
      cognitiveTrapType: 'CONCEPTO_CRUZADO',
      explanationLatex: w.reason
    }))
  );

  return {
    id,
    templateId: tpl.id,
    area: tpl.area,
    subjectId,
    topicId: tpl.topicId,
    topicName: tpl.topicName,
    subtopicId: tpl.subtopicId,
    subtopicName: tpl.subtopicName,
    conceptFamilyId: tpl.conceptFamilyId,
    difficultyLevel: difficulty,
    estimatedSeconds: 45,
    questionLatex: `¿Cuál es el nombre correcto del compuesto $\\ce{${item.formulaCe}}$ (${item.functionType})?`,
    options,
    trapAnalysis:
      'Las trampas de nomenclatura siempre juegan con los sufijos -oso / -ico y -ito / -ato cambiando el estado de oxidación central.',
    stepByStepSolution: `1. Identificamos la función química: **${item.functionType}**.\n2. Calculamos el estado de oxidación del elemento central sabiendo que $O = -2$ y $H = +1$.\n3. ${item.explanation}`,
    examTip: 'Regla rápida de sales: **Oso chiquito, Pico de pato** (ácido -oso → sal -ito; ácido -ico → sal -ato).',
    mashalAnalogy:
      'Los sufijos -oso e -ico son como tallas de ropa (M y L): primero debes medir el estado de oxidación para ponerle la etiqueta correcta.',
    goldenRule: 'La suma de estados de oxidación en un compuesto neutro SIEMPRE es igual a cero.',
    lifelineHint: 'Calcula primero el estado de oxidación del elemento central usando $O = -2$ y $H = +1$.',
    bibliographicSource: 'Fábrica Nivelación Química Selah — Nomenclatura'
  };
}

interface BalancingSeed {
  readonly unbalancedCe: string;
  readonly balancedCe: string;
  readonly coeffs: ReadonlyArray<number>;
  readonly difficulty: 1 | 2;
}

const BALANCING_BANK: ReadonlyArray<BalancingSeed> = [
  { unbalancedCe: 'H2 + O2 -> H2O', balancedCe: '2H2 + O2 -> 2H2O', coeffs: [2, 1, 2], difficulty: 1 },
  { unbalancedCe: 'N2 + H2 -> NH3', balancedCe: 'N2 + 3H2 -> 2NH3', coeffs: [1, 3, 2], difficulty: 1 },
  { unbalancedCe: 'Na + Cl2 -> NaCl', balancedCe: '2Na + Cl2 -> 2NaCl', coeffs: [2, 1, 2], difficulty: 1 },
  { unbalancedCe: 'Mg + O2 -> MgO', balancedCe: '2Mg + O2 -> 2MgO', coeffs: [2, 1, 2], difficulty: 1 },
  { unbalancedCe: 'Fe + O2 -> Fe2O3', balancedCe: '4Fe + 3O2 -> 2Fe2O3', coeffs: [4, 3, 2], difficulty: 2 },
  { unbalancedCe: 'Al + O2 -> Al2O3', balancedCe: '4Al + 3O2 -> 2Al2O3', coeffs: [4, 3, 2], difficulty: 2 },
  { unbalancedCe: 'CH4 + O2 -> CO2 + H2O', balancedCe: 'CH4 + 2O2 -> CO2 + 2H2O', coeffs: [1, 2, 1, 2], difficulty: 2 },
  { unbalancedCe: 'KClO3 -> KCl + O2', balancedCe: '2KClO3 -> 2KCl + 3O2', coeffs: [2, 2, 3], difficulty: 2 }
];

function generateBalancingQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedChemistryLevelingQuestion {
  const tpl = CHEMISTRY_LEVELING_TEMPLATES[4];
  const filtered = BALANCING_BANK.filter(b => b.difficulty === difficulty);
  const eq = pickRandom(filtered.length > 0 ? filtered : BALANCING_BANK);
  const id = makeUid('q-niv-quim-bal');

  const sumCoeffs = eq.coeffs.reduce((acc, n) => acc + n, 0);
  const sumWithoutOnes = eq.coeffs.filter(n => n > 1).reduce((acc, n) => acc + n, 0);

  const options = buildBalancedOptions(
    id,
    {
      textLatex: `$${sumCoeffs}$`,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: la ecuación balanceada es $\\ce{${eq.balancedCe}}$, cuyos coeficientes suman $${eq.coeffs.join(' + ')} = ${sumCoeffs}$.`
    },
    [
      {
        textLatex: `$${sumWithoutOnes !== sumCoeffs ? sumWithoutOnes : sumCoeffs - 1}$`,
        isCorrect: false,
        cognitiveTrapType: 'LECTURA_APRESURADA',
        explanationLatex: '¡Cuidado! Olvidaste sumar los coeficientes implícitos iguales a $1$ en la ecuación.'
      },
      {
        textLatex: `$${sumCoeffs + 2}$`,
        isCorrect: false,
        cognitiveTrapType: 'ERROR_ARITMETICO',
        explanationLatex: 'Revisa que la ecuación esté balanceada con los enteros mínimos posibles.'
      },
      {
        textLatex: `$${sumCoeffs * 2}$`,
        isCorrect: false,
        cognitiveTrapType: 'CONCEPTO_CRUZADO',
        explanationLatex: 'Usaste coeficientes duplicados en lugar de los coeficientes enteros mínimos.'
      }
    ]
  );

  return {
    id,
    templateId: tpl.id,
    area: tpl.area,
    subjectId,
    topicId: tpl.topicId,
    topicName: tpl.topicName,
    subtopicId: tpl.subtopicId,
    subtopicName: tpl.subtopicName,
    conceptFamilyId: tpl.conceptFamilyId,
    difficultyLevel: difficulty,
    estimatedSeconds: 60,
    questionLatex: `Balancea la siguiente ecuación química con los coeficientes enteros mínimos e indica la **suma total de sus coeficientes**: $$\\ce{${eq.unbalancedCe}}$$`,
    options,
    trapAnalysis:
      'La trampa #1 en exámenes de ingeniería en Bolivia es olvidar sumar los coeficientes implícitos "1" que no se escriben delante de una fórmula.',
    stepByStepSolution: `1. Igualamos primero metales/no metales, luego hidrógeno y al final oxígeno.\n2. Ecuación balanceada: $\\ce{${eq.balancedCe}}$.\n3. Sumamos todos los coeficientes (incluyendo los $1$): $${eq.coeffs.join(' + ')} = ${sumCoeffs}$.`,
    examTip: 'Nunca olvides contar los coeficientes "1" invisibles cuando el examen pida la suma de coeficientes.',
    mashalAnalogy:
      'Balancear una ecuación es como equilibrar una balanza de platillos: cada átomo que entra a la izquierda debe salir en igual cantidad a la derecha.',
    goldenRule: 'Ley de Lavoisier: el número de átomos de cada elemento debe ser idéntico en reactivos y productos.',
    lifelineHint: 'Iguala primero los elementos distintos de oxígeno y recuerda incluir los coeficientes "1" en la suma final.',
    bibliographicSource: 'Fábrica Nivelación Química Selah — Balanceo'
  };
}

function generateSolutionsQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedChemistryLevelingQuestion {
  const tpl = CHEMISTRY_LEVELING_TEMPLATES[5];
  const id = makeUid('q-niv-quim-sol');

  if (difficulty === 1) {
    const volumeMl = pickRandom([250, 500, 2000]);
    const volumeL = volumeMl / 1000;
    const molarity = pickRandom([0.5, 1, 2, 3, 4]);
    const moles = Number((molarity * volumeL).toFixed(2));

    const trapNoConversion = Number((moles / volumeMl).toFixed(4));
    const options = buildBalancedOptions(
      id,
      {
        textLatex: `$${molarity}\\text{ M}$`,
        isCorrect: true,
        cognitiveTrapType: 'NINGUNA',
        explanationLatex: `Correcto: convertimos $${volumeMl}\\text{ mL} = ${volumeL}\\text{ L}$, luego $M = \\frac{${moles}}{${volumeL}} = ${molarity}\\text{ M}$.`
      },
      [
        {
          textLatex: `$${trapNoConversion}\\text{ M}$`,
          isCorrect: false,
          cognitiveTrapType: 'CONVERSION_UNIDADES',
          explanationLatex: 'Trampa de unidades: dividiste entre mililitros en lugar de convertir primero a litros.'
        },
        {
          textLatex: `$${Number((moles * volumeL).toFixed(2))}\\text{ M}$`,
          isCorrect: false,
          cognitiveTrapType: 'FORMULA_INVERTIDA',
          explanationLatex: 'Multiplicaste moles por litros en vez de dividir $n / V$.'
        },
        {
          textLatex: `$${Number((molarity * 2).toFixed(2))}\\text{ M}$`,
          isCorrect: false,
          cognitiveTrapType: 'ERROR_ARITMETICO',
          explanationLatex: 'Error al operar la división decimal.'
        }
      ]
    );

    return {
      id,
      templateId: tpl.id,
      area: tpl.area,
      subjectId,
      topicId: tpl.topicId,
      topicName: tpl.topicName,
      subtopicId: tpl.subtopicId,
      subtopicName: tpl.subtopicName,
      conceptFamilyId: tpl.conceptFamilyId,
      difficultyLevel: 1,
      estimatedSeconds: 55,
      questionLatex: `Se disuelven $${moles}\\text{ mol}$ de soluto hasta completar $${volumeMl}\\text{ mL}$ de solución. ¿Cuál es la molaridad ($M$) de la solución?`,
      options,
      trapAnalysis:
        'El error más frecuente en molaridad es usar el volumen directamente en mililitros (mL) sin convertirlo antes a litros (L).',
      stepByStepSolution: `1. Convertimos el volumen a litros: $V = \\frac{${volumeMl}\\text{ mL}}{1000} = ${volumeL}\\text{ L}$.\n2. Aplicamos $M = \\frac{n}{V} = \\frac{${moles}\\text{ mol}}{${volumeL}\\text{ L}} = ${molarity}\\text{ M}$.`,
      examTip: 'Antes de tocar la fórmula de Molaridad, pasa TODOS los mililitros a litros dividiendo entre 1000.',
      mashalAnalogy:
        'La molaridad mide qué tan "cargado" está un refresco: cuántas cucharadas (moles) hay por cada jarra de 1 litro.',
      goldenRule: '$M = \\frac{n}{V(\\text{en litros})}$.',
      lifelineHint: `Convierte $${volumeMl}\\text{ mL}$ a litros ($${volumeL}\\text{ L}$) y divide los moles entre ese volumen.`,
      bibliographicSource: 'Fábrica Nivelación Química Selah — Soluciones'
    };
  }

  const c1 = pickRandom([4, 6, 8, 10]);
  const v1 = pickRandom([50, 100, 200]);
  const factor = pickRandom([2, 4, 5]);
  const v2 = v1 * factor;
  const c2 = Number((c1 / factor).toFixed(2));

  const options = buildBalancedOptions(
    id,
    {
      textLatex: `$${c2}\\text{ M}$`,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: $C_2 = \\frac{C_1 V_1}{V_2} = \\frac{${c1} \\times ${v1}}{${v2}} = ${c2}\\text{ M}$.`
    },
    [
      {
        textLatex: `$${c1 * factor}\\text{ M}$`,
        isCorrect: false,
        cognitiveTrapType: 'FORMULA_INVERTIDA',
        explanationLatex: 'Al diluir (agregar agua), la concentración siempre DISMINUYE, nunca aumenta.'
      },
      {
        textLatex: `$${Number((c1 / 2).toFixed(2)) === c2 ? Number((c1 / 3).toFixed(2)) : Number((c1 / 2).toFixed(2))}\\text{ M}$`,
        isCorrect: false,
        cognitiveTrapType: 'ERROR_ARITMETICO',
        explanationLatex: 'Revisa la razón de dilución $V_2 / V_1$.'
      },
      {
        textLatex: `$${c1}\\text{ M}$`,
        isCorrect: false,
        cognitiveTrapType: 'CONCEPTO_CRUZADO',
        explanationLatex: 'Si cambia el volumen total de la solución, la molaridad no puede quedar igual.'
      }
    ]
  );

  return {
    id,
    templateId: tpl.id,
    area: tpl.area,
    subjectId,
    topicId: tpl.topicId,
    topicName: tpl.topicName,
    subtopicId: tpl.subtopicId,
    subtopicName: tpl.subtopicName,
    conceptFamilyId: tpl.conceptFamilyId,
    difficultyLevel: 2,
    estimatedSeconds: 55,
    questionLatex: `Se diluyen $${v1}\\text{ mL}$ de una solución $${c1}\\text{ M}$ agregando agua hasta un volumen final de $${v2}\\text{ mL}$. ¿Cuál es la nueva concentración molar?`,
    options,
    trapAnalysis:
      'Un error clásico en diluciones es despejar mal $C_1 V_1 = C_2 V_2$ y obtener una concentración mayor que la inicial.',
    stepByStepSolution: `1. Usamos la ecuación de dilución: $C_1 V_1 = C_2 V_2$.\n2. Despejamos $C_2 = \\frac{${c1}\\text{ M} \\times ${v1}\\text{ mL}}{${v2}\\text{ mL}} = ${c2}\\text{ M}$.`,
    examTip: 'Prueba de sentido común: al diluir con agua, $C_2$ SIEMPRE debe ser menor que $C_1$.',
    mashalAnalogy:
      'Si tienes un vaso de jugo concentrado y le echas agua hasta cuadruplicar el volumen, su intensidad baja a la cuarta parte.',
    goldenRule: 'En diluciones: $C_1 \\cdot V_1 = C_2 \\cdot V_2$ (los moles de soluto se conservan).',
    lifelineHint: 'Aplica $C_1 V_1 = C_2 V_2$ y verifica que el resultado sea menor que la concentración inicial.',
    bibliographicSource: 'Fábrica Nivelación Química Selah — Diluciones'
  };
}

function generateGasesQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedChemistryLevelingQuestion {
  const tpl = CHEMISTRY_LEVELING_TEMPLATES[6];
  const id = makeUid('q-niv-quim-gas');

  if (difficulty === 1) {
    // Ley de Boyle: P1 V1 = P2 V2
    const p1 = pickRandom([1, 2, 3, 4]);
    const v1 = pickRandom([4, 6, 8, 12]);
    const p2 = pickRandom([2, 4, 6]);
    const v2 = Number(((p1 * v1) / p2).toFixed(2));

    const options = buildBalancedOptions(
      id,
      {
        textLatex: `$${v2}\\text{ L}$`,
        isCorrect: true,
        cognitiveTrapType: 'NINGUNA',
        explanationLatex: `Correcto: a temperatura constante $P_1 V_1 = P_2 V_2 \\Rightarrow V_2 = \\frac{${p1} \\times ${v1}}{${p2}} = ${v2}\\text{ L}$.`
      },
      [
        {
          textLatex: `$${Number(((p2 * v1) / p1).toFixed(2))}\\text{ L}$`,
          isCorrect: false,
          cognitiveTrapType: 'FORMULA_INVERTIDA',
          explanationLatex: 'Aplicaste proporcionalidad directa, pero en la Ley de Boyle presión y volumen son inversamente proporcionales.'
        },
        {
          textLatex: `$${v1 + p2}\\text{ L}$`,
          isCorrect: false,
          cognitiveTrapType: 'CONCEPTO_CRUZADO',
          explanationLatex: 'No se suman presiones con volúmenes; se aplica $P_1 V_1 = P_2 V_2$.'
        },
        {
          textLatex: `$${Number((v2 * 2).toFixed(2))}\\text{ L}$`,
          isCorrect: false,
          cognitiveTrapType: 'ERROR_ARITMETICO',
          explanationLatex: 'Error aritmético al despejar $V_2$.'
        }
      ]
    );

    return {
      id,
      templateId: tpl.id,
      area: tpl.area,
      subjectId,
      topicId: tpl.topicId,
      topicName: tpl.topicName,
      subtopicId: tpl.subtopicId,
      subtopicName: tpl.subtopicName,
      conceptFamilyId: tpl.conceptFamilyId,
      difficultyLevel: 1,
      estimatedSeconds: 50,
      questionLatex: `Un gas ocupa $${v1}\\text{ L}$ a $${p1}\\text{ atm}$ de presión. Si la presión cambia a $${p2}\\text{ atm}$ manteniendo la temperatura constante, ¿qué volumen ocupará?`,
      options,
      trapAnalysis:
        'Muchos estudiantes usan regla de tres directa cuando la presión y el volumen son INVERSAMENTE proporcionales.',
      stepByStepSolution: `1. A temperatura constante rige la Ley de Boyle: $P_1 V_1 = P_2 V_2$.\n2. Despejamos $V_2 = \\frac{P_1 V_1}{P_2} = \\frac{${p1} \\times ${v1}}{${p2}} = ${v2}\\text{ L}$.`,
      examTip: 'Si la presión sube, el gas se comprime (el volumen baja).',
      mashalAnalogy:
        'Apretar una jeringa tapada: mientras más presión haces con el dedo, menos espacio (volumen) ocupa el aire adentro.',
      goldenRule: 'Ley de Boyle ($T$ constante): $P_1 V_1 = P_2 V_2$.',
      lifelineHint: 'Multiplica $P_1 \\times V_1$ y divide entre $P_2$.',
      bibliographicSource: 'Fábrica Nivelación Química Selah — Ley de Boyle'
    };
  }

  // Ley de Charles con trampa °C -> Kelvin
  const t1C = 27; // 300 K
  const t2C = 327; // 600 K
  const v1 = pickRandom([3, 4, 5, 6, 8]);
  const v2 = v1 * 2;
  const wrongCelsius = Number(((v1 * t2C) / t1C).toFixed(1));

  const options = buildBalancedOptions(
    id,
    {
      textLatex: `$${v2}\\text{ L}$`,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: $T_1 = 27 + 273 = 300\\text{ K}$ y $T_2 = 327 + 273 = 600\\text{ K}$. Como la temperatura en Kelvin se duplica, $V_2 = ${v1} \\times 2 = ${v2}\\text{ L}$.`
    },
    [
      {
        textLatex: `$${wrongCelsius}\\text{ L}$`,
        isCorrect: false,
        cognitiveTrapType: 'CONVERSION_UNIDADES',
        explanationLatex: '¡Trampa mortal de gases! Operaste en grados Celsius sin sumar $273$ para convertir a Kelvin.'
      },
      {
        textLatex: `$${Number((v1 / 2).toFixed(1))}\\text{ L}$`,
        isCorrect: false,
        cognitiveTrapType: 'FORMULA_INVERTIDA',
        explanationLatex: 'Al calentar un gas a presión constante, el gas se expande (el volumen aumenta, no disminuye).'
      },
      {
        textLatex: `$${v1 + 3}\\text{ L}$`,
        isCorrect: false,
        cognitiveTrapType: 'ERROR_ARITMETICO',
        explanationLatex: 'El volumen varía de forma proporcional a la temperatura absoluta en Kelvin.'
      }
    ]
  );

  return {
    id,
    templateId: tpl.id,
    area: tpl.area,
    subjectId,
    topicId: tpl.topicId,
    topicName: tpl.topicName,
    subtopicId: tpl.subtopicId,
    subtopicName: tpl.subtopicName,
    conceptFamilyId: tpl.conceptFamilyId,
    difficultyLevel: 2,
    estimatedSeconds: 60,
    questionLatex: `Un gas ocupa $${v1}\\text{ L}$ a $${t1C}^\\circ\\text{C}$. Si se calienta a presión constante hasta $${t2C}^\\circ\\text{C}$, ¿cuál será su nuevo volumen?`,
    options,
    trapAnalysis:
      'La trampa #1 de Gases Ideales en todo examen de ingreso es usar °C directamente en vez de convertir a Kelvin ($K = ^\\circ C + 273$).',
    stepByStepSolution: `1. Convertimos a Kelvin: $T_1 = 27 + 273 = 300\\text{ K}$; $T_2 = 327 + 273 = 600\\text{ K}$.\n2. Aplicamos Ley de Charles ($\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$): $V_2 = ${v1} \\times \\frac{600}{300} = ${v2}\\text{ L}$.`,
    examTip: 'En CUALQUIER problema de gases, antes de escribir la fórmula suma 273 a todas las temperaturas en °C.',
    mashalAnalogy:
      'Un globo al sol se infla más porque las moléculas corren más rápido; pero el termómetro oficial de la química siempre es Kelvin.',
    goldenRule: 'Ley de Charles ($P$ constante): $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$ con $T$ SIEMPRE en Kelvin.',
    lifelineHint: 'Suma 273 a $27^\\circ\\text{C}$ y a $327^\\circ\\text{C}$ antes de usar $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$.',
    bibliographicSource: 'Fábrica Nivelación Química Selah — Ley de Charles'
  };
}

export const ChemistryLevelingGeneratorService = {
  generateBatch(params: {
    readonly subjectId: string;
    readonly templates: ReadonlyArray<ChemistryLevelingTemplateId>;
    readonly count: number;
    readonly difficultyMode: '1' | '2' | '3' | '4' | '5' | 'MIXTO' | 'OFICIAL_3_5' | 'ESCALERA_1_5';
  }): ReadonlyArray<GeneratedChemistryLevelingQuestion> {
    const activeTemplates =
      params.templates.length > 0
        ? params.templates
        : CHEMISTRY_LEVELING_TEMPLATES.map(t => t.id);

    const safeCount = Math.max(1, Math.min(80, params.count));
    const results: GeneratedChemistryLevelingQuestion[] = [];

    for (let i = 0; i < safeCount; i++) {
      const tplId = activeTemplates[i % activeTemplates.length];
      const targetDiff: 1 | 2 | 3 | 4 | 5 =
        params.difficultyMode === '1'
          ? 1
          : params.difficultyMode === '2'
          ? 2
          : params.difficultyMode === '3'
          ? 3
          : params.difficultyMode === '4'
          ? 4
          : params.difficultyMode === '5'
          ? 5
          : params.difficultyMode === 'OFICIAL_3_5'
          ? (([3, 4, 5] as const)[i % 3])
          : params.difficultyMode === 'ESCALERA_1_5'
          ? (([1, 2, 3, 3, 4, 5] as const)[i % 6])
          : i % 2 === 0
          ? 1
          : 2;
      const diff: 1 | 2 = targetDiff <= 1 ? 1 : 2;

      let candidate: GeneratedChemistryLevelingQuestion;
      switch (tplId) {
        case 'QUIMICA_MASA_MOLAR':
          candidate = generateMolarMassQuestion(params.subjectId, diff);
          break;
        case 'QUIMICA_MOLES_GRAMOS':
          candidate = generateMolesGramsQuestion(params.subjectId, diff);
          break;
        case 'QUIMICA_ESTRUCTURA_ATOMICA':
          candidate = generateAtomicStructureQuestion(params.subjectId, diff);
          break;
        case 'QUIMICA_NOMENCLATURA_INORGANICA':
          candidate = generateNomenclatureQuestion(params.subjectId, diff);
          break;
        case 'QUIMICA_BALANCEO_ECUACIONES':
          candidate = generateBalancingQuestion(params.subjectId, diff);
          break;
        case 'QUIMICA_SOLUCIONES_MOLARIDAD':
          candidate = generateSolutionsQuestion(params.subjectId, diff);
          break;
        case 'QUIMICA_GASES_IDEALES':
          candidate = generateGasesQuestion(params.subjectId, diff);
          break;
        case 'QUIMICA_ORGANICA_HIDROCARBUROS': {
          const tpl = CHEMISTRY_LEVELING_TEMPLATES.find(t => t.id === 'QUIMICA_ORGANICA_HIDROCARBUROS')!;
          const qId = makeUid('niv-qui-org');
          const series = [
            { kind: 'alcano', prefix: 'Propano', n: 3, h: 8, formula: 'C_3H_8' },
            { kind: 'alcano', prefix: 'Butano', n: 4, h: 10, formula: 'C_4H_{10}' },
            { kind: 'alcano', prefix: 'Pentano', n: 5, h: 12, formula: 'C_5H_{12}' },
            { kind: 'alqueno', prefix: 'Propeno', n: 3, h: 6, formula: 'C_3H_6' },
            { kind: 'alqueno', prefix: 'Buteno', n: 4, h: 8, formula: 'C_4H_8' },
            { kind: 'alquino', prefix: 'Propino', n: 3, h: 4, formula: 'C_3H_4' },
            { kind: 'alquino', prefix: 'Butino', n: 4, h: 6, formula: 'C_4H_6' }
          ] as const;
          const item = pickRandom(series);
          candidate = {
            id: qId,
            templateId: tpl.id,
            area: tpl.area,
            subjectId: params.subjectId,
            topicId: tpl.topicId,
            topicName: tpl.topicName,
            subtopicId: tpl.subtopicId,
            subtopicName: tpl.subtopicName,
            conceptFamilyId: tpl.conceptFamilyId,
            difficultyLevel: diff,
            estimatedSeconds: 45,
            questionLatex: `¿Cuál es la fórmula molecular correcta del hidrocarburo **${item.prefix}** (${item.kind} de $${item.n}$ carbonos)?`,
            options: buildBalancedOptions(
              qId,
              {
                textLatex: `$\\text{${item.formula}}$`,
                isCorrect: true,
                cognitiveTrapType: 'NINGUNA',
                explanationLatex: `Correcto: para un ${item.kind} con $n=${item.n}$ carbonos corresponde $${item.formula}$.`
              },
              [
                {
                  textLatex: `$C_${item.n}H_{${item.h + 2}}$`,
                  isCorrect: false,
                  cognitiveTrapType: 'CONCEPTO_CRUZADO',
                  explanationLatex: 'Aplicaste la fórmula de otra serie homóloga (alcano/alqueno/alquino).'
                },
                {
                  textLatex: `$C_${item.n}H_{${Math.max(2, item.h - 2)}}$`,
                  isCorrect: false,
                  cognitiveTrapType: 'CONCEPTO_CRUZADO',
                  explanationLatex: 'Restaste 2 hidrógenos de más.'
                },
                {
                  textLatex: `$C_${item.n + 1}H_{${item.h}}$`,
                  isCorrect: false,
                  cognitiveTrapType: 'PREFIJO_INCORRECTO',
                  explanationLatex: `El prefijo de ${item.prefix} indica exactamente $${item.n}$ átomos de carbono.`
                }
              ]
            ),
            trapAnalysis: 'Confundir terminaciones -ano ($2n+2$), -eno ($2n$) e -ino ($2n-2$).',
            stepByStepSolution: `1. Identificamos el número de carbonos ($n=${item.n}$) y la terminación (${item.kind}).\n2. Aplicamos la fórmula global: $${item.formula}$.`,
            examTip: 'Escalera de hidrógenos: Alcano ($2n+2$) → Alqueno ($2n$) → Alquino ($2n-2$). Cada enlace extra quita 2 H.',
            mashalAnalogy: 'Cada doble o triple enlace es como darse las manos con dos dedos extra: pierdes 2 hidrógenos libres.',
            goldenRule: 'Alcanos $C_nH_{2n+2}$, Alquenos $C_nH_{2n}$, Alquinos $C_nH_{2n-2}$.',
            lifelineHint: `Recuerda: Met=1, Et=2, Prop=3, But=4, Pent=5.`,
            bibliographicSource: 'Química Orgánica — McMurry / Nivelación Escolar'
          };
          break;
        }
        case 'QUIMICA_PH_ACIDOS_BASES': {
          const tpl = CHEMISTRY_LEVELING_TEMPLATES.find(t => t.id === 'QUIMICA_PH_ACIDOS_BASES')!;
          const qId = makeUid('niv-qui-ph');
          const ph = pickRandom([2, 3, 4, 5, 9, 10, 11, 12]);
          const poh = 14 - ph;
          const nature = ph < 7 ? 'ácida' : 'básica (alcalina)';
          candidate = {
            id: qId,
            templateId: tpl.id,
            area: tpl.area,
            subjectId: params.subjectId,
            topicId: tpl.topicId,
            topicName: tpl.topicName,
            subtopicId: tpl.subtopicId,
            subtopicName: tpl.subtopicName,
            conceptFamilyId: tpl.conceptFamilyId,
            difficultyLevel: diff,
            estimatedSeconds: 40,
            questionLatex: `Una solución acuosa a $25\\,^\\circ\\text{C}$ tiene un **$pH = ${ph}$**. ¿Cuál es su valor de **$pOH$** y su carácter químico?`,
            options: buildBalancedOptions(
              qId,
              {
                textLatex: `$pOH = ${poh}$ (solución ${nature})`,
                isCorrect: true,
                cognitiveTrapType: 'NINGUNA',
                explanationLatex: `Correcto: $pH + pOH = 14 \\Rightarrow pOH = 14 - ${ph} = ${poh}$, y como $pH ${ph < 7 ? '<' : '>'} 7$ es ${nature}.`
              },
              [
                {
                  textLatex: `$pOH = ${poh}$ (solución ${ph < 7 ? 'básica' : 'ácida'})`,
                  isCorrect: false,
                  cognitiveTrapType: 'CONCEPTO_CRUZADO',
                  explanationLatex: 'El cálculo de $pOH$ es correcto, pero invertiste el carácter ácido/básico.'
                },
                {
                  textLatex: `$pOH = ${ph}$ (solución ${nature})`,
                  isCorrect: false,
                  cognitiveTrapType: 'ERROR_CONCEPTUAL',
                  explanationLatex: '$pH$ y $pOH$ solo son iguales cuando ambos valen 7 (neutro).'
                },
                {
                  textLatex: `$pOH = ${Math.abs(7 - ph)}$ (solución neutra)`,
                  isCorrect: false,
                  cognitiveTrapType: 'FORMULA_INVERTIDA',
                  explanationLatex: 'Se resta de 14, no de 7.'
                }
              ]
            ),
            trapAnalysis: 'Invertir la escala de pH pensando que pH alto es ácido, o restar de 7 en lugar de 14.',
            stepByStepSolution: `1. Aplicamos $pOH = 14 - pH = 14 - ${ph} = ${poh}$.\n2. Como $pH = ${ph}$ es ${ph < 7 ? 'menor' : 'mayor'} que 7, la solución es **${nature}**.`,
            examTip: '$pH < 7$ Ácido (limón), $pH = 7$ Neutro (agua), $pH > 7$ Básico (jabón).',
            mashalAnalogy: 'pH y pOH son dos partes de una barra de 14 cm: lo que crece uno, se encoge el otro.',
            goldenRule: '$pH + pOH = 14$ a $25\\,^\\circ\\text{C}$.',
            lifelineHint: `Resta ${ph} de 14 para hallar el pOH.`,
            bibliographicSource: 'Química — Chang / Nivelación Ácidos y Bases'
          };
          break;
        }
      }
      if (targetDiff !== candidate.difficultyLevel) {
        candidate = {
          ...candidate,
          difficultyLevel: targetDiff,
          estimatedSeconds:
            targetDiff >= 4
              ? Math.max(candidate.estimatedSeconds, 90)
              : targetDiff === 3
              ? Math.max(candidate.estimatedSeconds, 75)
              : candidate.estimatedSeconds
        };
      }
      results.push(candidate);
    }

    return results;
  },

  async saveBatchToSupabase(
    questions: ReadonlyArray<GeneratedChemistryLevelingQuestion>,
    examId: string | null = null
  ): Promise<{ readonly ok: boolean; readonly insertedCount: number; readonly message: string }> {
    const client = supabaseWrapper.getClient();
    if (!client) {
      return { ok: false, insertedCount: 0, message: 'Supabase no está configurado.' };
    }
    if (questions.length === 0) {
      return { ok: false, insertedCount: 0, message: 'No hay preguntas generadas para guardar.' };
    }

    try {
      const topicsMap = new Map<
        string,
        { id: string; materia_id: string; nombre: string; codigo_tema: string; orden: number }
      >();
      const subtopicsMap = new Map<
        string,
        { id: string; tema_id: string; nombre: string; orden: number }
      >();

      questions.forEach(q => {
        if (!topicsMap.has(q.topicId)) {
          topicsMap.set(q.topicId, {
            id: q.topicId,
            materia_id: q.subjectId,
            nombre: q.topicName,
            codigo_tema: q.topicId.toUpperCase().slice(0, 12),
            orden: topicsMap.size + 1
          });
        }
        if (!subtopicsMap.has(q.subtopicId)) {
          subtopicsMap.set(q.subtopicId, {
            id: q.subtopicId,
            tema_id: q.topicId,
            nombre: q.subtopicName,
            orden: subtopicsMap.size + 1
          });
        }
      });

      for (const topic of topicsMap.values()) {
        await client.from('temas_materia').upsert(topic, { onConflict: 'id' });
      }
      for (const sub of subtopicsMap.values()) {
        await client.from('subtemas_materia').upsert(sub, { onConflict: 'id' });
      }

      const preguntaRows = questions.map((q, idx) => ({
        id: q.id,
        materia_id: q.subjectId,
        tema_id: q.topicId,
        subtema_id: q.subtopicId,
        familia_concepto_id: q.conceptFamilyId,
        es_pregunta_principal: idx === 0,
        variante_num: (idx % 10) + 1,
        institucion_origen_id: null,
        gestion_examen_origen: 'Nivelación Preuniversitaria Química',
        fuente_bibliografica: q.bibliographicSource,
        dificultad: q.difficultyLevel,
        tiempo_estimado_segundos: q.estimatedSeconds,
        pregunta_latex: q.questionLatex,
        imagen_url: q.diagramImageUrl || null,
        analisis_trampa: q.trapAnalysis,
        solucion_paso_a_paso: q.stepByStepSolution,
        tip_examen: q.examTip,
        analogia_mashal: q.mashalAnalogy,
        regla_de_oro: q.goldenRule,
        pista_salvavidas: q.lifelineHint,
        estado: 'REVISION',
        uso_pedagogico:
          q.difficultyLevel >= 4
            ? 'EXAMEN_OFICIAL'
            : q.difficultyLevel === 3
            ? 'AMBOS'
            : 'NIVELACION',
        examen_admision_id: examId,
        activo: true
      }));

      let { error: pregErr } = await client
        .from('preguntas_banco_canonico')
        .upsert(preguntaRows, { onConflict: 'id' });

      if (pregErr && String(pregErr.code) === '42703') {
        const fallbackRows = preguntaRows.map(
          ({ uso_pedagogico: _u, examen_admision_id: _e, ...rest }) => rest
        );
        const retry = await client
          .from('preguntas_banco_canonico')
          .upsert(fallbackRows, { onConflict: 'id' });
        pregErr = retry.error;
      }

      if (pregErr) {
        return { ok: false, insertedCount: 0, message: `Error en preguntas: ${pregErr.message}` };
      }

      const optionRows = questions.flatMap(q =>
        q.options.map(opt => ({
          id: opt.id,
          pregunta_id: q.id,
          letra: opt.label,
          texto_latex: opt.textLatex,
          es_correcta: opt.isCorrect,
          tipo_trampa_cognitiva: opt.cognitiveTrapType,
          explicacion_latex: opt.explanationLatex
        }))
      );

      const { error: optErr } = await client
        .from('opciones_pregunta')
        .upsert(optionRows, { onConflict: 'id' });

      if (optErr) {
        return { ok: false, insertedCount: 0, message: `Error en opciones: ${optErr.message}` };
      }

      return {
        ok: true,
        insertedCount: questions.length,
        message: `¡${questions.length} preguntas de Nivelación Química (+ 6 campos Mashal y fórmulas \\ce{}) guardadas en Supabase en estado REVISION!`
      };
    } catch (err: unknown) {
      return {
        ok: false,
        insertedCount: 0,
        message: err instanceof Error ? err.message : 'Error inesperado al guardar en Supabase.'
      };
    }
  },

  async enrichBatchMashalWithDeepSeek(
    questions: ReadonlyArray<GeneratedChemistryLevelingQuestion>
  ): Promise<{
    readonly ok: boolean;
    readonly questions: ReadonlyArray<GeneratedChemistryLevelingQuestion>;
    readonly message: string;
  }> {
    const cfg = DeepSeekIngestionService.getConfig();
    if (!cfg.apiKey?.trim()) {
      return {
        ok: false,
        questions,
        message: 'Configura primero tu API Key de DeepSeek en "Ingesta Curricular IA" o en .env.'
      };
    }

    try {
      const samplePayload = questions.slice(0, 15).map(q => ({
        id: q.id,
        tema: q.topicName,
        enunciado: q.questionLatex
      }));

      const resp = await fetch(`${cfg.baseUrl.replace(/\/$/, '')}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${cfg.apiKey.trim()}`
        },
        body: JSON.stringify({
          model: cfg.model || 'deepseek-chat',
          temperature: 0.6,
          response_format: { type: 'json_object' },
          messages: [
            {
              role: 'system',
              content:
                'Eres un profesor boliviano de Química experto en el Método Mashal. Devuelve SOLO JSON con clave "items": array de { "id", "analogia_mashal", "tip_examen", "pista_salvavidas" }. Usa ejemplos cotidianos de Bolivia claros y memorables. NO cambies los resultados químicos.'
            },
            {
              role: 'user',
              content: JSON.stringify(samplePayload)
            }
          ]
        })
      });

      if (!resp.ok) {
        return {
          ok: false,
          questions,
          message: `DeepSeek respondió HTTP ${resp.status}. Se conservaron los campos Mashal base.`
        };
      }

      const data = await resp.json();
      const rawText = data?.choices?.[0]?.message?.content || '{}';
      const parsed = JSON.parse(rawText) as {
        items?: Array<{
          id: string;
          analogia_mashal?: string;
          tip_examen?: string;
          pista_salvavidas?: string;
        }>;
      };
      const byId = new Map((parsed.items || []).map(it => [it.id, it]));

      const enriched = questions.map(q => {
        const match = byId.get(q.id);
        if (!match) return q;
        return {
          ...q,
          mashalAnalogy: match.analogia_mashal?.trim() || q.mashalAnalogy,
          examTip: match.tip_examen?.trim() || q.examTip,
          lifelineHint: match.pista_salvavidas?.trim() || q.lifelineHint
        };
      });

      return {
        ok: true,
        questions: enriched,
        message: `¡Analogías Mashal y tips químicos enriquecidos con DeepSeek para ${byId.size} preguntas!`
      };
    } catch (err: unknown) {
      return {
        ok: false,
        questions,
        message:
          err instanceof Error
            ? `Error al consultar DeepSeek: ${err.message}`
            : 'No se pudo conectar con DeepSeek.'
      };
    }
  }
};
