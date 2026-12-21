import { CareerAdmissionTarget } from '../../types/admissions';
import { StudyChallenge, StudentRoadmap } from '../../types/challenges';
import { QuestionCanonical, QuestionOption } from '../../types/questions';
import { GOLDEN_SEED_QUESTIONS } from '../../data/seedQuestions';
import { QuestionBankService } from './questionBankService';
import { DrillQuestion } from '../../data/extendedQuestionBank';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { getActiveCloudUserId, scopedUserKey } from './userSessionScope';
import { resolveRealReadingContent } from '../../data/esfmReadingPassages';

const ROADMAP_STORAGE_KEY = 'SELAH_STUDENT_ROADMAP_PROGRESS_V1';
const ROADMAP_DATES_STORAGE_KEY = 'SELAH_CHALLENGE_COMPLETED_DATES_V1';
const DB_ROADMAP_CACHE = new Map<string, StudentRoadmap>();
const DB_FAMILY_TWINS_CACHE = new Map<string, ReadonlyArray<QuestionCanonical>>();

interface MashalPedagogicalTemplate {
  readonly titlePrefix: string;
  readonly analogia: string;
  readonly truco: string;
  readonly microLesson: string;
  readonly keyTakeaway: string;
}

const SUBJECT_MASHAL_TEMPLATES: Record<string, ReadonlyArray<MashalPedagogicalTemplate>> = {
  bio: [
    {
      titlePrefix: 'Control del Ciclo Celular y Puntos de Chequeo',
      analogia: 'Imagina el peaje de una autopista cerrado por una barrera pesada (proteína Rb). El vehículo veloz (E2F) no puede arrancar hacia la autopista de duplicación de ADN (Fase S) hasta que el guardia (Ciclina D-CDK4/6) use su tarjeta fosfórica para levantar la barrera.',
      truco: 'Regla mnemotécnica infalible: Ciclina D de "Despegue inicial" (G1 a Fase S) y Ciclina B de "Boleto a Mitosis" (G2 a M). Si preguntan entrada a síntesis de ADN, tacha Ciclina B.',
      microLesson: 'El complejo $\\text{Ciclina D-CDK4/6}$ fosforila la proteína retinoblastoma ($Rb$), liberando al factor de transcripción $E2F$ para activar la síntesis de ADN en la fase $S$.',
      keyTakeaway: 'Ciclina D-CDK4/6 regula el paso G1 → S; Ciclina B-CDK1 regula G2 → Mitosis.'
    },
    {
      titlePrefix: 'Bioenergética: Glucólisis vs. Respiración Mitocondrial',
      analogia: 'La glucólisis es como un generador eléctrico portátil en el patio (citosol) que funciona aunque no haya ventilación (sin oxígeno) dando 2 chispas rápidas (2 ATP); la mitocondria es la central hidroeléctrica que requiere oxígeno para producir energía masiva (30-32 ATP).',
      truco: 'En preguntas de ubicación celular: Glucólisis y Fermentación = SIEMPRE Citosol/Citoplasma. Ciclo de Krebs = Matriz Mitocondrial. Cadena Transportadora = Crestas Mitocondriales.',
      microLesson: 'La glucólisis citosólica degrada $1\\text{ glucosa} \\to 2\\text{ piruvatos} + 2\\text{ ATP netos} + 2\\text{ NADH}$ sin requerir $O_2$.',
      keyTakeaway: 'Ubica primero el compartimento celular (Citosol vs. Matriz vs. Crestas) para descartar el 75% de distractores.'
    },
    {
      titlePrefix: 'Transporte de Membrana y Osmolaridad Celular',
      analogia: 'El agua en ósmosis se comporta como un grupo de personas que siempre entra a la habitación donde hay más fiesta y comida concentrada (solutos): el agua siempre viaja hacia donde hay MÁS sal o azúcar disuelta.',
      truco: 'Medio Hipertónico = mucha sal afuera → el agua sale de la célula y esta se arruga (crenación/plasmólisis). Medio Hipotónico = poca sal afuera → el agua entra e hincha la célula (turgencia/lisis).',
      microLesson: 'El flujo osmótico neto de agua va siempre desde la solución hipotónica (menor $[\\text{soluto}]$) hacia la hipertónica (mayor $[\\text{soluto}]$) a través de la membrana semipermeable.',
      keyTakeaway: '"Hipertónico afuera = deshidratación celular (crenación); Hipotónico afuera = hinchazón celular (hemólisis)".'
    },
    {
      titlePrefix: 'Genética Mendeliana y Cruces Dihíbridos',
      analogia: 'Los alelos dominantes (A) son como una lámpara encendida y los recesivos (a) como una vela apagada: basta que haya una sola lámpara encendida (AA o Aa) para que el cuarto se vea iluminado; solo se ve oscuro si ambas están apagadas (aa).',
      truco: 'Si dos padres con rasgo dominante tienen un hijo con rasgo recesivo (aa), AMBOS padres son obligatoriamente heterocigotos (Aa × Aa → proporción 3:1 fenotípica y 1:2:1 genotípica).',
      microLesson: 'En un cruce monohíbrido $Aa \\times Aa$, la probabilidad de descendencia homocigota recesiva ($aa$) es $1/4 = 25\\%$ y de fenotipo dominante es $3/4 = 75\\%$.',
      keyTakeaway: 'Hijo recesivo de padres dominantes = ambos padres son portadores heterocigotos (Aa) sin excepción.'
    }
  ],
  qui: [
    {
      titlePrefix: 'Estequiometría, Reactivo Limitante y Gases Ideales',
      analogia: 'El reactivo limitante es como armar bicicletas teniendo 20 cuadros pero solo 10 ruedas: aunque te sobren cuadros, solo podrás armar 5 bicicletas porque las ruedas se acaban primero y detienen toda la fábrica.',
      truco: 'Divide los moles disponibles de cada reactivo entre su coeficiente estequiométrico balanceado. El número más pequeño es SIEMPRE el reactivo limitante con el que debes calcular el producto.',
      microLesson: 'En la ecuación de estado $P V = n R T$, a condiciones normales ($1\\text{ atm}$, $273.15\\text{ K}$), $1\\text{ mol}$ de gas ideal ocupa exactamente $22.4\\text{ L}$.',
      keyTakeaway: 'Nunca uses gramos ni grados Celsius directamente en fórmulas de gases: convierte siempre a moles y Kelvin (K = °C + 273).'
    },
    {
      titlePrefix: 'Soluciones, Molaridad y Dilución Química',
      analogia: 'Diluir una solución agregando agua es como echarle más agua a un vaso de jugo concentrado: el sabor se vuelve más suave (baja la concentración), pero la cantidad total de azúcar que había adentro del vaso sigue siendo exactamente la misma.',
      truco: 'En todo problema donde digan "se agrega agua" o "se diluye", los moles de soluto se conservan: aplica directo C₁·V₁ = C₂·V₂ cuidando si piden el volumen final V₂ o el agua agregada (V₂ - V₁).',
      microLesson: 'La molaridad se define como $M = \\frac{\\text{moles de soluto}}{\\text{litros de solución}}$ y en toda dilución se cumple $C_1 V_1 = C_2 V_2$.',
      keyTakeaway: 'Diferencia siempre entre "volumen final de la solución (V₂)" y "volumen de agua añadida (V₂ - V₁)".'
    },
    {
      titlePrefix: 'Estructura Atómica, Números Cuánticos y Configuración',
      analogia: 'Los 4 números cuánticos son como la dirección exacta de un asiento en un estadio: n es el piso (nivel), l es el sector (subnivel s, p, d, f), m es el número de fila (orbital) y s es si estás mirando a la izquierda o derecha (+1/2 o -1/2).',
      truco: 'Un conjunto de números cuánticos es INVÁLIDO si l ≥ n o si |m| > l. Revisa primero esa desigualdad (n > l ≥ |m|) y eliminarás las opciones falsas en 5 segundos.',
      microLesson: 'Para todo electrón válido se cumple estrictamente que $n \\in \\{1,2,3...\\}$, $0 \\le l \\le n-1$, $-l \\le m_l \\le +l$ y $m_s = \\pm 1/2$.',
      keyTakeaway: 'El subnivel l jamás puede ser igual ni mayor al nivel principal n (si n=2, l solo puede ser 0 o 1).'
    }
  ],
  fis: [
    {
      titlePrefix: 'Dinámica Lineal, Fricción y Equilibrio de Newton',
      analogia: 'Empujar una caja pesada a velocidad constante es como manejar en carretera recta con control crucero: el empuje del motor hacia adelante empata exactamente con el roce del viento y las llantas hacia atrás, por eso no aceleras ni frenas.',
      truco: 'Cada vez que el enunciado diga "velocidad constante" o "equilibrio", escribe de inmediato aceleración a = 0 y ∑F = 0. En un plano inclinado a velocidad constante, μ_k = tan(θ).',
      microLesson: 'Por la Segunda Ley de Newton $\\sum \\vec{F} = m \\vec{a}$, si la velocidad es constante ($\\vec{v} = \\text{cte} \\implies \\vec{a} = 0$), la fuerza resultante neta es estrictamente cero.',
      keyTakeaway: 'Velocidad constante = Aceleración cero = Sumatoria de fuerzas igual a cero.'
    },
    {
      titlePrefix: 'Conservación de la Energía Mecánica y Trabajo',
      analogia: 'La energía mecánica sin roce es como transferir dinero entre tu bolsillo izquierdo (energía potencial de altura) y tu bolsillo derecho (energía cinética de velocidad): cuando bajas de altura, todo lo que sale de un bolsillo entra íntegro al otro.',
      truco: 'Si un cuerpo cae libremente o desliza sin fricción desde una altura h, su rapidez abajo no depende de la masa: aplica directo v = √(2·g·h).',
      microLesson: 'En ausencia de fuerzas no conservativas ($W_{nc} = 0$), $\\Delta E_m = 0 \\implies m g h_i + \\frac{1}{2} m v_i^2 = m g h_f + \\frac{1}{2} m v_f^2$.',
      keyTakeaway: 'La masa se cancela en caída libre y rampas sin roce: un objeto pesado y uno liviano llegan con la misma rapidez v = √(2gh).'
    },
    {
      titlePrefix: 'Cinemática: MRUV y Caída Libre Vertical',
      analogia: 'Lanzar una pelota verticalmente hacia arriba es como subir una cuesta en bicicleta sin pedalear: cada segundo la gravedad te resta ~10 m/s de rapidez hasta que en la cima te detienes un instante (v = 0) antes de bajar.',
      truco: 'Si g = 10 m/s², un objeto lanzado hacia arriba con v₀ = 30 m/s tarda exactamente 30/10 = 3 segundos en llegar a la altura máxima, y 3 segundos más en volver a tu mano.',
      microLesson: 'En el punto de altura máxima vertical, la velocidad instantánea es $v_y = 0$, pero la aceleración sigue siendo constante e igual a $\\vec{g}$ hacia abajo.',
      keyTakeaway: 'En la altura máxima la velocidad es cero, pero la aceleración de la gravedad NUNCA es cero.'
    }
  ],
  logico: [
    {
      titlePrefix: 'Álgebra, Logaritmos y Restricciones de Dominio',
      analogia: 'Un logaritmo o una raíz cuadrada par es como una balanza de mercado que solo pesa productos reales: no puedes pesar una cantidad negativa. Aunque el álgebra te arroje dos raíces, cualquier valor que haga negativo el argumento es un billete falso.',
      truco: 'Al terminar de resolver una ecuación logarítmica o irracional, reemplaza tus soluciones en el enunciado original durante 4 segundos. Tacha toda raíz que dé log(≤0) o división entre 0.',
      microLesson: 'En toda ecuación $\\log_b(P(x)) = c$, el dominio exige $P(x) > 0$ y $b > 0, b \\neq 1$. Las raíces algebraicas fuera del dominio son soluciones extrañas.',
      keyTakeaway: 'Nunca marques dos soluciones de una cuadrática en logaritmos sin antes probar que ambas hacen positivo el argumento.'
    },
    {
      titlePrefix: 'Porcentajes Sucesivos y Proporcionalidad Inversa',
      analogia: 'Si una chamarra de 100 Bs tiene 20% de descuento, baja a 80 Bs. Si encima te dan otro 10% adicional, ese 10% se calcula sobre los 80 Bs (8 Bs menos), quedando en 72 Bs y no en 70 Bs.',
      truco: 'Jamás sumes porcentajes sucesivos. Multiplica siempre los factores que quedan: descuento de 20% y 10% → 0.80 × 0.90 = 0.72 (pagas 72%, el descuento único real es 28%).',
      microLesson: 'Dos variaciones porcentuales sucesivas $a\\%$ y $b\\%$ producen un factor acumulado $F = \\left(1 \\pm \\frac{a}{100}\\right)\\left(1 \\pm \\frac{b}{100}\\right)$.',
      keyTakeaway: 'En obreros vs. días (proporción inversa), no multipliques en cruz: multiplica en línea recta (Obreros₁ × Días₁ = Obreros₂ × Días₂).'
    },
    {
      titlePrefix: 'Planteo de Ecuaciones, Edades y Sucesiones',
      analogia: 'La diferencia de edad entre dos hermanos es como la distancia entre dos vagones del mismo tren: pasen 10, 20 o 50 años, ambos avanzan al mismo ritmo y la resta de sus edades jamás cambia.',
      truco: 'En problemas de edades, verifica que la diferencia de edades en el pasado sea exactamente igual a la diferencia en el presente y en el futuro.',
      microLesson: 'Si hoy las edades son $A$ y $B$, hace $x$ años eran $(A-x)$ y $(B-x)$, y dentro de $y$ años serán $(A+y)$ y $(B+y)$, manteniéndose constante $(A - B)$.',
      keyTakeaway: 'La diferencia de edades entre dos personas es una invariante matemática en cualquier tiempo.'
    }
  ],
  verbal: [
    {
      titlePrefix: 'Comprensión Lectora: Inferencia Válida vs. Extrapolación',
      analogia: 'Leer un texto de admisión es como ser detective mirando huellas en el barro: la lectura literal dice "hay una huella talla 42"; la inferencia válida deduce "pasó una persona por aquí"; pero afirmar "era un ingeniero apurado" es inventar fuera de la escena.',
      truco: 'En preguntas de inferencia ("Se deduce del texto..."), tacha primero las opciones que copian una frase literal idéntica y las que usan palabras extremas ("jamás", "únicamente", "todos").',
      microLesson: 'Una inferencia legítima es una conclusión implícita que se desprende necesariamente de las premisas del autor sin agregar supuestos externos.',
      keyTakeaway: 'Idea Principal = ¿Qué afirma globalmente el autor? Inferencia = ¿Qué consecuencia lógica se deduce sin estar copiada letra por letra?'
    },
    {
      titlePrefix: 'Conectores Lógicos, Coherencia y Oraciones Compuestas',
      analogia: 'Los conectores lógicos son las señales de tránsito de una carretera: "sin embargo / no obstante" son señales de giro en U (oposición), mientras que "por consiguiente / por ende" son flechas hacia la meta (consecuencia).',
      truco: 'Lee el espacio en blanco reemplazándolo mentalmente por "PERO" (si las ideas chocan) o por "POR ESO" (si la segunda es efecto de la primera). Luego elige el conector equivalente.',
      microLesson: 'Los conectores adversativos (*pero, mas, sin embargo, no obstante*) oponen ideas; los ilativos (*por tanto, en consecuencia, por ende*) introducen el efecto lógico.',
      keyTakeaway: '"Mas" sin tilde equivale a "pero" (adversativo); "Más" con tilde es adverbio de cantidad.'
    }
  ],
  ley070: [
    {
      titlePrefix: 'Ley 070 Avelino Siñani - Elizardo Pérez y Modelo MESCP',
      analogia: 'La Escuela Ayllu de Warisata es como un tejido vivo donde el aula, el taller y la chacra (tierra) son una sola escuela productiva, superando el pupitre encerrado que solo repetía libros de memoria.',
      truco: 'En exámenes de ESFM o normativa boliviana, descarta de inmediato cualquier opción que proponga "aprendizaje memorístico", "castellanización homogénea" o "educación confesional". La Ley 070 es intracultural, intercultural, plurilingüe, laica y productiva.',
      microLesson: 'El Modelo Educativo Sociocomunitario Productivo (MESCP) articula las 4 dimensiones de formación integral: $\\text{Ser, Saber, Hacer y Decidir}$.',
      keyTakeaway: 'Las 4 dimensiones del MESCP son Ser (valores), Saber (teoría), Hacer (práctica/producción) y Decidir (impacto comunitario).'
    },
    {
      titlePrefix: 'Constitución Política del Estado e Historia de Bolivia',
      analogia: 'La Constitución Política del Estado (CPE) es los cimientos de concreto de todo el edificio legal del país: ninguna ley, decreto o reglamento puede sostenerse si contradice los derechos fundamentales y la soberanía popular.',
      truco: 'En Historia de Bolivia (Guerra del Chaco y Pacífico), asocia siempre el hito con su comandante o tratado exacto: Defensa de Boquerón (septiembre 1932) = Tcnl. Manuel Marzana; Tratado de 1904 = Paz y Amistad con Chile.',
      microLesson: 'El Art. 1 de la CPE define a Bolivia como un Estado Unitario Social de Derecho Plurinacional Comunitario, libre, independiente, soberano, democrático e intercultural.',
      keyTakeaway: 'Lee la fecha y el fortín o tratado antes de marcar: Boquerón (Marzana, 1932), Kilómetro Siete (Bilbao Rioja), Villamontes (1935).'
    }
  ]
};

