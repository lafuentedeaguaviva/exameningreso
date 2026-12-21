/**
 * Fábrica determinística de Nivelación de Biología y Genética ($0 tokens IA)
 * calibrada para Medicina, Enfermería, Bioquímica, Farmacia y Odontología
 * (UMSA FMENT, UMSS FMED, UAGRM FCSH, USFX FMED, UTO FCS).
 * Incluye los 6 campos del Método Mashal, fórmulas \ce{...} y diagramas SVG (Punnett y ADN).
 */
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { DeepSeekIngestionService } from './deepseekIngestionService';
import {
  buildBioCellRecipe,
  buildBioDigestiveRecipe,
  buildBioDivisionRecipe,
  buildBioEnergyRecipe,
  buildBioHeartRecipe,
  buildBioLongBoneRecipe,
  buildBioNephronRecipe,
  buildBioNeuronRecipe,
  buildBioRespiratoryRecipe,
  buildBioSkullRecipe,
  buildBioSpineRecipe,
  buildDnaTranscriptionRecipe,
  buildPunnettSquareRecipe
} from './svgDiagramResolver';

export type BiologyLevelingTemplateId =
  | 'BIOLOGIA_GENETICA_PUNNETT'
  | 'BIOLOGIA_ADN_TRANSCRIPCION'
  | 'BIOLOGIA_CELULA_ORGANELOS'
  | 'BIOLOGIA_MITOSIS_MEIOSIS'
  | 'BIOLOGIA_ANATOMIA_FISIOLOGIA'
  | 'BIOLOGIA_BIOENERGETICA'
  | 'BIOLOGIA_OSTEOLOGIA_HUESOS'
  | 'BIOLOGIA_SISTEMAS_MEDICOS_SVG'
  | 'BIOLOGIA_ECOLOGIA_ECOSISTEMAS';

export type BiologyDifficultyLevel = 1 | 2 | 3 | 4 | 5;
export type BiologyDifficultyMode = '1' | '2' | '3' | '4' | '5' | 'MIXTO' | 'OFICIAL_3_5' | 'ESCALERA_1_5';

export type BiologyLevelingArea =
  | 'GENÉTICA'
  | 'BIOLOGÍA MOLECULAR'
  | 'BIOLOGÍA CELULAR'
  | 'ANATOMÍA HUMANA'
  | 'BIOENERGÉTICA'
  | 'ECOLOGÍA';

export interface BiologyTemplateDefinition {
  readonly id: BiologyLevelingTemplateId;
  readonly area: BiologyLevelingArea;
  readonly topicId: string;
  readonly topicName: string;
  readonly subtopicId: string;
  readonly subtopicName: string;
  readonly conceptFamilyId: string;
  readonly label: string;
}

export interface GeneratedBiologyOption {
  readonly id: string;
  readonly label: 'A' | 'B' | 'C' | 'D';
  readonly textLatex: string;
  readonly isCorrect: boolean;
  readonly cognitiveTrapType: string;
  readonly explanationLatex: string;
}

export interface GeneratedBiologyLevelingQuestion {
  readonly id: string;
  readonly templateId: BiologyLevelingTemplateId;
  readonly area: BiologyLevelingArea;
  readonly subjectId: string;
  readonly topicId: string;
  readonly topicName: string;
  readonly subtopicId: string;
  readonly subtopicName: string;
  readonly conceptFamilyId: string;
  readonly difficultyLevel: BiologyDifficultyLevel;
  readonly estimatedSeconds: number;
  readonly questionLatex: string;
  readonly diagramImageUrl?: string;
  readonly options: ReadonlyArray<GeneratedBiologyOption>;
  readonly trapAnalysis: string;
  readonly stepByStepSolution: string;
  readonly examTip: string;
  readonly mashalAnalogy: string;
  readonly goldenRule: string;
  readonly lifelineHint: string;
  readonly bibliographicSource: string;
}

