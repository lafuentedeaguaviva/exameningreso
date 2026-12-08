import { StudyToolId } from '../domain/services/studyToolsRegistryService';

export interface PocketFormulaCard {
  readonly id: string;
  readonly category: string;
  readonly title: string;
  readonly formulaLatex: string;
  readonly examTip: string;
  readonly svgRecipe?: string;
}

export interface PocketBlitzQuestion {
  readonly id: string;
  readonly category: string;
  readonly prompt: string;
  readonly answerLatex: string;
  readonly explanation: string;
}

export interface PocketToolDataset {
  readonly id: Exclude<StudyToolId, 'PERIODIC_TABLE' | 'ANATOMY_ATLAS'>;
  readonly headerTitle: string;
  readonly headerSubtitle: string;
  readonly accentBgClass: string;
  readonly supportsPhysicsConverter?: boolean;
  readonly cards: ReadonlyArray<PocketFormulaCard>;
  readonly blitzQuestions: ReadonlyArray<PocketBlitzQuestion>;
}

export const POCKET_STUDY_TOOLS_DATA: Record<
  Exclude<StudyToolId, 'PERIODIC_TABLE' | 'ANATOMY_ATLAS'>,
  PocketToolDataset
> = {
  PHYSICS_FORMULAS: {
    id: 'PHYSICS_FORMULAS',
    headerTitle: 'Formulario Completo de Física (Bolivia) + Conversor',
    headerSubtitle: 'Vectores, Cinemática, Estática, Dinámica, Fluidos, Calor, Electricidad y Óptica',
    accentBgClass: 'bg-amber-500/15 border-amber-500/30 text-amber-700 dark:text-amber-300',
    supportsPhysicsConverter: true,
    cards: [
      {
        id: 'fis-vectores',
        category: 'VECTORES',
        title: 'Descomposición y Resultante de Vectores',
        formulaLatex: 'F_x = F\\cos\\theta,\\; F_y = F\\sin\\theta \\quad ; \\quad R = \\sqrt{A^2 + B^2 + 2AB\\cos\\alpha}',
        examTip: 'Si dos vectores son perpendiculares ($90^\\circ$), $\\cos 90^\\circ = 0$ y queda Pitágoras puro: $R = \\sqrt{A^2 + B^2}$.',
        svgRecipe: 'svg://vector-2d?fx=4&fy=3&label=R%3D5+N'
      },
      {
        id: 'fis-mru-mruv',
        category: 'CINEMÁTICA',
        title: 'MRU y MRUV (Ecuaciones Fundamentales)',
        formulaLatex: 'd = v t \\quad ; \\quad v_f = v_0 \\pm a t \\quad ; \\quad d = v_0 t \\pm \\frac{1}{2}at^2 \\quad ; \\quad v_f^2 = v_0^2 \\pm 2 a d',
        examTip: 'Si el problema NO menciona el tiempo, usa de inmediato la ecuación sin tiempo ($v_f^2 = v_0^2 \\pm 2ad$).'
      },
      {
        id: 'fis-caida-parabolico',
        category: 'CAÍDA LIBRE Y PROYECTILES',
        title: 'Proyectiles y Caída Libre ($g = 10\\text{ m/s}^2$)',
        formulaLatex: 't_{\\text{sub}} = \\frac{v_0 \\sin\\theta}{g} \\quad ; \\quad h_{\\text{máx}} = \\frac{(v_0 \\sin\\theta)^2}{2g} \\quad ; \\quad R = \\frac{v_0^2 \\sin(2\\theta)}{g}',
        examTip: 'En el punto más alto $v_y = 0$, pero $v_x = v_0\\cos\\theta$ se mantiene constante. A $45^\\circ$ el alcance $R$ es máximo.',
        svgRecipe: 'svg://projectile-motion?v0=20+m%2Fs&angle=45&h=h_max'
      },
      {
        id: 'fis-mcu',
        category: 'MOVIMIENTO CIRCULAR (MCU)',
        title: 'Velocidad Angular, Tangencial y Centrípeta',
        formulaLatex: '\\omega = \\frac{2\\pi}{T} = 2\\pi f \\quad ; \\quad v = \\omega R \\quad ; \\quad a_c = \\frac{v^2}{R} = \\omega^2 R',
        examTip: 'En poleas unidas por correa tienen la misma velocidad tangencial ($v_1 = v_2$); si comparten eje tienen la misma $\\omega$.'
      },
      {
        id: 'fis-estatica-torque',
        category: 'ESTÁTICA Y EQUILIBRIO',
        title: 'Equilibrio, Rozamiento y Torque (Momento)',
        formulaLatex: '\\sum F = 0 \\quad ; \\quad \\sum \\tau = 0 \\quad ; \\quad \\tau = F \\cdot d \\cdot \\sin\\theta \\quad ; \\quad f_r = \\mu \\cdot N',
        examTip: 'Elige el punto de pivote donde concurran más fuerzas desconocidas para anular su torque ($d = 0$) y despejar directo.'
      },
      {
        id: 'fis-newton-plano',
        category: 'DINÁMICA',
        title: 'Segunda Ley de Newton y Plano Inclinado',
        formulaLatex: '\\sum F = m \\cdot a \\qquad ; \\qquad P_x = m g \\sin\\theta \\qquad ; \\qquad N = m g \\cos\\theta',
        examTip: 'En plano inclinado: el seno ($\\sin\\theta$) desliza paralelo al plano; el coseno ($\\cos\\theta$) presiona perpendicular (Normal).',
        svgRecipe: 'svg://inclined-plane?angle=30&mass=5+kg&f=F'
      },
      {
        id: 'fis-energia',
        category: 'TRABAJO Y ENERGÍA',
        title: 'Trabajo, Energía Mecánica y Potencia',
        formulaLatex: 'W = F d \\cos\\theta \\quad ; \\quad E_c = \\frac{1}{2} m v^2 \\quad ; \\quad E_p = m g h \\quad ; \\quad P = \\frac{W}{t} = F v',
        examTip: 'Sin rozamiento, $E_c + E_p = \\text{cte}$: la masa $m$ se cancela y $v = \\sqrt{2gh}$ directo.'
      },
      {
        id: 'fis-hidrostatica',
        category: 'HIDROSTÁTICA Y FLUIDOS',
        title: 'Presión, Pascal y Empuje de Arquímedes',
        formulaLatex: '\\rho = \\frac{m}{V} \\quad ; \\quad P = \\rho g h \\quad ; \\quad \\frac{F_1}{A_1} = \\frac{F_2}{A_2} \\quad ; \\quad E = \\rho_{\\text{líq}} \\cdot g \\cdot V_{\\text{sum}}',
        examTip: 'El empuje $E$ depende de la densidad del LÍQUIDO (agua $= 1000\\text{ kg/m}^3$) y del volumen SUMERGIDO, no del peso del cuerpo.'
      },
      {
        id: 'fis-calorimetria',
        category: 'CALOR Y TERMODINÁMICA',
        title: 'Calor Sensible, Latente y Escalas Térmicas',
        formulaLatex: 'Q = m c \\Delta T \\quad ; \\quad Q = m L \\quad ; \\quad K = {}^\\circ\\text{C} + 273 \\quad ; \\quad \\frac{C}{5} = \\frac{F - 32}{9}',
        examTip: 'Agua: $c = 1\\text{ cal/(g}\\cdot{}^\\circ\\text{C)}$, $L_{\\text{fusión}} = 80\\text{ cal/g}$, $L_{\\text{vapor}} = 540\\text{ cal/g}$. En mezclas: $Q_{\\text{ganado}} + Q_{\\text{perdido}} = 0$.'
      },
      {
        id: 'fis-electrostatica',
        category: 'ELECTROSTÁTICA',
        title: 'Ley de Coulomb y Campo Eléctrico',
        formulaLatex: 'F = k \\frac{|q_1 q_2|}{r^2} \\quad ; \\quad E = \\frac{F}{q} = k \\frac{|Q|}{r^2} \\quad (k = 9\\times 10^9\\,\\frac{\\text{N}\\cdot\\text{m}^2}{\\text{C}^2})',
        examTip: 'Si duplicas la distancia $r$, la fuerza $F$ cae a la CUARTA parte ($1/4$) por el cuadrado en el denominador.'
      },
      {
        id: 'fis-ohm',
        category: 'ELECTRICIDAD',
        title: 'Ley de Ohm, Serie/Paralelo y Potencia',
        formulaLatex: 'V = I R \\quad ; \\quad R_{\\text{serie}} = R_1+R_2 \\quad ; \\quad \\frac{1}{R_{\\text{par}}} = \\frac{1}{R_1}+\\frac{1}{R_2} \\quad ; \\quad P = V I',
        examTip: 'Para 2 resistencias en paralelo usa el atajo: $R_{\\text{eq}} = \\frac{R_1 \\cdot R_2}{R_1 + R_2}$. En serie $I$ es igual; en paralelo $V$ es igual.',
        svgRecipe: 'svg://ohm-circuit?v=12+V&r=4+%CE%A9&i=I+%3D+3+A'
      },
      {
        id: 'fis-optica-ondas',
        category: 'ONDAS Y ÓPTICA',
        title: 'Ecuación de Onda, Refracción y Lentes',
        formulaLatex: 'v = \\lambda f \\quad ; \\quad n = \\frac{c}{v} \\quad ; \\quad n_1\\sin\\theta_1 = n_2\\sin\\theta_2 \\quad ; \\quad \\frac{1}{f} = \\frac{1}{d_o} + \\frac{1}{d_i}',
        examTip: 'Velocidad de la luz en el vacío: $c = 3\\times 10^8\\text{ m/s}$. Al cambiar de medio, la frecuencia $f$ NO cambia.'
      },
      {
        id: 'fis-prefijos',
        category: 'UNIDADES SI',
        title: 'Conversión Rápida y Constantes SI',
        formulaLatex: '1\\text{ m/s} = 3.6\\text{ km/h} \\quad ; \\quad \\text{k}=10^3,\\; \\text{m}=10^{-3},\\; \\mu=10^{-6},\\; \\text{n}=10^{-9}',
        examTip: 'De km/h a m/s divide entre $3.6$ ($36\\text{ km/h}=10\\text{ m/s}$, $72\\text{ km/h}=20\\text{ m/s}$, $108\\text{ km/h}=30\\text{ m/s}$).'
      }
    ],
    blitzQuestions: [
      {
        id: 'bf-0',
        category: 'VECTORES',
        prompt: 'Dos fuerzas perpendiculares miden $6\\text{ N}$ y $8\\text{ N}$. ¿Cuánto vale su resultante?',
        answerLatex: '$R = \\sqrt{6^2 + 8^2} = 10\\text{ N}$',
        explanation: 'A $90^\\circ$ se aplica Pitágoras puro (múltiplo de 3-4-5).'
      },
      {
        id: 'bf-1',
        category: 'UNIDADES SI',
        prompt: '¿A cuántos m/s equivalen 72 km/h sin calculadora?',
        answerLatex: '$20\\text{ m/s}$',
        explanation: 'Divide entre 3.6: $72 / 3.6 = 20\\text{ m/s}$.'
      },
      {
        id: 'bf-2',
        category: 'CAÍDA LIBRE Y PROYECTILES',
        prompt: 'Si un cuerpo cae desde el reposo durante 3 s ($g = 10\\text{ m/s}^2$), ¿qué altura recorrió?',
        answerLatex: '$h = \\frac{1}{2}(10)(3^2) = 45\\text{ m}$',
        explanation: 'Con $v_0=0$, $h = 5t^2 = 5(9) = 45\\text{ m}$.'
      },
      {
        id: 'bf-3',
        category: 'DINÁMICA',
        prompt: '¿Qué componente del peso desliza un bloque por un plano inclinado de ángulo $\\theta$?',
        answerLatex: '$P_x = m g \\sin\\theta$',
        explanation: 'Seno desliza paralelo al plano; coseno va hacia la normal.'
      },
      {
        id: 'bf-4',
        category: 'ELECTRICIDAD',
        prompt: '¿Cuál es la resistencia equivalente de dos resistencias de $6\\,\\Omega$ y $3\\,\\Omega$ en paralelo?',
        answerLatex: '$R_{\\text{eq}} = \\frac{6 \\times 3}{6 + 3} = 2\\,\\Omega$',
        explanation: 'En paralelo la equivalente siempre es menor que la resistencia más pequeña.'
      },
      {
        id: 'bf-5',
        category: 'CINEMÁTICA',
        prompt: '¿Qué ecuación del MRUV se usa cuando el enunciado NO da el tiempo?',
        answerLatex: '$v_f^2 = v_0^2 \\pm 2 a d$',
        explanation: 'Es la ecuación independiente del tiempo.'
      },
      {
        id: 'bf-6',
        category: 'TRABAJO Y ENERGÍA',
        prompt: 'Sin rozamiento, ¿de qué depende la velocidad final al caer desde una altura $h$?',
        answerLatex: '$v = \\sqrt{2 g h}$ (no depende de la masa)',
        explanation: 'Al igualar $mgh = \\frac{1}{2}mv^2$, la masa $m$ se cancela.'
      },
      {
        id: 'bf-7',
        category: 'HIDROSTÁTICA Y FLUIDOS',
        prompt: '¿Qué presión hidrostática ejerce el agua ($\\rho = 1000\\text{ kg/m}^3$) a $5\\text{ m}$ de profundidad ($g=10$)?',
        answerLatex: '$P = 1000 \\times 10 \\times 5 = 50\\,000\\text{ Pa} = 50\\text{ kPa}$',
        explanation: 'Aplica $P = \\rho g h$.'
      },
      {
        id: 'bf-8',
        category: 'CALOR Y TERMODINÁMICA',
        prompt: '¿A cuántos Kelvin equivalen $27^\\circ\\text{C}$?',
        answerLatex: '$300\\text{ K}$',
        explanation: '$K = {}^\\circ\\text{C} + 273 = 27 + 273 = 300\\text{ K}$.'
      },
      {
        id: 'bf-9',
        category: 'ELECTROSTÁTICA',
        prompt: 'Si la distancia entre dos cargas eléctricas se duplica, ¿qué ocurre con la fuerza de Coulomb?',
        answerLatex: '$\\text{Se reduce a la cuarta parte } (F/4)$',
        explanation: 'Porque la fuerza es inversamente proporcional a $r^2$.'
      },
      {
        id: 'bf-10',
        category: 'ESTÁTICA Y EQUILIBRIO',
        prompt: 'Una fuerza de $10\\text{ N}$ actúa perpendicularmente a $0.5\\text{ m}$ del pivote. ¿Cuánto vale el torque?',
        answerLatex: '$\\tau = 10 \\times 0.5 = 5\\text{ N}\\cdot\\text{m}$',
        explanation: '$\\tau = F \\cdot d \\cdot \\sin 90^\\circ = 5\\text{ N}\\cdot\\text{m}$.'
      },
      {
        id: 'bf-11',
        category: 'ONDAS Y ÓPTICA',
        prompt: 'Cuando un rayo de luz pasa del aire al agua, ¿qué magnitud de la onda permanece constante?',
        answerLatex: '$\\text{La frecuencia } f$',
        explanation: 'Cambian la velocidad $v$ y la longitud de onda $\\lambda$, pero nunca la frecuencia $f$.'
      },
      {
        id: 'bf-12',
        category: 'MOVIMIENTO CIRCULAR (MCU)',
        prompt: 'Si una rueda gira a $\\omega = 4\\text{ rad/s}$ con radio $R = 0.5\\text{ m}$, ¿cuál es su velocidad tangencial?',
        answerLatex: '$v = \\omega R = 4 \\times 0.5 = 2\\text{ m/s}$',
        explanation: 'Relación lineal-angular: $v = \\omega R$.'
      }
    ]
  },

  MATH_TRIG: {
    id: 'MATH_TRIG',
    headerTitle: 'Trigonometría, Álgebra y Fórmulas 5s',
    headerSubtitle: 'Ángulos notables sin calculadora, productos notables y logaritmos',
    accentBgClass: 'bg-indigo-500/15 border-indigo-500/30 text-indigo-700 dark:text-indigo-300',
    cards: [
      {
        id: 'mat-trig-notables',
        category: 'TRIGONOMETRÍA',
        title: 'Ángulos Notables ($0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$)',
        formulaLatex: '\\sin: \\frac{\\sqrt{0}}{2},\\; \\frac{\\sqrt{1}}{2},\\; \\frac{\\sqrt{2}}{2},\\; \\frac{\\sqrt{3}}{2},\\; \\frac{\\sqrt{4}}{2}',
        examTip: 'Para el coseno ($\\cos$), escribe exactamente la misma fila al revés (de $\\sqrt{4}/2$ a $\\sqrt{0}/2$).',
        svgRecipe: 'svg://trig-circle?deg=60'
      },
      {
        id: 'mat-identidades',
        category: 'TRIGONOMETRÍA',
        title: 'Identidades Pitagóricas y Ángulo Doble',
        formulaLatex: '\\sin^2\\theta + \\cos^2\\theta = 1 \\quad ; \\quad \\sin(2\\theta) = 2\\sin\\theta\\cos\\theta',
        examTip: 'Divide $\\sin^2 + \\cos^2 = 1$ entre $\\cos^2$ para obtener $1 + \\tan^2\\theta = \\sec^2\\theta$ al instante.'
      },
      {
        id: 'mat-notables',
        category: 'ÁLGEBRA',
        title: 'Productos Notables y Cuadrática',
        formulaLatex: 'a^2 - b^2 = (a-b)(a+b) \\quad ; \\quad x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}',
        examTip: 'Suma de raíces: $x_1 + x_2 = -b/a$; Producto de raíces: $x_1 \\cdot x_2 = c/a$.'
      },
      {
        id: 'mat-log',
        category: 'LOGARITMOS',
        title: 'Propiedades de Logaritmos',
        formulaLatex: '\\log_b(xy) = \\log_b x + \\log_b y \\quad ; \\quad \\log_b(x^n) = n\\log_b x \\quad ; \\quad \\log_b b = 1',
        examTip: 'Recuerda siempre la definición: $\\log_b(N) = x \\iff b^x = N$ (con $N > 0$).'
      },
      {
        id: 'mat-pitagoras',
        category: 'GEOMETRÍA',
        title: 'Triángulos Pitagóricos Clásicos',
        formulaLatex: '(3, 4, 5) \\quad ; \\quad (5, 12, 13) \\quad ; \\quad (8, 15, 17)',
        examTip: 'Reconoce múltiplos de $(3,4,5)$ como $(6,8,10)$ o $(9,12,15)$ para ahorrar 40 segundos.',
        svgRecipe: 'svg://pitagoras?a=3+cm&b=4+cm&c=5+cm'
      }
    ],
    blitzQuestions: [
      {
        id: 'bm-1',
        category: 'TRIGONOMETRÍA',
        prompt: '¿Cuánto vale $\\sin(60^\\circ)$ y $\\cos(60^\\circ)$?',
        answerLatex: '$\\sin 60^\\circ = \\frac{\\sqrt{3}}{2},\\; \\cos 60^\\circ = \\frac{1}{2}$',
        explanation: 'Usa la regla $\\sqrt{0,1,2,3,4}/2$ para seno.'
      },
      {
        id: 'bm-2',
        category: 'ÁLGEBRA',
        prompt: 'En $x^2 - 7x + 12 = 0$, ¿cuánto valen la suma y el producto de sus raíces sin resolverla?',
        answerLatex: '$x_1 + x_2 = 7,\\; x_1 \\cdot x_2 = 12$',
        explanation: 'Suma $= -b/a = 7$; Producto $= c/a = 12$.'
      },
      {
        id: 'bm-3',
        category: 'LOGARITMOS',
        prompt: '¿Cuánto vale $\\log_2(32)$?',
        answerLatex: '$5$',
        explanation: 'Porque $2^5 = 32$.'
      },
      {
        id: 'bm-4',
        category: 'GEOMETRÍA',
        prompt: 'Si un triángulo rectángulo tiene catetos $6\\text{ cm}$ y $8\\text{ cm}$, ¿cuánto mide su hipotenusa?',
        answerLatex: '$10\\text{ cm}$',
        explanation: 'Es el doble del triángulo pitagórico clásico $(3, 4, 5)$.'
      }
    ]
  },

  LOGIC_SHORTCUTS: {
    id: 'LOGIC_SHORTCUTS',
    headerTitle: 'Atajos de Razonamiento Lógico (<60s)',
    headerSubtitle: 'Tácticas ESFM / ANAPOL / COLMIL para resolver sin calculadora',
    accentBgClass: 'bg-violet-500/15 border-violet-500/30 text-violet-700 dark:text-violet-300',
    cards: [
      {
        id: 'log-regla-inversa',
        category: 'PROPORCIONALIDAD',
        title: 'Regla de Tres Directa vs. Inversa',
        formulaLatex: '\\text{Directa: } \\frac{a}{b} = \\frac{c}{x} \\qquad \\mid \\qquad \\text{Inversa: } a \\cdot b = c \\cdot x',
        examTip: 'Pregúntate: si subo obreros/grifos, ¿bajan los días/horas? Si baja, es INVERSA (multiplica en línea horizontal).'
      },
      {
        id: 'log-descuento',
        category: 'PORCENTAJES',
        title: 'Descuento Único de Dos Descuentos Sucesivos',
        formulaLatex: 'D_{\\text{único}} = \\left(d_1 + d_2 - \\frac{d_1 \\cdot d_2}{100}\\right)\\%',
        examTip: 'Dos descuentos del $20\\%$ NO dan $40\\%$: dan $20 + 20 - 4 = 36\\%$.'
      },
      {
        id: 'log-dos-cond',
        category: 'ECUACIONES RÁPIDAS',
        title: 'Problemas de Dos Condiciones ($x+y$ y $xy$)',
        formulaLatex: 'x + y = S \\quad \\land \\quad x \\cdot y = P',
        examTip: 'No armes la cuadrática si hay opciones: comprueba AMBAS condiciones en las alternativas y descarta al instante.'
      },
      {
        id: 'log-series',
        category: 'SERIES NUMÉRICAS',
        title: 'Método de Capas y Series Alternadas',
        formulaLatex: 'a_1, b_1, a_2, b_2, a_3, b_3 \\Rightarrow \\text{Separar impares y pares}',
        examTip: 'Si los números suben y bajan, separa al instante posiciones impares (1, 3, 5) y pares (2, 4, 6).'
      },
      {
        id: 'log-silogismos',
        category: 'SILOGISMOS',
        title: 'Regla de Oro de Silogismos (Diagramas de Venn)',
        formulaLatex: 'A \\subseteq B \\;\\land\\; B \\subseteq C \\implies A \\subseteq C \\quad (\\text{pero } C \\not\\subseteq A)',
        examTip: '"Todos los A son B" NUNCA implica que "todos los B son A". Descarta conclusiones que invierten la flecha.'
      }
    ],
    blitzQuestions: [
      {
        id: 'bl-1',
        category: 'PORCENTAJES',
        prompt: 'Dos descuentos sucesivos del 10% y 20% equivalen a un descuento único de:',
        answerLatex: '$28\\%$',
        explanation: '$10 + 20 - (10 \\times 20)/100 = 30 - 2 = 28\\%$.'
      },
      {
        id: 'bl-2',
        category: 'PROPORCIONALIDAD',
        prompt: 'Si 6 obreros terminan una obra en 10 días, ¿cuántos días tardan 12 obreros?',
        answerLatex: '$5\\text{ días}$',
        explanation: 'Relación inversa: $6 \\times 10 = 12 \\times x \\Rightarrow x = 5$.'
      },
      {
        id: 'bl-3',
        category: 'SILOGISMOS',
        prompt: 'Si "Todos los médicos estudian anatomía" y "Luis estudia anatomía", ¿se concluye obligatoriamente que Luis es médico?',
        answerLatex: '$\\text{Falso (falacia de inversión)}$',
        explanation: 'Puede estudiar enfermería u odontología; $A \\to B$ no implica $B \\to A$.'
      },
      {
        id: 'bl-4',
        category: 'ECUACIONES RÁPIDAS',
        prompt: 'Dos números suman $15$ y su producto es $56$. ¿Cuáles son en 5 segundos?',
        answerLatex: '$7\\text{ y }8$',
        explanation: '$7 + 8 = 15$ y $7 \\times 8 = 56$.'
      },
      {
        id: 'bl-5',
        category: 'SERIES NUMÉRICAS',
        prompt: '¿Qué hacer primero cuando una serie numérica sube y baja alternadamente?',
        answerLatex: '$\\text{Separar posiciones impares y pares}$',
        explanation: 'Casi siempre son dos subseries independientes intercaladas.'
      }
    ]
  },

  BOLIVIA_HISTORY_LAW: {
    id: 'BOLIVIA_HISTORY_LAW',
    headerTitle: 'Línea de Tiempo & Normativa Bolivia',
    headerSubtitle: 'Fechas obligatorias, CPE y Ley 070 para ESFM, ANAPOL, COLMIL y Derecho',
    accentBgClass: 'bg-cyan-500/15 border-cyan-500/30 text-cyan-700 dark:text-cyan-300',
    cards: [
      {
        id: 'bol-fechas-1',
        category: 'HISTORIA DE BOLIVIA',
        title: 'Hitos del Siglo XIX y XX (Imprescindibles)',
        formulaLatex: '1825\\text{ Indep.} \\to 1879\\text{ Pacífico} \\to 1931\\text{ Warisata} \\to 1932\\text{ Chaco} \\to 1952\\text{ Rev.}',
        examTip: '14 feb 1879 = Invasión a Antofagasta; 2 ago 1931 = Escuela Ayllu de Warisata (Avelino Siñani y Elizardo Pérez).'
      },
      {
        id: 'bol-1952-1982',
        category: 'HISTORIA CONTEMPORÁNEA',
        title: 'Revolución de 1952 y Retorno a la Democracia',
        formulaLatex: '1952: \\text{Voto Universal} + \\text{Reforma Agraria} + \\text{Nacionalización Minas} + \\text{Código Educ.}',
        examTip: '10 oct 1982 = Retorno definitivo a la democracia con Hernán Siles Zuazo.'
      },
      {
        id: 'bol-cpe',
        category: 'CPE (2009)',
        title: 'Artículos Más Preguntados de la CPE',
        formulaLatex: '\\text{Art. 1: Estado Plurinacional} \\;\\mid\\; \\text{Art. 5: 36 idiomas} \\;\\mid\\; \\text{Art. 77: Educación}',
        examTip: 'Art. 77 CPE: la educación constituye una función suprema y primera responsabilidad financiera del Estado. Art. 251: Policía Boliviana.'
      },
      {
        id: 'bol-ley070',
        category: 'LEY 070 (ESFM)',
        title: 'Modelo Educativo Sociocomunitario Productivo (MESCP)',
        formulaLatex: '4\\text{ Dimensiones: } \\text{Ser} + \\text{Saber} + \\text{Hacer} + \\text{Decidir}',
        examTip: 'Ley 070 (20 dic 2010): educación descolonizadora, intracultural, intercultural y plurilingüe.'
      },
      {
        id: 'bol-geografia',
        category: 'GEOGRAFÍA DE BOLIVIA',
        title: 'Regiones y Cuencas Hidrográficas',
        formulaLatex: '\\text{Altiplano }(28\\%) + \\text{Valles }(13\\%) + \\text{Llanos }(59\\%)',
        examTip: '3 cuencas: Amazonas (la más extensa: Mamoré, Beni, Madera), del Plata (Pilcomayo, Paraguay) y Endorreica/Lacustre (Titicaca, Desaguadero, Poopó).'
      }
    ],
    blitzQuestions: [
      {
        id: 'bb-1',
        category: 'HISTORIA DE BOLIVIA',
        prompt: '¿En qué año y quiénes fundaron la Escuela Ayllu de Warisata?',
        answerLatex: '$1931\\text{ — Avelino Siñani y Elizardo Pérez}$',
        explanation: 'Fundada el 2 de agosto de 1931, base pedagógica de la Ley 070.'
      },
      {
        id: 'bb-2',
        category: 'LEY 070 (ESFM)',
        prompt: '¿Cuáles son las 4 dimensiones de evaluación del MESCP (Ley 070)?',
        answerLatex: '$\\text{Ser, Saber, Hacer y Decidir}$',
        explanation: 'Ser (valores), Saber (conocimientos), Hacer (práctica) y Decidir (impacto comunitario).'
      },
      {
        id: 'bb-3',
        category: 'GEOGRAFÍA DE BOLIVIA',
        prompt: '¿Qué porcentaje aproximado del territorio boliviano ocupan los Llanos?',
        answerLatex: '$59\\%$',
        explanation: 'Llanos 59%, Altiplano 28%, Valles 13%.'
      },
      {
        id: 'bb-4',
        category: 'CPE (2009)',
        prompt: '¿Qué establece el Art. 77 de la CPE sobre la educación?',
        answerLatex: '$\\text{Función suprema y primera responsabilidad financiera del Estado}$',
        explanation: 'Es una de las preguntas más frecuentes en ESFM y Derecho.'
      }
    ]
  },

  READING_RADAR: {
    id: 'READING_RADAR',
    headerTitle: 'Radar de Trampas y Conectores (Lectura)',
    headerSubtitle: 'Estrategias ESFM y Humanidades para Comprensión Lectora y Lenguaje',
    accentBgClass: 'bg-sky-500/15 border-sky-500/30 text-sky-700 dark:text-sky-300',
    cards: [
      {
        id: 'lec-extremos',
        category: 'RADAR DE TRAMPAS',
        title: 'Palabras Absolutas Sospechosas',
        formulaLatex: '\\text{Alerta: siempre, nunca, exclusivamente, todos, ninguno, garantiza}',
        examTip: 'En preguntas de inferencia o idea principal, el 80% de los distractores falsos usan palabras absolutas que el autor no afirmó.'
      },
      {
        id: 'lec-conectores',
        category: 'CONECTORES LÓGICOS',
        title: 'Mapa Rápido de Conectores',
        formulaLatex: '\\text{Contraste: sin embargo} \\;\\mid\\; \\text{Concesión: aunque} \\;\\mid\\; \\text{Consecuencia: por tanto}',
        examTip: 'Lo que viene DESPUÉS de "sin embargo / pero / no obstante" casi siempre contiene la tesis real del autor.'
      },
      {
        id: 'lec-escaneo',
        category: 'VELOCIDAD LECTORA',
        title: 'Técnica de Palabra Ancla (Scanning)',
        formulaLatex: '\\text{Pregunta} \\to \\text{Palabra Ancla (cifra/sigla)} \\to \\text{Oración Exacta}',
        examTip: 'Lee primero la pregunta para saber qué dato buscar antes de releer todo el texto.'
      },
      {
        id: 'lec-tildacion',
        category: 'ORTOGRAFÍA',
        title: 'Regla General de Acentuación (SEGA)',
        formulaLatex: '\\text{Agudas }(n,s,v) \\;\\mid\\; \\text{Graves }(\\neg n,s,v) \\;\\mid\\; \\text{Esdrújulas (siempre)}',
        examTip: 'Hiato acentual (vocal cerrada tónica + abierta, ej. "país", "día") siempre lleva tilde aunque rompa la regla general.'
      }
    ],
    blitzQuestions: [
      {
        id: 'br-1',
        category: 'CONECTORES LÓGICOS',
        prompt: '¿Qué tipo de conector es "no obstante" y qué señala en un párrafo argumentativo?',
        answerLatex: '$\\text{Conector de contraste / oposición}$',
        explanation: 'Introduce un giro o matiz clave frente a la idea anterior.'
      },
      {
        id: 'br-2',
        category: 'ORTOGRAFÍA',
        prompt: '¿Por qué lleva tilde la palabra "país" si termina en "s" y es aguda?',
        answerLatex: '$\\text{Hiato acentual (vocal cerrada tónica í + abierta a)}$',
        explanation: 'El hiato acentual siempre se tilda para romper el diptongo.'
      },
      {
        id: 'br-3',
        category: 'RADAR DE TRAMPAS',
        prompt: '¿Qué palabras en las opciones suelen delatar un distractor falso en Comprensión Lectora?',
        answerLatex: '$\\text{Absolutos: siempre, nunca, exclusivamente, todos, ninguno}$',
        explanation: 'Exageran lo que realmente afirma el autor.'
      }
    ]
  }
};
