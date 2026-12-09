import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { DeepSeekIngestionService } from './deepseekIngestionService';
import {
  buildCartesianParabolaRecipe,
  buildPythagorasRecipe,
  buildTriangleAreaRecipe,
  buildTrigUnitCircleRecipe
} from './svgDiagramResolver';

export type MathLevelingTemplateId =
  | 'ALGEBRA_ECUACIONES_LINEALES'
  | 'ALGEBRA_FACTORIZACION_CUADRATICA'
  | 'ALGEBRA_SISTEMAS_2X2'
  | 'ALGEBRA_POTENCIAS_EXPONENTES'
  | 'ALGEBRA_LOGARITMOS_BASICOS'
  | 'ALGEBRA_INECUACIONES_LINEALES'
  | 'ALGEBRA_PROGRESIONES_ARITMETICAS'
  | 'FUNCIONES_PARABOLA_VERTICE'
  | 'RAZONAMIENTO_PORCENTAJES_PROPORCIONES'
  | 'TRIGONOMETRIA_ANGULOS_NOTABLES'
  | 'GEOMETRIA_PITAGORAS'
  | 'GEOMETRIA_AREAS_ANGULOS';

export type MathLevelingArea =
  | 'ÁLGEBRA'
  | 'TRIGONOMETRÍA'
  | 'GEOMETRÍA'
  | 'FUNCIONES'
  | 'RAZONAMIENTO LÓGICO';

export interface MathTemplateDefinition {
  readonly id: MathLevelingTemplateId;
  readonly area: MathLevelingArea;
  readonly topicId: string;
  readonly topicName: string;
  readonly subtopicId: string;
  readonly subtopicName: string;
  readonly conceptFamilyId: string;
  readonly label: string;
}

export interface GeneratedMathOption {
  readonly id: string;
  readonly label: 'A' | 'B' | 'C' | 'D';
  readonly textLatex: string;
  readonly isCorrect: boolean;
  readonly cognitiveTrapType: string;
  readonly explanationLatex: string;
}

export interface GeneratedMathLevelingQuestion {
  readonly id: string;
  readonly templateId: MathLevelingTemplateId;
  readonly area: MathLevelingArea;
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
  readonly options: ReadonlyArray<GeneratedMathOption>;
  // 6 Campos completos del Método Mashal
  readonly trapAnalysis: string;
  readonly stepByStepSolution: string;
  readonly examTip: string;
  readonly mashalAnalogy: string;
  readonly goldenRule: string;
  readonly lifelineHint: string;
  readonly bibliographicSource: string;
}

