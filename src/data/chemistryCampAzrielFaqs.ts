import type { PredefinedTutorQuestion } from '../domain/services/socraticFaqTutorService';

export interface ChemistryCampFaqEntry {
  readonly campId: string;
  readonly topicIds: ReadonlyArray<string>;
  readonly topicPrefixes: ReadonlyArray<string>;
  readonly faqs: ReadonlyArray<PredefinedTutorQuestion>;
}

/**
 * Banco semilla local de 36 dudas frecuentes (3 por cada uno de los 12 campamentos de Química)
 * para el Ayudante Socrático Azriel ($0 tokens IA).
 */
export const CHEMISTRY_CAMP_AZRIEL_FAQS: ReadonlyArray<ChemistryCampFaqEntry> = [
  {
    campId: 'camp-qui-atomo',
    topicIds: ['tema-niv-qui-materia', 'tema-niv-qui-estados', 'tema-niv-qui-cambios'],
    topicPrefixes: ['lab-qui-atomo', 'fam-niv-qui-materia'],
    faqs: [
      {
        id: 'azriel-qui-mat-1',
        label: '¿Cómo distingo una mezcla homogénea de una heterogénea?',
        category: 'ANALOGIA',
        keywords: ['mezcla', 'homogenea', 'heterogenea', 'fases', 'agua', 'sal', 'aceite'],
        answerMarkdown:
          'Mira el vaso: si ves **1 sola capa uniforme** (como agua con azúcar disuelta), es **homogénea**.\n\nSi ves **2 o más capas** (como agua con aceite o sopa de fideo), es **heterogénea**.',
        tipText: 'Homogénea = 1 fase; Heterogénea = 2 o más fases.'
      },
      {
        id: 'azriel-qui-mat-2',
        label: '¿Por qué hervir agua NO es un cambio químico?',
        category: 'ERROR_ELEGIDO',
        keywords: ['hervir', 'agua', 'fisico', 'quimico', 'estado', 'vapor'],
        answerMarkdown:
          'Porque el vapor sigue siendo **agua ($\\text{H}_2\\text{O}$)**, solo cambió de líquido a gas.\n\nEn un cambio **químico** nace una sustancia nueva (como quemar papel y obtener ceniza).',
        tipText: 'Todos los cambios de estado (derretir, hervir, congelar) son cambios físicos.'
      },
      {
        id: 'azriel-qui-mat-3',
        label: '¿Cuál es la diferencia entre evaporación y sublimación?',
        category: 'SOLUCION',
        keywords: ['evaporacion', 'sublimacion', 'solido', 'gas', 'hielo', 'seco'],
        answerMarkdown:
          '**Evaporación** es pasar de **líquido a gas**.\n\n**Sublimación** es pasar directo de **sólido a gas** sin derretirse en el camino (como el hielo seco).',
        tipText: 'Sólido → Líquido = Fusión.'
      }
    ]
  },
  {
    campId: 'camp-qui-estructura-tabla',
    topicIds: ['tema-niv-quim-atomo', 'tema-niv-qui-tabla', 'tema-niv-qui-octeto', 'tema-niv-qui-enlaces'],
    topicPrefixes: ['lab-qui-estructura', 'fam-niv-quim-atomo', 'fam-niv-qui-tabla', 'fam-niv-qui-enlaces'],
    faqs: [
      {
        id: 'azriel-qui-est-1',
        label: '¿Cómo calculo los neutrones con Z y A?',
        category: 'SOLUCION',
        keywords: ['neutrones', 'protones', 'numero', 'atomico', 'masa', 'restar'],
        answerMarkdown:
          'El número de masa ($A$) es la suma de protones ($Z$) más neutrones ($N$).\n\nPor eso solo restas:\n$$N = A - Z$$',
        tipText: 'En un átomo neutro, protones = electrones = Z.'
      },
      {
        id: 'azriel-qui-est-2',
        label: '¿Por qué un átomo busca tener 8 electrones en su última capa?',
        category: 'ANALOGIA',
        keywords: ['octeto', 'valencia', '8', 'electrones', 'capa', 'estable'],
        answerMarkdown:
          'Es la **Regla del Octeto**: tener 8 electrones externos da estabilidad total (como los Gases Nobles).\n\nSi el Cloro tiene 7, solo le falta 1 para llenar su álbum de 8.',
        tipText: 'Electrones que faltan = 8 − valencia.'
      },
      {
        id: 'azriel-qui-est-3',
        label: '¿Cuándo es enlace iónico y cuándo es covalente?',
        category: 'TRUCO',
        keywords: ['ionico', 'covalente', 'enlace', 'metal', 'no metal', 'compartir'],
        answerMarkdown:
          '**Iónico** = Metal + No Metal (uno regala electrones y otro los recibe, ej. $\\text{NaCl}$).\n\n**Covalente** = No Metal + No Metal (comparten electrones, ej. $\\text{H}_2\\text{O}$).',
        tipText: 'El catión (+) perdió electrones negativos; el anión (−) ganó electrones.'
      }
    ]
  },
  {
    campId: 'camp-qui-inorganica',
    topicIds: ['tema-niv-qui-oxidacion', 'tema-niv-quim-nomenclatura', 'tema-niv-qui-anhidridos', 'tema-niv-qui-hidroxidos'],
    topicPrefixes: ['lab-qui-inorganica', 'fam-niv-quim-nomenclatura', 'fam-niv-qui-oxidacion'],
    faqs: [
      {
        id: 'azriel-qui-ino-1',
        label: '¿Cómo hallo la valencia de un elemento en una fórmula?',
        category: 'SOLUCION',
        keywords: ['valencia', 'oxidacion', 'cero', 'subindice', 'oxigeno', 'hidrogeno'],
        answerMarkdown:
          'Usa la **Regla del Cero**: la suma de cargas debe dar $0$ ($\\text{H} = +1$, $\\text{O} = -2$).\n\nEjemplo en $\\text{H}_2\\text{SO}_4$:\n$2(+1) + x + 4(-2) = 0 \\Rightarrow x = +6$',
        tipText: 'No olvides multiplicar la valencia por el subíndice.'
      },
      {
        id: 'azriel-qui-ino-2',
        label: '¿Cuál es la diferencia entre Óxido Básico y Anhídrido?',
        category: 'ANALOGIA',
        keywords: ['oxido', 'basico', 'anhidrido', 'acido', 'metal', 'no metal'],
        answerMarkdown:
          'Ambos llevan Oxígeno ($-2$), pero:\n- **Óxido Básico** = **Metal** + Oxígeno (ej. $\\text{Fe}_2\\text{O}_3$).\n- **Anhídrido** = **No Metal** + Oxígeno (ej. $\\text{CO}_2$).',
        tipText: 'Recuerda simplificar los subíndices si ambos son pares.'
      },
      {
        id: 'azriel-qui-ino-3',
        label: '¿Por qué el hidróxido de calcio lleva paréntesis Ca(OH)₂?',
        category: 'ERROR_ELEGIDO',
        keywords: ['hidroxido', 'parentesis', 'oh', 'calcio', 'ca(oh)2'],
        answerMarkdown:
          'Porque el $2$ multiplica a **todo el grupo** $(\\text{OH})$ (2 oxígenos y 2 hidrógenos).\n\nSin paréntesis ($\\text{CaOH}_2$) parecería que solo hay 2 hidrógenos y 1 oxígeno.',
        tipText: 'Metal + $(\\text{OH})^-$ = Hidróxido.'
      }
    ]
  },
  {
    campId: 'camp-qui-acidos-sales',
    topicIds: ['tema-niv-qui-hidracidos', 'tema-niv-qui-acidos-sales', 'tema-niv-qui-sales'],
    topicPrefixes: ['lab-qui-acidos-sales'],
    faqs: [
      {
        id: 'azriel-qui-acsal-1',
        label: '¿Cómo diferencio un Ácido Hidrácido de un Oxácido?',
        category: 'TRUCO',
        keywords: ['hidracido', 'oxacido', 'acido', 'oxigeno', 'hcl', 'h2so4'],
        answerMarkdown:
          'Ambos empiezan con $\\text{H}$ adelante, pero:\n- **Hidrácido** NO tiene oxígeno ($\\text{HCl}$, $\\text{H}_2\\text{S}$, termina en -hídrico).\n- **Oxácido** SÍ tiene oxígeno al final ($\\text{H}_2\\text{SO}_4$, $\\text{HNO}_3$).',
        tipText: 'Mira si la fórmula termina con O o no.'
      },
      {
        id: 'azriel-qui-acsal-2',
        label: '¿Cómo sé si una sal es Binaria (-uro) o una Oxisal (-ato/-ito)?',
        category: 'SOLUCION',
        keywords: ['sal', 'binaria', 'oxisal', 'nacl', 'caco3', 'uro', 'ato'],
        answerMarkdown:
          '- **Sal Binaria** = 2 elementos (Metal + No Metal, sin oxígeno): $\\text{NaCl}$ = Clor**uro** de sodio.\n- **Oxisal** = 3 elementos (Metal + No Metal + Oxígeno): $\\text{CaCO}_3$ = Carbon**ato** de calcio.',
        tipText: 'Sin oxígeno = -uro; con oxígeno = -ito / -ato.'
      },
      {
        id: 'azriel-qui-acsal-3',
        label: '¿De dónde salen los ácidos oxácidos?',
        category: 'ANALOGIA',
        keywords: ['oxacido', 'anhidrido', 'agua', 'h2so4', 'formacion'],
        answerMarkdown:
          'Nacen al sumar un **Anhídrido + Agua**:\n$$\\text{SO}_3 + \\text{H}_2\\text{O} \\longrightarrow \\text{H}_2\\text{SO}_4$$',
        tipText: 'Óxido Básico + Agua = Hidróxido; Anhídrido + Agua = Oxácido.'
      }
    ]
  },
  {
    campId: 'camp-qui-reacciones',
    topicIds: ['tema-niv-qui-reacciones', 'tema-niv-quim-balanceo', 'tema-niv-qui-conservacion-masa'],
    topicPrefixes: ['lab-qui-reacciones', 'fam-niv-quim-balanceo', 'fam-niv-qui-reacciones'],
    faqs: [
      {
        id: 'azriel-qui-rea-1',
        label: '¿Cuál es la diferencia entre síntesis y combustión?',
        category: 'ANALOGIA',
        keywords: ['sintesis', 'combustion', 'descomposicion', 'reaccion', 'co2'],
        answerMarkdown:
          '**Síntesis** junta dos cosas en un solo producto ($A + B \\to AB$).\n\n**Combustión** quema con $\\text{O}_2$ y siempre produce $\\text{CO}_2 + \\text{H}_2\\text{O}$.',
        tipText: 'Descomposición es lo opuesto a síntesis: 1 reactivo se rompe en 2 o más productos.'
      },
      {
        id: 'azriel-qui-rea-2',
        label: '¿Por qué no puedo cambiar los números chiquitos (subíndices) al balancear?',
        category: 'ERROR_ELEGIDO',
        keywords: ['balanceo', 'subindice', 'coeficiente', 'tanteo', 'h2o'],
        answerMarkdown:
          'Porque si cambias un subíndice **cambias la sustancia**: $\\text{H}_2\\text{O}$ es agua potable, pero $\\text{H}_2\\text{O}_2$ es agua oxigenada.\n\nSolo puedes cambiar los **coeficientes grandes** de adelante.',
        tipText: 'Orden de balanceo: Metales → No Metales → H → O.'
      },
      {
        id: 'azriel-qui-rea-3',
        label: '¿Qué dice la Ley de Lavoisier (Conservación de la Masa)?',
        category: 'SOLUCION',
        keywords: ['lavoisier', 'masa', 'conservacion', 'reactivos', 'productos'],
        answerMarkdown:
          'Que en una reacción cerrada la materia no se pierde: la suma de gramos de los reactivos es **exactamente igual** a la suma de gramos de los productos.',
        tipText: 'Si reaccionan 4 g + 32 g, obtienes 36 g.'
      }
    ]
  },
  {
    campId: 'camp-qui-estequiometria',
    topicIds: ['tema-niv-quim-estequiometria', 'tema-niv-quim-moles', 'tema-niv-qui-moles-a-gramos', 'tema-niv-qui-avogadro'],
    topicPrefixes: ['lab-qui-estequiometria', 'fam-niv-quim-masa-molar', 'fam-niv-quim-moles-gramos'],
    faqs: [
      {
        id: 'azriel-qui-estq-1',
        label: '¿Cómo calculo la Masa Molar de un compuesto como H₂O?',
        category: 'SOLUCION',
        keywords: ['masa', 'molar', 'g/mol', 'subindice', 'h2o'],
        answerMarkdown:
          'Multiplica la masa atómica de cada elemento por su subíndice y suma:\n- $\\text{H}$: $2 \\times 1 = 2$\n- $\\text{O}$: $1 \\times 16 = 16$\nTotal: $2 + 16 = 18\\text{ g/mol}$',
        tipText: 'Nunca olvides multiplicar por el subíndice.'
      },
      {
        id: 'azriel-qui-estq-2',
        label: '¿Cuándo divido y cuándo multiplico para pasar gramos ↔ moles?',
        category: 'TRUCO',
        keywords: ['gramos', 'moles', 'dividir', 'multiplicar', 'n=m/M'],
        answerMarkdown:
          'De **gramos a moles** divides: $n = \\frac{m}{M}$.\n\nDe **moles a gramos** multiplicas: $m = n \\cdot M$.',
        tipText: 'Ejemplo: 36 g de agua (18 g/mol) son $36 \\div 18 = 2\\text{ moles}$.'
      },
      {
        id: 'azriel-qui-estq-3',
        label: '¿Qué es el Número de Avogadro (6.02 × 10²³)?',
        category: 'ANALOGIA',
        keywords: ['avogadro', 'mol', 'particulas', 'moleculas', '6.02'],
        answerMarkdown:
          'Es la "docena gigante" de los químicos: así como 1 docena siempre son 12 panes, **1 mol** siempre tiene **$6.02 \\times 10^{23}$ partículas**.',
        tipText: 'Para hallar partículas, multiplica los moles por $6.02 \\times 10^{23}$.'
      }
    ]
  },
  {
    campId: 'camp-qui-estequiometria-reacciones',
    topicIds: ['tema-niv-qui-mol-mol', 'tema-niv-qui-masa-masa', 'tema-niv-qui-reactivo-limitante', 'tema-niv-qui-volumen-molar', 'tema-niv-qui-rendimiento-pureza'],
    topicPrefixes: ['lab-qui-estequiometria-reacciones', 'fam-niv-quim-estequiometria'],
    faqs: [
      {
        id: 'azriel-qui-er-1',
        label: 'En estequiometría masa–masa, ¿por qué no puedo usar gramos directo con los coeficientes?',
        category: 'ERROR_ELEGIDO',
        keywords: ['masa-masa', 'gramos', 'moles', 'coeficientes', 'puente'],
        answerMarkdown:
          'Porque los coeficientes de la ecuación balanceada cuentan **moles** (cantidad de moléculas), no gramos.\n\nPor eso el puente obligatorio es: $\\text{g A} \\to \\text{mol A} \\to \\text{mol B} \\to \\text{g B}$.',
        tipText: 'Nunca compares gramos directo sin pasar por moles.'
      },
      {
        id: 'azriel-qui-er-2',
        label: '¿Cómo encuentro el Reactivo Limitante en 10 segundos?',
        category: 'TRUCO',
        keywords: ['reactivo', 'limitante', 'exceso', 'acaba', 'primero'],
        answerMarkdown:
          'Divide los **moles disponibles** de cada reactivo entre su **coeficiente** en la ecuación balanceada.\n\nEl número **más pequeño** te señala cuál reactivo se acaba primero (Limitante).',
        tipText: 'El reactivo limitante es el que decide cuánto producto se forma.'
      },
      {
        id: 'azriel-qui-er-3',
        label: '¿Qué pasa con el reactivo que sobra al terminar la reacción?',
        category: 'ANALOGIA',
        keywords: ['exceso', 'sobra', 'limitante', 'panes', 'salchichas'],
        answerMarkdown:
          'Se queda sin reaccionar y se llama **Reactivo en Exceso**.\n\nComo tener 10 panes y 3 salchichas: haces 3 hot dogs y sobran 7 panes.',
        tipText: 'Siempre verifica que la ecuación esté balanceada antes de empezar.'
      }
    ]
  },
  {
    campId: 'camp-qui-soluciones',
    topicIds: ['tema-niv-qui-soluto-solvente', 'tema-niv-quim-soluciones', 'tema-niv-qui-diluciones'],
    topicPrefixes: ['lab-qui-soluciones', 'fam-niv-quim-soluciones'],
    faqs: [
      {
        id: 'azriel-qui-sol-1',
        label: 'En % m/m, ¿divido entre el agua o entre el total de la mezcla?',
        category: 'ERROR_ELEGIDO',
        keywords: ['porcentaje', 'masa', 'soluto', 'solvente', 'solucion', 'total'],
        answerMarkdown:
          'Siempre divides entre la **masa TOTAL** ($m_{\\text{soluto}} + m_{\\text{solvente}}$).\n\nSi mezclas $20\\text{ g}$ de sal con $80\\text{ g}$ de agua, el total es $100\\text{ g}$, así que hay $20\\%$.',
        tipText: 'Soluto = lo que se disuelve (menor cantidad); Solvente = el que disuelve (agua).'
      },
      {
        id: 'azriel-qui-sol-2',
        label: '¿Por qué debo pasar los mililitros (mL) a Litros (L) en Molaridad?',
        category: 'SOLUCION',
        keywords: ['molaridad', 'litros', 'ml', '1000', 'concentracion'],
        answerMarkdown:
          'Porque la Molaridad ($M = \\frac{n}{V}$) se define como moles por cada **Litro**.\n\nDivide los $\\text{mL}$ entre $1000$ antes de usar la fórmula ($500\\text{ mL} = 0.5\\text{ L}$).',
        tipText: '$1\\text{ L} = 1000\\text{ mL}$.'
      },
      {
        id: 'azriel-qui-sol-3',
        label: 'En diluciones (C₁V₁ = C₂V₂), ¿qué pasa al agregar agua?',
        category: 'ANALOGIA',
        keywords: ['dilucion', 'agua', 'concentracion', 'c1v1'],
        answerMarkdown:
          'El soluto (azúcar o sal) sigue siendo el mismo, pero al haber más agua, la concentración **disminuye**.\n\nSi duplicas el volumen, la concentración baja a la mitad.',
        tipText: 'Usa $C_2 = \\frac{C_1 \\cdot V_1}{V_2}$.'
      }
    ]
  },
  {
    campId: 'camp-qui-gases-ph',
    topicIds: ['tema-niv-qui-boyle', 'tema-niv-qui-charles', 'tema-niv-quim-gases'],
    topicPrefixes: ['lab-qui-gases-ph', 'fam-niv-quim-gases'],
    faqs: [
      {
        id: 'azriel-qui-gas-1',
        label: '¿Por qué en la Ley de Boyle si baja el volumen sube la presión?',
        category: 'ANALOGIA',
        keywords: ['boyle', 'presion', 'volumen', 'inversa', 'jeringa'],
        answerMarkdown:
          'Porque las moléculas quedan más apretadas y chocan más veces contra las paredes.\n\nSi comprimes el volumen a la mitad, la presión se duplica ($P_1 V_1 = P_2 V_2$).',
        tipText: 'Boyle es inversa; Charles es directa.'
      },
      {
        id: 'azriel-qui-gas-2',
        label: '¿Por qué debo pasar °C a Kelvin en Ley de Charles y PV = nRT?',
        category: 'ERROR_ELEGIDO',
        keywords: ['kelvin', 'celsius', '273', 'charles', 'pvnrt'],
        answerMarkdown:
          'Porque en grados Celsius hay temperaturas $0^\\circ\\text{C}$ o negativas que arruinarían las divisiones.\n\nSiempre suma $273$: $T(\\text{K}) = ^\\circ\\text{C} + 273$.',
        tipText: '$27^\\circ\\text{C} + 273 = 300\\text{ K}$.'
      },
      {
        id: 'azriel-qui-gas-3',
        label: '¿Cuánto vale la constante R en PV = nRT?',
        category: 'SOLUCION',
        keywords: ['constante', 'r', '0.082', 'pvnrt', 'atm'],
        answerMarkdown:
          'Cuando la presión está en **atm** y el volumen en **Litros**, la constante vale **$R = 0.082\\text{ atm}\\cdot\\text{L}/(\\text{mol}\\cdot\\text{K})$**.',
        tipText: 'Multiplica primero $n \\cdot R \\cdot T$ y luego divide.'
      }
    ]
  },
  {
    campId: 'camp-qui-acidos-ph',
    topicIds: ['tema-niv-quim-acidos-bases', 'tema-niv-qui-poh', 'tema-niv-qui-neutralizacion'],
    topicPrefixes: ['lab-qui-acidos-ph', 'fam-niv-quim-ph'],
    faqs: [
      {
        id: 'azriel-qui-ph-1',
        label: '¿Un pH de 12 es más ácido o más básico?',
        category: 'ERROR_ELEGIDO',
        keywords: ['ph', 'acido', 'base', 'neutro', '12', '7'],
        answerMarkdown:
          'Es **BÁSICO (alcalino)**.\n\nRecuerda la regla: menor que 7 es **ácido** (limón), igual a 7 es **neutro** (agua), mayor que 7 es **base** (jabón, lavandina).',
        tipText: 'Mientras más bajo el pH (cerca de 0), más ácido.'
      },
      {
        id: 'azriel-qui-ph-2',
        label: '¿Cómo hallo el pOH si conozco el pH?',
        category: 'TRUCO',
        keywords: ['poh', 'ph', '14', 'restar'],
        answerMarkdown:
          'Siempre suman $14$: $\\text{pH} + \\text{pOH} = 14$.\n\nSi $\\text{pH} = 3$, entonces $\\text{pOH} = 14 - 3 = 11$.',
        tipText: 'Piensa en Bs. 14 repartidos en dos bolsillos.'
      },
      {
        id: 'azriel-qui-ph-3',
        label: '¿Qué se produce siempre en una neutralización ácido–base?',
        category: 'SOLUCION',
        keywords: ['neutralizacion', 'sal', 'agua', 'acido', 'base'],
        answerMarkdown:
          'Siempre se forma una **Sal** y **Agua ($\\text{H}_2\\text{O}$)**.\n\nEjemplo: $\\text{HCl} + \\text{NaOH} \\to \\text{NaCl} + \\text{H}_2\\text{O}$.',
        tipText: 'Un antiácido estomacal neutraliza el exceso de ácido del estómago.'
      }
    ]
  },
  {
    campId: 'camp-qui-organica-fisico',
    topicIds: ['tema-niv-qui-carbono', 'tema-niv-quim-organica', 'tema-niv-qui-alquenos-alquinos', 'tema-niv-qui-isomeria'],
    topicPrefixes: ['lab-qui-organica-ph', 'fam-niv-quim-hidrocarburos'],
    faqs: [
      {
        id: 'azriel-qui-org-1',
        label: '¿Cómo recuerdo los primeros 4 prefijos (Met, Et, Prop, But)?',
        category: 'TRUCO',
        keywords: ['met', 'et', 'prop', 'but', 'prefijos', 'carbono'],
        answerMarkdown:
          'Memoriza esta frase divertida: **"Mi Elefante Pesa Bastante"** → **M**et (1), **E**t (2), **P**rop (3), **B**ut (4).\n\nDel 5 en adelante son como figuras: Pent (5), Hex (6), Hept (7).',
        tipText: 'El carbono siempre forma 4 enlaces.'
      },
      {
        id: 'azriel-qui-org-2',
        label: '¿Cómo diferencio Alcanos, Alquenos y Alquinos?',
        category: 'SOLUCION',
        keywords: ['alcano', 'alqueno', 'alquino', '2n+2', '2n', 'doble', 'triple'],
        answerMarkdown:
          'Usa el orden de las vocales **a - e - i**:\n- Alc**a**no (simple): $\\text{C}_n\\text{H}_{2n+2}$\n- Alqu**e**no (doble): $\\text{C}_n\\text{H}_{2n}$\n- Alqu**i**no (triple): $\\text{C}_n\\text{H}_{2n-2}$',
        tipText: 'Cada enlace extra entre carbonos quita 2 hidrógenos.'
      },
      {
        id: 'azriel-qui-org-3',
        label: '¿Por qué los carbonos del medio llevan CH₂ y los de la punta CH₃?',
        category: 'ANALOGIA',
        keywords: ['ch3', 'ch2', 'semidesarrollada', 'enlaces', 'cuatro'],
        answerMarkdown:
          'Porque el carbono tiene **4 manos**.\n\nEl de la punta solo agarra 1 carbono vecino, así que le quedan 3 manos para hidrógenos ($\\text{CH}_3$). El del medio agarra 2 carbonos vecinos, así que le quedan 2 manos ($\\text{CH}_2$).',
        tipText: 'Enlaces con C + Hidrógenos siempre suma 4.'
      }
    ]
  },
  {
    campId: 'camp-qui-grupos-bio',
    topicIds: ['tema-niv-qui-grupos', 'tema-niv-qui-carbonilo', 'tema-niv-qui-acidos-carboxilicos', 'tema-niv-qui-biomoleculas'],
    topicPrefixes: ['lab-qui-grupos-bio', 'fam-niv-quim-grupos'],
    faqs: [
      {
        id: 'azriel-qui-bio-1',
        label: '¿Cómo diferencio un alcohol orgánico (−OH) de un hidróxido (NaOH)?',
        category: 'ERROR_ELEGIDO',
        keywords: ['alcohol', 'hidroxido', 'oh', 'etanol', 'naoh'],
        answerMarkdown:
          'Si el $-\\text{OH}$ está pegado a una cadena de **Carbonos** ($\\text{CH}_3\\text{CH}_2\\text{OH}$), es un **Alcohol**.\n\nSi está pegado a un **Metal** ($\\text{NaOH}$), es un **Hidróxido inorgánico**.',
        tipText: 'Los alcoholes terminan en "-ol" (Etanol).'
      },
      {
        id: 'azriel-qui-bio-2',
        label: '¿Cómo reconozco Aldehído (−CHO) vs. Ácido (−COOH)?',
        category: 'SOLUCION',
        keywords: ['aldehido', 'cetona', 'acido', 'carboxilico', 'cho', 'cooh'],
        answerMarkdown:
          '- $-\\text{CHO}$ (1 oxígeno en la punta) = **Aldehído** (-al)\n- $-\\text{CO}-$ (1 oxígeno en el medio) = **Cetona** (-ona)\n- $-\\text{COOH}$ (2 oxígenos) = **Ácido Carboxílico** (-oico, como el vinagre)',
        tipText: 'Cuenta los oxígenos: 2 oxígenos al final es $-\\text{COOH}$ (Ácido).'
      },
      {
        id: 'azriel-qui-bio-3',
        label: '¿De qué están hechas las proteínas, los glúcidos y los lípidos?',
        category: 'ANALOGIA',
        keywords: ['biomoleculas', 'proteinas', 'aminoacidos', 'glucidos', 'lipidos'],
        answerMarkdown:
          '- **Glúcidos** (energía rápida): hechos de monosacáridos (glucosa).\n- **Proteínas** (músculos y enzimas): hechas de **aminoácidos**.\n- **Lípidos** (reserva): hechos de ácidos grasos.',
        tipText: 'ADN y ARN están hechos de nucleótidos.'
      }
    ]
  }
];

/**
 * Devuelve las 3 preguntas frecuentes locales de Azriel ($0 tokens)
 * correspondientes al tema o laboratorio de Química.
 */
export function getLocalChemistryCampAzrielFaqs(topicOrFamilyId: string): ReadonlyArray<PredefinedTutorQuestion> {
  const id = (topicOrFamilyId || '').toLowerCase();
  if (!id) return [];
  const entry = CHEMISTRY_CAMP_AZRIEL_FAQS.find(
    item =>
      item.topicIds.includes(id) ||
      item.topicPrefixes.some(prefix => id.startsWith(prefix))
  );
  return entry ? entry.faqs : [];
}