export class ChallengeRoadmapEngine {
  /**
   * Convierte un DrillQuestion del banco extendido al formato QuestionCanonical usado por el Reto Mashal
   */
  private static convertDrillToCanonical(
    drill: DrillQuestion,
    careerId: string,
    subjectCode: string,
    subjectName: string
  ): QuestionCanonical {
    const options: QuestionOption[] = drill.options.map((opt) => ({
      id: `${drill.id}-opt-${opt.id}`,
      label: opt.id,
      textLatex: opt.text,
      isCorrect: opt.id === drill.correctOptionId,
      explanationLatex:
        opt.id === drill.correctOptionId
          ? drill.justification
          : `Distractor frecuente: ${drill.trapExplanation || 'No corresponde a la condición principal del enunciado.'}`
    }));

    return {
      id: drill.id,
      institutionId: 'bolivia',
      careerId,
      subjectCode,
      subjectName,
      topic: drill.topic || subjectName,
      difficultyLevel: drill.difficulty === 'AVANZADO' ? 4 : drill.difficulty === 'BASICO' ? 2 : 3,
      estimatedSeconds: 90,
      questionLatex: drill.questionText,
      diagramImageUrl: drill.diagramImageUrl,
      options,
      trapAnalysis: drill.trapExplanation
        ? `${drill.trapExplanation}${drill.officialReference ? ` (Referencia: ${drill.officialReference}).` : ''}`
        : `Distractor frecuente por lectura apresurada o confusión de términos clave${drill.officialReference ? ` (Referencia: ${drill.officialReference}).` : '.'}`,
      socraticScaffold: [
        {
          stepNumber: 1,
          guidingQuestion: `Analiza la condición clave del problema de ${subjectName}: ¿qué dato descarta directamente los distractores?`,
          targetConcept: drill.justification
        }
      ]
    };
  }