export const MATH_LEVELING_TEMPLATES: ReadonlyArray<MathTemplateDefinition> = [
  {
    id: 'ALGEBRA_ECUACIONES_LINEALES',
    area: 'ÁLGEBRA',
    topicId: 'tema-mat-ecuaciones-lineales',
    topicName: 'Ecuaciones e Inecuaciones',
    subtopicId: 'sub-mat-ec-lineales-1',
    subtopicName: 'Despeje de Ecuaciones Lineales de Primer Grado',
    conceptFamilyId: 'fam-mat-ecuacion-lineal',
    label: 'Álgebra · Ecuaciones Lineales'
  },
  {
    id: 'ALGEBRA_FACTORIZACION_CUADRATICA',
    area: 'ÁLGEBRA',
    topicId: 'tema-mat-factorizacion',
    topicName: 'Factorización y Ecuaciones Cuadráticas',
    subtopicId: 'sub-mat-trinomio-x2',
    subtopicName: 'Trinomio x² + bx + c y Suma/Producto de Raíces',
    conceptFamilyId: 'fam-mat-trinomio-cuadratico',
    label: 'Álgebra · Factorización y Cuadráticas'
  },
  {
    id: 'ALGEBRA_SISTEMAS_2X2',
    area: 'ÁLGEBRA',
    topicId: 'tema-mat-sistemas',
    topicName: 'Sistemas de Ecuaciones Lineales',
    subtopicId: 'sub-mat-sistemas-2x2',
    subtopicName: 'Método de Reducción (2×2)',
    conceptFamilyId: 'fam-mat-sistema-2x2',
    label: 'Álgebra · Sistemas 2×2'
  },
  {
    id: 'ALGEBRA_POTENCIAS_EXPONENTES',
    area: 'ÁLGEBRA',
    topicId: 'tema-mat-exponentes',
    topicName: 'Potenciación y Radicación',
    subtopicId: 'sub-mat-leyes-exponentes',
    subtopicName: 'Leyes de Exponentes con Igual Base',
    conceptFamilyId: 'fam-mat-leyes-exponentes',
    label: 'Álgebra · Leyes de Exponentes'
  },
  {
    id: 'ALGEBRA_LOGARITMOS_BASICOS',
    area: 'ÁLGEBRA',
    topicId: 'tema-mat-logaritmos',
    topicName: 'Exponenciales y Logaritmos',
    subtopicId: 'sub-mat-def-logaritmo',
    subtopicName: 'Definición Fundamental de Logaritmo',
    conceptFamilyId: 'fam-mat-logaritmo-basico',
    label: 'Álgebra · Logaritmos Básicos'
  },
  {
    id: 'TRIGONOMETRIA_ANGULOS_NOTABLES',
    area: 'TRIGONOMETRÍA',
    topicId: 'tema-mat-trigonometria',
    topicName: 'Trigonometría Fundamental',
    subtopicId: 'sub-mat-angulos-notables',
    subtopicName: 'Razones Trigonométricas de Ángulos Notables (30°, 45°, 60°)',
    conceptFamilyId: 'fam-mat-trig-notables',
    label: 'Trigonometría · Ángulos Notables'
  },
  {
    id: 'GEOMETRIA_PITAGORAS',
    area: 'GEOMETRÍA',
    topicId: 'tema-mat-geometria-plana',
    topicName: 'Geometría Plana',
    subtopicId: 'sub-mat-pitagoras',
    subtopicName: 'Teorema de Pitágoras y Triángulos Rectángulos',
    conceptFamilyId: 'fam-mat-pitagoras',
    label: 'Geometría · Teorema de Pitágoras'
  },
  {
    id: 'GEOMETRIA_AREAS_ANGULOS',
    area: 'GEOMETRÍA',
    topicId: 'tema-mat-geometria-plana',
    topicName: 'Geometría Plana',
    subtopicId: 'sub-mat-areas-triangulos',
    subtopicName: 'Áreas, Perímetros y Suma de Ángulos Internos',
    conceptFamilyId: 'fam-mat-areas-angulos',
    label: 'Geometría · Áreas y Ángulos'
  },
  {
    id: 'ALGEBRA_INECUACIONES_LINEALES',
    area: 'ÁLGEBRA',
    topicId: 'tema-mat-ecuaciones-lineales',
    topicName: 'Ecuaciones e Inecuaciones',
    subtopicId: 'sub-mat-inecuaciones-lineales',
    subtopicName: 'Inecuaciones Lineales y Cambio de Sentido',
    conceptFamilyId: 'fam-mat-inecuacion-lineal',
    label: 'Álgebra · Inecuaciones Lineales'
  },
  {
    id: 'ALGEBRA_PROGRESIONES_ARITMETICAS',
    area: 'ÁLGEBRA',
    topicId: 'tema-mat-progresiones',
    topicName: 'Progresiones y Sucesiones',
    subtopicId: 'sub-mat-progresion-aritmetica',
    subtopicName: 'Término n-ésimo de una Progresión Aritmética',
    conceptFamilyId: 'fam-mat-progresion-aritmetica',
    label: 'Álgebra · Progresiones Aritméticas'
  },
  {
    id: 'FUNCIONES_PARABOLA_VERTICE',
    area: 'FUNCIONES',
    topicId: 'tema-mat-funciones',
    topicName: 'Funciones y Gráficas',
    subtopicId: 'sub-mat-vertice-parabola',
    subtopicName: 'Vértice de la Función Cuadrática (SVG)',
    conceptFamilyId: 'fam-mat-parabola-vertice',
    label: 'Funciones · Vértice de Parábola (SVG)'
  },
  {
    id: 'RAZONAMIENTO_PORCENTAJES_PROPORCIONES',
    area: 'RAZONAMIENTO LÓGICO',
    topicId: 'tema-mat-razonamiento',
    topicName: 'Razonamiento Lógico y Porcentajes',
    subtopicId: 'sub-mat-porcentajes-descuentos',
    subtopicName: 'Porcentajes, Descuentos y Regla de Tres (ESFM/ANAPOL)',
    conceptFamilyId: 'fam-mat-porcentajes',
    label: 'Razonamiento · Porcentajes (ESFM/ANAPOL)'
  }
];

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom<T>(arr: ReadonlyArray<T>): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function createId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now().toString(36)}-${rand}`;
}

function buildShuffledOptions(
  questionId: string,
  correct: { readonly textLatex: string; readonly explanationLatex: string },
  distractors: ReadonlyArray<{
    readonly textLatex: string;
    readonly trapType: string;
    readonly explanationLatex: string;
  }>
): ReadonlyArray<GeneratedMathOption> {
  // Garantizar 4 textos únicos
  const seen = new Set<string>([correct.textLatex.trim()]);
  const uniqueDistractors = distractors.filter(d => {
    const clean = d.textLatex.trim();
    if (seen.has(clean)) return false;
    seen.add(clean);
    return true;
  });

  let fallbackCounter = 1;
  while (uniqueDistractors.length < 3) {
    const candidate = `$${fallbackCounter * 7 + 3}$`;
    if (!seen.has(candidate)) {
      seen.add(candidate);
      uniqueDistractors.push({
        textLatex: candidate,
        trapType: 'ERROR_CALCULO',
        explanationLatex: 'Resultado incorrecto por error aritmético al simplificar.'
      });
    }
    fallbackCounter += 1;
  }

  const rawPool = [
    {
      textLatex: correct.textLatex,
      isCorrect: true,
      cognitiveTrapType: 'RESPUESTA_CORRECTA',
      explanationLatex: correct.explanationLatex
    },
    ...uniqueDistractors.slice(0, 3).map(d => ({
      textLatex: d.textLatex,
      isCorrect: false,
      cognitiveTrapType: d.trapType,
      explanationLatex: d.explanationLatex
    }))
  ];

  // Mezclar (Fisher-Yates)
  for (let i = rawPool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [rawPool[i], rawPool[j]] = [rawPool[j], rawPool[i]];
  }

  const letters: ReadonlyArray<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
  return rawPool.map((opt, idx) => ({
    id: `${questionId}-opt-${letters[idx]}`,
    label: letters[idx],
    textLatex: opt.textLatex,
    isCorrect: opt.isCorrect,
    cognitiveTrapType: opt.cognitiveTrapType,
    explanationLatex: opt.explanationLatex
  }));
}

function generateQuestionForTemplate(
  tpl: MathTemplateDefinition,
  subjectId: string,
  difficulty: 1 | 2
): GeneratedMathLevelingQuestion {
  const qId = createId(`niv-${tpl.area.slice(0, 3).toLowerCase()}`);
  const source = 'Generador Determinístico proyectoedu.cloud (Nivelación Mashal)';

  switch (tpl.id) {
    case 'ALGEBRA_ECUACIONES_LINEALES': {
      if (difficulty === 1) {
        const a = randInt(2, 9);
        const x = randInt(2, 12);
        const b = randInt(3, 18);
        const c = a * x + b;
        return {
          id: qId,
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
          questionLatex: `Resuelve la siguiente ecuación de primer grado y halla el valor de $x$:\n\n$$${a}x + ${b} = ${c}$$`,
          options: buildShuffledOptions(
            qId,
            {
              textLatex: `$x = ${x}$`,
              explanationLatex: `Correcto: restamos $${b}$ a ambos lados ($${a}x = ${c - b}$) y dividimos entre $${a}$ para obtener $x = ${x}$.`
            },
            [
              {
                textLatex: `$x = ${Math.round((c + b) / a)}$`,
                trapType: 'ERROR_SIGNO',
                explanationLatex: `Trampa de signo: sumaste $${b}$ al lado derecho en lugar de restarlo.`
              },
              {
                textLatex: `$x = ${c - b}$`,
                trapType: 'FORMULA_INVERTIDA',
                explanationLatex: `Olvidaste dividir el resultado $${c - b}$ entre el coeficiente $${a}$.`
              },
              {
                textLatex: `$x = ${x + 2}$`,
                trapType: 'ERROR_CALCULO',
                explanationLatex: `Error aritmético en la división final ($${c - b} \\div ${a} = ${x}$).`
              }
            ]
          ),
          trapAnalysis:
            'El error más frecuente en el examen es pasar el término independiente sumando en vez de restando, o despejar sin dividir entre el coeficiente de x.',
          stepByStepSolution: `1. Partimos de $${a}x + ${b} = ${c}$.\n2. Restamos $${b}$ en ambos miembros: $${a}x = ${c} - ${b} = ${c - b}$.\n3. Dividimos ambos miembros entre $${a}$: $x = \\frac{${c - b}}{${a}} = ${x}$.\n4. Verificación rápida: $${a}(${x}) + ${b} = ${a * x} + ${b} = ${c}$ ✓.`,
          examTip:
            'Siempre reemplaza tu respuesta mentalmente en la ecuación original: te toma 3 segundos y garantiza 100% de certeza.',
          mashalAnalogy:
            'Una ecuación es como una balanza de mercado en equilibrio: si sacas un peso de un platillo, debes sacar exactamente el mismo peso del otro platillo para que no se incline.',
          goldenRule:
            'Todo término que suma pasa restando; todo factor que multiplica a la incógnita pasa dividiendo al resultado completo.',
          lifelineHint: `Primero aísla el término $${a}x$ restando $${b}$ a $${c}$. ¿Cuánto queda antes de dividir entre $${a}$?`,
          bibliographicSource: source
        };
      } else {
        const d = randInt(2, 5);
        const diff = randInt(2, 5);
        const a = d + diff;
        const x = randInt(2, 10);
        const b = randInt(2, 12);
        const e = diff * x + b;
        return {
          id: qId,
          templateId: tpl.id,
          area: tpl.area,
          subjectId,
          topicId: tpl.topicId,
          topicName: tpl.topicName,
          subtopicId: tpl.subtopicId,
          subtopicName: tpl.subtopicName,
          conceptFamilyId: tpl.conceptFamilyId,
          difficultyLevel: 2,
          estimatedSeconds: 70,
          questionLatex: `Determina el valor de $x$ que satisface la ecuación:\n\n$$${a}x - ${b} = ${d}x + ${e - b}$$`,
          options: buildShuffledOptions(
            qId,
            {
              textLatex: `$x = ${x}$`,
              explanationLatex: `Correcto: agrupando las $x$ a la izquierda queda $${diff}x = ${e}$, luego $x = ${x}$.`
            },
            [
              {
                textLatex: `$x = ${Math.max(1, Math.round(e / (a + d)))}$`,
                trapType: 'ERROR_SIGNO',
                explanationLatex: `Sumaste $${a}x + ${d}x$ en vez de restar $${a}x - ${d}x$.`
              },
              {
                textLatex: `$x = ${Math.max(1, x - 2)}$`,
                trapType: 'ERROR_SIGNO',
                explanationLatex: `No cambiaste el signo de $-${b}$ al pasarlo al segundo miembro.`
              },
              {
                textLatex: `$x = ${e}$`,
                trapType: 'ERROR_CALCULO',
                explanationLatex: `Faltó dividir $${e}$ entre $${diff}$.`
              }
            ]
          ),
          trapAnalysis:
            'Cuando la incógnita aparece en ambos lados, muchos estudiantes suman los coeficientes en lugar de restarlos al transponer.',
          stepByStepSolution: `1. Agrupamos los términos con $x$ a la izquierda: $${a}x - ${d}x = ${e - b} + ${b}$.\n2. Reducimos términos semejantes: $${diff}x = ${e}$.\n3. Dividimos entre $${diff}$: $x = \\frac{${e}}{${diff}} = ${x}$.`,
          examTip:
            'Mueve siempre las $x$ hacia el lado donde quede el coeficiente positivo para evitar signos negativos innecesarios.',
          mashalAnalogy:
            'Ordenar una ecuación con incógnitas en ambos lados es como separar manzanas y monedas en dos canastas distintas antes de contar cuántas monedas vale cada manzana.',
          goldenRule:
            'Términos con incógnita a un lado, constantes al otro, cambiando el signo cada vez que cruzan el signo igual (=).',
          lifelineHint: `Resta $${d}x$ de $${a}x$ en la izquierda y suma $${b}$ con $${e - b}$ en la derecha.`,
          bibliographicSource: source
        };
      }
    }

    case 'ALGEBRA_FACTORIZACION_CUADRATICA': {
      const r1 = randInt(2, 7);
      const r2 = randInt(1, 6);
      const b = r1 + r2;
      const c = r1 * r2;
      if (difficulty === 1) {
        return {
          id: qId,
          templateId: tpl.id,
          area: tpl.area,
          subjectId,
          topicId: tpl.topicId,
          topicName: tpl.topicName,
          subtopicId: tpl.subtopicId,
          subtopicName: tpl.subtopicName,
          conceptFamilyId: tpl.conceptFamilyId,
          difficultyLevel: 1,
          estimatedSeconds: 60,
          questionLatex: `Factoriza el siguiente trinomio cuadrático:\n\n$$x^2 + ${b}x + ${c}$$`,
          options: buildShuffledOptions(
            qId,
            {
              textLatex: `$(x + ${r1})(x + ${r2})$`,
              explanationLatex: `Correcto: $${r1} + ${r2} = ${b}$ y $${r1} \\cdot ${r2} = ${c}$.`
            },
            [
              {
                textLatex: `$(x - ${r1})(x - ${r2})$`,
                trapType: 'ERROR_SIGNO',
                explanationLatex: `Ese producto daría $x^2 - ${b}x + ${c}$ (signo central negativo).`
              },
              {
                textLatex: `$(x + ${b})(x + ${c})$`,
                trapType: 'DEFINICION_INCOMPLETA',
                explanationLatex: `Confundiste los coeficientes $b$ y $c$ con los factores buscados.`
              },
              {
                textLatex: `$(x + ${r1 + 1})(x + ${Math.max(1, r2 - 1)})$`,
                trapType: 'ERROR_CALCULO',
                explanationLatex: `Suman $${b}$, pero su producto no es $${c}$.`
              }
            ]
          ),
          trapAnalysis:
            'Los postulantes suelen elegir dos números que suman b pero olvidan comprobar que también multipliquen exactamente c, o invierten los signos.',
          stepByStepSolution: `1. Buscamos dos números $p$ y $q$ tales que $p + q = ${b}$ y $p \\cdot q = ${c}$.\n2. Probamos pares divisores de $${c}$: $${r1}$ y $${r2}$ cumplen $${r1} + ${r2} = ${b}$ y $${r1} \\cdot ${r2} = ${c}$.\n3. Por lo tanto: $x^2 + ${b}x + ${c} = (x + ${r1})(x + ${r2})$.`,
          examTip:
            'Comienza siempre descomponiendo el término independiente (producto c): hay muy pocos pares posibles y encontrarás la respuesta en segundos.',
          mashalAnalogy:
            'Factorizar un trinomio es como descubrir las dimensiones (largo y ancho) de un terreno rectangular conociendo únicamente su área total y su semiperímetro.',
          goldenRule:
            'En $x^2 + bx + c = (x + p)(x + q)$, siempre se cumple que $p + q = b$ y $p \\cdot q = c$.',
          lifelineHint: `Busca dos números positivos que multiplicados den $${c}$ y sumados den $${b}$.`,
          bibliographicSource: source
        };
      } else {
        const sumRoots = r1 + r2;
        return {
          id: qId,
          templateId: tpl.id,
          area: tpl.area,
          subjectId,
          topicId: tpl.topicId,
          topicName: tpl.topicName,
          subtopicId: tpl.subtopicId,
          subtopicName: tpl.subtopicName,
          conceptFamilyId: tpl.conceptFamilyId,
          difficultyLevel: 2,
          estimatedSeconds: 75,
          questionLatex: `Halla las raíces (soluciones) de la ecuación cuadrática:\n\n$$x^2 - ${b}x + ${c} = 0$$`,
          options: buildShuffledOptions(
            qId,
            {
              textLatex: `$x_1 = ${r1},\\; x_2 = ${r2}$`,
              explanationLatex: `Correcto: factorizando $(x - ${r1})(x - ${r2}) = 0$, despejamos $x_1 = ${r1}$ y $x_2 = ${r2}$.`
            },
            [
              {
                textLatex: `$x_1 = -${r1},\\; x_2 = -${r2}$`,
                trapType: 'ERROR_SIGNO',
                explanationLatex: `Olvidaste invertir el signo al igualar cada factor a cero: $x - ${r1} = 0 \\Rightarrow x = +${r1}$.`
              },
              {
                textLatex: `$x_1 = ${sumRoots},\\; x_2 = ${c}$`,
                trapType: 'CONCEPTO_CRUZADO',
                explanationLatex: `Tomaste los coeficientes directamente en lugar de resolver los factores.`
              },
              {
                textLatex: `$x_1 = ${r1},\\; x_2 = -${r2}$`,
                trapType: 'ERROR_SIGNO',
                explanationLatex: `Si el producto $c = +${c}$ es positivo, ambas raíces deben tener el mismo signo.`
              }
            ]
          ),
          trapAnalysis:
            'Trampa clásica: confundir los números dentro del paréntesis $(x - r)$ con las raíces finales sin cambiar el signo al despejar.',
          stepByStepSolution: `1. Factorizamos: $x^2 - ${b}x + ${c} = (x - ${r1})(x - ${r2}) = 0$.\n2. Igualamos cada factor a cero:\n   - $x - ${r1} = 0 \\Rightarrow x_1 = ${r1}$\n   - $x - ${r2} = 0 \\Rightarrow x_2 = ${r2}$.`,
          examTip:
            'Usa Vieta para comprobar al instante: la suma de raíces es $-b/a = +${b}$ y el producto es $c/a = +${c}$.',
          mashalAnalogy:
            'Para que el producto de dos candados sea cero, basta con que cualquiera de los dos se abra (sea igual a cero).',
          goldenRule:
            'Si $(x - r_1)(x - r_2) = 0$, entonces las raíces son $x = r_1$ y $x = r_2$ (signo opuesto al paréntesis).',
          lifelineHint: `Factoriza como $(x - p)(x - q) = 0$ donde $p + q = ${b}$ y $p \\cdot q = ${c}$.`,
          bibliographicSource: source
        };
      }
    }

    case 'ALGEBRA_SISTEMAS_2X2': {
      const x = randInt(2, 8);
      const y = randInt(1, 7);
      const sum = x + y;
      const diff = x - y;
      const askSumOrX = difficulty === 1 ? 'x' : 'y';
      const targetVal = askSumOrX === 'x' ? x : y;
      return {
        id: qId,
        templateId: tpl.id,
        area: tpl.area,
        subjectId,
        topicId: tpl.topicId,
        topicName: tpl.topicName,
        subtopicId: tpl.subtopicId,
        subtopicName: tpl.subtopicName,
        conceptFamilyId: tpl.conceptFamilyId,
        difficultyLevel: difficulty,
        estimatedSeconds: difficulty === 1 ? 65 : 80,
        questionLatex: `Resuelve el siguiente sistema de ecuaciones lineales y determina el valor de $${askSumOrX}$:\n\n$$\\begin{cases} x + y = ${sum} \\\\ x - y = ${diff} \\end{cases}$$`,
        options: buildShuffledOptions(
          qId,
          {
            textLatex: `$${askSumOrX} = ${targetVal}$`,
            explanationLatex: `Correcto: sumando ambas ecuaciones $2x = ${sum + diff} \\Rightarrow x = ${x}$, y luego $y = ${sum} - ${x} = ${y}$.`
          },
          [
            {
              textLatex: `$${askSumOrX} = ${askSumOrX === 'x' ? y : x}$`,
              trapType: 'LECTURA_APRESURADA',
              explanationLatex: `Encontraste el valor de la otra incógnita ($${askSumOrX === 'x' ? 'y' : 'x'}$), pero el enunciado pedía $${askSumOrX}$.`
            },
            {
              textLatex: `$${askSumOrX} = ${sum + diff}$`,
              trapType: 'ERROR_CALCULO',
              explanationLatex: `Sumaste los lados derechos ($2x = ${sum + diff}$), pero olvidaste dividir entre 2.`
            },
            {
              textLatex: `$${askSumOrX} = ${targetVal + 2}$`,
              trapType: 'ERROR_SIGNO',
              explanationLatex: `Error de signo al despejar la segunda ecuación.`
            }
          ]
        ),
        trapAnalysis:
          'Muy común en admisión: calcular bien x pero marcar x cuando la pregunta pedía y, u olvidar dividir entre 2 al reducir.',
        stepByStepSolution: `1. Sumamos ambas ecuaciones verticalmente para eliminar $y$: $(x + y) + (x - y) = ${sum} + (${diff}) \\Rightarrow 2x = ${sum + diff}$.\n2. Despejamos $x = \\frac{${sum + diff}}{2} = ${x}$.\n3. Reemplazamos en la primera ecuación: $${x} + y = ${sum} \\Rightarrow y = ${y}$.\n4. Respuesta pedida: $${askSumOrX} = ${targetVal}$.`,
        examTip:
          'Subraya siempre qué incógnita te pide el problema ($x$, $y$, o $x+y$) antes de marcar tu respuesta.',
        mashalAnalogy:
          'Sumar dos ecuaciones con $+y$ y $-y$ es como juntar una deuda y un pago del mismo monto: se cancelan al instante y te dejan ver solo lo que queda.',
        goldenRule:
          'En un sistema con $+y$ y $-y$, el método de reducción (sumar verticalmente) elimina una incógnita en un solo paso.',
        lifelineHint: `Suma las dos ecuaciones verticalmente: $+y$ y $-y$ se anulan y te queda $2x = ${sum + diff}$.`,
        bibliographicSource: source
      };
    }

    case 'ALGEBRA_POTENCIAS_EXPONENTES': {
      const base = pickRandom([2, 3, 5]);
      const m = randInt(2, 5);
      const n = randInt(2, 4);
      const k = randInt(1, m + n - 1);
      const finalExp = m + n - k;
      return {
        id: qId,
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
        questionLatex: `Simplifica la siguiente expresión usando leyes de exponentes:\n\n$$E = \\frac{${base}^{${m}} \\cdot ${base}^{${n}}}{${base}^{${k}}}$$`,
        options: buildShuffledOptions(
          qId,
          {
            textLatex: `$${base}^{${finalExp}}$`,
            explanationLatex: `Correcto: mantenemos la base $${base}$ y operamos los exponentes: $${m} + ${n} - ${k} = ${finalExp}$.`
          },
          [
            {
              textLatex: `$${base}^{${m * n - k}}$`,
              trapType: 'FORMULA_INVERTIDA',
              explanationLatex: `Multiplicaste los exponentes ($${m} \\cdot ${n}$) en vez de sumarlos al multiplicar potencias de igual base.`
            },
            {
              textLatex: `$${base}^{${m + n + k}}$`,
              trapType: 'ERROR_SIGNO',
              explanationLatex: `Sumaste el exponente del denominador en lugar de restarlo.`
            },
            {
              textLatex: `$${base * 2}^{${finalExp}}$`,
              trapType: 'CONCEPTO_CRUZADO',
              explanationLatex: `Al multiplicar potencias de igual base, la base NO se multiplica, se conserva.`
            }
          ]
        ),
        trapAnalysis:
          'Confundir "producto de igual base" (se suman exponentes) con "potencia de potencia" (se multiplican exponentes) es la trampa #1 en Álgebra.',
        stepByStepSolution: `1. En el numerador aplicamos $a^m \\cdot a^n = a^{m+n}$: $${base}^{${m}} \\cdot ${base}^{${n}} = ${base}^{${m + n}}$.\n2. Dividimos aplicando $\\frac{a^p}{a^k} = a^{p-k}$: $\\frac{${base}^{${m + n}}}{${base}^{${k}}} = ${base}^{${m + n} - ${k}} = ${base}^{${finalExp}}$.`,
        examTip:
          'Nunca calcules números gigantes como $3^7$: opera únicamente con los exponentes manteniendo la base intacta.',
        mashalAnalogy:
          'Los exponentes son como pisos en un edificio de la misma torre: multiplicar te hace subir pisos (sumar) y dividir te hace bajar pisos (restar), pero siempre sigues en la misma torre (base).',
        goldenRule:
          '$a^m \\cdot a^n = a^{m+n}$ y $\\frac{a^m}{a^n} = a^{m-n}$ (misma base, se operan solo los exponentes).',
        lifelineHint: `Conserva la base $${base}$, suma $${m} + ${n}$ arriba y luego réstale $${k}$ del denominador.`,
        bibliographicSource: source
      };
    }

    case 'ALGEBRA_LOGARITMOS_BASICOS': {
      const base = pickRandom([2, 3, 4, 5, 10]);
      const exp = base === 10 ? randInt(2, 4) : randInt(2, 4);
      const arg = Math.pow(base, exp);
      return {
        id: qId,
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
        questionLatex: `Calcula el valor exacto del siguiente logaritmo:\n\n$$\\log_{${base}}(${arg})$$`,
        options: buildShuffledOptions(
          qId,
          {
            textLatex: `$${exp}$`,
            explanationLatex: `Correcto: porque $${base}^{${exp}} = ${arg}$.`
          },
          [
            {
              textLatex: `$${Math.round(arg / base)}$`,
              trapType: 'CONCEPTO_CRUZADO',
              explanationLatex: `Dividiste $${arg} \\div ${base}$, pero el logaritmo busca el exponente, no una división.`
            },
            {
              textLatex: `$${exp + 1}$`,
              trapType: 'ERROR_CALCULO',
              explanationLatex: `$${base}^{${exp + 1}} = ${Math.pow(base, exp + 1)} \\neq ${arg}$.`
            },
            {
              textLatex: `$${base}$`,
              trapType: 'LECTURA_APRESURADA',
              explanationLatex: `Confundiste la base del logaritmo con el resultado.`
            }
          ]
        ),
        trapAnalysis:
          'Muchos estudiantes dividen el argumento entre la base en vez de preguntarse a qué potencia elevar la base.',
        stepByStepSolution: `1. Aplicamos la definición: $\\log_{${base}}(${arg}) = x \\iff ${base}^x = ${arg}$.\n2. Expresamos $${arg}$ como potencia de $${base}$: $${arg} = ${base}^{${exp}}$.\n3. Por lo tanto, $x = ${exp}$.`,
        examTip:
          'Traduce mentalmente todo logaritmo a la pregunta: "¿A qué exponente debo elevar la base chiquita para obtener el número grande?"',
        mashalAnalogy:
          'Un logaritmo es simplemente el "detector de exponentes": te dice cuántas veces debes multiplicar la base por sí misma para llegar al número meta.',
        goldenRule:
          '$\\log_b(N) = x \\iff b^x = N$ (con $b > 0, b \\neq 1, N > 0$).',
        lifelineHint: `Pregúntate: ¿cuántas veces multiplicas $${base}$ por sí mismo para obtener $${arg}$?`,
        bibliographicSource: source
      };
    }

    case 'TRIGONOMETRIA_ANGULOS_NOTABLES': {
      const bank: ReadonlyArray<{
        expr: string;
        angle: 30 | 45 | 60;
        correct: string;
        steps: string;
        d1: string;
        d2: string;
        d3: string;
      }> = [
        {
          expr: '\\sin(30^\\circ) + \\cos(60^\\circ)',
          angle: 30,
          correct: '$1$',
          steps: '$\\sin(30^\\circ) = \\frac{1}{2}$ y $\\cos(60^\\circ) = \\frac{1}{2}$, entonces $\\frac{1}{2} + \\frac{1}{2} = 1$.',
          d1: '$\\frac{1}{2}$',
          d2: '$\\sqrt{3}$',
          d3: '$2$'
        },
        {
          expr: '2\\sin(30^\\circ) + \\tan(45^\\circ)',
          angle: 30,
          correct: '$2$',
          steps: '$2\\left(\\frac{1}{2}\\right) + 1 = 1 + 1 = 2$.',
          d1: '$1$',
          d2: '$3$',
          d3: '$\\frac{3}{2}$'
        },
        {
          expr: '\\cos^2(45^\\circ) + \\sin^2(45^\\circ)',
          angle: 45,
          correct: '$1$',
          steps: 'Por la identidad pitagórica fundamental, $\\sin^2(\\theta) + \\cos^2(\\theta) = 1$ para cualquier ángulo.',
          d1: '$\\frac{1}{2}$',
          d2: '$\\sqrt{2}$',
          d3: '$2$'
        },
        {
          expr: '4\\cos(60^\\circ) - \\tan(45^\\circ)',
          angle: 60,
          correct: '$1$',
          steps: '$4\\left(\\frac{1}{2}\\right) - 1 = 2 - 1 = 1$.',
          d1: '$2$',
          d2: '$3$',
          d3: '$0$'
        },
        {
          expr: '\\tan^2(45^\\circ) + 2\\cos(60^\\circ)',
          angle: 60,
          correct: '$2$',
          steps: '$1^2 + 2\\left(\\frac{1}{2}\\right) = 1 + 1 = 2$.',
          d1: '$1$',
          d2: '$3$',
          d3: '$\\frac{1}{2}$'
        }
      ];
      const item = pickRandom(bank);
      return {
        id: qId,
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
        questionLatex: `Evalúa el valor numérico exacto de la expresión trigonométrica:\n\n$$M = ${item.expr}$$`,
        diagramImageUrl: buildTrigUnitCircleRecipe(item.angle),
        options: buildShuffledOptions(
          qId,
          { textLatex: item.correct, explanationLatex: `Correcto: ${item.steps}` },
          [
            { textLatex: item.d1, trapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Confundiste los valores de seno y coseno de 30° y 60°.' },
            { textLatex: item.d2, trapType: 'ERROR_CALCULO', explanationLatex: 'Error al simplificar las fracciones notables.' },
            { textLatex: item.d3, trapType: 'FORMULA_INVERTIDA', explanationLatex: 'Revisar el valor exacto de los ángulos notables.' }
          ]
        ),
        trapAnalysis:
          'Muchos confunden $\\sin(30^\\circ) = 1/2$ con $\\sqrt{3}/2$, o no recuerdan que $\\tan(45^\\circ) = 1$.',
        stepByStepSolution: `1. Recordamos los valores notables: $\\sin(30^\\circ) = \\cos(60^\\circ) = \\frac{1}{2}$ y $\\tan(45^\\circ) = 1$.\n2. Sustituimos y operamos: ${item.steps}`,
        examTip:
          'Recuerda la simetría complementaria: el seno de 30° siempre es igual al coseno de 60° (ambos valen 1/2).',
        mashalAnalogy:
          'Los ángulos notables (30°, 45°, 60°) son como las tablas de multiplicar de la trigonometría: si los memorizas bien, resuelves en 10 segundos sin calculadora.',
        goldenRule:
          '$\\sin(30^\\circ) = \\cos(60^\\circ) = \\frac{1}{2}$, $\\tan(45^\\circ) = 1$, y $\\sin^2\\theta + \\cos^2\\theta = 1$.',
        lifelineHint: 'Reemplaza $\\sin(30^\\circ)$ y $\\cos(60^\\circ)$ por $\\frac{1}{2}$, y $\\tan(45^\\circ)$ por $1$.',
        bibliographicSource: source
      };
    }

    case 'GEOMETRIA_PITAGORAS': {
      const triples: ReadonlyArray<readonly [number, number, number]> = [
        [3, 4, 5],
        [6, 8, 10],
        [5, 12, 13],
        [9, 12, 15],
        [8, 15, 17]
      ];
      const [a, b, c] = pickRandom(triples);
      if (difficulty === 1) {
        return {
          id: qId,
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
          questionLatex: `Un triángulo rectángulo tiene catetos de longitud $${a}\\text{ cm}$ y $${b}\\text{ cm}$. ¿Cuál es la longitud de su hipotenusa?`,
          diagramImageUrl: buildPythagorasRecipe(`${a} cm`, `${b} cm`, 'c = ?'),
          options: buildShuffledOptions(
            qId,
            {
              textLatex: `$${c}\\text{ cm}$`,
              explanationLatex: `Correcto: $c = \\sqrt{${a}^2 + ${b}^2} = \\sqrt{${a * a} + ${b * b}} = \\sqrt{${c * c}} = ${c}\\text{ cm}$.`
            },
            [
              { textLatex: `$${a + b}\\text{ cm}$`, trapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Sumaste directamente los catetos sin elevarlos al cuadrado.' },
              { textLatex: `$${c * c}\\text{ cm}$`, trapType: 'DEFINICION_INCOMPLETA', explanationLatex: 'Olvidaste sacar la raíz cuadrada al final ($c^2 = ' + c * c + '$).' },
              { textLatex: `$${Math.abs(b - a)}\\text{ cm}$`, trapType: 'ERROR_SIGNO', explanationLatex: 'Restaste los catetos; la hipotenusa siempre es el lado más largo.' }
            ]
          ),
          trapAnalysis:
            'Errores típicos: sumar $a + b$ directamente u olvidar extraer la raíz cuadrada al obtener $c^2$.',
          stepByStepSolution: `1. Aplicamos el Teorema de Pitágoras: $c^2 = a^2 + b^2$.\n2. Sustituimos: $c^2 = ${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${c * c}$.\n3. Extraemos raíz cuadrada: $c = \\sqrt{${c * c}} = ${c}\\text{ cm}$.`,
          examTip:
            'Memoriza las 3 ternas pitagóricas clásicas de examen: (3,4,5), (5,12,13) y (8,15,17) junto con sus múltiplos.',
          mashalAnalogy:
            'La hipotenusa es el atajo diagonal para cruzar una plaza rectangular en lugar de caminar por sus dos esquinas.',
          goldenRule:
            'En todo triángulo rectángulo: $c^2 = a^2 + b^2$, y la hipotenusa $c$ siempre es mayor que cada cateto.',
          lifelineHint: `Eleva al cuadrado $${a}$ y $${b}$, súmalos y saca la raíz cuadrada del total.`,
          bibliographicSource: source
        };
      } else {
        return {
          id: qId,
          templateId: tpl.id,
          area: tpl.area,
          subjectId,
          topicId: tpl.topicId,
          topicName: tpl.topicName,
          subtopicId: tpl.subtopicId,
          subtopicName: tpl.subtopicName,
          conceptFamilyId: tpl.conceptFamilyId,
          difficultyLevel: 2,
          estimatedSeconds: 70,
          questionLatex: `En un triángulo rectángulo, la hipotenusa mide $${c}\\text{ m}$ y uno de sus catetos mide $${a}\\text{ m}$. ¿Cuánto mide el otro cateto?`,
          diagramImageUrl: buildPythagorasRecipe(`${a} m`, 'b = ?', `c = ${c} m`),
          options: buildShuffledOptions(
            qId,
            {
              textLatex: `$${b}\\text{ m}$`,
              explanationLatex: `Correcto: $b = \\sqrt{${c}^2 - ${a}^2} = \\sqrt{${c * c} - ${a * a}} = \\sqrt{${b * b}} = ${b}\\text{ m}$.`
            },
            [
              { textLatex: `$${c - a}\\text{ m}$`, trapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Restaste directamente $c - a$ sin elevar al cuadrado.' },
              { textLatex: `$${b * b}\\text{ m}$`, trapType: 'DEFINICION_INCOMPLETA', explanationLatex: 'Faltó extraer la raíz cuadrada.' },
              { textLatex: `$${c + a}\\text{ m}$`, trapType: 'ERROR_SIGNO', explanationLatex: 'Un cateto jamás puede ser mayor que la hipotenusa.' }
            ]
          ),
          trapAnalysis:
            'Cuando se busca un cateto (y no la hipotenusa), muchos suman $c^2 + a^2$ por inercia en vez de restar $c^2 - a^2$.',
          stepByStepSolution: `1. Despejamos el cateto de Pitágoras: $b^2 = c^2 - a^2$.\n2. Sustituimos: $b^2 = ${c}^2 - ${a}^2 = ${c * c} - ${a * a} = ${b * b}$.\n3. Raíz cuadrada: $b = \\sqrt{${b * b}} = ${b}\\text{ m}$.`,
          examTip:
            'Si te piden la hipotenusa → SUMAS cuadrados. Si te piden un cateto → RESTAS cuadrados.',
          mashalAnalogy:
            'Si ya conoces el total de la cuenta (hipotenusa al cuadrado) y pagaste una parte (un cateto al cuadrado), lo que falta se obtiene restando.',
          goldenRule:
            'Para hallar un cateto: $b = \\sqrt{c^2 - a^2}$, y el resultado siempre debe ser menor que la hipotenusa $c$.',
          lifelineHint: `Como buscas un cateto, resta $${c}^2 - ${a}^2$ y luego saca la raíz cuadrada.`,
          bibliographicSource: source
        };
      }
    }

    case 'GEOMETRIA_AREAS_ANGULOS':
    default: {
      const base = randInt(4, 14) * 2;
      const altura = randInt(3, 12);
      const area = (base * altura) / 2;
      return {
        id: qId,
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
        questionLatex: `Calcula el área de un triángulo cuya base mide $${base}\\text{ cm}$ y su altura mide $${altura}\\text{ cm}$.`,
        diagramImageUrl: buildTriangleAreaRecipe(`${base} cm`, `${altura} cm`),
        options: buildShuffledOptions(
          qId,
          {
            textLatex: `$${area}\\text{ cm}^2$`,
            explanationLatex: `Correcto: $A = \\frac{${base} \\times ${altura}}{2} = ${area}\\text{ cm}^2$.`
          },
          [
            { textLatex: `$${base * altura}\\text{ cm}^2$`, trapType: 'FORMULA_INVERTIDA', explanationLatex: 'Olvidaste dividir entre 2 (calculaste el área de un rectángulo).' },
            { textLatex: `$${base + altura}\\text{ cm}^2$`, trapType: 'CONCEPTO_CRUZADO', explanationLatex: 'Sumaste base + altura en vez de multiplicar y dividir entre 2.' },
            { textLatex: `$${area + altura}\\text{ cm}^2$`, trapType: 'ERROR_CALCULO', explanationLatex: 'Error aritmético en la multiplicación.' }
          ]
        ),
        trapAnalysis:
          'Olvidar el divisor 2 en el área del triángulo es el fallo más frecuente bajo presión de tiempo.',
        stepByStepSolution: `1. Fórmula del área del triángulo: $A = \\frac{b \\cdot h}{2}$.\n2. Sustituimos: $A = \\frac{${base} \\cdot ${altura}}{2} = ${base / 2} \\cdot ${altura} = ${area}\\text{ cm}^2$.`,
        examTip:
          'Simplifica el número par con el 2 ANTES de multiplicar: calcular $\\frac{${base}}{2} \\cdot ${altura} = ${base / 2} \\cdot ${altura}$ es más rápido y evita errores.',
        mashalAnalogy:
          'Todo triángulo es exactamente la mitad de un rectángulo cortado por su diagonal; por eso siempre dividimos entre 2.',
        goldenRule: 'Área del triángulo: $A = \\frac{\\text{base} \\times \\text{altura}}{2}$.',
        lifelineHint: `Multiplica $${base} \\times ${altura}$ y recuerda dividir el resultado entre $2$.`,
        bibliographicSource: source
      };
    }

    case 'ALGEBRA_INECUACIONES_LINEALES': {
      // -a*x + b < c  =>  -a*x < c - b  =>  x > (b - c) / a
      const a = randInt(2, 5);
      const sol = randInt(-4, 6);
      const b = randInt(2, 12);
      const c = b - a * sol;
      const ineqSign = difficulty === 1 ? '<' : '\\leq';
      const flippedSign = difficulty === 1 ? '>' : '\\geq';
      const flippedLatex = `x ${flippedSign} ${sol}`;
      const wrongNotFlipped = `x ${ineqSign} ${sol}`;
      const wrongSignSol = `x ${flippedSign} ${-sol}`;
      const wrongArith = `x ${flippedSign} ${sol + 2}`;

      return {
        id: qId,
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
        questionLatex: `Resuelve la siguiente inecuación lineal: $$-${a}x + ${b} ${ineqSign} ${c}$$`,
        options: buildShuffledOptions(
          qId,
          {
            textLatex: `$${flippedLatex}$`,
            explanationLatex: `Correcto: al dividir entre $-${a}$ (negativo), el sentido de la desigualdad se invierte: $${flippedLatex}$.`
          },
          [
            {
              textLatex: `$${wrongNotFlipped}$`,
              trapType: 'ERROR_SIGNO',
              explanationLatex: `Trampa clásica: dividiste entre $-${a}$ olvidando invertir el signo de la desigualdad.`
            },
            {
              textLatex: `$${wrongSignSol}$`,
              trapType: 'ERROR_SIGNO',
              explanationLatex: 'Error de signos al dividir ambos lados entre el coeficiente negativo.'
            },
            {
              textLatex: `$${wrongArith}$`,
              trapType: 'ERROR_CALCULO',
              explanationLatex: `Revisa la resta $${c} - ${b} = ${c - b}$ antes de dividir entre $-${a}$.`
            }
          ]
        ),
        trapAnalysis:
          'La trampa más rentable en inecuaciones de exámenes de ingreso es poner un coeficiente negativo en x para ver si el postulante olvida voltear el signo.',
        stepByStepSolution: `1. Restamos $${b}$ a ambos lados: $-${a}x ${ineqSign} ${c - b}$.\n2. Dividimos entre $-${a}$ e **invertimos** la desigualdad: $x ${flippedSign} \\frac{${c - b}}{-${a}} = ${sol}$.`,
        examTip:
          'Cada vez que multipliques o dividas una inecuación por un número negativo, enciende la alarma: ¡VOLTEA EL SIGNO!',
        mashalAnalogy:
          'Si 2 es menor que 5 ($2 < 5$), al multiplicar por $-1$ se vuelven $-2$ y $-5$, y en el termómetro $-2$ es MAYOR que $-5$ ($-2 > -5$).',
        goldenRule: 'Al multiplicar o dividir una desigualdad por un negativo, el sentido se invierte.',
        lifelineHint: `Despeja $-${a}x$ y recuerda voltear el signo cuando dividas entre $-${a}$.`,
        bibliographicSource: source
      };
    }

    case 'ALGEBRA_PROGRESIONES_ARITMETICAS': {
      const a1 = randInt(2, 10);
      const d = randInt(2, 6);
      const n = difficulty === 1 ? randInt(6, 10) : randInt(11, 16);
      const an = a1 + (n - 1) * d;
      const trapNd = a1 + n * d;
      const trapNoA1 = (n - 1) * d;
      const trapPlus = a1 + (n + 1) * d;

      return {
        id: qId,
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
        questionLatex: `En una progresión aritmética el primer término es $a_1 = ${a1}$ y la diferencia común es $d = ${d}$. ¿Cuál es el valor del término $a_{${n}}$?`,
        options: buildShuffledOptions(
          qId,
          {
            textLatex: `$${an}$`,
            explanationLatex: `Correcto: $a_{${n}} = ${a1} + (${n} - 1)\\cdot ${d} = ${a1} + ${(n - 1) * d} = ${an}$.`
          },
          [
            {
              textLatex: `$${trapNd}$`,
              trapType: 'FORMULA_INVERTIDA',
              explanationLatex: `Trampa clásica: multiplicaste $n \\cdot d$ en lugar de $(n - 1) \\cdot d$.`
            },
            {
              textLatex: `$${trapNoA1}$`,
              trapType: 'LECTURA_APRESURADA',
              explanationLatex: `Olvidaste sumar el primer término $a_1 = ${a1}$.`
            },
            {
              textLatex: `$${trapPlus}$`,
              trapType: 'ERROR_CALCULO',
              explanationLatex: `Usaste $(n + 1)$ en lugar de $(n - 1)$ en la fórmula.`
            }
          ]
        ),
        trapAnalysis:
          'El 50% de los errores en progresiones aritméticas ocurren por usar $a_1 + n\\cdot d$ en vez de $a_1 + (n-1)\\cdot d$.',
        stepByStepSolution: `1. Fórmula general: $a_n = a_1 + (n - 1)d$.\n2. Sustituimos: $a_{${n}} = ${a1} + (${n} - 1)\\cdot ${d} = ${a1} + ${n - 1}\\cdot ${d} = ${a1} + ${(n - 1) * d} = ${an}$.`,
        examTip:
          'Para llegar del escalón 1 al escalón $n$, solo das $(n - 1)$ saltos de tamaño $d$.',
        mashalAnalogy:
          'Si subes desde el piso 1 hasta el piso 10, no subes 10 tramos de escalera, sino 9 tramos ($n - 1$).',
        goldenRule: 'Término general de Progresión Aritmética: $a_n = a_1 + (n - 1)d$.',
        lifelineHint: `Resta 1 a $n=${n}$, multiplica por $d=${d}$ y suma $a_1=${a1}$.`,
        bibliographicSource: source
      };
    }

    case 'FUNCIONES_PARABOLA_VERTICE': {
      const a = difficulty === 1 ? 1 : pickRandom([1, -1]);
      const h = randInt(-3, 3);
      const k = randInt(-3, 3);
      // y = a(x - h)^2 + k = a*x^2 - 2*a*h*x + (a*h^2 + k)
      const bCoef = -2 * a * h;
      const cCoef = a * h * h + k;
      const aStr = a === 1 ? '' : '-';
      const bStr = bCoef === 0 ? '' : bCoef > 0 ? ` + ${bCoef}x` : ` - ${Math.abs(bCoef)}x`;
      const cStr = cCoef === 0 ? '' : cCoef > 0 ? ` + ${cCoef}` : ` - ${Math.abs(cCoef)}`;
      const eqLatex = `f(x) = ${aStr}x^2${bStr}${cStr}`;
      const diagram = buildCartesianParabolaRecipe(a, h, k, `V(${h},${k})`);

      return {
        id: qId,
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
        questionLatex: `Determina las coordenadas del **vértice** $V(h, k)$ de la parábola: $$${eqLatex}$$`,
        diagramImageUrl: diagram,
        options: buildShuffledOptions(
          qId,
          {
            textLatex: `$V(${h}, ${k})$`,
            explanationLatex: `Correcto: $h = -\\frac{b}{2a} = ${h}$ y $k = f(${h}) = ${k}$.`
          },
          [
            {
              textLatex: `$V(${-h === h ? h + 1 : -h}, ${k})$`,
              trapType: 'ERROR_SIGNO',
              explanationLatex: 'Olvidaste el signo negativo en la fórmula $h = -\\frac{b}{2a}$.'
            },
            {
              textLatex: `$V(${h}, ${cCoef === k ? k + 2 : cCoef})$`,
              trapType: 'CONCEPTO_CRUZADO',
              explanationLatex: 'Confundiste el término independiente $c$ (intersección con el eje $y$) con la ordenada $k$ del vértice.'
            },
            {
              textLatex: `$V(${k === h ? h - 1 : k}, ${h === k ? k - 1 : h})$`,
              trapType: 'LECTURA_APRESURADA',
              explanationLatex: 'Invertiste las coordenadas $(x, y)$ del vértice.'
            }
          ]
        ),
        trapAnalysis:
          'Es muy frecuente olvidar el signo menos en $h = -b/(2a)$ o confundir el término independiente $c$ con la altura $k$ del vértice.',
        stepByStepSolution: `1. Identificamos $a = ${a}$, $b = ${bCoef}$, $c = ${cCoef}$.\n2. Calculamos $h = -\\frac{b}{2a} = -\\frac{${bCoef}}{2(${a})} = ${h}$.\n3. Evaluamos $k = f(${h}) = ${k}$. Vértice: $V(${h}, ${k})$.`,
        examTip:
          'Si $a > 0$ la parábola abre hacia arriba (el vértice es mínimo); si $a < 0$ abre hacia abajo (máximo).',
        mashalAnalogy:
          'El vértice es el punto exacto donde una pelota lanzada al aire se detiene un instante antes de volver a bajar.',
        goldenRule: 'Vértice de $ax^2+bx+c$: $h = -\\frac{b}{2a}$ y $k = f(h)$.',
        lifelineHint: `Calcula primero $h = -\\frac{${bCoef}}{2(${a})}$ y luego reemplaza ese valor en $f(x)$.`,
        bibliographicSource: source
      };
    }

    case 'RAZONAMIENTO_PORCENTAJES_PROPORCIONES': {
      const basePrice = pickRandom([120, 150, 200, 240, 300, 400]);
      const pct = pickRandom([10, 15, 20, 25, 30]);
      const discount = (basePrice * pct) / 100;
      const finalPrice = basePrice - discount;

      return {
        id: qId,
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
        questionLatex: `Un libro preuniversitario cuesta **Bs ${basePrice}** y tiene un descuento del **$${pct}\\%$** por pago al contado. ¿Cuánto pagará finalmente el estudiante?`,
        options: buildShuffledOptions(
          qId,
          {
            textLatex: `$\\text{Bs } ${finalPrice}$`,
            explanationLatex: `Correcto: el $${pct}\\%$ de $${basePrice}$ es $${discount}$, así que paga $${basePrice} - ${discount} = \\text{Bs } ${finalPrice}$.`
          },
          [
            {
              textLatex: `$\\text{Bs } ${discount}$`,
              trapType: 'LECTURA_APRESURADA',
              explanationLatex: `Trampa clásica: $\\text{Bs } ${discount}$ es el MONTO descontado, no el precio final a pagar.`
            },
            {
              textLatex: `$\\text{Bs } ${basePrice + discount}$`,
              trapType: 'ERROR_SIGNO',
              explanationLatex: 'Sumaste el porcentaje como recargo en lugar de restarlo como descuento.'
            },
            {
              textLatex: `$\\text{Bs } ${basePrice - pct}$`,
              trapType: 'CONCEPTO_CRUZADO',
              explanationLatex: `Restaste directamente ${pct} bolivianos en lugar del ${pct}% de ${basePrice}.`
            }
          ]
        ),
        trapAnalysis:
          'En exámenes de ESFM, ANAPOL y COLMIL la trampa #1 es poner el valor del descuento como distractor para quienes se detienen antes de restar.',
        stepByStepSolution: `1. Calculamos el descuento: $\\frac{${pct}}{100} \\times ${basePrice} = \\text{Bs } ${discount}$.\n2. Restamos al precio original: $${basePrice} - ${discount} = \\text{Bs } ${finalPrice}$.`,
        examTip:
          'Atajo mental: si descuentan $20\\%$, pagas el $80\\%$; calcula el $10\\%$ (corre una coma) y multiplica rápido.',
        mashalAnalogy:
          'Un descuento del 20% es como partir tu billete en 10 partes iguales y guardarte 2 partes en el bolsillo: entregas las 8 restantes.',
        goldenRule: 'Precio con descuento $p\\%$: $P_{\\text{final}} = P_0 \\cdot \\left(1 - \\frac{p}{100}\\right)$.',
        lifelineHint: `Calcula cuánto es el ${pct}% de ${basePrice} y réstalo al precio inicial.`,
        bibliographicSource: source
      };
    }
  }
}

export const MathLevelingGeneratorService = {
  generateBatch(params: {
    readonly subjectId: string;
    readonly templateIds: ReadonlyArray<MathLevelingTemplateId>;
    readonly difficultyMode: '1' | '2' | '3' | '4' | '5' | 'MIXTO' | 'OFICIAL_3_5' | 'ESCALERA_1_5';
    readonly count: number;
  }): ReadonlyArray<GeneratedMathLevelingQuestion> {
    const selectedTemplates = MATH_LEVELING_TEMPLATES.filter(t =>
      params.templateIds.includes(t.id)
    );
    const pool = selectedTemplates.length > 0 ? selectedTemplates : MATH_LEVELING_TEMPLATES;
    const safeCount = Math.max(1, Math.min(100, params.count));

    const results: GeneratedMathLevelingQuestion[] = [];
    const seenStems = new Set<string>();

    let attempts = 0;
    while (results.length < safeCount && attempts < safeCount * 5) {
      attempts += 1;
      const idx = results.length;
      const tpl = pool[idx % pool.length];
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
          ? (([3, 4, 5] as const)[idx % 3])
          : params.difficultyMode === 'ESCALERA_1_5'
          ? (([1, 2, 3, 3, 4, 5] as const)[idx % 6])
          : idx % 2 === 0
          ? 1
          : 2;
      const dif: 1 | 2 = targetDiff <= 1 ? 1 : 2;

      const rawCandidate = generateQuestionForTemplate(tpl, params.subjectId, dif);
      const candidate: GeneratedMathLevelingQuestion =
        targetDiff !== rawCandidate.difficultyLevel
          ? {
              ...rawCandidate,
              difficultyLevel: targetDiff,
              estimatedSeconds:
                targetDiff >= 4
                  ? Math.max(rawCandidate.estimatedSeconds, 90)
                  : targetDiff === 3
                  ? Math.max(rawCandidate.estimatedSeconds, 75)
                  : rawCandidate.estimatedSeconds
            }
          : rawCandidate;
      if (seenStems.has(candidate.questionLatex)) continue;
      seenStems.add(candidate.questionLatex);
      results.push(candidate);
    }

    return results;
  },

  async persistBatchToSupabase(
    questions: ReadonlyArray<GeneratedMathLevelingQuestion>,
    examId: string | null = null
  ): Promise<{ readonly ok: boolean; readonly insertedCount: number; readonly message: string }> {
    const client = supabaseWrapper.getClient();
    if (!client || !supabaseWrapper.hasActiveConnection()) {
      return {
        ok: false,
        insertedCount: 0,
        message: 'No hay conexión activa con Supabase.'
      };
    }
    if (questions.length === 0) {
      return { ok: false, insertedCount: 0, message: 'No hay preguntas generadas para guardar.' };
    }

    try {
      // 1. Asegurar temas y subtemas en BD
      const topicsMap = new Map<string, any>();
      const subtopicsMap = new Map<string, any>();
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

      // 2. Insertar preguntas con TODOS los 6 campos Mashal, estado REVISION y uso NIVELACION
      const preguntaRows = questions.map((q, idx) => ({
        id: q.id,
        materia_id: q.subjectId,
        tema_id: q.topicId,
        subtema_id: q.subtopicId,
        familia_concepto_id: q.conceptFamilyId,
        es_pregunta_principal: idx === 0,
        variante_num: (idx % 10) + 1,
        institucion_origen_id: null,
        gestion_examen_origen: 'Nivelación Preuniversitaria',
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

      // 3. Insertar opciones con trampa cognitiva y explicación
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
        message: `¡${questions.length} preguntas de Nivelación Matemática (+ 6 campos Mashal y gráficos SVG) guardadas en Supabase en estado REVISION!`
      };
    } catch (err: unknown) {
      return {
        ok: false,
        insertedCount: 0,
        message: err instanceof Error ? err.message : 'Error inesperado al guardar en Supabase.'
      };
    }
  },

  /**
   * Opcional: Enriquecer analogías Mashal y tips de examen usando DeepSeek
   * sin alterar jamás las respuestas matemáticas exactas.
   */
  async enrichBatchMashalWithDeepSeek(
    questions: ReadonlyArray<GeneratedMathLevelingQuestion>
  ): Promise<{
    readonly ok: boolean;
    readonly questions: ReadonlyArray<GeneratedMathLevelingQuestion>;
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
                'Eres un profesor boliviano experto en el Método Mashal. Devuelve SOLO JSON con clave "items": array de { "id", "analogia_mashal", "tip_examen", "pista_salvavidas" }. Usa ejemplos cotidianos de Bolivia claros y memorables. NO cambies los resultados matemáticos.'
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
        message: `¡Analogías Mashal y tips enriquecidos con DeepSeek para ${byId.size} preguntas!`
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
