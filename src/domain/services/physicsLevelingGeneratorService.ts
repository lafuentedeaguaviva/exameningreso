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
  | 'FISICA_VECTORES_RESULTANTE'
  | 'FISICA_MRU_CONVERSION'
  | 'FISICA_MRUV_ACELERACION'
  | 'FISICA_CAIDA_LIBRE'
  | 'FISICA_ESTATICA_EQUILIBRIO'
  | 'FISICA_DINAMICA_NEWTON'
  | 'FISICA_TRABAJO_ENERGIA'
  | 'FISICA_HIDROSTATICA_PRESION'
  | 'FISICA_TERMODINAMICA_CALOR'
  | 'FISICA_LEY_DE_OHM';

export type PhysicsLevelingArea =
  | 'MAGNITUDES'
  | 'VECTORES'
  | 'CINEMÁTICA'
  | 'ESTÁTICA'
  | 'DINÁMICA'
  | 'ENERGÍA'
  | 'FLUIDOS'
  | 'TERMODINÁMICA'
  | 'ELECTRICIDAD';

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
