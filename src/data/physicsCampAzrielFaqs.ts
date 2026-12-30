import type { PredefinedTutorQuestion } from '../domain/services/socraticFaqTutorService';

export interface PhysicsCampFaqEntry {
  readonly campId: string;
  readonly topicIds: ReadonlyArray<string>;
  readonly topicPrefixes: ReadonlyArray<string>;
  readonly faqs: ReadonlyArray<PredefinedTutorQuestion>;
}

/**
 * Banco semilla local de 42 dudas frecuentes (3 por cada uno de los 14 campamentos de Física)
 * para el Ayudante Socrático Azriel ($0 tokens IA).
 */
export const PHYSICS_CAMP_AZRIEL_FAQS: ReadonlyArray<PhysicsCampFaqEntry> = [
  {
    campId: 'camp-fis-magnitudes',
    topicIds: ['tema-niv-fis-magnitudes', 'tema-niv-fis-longitud-cm', 'tema-niv-fis-tiempo', 'tema-niv-fis-tiempo-horas'],
    topicPrefixes: ['lab-fis-magnitudes', 'fam-niv-fis-unidades', 'fam-niv-fis-tiempo'],
    faqs: [
      {
        id: 'azriel-fis-med-1',
        label: '¿Por qué de km a m multiplico por 1000 pero de m a cm por 100?',
        category: 'ANALOGIA',
        keywords: ['km', 'metros', 'cm', '1000', '100', 'longitud'],
        answerMarkdown:
          'Porque **kilo** significa 1000 ($1\\text{ km} = 1000\\text{ m}$), mientras que **centi** significa 100 ($1\\text{ m} = 100\\text{ cm}$).\n\nUn metro es como 1 boliviano partido en 100 centavos.',
        tipText: 'Para pasar de cm a mm multiplicas por 10.'
      },
      {
        id: 'azriel-fis-med-2',
        label: '¿Por qué 1 hora son 3600 segundos y no 60?',
        category: 'SOLUCION',
        keywords: ['hora', 'minutos', 'segundos', '60', '3600', 'reloj'],
        answerMarkdown:
          'Porque 1 hora tiene **60 minutos** (si multiplicas por 60 obtienes minutos), y cada minuto tiene **60 segundos**.\n\nPor eso:\n$1\\text{ h} = 60 \\times 60 = 3600\\text{ s}$',
        tipText: 'De minutos a segundos × 60; de horas a segundos × 3600.'
      },
      {
        id: 'azriel-fis-med-3',
        label: '¿Cuándo multiplico y cuándo divido al convertir unidades?',
        category: 'TRUCO',
        keywords: ['multiplico', 'divido', 'convertir', 'escalera'],
        answerMarkdown:
          'De unidad **grande a pequeña** (km → m, h → s) **multiplicas** porque caben más pedacitos.\n\nDe **pequeña a grande** (cm → m, s → min) **divides**.',
        tipText: 'Piensa en dinero: 1 billete de Bs. 100 se convierte en 100 monedas de Bs. 1 (multiplicas).'
      }
    ]
  },
  {
    campId: 'camp-fis-masa-volumen',
    topicIds: ['tema-niv-fis-masa', 'tema-niv-fis-masa-tonelada', 'tema-niv-fis-masa-volumen', 'tema-niv-fis-volumen-m3'],
    topicPrefixes: ['lab-fis-masa-volumen', 'fam-niv-fis-masa'],
    faqs: [
      {
        id: 'azriel-fis-mv-1',
        label: '¿Cuál es la diferencia entre kilogramo (masa) y Litro (volumen)?',
        category: 'ANALOGIA',
        keywords: ['masa', 'volumen', 'kg', 'litro', 'ml', 'cm3'],
        answerMarkdown:
          'La **masa (kg)** mide cuánta materia pesa en la balanza (como 1 kg de arroz).\n\nEl **volumen (L o mL)** mide cuánto espacio ocupa un líquido (como una botella de 2 L).',
        tipText: '$1\\text{ L} = 1000\\text{ mL} = 1000\\text{ cm}^3$.'
      },
      {
        id: 'azriel-fis-mv-2',
        label: '¿Cuántos Litros caben en 1 metro cúbico (m³)?',
        category: 'SOLUCION',
        keywords: ['metro', 'cubico', 'm3', 'litros', 'tanque', '1000'],
        answerMarkdown:
          'En un cubo gigante de $1\\text{ m}$ de ancho, $1\\text{ m}$ de largo y $1\\text{ m}$ de alto caben exactamente **$1000\\text{ Litros}$**.\n\n$1\\text{ m}^3 = 1000\\text{ L}$.',
        tipText: 'De m³ a Litros multiplicas por 1000.'
      },
      {
        id: 'azriel-fis-mv-3',
        label: '¿Cuántos kilogramos tiene 1 tonelada?',
        category: 'TRUCO',
        keywords: ['tonelada', 'kg', 'gramos', '1000'],
        answerMarkdown:
          '1 tonelada equivale a **$1000\\text{ kg}$** (como 1000 bolsas de arroz de 1 kilo).\n\nRecuerda la escalera de masa: $1\\text{ t} = 1000\\text{ kg}$ y $1\\text{ kg} = 1000\\text{ g}$.',
        tipText: 'Todos los saltos entre t → kg → g van de 1000 en 1000.'
      }
    ]
  },
  {
    campId: 'camp-fis-despejes-notacion',
    topicIds: ['tema-niv-fis-masa-vs-peso', 'tema-niv-fis-notacion-cientifica', 'tema-niv-fis-notacion-negativa', 'tema-niv-fis-notacion-despeje'],
    topicPrefixes: ['lab-fis-despejes', 'fam-niv-fis-notacion'],
    faqs: [
      {
        id: 'azriel-fis-desp-1',
        label: '¿Por qué mi masa en kg no cambia si viajo a la Luna?',
        category: 'ANALOGIA',
        keywords: ['masa', 'peso', 'luna', 'tierra', 'newton', 'kg'],
        answerMarkdown:
          'Porque tu **masa (kg)** es la cantidad de materia de tu cuerpo (huesos, músculos) y eso no desaparece.\n\nLo que cambia es tu **peso (N)** porque la Luna jala 6 veces más suave: $W = m \\cdot g$.',
        tipText: 'Masa = kg. Peso = Newtons (N).'
      },
      {
        id: 'azriel-fis-desp-2',
        label: '¿Cómo sé si el exponente en notación científica es positivo o negativo?',
        category: 'TRUCO',
        keywords: ['notacion', 'cientifica', 'exponente', 'positivo', 'negativo', 'ceros'],
        answerMarkdown:
          'Si el número es **grande** ($\\ge 10$, como $300\\,000$), el exponente es **positivo** ($3 \\times 10^5$).\n\nSi es **chiquito** ($< 1$, como $0.004$), el exponente es **negativo** ($4 \\times 10^{-3}$).',
        tipText: 'El número delante del $\\times 10^n$ siempre debe estar entre 1 y 9.99.'
      },
      {
        id: 'azriel-fis-desp-3',
        label: '¿Cómo despejo cuando la letra que busco está dividiendo abajo?',
        category: 'SOLUCION',
        keywords: ['despeje', 'despejar', 'denominador', 'abajo', 'formula'],
        answerMarkdown:
          'Pásala primero al otro lado **multiplicando**.\n\nEjemplo en $v = \\frac{d}{t}$:\nPaso 1: $v \\cdot t = d$\nPaso 2: $t = \\frac{d}{v}$',
        tipText: 'Nunca dejes sola a una letra en el denominador.'
      }
    ]
  },
  {
    campId: 'camp-fis-vectores',
    topicIds: ['tema-niv-fis-vec-1d', 'tema-niv-fis-vectores', 'tema-niv-fis-vec-comp', 'tema-niv-fis-vec-suma-analitica'],
    topicPrefixes: ['lab-fis-vectores', 'fam-niv-fis-vectores'],
    faqs: [
      {
        id: 'azriel-fis-vec-1',
        label: '¿Cuál es la diferencia entre escalar y vector?',
        category: 'ANALOGIA',
        keywords: ['escalar', 'vector', 'flecha', 'direccion', 'sentido'],
        answerMarkdown:
          'Un **escalar** solo necesita un número (como $25^\\circ\\text{C}$ o $4\\text{ kg}$).\n\nUn **vector** es una flecha: necesita número, dirección y sentido (como empujar $10\\text{ N}$ a la derecha).',
        tipText: 'En 1D, flechas al mismo lado suman y opuestas restan.'
      },
      {
        id: 'azriel-fis-vec-2',
        label: '¿Cuándo uso Pitágoras y cuándo uso coseno/seno?',
        category: 'SOLUCION',
        keywords: ['pitagoras', 'coseno', 'seno', 'componentes', 'resultante'],
        answerMarkdown:
          'Usa **Pitágoras** ($R = \\sqrt{F_x^2 + F_y^2}$) cuando tienes dos flechas a $90^\\circ$ y buscas la diagonal.\n\nUsa **coseno y seno** cuando tienes una flecha inclinada y buscas sus sombras $F_x$ y $F_y$.',
        tipText: 'El lado pegado al ángulo siempre usa COSENO.'
      },
      {
        id: 'azriel-fis-vec-3',
        label: '¿Puedo sumar Fx con Fy directamente?',
        category: 'ERROR_ELEGIDO',
        keywords: ['sumar', 'fx', 'fy', 'componentes', 'analitica'],
        answerMarkdown:
          '**¡No!** Las horizontales ($X$) solo se suman con horizontales, y las verticales ($Y$) solo con verticales.\n\nAl final combinas $R_x$ y $R_y$ con Pitágoras.',
        tipText: 'Ordena dos columnas separadas: $\\sum F_x$ y $\\sum F_y$.'
      }
    ]
  },
  {
    campId: 'camp-fis-cinematica',
    topicIds: ['tema-niv-fis-dist-desp', 'tema-niv-fis-mru-basico', 'tema-niv-fis-mru-velocidad-tiempo', 'tema-niv-fis-cinematica'],
    topicPrefixes: ['lab-fis-cinematica', 'fam-niv-fis-mru'],
    faqs: [
      {
        id: 'azriel-fis-mru-1',
        label: '¿Por qué mi desplazamiento puede ser cero aunque haya corrido 400 m?',
        category: 'ANALOGIA',
        keywords: ['distancia', 'desplazamiento', 'vuelta', 'cero', 'cancha'],
        answerMarkdown:
          'La **distancia** suma todos tus pasos ($400\\text{ m}$).\n\nEl **desplazamiento** mide la línea recta desde donde saliste hasta donde terminaste: si volviste al inicio, es $0\\text{ m}$.',
        tipText: 'Si el móvil regresa, el desplazamiento resta.'
      },
      {
        id: 'azriel-fis-mru-2',
        label: '¿Cómo uso el triángulo d = v · t sin equivocarme?',
        category: 'TRUCO',
        keywords: ['triangulo', 'distancia', 'velocidad', 'tiempo', 'mru'],
        answerMarkdown:
          'Tapa la letra que buscas:\n- $d = v \\cdot t$\n- $v = \\frac{d}{t}$\n- $t = \\frac{d}{v}$',
        tipText: 'Verifica siempre que velocidad y tiempo hablen en segundos.'
      },
      {
        id: 'azriel-fis-mru-3',
        label: '¿Por qué se divide entre 3.6 para pasar km/h a m/s?',
        category: 'SOLUCION',
        keywords: ['3.6', 'km/h', 'm/s', 'convertir'],
        answerMarkdown:
          'Porque $1\\text{ km} = 1000\\text{ m}$ y $1\\text{ h} = 3600\\text{ s}$, y $\\frac{1000}{3600} = \\frac{1}{3.6}$.\n\nEjemplo:\n$72\\text{ km/h} \\div 3.6 = 20\\text{ m/s}$',
        tipText: 'De km/h a m/s divides entre 3.6; al revés multiplicas por 3.6.'
      }
    ]
  },
  {
    campId: 'camp-fis-mruv',
    topicIds: ['tema-niv-fis-acel-concepto', 'tema-niv-fis-mruv', 'tema-niv-fis-mruv-distancia', 'tema-niv-fis-mruv-frenado'],
    topicPrefixes: ['lab-fis-mruv', 'fam-niv-fis-mruv', 'fam-niv-fis-acel'],
    faqs: [
      {
        id: 'azriel-fis-mruv-1',
        label: '¿Qué significa que un auto acelera a 4 m/s²?',
        category: 'ANALOGIA',
        keywords: ['aceleracion', 'm/s2', 'segundo', 'velocidad'],
        answerMarkdown:
          'Significa que **cada segundo** que pasa, su velocidad aumenta en **$4\\text{ m/s}$**.\n\nSegundo 0 → 0 m/s\nSegundo 1 → 4 m/s\nSegundo 2 → 8 m/s',
        tipText: 'Fórmula: $a = \\frac{v_f - v_0}{t}$.'
      },
      {
        id: 'azriel-fis-mruv-2',
        label: '¿Por qué la fórmula de distancia lleva 1/2 y t²?',
        category: 'SOLUCION',
        keywords: ['distancia', '1/2', 'cuadrado', 'mruv'],
        answerMarkdown:
          'Porque la velocidad no es fija: empieza en $v_0$ y sube hasta $v_f$. El promedio entre ambos trae el factor $\\frac{1}{2}$ y al multiplicar por el tiempo aparece $t^2$: $d = v_0 t + \\frac{1}{2}at^2$.',
        tipText: 'Si parte del reposo ($v_0 = 0$), queda directo $d = \\frac{1}{2}at^2$.'
      },
      {
        id: 'azriel-fis-mruv-3',
        label: '¿Qué cambia en la fórmula cuando el auto está frenando?',
        category: 'ERROR_ELEGIDO',
        keywords: ['frenar', 'frenado', 'desaceleracion', 'negativo', 'detiene'],
        answerMarkdown:
          'Al frenar la aceleración **resta** velocidad: $v_f = v_0 - a\\cdot t$.\n\nSi se detiene por completo ($v_f = 0$), el tiempo de frenado es $t = \\frac{v_0}{a}$.',
        tipText: 'Nunca sumes la aceleración cuando el problema diga "frena".'
      }
    ]
  },
  {
    campId: 'camp-fis-parabolico',
    topicIds: ['tema-niv-fis-caida-libre', 'tema-niv-fis-tiro-vert', 'tema-niv-fis-tiro-altura'],
    topicPrefixes: ['lab-fis-parabolico', 'fam-niv-fis-caida', 'fam-niv-fis-tiro'],
    faqs: [
      {
        id: 'azriel-fis-par-1',
        label: '¿Por qué en caída libre uso h = 5t²?',
        category: 'TRUCO',
        keywords: ['caida', 'libre', '5t2', 'gravedad', 'altura'],
        answerMarkdown:
          'Porque al soltar desde reposo ($v_0 = 0$) con $g = 10\\text{ m/s}^2$:\n$$h = \\frac{1}{2} g t^2 = \\frac{1}{2}(10)t^2 = 5t^2$$',
        tipText: 'Recuerda siempre elevar $t$ al cuadrado antes de multiplicar por 5.'
      },
      {
        id: 'azriel-fis-par-2',
        label: '¿Cuánto vale la velocidad en el punto más alto del tiro vertical?',
        category: 'SOLUCION',
        keywords: ['cima', 'alto', 'tiro', 'vertical', 'vuelo', 'subida'],
        answerMarkdown:
          'En la cima exacta, el objeto se detiene un instante para empezar a caer, así que **$v = 0$**.\n\nAdemás, el tiempo total de vuelo es el doble del de subida: $t_{\\text{vuelo}} = 2 t_s$.',
        tipText: 'Tiempo de subida: $t_s = v_0 / g$.'
      },
      {
        id: 'azriel-fis-par-3',
        label: '¿Por qué en altura máxima divido v₀² entre 20?',
        category: 'SOLUCION',
        keywords: ['altura', 'maxima', '20', '2g', 'tiro'],
        answerMarkdown:
          'Porque la fórmula es $h_{\\max} = \\frac{v_0^2}{2g}$ y como $g = 10\\text{ m/s}^2$, el denominador es $2 \\times 10 = 20$.',
        tipText: 'No olvides elevar $v_0$ al cuadrado antes de dividir entre 20.'
      }
    ]
  },
  {
    campId: 'camp-fis-tiro-parabolico',
    topicIds: ['tema-niv-fis-parabolico', 'tema-niv-fis-parabolico-oblicuo'],
    topicPrefixes: ['lab-fis-tiro-parabolico', 'fam-niv-fis-parabolico'],
    faqs: [
      {
        id: 'azriel-fis-tpar-1',
        label: '¿La gravedad afecta al movimiento horizontal en tiro parabólico?',
        category: 'ERROR_ELEGIDO',
        keywords: ['parabolico', 'horizontal', 'gravedad', 'eje x'],
        answerMarkdown:
          '**¡No!** La gravedad solo jala hacia abajo (eje $Y$).\n\nEn el eje horizontal ($X$) avanza como MRU sin aceleración: $x = v_x \\cdot t$.',
        tipText: 'Resuelve eje $X$ (MRU) y eje $Y$ (caída libre) por separado.'
      },
      {
        id: 'azriel-fis-tpar-2',
        label: 'En tiro oblicuo con ángulo, ¿cuál usa coseno y cuál seno?',
        category: 'SOLUCION',
        keywords: ['oblicuo', 'angulo', 'coseno', 'seno', 'vx', 'vy'],
        answerMarkdown:
          'La velocidad horizontal ($v_x$) usa **coseno**: $v_x = v_0\\cos\\theta$.\n\nLa velocidad vertical ($v_y$) usa **seno**: $v_y = v_0\\sin\\theta$.',
        tipText: 'El tiempo de subida solo depende de $v_y$: $t_s = v_y / g$.'
      },
      {
        id: 'azriel-fis-tpar-3',
        label: 'En tiro horizontal desde una mesa, ¿cuánto vale la velocidad vertical inicial?',
        category: 'TRUCO',
        keywords: ['mesa', 'horizontal', 'velocidad', 'inicial', 'vertical'],
        answerMarkdown:
          'Como sale horizontalmente, al principio no está bajando: su velocidad vertical inicial es **$v_{0y} = 0$**.\n\nPor eso el tiempo de caída se halla igual que en caída libre: $h = 5t^2$.',
        tipText: 'Primero halla el tiempo $t$ en el eje $Y$, y luego úsalo en $x = v_x \\cdot t$.'
      }
    ]
  },
  {
    campId: 'camp-fis-dinamica',
    topicIds: ['tema-niv-fis-estatica', 'tema-niv-fis-dinamica', 'tema-niv-fis-rozamiento', 'tema-niv-fis-plano-inclinado'],
    topicPrefixes: ['lab-fis-dinamica', 'fam-niv-fis-estatica', 'fam-niv-fis-dinamica', 'fam-niv-fis-plano'],
    faqs: [
      {
        id: 'azriel-fis-din-1',
        label: '¿Cómo sé cuándo un cuerpo está en equilibrio (ΣF = 0)?',
        category: 'SOLUCION',
        keywords: ['equilibrio', 'estatica', 'reposo', 'tension', 'normal'],
        answerMarkdown:
          'Cuando está **quieto (en reposo)** o se mueve a **velocidad constante**.\n\nEn ese caso, fuerzas hacia arriba = fuerzas hacia abajo ($T = W = m\\cdot g$).',
        tipText: 'Multiplica siempre la masa (kg) por $g = 10$ para hallar el peso (N).'
      },
      {
        id: 'azriel-fis-din-2',
        label: '¿Por qué la fricción se calcula con μ · N y no μ · m?',
        category: 'ERROR_ELEGIDO',
        keywords: ['friccion', 'rozamiento', 'normal', 'mu', 'masa'],
        answerMarkdown:
          'Porque la fricción depende de la **fuerza Normal ($N$)** en Newtons, no de la masa en kg.\n\nEn piso horizontal: $N = m \\cdot g$, y luego $f_r = \\mu \\cdot N$.',
        tipText: 'Paso 1: $N = m \\cdot 10$. Paso 2: $f_r = \\mu \\cdot N$.'
      },
      {
        id: 'azriel-fis-din-3',
        label: 'En un plano inclinado, ¿por qué desliza con seno y no con coseno?',
        category: 'TRUCO',
        keywords: ['plano', 'inclinado', 'rampa', 'seno', 'coseno'],
        answerMarkdown:
          'Porque el ángulo de la rampa queda pegado a la Normal (perpendicular).\n\nRegla fácil: **S**eno = **S**e desliza ($W_x = mg\\sin\\theta$).',
        tipText: 'La Normal en rampa es $N = mg\\cos\\theta$.'
      }
    ]
  },
  {
    campId: 'camp-fis-energia',
    topicIds: ['tema-niv-fis-trabajo-pot', 'tema-niv-fis-potencia-mec', 'tema-niv-fis-energia', 'tema-niv-fis-conservacion'],
    topicPrefixes: ['lab-fis-energia', 'fam-niv-fis-energia'],
    faqs: [
      {
        id: 'azriel-fis-ene-1',
        label: '¿Cuál es la diferencia entre Trabajo (Joules) y Potencia (Watts)?',
        category: 'ANALOGIA',
        keywords: ['trabajo', 'potencia', 'joules', 'watts', 'rapidez'],
        answerMarkdown:
          '**Trabajo ($W = F \\cdot d$)** es cuánta energía usaste para mover algo (en Joules).\n\n**Potencia ($P = W / t$)** es qué tan rápido lo hiciste (en Watts).',
        tipText: 'Subir una caja en 2 s requiere el mismo trabajo que en 10 s, pero 5 veces más potencia.'
      },
      {
        id: 'azriel-fis-ene-2',
        label: '¿Por qué en Energía Cinética la velocidad va al cuadrado?',
        category: 'SOLUCION',
        keywords: ['cinetica', 'potencial', 'velocidad', 'cuadrado', 'ec', 'ep'],
        answerMarkdown:
          'En $E_c = \\frac{1}{2}mv^2$, si duplicas tu velocidad, tu energía de movimiento se multiplica por **4**.\n\nPor eso frenar un auto al doble de velocidad cuesta 4 veces más.',
        tipText: 'No olvides elevar $v^2$ y dividir entre 2.'
      },
      {
        id: 'azriel-fis-ene-3',
        label: '¿Por qué no necesito la masa en conservación de energía?',
        category: 'TRUCO',
        keywords: ['conservacion', 'energia', 'masa', 'raiz', '2gh'],
        answerMarkdown:
          'Porque $m$ aparece multiplicando a ambos lados en $mgh = \\frac{1}{2}mv^2$ y se cancela.\n\nQueda directo:\n$$v = \\sqrt{2gh}$$',
        tipText: 'Recuerda sacar la raíz cuadrada al final.'
      }
    ]
  },
  {
    campId: 'camp-fis-fluidos-termo',
    topicIds: ['tema-niv-fis-dens-pres', 'tema-niv-fis-presion-solida', 'tema-niv-fis-fluidos', 'tema-niv-fis-pascal'],
    topicPrefixes: ['lab-fis-fluidos-termo', 'fam-niv-fis-hidrostatica', 'fam-niv-fis-presion'],
    faqs: [
      {
        id: 'azriel-fis-flu-1',
        label: '¿Por qué un barco de acero flota si el acero es más denso que el agua?',
        category: 'ANALOGIA',
        keywords: ['densidad', 'flota', 'hunde', 'barco', 'arquimedes'],
        answerMarkdown:
          'Porque el barco es hueco y está lleno de aire por dentro: su **densidad promedio** ($\rho = m/V$) es menor que la del agua ($1\\text{ g/cm}^3$).',
        tipText: 'Si $\\rho_{\\text{objeto}} < \\rho_{\\text{líquido}}$, el objeto flota.'
      },
      {
        id: 'azriel-fis-flu-2',
        label: '¿Cuál es la diferencia entre Pascal (Pa) y kiloPascal (kPa)?',
        category: 'SOLUCION',
        keywords: ['pascal', 'kpa', 'pa', 'hidrostatica', '1000'],
        answerMarkdown:
          'El prefijo **kilo (k)** siempre vale **1000**:\n$1\\text{ kPa} = 1000\\text{ Pa}$.\n\nEn agua pura, cada metro de profundidad suma exactamente $10\\text{ kPa}$.',
        tipText: 'Divide los Pascales entre 1000 para pasar a kPa.'
      },
      {
        id: 'azriel-fis-flu-3',
        label: '¿Por qué en una prensa hidráulica se multiplica la fuerza?',
        category: 'TRUCO',
        keywords: ['pascal', 'prensa', 'hidraulica', 'area', 'piston'],
        answerMarkdown:
          'Porque la presión se transmite igual ($\\frac{F_1}{A_1} = \\frac{F_2}{A_2}$). Si el pistón grande tiene 5 veces más área ($A_2/A_1 = 5$), la fuerza se multiplica por 5.',
        tipText: 'Multiplica por el cociente de áreas $A_2 / A_1$, nunca sumes áreas.'
      }
    ]
  },
  {
    campId: 'camp-fis-termodinamica',
    topicIds: ['tema-niv-fis-termodinamica', 'tema-niv-fis-calor-sens', 'tema-niv-fis-gases-ideales'],
    topicPrefixes: ['lab-fis-termodinamica', 'fam-niv-fis-escalas', 'fam-niv-fis-gases'],
    faqs: [
      {
        id: 'azriel-fis-ter-1',
        label: '¿Cuándo debo sumar 273 para pasar a Kelvin?',
        category: 'ERROR_ELEGIDO',
        keywords: ['kelvin', 'celsius', '273', 'temperatura', 'gases'],
        answerMarkdown:
          'De °C a Kelvin **siempre sumas 273**: $T(\\text{K}) = T(^\\circ\\text{C}) + 273$.\n\nEs obligatorio hacerlo antes de usar las fórmulas de **Gases Ideales**.',
        tipText: 'En $Q = m\\cdot c\\cdot \\Delta T$ como es una resta ($T_f - T_i$), da igual °C o K.'
      },
      {
        id: 'azriel-fis-ter-2',
        label: 'En Calor Sensible, ¿uso la temperatura final o la diferencia ΔT?',
        category: 'SOLUCION',
        keywords: ['calor', 'sensible', 'delta', 'temperatura', 'calorias'],
        answerMarkdown:
          'Siempre usas la **diferencia** $\\Delta T = T_f - T_i$ (cuántos grados subió o bajó).\n\nEjemplo: de $20^\\circ\\text{C}$ a $50^\\circ\\text{C}$, $\\Delta T = 30^\\circ\\text{C}$.',
        tipText: 'Para agua pura, $c = 1\\text{ cal}/(\\text{g}\\cdot^\\circ\\text{C})$.'
      },
      {
        id: 'azriel-fis-ter-3',
        label: '¿Qué pasa con la presión de un gas si lo aplasto a la mitad de volumen?',
        category: 'ANALOGIA',
        keywords: ['boyle', 'gas', 'presion', 'volumen', 'comprime'],
        answerMarkdown:
          'Por la Ley de Boyle ($P_1 V_1 = P_2 V_2$), si reduces el volumen a la **mitad**, las moléculas chocan el doble y la presión se **duplica**.',
        tipText: 'A temperatura constante, menor volumen = mayor presión.'
      }
    ]
  },
  {
    campId: 'camp-fis-fluidos-elec',
    topicIds: ['tema-niv-fis-coulomb', 'tema-niv-fis-electricidad', 'tema-niv-fis-circuitos', 'tema-niv-fis-pot-opt'],
    topicPrefixes: ['lab-fis-fluidos-elec', 'fam-niv-fis-ohm'],
    faqs: [
      {
        id: 'azriel-fis-ele-1',
        label: '¿Por qué en paralelo la resistencia total sale MENOR?',
        category: 'ANALOGIA',
        keywords: ['paralelo', 'serie', 'resistencia', 'equivalente', 'menor'],
        answerMarkdown:
          'Abrir un segundo carril en paralelo alivia el tráfico de electrones, así que la resistencia total baja: $R_{\\text{eq}} = \\frac{R_1 \\cdot R_2}{R_1 + R_2}$.',
        tipText: 'En serie se suman directo; en paralelo la equivalente es menor que la menor.'
      },
      {
        id: 'azriel-fis-ele-2',
        label: '¿Cómo calculo cuánto pago en Bs. en mi factura de luz?',
        category: 'SOLUCION',
        keywords: ['potencia', 'watts', 'kwh', 'bs', 'bolivianos', 'factura'],
        answerMarkdown:
          '1. Pasa Watts a kW dividiendo entre $1000$.\n2. Multiplica por las horas: $\\text{kWh} = \\text{kW} \\times \\text{h}$.\n3. Multiplica los kWh por el precio en **Bs.**',
        tipText: 'La potencia instantánea es $P = V \\cdot I$.'
      },
      {
        id: 'azriel-fis-ele-3',
        label: 'En Coulomb, ¿por qué si duplico la distancia la fuerza cae 4 veces?',
        category: 'TRUCO',
        keywords: ['coulomb', 'distancia', 'cuadrado', 'cuarta'],
        answerMarkdown:
          'Porque la distancia $r$ está al cuadrado abajo ($F = k\\frac{|q_1 q_2|}{r^2}$): si $r$ se duplica, divides entre $2^2 = 4$.',
        tipText: 'Si la distancia se triplica ($3r$), divides entre $3^2 = 9$.'
      }
    ]
  },
  {
    campId: 'camp-fis-ondas-optica',
    topicIds: ['tema-niv-fis-ondas', 'tema-niv-fis-ondas-optica'],
    topicPrefixes: ['lab-fis-ondas-optica', 'fam-niv-fis-ondas'],
    faqs: [
      {
        id: 'azriel-fis-opt-1',
        label: '¿Qué significa la frecuencia (Hz) de una onda?',
        category: 'ANALOGIA',
        keywords: ['frecuencia', 'hertz', 'onda', 'longitud', 'velocidad'],
        answerMarkdown:
          'La frecuencia en **Hertz (Hz)** es cuántas ondas completas pasan en **1 segundo**.\n\nAl multiplicarla por el largo de cada onda ($\\lambda$) obtienes la velocidad: $v = \\lambda \\cdot f$.',
        tipText: 'Si $\\lambda = 2\\text{ m}$ y $f = 5\\text{ Hz}$, $v = 10\\text{ m/s}$.'
      },
      {
        id: 'azriel-fis-opt-2',
        label: 'En un espejo plano, ¿desde dónde se mide el ángulo de reflexión?',
        category: 'ERROR_ELEGIDO',
        keywords: ['espejo', 'reflexion', 'normal', 'angulo', 'incidencia'],
        answerMarkdown:
          'Siempre se mide desde la **línea Normal** (la línea imaginaria perpendicular a $90^\\circ$ del espejo), no desde el vidrio.',
        tipText: 'Si $\\theta_i = 35^\\circ$ respecto a la Normal, entonces $\\theta_r = 35^\\circ$.'
      },
      {
        id: 'azriel-fis-opt-3',
        label: '¿Qué hago si el problema me da el ángulo respecto al espejo y no a la Normal?',
        category: 'TRUCO',
        keywords: ['90', 'espejo', 'normal', 'complemento', 'angulo'],
        answerMarkdown:
          'Como la Normal forma $90^\\circ$ con el espejo, solo restas de $90^\\circ$.\n\nEjemplo: si el rayo forma $20^\\circ$ con el espejo, con la Normal forma $90^\\circ - 20^\\circ = 70^\\circ$.',
        tipText: 'Dibuja siempre la línea punteada perpendicular (Normal) primero.'
      }
    ]
  }
];

/**
 * Devuelve las 3 preguntas frecuentes locales de Azriel ($0 tokens)
 * correspondientes al tema o laboratorio de Física.
 */
export function getLocalPhysicsCampAzrielFaqs(topicOrFamilyId: string): ReadonlyArray<PredefinedTutorQuestion> {
  const id = (topicOrFamilyId || '').toLowerCase();
  if (!id) return [];
  const entry = PHYSICS_CAMP_AZRIEL_FAQS.find(
    item =>
      item.topicIds.includes(id) ||
      item.topicPrefixes.some(prefix => id.startsWith(prefix))
  );
  return entry ? entry.faqs : [];
}
