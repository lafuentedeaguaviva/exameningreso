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
    headerTitle: 'Formulario Completo de Matemática (Bolivia) + 5s',
    headerSubtitle: 'Álgebra, Logaritmos, Progresiones, Geometría Analítica, Trigonometría y Probabilidad',
    accentBgClass: 'bg-indigo-500/15 border-indigo-500/30 text-indigo-700 dark:text-indigo-300',
    cards: [
      {
        id: 'mat-exponentes',
        category: 'EXPONENTES Y RADICALES',
        title: 'Leyes de Exponentes y Radicales',
        formulaLatex: 'a^m a^n = a^{m+n} \\quad ; \\quad (a^m)^n = a^{mn} \\quad ; \\quad a^{-n} = \\frac{1}{a^n} \\quad ; \\quad a^{m/n} = \\sqrt[n]{a^m}',
        examTip: 'Recuerda: $a^0 = 1$ (si $a \\neq 0$), pero $(-2)^2 = +4$ mientras que $-2^2 = -4$ (trampa clásica de signo).'
      },
      {
        id: 'mat-notables',
        category: 'ÁLGEBRA',
        title: 'Productos Notables y Factorización',
        formulaLatex: '(a \\pm b)^2 = a^2 \\pm 2ab + b^2 \\quad ; \\quad a^2 - b^2 = (a-b)(a+b) \\quad ; \\quad a^3 \\pm b^3 = (a\\pm b)(a^2 \\mp ab + b^2)',
        examTip: 'Antes de simplificar cualquier fracción algebraica, SIEMPRE factoriza numerador y denominador; nunca taches sumandos.'
      },
      {
        id: 'mat-cuadratica',
        category: 'ECUACIONES Y DISCRIMINANTE',
        title: 'Fórmula Cuadrática, Discriminante y Vieta',
        formulaLatex: 'x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a} \\quad ; \\quad \\Delta = b^2 - 4ac \\quad ; \\quad x_1+x_2 = -\\frac{b}{a},\\; x_1 x_2 = \\frac{c}{a}',
        examTip: '$\\Delta > 0$: 2 raíces reales distintas; $\\Delta = 0$: 1 raíz doble; $\\Delta < 0$: sin raíces reales.'
      },
      {
        id: 'mat-inecuaciones',
        category: 'INECUACIONES Y VALOR ABSOLUTO',
        title: 'Reglas de Inecuaciones y Valor Absoluto',
        formulaLatex: '|x| < a \\iff -a < x < a \\qquad ; \\qquad |x| > a \\iff x < -a \\;\\lor\\; x > a',
        examTip: 'Al multiplicar o dividir una inecuación por un número NEGATIVO, el sentido de la desigualdad SE INVIERTE.'
      },
      {
        id: 'mat-log',
        category: 'LOGARITMOS',
        title: 'Propiedades y Cambio de Base de Logaritmos',
        formulaLatex: '\\log_b(xy) = \\log_b x + \\log_b y \\quad ; \\quad \\log_b\\!\\left(\\frac{x}{y}\\right) = \\log_b x - \\log_b y \\quad ; \\quad \\log_b x = \\frac{\\ln x}{\\ln b}',
        examTip: 'Definición clave: $\\log_b(N) = x \\iff b^x = N$ (siempre verifica que el argumento $N > 0$).'
      },
      {
        id: 'mat-progresiones',
        category: 'PROGRESIONES (PA / PG)',
        title: 'Progresión Aritmética y Geométrica',
        formulaLatex: '\\text{PA: } a_n = a_1 + (n-1)d,\\; S_n = \\frac{(a_1+a_n)n}{2} \\quad \\mid \\quad \\text{PG: } a_n = a_1 r^{n-1},\\; S_\\infty = \\frac{a_1}{1-r}',
        examTip: 'La suma infinita $S_\\infty = \\frac{a_1}{1-r}$ solo existe si $|r| < 1$.'
      },
      {
        id: 'mat-pitagoras',
        category: 'GEOMETRÍA PLANA',
        title: 'Pitágoras, Áreas y Volúmenes Clave',
        formulaLatex: 'A_{\\triangle} = \\frac{bh}{2} \\quad ; \\quad A_{\\circ} = \\pi r^2 \\quad ; \\quad V_{\\text{cil}} = \\pi r^2 h \\quad ; \\quad V_{\\text{esf}} = \\frac{4}{3}\\pi r^3',
        examTip: 'Reconoce tríos pitagóricos $(3,4,5)$, $(5,12,13)$, $(8,15,17)$ y sus múltiplos para ahorrar 40 segundos.',
        svgRecipe: 'svg://pitagoras?a=3+cm&b=4+cm&c=5+cm'
      },
      {
        id: 'mat-analitica',
        category: 'GEOMETRÍA ANALÍTICA',
        title: 'Recta, Pendiente, Distancia y Parábola',
        formulaLatex: 'm = \\frac{y_2-y_1}{x_2-x_1} \\quad ; \\quad d = \\sqrt{(x_2-x_1)^2+(y_2-y_1)^2} \\quad ; \\quad V_x = -\\frac{b}{2a}',
        examTip: 'Rectas paralelas: $m_1 = m_2$. Rectas perpendiculares: $m_1 \\cdot m_2 = -1$.',
        svgRecipe: 'svg://cartesian-parabola?a=1&h=1&k=-2&label=V(1,-2)'
      },
      {
        id: 'mat-trig-notables',
        category: 'TRIGONOMETRÍA',
        title: 'Ángulos Notables ($0^\\circ\\text{–}90^\\circ$) e Identidades',
        formulaLatex: '\\sin: \\frac{\\sqrt{0},\\sqrt{1},\\sqrt{2},\\sqrt{3},\\sqrt{4}}{2} \\quad ; \\quad \\sin^2\\theta + \\cos^2\\theta = 1 \\quad ; \\quad \\frac{a}{\\sin A} = \\frac{b}{\\sin B}',
        examTip: 'Para el coseno escribe la fila de seno al revés. Ley de cosenos: $c^2 = a^2 + b^2 - 2ab\\cos C$.',
        svgRecipe: 'svg://trig-circle?deg=60'
      },
      {
        id: 'mat-combinatoria',
        category: 'COMBINATORIA Y PROBABILIDAD',
        title: 'Permutaciones, Variaciones, Combinaciones y Probabilidad',
        formulaLatex: 'P_n = n! \\quad ; \\quad C_n^k = \\frac{n!}{k!(n-k)!} \\quad ; \\quad P(A) = \\frac{\\text{Casos Favorables}}{\\text{Casos Totales}}',
        examTip: 'Si el ORDEN importa (podio, clave) usa Variación/Permutación; si NO importa (comité, equipo) usa Combinación $C_n^k$.'
      }
    ],
    blitzQuestions: [
      {
        id: 'bm-0',
        category: 'EXPONENTES Y RADICALES',
        prompt: '¿Cuál es la diferencia entre $(-3)^2$ y $-3^2$?',
        answerLatex: '$(-3)^2 = +9 \\quad \\text{vs.} \\quad -3^2 = -9$',
        explanation: 'Sin paréntesis, el cuadrado afecta solo al $3$ y el signo menos queda afuera.'
      },
      {
        id: 'bm-1',
        category: 'TRIGONOMETRÍA',
        prompt: '¿Cuánto vale $\\sin(60^\\circ)$ y $\\cos(60^\\circ)$?',
        answerLatex: '$\\sin 60^\\circ = \\frac{\\sqrt{3}}{2},\\; \\cos 60^\\circ = \\frac{1}{2}$',
        explanation: 'Usa la regla $\\sqrt{0,1,2,3,4}/2$ para seno.'
      },
      {
        id: 'bm-2',
        category: 'ECUACIONES Y DISCRIMINANTE',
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
        category: 'GEOMETRÍA PLANA',
        prompt: 'Si un triángulo rectángulo tiene catetos $6\\text{ cm}$ y $8\\text{ cm}$, ¿cuánto mide su hipotenusa?',
        answerLatex: '$10\\text{ cm}$',
        explanation: 'Es el doble del triángulo pitagórico clásico $(3, 4, 5)$.'
      },
      {
        id: 'bm-5',
        category: 'ÁLGEBRA',
        prompt: 'Factoriza en 3 segundos: $x^2 - 49$',
        answerLatex: '$(x - 7)(x + 7)$',
        explanation: 'Diferencia de cuadrados: $a^2 - b^2 = (a-b)(a+b)$.'
      },
      {
        id: 'bm-6',
        category: 'INECUACIONES Y VALOR ABSOLUTO',
        prompt: 'Si $-2x > 6$, ¿cuál es el conjunto solución para $x$?',
        answerLatex: '$x < -3$',
        explanation: 'Al dividir entre $-2$ (negativo), el signo $>$ se invierte a $<$.'
      },
      {
        id: 'bm-7',
        category: 'PROGRESIONES (PA / PG)',
        prompt: 'En una PA con $a_1 = 3$ y diferencia $d = 4$, ¿cuánto vale el término $a_6$?',
        answerLatex: '$a_6 = 3 + 5(4) = 23$',
        explanation: '$a_n = a_1 + (n-1)d$.'
      },
      {
        id: 'bm-8',
        category: 'GEOMETRÍA ANALÍTICA',
        prompt: 'Si una recta tiene pendiente $m_1 = 2$, ¿qué pendiente tiene una recta perpendicular a ella?',
        answerLatex: '$m_2 = -\\frac{1}{2}$',
        explanation: 'En rectas perpendiculares $m_1 \\cdot m_2 = -1$.'
      },
      {
        id: 'bm-9',
        category: 'COMBINATORIA Y PROBABILIDAD',
        prompt: '¿De cuántas formas se puede elegir un comité de 2 personas de un grupo de 5 (sin importar el orden)?',
        answerLatex: '$C_5^2 = \\frac{5 \\times 4}{2} = 10$',
        explanation: 'Como el orden no importa, se usa Combinación $C_5^2$.'
      }
    ]
  },

  LOGIC_SHORTCUTS: {
    id: 'LOGIC_SHORTCUTS',
    headerTitle: 'Guía Completa de Razonamiento Lógico (<60s)',
    headerSubtitle: 'Todas las tácticas ESFM, ANAPOL, COLMIL y Aptitud sin calculadora',
    accentBgClass: 'bg-violet-500/15 border-violet-500/30 text-violet-700 dark:text-violet-300',
    cards: [
      {
        id: 'log-regla-inversa',
        category: 'PROPORCIONALIDAD',
        title: 'Regla de Tres Directa vs. Inversa y Compuesta',
        formulaLatex: '\\text{Directa: } \\frac{a}{b} = \\frac{c}{x} \\qquad \\mid \\qquad \\text{Inversa: } a \\cdot b = c \\cdot x',
        examTip: 'Pregúntate: si subo obreros/grifos, ¿bajan los días/horas? Si baja, es INVERSA (multiplica en línea horizontal).'
      },
      {
        id: 'log-descuento',
        category: 'PORCENTAJES',
        title: 'Descuentos y Aumentos Sucesivos',
        formulaLatex: 'D_{\\text{único}} = \\left(d_1 + d_2 - \\frac{d_1 d_2}{100}\\right)\\% \\quad ; \\quad A_{\\text{único}} = \\left(a_1 + a_2 + \\frac{a_1 a_2}{100}\\right)\\%',
        examTip: 'Dos descuentos del $20\\%$ NO dan $40\\%$: dan $20 + 20 - 4 = 36\\%$. Si dudas, aplica el porcentaje sobre base $100$.'
      },
      {
        id: 'log-grifos',
        category: 'REDUCCIÓN A LA UNIDAD',
        title: 'Grifos, Obreros y Trabajo en Equipo',
        formulaLatex: '\\frac{1}{T_{\\text{juntos}}} = \\frac{1}{t_1} + \\frac{1}{t_2} \\quad \\Longrightarrow \\quad T_{\\text{juntos}} = \\frac{t_1 \\cdot t_2}{t_1 + t_2}',
        examTip: 'Si un grifo llena y un desagüe vacía, RESTA las tasas: $\\frac{1}{T} = \\frac{1}{t_{\\text{llena}}} - \\frac{1}{t_{\\text{vacía}}}$.'
      },
      {
        id: 'log-edades',
        category: 'EDADES Y TIEMPOS',
        title: 'Invariante en Problemas de Edades',
        formulaLatex: 'P - H = \\text{constante} \\quad ; \\quad \\text{Hace } k \\text{ años: } (P-k) \\text{ y } (H-k)',
        examTip: 'El tiempo pasa para AMBOS: si retrocedes $k$ años, resta $k$ a las dos personas (la diferencia de edades nunca cambia).'
      },
      {
        id: 'log-dos-cond',
        category: 'ECUACIONES RÁPIDAS',
        title: 'Problemas de Dos Condiciones ($x+y$ y $xy$)',
        formulaLatex: 'x + y = S \\quad \\land \\quad x \\cdot y = P',
        examTip: 'No armes la cuadrática si hay opciones: comprueba AMBAS condiciones en las alternativas y descarta al instante.'
      },
      {
        id: 'log-tablas-saltos',
        category: 'TABLAS Y PENDIENTES',
        title: 'Tablas de Pares y Saltos Constantes ($\\Delta A, \\Delta B$)',
        formulaLatex: '\\text{Pendiente} = \\frac{\\Delta B}{\\Delta A} \\quad \\Longrightarrow \\quad B = B_0 + \\left(\\frac{A - A_0}{\\Delta A}\\right)\\Delta B',
        examTip: 'Cuenta cuántos "saltos de $A$" hay hasta el valor pedido y aplica esa misma cantidad de "saltos de $B$".'
      },
      {
        id: 'log-series',
        category: 'SERIES NUMÉRICAS',
        title: 'Diferencias de 2do Orden, Alternadas y Alfanuméricas',
        formulaLatex: 'a_1, b_1, a_2, b_2, a_3, b_3 \\Rightarrow \\text{Separar impares y pares} \\;\\mid\\; A=1, B=2, \\dots',
        examTip: 'Si los números suben y bajan, separa al instante posiciones impares (1, 3, 5) y pares (2, 4, 6).'
      },
      {
        id: 'log-psicotecnico',
        category: 'PSICOTÉCNICO VISUAL',
        title: 'Dominó (Módulo 7) y Rotaciones ($45^\\circ / 90^\\circ$)',
        formulaLatex: '\\text{Dominó cíclico: } 0 \\to 1 \\to 2 \\to 3 \\to 4 \\to 5 \\to 6 \\to 0',
        examTip: 'En dominó analiza la mitad superior independiente de la inferior; en giros identifica si avanza horario ($+$) o antihorario ($-$).',
        svgRecipe: 'svg://logic-domino?seq=1-6,2-5,3-4'
      },
      {
        id: 'log-silogismos',
        category: 'SILOGISMOS',
        title: 'Silogismos, Venn y Lógica Proposicional',
        formulaLatex: 'A \\subseteq B \\;\\land\\; B \\subseteq C \\implies A \\subseteq C \\quad ; \\quad (P \\to Q) \\equiv (\\neg Q \\to \\neg P)',
        examTip: '"Todos los A son B" NUNCA implica que "todos los B son A". La contrarrecíproca ($\\neg Q \\to \\neg P$) sí es siempre equivalente.'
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
      },
      {
        id: 'bl-6',
        category: 'REDUCCIÓN A LA UNIDAD',
        prompt: 'Un grifo llena un tanque en $3\\text{ h}$ y otro en $6\\text{ h}$. ¿En cuánto tiempo lo llenan juntos?',
        answerLatex: '$T = \\frac{3 \\times 6}{3 + 6} = 2\\text{ horas}$',
        explanation: 'Atajo de producto sobre suma: $18 / 9 = 2\\text{ h}$.'
      },
      {
        id: 'bl-7',
        category: 'EDADES Y TIEMPOS',
        prompt: 'Si hoy un padre y su hijo suman $50$ años, ¿cuánto sumaban sus edades hace $5$ años?',
        answerLatex: '$40\\text{ años}$',
        explanation: 'Se restan $5$ años a CADA uno: $50 - 10 = 40$.'
      },
      {
        id: 'bl-8',
        category: 'TABLAS Y PENDIENTES',
        prompt: 'En una tabla, cada vez que $A$ sube $+3$, $B$ sube $+7$. Si para $A=8$ se tiene $B=19$, ¿cuánto vale $B$ para $A=11$?',
        answerLatex: '$B = 19 + 7 = 26$',
        explanation: 'De $8$ a $11$ hay exactamente 1 salto de $+3$, así que $B$ avanza 1 salto de $+7$.'
      },
      {
        id: 'bl-9',
        category: 'PSICOTÉCNICO VISUAL',
        prompt: 'En fichas de dominó, si la mitad superior sigue la secuencia $4, 5, 6, \\text{?}$, ¿qué número continúa?',
        answerLatex: '$0\\text{ (blanca)}$',
        explanation: 'El dominó es cíclico módulo 7: después de $6$ vuelve a $0$.'
      }
    ]
  },

  BOLIVIA_HISTORY_LAW: {
    id: 'BOLIVIA_HISTORY_LAW',
    headerTitle: 'Compendio Completo: Historia, Geografía y Leyes de Bolivia',
    headerSubtitle: 'Línea de tiempo, CPE 2009, Ley 070, Normativa Policial/Militar y Geografía',
    accentBgClass: 'bg-cyan-500/15 border-cyan-500/30 text-cyan-700 dark:text-cyan-300',
    cards: [
      {
        id: 'bol-prehispanico',
        category: 'PREHISTORIA Y COLONIA',
        title: 'Tiwanaku, Incas y Levantamientos Indígenas',
        formulaLatex: '\\text{Tiwanaku (Puerta del Sol)} \\to \\text{Collasuyo (Inca)} \\to 1781\\text{ Túpac Katari y Bartolina Sisa}',
        examTip: '1545: descubrimiento de la plata del Cerro Rico de Potosí; 1781: cerco a La Paz liderado por Túpac Katari y Bartolina Sisa.'
      },
      {
        id: 'bol-independencia',
        category: 'INDEPENDENCIA Y REPÚBLICA',
        title: 'Gritos Libertarios y Fundación de Bolivia (1825)',
        formulaLatex: '25\\text{ May }1809\\text{ Chuquisaca} \\to 16\\text{ Jul }1809\\text{ La Paz} \\to 6\\text{ Ago }1825\\text{ Independencia}',
        examTip: 'Simón Bolívar fue el primer presidente y Antonio José de Sucre el segundo; Andrés de Santa Cruz impulsó la Confederación Perú-Boliviana (1836–1839).'
      },
      {
        id: 'bol-guerras',
        category: 'GUERRAS INTERNACIONALES',
        title: 'Pacífico (1879), Acre (1903) y Chaco (1932–1935)',
        formulaLatex: '1879\\text{ Pacífico (Antofagasta)} \\;\\mid\\; 1903\\text{ Acre (Goma)} \\;\\mid\\; 1932\\text{–}35\\text{ Chaco (Boquerón)}',
        examTip: '14 feb 1879: invasión a Antofagasta; 23 mar 1879: defensa de Calama (Eduardo Avaroa). Batalla de Boquerón: sept 1932 (Generación del Chaco).'
      },
      {
        id: 'bol-1952-1982',
        category: 'HISTORIA CONTEMPORÁNEA',
        title: 'Warisata (1931), Revolución de 1952 y Democracia (1982)',
        formulaLatex: '1931\\text{ Warisata} \\to 1952\\text{ (Voto, Reforma Agraria, Minas)} \\to 10\\text{ Oct }1982\\text{ Democracia}',
        examTip: '2 ago 1931: Escuela Ayllu de Warisata (Avelino Siñani y Elizardo Pérez). 9 abr 1952: Revolución Nacional. 10 oct 1982: Hernán Siles Zuazo.'
      },
      {
        id: 'bol-cpe',
        category: 'CPE (2009)',
        title: 'Estructura del Estado y Artículos Clave (CPE)',
        formulaLatex: '\\text{4 Órganos: Legislativo, Ejecutivo, Judicial, Electoral} \\;\\mid\\; \\text{Art. 1, 5, 77}',
        examTip: 'Art. 1: Estado Unitario Social de Derecho Plurinacional Comunitario. Art. 5: 36 idiomas oficiales. Art. 77: Educación función suprema.'
      },
      {
        id: 'bol-ley070',
        category: 'LEY 070 (ESFM)',
        title: 'Ley 070 Avelino Siñani – Elizardo Pérez (MESCP)',
        formulaLatex: '4\\text{ Dimensiones: Ser, Saber, Hacer, Decidir} \\;\\mid\\; 3\\text{ Subsistemas: Regular, Alternativa, Superior}',
        examTip: 'Promulgada el 20 dic 2010: educación descolonizadora, intracultural, intercultural, plurilingüe, comunitaria y productiva.'
      },
      {
        id: 'bol-normativa-pol-mil',
        category: 'NORMATIVA POLICIAL Y MILITAR',
        title: 'Misión Constitucional de la Policía y las FF.AA.',
        formulaLatex: '\\text{Art. 251 CPE: Policía Boliviana} \\quad \\mid \\quad \\text{Art. 244 CPE: Fuerzas Armadas}',
        examTip: 'Policía (Art. 251): defensa de la sociedad, orden público y cumplimiento de leyes. FF.AA. (Art. 244): soberanía, independencia e integridad territorial.'
      },
      {
        id: 'bol-geografia',
        category: 'GEOGRAFÍA DE BOLIVIA',
        title: 'Regiones, Cuencas Hidrográficas y Límites',
        formulaLatex: '\\text{Altiplano }(28\\%) + \\text{Valles }(13\\%) + \\text{Llanos }(59\\%) \\;\\mid\\; 5\\text{ países limítrofes}',
        examTip: '3 cuencas: Amazonas (más extensa: Mamoré, Beni, Madera), del Plata (Pilcomayo, Paraguay) y Endorreica (Titicaca, Desaguadero, Poopó).'
      },
      {
        id: 'bol-economia',
        category: 'RECURSOS ESTRATÉGICOS',
        title: 'Litio, Hidrocarburos y Eje Central',
        formulaLatex: '\\text{Salar de Uyuni (Litio)} \\;\\mid\\; \\text{Mutún (Hierro)} \\;\\mid\\; \\text{Eje Central: LP, CBBA, SCZ}',
        examTip: 'Art. 348–349 CPE: los recursos naturales son de propiedad y dominio directo, indivisible e imprescriptible del pueblo boliviano.'
      }
    ],
    blitzQuestions: [
      {
        id: 'bb-1',
        category: 'HISTORIA CONTEMPORÁNEA',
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
      },
      {
        id: 'bb-5',
        category: 'INDEPENDENCIA Y REPÚBLICA',
        prompt: '¿En qué fecha se dio el Primer Grito Libertario de América en Chuquisaca?',
        answerLatex: '$25\\text{ de mayo de }1809$',
        explanation: 'Seguido del 16 de julio de 1809 en La Paz (Pedro Domingo Murillo).'
      },
      {
        id: 'bb-6',
        category: 'GUERRAS INTERNACIONALES',
        prompt: '¿En qué año ocurrió la invasión a Antofagasta que inició la Guerra del Pacífico?',
        answerLatex: '$14\\text{ de febrero de }1879$',
        explanation: 'El 23 de marzo de 1879 se recuerda la defensa de Calama (Día del Mar).'
      },
      {
        id: 'bb-7',
        category: 'NORMATIVA POLICIAL Y MILITAR',
        prompt: '¿Qué artículo de la CPE define la misión específica de la Policía Boliviana?',
        answerLatex: '$\\text{Art. }251\\text{ de la CPE}$',
        explanation: 'Defensa de la sociedad, conservación del orden público y cumplimiento de las leyes.'
      },
      {
        id: 'bb-8',
        category: 'PREHISTORIA Y COLONIA',
        prompt: '¿Qué líderes indígenas comandaron el cerco a La Paz en 1781?',
        answerLatex: '$\\text{Túpac Katari (Julián Apaza) y Bartolina Sisa}$',
        explanation: 'Hito central de la resistencia anticolonial en el Alto Perú.'
      },
      {
        id: 'bb-9',
        category: 'RECURSOS ESTRATÉGICOS',
        prompt: '¿Cuál es el mayor reservorio de litio de Bolivia y en qué departamento se encuentra?',
        answerLatex: '$\\text{Salar de Uyuni (Potosí)}$',
        explanation: 'Principal reserva evaporítica de litio del país.'
      }
    ]
  },

  READING_RADAR: {
    id: 'READING_RADAR',
    headerTitle: 'Guía Completa de Comprensión Lectora y Lenguaje',
    headerSubtitle: 'Trampas cognitivas, idea principal, inferencias, conectores, ortografía y sintaxis',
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
        id: 'lec-idea-principal',
        category: 'IDEA PRINCIPAL Y TÍTULO',
        title: 'Tema vs. Idea Principal vs. Título',
        formulaLatex: '\\text{Tema: ¿De qué trata?} \\;\\mid\\; \\text{Idea Principal: ¿Qué afirma el autor?} \\;\\mid\\; \\text{Título: Tema + Aspecto}',
        examTip: 'Descarta opciones demasiado estrechas (solo un ejemplo aislado) y demasiado amplias (inventan información externa).'
      },
      {
        id: 'lec-inferencia',
        category: 'INFERENCIA Y EXTRAPOLACIÓN',
        title: 'Inferencia Válida vs. Dato Inventado',
        formulaLatex: '\\text{Pistas Textuales} + \\text{Premisas del Autor} \\longrightarrow \\text{Inferencia Obligatoria}',
        examTip: 'Una inferencia correcta NO copia literalmente una frase, pero se deduce con 100% de respaldo lógico de lo leído.'
      },
      {
        id: 'lec-proposito-tono',
        category: 'PROPÓSITO Y TONO',
        title: 'Identificar la Intención Comunicativa del Autor',
        formulaLatex: '\\text{Datos/Cifras} \\to \\text{Informar} \\;\\mid\\; \\text{Tesis/Crítica} \\to \\text{Persuadir} \\;\\mid\\; \\text{Pasos} \\to \\text{Instruir}',
        examTip: 'Fíjate en los verbos y adjetivos del párrafo final: allí suele resumirse el propósito y tono (crítico, reflexivo, didáctico).'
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
        title: 'Acentuación (SEGA), Hiato y Tilde Diacrítica',
        formulaLatex: '\\text{Agudas }(n,s,v) \\;\\mid\\; \\text{Graves }(\\neg n,s,v) \\;\\mid\\; \\text{Esdrújulas (siempre)} \\;\\mid\\; \\text{tú/tu, él/el, sí/si}',
        examTip: 'Hiato acentual (vocal cerrada tónica + abierta, ej. "país", "día") siempre lleva tilde aunque rompa la regla general.'
      },
      {
        id: 'lec-vicios',
        category: 'SINTAXIS Y VICIOS',
        title: 'Concordancia, Queísmo, Dequeísmo y Anfibología',
        formulaLatex: '\\text{Dequeísmo: "pienso de que" (mal)} \\;\\mid\\; \\text{Prueba rápida: sustituye por "eso"}',
        examTip: 'Truco infalible: di "¿Pienso ESO?" (correcto, sin "de") vs. "¿Me alegro DE ESO?" (correcto, con "de").'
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
      },
      {
        id: 'br-4',
        category: 'IDEA PRINCIPAL Y TÍTULO',
        prompt: '¿Cuál es la diferencia clave entre el TEMA y la IDEA PRINCIPAL de un texto?',
        answerLatex: '$\\text{Tema = frase nominal sin verbo; Idea Principal = oración completa con verbo}$',
        explanation: 'El tema dice de qué habla; la idea principal afirma qué se dice sobre ese tema.'
      },
      {
        id: 'br-5',
        category: 'SINTAXIS Y VICIOS',
        prompt: '¿Cuál oración es correcta: "Pienso de que vendrá" o "Pienso que vendrá"?',
        answerLatex: '$\\text{"Pienso que vendrá" (evita el dequeísmo)}$',
        explanation: 'Se dice "pienso ESO", no "pienso DE ESO".'
      },
      {
        id: 'br-6',
        category: 'INFERENCIA Y EXTRAPOLACIÓN',
        prompt: 'Si una opción repite literalmente una oración del texto, ¿es una inferencia o un dato literal?',
        answerLatex: '$\\text{Dato literal (no una inferencia)}$',
        explanation: 'La inferencia deduce algo implícito a partir de las premisas del texto.'
      },
      {
        id: 'br-7',
        category: 'PROPÓSITO Y TONO',
        prompt: 'Un artículo lleno de estadísticas neutrales sin juicios de valor tiene como propósito principal:',
        answerLatex: '$\\text{Informar / exponer objetivamente}$',
        explanation: 'Si hubiera tesis a favor/en contra sería persuadir o criticar.'
      },
      {
        id: 'br-8',
        category: 'VELOCIDAD LECTORA',
        prompt: '¿Cuál es el primer paso de la técnica de Scanning en preguntas de dato puntual?',
        answerLatex: '$\\text{Leer primero la pregunta e identificar la palabra ancla}$',
        explanation: 'Luego escaneas el texto directo hacia esa sigla, cifra o nombre propio.'
      }
    ]
  }
};
