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
  | 'QUI_MATERIA_MEZCLAS'
  | 'QUI_ESTADOS_MATERIA'
  | 'QUI_CAMBIOS_FIS_QUIM'
  | 'QUIMICA_ESTRUCTURA_ATOMICA'
  | 'QUI_TABLA_PERIODICA_VALENCIA'
  | 'QUI_OCTETO_VALENCIA'
  | 'QUI_ENLACES_QUIMICOS'
  | 'QUI_ESTADOS_OXIDACION'
  | 'QUIMICA_NOMENCLATURA_INORGANICA'
  | 'QUI_ANHIDRIDOS'
  | 'QUI_HIDROXIDOS'
  | 'QUI_HIDRACIDOS'
  | 'QUI_ACIDOS_SALES'
  | 'QUI_SALES'
  | 'QUI_TIPOS_REACCIONES'
  | 'QUIMICA_BALANCEO_ECUACIONES'
  | 'QUI_CONSERVACION_MASA'
  | 'QUIMICA_MASA_MOLAR'
  | 'QUIMICA_MOLES_GRAMOS'
  | 'QUI_MOLES_A_GRAMOS'
  | 'QUI_AVOGADRO'
  | 'QUI_ESTEQUIOMETRIA_MOL_MOL'
  | 'QUI_MASA_MASA'
  | 'QUI_REACTIVO_LIMITANTE'
  | 'QUI_VOLUMEN_MOLAR'
  | 'QUI_RENDIMIENTO_PUREZA'
  | 'QUI_SOLUTO_SOLVENTE'
  | 'QUIMICA_SOLUCIONES_MOLARIDAD'
  | 'QUI_DILUCIONES'
  | 'QUI_LEYES_BOYLE_CHARLES'
  | 'QUI_LEY_CHARLES'
  | 'QUIMICA_GASES_IDEALES'
  | 'QUIMICA_PH_ACIDOS_BASES'
  | 'QUI_PH_POH'
  | 'QUI_NEUTRALIZACION_ACIDO_BASE'
  | 'QUI_CARBONO_PREFIJOS'
  | 'QUIMICA_ORGANICA_HIDROCARBUROS'
  | 'QUI_ALQUENOS_ALQUINOS'
  | 'QUI_ISOMERIA_FORMULAS'
  | 'QUI_GRUPOS_FUNCIONALES'
  | 'QUI_CARBONILO_ACIDOS'
  | 'QUI_ACIDOS_CARBOXILICOS'
  | 'QUI_BIOMOLECULAS_BASICAS';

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
  },
  { id: 'QUI_ESTADOS_MATERIA', area: 'ESTRUCTURA ATÓMICA', topicId: 'tema-niv-qui-estados', topicName: 'Estados de la Materia', subtopicId: 'sub-niv-qui-estados', subtopicName: 'Cambios de Estado', conceptFamilyId: 'fam-niv-qui-materia', label: 'Materia · Cambios de Estado' },
  { id: 'QUI_CAMBIOS_FIS_QUIM', area: 'ESTRUCTURA ATÓMICA', topicId: 'tema-niv-qui-cambios', topicName: 'Cambios Físicos y Químicos', subtopicId: 'sub-niv-qui-cambios', subtopicName: 'Físico vs. Químico', conceptFamilyId: 'fam-niv-qui-materia', label: 'Materia · Físico vs. Químico' },
  { id: 'QUI_OCTETO_VALENCIA', area: 'ESTRUCTURA ATÓMICA', topicId: 'tema-niv-qui-octeto', topicName: 'Regla del Octeto', subtopicId: 'sub-niv-qui-octeto', subtopicName: 'Electrones de Valencia', conceptFamilyId: 'fam-niv-qui-tabla', label: 'Átomo · Regla del Octeto' },
  { id: 'QUI_HIDROXIDOS', area: 'NOMENCLATURA', topicId: 'tema-niv-qui-hidroxidos', topicName: 'Hidróxidos', subtopicId: 'sub-niv-qui-hidroxidos', subtopicName: 'Grupo Oxidrilo (-OH)', conceptFamilyId: 'fam-niv-quim-nomenclatura', label: 'Nomenclatura · Hidróxidos' },
  { id: 'QUI_ACIDOS_SALES', area: 'NOMENCLATURA', topicId: 'tema-niv-qui-acidos-sales', topicName: 'Ácidos y Sales Binarias', subtopicId: 'sub-niv-qui-acidos-sales', subtopicName: 'H inicial y Sales', conceptFamilyId: 'fam-niv-quim-nomenclatura', label: 'Nomenclatura · Ácidos y Sales' },
  { id: 'QUI_CONSERVACION_MASA', area: 'ESTEQUIOMETRÍA', topicId: 'tema-niv-qui-conservacion-masa', topicName: 'Conservación de la Masa', subtopicId: 'sub-niv-qui-lavoisier', subtopicName: 'Ley de Lavoisier', conceptFamilyId: 'fam-niv-quim-balanceo', label: 'Reacciones · Lavoisier' },
  { id: 'QUI_AVOGADRO', area: 'ESTEQUIOMETRÍA', topicId: 'tema-niv-qui-avogadro', topicName: 'Número de Avogadro', subtopicId: 'sub-niv-qui-avogadro', subtopicName: '6.02 × 10²³ Partículas', conceptFamilyId: 'fam-niv-quim-moles-gramos', label: 'Estequiometría · Avogadro' },
  { id: 'QUI_SOLUTO_SOLVENTE', area: 'FISICOQUÍMICA', topicId: 'tema-niv-qui-soluto-solvente', topicName: 'Porcentaje en Masa', subtopicId: 'sub-niv-qui-pct-masa', subtopicName: '% m/m', conceptFamilyId: 'fam-niv-quim-soluciones', label: 'Soluciones · % m/m' },
  { id: 'QUI_DILUCIONES', area: 'FISICOQUÍMICA', topicId: 'tema-niv-qui-diluciones', topicName: 'Diluciones', subtopicId: 'sub-niv-qui-diluciones', subtopicName: 'C1V1 = C2V2', conceptFamilyId: 'fam-niv-quim-soluciones', label: 'Soluciones · Diluciones' },
  { id: 'QUI_LEY_CHARLES', area: 'FISICOQUÍMICA', topicId: 'tema-niv-qui-charles', topicName: 'Ley de Charles', subtopicId: 'sub-niv-qui-charles', subtopicName: 'V1/T1 = V2/T2', conceptFamilyId: 'fam-niv-quim-gases', label: 'Gases · Ley de Charles' },
  { id: 'QUI_PH_POH', area: 'FISICOQUÍMICA', topicId: 'tema-niv-qui-poh', topicName: 'Cálculo pH y pOH', subtopicId: 'sub-niv-qui-poh', subtopicName: 'pH + pOH = 14', conceptFamilyId: 'fam-niv-quim-ph', label: 'Ácidos · pH + pOH = 14' },
  { id: 'QUI_ALQUENOS_ALQUINOS', area: 'QUÍMICA ORGÁNICA', topicId: 'tema-niv-qui-alquenos-alquinos', topicName: 'Alquenos y Alquinos', subtopicId: 'sub-niv-qui-alquenos', subtopicName: '2n y 2n-2', conceptFamilyId: 'fam-niv-quim-hidrocarburos', label: 'Orgánica · Alquenos y Alquinos' },
  { id: 'QUI_ISOMERIA_FORMULAS', area: 'QUÍMICA ORGÁNICA', topicId: 'tema-niv-qui-isomeria', topicName: 'Fórmulas Semidesarrolladas', subtopicId: 'sub-niv-qui-isomeria', subtopicName: 'Tetravalencia en Cadenas', conceptFamilyId: 'fam-niv-quim-hidrocarburos', label: 'Orgánica · Semidesarrolladas' },
  { id: 'QUI_CARBONILO_ACIDOS', area: 'QUÍMICA ORGÁNICA', topicId: 'tema-niv-qui-carbonilo', topicName: 'Aldehídos y Cetonas', subtopicId: 'sub-niv-qui-carbonilo', subtopicName: '-CHO y -CO-', conceptFamilyId: 'fam-niv-quim-grupos', label: 'Orgánica · Aldehídos y Cetonas' },
  { id: 'QUI_ANHIDRIDOS', area: 'NOMENCLATURA', topicId: 'tema-niv-qui-anhidridos', topicName: 'Óxidos Ácidos / Anhídridos', subtopicId: 'sub-niv-qui-anhidridos', subtopicName: 'No Metal + Oxígeno', conceptFamilyId: 'fam-niv-quim-nomenclatura', label: 'Nomenclatura · Anhídridos' },
  { id: 'QUI_HIDRACIDOS', area: 'NOMENCLATURA', topicId: 'tema-niv-qui-hidracidos', topicName: 'Ácidos Hidrácidos', subtopicId: 'sub-niv-qui-hidracidos', subtopicName: 'H + No Metal sin oxígeno', conceptFamilyId: 'fam-niv-quim-nomenclatura', label: 'Nomenclatura · Hidrácidos' },
  { id: 'QUI_SALES', area: 'NOMENCLATURA', topicId: 'tema-niv-qui-sales', topicName: 'Sales Binarias y Oxisales', subtopicId: 'sub-niv-qui-sales', subtopicName: '-uro y -ito/-ato', conceptFamilyId: 'fam-niv-quim-nomenclatura', label: 'Nomenclatura · Sales' },
  { id: 'QUI_MOLES_A_GRAMOS', area: 'ESTEQUIOMETRÍA', topicId: 'tema-niv-qui-moles-a-gramos', topicName: 'De Moles a Gramos', subtopicId: 'sub-niv-qui-moles-gramos', subtopicName: 'm = n · M', conceptFamilyId: 'fam-niv-quim-moles-gramos', label: 'Estequiometría · Moles a Gramos' },
  { id: 'QUI_MASA_MASA', area: 'ESTEQUIOMETRÍA', topicId: 'tema-niv-qui-masa-masa', topicName: 'Estequiometría Masa–Masa', subtopicId: 'sub-niv-qui-masa-masa', subtopicName: 'Gramo–Gramo', conceptFamilyId: 'fam-niv-quim-estequiometria', label: 'Estequiometría · Masa–Masa' },
  { id: 'QUI_REACTIVO_LIMITANTE', area: 'ESTEQUIOMETRÍA', topicId: 'tema-niv-qui-reactivo-limitante', topicName: 'Reactivo Limitante', subtopicId: 'sub-niv-qui-limitante', subtopicName: 'Limitante y Exceso', conceptFamilyId: 'fam-niv-quim-estequiometria', label: 'Estequiometría · Limitante' },
  { id: 'QUI_ACIDOS_CARBOXILICOS', area: 'QUÍMICA ORGÁNICA', topicId: 'tema-niv-qui-acidos-carboxilicos', topicName: 'Ácidos Carboxílicos y Ésteres', subtopicId: 'sub-niv-qui-acidos-carb', subtopicName: '-COOH y -COO-', conceptFamilyId: 'fam-niv-quim-grupos', label: 'Orgánica · Ácidos Carboxílicos' },
  { id: 'QUI_VOLUMEN_MOLAR', area: 'ESTEQUIOMETRÍA', topicId: 'tema-niv-qui-volumen-molar', topicName: 'Volumen Molar CNPT', subtopicId: 'sub-niv-qui-vol-molar', subtopicName: '22.4 L/mol', conceptFamilyId: 'fam-niv-quim-estequiometria', label: 'Estequiometría · Volumen Molar (22.4 L)' },
  { id: 'QUI_RENDIMIENTO_PUREZA', area: 'ESTEQUIOMETRÍA', topicId: 'tema-niv-qui-rendimiento-pureza', topicName: 'Rendimiento y Pureza', subtopicId: 'sub-niv-qui-rend-pureza', subtopicName: '% Rendimiento y % Pureza', conceptFamilyId: 'fam-niv-quim-estequiometria', label: 'Estequiometría · Rendimiento y Pureza' }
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
        case 'QUI_MATERIA_MEZCLAS': {
          const qId = makeUid('niv-qui-mat');
          const bank = [
            {
              q: 'El cambio de estado de **sólido directamente a gas** (sin pasar por líquido, como el hielo seco o la naftalina) se llama:',
              ans: 'Sublimación',
              w: ['Condensación', 'Fusión', 'Solidificación'],
              why: 'Correcto: sublimación es el paso directo de sólido a gas (fusión = sólido→líquido; condensación = gas→líquido).',
              rule: 'Sólido → Líquido (Fusión) · Líquido → Gas (Vaporización) · Sólido → Gas (Sublimación).'
            },
            {
              q: '¿Cuál de los siguientes ejemplos corresponde a una **mezcla homogénea** (una sola fase uniforme)?',
              ans: 'Agua con sal completamente disuelta',
              w: ['Agua con aceite', 'Ensalada de frutas', 'Arena con limaduras de hierro'],
              why: 'Correcto: en una mezcla homogénea (solución) no se distinguen sus componentes a simple vista.',
              rule: 'Homogénea = 1 sola fase uniforme (agua con sal, aire). Heterogénea = 2 o más fases visibles (agua + aceite).'
            },
            {
              q: '¿Cuál de los siguientes es un **cambio QUÍMICO** (se forman sustancias nuevas)?',
              ans: 'La combustión de papel o madera',
              w: ['Derretir hielo', 'Cortar una hoja de papel', 'Disolver azúcar en agua'],
              why: 'Correcto: quemar madera produce cenizas y CO₂ (sustancias nuevas); derretir o cortar solo cambia la forma/estado (físico).',
              rule: 'Cambio físico = misma sustancia (derretir, cortar). Cambio químico = nueva sustancia (quemar, oxidar).'
            }
          ];
          const item = pickRandom(bank);
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'ESTRUCTURA ATÓMICA',
            subjectId: params.subjectId,
            topicId: 'tema-niv-qui-materia',
            topicName: 'Materia, Mezclas y Estados',
            subtopicId: 'sub-niv-qui-materia',
            subtopicName: 'Cambios de Estado y Mezclas',
            conceptFamilyId: 'fam-niv-qui-materia',
            difficultyLevel: 1,
            estimatedSeconds: 35,
            questionLatex: item.q,
            options: buildBalancedOptions(
              qId,
              { textLatex: item.ans, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: item.why },
              item.w.map(t => ({ textLatex: t, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: item.why }))
            ),
            trapAnalysis: 'Confundir cambios de estado físicos con reacciones químicas.',
            stepByStepSolution: item.why,
            examTip: item.rule,
            mashalAnalogy: 'Un cambio físico es cambiar de ropa; un cambio químico es hornear un pastel (ya no puedes volver a los huevos crudos).',
            goldenRule: item.rule,
            lifelineHint: 'Piensa si se forma una sustancia nueva o solo cambia de aspecto/estado.',
            bibliographicSource: 'Química Escolar Selah — Materia y Mezclas'
          };
          break;
        }
        case 'QUI_TABLA_PERIODICA_VALENCIA': {
          const qId = makeUid('niv-qui-tab');
          const bank = [
            {
              q: 'En la Tabla Periódica, los elementos ubicados en la **misma columna vertical (Grupo)** comparten principalmente:',
              ans: 'El mismo número de electrones de valencia y propiedades químicas similares',
              w: ['El mismo número atómico (Z)', 'El mismo número de niveles de energía (capas)', 'Exactamente la misma masa atómica'],
              why: 'Correcto: el Grupo (columna) indica los electrones de valencia; el Periodo (fila) indica los niveles de energía.',
              rule: 'Grupo (columna) = electrones de valencia · Periodo (fila) = número de capas electrónicas.'
            },
            {
              q: 'Según la **Regla del Octeto**, ¿cuántos electrones buscan completar la mayoría de los átomos en su última capa para ser estables (como los gases nobles)?',
              ans: '8 electrones',
              w: ['2 electrones en todos los elementos', '4 electrones', '10 electrones'],
              why: 'Correcto: los gases nobles (Grupo 18, salvo He con 2) tienen 8 electrones en su capa de valencia.',
              rule: 'Regla del Octeto = 8 electrones en la capa externa (estabilidad de gas noble).'
            },
            {
              q: 'Los elementos del **Grupo 1** (Li, Na, K) se llaman **metales alcalinos**. ¿Cuántos electrones de valencia tienen?',
              ans: '1 electrón de valencia',
              w: ['7 electrones de valencia', '2 electrones de valencia', '8 electrones de valencia'],
              why: 'Correcto: el Grupo 1 tiene 1 electrón de valencia (por eso forman cationes $+1$).',
              rule: 'Grupo 1 = 1 e⁻ (alcalinos) · Grupo 2 = 2 e⁻ · Grupo 17 = 7 e⁻ (halógenos) · Grupo 18 = 8 e⁻ (gases nobles).'
            }
          ];
          const item = pickRandom(bank);
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'ESTRUCTURA ATÓMICA',
            subjectId: params.subjectId,
            topicId: 'tema-niv-qui-tabla',
            topicName: 'Tabla Periódica y Octeto',
            subtopicId: 'sub-niv-qui-tabla',
            subtopicName: 'Grupos, Periodos y Electrones de Valencia',
            conceptFamilyId: 'fam-niv-qui-tabla',
            difficultyLevel: 1,
            estimatedSeconds: 35,
            questionLatex: item.q,
            options: buildBalancedOptions(
              qId,
              { textLatex: item.ans, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: item.why },
              item.w.map(t => ({ textLatex: t, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: item.why }))
            ),
            trapAnalysis: 'Confundir filas (periodos) con columnas (grupos).',
            stepByStepSolution: item.why,
            examTip: item.rule,
            mashalAnalogy: 'La Tabla Periódica es un edificio: cada piso (periodo) es un nivel de energía y cada columna (grupo) es una familia con igual carácter.',
            goldenRule: item.rule,
            lifelineHint: 'Recuerda: Grupo = columna = electrones de la última capa.',
            bibliographicSource: 'Química Escolar Selah — Tabla Periódica'
          };
          break;
        }
        case 'QUI_ENLACES_QUIMICOS': {
          const qId = makeUid('niv-qui-enl');
          const bank = [
            {
              q: '¿Qué tipo de enlace químico se forma entre un **Metal (Na)** y un **No Metal (Cl)** en la sal común ($\\text{NaCl}$) por transferencia de electrones?',
              ans: 'Enlace Iónico',
              w: ['Enlace Covalente apolar', 'Enlace Metálico', 'Puente de Hidrógeno'],
              why: 'Correcto: Metal + No Metal transfieren electrones formando iones ($\\text{Na}^+\\text{Cl}^-$) → Enlace Iónico.',
              rule: 'Metal + No Metal = Iónico (transfiere e⁻) · No Metal + No Metal = Covalente (comparte e⁻).'
            },
            {
              q: 'En la molécula de agua ($\\text{H}_2\\text{O}$) o dióxido de carbono ($\\text{CO}_2$), dos **no metales** COMPARTEN pares de electrones. ¿Qué enlace forman?',
              ans: 'Enlace Covalente',
              w: ['Enlace Iónico', 'Enlace Metálico', 'Enlace Nuclear'],
              why: 'Correcto: dos no metales comparten electrones mediante un Enlace Covalente.',
              rule: 'Covalente = compartir electrones entre no metales.'
            },
            {
              q: 'Un átomo neutro que **PIERDE electrones** queda con carga positiva (ej. $\\text{Na}^+$). ¿Cómo se llama este ion?',
              ans: 'Catión (+)',
              w: ['Anión (−)', 'Isótopo', 'Neutrón'],
              why: 'Correcto: perder cargas negativas deja exceso de protones (+) → Catión. Ganar electrones forma un Anión (−).',
              rule: 'Catión = positivo (pierde e⁻, la "t" parece un +) · Anión = negativo (gana e⁻).'
            }
          ];
          const item = pickRandom(bank);
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'ESTRUCTURA ATÓMICA',
            subjectId: params.subjectId,
            topicId: 'tema-niv-qui-enlaces',
            topicName: 'Enlaces Químicos',
            subtopicId: 'sub-niv-qui-enlaces',
            subtopicName: 'Iónico, Covalente e Iones',
            conceptFamilyId: 'fam-niv-qui-enlaces',
            difficultyLevel: 2,
            estimatedSeconds: 40,
            questionLatex: item.q,
            options: buildBalancedOptions(
              qId,
              { textLatex: item.ans, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: item.why },
              item.w.map(t => ({ textLatex: t, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: item.why }))
            ),
            trapAnalysis: 'Creer que perder electrones vuelve negativo al átomo (los electrones son negativos: si pierdes negativos, te vuelves positivo).',
            stepByStepSolution: item.why,
            examTip: item.rule,
            mashalAnalogy: 'Enlace iónico es regalar una moneda; enlace covalente es juntar dinero entre dos amigos para comprar algo juntos.',
            goldenRule: item.rule,
            lifelineHint: 'Fíjate si son Metal + No Metal (iónico) o No Metal + No Metal (covalente).',
            bibliographicSource: 'Química Escolar Selah — Enlaces Químicos'
          };
          break;
        }
        case 'QUI_ESTADOS_OXIDACION': {
          const qId = makeUid('niv-qui-ox');
          const bank = [
            {
              q: 'En el ácido sulfúrico ($\\text{H}_2\\text{SO}_4$), sabiendo que $\\text{H} = +1$ y $\\text{O} = -2$, ¿cuál es el **número de oxidación del Azufre (S)**?',
              ans: '$+6$',
              w: ['$+4$', '$+2$', '$-2$'],
              why: 'Correcto: $2(+1) + x + 4(-2) = 0 \\Rightarrow 2 + x - 8 = 0 \\Rightarrow x = +6$.',
              rule: 'Regla del Cero: en toda molécula neutra, la suma de los estados de oxidación es 0.'
            },
            {
              q: 'En el ácido nítrico ($\\text{HNO}_3$), con $\\text{H} = +1$ y $\\text{O} = -2$, ¿cuál es el número de oxidación del **Nitrógeno (N)**?',
              ans: '$+5$',
              w: ['$+3$', '$+6$', '$-3$'],
              why: 'Correcto: $+1 + x + 3(-2) = 0 \\Rightarrow 1 + x - 6 = 0 \\Rightarrow x = +5$.',
              rule: 'Oxígeno casi siempre es $-2$; Hidrógeno con no metales es $+1$.'
            },
            {
              q: 'En el dióxido de carbono ($\\text{CO}_2$), si $\\text{O} = -2$, ¿cuál es el número de oxidación del **Carbono (C)**?',
              ans: '$+4$',
              w: ['$+2$', '$-4$', '$+6$'],
              why: 'Correcto: $x + 2(-2) = 0 \\Rightarrow x - 4 = 0 \\Rightarrow x = +4$.',
              rule: 'Suma de cargas en molécula neutra = 0.'
            }
          ];
          const item = pickRandom(bank);
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'NOMENCLATURA',
            subjectId: params.subjectId,
            topicId: 'tema-niv-qui-oxidacion',
            topicName: 'Números de Oxidación (Valencias)',
            subtopicId: 'sub-niv-qui-oxidacion',
            subtopicName: 'Regla del Cero en Compuestos',
            conceptFamilyId: 'fam-niv-qui-oxidacion',
            difficultyLevel: 2,
            estimatedSeconds: 45,
            questionLatex: item.q,
            options: buildBalancedOptions(
              qId,
              { textLatex: item.ans, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: item.why },
              item.w.map(t => ({ textLatex: t, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: item.why }))
            ),
            trapAnalysis: 'Olvidar multiplicar el estado de oxidación por el subíndice de cada átomo.',
            stepByStepSolution: item.why,
            examTip: item.rule,
            mashalAnalogy: 'La molécula neutra es una balanza en cero: las cargas positivas deben equilibrar exactamente a las negativas del oxígeno.',
            goldenRule: item.rule,
            lifelineHint: 'Multiplica cada subíndice por su carga ($H=+1$, $O=-2$) e iguala a 0.',
            bibliographicSource: 'Química Escolar Selah — Estados de Oxidación'
          };
          break;
        }
        case 'QUI_TIPOS_REACCIONES': {
          const qId = makeUid('niv-qui-reac');
          const bank = [
            {
              q: 'La reacción $2\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\text{H}_2\\text{O}$ (dos sustancias se unen para formar un solo producto) es de tipo:',
              ans: 'Síntesis (Combinación)',
              w: ['Descomposición', 'Desplazamiento simple', 'Neutralización'],
              why: 'Correcto: $A + B \\rightarrow AB$ es una reacción de Síntesis o Combinación.',
              rule: 'Síntesis: $A+B \\to AB$ · Descomposición: $AB \\to A+B$ · Combustión: libera $\\text{CO}_2 + \\text{H}_2\\text{O}$.'
            },
            {
              q: 'La reacción $\\text{CaCO}_3 \\xrightarrow{\\Delta} \\text{CaO} + \\text{CO}_2$ (un solo reactivo se rompe en dos productos) se clasifica como:',
              ans: 'Descomposición',
              w: ['Síntesis', 'Doble desplazamiento', 'Combustión completa'],
              why: 'Correcto: un compuesto complejo se divide en sustancias más simples ($AB \\rightarrow A + B$).',
              rule: 'Un solo reactivo a la izquierda → Descomposición.'
            },
            {
              q: 'En la **combustión completa** de cualquier hidrocarburo con oxígeno ($\\text{O}_2$), los dos productos que SIEMPRE se forman son:',
              ans: '$\\text{CO}_2 + \\text{H}_2\\text{O}$',
              w: ['$\\text{H}_2 + \\text{O}_2$', '$\\text{NaCl} + \\text{H}_2\\text{O}$', '$\\text{CO} + \\text{O}_2$'],
              why: 'Correcto: combustión completa siempre genera dióxido de carbono ($\\text{CO}_2$) y agua ($\\text{H}_2\\text{O}$).',
              rule: 'Combustión completa: Hidrocarburo $+ \\text{O}_2 \\rightarrow \\text{CO}_2 + \\text{H}_2\\text{O} + \\text{calor}$.'
            }
          ];
          const item = pickRandom(bank);
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'NOMENCLATURA',
            subjectId: params.subjectId,
            topicId: 'tema-niv-qui-reacciones',
            topicName: 'Tipos de Reacciones Químicas',
            subtopicId: 'sub-niv-qui-reacciones',
            subtopicName: 'Síntesis, Descomposición y Combustión',
            conceptFamilyId: 'fam-niv-qui-reacciones',
            difficultyLevel: 1,
            estimatedSeconds: 35,
            questionLatex: item.q,
            options: buildBalancedOptions(
              qId,
              { textLatex: item.ans, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: item.why },
              item.w.map(t => ({ textLatex: t, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: item.why }))
            ),
            trapAnalysis: 'Confundir síntesis (varios → uno) con descomposición (uno → varios).',
            stepByStepSolution: item.why,
            examTip: item.rule,
            mashalAnalogy: 'Síntesis es armar piezas Lego; descomposición es desarmar una figura en sus piezas.',
            goldenRule: item.rule,
            lifelineHint: 'Cuenta cuántas sustancias hay antes y después de la flecha.',
            bibliographicSource: 'Química Escolar Selah — Reacciones Químicas'
          };
          break;
        }
        case 'QUI_ESTEQUIOMETRIA_MOL_MOL': {
          const qId = makeUid('niv-qui-molmol');
          const nO2 = pickRandom([2, 3, 4, 5]);
          const nH2O = nO2 * 2;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'ESTEQUIOMETRÍA',
            subjectId: params.subjectId,
            topicId: 'tema-niv-qui-mol-mol',
            topicName: 'Estequiometría Mol–Mol',
            subtopicId: 'sub-niv-qui-mol-mol',
            subtopicName: 'Proporción Molar con Coeficientes',
            conceptFamilyId: 'fam-niv-qui-mol-mol',
            difficultyLevel: 2,
            estimatedSeconds: 45,
            questionLatex: `Según la ecuación balanceada $2\\text{H}_2 + 1\\text{O}_2 \\rightarrow 2\\text{H}_2\\text{O}$, si reaccionan **$n = ${nO2}\\text{ mol}$** de $\\text{O}_2$ con suficiente $\\text{H}_2$, ¿cuántos **moles de agua ($\\text{H}_2\\text{O}$)** se producen?`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${nH2O}\\text{ mol}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: por cada $1\\text{ mol}$ de $\\text{O}_2$ se producen $2\\text{ mol}$ de $\\text{H}_2\\text{O}$ → $${nO2} \\times 2 = ${nH2O}\\text{ mol}$.` },
              [
                { textLatex: `$${nO2}\\text{ mol}$`, isCorrect: false, cognitiveTrapType: 'LECTURA_APRESURADA', explanationLatex: 'Olvidaste mirar el coeficiente 2 delante de $\\text{H}_2\\text{O}$.' },
                { textLatex: `$${nO2 / 2}\\text{ mol}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Dividiste en vez de multiplicar por 2.' },
                { textLatex: `$${nH2O + 2}\\text{ mol}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `La proporción es 1 : 2, así que ${nO2} × 2 = ${nH2O} mol.` }
              ]
            ),
            trapAnalysis: 'Ignorar los coeficientes estequiométricos de la ecuación balanceada.',
            stepByStepSolution: `1. Proporción molar: $1\\text{ mol O}_2 \\rightarrow 2\\text{ mol H}_2\\text{O}$.\n2. Para $${nO2}\\text{ mol O}_2$: $${nO2} \\times 2 = ${nH2O}\\text{ mol H}_2\\text{O}$.`,
            examTip: 'Los coeficientes delante de cada fórmula funcionan exactamente como una receta de cocina en moles.',
            mashalAnalogy: 'Si 1 taza de harina rinde 2 panes, entonces 3 tazas rinden 6 panes.',
            goldenRule: 'Relación mol–mol: multiplica los moles dados por $\\frac{\\text{coeficiente buscado}}{\\text{coeficiente dado}}$.',
            lifelineHint: `Por cada 1 mol de O₂ salen 2 moles de agua: multiplica ${nO2} × 2.`,
            bibliographicSource: 'Química Escolar Selah — Estequiometría Mol-Mol'
          };
          break;
        }
        case 'QUI_LEYES_BOYLE_CHARLES': {
          const qId = makeUid('niv-qui-boyle');
          const p1 = pickRandom([2, 3, 4]);
          const v1 = pickRandom([6, 8, 10, 12]);
          const p2 = p1 * 2;
          const v2 = v1 / 2;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'FISICOQUÍMICA',
            subjectId: params.subjectId,
            topicId: 'tema-niv-qui-boyle',
            topicName: 'Leyes de Boyle y Charles',
            subtopicId: 'sub-niv-qui-boyle',
            subtopicName: 'Ley de Boyle (P₁V₁ = P₂V₂)',
            conceptFamilyId: 'fam-niv-qui-boyle',
            difficultyLevel: 2,
            estimatedSeconds: 45,
            questionLatex: `A temperatura constante (**Ley de Boyle**), un gas ocupa **$V_1 = ${v1}\\text{ L}$** a una presión **$P_1 = ${p1}\\text{ atm}$**. Si la presión sube al doble (**$P_2 = ${p2}\\text{ atm}$**), ¿cuál será el nuevo volumen **$V_2$**?`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${v2}\\text{ L}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $P_1 V_1 = P_2 V_2 \\Rightarrow ${p1}(${v1}) = ${p2} \\cdot V_2 \\Rightarrow V_2 = ${v2}\\text{ L}$ (al duplicar presión, el volumen baja a la mitad).` },
              [
                { textLatex: `$${v1 * 2}\\text{ L}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Presión y volumen son INVERSOS: al apretar más (más presión), el volumen se achica.' },
                { textLatex: `$${v1}\\text{ L}$`, isCorrect: false, cognitiveTrapType: 'LECTURA_APRESURADA', explanationLatex: 'El volumen sí cambia cuando aumenta la presión.' },
                { textLatex: `$${v2 + 2}\\text{ L}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Verifica: ${p1} × ${v1} = ${p1 * v1}, dividido entre ${p2} = ${v2} L.` }
              ]
            ),
            trapAnalysis: 'Aplicar regla de tres directa cuando la Ley de Boyle es inversamente proporcional.',
            stepByStepSolution: `1. Ley de Boyle: $P_1 V_1 = P_2 V_2$.\n2. $V_2 = \\frac{${p1} \\times ${v1}}{${p2}} = ${v2}\\text{ L}$.`,
            examTip: 'Boyle (T constante): $P$ y $V$ son INVERSOS. Charles (P constante): $V$ y $T(\\text{K})$ son DIRECTOS.',
            mashalAnalogy: 'Si aprietas una jeringa tapada (subes la presión), el aire adentro se comprime a menos volumen.',
            goldenRule: 'Ley de Boyle: $P_1 V_1 = P_2 V_2$ · Ley de Charles: $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$.',
            lifelineHint: 'A doble presión, el volumen se reduce a la mitad.',
            bibliographicSource: 'Química Escolar Selah — Leyes de los Gases'
          };
          break;
        }
        case 'QUI_NEUTRALIZACION_ACIDO_BASE': {
          const qId = makeUid('niv-qui-neut');
          const bank = [
            {
              q: 'Cuando reacciona un **Ácido** con una **Base (Hidróxido)** — por ejemplo $\\text{HCl} + \\text{NaOH}$ — los dos productos que siempre se obtienen son:',
              ans: 'Una Sal + Agua ($\\text{NaCl} + \\text{H}_2\\text{O}$)',
              w: ['Un Óxido + Hidrógeno ($\\text{H}_2$)', 'Dióxido de carbono + Oxígeno', 'Solo un gas noble'],
              why: 'Correcto: toda reacción de neutralización cumple Ácido + Base → Sal + Agua.',
              rule: 'Neutralización: $\\text{Ácido} + \\text{Base} \\rightarrow \\text{Sal} + \\text{H}_2\\text{O}$.'
            },
            {
              q: 'Si el jugo de limón tiene $pH \\approx 2$ y el agua pura tiene $pH = 7$, ¿qué ocurre con el pH cuando agregas una **base** (como bicarbonato o antiácido) a un ácido?',
              ans: 'El pH sube acercándose a 7 (se neutraliza la acidez)',
              w: ['El pH baja hacia 0', 'El pH desaparece', 'El pH siempre llega a 14 inmediatamente'],
              why: 'Correcto: agregar una base neutraliza los iones $\\text{H}^+$ del ácido y hace subir el pH hacia 7.',
              rule: 'Antiácido (base) + ácido estomacal (HCl) → neutralización (sube el pH hacia 7).'
            }
          ];
          const item = pickRandom(bank);
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'FISICOQUÍMICA',
            subjectId: params.subjectId,
            topicId: 'tema-niv-qui-neutralizacion',
            topicName: 'Neutralización Ácido–Base',
            subtopicId: 'sub-niv-qui-neutralizacion',
            subtopicName: 'Ácido + Base → Sal + Agua',
            conceptFamilyId: 'fam-niv-qui-neutralizacion',
            difficultyLevel: 2,
            estimatedSeconds: 40,
            questionLatex: item.q,
            options: buildBalancedOptions(
              qId,
              { textLatex: item.ans, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: item.why },
              item.w.map(t => ({ textLatex: t, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: item.why }))
            ),
            trapAnalysis: 'Confundir neutralización con combustión.',
            stepByStepSolution: item.why,
            examTip: item.rule,
            mashalAnalogy: 'Un antiácido en el estómago es una base suave que calma al ácido clorhídrico formando sal y agua.',
            goldenRule: item.rule,
            lifelineHint: 'El $\\text{H}^+$ del ácido se junta con el $\\text{OH}^-$ de la base para formar agua ($\\text{H}_2\\text{O}$).',
            bibliographicSource: 'Química Escolar Selah — Neutralización'
          };
          break;
        }
        case 'QUI_CARBONO_PREFIJOS': {
          const qId = makeUid('niv-qui-carb');
          const bank = [
            {
              q: '¿Cuántos **enlaces covalentes** forma siempre el átomo de **Carbono (C)** en compuestos orgánicos (tetravalencia)?',
              ans: '4 enlaces',
              w: ['2 enlaces', '6 enlaces', '1 enlace'],
              why: 'Correcto: el carbono tiene 4 electrones de valencia (Grupo 14), por eso siempre forma 4 enlaces (tetravalencia).',
              rule: 'Tetravalencia del carbono: cada C forma SIEMPRE 4 enlaces covalentes.'
            },
            {
              q: 'En nomenclatura orgánica IUPAC, ¿qué prefijo indica una cadena de **4 átomos de carbono** (como en el gas de garrafa)?',
              ans: 'But- (Butano)',
              w: ['Prop- (3 carbonos)', 'Pent- (5 carbonos)', 'Et- (2 carbonos)'],
              why: 'Correcto: 1 = Met, 2 = Et, 3 = Prop, 4 = But, 5 = Pent, 6 = Hex.',
              rule: 'Prefijos orgánicos: 1 Met · 2 Et · 3 Prop · 4 But · 5 Pent · 6 Hex.'
            },
            {
              q: '¿Cuántos carbonos tiene una cadena cuyo nombre empieza con el prefijo **Pent-** (como Pentano o Penteno)?',
              ans: '5 carbonos',
              w: ['4 carbonos', '6 carbonos', '3 carbonos'],
              why: 'Correcto: Pent- significa 5 (como pentágono).',
              rule: '1 Met · 2 Et · 3 Prop · 4 But · 5 Pent · 6 Hex.'
            }
          ];
          const item = pickRandom(bank);
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'QUÍMICA ORGÁNICA',
            subjectId: params.subjectId,
            topicId: 'tema-niv-qui-carbono',
            topicName: 'El Carbono y Prefijos Orgánicos',
            subtopicId: 'sub-niv-qui-carbono',
            subtopicName: 'Tetravalencia y Prefijos IUPAC',
            conceptFamilyId: 'fam-niv-qui-carbono',
            difficultyLevel: 1,
            estimatedSeconds: 35,
            questionLatex: item.q,
            options: buildBalancedOptions(
              qId,
              { textLatex: item.ans, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: item.why },
              item.w.map(t => ({ textLatex: t, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: item.why }))
            ),
            trapAnalysis: 'Confundir los 4 prefijos irregulares: Met(1), Et(2), Prop(3), But(4).',
            stepByStepSolution: item.why,
            examTip: item.rule,
            mashalAnalogy: 'El carbono es como un ladrillo Lego con exactamente 4 brazos para unirse a otros átomos.',
            goldenRule: item.rule,
            lifelineHint: 'Cuenta en orden: Met (1), Et (2), Prop (3), But (4), Pent (5).',
            bibliographicSource: 'Química Escolar Selah — Introducción a la Orgánica'
          };
          break;
        }
        case 'QUI_GRUPOS_FUNCIONALES': {
          const qId = makeUid('niv-qui-func');
          const bank = [
            {
              q: '¿Qué grupo funcional identifica a los **ALCOHOLES** (como el etanol $\\text{CH}_3\\text{CH}_2\\text{OH}$)?',
              ans: 'Grupo Hidroxilo ($-\\text{OH}$) unido a carbono',
              w: ['Grupo Carboxilo ($-\\text{COOH}$)', 'Enlace triple ($-\\text{C}\\equiv\\text{C}-$)', 'Grupo Amino ($-\\text{NH}_2$)'],
              why: 'Correcto: los alcoholes llevan el grupo $-\\text{OH}$ y terminan en "-ol" (metanol, etanol).',
              rule: 'Alcohol: $-\\text{OH}$ (-ol) · Ácido carboxílico: $-\\text{COOH}$ (-oico) · Aldehído: $-\\text{CHO}$ (-al).'
            },
            {
              q: 'El vinagre contiene ácido acético ($\\text{CH}_3\\text{COOH}$). ¿Qué grupo funcional caracteriza a los **ácidos carboxílicos**?',
              ans: '$-\\text{COOH}$ (grupo carboxilo)',
              w: ['$-\\text{OH}$ solo (alcohol)', '$-\\text{NH}_2$ (amina)', '$-\\text{O}-$ (éter)'],
              why: 'Correcto: el grupo $-\\text{COOH}$ identifica siempre a los ácidos orgánicos (carboxílicos).',
              rule: '$-\\text{COOH}$ = Ácido carboxílico (vinagre, ácido cítrico).'
            }
          ];
          const item = pickRandom(bank);
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'QUÍMICA ORGÁNICA',
            subjectId: params.subjectId,
            topicId: 'tema-niv-qui-grupos',
            topicName: 'Grupos Funcionales Oxigenados',
            subtopicId: 'sub-niv-qui-grupos',
            subtopicName: 'Alcoholes, Aldehídos y Ácidos',
            conceptFamilyId: 'fam-niv-qui-grupos',
            difficultyLevel: 2,
            estimatedSeconds: 40,
            questionLatex: item.q,
            options: buildBalancedOptions(
              qId,
              { textLatex: item.ans, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: item.why },
              item.w.map(t => ({ textLatex: t, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: item.why }))
            ),
            trapAnalysis: 'Confundir el $-\\text{OH}$ de un alcohol (orgánico) con el $-\\text{COOH}$ de un ácido.',
            stepByStepSolution: item.why,
            examTip: item.rule,
            mashalAnalogy: 'El grupo funcional es el "apellido" de la molécula orgánica: te dice cómo reacciona.',
            goldenRule: item.rule,
            lifelineHint: 'Fíjate en la terminación química: $-\\text{OH}$ = alcohol; $-\\text{COOH}$ = ácido.',
            bibliographicSource: 'Química Escolar Selah — Grupos Funcionales'
          };
          break;
        }
        case 'QUI_BIOMOLECULAS_BASICAS': {
          const qId = makeUid('niv-qui-biom');
          const bank = [
            {
              q: '¿Qué biomolécula orgánica está formada por cadenas de **aminoácidos** unidos por enlaces peptídicos y construye músculos y enzimas?',
              ans: 'Proteínas',
              w: ['Carbohidratos (glúcidos)', 'Lípidos (grasas)', 'Ácidos nucleicos'],
              why: 'Correcto: los monómeros de las proteínas son los aminoácidos.',
              rule: 'Proteínas = aminoácidos · Carbohidratos = monosacáridos (glucosa) · ADN = nucleótidos.'
            },
            {
              q: '¿Cuál es la función principal de los **carbohidratos** (como la glucosa $\\text{C}_6\\text{H}_{12}\\text{O}_6$) en los seres vivos?',
              ans: 'Fuente principal de energía inmediata',
              w: ['Almacenar información genética hereditaria', 'Transportar oxígeno en la sangre', 'Formar huesos minerales'],
              why: 'Correcto: la glucosa es el combustible inmediato de las células.',
              rule: 'Carbohidratos = energía rápida · Lípidos = reserva energética · Proteínas = estructura y enzimas.'
            }
          ];
          const item = pickRandom(bank);
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'QUÍMICA ORGÁNICA',
            subjectId: params.subjectId,
            topicId: 'tema-niv-qui-biomoleculas',
            topicName: 'Biomoléculas Orgánicas',
            subtopicId: 'sub-niv-qui-biomoleculas',
            subtopicName: 'Carbohidratos, Lípidos y Proteínas',
            conceptFamilyId: 'fam-niv-qui-biomoleculas',
            difficultyLevel: 1,
            estimatedSeconds: 35,
            questionLatex: item.q,
            options: buildBalancedOptions(
              qId,
              { textLatex: item.ans, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: item.why },
              item.w.map(t => ({ textLatex: t, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: item.why }))
            ),
            trapAnalysis: 'Confundir los bloques constructores (aminoácidos vs. nucleótidos vs. monosacáridos).',
            stepByStepSolution: item.why,
            examTip: item.rule,
            mashalAnalogy: 'Carbohidratos = gasolina rápida; Lípidos = tanque de reserva; Proteínas = ladrillos y obreros del cuerpo.',
            goldenRule: item.rule,
            lifelineHint: 'Asocia cada biomolécula con su "ladrillo" o función principal.',
            bibliographicSource: 'Química Escolar Selah — Biomoléculas'
          };
          break;
        }
        case 'QUI_ESTADOS_MATERIA': {
          const qId = makeUid('niv-qui-est');
          const item = pickRandom([
            { q: 'Cuando un cubito de hielo (sólido) se derrite y se vuelve agua líquida, ¿cómo se llama ese cambio de estado?', ans: 'Fusión', w: ['Solidificación', 'Sublimación', 'Condensación'], why: 'Pasar de Sólido a Líquido se llama Fusión.' },
            { q: 'Cuando el hielo seco pasa directamente de estado SÓLIDO a GAS sin hacerse líquido, ¿qué cambio ocurre?', ans: 'Sublimación', w: ['Fusión', 'Evaporación', 'Condensación'], why: 'Pasar directo de Sólido a Gas se llama Sublimación.' },
            { q: 'Cuando el vapor de la ducha toca el espejo frío y forma gotitas de agua líquida, ¿qué cambio de estado es?', ans: 'Condensación', w: ['Vaporización', 'Fusión', 'Sublimación'], why: 'Pasar de Gas a Líquido se llama Condensación.' }
          ]);
          candidate = {
            id: qId, templateId: tplId, area: 'ESTRUCTURA ATÓMICA', subjectId: params.subjectId,
            topicId: 'tema-niv-qui-estados', topicName: 'Estados de la Materia y Cambios de Estado',
            subtopicId: 'sub-niv-qui-estados', subtopicName: 'Cambios de Estado', conceptFamilyId: 'fam-niv-qui-materia',
            difficultyLevel: 1, estimatedSeconds: 30, questionLatex: item.q,
            diagramImageUrl: 'svg://chem-reaction?reactants=S%C3%B3lido&products=L%C3%ADquido+%E2%86%92+Gas&label=Cambios+de+Estado',
            options: buildBalancedOptions(qId, { textLatex: item.ans, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: item.why }, item.w.map(t => ({ textLatex: t, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: item.why }))),
            trapAnalysis: 'Confundir evaporación (líquido→gas) con sublimación (sólido→gas).',
            stepByStepSolution: item.why,
            examTip: 'Sólido → Líquido = Fusión. Sólido → Gas = Sublimación.',
            mashalAnalogy: 'El agua sigue siendo agua aunque cambie de ropa (hielo, agua líquida o vapor).',
            goldenRule: 'Sólido → Líquido (Fusión) · Sólido → Gas (Sublimación).',
            lifelineHint: 'Fíjate en qué estado empieza y en qué estado termina.',
            bibliographicSource: 'Química Escolar Selah — Estados de la Materia'
          };
          break;
        }
        case 'QUI_CAMBIOS_FIS_QUIM': {
          const qId = makeUid('niv-qui-cfq');
          const item = pickRandom([
            { q: '¿Cuál de los siguientes ejemplos es un **CAMBIO QUÍMICO** (donde nace una sustancia nueva)?', ans: 'Quemar una hoja de papel hasta volverla ceniza', w: ['Cortar una hoja de papel en pedacitos', 'Derretir hielo bajo el sol', 'Disolver azúcar en agua tibia'], why: 'Al quemar papel se forma ceniza y humo (sustancias nuevas): es un cambio químico.' },
            { q: '¿Cuál de los siguientes procesos es un **CAMBIO FÍSICO** (la sustancia sigue siendo la misma)?', ans: 'Hervir agua en la tetera hasta que salga vapor', w: ['Oxidar un clavo de hierro al aire', 'Hornear un pastel', 'Fermentar jugo de uva'], why: 'El vapor sigue siendo agua ($\\text{H}_2\\text{O}$), solo cambió de estado: es cambio físico.' }
          ]);
          candidate = {
            id: qId, templateId: tplId, area: 'ESTRUCTURA ATÓMICA', subjectId: params.subjectId,
            topicId: 'tema-niv-qui-cambios', topicName: 'Cambios Físicos vs. Químicos',
            subtopicId: 'sub-niv-qui-cambios', subtopicName: 'Físico vs. Químico', conceptFamilyId: 'fam-niv-qui-materia',
            difficultyLevel: 1, estimatedSeconds: 30, questionLatex: item.q,
            diagramImageUrl: 'svg://chem-reaction?reactants=Papel&products=Ceniza+%2B+Humo&label=Cambio+Qu%C3%ADmico',
            options: buildBalancedOptions(qId, { textLatex: item.ans, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: item.why }, item.w.map(t => ({ textLatex: t, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: item.why }))),
            trapAnalysis: 'Creer que hervir o derretir es un cambio químico.',
            stepByStepSolution: item.why,
            examTip: 'Si puedes volver atrás fácilmente y es la misma sustancia, es cambio físico.',
            mashalAnalogy: 'Doblar papel = cambio físico; quemarlo = cambio químico.',
            goldenRule: 'Físico = misma sustancia · Químico = sustancia nueva.',
            lifelineHint: 'Pregúntate: ¿sigue siendo la misma sustancia al final?',
            bibliographicSource: 'Química Escolar Selah — Cambios Físicos y Químicos'
          };
          break;
        }
        case 'QUI_OCTETO_VALENCIA': {
          const qId = makeUid('niv-qui-oct');
          const g = pickRandom([
            { name: 'Cloro (Grupo VIIA)', val: 7, need: 1 },
            { name: 'Oxígeno (Grupo VIA)', val: 6, need: 2 },
            { name: 'Nitrógeno (Grupo VA)', val: 5, need: 3 }
          ]);
          candidate = {
            id: qId, templateId: tplId, area: 'ESTRUCTURA ATÓMICA', subjectId: params.subjectId,
            topicId: 'tema-niv-qui-octeto', topicName: 'Regla del Octeto',
            subtopicId: 'sub-niv-qui-octeto', subtopicName: 'Electrones de Valencia', conceptFamilyId: 'fam-niv-qui-tabla',
            difficultyLevel: 1, estimatedSeconds: 35,
            questionLatex: `El **${g.name}** tiene $${g.val}$ electrones de valencia en su última capa. Según la Regla del Octeto, ¿cuántos electrones le faltan para completarlo?`,
            diagramImageUrl: 'svg://bohr-atom?sym=Cl&z=17&shells=2,8,7',
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${g.need}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: el octeto es $8$, así que $8 - ${g.val} = ${g.need}$ electrón(es).` },
              [
                { textLatex: `$${g.val}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: `${g.val} son los electrones que ya tiene, no los que le faltan.` },
                { textLatex: `$${10 - g.val}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'El octeto se completa con 8, no con 10.' },
                { textLatex: `$8$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: '8 es el total del octeto completo, no lo que falta.' }
              ]
            ),
            trapAnalysis: 'Responder los electrones que ya tiene en vez de $8 - \\text{valencia}$.',
            stepByStepSolution: `1. El octeto completo tiene $8$ electrones.\n2. Restamos: $8 - ${g.val} = ${g.need}$.`,
            examTip: 'Octeto siempre significa **8** en la última capa.',
            mashalAnalogy: 'Es como llenar un álbum de 8 figuritas: si tienes 7, solo te falta 1.',
            goldenRule: 'Electrones que faltan = $8 - \\text{valencia}$.',
            lifelineHint: `Resta 8 − ${g.val}.`,
            bibliographicSource: 'Química Escolar Selah — Regla del Octeto'
          };
          break;
        }
        case 'QUI_HIDROXIDOS': {
          const qId = makeUid('niv-qui-hidr');
          const item = pickRandom([
            { metal: 'Calcio ($\\text{Ca}^{+2}$)', form: '$\\text{Ca(OH)}_2$', name: 'Hidróxido de calcio', w: ['$\\text{CaOH}_2$', '$\\text{CaO}$', '$\\text{CaH}_2$'] },
            { metal: 'Aluminio ($\\text{Al}^{+3}$)', form: '$\\text{Al(OH)}_3$', name: 'Hidróxido de aluminio', w: ['$\\text{AlOH}_3$', '$\\text{Al}_2\\text{O}_3$', '$\\text{AlH}_3$'] },
            { metal: 'Sodio ($\\text{Na}^{+1}$)', form: '$\\text{NaOH}$', name: 'Hidróxido de sodio', w: ['$\\text{Na(OH)}_2$', '$\\text{Na}_2\\text{O}$', '$\\text{NaH}$'] }
          ]);
          candidate = {
            id: qId, templateId: tplId, area: 'NOMENCLATURA', subjectId: params.subjectId,
            topicId: 'tema-niv-qui-hidroxidos', topicName: 'Hidróxidos o Bases',
            subtopicId: 'sub-niv-qui-hidroxidos', subtopicName: 'Grupo Oxidrilo (-OH)', conceptFamilyId: 'fam-niv-quim-nomenclatura',
            difficultyLevel: 2, estimatedSeconds: 40,
            questionLatex: `¿Cuál es la fórmula correcta del **${item.name}** si el metal es ${item.metal} y el grupo oxidrilo es $(\\text{OH})^{-1}$?`,
            diagramImageUrl: 'svg://chem-reaction?reactants=Ca%C2%B2%E2%81%BA+%2B+2+OH%E2%81%BB&products=Ca(OH)%E2%82%82&label=Hidr%C3%B3xido',
            options: buildBalancedOptions(qId, { textLatex: item.form, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: se intercambian cargas y cuando el subíndice del $(\\text{OH})$ es $\\ge 2$ se usa paréntesis: ${item.form}.` }, item.w.map(t => ({ textLatex: t, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Recuerda usar paréntesis cuando el grupo $(\\text{OH})$ lleva subíndice $\\ge 2$.' }))),
            trapAnalysis: 'Olvidar el paréntesis alrededor de $(\\text{OH})$.',
            stepByStepSolution: `1. Unimos ${item.metal} con $(\\text{OH})^{-1}$.\n2. Cruzamos las cargas para que la suma sea 0: ${item.form}.`,
            examTip: 'Donde veas Metal + $(\\text{OH})$ al final, es un Hidróxido.',
            mashalAnalogy: 'El paréntesis protege a todo el grupo $(\\text{OH})$ como una mochila.',
            goldenRule: 'Metal$^+$ + $(\\text{OH})^-$ = Hidróxido.',
            lifelineHint: 'Cruza las cargas y pon paréntesis al $(\\text{OH})$ si el número es 2 o 3.',
            bibliographicSource: 'Química Escolar Selah — Hidróxidos'
          };
          break;
        }
        case 'QUI_ACIDOS_SALES': {
          const qId = makeUid('niv-qui-acsal');
          const item = pickRandom([
            { q: '¿Cuál de estas fórmulas corresponde a un **ÁCIDO** (empieza con Hidrógeno adelante)?', ans: '$\\text{H}_2\\text{SO}_4$', w: ['$\\text{NaOH}$', '$\\text{NaCl}$', '$\\text{CaO}$'], why: '$\\text{H}_2\\text{SO}_4$ empieza con $\\text{H}$ adelante: es Ácido sulfúrico.' },
            { q: '¿Cuál de estos compuestos es una **SAL BINARIA** (Metal + No Metal sin oxígeno)?', ans: '$\\text{NaCl}$ (Cloruro de sodio)', w: ['$\\text{HCl}$ (Ácido clorhídrico)', '$\\text{KOH}$ (Hidróxido de potasio)', '$\\text{CO}_2$ (Dióxido de carbono)'], why: '$\\text{NaCl}$ une un Metal (Na) con un No Metal (Cl) sin oxígeno.' }
          ]);
          candidate = {
            id: qId, templateId: tplId, area: 'NOMENCLATURA', subjectId: params.subjectId,
            topicId: 'tema-niv-qui-acidos-sales', topicName: 'Ácidos y Sales Binarias',
            subtopicId: 'sub-niv-qui-acidos-sales', subtopicName: 'H inicial y Sales', conceptFamilyId: 'fam-niv-quim-nomenclatura',
            difficultyLevel: 2, estimatedSeconds: 35, questionLatex: item.q,
            diagramImageUrl: 'svg://element-card?sym=Cl&z=17&mass=35&name=Cloro&val=-1',
            options: buildBalancedOptions(qId, { textLatex: item.ans, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: item.why }, item.w.map(t => ({ textLatex: t, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: item.why }))),
            trapAnalysis: 'Confundir ácidos ($\\text{HCl}$) con hidróxidos ($\\text{NaOH}$) o sales ($\\text{NaCl}$).',
            stepByStepSolution: item.why,
            examTip: 'Empieza con H = Ácido · Termina en OH = Hidróxido · Metal + No Metal = Sal.',
            mashalAnalogy: 'La sal de cocina ($\\text{NaCl}$) es Metal + No Metal sin oxígeno.',
            goldenRule: 'H adelante = Ácido · Metal + No Metal = Sal Binaria.',
            lifelineHint: 'Mira con qué letra empieza o termina la fórmula.',
            bibliographicSource: 'Química Escolar Selah — Ácidos y Sales'
          };
          break;
        }
        case 'QUI_CONSERVACION_MASA': {
          const qId = makeUid('niv-qui-lav');
          const m1 = pickRandom([4, 6, 12, 24]);
          const m2 = pickRandom([16, 32, 48]);
          const total = m1 + m2;
          candidate = {
            id: qId, templateId: tplId, area: 'ESTEQUIOMETRÍA', subjectId: params.subjectId,
            topicId: 'tema-niv-qui-conservacion-masa', topicName: 'Ley de Conservación de la Masa',
            subtopicId: 'sub-niv-qui-lavoisier', subtopicName: 'Ley de Lavoisier', conceptFamilyId: 'fam-niv-quim-balanceo',
            difficultyLevel: 1, estimatedSeconds: 35,
            questionLatex: `En un recipiente cerrado reaccionan completamente $${m1}\\text{ g}$ de sustancia A con $${m2}\\text{ g}$ de sustancia B. Según Lavoisier, ¿cuántos gramos de producto se forman?`,
            diagramImageUrl: `svg://equation-balance?left=${m1}+g+%2B+${m2}+g&right=${total}+g&hint=Ley+de+Lavoisier`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${total}\\text{ g}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $\\text{Masa Productos} = ${m1} + ${m2} = ${total}\\text{ g}$.` },
              [
                { textLatex: `$${Math.abs(m2 - m1)}\\text{ g}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'Las masas que reaccionan se suman, no se restan.' },
                { textLatex: `$${total * 2}\\text{ g}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'La masa no se duplica.' },
                { textLatex: `$${m2}\\text{ g}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Debes sumar ambas sustancias.' }
              ]
            ),
            trapAnalysis: 'Restar las masas en lugar de sumarlas.',
            stepByStepSolution: `1. Por Lavoisier, la masa total no se crea ni se destruye:\n$$\\text{Total} = ${m1}\\text{ g} + ${m2}\\text{ g} = ${total}\\text{ g}$$`,
            examTip: 'Suma reactivos = suma productos.',
            mashalAnalogy: 'Si armas un Lego con piezas de 100 g, el robot armado pesa 100 g.',
            goldenRule: '$\\text{Masa Reactivos} = \\text{Masa Productos}$.',
            lifelineHint: `Suma ${m1} + ${m2}.`,
            bibliographicSource: 'Química Escolar Selah — Lavoisier'
          };
          break;
        }
        case 'QUI_AVOGADRO': {
          const qId = makeUid('niv-qui-avo');
          const moles = pickRandom([2, 3, 4]);
          const ansCoef = (moles * 6.02).toFixed(2);
          candidate = {
            id: qId, templateId: tplId, area: 'ESTEQUIOMETRÍA', subjectId: params.subjectId,
            topicId: 'tema-niv-qui-avogadro', topicName: 'Número de Avogadro',
            subtopicId: 'sub-niv-qui-avogadro', subtopicName: 'Partículas en Moles', conceptFamilyId: 'fam-niv-quim-moles-gramos',
            difficultyLevel: 2, estimatedSeconds: 45,
            questionLatex: `Sabiendo que $1\\text{ mol} = 6.02 \\times 10^{23}\\text{ moléculas}$, ¿cuántas moléculas hay en $${moles}\\text{ moles}$ de agua?`,
            diagramImageUrl: 'svg://number-line?start=0&jump=2&label=1+mol+%3D+6.02%C3%9710%C2%B2%C2%B3',
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${ansCoef} \\times 10^{23}\\text{ moléculas}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $${moles} \\times 6.02 \\times 10^{23} = ${ansCoef} \\times 10^{23}$.` },
              [
                { textLatex: `$6.02 \\times 10^{23}\\text{ moléculas}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Eso es solo para 1 mol; aquí tienes ' + moles + ' moles.' },
                { textLatex: `$${(6.02 / moles).toFixed(2)} \\times 10^{23}\\text{ moléculas}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Debes multiplicar por el número de moles, no dividir.' },
                { textLatex: `$${moles * 10}\\text{ moléculas}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Olvidaste el número de Avogadro.' }
              ]
            ),
            trapAnalysis: 'Dividir en lugar de multiplicar por $6.02 \\times 10^{23}$.',
            stepByStepSolution: `1. Multiplicamos los moles por el número de Avogadro:\n$$${moles} \\times 6.02 \\times 10^{23} = ${ansCoef} \\times 10^{23}\\text{ moléculas}$$`,
            examTip: 'El mol es como una docena gigante de $6.02 \\times 10^{23}$.',
            mashalAnalogy: 'Si 1 docena son 12 panes, 2 docenas son $2 \\times 12 = 24$ panes.',
            goldenRule: '$1\\text{ mol} = 6.02 \\times 10^{23}\\text{ partículas}$.',
            lifelineHint: `Multiplica ${moles} × 6.02 y conserva $\\times 10^{23}$.`,
            bibliographicSource: 'Química Escolar Selah — Avogadro'
          };
          break;
        }
        case 'QUI_SOLUTO_SOLVENTE': {
          const qId = makeUid('niv-qui-ss');
          const soluto = pickRandom([10, 20, 25, 30]);
          const total = 100;
          const solvente = total - soluto;
          candidate = {
            id: qId, templateId: tplId, area: 'FISICOQUÍMICA', subjectId: params.subjectId,
            topicId: 'tema-niv-qui-soluto-solvente', topicName: 'Porcentaje en Masa (% m/m)',
            subtopicId: 'sub-niv-qui-pct-masa', subtopicName: '% m/m', conceptFamilyId: 'fam-niv-quim-soluciones',
            difficultyLevel: 2, estimatedSeconds: 45,
            questionLatex: `Se disuelven $${soluto}\\text{ g}$ de sal (soluto) en $${solvente}\\text{ g}$ de agua (solvente). ¿Cuál es el porcentaje en masa ($\\%\\text{ m/m}$) de la solución?`,
            diagramImageUrl: `svg://bar-chart?bars=Sal:${soluto},Agua:${solvente}&title=SOLUCION+TOTAL+100g`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${soluto}\\%$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: masa total = $${soluto} + ${solvente} = 100\\text{ g}$, así que $\\frac{${soluto}}{100} \\times 100 = ${soluto}\\%$.` },
              [
                { textLatex: `$${Math.round((soluto / solvente) * 100)}\\%$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Dividiste entre el agua sola ($' + solvente + '$) en lugar de la masa TOTAL ($100$).' },
                { textLatex: `$${solvente}\\%$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: `${solvente}% es el porcentaje del agua, no de la sal.` },
                { textLatex: `$${soluto * 2}\\%$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'Revisa el cociente sobre el total.' }
              ]
            ),
            trapAnalysis: 'Dividir entre la masa del solvente en lugar de la masa TOTAL de la solución.',
            stepByStepSolution: `1. Sumamos masa total de la solución:\n$$m_{\\text{total}} = ${soluto} + ${solvente} = 100\\text{ g}$$\n2. Aplicamos la fórmula:\n$$\\%\\text{ m/m} = \\frac{${soluto}}{100} \\times 100 = ${soluto}\\%$$`,
            examTip: 'Siempre suma soluto + solvente abajo.',
            mashalAnalogy: 'El porcentaje mide qué parte de TODA la mezcla es sal.',
            goldenRule: '$\\%\\text{ m/m} = \\frac{m_{\\text{soluto}}}{m_{\\text{soluto}} + m_{\\text{solvente}}} \\times 100$.',
            lifelineHint: `Suma primero ${soluto} + ${solvente} = 100 g.`,
            bibliographicSource: 'Química Escolar Selah — Soluciones'
          };
          break;
        }
        case 'QUI_DILUCIONES': {
          const qId = makeUid('niv-qui-dil');
          const c1 = pickRandom([4, 6, 8]);
          const v1 = pickRandom([1, 2, 3]);
          const v2 = v1 * 2;
          const c2 = (c1 * v1) / v2;
          candidate = {
            id: qId, templateId: tplId, area: 'FISICOQUÍMICA', subjectId: params.subjectId,
            topicId: 'tema-niv-qui-diluciones', topicName: 'Diluciones',
            subtopicId: 'sub-niv-qui-diluciones', subtopicName: 'C1V1 = C2V2', conceptFamilyId: 'fam-niv-quim-soluciones',
            difficultyLevel: 2, estimatedSeconds: 45,
            questionLatex: `Se tienen $V_1 = ${v1}\\text{ L}$ de una solución a $C_1 = ${c1}\\text{ M}$ y se agrega agua hasta llegar a $V_2 = ${v2}\\text{ L}$. ¿Cuál es la nueva concentración $C_2$?`,
            diagramImageUrl: `svg://equation-balance?left=${c1}M+%C2%B7+${v1}L&right=C2+%C2%B7+${v2}L&hint=C2+%3D+${c2}+M`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${c2}\\text{ M}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $C_2 = \\frac{${c1} \\times ${v1}}{${v2}} = ${c2}\\text{ M}$.` },
              [
                { textLatex: `$${c1 * 2}\\text{ M}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Al agregar agua la concentración BAJA, nunca sube.' },
                { textLatex: `$${c1}\\text{ M}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Si cambia el volumen, la concentración cambia.' },
                { textLatex: `$${c2 + 2}\\text{ M}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Revisa $\\frac{${c1} \\times ${v1}}{${v2}}$.` }
              ]
            ),
            trapAnalysis: 'Hacer subir la concentración cuando se agrega agua.',
            stepByStepSolution: `1. Aplicamos $C_1 \\cdot V_1 = C_2 \\cdot V_2$:\n$$C_2 = \\frac{${c1} \\times ${v1}}{${v2}} = ${c2}\\text{ M}$$`,
            examTip: 'Diluir = agregar agua = baja la concentración.',
            mashalAnalogy: 'Si duplicas el agua de un refresco, su sabor baja a la mitad.',
            goldenRule: '$C_1 \\cdot V_1 = C_2 \\cdot V_2$.',
            lifelineHint: `Multiplica ${c1} × ${v1} y divide entre ${v2}.`,
            bibliographicSource: 'Química Escolar Selah — Diluciones'
          };
          break;
        }
        case 'QUI_LEY_CHARLES': {
          const qId = makeUid('niv-qui-cha');
          const v1 = pickRandom([3, 4, 5, 6]);
          const t1 = 300;
          const t2 = 600;
          const v2 = v1 * 2;
          candidate = {
            id: qId, templateId: tplId, area: 'FISICOQUÍMICA', subjectId: params.subjectId,
            topicId: 'tema-niv-qui-charles', topicName: 'Ley de Charles',
            subtopicId: 'sub-niv-qui-charles', subtopicName: 'V1/T1 = V2/T2', conceptFamilyId: 'fam-niv-quim-gases',
            difficultyLevel: 2, estimatedSeconds: 45,
            questionLatex: `Un gas ocupa $V_1 = ${v1}\\text{ L}$ a $T_1 = ${t1}\\text{ K}$. Si se calienta a presión constante hasta $T_2 = ${t2}\\text{ K}$, ¿qué volumen $V_2$ ocupará?`,
            diagramImageUrl: `svg://physics-thermal?mode=scales&c=${v1}+L+(300K)&k=${v2}+L+(600K)`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${v2}\\text{ L}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: la temperatura en Kelvin se duplicó ($300 \\to 600$), así que el volumen también se duplica: $${v2}\\text{ L}$.` },
              [
                { textLatex: `$${v1 / 2}\\text{ L}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Al calentar un gas se expande (sube el volumen), no se encoge.' },
                { textLatex: `$${v1}\\text{ L}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Si sube la temperatura a presión constante, el volumen aumenta.' },
                { textLatex: `$${v2 + 3}\\text{ L}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'Revisa la proporción directa.' }
              ]
            ),
            trapAnalysis: 'Invertir la relación directa de Charles.',
            stepByStepSolution: `1. Aplicamos Ley de Charles:\n$$\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$$\n2. Despejamos $V_2$:\n$$V_2 = \\frac{${v1} \\times ${t2}}{${t1}} = ${v2}\\text{ L}$$`,
            examTip: 'Charles es directa: más calor (K) = más volumen.',
            mashalAnalogy: 'Un globo al sol se infla más porque las moléculas piden más espacio.',
            goldenRule: '$\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$ ($T$ en Kelvin).',
            lifelineHint: `Multiplica ${v1} × ${t2} y divide entre ${t1}.`,
            bibliographicSource: 'Química Escolar Selah — Ley de Charles'
          };
          break;
        }
        case 'QUI_PH_POH': {
          const qId = makeUid('niv-qui-poh');
          const ph = pickRandom([2, 3, 4, 5, 9, 10, 11]);
          const poh = 14 - ph;
          candidate = {
            id: qId, templateId: tplId, area: 'FISICOQUÍMICA', subjectId: params.subjectId,
            topicId: 'tema-niv-qui-poh', topicName: 'Cálculo de pH y pOH',
            subtopicId: 'sub-niv-qui-poh', subtopicName: 'pH + pOH = 14', conceptFamilyId: 'fam-niv-quim-ph',
            difficultyLevel: 1, estimatedSeconds: 30,
            questionLatex: `Una solución tiene un $\\text{pH} = ${ph}$. ¿Cuánto vale su **$\\text{pOH}$**?`,
            diagramImageUrl: `svg://number-line?start=0&jump=${ph}&label=pH(${ph})+%2B+pOH(${poh})+%3D+14`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${poh}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $\\text{pOH} = 14 - ${ph} = ${poh}$.` },
              [
                { textLatex: `$${Math.abs(7 - ph)}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'La suma total es 14, no 7.' },
                { textLatex: `$${Math.abs(10 - ph)}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Debes restar de 14, no de 10.' },
                { textLatex: `$${ph}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: `${ph} es el pH, no el pOH.` }
              ]
            ),
            trapAnalysis: 'Restar de 7 o de 10 en lugar de restar de 14.',
            stepByStepSolution: `1. Usamos $\\text{pH} + \\text{pOH} = 14$.\n2. Despejamos:\n$$\\text{pOH} = 14 - ${ph} = ${poh}$$`,
            examTip: 'Siempre suman 14.',
            mashalAnalogy: 'Dos bolsillos con Bs. 14 en total: si uno tiene ' + ph + ', el otro tiene ' + poh + '.',
            goldenRule: '$\\text{pH} + \\text{pOH} = 14$.',
            lifelineHint: `Resta 14 − ${ph}.`,
            bibliographicSource: 'Química Escolar Selah — pH y pOH'
          };
          break;
        }
        case 'QUI_ALQUENOS_ALQUINOS': {
          const qId = makeUid('niv-qui-alq');
          const n = pickRandom([3, 4, 5]);
          const isAlqueno = i % 2 === 0;
          const h = isAlqueno ? 2 * n : 2 * n - 2;
          const tipo = isAlqueno ? 'Alqueno (-eno)' : 'Alquino (-ino)';
          const rule = isAlqueno ? '$\\text{C}_n\\text{H}_{2n}$' : '$\\text{C}_n\\text{H}_{2n-2}$';
          candidate = {
            id: qId, templateId: tplId, area: 'QUÍMICA ORGÁNICA', subjectId: params.subjectId,
            topicId: 'tema-niv-qui-alquenos-alquinos', topicName: 'Alquenos y Alquinos',
            subtopicId: 'sub-niv-qui-alquenos', subtopicName: 'Fórmulas globales', conceptFamilyId: 'fam-niv-quim-hidrocarburos',
            difficultyLevel: 2, estimatedSeconds: 40,
            questionLatex: `Un **${tipo}** tiene $n = ${n}$ carbonos. ¿Cuántos hidrógenos tiene su fórmula global?`,
            diagramImageUrl: `svg://chem-reaction?reactants=C${n}&products=C${n}H${h}&label=${isAlqueno ? 'Alqueno+(2n)' : 'Alquino+(2n-2)'}`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$\\text{C}_${n}\\text{H}_{${h}}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: usando ${rule} con $n=${n}$ da $${h}$ hidrógenos.` },
              [
                { textLatex: `$\\text{C}_${n}\\text{H}_{${2 * n + 2}}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: '$2n+2$ es para Alcanos (enlaces simples).' },
                { textLatex: `$\\text{C}_${n}\\text{H}_{${isAlqueno ? 2 * n - 2 : 2 * n}}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Confundiste la fórmula de alqueno ($2n$) con la de alquino ($2n-2$).' },
                { textLatex: `$\\text{C}_${n}\\text{H}_{${n}}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'Multiplica por 2 antes de ajustar.' }
              ]
            ),
            trapAnalysis: 'Mezclar $2n+2$, $2n$ y $2n-2$.',
            stepByStepSolution: `1. Para ${tipo} usamos ${rule}.\n2. Con $n = ${n}$ obtenemos $\\text{C}_${n}\\text{H}_{${h}}$.`,
            examTip: 'a-e-i: AlcAno (+2), AlquEno (0), AlquIno (-2).',
            mashalAnalogy: 'Cada enlace extra entre carbonos quita 2 hidrógenos.',
            goldenRule: 'Alqueno $\\text{C}_n\\text{H}_{2n}$ · Alquino $\\text{C}_n\\text{H}_{2n-2}$.',
            lifelineHint: isAlqueno ? `Multiplica ${n} × 2.` : `Multiplica ${n} × 2 y resta 2.`,
            bibliographicSource: 'Química Escolar Selah — Alquenos y Alquinos'
          };
          break;
        }
        case 'QUI_ISOMERIA_FORMULAS': {
          const qId = makeUid('niv-qui-iso');
          const item = pickRandom([
            { q: 'En la fórmula semidesarrollada $\\text{CH}_3 - \\text{CH}_2 - \\text{CH}_3$, ¿por qué el carbono del centro solo lleva $\\text{H}_2$?', ans: 'Porque ya usa 2 enlaces con sus carbonos vecinos y le quedan 2 para hidrógenos (total 4)', w: ['Porque el carbono del centro solo tiene 2 enlaces en total', 'Porque sobran hidrógenos', 'Porque es un alqueno'], why: 'El carbono siempre forma 4 enlaces: 2 con los carbonos vecinos + 2 con hidrógenos = 4.' },
            { q: '¿Cuál es la fórmula molecular que corresponde a $\\text{CH}_3 - \\text{CH}_2 - \\text{CH}_2 - \\text{CH}_3$?', ans: '$\\text{C}_4\\text{H}_{10}$', w: ['$\\text{C}_4\\text{H}_8$', '$\\text{C}_3\\text{H}_8$', '$\\text{C}_4\\text{H}_6$'], why: 'Hay 4 carbonos y $3 + 2 + 2 + 3 = 10$ hidrógenos: $\\text{C}_4\\text{H}_{10}$ (Butano).' }
          ]);
          candidate = {
            id: qId, templateId: tplId, area: 'QUÍMICA ORGÁNICA', subjectId: params.subjectId,
            topicId: 'tema-niv-qui-isomeria', topicName: 'Fórmulas Semidesarrolladas',
            subtopicId: 'sub-niv-qui-isomeria', subtopicName: '4 Enlaces del Carbono', conceptFamilyId: 'fam-niv-quim-hidrocarburos',
            difficultyLevel: 2, estimatedSeconds: 40, questionLatex: item.q,
            diagramImageUrl: 'svg://element-card?sym=C&z=6&mass=12&name=Carbono&val=4+enlaces',
            options: buildBalancedOptions(qId, { textLatex: item.ans, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: item.why }, item.w.map(t => ({ textLatex: t, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: item.why }))),
            trapAnalysis: 'Contar mal los 4 enlaces del carbono.',
            stepByStepSolution: item.why,
            examTip: 'Puntas = $\\text{CH}_3$; centros = $\\text{CH}_2$.',
            mashalAnalogy: 'Cada carbono tiene 4 manos: las que no agarran otro carbono agarran hidrógenos.',
            goldenRule: 'Enlaces con C + Hidrógenos = 4.',
            lifelineHint: 'Cuenta los carbonos y suma los hidrógenos de cada uno.',
            bibliographicSource: 'Química Escolar Selah — Fórmulas Orgánicas'
          };
          break;
        }
        case 'QUI_CARBONILO_ACIDOS': {
          const qId = makeUid('niv-qui-carb');
          const item = pickRandom([
            { q: '¿Qué grupo funcional identifica a un **ÁCIDO CARBOXÍLICO** (como el ácido acético del vinagre)?', ans: '$-\\text{COOH}$', w: ['$-\\text{OH}$', '$-\\text{CHO}$', '$-\\text{O}-$'], why: 'El grupo $-\\text{COOH}$ identifica a los ácidos carboxílicos (-oico).' },
            { q: '¿A qué familia orgánica pertenece un compuesto con el grupo **$-\\text{CHO}$** en el extremo de la cadena?', ans: 'Aldehído', w: ['Alcohol', 'Cetona', 'Éter'], why: 'El grupo $-\\text{CHO}$ en la punta identifica a los Aldehídos (-al).' }
          ]);
          candidate = {
            id: qId, templateId: tplId, area: 'QUÍMICA ORGÁNICA', subjectId: params.subjectId,
            topicId: 'tema-niv-qui-carbonilo', topicName: 'Aldehídos, Cetonas y Ácidos',
            subtopicId: 'sub-niv-qui-carbonilo', subtopicName: '-CHO, -CO-, -COOH', conceptFamilyId: 'fam-niv-quim-grupos',
            difficultyLevel: 2, estimatedSeconds: 35, questionLatex: item.q,
            diagramImageUrl: 'svg://chem-reaction?reactants=R-COOH&products=%C3%81cido+Carbox%C3%ADlico&label=Grupo+Funcional',
            options: buildBalancedOptions(qId, { textLatex: item.ans, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: item.why }, item.w.map(t => ({ textLatex: t, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: item.why }))),
            trapAnalysis: 'Confundir $-\\text{CHO}$ (aldehído) con $-\\text{OH}$ (alcohol) o $-\\text{COOH}$ (ácido).',
            stepByStepSolution: item.why,
            examTip: '$-\\text{OH}$ Alcohol · $-\\text{CHO}$ Aldehído · $-\\text{COOH}$ Ácido.',
            mashalAnalogy: 'El grupo funcional es el escudo que define a la familia.',
            goldenRule: '$-\\text{CHO}$ Aldehído · $-\\text{CO}-$ Cetona · $-\\text{COOH}$ Ácido.',
            lifelineHint: 'Fíjate en cuántos oxígenos e hidrógenos acompañan al carbono.',
            bibliographicSource: 'Química Escolar Selah — Grupos Carbonilo'
          };
          break;
        }
        case 'QUI_ANHIDRIDOS': {
          const qId = makeUid('niv-qui-anh');
          const item = pickRandom([
            { q: '¿Cuál de estos compuestos es un **ÓXIDO ÁCIDO (Anhídrido)** formado por un No Metal + Oxígeno?', ans: '$\\text{CO}_2$ (Dióxido de carbono)', w: ['$\\text{Fe}_2\\text{O}_3$ (Óxido férrico)', '$\\text{CaO}$ (Óxido de calcio)', '$\\text{NaOH}$ (Hidróxido de sodio)'], why: 'El Carbono (C) es un No Metal unido al Oxígeno: forma el anhídrido $\\text{CO}_2$.' },
            { q: 'Cuando el Azufre con valencia $+6$ se une al Oxígeno ($-2$) y se simplifica, ¿qué anhídrido se forma?', ans: '$\\text{SO}_3$ (Anhídrido sulfúrico)', w: ['$\\text{SO}$', '$\\text{S}_2\\text{O}_6$', '$\\text{H}_2\\text{SO}_4$'], why: 'Al cruzar $+6$ y $-2$ queda $\\text{S}_2\\text{O}_6$; dividiendo entre 2 se simplifica a $\\text{SO}_3$.' }
          ]);
          candidate = {
            id: qId, templateId: tplId, area: 'NOMENCLATURA', subjectId: params.subjectId,
            topicId: 'tema-niv-qui-anhidridos', topicName: 'Óxidos Ácidos / Anhídridos',
            subtopicId: 'sub-niv-qui-anhidridos', subtopicName: 'No Metal + Oxígeno', conceptFamilyId: 'fam-niv-quim-nomenclatura',
            difficultyLevel: 2, estimatedSeconds: 40, questionLatex: item.q,
            diagramImageUrl: 'svg://chem-reaction?reactants=C%E2%81%B4%E2%81%BA+%2B+2O%C2%B2%E2%81%BB&products=CO%E2%82%82&label=Anh%C3%ADdrido',
            options: buildBalancedOptions(qId, { textLatex: item.ans, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: item.why }, item.w.map(t => ({ textLatex: t, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: item.why }))),
            trapAnalysis: 'Confundir Óxido Básico (Metal+O) con Anhídrido (No Metal+O) o no simplificar.',
            stepByStepSolution: item.why,
            examTip: 'No Metal + O = Anhídrido.',
            mashalAnalogy: 'El gas de las gaseosas ($\\text{CO}_2$) es un anhídrido.',
            goldenRule: 'No Metal + Oxígeno ($-2$) = Anhídrido.',
            lifelineHint: 'Busca el elemento que sea un NO METAL unido al oxígeno.',
            bibliographicSource: 'Química Escolar Selah — Anhídridos'
          };
          break;
        }
        case 'QUI_HIDRACIDOS': {
          const qId = makeUid('niv-qui-hidrac');
          const item = pickRandom([
            { q: '¿Cuál de estas fórmulas es un **ÁCIDO HIDRÁCIDO** (Hidrógeno + No Metal SIN oxígeno)?', ans: '$\\text{HCl}$ (Ácido clorhídrico)', w: ['$\\text{H}_2\\text{SO}_4$ (Ácido sulfúrico)', '$\\text{HNO}_3$ (Ácido nítrico)', '$\\text{NaOH}$ (Hidróxido de sodio)'], why: '$\\text{HCl}$ solo tiene Hidrógeno y Cloro, sin oxígeno: es un ácido hidrácido.' },
            { q: 'Al unir Hidrógeno ($+1$) con Azufre ($-2$), ¿qué ácido hidrácido se forma?', ans: '$\\text{H}_2\\text{S}$ (Ácido sulfhídrico)', w: ['$\\text{HS}$', '$\\text{H}_2\\text{SO}_4$', '$\\text{SO}_2$'], why: 'Se cruzan las valencias $+1$ y $-2$: $\\text{H}_2\\text{S}$.' }
          ]);
          candidate = {
            id: qId, templateId: tplId, area: 'NOMENCLATURA', subjectId: params.subjectId,
            topicId: 'tema-niv-qui-hidracidos', topicName: 'Ácidos Hidrácidos',
            subtopicId: 'sub-niv-qui-hidracidos', subtopicName: 'H + No Metal sin oxígeno', conceptFamilyId: 'fam-niv-quim-nomenclatura',
            difficultyLevel: 1, estimatedSeconds: 35, questionLatex: item.q,
            diagramImageUrl: 'svg://chem-reaction?reactants=H%E2%81%BA+%2B+Cl%E2%81%BB&products=HCl&label=%C3%81cido+Hidr%C3%A1cido',
            options: buildBalancedOptions(qId, { textLatex: item.ans, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: item.why }, item.w.map(t => ({ textLatex: t, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: item.why }))),
            trapAnalysis: 'Confundir hidrácido (sin oxígeno) con oxácido (con oxígeno).',
            stepByStepSolution: item.why,
            examTip: 'Hidrácido = H + No Metal (cero oxígenos).',
            mashalAnalogy: 'El ácido del estómago ($\\text{HCl}$) es un hidrácido.',
            goldenRule: '$\\text{H}^+$ + No Metal$^-$ = Ácido Hidrácido (-hídrico).',
            lifelineHint: 'Elige la fórmula que empieza con H y NO tiene oxígeno (O).',
            bibliographicSource: 'Química Escolar Selah — Hidrácidos'
          };
          break;
        }
        case 'QUI_SALES': {
          const qId = makeUid('niv-qui-sal');
          const item = pickRandom([
            { q: '¿Cuál de estas fórmulas es una **OXISAL** (Metal + No Metal + Oxígeno, terminada en -ato/-ito)?', ans: '$\\text{CaCO}_3$ (Carbonato de calcio)', w: ['$\\text{NaCl}$ (Cloruro de sodio)', '$\\text{HCl}$ (Ácido clorhídrico)', '$\\text{NaOH}$ (Hidróxido de sodio)'], why: '$\\text{CaCO}_3$ tiene Metal (Ca), No Metal (C) y Oxígeno (O): es una oxisal.' },
            { q: '¿Cuál de estas fórmulas es una **SAL BINARIA** (Metal + No Metal SIN oxígeno, terminada en -uro)?', ans: '$\\text{KBr}$ (Bromuro de potasio)', w: ['$\\text{KNO}_3$ (Nitrato de potasio)', '$\\text{H}_2\\text{SO}_4$ (Ácido sulfúrico)', '$\\text{KOH}$ (Hidróxido de potasio)'], why: '$\\text{KBr}$ une Metal (K) + No Metal (Br) sin oxígeno: es una sal binaria.' }
          ]);
          candidate = {
            id: qId, templateId: tplId, area: 'NOMENCLATURA', subjectId: params.subjectId,
            topicId: 'tema-niv-qui-sales', topicName: 'Sales Binarias y Oxisales',
            subtopicId: 'sub-niv-qui-sales', subtopicName: '-uro y -ito/-ato', conceptFamilyId: 'fam-niv-quim-nomenclatura',
            difficultyLevel: 2, estimatedSeconds: 35, questionLatex: item.q,
            diagramImageUrl: 'svg://chem-reaction?reactants=Na%E2%81%BA+%2B+Cl%E2%81%BB&products=NaCl&label=Sal+Binaria',
            options: buildBalancedOptions(qId, { textLatex: item.ans, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: item.why }, item.w.map(t => ({ textLatex: t, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: item.why }))),
            trapAnalysis: 'Confundir sal binaria (-uro, sin O) con oxisal (-ato/-ito, con O).',
            stepByStepSolution: item.why,
            examTip: 'Sal binaria: 2 elementos. Oxisal: 3 elementos (con O al final).',
            mashalAnalogy: 'Sal de mesa ($\\text{NaCl}$) = binaria; tiza/mármol ($\\text{CaCO}_3$) = oxisal.',
            goldenRule: 'Sal Binaria (-uro) · Oxisal (-ito / -ato).',
            lifelineHint: 'Cuenta cuántos elementos tiene la fórmula y si lleva oxígeno.',
            bibliographicSource: 'Química Escolar Selah — Sales'
          };
          break;
        }
        case 'QUI_MOLES_A_GRAMOS': {
          const qId = makeUid('niv-qui-mag');
          const comp = pickRandom([
            { name: '$\\text{H}_2\\text{O}$', M: 18, n: 2 },
            { name: '$\\text{H}_2\\text{O}$', M: 18, n: 3 },
            { name: '$\\text{CO}_2$', M: 44, n: 2 },
            { name: '$\\text{NaOH}$', M: 40, n: 3 }
          ]);
          const gramos = comp.n * comp.M;
          candidate = {
            id: qId, templateId: tplId, area: 'ESTEQUIOMETRÍA', subjectId: params.subjectId,
            topicId: 'tema-niv-qui-moles-a-gramos', topicName: 'De Moles a Gramos',
            subtopicId: 'sub-niv-qui-moles-gramos', subtopicName: 'm = n · M', conceptFamilyId: 'fam-niv-quim-moles-gramos',
            difficultyLevel: 2, estimatedSeconds: 40,
            questionLatex: `¿Cuántos gramos pesan **$n = ${comp.n}\\text{ moles}$** de ${comp.name} si su Masa Molar es $M = ${comp.M}\\text{ g/mol}$?`,
            diagramImageUrl: `svg://equation-balance?left=${comp.n}+mol+%C3%97+${comp.M}+g%2Fmol&right=${gramos}+g&hint=m+%3D+n+%C2%B7+M`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${gramos}\\text{ g}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $m = n \\cdot M = ${comp.n} \\times ${comp.M} = ${gramos}\\text{ g}$.` },
              [
                { textLatex: `$${Number((comp.M / comp.n).toFixed(1))}\\text{ g}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Dividiste en lugar de multiplicar $n \\cdot M$.' },
                { textLatex: `$${comp.M}\\text{ g}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: `${comp.M} g es solo para 1 mol; aquí tienes ${comp.n} moles.` },
                { textLatex: `$${comp.n + comp.M}\\text{ g}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'Se multiplica, no se suma.' }
              ]
            ),
            trapAnalysis: 'Dividir en lugar de multiplicar $n \\cdot M$.',
            stepByStepSolution: `1. Usamos $m = n \\cdot M$:\n$$m = ${comp.n} \\times ${comp.M} = ${gramos}\\text{ g}$$`,
            examTip: 'Moles → gramos siempre multiplica ($m = n \\cdot M$).',
            mashalAnalogy: `Si 1 mol pesa ${comp.M} g, ${comp.n} moles pesan ${comp.n} veces más.`,
            goldenRule: '$m = n \\cdot M$.',
            lifelineHint: `Multiplica ${comp.n} × ${comp.M}.`,
            bibliographicSource: 'Química Escolar Selah — Moles a Gramos'
          };
          break;
        }
        case 'QUI_MASA_MASA': {
          const qId = makeUid('niv-qui-mm');
          const molH2 = pickRandom([2, 4, 6]);
          const gH2 = molH2 * 2;
          const gH2O = molH2 * 18;
          candidate = {
            id: qId, templateId: tplId, area: 'ESTEQUIOMETRÍA', subjectId: params.subjectId,
            topicId: 'tema-niv-qui-masa-masa', topicName: 'Estequiometría Masa–Masa',
            subtopicId: 'sub-niv-qui-masa-masa', subtopicName: 'Gramo–Gramo', conceptFamilyId: 'fam-niv-quim-estequiometria',
            difficultyLevel: 3, estimatedSeconds: 65,
            questionLatex: `En la reacción $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$ ($M_{\\text{H}_2} = 2\\text{ g/mol}$, $M_{\\text{H}_2\\text{O}} = 18\\text{ g/mol}$), ¿cuántos gramos de agua ($\\text{H}_2\\text{O}$) se producen con **$${gH2}\\text{ g}$** de $\\text{H}_2$?`,
            diagramImageUrl: `svg://chem-reaction?reactants=${gH2}g+H%E2%82%82+(${molH2}mol)&products=${gH2O}g+H%E2%82%82O&label=Masa-Masa`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${gH2O}\\text{ g}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $${gH2}\\text{ g H}_2 \\div 2 = ${molH2}\\text{ mol H}_2 \\to ${molH2}\\text{ mol H}_2\\text{O} \\times 18 = ${gH2O}\\text{ g}$.` },
              [
                { textLatex: `$${gH2}\\text{ g}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'No puedes igualar gramos de $\\text{H}_2$ con gramos de $\\text{H}_2\\text{O}$ directo.' },
                { textLatex: `$${molH2}\\text{ g}$`, isCorrect: false, cognitiveTrapType: 'CONVERSION_UNIDADES', explanationLatex: `${molH2} son los MOLES, falta multiplicar por 18 g/mol para pasar a gramos.` },
                { textLatex: `$${gH2O / 2}\\text{ g}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'Revisa la proporción 2:2 (1:1 en moles).' }
              ]
            ),
            trapAnalysis: 'Comparar gramos directo sin pasar primero por moles.',
            stepByStepSolution: `1. Pasamos gramos de $\\text{H}_2$ a moles: $n = \\frac{${gH2}}{2} = ${molH2}\\text{ mol}$.\n2. Proporción $2:2$ da $${molH2}\\text{ mol}$ de $\\text{H}_2\\text{O}$.\n3. Pasamos a gramos: $m = ${molH2} \\times 18 = ${gH2O}\\text{ g}$.`,
            examTip: 'Puente obligatorio: gramos A → moles A → moles B → gramos B.',
            mashalAnalogy: 'Los moles son el idioma puente entre el peso de A y el peso de B.',
            goldenRule: '$\\text{g A} \\to \\text{mol A} \\to \\text{mol B} \\to \\text{g B}$.',
            lifelineHint: `Divide primero ${gH2} ÷ 2 para hallar los moles de H₂.`,
            bibliographicSource: 'Química Escolar Selah — Estequiometría Masa–Masa'
          };
          break;
        }
        case 'QUI_REACTIVO_LIMITANTE': {
          const qId = makeUid('niv-qui-rlim');
          const molH2 = pickRandom([2, 4]);
          const molO2 = 5;
          candidate = {
            id: qId, templateId: tplId, area: 'ESTEQUIOMETRÍA', subjectId: params.subjectId,
            topicId: 'tema-niv-qui-reactivo-limitante', topicName: 'Reactivo Limitante',
            subtopicId: 'sub-niv-qui-limitante', subtopicName: 'Limitante y Exceso', conceptFamilyId: 'fam-niv-quim-estequiometria',
            difficultyLevel: 3, estimatedSeconds: 55,
            questionLatex: `En $2\\text{H}_2 + 1\\text{O}_2 \\to 2\\text{H}_2\\text{O}$, mezclamos **$${molH2}\\text{ mol}$ de $\\text{H}_2$** y **$${molO2}\\text{ mol}$ de $\\text{O}_2$**. ¿Cuál es el **Reactivo Limitante** (el que se acaba primero)?`,
            diagramImageUrl: `svg://bar-chart?bars=H2(${molH2}/2):${molH2 / 2},O2(${molO2}/1):${molO2}&title=RECETAS+POSIBLES`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$\\text{H}_2$ (alcanza para menos recetas y se acaba primero)`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $\\text{H}_2$ alcanza para $${molH2}/2 = ${molH2 / 2}$ receta(s), mientras $\\text{O}_2$ alcanza para $${molO2}/1 = ${molO2}$.` },
              [
                { textLatex: `$\\text{O}_2$ (porque tiene coeficiente 1)`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Debes dividir moles disponibles entre coeficiente: $5/1 = 5$ sobra mucho.' },
                { textLatex: `Ninguno, ambos se acaban al mismo tiempo`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'Como dan distinto número de recetas, uno se acaba primero.' },
                { textLatex: `$\\text{H}_2\\text{O}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: '$\\text{H}_2\\text{O}$ es el producto, no un reactivo.' }
              ]
            ),
            trapAnalysis: 'Elegir el limitante solo mirando coeficientes sin dividir moles ÷ coeficiente.',
            stepByStepSolution: `1. Dividimos moles entre coeficiente:\n- $\\text{H}_2$: $${molH2} \\div 2 = ${molH2 / 2}$ receta(s).\n- $\\text{O}_2$: $${molO2} \\div 1 = ${molO2}$ recetas.\n2. El menor ($${molH2 / 2}$) indica el limitante: **$\\text{H}_2$**.`,
            examTip: 'Divide (moles disponibles ÷ coeficiente): el MENOR es el limitante.',
            mashalAnalogy: '10 panes y 3 salchichas: solo haces 3 hot dogs porque las salchichas limitan.',
            goldenRule: 'Menor cociente $(\\text{moles} / \\text{coeficiente})$ = Reactivo Limitante.',
            lifelineHint: `Divide ${molH2} ÷ 2 y compáralo con ${molO2} ÷ 1.`,
            bibliographicSource: 'Química Escolar Selah — Reactivo Limitante'
          };
          break;
        }
        case 'QUI_ACIDOS_CARBOXILICOS': {
          const qId = makeUid('niv-qui-acarb');
          const item = pickRandom([
            { q: '¿Qué grupo funcional caracteriza a los **ÁCIDOS CARBOXÍLICOS** (como el ácido acético del vinagre)?', ans: '$-\\text{COOH}$', w: ['$-\\text{OH}$', '$-\\text{CHO}$', '$-\\text{CO}-$'], why: 'El grupo carboxilo $-\\text{COOH}$ identifica a los ácidos carboxílicos (-oico).' },
            { q: '¿Qué familia orgánica se forma al unir un ácido carboxílico con un alcohol y da olor a frutas?', ans: 'Ésteres ($-\\text{COO}-$)', w: ['Alcanos', 'Éteres', 'Cetonas'], why: 'Los Ésteres ($-\\text{COO}-$) son responsables de los aromas frutales.' }
          ]);
          candidate = {
            id: qId, templateId: tplId, area: 'QUÍMICA ORGÁNICA', subjectId: params.subjectId,
            topicId: 'tema-niv-qui-acidos-carboxilicos', topicName: 'Ácidos Carboxílicos y Ésteres',
            subtopicId: 'sub-niv-qui-acidos-carb', subtopicName: '-COOH y -COO-', conceptFamilyId: 'fam-niv-quim-grupos',
            difficultyLevel: 2, estimatedSeconds: 35, questionLatex: item.q,
            diagramImageUrl: 'svg://chem-reaction?reactants=CH%E2%82%83-COOH&products=%C3%81cido+Ac%C3%A9tico&label=%C3%81cido+(-COOH)',
            options: buildBalancedOptions(qId, { textLatex: item.ans, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: item.why }, item.w.map(t => ({ textLatex: t, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: item.why }))),
            trapAnalysis: 'Confundir $-\\text{COOH}$ (2 oxígenos) con $-\\text{CHO}$ (1 oxígeno).',
            stepByStepSolution: item.why,
            examTip: '$-\\text{COOH}$ = Ácido Carboxílico; $-\\text{COO}-$ = Éster.',
            mashalAnalogy: 'El ácido acético es el vinagre; los ésteres son los aromas de frutas.',
            goldenRule: '$-\\text{COOH}$ Ácido (-oico) · $-\\text{COO}-$ Éster (-oato).',
            lifelineHint: 'Cuenta si tiene 2 oxígenos juntos.',
            bibliographicSource: 'Química Escolar Selah — Ácidos Carboxílicos'
          };
          break;
        }
        case 'QUI_VOLUMEN_MOLAR': {
          const qId = makeUid('niv-qui-vmol');
          const moles = pickRandom([1, 2, 3]);
          const vol = Number((moles * 22.4).toFixed(1));
          candidate = {
            id: qId, templateId: tplId, area: 'ESTEQUIOMETRÍA', subjectId: params.subjectId,
            topicId: 'tema-niv-qui-volumen-molar', topicName: 'Volumen Molar CNPT',
            subtopicId: 'sub-niv-qui-vol-molar', subtopicName: '22.4 L/mol', conceptFamilyId: 'fam-niv-quim-estequiometria',
            difficultyLevel: 2, estimatedSeconds: 40,
            questionLatex: `En Condiciones Normales de Presión y Temperatura (CNPT), **$1\\text{ mol}$** de cualquier gas ocupa **$22.4\\text{ L}$**. ¿Qué volumen ocupan **$${moles}\\text{ mol}$** de $\\text{O}_2$?`,
            diagramImageUrl: `svg://equation-balance?left=${moles}+mol+%C3%97+22.4+L%2Fmol&right=${vol}+L&hint=Gases+en+CNPT`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${vol}\\text{ L}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $${moles} \\times 22.4 = ${vol}\\text{ L}$.` },
              [
                { textLatex: `$${Number((22.4 / moles).toFixed(1))}\\text{ L}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'Debes multiplicar moles por 22.4 L/mol, no dividir.' },
                { textLatex: `$${moles * 18}\\text{ L}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: '18 es la masa molar del agua, no el volumen molar.' },
                { textLatex: `$${Number((vol + 22.4).toFixed(1))}\\text{ L}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'Se multiplica, no se suma 22.4.' }
              ]
            ),
            trapAnalysis: 'Dividir entre 22.4 o confundir 22.4 L/mol con masa molar.',
            stepByStepSolution: `1. Fórmula en CNPT: $V = n \\times 22.4\\text{ L/mol}$.\n2. $V = ${moles} \\times 22.4 = ${vol}\\text{ L}$.`,
            examTip: 'Solo en CNPT ($0^\\circ\\text{C}$ y $1\\text{ atm}$), $1\\text{ mol} = 22.4\\text{ L}$.',
            mashalAnalogy: 'Cada "caja" de 1 mol de gas siempre infla un globo de 22.4 L en CNPT.',
            goldenRule: '$V(\\text{CNPT}) = n \\cdot 22.4\\text{ L/mol}$.',
            lifelineHint: `Multiplica ${moles} × 22.4.`,
            bibliographicSource: 'Química Escolar Selah — Volumen Molar'
          };
          break;
        }
        case 'QUI_RENDIMIENTO_PUREZA': {
          const qId = makeUid('niv-qui-rend');
          const theor = pickRandom([20, 40, 50]);
          const pct = pickRandom([60, 75, 80]);
          const real = Number(((theor * pct) / 100).toFixed(1));
          candidate = {
            id: qId, templateId: tplId, area: 'ESTEQUIOMETRÍA', subjectId: params.subjectId,
            topicId: 'tema-niv-qui-rendimiento-pureza', topicName: 'Rendimiento y Pureza',
            subtopicId: 'sub-niv-qui-rend-pureza', subtopicName: '% Rendimiento y % Pureza', conceptFamilyId: 'fam-niv-quim-estequiometria',
            difficultyLevel: 3, estimatedSeconds: 50,
            questionLatex: `En el laboratorio la teoría predice **$${theor}\\text{ g}$** de producto, pero al pesar en la balanza solo obtienes **$${real}\\text{ g}$** reales. ¿Cuál es el **porcentaje de rendimiento**?`,
            diagramImageUrl: `svg://equation-balance?left=(${real}+g+%C3%B7+${theor}+g)+%C3%97+100&right=${pct}%25&hint=Rendimiento+porcentual`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${pct}\\%$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $\\%R = \\frac{${real}}{${theor}} \\times 100 = ${pct}\\%$.` },
              [
                { textLatex: `$${Math.round((theor / real) * 100)}\\%$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'El rendimiento nunca pasa de 100%; va real ARRIBA y teórico ABAJO.' },
                { textLatex: `$${100 - pct}\\%$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: `${100 - pct}% es lo que se perdió, no lo que se obtuvo.` },
                { textLatex: `$${Math.round(pct / 2)}\\%$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Revisa la división: ${real} ÷ ${theor}.` }
              ]
            ),
            trapAnalysis: 'Invertir la fracción poniendo teórico arriba y real abajo.',
            stepByStepSolution: `1. Fórmula: $\\%R = \\frac{\\text{Masa real}}{\\text{Masa teórica}} \\times 100$.\n2. $\\%R = \\frac{${real}}{${theor}} \\times 100 = ${pct}\\%$.`,
            examTip: 'Siempre: Lo que OBTUVISTE (real) ÷ lo que ESPERABAS (teórico) × 100.',
            mashalAnalogy: 'Si la receta dice 20 empanadas pero solo salieron 16 enteras, tu rendimiento fue 80%.',
            goldenRule: '$\\%R = \\frac{\\text{Real}}{\\text{Teórico}} \\times 100$.',
            lifelineHint: `Divide ${real} entre ${theor} y multiplica por 100.`,
            bibliographicSource: 'Química Escolar Selah — Rendimiento y Pureza'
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
