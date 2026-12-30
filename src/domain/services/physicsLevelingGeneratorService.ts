/**
 * Fábrica determinística de preguntas de Nivelación de Física ($0 tokens IA)
 * con soporte completo para los 6 campos del Método Mashal, trampas cognitivas
 * etiquetadas (CONVERSION_UNIDADES, FORMULA_INVERTIDA, ERROR_SIGNO) y diagramas SVG.
 */
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { DeepSeekIngestionService } from './deepseekIngestionService';
import { buildVector2DRecipe } from './svgDiagramResolver';

export type PhysicsLevelingTemplateId =
  | 'FISICA_CONVERSION_UNIDADES_SI'
  | 'FIS_LONGITUD_CM'
  | 'FIS_TIEMPO'
  | 'FIS_TIEMPO_HORAS'
  | 'FIS_MASA_SOLO'
  | 'FIS_MASA_TONELADA'
  | 'FIS_MASA_VOLUMEN'
  | 'FIS_VOLUMEN_M3'
  | 'FIS_MASA_VS_PESO'
  | 'FIS_NOTACION_CIENTIFICA'
  | 'FIS_NOTACION_NEGATIVA'
  | 'FIS_NOTACION_DESPEJE'
  | 'FIS_VECTORES_1D_ESCALARES'
  | 'FISICA_VECTORES_RESULTANTE'
  | 'FIS_VECTORES_COMPONENTES'
  | 'FIS_VECTORES_SUMA_ANALITICA'
  | 'FIS_DISTANCIA_DESPLAZAMIENTO'
  | 'FIS_MRU_BASICO'
  | 'FIS_MRU_VEL_TIEMPO'
  | 'FISICA_MRU_CONVERSION'
  | 'FIS_ACEL_CONCEPTO'
  | 'FISICA_MRUV_ACELERACION'
  | 'FIS_MRUV_DISTANCIA'
  | 'FIS_MRUV_FRENADO'
  | 'FISICA_CAIDA_LIBRE'
  | 'FIS_TIRO_VERTICAL_PARABOLICO'
  | 'FIS_TIRO_ALTURA'
  | 'FIS_TIRO_PARABOLICO'
  | 'FIS_PARABOLICO_OBLICUO'
  | 'FISICA_ESTATICA_EQUILIBRIO'
  | 'FISICA_DINAMICA_NEWTON'
  | 'FIS_ROZAMIENTO_FRICCION'
  | 'FIS_PLANO_INCLINADO'
  | 'FIS_TRABAJO_POTENCIA'
  | 'FIS_POTENCIA_MEC'
  | 'FISICA_TRABAJO_ENERGIA'
  | 'FIS_CONSERVACION_ENERGIA'
  | 'FIS_DENSIDAD_PRESION_SOLIDA'
  | 'FIS_PRESION_SOLIDA'
  | 'FISICA_HIDROSTATICA_PRESION'
  | 'FIS_PASCAL_ARQUIMEDES'
  | 'FISICA_TERMODINAMICA_CALOR'
  | 'FIS_CALOR_SENSIBLE'
  | 'FIS_GASES_IDEALES'
  | 'FIS_ELECTROSTATICA_COULOMB'
  | 'FISICA_LEY_DE_OHM'
  | 'FIS_CIRCUITOS_SERIE_PARALELO'
  | 'FIS_POTENCIA_ELEC_OPTICA'
  | 'FIS_ONDAS_SONIDO'
  | 'FIS_ONDAS_OPTICA';

export type PhysicsLevelingArea =
  | 'MAGNITUDES'
  | 'VECTORES'
  | 'CINEMÁTICA'
  | 'ESTÁTICA'
  | 'DINÁMICA'
  | 'ENERGÍA'
  | 'FLUIDOS'
  | 'TERMODINÁMICA'
  | 'ELECTRICIDAD'
  | 'ÓPTICA';

export interface PhysicsTemplateDefinition {
  readonly id: PhysicsLevelingTemplateId;
  readonly area: PhysicsLevelingArea;
  readonly topicId: string;
  readonly topicName: string;
  readonly subtopicId: string;
  readonly subtopicName: string;
  readonly conceptFamilyId: string;
  readonly label: string;
}

export interface GeneratedPhysicsOption {
  readonly id: string;
  readonly label: 'A' | 'B' | 'C' | 'D';
  readonly textLatex: string;
  readonly isCorrect: boolean;
  readonly cognitiveTrapType: string;
  readonly explanationLatex: string;
}

export interface GeneratedPhysicsLevelingQuestion {
  readonly id: string;
  readonly templateId: PhysicsLevelingTemplateId;
  readonly area: PhysicsLevelingArea;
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
  readonly options: ReadonlyArray<GeneratedPhysicsOption>;
  readonly trapAnalysis: string;
  readonly stepByStepSolution: string;
  readonly examTip: string;
  readonly mashalAnalogy: string;
  readonly goldenRule: string;
  readonly lifelineHint: string;
  readonly bibliographicSource: string;
}

