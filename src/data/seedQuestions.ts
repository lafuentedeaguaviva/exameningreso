import { QuestionCanonical } from '../types/questions';

const CORE_GOLDEN_QUESTIONS: ReadonlyArray<QuestionCanonical> = [
  // ==========================================
  // 1. UMSA - FACULTAD DE MEDICINA (BIOLOGÍA)
  // ==========================================
  {
    id: 'umsa-med-bio-001',
    institutionId: 'umsa-la-paz',
    careerId: 'umsa-medicina',
    subjectCode: 'bio',
    subjectName: 'Biología Celular y Humana',
    topic: 'Ciclo Celular y Mitosis',
    subtopic: 'Regulación del Punto de Control G1/S',
    difficultyLevel: 4,
    estimatedSeconds: 90,
    questionLatex: 'Durante la transición de la fase $G_1$ a la fase $S$ del ciclo celular, ¿cuál de los siguientes complejos cinasa dependiente de ciclina (CDK) fosforila a la proteína del retinoblastoma ($Rb$), liberando el factor de transcripción $E2F$?',
    trapAnalysis: 'La opción B menciona ciclina B-CDK1, la cual regula el punto de control $G_2/M$ (factor promotor de la maduración o MPF), una confusión recurrente en los exámenes de la FMENT.',
    options: [
      {
        id: 'opt-1-a',
        label: 'A',
        textLatex: 'Ciclina D - CDK4/6 y Ciclina E - CDK2',
        isCorrect: true,
        explanationLatex: 'La ciclina D asociada a CDK4/6 inicia la fosforilación de Rb; luego ciclina E-CDK2 hiperfosforila Rb liberando activamente E2F para la síntesis de ADN.'
      },
      {
        id: 'opt-1-b',
        label: 'B',
        textLatex: 'Ciclina B - CDK1 (complejo MPF)',
        isCorrect: false,
        explanationLatex: 'Actúa en la transición $G_2 \\rightarrow M$, no en $G_1 \\rightarrow S$.'
      },
      {
        id: 'opt-1-c',
        label: 'C',
        textLatex: 'Ciclina A - CDK1',
        isCorrect: false,
        explanationLatex: 'La ciclina A se asocia con CDK2 durante la fase S y con CDK1 al inicio de G2.'
      },
      {
        id: 'opt-1-d',
        label: 'D',
        textLatex: 'Complejo p53 - p21 dependiente de ciclina',
        isCorrect: false,
        explanationLatex: 'p21 es un inhibidor de CDK (CKI), no fosforila ni activa el ciclo.'
      }
    ],
    socraticScaffold: [
      {
        stepNumber: 1,
        guidingQuestion: '¿En qué fase inicial del ciclo celular actúan las ciclinas que responden a señales de factores de crecimiento externos?',
        targetConcept: 'Identificar ciclinas de fase G1 temprana (Ciclina D)'
      },
      {
        stepNumber: 2,
        guidingQuestion: 'Cuando la proteína Rb está hipofosforilada, ¿mantiene secuestrado al factor E2F o lo libera?',
        targetConcept: 'Entender el freno molecular de Rb sobre E2F'
      },
      {
        stepNumber: 3,
        guidingQuestion: '¿Qué complejo cinasa se encarga específicamente de desactivar a Rb para cruzar el punto de restricción?',
        targetConcept: 'Asociación Ciclina D/E con CDK4/6 y CDK2'
      }
    ]
  },

  // ==========================================
  // 2. UMSS - FACULTAD DE CIENCIAS Y TECNOLOGÍA (FÍSICA)
  // ==========================================
  {
    id: 'umss-fcyt-fis-001',
    institutionId: 'umss-cochabamba',
    careerId: 'umss-fcyt-sistemas',
    subjectCode: 'fis',
    subjectName: 'Física',
    topic: 'Dinámica y Leyes de Newton',
    subtopic: 'Plano Inclinado con Rozamiento',
    difficultyLevel: 3,
    estimatedSeconds: 120,
    questionLatex: 'Un bloque de masa $m = 4\\text{ kg}$ desciende con velocidad constante por un plano inclinado con ángulo $\\theta = 30^\\circ$ respecto a la horizontal. Considerando $g = 10\\text{ m/s}^2$, ¿cuál es el coeficiente de rozamiento cinético $\\mu_k$ entre el bloque y la superficie?',
    trapAnalysis: 'Muchos estudiantes calculan la aceleración o multiplican $m \\cdot g$ olvidando que al descender a velocidad constante la aceleración neta es cero, por lo que $\\mu_k = \\tan(\\theta)$.',
    options: [
      {
        id: 'opt-2-a',
        label: 'A',
        textLatex: '$\\mu_k = \\tan(30^\\circ) = \\frac{\\sqrt{3}}{3} \\approx 0.577$',
        isCorrect: true,
        explanationLatex: 'Como $a = 0$, la fuerza paralela al plano $m g \\sin(\\theta)$ equilibra a la fuerza de fricción $f_k = \\mu_k m g \\cos(\\theta)$. Al simplificar: $\\mu_k = \\tan(\\theta)$.'
      },
      {
        id: 'opt-2-b',
        label: 'B',
        textLatex: '$\\mu_k = \\cos(30^\\circ) = \\frac{\\sqrt{3}}{2} \\approx 0.866$',
        isCorrect: false,
        explanationLatex: 'No considera el cociente entre las componentes normal y tangencial.'
      },
      {
        id: 'opt-2-c',
        label: 'C',
        textLatex: '$\\mu_k = 0.200$',
        isCorrect: false,
        explanationLatex: 'Valor incorrecto por error de despeje numérico.'
      },
      {
        id: 'opt-2-d',
        label: 'D',
        textLatex: '$\\mu_k = \\sin(30^\\circ) = 0.500$',
        isCorrect: false,
        explanationLatex: 'Confusión entre la fuerza normal y el peso neto.'
      }
    ],
    socraticScaffold: [
      {
        stepNumber: 1,
        guidingQuestion: 'Si el enunciado indica que el bloque baja a "velocidad constante", ¿cuánto vale la sumatoria de fuerzas a lo largo del plano inclinado?',
        targetConcept: 'Primera Ley de Newton (Condición de equilibrio dinámico: sumatoria de fuerzas = 0)'
      },
      {
        stepNumber: 2,
        guidingQuestion: 'Escribe la relación entre la componente tangencial del peso y la fuerza de fricción normal.',
        targetConcept: 'mg sin(theta) = mu_k * mg cos(theta)'
      }
    ]
  },

  // ==========================================
  // 3. UTO - FACULTAD NACIONAL DE INGENIERÍA (MATEMÁTICAS)
  // ==========================================
  {
    id: 'uto-fni-mat-001',
    institutionId: 'uto-oruro',
    careerId: 'uto-fni-civil',
    subjectCode: 'mat',
    subjectName: 'Matemáticas',
    topic: 'Álgebra y Logaritmos',
    subtopic: 'Ecuaciones Logarítmicas',
    difficultyLevel: 3,
    estimatedSeconds: 100,
    questionLatex: 'Resuelva la ecuación logarítmica en $\\mathbb{R}$: $\\log_2(x + 2) + \\log_2(x - 2) = 5$. El valor real de $x$ es:',
    trapAnalysis: 'La solución cuadrática arroja $x = \\pm 6$. El error clásico es incluir $x = -6$ sin verificar el dominio de existencia de los logaritmos ($x > 2$).',
    options: [
      {
        id: 'opt-3-a',
        label: 'A',
        textLatex: '$x = 6$',
        isCorrect: true,
        explanationLatex: 'Por propiedades: $\\log_2((x+2)(x-2)) = 5 \\implies x^2 - 4 = 2^5 = 32 \\implies x^2 = 36 \\implies x = 6$ (descartando $x = -6$ por argumento negativo).'
      },
      {
        id: 'opt-3-b',
        label: 'B',
        textLatex: '$x = \\pm 6$',
        isCorrect: false,
        explanationLatex: '$x = -6$ invalida el argumento del logaritmo: $\\log_2(-6+2)$ no existe en reales.'
      },
      {
        id: 'opt-3-c',
        label: 'C',
        textLatex: '$x = 4$',
        isCorrect: false,
        explanationLatex: 'Cálculo erróneo de la potencia $2^5$.'
      },
      {
        id: 'opt-3-d',
        label: 'D',
        textLatex: '$x = \\sqrt{34}$',
        isCorrect: false,
        explanationLatex: 'Error aritmético en la transposición del término independiente.'
      }
    ],
    socraticScaffold: [
      {
        stepNumber: 1,
        guidingQuestion: '¿Cuál es la restricción principal que debe cumplir el argumento de cualquier logaritmo real?',
        targetConcept: 'Dominio de definición: el argumento debe ser estrictamente positivo.'
      },
      {
        stepNumber: 2,
        guidingQuestion: 'Aplica la propiedad del producto de logaritmos y transforma a su forma exponencial.',
        targetConcept: 'log_a(u) + log_a(v) = log_a(u * v) = k -> u * v = a^k'
      }
    ]
  },

  // ==========================================
  // 4. COLMIL - CIENCIAS MILITARES (HISTORIA DE BOLIVIA)
  // ==========================================
  {
    id: 'colmil-hist-001',
    institutionId: 'colmil-ejercito',
    careerId: 'colmil-ciencias-militares',
    subjectCode: 'hist_bol',
    subjectName: 'Historia de Bolivia y Cívica',
    topic: 'Guerra del Chaco',
    subtopic: 'Defensa de Boquerón y Tratado de Paz',
    difficultyLevel: 2,
    estimatedSeconds: 60,
    questionLatex: 'Durante la Guerra del Chaco, la heroica defensa del Fortín Boquerón (septiembre de 1932), donde un contingente boliviano resistió durante 20 días frente a fuerzas paraguayas superiores, estuvo bajo el mando militar del:',
    trapAnalysis: 'El Tcnl. Germán Busch fue héroe de guerra en múltiples batallas (como Gondra), pero el comandante oficial en la defensa de Boquerón fue Manuel Marzana.',
    options: [
      {
        id: 'opt-4-a',
        label: 'A',
        textLatex: 'Teniente Coronel Manuel Marzana',
        isCorrect: true,
        explanationLatex: 'El Tcnl. Manuel Marzana comandó a poco más de 600 soldados bolivianos en una de las hazañas de resistencia militar más recordadas de la historia nacional.'
      },
      {
        id: 'opt-4-b',
        label: 'B',
        textLatex: 'Capitán Germán Busch',
        isCorrect: false,
        explanationLatex: 'Busch se destacó en la retirada y rescate, pero no ejerció la comandancia del fortín.'
      },
      {
        id: 'opt-4-c',
        label: 'C',
        textLatex: 'General Hans Kundt',
        isCorrect: false,
        explanationLatex: 'Asumió el mando general del ejército boliviano posteriormente, en diciembre de 1932.'
      },
      {
        id: 'opt-4-d',
        label: 'D',
        textLatex: 'Teniente Edmundo Andrade',
        isCorrect: false,
        explanationLatex: 'Héroe de la aviación militar boliviana, no comandante de Boquerón.'
      }
    ],
    socraticScaffold: [
      {
        stepNumber: 1,
        guidingQuestion: '¿Quién fue el jefe militar que recibió la orden de resistir "10 días" en Boquerón y terminó defendiendo el fortín durante 20 jornadas consecutivas?',
        targetConcept: 'Liderazgo militar boliviano en 1932.'
      }
    ]
  },

  // ==========================================
  // 5. ESFM / NORMALES - MINEDU (LEY 070)
  // ==========================================
  {
    id: 'esfm-norm-001',
    institutionId: 'esfm-normales-bolivia',
    careerId: 'esfm-primaria-secundaria',
    subjectCode: 'coyuntura',
    subjectName: 'Conocimiento de la Realidad y Ley 070',
    topic: 'Bases de la Educación Boliviana',
    subtopic: 'Principios del Modelo Sociocomunitario Productivo',
    difficultyLevel: 2,
    estimatedSeconds: 60,
    questionLatex: 'De acuerdo al Artículo 1 de la Ley 070 "Avelino Siñani - Elizardo Pérez", ¿cuál de las siguientes opciones define uno de los mandatos fundamentales de la educación en el Estado Plurinacional de Bolivia?',
    trapAnalysis: 'La opción C mezcla terminología de reformas educativas anteriores (Ley 1565 de enfoque individualista). La Ley 070 enfatiza el carácter descolonizador y sociocomunitario.',
    options: [
      {
        id: 'opt-5-a',
        label: 'A',
        textLatex: 'Es descolonizadora, liberadora, revolucionaria, anti-imperialista y comunitaria.',
        isCorrect: true,
        explanationLatex: 'Texto expreso del Art. 1 Numeral 1 de la Ley 070: define los fundamentos de la educación boliviana.'
      },
      {
        id: 'opt-5-b',
        label: 'B',
        textLatex: 'Es primordialmente de carácter memorístico, enciclopedista y confesional.',
        isCorrect: false,
        explanationLatex: 'Contradice directamente los preceptos sociocomunitarios y laicos.'
      },
      {
        id: 'opt-5-c',
        label: 'C',
        textLatex: 'Es constructivista individual y orientada exclusivamente a la competencia de mercado.',
        isCorrect: false,
        explanationLatex: 'Enfoque de la reforma anterior superada por el modelo productivo comunitario.'
      },
      {
        id: 'opt-5-d',
        label: 'D',
        textLatex: 'Es un servicio privado sujeto a las leyes de la oferta y demanda regional.',
        isCorrect: false,
        explanationLatex: 'La educación es un derecho fundamental del Estado, no una mercancía.'
      }
    ],
    socraticScaffold: [
      {
        stepNumber: 1,
        guidingQuestion: '¿Cuáles son los 4 pilares estructurales del Modelo Sociocomunitario Productivo establecido en la Ley de Educación 070?',
        targetConcept: 'Educación descolonizadora, comunitaria, productiva e intracultural/intercultural.'
      }
    ]
  },

  // ==========================================
  // REACTIVOS DE COMPROBACIÓN TÉCNICA (Checks Anti-Confianza)
  // ==========================================
  {
    id: 'check-bio-001',
    institutionId: 'umsa-la-paz',
    careerId: 'umsa-medicina',
    subjectCode: 'bio',
    subjectName: 'Biología Celular y Humana',
    topic: 'Regulación del Ciclo Celular',
    subtopic: 'Fosforilación de Rb y Síntesis de ADN',
    difficultyLevel: 4,
    estimatedSeconds: 90,
    questionLatex: 'En un experimento con células somáticas humanas, se inhibe selectivamente la cinasa CDK2 en la fase $G_1$ tardía. ¿Cuál será la consecuencia directa sobre la proteína Rb y el ciclo celular?',
    trapAnalysis: 'La opción C sugiere que Rb se degrada, pero la inactivación del complejo ciclina E-CDK2 impide la hiperfosforilación, manteniendo a Rb unido e inactivando a E2F.',
    options: [
      {
        id: 'opt-chk-bio-a',
        label: 'A',
        textLatex: 'Rb permanece hipofosforilada, impidiendo la liberación de E2F y bloqueando la entrada a fase S.',
        isCorrect: true,
        explanationLatex: 'Al inhibir CDK2, no se completa la hiperfosforilación de Rb; por tanto, E2F permanece bloqueado y la célula no puede replicar su ADN.'
      },
      {
        id: 'opt-chk-bio-b',
        label: 'B',
        textLatex: 'La célula ingresa directamente a mitosis sin sintetizar ADN.',
        isCorrect: false,
        explanationLatex: 'Sin pasar el punto de control G1/S la célula no puede avanzar hacia mitosis.'
      },
      {
        id: 'opt-chk-bio-c',
        label: 'C',
        textLatex: 'La proteína Rb se degrada en el proteasoma liberando masivamente E2F.',
        isCorrect: false,
        explanationLatex: 'Rb no se degrada por inhibición de CDK2, simplemente permanece unida a E2F.'
      },
      {
        id: 'opt-chk-bio-d',
        label: 'D',
        textLatex: 'Se activa inmediatamente el complejo ciclina B-CDK1.',
        isCorrect: false,
        explanationLatex: 'Ciclina B-CDK1 actúa al final de G2, no en G1.'
      }
    ]
  },
  {
    id: 'check-fis-001',
    institutionId: 'umsa-la-paz',
    careerId: 'umsa-tecnologia',
    subjectCode: 'fis',
    subjectName: 'Física Mecánica',
    topic: 'Dinámica y Fricción',
    subtopic: 'Plano Inclinado con Velocidad Constante',
    difficultyLevel: 3,
    estimatedSeconds: 90,
    questionLatex: 'Un bloque de masa $m = 4\\text{ kg}$ desciende por un plano inclinado a un ángulo $\\theta = 30^\\circ$ con respecto a la horizontal con velocidad constante. Si $g = 10\\text{ m/s}^2$, ¿cuál es el coeficiente de rozamiento cinético $\\mu_k$?',
    trapAnalysis: 'La opción B intenta usar el seno en vez de la tangente. Al descender con velocidad constante, $a = 0$ y $\\mu_k = \\tan(\\theta) = \\tan(30^\\circ) = \\frac{\\sqrt{3}}{3} \\approx 0.577$. La masa de 4 kg es un distractor que no afecta el coeficiente.',
    options: [
      {
        id: 'opt-chk-fis-a',
        label: 'A',
        textLatex: '$\\mu_k = \\frac{\\sqrt{3}}{3} \\approx 0.58$',
        isCorrect: true,
        explanationLatex: 'Como la velocidad es constante, $mg\\sin(30^\\circ) = \\mu_k mg\\cos(30^\\circ) \\implies \\mu_k = \\tan(30^\\circ) = \\frac{\\sqrt{3}}{3} \\approx 0.58$.'
      },
      {
        id: 'opt-chk-fis-b',
        label: 'B',
        textLatex: '$\\mu_k = \\sin(30^\\circ) = 0.50$',
        isCorrect: false,
        explanationLatex: 'Omite dividir entre la fuerza normal $mg\\cos(30^\\circ)$.'
      },
      {
        id: 'opt-chk-fis-c',
        label: 'C',
        textLatex: '$\\mu_k = 0.86$ (igual a $\\cos(30^\\circ)$)',
        isCorrect: false,
        explanationLatex: 'Invierte las componentes trigonométricas.'
      },
      {
        id: 'opt-chk-fis-d',
        label: 'D',
        textLatex: '$\\mu_k = 2.00$ (dependiente de los 4 kg de masa)',
        isCorrect: false,
        explanationLatex: 'El coeficiente de rozamiento es adimensional e independiente de la masa del bloque.'
      }
    ]
  },
  {
    id: 'check-mat-001',
    institutionId: 'uto-oruro',
    careerId: 'uto-sistemas',
    subjectCode: 'mat',
    subjectName: 'Matemáticas y Álgebra',
    topic: 'Ecuaciones Logarítmicas',
    subtopic: 'Restricción de Dominio Real',
    difficultyLevel: 3,
    estimatedSeconds: 90,
    questionLatex: 'Al resolver la ecuación $\\log_2(x - 1) + \\log_2(x + 2) = 2$, un estudiante obtiene algebraicamente las soluciones candidatas $x_1 = 2$ y $x_2 = -3$. ¿Cuál es el conjunto solución real válido?',
    trapAnalysis: 'La opción C incluye ambas raíces ($x = 2$ y $x = -3$). Sin embargo, para $x = -3$, $\\log_2(-3-1) = \\log_2(-4)$ no está definido en el cuerpo de los números reales.',
    options: [
      {
        id: 'opt-chk-mat-a',
        label: 'A',
        textLatex: '$S = \\{2\\}$ únicamente, porque $x = -3$ anula el dominio real del logaritmo.',
        isCorrect: true,
        explanationLatex: 'El dominio exige $x - 1 > 0 \\implies x > 1$. Como $2 > 1$, es la única solución real válida.'
      },
      {
        id: 'opt-chk-mat-b',
        label: 'B',
        textLatex: '$S = \\{-3, 2\\}$ porque ambas satisfacen la ecuación cuadrática equivalente.',
        isCorrect: false,
        explanationLatex: 'Olvida verificar la restricción de existencia del argumento logarítmico.'
      },
      {
        id: 'opt-chk-mat-c',
        label: 'C',
        textLatex: '$S = \\{-3\\}$ únicamente.',
        isCorrect: false,
        explanationLatex: 'Incorrecto, produce un logaritmo de número negativo.'
      },
      {
        id: 'opt-chk-mat-d',
        label: 'D',
        textLatex: '$S = \\emptyset$ (no tiene solución en reales).',
        isCorrect: false,
        explanationLatex: 'Sí existe solución real y es $x = 2$.'
      }
    ]
  },
  {
    id: 'check-coy-001',
    institutionId: 'esfm-normales-bolivia',
    careerId: 'esfm-primaria-secundaria',
    subjectCode: 'coyuntura',
    subjectName: 'Normativa Pedagógica Ley 070',
    topic: 'Evaluación Comunitaria y Productiva',
    subtopic: 'Dimensiones Ser, Saber, Hacer, Decidir',
    difficultyLevel: 2,
    estimatedSeconds: 75,
    questionLatex: 'En el Modelo Educativo Sociocomunitario Productivo (Ley 070), ¿a qué dimensión corresponde la capacidad de impacto político, liderazgo y transformación de la realidad comunitaria del estudiante?',
    trapAnalysis: 'Muchos confunden "Hacer" (habilidades prácticas y destrezas) con "Decidir" (impacto político, social y toma de decisiones comunitarias).',
    options: [
      {
        id: 'opt-chk-coy-a',
        label: 'A',
        textLatex: 'Dimensión del Decidir',
        isCorrect: true,
        explanationLatex: 'El Decidir evalúa la capacidad de organización, liderazgo y compromiso de transformación sociocomunitaria.'
      },
      {
        id: 'opt-chk-coy-b',
        label: 'B',
        textLatex: 'Dimensión del Hacer',
        isCorrect: false,
        explanationLatex: 'El Hacer evalúa procedimientos, técnicas y producción tangible, no el impacto político transformador.'
      },
      {
        id: 'opt-chk-coy-c',
        label: 'C',
        textLatex: 'Dimensión del Saber',
        isCorrect: false,
        explanationLatex: 'El Saber evalúa conocimientos conceptuales y teorías.'
      },
      {
        id: 'opt-chk-coy-d',
        label: 'D',
        textLatex: 'Dimensión del Ser',
        isCorrect: false,
        explanationLatex: 'El Ser evalúa valores, principios éticos e identidad cultural.'
      }
    ]
  }
];

export const GOLDEN_SEED_QUESTIONS: ReadonlyArray<QuestionCanonical> = CORE_GOLDEN_QUESTIONS;

/**
 * Carga diferida (Code Splitting) del banco completo de 1,318+ preguntas
 * para mantener el arranque inicial ultra ligero en dispositivos móviles.
 */
export async function loadFullQuestionBank(): Promise<ReadonlyArray<QuestionCanonical>> {
  const mod = await import('./bancoPreguntasMaterias');
  return [...CORE_GOLDEN_QUESTIONS, ...mod.CANONICAL_QUESTIONS_BANK];
}