  /**
   * Obtiene hasta N ejercicios similares o gemelos para la fase "Tu Turno",
   * permitiendo al estudiante reforzar con hasta 5 ejercicios del mismo concepto.
   */
  public static getSimilarQuestionsForChallenge(
    challenge: StudyChallenge,
    maxCount: number = 5
  ): QuestionCanonical[] {
    const list: QuestionCanonical[] = [];
    const seenIds = new Set<string>();
    const pushUnique = (q?: QuestionCanonical) => {
      if (!q || seenIds.has(q.id) || list.length >= maxCount) return;
      seenIds.add(q.id);
      list.push(q);
    };

    if (challenge.verificationQuestion && challenge.verificationQuestion.id !== challenge.questions[0]?.id) {
      pushUnique(challenge.verificationQuestion);
    }

    // Si Supabase está conectado, devolver ESTRICTAMENTE los ejercicios gemelos de la MISMA familia conceptual
    // (así el Tip del Paso 3 aplica al 100% para todos los ejercicios del Paso 4, sin mezclar otras familias)
    if (supabaseWrapper.hasActiveConnection()) {
      const familyTwins = DB_FAMILY_TWINS_CACHE.get(challenge.familyConceptId || challenge.id) || [];
      for (const twin of familyTwins) {
        if (list.length >= maxCount) break;
        pushUnique(twin);
      }
      if (list.length === 0 && challenge.questions[0]) {
        pushUnique(challenge.questions[0]);
      }
      return list.slice(0, maxCount);
    }

    if (challenge.verificationQuestion) {
      pushUnique(challenge.verificationQuestion);
    }

    const isEsfm = challenge.subjectCode.toLowerCase().includes('esfm') || challenge.subjectCode.toLowerCase().includes('070');
    const candidateDrills = QuestionBankService.getQuestionsForSubject(
      challenge.subjectCode,
      challenge.subjectName,
      isEsfm
    ).filter((q) => {
      const isInitial = challenge.questions[0]?.id === q.id;
      const isVerification = challenge.verificationQuestion?.id === q.id;
      return !isInitial && !isVerification;
    });

    for (const drill of candidateDrills) {
      if (list.length >= maxCount) break;
      pushUnique(
        this.convertDrillToCanonical(
          drill,
          challenge.questions[0]?.careerId || 'bolivia',
          challenge.subjectCode,
          challenge.subjectName
        )
      );
    }

    return list.slice(0, maxCount);
  }

  /**
   * Obtiene la clave de plantilla Mashal para un subjectId/subjectName.
   * 'ley070' solo se aplica cuando la materia pertenece explícitamente a ESFM / Ley 070.
   */
  private static resolveTemplateCategory(subjectId: string, subjectName: string): string {
    const key = `${subjectId} ${subjectName}`.toLowerCase();
    if (key.includes('esfm') || key.includes('070') || key.includes('socioemocional')) {
      if (key.includes('lect') || key.includes('verb')) return 'verbal';
      if (key.includes('log') || key.includes('mat')) return 'logico';
      return 'ley070';
    }
    if (key.includes('bio') || key.includes('anat') || key.includes('salud') || key.includes('morfo')) return 'bio';
    if (key.includes('qui')) return 'qui';
    if (key.includes('fis')) return 'fis';
    if (key.includes('mat') || key.includes('log') || key.includes('calc') || key.includes('arit') || key.includes('geom') || key.includes('eco')) return 'logico';
    if (key.includes('len') || key.includes('verb') || key.includes('lect') || key.includes('comun') || key.includes('lit')) return 'verbal';
    if (key.includes('his') || key.includes('geo') || key.includes('civ') || key.includes('constituc') || key.includes('derecho')) return 'his_bol';
    return 'verbal';
  }

  /**
   * Genera la ruta completa de Retos Socráticos Mashal (5 minutos por reto)
   * alineada a las materias oficiales y ponderaciones de la carrera seleccionada.
   */
  public static getCachedDbRoadmap(careerId: string): StudentRoadmap | null {
    return DB_ROADMAP_CACHE.get(careerId) || null;
  }