export const BIOLOGY_LEVELING_TEMPLATES: ReadonlyArray<BiologyTemplateDefinition> = [
  {
    id: 'BIOLOGIA_ECOLOGIA_ECOSISTEMAS',
    area: 'ECOLOGÍA',
    topicId: 'tema-niv-bio-ecologia',
    topicName: 'Ecología y Cadenas Tróficas',
    subtopicId: 'sub-niv-bio-niveles-troficos',
    subtopicName: 'Productores, Consumidores y Descomponedores',
    conceptFamilyId: 'fam-niv-bio-ecologia',
    label: 'Ecología · Cadenas Tróficas y Ecosistemas'
  },
  {
    id: 'BIOLOGIA_GENETICA_PUNNETT',
    area: 'GENÉTICA',
    topicId: 'tema-niv-bio-genetica',
    topicName: 'Genética Mendeliana y Herencia',
    subtopicId: 'sub-niv-bio-punnett-monohibrido',
    subtopicName: 'Cruces Monohíbridos y Cuadro de Punnett (SVG)',
    conceptFamilyId: 'fam-niv-bio-punnett',
    label: 'Genética · Cuadro de Punnett (SVG)'
  },
  {
    id: 'BIOLOGIA_ADN_TRANSCRIPCION',
    area: 'BIOLOGÍA MOLECULAR',
    topicId: 'tema-niv-bio-molecular',
    topicName: 'Ácidos Nucleicos y Expresión Génica',
    subtopicId: 'sub-niv-bio-adn-arnm',
    subtopicName: 'Transcripción ADN → ARNm (SVG)',
    conceptFamilyId: 'fam-niv-bio-transcripcion',
    label: 'Molecular · ADN → ARNm (SVG)'
  },
  {
    id: 'BIOLOGIA_CELULA_ORGANELOS',
    area: 'BIOLOGÍA CELULAR',
    topicId: 'tema-niv-bio-celula',
    topicName: 'Citología y Organelos Celulares',
    subtopicId: 'sub-niv-bio-organelos',
    subtopicName: 'Estructura y Función de Organelos',
    conceptFamilyId: 'fam-niv-bio-organelos',
    label: 'Celular · Organelos y Procariotas'
  },
  {
    id: 'BIOLOGIA_MITOSIS_MEIOSIS',
    area: 'BIOLOGÍA CELULAR',
    topicId: 'tema-niv-bio-division',
    topicName: 'Ciclo Celular: Mitosis y Meiosis',
    subtopicId: 'sub-niv-bio-cromosomas-fases',
    subtopicName: 'Ploidía (2n → n) y Fases PMAT',
    conceptFamilyId: 'fam-niv-bio-mitosis-meiosis',
    label: 'Celular · Mitosis y Meiosis'
  },
  {
    id: 'BIOLOGIA_ANATOMIA_FISIOLOGIA',
    area: 'ANATOMÍA HUMANA',
    topicId: 'tema-niv-bio-anatomia',
    topicName: 'Anatomía y Fisiología Humana',
    subtopicId: 'sub-niv-bio-sistemas-humanos',
    subtopicName: 'Sistemas Circulatorio, Respiratorio y Nervioso',
    conceptFamilyId: 'fam-niv-bio-anatomia',
    label: 'Anatomía · Sistemas Humanos'
  },
  {
    id: 'BIOLOGIA_BIOENERGETICA',
    area: 'BIOENERGÉTICA',
    topicId: 'tema-niv-bio-metabolismo',
    topicName: 'Metabolismo y Bioenergética',
    subtopicId: 'sub-niv-bio-fotosintesis-respiracion',
    subtopicName: 'Fotosíntesis y Respiración Celular',
    conceptFamilyId: 'fam-niv-bio-bioenergetica',
    label: 'Metabolismo · Fotosíntesis y ATP'
  },
  {
    id: 'BIOLOGIA_OSTEOLOGIA_HUESOS',
    area: 'ANATOMÍA HUMANA',
    topicId: 'tema-niv-bio-osteologia',
    topicName: 'Osteología y Sistema Esquelético',
    subtopicId: 'sub-niv-bio-craneo-columna-hueso',
    subtopicName: 'Cráneo, Columna Vertebral y Hueso Largo (SVG)',
    conceptFamilyId: 'fam-niv-bio-osteologia',
    label: 'Osteología · Huesos y Esqueleto (SVG)'
  },
  {
    id: 'BIOLOGIA_SISTEMAS_MEDICOS_SVG',
    area: 'ANATOMÍA HUMANA',
    topicId: 'tema-niv-bio-sistemas-medicos',
    topicName: 'Sistemas Nervioso, Renal, Respiratorio y Digestivo',
    subtopicId: 'sub-niv-bio-organos-svg',
    subtopicName: 'Neurona, Nefrona, Alvéolo y Enzimas Digestivas (SVG)',
    conceptFamilyId: 'fam-niv-bio-sistemas-svg',
    label: 'Medicina · Neurona, Nefrona, Alvéolo y Digestivo (SVG)'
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
): ReadonlyArray<GeneratedBiologyOption> {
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

interface PunnettScenario {
  readonly p1: readonly [string, string];
  readonly p2: readonly [string, string];
  readonly ask: string;
  readonly correct: string;
  readonly wrongs: ReadonlyArray<{ readonly text: string; readonly trap: string; readonly reason: string }>;
  readonly solution: string;
}

function generatePunnettQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedBiologyLevelingQuestion {
  const tpl = BIOLOGY_LEVELING_TEMPLATES[0];
  const id = makeUid('q-niv-bio-pun');

  const scenarios: ReadonlyArray<PunnettScenario> =
    difficulty === 1
      ? [
          {
            p1: ['A', 'a'] as const,
            p2: ['A', 'a'] as const,
            ask: '¿Qué porcentaje de la descendencia presentará el **fenotipo recesivo** ($aa$)?',
            correct: '$25\\%$',
            wrongs: [
              { text: '$50\\%$', trap: 'CONCEPTO_CRUZADO', reason: '50% corresponde a los heterocigotos ($Aa$), no al fenotipo recesivo ($aa$).' },
              { text: '$75\\%$', trap: 'LECTURA_APRESURADA', reason: '75% presenta el fenotipo DOMINANTE ($AA$ y $Aa$), no el recesivo.' },
              { text: '$0\\%$', trap: 'CONCEPTO_CRUZADO', reason: 'Ambos padres portan el alelo $a$, por lo que sí pueden tener descendencia $aa$.' }
            ],
            solution: '1. Cruzamos $Aa \\times Aa$: obtenemos $AA, Aa, Aa, aa$.\n2. Solo 1 de los 4 cuadros es $aa$ (recesivo) $\\Rightarrow \\frac{1}{4} = 25\\%$.'
          },
          {
            p1: ['A', 'a'] as const,
            p2: ['a', 'a'] as const,
            ask: 'En este cruce de prueba ($Aa \\times aa$), ¿qué porcentaje de la descendencia será **heterocigoto** ($Aa$)?',
            correct: '$50\\%$',
            wrongs: [
              { text: '$25\\%$', trap: 'CONCEPTO_CRUZADO', reason: '25% sería en un cruce $Aa \\times Aa$ para homocigotos; aquí la proporción es 1:1.' },
              { text: '$75\\%$', trap: 'LECTURA_APRESURADA', reason: 'En $Aa \\times aa$ exactamente la mitad es $Aa$ y la mitad $aa$.' },
              { text: '$100\\%$', trap: 'CONCEPTO_CRUZADO', reason: '100% heterocigoto solo ocurre en el cruce $AA \\times aa$.' }
            ],
            solution: '1. Cruzamos $Aa \\times aa$: obtenemos $Aa, Aa, aa, aa$.\n2. Dos de 4 cuadros son heterocigotos ($Aa$) $\\Rightarrow \\frac{2}{4} = 50\\%$.'
          }
        ]
      : [
          {
            p1: ['A', 'a'] as const,
            p2: ['A', 'a'] as const,
            ask: 'Del cruce $Aa \\times Aa$, ¿cuál es la probabilidad de obtener un descendiente con **fenotipo dominante** ($AA$ o $Aa$)?',
            correct: '$75\\%$',
            wrongs: [
              { text: '$25\\%$', trap: 'CONCEPTO_CRUZADO', reason: '25% es solo la probabilidad de homocigoto dominante ($AA$), faltan los heterocigotos ($Aa$).' },
              { text: '$50\\%$', trap: 'CONCEPTO_CRUZADO', reason: '50% corresponde únicamente a los heterocigotos ($Aa$).' },
              { text: '$100\\%$', trap: 'LECTURA_APRESURADA', reason: 'Existe un 25% de probabilidad de descendencia recesiva ($aa$).' }
            ],
            solution: '1. Resultados del cuadro de Punnett: $1\\,AA : 2\\,Aa : 1\\,aa$.\n2. Expresan el fenotipo dominante $AA$ y $Aa$: $\\frac{3}{4} = 75\\%$.'
          },
          {
            p1: ['A', 'A'] as const,
            p2: ['A', 'a'] as const,
            ask: 'Del cruce $AA \\times Aa$, ¿qué porcentaje de la descendencia será **homocigoto recesivo** ($aa$)?',
            correct: '$0\\%$',
            wrongs: [
              { text: '$25\\%$', trap: 'LECTURA_APRESURADA', reason: 'El progenitor $AA$ nunca aporta el alelo $a$, por lo que es imposible formar $aa$.' },
              { text: '$50\\%$', trap: 'CONCEPTO_CRUZADO', reason: '50% es la proporción de portadores heterocigotos ($Aa$), no de recesivos ($aa$).' },
              { text: '$100\\%$', trap: 'CONCEPTO_CRUZADO', reason: '100% expresa el fenotipo dominante, no el recesivo.' }
            ],
            solution: '1. Resultados del cuadro: $AA, AA, Aa, Aa$.\n2. Ningún cuadro contiene $aa$ $\\Rightarrow 0\\%$.'
          }
        ];

  const sc = pickRandom(scenarios);
  const diagram = buildPunnettSquareRecipe(sc.p1, sc.p2);

  const options = buildBalancedOptions(
    id,
    {
      textLatex: sc.correct,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: ${sc.solution}`
    },
    sc.wrongs.map(w => ({
      textLatex: w.text,
      isCorrect: false,
      cognitiveTrapType: w.trap,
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
    estimatedSeconds: 50,
    questionLatex: `Observa el cuadro de Punnett para un carácter con dominancia completa ($A$ dominante, $a$ recesivo). ${sc.ask}`,
    diagramImageUrl: diagram,
    options,
    trapAnalysis:
      'La trampa #1 en Genética Mendeliana es confundir proporción GENOTÍPICA (1:2:1) con proporción FENOTÍPICA (3:1).',
    stepByStepSolution: sc.solution,
    examTip: 'Cada casilla del cuadro de Punnett 2×2 vale exactamente **25%**: cuenta las casillas que cumplen la condición y multiplica por 25.',
    mashalAnalogy:
      'Un alelo dominante es como pintura negra y el recesivo como pintura blanca: basta una gota negra ($Aa$) para que el color visible (fenotipo) sea oscuro.',
    goldenRule: 'Fenotipo = lo que se expresa; Genotipo = los dos alelos que posee el individuo.',
    lifelineHint: 'Cuenta cuántas de las 4 casillas del cuadro de Punnett cumplen lo que pide la pregunta (cada casilla = 25%).',
    bibliographicSource: 'Fábrica Nivelación Biología Selah — Genética Mendeliana'
  };
}

function generateDnaTranscriptionQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedBiologyLevelingQuestion {
  const tpl = BIOLOGY_LEVELING_TEMPLATES[1];
  const id = makeUid('q-niv-bio-adn');

  const bases = ['A', 'T', 'C', 'G'] as const;
  const len = difficulty === 1 ? 6 : 9;
  let dna = 'TAC'; // codón de inicio típico en exámenes
  while (dna.length < len) {
    dna += pickRandom(bases);
  }

  const toRna = (seq: string) =>
    seq
      .split('')
      .map(b => (b === 'A' ? 'U' : b === 'T' ? 'A' : b === 'C' ? 'G' : 'C'))
      .join('');

  const toDnaComp = (seq: string) =>
    seq
      .split('')
      .map(b => (b === 'A' ? 'T' : b === 'T' ? 'A' : b === 'C' ? 'G' : 'C'))
      .join('');

  const correctRna = toRna(dna);
  const trapTimina = toDnaComp(dna); // Trampa #1: usar T en vez de U
  const trapCopy = dna.replace(/T/g, 'U'); // Trampa #2: copiar sin complementar
  const trapReversed = correctRna.split('').reverse().join('');

  const diagram = buildDnaTranscriptionRecipe(dna, '?'.repeat(len));

  const options = buildBalancedOptions(
    id,
    {
      textLatex: `\`5'-${correctRna}-3'\``,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: aplicando $A\\to U$, $T\\to A$, $C\\to G$, $G\\to C$ sobre \`${dna}\` se obtiene \`5'-${correctRna}-3'\`.`
    },
    [
      {
        textLatex: `\`5'-${trapTimina}-3'\``,
        isCorrect: false,
        cognitiveTrapType: 'CONCEPTO_CRUZADO',
        explanationLatex: '¡Trampa clásica de Biología Molecular! Usaste Timina (T) en el ARNm, pero el ARN SIEMPRE lleva Uracilo (U) en lugar de Timina.'
      },
      {
        textLatex: `\`5'-${trapCopy === correctRna ? trapTimina.replace(/C/g, 'G') : trapCopy}-3'\``,
        isCorrect: false,
        cognitiveTrapType: 'LECTURA_APRESURADA',
        explanationLatex: 'Solo cambiaste T por U sin hallar las bases complementarias.'
      },
      {
        textLatex: `\`5'-${trapReversed === correctRna ? 'AUG' + correctRna.slice(3).replace(/U/g, 'A') : trapReversed}-3'\``,
        isCorrect: false,
        cognitiveTrapType: 'ERROR_SIGNO',
        explanationLatex: 'Invertiste el orden de lectura de la cadena complementaria.'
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
    estimatedSeconds: 45,
    questionLatex: `Dada la cadena molde de ADN \`3'-${dna}-5'\`, ¿cuál es la secuencia complementaria de **ARNm** resultante de la transcripción?`,
    diagramImageUrl: diagram,
    options,
    trapAnalysis:
      'El 70% de los errores en transcripción ocurren por poner Timina (T) en una cadena de ARN (donde solo existe Uracilo U).',
    stepByStepSolution: `1. Reglas de complementariedad ADN $\\to$ ARNm: $A\\to U$, $T\\to A$, $C\\to G$, $G\\to C$.\n2. Traducimos base por base \`${dna}\` $\\to$ \`5'-${correctRna}-3'\`.`,
    examTip: 'Descarta al instante cualquier opción de ARNm que contenga la letra **T** (Timina).',
    mashalAnalogy:
      'El ADN y el ARN hablan casi el mismo idioma, pero en el diccionario del ARN la letra T fue reemplazada por la U.',
    goldenRule: 'En el ARN nunca existe Timina (T): Adenina (A) se empareja siempre con Uracilo (U).',
    lifelineHint: 'Descarta primero las opciones que tengan "T" y verifica que T→A, A→U, C→G y G→C.',
    bibliographicSource: 'Fábrica Nivelación Biología Selah — Transcripción ADN'
  };
}

interface BioConceptSeed {
  readonly stem: string;
  readonly correct: string;
  readonly wrongs: ReadonlyArray<{ readonly text: string; readonly trap: string; readonly reason: string }>;
  readonly solution: string;
  readonly tip: string;
  readonly mashal: string;
  readonly rule: string;
  readonly hint: string;
  readonly difficulty: 1 | 2;
}

const CELL_ORGANELLES_BANK: ReadonlyArray<BioConceptSeed> = [
  {
    stem: '¿Qué organelo celular es el principal responsable de producir la mayor cantidad de **ATP** mediante la respiración celular aeróbica?',
    correct: 'Mitocondria',
    wrongs: [
      { text: 'Ribosoma', trap: 'CONCEPTO_CRUZADO', reason: 'El ribosoma sintetiza proteínas, no ATP.' },
      { text: 'Lisosoma', trap: 'CONCEPTO_CRUZADO', reason: 'El lisosoma se encarga de la digestión intracelular.' },
      { text: 'Aparato de Golgi', trap: 'CONCEPTO_CRUZADO', reason: 'El aparato de Golgi modifica, empaqueta y distribuye proteínas y lípidos.' }
    ],
    solution: 'La **mitocondria** realiza el ciclo de Krebs y la fosforilación oxidativa para sintetizar ATP.',
    tip: 'Asocia siempre **Mitocondria = Central eléctrica (ATP)**.',
    mashal: 'La mitocondria es la planta hidroeléctrica de la célula: convierte combustible (glucosa) en energía útil (ATP).',
    rule: 'Mitocondria = respiración aeróbica y síntesis de ATP; Ribosoma = síntesis de proteínas.',
    hint: 'Piensa en el organelo con doble membrana y crestas internas donde ocurre el ciclo de Krebs.',
    difficulty: 1
  },
  {
    stem: '¿Cuál de las siguientes estructuras está presente tanto en células **procariotas** (bacterias) como en **eucariotas**?',
    correct: 'Ribosomas y membrana plasmática',
    wrongs: [
      { text: 'Núcleo con envoltura nuclear', trap: 'CONCEPTO_CRUZADO', reason: 'Las procariotas carecen de envoltura nuclear (su ADN está en el nucleoide).' },
      { text: 'Mitocondrias y aparato de Golgi', trap: 'CONCEPTO_CRUZADO', reason: 'Las bacterias no poseen organelos membranosos internos.' },
      { text: 'Retículo endoplasmático rugoso', trap: 'CONCEPTO_CRUZADO', reason: 'Es exclusivo de células eucariotas.' }
    ],
    solution: 'Toda célula viva (procariota o eucariota) necesita membrana plasmática, citoplasma, ADN y **ribosomas** para sintetizar proteínas.',
    tip: 'En bacterias recuerda: **sin núcleo ni organelos membranosos**, pero SÍ tienen ribosomas (70S).',
    mashal: 'Una célula procariota es como un monoambiente sin paredes internas: no tiene cuartos separados (organelos membranosos), pero sí tiene cocina (ribosomas).',
    rule: 'Los ribosomas NO tienen membrana, por eso existen en procariotas y eucariotas.',
    hint: 'Descarta cualquier organelo rodeado por membrana (núcleo, mitocondria, Golgi).',
    difficulty: 2
  },
  {
    stem: '¿Qué organelo contiene enzimas hidrolíticas encargadas de la **digestión celular** y el reciclaje de organelos envejecidos (autofagia)?',
    correct: 'Lisosoma',
    wrongs: [
      { text: 'Peroxisoma', trap: 'CONCEPTO_CRUZADO', reason: 'El peroxisoma degrada peróxido de hidrógeno ($\\ce{H2O2}$) mediante catalasa.' },
      { text: 'Centriolo', trap: 'CONCEPTO_CRUZADO', reason: 'El centriolo organiza el huso mitótico durante la división celular.' },
      { text: 'Nucléolo', trap: 'CONCEPTO_CRUZADO', reason: 'El nucléolo ensambla subunidades ribosómicas dentro del núcleo.' }
    ],
    solution: 'El **lisosoma** contiene hidrolasas ácidas que degradan macromoléculas y desechos celulares.',
    tip: 'Raíz griega: **Lisis = romper/degradar** $\\Rightarrow$ Lisosoma = digestión celular.',
    mashal: 'El lisosoma es la planta de reciclaje de la ciudad celular: desarma lo viejo para reutilizar sus piezas.',
    rule: 'Lisosoma = digestión celular (hidrolasas ácidas).',
    hint: 'Busca la palabra que empieza con el prefijo griego "lisis" (romper).',
    difficulty: 1
  }
];

function generateCellOrganellesQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedBiologyLevelingQuestion {
  const tpl = BIOLOGY_LEVELING_TEMPLATES[2];
  const filtered = CELL_ORGANELLES_BANK.filter(c => c.difficulty === difficulty);
  const item = pickRandom(filtered.length > 0 ? filtered : CELL_ORGANELLES_BANK);
  const id = makeUid('q-niv-bio-cel');

  const options = buildBalancedOptions(
    id,
    {
      textLatex: item.correct,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: ${item.solution}`
    },
    item.wrongs.map(w => ({
      textLatex: w.text,
      isCorrect: false,
      cognitiveTrapType: w.trap,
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
    estimatedSeconds: 40,
    questionLatex: item.stem,
    diagramImageUrl: buildBioCellRecipe(
      item.correct.toLowerCase().includes('mito')
        ? 'mitocondria'
        : item.correct.toLowerCase().includes('liso')
        ? 'lisosoma'
        : item.correct.toLowerCase().includes('ribo')
        ? 'ribosoma'
        : 'general',
      'Célula Eucariota'
    ),
    options,
    trapAnalysis:
      'En exámenes de Medicina suelen intercambiar funciones de organelos parecidos (lisosoma vs peroxisoma, ribosoma vs Golgi).',
    stepByStepSolution: item.solution,
    examTip: item.tip,
    mashalAnalogy: item.mashal,
    goldenRule: item.rule,
    lifelineHint: item.hint,
    bibliographicSource: 'Fábrica Nivelación Biología Selah — Citología'
  };
}

function generateMitosisMeiosisQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedBiologyLevelingQuestion {
  const tpl = BIOLOGY_LEVELING_TEMPLATES[3];
  const id = makeUid('q-niv-bio-div');

  const species = pickRandom([
    { name: 'ser humano', diploid: 46 },
    { name: 'mosca de la fruta', diploid: 8 },
    { name: 'perro', diploid: 78 },
    { name: 'maíz', diploid: 20 }
  ]);
  const haploid = species.diploid / 2;
  const isMeiosis = difficulty === 2 || randInt(0, 1) === 1;

  if (isMeiosis) {
    const options = buildBalancedOptions(
      id,
      {
        textLatex: `$${haploid}\\text{ cromosomas (haploide } n\\text{)}$`,
        isCorrect: true,
        cognitiveTrapType: 'NINGUNA',
        explanationLatex: `Correcto: la meiosis es reduccional ($2n \\to n$), por lo que cada gameto recibe $\\frac{${species.diploid}}{2} = ${haploid}$ cromosomas.`
      },
      [
        {
          textLatex: `$${species.diploid}\\text{ cromosomas (diploide } 2n\\text{)}$`,
          isCorrect: false,
          cognitiveTrapType: 'CONCEPTO_CRUZADO',
          explanationLatex: 'Mantener $2n$ ocurre en la MITOSIS, no en la meiosis.'
        },
        {
          textLatex: `$${species.diploid * 2}\\text{ cromosomas}$`,
          isCorrect: false,
          cognitiveTrapType: 'FORMULA_INVERTIDA',
          explanationLatex: 'La meiosis reduce el número cromosómico a la mitad, nunca lo duplica.'
        },
        {
          textLatex: `$${Math.max(2, Math.round(haploid / 2))}\\text{ cromosomas}$`,
          isCorrect: false,
          cognitiveTrapType: 'ERROR_ARITMETICO',
          explanationLatex: 'Aunque hay dos divisiones (Meiosis I y II), el número de cromosomas solo se reduce una vez ($2n \\to n$).'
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
      estimatedSeconds: 45,
      questionLatex: `Una célula somática de **${species.name}** tiene $2n = ${species.diploid}$ cromosomas. ¿Cuántos cromosomas tendrá cada célula hija al finalizar la **meiosis** (gametos)?`,
      diagramImageUrl: buildBioDivisionRecipe('meiosis', species.diploid),
      options,
      trapAnalysis:
        'Un error muy frecuente es dividir entre 4 pensando en "4 células hijas", cuando la ploidía solo baja a la mitad ($2n \\to n$).',
      stepByStepSolution: `1. La meiosis produce 4 células hijas haploides ($n$).\n2. Como $2n = ${species.diploid}$, dividimos entre 2: $n = ${haploid}$ cromosomas.`,
      examTip: 'Mnemotécnico: **MI**tosis = **MI**smo número ($2n \\to 2n$); **ME**iosis = **ME**nos (la mitad, $2n \\to n$).',
      mashalAnalogy:
        'Los gametos llevan solo medio libro de instrucciones ($n$) para que al unirse óvulo y espermatozoide completen el libro entero ($2n$).',
      goldenRule: 'Mitosis conserva $2n$; Meiosis reduce a la mitad ($n$).',
      lifelineHint: `En meiosis el número de cromosomas se reduce a la mitad de ${species.diploid}.`,
      bibliographicSource: 'Fábrica Nivelación Biología Selah — División Celular'
    };
  }

  const options = buildBalancedOptions(
    id,
    {
      textLatex: `$${species.diploid}\\text{ cromosomas (2 células hijas idénticas)}$`,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: la mitosis conserva intacta la dotación diploide ($2n = ${species.diploid}$) en 2 células hijas.`
    },
    [
      {
        textLatex: `$${haploid}\\text{ cromosomas (4 células hijas)}$`,
        isCorrect: false,
        cognitiveTrapType: 'CONCEPTO_CRUZADO',
        explanationLatex: 'Eso describe la MEIOSIS, no la mitosis.'
      },
      {
        textLatex: `$${species.diploid * 2}\\text{ cromosomas}$`,
        isCorrect: false,
        cognitiveTrapType: 'CONCEPTO_CRUZADO',
        explanationLatex: 'El ADN se duplica en fase S precisamente para repartirse en partes iguales y mantener $2n$.'
      },
      {
        textLatex: `$${haploid}\\text{ cromosomas (2 células hijas)}$`,
        isCorrect: false,
        cognitiveTrapType: 'CONCEPTO_CRUZADO',
        explanationLatex: 'La mitosis nunca reduce el número de cromosomas.'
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
    questionLatex: `Una célula somática de **${species.name}** ($2n = ${species.diploid}$) se divide por **mitosis**. ¿Cuántos cromosomas tendrá cada célula hija?`,
    diagramImageUrl: buildBioDivisionRecipe('mitosis', species.diploid),
    options,
    trapAnalysis: 'Muchos estudiantes confunden mitosis con meiosis y dividen entre 2 cuando no corresponde.',
    stepByStepSolution: `1. La mitosis es una división ecuacional que origina 2 células hijas genéticamente idénticas.\n2. Por tanto conservan $2n = ${species.diploid}$ cromosomas.`,
    examTip: '**MI**tosis = **MI**smo número de cromosomas.',
    mashalAnalogy:
      'La mitosis es como fotocopiar un documento completo: obtienes dos copias idénticas con el mismo número de páginas.',
    goldenRule: 'Mitosis: $1\\text{ célula } (2n) \\to 2\\text{ células hijas idénticas } (2n)$.',
    lifelineHint: 'Recuerda que la mitosis sirve para crecer y reparar tejidos manteniendo idéntica la información genética.',
    bibliographicSource: 'Fábrica Nivelación Biología Selah — Mitosis'
  };
}

const ANATOMY_BANK: ReadonlyArray<BioConceptSeed> = [
  {
    stem: '¿Qué vaso sanguíneo transporta sangre **oxigenada** desde el ventrículo izquierdo del corazón hacia todo el organismo?',
    correct: 'Arteria aorta',
    wrongs: [
      { text: 'Arteria pulmonar', trap: 'CONCEPTO_CRUZADO', reason: 'La arteria pulmonar sale del ventrículo derecho llevando sangre DESOXIGENADA hacia los pulmones.' },
      { text: 'Vena cava superior', trap: 'CONCEPTO_CRUZADO', reason: 'Las venas cavas traen sangre venosa (desoxigenada) hacia la aurícula derecha.' },
      { text: 'Vena porta hepática', trap: 'CONCEPTO_CRUZADO', reason: 'Conduce sangre desde el tubo digestivo hacia el hígado.' }
    ],
    solution: 'El ventrículo izquierdo bombea sangre rica en $\\ce{O2}$ a través de la **arteria aorta** (circulación mayor o sistémica).',
    tip: 'Regla de oro cardíaca: **Arterias SALEN** del corazón; **Venas LLEGAN** al corazón.',
    mashal: 'La arteria aorta es la autopista troncal principal que sale del corazón para repartir oxígeno a todos los barrios del cuerpo.',
    rule: 'Ventrículo izquierdo → Arteria Aorta → Circulación sistémica.',
    hint: 'Es la arteria más grande del cuerpo humano y nace del ventrículo izquierdo.',
    difficulty: 1
  },
  {
    stem: '¿En qué estructura microscópica de los pulmones ocurre el intercambio gaseoso (**hematosis**) entre el aire y la sangre capilar?',
    correct: 'Alvéolos pulmonares',
    wrongs: [
      { text: 'Tráquea', trap: 'CONCEPTO_CRUZADO', reason: 'La tráquea es solo un conducto cartilaginoso de paso del aire.' },
      { text: 'Nefronas', trap: 'CONCEPTO_CRUZADO', reason: 'La nefrona es la unidad funcional del riñón, no del pulmón.' },
      { text: 'Laringe', trap: 'CONCEPTO_CRUZADO', reason: 'La laringe alberga las cuerdas vocales y conduce el aire.' }
    ],
    solution: 'Los **alvéolos pulmonares** poseen paredes extremadamente delgadas rodeadas de capilares donde $\\ce{O2}$ y $\\ce{CO2}$ difunden.',
    tip: 'Distingue las 3 unidades funcionales clásicas de examen: Pulmón = **Alvéolo**, Riñón = **Nefrona**, Sistema Nervioso = **Neurona**.',
    mashal: 'Los alvéolos son como millones de globitos microscópicos donde la sangre cambia su carga de $\\ce{CO2}$ por oxígeno fresco.',
    rule: 'Hematosis (intercambio de $\\ce{O2}$ y $\\ce{CO2}$) = Alvéolos pulmonares.',
    hint: 'Son los sacos microscópicos al final de los bronquiolos.',
    difficulty: 1
  },
  {
    stem: '¿Qué hormona pancreática es secretada por las células beta de los islotes de Langerhans para **disminuir** la glucosa en sangre (glucemia)?',
    correct: 'Insulina',
    wrongs: [
      { text: 'Glucagón', trap: 'ERROR_SIGNO', reason: 'El glucagón (células alfa) hace lo contrario: AUMENTA la glucosa en sangre.' },
      { text: 'Adrenalina', trap: 'CONCEPTO_CRUZADO', reason: 'Se produce en la médula suprarrenal y eleva la glucemia en respuesta al estrés.' },
      { text: 'Tiroxina (T4)', trap: 'CONCEPTO_CRUZADO', reason: 'Es secretada por la glándula tiroides para regular el metabolismo basal.' }
    ],
    solution: 'La **insulina** facilita la entrada de glucosa a las células (músculo, hígado, tejido adiposo), reduciendo la glucemia.',
    tip: '**IN**sulina mete la glucosa **IN** (adentro de la célula), bajando el azúcar en sangre.',
    mashal: 'La insulina es la llave que abre las puertas de las células para que el azúcar salga de la sangre y entre a dar energía.',
    rule: 'Células Beta → Insulina (hipoglucemiante); Células Alfa → Glucagón (hiperglucemiante).',
    hint: 'Es la hormona cuya deficiencia o resistencia causa la diabetes mellitus.',
    difficulty: 2
  }
];

function generateAnatomyQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedBiologyLevelingQuestion {
  const tpl = BIOLOGY_LEVELING_TEMPLATES[4];
  const filtered = ANATOMY_BANK.filter(a => a.difficulty === difficulty);
  const item = pickRandom(filtered.length > 0 ? filtered : ANATOMY_BANK);
  const id = makeUid('q-niv-bio-ana');

  const options = buildBalancedOptions(
    id,
    {
      textLatex: item.correct,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: ${item.solution}`
    },
    item.wrongs.map(w => ({
      textLatex: w.text,
      isCorrect: false,
      cognitiveTrapType: w.trap,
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
    questionLatex: item.stem,
    diagramImageUrl: item.stem.toLowerCase().includes('corazón')
      ? buildBioHeartRecipe('Aorta')
      : undefined,
    options,
    trapAnalysis:
      'En exámenes de Medicina en Bolivia los distractores siempre colocan el órgano o la hormona antagonista (ej. insulina vs glucagón, arteria aorta vs pulmonar).',
    stepByStepSolution: item.solution,
    examTip: item.tip,
    mashalAnalogy: item.mashal,
    goldenRule: item.rule,
    lifelineHint: item.hint,
    bibliographicSource: 'Fábrica Nivelación Biología Selah — Anatomía y Fisiología'
  };
}

const BIOENERGETICS_BANK: ReadonlyArray<BioConceptSeed> = [
  {
    stem: 'Observa la ecuación global de la fotosíntesis: $$\\ce{6CO2 + 6H2O ->[\\text{luz}] C6H12O6 + 6O2}$$ ¿En qué organelo vegetal ocurre este proceso?',
    correct: 'Cloroplasto',
    wrongs: [
      { text: 'Mitocondria', trap: 'CONCEPTO_CRUZADO', reason: 'En la mitocondria ocurre la respiración celular (proceso inverso), no la fotosíntesis.' },
      { text: 'Vacuola central', trap: 'CONCEPTO_CRUZADO', reason: 'La vacuola almacena agua y solutos manteniendo la turgencia.' },
      { text: 'Ribosoma', trap: 'CONCEPTO_CRUZADO', reason: 'El ribosoma sintetiza proteínas.' }
    ],
    solution: 'La fotosíntesis ocurre en los **cloroplastos** (fase luminosa en tilacoides y ciclo de Calvin en el estroma).',
    tip: 'Clorofila → **Cloroplasto** → Fotosíntesis.',
    mashal: 'El cloroplasto es el panel solar de la planta: captura luz y fabrica azúcar ($\\ce{C6H12O6}$) liberando oxígeno.',
    rule: 'Fotosíntesis = Cloroplasto (anabolismo); Respiración celular = Mitocondria (catabolismo).',
    hint: 'Es el organelo verde exclusivo de células vegetales y algas.',
    difficulty: 1
  },
  {
    stem: 'En la respiración celular aeróbica ($\\ce{C6H12O6 + 6O2 -> 6CO2 + 6H2O + ATP}$), ¿en qué parte de la célula ocurre la **glucólisis**?',
    correct: 'Citosol (citoplasma)',
    wrongs: [
      { text: 'Matriz mitocondrial', trap: 'CONCEPTO_CRUZADO', reason: 'En la matriz mitocondrial ocurre el ciclo de Krebs, después de la glucólisis.' },
      { text: 'Crestas mitocondriales', trap: 'CONCEPTO_CRUZADO', reason: 'Allí ocurre la cadena transportadora de electrones y fosforilación oxidativa.' },
      { text: 'Núcleo celular', trap: 'CONCEPTO_CRUZADO', reason: 'El núcleo almacena y transcribe el ADN.' }
    ],
    solution: 'La **glucólisis** degrada 1 glucosa en 2 piruvatos dentro del **citosol** y NO requiere oxígeno (anaeróbica).',
    tip: 'Ruta espacial de la respiración: **Citosol** (Glucólisis) $\\to$ **Matriz** (Krebs) $\\to$ **Crestas** (Cadena respiratoria).',
    mashal: 'La glucólisis es pelar la fruta en la entrada (citosol) antes de meterla al horno principal (mitocondria).',
    rule: 'Glucólisis = citosol (anaeróbica, genera 2 ATP netos y 2 piruvatos).',
    hint: 'Es la única etapa de la respiración celular que sucede FUERA de la mitocondria.',
    difficulty: 2
  }
];

function generateBioenergeticsQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedBiologyLevelingQuestion {
  const tpl = BIOLOGY_LEVELING_TEMPLATES[5];
  const filtered = BIOENERGETICS_BANK.filter(b => b.difficulty === difficulty);
  const item = pickRandom(filtered.length > 0 ? filtered : BIOENERGETICS_BANK);
  const id = makeUid('q-niv-bio-met');

  const options = buildBalancedOptions(
    id,
    {
      textLatex: item.correct,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: `Correcto: ${item.solution}`
    },
    item.wrongs.map(w => ({
      textLatex: w.text,
      isCorrect: false,
      cognitiveTrapType: w.trap,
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
    questionLatex: item.stem,
    diagramImageUrl: buildBioEnergyRecipe(
      item.stem.toLowerCase().includes('fotosíntesis') ? 'fotosintesis' : 'respiracion'
    ),
    options,
    trapAnalysis:
      'La trampa clásica en bioenergética es ubicar la glucólisis dentro de la mitocondria o invertir los reactivos de fotosíntesis y respiración.',
    stepByStepSolution: item.solution,
    examTip: item.tip,
    mashalAnalogy: item.mashal,
    goldenRule: item.rule,
    lifelineHint: item.hint,
    bibliographicSource: 'Fábrica Nivelación Biología Selah — Bioenergética'
  };
}

function generateOsteologyQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedBiologyLevelingQuestion {
  const tpl = BIOLOGY_LEVELING_TEMPLATES[6];
  const id = makeUid('q-niv-bio-osteo');

  const bank = [
    {
      diff: 1 as const,
      diagram: buildBioSkullRecipe('esfenoides', true),
      question:
        'Observa el esquema lateral del cráneo humano. ¿Qué hueso impar de la base del cráneo tiene forma de murciélago, aloja la silla turca (hipófisis) y se articula con todos los demás huesos craneales?',
      correct: 'Esfenoides',
      correctExp:
        'Correcto: el esfenoides es un hueso impar central que funciona como "piedra angular" de la base craneal y aloja la hipófisis en la silla turca.',
      distractors: [
        { text: 'Parietal', trap: 'CONCEPTO_CRUZADO', exp: 'Los parietales son dos huesos pares que forman la bóveda superior.' },
        { text: 'Occipital', trap: 'CONCEPTO_CRUZADO', exp: 'El occipital forma la región posterior y contiene el foramen magno.' },
        { text: 'Mandíbula', trap: 'LECTURA_APRESURADA', exp: 'La mandíbula es el único hueso móvil de la cara, no de la base craneal.' }
      ],
      trap: 'Muchos postulantes confunden el esfenoides con el etmoides (zona nasal) o con el occipital (foramen magno).',
      solution:
        '1. El cráneo tiene 8 huesos: frontal (1), parietales (2), temporales (2), occipital (1), esfenoides (1) y etmoides (1).\n2. El **esfenoides** forma la llave de la base craneal y contiene la silla turca donde descansa la glándula hipófisis.',
      tip: 'Asocia palabras clave de Medicina: **Silla turca / Hipófisis = Esfenoides**; **Foramen magno = Occipital**; **Lámina cribosa = Etmoides**.',
      analogy: 'El esfenoides es como la piedra central de un arco de piedra: sostiene y conecta a todos los demás huesos del cráneo.',
      goldenRule: 'Cráneo = 8 huesos (4 impares: frontal, occipital, esfenoides, etmoides; 2 pares: parietales y temporales).',
      hint: 'Recuerda cuál hueso impar de la base craneal tiene la silla turca.'
    },
    {
      diff: 1 as const,
      diagram: buildBioSpineRecipe('cervicales', true),
      question:
        'En el esquema de la columna vertebral humana, ¿cuántas vértebras forman la región **cervical**, **torácica** y **lumbar** respectivamente (regla clásica de ingreso a Medicina)?',
      correct: '7 cervicales, 12 torácicas y 5 lumbares',
      correctExp:
        'Correcto: la fórmula vertebral móvil es 7 cervicales (C1–C7), 12 torácicas/dorsales (T1–T12) y 5 lumbares (L1–L5).',
      distractors: [
        { text: '5 cervicales, 12 torácicas y 7 lumbares', trap: 'FORMULA_INVERTIDA', exp: 'Invertiste cervicales (7) con lumbares (5).' },
        { text: '7 cervicales, 10 torácicas y 5 lumbares', trap: 'ERROR_ARITMETICO', exp: 'Las torácicas son 12 (una por cada par de costillas), no 10.' },
        { text: '8 cervicales, 12 torácicas y 5 lumbares', trap: 'CONCEPTO_CRUZADO', exp: 'Existen 8 pares de nervios cervicales, pero solo 7 vértebras cervicales.' }
      ],
      trap: 'La trampa más famosa en Medicina es confundir los 8 pares de nervios cervicales con el número de vértebras cervicales (que son 7).',
      solution:
        '1. Regla de las comidas del día: desayuno a las **7** (7 cervicales), almuerzo a las **12** (12 torácicas), merienda a las **5** (5 lumbares).\n2. Sumando sacro (5 fusionadas) y coxis (4 fusionadas) se completan las 33 vértebras.',
      tip: 'Mnemotecnia infalible de Medicina: horas de comida **7 – 12 – 5** (7 cervicales, 12 torácicas, 5 lumbares).',
      analogy: 'Recuerda tus comidas: 7 a.m. (cervicales), 12 p.m. (torácicas) y 5 p.m. (lumbares).',
      goldenRule: 'Columna móvil = 7 cervicales (C1 Atlas, C2 Axis) + 12 torácicas + 5 lumbares.',
      hint: 'Aplica la regla de horarios 7 – 12 – 5.'
    },
    {
      diff: 2 as const,
      diagram: buildBioLongBoneRecipe('diafisis', true),
      question:
        'Observa el corte longitudinal del hueso largo (fémur). ¿Cómo se denomina la porción tubular central formada principalmente por **hueso compacto** que rodea la cavidad medular?',
      correct: 'Diáfisis',
      correctExp:
        'Correcto: la diáfisis es el cuerpo cilíndrico central del hueso largo, compuesto por tejido óseo compacto que brinda resistencia mecánica.',
      distractors: [
        { text: 'Epífisis', trap: 'CONCEPTO_CRUZADO', exp: 'Las epífisis son los extremos proximal y distal, ricos en hueso esponjoso.' },
        { text: 'Metáfisis', trap: 'CONCEPTO_CRUZADO', exp: 'La metáfisis es la zona de transición donde se ubica el cartílago de crecimiento.' },
        { text: 'Periostio', trap: 'CONCEPTO_CRUZADO', exp: 'El periostio es la membrana conjuntiva externa que nutre y repara al hueso.' }
      ],
      trap: 'Es habitual intercambiar epífisis (extremos) con diáfisis (cuerpo central) al leer rápido.',
      solution:
        '1. **Epífisis:** extremos del hueso (hueso esponjoso + médula ósea roja).\n2. **Metáfisis:** unión donde crece el hueso en longitud.\n3. **Diáfisis:** cuerpo tubular central de hueso compacto que aloja la cavidad medular.',
      tip: 'Asocia **Diá**fisis con **diá**metro/cuerpo largo central, y **Epi**fisis con los **extremos** ("epi" = sobre/punta).',
      analogy: 'Un hueso largo es como una pesa de gimnasio: la barra central dura es la diáfisis y los dos extremos abultados son las epífisis.',
      goldenRule: 'Diáfisis = cuerpo compacto central; Epífisis = extremos esponjosos; Metáfisis = crecimiento.',
      hint: 'Busca el término que designa el cuerpo central tubular del fémur.'
    },
    {
      diff: 2 as const,
      diagram: buildBioLongBoneRecipe('metafisis', true),
      question:
        'En un adolescente en etapa de crecimiento, ¿en qué región del hueso largo se localiza la **placa epifisaria (cartílago de crecimiento)** responsable del alargamiento óseo?',
      correct: 'Metáfisis',
      correctExp:
        'Correcto: la metáfisis une la diáfisis con la epífisis y contiene la placa epifisaria que permite el crecimiento longitudinal hasta la adultez.',
      distractors: [
        { text: 'Cavidad medular', trap: 'CONCEPTO_CRUZADO', exp: 'La cavidad medular almacena médula ósea amarilla (grasa), no produce crecimiento longitudinal.' },
        { text: 'Periostio', trap: 'CONCEPTO_CRUZADO', exp: 'El periostio participa en el crecimiento en grosor (aposición) y reparación de fracturas.' },
        { text: 'Endostio', trap: 'CONCEPTO_CRUZADO', exp: 'El endostio reviste la cavidad medular interna.' }
      ],
      trap: 'Confundir el crecimiento en **longitud** (metáfisis / placa epifisaria) con el crecimiento en **grosor** (periostio).',
      solution:
        '1. Crecimiento en **longitud**: ocurre en la **metáfisis** (placa o cartílago epifisario).\n2. Crecimiento en **grosor**: ocurre por aposición desde el **periostio**.',
      tip: 'Distingue siempre: **Longitud = Metáfisis (placa epifisaria)** vs. **Grosor = Periostio**.',
      analogy: 'La metáfisis es la zona de obra que alarga una columna hacia arriba; el periostio es el revestimiento que la ensancha por fuera.',
      goldenRule: 'Crecimiento longitudinal del hueso = placa epifisaria en la metáfisis.',
      hint: 'Ubica en el diagrama la zona de transición entre epífisis y diáfisis.'
    }
  ];

  const filtered = bank.filter(item => item.diff === difficulty);
  const chosen = pickRandom(filtered.length > 0 ? filtered : bank);

  const options = buildBalancedOptions(
    id,
    {
      textLatex: chosen.correct,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: chosen.correctExp
    },
    chosen.distractors.map(d => ({
      textLatex: d.text,
      isCorrect: false,
      cognitiveTrapType: d.trap,
      explanationLatex: d.exp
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
    estimatedSeconds: difficulty === 1 ? 45 : 60,
    questionLatex: chosen.question,
    diagramImageUrl: chosen.diagram,
    options,
    trapAnalysis: chosen.trap,
    stepByStepSolution: chosen.solution,
    examTip: chosen.tip,
    mashalAnalogy: chosen.analogy,
    goldenRule: chosen.goldenRule,
    lifelineHint: chosen.hint,
    bibliographicSource: 'Fábrica Biología/Medicina Selah — Osteología Humana (SVG)'
  };
}

function generateMedicalSystemsSvgQuestion(
  subjectId: string,
  difficulty: 1 | 2
): GeneratedBiologyLevelingQuestion {
  const tpl = BIOLOGY_LEVELING_TEMPLATES[7];
  const id = makeUid('q-niv-bio-medsvg');

  const bank = [
    {
      diff: 1 as const,
      diagram: buildBioNeuronRecipe('mielina', true),
      question:
        'Observa la neurona con la estructura resaltada en amarillo (`¿?`). ¿Qué cubierta lipídica envuelve el axón permitiendo la **conducción saltatoria** rápida del impulso nervioso?',
      correct: 'Vaina de mielina',
      correctExp:
        'Correcto: la vaina de mielina (formada por células de Schwann en el SNP y oligodendrocitos en el SNC) aísla el axón y acelera el impulso saltando entre nodos de Ranvier.',
      distractors: [
        { text: 'Dendritas', trap: 'CONCEPTO_CRUZADO', exp: 'Las dendritas son prolongaciones receptoras en el soma, no recubren el axón.' },
        { text: 'Botón sináptico', trap: 'CONCEPTO_CRUZADO', exp: 'El botón sináptico está en el extremo terminal donde se liberan neurotransmisores.' },
        { text: 'Núcleo neuronal', trap: 'LECTURA_APRESURADA', exp: 'El núcleo se encuentra dentro del soma celular.' }
      ],
      trap: 'Confundir la vaina de mielina con los nodos de Ranvier (que son los espacios SIN mielina entre vainas).',
      solution:
        '1. El impulso viaja siempre en dirección: Dendritas $\\to$ Soma $\\to$ Axón $\\to$ Botón sináptico.\n2. La **vaina de mielina** actúa como aislante eléctrico y hace que el potencial de acción salte de nodo a nodo (conducción saltatoria).',
      tip: 'Asocia **Mielina = Aislante / Velocidad (saltatoria)**; **Nodos de Ranvier = Espacios descubiertos**.',
      analogy: 'Es como el recubrimiento plástico de un cable eléctrico que evita fugas y permite que la señal viaje a toda velocidad.',
      goldenRule: 'SNP: células de Schwann forman mielina; SNC: oligodendrocitos forman mielina.',
      hint: 'Busca el recubrimiento segmentado alrededor del axón.'
    },
    {
      diff: 1 as const,
      diagram: buildBioNephronRecipe('glomerulo', true),
      question:
        'En el esquema de la nefrona renal, ¿cómo se denomina el ovillo de capilares resaltado en amarillo donde ocurre la **filtración glomerular** del plasma sanguíneo?',
      correct: 'Glomérulo de Malpighi',
      correctExp:
        'Correcto: el glomérulo renal, rodeado por la cápsula de Bowman, realiza la filtración inicial de la sangre sin dejar pasar proteínas grandes ni células.',
      distractors: [
        { text: 'Asa de Henle', trap: 'CONCEPTO_CRUZADO', exp: 'El asa de Henle concentra la orina reabsorbiendo agua y sales en la médula renal.' },
        { text: 'Túbulo colector', trap: 'CONCEPTO_CRUZADO', exp: 'El túbulo colector realiza el ajuste final de agua bajo efecto de la hormona ADH.' },
        { text: 'Uréter', trap: 'LECTURA_APRESURADA', exp: 'El uréter conduce la orina desde la pelvis renal hasta la vejiga.' }
      ],
      trap: 'Confundir filtración (glomérulo) con reabsorción tubular (túbulo proximal / asa de Henle).',
      solution:
        '1. **Filtración:** ocurre en el **glomérulo** hacia la cápsula de Bowman.\n2. **Reabsorción:** ocurre principalmente en el túbulo contorneado proximal y asa de Henle.\n3. **Regulación final (ADH):** túbulo colector.',
      tip: 'Regla de oro renal: **Glomérulo = Filtra**; **Túbulos = Reabsorben**; **Colector + ADH = Concentra**.',
      analogy: 'El glomérulo es como un colador fino al inicio de una planta purificadora: deja pasar agua y solutos pequeños, pero retiene glóbulos rojos y proteínas.',
      goldenRule: 'Unidad funcional del riñón = Nefrona; primera etapa = Filtración en el glomérulo.',
      hint: 'Ubica el ovillo capilar al inicio izquierdo de la nefrona.'
    },
    {
      diff: 2 as const,
      diagram: buildBioRespiratoryRecipe('alveolo', true),
      question:
        'En el diagrama del sistema respiratorio, ¿en qué estructura microscópica resaltada en amarillo ocurre la **hematosis** (intercambio gaseoso de $\\ce{O2}$ y $\\ce{CO2}$ por difusión simple)?',
      correct: 'Alvéolos pulmonares',
      correctExp:
        'Correcto: los alvéolos poseen paredes muy delgadas (neumocitos tipo I) rodeadas de capilares donde el O2 pasa a la sangre y el CO2 sale al aire alveolar.',
      distractors: [
        { text: 'Tráquea', trap: 'CONCEPTO_CRUZADO', exp: 'La tráquea es vía de conducción con anillos cartilaginosos; no hace hematosis.' },
        { text: 'Bronquios principales', trap: 'CONCEPTO_CRUZADO', exp: 'Los bronquios conducen aire hacia los pulmones sin intercambio gaseoso.' },
        { text: 'Diafragma', trap: 'CONCEPTO_CRUZADO', exp: 'El diafragma es el músculo principal de la inspiración.' }
      ],
      trap: 'Confundir las vías de conducción (tráquea/bronquios) con la zona respiratoria real (alvéolos).',
      solution:
        '1. La **hematosis** es el intercambio pasivo por difusión simple de $\\ce{O2}$ (del alvéolo al capilar) y $\\ce{CO2}$ (del capilar al alvéolo).\n2. Solo ocurre en los **alvéolos pulmonares**, revestidos además por surfactante (neumocitos tipo II) para evitar su colapso.',
      tip: 'Asocia **Hematosis / Surfactante = Alvéolos**; **Músculo inspiratorio = Diafragma**.',
      analogy: 'Los alvéolos son como millones de globitos diminutos con paredes tan finas que el oxígeno los atraviesa hacia la sangre en milisegundos.',
      goldenRule: 'Intercambio gaseoso (hematosis) = exclusivamente en los alvéolos por difusión simple.',
      hint: 'Observa los racimos terminales al final de los bronquiolos.'
    },
    {
      diff: 2 as const,
      diagram: buildBioDigestiveRecipe('estomago', true),
      question:
        'Observa el órgano resaltado en amarillo en el sistema digestivo. ¿Qué combinación de ácido y enzima secreta para iniciar la **digestión química de las proteínas**?',
      correct: 'Ácido clorhídrico ($\\ce{HCl}$) y pepsina',
      correctExp:
        'Correcto: las células parietales secretan HCl (pH ~2) que activa el pepsinógeno (células principales) en pepsina para hidrolizar proteínas.',
      distractors: [
        { text: 'Amilasa salival y bicarbonato', trap: 'CONCEPTO_CRUZADO', exp: 'La amilasa salival actúa en la boca sobre el almidón a pH neutro.' },
        { text: 'Bilis y lipasa pancreática', trap: 'CONCEPTO_CRUZADO', exp: 'La bilis se produce en el hígado y la lipasa pancreática actúa en el duodeno.' },
        { text: 'Insulina y glucagón', trap: 'CONCEPTO_CRUZADO', exp: 'Son hormonas endocrinas del páncreas que regulan la glucemia, no enzimas digestivas.' }
      ],
      trap: 'Mezclar las enzimas de la boca (amilasa), estómago (pepsina + HCl) y duodeno/páncreas (tripsina, lipasa, bilis).',
      solution:
        '1. **Boca:** amilasa salival $\\to$ almidón.\n2. **Estómago:** $\\ce{HCl}$ + **pepsina** $\\to$ proteínas.\n3. **Duodeno:** bilis (emulsiona grasas) + jugo pancreático.',
      tip: 'Recuerda: **P**epsina digiere **P**roteínas en medio ácido ($\\ce{HCl}$) del estómago.',
      analogy: 'El HCl del estómago es el interruptor que enciende a las tijeras químicas (pepsina) encargadas de cortar las proteínas.',
      goldenRule: 'Estómago = células parietales (HCl) + células principales (pepsinógeno → pepsina).',
      hint: 'Piensa en el órgano en forma de J con pH muy ácido (~2).'
    }
  ];

  const filtered = bank.filter(item => item.diff === difficulty);
  const chosen = pickRandom(filtered.length > 0 ? filtered : bank);

  const options = buildBalancedOptions(
    id,
    {
      textLatex: chosen.correct,
      isCorrect: true,
      cognitiveTrapType: 'NINGUNA',
      explanationLatex: chosen.correctExp
    },
    chosen.distractors.map(d => ({
      textLatex: d.text,
      isCorrect: false,
      cognitiveTrapType: d.trap,
      explanationLatex: d.exp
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
    estimatedSeconds: difficulty === 1 ? 50 : 65,
    questionLatex: chosen.question,
    diagramImageUrl: chosen.diagram,
    options,
    trapAnalysis: chosen.trap,
    stepByStepSolution: chosen.solution,
    examTip: chosen.tip,
    mashalAnalogy: chosen.analogy,
    goldenRule: chosen.goldenRule,
    lifelineHint: chosen.hint,
    bibliographicSource: 'Fábrica Biología/Medicina Selah — Sistemas Anatómicos (SVG)'
  };
}

export const BiologyLevelingGeneratorService = {
  generateBatch(params: {
    readonly subjectId: string;
    readonly templates: ReadonlyArray<BiologyLevelingTemplateId>;
    readonly count: number;
    readonly difficultyMode: BiologyDifficultyMode;
  }): ReadonlyArray<GeneratedBiologyLevelingQuestion> {
    const activeTemplates =
      params.templates.length > 0
        ? params.templates
        : BIOLOGY_LEVELING_TEMPLATES.map(t => t.id);

    const safeCount = Math.max(1, Math.min(80, params.count));
    const results: GeneratedBiologyLevelingQuestion[] = [];

    for (let i = 0; i < safeCount; i++) {
      const tplId = activeTemplates[i % activeTemplates.length];
      const targetDifficulty: BiologyDifficultyLevel =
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
      const diff: 1 | 2 = targetDifficulty <= 1 ? 1 : 2;

      let candidate: GeneratedBiologyLevelingQuestion;
      switch (tplId) {
        case 'BIOLOGIA_GENETICA_PUNNETT':
          candidate = generatePunnettQuestion(params.subjectId, diff);
          break;
        case 'BIOLOGIA_ADN_TRANSCRIPCION':
          candidate = generateDnaTranscriptionQuestion(params.subjectId, diff);
          break;
        case 'BIOLOGIA_CELULA_ORGANELOS':
          candidate = generateCellOrganellesQuestion(params.subjectId, diff);
          break;
        case 'BIOLOGIA_MITOSIS_MEIOSIS':
          candidate = generateMitosisMeiosisQuestion(params.subjectId, diff);
          break;
        case 'BIOLOGIA_ANATOMIA_FISIOLOGIA':
          candidate = generateAnatomyQuestion(params.subjectId, diff);
          break;
        case 'BIOLOGIA_BIOENERGETICA':
          candidate = generateBioenergeticsQuestion(params.subjectId, diff);
          break;
        case 'BIOLOGIA_OSTEOLOGIA_HUESOS':
          candidate = generateOsteologyQuestion(params.subjectId, diff);
          break;
        case 'BIOLOGIA_SISTEMAS_MEDICOS_SVG':
          candidate = generateMedicalSystemsSvgQuestion(params.subjectId, diff);
          break;
        case 'BIOLOGIA_ECOLOGIA_ECOSISTEMAS': {
          const tpl = BIOLOGY_LEVELING_TEMPLATES.find(t => t.id === 'BIOLOGIA_ECOLOGIA_ECOSISTEMAS')!;
          const qId = makeUid('niv-bio-eco');
          const cases = [
            {
              organism: 'las plantas verdes y algas fotosintéticas',
              role: 'Productores (autótrofos)',
              wrong1: 'Consumidores primarios (herbívoros)',
              wrong2: 'Descomponedores (saprófitos)',
              wrong3: 'Consumidores terciarios (carnívoros)',
              why: 'Transforman la energía solar en materia orgánica mediante la fotosíntesis.'
            },
            {
              organism: 'los hongos y bacterias del suelo que reciclan materia muerta',
              role: 'Descomponedores',
              wrong1: 'Productores primarios',
              wrong2: 'Consumidores herbívoros',
              wrong3: 'Parásitos autótrofos',
              why: 'Degradan restos orgánicos devolviendo nutrientes minerales al suelo para cerrar el ciclo.'
            },
            {
              organism: 'la vicuña y la llama del Altiplano boliviano al alimentarse de pastos',
              role: 'Consumidores primarios (herbívoros)',
              wrong1: 'Productores primarios',
              wrong2: 'Descomponedores',
              wrong3: 'Consumidores cuaternarios',
              why: 'Se alimentan directamente de los productores (plantas).'
            }
          ] as const;
          const item = pickRandom(cases);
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
            questionLatex: `Dentro de una cadena trófica, ¿qué nivel ecológico cumplen **${item.organism}**?`,
            options: buildBalancedOptions(
              qId,
              {
                textLatex: item.role,
                isCorrect: true,
                cognitiveTrapType: 'NINGUNA',
                explanationLatex: `Correcto: ${item.why}`
              },
              [
                { textLatex: item.wrong1, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'No corresponde a ese eslabón trófico.' },
                { textLatex: item.wrong2, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Confundiste la función ecológica en el ecosistema.' },
                { textLatex: item.wrong3, isCorrect: false, cognitiveTrapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Revisa quién produce, quién consume y quién recicla.' }
              ]
            ),
            trapAnalysis: 'Confundir descomponedores (hongos/bacterias) con productores o consumidores primarios.',
            stepByStepSolution: `1. Identificamos cómo obtienen energía ${item.organism}.\n2. ${item.why}\n3. Por tanto, son **${item.role}**.`,
            examTip: 'Base de toda pirámide: Productores (plantas) → Herbívoros (1°) → Carnívoros (2°/3°) → Descomponedores (cierran el ciclo).',
            mashalAnalogy: 'En un ecosistema, las plantas son la cocina (productores), los animales son los comensales y los hongos son el equipo de reciclaje.',
            goldenRule: 'Solo los productores fabrican su propio alimento (autótrofos); el resto son heterótrofos.',
            lifelineHint: 'Pregúntate: ¿fabrican alimento con luz solar, comen plantas o reciclan restos?',
            bibliographicSource: 'Biología — Campbell / Ecología Escolar Bolivia'
          };
          break;
        }
      }

      if (targetDifficulty !== candidate.difficultyLevel) {
        candidate = {
          ...candidate,
          difficultyLevel: targetDifficulty,
          estimatedSeconds:
            targetDifficulty >= 4
              ? Math.max(candidate.estimatedSeconds, 80)
              : targetDifficulty === 3
              ? Math.max(candidate.estimatedSeconds, 65)
              : candidate.estimatedSeconds
        };
      }
      results.push(candidate);
    }

    return results;
  },

  async saveBatchToSupabase(
    questions: ReadonlyArray<GeneratedBiologyLevelingQuestion>,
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
        gestion_examen_origen: 'Nivelación Preuniversitaria Biología',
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
        message: `¡${questions.length} preguntas de Nivelación Biología (+ 6 campos Mashal y SVG de Genética/ADN) guardadas en Supabase en estado REVISION!`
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
    questions: ReadonlyArray<GeneratedBiologyLevelingQuestion>
  ): Promise<{
    readonly ok: boolean;
    readonly questions: ReadonlyArray<GeneratedBiologyLevelingQuestion>;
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
                'Eres un profesor boliviano de Biología y Medicina experto en el Método Mashal. Devuelve SOLO JSON con clave "items": array de { "id", "analogia_mashal", "tip_examen", "pista_salvavidas" }. Usa ejemplos claros y memorables. NO cambies los resultados biológicos.'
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
        message: `¡Analogías Mashal y tips de Biología enriquecidos con DeepSeek para ${byId.size} preguntas!`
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