export const PHYSICS_LEVELING_TEMPLATES: ReadonlyArray<PhysicsTemplateDefinition> = [
  {
    id: 'FISICA_CONVERSION_UNIDADES_SI',
    area: 'MAGNITUDES',
    topicId: 'tema-niv-fis-magnitudes',
    topicName: 'Magnitudes y Conversión de Unidades (SI)',
    subtopicId: 'sub-niv-fis-unidades-si',
    subtopicName: 'Factores de Conversión de Longitud, Masa y Tiempo',
    conceptFamilyId: 'fam-niv-fis-unidades-si',
    label: 'Magnitudes · Conversión de Unidades SI'
  },
  {
    id: 'FISICA_VECTORES_RESULTANTE',
    area: 'VECTORES',
    topicId: 'tema-niv-fis-vectores',
    topicName: 'Análisis Vectorial',
    subtopicId: 'sub-niv-fis-resultante-2d',
    subtopicName: 'Módulo de Vector Resultante 2D (SVG)',
    conceptFamilyId: 'fam-niv-fis-vectores-2d',
    label: 'Vectores · Resultante 2D (SVG)'
  },
  {
    id: 'FISICA_MRU_CONVERSION',
    area: 'CINEMÁTICA',
    topicId: 'tema-niv-fis-cinematica',
    topicName: 'Cinemática (MRU y MRUV)',
    subtopicId: 'sub-niv-fis-mru-unidades',
    subtopicName: 'MRU y Conversión km/h ↔ m/s',
    conceptFamilyId: 'fam-niv-fis-mru',
    label: 'Cinemática · MRU y km/h → m/s'
  },
  {
    id: 'FISICA_MRUV_ACELERACION',
    area: 'CINEMÁTICA',
    topicId: 'tema-niv-fis-cinematica',
    topicName: 'Cinemática (MRU y MRUV)',
    subtopicId: 'sub-niv-fis-mruv-aceleracion',
    subtopicName: 'MRUV: Velocidad Final y Distancia',
    conceptFamilyId: 'fam-niv-fis-mruv',
    label: 'Cinemática · MRUV Acelerado'
  },
  {
    id: 'FISICA_CAIDA_LIBRE',
    area: 'CINEMÁTICA',
    topicId: 'tema-niv-fis-caida-libre',
    topicName: 'Caída Libre y Tiro Vertical',
    subtopicId: 'sub-niv-fis-caida-g10',
    subtopicName: 'Caída Libre y Tiempo de Vuelo (g = 10 m/s²)',
    conceptFamilyId: 'fam-niv-fis-caida-libre',
    label: 'Cinemática · Caída Libre (g=10)'
  },
  {
    id: 'FISICA_DINAMICA_NEWTON',
    area: 'DINÁMICA',
    topicId: 'tema-niv-fis-dinamica',
    topicName: 'Dinámica y Leyes de Newton',
    subtopicId: 'sub-niv-fis-segunda-ley',
    subtopicName: 'Segunda Ley de Newton (F = m·a)',
    conceptFamilyId: 'fam-niv-fis-newton',
    label: 'Dinámica · 2da Ley de Newton'
  },
  {
    id: 'FISICA_TRABAJO_ENERGIA',
    area: 'ENERGÍA',
    topicId: 'tema-niv-fis-energia',
    topicName: 'Trabajo, Potencia y Energía',
    subtopicId: 'sub-niv-fis-ec-ep',
    subtopicName: 'Energía Cinética y Potencial',
    conceptFamilyId: 'fam-niv-fis-energia',
    label: 'Energía · Cinética y Potencial'
  },
  {
    id: 'FISICA_ESTATICA_EQUILIBRIO',
    area: 'ESTÁTICA',
    topicId: 'tema-niv-fis-estatica',
    topicName: 'Estática y Equilibrio de Fuerzas',
    subtopicId: 'sub-niv-fis-equilibrio-fuerzas',
    subtopicName: 'Primera Condición de Equilibrio (ΣF = 0)',
    conceptFamilyId: 'fam-niv-fis-estatica',
    label: 'Estática · Equilibrio de Fuerzas y Peso'
  },
  {
    id: 'FISICA_HIDROSTATICA_PRESION',
    area: 'FLUIDOS',
    topicId: 'tema-niv-fis-fluidos',
    topicName: 'Hidrostática y Presión',
    subtopicId: 'sub-niv-fis-presion-hidrostatica',
    subtopicName: 'Presión Hidrostática (P = ρ·g·h)',
    conceptFamilyId: 'fam-niv-fis-hidrostatica',
    label: 'Fluidos · Presión Hidrostática (P = ρgh)'
  },
  {
    id: 'FISICA_TERMODINAMICA_CALOR',
    area: 'TERMODINÁMICA',
    topicId: 'tema-niv-fis-termodinamica',
    topicName: 'Temperatura y Calorimetría',
    subtopicId: 'sub-niv-fis-escalas-termicas',
    subtopicName: 'Escalas Térmicas (°C ↔ K ↔ °F)',
    conceptFamilyId: 'fam-niv-fis-escalas-termicas',
    label: 'Termodinámica · Escalas Térmicas (°C/K/°F)'
  },
  {
    id: 'FISICA_LEY_DE_OHM',
    area: 'ELECTRICIDAD',
    topicId: 'tema-niv-fis-electricidad',
    topicName: 'Electrodinámica Básica',
    subtopicId: 'sub-niv-fis-ley-ohm',
    subtopicName: 'Ley de Ohm (V = I·R) y Potencia',
    conceptFamilyId: 'fam-niv-fis-ohm',
    label: 'Electricidad · Ley de Ohm'
  },
  {
    id: 'FIS_NOTACION_DESPEJE',
    area: 'MAGNITUDES',
    topicId: 'tema-niv-fis-notacion-despeje',
    topicName: 'Notación Científica y Despeje de Fórmulas',
    subtopicId: 'sub-niv-fis-notacion-despeje',
    subtopicName: 'Potencias de 10 y Despeje de Variables',
    conceptFamilyId: 'fam-niv-fis-notacion-despeje',
    label: 'Magnitudes · Notación Científica y Despeje'
  },
  {
    id: 'FIS_VECTORES_SUMA_ANALITICA',
    area: 'VECTORES',
    topicId: 'tema-niv-fis-vec-suma-analitica',
    topicName: 'Suma de Vectores por Componentes',
    subtopicId: 'sub-niv-fis-vec-suma-analitica',
    subtopicName: 'Resultante por Descomposición X e Y',
    conceptFamilyId: 'fam-niv-fis-vec-suma-analitica',
    label: 'Vectores · Suma por Componentes'
  },
  {
    id: 'FIS_TIRO_PARABOLICO',
    area: 'CINEMÁTICA',
    topicId: 'tema-niv-fis-parabolico',
    topicName: 'Movimiento Parabólico',
    subtopicId: 'sub-niv-fis-parabolico',
    subtopicName: 'Tiro Horizontal y Oblicuo',
    conceptFamilyId: 'fam-niv-fis-parabolico',
    label: 'Cinemática · Movimiento Parabólico'
  },
  {
    id: 'FIS_PLANO_INCLINADO',
    area: 'DINÁMICA',
    topicId: 'tema-niv-fis-plano-inclinado',
    topicName: 'Plano Inclinado',
    subtopicId: 'sub-niv-fis-plano-inclinado',
    subtopicName: 'Descomposición del Peso en Rampas',
    conceptFamilyId: 'fam-niv-fis-plano-inclinado',
    label: 'Dinámica · Plano Inclinado'
  },
  {
    id: 'FIS_GASES_IDEALES',
    area: 'TERMODINÁMICA',
    topicId: 'tema-niv-fis-gases-ideales',
    topicName: 'Leyes de los Gases Ideales',
    subtopicId: 'sub-niv-fis-gases-ideales',
    subtopicName: 'Boyle, Charles y Ley Combinada',
    conceptFamilyId: 'fam-niv-fis-gases-ideales',
    label: 'Termodinámica · Gases Ideales'
  },
  {
    id: 'FIS_ONDAS_OPTICA',
    area: 'ÓPTICA',
    topicId: 'tema-niv-fis-ondas-optica',
    topicName: 'Ondas, Sonido y Óptica Geométrica',
    subtopicId: 'sub-niv-fis-ondas-optica',
    subtopicName: 'Velocidad de Onda y Ley de Reflexión',
    conceptFamilyId: 'fam-niv-fis-ondas-optica',
    label: 'Óptica · Ondas y Reflexión'
  },
  {
    id: 'FIS_MASA_VOLUMEN',
    area: 'MAGNITUDES',
    topicId: 'tema-niv-fis-masa-volumen',
    topicName: 'Unidades de Masa y Volumen',
    subtopicId: 'sub-niv-fis-masa-volumen',
    subtopicName: 'Conversión kg ↔ g y L ↔ cm³',
    conceptFamilyId: 'fam-niv-fis-masa-volumen',
    label: 'Magnitudes · Masa y Volumen'
  },
  {
    id: 'FIS_MASA_VS_PESO',
    area: 'MAGNITUDES',
    topicId: 'tema-niv-fis-masa-vs-peso',
    topicName: 'Masa vs. Peso (Tierra y Luna)',
    subtopicId: 'sub-niv-fis-masa-vs-peso',
    subtopicName: 'Diferencia entre kg y Newtons',
    conceptFamilyId: 'fam-niv-fis-masa-vs-peso',
    label: 'Magnitudes · Masa vs. Peso'
  },
  {
    id: 'FIS_NOTACION_CIENTIFICA',
    area: 'MAGNITUDES',
    topicId: 'tema-niv-fis-notacion-cientifica',
    topicName: 'Notación Científica',
    subtopicId: 'sub-niv-fis-notacion-cientifica',
    subtopicName: 'Potencias de 10 Positivas y Negativas',
    conceptFamilyId: 'fam-niv-fis-notacion-cientifica',
    label: 'Magnitudes · Notación Científica'
  },
  {
    id: 'FIS_PRESION_SOLIDA',
    area: 'FLUIDOS',
    topicId: 'tema-niv-fis-presion-solida',
    topicName: 'Presión en Sólidos (P = F/A)',
    subtopicId: 'sub-niv-fis-presion-solida',
    subtopicName: 'Fuerza por Unidad de Área',
    conceptFamilyId: 'fam-niv-fis-presion-solida',
    label: 'Fluidos · Presión en Sólidos'
  },
  {
    id: 'FIS_TIEMPO',
    area: 'MAGNITUDES',
    topicId: 'tema-niv-fis-tiempo',
    topicName: 'Unidades de Tiempo (Base 60)',
    subtopicId: 'sub-niv-fis-tiempo',
    subtopicName: 'Conversión h ↔ min ↔ s',
    conceptFamilyId: 'fam-niv-fis-tiempo',
    label: 'Magnitudes · Tiempo (Base 60)'
  },
  {
    id: 'FIS_MASA_SOLO',
    area: 'MAGNITUDES',
    topicId: 'tema-niv-fis-masa',
    topicName: 'Unidades de Masa (kg, g, t)',
    subtopicId: 'sub-niv-fis-masa',
    subtopicName: 'Conversión kg ↔ g',
    conceptFamilyId: 'fam-niv-fis-masa',
    label: 'Magnitudes · Masa'
  },
  {
    id: 'FIS_MRU_BASICO',
    area: 'CINEMÁTICA',
    topicId: 'tema-niv-fis-mru-basico',
    topicName: 'MRU Básico (d = v · t)',
    subtopicId: 'sub-niv-fis-mru-basico',
    subtopicName: 'Triángulo d-v-t sin conversiones',
    conceptFamilyId: 'fam-niv-fis-mru-basico',
    label: 'Cinemática · MRU Básico'
  },
  {
    id: 'FIS_ACEL_CONCEPTO',
    area: 'CINEMÁTICA',
    topicId: 'tema-niv-fis-acel-concepto',
    topicName: 'Concepto de Aceleración',
    subtopicId: 'sub-niv-fis-acel-concepto',
    subtopicName: 'a = (vf - v0) / t',
    conceptFamilyId: 'fam-niv-fis-acel-concepto',
    label: 'Cinemática · Concepto de Aceleración'
  },
  {
    id: 'FIS_MRUV_FRENADO',
    area: 'CINEMÁTICA',
    topicId: 'tema-niv-fis-mruv-frenado',
    topicName: 'MRUV: Frenado y Desaceleración',
    subtopicId: 'sub-niv-fis-mruv-frenado',
    subtopicName: 'Tiempo de frenado hasta vf = 0',
    conceptFamilyId: 'fam-niv-fis-mruv-frenado',
    label: 'Cinemática · MRUV Frenado'
  },
  {
    id: 'FIS_ONDAS_SONIDO',
    area: 'ÓPTICA',
    topicId: 'tema-niv-fis-ondas',
    topicName: 'Ondas y Sonido (v = λ · f)',
    subtopicId: 'sub-niv-fis-ondas',
    subtopicName: 'Longitud de Onda y Frecuencia',
    conceptFamilyId: 'fam-niv-fis-ondas',
    label: 'Ondas · Velocidad de Onda'
  },
  {
    id: 'FIS_LONGITUD_CM',
    area: 'MAGNITUDES',
    topicId: 'tema-niv-fis-longitud-cm',
    topicName: 'Longitud: Metros, Centímetros y Milímetros',
    subtopicId: 'sub-niv-fis-longitud-cm',
    subtopicName: 'Conversión m ↔ cm ↔ mm',
    conceptFamilyId: 'fam-niv-fis-unidades',
    label: 'Magnitudes · Metros y Centímetros'
  },
  {
    id: 'FIS_TIEMPO_HORAS',
    area: 'MAGNITUDES',
    topicId: 'tema-niv-fis-tiempo-horas',
    topicName: 'Tiempo: Horas a Segundos',
    subtopicId: 'sub-niv-fis-tiempo-horas',
    subtopicName: 'Conversión 1 h = 3600 s',
    conceptFamilyId: 'fam-niv-fis-tiempo',
    label: 'Magnitudes · Horas a Segundos'
  },
  {
    id: 'FIS_MASA_TONELADA',
    area: 'MAGNITUDES',
    topicId: 'tema-niv-fis-masa-tonelada',
    topicName: 'Masa Grande: Toneladas',
    subtopicId: 'sub-niv-fis-masa-tonelada',
    subtopicName: 'Conversión 1 t = 1000 kg',
    conceptFamilyId: 'fam-niv-fis-masa',
    label: 'Magnitudes · Toneladas a kg'
  },
  {
    id: 'FIS_VOLUMEN_M3',
    area: 'MAGNITUDES',
    topicId: 'tema-niv-fis-volumen-m3',
    topicName: 'Volumen Grande: Metros Cúbicos',
    subtopicId: 'sub-niv-fis-volumen-m3',
    subtopicName: 'Conversión 1 m³ = 1000 L',
    conceptFamilyId: 'fam-niv-fis-masa',
    label: 'Magnitudes · m³ a Litros'
  },
  {
    id: 'FIS_NOTACION_NEGATIVA',
    area: 'MAGNITUDES',
    topicId: 'tema-niv-fis-notacion-negativa',
    topicName: 'Notación Científica Negativa',
    subtopicId: 'sub-niv-fis-notacion-negativa',
    subtopicName: 'Números Diminutos (10⁻ⁿ)',
    conceptFamilyId: 'fam-niv-fis-notacion-cientifica',
    label: 'Magnitudes · Notación Negativa'
  },
  {
    id: 'FIS_MRU_VEL_TIEMPO',
    area: 'CINEMÁTICA',
    topicId: 'tema-niv-fis-mru-velocidad-tiempo',
    topicName: 'MRU: Calcular Velocidad y Tiempo',
    subtopicId: 'sub-niv-fis-mru-vel-tiempo',
    subtopicName: 'v = d/t y t = d/v',
    conceptFamilyId: 'fam-niv-fis-mru-basico',
    label: 'Cinemática · MRU Velocidad y Tiempo'
  },
  {
    id: 'FIS_MRUV_DISTANCIA',
    area: 'CINEMÁTICA',
    topicId: 'tema-niv-fis-mruv-distancia',
    topicName: 'MRUV: Distancia Acelerada',
    subtopicId: 'sub-niv-fis-mruv-distancia',
    subtopicName: 'd = ½·a·t²',
    conceptFamilyId: 'fam-niv-fis-mruv',
    label: 'Cinemática · MRUV Distancia'
  },
  {
    id: 'FIS_TIRO_ALTURA',
    area: 'CINEMÁTICA',
    topicId: 'tema-niv-fis-tiro-altura',
    topicName: 'Tiro Vertical: Altura Máxima',
    subtopicId: 'sub-niv-fis-tiro-altura',
    subtopicName: 'h máx = v₀² / 2g',
    conceptFamilyId: 'fam-niv-fis-tiro-vert',
    label: 'Cinemática · Tiro Vertical Altura Máx'
  },
  {
    id: 'FIS_PARABOLICO_OBLICUO',
    area: 'CINEMÁTICA',
    topicId: 'tema-niv-fis-parabolico-oblicuo',
    topicName: 'Tiro Parabólico Oblicuo',
    subtopicId: 'sub-niv-fis-parabolico-oblicuo',
    subtopicName: 'Componentes vx y vy',
    conceptFamilyId: 'fam-niv-fis-parabolico',
    label: 'Cinemática · Parabólico Oblicuo'
  },
  {
    id: 'FIS_POTENCIA_MEC',
    area: 'ENERGÍA',
    topicId: 'tema-niv-fis-potencia-mec',
    topicName: 'Potencia Mecánica (P = W/t)',
    subtopicId: 'sub-niv-fis-potencia-mec',
    subtopicName: 'Rapidez de trabajo en Watts',
    conceptFamilyId: 'fam-niv-fis-energia',
    label: 'Energía · Potencia Mecánica'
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
): ReadonlyArray<GeneratedPhysicsOption> {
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

function generateVectorsQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedPhysicsLevelingQuestion {
  const tpl = PHYSICS_LEVELING_TEMPLATES[0];
  const id = makeUid('q-niv-fis-vec');
  const triples =
    difficulty === 1
      ? [
          { fx: 3, fy: 4, r: 5 },
          { fx: 6, fy: 8, r: 10 },
          { fx: 8, fy: 6, r: 10 }
        ]
      : [
          { fx: 5, fy: 12, r: 13 },
          { fx: 9, fy: 12, r: 15 },
          { fx: 8, fy: 15, r: 17 }
        ];
  const t = pickRandom(triples);
  const diagram = buildVector2DRecipe(t.fx, t.fy, 'R = ?');

  const options = buildBalancedOptions(
    id,
    {
      textLatex: `$${t.r}\\text{ N}$`,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: $R = \\sqrt{${t.fx}^2 + ${t.fy}^2} = \\sqrt{${t.fx * t.fx} + ${t.fy * t.fy}} = \\sqrt{${t.r * t.r}} = ${t.r}\\text{ N}$.`
    },
    [
      {
        textLatex: `$${t.fx + t.fy}\\text{ N}$`,
        isCorrect: false,
        cognitiveTrapType: 'CONCEPTO_CRUZADO',
        explanationLatex: 'Trampa clásica: sumaste las fuerzas como escalares ($F_x + F_y$), pero al formar $90^\\circ$ debes aplicar Pitágoras.'
      },
      {
        textLatex: `$${t.r * t.r}\\text{ N}$`,
        isCorrect: false,
        cognitiveTrapType: 'LECTURA_APRESURADA',
        explanationLatex: 'Elevaste al cuadrado y sumaste bien, pero olvidaste sacar la raíz cuadrada final.'
      },
      {
        textLatex: `$${Math.abs(t.fy - t.fx) || t.r + 2}\\text{ N}$`,
        isCorrect: false,
        cognitiveTrapType: 'ERROR_SIGNO',
        explanationLatex: 'Restaste las componentes como si fueran vectores opuestos ($180^\\circ$), no perpendiculares ($90^\\circ$).'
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
    questionLatex: `Dos fuerzas perpendiculares de $F_x = ${t.fx}\\text{ N}$ y $F_y = ${t.fy}\\text{ N}$ actúan sobre un bloque como muestra la figura. ¿Cuál es el módulo de la fuerza resultante $R$?`,
    diagramImageUrl: diagram,
    options,
    trapAnalysis:
      'El 55% de los errores en vectores perpendiculares ocurren por sumar directamente $F_x + F_y$ o por olvidar la raíz cuadrada final.',
    stepByStepSolution: `1. Como los vectores forman $90^\\circ$, aplicamos $R = \\sqrt{F_x^2 + F_y^2}$.\n2. $R = \\sqrt{${t.fx}^2 + ${t.fy}^2} = \\sqrt{${t.fx * t.fx} + ${t.fy * t.fy}} = \\sqrt{${t.r * t.r}} = ${t.r}\\text{ N}$.`,
    examTip: 'Memoriza los triángulos notables de examen: $(3,4,5)$, $(6,8,10)$, $(5,12,13)$ y $(8,15,17)$ para resolver en 10 segundos sin calculadora.',
    mashalAnalogy:
      'Si caminas 3 cuadras al Este y 4 al Norte, la distancia en línea recta no es 7 cuadras sino la diagonal: 5 cuadras.',
    goldenRule: 'Para vectores perpendiculares ($90^\\circ$): $R = \\sqrt{F_x^2 + F_y^2}$.',
    lifelineHint: `Eleva al cuadrado $${t.fx}$ y $${t.fy}$, súmalos y saca la raíz cuadrada.`,
    bibliographicSource: 'Fábrica Nivelación Física Selah — Vectores'
  };
}

function generateMruQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedPhysicsLevelingQuestion {
  const tpl = PHYSICS_LEVELING_TEMPLATES[1];
  const id = makeUid('q-niv-fis-mru');

  const speedPairs = [
    { kmh: 36, ms: 10 },
    { kmh: 54, ms: 15 },
    { kmh: 72, ms: 20 },
    { kmh: 90, ms: 25 },
    { kmh: 108, ms: 30 }
  ];
  const sp = pickRandom(speedPairs);
  const timeS = difficulty === 1 ? pickRandom([4, 5, 6, 8]) : pickRandom([10, 12, 15, 20]);
  const distM = sp.ms * timeS;
  const trapNoConv = sp.kmh * timeS;

  const options = buildBalancedOptions(
    id,
    {
      textLatex: `$${distM}\\text{ m}$`,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: $${sp.kmh}\\text{ km/h} \\div 3.6 = ${sp.ms}\\text{ m/s}$, luego $d = ${sp.ms} \\times ${timeS} = ${distM}\\text{ m}$.`
    },
    [
      {
        textLatex: `$${trapNoConv}\\text{ m}$`,
        isCorrect: false,
        cognitiveTrapType: 'CONVERSION_UNIDADES',
        explanationLatex: '¡Trampa clásica de unidades! Multiplicaste $\\text{km/h}$ directamente por segundos sin convertir a $\\text{m/s}$.'
      },
      {
        textLatex: `$${Number((sp.ms / timeS).toFixed(2))}\\text{ m}$`,
        isCorrect: false,
        cognitiveTrapType: 'FORMULA_INVERTIDA',
        explanationLatex: 'Dividiste velocidad entre tiempo en lugar de multiplicar $d = v \\cdot t$.'
      },
      {
        textLatex: `$${distM + sp.ms}\\text{ m}$`,
        isCorrect: false,
        cognitiveTrapType: 'ERROR_ARITMETICO',
        explanationLatex: 'Revisa el producto final $v \\cdot t$.'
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
    questionLatex: `Un bus viaja con rapidez constante de $${sp.kmh}\\text{ km/h}$ en línea recta (MRU). ¿Qué distancia en **metros** recorre en $${timeS}\\text{ segundos}$?`,
    options,
    trapAnalysis:
      'La trampa #1 en MRU es mezclar km/h con segundos: el estudiante multiplica directo sin convertir primero a m/s.',
    stepByStepSolution: `1. Convertimos a m/s dividiendo entre $3.6$: $v = \\frac{${sp.kmh}}{3.6} = ${sp.ms}\\text{ m/s}$.\n2. Aplicamos MRU: $d = v \\cdot t = ${sp.ms}\\text{ m/s} \\times ${timeS}\\text{ s} = ${distM}\\text{ m}$.`,
    examTip: 'Memoriza los múltiplos de 18: $36\\text{ km/h}=10\\text{ m/s}$, $72\\text{ km/h}=20\\text{ m/s}$, $108\\text{ km/h}=30\\text{ m/s}$.',
    mashalAnalogy:
      'No puedes sumar dólares con bolivianos sin cambiarlos primero; igual en Física, no mezcles km/h con segundos.',
    goldenRule: 'De $\\text{km/h}$ a $\\text{m/s}$ divide entre $3.6$; luego aplica $d = v \\cdot t$.',
    lifelineHint: `Primero divide $${sp.kmh}$ entre $3.6$ (o multiplica por $\\frac{5}{18}$) para pasarlo a m/s.`,
    bibliographicSource: 'Fábrica Nivelación Física Selah — MRU'
  };
}

function generateMruvQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedPhysicsLevelingQuestion {
  const tpl = PHYSICS_LEVELING_TEMPLATES[2];
  const id = makeUid('q-niv-fis-mruv');

  if (difficulty === 1) {
    const v0 = pickRandom([0, 4, 6, 10]);
    const a = pickRandom([2, 3, 4, 5]);
    const t = pickRandom([3, 4, 5, 6]);
    const vf = v0 + a * t;

    const options = buildBalancedOptions(
      id,
      {
        textLatex: `$${vf}\\text{ m/s}$`,
        isCorrect: true,
        cognitiveTrapType: 'NINGUNA',
        explanationLatex: `Correcto: $v_f = v_0 + a \\cdot t = ${v0} + ${a}(${t}) = ${vf}\\text{ m/s}$.`
      },
      [
        {
          textLatex: `$${a * t === vf ? vf + a : a * t}\\text{ m/s}$`,
          isCorrect: false,
          cognitiveTrapType: 'LECTURA_APRESURADA',
          explanationLatex: 'Olvidaste sumar la velocidad inicial $v_0$.'
        },
        {
          textLatex: `$${v0 + a + t}\\text{ m/s}$`,
          isCorrect: false,
          cognitiveTrapType: 'FORMULA_INVERTIDA',
          explanationLatex: 'Sumaste aceleración y tiempo en vez de multiplicarlos ($a \\cdot t$).'
        },
        {
          textLatex: `$${Math.max(1, v0 + Math.round((a * t * t) / 2))}\\text{ m/s}$`,
          isCorrect: false,
          cognitiveTrapType: 'CONCEPTO_CRUZADO',
          explanationLatex: 'Aplicaste la fórmula de distancia en lugar de la fórmula de velocidad final.'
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
      questionLatex: `Un móvil parte con velocidad inicial $v_0 = ${v0}\\text{ m/s}$ y acelera uniformemente a razón de $a = ${a}\\text{ m/s}^2$ durante $t = ${t}\\text{ s}$. ¿Cuál es su velocidad final $v_f$?`,
      options,
      trapAnalysis:
        'Un fallo habitual es olvidar sumar $v_0$ cuando el móvil no parte del reposo o confundir la ecuación de velocidad con la de distancia.',
      stepByStepSolution: `1. Usamos $v_f = v_0 + a \\cdot t$.\n2. Sustituimos: $v_f = ${v0} + (${a})(${t}) = ${v0} + ${a * t} = ${vf}\\text{ m/s}$.`,
      examTip: 'La aceleración indica cuántos m/s gana la velocidad CADA segundo.',
      mashalAnalogy:
        'Si empiezas con Bs 10 en el bolsillo y ahorras Bs 3 cada día durante 5 días, al final tienes $10 + 3\\times 5 = 25$.',
      goldenRule: 'MRUV: $v_f = v_0 + a \\cdot t$.',
      lifelineHint: `Multiplica la aceleración ($${a}$) por el tiempo ($${t}$) y súmale $v_0 = ${v0}$.`,
      bibliographicSource: 'Fábrica Nivelación Física Selah — MRUV'
    };
  }

  // Distancia partiendo del reposo: d = 0.5 * a * t^2
  const a = pickRandom([2, 4, 6, 8]);
  const t = pickRandom([3, 4, 5, 6]);
  const dist = (a * t * t) / 2;
  const trapNoHalf = a * t * t;
  const trapNoSquare = (a * t) / 2;

  const options = buildBalancedOptions(
    id,
    {
      textLatex: `$${dist}\\text{ m}$`,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: como $v_0 = 0$, $d = \\frac{1}{2} a t^2 = \\frac{1}{2}(${a})(${t}^2) = ${dist}\\text{ m}$.`
    },
    [
      {
        textLatex: `$${trapNoHalf}\\text{ m}$`,
        isCorrect: false,
        cognitiveTrapType: 'FORMULA_INVERTIDA',
        explanationLatex: 'Trampa clásica: olvidaste el factor $\\frac{1}{2}$ en $d = \\frac{1}{2}at^2$.'
      },
      {
        textLatex: `$${trapNoSquare}\\text{ m}$`,
        isCorrect: false,
        cognitiveTrapType: 'LECTURA_APRESURADA',
        explanationLatex: 'Olvidaste elevar el tiempo al cuadrado ($t^2$).'
      },
      {
        textLatex: `$${a * t}\\text{ m}$`,
        isCorrect: false,
        cognitiveTrapType: 'CONCEPTO_CRUZADO',
        explanationLatex: `$a \\cdot t = ${a * t}$ es la velocidad final (m/s), no la distancia recorrida (m).`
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
    questionLatex: `Un automóvil parte del **reposo** ($v_0 = 0$) y acelera uniformemente a $a = ${a}\\text{ m/s}^2$. ¿Qué distancia recorre en los primeros $t = ${t}\\text{ s}$?`,
    options,
    trapAnalysis:
      'Las dos trampas favoritas en MRUV son olvidar el factor 1/2 o calcular la velocidad final ($a\\cdot t$) en vez de la distancia.',
    stepByStepSolution: `1. Como parte del reposo ($v_0 = 0$), la distancia es $d = \\frac{1}{2} a t^2$.\n2. $d = \\frac{1}{2}(${a})(${t}^2) = ${a / 2} \\times ${t * t} = ${dist}\\text{ m}$.`,
    examTip: 'Cuando el enunciado dice "parte del reposo", tacha inmediatamente $v_0 t = 0$.',
    mashalAnalogy:
      'Como la velocidad empieza en 0 y crece en triángulo, la distancia es el área de ese triángulo: $\\frac{\\text{base} \\times \\text{altura}}{2} = \\frac{t \\cdot (at)}{2} = \\frac{1}{2}at^2$.',
    goldenRule: 'Desde el reposo: $d = \\frac{1}{2} a t^2$.',
    lifelineHint: `Eleva $t=${t}$ al cuadrado, multiplica por $a=${a}$ y divide entre $2$.`,
    bibliographicSource: 'Fábrica Nivelación Física Selah — MRUV'
  };
}

function generateFreeFallQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedPhysicsLevelingQuestion {
  const tpl = PHYSICS_LEVELING_TEMPLATES[3];
  const id = makeUid('q-niv-fis-cl');
  const g = 10;

  if (difficulty === 1) {
    const t = pickRandom([2, 3, 4, 5, 6]);
    const h = 0.5 * g * t * t;

    const options = buildBalancedOptions(
      id,
      {
        textLatex: `$${h}\\text{ m}$`,
        isCorrect: true,
        cognitiveTrapType: 'NINGUNA',
        explanationLatex: `Correcto: $h = \\frac{1}{2} g t^2 = 5(${t}^2) = 5 \\times ${t * t} = ${h}\\text{ m}$.`
      },
      [
        {
          textLatex: `$${g * t * t}\\text{ m}$`,
          isCorrect: false,
          cognitiveTrapType: 'FORMULA_INVERTIDA',
          explanationLatex: 'Olvidaste el factor $\\frac{1}{2}$ en $h = \\frac{1}{2}gt^2$.'
        },
        {
          textLatex: `$${g * t}\\text{ m}$`,
          isCorrect: false,
          cognitiveTrapType: 'CONCEPTO_CRUZADO',
          explanationLatex: `$g \\cdot t = ${g * t}\\text{ m/s}$ es la velocidad de impacto, no la altura en metros.`
        },
        {
          textLatex: `$${5 * t}\\text{ m}$`,
          isCorrect: false,
          cognitiveTrapType: 'LECTURA_APRESURADA',
          explanationLatex: 'Olvidaste elevar el tiempo al cuadrado.'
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
      questionLatex: `Se deja caer una piedra desde lo alto de un edificio y tarda $t = ${t}\\text{ s}$ en llegar al suelo. Considerando $g = 10\\text{ m/s}^2$, ¿cuál es la altura del edificio?`,
      options,
      trapAnalysis:
        'Muchos postulantes usan $h = g\\cdot t^2$ sin el $1/2$ o responden $g\\cdot t$ (velocidad) en lugar de altura.',
      stepByStepSolution: `1. Al dejarse caer, $v_0 = 0$ y $h = \\frac{1}{2} g t^2 = 5 t^2$.\n2. Sustituimos $t = ${t}$: $h = 5(${t}^2) = 5(${t * t}) = ${h}\\text{ m}$.`,
      examTip: 'Con $g = 10\\text{ m/s}^2$, el atajo de oro para caída libre desde el reposo es simplemente **$h = 5t^2$**.',
      mashalAnalogy:
        'Cada segundo que cae, la piedra va más rápido, por eso la distancia crece con el cuadrado del tiempo ($5t^2$).',
      goldenRule: 'Caída libre ($v_0=0, g=10$): $h = 5t^2$.',
      lifelineHint: `Usa el atajo $h = 5 \\cdot t^2$ con $t = ${t}$.`,
      bibliographicSource: 'Fábrica Nivelación Física Selah — Caída Libre'
    };
  }

  // Tiro vertical: tiempo de vuelo total (subida + bajada)
  const v0 = pickRandom([20, 30, 40, 50]);
  const tUp = v0 / g;
  const tTotal = 2 * tUp;

  const options = buildBalancedOptions(
    id,
    {
      textLatex: `$${tTotal}\\text{ s}$`,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: sube en $t_s = \\frac{${v0}}{10} = ${tUp}\\text{ s}$ y baja en otros $${tUp}\\text{ s}$, totalizando $t_v = ${tTotal}\\text{ s}$.`
    },
    [
      {
        textLatex: `$${tUp}\\text{ s}$`,
        isCorrect: false,
        cognitiveTrapType: 'LECTURA_APRESURADA',
        explanationLatex: `¡Trampa clásica! $${tUp}\\text{ s}$ es solo el tiempo de SUBIDA; el problema pide el tiempo total hasta volver al suelo.`
      },
      {
        textLatex: `$${v0}\\text{ s}$`,
        isCorrect: false,
        cognitiveTrapType: 'CONCEPTO_CRUZADO',
        explanationLatex: 'Olvidaste dividir entre la gravedad $g = 10\\text{ m/s}^2$.'
      },
      {
        textLatex: `$${tTotal + 2}\\text{ s}$`,
        isCorrect: false,
        cognitiveTrapType: 'ERROR_ARITMETICO',
        explanationLatex: 'Revisa $t_v = \\frac{2 v_0}{g}$.'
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
    estimatedSeconds: 50,
    questionLatex: `Se lanza una pelota verticalmente hacia arriba con rapidez inicial $v_0 = ${v0}\\text{ m/s}$ ($g = 10\\text{ m/s}^2$). ¿Cuánto tiempo permanece en el aire hasta **volver al punto de lanzamiento**?`,
    options,
    trapAnalysis:
      'La trampa #1 en tiro vertical es responder el tiempo de subida ($v_0/g$) cuando la pregunta pide el tiempo de vuelo total ($2v_0/g$).',
    stepByStepSolution: `1. Tiempo de subida: $t_s = \\frac{v_0}{g} = \\frac{${v0}}{10} = ${tUp}\\text{ s}$.\n2. Por simetría, el tiempo de bajada es igual: $t_{\\text{vuelo}} = 2 t_s = ${tTotal}\\text{ s}$.`,
    examTip: 'Lee siempre las últimas palabras: ¿pide "llegar a la altura máxima" ($v_0/g$) o "volver al suelo" ($2v_0/g$)?',
    mashalAnalogy:
      'Un viaje de ida y vuelta al mismo ritmo siempre dura el doble que la ida sola.',
    goldenRule: 'Tiempo de vuelo vertical: $t_v = \\frac{2 v_0}{g}$.',
    lifelineHint: `Calcula cuánto tarda en subir ($v_0 / 10$) y multiplícalo por 2 para incluir la bajada.`,
    bibliographicSource: 'Fábrica Nivelación Física Selah — Tiro Vertical'
  };
}

function generateNewtonQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedPhysicsLevelingQuestion {
  const tpl = PHYSICS_LEVELING_TEMPLATES[4];
  const id = makeUid('q-niv-fis-new');

  const mass = pickRandom([2, 4, 5, 8, 10]);
  const acc = pickRandom([2, 3, 4, 5]);
  const fNet = mass * acc;
  const fOpp = difficulty === 1 ? 0 : pickRandom([6, 10, 12, 15]);
  const fApplied = fNet + fOpp;

  const questionLatex =
    difficulty === 1
      ? `Sobre un bloque de masa $m = ${mass}\\text{ kg}$ en una superficie lisa actúa una fuerza horizontal de $F = ${fApplied}\\text{ N}$. ¿Qué aceleración adquiere el bloque?`
      : `Un bloque de masa $m = ${mass}\\text{ kg}$ es jalado con una fuerza de $F = ${fApplied}\\text{ N}$ mientras una fuerza de rozamiento de $f_r = ${fOpp}\\text{ N}$ se opone al movimiento. ¿Cuál es la aceleración del bloque?`;

  const trapSum = Number(((fApplied + fOpp) / mass).toFixed(1));
  const trapNoFriction = Number((fApplied / mass).toFixed(1));

  const options = buildBalancedOptions(
    id,
    {
      textLatex: `$${acc}\\text{ m/s}^2$`,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex:
        difficulty === 1
          ? `Correcto: $a = \\frac{F}{m} = \\frac{${fApplied}}{${mass}} = ${acc}\\text{ m/s}^2$.`
          : `Correcto: $F_{\\text{neta}} = ${fApplied} - ${fOpp} = ${fNet}\\text{ N}$, luego $a = \\frac{${fNet}}{${mass}} = ${acc}\\text{ m/s}^2$.`
    },
    [
      {
        textLatex: `$${difficulty === 1 ? fApplied * mass : trapNoFriction}\\text{ m/s}^2$`,
        isCorrect: false,
        cognitiveTrapType: difficulty === 1 ? 'FORMULA_INVERTIDA' : 'LECTURA_APRESURADA',
        explanationLatex:
          difficulty === 1
            ? 'Multiplicaste $F \\cdot m$ en lugar de dividir $F / m$.'
            : 'Olvidaste restar la fuerza de rozamiento antes de dividir entre la masa.'
      },
      {
        textLatex: `$${difficulty === 1 ? Number((mass / fApplied).toFixed(2)) : trapSum}\\text{ m/s}^2$`,
        isCorrect: false,
        cognitiveTrapType: difficulty === 1 ? 'FORMULA_INVERTIDA' : 'ERROR_SIGNO',
        explanationLatex:
          difficulty === 1
            ? 'Invertiste la división haciendo $m / F$ en lugar de $F / m$.'
            : 'Sumaste el rozamiento en lugar de restarlo (el rozamiento siempre se opone al movimiento).'
      },
      {
        textLatex: `$${fNet}\\text{ m/s}^2$`,
        isCorrect: false,
        cognitiveTrapType: 'CONCEPTO_CRUZADO',
        explanationLatex: `$${fNet}$ es la fuerza neta en Newtons, te faltó dividir entre la masa $m = ${mass}\\text{ kg}$.`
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
    questionLatex,
    options,
    trapAnalysis:
      'Los errores más frecuentes en Dinámica son olvidar restar el rozamiento a la fuerza aplicada o multiplicar F × m en vez de dividir.',
    stepByStepSolution:
      difficulty === 1
        ? `1. Aplicamos la Segunda Ley de Newton: $F = m \\cdot a \\Rightarrow a = \\frac{F}{m}$.\n2. $a = \\frac{${fApplied}\\text{ N}}{${mass}\\text{ kg}} = ${acc}\\text{ m/s}^2$.`
        : `1. Fuerza neta: $F_{\\text{neta}} = F - f_r = ${fApplied} - ${fOpp} = ${fNet}\\text{ N}$.\n2. Aceleración: $a = \\frac{F_{\\text{neta}}}{m} = \\frac{${fNet}}{${mass}} = ${acc}\\text{ m/s}^2$.`,
    examTip: 'Siempre dibuja mentalmente las flechas: fuerzas a favor SUMAN, rozamiento RESTA.',
    mashalAnalogy:
      'Si empujas un carrito con 30 N y el viento te frena con 10 N, la fuerza real que acelera el carrito es solo 20 N.',
    goldenRule: 'Segunda Ley de Newton: $\\sum F = m \\cdot a$.',
    lifelineHint:
      difficulty === 1
        ? `Divide la fuerza ($${fApplied}\\text{ N}$) entre la masa ($${mass}\\text{ kg}$).`
        : `Primero resta $${fApplied} - ${fOpp}$ para hallar la fuerza neta y luego divide entre $m = ${mass}\\text{ kg}$.`,
    bibliographicSource: 'Fábrica Nivelación Física Selah — Dinámica'
  };
}

function generateEnergyQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedPhysicsLevelingQuestion {
  const tpl = PHYSICS_LEVELING_TEMPLATES[5];
  const id = makeUid('q-niv-fis-ene');

  if (difficulty === 1) {
    // Energía potencial Ep = mgh
    const m = pickRandom([2, 3, 4, 5, 8]);
    const h = pickRandom([4, 5, 6, 10, 12]);
    const ep = m * 10 * h;

    const options = buildBalancedOptions(
      id,
      {
        textLatex: `$${ep}\\text{ J}$`,
        isCorrect: true,
        cognitiveTrapType: 'NINGUNA',
        explanationLatex: `Correcto: $E_p = m \\cdot g \\cdot h = ${m} \\times 10 \\times ${h} = ${ep}\\text{ J}$.`
      },
      [
        {
          textLatex: `$${m * h}\\text{ J}$`,
          isCorrect: false,
          cognitiveTrapType: 'LECTURA_APRESURADA',
          explanationLatex: 'Olvidaste multiplicar por la gravedad $g = 10\\text{ m/s}^2$.'
        },
        {
          textLatex: `$${ep / 2}\\text{ J}$`,
          isCorrect: false,
          cognitiveTrapType: 'CONCEPTO_CRUZADO',
          explanationLatex: 'Dividiste entre 2 confundiendo con la fórmula de energía cinética.'
        },
        {
          textLatex: `$${ep * 2}\\text{ J}$`,
          isCorrect: false,
          cognitiveTrapType: 'ERROR_ARITMETICO',
          explanationLatex: 'Revisa el producto $m \\cdot g \\cdot h$.'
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
      estimatedSeconds: 40,
      questionLatex: `Un objeto de masa $m = ${m}\\text{ kg}$ se encuentra a una altura de $h = ${h}\\text{ m}$ respecto al suelo ($g = 10\\text{ m/s}^2$). ¿Cuál es su energía potencial gravitatoria?`,
      options,
      trapAnalysis:
        'Los fallos comunes son olvidar multiplicar por g = 10 o meter un 1/2 que pertenece solo a la energía cinética.',
      stepByStepSolution: `1. Fórmula: $E_p = m \\cdot g \\cdot h$.\n2. $E_p = (${m}\\text{ kg})(10\\text{ m/s}^2)(${h}\\text{ m}) = ${ep}\\text{ J}$.`,
      examTip: 'Energía potencial = producto directo $mgh$ (en Joules).',
      mashalAnalogy:
        'Un tanque de agua en el techo guarda energía proporcional a cuánta agua tiene (masa) y qué tan alto está (altura).',
      goldenRule: '$E_p = m \\cdot g \\cdot h$ (en Joules).',
      lifelineHint: `Multiplica $m=${m} \\times 10 \\times h=${h}$.`,
      bibliographicSource: 'Fábrica Nivelación Física Selah — Energía'
    };
  }

  // Energía cinética Ec = 0.5 * m * v^2
  const m = pickRandom([2, 4, 6, 8]);
  const v = pickRandom([3, 4, 5, 6, 10]);
  const ec = 0.5 * m * v * v;

  const options = buildBalancedOptions(
    id,
    {
      textLatex: `$${ec}\\text{ J}$`,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: $E_c = \\frac{1}{2} m v^2 = \\frac{1}{2}(${m})(${v}^2) = ${ec}\\text{ J}$.`
    },
    [
      {
        textLatex: `$${m * v * v}\\text{ J}$`,
        isCorrect: false,
        cognitiveTrapType: 'FORMULA_INVERTIDA',
        explanationLatex: 'Olvidaste el factor $\\frac{1}{2}$ en $E_c = \\frac{1}{2}mv^2$.'
      },
      {
        textLatex: `$${0.5 * m * v}\\text{ J}$`,
        isCorrect: false,
        cognitiveTrapType: 'LECTURA_APRESURADA',
        explanationLatex: 'Olvidaste elevar la velocidad al cuadrado ($v^2$).'
      },
      {
        textLatex: `$${m * v}\\text{ J}$`,
        isCorrect: false,
        cognitiveTrapType: 'CONCEPTO_CRUZADO',
        explanationLatex: `$m \\cdot v$ es cantidad de movimiento (momento lineal), no energía cinética.`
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
    estimatedSeconds: 45,
    questionLatex: `Un cuerpo de masa $m = ${m}\\text{ kg}$ se desplaza con rapidez $v = ${v}\\text{ m/s}$. ¿Cuál es su energía cinética $E_c$?`,
    options,
    trapAnalysis:
      'El error más clásico en energía cinética es olvidar elevar la velocidad al cuadrado o confundirla con $p = m \\cdot v$.',
    stepByStepSolution: `1. Fórmula: $E_c = \\frac{1}{2} m v^2$.\n2. $E_c = \\frac{1}{2}(${m})(${v}^2) = ${m / 2} \\times ${v * v} = ${ec}\\text{ J}$.`,
    examTip: 'Saca primero la mitad de la masa ($m/2$) y multiplica por $v^2$ para evitar números grandes.',
    mashalAnalogy:
      'Si un auto duplica su velocidad, su energía de impacto se cuadruplica porque la velocidad va al cuadrado.',
    goldenRule: '$E_c = \\frac{1}{2} m v^2$.',
    lifelineHint: `Eleva $v=${v}$ al cuadrado, multiplica por $m=${m}$ y divide entre 2.`,
    bibliographicSource: 'Fábrica Nivelación Física Selah — Energía Cinética'
  };
}

function generateOhmQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedPhysicsLevelingQuestion {
  const tpl = PHYSICS_LEVELING_TEMPLATES[6];
  const id = makeUid('q-niv-fis-ohm');

  const r = pickRandom([4, 5, 6, 8, 10, 12]);
  const iAmp = pickRandom([2, 3, 4, 5]);
  const v = iAmp * r;

  if (difficulty === 1) {
    const options = buildBalancedOptions(
      id,
      {
        textLatex: `$${iAmp}\\text{ A}$`,
        isCorrect: true,
        cognitiveTrapType: 'NINGUNA',
        explanationLatex: `Correcto: $I = \\frac{V}{R} = \\frac{${v}\\text{ V}}{${r}\\,\\Omega} = ${iAmp}\\text{ A}$.`
      },
      [
        {
          textLatex: `$${v * r}\\text{ A}$`,
          isCorrect: false,
          cognitiveTrapType: 'FORMULA_INVERTIDA',
          explanationLatex: 'Multiplicaste voltaje por resistencia en lugar de dividir $V / R$.'
        },
        {
          textLatex: `$${Number((r / v).toFixed(2))}\\text{ A}$`,
          isCorrect: false,
          cognitiveTrapType: 'FORMULA_INVERTIDA',
          explanationLatex: 'Invertiste la Ley de Ohm haciendo $R / V$ en vez de $V / R$.'
        },
        {
          textLatex: `$${v - r}\\text{ A}$`,
          isCorrect: false,
          cognitiveTrapType: 'CONCEPTO_CRUZADO',
          explanationLatex: 'En la Ley de Ohm se divide $V / R$, nunca se resta.'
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
      estimatedSeconds: 40,
      questionLatex: `Se conecta una resistencia de $R = ${r}\\,\\Omega$ a una fuente de voltaje de $V = ${v}\\text{ V}$. ¿Qué intensidad de corriente $I$ circula por el circuito?`,
      options,
      trapAnalysis:
        'Muchos estudiantes invierten el triángulo de Ohm y dividen $R/V$ o multiplican $V \\cdot R$.',
      stepByStepSolution: `1. Por la Ley de Ohm: $V = I \\cdot R \\Rightarrow I = \\frac{V}{R}$.\n2. $I = \\frac{${v}\\text{ V}}{${r}\\,\\Omega} = ${iAmp}\\text{ A}$.`,
      examTip: 'Recuerda el acrónimo **VIR**: $V = I \\cdot R$ (la V siempre va arriba en el triángulo).',
      mashalAnalogy:
        'El voltaje es la presión del agua, la resistencia es qué tan angosta es la cañería y la corriente es cuánta agua pasa: más presión da más corriente, más resistencia da menos.',
      goldenRule: 'Ley de Ohm: $V = I \\cdot R \\Rightarrow I = \\frac{V}{R}$.',
      lifelineHint: `Divide el voltaje ($${v}\\text{ V}$) entre la resistencia ($${r}\\,\\Omega$).`,
      bibliographicSource: 'Fábrica Nivelación Física Selah — Electricidad'
    };
  }

  // Potencia eléctrica P = V * I (calculando primero I = V/R)
  const power = v * iAmp;
  const options = buildBalancedOptions(
    id,
    {
      textLatex: `$${power}\\text{ W}$`,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: primero $I = \\frac{${v}}{${r}} = ${iAmp}\\text{ A}$, luego $P = V \\cdot I = ${v} \\times ${iAmp} = ${power}\\text{ W}$.`
    },
    [
      {
        textLatex: `$${iAmp}\\text{ W}$`,
        isCorrect: false,
        cognitiveTrapType: 'LECTURA_APRESURADA',
        explanationLatex: `$${iAmp}$ es la corriente en Amperios ($I$), te faltó multiplicarla por el voltaje para obtener Watts.`
      },
      {
        textLatex: `$${v * r}\\text{ W}$`,
        isCorrect: false,
        cognitiveTrapType: 'FORMULA_INVERTIDA',
        explanationLatex: 'Multiplicaste $V \\cdot R$ en lugar de $V \\cdot I$ (o $V^2 / R$).'
      },
      {
        textLatex: `$${Math.round(power / 2)}\\text{ W}$`,
        isCorrect: false,
        cognitiveTrapType: 'ERROR_ARITMETICO',
        explanationLatex: 'La potencia eléctrica es $P = V \\cdot I$ (sin factor $1/2$).'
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
    questionLatex: `Una resistencia de $R = ${r}\\,\\Omega$ se conecta a una batería de $V = ${v}\\text{ V}$. ¿Qué **potencia eléctrica** $P$ disipa la resistencia?`,
    options,
    trapAnalysis:
      'Muchos postulantes se quedan en el primer paso calculando solo la corriente $I$ y olvidan multiplicar por $V$ para hallar la potencia en Watts.',
    stepByStepSolution: `1. Hallamos la corriente: $I = \\frac{V}{R} = \\frac{${v}}{${r}} = ${iAmp}\\text{ A}$.\n2. Calculamos la potencia: $P = V \\cdot I = ${v}\\text{ V} \\times ${iAmp}\\text{ A} = ${power}\\text{ W}$.`,
    examTip: 'Usa $P = V \\cdot I$ o directamente $P = \\frac{V^2}{R}$.',
    mashalAnalogy:
      'La potencia (Watts) es la intensidad de luz de un foco: depende tanto del voltaje de la red como de la corriente que consume.',
    goldenRule: 'Potencia eléctrica: $P = V \\cdot I = \\frac{V^2}{R}$.',
    lifelineHint: `Calcula primero $I = V/R = ${iAmp}\\text{ A}$ y multiplícalo por $V = ${v}\\text{ V}$.`,
    bibliographicSource: 'Fábrica Nivelación Física Selah — Potencia Eléctrica'
  };
}

export const PhysicsLevelingGeneratorService = {
  generateBatch(params: {
    readonly subjectId: string;
    readonly templates: ReadonlyArray<PhysicsLevelingTemplateId>;
    readonly count: number;
    readonly difficultyMode: '1' | '2' | '3' | '4' | '5' | 'MIXTO' | 'OFICIAL_3_5' | 'ESCALERA_1_5';
  }): ReadonlyArray<GeneratedPhysicsLevelingQuestion> {
    const activeTemplates =
      params.templates.length > 0
        ? params.templates
        : PHYSICS_LEVELING_TEMPLATES.map(t => t.id);

    const safeCount = Math.max(1, Math.min(80, params.count));
    const results: GeneratedPhysicsLevelingQuestion[] = [];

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

      let candidate: GeneratedPhysicsLevelingQuestion;
      switch (tplId) {
        case 'FISICA_VECTORES_RESULTANTE':
          candidate = generateVectorsQuestion(params.subjectId, diff);
          break;
        case 'FISICA_MRU_CONVERSION':
          candidate = generateMruQuestion(params.subjectId, diff);
          break;
        case 'FISICA_MRUV_ACELERACION':
          candidate = generateMruvQuestion(params.subjectId, diff);
          break;
        case 'FISICA_CAIDA_LIBRE':
          candidate = generateFreeFallQuestion(params.subjectId, diff);
          break;
        case 'FISICA_CONVERSION_UNIDADES_SI': {
          const tpl = PHYSICS_LEVELING_TEMPLATES.find(t => t.id === 'FISICA_CONVERSION_UNIDADES_SI')!;
          const qId = makeUid('niv-fis-uni');
          const km = pickRandom([1.5, 2.4, 3.5, 4.2, 6.5]);
          const meters = Math.round(km * 1000);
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
            estimatedSeconds: 35,
            questionLatex: `Un estudiante recorre **$${km}\\text{ km}$** hasta su colegio. ¿A cuántos metros equivale esta distancia en el Sistema Internacional (SI)?`,
            options: buildBalancedOptions(
              qId,
              {
                textLatex: `$${meters}\\text{ m}$`,
                isCorrect: true,
                cognitiveTrapType: 'NINGUNA',
                explanationLatex: `Correcto: $1\\text{ km} = 1000\\text{ m}$, por tanto $${km} \\times 1000 = ${meters}\\text{ m}$.`
              },
              [
                {
                  textLatex: `$${Math.round(km * 100)}\\text{ m}$`,
                  isCorrect: false,
                  cognitiveTrapType: 'CONVERSION_UNIDADES',
                  explanationLatex: 'Multiplicaste por 100 en lugar de 1000.'
                },
                {
                  textLatex: `$${Math.round(km * 10)}\\text{ m}$`,
                  isCorrect: false,
                  cognitiveTrapType: 'CONVERSION_UNIDADES',
                  explanationLatex: 'Un kilómetro equivale a $10^3 = 1000$ metros, no 10.'
                },
                {
                  textLatex: `$${(km / 1000).toFixed(4)}\\text{ m}$`,
                  isCorrect: false,
                  cognitiveTrapType: 'FORMULA_INVERTIDA',
                  explanationLatex: 'Dividiste entre 1000 en lugar de multiplicar.'
                }
              ]
            ),
            trapAnalysis: 'Confundir factores de prefijos métricos (kilo = 1000, centi = 1/100) o dividir en vez de multiplicar.',
            stepByStepSolution: `1. Factor de conversión: $1\\text{ km} = 1000\\text{ m}$.\n2. Multiplicamos: $${km}\\text{ km} \\times \\frac{1000\\text{ m}}{1\\text{ km}} = ${meters}\\text{ m}$.`,
            examTip: 'El prefijo "kilo" (k) siempre significa $\\times 1000$.',
            mashalAnalogy: 'Cambiar kilómetros a metros es como cambiar billetes grandes a monedas: obtienes un número más grande.',
            goldenRule: '$1\\text{ km} = 1000\\text{ m}$, $1\\text{ kg} = 1000\\text{ g}$, $1\\text{ h} = 3600\\text{ s}$.',
            lifelineHint: `Multiplica ${km} por 1000.`,
            bibliographicSource: 'Física Universitaria — Sears Zemansky (Nivelación SI)'
          };
          break;
        }
        case 'FISICA_ESTATICA_EQUILIBRIO': {
          const tpl = PHYSICS_LEVELING_TEMPLATES.find(t => t.id === 'FISICA_ESTATICA_EQUILIBRIO')!;
          const qId = makeUid('niv-fis-est');
          const mass = randInt(4, 15);
          const weight = mass * 10;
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
            questionLatex: `Un bloque de masa **$m = ${mass}\\text{ kg}$** cuelga en reposo de una cuerda vertical (usa $g = 10\\text{ m/s}^2$). ¿Cuál es la tensión $T$ de la cuerda?`,
            options: buildBalancedOptions(
              qId,
              {
                textLatex: `$${weight}\\text{ N}$`,
                isCorrect: true,
                cognitiveTrapType: 'NINGUNA',
                explanationLatex: `Correcto: en equilibrio $\\sum F_y = 0 \\Rightarrow T = W = m\\cdot g = ${mass} \\times 10 = ${weight}\\text{ N}$.`
              },
              [
                {
                  textLatex: `$${mass}\\text{ N}$`,
                  isCorrect: false,
                  cognitiveTrapType: 'CONCEPTO_CRUZADO',
                  explanationLatex: 'Confundiste masa (kg) con peso (N). Debes multiplicar por $g = 10\\text{ m/s}^2$.'
                },
                {
                  textLatex: `$${weight / 2}\\text{ N}$`,
                  isCorrect: false,
                  cognitiveTrapType: 'FORMULA_INVERTIDA',
                  explanationLatex: 'Solo se divide entre 2 si hubiera dos cuerdas verticales sosteniendo el bloque.'
                },
                {
                  textLatex: `$${mass + 10}\\text{ N}$`,
                  isCorrect: false,
                  cognitiveTrapType: 'ERROR_ARITMETICO',
                  explanationLatex: 'El peso es producto ($m \\cdot g$), no suma ($m + g$).'
                }
              ]
            ),
            trapAnalysis: 'Confundir masa en kilogramos con fuerza/peso en Newtons.',
            stepByStepSolution: `1. Calculamos el peso: $W = m \\cdot g = ${mass}\\text{ kg} \\cdot 10\\text{ m/s}^2 = ${weight}\\text{ N}$.\n2. Por equilibrio ($\\sum F_y = 0$): $T - W = 0 \\Rightarrow T = ${weight}\\text{ N}$.`,
            examTip: 'Si el cuerpo está en reposo o con velocidad constante, fuerzas hacia arriba = fuerzas hacia abajo.',
            mashalAnalogy: 'En una cuerda en reposo, lo que jala hacia arriba (tensión) debe empatar exactamente con lo que jala hacia abajo (peso).',
            goldenRule: 'Equilibrio traslacional: $\\sum F = 0$ y $W = m \\cdot g$.',
            lifelineHint: `Multiplica la masa (${mass} kg) por g = 10 m/s².`,
            bibliographicSource: 'Física Conceptual — Hewitt / Nivelación Mecánica'
          };
          break;
        }
        case 'FISICA_HIDROSTATICA_PRESION': {
          const tpl = PHYSICS_LEVELING_TEMPLATES.find(t => t.id === 'FISICA_HIDROSTATICA_PRESION')!;
          const qId = makeUid('niv-fis-hid');
          const h = randInt(2, 8);
          const pressureKpa = h * 10; // rho=1000, g=10 => 10000*h Pa = 10*h kPa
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
            estimatedSeconds: 50,
            questionLatex: `Calcula la presión hidrostática en el fondo de una piscina de agua ($\\rho = 1000\\text{ kg/m}^3$) a una profundidad de **$h = ${h}\\text{ m}$** (usa $g = 10\\text{ m/s}^2$):`,
            options: buildBalancedOptions(
              qId,
              {
                textLatex: `$${pressureKpa}\\text{ kPa}$`,
                isCorrect: true,
                cognitiveTrapType: 'NINGUNA',
                explanationLatex: `Correcto: $P = \\rho g h = 1000 \\times 10 \\times ${h} = ${pressureKpa * 1000}\\text{ Pa} = ${pressureKpa}\\text{ kPa}$.`
              },
              [
                {
                  textLatex: `$${h}\\text{ kPa}$`,
                  isCorrect: false,
                  cognitiveTrapType: 'CONVERSION_UNIDADES',
                  explanationLatex: 'Olvidaste multiplicar por la gravedad $g = 10\\text{ m/s}^2$.'
                },
                {
                  textLatex: `$${pressureKpa * 10}\\text{ kPa}$`,
                  isCorrect: false,
                  cognitiveTrapType: 'CONVERSION_UNIDADES',
                  explanationLatex: 'Error de potencia de 10 al pasar de Pascales (Pa) a kiloPascales (kPa).'
                },
                {
                  textLatex: `$${Math.round(1000 / h)}\\text{ kPa}$`,
                  isCorrect: false,
                  cognitiveTrapType: 'FORMULA_INVERTIDA',
                  explanationLatex: 'La presión hidrostática aumenta proporcionalmente con la profundidad $h$.'
                }
              ]
            ),
            trapAnalysis: 'Confundir Pascales (Pa) con kiloPascales (kPa) u omitir la gravedad $g$.',
            stepByStepSolution: `1. Aplicamos $P = \\rho \\cdot g \\cdot h = 1000 \\cdot 10 \\cdot ${h} = ${pressureKpa * 1000}\\text{ Pa}$.\n2. Dividimos entre 1000 para expresar en kPa: $P = ${pressureKpa}\\text{ kPa}$.`,
            examTip: 'En agua pura, cada $1\\text{ m}$ de profundidad suma exactamente $10\\text{ kPa}$ ($10\\,000\\text{ Pa}$).',
            mashalAnalogy: 'Mientras más hondo buceas, más columna de agua cargas sobre tus oídos.',
            goldenRule: 'Presión hidrostática: $P = \\rho \\cdot g \\cdot h$.',
            lifelineHint: `Multiplica 1000 × 10 × ${h} y divide entre 1000 para obtener kPa.`,
            bibliographicSource: 'Física Universitaria — Sears Zemansky (Fluidos)'
          };
          break;
        }
        case 'FISICA_TERMODINAMICA_CALOR': {
          const tpl = PHYSICS_LEVELING_TEMPLATES.find(t => t.id === 'FISICA_TERMODINAMICA_CALOR')!;
          const qId = makeUid('niv-fis-ter');
          const c = pickRandom([0, 20, 25, 27, 37, 50, 100]);
          const k = c + 273;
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
            estimatedSeconds: 35,
            questionLatex: `Una muestra de laboratorio se encuentra a **$${c}\\,^\\circ\\text{C}$**. ¿Cuál es su temperatura equivalente en la escala absoluta Kelvin ($\\text{K}$)?`,
            options: buildBalancedOptions(
              qId,
              {
                textLatex: `$${k}\\text{ K}$`,
                isCorrect: true,
                cognitiveTrapType: 'NINGUNA',
                explanationLatex: `Correcto: $T(\\text{K}) = T(^\\circ\\text{C}) + 273 = ${c} + 273 = ${k}\\text{ K}$.`
              },
              [
                {
                  textLatex: `$${Math.abs(c - 273)}\\text{ K}$`,
                  isCorrect: false,
                  cognitiveTrapType: 'ERROR_SIGNO',
                  explanationLatex: 'Restaste 273 en lugar de sumarlo. Para pasar de °C a K siempre se SUMA 273.'
                },
                {
                  textLatex: `$${c + 32}\\text{ K}$`,
                  isCorrect: false,
                  cognitiveTrapType: 'CONCEPTO_CRUZADO',
                  explanationLatex: 'Sumar 32 se asocia a la escala Fahrenheit, no a Kelvin.'
                },
                {
                  textLatex: `$${k + 100}\\text{ K}$`,
                  isCorrect: false,
                  cognitiveTrapType: 'ERROR_ARITMETICO',
                  explanationLatex: 'Revisa la suma $${c} + 273$.'
                }
              ]
            ),
            trapAnalysis: 'Restar 273 cuando se convierte de Celsius a Kelvin (el error opuesto).',
            stepByStepSolution: `1. Usamos la relación $K = ^\\circ\\text{C} + 273$.\n2. Sustituimos: $K = ${c} + 273 = ${k}\\text{ K}$.`,
            examTip: 'Kelvin siempre es el número más grande ($0\\,^\\circ\\text{C} = 273\\text{ K}$).',
            mashalAnalogy: 'La escala Kelvin arranca 273 escalones abajo del cero de Celsius, así que en Kelvin siempre marcas 273 más.',
            goldenRule: '$T(\\text{K}) = T(^\\circ\\text{C}) + 273$.',
            lifelineHint: `Suma 273 a ${c}.`,
            bibliographicSource: 'Física — Giancoli / Termodinámica Básica'
          };
          break;
        }
        case 'FISICA_DINAMICA_NEWTON':
          candidate = generateNewtonQuestion(params.subjectId, diff);
          break;
        case 'FISICA_TRABAJO_ENERGIA':
          candidate = generateEnergyQuestion(params.subjectId, diff);
          break;
        case 'FISICA_LEY_DE_OHM':
          candidate = generateOhmQuestion(params.subjectId, diff);
          break;
        case 'FIS_VECTORES_1D_ESCALARES': {
          const qId = makeUid('q-niv-fis-vec1d');
          const mode = pickRandom(['OPUESTOS', 'IGUALES', 'ESCALAR'] as const);
          if (mode === 'ESCALAR') {
            candidate = {
              id: qId,
              templateId: tplId,
              area: 'VECTORES',
              subjectId: params.subjectId,
              topicId: 'tema-niv-fis-vec-1d',
              topicName: 'Escalares vs. Vectores y Suma 1D',
              subtopicId: 'sub-niv-fis-vec-1d',
              subtopicName: 'Magnitudes Escalares y Vectoriales',
              conceptFamilyId: 'fam-niv-fis-vec-1d',
              difficultyLevel: 1,
              estimatedSeconds: 35,
              questionLatex: '¿Cuál de las siguientes magnitudes físicas es una magnitud **VECTORIAL** (requiere módulo, dirección y sentido)?',
              options: buildBalancedOptions(
                qId,
                { textLatex: 'Fuerza (N)', isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: 'Correcto: la fuerza necesita saber cuánto mide y hacia dónde empuja.' },
                [
                  { textLatex: 'Masa (kg)', isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'La masa es escalar: basta un número y su unidad (ej. 5 kg).' },
                  { textLatex: 'Temperatura (°C)', isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'La temperatura es una magnitud escalar.' },
                  { textLatex: 'Tiempo (s)', isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'El tiempo no tiene dirección espacial; es escalar.' }
                ]
              ),
              trapAnalysis: 'Confundir masa con peso (la masa es escalar, el peso es una fuerza vectorial).',
              stepByStepSolution: '1. Escalar = solo número + unidad (masa, tiempo, temperatura).\n2. Vectorial = número + dirección + sentido (fuerza, velocidad, aceleración).',
              examTip: 'Si puedes dibujarla como una flecha que apunta hacia algún lado, es VECTOR.',
              mashalAnalogy: 'Decir "camina 50 metros" es escalar; decir "camina 50 metros al norte" es vector.',
              goldenRule: 'Vector = módulo + dirección + sentido (Fuerza, Velocidad, Desplazamiento).',
              lifelineHint: 'Pregúntate: ¿tiene sentido decir "hacia la derecha" con esa magnitud?',
              bibliographicSource: 'Física Escolar Selah — Vectores 1D'
            };
          } else {
            const f1 = pickRandom([12, 15, 18, 20, 25]);
            const f2 = pickRandom([4, 6, 8, 10]);
            const isOpp = mode === 'OPUESTOS';
            const res = isOpp ? f1 - f2 : f1 + f2;
            const trapWrong = isOpp ? f1 + f2 : f1 - f2;
            candidate = {
              id: qId,
              templateId: tplId,
              area: 'VECTORES',
              subjectId: params.subjectId,
              topicId: 'tema-niv-fis-vec-1d',
              topicName: 'Escalares vs. Vectores y Suma 1D',
              subtopicId: 'sub-niv-fis-vec-1d',
              subtopicName: 'Resultante de Vectores Colineales',
              conceptFamilyId: 'fam-niv-fis-vec-1d',
              difficultyLevel: 1,
              estimatedSeconds: 35,
              questionLatex: isOpp
                ? `Dos fuerzas colineales actúan sobre una caja: **$F_1 = ${f1}\\text{ N}$ hacia la derecha** y **$F_2 = ${f2}\\text{ N}$ hacia la izquierda**. ¿Cuál es el módulo de la fuerza resultante?`
                : `Dos estudiantes empujan una mesa en el **mismo sentido** (hacia la derecha) con fuerzas **$F_1 = ${f1}\\text{ N}$** y **$F_2 = ${f2}\\text{ N}$**. ¿Cuál es la fuerza resultante?`,
              options: buildBalancedOptions(
                qId,
                { textLatex: `$${res}\\text{ N}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: isOpp ? `Correcto: sentidos opuestos se restan: $${f1} - ${f2} = ${res}\\text{ N}$.` : `Correcto: igual sentido se suman: $${f1} + ${f2} = ${res}\\text{ N}$.` },
                [
                  { textLatex: `$${trapWrong}\\text{ N}$`, isCorrect: false, cognitiveTrapType: 'ERROR_SIGNO', explanationLatex: isOpp ? 'Sumaste en lugar de restar fuerzas opuestas.' : 'Restaste en lugar de sumar fuerzas en el mismo sentido.' },
                  { textLatex: `$${res + 4}\\text{ N}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'Revisa la operación entre ambos módulos.' },
                  { textLatex: `$${f1 * f2}\\text{ N}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Las fuerzas colineales se suman o restan, no se multiplican.' }
                ]
              ),
              trapAnalysis: 'Sumar fuerzas que apuntan en sentidos contrarios.',
              stepByStepSolution: isOpp ? `1. Fuerzas en sentidos opuestos se restan: $R = ${f1} - ${f2} = ${res}\\text{ N}$ (hacia la derecha).` : `1. Fuerzas en el mismo sentido se suman: $R = ${f1} + ${f2} = ${res}\\text{ N}$.`,
              examTip: 'Igual sentido → suma ($+$); sentido contrario → resta ($-$).',
              mashalAnalogy: 'En el juego de jalar la cuerda, quienes jalan al mismo lado suman fuerzas y los rivales restan.',
              goldenRule: 'Vectores colineales: mismo sentido $R = A + B$; opuestos $R = |A - B|$.',
              lifelineHint: isOpp ? `Resta ${f1} − ${f2}.` : `Suma ${f1} + ${f2}.`,
              bibliographicSource: 'Física Escolar Selah — Vectores 1D'
            };
          }
          break;
        }
        case 'FIS_VECTORES_COMPONENTES': {
          const qId = makeUid('q-niv-fis-comp');
          const f = pickRandom([10, 20, 40, 60, 80]);
          const askX = pickRandom([true, false]);
          // Usar 60° para cos(60°)=0.5 y 30° para sen(30°)=0.5 (valores exactos)
          const angle = askX ? 60 : 30;
          const ans = f / 2;
          const compName = askX ? 'horizontal ($F_x$)' : 'vertical ($F_y$)';
          const trigStr = askX ? '\\cos(60^\\circ) = 0.5' : '\\sin(30^\\circ) = 0.5';
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'VECTORES',
            subjectId: params.subjectId,
            topicId: 'tema-niv-fis-vec-comp',
            topicName: 'Descomposición Rectangular de Vectores',
            subtopicId: 'sub-niv-fis-vec-comp',
            subtopicName: 'Componentes Fx y Fy',
            conceptFamilyId: 'fam-niv-fis-vec-comp',
            difficultyLevel: 2,
            estimatedSeconds: 45,
            questionLatex: `Una fuerza de módulo **$F = ${f}\\text{ N}$** forma un ángulo de **$${angle}^\\circ$** con la horizontal. Calcula su componente **${compName}** (usa $${trigStr}$):`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${ans}\\text{ N}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $${f} \\times 0.5 = ${ans}\\text{ N}$.` },
              [
                { textLatex: `$${f * 2}\\text{ N}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Una componente nunca puede ser mayor que el vector original.' },
                { textLatex: `$${f}\\text{ N}$`, isCorrect: false, cognitiveTrapType: 'LECTURA_APRESURADA', explanationLatex: 'Faltó multiplicar por la razón trigonométrica.' },
                { textLatex: `$${ans / 2}\\text{ N}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Revisa: la mitad de ${f} es ${ans}.` }
              ]
            ),
            trapAnalysis: 'Confundir seno con coseno o dar una componente mayor que la hipotenusa.',
            stepByStepSolution: `1. Fórmula: ${askX ? '$F_x = F\\cos\\theta$' : '$F_y = F\\sin\\theta$'}.\n2. Sustituimos: $${f} \\times 0.5 = ${ans}\\text{ N}$.`,
            examTip: 'El lado pegado al ángulo siempre lleva COSENO ($F_x = F\\cos\\theta$).',
            mashalAnalogy: 'Descomponer un vector es ver su sombra en el piso ($F_x$) y su sombra en la pared ($F_y$).',
            goldenRule: '$F_x = F\\cos\\theta$ · $F_y = F\\sin\\theta$.',
            lifelineHint: `Multiplica ${f} × 0.5.`,
            bibliographicSource: 'Física Escolar Selah — Componentes Vectoriales'
          };
          break;
        }
        case 'FIS_DISTANCIA_DESPLAZAMIENTO': {
          const qId = makeUid('q-niv-fis-dist');
          const d1 = pickRandom([40, 50, 60, 80]);
          const d2 = pickRandom([15, 20, 30]);
          const askDisp = pickRandom([true, false]);
          const ans = askDisp ? d1 - d2 : d1 + d2;
          const trap = askDisp ? d1 + d2 : d1 - d2;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'CINEMÁTICA',
            subjectId: params.subjectId,
            topicId: 'tema-niv-fis-dist-desp',
            topicName: 'Distancia vs. Desplazamiento',
            subtopicId: 'sub-niv-fis-dist-desp',
            subtopicName: 'Trayectoria y Desplazamiento Neto',
            conceptFamilyId: 'fam-niv-fis-dist-desp',
            difficultyLevel: 1,
            estimatedSeconds: 40,
            questionLatex: askDisp
              ? `Un estudiante camina **${d1} m hacia el este** y luego regresa **${d2} m hacia el oeste**. ¿Cuál es el módulo de su **desplazamiento neto** desde el punto de partida?`
              : `Un estudiante camina **${d1} m hacia el este** y luego regresa **${d2} m hacia el oeste**. ¿Cuál es la **distancia total recorrida** por sus pasos?`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${ans}\\text{ m}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: askDisp ? `Correcto: desplazamiento = posición final − inicial = $${d1} - ${d2} = ${ans}\\text{ m}$.` : `Correcto: la distancia suma todo lo caminado: $${d1} + ${d2} = ${ans}\\text{ m}$.` },
              [
                { textLatex: `$${trap}\\text{ m}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: askDisp ? 'Esa es la distancia total recorrida, no el desplazamiento neto.' : 'Ese es el desplazamiento neto, no la distancia total recorrida.' },
                { textLatex: `$${d1}\\text{ m}$`, isCorrect: false, cognitiveTrapType: 'LECTURA_APRESURADA', explanationLatex: 'Olvidaste considerar el segundo tramo de regreso.' },
                { textLatex: `$0\\text{ m}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Solo sería 0 si hubiese vuelto exactamente al punto de inicio.' }
              ]
            ),
            trapAnalysis: 'Confundir distancia recorrida (siempre suma) con desplazamiento (línea recta del inicio al final).',
            stepByStepSolution: askDisp ? `1. Desplazamiento = $\\Delta x = ${d1} - ${d2} = ${ans}\\text{ m}$ al este.` : `1. Distancia = suma de tramos = $${d1} + ${d2} = ${ans}\\text{ m}$.`,
            examTip: 'Si das una vuelta completa a una cancha y vuelves al inicio: desplazamiento = 0, pero distancia > 0.',
            mashalAnalogy: 'La distancia es lo que marca el cuentakilómetros; el desplazamiento es la flecha directa del inicio al final.',
            goldenRule: 'Distancia = todo el recorrido ($+$). Desplazamiento = posición final − inicial.',
            lifelineHint: askDisp ? `Resta ${d1} − ${d2}.` : `Suma ${d1} + ${d2}.`,
            bibliographicSource: 'Física Escolar Selah — Cinemática Base'
          };
          break;
        }
        case 'FIS_TIRO_VERTICAL_PARABOLICO': {
          const qId = makeUid('q-niv-fis-tiro');
          const v0 = pickRandom([20, 30, 40, 50]);
          const g = 10;
          const askH = pickRandom([true, false]);
          const hMax = (v0 * v0) / (2 * g);
          const tUp = v0 / g;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'CINEMÁTICA',
            subjectId: params.subjectId,
            topicId: 'tema-niv-fis-tiro-vert',
            topicName: 'Tiro Vertical y Parabólico',
            subtopicId: 'sub-niv-fis-tiro-vert',
            subtopicName: 'Altura Máxima y Tiempo de Subida',
            conceptFamilyId: 'fam-niv-fis-tiro-vert',
            difficultyLevel: 2,
            estimatedSeconds: 50,
            questionLatex: askH
              ? `Se lanza una pelota verticalmente hacia arriba con velocidad inicial **$v_0 = ${v0}\\text{ m/s}$** ($g = 10\\text{ m/s}^2$). ¿Cuál es la **altura máxima ($h_{\\max}$)** que alcanza?`
              : `Se lanza una pelota verticalmente hacia arriba con **$v_0 = ${v0}\\text{ m/s}$** ($g = 10\\text{ m/s}^2$). ¿Cuántos segundos tarda en llegar al **punto más alto** (donde $v = 0$)?`,
            options: buildBalancedOptions(
              qId,
              { textLatex: askH ? `$${hMax}\\text{ m}$` : `$${tUp}\\text{ s}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: askH ? `Correcto: $h_{\\max} = \\frac{v_0^2}{2g} = \\frac{${v0 * v0}}{20} = ${hMax}\\text{ m}$.` : `Correcto: $t_s = \\frac{v_0}{g} = \\frac{${v0}}{10} = ${tUp}\\text{ s}$.` },
              askH
                ? [
                    { textLatex: `$${hMax * 2}\\text{ m}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Olvidaste el factor 2 en el denominador ($2g = 20$).' },
                    { textLatex: `$${tUp}\\text{ m}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: `${tUp} es el tiempo de subida en segundos, no la altura.` },
                    { textLatex: `$${v0}\\text{ m}$`, isCorrect: false, cognitiveTrapType: 'LECTURA_APRESURADA', explanationLatex: 'Debes elevar $v_0$ al cuadrado y dividir entre $2g$.' }
                  ]
                : [
                    { textLatex: `$${tUp * 2}\\text{ s}$`, isCorrect: false, cognitiveTrapType: 'LECTURA_APRESURADA', explanationLatex: `${tUp * 2} s es el tiempo total de vuelo (subida + bajada), no solo subida.` },
                    { textLatex: `$${v0}\\text{ s}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Debes dividir entre $g = 10$.' },
                    { textLatex: `$${tUp + 2}\\text{ s}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Cada segundo pierde 10 m/s: ${v0} ÷ 10 = ${tUp} s.` }
                  ]
            ),
            trapAnalysis: 'Confundir tiempo de subida con tiempo total de vuelo u olvidar el 2 en $h_{\\max} = v_0^2/(2g)$.',
            stepByStepSolution: askH ? `1. En el punto más alto $v_f = 0$.\n2. $h_{\\max} = \\frac{v_0^2}{2g} = \\frac{${v0}^2}{20} = ${hMax}\\text{ m}$.` : `1. $t_{\\text{subida}} = \\frac{v_0}{g} = \\frac{${v0}}{10} = ${tUp}\\text{ s}$.`,
            examTip: 'En la cima de todo tiro vertical la velocidad vertical instantánea es SIEMPRE $v = 0$.',
            mashalAnalogy: 'Al subir, la gravedad te cobra −10 m/s de peaje cada segundo hasta dejarte en 0.',
            goldenRule: '$t_s = \\frac{v_0}{g}$ · $h_{\\max} = \\frac{v_0^2}{2g}$ · $t_{\\text{vuelo}} = 2 t_s$.',
            lifelineHint: askH ? `Calcula (${v0} × ${v0}) ÷ 20.` : `Divide ${v0} ÷ 10.`,
            bibliographicSource: 'Física Escolar Selah — Tiro Vertical'
          };
          break;
        }
        case 'FIS_ROZAMIENTO_FRICCION': {
          const qId = makeUid('q-niv-fis-roz');
          const m = pickRandom([4, 5, 6, 8, 10]);
          const mu = pickRandom([0.2, 0.3, 0.4, 0.5]);
          const normal = m * 10;
          const fr = Math.round(mu * normal);
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'DINÁMICA',
            subjectId: params.subjectId,
            topicId: 'tema-niv-fis-rozamiento',
            topicName: 'Fuerza de Rozamiento (Fricción)',
            subtopicId: 'sub-niv-fis-rozamiento',
            subtopicName: 'Cálculo de fr = μ·N',
            conceptFamilyId: 'fam-niv-fis-rozamiento',
            difficultyLevel: 2,
            estimatedSeconds: 45,
            questionLatex: `Una caja de masa **$m = ${m}\\text{ kg}$** desliza sobre un piso horizontal con coeficiente de rozamiento **$\\mu = ${mu}$** ($g = 10\\text{ m/s}^2$). ¿Cuánto vale la **fuerza de rozamiento ($f_r$)**?`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${fr}\\text{ N}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: Normal $N = m\\cdot g = ${normal}\\text{ N} \\Rightarrow f_r = \\mu N = ${mu} \\times ${normal} = ${fr}\\text{ N}$.` },
              [
                { textLatex: `$${Math.round(mu * m)}\\text{ N}$`, isCorrect: false, cognitiveTrapType: 'CONVERSION_UNIDADES', explanationLatex: 'Usaste la masa en kg en vez de la fuerza Normal ($N = m\\cdot g$) en Newtons.' },
                { textLatex: `$${normal}\\text{ N}$`, isCorrect: false, cognitiveTrapType: 'LECTURA_APRESURADA', explanationLatex: `${normal} N es la fuerza Normal, falta multiplicar por $\\mu = ${mu}$.` },
                { textLatex: `$${fr + 10}\\text{ N}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Revisa: ${mu} × ${normal} = ${fr} N.` }
              ]
            ),
            trapAnalysis: 'Multiplicar $\\mu$ por la masa $m$ olvidando multiplicar primero por $g = 10$.',
            stepByStepSolution: `1. Hallamos la Normal en piso horizontal: $N = m\\cdot g = ${m} \\times 10 = ${normal}\\text{ N}$.\n2. Aplicamos $f_r = \\mu \\cdot N = ${mu} \\times ${normal} = ${fr}\\text{ N}$.`,
            examTip: 'El rozamiento SIEMPRE apunta en contra del movimiento y depende de la Normal ($N$).',
            mashalAnalogy: 'El rozamiento es el freno invisible del piso: cuanto más pesada la caja y más áspero el piso, más frena.',
            goldenRule: '$f_r = \\mu \\cdot N$ (en plano horizontal: $N = m\\cdot g$).',
            lifelineHint: `Primero calcula el peso $N = ${m} \\times 10$, y luego multiplícalo por ${mu}.`,
            bibliographicSource: 'Física Escolar Selah — Dinámica y Fricción'
          };
          break;
        }
        case 'FIS_TRABAJO_POTENCIA': {
          const qId = makeUid('q-niv-fis-trab');
          const f = pickRandom([20, 30, 40, 50]);
          const d = pickRandom([4, 5, 6, 8]);
          const work = f * d;
          const t = pickRandom([2, 4, 5]);
          const power = work / t;
          const askPower = pickRandom([true, false]) && Number.isInteger(power);
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'ENERGÍA',
            subjectId: params.subjectId,
            topicId: 'tema-niv-fis-trabajo-pot',
            topicName: 'Trabajo Mecánico y Potencia',
            subtopicId: 'sub-niv-fis-trabajo-pot',
            subtopicName: 'W = F·d y P = W/t',
            conceptFamilyId: 'fam-niv-fis-trabajo-pot',
            difficultyLevel: 2,
            estimatedSeconds: 45,
            questionLatex: askPower
              ? `Un motor realiza un trabajo de **$W = ${work}\\text{ J}$** en **$t = ${t}\\text{ s}$**. ¿Cuál es su **potencia mecánica ($P$)** en Watts?`
              : `Empujas una caja con una fuerza horizontal constante de **$F = ${f}\\text{ N}$** desplazándola **$d = ${d}\\text{ m}$**. ¿Cuánto **trabajo mecánico ($W$)** realizaste?`,
            options: buildBalancedOptions(
              qId,
              { textLatex: askPower ? `$${power}\\text{ W}$` : `$${work}\\text{ J}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: askPower ? `Correcto: $P = \\frac{W}{t} = \\frac{${work}}{${t}} = ${power}\\text{ W}$.` : `Correcto: $W = F \\cdot d = ${f} \\times ${d} = ${work}\\text{ J}$.` },
              askPower
                ? [
                    { textLatex: `$${work * t}\\text{ W}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Multiplicaste en vez de dividir $W \\div t$.' },
                    { textLatex: `$${work}\\text{ W}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Ese es el trabajo en Joules, falta dividir entre el tiempo.' },
                    { textLatex: `$${power + 10}\\text{ W}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Revisa la división ${work} ÷ ${t}.` }
                  ]
                : [
                    { textLatex: `$${f + d}\\text{ J}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'Sumaste fuerza y distancia en vez de multiplicarlas.' },
                    { textLatex: `$${work / 2}\\text{ J}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'El trabajo no lleva factor 1/2: es $W = F \\cdot d$.' },
                    { textLatex: `$${Math.round(f / d)}\\text{ J}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Dividiste en vez de multiplicar $F \\times d$.' }
                  ]
            ),
            trapAnalysis: 'Confundir Trabajo (Joules) con Potencia (Watts = Joules/segundo).',
            stepByStepSolution: askPower ? `1. $P = W / t = ${work} / ${t} = ${power}\\text{ W}$.` : `1. $W = F \\cdot d = ${f} \\times ${d} = ${work}\\text{ J}$.`,
            examTip: 'Trabajo = Energía transferida (J). Potencia = Rapidez con la que haces ese trabajo (W = J/s).',
            mashalAnalogy: 'Dos autos pueden subir la misma cuesta (mismo trabajo), pero el más potente lo hace en menos segundos.',
            goldenRule: '$W = F \\cdot d$ (Joules) · $P = \\frac{W}{t}$ (Watts).',
            lifelineHint: askPower ? `Divide ${work} ÷ ${t}.` : `Multiplica ${f} × ${d}.`,
            bibliographicSource: 'Física Escolar Selah — Trabajo y Potencia'
          };
          break;
        }
        case 'FIS_CONSERVACION_ENERGIA': {
          const qId = makeUid('q-niv-fis-cons');
          const pairs: ReadonlyArray<{ h: number; v: number }> = [
            { h: 5, v: 10 },
            { h: 20, v: 20 },
            { h: 45, v: 30 },
            { h: 80, v: 40 }
          ];
          const p = pickRandom(pairs);
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'ENERGÍA',
            subjectId: params.subjectId,
            topicId: 'tema-niv-fis-conservacion',
            topicName: 'Conservación de la Energía Mecánica',
            subtopicId: 'sub-niv-fis-conservacion',
            subtopicName: 'Conversión Ep ↔ Ec',
            conceptFamilyId: 'fam-niv-fis-conservacion',
            difficultyLevel: 2,
            estimatedSeconds: 50,
            questionLatex: `Un carrito de montaña rusa parte del reposo desde una altura **$h = ${p.h}\\text{ m}$** sin rozamiento ($g = 10\\text{ m/s}^2$). ¿Con qué **rapidez ($v$)** llega al punto más bajo ($h = 0$)?`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${p.v}\\text{ m/s}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $mgh = \\frac{1}{2}mv^2 \\Rightarrow v = \\sqrt{2gh} = \\sqrt{20 \\times ${p.h}} = \\sqrt{${20 * p.h}} = ${p.v}\\text{ m/s}$.` },
              [
                { textLatex: `$${20 * p.h}\\text{ m/s}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Olvidaste sacar la raíz cuadrada a $v^2 = 2gh$.' },
                { textLatex: `$${p.v / 2}\\text{ m/s}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'Revisa el factor 2 dentro de la raíz ($\\sqrt{2gh}$).' },
                { textLatex: `$${p.v + 10}\\text{ m/s}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Comprueba: ${p.v}² = ${p.v * p.v} = 2 × 10 × ${p.h}.` }
              ]
            ),
            trapAnalysis: 'Creer que falta el dato de la masa (en conservación sin fricción, la masa $m$ se cancela).',
            stepByStepSolution: `1. Igualamos energía arriba y abajo: $mgh = \\frac{1}{2}mv^2$ (se cancela $m$).\n2. $v = \\sqrt{2gh} = \\sqrt{2(10)(${p.h})} = ${p.v}\\text{ m/s}$.`,
            examTip: 'La velocidad final al caer sin fricción NO depende de la masa: $v = \\sqrt{2gh}$.',
            mashalAnalogy: 'Toda la "cuenta de ahorro" en altura ($E_p$) se convierte en "efectivo" de velocidad ($E_c$) abajo.',
            goldenRule: 'Conservación sin fricción: $E_{p1} + E_{c1} = E_{p2} + E_{c2} \\Rightarrow v = \\sqrt{2gh}$.',
            lifelineHint: `Multiplica 2 × 10 × ${p.h} y saca la raíz cuadrada.`,
            bibliographicSource: 'Física Escolar Selah — Conservación de Energía'
          };
          break;
        }
        case 'FIS_DENSIDAD_PRESION_SOLIDA': {
          const qId = makeUid('q-niv-fis-dens');
          const isDens = pickRandom([true, false]);
          if (isDens) {
            const v = pickRandom([2, 4, 5, 10]);
            const rho = pickRandom([3, 5, 8, 9]);
            const m = rho * v;
            candidate = {
              id: qId,
              templateId: tplId,
              area: 'FLUIDOS',
              subjectId: params.subjectId,
              topicId: 'tema-niv-fis-dens-pres',
              topicName: 'Densidad y Presión en Sólidos',
              subtopicId: 'sub-niv-fis-dens-pres',
              subtopicName: 'Cálculo de Densidad ρ = m/V',
              conceptFamilyId: 'fam-niv-fis-dens-pres',
              difficultyLevel: 1,
              estimatedSeconds: 35,
              questionLatex: `Un bloque metálico tiene una masa de **$m = ${m}\\text{ g}$** y ocupa un volumen de **$V = ${v}\\text{ cm}^3$**. ¿Cuál es su **densidad ($\\rho$)**?`,
              options: buildBalancedOptions(
                qId,
                { textLatex: `$${rho}\\text{ g/cm}^3$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $\\rho = \\frac{m}{V} = \\frac{${m}}{${v}} = ${rho}\\text{ g/cm}^3$.` },
                [
                  { textLatex: `$${m * v}\\text{ g/cm}^3$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Multiplicaste masa por volumen en lugar de dividir $m \\div V$.' },
                  { textLatex: `$${m - v}\\text{ g/cm}^3$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'La densidad es un cociente, no una resta.' },
                  { textLatex: `$${rho + 2}\\text{ g/cm}^3$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Verifica la división ${m} ÷ ${v}.` }
                ]
              ),
              trapAnalysis: 'Multiplicar $m \\times V$ en lugar de dividir $m / V$.',
              stepByStepSolution: `1. Fórmula de densidad: $\\rho = \\frac{m}{V} = \\frac{${m}}{${v}} = ${rho}\\text{ g/cm}^3$.`,
              examTip: 'Si $\\rho > 1\\text{ g/cm}^3$ se hunde en el agua; si $\\rho < 1\\text{ g/cm}^3$ flota.',
              mashalAnalogy: 'La densidad mide qué tan apretada está la materia dentro de cada centímetro cúbico.',
              goldenRule: 'Densidad: $\\rho = \\frac{m}{V}$.',
              lifelineHint: `Divide masa (${m}) entre volumen (${v}).`,
              bibliographicSource: 'Física Escolar Selah — Densidad'
            };
          } else {
            const area = pickRandom([2, 4, 5]);
            const pres = pickRandom([30, 50, 80, 100]);
            const force = pres * area;
            candidate = {
              id: qId,
              templateId: tplId,
              area: 'FLUIDOS',
              subjectId: params.subjectId,
              topicId: 'tema-niv-fis-dens-pres',
              topicName: 'Densidad y Presión en Sólidos',
              subtopicId: 'sub-niv-fis-dens-pres',
              subtopicName: 'Presión P = F/A',
              conceptFamilyId: 'fam-niv-fis-dens-pres',
              difficultyLevel: 1,
              estimatedSeconds: 35,
              questionLatex: `Una fuerza de **$F = ${force}\\text{ N}$** se aplica perpendicularmente sobre una superficie de área **$A = ${area}\\text{ m}^2$**. ¿Qué **presión ($P$)** ejerce en Pascales?`,
              options: buildBalancedOptions(
                qId,
                { textLatex: `$${pres}\\text{ Pa}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $P = \\frac{F}{A} = \\frac{${force}}{${area}} = ${pres}\\text{ Pa}$.` },
                [
                  { textLatex: `$${force * area}\\text{ Pa}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'A mayor área, MENOR presión: divide $F \\div A$.' },
                  { textLatex: `$${force}\\text{ Pa}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Confundiste fuerza (N) con presión (Pa = N/m²).' },
                  { textLatex: `$${pres + 10}\\text{ Pa}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Revisa la división ${force} ÷ ${area}.` }
                ]
              ),
              trapAnalysis: 'Confundir fuerza (N) con presión (Pa) o multiplicar por el área.',
              stepByStepSolution: `1. Fórmula de presión: $P = \\frac{F}{A} = \\frac{${force}}{${area}} = ${pres}\\text{ Pa}$.`,
              examTip: 'Menor área = mayor presión (por eso la punta de un clavo perfora fácilmente).',
              mashalAnalogy: 'Caminar con zapatos normales en nieve te hunde, pero con raquetas anchas repartes tu peso y no te hundes.',
              goldenRule: 'Presión: $P = \\frac{F}{A}$ (1 Pascal = $1\\text{ N/m}^2$).',
              lifelineHint: `Divide ${force} ÷ ${area}.`,
              bibliographicSource: 'Física Escolar Selah — Presión en Sólidos'
            };
          }
          break;
        }
        case 'FIS_PASCAL_ARQUIMEDES': {
          const qId = makeUid('q-niv-fis-pasc');
          const f1 = pickRandom([10, 20, 25, 40]);
          const a1 = pickRandom([2, 4, 5]);
          const ratio = pickRandom([4, 5, 6, 8]);
          const a2 = a1 * ratio;
          const f2 = f1 * ratio;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'FLUIDOS',
            subjectId: params.subjectId,
            topicId: 'tema-niv-fis-pascal',
            topicName: 'Principio de Pascal y Arquímedes',
            subtopicId: 'sub-niv-fis-pascal',
            subtopicName: 'Prensa Hidráulica',
            conceptFamilyId: 'fam-niv-fis-pascal',
            difficultyLevel: 2,
            estimatedSeconds: 45,
            questionLatex: `En una **prensa hidráulica** (Principio de Pascal), el pistón pequeño tiene área **$A_1 = ${a1}\\text{ cm}^2$** y el grande **$A_2 = ${a2}\\text{ cm}^2$**. Si aplicas **$F_1 = ${f1}\\text{ N}$** en el pequeño, ¿qué fuerza **$F_2$** levantas en el grande?`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${f2}\\text{ N}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $\\frac{F_1}{A_1} = \\frac{F_2}{A_2} \\Rightarrow F_2 = ${f1} \\times \\frac{${a2}}{${a1}} = ${f1} \\times ${ratio} = ${f2}\\text{ N}$.` },
              [
                { textLatex: `$${f1 + (a2 - a1)}\\text{ N}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'La prensa multiplica la fuerza proporcionalmente al cociente de áreas, no suma la diferencia.' },
                { textLatex: `$${Math.max(1, Math.round(f1 / ratio))}\\text{ N}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'En el pistón más grande la fuerza siempre se AMPLIFICA, no se achica.' },
                { textLatex: `$${f2 + f1}\\text{ N}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `El factor de amplificación es ${a2} ÷ ${a1} = ${ratio}.` }
              ]
            ),
            trapAnalysis: 'Invertir la razón de áreas o sumar en vez de multiplicar por el factor $A_2/A_1$.',
            stepByStepSolution: `1. Principio de Pascal: $\\frac{F_1}{A_1} = \\frac{F_2}{A_2}$.\n2. El área grande es ${ratio} veces mayor → $F_2 = ${f1} \\times ${ratio} = ${f2}\\text{ N}$.`,
            examTip: 'En la prensa hidráulica puedes usar $\\text{cm}^2$ en ambos lados sin convertir a $\\text{m}^2$ porque las unidades se cancelan.',
            mashalAnalogy: 'Es como una palanca de líquido: multiplicas tu fuerza tantas veces como sea más grande el pistón de salida.',
            goldenRule: 'Pascal: $\\frac{F_1}{A_1} = \\frac{F_2}{A_2}$ · Arquímedes: $E = \\rho_{\\text{liq}} \\cdot g \\cdot V_{\\text{sum}}$.',
            lifelineHint: `Divide ${a2} ÷ ${a1} y multiplica ese factor por ${f1}.`,
            bibliographicSource: 'Física Escolar Selah — Pascal y Arquímedes'
          };
          break;
        }
        case 'FIS_CALOR_SENSIBLE': {
          const qId = makeUid('q-niv-fis-calor');
          const m = pickRandom([50, 100, 200, 250]);
          const t1 = pickRandom([10, 15, 20]);
          const deltaT = pickRandom([10, 20, 30, 40]);
          const t2 = t1 + deltaT;
          const qCal = m * 1 * deltaT;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'TERMODINÁMICA',
            subjectId: params.subjectId,
            topicId: 'tema-niv-fis-calor-sens',
            topicName: 'Calor Sensible (Q = m·c·ΔT)',
            subtopicId: 'sub-niv-fis-calor-sens',
            subtopicName: 'Cálculo de Calorías en Agua',
            conceptFamilyId: 'fam-niv-fis-calor-sens',
            difficultyLevel: 2,
            estimatedSeconds: 45,
            questionLatex: `¿Cuántas **calorías ($Q$)** se necesitan para calentar **$m = ${m}\\text{ g}$** de agua ($c = 1\\text{ cal/g}\\cdot^\\circ\\text{C}$) desde **$${t1}\\,^\\circ\\text{C}$** hasta **$${t2}\\,^\\circ\\text{C}$**?`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${qCal}\\text{ cal}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $\\Delta T = ${t2} - ${t1} = ${deltaT}\\,^\\circ\\text{C} \\Rightarrow Q = ${m} \\times 1 \\times ${deltaT} = ${qCal}\\text{ cal}$.` },
              [
                { textLatex: `$${m * t2}\\text{ cal}$`, isCorrect: false, cognitiveTrapType: 'LECTURA_APRESURADA', explanationLatex: 'Usaste la temperatura final ($T_f$) en vez del CAMBIO de temperatura ($\\Delta T = T_f - T_i$).' },
                { textLatex: `$${m * t1}\\text{ cal}$`, isCorrect: false, cognitiveTrapType: 'LECTURA_APRESURADA', explanationLatex: 'Debes usar la diferencia $\\Delta T = ${t2} - ${t1} = ${deltaT}\\,^\\circ\\text{C}$.' },
                { textLatex: `$${m + deltaT}\\text{ cal}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'La fórmula multiplica $m \\cdot c \\cdot \\Delta T$, no suma.' }
              ]
            ),
            trapAnalysis: 'Usar la temperatura final en vez de $\\Delta T = T_f - T_i$.',
            stepByStepSolution: `1. Calculamos $\\Delta T = ${t2} - ${t1} = ${deltaT}\\,^\\circ\\text{C}$.\n2. $Q = m\\cdot c\\cdot \\Delta T = ${m} \\times 1 \\times ${deltaT} = ${qCal}\\text{ cal}$.`,
            examTip: 'Memoriza el calor específico del agua líquida: $c_{\\text{agua}} = 1\\text{ cal/g}\\cdot^\\circ\\text{C}$.',
            mashalAnalogy: 'Calentar el doble de agua o subir el doble de grados exige exactamente el doble de fuego (calor).',
            goldenRule: 'Calor sensible: $Q = m \\cdot c \\cdot (T_f - T_i)$.',
            lifelineHint: `Resta ${t2} − ${t1} y multiplica el resultado por ${m}.`,
            bibliographicSource: 'Física Escolar Selah — Calorimetría'
          };
          break;
        }
        case 'FIS_ELECTROSTATICA_COULOMB': {
          const qId = makeUid('q-niv-fis-coul');
          const f0 = pickRandom([16, 20, 36, 40, 60]);
          const ans = f0 / 4;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'ELECTRICIDAD',
            subjectId: params.subjectId,
            topicId: 'tema-niv-fis-coulomb',
            topicName: 'Carga Eléctrica y Ley de Coulomb',
            subtopicId: 'sub-niv-fis-coulomb',
            subtopicName: 'Ley Inversa del Cuadrado',
            conceptFamilyId: 'fam-niv-fis-coulomb',
            difficultyLevel: 2,
            estimatedSeconds: 45,
            questionLatex: `Dos cargas eléctricas se atraen con una fuerza de **$F = ${f0}\\text{ N}$**. Si se **duplica la distancia** ($2r$) entre ellas manteniendo las mismas cargas, ¿cuál será la nueva fuerza eléctrica?`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${ans}\\text{ N}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: por Ley de Coulomb ($F \\propto 1/r^2$), al duplicar $r$ la fuerza se divide entre $2^2 = 4$: $${f0} \\div 4 = ${ans}\\text{ N}$.` },
              [
                { textLatex: `$${f0 / 2}\\text{ N}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: '¡Trampa clásica! La distancia está AL CUADRADO ($2^2 = 4$), no lineal.' },
                { textLatex: `$${f0 * 2}\\text{ N}$`, isCorrect: false, cognitiveTrapType: 'ERROR_SIGNO', explanationLatex: 'Al alejar las cargas la fuerza disminuye, no aumenta.' },
                { textLatex: `$${f0 * 4}\\text{ N}$`, isCorrect: false, cognitiveTrapType: 'ERROR_SIGNO', explanationLatex: 'Se cuadruplicaría si la distancia se redujera a la mitad, no si se duplica.' }
              ]
            ),
            trapAnalysis: 'Dividir entre 2 en lugar de $2^2 = 4$ cuando se duplica la distancia.',
            stepByStepSolution: `1. Ley de Coulomb: $F = k\\frac{|q_1 q_2|}{r^2}$.\n2. Si $r \\to 2r$, el denominador crece $2^2 = 4$ veces → $F_{\\text{nueva}} = ${f0} / 4 = ${ans}\\text{ N}$.`,
            examTip: 'Cargas de igual signo se REPELEN; signos opuestos se ATRAEN. Distancia al cuadrado abajo.',
            mashalAnalogy: 'Alejar dos imanes al doble de distancia debilita su tirón 4 veces más rápido.',
            goldenRule: 'Coulomb: $F = k\\frac{q_1 q_2}{r^2}$ (si $r$ se duplica, $F$ se divide entre 4).',
            lifelineHint: `Como la distancia está al cuadrado, divide ${f0} entre 2² = 4.`,
            bibliographicSource: 'Física Escolar Selah — Electrostática'
          };
          break;
        }
        case 'FIS_CIRCUITOS_SERIE_PARALELO': {
          const qId = makeUid('q-niv-fis-circ');
          const isSeries = pickRandom([true, false]);
          if (isSeries) {
            const r1 = pickRandom([4, 6, 8, 10]);
            const r2 = pickRandom([5, 7, 9, 12]);
            const req = r1 + r2;
            candidate = {
              id: qId,
              templateId: tplId,
              area: 'ELECTRICIDAD',
              subjectId: params.subjectId,
              topicId: 'tema-niv-fis-circuitos',
              topicName: 'Circuitos en Serie y Paralelo',
              subtopicId: 'sub-niv-fis-circuitos',
              subtopicName: 'Resistencia Equivalente en Serie',
              conceptFamilyId: 'fam-niv-fis-circuitos',
              difficultyLevel: 1,
              estimatedSeconds: 35,
              questionLatex: `Dos resistencias de **$R_1 = ${r1}\\,\\Omega$** y **$R_2 = ${r2}\\,\\Omega$** están conectadas en **SERIE** (una detrás de otra). ¿Cuál es la resistencia equivalente ($R_{\\text{eq}}$)?`,
              options: buildBalancedOptions(
                qId,
                { textLatex: `$${req}\\,\\Omega$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: en serie las resistencias se suman directo: $R_{\\text{eq}} = ${r1} + ${r2} = ${req}\\,\\Omega$.` },
                [
                  { textLatex: `$${r1 * r2}\\,\\Omega$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'En serie se suman, no se multiplican.' },
                  { textLatex: `$${Math.abs(r1 - r2)}\\,\\Omega$`, isCorrect: false, cognitiveTrapType: 'ERROR_SIGNO', explanationLatex: 'Las resistencias en serie siempre aumentan la resistencia total.' },
                  { textLatex: `$${req / 2}\\,\\Omega$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'No es el promedio; es la suma directa.' }
                ]
              ),
              trapAnalysis: 'Confundir la suma directa de serie con la fórmula de paralelo.',
              stepByStepSolution: `1. En serie: $R_{\\text{eq}} = R_1 + R_2 = ${r1} + ${r2} = ${req}\\,\\Omega$.`,
              examTip: 'En serie la corriente $I$ es la misma para todos y las resistencias se suman.',
              mashalAnalogy: 'Dos peajes seguidos en la misma carretera suman el freno total del tráfico.',
              goldenRule: 'Serie: $R_{\\text{eq}} = R_1 + R_2$. Paralelo: $R_{\\text{eq}} = \\frac{R_1 R_2}{R_1 + R_2}$.',
              lifelineHint: `En serie solo suma ${r1} + ${r2}.`,
              bibliographicSource: 'Física Escolar Selah — Circuitos'
            };
          } else {
            const pairs: ReadonlyArray<{ r1: number; r2: number; req: number }> = [
              { r1: 6, r2: 3, req: 2 },
              { r1: 12, r2: 4, req: 3 },
              { r1: 10, r2: 10, req: 5 },
              { r1: 6, r2: 6, req: 3 },
              { r1: 12, r2: 6, req: 4 }
            ];
            const p = pickRandom(pairs);
            candidate = {
              id: qId,
              templateId: tplId,
              area: 'ELECTRICIDAD',
              subjectId: params.subjectId,
              topicId: 'tema-niv-fis-circuitos',
              topicName: 'Circuitos en Serie y Paralelo',
              subtopicId: 'sub-niv-fis-circuitos',
              subtopicName: 'Resistencia Equivalente en Paralelo',
              conceptFamilyId: 'fam-niv-fis-circuitos',
              difficultyLevel: 2,
              estimatedSeconds: 45,
              questionLatex: `Dos resistencias de **$R_1 = ${p.r1}\\,\\Omega$** y **$R_2 = ${p.r2}\\,\\Omega$** están conectadas en **PARALELO**. ¿Cuál es su resistencia equivalente ($R_{\\text{eq}}$)?`,
              options: buildBalancedOptions(
                qId,
                { textLatex: `$${p.req}\\,\\Omega$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $R_{\\text{eq}} = \\frac{R_1 \\cdot R_2}{R_1 + R_2} = \\frac{${p.r1 * p.r2}}{${p.r1 + p.r2}} = ${p.req}\\,\\Omega$.` },
                [
                  { textLatex: `$${p.r1 + p.r2}\\,\\Omega$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Sumar directo corresponde a circuito en SERIE, no paralelo.' },
                  { textLatex: `$${p.r1 * p.r2}\\,\\Omega$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Olvidaste dividir entre la suma ($R_1 + R_2$).' },
                  { textLatex: `$${p.req + 2}\\,\\Omega$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'En paralelo, $R_{\\text{eq}}$ siempre es MENOR que la resistencia más pequeña.' }
                ]
              ),
              trapAnalysis: 'Sumar las resistencias en paralelo en lugar de aplicar producto sobre suma.',
              stepByStepSolution: `1. Fórmula rápida para 2 en paralelo: $R_{\\text{eq}} = \\frac{${p.r1} \\times ${p.r2}}{${p.r1} + ${p.r2}} = \\frac{${p.r1 * p.r2}}{${p.r1 + p.r2}} = ${p.req}\\,\\Omega$.`,
              examTip: 'Atajo: dos resistencias iguales en paralelo dan exactamente la MITAD ($6\\,\\Omega \\parallel 6\\,\\Omega = 3\\,\\Omega$).',
              mashalAnalogy: 'Abrir un segundo carril paralelo en la autopista REDUCE el congestionamiento (menor resistencia).',
              goldenRule: 'Paralelo (2 resistencias): $R_{\\text{eq}} = \\frac{R_1 \\cdot R_2}{R_1 + R_2}$ (siempre menor que la menor).',
              lifelineHint: `Multiplica ${p.r1} × ${p.r2} y divide entre (${p.r1} + ${p.r2}).`,
              bibliographicSource: 'Física Escolar Selah — Circuitos'
            };
          }
          break;
        }
        case 'FIS_POTENCIA_ELEC_OPTICA': {
          const qId = makeUid('q-niv-fis-pote');
          const isOptics = pickRandom([true, false]);
          if (isOptics) {
            const angle = pickRandom([25, 30, 40, 55, 65]);
            candidate = {
              id: qId,
              templateId: tplId,
              area: 'ÓPTICA',
              subjectId: params.subjectId,
              topicId: 'tema-niv-fis-pot-opt',
              topicName: 'Potencia Eléctrica y Óptica',
              subtopicId: 'sub-niv-fis-pot-opt',
              subtopicName: 'Ley de Reflexión de la Luz',
              conceptFamilyId: 'fam-niv-fis-pot-opt',
              difficultyLevel: 1,
              estimatedSeconds: 35,
              questionLatex: `Un rayo de luz incide sobre un espejo plano formando un ángulo de incidencia **$\\theta_i = ${angle}^\\circ$** con la línea normal. ¿Cuánto mide el **ángulo de reflexión ($\\theta_r$)**?`,
              options: buildBalancedOptions(
                qId,
                { textLatex: `$${angle}^\\circ$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: por la Ley de Reflexión, $\\theta_r = \\theta_i = ${angle}^\\circ$.` },
                [
                  { textLatex: `$${90 - angle}^\\circ$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: `${90 - angle}° es el ángulo con la superficie del espejo, no con la normal.` },
                  { textLatex: `$${angle * 2}^\\circ$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `${angle * 2}° es el ángulo total entre ambos rayos, no el ángulo de reflexión.` },
                  { textLatex: `$${180 - angle}^\\circ$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'El ángulo reflejado siempre es igual al incidente.' }
                ]
              ),
              trapAnalysis: 'Restar de 90° cuando el enunciado ya da el ángulo respecto a la normal.',
              stepByStepSolution: `1. Ley de Reflexión: el ángulo de incidencia es igual al ángulo de reflexión ($\\theta_i = \\theta_r = ${angle}^\\circ$).`,
              examTip: 'Tanto $\\theta_i$ como $\\theta_r$ se miden siempre respecto a la NORMAL (perpendicular al espejo).',
              mashalAnalogy: 'Un rayo de luz rebota en un espejo con el mismo ángulo que una bola de billar en la banda.',
              goldenRule: 'Ley de Reflexión: $\\theta_i = \\theta_r$ · Velocidad de la luz: $c = 3 \\times 10^8\\text{ m/s}$.',
              lifelineHint: 'El ángulo de salida es exactamente igual al ángulo de entrada.',
              bibliographicSource: 'Física Escolar Selah — Óptica'
            };
          } else {
            const v = pickRandom([12, 24, 110, 220]);
            const i = pickRandom([2, 3, 5]);
            const p = v * i;
            candidate = {
              id: qId,
              templateId: tplId,
              area: 'ELECTRICIDAD',
              subjectId: params.subjectId,
              topicId: 'tema-niv-fis-pot-opt',
              topicName: 'Potencia Eléctrica y Óptica',
              subtopicId: 'sub-niv-fis-pot-opt',
              subtopicName: 'Potencia Eléctrica P = V·I',
              conceptFamilyId: 'fam-niv-fis-pot-opt',
              difficultyLevel: 1,
              estimatedSeconds: 35,
              questionLatex: `Un foco conectado a **$V = ${v}\\text{ V}$** consume una corriente de **$I = ${i}\\text{ A}$**. ¿Cuál es su **potencia eléctrica ($P$)** en Watts?`,
              options: buildBalancedOptions(
                qId,
                { textLatex: `$${p}\\text{ W}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $P = V \\cdot I = ${v} \\times ${i} = ${p}\\text{ W}$.` },
                [
                  { textLatex: `$${Math.round(v / i)}\\text{ W}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: '$V / I$ calcula la RESISTENCIA ($\\Omega$), no la potencia (W).' },
                  { textLatex: `$${v + i}\\text{ W}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'Sumaste voltaje y corriente en vez de multiplicarlos.' },
                  { textLatex: `$${p * 2}\\text{ W}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Revisa la multiplicación ${v} × ${i}.` }
                ]
              ),
              trapAnalysis: 'Dividir $V / I$ (resistencia) en lugar de multiplicar $V \\cdot I$ (potencia).',
              stepByStepSolution: `1. Fórmula de potencia eléctrica: $P = V \\cdot I = ${v} \\times ${i} = ${p}\\text{ W}$.`,
              examTip: 'Memoriza el acrónimo "P = V·I" (Potencia = Voltaje × Intensidad).',
              mashalAnalogy: 'Un foco de más Watts brilla más porque transforma más energía eléctrica por segundo.',
              goldenRule: 'Potencia eléctrica: $P = V \\cdot I$ (Watts).',
              lifelineHint: `Multiplica ${v} × ${i}.`,
              bibliographicSource: 'Física Escolar Selah — Potencia Eléctrica'
            };
          }
          break;
        }
        case 'FIS_TIEMPO': {
          const qId = makeUid('q-niv-fis-tmp');
          const mins = pickRandom([2, 3, 4, 5, 10]);
          const secs = mins * 60;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'MAGNITUDES',
            subjectId: 'fis_magnitudes',
            topicId: 'tema-niv-fis-tiempo',
            topicName: 'Unidades de Tiempo (h, min, s)',
            subtopicId: 'sub-niv-fis-tiempo',
            subtopicName: 'Conversión min a s',
            conceptFamilyId: 'fam-niv-fis-tiempo',
            difficultyLevel: 1,
            estimatedSeconds: 30,
            questionLatex: `Un recreo dura $${mins}\\text{ minutos}$. ¿Cuántos segundos ($\\text{s}$) dura ese recreo?`,
            diagramImageUrl: `svg://number-line?start=0&jump=${secs}&label=${mins}+min+%C3%97+60+%3D+${secs}+s`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${secs}\\text{ s}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $1\\text{ min} = 60\\text{ s}$, entonces $${mins} \\times 60 = ${secs}\\text{ s}$.` },
              [
                { textLatex: `$${mins * 100}\\text{ s}$`, isCorrect: false, cognitiveTrapType: 'CONVERSION_UNIDADES', explanationLatex: 'El reloj usa base 60, no base 100.' },
                { textLatex: `$${mins * 10}\\text{ s}$`, isCorrect: false, cognitiveTrapType: 'CONVERSION_UNIDADES', explanationLatex: 'Multiplicaste por 10 en lugar de 60.' },
                { textLatex: `$${secs + 60}\\text{ s}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Revisa la multiplicación ${mins} × 60.` }
              ]
            ),
            trapAnalysis: 'Multiplicar minutos por 100 en lugar de 60.',
            stepByStepSolution: `1. Recordamos que $1\\text{ min} = 60\\text{ s}$.\n2. Multiplicamos:\n$$${mins} \\times 60 = ${secs}\\text{ s}$$`,
            examTip: 'El reloj siempre funciona de 60 en 60 ($1\\text{ min} = 60\\text{ s}$, $1\\text{ h} = 3600\\text{ s}$).',
            mashalAnalogy: 'Cada minuto del reloj tiene 60 pasitos del segundero.',
            goldenRule: '$1\\text{ min} = 60\\text{ s}$ · $1\\text{ h} = 3600\\text{ s}$.',
            lifelineHint: `Multiplica ${mins} × 60.`,
            bibliographicSource: 'Física Escolar Selah — Tiempo'
          };
          break;
        }
        case 'FIS_MASA_SOLO': {
          const qId = makeUid('q-niv-fis-mas');
          const kg = pickRandom([2, 3, 4, 6, 8]);
          const g = kg * 1000;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'MAGNITUDES',
            subjectId: 'fis_magnitudes',
            topicId: 'tema-niv-fis-masa',
            topicName: 'Unidades de Masa (kg, g, Toneladas)',
            subtopicId: 'sub-niv-fis-masa',
            subtopicName: 'Conversión kg a g',
            conceptFamilyId: 'fam-niv-fis-masa',
            difficultyLevel: 1,
            estimatedSeconds: 30,
            questionLatex: `Compras $${kg}\\text{ kg}$ de fruta en el mercado. ¿Cuántos gramos ($\\text{g}$) de fruta llevas?`,
            diagramImageUrl: 'svg://metric-stairs?from=kg&to=g&family=mass',
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${g}\\text{ g}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $1\\text{ kg} = 1000\\text{ g} \\Rightarrow ${kg} \\times 1000 = ${g}\\text{ g}$.` },
              [
                { textLatex: `$${kg * 100}\\text{ g}$`, isCorrect: false, cognitiveTrapType: 'CONVERSION_UNIDADES', explanationLatex: '"Kilo" siempre significa 1000, no 100.' },
                { textLatex: `$${kg * 10}\\text{ g}$`, isCorrect: false, cognitiveTrapType: 'CONVERSION_UNIDADES', explanationLatex: 'Multiplicaste por 10 en lugar de 1000.' },
                { textLatex: `$${kg / 1000}\\text{ g}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Para pasar de unidad grande (kg) a chica (g) se multiplica.' }
              ]
            ),
            trapAnalysis: 'Multiplicar por 100 en lugar de 1000.',
            stepByStepSolution: `1. $1\\text{ kg} = 1000\\text{ g}$.\n2. Multiplicamos:\n$$${kg} \\times 1000 = ${g}\\text{ g}$$`,
            examTip: '"Kilo" siempre es 1000.',
            mashalAnalogy: 'Un kilo de arroz son 1000 granitos de a 1 gramo juntos.',
            goldenRule: '$1\\text{ kg} = 1000\\text{ g}$.',
            lifelineHint: `Multiplica ${kg} × 1000.`,
            bibliographicSource: 'Física Escolar Selah — Masa'
          };
          break;
        }
        case 'FIS_MRU_BASICO': {
          const qId = makeUid('q-niv-fis-mrub');
          const v = pickRandom([5, 8, 10, 12, 15]);
          const t = pickRandom([3, 4, 5, 6]);
          const d = v * t;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'CINEMÁTICA',
            subjectId: 'fis_cinematica',
            topicId: 'tema-niv-fis-mru-basico',
            topicName: 'MRU Básico (d = v · t)',
            subtopicId: 'sub-niv-fis-mru-basico',
            subtopicName: 'Distancia con velocidad constante',
            conceptFamilyId: 'fam-niv-fis-mru-basico',
            difficultyLevel: 1,
            estimatedSeconds: 35,
            questionLatex: `Un ciclista avanza con velocidad constante de $v = ${v}\\text{ m/s}$ durante $t = ${t}\\text{ s}$. ¿Qué distancia $d$ recorre?`,
            diagramImageUrl: `svg://physics-motion?mode=mru&v=${v}+m%2Fs&t=${t}+s&d=${d}+m`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${d}\\text{ m}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $d = v \\cdot t = ${v} \\times ${t} = ${d}\\text{ m}$.` },
              [
                { textLatex: `$${v + t}\\text{ m}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'La distancia es velocidad POR tiempo, no suma.' },
                { textLatex: `$${Math.round(v / t)}\\text{ m}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Dividiste en lugar de multiplicar $v \\cdot t$.' },
                { textLatex: `$${d * 2}\\text{ m}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Revisa la multiplicación ${v} × ${t}.` }
              ]
            ),
            trapAnalysis: 'Dividir o sumar en lugar de multiplicar $v \\cdot t$.',
            stepByStepSolution: `1. Usamos la fórmula del MRU:\n$$d = v \\cdot t$$\n2. Reemplazamos:\n$$d = ${v} \\times ${t} = ${d}\\text{ m}$$`,
            examTip: 'Si está en m/s y segundos, multiplica directo.',
            mashalAnalogy: `Si avanzas ${v} metros cada segundo, en ${t} segundos avanzas ${d} metros.`,
            goldenRule: '$d = v \\cdot t$.',
            lifelineHint: `Multiplica ${v} × ${t}.`,
            bibliographicSource: 'Física Escolar Selah — MRU Básico'
          };
          break;
        }
        case 'FIS_ACEL_CONCEPTO': {
          const qId = makeUid('q-niv-fis-acel');
          const a = pickRandom([2, 3, 4, 5]);
          const t = pickRandom([3, 4, 5]);
          const vf = a * t;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'CINEMÁTICA',
            subjectId: 'fis_cinematica',
            topicId: 'tema-niv-fis-acel-concepto',
            topicName: '¿Qué es la Aceleración?',
            subtopicId: 'sub-niv-fis-acel-concepto',
            subtopicName: 'a = (vf - v0) / t',
            conceptFamilyId: 'fam-niv-fis-acel-concepto',
            difficultyLevel: 2,
            estimatedSeconds: 45,
            questionLatex: `Un auto parte del reposo ($v_0 = 0$) y en $t = ${t}\\text{ s}$ alcanza $v_f = ${vf}\\text{ m/s}$. ¿Cuál fue su aceleración $a$?`,
            diagramImageUrl: `svg://physics-motion?mode=mruv&v=0+%E2%86%92+${vf}+m%2Fs&t=${t}+s&d=${a}+m%2Fs%C2%B2`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${a}\\text{ m/s}^2$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $a = \\frac{v_f - v_0}{t} = \\frac{${vf} - 0}{${t}} = ${a}\\text{ m/s}^2$.` },
              [
                { textLatex: `$${vf * t}\\text{ m/s}^2$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Multiplicaste en lugar de dividir entre el tiempo $t$.' },
                { textLatex: `$${vf - t}\\text{ m/s}^2$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'La aceleración se halla dividiendo el cambio de velocidad entre el tiempo.' },
                { textLatex: `$${vf}\\text{ m/s}^2$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: `${vf} es la velocidad final, falta dividir entre ${t} s.` }
              ]
            ),
            trapAnalysis: 'Multiplicar en vez de dividir entre el tiempo.',
            stepByStepSolution: `1. Fórmula de aceleración:\n$$a = \\frac{v_f - v_0}{t}$$\n2. Reemplazamos:\n$$a = \\frac{${vf} - 0}{${t}} = ${a}\\text{ m/s}^2$$`,
            examTip: 'La aceleración se mide en $\\text{m/s}^2$ (segundos al cuadrado).',
            mashalAnalogy: `Acelerar a ${a} m/s² significa que el auto gana +${a} m/s de velocidad cada segundo.`,
            goldenRule: '$a = \\frac{v_f - v_0}{t}$.',
            lifelineHint: `Divide ${vf} entre ${t}.`,
            bibliographicSource: 'Física Escolar Selah — Aceleración'
          };
          break;
        }
        case 'FIS_MRUV_FRENADO': {
          const qId = makeUid('q-niv-fis-fren');
          const a = pickRandom([4, 5, 6]);
          const t = pickRandom([3, 4, 5]);
          const v0 = a * t;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'CINEMÁTICA',
            subjectId: 'fis_cinematica',
            topicId: 'tema-niv-fis-mruv-frenado',
            topicName: 'MRUV: Frenado y Desaceleración',
            subtopicId: 'sub-niv-fis-mruv-frenado',
            subtopicName: 'Tiempo hasta detenerse',
            conceptFamilyId: 'fam-niv-fis-mruv-frenado',
            difficultyLevel: 2,
            estimatedSeconds: 45,
            questionLatex: `Un bus viaja a $v_0 = ${v0}\\text{ m/s}$ y frena con desaceleración constante de $a = ${a}\\text{ m/s}^2$ hasta detenerse ($v_f = 0$). ¿Cuántos segundos tarda en frenar?`,
            diagramImageUrl: `svg://physics-motion?mode=mruv&v=${v0}+%E2%86%92+0+m%2Fs&t=${t}+s&d=-${a}+m%2Fs%C2%B2`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${t}\\text{ s}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $t = \\frac{v_0}{a} = \\frac{${v0}}{${a}} = ${t}\\text{ s}$.` },
              [
                { textLatex: `$${v0 * a}\\text{ s}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Multiplicaste en lugar de dividir $v_0 / a$.' },
                { textLatex: `$${v0 - a}\\text{ s}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'Restaste en lugar de dividir cuántos segundos caben.' },
                { textLatex: `$${t + 2}\\text{ s}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Revisa la división ${v0} ÷ ${a}.` }
              ]
            ),
            trapAnalysis: 'Confundir el signo negativo o multiplicar $v_0 \\cdot a$.',
            stepByStepSolution: `1. Como se detiene, $v_f = 0$ en $v_f = v_0 - a \\cdot t$:\n$$0 = ${v0} - ${a} \\cdot t$$\n2. Despejamos $t$:\n$$t = \\frac{${v0}}{${a}} = ${t}\\text{ s}$$`,
            examTip: 'Tiempo de frenado hasta parar: $t = v_0 / a$.',
            mashalAnalogy: `Si pierdes ${a} m/s cada segundo y tenías ${v0} m/s, en ${t} segundos llegas a cero.`,
            goldenRule: '$v_f = v_0 - a \\cdot t \\Rightarrow t = \\frac{v_0}{a}$.',
            lifelineHint: `Divide ${v0} ÷ ${a}.`,
            bibliographicSource: 'Física Escolar Selah — Frenado'
          };
          break;
        }
        case 'FIS_ONDAS_SONIDO': {
          const qId = makeUid('q-niv-fis-ond-son');
          const lambda = pickRandom([2, 3, 4, 5]);
          const freq = pickRandom([4, 5, 6, 10]);
          const vel = lambda * freq;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'ÓPTICA',
            subjectId: 'fis_electricidad_optica',
            topicId: 'tema-niv-fis-ondas',
            topicName: 'Ondas y Sonido (v = λ · f)',
            subtopicId: 'sub-niv-fis-ondas',
            subtopicName: 'Velocidad de Onda',
            conceptFamilyId: 'fam-niv-fis-ondas',
            difficultyLevel: 2,
            estimatedSeconds: 40,
            questionLatex: `Una onda tiene longitud de onda $\\lambda = ${lambda}\\text{ m}$ y frecuencia $f = ${freq}\\text{ Hz}$. ¿A qué velocidad $v$ viaja?`,
            diagramImageUrl: `svg://physics-optic-wave?mode=wave&lambda=${lambda}+m&freq=${freq}+Hz`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${vel}\\text{ m/s}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $v = \\lambda \\cdot f = ${lambda} \\times ${freq} = ${vel}\\text{ m/s}$.` },
              [
                { textLatex: `$${Number((freq / lambda).toFixed(2))}\\text{ m/s}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Dividiste en lugar de multiplicar $\\lambda \\cdot f$.' },
                { textLatex: `$${lambda + freq}\\text{ m/s}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'Sumaste en lugar de multiplicar.' },
                { textLatex: `$${vel * 2}\\text{ m/s}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Revisa ${lambda} × ${freq}.` }
              ]
            ),
            trapAnalysis: 'Dividir en vez de multiplicar $\\lambda \\cdot f$.',
            stepByStepSolution: `1. Fórmula de onda:\n$$v = \\lambda \\cdot f$$\n2. Multiplicamos:\n$$v = ${lambda} \\times ${freq} = ${vel}\\text{ m/s}$$`,
            examTip: 'Longitud (m) × Frecuencia (Hz) = Velocidad (m/s).',
            mashalAnalogy: `Si das ${freq} pasos por segundo y cada paso mide ${lambda} metros, avanzas a ${vel} m/s.`,
            goldenRule: '$v = \\lambda \\cdot f$.',
            lifelineHint: `Multiplica ${lambda} × ${freq}.`,
            bibliographicSource: 'Física Escolar Selah — Ondas'
          };
          break;
        }
        case 'FIS_MASA_VOLUMEN': {
          const qId = makeUid('q-niv-fis-mv');
          const isMass = i % 2 === 0;
          if (isMass) {
            const kg = pickRandom([2, 3, 5, 7, 1.5, 2.5]);
            const grams = kg * 1000;
            candidate = {
              id: qId,
              templateId: tplId,
              area: 'MAGNITUDES',
              subjectId: 'fis_magnitudes',
              topicId: 'tema-niv-fis-masa-volumen',
              topicName: 'Unidades de Masa y Volumen (kg, g, L, cm³)',
              subtopicId: 'sub-niv-fis-masa-volumen',
              subtopicName: 'Conversión kg a g',
              conceptFamilyId: 'fam-niv-fis-masa-volumen',
              difficultyLevel: 1,
              estimatedSeconds: 35,
              questionLatex: `En el mercado compras $${kg}\\text{ kg}$ de arroz. ¿A cuántos gramos ($\\text{g}$) equivale esa masa?`,
              diagramImageUrl: 'svg://metric-stairs?from=kg&to=g&family=mass',
              options: buildBalancedOptions(
                qId,
                { textLatex: `$${grams}\\text{ g}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $1\\text{ kg} = 1000\\text{ g}$, entonces $${kg} \\times 1000 = ${grams}\\text{ g}$.` },
                [
                  { textLatex: `$${kg * 100}\\text{ g}$`, isCorrect: false, cognitiveTrapType: 'CONVERSION_UNIDADES', explanationLatex: 'Multiplicaste por 100, pero el prefijo "kilo" siempre vale 1000.' },
                  { textLatex: `$${kg * 10}\\text{ g}$`, isCorrect: false, cognitiveTrapType: 'CONVERSION_UNIDADES', explanationLatex: 'Multiplicaste por 10 en lugar de 1000.' },
                  { textLatex: `$${kg / 1000}\\text{ g}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Dividiste en lugar de multiplicar: un gramo es más chiquito que un kilo, así que caben muchos más.' }
                ]
              ),
              trapAnalysis: 'Multiplicar por 100 en lugar de 1000 al pasar de kg a gramos.',
              stepByStepSolution: `1. Recordamos que $1\\text{ kg} = 1000\\text{ g}$.\n2. Multiplicamos:\n$$${kg} \\times 1000 = ${grams}\\text{ g}$$`,
              examTip: 'Siempre que veas "kilo" (km, kg, kW), piensa en **1000**.',
              mashalAnalogy: 'Un kilo de azúcar son 1000 granitos de a 1 gramo juntos en la bolsa.',
              goldenRule: '$1\\text{ kg} = 1000\\text{ g}$ · $1\\text{ L} = 1000\\text{ cm}^3$.',
              lifelineHint: `Multiplica ${kg} por 1000.`,
              bibliographicSource: 'Física Escolar Selah — Masa y Volumen'
            };
          } else {
            const liters = pickRandom([2, 3, 4, 5, 1.5]);
            const cm3 = liters * 1000;
            candidate = {
              id: qId,
              templateId: tplId,
              area: 'MAGNITUDES',
              subjectId: 'fis_magnitudes',
              topicId: 'tema-niv-fis-masa-volumen',
              topicName: 'Unidades de Masa y Volumen (kg, g, L, cm³)',
              subtopicId: 'sub-niv-fis-masa-volumen',
              subtopicName: 'Conversión Litros a cm³',
              conceptFamilyId: 'fam-niv-fis-masa-volumen',
              difficultyLevel: 1,
              estimatedSeconds: 35,
              questionLatex: `Una botella de refresco contiene $${liters}\\text{ L}$ (litros). ¿Qué volumen ocupa en centímetros cúbicos ($\\text{cm}^3$)?`,
              diagramImageUrl: 'svg://physics-fluid?mode=density&a=' + liters + '+L&b=' + cm3 + '+cm%C2%B3&c=1+L+%3D+1000+cm%C2%B3',
              options: buildBalancedOptions(
                qId,
                { textLatex: `$${cm3}\\text{ cm}^3$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $1\\text{ L} = 1000\\text{ cm}^3$, entonces $${liters} \\times 1000 = ${cm3}\\text{ cm}^3$.` },
                [
                  { textLatex: `$${liters * 100}\\text{ cm}^3$`, isCorrect: false, cognitiveTrapType: 'CONVERSION_UNIDADES', explanationLatex: 'Un litro equivale a 1000 cm³, no a 100 cm³.' },
                  { textLatex: `$${liters * 10}\\text{ cm}^3$`, isCorrect: false, cognitiveTrapType: 'CONVERSION_UNIDADES', explanationLatex: 'Multiplicaste por 10 en lugar de 1000.' },
                  { textLatex: `$${liters}\\text{ cm}^3$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Litros y cm³ no son iguales: en 1 litro caben 1000 cubitos de 1 cm³.' }
                ]
              ),
              trapAnalysis: 'Confundir Litros con cm³ o multiplicar por 100 en vez de 1000.',
              stepByStepSolution: `1. Recordamos que $1\\text{ L} = 1000\\text{ cm}^3$.\n2. Multiplicamos:\n$$${liters} \\times 1000 = ${cm3}\\text{ cm}^3$$`,
              examTip: '$1\\text{ cm}^3$ es exactamente lo mismo que $1\\text{ mL}$ (mililitro).',
              mashalAnalogy: 'Un litro de leche llena exactamente 1000 cubitos chiquitos de 1 cm por lado.',
              goldenRule: '$1\\text{ L} = 1000\\text{ cm}^3 = 1000\\text{ mL}$.',
              lifelineHint: `Multiplica ${liters} por 1000.`,
              bibliographicSource: 'Física Escolar Selah — Masa y Volumen'
            };
          }
          break;
        }
        case 'FIS_MASA_VS_PESO': {
          const qId = makeUid('q-niv-fis-mp');
          const m = pickRandom([30, 40, 45, 50, 60]);
          const w = m * 10;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'MAGNITUDES',
            subjectId: 'fis_magnitudes',
            topicId: 'tema-niv-fis-masa-vs-peso',
            topicName: 'Masa vs. Peso (¿Cambias si vas a la Luna?)',
            subtopicId: 'sub-niv-fis-masa-vs-peso',
            subtopicName: 'Diferencia entre Masa (kg) y Peso (N)',
            conceptFamilyId: 'fam-niv-fis-masa-vs-peso',
            difficultyLevel: 1,
            estimatedSeconds: 40,
            questionLatex: `Un estudiante tiene una masa de $m = ${m}\\text{ kg}$ en la Tierra ($g = 10\\text{ m/s}^2$). ¿Cuál es su **peso ($W$)** en Newtons y qué pasa con su **masa** si viaja a la Luna?`,
            diagramImageUrl: `svg://physics-free-body?m=${m}+kg&w=W+%3D+${w}+N&up=Tierra+g%3D10&mu=Luna%3A+m%3D${m}kg`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `Peso $= ${w}\\text{ N}$; su masa sigue siendo $${m}\\text{ kg}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $W = m \\cdot g = ${m} \\times 10 = ${w}\\text{ N}$, y la masa nunca cambia de planeta.` },
              [
                { textLatex: `Peso $= ${m}\\text{ N}$; su masa cambia en la Luna`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Olvidaste multiplicar la masa por la gravedad $g = 10$, y la masa NO cambia en la Luna.' },
                { textLatex: `Peso $= ${w}\\text{ kg}$; su masa es $${m}\\text{ N}$`, isCorrect: false, cognitiveTrapType: 'CONVERSION_UNIDADES', explanationLatex: 'Intercambiaste las unidades: la masa va en kg y el peso en Newtons (N).' },
                { textLatex: `Peso $= ${m / 10}\\text{ N}$; su masa sigue siendo $${m}\\text{ kg}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Dividiste entre 10 en lugar de multiplicar $m \\cdot g$.' }
              ]
            ),
            trapAnalysis: 'Confundir masa (kg) con peso (N) o creer que la masa cambia al ir a la Luna.',
            stepByStepSolution: `1. Calculamos el peso multiplicando masa por gravedad:\n$$W = m \\cdot g = ${m} \\times 10 = ${w}\\text{ N}$$\n2. La masa es la cantidad de materia de tu cuerpo: en la Luna sigue siendo $${m}\\text{ kg}$ (solo cambia tu peso porque la Luna jala menos).`,
            examTip: 'Masa = kg (no cambia). Peso = N (cambia según la gravedad del planeta).',
            mashalAnalogy: 'En la Luna tienes los mismos huesos y músculos (misma masa), pero saltas altísimo porque pesas 6 veces menos.',
            goldenRule: '$W = m \\cdot g$ (Peso en N; Masa en kg).',
            lifelineHint: `Multiplica ${m} × 10 para hallar el peso en Newtons; la masa no cambia.`,
            bibliographicSource: 'Física Escolar Selah — Masa vs. Peso'
          };
          break;
        }
        case 'FIS_NOTACION_CIENTIFICA': {
          const qId = makeUid('q-niv-fis-nc');
          const isBig = i % 2 === 0;
          const coef = pickRandom([2, 3, 4, 5, 7]);
          if (isBig) {
            const exp = pickRandom([3, 4, 5, 6]);
            const val = coef * Math.pow(10, exp);
            candidate = {
              id: qId,
              templateId: tplId,
              area: 'MAGNITUDES',
              subjectId: 'fis_magnitudes',
              topicId: 'tema-niv-fis-notacion-cientifica',
              topicName: 'Notación Científica',
              subtopicId: 'sub-niv-fis-notacion-cientifica',
              subtopicName: 'Números Grandes',
              conceptFamilyId: 'fam-niv-fis-notacion-cientifica',
              difficultyLevel: 1,
              estimatedSeconds: 40,
              questionLatex: `Escribe el número $${val.toLocaleString('en-US').replace(/,/g, '\\,')}$ en notación científica.`,
              diagramImageUrl: 'svg://metric-stairs?from=km&to=m&family=length',
              options: buildBalancedOptions(
                qId,
                { textLatex: `$${coef} \\times 10^{${exp}}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: hay ${exp} ceros después del ${coef}, por eso es $${coef} \\times 10^{${exp}}$.` },
                [
                  { textLatex: `$${coef} \\times 10^{-${exp}}$`, isCorrect: false, cognitiveTrapType: 'ERROR_SIGNO', explanationLatex: 'El exponente negativo es para números chiquitos ($0.00...$), no para números grandes.' },
                  { textLatex: `$${coef} \\times 10^{${exp + 1}}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Cuenta con calma: hay exactamente ${exp} ceros.` },
                  { textLatex: `$${coef * 10} \\times 10^{${exp}}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'El número delante debe estar entre 1 y 9.99.' }
                ]
              ),
              trapAnalysis: 'Poner exponente negativo a un número grande o contar mal los ceros.',
              stepByStepSolution: `1. Tomamos el dígito $${coef}$.\n2. Contamos los ceros a la derecha: hay $${exp}$ ceros.\n3. Como es un número grande, el exponente es positivo:\n$$${coef} \\times 10^{${exp}}$$`,
              examTip: 'Números grandes $\\ge 10$ → exponente positivo. Números menores que $1$ → exponente negativo.',
              mashalAnalogy: 'El exponente cuenta cuántos saltos dio la coma decimal.',
              goldenRule: '$a \\times 10^n$ con $1 \\le a < 10$.',
              lifelineHint: `Cuenta cuántos ceros acompañan al ${coef}.`,
              bibliographicSource: 'Física Escolar Selah — Notación Científica'
            };
          } else {
            const exp = pickRandom([2, 3, 4]);
            const decStr = '0.' + '0'.repeat(exp - 1) + coef;
            candidate = {
              id: qId,
              templateId: tplId,
              area: 'MAGNITUDES',
              subjectId: 'fis_magnitudes',
              topicId: 'tema-niv-fis-notacion-cientifica',
              topicName: 'Notación Científica',
              subtopicId: 'sub-niv-fis-notacion-cientifica',
              subtopicName: 'Números Pequeños',
              conceptFamilyId: 'fam-niv-fis-notacion-cientifica',
              difficultyLevel: 2,
              estimatedSeconds: 45,
              questionLatex: `Escribe el número pequeño $${decStr}$ en notación científica.`,
              diagramImageUrl: 'svg://metric-stairs?from=cm&to=m&family=length',
              options: buildBalancedOptions(
                qId,
                { textLatex: `$${coef} \\times 10^{-${exp}}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: la coma salta ${exp} lugares a la derecha hasta después del ${coef}, y como es menor que 1 lleva signo menos: $${coef} \\times 10^{-${exp}}$.` },
                [
                  { textLatex: `$${coef} \\times 10^{${exp}}$`, isCorrect: false, cognitiveTrapType: 'ERROR_SIGNO', explanationLatex: 'Como es menor que 1 ($0.0...$), el exponente debe ser NEGATIVO.' },
                  { textLatex: `$${coef} \\times 10^{-${exp - 1}}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'También debes contar el lugar del propio dígito al saltar la coma.' },
                  { textLatex: `$${coef} \\times 10^{-${exp + 1}}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Contaste un salto de más; son ${exp} saltos hasta pasar el ${coef}.` }
                ]
              ),
              trapAnalysis: 'Olvidar el signo negativo en números menores que 1 o contar solo los ceros después de la coma.',
              stepByStepSolution: `1. Movemos la coma decimal hacia la derecha hasta que quede justo después del $${coef}$.\n2. Contamos los saltos: son $${exp}$ lugares.\n3. Como el número original es menor que $1$, el exponente es negativo:\n$$${coef} \\times 10^{-${exp}}$$`,
              examTip: 'Truco rápido para $0.00...$: cuenta TODOS los ceros (incluyendo el de antes de la coma) y ese es el exponente negativo.',
              mashalAnalogy: 'Un exponente negativo significa un número súper chiquito, como el grosor de un cabello.',
              goldenRule: '$0.\\underbrace{00\\dots}_{n\\text{ ceros}}a = a \\times 10^{-n}$.',
              lifelineHint: `Cuenta cuántos lugares salta la coma desde su lugar hasta pasar el ${coef}.`,
              bibliographicSource: 'Física Escolar Selah — Notación Científica'
            };
          }
          break;
        }
        case 'FIS_PRESION_SOLIDA': {
          const qId = makeUid('q-niv-fis-pres');
          const area = pickRandom([2, 4, 5]);
          const pres = pickRandom([20, 30, 40, 50]);
          const force = area * pres;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'FLUIDOS',
            subjectId: 'fis_fluidos_termo',
            topicId: 'tema-niv-fis-presion-solida',
            topicName: 'Presión en Sólidos (P = F/A)',
            subtopicId: 'sub-niv-fis-presion-solida',
            subtopicName: 'Fuerza por Unidad de Área',
            conceptFamilyId: 'fam-niv-fis-presion-solida',
            difficultyLevel: 2,
            estimatedSeconds: 45,
            questionLatex: `Una caja ejerce una fuerza de $F = ${force}\\text{ N}$ apoyada sobre una base de área $A = ${area}\\text{ m}^2$. ¿Qué **presión ($P$)** ejerce sobre el piso?`,
            diagramImageUrl: `svg://physics-free-body?m=A%3D${area}m%C2%B2&w=F%3D${force}N&up=P%3D${pres}Pa`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${pres}\\text{ Pa}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $P = \\frac{F}{A} = \\frac{${force}}{${area}} = ${pres}\\text{ Pa}$.` },
              [
                { textLatex: `$${force * area}\\text{ Pa}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Multiplicaste fuerza por área en vez de dividir $F / A$.' },
                { textLatex: `$${force - area}\\text{ Pa}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'La presión es una división ($F / A$), no una resta.' },
                { textLatex: `$${pres * 2}\\text{ Pa}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Revisa la división ${force} ÷ ${area}.` }
              ]
            ),
            trapAnalysis: 'Multiplicar fuerza por área en lugar de dividir $F / A$.',
            stepByStepSolution: `1. Aplicamos la fórmula de presión en sólidos:\n$$P = \\frac{F}{A}$$\n2. Dividimos:\n$$P = \\frac{${force}}{${area}} = ${pres}\\text{ Pa}$$`,
            examTip: 'Unidad de presión: $\\text{N/m}^2 = \\text{Pascal (Pa)}$.',
            mashalAnalogy: 'Con raquetas anchas en la nieve (más área), tu presión baja y no te hundes.',
            goldenRule: '$P = \\frac{F}{A}$ (Pascales).',
            lifelineHint: `Divide la fuerza (${force} N) entre el área (${area} m²).`,
            bibliographicSource: 'Física Escolar Selah — Presión en Sólidos'
          };
          break;
        }
        case 'FIS_NOTACION_DESPEJE': {
          const qId = makeUid('q-niv-fis-not');
          const isDespeje = i % 2 === 0;
          if (isDespeje) {
            const v = pickRandom([4, 5, 8, 10, 12]);
            const t = pickRandom([3, 4, 5, 6]);
            const d = v * t;
            candidate = {
              id: qId,
              templateId: tplId,
              area: 'MAGNITUDES',
              subjectId: 'fis_magnitudes',
              topicId: 'tema-niv-fis-notacion-despeje',
              topicName: 'Notación Científica y Despeje de Fórmulas',
              subtopicId: 'sub-niv-fis-notacion-despeje',
              subtopicName: 'Despeje de Variables',
              conceptFamilyId: 'fam-niv-fis-notacion-despeje',
              difficultyLevel: 1,
              estimatedSeconds: 45,
              questionLatex: `Sabiendo que $v = \\frac{d}{t}$, si un ciclista recorre $d = ${d}\\text{ m}$ a velocidad $v = ${v}\\text{ m/s}$, ¿cuál es el despeje correcto y el tiempo $t$?`,
              diagramImageUrl: 'svg://equation-balance?left=v%20%C2%B7%20t&right=d&hint=Pasa%20v%20dividiendo%3A%20t%20%3D%20d%20%2F%20v',
              options: buildBalancedOptions(
                qId,
                { textLatex: `$t = \\frac{d}{v} = ${t}\\text{ s}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $v \\cdot t = d \\Rightarrow t = \\frac{d}{v} = \\frac{${d}}{${v}} = ${t}\\text{ s}$.` },
                [
                  { textLatex: `$t = d \\cdot v = ${d * v}\\text{ s}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Multiplicaste $d \\cdot v$ en lugar de pasar $v$ dividiendo.' },
                  { textLatex: `$t = \\frac{v}{d} = ${Number((v / d).toFixed(2))}\\text{ s}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Invertiste la fracción: la distancia $d$ queda arriba y la velocidad $v$ abajo.' },
                  { textLatex: `$t = d - v = ${d - v}\\text{ s}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'Lo que multiplica pasa dividiendo, no restando.' }
                ]
              ),
              trapAnalysis: 'Invertir la fracción al despejar ($t = v/d$ en vez de $t = d/v$) o multiplicar en vez de dividir.',
              stepByStepSolution: `1. Partimos de la fórmula:\n$$v = \\frac{d}{t}$$\n2. El tiempo $t$ que divide pasa multiplicando:\n$$v \\cdot t = d$$\n3. La velocidad $v$ que multiplica pasa dividiendo:\n$$t = \\frac{d}{v} = \\frac{${d}}{${v}} = ${t}\\text{ s}$$`,
              examTip: 'Usa el triángulo mágico: tapa la letra que buscas ($t$) y te queda $d$ arriba de $v$ ($d/v$).',
              mashalAnalogy: 'Despejar es dejar sola a la incógnita: lo que está dividiendo abajo cruza el igual multiplicando.',
              goldenRule: 'Si divide pasa multiplicando; si multiplica pasa dividiendo.',
              lifelineHint: `Primero pasa $t$ multiplicando a la izquierda: $v \\cdot t = d$, luego pasa $v$ dividiendo.`,
              bibliographicSource: 'Física Escolar Selah — Despeje de Fórmulas'
            };
          } else {
            const coef = pickRandom([2, 3, 4, 5, 6]);
            const exp = pickRandom([3, 4, 5]);
            const val = coef * Math.pow(10, exp);
            candidate = {
              id: qId,
              templateId: tplId,
              area: 'MAGNITUDES',
              subjectId: 'fis_magnitudes',
              topicId: 'tema-niv-fis-notacion-despeje',
              topicName: 'Notación Científica y Despeje de Fórmulas',
              subtopicId: 'sub-niv-fis-notacion-despeje',
              subtopicName: 'Potencias de 10',
              conceptFamilyId: 'fam-niv-fis-notacion-despeje',
              difficultyLevel: 2,
              estimatedSeconds: 45,
              questionLatex: `¿Cómo se escribe $${val.toLocaleString('en-US').replace(/,/g, '\\,')}\\text{ m}$ en notación científica?`,
              diagramImageUrl: 'svg://metric-stairs?from=km&to=m&family=length',
              options: buildBalancedOptions(
                qId,
                { textLatex: `$${coef} \\times 10^{${exp}}\\text{ m}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: hay ${exp} ceros después del ${coef}, por eso es $${coef} \\times 10^{${exp}}$.` },
                [
                  { textLatex: `$${coef} \\times 10^{${exp + 1}}\\text{ m}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Contaste un cero de más; cuenta exactamente los ${exp} ceros.` },
                  { textLatex: `$${coef} \\times 10^{-${exp}}\\text{ m}$`, isCorrect: false, cognitiveTrapType: 'ERROR_SIGNO', explanationLatex: 'El exponente negativo es para números menores que 1 (como $0.00${coef}$), no para números grandes.' },
                  { textLatex: `$${coef * 10} \\times 10^{${exp}}\\text{ m}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'En notación científica el número delante debe estar entre $1$ y $9.99$.' }
                ]
              ),
              trapAnalysis: 'Confundir exponente positivo (números grandes) con negativo (números pequeños) o contar mal los ceros.',
              stepByStepSolution: `1. Identificamos el primer dígito distinto de cero: $${coef}$.\n2. Contamos cuántos lugares se corre la coma hacia la izquierda hasta quedar después del $${coef}$: $${exp}$ lugares.\n3. Como es un número grande, el exponente es positivo:\n$$${coef} \\times 10^{${exp}}\\text{ m}$$`,
              examTip: 'Números grandes ($\\ge 10$) tienen exponente positivo; números chiquitos ($< 1$) tienen exponente negativo.',
              mashalAnalogy: 'El exponente de 10 cuenta cuántos ceros o pasos saltó la coma decimal.',
              goldenRule: '$a \\times 10^n$ con $1 \\le a < 10$.',
              lifelineHint: `Cuenta cuántos ceros acompañan al ${coef}.`,
              bibliographicSource: 'Física Escolar Selah — Notación Científica'
            };
          }
          break;
        }
        case 'FIS_VECTORES_SUMA_ANALITICA': {
          const qId = makeUid('q-niv-fis-vsum');
          const pairs = [
            { rx: 6, ry: 8, r: 10 },
            { rx: 3, ry: 4, r: 5 },
            { rx: 5, ry: 12, r: 13 },
            { rx: 8, ry: 15, r: 17 }
          ];
          const p = pickRandom(pairs);
          const f1x = p.rx + 4;
          const f2x = 4;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'VECTORES',
            subjectId: 'fis_magnitudes',
            topicId: 'tema-niv-fis-vec-suma-analitica',
            topicName: 'Suma de Vectores por Componentes',
            subtopicId: 'sub-niv-fis-vec-suma-analitica',
            subtopicName: 'Resultante por Descomposición X e Y',
            conceptFamilyId: 'fam-niv-fis-vec-suma-analitica',
            difficultyLevel: 3,
            estimatedSeconds: 70,
            questionLatex: `Sobre un punto actúan fuerzas con componentes: $\\vec{F}_1 = (${f1x}\\text{ N},\\; ${p.ry}\\text{ N})$ y $\\vec{F}_2 = (-${f2x}\\text{ N},\\; 0\\text{ N})$. Halla el módulo de la resultante $R$.`,
            diagramImageUrl: buildVector2DRecipe(p.rx, p.ry, `R=${p.r} N`),
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${p.r}\\text{ N}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $R_x = ${f1x} - ${f2x} = ${p.rx}\\text{ N}$, $R_y = ${p.ry}\\text{ N} \\Rightarrow R = \\sqrt{${p.rx}^2 + ${p.ry}^2} = ${p.r}\\text{ N}$.` },
              [
                { textLatex: `$${p.rx + p.ry}\\text{ N}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Sumaste $R_x + R_y$ directamente en vez de usar Pitágoras.' },
                { textLatex: `$${p.r * p.r}\\text{ N}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'Olvidaste sacar la raíz cuadrada al final.' },
                { textLatex: `$${Math.abs(p.rx - p.ry)}\\text{ N}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Las componentes perpendiculares ($X$ e $Y$) no se restan entre sí.' }
              ]
            ),
            trapAnalysis: 'Mezclar componentes $X$ con $Y$ o olvidar la raíz cuadrada final en Pitágoras.',
            stepByStepSolution: `1. Sumamos solo las componentes horizontales ($X$):\n$$R_x = ${f1x} + (-${f2x}) = ${p.rx}\\text{ N}$$\n2. Sumamos solo las componentes verticales ($Y$):\n$$R_y = ${p.ry} + 0 = ${p.ry}\\text{ N}$$\n3. Aplicamos Pitágoras para hallar la resultante:\n$$R = \\sqrt{${p.rx}^2 + ${p.ry}^2} = \\sqrt{${p.rx * p.rx} + ${p.ry * p.ry}} = \\sqrt{${p.r * p.r}} = ${p.r}\\text{ N}$$`,
            examTip: 'Nunca mezcles $X$ con $Y$: primero ordena dos listas ($\\sum F_x$ y $\\sum F_y$) y al final Pitágoras.',
            mashalAnalogy: 'Es como contar primero todos los billetes de Bs. 10 y aparte las monedas de Bs. 1 antes de sacar el total.',
            goldenRule: '$R_x = \\sum F_x$, $R_y = \\sum F_y$, $R = \\sqrt{R_x^2 + R_y^2}$.',
            lifelineHint: `Resta primero en $X$: $${f1x} - ${f2x} = ${p.rx}$, y luego aplica $\\sqrt{R_x^2 + R_y^2}$.`,
            bibliographicSource: 'Física Escolar Selah — Suma Analítica de Vectores'
          };
          break;
        }
        case 'FIS_LONGITUD_CM': {
          const qId = makeUid('q-niv-fis-lcm');
          const m = pickRandom([2, 3, 4, 2.5, 1.5]);
          const cm = m * 100;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'MAGNITUDES',
            subjectId: 'fis_magnitudes',
            topicId: 'tema-niv-fis-longitud-cm',
            topicName: 'Longitud: Metros y Centímetros',
            subtopicId: 'sub-niv-fis-longitud-cm',
            subtopicName: 'Conversión m a cm',
            conceptFamilyId: 'fam-niv-fis-unidades',
            difficultyLevel: 1,
            estimatedSeconds: 30,
            questionLatex: `Una mesa mide $${m}\\text{ m}$ de largo. ¿Cuántos centímetros ($\\text{cm}$) mide?`,
            diagramImageUrl: 'svg://metric-stairs?from=m&to=cm&family=length',
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${cm}\\text{ cm}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $1\\text{ m} = 100\\text{ cm} \\Rightarrow ${m} \\times 100 = ${cm}\\text{ cm}$.` },
              [
                { textLatex: `$${m * 1000}\\text{ cm}$`, isCorrect: false, cognitiveTrapType: 'CONVERSION_UNIDADES', explanationLatex: 'Multiplicar por 1000 es para pasar de km a m, no de m a cm.' },
                { textLatex: `$${m * 10}\\text{ cm}$`, isCorrect: false, cognitiveTrapType: 'CONVERSION_UNIDADES', explanationLatex: 'Multiplicaste por 10 en lugar de 100.' },
                { textLatex: `$${m / 100}\\text{ cm}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'De unidad grande (m) a chica (cm) se multiplica.' }
              ]
            ),
            trapAnalysis: 'Multiplicar por 1000 en lugar de 100.',
            stepByStepSolution: `1. $1\\text{ m} = 100\\text{ cm}$.\n2. Multiplicamos:\n$$${m} \\times 100 = ${cm}\\text{ cm}$$`,
            examTip: 'Centi significa 100: $1\\text{ m} = 100\\text{ cm}$.',
            mashalAnalogy: 'Un metro es como 1 Bs. partido en 100 centavos.',
            goldenRule: '$1\\text{ m} = 100\\text{ cm}$ · $1\\text{ cm} = 10\\text{ mm}$.',
            lifelineHint: `Multiplica ${m} × 100.`,
            bibliographicSource: 'Física Escolar Selah — Longitud'
          };
          break;
        }
        case 'FIS_TIEMPO_HORAS': {
          const qId = makeUid('q-niv-fis-th');
          const h = pickRandom([1, 2, 3, 0.5]);
          const s = h * 3600;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'MAGNITUDES',
            subjectId: 'fis_magnitudes',
            topicId: 'tema-niv-fis-tiempo-horas',
            topicName: 'Tiempo: Horas a Segundos',
            subtopicId: 'sub-niv-fis-tiempo-horas',
            subtopicName: '1 h = 3600 s',
            conceptFamilyId: 'fam-niv-fis-tiempo',
            difficultyLevel: 1,
            estimatedSeconds: 35,
            questionLatex: `Un viaje en flota dura $${h}\\text{ h}$. ¿Cuántos segundos ($\\text{s}$) dura el viaje?`,
            diagramImageUrl: `svg://number-line?start=0&jump=${s}&label=${h}+h+%C3%97+3600+%3D+${s}+s`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${s}\\text{ s}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $1\\text{ h} = 3600\\text{ s} \\Rightarrow ${h} \\times 3600 = ${s}\\text{ s}$.` },
              [
                { textLatex: `$${h * 60}\\text{ s}$`, isCorrect: false, cognitiveTrapType: 'CONVERSION_UNIDADES', explanationLatex: 'Multiplicar por 60 te da MINUTOS, falta multiplicar por 60 otra vez para segundos.' },
                { textLatex: `$${h * 1000}\\text{ s}$`, isCorrect: false, cognitiveTrapType: 'CONVERSION_UNIDADES', explanationLatex: 'El reloj no usa 1000, usa 3600.' },
                { textLatex: `$${s + 60}\\text{ s}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Revisa la multiplicación ${h} × 3600.` }
              ]
            ),
            trapAnalysis: 'Multiplicar horas por 60 en lugar de 3600.',
            stepByStepSolution: `1. $1\\text{ h} = 60\\text{ min} = 3600\\text{ s}$.\n2. Multiplicamos:\n$$${h} \\times 3600 = ${s}\\text{ s}$$`,
            examTip: 'Horas → segundos = $\\times 3600$.',
            mashalAnalogy: '1 hora son 60 minutos y cada minuto son 60 segundos: $60 \\times 60 = 3600$.',
            goldenRule: '$1\\text{ h} = 3600\\text{ s}$.',
            lifelineHint: `Multiplica ${h} × 3600.`,
            bibliographicSource: 'Física Escolar Selah — Tiempo'
          };
          break;
        }
        case 'FIS_MASA_TONELADA': {
          const qId = makeUid('q-niv-fis-mton');
          const t = pickRandom([2, 3, 4, 5, 1.5]);
          const kg = t * 1000;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'MAGNITUDES',
            subjectId: 'fis_magnitudes',
            topicId: 'tema-niv-fis-masa-tonelada',
            topicName: 'Masa Grande: Toneladas',
            subtopicId: 'sub-niv-fis-masa-tonelada',
            subtopicName: '1 t = 1000 kg',
            conceptFamilyId: 'fam-niv-fis-masa',
            difficultyLevel: 1,
            estimatedSeconds: 30,
            questionLatex: `Un camión transporta $${t}\\text{ toneladas (t)}$ de carga. ¿Cuántos kilogramos ($\\text{kg}$) son?`,
            diagramImageUrl: 'svg://metric-stairs?from=t&to=kg&family=mass',
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${kg}\\text{ kg}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $1\\text{ t} = 1000\\text{ kg} \\Rightarrow ${t} \\times 1000 = ${kg}\\text{ kg}$.` },
              [
                { textLatex: `$${t * 100}\\text{ kg}$`, isCorrect: false, cognitiveTrapType: 'CONVERSION_UNIDADES', explanationLatex: 'Una tonelada tiene 1000 kg, no 100 kg.' },
                { textLatex: `$${t * 10}\\text{ kg}$`, isCorrect: false, cognitiveTrapType: 'CONVERSION_UNIDADES', explanationLatex: 'Multiplicaste por 10 en lugar de 1000.' },
                { textLatex: `$${t / 1000}\\text{ kg}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'De unidad grande (t) a chica (kg) se multiplica.' }
              ]
            ),
            trapAnalysis: 'Multiplicar por 100 en lugar de 1000.',
            stepByStepSolution: `1. $1\\text{ t} = 1000\\text{ kg}$.\n2. Multiplicamos:\n$$${t} \\times 1000 = ${kg}\\text{ kg}$$`,
            examTip: '$1\\text{ t} = 1000\\text{ kg}$.',
            mashalAnalogy: '1 tonelada equivale a 1000 bolsas de arroz de 1 kilo.',
            goldenRule: '$1\\text{ t} = 1000\\text{ kg}$.',
            lifelineHint: `Multiplica ${t} × 1000.`,
            bibliographicSource: 'Física Escolar Selah — Masa'
          };
          break;
        }
        case 'FIS_VOLUMEN_M3': {
          const qId = makeUid('q-niv-fis-vm3');
          const m3 = pickRandom([2, 3, 4, 5]);
          const litros = m3 * 1000;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'MAGNITUDES',
            subjectId: 'fis_magnitudes',
            topicId: 'tema-niv-fis-volumen-m3',
            topicName: 'Volumen Grande: Metros Cúbicos',
            subtopicId: 'sub-niv-fis-volumen-m3',
            subtopicName: '1 m³ = 1000 L',
            conceptFamilyId: 'fam-niv-fis-masa',
            difficultyLevel: 1,
            estimatedSeconds: 35,
            questionLatex: `Un tanque de agua tiene una capacidad de $${m3}\\text{ m}^3$. ¿Cuántos **Litros (L)** caben en el tanque?`,
            diagramImageUrl: `svg://physics-fluid?mode=density&a=${m3}+m%C2%B3&b=${litros}+L&c=1+m%C2%B3+%3D+1000+L`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${litros}\\text{ L}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $1\\text{ m}^3 = 1000\\text{ L} \\Rightarrow ${m3} \\times 1000 = ${litros}\\text{ L}$.` },
              [
                { textLatex: `$${m3 * 100}\\text{ L}$`, isCorrect: false, cognitiveTrapType: 'CONVERSION_UNIDADES', explanationLatex: 'En 1 m³ caben 1000 Litros, no 100.' },
                { textLatex: `$${m3}\\text{ L}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Un metro cúbico es gigante comparado con 1 Litro: caben 1000 Litros.' },
                { textLatex: `$${m3 * 10}\\text{ L}$`, isCorrect: false, cognitiveTrapType: 'CONVERSION_UNIDADES', explanationLatex: 'Multiplicaste por 10 en lugar de 1000.' }
              ]
            ),
            trapAnalysis: 'Confundir 1 m³ con 1 Litro o multiplicar por 100.',
            stepByStepSolution: `1. $1\\text{ m}^3 = 1000\\text{ L}$.\n2. Multiplicamos:\n$$${m3} \\times 1000 = ${litros}\\text{ L}$$`,
            examTip: 'Tanque cúbico de 1 m × 1 m × 1 m = 1000 Litros.',
            mashalAnalogy: 'En una caja de 1 metro por lado caben 1000 botellas de 1 Litro.',
            goldenRule: '$1\\text{ m}^3 = 1000\\text{ L}$.',
            lifelineHint: `Multiplica ${m3} × 1000.`,
            bibliographicSource: 'Física Escolar Selah — Volumen'
          };
          break;
        }
        case 'FIS_NOTACION_NEGATIVA': {
          const qId = makeUid('q-niv-fis-nneg');
          const coef = pickRandom([2, 3, 4, 5, 7]);
          const exp = pickRandom([2, 3, 4]);
          const decStr = '0.' + '0'.repeat(exp - 1) + coef;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'MAGNITUDES',
            subjectId: 'fis_magnitudes',
            topicId: 'tema-niv-fis-notacion-negativa',
            topicName: 'Notación Científica: Números Diminutos',
            subtopicId: 'sub-niv-fis-notacion-negativa',
            subtopicName: 'Exponentes Negativos',
            conceptFamilyId: 'fam-niv-fis-notacion-cientifica',
            difficultyLevel: 2,
            estimatedSeconds: 40,
            questionLatex: `Escribe el número diminuto $${decStr}\\text{ m}$ en notación científica.`,
            diagramImageUrl: 'svg://metric-stairs?from=cm&to=m&family=length',
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${coef} \\times 10^{-${exp}}\\text{ m}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: la coma salta ${exp} lugares a la derecha y lleva signo menos: $${coef} \\times 10^{-${exp}}$.` },
              [
                { textLatex: `$${coef} \\times 10^{${exp}}\\text{ m}$`, isCorrect: false, cognitiveTrapType: 'ERROR_SIGNO', explanationLatex: 'Como es menor que 1 ($0.0...$), el exponente debe ser NEGATIVO.' },
                { textLatex: `$${coef} \\times 10^{-${exp - 1}}\\text{ m}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'Cuenta también el salto para pasar el dígito.' },
                { textLatex: `$${coef} \\times 10^{-${exp + 1}}\\text{ m}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Son exactamente ${exp} saltos.` }
              ]
            ),
            trapAnalysis: 'Olvidar el signo negativo en números menores que 1.',
            stepByStepSolution: `1. Movemos la coma hacia la derecha hasta pasar el $${coef}$: son $${exp}$ lugares.\n2. Como el número es menor que $1$, el exponente es negativo:\n$$${coef} \\times 10^{-${exp}}\\text{ m}$$`,
            examTip: 'Cuenta todos los ceros (incluido el primero) y pon ese número con signo menos.',
            mashalAnalogy: 'El exponente negativo indica algo microscópico.',
            goldenRule: '$0.\\underbrace{00\\dots}_{n}a = a \\times 10^{-n}$.',
            lifelineHint: `Cuenta cuántos lugares salta la coma hasta pasar el ${coef}.`,
            bibliographicSource: 'Física Escolar Selah — Notación Negativa'
          };
          break;
        }
        case 'FIS_MRU_VEL_TIEMPO': {
          const qId = makeUid('q-niv-fis-mruvt');
          const v = pickRandom([5, 8, 10, 12, 20]);
          const t = pickRandom([3, 4, 5, 6]);
          const d = v * t;
          const askV = i % 2 === 0;
          if (askV) {
            candidate = {
              id: qId,
              templateId: tplId,
              area: 'CINEMÁTICA',
              subjectId: 'fis_cinematica',
              topicId: 'tema-niv-fis-mru-velocidad-tiempo',
              topicName: 'MRU: Calcular Velocidad y Tiempo',
              subtopicId: 'sub-niv-fis-mru-vel-tiempo',
              subtopicName: 'v = d / t',
              conceptFamilyId: 'fam-niv-fis-mru-basico',
              difficultyLevel: 1,
              estimatedSeconds: 35,
              questionLatex: `Un corredor recorre $d = ${d}\\text{ m}$ en $t = ${t}\\text{ s}$ con velocidad constante. ¿Cuál es su **velocidad ($v$)**?`,
              diagramImageUrl: `svg://physics-motion?mode=mru&v=${v}+m%2Fs&t=${t}+s&d=${d}+m`,
              options: buildBalancedOptions(
                qId,
                { textLatex: `$${v}\\text{ m/s}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $v = \\frac{d}{t} = \\frac{${d}}{${t}} = ${v}\\text{ m/s}$.` },
                [
                  { textLatex: `$${d * t}\\text{ m/s}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Multiplicaste en lugar de dividir $d / t$.' },
                  { textLatex: `$${d - t}\\text{ m/s}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'La velocidad es una división, no una resta.' },
                  { textLatex: `$${v + 2}\\text{ m/s}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Revisa la división ${d} ÷ ${t}.` }
                ]
              ),
              trapAnalysis: 'Multiplicar distancia por tiempo en lugar de dividir $d / t$.',
              stepByStepSolution: `1. Fórmula de velocidad:\n$$v = \\frac{d}{t}$$\n2. Dividimos:\n$$v = \\frac{${d}}{${t}} = ${v}\\text{ m/s}$$`,
              examTip: 'Tapa $v$ en el triángulo: queda $d$ arriba de $t$ ($d/t$).',
              mashalAnalogy: `Si recorres ${d} metros en ${t} segundos, avanzas ${v} metros cada segundo.`,
              goldenRule: '$v = \\frac{d}{t}$ · $t = \\frac{d}{v}$.',
              lifelineHint: `Divide ${d} ÷ ${t}.`,
              bibliographicSource: 'Física Escolar Selah — MRU'
            };
          } else {
            candidate = {
              id: qId,
              templateId: tplId,
              area: 'CINEMÁTICA',
              subjectId: 'fis_cinematica',
              topicId: 'tema-niv-fis-mru-velocidad-tiempo',
              topicName: 'MRU: Calcular Velocidad y Tiempo',
              subtopicId: 'sub-niv-fis-mru-vel-tiempo',
              subtopicName: 't = d / v',
              conceptFamilyId: 'fam-niv-fis-mru-basico',
              difficultyLevel: 1,
              estimatedSeconds: 35,
              questionLatex: `Un bus avanza a $v = ${v}\\text{ m/s}$ y debe recorrer $d = ${d}\\text{ m}$. ¿Cuánto **tiempo ($t$)** tarda?`,
              diagramImageUrl: `svg://physics-motion?mode=mru&v=${v}+m%2Fs&t=${t}+s&d=${d}+m`,
              options: buildBalancedOptions(
                qId,
                { textLatex: `$${t}\\text{ s}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $t = \\frac{d}{v} = \\frac{${d}}{${v}} = ${t}\\text{ s}$.` },
                [
                  { textLatex: `$${d * v}\\text{ s}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Multiplicaste en lugar de dividir $d / v$.' },
                  { textLatex: `$${d - v}\\text{ s}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'El tiempo se halla dividiendo $d / v$.' },
                  { textLatex: `$${t + 3}\\text{ s}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Revisa la división ${d} ÷ ${v}.` }
                ]
              ),
              trapAnalysis: 'Multiplicar distancia por velocidad en lugar de dividir $d / v$.',
              stepByStepSolution: `1. Fórmula de tiempo:\n$$t = \\frac{d}{v}$$\n2. Dividimos:\n$$t = \\frac{${d}}{${v}} = ${t}\\text{ s}$$`,
              examTip: 'Tapa $t$ en el triángulo: queda $d$ arriba de $v$ ($d/v$).',
              mashalAnalogy: `Si avanzas ${v} m cada segundo, para llegar a ${d} m necesitas ${t} segundos.`,
              goldenRule: '$t = \\frac{d}{v}$.',
              lifelineHint: `Divide ${d} ÷ ${v}.`,
              bibliographicSource: 'Física Escolar Selah — MRU'
            };
          }
          break;
        }
        case 'FIS_MRUV_DISTANCIA': {
          const qId = makeUid('q-niv-fis-mruvd');
          const a = pickRandom([2, 4, 6]);
          const t = pickRandom([2, 3, 4]);
          const d = 0.5 * a * t * t;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'CINEMÁTICA',
            subjectId: 'fis_cinematica',
            topicId: 'tema-niv-fis-mruv-distancia',
            topicName: 'MRUV: Distancia Acelerada',
            subtopicId: 'sub-niv-fis-mruv-distancia',
            subtopicName: 'd = ½·a·t²',
            conceptFamilyId: 'fam-niv-fis-mruv',
            difficultyLevel: 2,
            estimatedSeconds: 45,
            questionLatex: `Un auto parte del reposo ($v_0 = 0$) y acelera a $a = ${a}\\text{ m/s}^2$ durante $t = ${t}\\text{ s}$. ¿Qué distancia $d$ recorre?`,
            diagramImageUrl: `svg://physics-motion?mode=mruv&v=0+%E2%86%92+${a * t}+m%2Fs&t=${t}+s&d=${a}+m%2Fs%C2%B2`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${d}\\text{ m}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $d = \\frac{1}{2}(${a})(${t}^2) = ${0.5 * a} \\times ${t * t} = ${d}\\text{ m}$.` },
              [
                { textLatex: `$${a * t * t}\\text{ m}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Olvidaste multiplicar por $\\frac{1}{2}$ (dividir entre 2).' },
                { textLatex: `$${a * t}\\text{ m}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: `$${a * t}$ es la velocidad final ($v_f$), no la distancia.` },
                { textLatex: `$${0.5 * a * t}\\text{ m}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'Olvidaste elevar el tiempo al cuadrado ($t^2$).' }
              ]
            ),
            trapAnalysis: 'Olvidar el factor $\\frac{1}{2}$ o el cuadrado $t^2$.',
            stepByStepSolution: `1. Como parte del reposo ($v_0 = 0$):\n$$d = \\frac{1}{2} a t^2$$\n2. Reemplazamos:\n$$d = \\frac{1}{2}(${a})(${t}^2) = ${0.5 * a} \\times ${t * t} = ${d}\\text{ m}$$`,
            examTip: 'Primero eleva $t^2$, luego multiplica por $a$ y divide entre 2.',
            mashalAnalogy: 'Cada segundo que aceleras das pasos más grandes.',
            goldenRule: '$d = v_0 t + \\frac{1}{2} a t^2$.',
            lifelineHint: `Calcula ${t}² = ${t * t}, multiplica por ${a} y divide entre 2.`,
            bibliographicSource: 'Física Escolar Selah — MRUV'
          };
          break;
        }
        case 'FIS_TIRO_ALTURA': {
          const qId = makeUid('q-niv-fis-thmax');
          const v0 = pickRandom([20, 30, 40]);
          const hmax = (v0 * v0) / 20;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'CINEMÁTICA',
            subjectId: 'fis_cinematica',
            topicId: 'tema-niv-fis-tiro-altura',
            topicName: 'Tiro Vertical: Altura Máxima',
            subtopicId: 'sub-niv-fis-tiro-altura',
            subtopicName: 'h máx = v₀² / 2g',
            conceptFamilyId: 'fam-niv-fis-tiro-vert',
            difficultyLevel: 2,
            estimatedSeconds: 45,
            questionLatex: `Se lanza una pelota verticalmente hacia arriba con $v_0 = ${v0}\\text{ m/s}$ ($g = 10\\text{ m/s}^2$). ¿Qué **altura máxima ($h_{\\max}$)** alcanza?`,
            diagramImageUrl: `svg://physics-motion?mode=up&v=${v0}+m%2Fs&t=${v0 / 10}+s&h=${hmax}+m`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${hmax}\\text{ m}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $h_{\\max} = \\frac{v_0^2}{2g} = \\frac{${v0}^2}{20} = \\frac{${v0 * v0}}{20} = ${hmax}\\text{ m}$.` },
              [
                { textLatex: `$${(v0 * v0) / 10}\\text{ m}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Dividiste entre $g = 10$ en lugar de $2g = 20$.' },
                { textLatex: `$${v0 / 10}\\text{ m}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: `$${v0 / 10}$ es el tiempo de subida en segundos, no la altura.` },
                { textLatex: `$${hmax + 10}\\text{ m}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Revisa la división ${v0 * v0} ÷ 20.` }
              ]
            ),
            trapAnalysis: 'Dividir entre $10$ en lugar de $20$ ($2g$) o olvidar elevar $v_0^2$.',
            stepByStepSolution: `1. Fórmula de altura máxima:\n$$h_{\\max} = \\frac{v_0^2}{2g}$$\n2. Reemplazamos:\n$$h_{\\max} = \\frac{${v0}^2}{2(10)} = \\frac{${v0 * v0}}{20} = ${hmax}\\text{ m}$$`,
            examTip: 'Con $g = 10$, siempre divides $v_0^2$ entre $20$.',
            mashalAnalogy: 'Mientras más rápido lanzas la pelota hacia arriba, mucho más alto sube.',
            goldenRule: '$h_{\\max} = \\frac{v_0^2}{2g}$.',
            lifelineHint: `Eleva ${v0}² y divide entre 20.`,
            bibliographicSource: 'Física Escolar Selah — Tiro Vertical'
          };
          break;
        }
        case 'FIS_PARABOLICO_OBLICUO': {
          const qId = makeUid('q-niv-fis-pobl');
          const v0 = pickRandom([20, 40, 60]);
          const vy = v0 * 0.5; // sen(30°) = 0.5
          const ts = vy / 10;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'CINEMÁTICA',
            subjectId: 'fis_cinematica',
            topicId: 'tema-niv-fis-parabolico-oblicuo',
            topicName: 'Tiro Parabólico Oblicuo',
            subtopicId: 'sub-niv-fis-parabolico-oblicuo',
            subtopicName: 'Componente vertical vy',
            conceptFamilyId: 'fam-niv-fis-parabolico',
            difficultyLevel: 3,
            estimatedSeconds: 55,
            questionLatex: `Un balón es pateado con velocidad $v_0 = ${v0}\\text{ m/s}$ formando un ángulo de $30^\\circ$ con el piso ($\\sin 30^\\circ = 0.5$, $g = 10\\text{ m/s}^2$). ¿Cuál es la componente vertical inicial $v_y$ y cuánto tarda en subir?`,
            diagramImageUrl: `svg://projectile-motion?v0=${v0}+m%2Fs&angle=30&h=ts+%3D+${ts}+s`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$v_y = ${vy}\\text{ m/s}$ y sube en $${ts}\\text{ s}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $v_y = ${v0} \\cdot \\sin(30^\\circ) = ${vy}\\text{ m/s}$ y $t_s = ${vy} / 10 = ${ts}\\text{ s}$.` },
              [
                { textLatex: `$v_y = ${v0}\\text{ m/s}$ y sube en $${v0 / 10}\\text{ s}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Usaste $v_0$ completa sin multiplicarla por $\\sin(30^\\circ) = 0.5$.' },
                { textLatex: `$v_y = ${vy}\\text{ m/s}$ y sube en $${ts * 2}\\text{ s}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: `$${ts * 2}\\text{ s}$ es el tiempo total de vuelo, no solo el de subida.` },
                { textLatex: `$v_y = ${vy * 2}\\text{ m/s}$ y sube en $${ts}\\text{ s}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Revisa $${v0} \\times 0.5 = ${vy}$.` }
              ]
            ),
            trapAnalysis: 'Usar $v_0$ sin proyectar con $\\sin\\theta$ o confundir tiempo de subida con vuelo.',
            stepByStepSolution: `1. Hallamos la velocidad vertical con seno:\n$$v_y = v_0 \\cdot \\sin(30^\\circ) = ${v0} \\times 0.5 = ${vy}\\text{ m/s}$$\n2. Dividimos entre $g = 10$ para el tiempo de subida:\n$$t_s = \\frac{${vy}}{10} = ${ts}\\text{ s}$$`,
            examTip: 'Eje vertical $Y$ siempre usa $\\sin\\theta$.',
            mashalAnalogy: 'La patada se parte en dos: $v_x$ avanza por la cancha y $v_y$ sube al cielo.',
            goldenRule: '$v_y = v_0 \\sin\\theta$ · $t_s = \\frac{v_y}{g}$.',
            lifelineHint: `Multiplica ${v0} × 0.5 para hallar $v_y$, y luego divide entre 10.`,
            bibliographicSource: 'Física Escolar Selah — Tiro Parabólico'
          };
          break;
        }
        case 'FIS_POTENCIA_MEC': {
          const qId = makeUid('q-niv-fis-pmec');
          const p = pickRandom([20, 30, 40, 50]);
          const t = pickRandom([3, 4, 5, 6]);
          const w = p * t;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'ENERGÍA',
            subjectId: 'fis_dinamica',
            topicId: 'tema-niv-fis-potencia-mec',
            topicName: 'Potencia Mecánica (P = W/t)',
            subtopicId: 'sub-niv-fis-potencia-mec',
            subtopicName: 'Watts (J/s)',
            conceptFamilyId: 'fam-niv-fis-energia',
            difficultyLevel: 2,
            estimatedSeconds: 40,
            questionLatex: `Una grúa realiza un trabajo mecánico de $W = ${w}\\text{ J}$ en un tiempo de $t = ${t}\\text{ s}$. ¿Qué **potencia ($P$)** desarrolla?`,
            diagramImageUrl: `svg://physics-free-body?m=W+%3D+${w}+J&w=t+%3D+${t}+s&up=P+%3D+${p}+W`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${p}\\text{ W}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $P = \\frac{W}{t} = \\frac{${w}}{${t}} = ${p}\\text{ W}$.` },
              [
                { textLatex: `$${w * t}\\text{ W}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Multiplicaste en lugar de dividir $W / t$.' },
                { textLatex: `$${w - t}\\text{ W}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'La potencia es una división, no una resta.' },
                { textLatex: `$${p + 10}\\text{ W}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Revisa la división ${w} ÷ ${t}.` }
              ]
            ),
            trapAnalysis: 'Multiplicar trabajo por tiempo en lugar de dividir $W / t$.',
            stepByStepSolution: `1. Fórmula de potencia mecánica:\n$$P = \\frac{W}{t}$$\n2. Dividimos:\n$$P = \\frac{${w}}{${t}} = ${p}\\text{ W}$$`,
            examTip: 'Joules ÷ segundos = Watts.',
            mashalAnalogy: 'Más potencia significa hacer el mismo trabajo en menos tiempo.',
            goldenRule: '$P = \\frac{W}{t}$ (Watts).',
            lifelineHint: `Divide ${w} ÷ ${t}.`,
            bibliographicSource: 'Física Escolar Selah — Potencia Mecánica'
          };
          break;
        }
        case 'FIS_TIRO_PARABOLICO': {
          const qId = makeUid('q-niv-fis-par');
          const vx = pickRandom([10, 12, 15, 20]);
          const t = pickRandom([2, 3, 4]);
          const x = vx * t;
          const h = 5 * t * t;
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'CINEMÁTICA',
            subjectId: 'fis_cinematica',
            topicId: 'tema-niv-fis-parabolico',
            topicName: 'Movimiento Parabólico',
            subtopicId: 'sub-niv-fis-parabolico',
            subtopicName: 'Tiro Horizontal y Oblicuo',
            conceptFamilyId: 'fam-niv-fis-parabolico',
            difficultyLevel: 3,
            estimatedSeconds: 65,
            questionLatex: `Una pelota rueda fuera de una mesa con velocidad horizontal $v_x = ${vx}\\text{ m/s}$ y tarda $t = ${t}\\text{ s}$ en tocar el suelo ($g = 10\\text{ m/s}^2$). ¿Qué distancia horizontal $x$ recorre?`,
            diagramImageUrl: `svg://projectile-motion?v0=${vx}+m%2Fs&angle=0&h=${h}+m`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${x}\\text{ m}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: en el eje horizontal es MRU, $x = v_x \\cdot t = ${vx} \\times ${t} = ${x}\\text{ m}$.` },
              [
                { textLatex: `$${h}\\text{ m}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: `$${h}\\text{ m}$ es la altura vertical ($\\frac{1}{2}gt^2$), no el alcance horizontal.` },
                { textLatex: `$${Math.round(vx / t)}\\text{ m}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Dividiste en lugar de multiplicar $v_x \\cdot t$.' },
                { textLatex: `$${x + 5 * t * t}\\text{ m}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'La gravedad $g$ NO actúa en el eje horizontal.' }
              ]
            ),
            trapAnalysis: 'Meter la gravedad $g = 10\\text{ m/s}^2$ en el cálculo horizontal $x$.',
            stepByStepSolution: `1. En el movimiento parabólico, los ejes son independientes.\n2. En el eje horizontal ($X$) no hay gravedad, por lo tanto es MRU ($v_x$ constante):\n$$x = v_x \\cdot t$$\n3. Reemplazamos:\n$$x = ${vx} \\times ${t} = ${x}\\text{ m}$$`,
            examTip: 'Eje $X$ = MRU sin gravedad ($x = v_x t$). Eje $Y$ = Caída libre con gravedad ($h = 5t^2$).',
            mashalAnalogy: 'Hacia adelante la pelota viaja parejo como en autopista; hacia abajo cae como en caída libre.',
            goldenRule: 'Eje $X$: $x = v_{0x} \\cdot t$ · Eje $Y$: $h = \\frac{1}{2} g t^2$.',
            lifelineHint: `En horizontal no hay gravedad: solo multiplica $v_x \\cdot t$.`,
            bibliographicSource: 'Física Escolar Selah — Movimiento Parabólico'
          };
          break;
        }
        case 'FIS_PLANO_INCLINADO': {
          const qId = makeUid('q-niv-fis-pla');
          const m = pickRandom([4, 6, 8, 10]);
          const w = m * 10;
          const wx = w / 2; // sin(30°) = 0.5
          candidate = {
            id: qId,
            templateId: tplId,
            area: 'DINÁMICA',
            subjectId: 'fis_dinamica',
            topicId: 'tema-niv-fis-plano-inclinado',
            topicName: 'Plano Inclinado',
            subtopicId: 'sub-niv-fis-plano-inclinado',
            subtopicName: 'Descomposición del Peso en Rampas',
            conceptFamilyId: 'fam-niv-fis-plano-inclinado',
            difficultyLevel: 3,
            estimatedSeconds: 65,
            questionLatex: `Un bloque de $m = ${m}\\text{ kg}$ reposa sobre una rampa inclinada $30^\\circ$ ($g = 10\\text{ m/s}^2$, $\\sin 30^\\circ = 0.5$). ¿Qué fuerza $W_x$ intenta deslizarlo rampa abajo?`,
            diagramImageUrl: `svg://inclined-plane?angle=30&mass=${m}+kg&f=Wx+%3D+%3F`,
            options: buildBalancedOptions(
              qId,
              { textLatex: `$${wx}\\text{ N}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $W = ${m} \\times 10 = ${w}\\text{ N}$ y $W_x = ${w} \\cdot \\sin 30^\\circ = ${wx}\\text{ N}$.` },
              [
                { textLatex: `$${w}\\text{ N}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: `$${w}\\text{ N}$ es el peso total vertical, no la componente paralela a la rampa.` },
                { textLatex: `$${Math.round(m * 0.5)}\\text{ N}$`, isCorrect: false, cognitiveTrapType: 'CONVERSION_UNIDADES', explanationLatex: 'Olvidaste multiplicar la masa por $g = 10$ para obtener el peso en Newtons.' },
                { textLatex: `$${Math.round(w * 0.86)}\\text{ N}$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Usaste $\\cos 30^\\circ \\approx 0.86$, pero la componente que desliza usa $\\sin 30^\\circ = 0.5$.' }
              ]
            ),
            trapAnalysis: 'Usar $\\cos\\theta$ para la fuerza que desliza o olvidar multiplicar $m \\cdot g$.',
            stepByStepSolution: `1. Calculamos el peso total:\n$$W = m \\cdot g = ${m} \\times 10 = ${w}\\text{ N}$$\n2. La componente paralela a la rampa (la que desliza) usa $\\sin\\theta$:\n$$W_x = W \\cdot \\sin(30^\\circ) = ${w} \\times 0.5 = ${wx}\\text{ N}$$`,
            examTip: 'Regla nemotécnica: **S**eno = **S**e desliza por la rampa ($W\\sin\\theta$).',
            mashalAnalogy: 'Mientras más inclinada la resbaladilla, mayor parte de tu peso te empuja hacia abajo.',
            goldenRule: 'Desliza: $W_x = mg\\sin\\theta$ · Normal: $N = mg\\cos\\theta$.',
            lifelineHint: `Primero halla el peso $W = m \\cdot 10$ y luego multiplica por $\\sin 30^\\circ = 0.5$.`,
            bibliographicSource: 'Física Escolar Selah — Plano Inclinado'
          };
          break;
        }
        case 'FIS_GASES_IDEALES': {
          const qId = makeUid('q-niv-fis-gas');
          const p1 = pickRandom([2, 3, 4]);
          const v1 = pickRandom([6, 8, 10, 12]);
          const v2 = pickRandom([2, 3, 4]);
          const p2 = (p1 * v1) / v2;
          if (!Number.isInteger(p2)) {
            // Garantizar resultado entero limpio
            const v1Clean = v2 * pickRandom([2, 3]);
            const p2Clean = (p1 * v1Clean) / v2;
            candidate = {
              id: qId,
              templateId: tplId,
              area: 'TERMODINÁMICA',
              subjectId: 'fis_fluidos_termo',
              topicId: 'tema-niv-fis-gases-ideales',
              topicName: 'Leyes de los Gases Ideales',
              subtopicId: 'sub-niv-fis-gases-ideales',
              subtopicName: 'Ley de Boyle (T constante)',
              conceptFamilyId: 'fam-niv-fis-gases-ideales',
              difficultyLevel: 3,
              estimatedSeconds: 60,
              questionLatex: `Un gas ocupa $V_1 = ${v1Clean}\\text{ L}$ a una presión de $P_1 = ${p1}\\text{ atm}$. Si se comprime a temperatura constante hasta $V_2 = ${v2}\\text{ L}$, ¿cuál es su nueva presión $P_2$?`,
              diagramImageUrl: 'svg://equation-balance?left=P1%20%C2%B7%20V1&right=P2%20%C2%B7%20V2&hint=A%20menor%20volumen%2C%20mayor%20presi%C3%B3n',
              options: buildBalancedOptions(
                qId,
                { textLatex: `$${p2Clean}\\text{ atm}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $P_1 V_1 = P_2 V_2 \\Rightarrow P_2 = \\frac{${p1} \\times ${v1Clean}}{${v2}} = ${p2Clean}\\text{ atm}$.` },
                [
                  { textLatex: `$${Math.max(1, Math.round((p1 * v2) / v1Clean))}\\text{ atm}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Al comprimir el volumen, la presión debe SUBIR, no bajar.' },
                  { textLatex: `$${p1 + v1Clean - v2}\\text{ atm}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'La Ley de Boyle es proporcional (multiplicación), no sumas ni restas.' },
                  { textLatex: `$${p1 * v1Clean}\\text{ atm}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Olvidaste dividir entre el nuevo volumen $V_2$.' }
                ]
              ),
              trapAnalysis: 'Aplicar regla de tres directa (hacer bajar la presión cuando el volumen baja).',
              stepByStepSolution: `1. Como la temperatura es constante, aplicamos la Ley de Boyle:\n$$P_1 \\cdot V_1 = P_2 \\cdot V_2$$\n2. Despejamos $P_2$:\n$$P_2 = \\frac{P_1 \\cdot V_1}{V_2} = \\frac{${p1} \\times ${v1Clean}}{${v2}} = ${p2Clean}\\text{ atm}$$`,
              examTip: 'Si aplastas el gas (baja $V$), la presión sube en la misma proporción.',
              mashalAnalogy: 'Como apretar un globo: menos espacio adentro significa más choques y más presión.',
              goldenRule: '$P_1 V_1 = P_2 V_2$ (a $T$ constante).',
              lifelineHint: `Multiplica $P_1 \\cdot V_1$ y divide entre $V_2$.`,
              bibliographicSource: 'Física Escolar Selah — Gases Ideales'
            };
          } else {
            candidate = {
              id: qId,
              templateId: tplId,
              area: 'TERMODINÁMICA',
              subjectId: 'fis_fluidos_termo',
              topicId: 'tema-niv-fis-gases-ideales',
              topicName: 'Leyes de los Gases Ideales',
              subtopicId: 'sub-niv-fis-gases-ideales',
              subtopicName: 'Ley de Boyle (T constante)',
              conceptFamilyId: 'fam-niv-fis-gases-ideales',
              difficultyLevel: 3,
              estimatedSeconds: 60,
              questionLatex: `Un gas ocupa $V_1 = ${v1}\\text{ L}$ a una presión de $P_1 = ${p1}\\text{ atm}$. Si se comprime a temperatura constante hasta $V_2 = ${v2}\\text{ L}$, ¿cuál es su nueva presión $P_2$?`,
              diagramImageUrl: 'svg://equation-balance?left=P1%20%C2%B7%20V1&right=P2%20%C2%B7%20V2&hint=A%20menor%20volumen%2C%20mayor%20presi%C3%B3n',
              options: buildBalancedOptions(
                qId,
                { textLatex: `$${p2}\\text{ atm}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $P_1 V_1 = P_2 V_2 \\Rightarrow P_2 = \\frac{${p1} \\times ${v1}}{${v2}} = ${p2}\\text{ atm}$.` },
                [
                  { textLatex: `$${Math.max(1, Math.round((p1 * v2) / v1))}\\text{ atm}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Al comprimir el volumen, la presión debe SUBIR, no bajar.' },
                  { textLatex: `$${p1 + v1 - v2}\\text{ atm}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'La Ley de Boyle es proporcional (multiplicación), no sumas ni restas.' },
                  { textLatex: `$${p1 * v1}\\text{ atm}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Olvidaste dividir entre el nuevo volumen $V_2$.' }
                ]
              ),
              trapAnalysis: 'Aplicar regla de tres directa (hacer bajar la presión cuando el volumen baja).',
              stepByStepSolution: `1. Como la temperatura es constante, aplicamos la Ley de Boyle:\n$$P_1 \\cdot V_1 = P_2 \\cdot V_2$$\n2. Despejamos $P_2$:\n$$P_2 = \\frac{P_1 \\cdot V_1}{V_2} = \\frac{${p1} \\times ${v1}}{${v2}} = ${p2}\\text{ atm}$$`,
              examTip: 'Si aplastas el gas (baja $V$), la presión sube en la misma proporción.',
              mashalAnalogy: 'Como apretar un globo: menos espacio adentro significa más choques y más presión.',
              goldenRule: '$P_1 V_1 = P_2 V_2$ (a $T$ constante).',
              lifelineHint: `Multiplica $P_1 \\cdot V_1$ y divide entre $V_2$.`,
              bibliographicSource: 'Física Escolar Selah — Gases Ideales'
            };
          }
          break;
        }
        case 'FIS_ONDAS_OPTICA': {
          const qId = makeUid('q-niv-fis-ond');
          const isOnda = i % 2 === 0;
          if (isOnda) {
            const lambda = pickRandom([2, 3, 4, 5]);
            const freq = pickRandom([4, 5, 6, 10]);
            const vel = lambda * freq;
            candidate = {
              id: qId,
              templateId: tplId,
              area: 'ÓPTICA',
              subjectId: 'fis_electricidad_optica',
              topicId: 'tema-niv-fis-ondas-optica',
              topicName: 'Ondas, Sonido y Óptica Geométrica',
              subtopicId: 'sub-niv-fis-ondas-optica',
              subtopicName: 'Velocidad de Propagación',
              conceptFamilyId: 'fam-niv-fis-ondas-optica',
              difficultyLevel: 2,
              estimatedSeconds: 45,
              questionLatex: `Una onda sonora tiene longitud de onda $\\lambda = ${lambda}\\text{ m}$ y frecuencia $f = ${freq}\\text{ Hz}$. ¿Cuál es su velocidad de propagación $v$?`,
              diagramImageUrl: 'svg://physics-optic-wave?lambda=' + lambda + '+m&freq=' + freq + '+Hz&mode=wave',
              options: buildBalancedOptions(
                qId,
                { textLatex: `$${vel}\\text{ m/s}$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: $v = \\lambda \\cdot f = ${lambda} \\times ${freq} = ${vel}\\text{ m/s}$.` },
                [
                  { textLatex: `$${Number((freq / lambda).toFixed(2))}\\text{ m/s}$`, isCorrect: false, cognitiveTrapType: 'FORMULA_INVERTIDA', explanationLatex: 'Dividiste $f / \\lambda$ en vez de multiplicar $\\lambda \\cdot f$.' },
                  { textLatex: `$${lambda + freq}\\text{ m/s}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: 'Sumaste longitud y frecuencia en lugar de multiplicar.' },
                  { textLatex: `$${vel * 2}\\text{ m/s}$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `Revisa la multiplicación ${lambda} × ${freq}.` }
                ]
              ),
              trapAnalysis: 'Dividir $\\lambda / f$ o $f / \\lambda$ en lugar de multiplicar $\\lambda \\cdot f$.',
              stepByStepSolution: `1. Aplicamos la ecuación fundamental de ondas:\n$$v = \\lambda \\cdot f$$\n2. Multiplicamos:\n$$v = ${lambda} \\times ${freq} = ${vel}\\text{ m/s}$$`,
              examTip: 'Cada segundo se emiten $f$ ondas y cada una mide $\\lambda$ metros; por eso se multiplican.',
              mashalAnalogy: 'Si das ${freq} pasos por segundo y cada paso mide ${lambda} metros, avanzas ${vel} m/s.',
              goldenRule: '$v = \\lambda \\cdot f$.',
              lifelineHint: `Multiplica $\\lambda \\times f$.`,
              bibliographicSource: 'Física Escolar Selah — Ondas y Sonido'
            };
          } else {
            const ang = pickRandom([25, 30, 35, 40, 50]);
            candidate = {
              id: qId,
              templateId: tplId,
              area: 'ÓPTICA',
              subjectId: 'fis_electricidad_optica',
              topicId: 'tema-niv-fis-ondas-optica',
              topicName: 'Ondas, Sonido y Óptica Geométrica',
              subtopicId: 'sub-niv-fis-ondas-optica',
              subtopicName: 'Ley de Reflexión',
              conceptFamilyId: 'fam-niv-fis-ondas-optica',
              difficultyLevel: 1,
              estimatedSeconds: 35,
              questionLatex: `Un rayo de luz incide sobre un espejo plano formando un ángulo de $\\theta_i = ${ang}^\\circ$ respecto a la normal. ¿Cuál es el ángulo de reflexión $\\theta_r$?`,
              diagramImageUrl: `svg://physics-optic-wave?angle=${ang}&mode=mirror`,
              options: buildBalancedOptions(
                qId,
                { textLatex: `$${ang}^\\circ$`, isCorrect: true, cognitiveTrapType: 'NINGUNA', explanationLatex: `Correcto: por la Ley de Reflexión, $\\theta_r = \\theta_i = ${ang}^\\circ$.` },
                [
                  { textLatex: `$${90 - ang}^\\circ$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: `$${90 - ang}^\\circ$ es el ángulo respecto al espejo, pero la ley se mide respecto a la normal.` },
                  { textLatex: `$${2 * ang}^\\circ$`, isCorrect: false, cognitiveTrapType: 'ERROR_ARITMETICO', explanationLatex: `$${2 * ang}^\\circ$ es el ángulo total entre el rayo incidente y el reflejado, no $\\theta_r$.` },
                  { textLatex: `$${180 - ang}^\\circ$`, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'El ángulo de reflexión es exactamente igual al de incidencia.' }
                ]
              ),
              trapAnalysis: 'Restar de 90° o duplicar el ángulo cuando ya se da respecto a la normal.',
              stepByStepSolution: `1. Por la Ley de Reflexión en espejos planos:\n$$\\theta_r = \\theta_i$$\n2. Como el rayo incide a $${ang}^\\circ$ respecto a la normal, se refleja a:\n$$\\theta_r = ${ang}^\\circ$$`,
              examTip: 'Si el problema da el ángulo respecto a la normal, $\\theta_r$ es idéntico.',
              mashalAnalogy: 'La luz rebota en el espejo con el mismo ángulo que una bola de billar en la banda.',
              goldenRule: 'Ley de Reflexión: $\\theta_i = \\theta_r$.',
              lifelineHint: `En un espejo plano, el ángulo de salida es igual al de entrada.`,
              bibliographicSource: 'Física Escolar Selah — Óptica Geométrica'
            };
          }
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
    questions: ReadonlyArray<GeneratedPhysicsLevelingQuestion>,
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
        gestion_examen_origen: 'Nivelación Preuniversitaria Física',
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
        message: `¡${questions.length} preguntas de Nivelación Física (+ 6 campos Mashal y vectores SVG) guardadas en Supabase en estado REVISION!`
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
    questions: ReadonlyArray<GeneratedPhysicsLevelingQuestion>
  ): Promise<{
    readonly ok: boolean;
    readonly questions: ReadonlyArray<GeneratedPhysicsLevelingQuestion>;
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
                'Eres un profesor boliviano de Física experto en el Método Mashal. Devuelve SOLO JSON con clave "items": array de { "id", "analogia_mashal", "tip_examen", "pista_salvavidas" }. Usa ejemplos cotidianos de Bolivia claros y memorables. NO cambies los resultados físicos.'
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
        message: `¡Analogías Mashal y tips de Física enriquecidos con DeepSeek para ${byId.size} preguntas!`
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