  /**
   * Construye el Roadmap de Retos exclusivamente desde Supabase (`catalogo_retos_socraticos` y
   * `preguntas_banco_canonico`) cuando hay conexión activa. Si no hay conexión, usa el generador offline.
   */
  public static async fetchRoadmapFromDb(career: CareerAdmissionTarget): Promise<StudentRoadmap> {
    if (!supabaseWrapper.hasActiveConnection()) {
      return this.generateRoadmap(career);
    }

    const client = supabaseWrapper.getClient();
    if (!client) {
      return this.generateRoadmap(career);
    }

    const savedCompletedIds = this.getCompletedChallengeIds();
    const subjectIds = Array.from(new Set(career.subjectWeights.map(s => s.subjectId).filter(Boolean)));
    const subjectMap = new Map(career.subjectWeights.map(s => [s.subjectId, s]));

    const challenges: StudyChallenge[] = [];
    let globalOrder = 1;

    try {
      const [retosRes, preguntasRes, lecturasRes] = await Promise.all([
        subjectIds.length > 0
          ? client
              .from('catalogo_retos_socraticos')
              .select('id, materia_id, tema_id, subtema_id, familia_concepto_id, orden_en_familia, titulo, enunciado_problema, opciones, opcion_correcta, trampa_tipica, solucion_paso_a_paso, tip_examen, regla_de_oro, analogia_mashal, dificultad')
              .eq('activo', true)
              .in('materia_id', subjectIds)
              .order('orden_en_familia', { ascending: true })
              .limit(120)
          : Promise.resolve({ data: [], error: null }),
        subjectIds.length > 0
          ? client
              .from('preguntas_banco_canonico')
              .select('id, materia_id, tema_id, subtema_id, lectura_id, familia_concepto_id, dificultad, tiempo_estimado_segundos, pregunta_latex, imagen_url, analisis_trampa, solucion_paso_a_paso, tip_examen, analogia_mashal, regla_de_oro, fuente_bibliografica, opciones_pregunta(id, letra, texto_latex, es_correcta, explicacion_latex), materias(nombre), temas_materia(nombre), lecturas_base(id, titulo, contenido_markdown, autor_o_fuente, pagina_referencia)')
              .eq('activo', true)
              .eq('estado', 'APROBADA')
              .in('materia_id', subjectIds)
              .limit(150)
          : Promise.resolve({ data: [], error: null }),
        subjectIds.length > 0
          ? client
              .from('lecturas_base')
              .select('id, materia_id, tema_id, subtema_id, titulo, contenido_markdown, autor_o_fuente, pagina_referencia')
              .eq('activo', true)
              .in('materia_id', subjectIds)
              .limit(80)
          : Promise.resolve({ data: [], error: null })
      ]);

      const retosRows = (!retosRes.error && Array.isArray(retosRes.data) ? retosRes.data : []) as any[];
      const preguntasRows = (!preguntasRes.error && Array.isArray(preguntasRes.data) ? preguntasRes.data : []) as any[];
      const lecturasRows = (!lecturasRes.error && Array.isArray(lecturasRes.data) ? lecturasRes.data : []) as any[];

      // Índices de lecturas_base para vincularlas a retos de catalogo_retos_socraticos
      const lecturaById = new Map<string, any>();
      const lecturaBySubtema = new Map<string, any>();
      const lecturaByTema = new Map<string, any>();
      const lecturasByMateria = new Map<string, any[]>();
      const lecturaByFamilia = new Map<string, any>();

      for (const lec of lecturasRows) {
        const resolvedContent = resolveRealReadingContent(String(lec.titulo || ''), lec.contenido_markdown);
        const enriched = { ...lec, _resolvedContent: resolvedContent };
        lecturaById.set(String(lec.id), enriched);
        if (lec.subtema_id) lecturaBySubtema.set(String(lec.subtema_id), enriched);
        if (lec.tema_id) lecturaByTema.set(String(lec.tema_id), enriched);
        const matKey = String(lec.materia_id);
        const list = lecturasByMateria.get(matKey) || [];
        list.push(enriched);
        lecturasByMateria.set(matKey, list);
      }

      for (const pRow of preguntasRows) {
        const lecRaw = Array.isArray(pRow.lecturas_base) ? pRow.lecturas_base[0] : pRow.lecturas_base;
        const matchedLec = (pRow.lectura_id && lecturaById.get(String(pRow.lectura_id))) || (lecRaw ? {
          ...lecRaw,
          _resolvedContent: resolveRealReadingContent(String(lecRaw.titulo || ''), lecRaw.contenido_markdown)
        } : null);
        if (matchedLec && pRow.familia_concepto_id) {
          lecturaByFamilia.set(String(pRow.familia_concepto_id), matchedLec);
        }
      }

      const resolveReadingForRetoRow = (row: any): any | null => {
        if (row.familia_concepto_id && lecturaByFamilia.has(String(row.familia_concepto_id))) {
          return lecturaByFamilia.get(String(row.familia_concepto_id));
        }
        if (row.subtema_id && lecturaBySubtema.has(String(row.subtema_id))) {
          return lecturaBySubtema.get(String(row.subtema_id));
        }
        if (row.tema_id && lecturaByTema.has(String(row.tema_id))) {
          return lecturaByTema.get(String(row.tema_id));
        }
        // Coincidencia semántica por palabras clave entre el reto y los artículos de la misma materia
        const matLecturas = lecturasByMateria.get(String(row.materia_id)) || [];
        if (matLecturas.length === 0) return null;

        const normalizeText = (txt: string) =>
          txt
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9\s]/g, ' ');

        const retoText = normalizeText(`${row.titulo || ''} ${row.enunciado_problema || ''} ${row.solucion_paso_a_paso || ''}`);
        const retoTokens = Array.from(new Set(retoText.split(/\s+/).filter(w => w.length >= 4)));

        let bestLec: any = null;
        let bestScore = 0;
        for (const lec of matLecturas) {
          const lecText = normalizeText(`${lec.titulo || ''} ${lec._resolvedContent || ''}`);
          let score = 0;
          for (const token of retoTokens) {
            if (lecText.includes(token)) score++;
          }
          if (score > bestScore) {
            bestScore = score;
            bestLec = lec;
          }
        }
        return bestScore >= 2 ? bestLec : matLecturas[0];
      };

      const validLetters: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
      const coveredSubjectsFromCatalog = new Set<string>();

      const mapRetoRowToCanonical = (
        row: any,
        subName: string,
        matchedReading: any | null,
        inherited?: { tip?: string; rule?: string; analogy?: string }
      ): QuestionCanonical | null => {
        const rawOpts = Array.isArray(row.opciones) ? row.opciones : [];
        const mappedOptions: QuestionOption[] = rawOpts.slice(0, 4).map((opt: any, idx: number) => {
          const letter = String(opt.id || opt.letra || validLetters[idx] || 'A').toUpperCase();
          return {
            id: `${row.id}-opt-${letter}`,
            label: letter,
            textLatex: String(opt.texto || opt.text || opt.texto_latex || ''),
            isCorrect: letter === String(row.opcion_correcta || 'A').toUpperCase(),
            explanationLatex:
              letter === String(row.opcion_correcta || 'A').toUpperCase()
                ? String(row.solucion_paso_a_paso || inherited?.rule || row.regla_de_oro || '')
                : String(row.trampa_tipica || '')
          };
        });
        if (mappedOptions.length < 2) return null;

        return {
          id: String(row.id),
          institutionId: career.id,
          careerId: career.id,
          subjectCode: String(row.materia_id),
          subjectName: subName,
          topic: String(row.titulo || subName),
          conceptFamilyId: String(row.familia_concepto_id || row.id),
          difficultyLevel: row.dificultad === 'BASICO' ? 2 : row.dificultad === 'AVANZADO' ? 4 : 3,
          estimatedSeconds: 90,
          questionLatex: String(row.enunciado_problema || ''),
          options: mappedOptions,
          trapAnalysis: row.trampa_tipica ? String(row.trampa_tipica) : undefined,
          stepByStepSolution: row.solucion_paso_a_paso ? String(row.solucion_paso_a_paso) : undefined,
          examTip: inherited?.tip || (row.tip_examen ? String(row.tip_examen) : undefined),
          mashalAnalogy: inherited?.analogy || (row.analogia_mashal ? String(row.analogia_mashal) : undefined),
          goldenRule: inherited?.rule || (row.regla_de_oro ? String(row.regla_de_oro) : undefined),
          readingId: matchedReading?.id ? String(matchedReading.id) : undefined,
          readingTitle: matchedReading?.titulo ? String(matchedReading.titulo) : undefined,
          readingContentMarkdown: matchedReading?._resolvedContent || undefined,
          readingSource: matchedReading?.autor_o_fuente ? String(matchedReading.autor_o_fuente) : undefined,
          readingPage: matchedReading?.pagina_referencia ? String(matchedReading.pagina_referencia) : undefined
        };
      };

      // 1. Agrupar catalogo_retos_socraticos por familia_concepto_id:
      //    orden 1 = Problema del Paso 1 | orden 2..5 = Ejercicios Gemelos del Paso 4 (mismo Tip)
      const retosByFamily = new Map<string, any[]>();
      for (const row of retosRows) {
        const famKey = String(row.familia_concepto_id || row.id);
        const arr = retosByFamily.get(famKey) || [];
        arr.push(row);
        retosByFamily.set(famKey, arr);
      }

      for (const [familyId, familyRows] of retosByFamily.entries()) {
        const sortedRows = [...familyRows].sort(
          (a, b) => (Number(a.orden_en_familia) || 1) - (Number(b.orden_en_familia) || 1)
        );
        const primaryRow = sortedRows.find(r => Number(r.orden_en_familia) === 1) || sortedRows[0];
        const sub = subjectMap.get(primaryRow.materia_id);
        const subName = sub?.name || String(primaryRow.materia_id);
        const weight = sub?.weightPercentage || 25;

        const matchedReading = resolveReadingForRetoRow(primaryRow);
        const unifiedTip = primaryRow.tip_examen ? String(primaryRow.tip_examen) : undefined;
        const unifiedRule = primaryRow.regla_de_oro ? String(primaryRow.regla_de_oro) : undefined;
        const unifiedAnalogy = primaryRow.analogia_mashal ? String(primaryRow.analogia_mashal) : undefined;

        const qPrimary = mapRetoRowToCanonical(primaryRow, subName, matchedReading, {
          tip: unifiedTip,
          rule: unifiedRule,
          analogy: unifiedAnalogy
        });
        if (!qPrimary) continue;

        coveredSubjectsFromCatalog.add(String(primaryRow.materia_id));

        // Mapear gemelos de la MISMA familia (heredando el mismo Tip y Regla de Oro)
        const twinCanonicals: QuestionCanonical[] = [];
        for (const siblingRow of sortedRows) {
          if (siblingRow.id === primaryRow.id) continue;
          const sibReading = resolveReadingForRetoRow(siblingRow) || matchedReading;
          const mappedSibling = mapRetoRowToCanonical(siblingRow, subName, sibReading, {
            tip: unifiedTip,
            rule: unifiedRule,
            analogy: unifiedAnalogy
          });
          if (mappedSibling) {
            twinCanonicals.push(mappedSibling);
          }
        }

        // Si en preguntas_banco_canonico hay variantes adicionales de la misma familia, sumarlas como gemelos
        for (const pRow of preguntasRows) {
          if (String(pRow.familia_concepto_id || '') !== familyId) continue;
          if (String(pRow.id) === String(primaryRow.id)) continue;
          const rawOpts = Array.isArray(pRow.opciones_pregunta) ? pRow.opciones_pregunta : [];
          if (rawOpts.length < 2) continue;
          if (twinCanonicals.some(t => t.id === String(pRow.id))) continue;

          const sortedOpts = [...rawOpts]
            .sort((a, b) => String(a.letra || '').localeCompare(String(b.letra || '')))
            .slice(0, 4);
          const lecRaw = Array.isArray(pRow.lecturas_base) ? pRow.lecturas_base[0] : pRow.lecturas_base;
          const rTitle = lecRaw?.titulo ? String(lecRaw.titulo) : matchedReading?.titulo;
          const rContent = lecRaw
            ? resolveRealReadingContent(rTitle || '', lecRaw.contenido_markdown)
            : matchedReading?._resolvedContent;
          const difNum = Number(pRow.dificultad) || 3;
          const validDif: 1 | 2 | 3 | 4 | 5 = difNum >= 1 && difNum <= 5 ? (difNum as 1 | 2 | 3 | 4 | 5) : 3;

          twinCanonicals.push({
            id: String(pRow.id),
            institutionId: career.id,
            careerId: career.id,
            subjectCode: String(primaryRow.materia_id),
            subjectName: subName,
            topic: pRow.temas_materia?.nombre || subName,
            conceptFamilyId: familyId,
            difficultyLevel: validDif,
            estimatedSeconds: Number(pRow.tiempo_estimado_segundos) || 90,
            questionLatex: String(pRow.pregunta_latex || ''),
            diagramImageUrl: pRow.imagen_url ? String(pRow.imagen_url) : undefined,
            trapAnalysis: pRow.analisis_trampa ? String(pRow.analisis_trampa) : undefined,
            stepByStepSolution: pRow.solucion_paso_a_paso ? String(pRow.solucion_paso_a_paso) : undefined,
            examTip: unifiedTip,
            mashalAnalogy: unifiedAnalogy,
            goldenRule: unifiedRule,
            readingId: pRow.lectura_id ? String(pRow.lectura_id) : matchedReading?.id,
            readingTitle: rTitle,
            readingContentMarkdown: rContent || undefined,
            readingSource: lecRaw?.autor_o_fuente || matchedReading?.autor_o_fuente,
            readingPage: lecRaw?.pagina_referencia || matchedReading?.pagina_referencia,
            options: sortedOpts.map((opt: any, idx: number) => ({
              id: String(opt.id || `${pRow.id}-${validLetters[idx] || 'A'}`),
              label: String(opt.letra || validLetters[idx] || 'A'),
              textLatex: String(opt.texto_latex || ''),
              isCorrect: Boolean(opt.es_correcta),
              explanationLatex: opt.explicacion_latex ? String(opt.explicacion_latex) : undefined
            }))
          });
        }

        DB_FAMILY_TWINS_CACHE.set(familyId, twinCanonicals);

        const challengeId = String(primaryRow.id);
        const priorityLevel: 'CRITICA' | 'INTERMEDIA' | 'MANTENIMIENTO' =
          weight >= 30 ? 'CRITICA' : weight >= 20 ? 'INTERMEDIA' : 'MANTENIMIENTO';

        challenges.push({
          id: challengeId,
          familyConceptId: familyId,
          variantIndex: 1,
          weekNumber: Math.min(8, Math.floor((globalOrder - 1) / 6) + 1),
          orderIndex: globalOrder,
          title: String(primaryRow.titulo || `Reto de ${subName}`)
            .replace(/\bReto\s+Mashal\s*:/gi, 'Reto:')
            .replace(/\bReto\s+Mashal\b/gi, 'Reto')
            .replace(/\bMashal\b/gi, '')
            .replace(/\s{2,}/g, ' ')
            .trim(),
          subjectCode: String(primaryRow.materia_id),
          subjectName: subName,
          priorityLevel,
          potentialPointsToRecover: Number(((weight / 100) * 4.5 + 1.2).toFixed(1)),
          status: savedCompletedIds.includes(challengeId) ? 'COMPLETADO' : 'PENDIENTE',
          estimatedMinutes: 5,
          microLessonSummaryLatex: String(unifiedRule || primaryRow.solucion_paso_a_paso || primaryRow.titulo || ''),
          keyTakeaway: String(unifiedRule || unifiedTip || ''),
          mashalAnalogia: unifiedAnalogy,
          trucoExamen: unifiedTip,
          questions: [qPrimary],
          verificationQuestion: twinCanonicals[0] || qPrimary
        });
        globalOrder++;
      }

      // 2. Para materias que aún no tengan filas en catalogo_retos_socraticos, construir retos
      // directamente desde preguntas_banco_canonico en Supabase (cero datos locales inventados)
      const bySubjectQuestions = new Map<string, any[]>();
      for (const row of preguntasRows) {
        const mid = String(row.materia_id);
        if (coveredSubjectsFromCatalog.has(mid)) continue;
        const list = bySubjectQuestions.get(mid) || [];
        list.push(row);
        bySubjectQuestions.set(mid, list);
      }

      career.subjectWeights.forEach(sub => {
        const rows = bySubjectQuestions.get(sub.subjectId) || [];
        if (rows.length === 0) return;

        const canonicalList: QuestionCanonical[] = [];
        for (const row of rows) {
          const rawOpts = Array.isArray(row.opciones_pregunta) ? row.opciones_pregunta : [];
          if (rawOpts.length < 2) continue;
          const sortedOpts = [...rawOpts]
            .sort((a, b) => String(a.letra || '').localeCompare(String(b.letra || '')))
            .slice(0, 4);

          const lecturaRaw = Array.isArray(row.lecturas_base) ? row.lecturas_base[0] : row.lecturas_base;
          const readingTitle = lecturaRaw?.titulo ? String(lecturaRaw.titulo) : undefined;
          const readingContentMarkdown = lecturaRaw
            ? resolveRealReadingContent(readingTitle || '', lecturaRaw.contenido_markdown)
            : undefined;
          const difNum = Number(row.dificultad) || 3;
          const validDif: 1 | 2 | 3 | 4 | 5 = difNum >= 1 && difNum <= 5 ? (difNum as 1 | 2 | 3 | 4 | 5) : 3;

          canonicalList.push({
            id: String(row.id),
            institutionId: career.id,
            careerId: career.id,
            subjectCode: sub.subjectId,
            subjectName: sub.name,
            topic: row.temas_materia?.nombre || sub.name,
            difficultyLevel: validDif,
            estimatedSeconds: Number(row.tiempo_estimado_segundos) || 90,
            questionLatex: String(row.pregunta_latex || ''),
            diagramImageUrl: row.imagen_url ? String(row.imagen_url) : undefined,
            trapAnalysis: row.analisis_trampa ? String(row.analisis_trampa) : undefined,
            stepByStepSolution: row.solucion_paso_a_paso ? String(row.solucion_paso_a_paso) : undefined,
            examTip: row.tip_examen ? String(row.tip_examen) : undefined,
            mashalAnalogy: row.analogia_mashal ? String(row.analogia_mashal) : undefined,
            goldenRule: row.regla_de_oro ? String(row.regla_de_oro) : undefined,
            bibliographicSource: row.fuente_bibliografica ? String(row.fuente_bibliografica) : undefined,
            readingId: row.lectura_id ? String(row.lectura_id) : lecturaRaw?.id ? String(lecturaRaw.id) : undefined,
            readingTitle,
            readingContentMarkdown: readingContentMarkdown || undefined,
            readingSource: lecturaRaw?.autor_o_fuente ? String(lecturaRaw.autor_o_fuente) : undefined,
            readingPage: lecturaRaw?.pagina_referencia ? String(lecturaRaw.pagina_referencia) : undefined,
            options: sortedOpts.map((opt: any, idx: number) => ({
              id: String(opt.id || `${row.id}-${validLetters[idx] || 'A'}`),
              label: String(opt.letra || validLetters[idx] || 'A'),
              textLatex: String(opt.texto_latex || ''),
              isCorrect: Boolean(opt.es_correcta),
              explanationLatex: opt.explicacion_latex ? String(opt.explicacion_latex) : undefined
            }))
          });
        }

        const priorityLevel: 'CRITICA' | 'INTERMEDIA' | 'MANTENIMIENTO' =
          sub.weightPercentage >= 30 ? 'CRITICA' : sub.weightPercentage >= 20 ? 'INTERMEDIA' : 'MANTENIMIENTO';

        const maxForSubject = Math.min(canonicalList.length, 12);
        for (let i = 0; i < maxForSubject; i++) {
          const qInitial = canonicalList[i];
          const qVerify = canonicalList[(i + 1) % canonicalList.length];
          const challengeId = `db-reto-${career.id}-${qInitial.id}`;

          challenges.push({
            id: challengeId,
            familyConceptId: qInitial.conceptFamilyId || qInitial.id,
            variantIndex: 1,
            weekNumber: Math.min(8, Math.floor((globalOrder - 1) / 6) + 1),
            orderIndex: globalOrder,
            title: `${qInitial.topic} • Reto #${i + 1}`,
            subjectCode: sub.subjectId,
            subjectName: sub.name,
            priorityLevel,
            potentialPointsToRecover: Number(((sub.weightPercentage / 100) * 4.5 + 1.2).toFixed(1)),
            status: savedCompletedIds.includes(challengeId) ? 'COMPLETADO' : 'PENDIENTE',
            estimatedMinutes: 5,
            microLessonSummaryLatex:
              qInitial.goldenRule ||
              qInitial.stepByStepSolution ||
              `Concepto clave de ${qInitial.topic}`,
            keyTakeaway:
              qInitial.examTip ||
              qInitial.goldenRule ||
              qInitial.trapAnalysis ||
              `Domina ${qInitial.topic} con precisión.`,
            mashalAnalogia: qInitial.mashalAnalogy,
            trucoExamen: qInitial.examTip || qInitial.trapAnalysis,
            questions: [qInitial],
            verificationQuestion: qVerify
          });
          globalOrder++;
        }
      });
    } catch (err) {
      console.warn('Error cargando retos desde Supabase:', err);
    }

    const completedChallenges = challenges.filter(c => c.status === 'COMPLETADO');
    const pointsRecovered = completedChallenges.reduce((sum, c) => sum + c.potentialPointsToRecover, 0);
    const baseSimulatedScore = career.historicalCutoffScore - 18.5;
    const currentSimulatedScore = Math.min(100, Number((baseSimulatedScore + pointsRecovered).toFixed(1)));
    const currentGap = Number((currentSimulatedScore - career.historicalCutoffScore).toFixed(1));
    const probability = 1 / (1 + Math.exp(-0.18 * currentGap));
    const admissionProbability = Math.min(99, Math.max(1, Math.round(probability * 100)));

    const dbRoadmap: StudentRoadmap = {
      careerId: career.id,
      careerName: career.careerName,
      historicalCutoffScore: career.historicalCutoffScore,
      currentSimulatedScore,
      currentGapScore: currentGap,
      admissionProbabilityPercentage: admissionProbability,
      totalChallenges: challenges.length,
      completedChallenges: completedChallenges.length,
      pointsRecoveredTotal: Number(pointsRecovered.toFixed(1)),
      challenges
    };

    DB_ROADMAP_CACHE.set(career.id, dbRoadmap);
    return dbRoadmap;
  }

  public static generateRoadmap(career: CareerAdmissionTarget): StudentRoadmap {
    if (supabaseWrapper.hasActiveConnection()) {
      const cached = DB_ROADMAP_CACHE.get(career.id);
      if (cached) {
        const completedIds = new Set(this.getCompletedChallengeIds());
        const refreshedChallenges = cached.challenges.map(ch => ({
          ...ch,
          status: completedIds.has(ch.id) ? ('COMPLETADO' as const) : ('PENDIENTE' as const)
        }));
        const completedCount = refreshedChallenges.filter(c => c.status === 'COMPLETADO').length;
        const pointsRecovered = refreshedChallenges
          .filter(c => c.status === 'COMPLETADO')
          .reduce((sum, c) => sum + c.potentialPointsToRecover, 0);
        return {
          ...cached,
          completedChallenges: completedCount,
          pointsRecoveredTotal: Number(pointsRecovered.toFixed(1)),
          challenges: refreshedChallenges
        };
      }
      // Mientras se hidrata desde Supabase, devolver estructura vacía limpia (no mostrar datos demo)
      return {
        careerId: career.id,
        careerName: career.careerName,
        historicalCutoffScore: career.historicalCutoffScore,
        currentSimulatedScore: Math.max(0, Number((career.historicalCutoffScore - 18.5).toFixed(1))),
        currentGapScore: -18.5,
        admissionProbabilityPercentage: 10,
        totalChallenges: 0,
        completedChallenges: 0,
        pointsRecoveredTotal: 0,
        challenges: []
      };
    }
    const savedCompletedIds = this.getCompletedChallengeIds();
    const isEsfmCareer = career.id.startsWith('esfm') || career.id.startsWith('ua-');
    const challenges: StudyChallenge[] = [];

    // Generamos 24 Retos Mashal (5 min c/u) distribuidos proporcionalmente en las materias oficiales de la carrera
    const totalTargetChallenges = 24;
    let globalOrder = 1;

    const historyTemplates: ReadonlyArray<MashalPedagogicalTemplate> = [
      {
        titlePrefix: 'Independencia de Bolivia, Acta de 1825 y Soberanía',
        analogia: 'Los tratados y batallas fundacionales son como los cimientos cronológicos de un edificio: primero ocurrieron las victorias militares de 1824 (Junín en agosto y Ayacucho en diciembre) y recién sobre ellas se levantó la Asamblea Deliberante de 1825.',
        truco: 'Ubica siempre la línea temporal: Junín (6 ago 1824) → Ayacucho (9 dic 1824) → Decreto del 9 de febrero de 1825 (Sucre) → Acta de Independencia (6 ago 1825).',
        microLesson: 'El Acta de Independencia del $6\\text{ de agosto de }1825$ en Chuquisaca consagró la soberanía republicana bajo el principio jurídico colonial del *Uti Possidetis Juris* de $1810$.',
        keyTakeaway: 'No confundas el Decreto del 9 de febrero de 1825 (convocatoria a Asamblea por Sucre) con la firma del Acta del 6 de agosto de 1825.'
      },
      {
        titlePrefix: 'Conflictos Internacionales, Tratados y Geopolítica de Bolivia',
        analogia: 'Cada guerra internacional en la historia boliviana estuvo ligada a un recurso natural estratégico distinto: salitre y guano en el Pacífico (1879), goma/caucho en el Acre (1899-1903) y petróleo/salida fluvial en el Chaco (1932-1935).',
        truco: 'Asocia recurso + tratado definitivo: Pacífico = Salitre → Tratado de 1904; Acre = Goma → Tratado de Petrópolis (1903); Chaco = Petróleo → Tratado de Paz de 1938.',
        microLesson: 'Cronología de tratados limítrofes clave: **Petrópolis** ($1903$, Brasil), **Paz y Amistad** ($1904$, Chile) y **Paz, Amistad y Límites** ($1938$, Paraguay).',
        keyTakeaway: 'Si el distractor cruza el Tratado de 1904 con el Acre o Petrópolis con Chile, táchalo en el acto.'
      },
      {
        titlePrefix: 'Constitución Política del Estado, Órganos del Poder Público y Cívica',
        analogia: 'Los 4 Órganos del Estado funcionan como cuatro pilares independientes que se equilibran entre sí: ninguno puede concentrar las funciones de legislar, gobernar, juzgar y administrar elecciones al mismo tiempo.',
        truco: 'En Bolivia existen 4 Órganos (Ejecutivo, Legislativo, Judicial y Electoral). Si una opción menciona "3 Poderes clásicos" excluyendo al Órgano Electoral, es distractor.',
        microLesson: 'Según el Art. 12 de la CPE, el Estado organiza y estructura su poder público a través de los órganos **Legislativo, Ejecutivo, Judicial y Electoral**, basados en independencia, separación y coordinación.',
        keyTakeaway: 'Asamblea Legislativa Plurinacional = única con facultad de aprobar y sancionar leyes nacionales (Cámara de Diputados: 130 miembros; Senadores: 36).'
      }
    ];

    career.subjectWeights.forEach((sub, subIdx) => {
      const catKey = this.resolveTemplateCategory(sub.subjectId, sub.name);
      const templates =
        catKey === 'his_bol'
          ? historyTemplates
          : SUBJECT_MASHAL_TEMPLATES[catKey] || SUBJECT_MASHAL_TEMPLATES['verbal'];

      const pool = QuestionBankService.getQuestionsForSubject(sub.subjectId, sub.name, isEsfmCareer);

      // Cantidad de retos para esta materia según su peso oficial (mínimo 3 retos por materia)
      const countForSubject = Math.max(
        3,
        Math.round((sub.weightPercentage / 100) * totalTargetChallenges)
      );

      const priorityLevel: 'CRITICA' | 'INTERMEDIA' | 'MANTENIMIENTO' =
        sub.weightPercentage >= 30
          ? 'CRITICA'
          : sub.weightPercentage >= 20
          ? 'INTERMEDIA'
          : 'MANTENIMIENTO';

      for (let i = 0; i < countForSubject; i++) {
        const template = templates[i % templates.length];
        const qInitialDrill = pool[(i * 2 + subIdx) % pool.length];
        const qVerifyDrill = pool[(i * 2 + 1 + subIdx) % pool.length];

        const qInitial = qInitialDrill
          ? this.convertDrillToCanonical(qInitialDrill, career.id, sub.subjectId, sub.name)
          : GOLDEN_SEED_QUESTIONS[i % GOLDEN_SEED_QUESTIONS.length];

        const qVerify = qVerifyDrill
          ? this.convertDrillToCanonical(qVerifyDrill, career.id, sub.subjectId, sub.name)
          : GOLDEN_SEED_QUESTIONS[(i + 4) % GOLDEN_SEED_QUESTIONS.length];

        const challengeId = `mashal-${career.id}-${sub.subjectId}-${i + 1}`;
        const familyConceptId = `${sub.subjectId}_${catKey}_c${(i % templates.length) + 1}`;
        const weekNum = Math.min(8, Math.floor((globalOrder - 1) / 6) + 1);
        const topicSuffix = qInitialDrill?.topic ? ` • ${qInitialDrill.topic}` : ` (Nivel ${i + 1})`;

        challenges.push({
          id: challengeId,
          familyConceptId,
          variantIndex: 1,
          weekNumber: weekNum,
          orderIndex: globalOrder,
          title: `${template.titlePrefix}${topicSuffix}`,
          subjectCode: sub.subjectId,
          subjectName: sub.name,
          priorityLevel,
          potentialPointsToRecover: Number(((sub.weightPercentage / 100) * 4.5 + 1.2).toFixed(1)),
          status: savedCompletedIds.includes(challengeId) ? 'COMPLETADO' : 'PENDIENTE',
          estimatedMinutes: 5, // Regla oficial del Plan: Cada Reto Mashal = 5 minutos
          microLessonSummaryLatex: template.microLesson,
          keyTakeaway: template.keyTakeaway,
          mashalAnalogia: template.analogia,
          trucoExamen: template.truco,
          questions: [qInitial],
          verificationQuestion: qVerify
        });

        globalOrder++;
      }
    });

    // Cálculo dinámico de puntos recuperados
    const completedChallenges = challenges.filter((c) => c.status === 'COMPLETADO');
    const pointsRecovered = completedChallenges.reduce((sum, c) => sum + c.potentialPointsToRecover, 0);

    // Puntaje base de diagnóstico simulado
    const baseSimulatedScore = career.historicalCutoffScore - 18.5;
    const currentSimulatedScore = Math.min(100, Number((baseSimulatedScore + pointsRecovered).toFixed(1)));
    const currentGap = Number((currentSimulatedScore - career.historicalCutoffScore).toFixed(1));

    // Probabilidad sigmoidal dinámica
    const k = 0.18;
    const probability = 1 / (1 + Math.exp(-k * currentGap));
    const admissionProbability = Math.min(99, Math.max(1, Math.round(probability * 100)));

    return {
      careerId: career.id,
      careerName: career.careerName,
      historicalCutoffScore: career.historicalCutoffScore,
      currentSimulatedScore,
      currentGapScore: currentGap,
      admissionProbabilityPercentage: admissionProbability,
      totalChallenges: challenges.length,
      completedChallenges: completedChallenges.length,
      pointsRecoveredTotal: Number(pointsRecovered.toFixed(1)),
      challenges
    };
  }

  public static markChallengeCompleted(
    challengeId: string,
    meta?: { readonly careerId?: string; readonly subjectId?: string }
  ): void {
    const currentIds = this.getCompletedChallengeIds();
    if (!currentIds.includes(challengeId)) {
      currentIds.push(challengeId);
      try {
        localStorage.setItem(scopedUserKey(ROADMAP_STORAGE_KEY), JSON.stringify(currentIds));
      } catch {
        // ignore quota errors
      }
    }
    const nowIso = new Date().toISOString();
    const dates = this.getCompletedChallengeDates();
    dates[challengeId] = nowIso;
    try {
      localStorage.setItem(scopedUserKey(ROADMAP_DATES_STORAGE_KEY), JSON.stringify(dates));
    } catch {
      // ignore quota errors
    }

    const cloudUserId = getActiveCloudUserId();
    if (supabaseWrapper.hasActiveConnection() && cloudUserId) {
      const client = supabaseWrapper.getClient();
      if (client) {
        client
          .from('retos_socraticos_progreso')
          .upsert(
            {
              usuario_id: cloudUserId,
              reto_id: challengeId,
              ciclo_entrenamiento: 1,
              materia_id: meta?.subjectId || null,
              carrera_id: meta?.careerId || null,
              fase_1_problema_respondido: true,
              fase_2_solucion_revisada: true,
              fase_3_tip_examen_leido: true,
              fase_5_dominio_comprobado: true,
              calificacion: 100,
              completado: true,
              fecha_completado: nowIso
            },
            { onConflict: 'usuario_id,reto_id,ciclo_entrenamiento' }
          )
          .then(({ error }) => {
            if (error) {
              console.warn('Sync cloud de reto completado en espera:', error.message);
            }
          });
      }
    }
  }

  public static async hydrateCompletedChallengesFromDb(): Promise<void> {
    const cloudUserId = getActiveCloudUserId();
    if (!supabaseWrapper.hasActiveConnection() || !cloudUserId) return;
    const client = supabaseWrapper.getClient();
    if (!client) return;

    try {
      const { data, error } = await client
        .from('retos_socraticos_progreso')
        .select('reto_id, fecha_completado')
        .eq('usuario_id', cloudUserId)
        .eq('completado', true);

      if (error || !Array.isArray(data) || data.length === 0) return;

      const idsSet = new Set(this.getCompletedChallengeIds());
      const dates = { ...this.getCompletedChallengeDates() };
      for (const row of data) {
        const id = String(row.reto_id || '').trim();
        if (!id) continue;
        idsSet.add(id);
        if (row.fecha_completado && !dates[id]) {
          dates[id] = String(row.fecha_completado);
        }
      }
      try {
        localStorage.setItem(scopedUserKey(ROADMAP_STORAGE_KEY), JSON.stringify(Array.from(idsSet)));
        localStorage.setItem(scopedUserKey(ROADMAP_DATES_STORAGE_KEY), JSON.stringify(dates));
      } catch {
        // ignore quota errors
      }
    } catch {
      // fallback local
    }
  }

  public static getCompletedChallengeDates(): Record<string, string> {
    try {
      const raw = localStorage.getItem(scopedUserKey(ROADMAP_DATES_STORAGE_KEY));
      if (!raw) return {};
      return JSON.parse(raw);
    } catch {
      return {};
    }
  }

  public static getCompletedChallengeIds(): string[] {
    try {
      const raw = localStorage.getItem(scopedUserKey(ROADMAP_STORAGE_KEY));
      if (!raw) return [];
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }

  public static resetProgress(): void {
    localStorage.removeItem(scopedUserKey(ROADMAP_STORAGE_KEY));
    localStorage.removeItem(scopedUserKey(ROADMAP_DATES_STORAGE_KEY));
  }

  /**
   * Retorna una Cápsula Mashal (Analogía + Truco de Examen) específica para una materia,
   * utilizada como rescate pedagógico en los Micro-Simulacros de 1 sola materia.
   */
  public static getMashalCapsuleForSubject(
    subjectId: string,
    subjectName: string = 'Materia'
  ): { readonly analogia: string; readonly truco: string } {
    const key = `${subjectId} ${subjectName}`.toLowerCase();

    if (key.includes('bio') || key.includes('anat') || key.includes('salud')) {
      return {
        analogia: 'Piensa en la célula como una ciudad amurallada: la membrana es la aduana selectiva, el núcleo es la alcaldía con los planos (ADN) y las mitocondrias son las centrales eléctricas.',
        truco: 'En preguntas de fisiología o biología celular, ubica primero DÓNDE ocurre el proceso (citosol vs. mitocondria vs. núcleo) para descartar la mitad de las opciones.'
      };
    }
    if (key.includes('qui')) {
      return {
        analogia: 'La estequiometría es como una receta de cocina exacta: si la ecuación dice 2 panes + 1 queso = 1 sándwich, el ingrediente que se acaba primero (reactivo limitante) detiene toda la producción.',
        truco: 'Verifica siempre que la ecuación esté balanceada y que las temperaturas en gases estén en Kelvin (K = °C + 273) antes de calcular.'
      };
    }
    if (key.includes('fis')) {
      return {
        analogia: 'Las leyes de fuerzas son como un tira y afloja en equilibrio: si un cuerpo se mueve a velocidad constante sin acelerar, ambos equipos están jalando exactamente con la misma fuerza neta (∑F = 0).',
        truco: 'Lee con lupa las palabras "parte del reposo" (v₀ = 0) y "velocidad constante" (a = 0): definen la fórmula correcta al instante.'
      };
    }
    if (key.includes('mat') || key.includes('log')) {
      return {
        analogia: 'Una ecuación con restricciones es como un puente con peso máximo: puedes calcular un resultado algebraico, pero si no cumple el dominio real (ej. dividir por cero o raíz negativa), el puente colapsa y esa solución se descarta.',
        truco: 'Antes de marcar tu respuesta en álgebra o logaritmos, reemplaza el valor hallado en la expresión original por 3 segundos para cazar raíces extrañas.'
      };
    }
    if (key.includes('ley') || key.includes('070') || key.includes('civ') || key.includes('hist') || key.includes('coyunt')) {
      return {
        analogia: 'La Constitución y la Ley 070 funcionan como el reglamento mayor de una casa común: ninguna norma secundaria o práctica individualista puede contradecir su principio sociocomunitario, laico y descolonizador.',
        truco: 'Descarta opciones con términos absolutos del modelo antiguo ("educación memorística", "exclusión", "religión única oficial").'
      };
    }
    return {
      analogia: 'Comprender un texto o concepto es como mirar huellas en el camino: quédate con lo que las evidencias realmente prueban sin inventar historias que el enunciado no respalda.',
      truco: 'Elimina primero las opciones extremas ("siempre", "nunca", "jamás") y compara las dos restantes palabra por palabra contra el enunciado.'
    };
  }
}
