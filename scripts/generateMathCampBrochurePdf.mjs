import fs from 'node:fs';
import path from 'node:path';
import { jsPDF } from 'jspdf';

const OUTPUT_DIR = path.resolve('public', 'brochures');
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'Brochure-Campamento-Matematicas-2026-Pro.pdf');

const MATH_CAMPS = [
  {
    num: '01',
    sym: '+/-',
    name: 'Suma y Resta',
    desc: 'Sumas con llevadas, restas prestándose, restas con ceros (Truco Ninja -1) y problemas reales.',
    grade: '4° a 5° Prim.',
    weeks: '3 sem.',
    rgb: [16, 185, 129]
  },
  {
    num: '02',
    sym: '×/÷',
    name: 'Multiplicación y División',
    desc: 'Multiplicación de 1 y 2 cifras, división exacta/residuo, divisor de 2 cifras y problemas de 4 operaciones.',
    grade: '4° a 6° Prim.',
    weeks: '3 sem.',
    rgb: [5, 150, 105]
  },
  {
    num: '03',
    sym: 'a/b',
    name: 'Fracciones desde Cero',
    desc: 'Mixtas, equivalentes, homogéneas, MCM en heterogéneas, multiplicación y división de fracciones.',
    grade: '5° Prim. - 1° Sec.',
    weeks: '4 sem.',
    rgb: [20, 184, 166]
  },
  {
    num: '04',
    sym: '0.1',
    name: 'Decimales sin Errores',
    desc: 'Valor posicional (base 10), comparación/redondeo, suma/resta alineando la coma, multiplicación y división.',
    grade: '5° Prim. - 1° Sec.',
    weeks: '4 sem.',
    rgb: [249, 115, 22]
  },
  {
    num: '05',
    sym: '%',
    name: 'Porcentajes y Vida Real',
    desc: 'Conversión Fracción, Decimal y %, atajos mentales, descuentos/IVA y variación porcentual.',
    grade: '6° Prim. - 2° Sec.',
    weeks: '3 sem.',
    rgb: [251, 146, 60]
  },
  {
    num: '06',
    sym: 'km',
    name: 'Sistemas de Unidades',
    desc: 'Escalera métrica (km-mm), masa, litros, tiempo, áreas/volúmenes y velocidad (km/h a m/s).',
    grade: '6° Prim. - 3° Sec.',
    weeks: '4 sem.',
    rgb: [234, 179, 8]
  },
  {
    num: '07',
    sym: '3:x',
    name: 'Regla de Tres y Proporcionalidad',
    desc: 'Razones, regla de tres directa, inversa, compuesta, repartos proporcionales y escalas.',
    grade: '1° a 3° Sec.',
    weeks: '4 sem.',
    rgb: [217, 119, 6]
  },
  {
    num: '08',
    sym: '( )',
    name: 'Aritmética de Secundaria',
    desc: 'Enteros y signos, PEMDAS, primos/divisibilidad, MCM/MCD, potencias/raíces y notación científica.',
    grade: '1° a 2° Sec.',
    weeks: '4 sem.',
    rgb: [245, 158, 11]
  },
  {
    num: '09',
    sym: 'x+y',
    name: 'Álgebra Básica y Polinomios',
    desc: 'Términos semejantes, valor numérico, leyes de exponentes y multiplicación/división de monomios.',
    grade: '2° a 3° Sec.',
    weeks: '4 sem.',
    rgb: [234, 88, 12]
  },
  {
    num: '10',
    sym: 'a²',
    name: 'Productos Notables y Factorización I',
    desc: 'Factor común, agrupación, binomio al cuadrado, trinomio cuadrado perfecto y diferencia de cuadrados.',
    grade: '2° a 4° Sec.',
    weeks: '4 sem.',
    rgb: [194, 65, 12]
  },
  {
    num: '11',
    sym: 'x³',
    name: 'Factorización II: Trinomios y Ruffini',
    desc: 'Trinomio x²+bx+c, Aspa Simple, suma y diferencia de cubos y Regla de Ruffini paso a paso.',
    grade: '3° a 5° Sec.',
    weeks: '4 sem.',
    rgb: [180, 83, 9]
  },
  {
    num: '12',
    sym: 'x=',
    name: 'Ecuaciones (1° y 2° Grado)',
    desc: 'Ecuaciones lineales, con paréntesis, con fracciones, planteo/inecuaciones y cuadráticas.',
    grade: '2° a 5° Sec.',
    weeks: '4 sem.',
    rgb: [154, 52, 18]
  },
  {
    num: '13',
    sym: '{x,y}',
    name: 'Sistemas de Ecuaciones 2×2',
    desc: 'Métodos de Sustitución, Igualación, Reducción y problemas reales con dos incógnitas.',
    grade: '3° a 5° Sec.',
    weeks: '4 sem.',
    rgb: [124, 45, 18]
  },
  {
    num: '14',
    sym: 'A=bh',
    name: 'Geometría Plana',
    desc: 'Ángulos, triángulos, cuadriláteros/polígonos, Teorema de Pitágoras y circunferencia.',
    grade: '2° a 5° Sec.',
    weeks: '4 sem.',
    rgb: [217, 119, 6]
  },
  {
    num: '15',
    sym: '3D',
    name: 'Geometría del Espacio (3D)',
    desc: 'Cubos, prismas, cilindros, conos/pirámides (1/3), esferas y área superficial total.',
    grade: '3° a 6° Sec.',
    weeks: '4 sem.',
    rgb: [180, 83, 9]
  },
  {
    num: '16',
    sym: 'P%',
    name: 'Estadística y Probabilidad',
    desc: 'Media, mediana, moda, probabilidad clásica, tablas de frecuencia (%) y rango.',
    grade: '2° a 5° Sec.',
    weeks: '3 sem.',
    rgb: [14, 165, 233]
  },
  {
    num: '17',
    sym: 'sen',
    name: 'Trigonometría 1: Fundamentos',
    desc: 'Grados y radianes, SOHCAHTOA, ángulos notables (30°/45°/60°) y signos por cuadrantes.',
    grade: '4° a 5° Sec.',
    weeks: '4 sem.',
    rgb: [146, 64, 14]
  },
  {
    num: '18',
    sym: 'cos',
    name: 'Trigonometría 2: Identidades y Leyes',
    desc: 'Identidad pitagórica, Ley de Senos, Ley de Cosenos y problemas de alturas y elevación.',
    grade: '5° a 6° Sec.',
    weeks: '4 sem.',
    rgb: [120, 53, 15]
  },
  {
    num: '19',
    sym: 'f(x)',
    name: 'Funciones: Recta, Parábola y Exp.',
    desc: 'Evaluación y dominio, función lineal (y=mx+b), parábola/vértice y función exponencial.',
    grade: '5° a 6° Sec.',
    weeks: '3 sem.',
    rgb: [99, 102, 241]
  },
  {
    num: '20',
    sym: 'log',
    name: 'Logaritmos y Ecuaciones',
    desc: 'Definición de logaritmo, propiedades (producto/cociente/potencia), cambio de base y ecuaciones.',
    grade: '5° a 6° Sec.',
    weeks: '3 sem.',
    rgb: [79, 70, 229]
  },
  {
    num: '21',
    sym: 'Bs.',
    name: 'Educación Financiera Escolar',
    desc: 'Presupuesto y ahorro semanal (Bs.), comparar ofertas por precio unitario e interés simple.',
    grade: '5° Prim. - 3° Sec.',
    weeks: '3 sem.',
    rgb: [16, 185, 129]
  }
];

function drawArrowRight(doc, x1, y, x2, rgb = [148, 163, 184]) {
  doc.setDrawColor(rgb[0], rgb[1], rgb[2]);
  doc.setFillColor(rgb[0], rgb[1], rgb[2]);
  doc.setLineWidth(0.7);
  doc.line(x1, y, x2 - 1.6, y);
  doc.triangle(x2 - 1.8, y - 1.3, x2 - 1.8, y + 1.3, x2, y, 'F');
}

function drawPageFooter(doc, pageNum, totalPages) {
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.3);
  doc.line(14, 282, 196, 282);
  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text('proyectoedu.cloud  ·  Escuela de Matemáticas SELAH  ·  Brochure Oficial 2026', 14, 288);
  doc.setFont('helvetica', 'bold');
  doc.text(`Página ${pageNum} de ${totalPages}`, 175, 288);
}

function drawSubHeader(doc, tag, title) {
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, 210, 26, 'F');
  doc.setFillColor(16, 185, 129);
  doc.rect(0, 26, 210, 1.8, 'F');

  doc.setTextColor(52, 211, 153);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text(tag, 14, 10);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.text(title, 14, 19.5);
}

function drawPageOne(doc) {
  // Fondo hero oscuro
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, 210, 96, 'F');

  // Plano cartesiano + parábola + triángulo rectángulo
  doc.setDrawColor(30, 41, 59);
  doc.setLineWidth(0.5);
  for (let gx = 135; gx <= 198; gx += 9) doc.line(gx, 10, gx, 84);
  for (let gy = 12; gy <= 84; gy += 9) doc.line(135, gy, 198, gy);

  // Ejes cyan
  doc.setDrawColor(6, 182, 212);
  doc.setLineWidth(0.8);
  doc.line(166, 12, 166, 82);
  doc.line(137, 66, 197, 66);

  // Parábola emerald
  doc.setDrawColor(16, 185, 129);
  doc.setLineWidth(1.4);
  let prevX = 143;
  let prevY = 66 - Math.pow((prevX - 166) / 6.5, 2) * 3.4;
  for (let px = 145; px <= 189; px += 2) {
    const py = 66 - Math.pow((px - 166) / 6.5, 2) * 3.4;
    doc.line(prevX, prevY, px, py);
    prevX = px;
    prevY = py;
  }

  // Triángulo rectángulo dorado en esquina inferior derecha del gráfico
  doc.setDrawColor(245, 158, 11);
  doc.setLineWidth(0.8);
  doc.triangle(172, 66, 193, 66, 193, 48, 'S');
  doc.setFillColor(245, 158, 11);
  doc.circle(166, 66, 2.2, 'F');

  // Etiqueta matemática sutil
  doc.setTextColor(148, 163, 184);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('f(x) = ax² + bx + c', 140, 18);

  // Barra inferior del hero
  doc.setFillColor(16, 185, 129);
  doc.rect(0, 96, 210, 2.5, 'F');

  // Pill superior
  doc.setFillColor(6, 78, 59);
  doc.roundedRect(14, 13, 94, 7.5, 2, 2, 'F');
  doc.setTextColor(110, 231, 183);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('PROYECTOEDU.CLOUD  ·  ESCUELA DE MATEMÁTICAS', 18, 18.2);

  // Título portada
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.text('CAMPAMENTO INTENSIVO', 14, 33);
  doc.setTextColor(52, 211, 153);
  doc.text('DE MATEMÁTICAS 2026', 14, 43);

  doc.setTextColor(203, 213, 225);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  const subLines = doc.splitTextToSize(
    'Programa práctico de nivelación y dominio total: desde 4° de Primaria hasta 6° de Secundaria. Sin memorización ciega, con método socrático paso a paso.',
    114
  );
  doc.text(subLines, 14, 53);

  // 3 KPI Badges en el hero
  const kpis = [
    { val: '21', lbl: 'Campamentos' },
    { val: '4°P - 6°S', lbl: 'Todos los grados' },
    { val: '20% OFF', lbl: 'Cupón CAMP20' }
  ];
  kpis.forEach((k, idx) => {
    const kx = 14 + idx * 39;
    doc.setFillColor(30, 41, 59);
    doc.setDrawColor(51, 65, 85);
    doc.roundedRect(kx, 74, 36, 15, 2, 2, 'FD');
    doc.setTextColor(52, 211, 153);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text(k.val, kx + 3, 81);
    doc.setTextColor(148, 163, 184);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.text(k.lbl, kx + 3, 86.5);
  });

  // Sección: Antes vs Después
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('POR QUÉ ESTE CAMPAMENTO TRANSFORMA LOS RESULTADOS', 14, 109);

  // Card ANTES
  doc.setFillColor(255, 241, 242);
  doc.setDrawColor(253, 164, 175);
  doc.roundedRect(14, 114, 88, 57, 3, 3, 'FD');
  doc.setFillColor(225, 29, 72);
  doc.roundedRect(14, 114, 88, 9.5, 2, 2, 'F');
  doc.setFillColor(255, 255, 255);
  doc.circle(20, 118.8, 2.5, 'F');
  doc.setTextColor(225, 29, 72);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('×', 18.9, 120.2);
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(9.2);
  doc.text('ESTUDIO TRADICIONAL (SIN MÉTODO)', 25, 120.2);

  const beforeItems = [
    '• Arrastra lagunas de años anteriores sin saberlo.',
    '• Memoriza fórmulas que olvida a la semana.',
    '• Se frustra cuando cambia un signo o enunciado.',
    '• El padre no sabe exactamente en qué falla.'
  ];
  doc.setTextColor(136, 19, 55);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.7);
  beforeItems.forEach((txt, i) => {
    doc.text(doc.splitTextToSize(txt, 79), 18, 131 + i * 10);
  });

  // Card DESPUÉS
  doc.setFillColor(236, 253, 245);
  doc.setDrawColor(110, 231, 183);
  doc.roundedRect(108, 114, 88, 57, 3, 3, 'FD');
  doc.setFillColor(5, 150, 105);
  doc.roundedRect(108, 114, 88, 9.5, 2, 2, 'F');
  doc.setFillColor(255, 255, 255);
  doc.circle(114, 118.8, 2.5, 'F');
  doc.setDrawColor(5, 150, 105);
  doc.setLineWidth(0.55);
  doc.line(112.7, 118.9, 113.6, 119.9);
  doc.line(113.6, 119.9, 115.4, 117.7);
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(9.2);
  doc.text('MÉTODO SELAH (CON CAMPAMENTOS)', 119, 120.2);

  const afterItems = [
    '• Diagnóstico inicial ubica su punto exacto.',
    '• Pistas socráticas + Trucos Ninja paso a paso.',
    '• Resuelve problemas reales con seguridad.',
    '• Boletín claro de avance por módulo.'
  ];
  doc.setTextColor(6, 78, 59);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.7);
  afterItems.forEach((txt, i) => {
    doc.text(doc.splitTextToSize(txt, 79), 112, 131 + i * 10);
  });

  // Diagrama de Ruta Progresiva (4 Etapas)
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('MAPA DE PROGRESO: 4 ETAPAS DE DOMINIO', 14, 186);

  const stages = [
    {
      step: 'ETAPA 1',
      title: 'Bases Sólidas',
      range: 'Camp. 01 al 05',
      desc: 'Suma, resta, multiplicación, división, fracciones, decimales y %.',
      rgb: [16, 185, 129]
    },
    {
      step: 'ETAPA 2',
      title: 'Puente Secundaria',
      range: 'Camp. 06 al 09',
      desc: 'Unidades, regla de tres, PEMDAS y álgebra básica.',
      rgb: [245, 158, 11]
    },
    {
      step: 'ETAPA 3',
      title: 'Álgebra & Geo',
      range: 'Camp. 10 al 16',
      desc: 'Factorización, ecuaciones, sistemas 2×2 y geometría.',
      rgb: [234, 88, 12]
    },
    {
      step: 'ETAPA 4',
      title: 'Nivel Pre-U',
      range: 'Camp. 17 al 20 (+21)',
      desc: 'Trigonometría, funciones, logaritmos y finanzas escolares.',
      rgb: [79, 70, 229]
    }
  ];

  const boxW = 41.5;
  const boxGap = 5.3;
  stages.forEach((st, i) => {
    const sx = 14 + i * (boxW + boxGap);
    const sy = 192;

    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(st.rgb[0], st.rgb[1], st.rgb[2]);
    doc.setLineWidth(0.5);
    doc.roundedRect(sx, sy, boxW, 56, 3, 3, 'FD');

    doc.setFillColor(st.rgb[0], st.rgb[1], st.rgb[2]);
    doc.roundedRect(sx, sy, boxW, 11, 2, 2, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text(st.step, sx + 4, sy + 7);

    doc.setTextColor(15, 23, 42);
    doc.setFontSize(9.2);
    doc.text(st.title, sx + 3.5, sy + 19);

    doc.setTextColor(st.rgb[0], st.rgb[1], st.rgb[2]);
    doc.setFontSize(8);
    doc.text(st.range, sx + 3.5, sy + 25.5);

    doc.setTextColor(71, 85, 105);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text(doc.splitTextToSize(st.desc, boxW - 7), sx + 3.5, sy + 33);

    if (i < stages.length - 1) {
      drawArrowRight(doc, sx + boxW + 0.8, sy + 28, sx + boxW + boxGap - 0.6, st.rgb);
    }
  });

  // Nota al pie de portada
  doc.setFillColor(241, 245, 249);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(14, 256, 182, 18, 2.5, 2.5, 'FD');
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('MODALIDAD 100% EN LÍNEA DESDE CELULAR O COMPUTADORA', 20, 263.5);
  doc.setTextColor(71, 85, 105);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text('Cada estudiante avanza a su ritmo (20 a 30 min diarios) con acompañamiento inteligente 24/7.', 20, 269.5);

  drawPageFooter(doc, 1, 4);
}

function drawCampCardGrid(doc, campsSlice, startY, includeTipCard = false) {
  const cardW = 88;
  const cardH = 36;
  const colGap = 6;
  const rowGap = 4;

  campsSlice.forEach((c, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 14 + col * (cardW + colGap);
    const y = startY + row * (cardH + rowGap);

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.35);
    doc.roundedRect(x, y, cardW, cardH, 2.5, 2.5, 'FD');

    doc.setFillColor(c.rgb[0], c.rgb[1], c.rgb[2]);
    doc.roundedRect(x, y, 3, cardH, 1.5, 1.5, 'F');

    doc.circle(x + 9.5, y + 7.5, 4, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.text(c.num, x + 7.7, y + 8.7);

    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text(c.name, x + 15.5, y + 8.5);

    // Mini badge de símbolo matemático a la derecha
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(x + cardW - 14, y + 3.5, 10.5, 6, 1.2, 1.2, 'F');
    doc.setTextColor(c.rgb[0], c.rgb[1], c.rgb[2]);
    doc.setFontSize(7.2);
    doc.text(c.sym, x + cardW - 12.2, y + 7.6);

    doc.setTextColor(71, 85, 105);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.7);
    const descLines = doc.splitTextToSize(c.desc, cardW - 10);
    doc.text(descLines.slice(0, 3), x + 6, y + 15);

    doc.setFillColor(241, 245, 249);
    doc.roundedRect(x + 6, y + 27.5, 34, 5.5, 1.2, 1.2, 'F');
    doc.setTextColor(51, 65, 85);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.text(c.grade, x + 8, y + 31.2);

    doc.setFillColor(236, 253, 245);
    doc.roundedRect(x + 42, y + 27.5, 20, 5.5, 1.2, 1.2, 'F');
    doc.setTextColor(5, 150, 105);
    doc.text(c.weeks, x + 45.5, y + 31.2);
  });

  if (includeTipCard) {
    const x = 14 + cardW + colGap;
    const y = startY + 5 * (cardH + rowGap);
    doc.setFillColor(15, 23, 42);
    doc.roundedRect(x, y, cardW, cardH, 2.5, 2.5, 'F');
    doc.setTextColor(52, 211, 153);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text('¿NO SABES EN CUÁL EMPEZAR?', x + 6, y + 10);
    doc.setTextColor(226, 232, 240);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    const tipLines = doc.splitTextToSize(
      'No te preocupes: el Diagnóstico Inicial detecta en 10 minutos qué campamento necesita reforzar primero.',
      cardW - 12
    );
    doc.text(tipLines, x + 6, y + 17.5);
  }
}

function drawPageTwo(doc) {
  doc.addPage();
  drawSubHeader(
    doc,
    'MALLA DETALLADA  ·  PARTE 1 DE 2',
    'CAMPAMENTOS 01 AL 11: BASES Y ÁLGEBRA INICIAL'
  );
  drawCampCardGrid(doc, MATH_CAMPS.slice(0, 11), 34, true);
  drawPageFooter(doc, 2, 4);
}

function drawPageThree(doc) {
  doc.addPage();
  drawSubHeader(
    doc,
    'MALLA DETALLADA  ·  PARTE 2 DE 2',
    'CAMPAMENTOS 12 AL 21: SECUNDARIA AVANZADA Y PRE-U'
  );
  drawCampCardGrid(doc, MATH_CAMPS.slice(11, 21), 34, false);

  // Diagrama de sesión diaria + Ejemplo Truco Ninja
  const diagY = 234;
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('ASÍ ES UNA SESIÓN DIARIA (20-30 MIN) + EJEMPLO DE MÉTODO:', 14, diagY);

  const steps = [
    { n: '1', t: 'Diagnóstico', d: 'Ubica el nivel exacto' },
    { n: '2', t: 'Reto Guiado', d: 'Ejercicios paso a paso' },
    { n: '3', t: 'Pista Socrática', d: 'Trucos Ninja sin frustración' },
    { n: '4', t: 'Boletín', d: 'Avance visible para padres' }
  ];

  steps.forEach((s, i) => {
    const sx = 14 + i * 47;
    const sy = diagY + 4;
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(203, 213, 225);
    doc.roundedRect(sx, sy, 41, 22, 2.5, 2.5, 'FD');

    doc.setFillColor(15, 23, 42);
    doc.circle(sx + 6.5, sy + 6.5, 3.5, 'F');
    doc.setTextColor(52, 211, 153);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.text(s.n, sx + 5.4, sy + 7.7);

    doc.setTextColor(15, 23, 42);
    doc.setFontSize(8.4);
    doc.text(s.t, sx + 12, sy + 7.8);

    doc.setTextColor(71, 85, 105);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.3);
    doc.text(doc.splitTextToSize(s.d, 35), sx + 3.5, sy + 14.5);

    if (i < steps.length - 1) {
      drawArrowRight(doc, sx + 41.6, sy + 11, sx + 46.2, [16, 185, 129]);
    }
  });

  // Mini caja ejemplo Truco Ninja
  doc.setFillColor(254, 243, 199);
  doc.setDrawColor(245, 158, 11);
  doc.roundedRect(14, 263, 182, 13, 2, 2, 'FD');
  doc.setTextColor(146, 64, 14);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.8);
  doc.text('EJEMPLO TRUCO NINJA (-1):', 18, 271);
  doc.setTextColor(120, 53, 15);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.6);
  doc.text('¿Restar 1000 - 347 sin prestarse? Resta 1 a ambos: 999 - 346 = 653 (instantáneo y cero errores).', 60, 271);

  drawPageFooter(doc, 3, 4);
}

function drawBonusIcon(doc, idx, x, y, rgb) {
  doc.setFillColor(rgb[0], rgb[1], rgb[2]);
  doc.circle(x, y, 5, 'F');
  doc.setDrawColor(255, 255, 255);
  doc.setFillColor(255, 255, 255);
  doc.setLineWidth(0.5);

  if (idx === 0) {
    // Diana / Target
    doc.circle(x, y, 2.8, 'S');
    doc.circle(x, y, 1.1, 'F');
  } else if (idx === 1) {
    // Dos personas (Plan Hermanos)
    doc.circle(x - 1.5, y - 1.2, 1.1, 'F');
    doc.circle(x + 1.5, y - 1.2, 1.1, 'F');
    doc.roundedRect(x - 3, y + 0.5, 2.8, 2, 0.8, 0.8, 'F');
    doc.roundedRect(x + 0.2, y + 0.5, 2.8, 2, 0.8, 0.8, 'F');
  } else if (idx === 2) {
    // Documento PDF
    doc.roundedRect(x - 1.8, y - 2.3, 3.6, 4.6, 0.5, 0.5, 'S');
    doc.line(x - 1, y - 0.8, x + 1, y - 0.8);
    doc.line(x - 1, y + 0.6, x + 1, y + 0.6);
  } else {
    // QR grid
    doc.rect(x - 2.2, y - 2.2, 1.8, 1.8, 'F');
    doc.rect(x + 0.4, y - 2.2, 1.8, 1.8, 'F');
    doc.rect(x - 2.2, y + 0.4, 1.8, 1.8, 'F');
    doc.rect(x + 0.8, y + 0.8, 1.2, 1.2, 'F');
  }
}

function drawPageFour(doc) {
  doc.addPage();
  drawSubHeader(
    doc,
    'INSCRIPCIÓN, REBAJA Y BONOS EXCLUSIVOS',
    'APROVECHA EL BENEFICIO POR INSCRIPCIÓN ANTICIPADA'
  );

  // Caja de oferta principal con barra de cupos
  doc.setFillColor(236, 253, 245);
  doc.setDrawColor(16, 185, 129);
  doc.setLineWidth(0.7);
  doc.roundedRect(14, 33, 182, 39, 3, 3, 'FD');

  doc.setFillColor(5, 150, 105);
  doc.roundedRect(20, 38.5, 52, 9, 2, 2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('20% DE REBAJA ACTIVA', 24, 44.5);

  doc.setTextColor(6, 78, 59);
  doc.setFontSize(13.5);
  doc.text('CUPÓN DE DESCUENTO: CAMP20', 78, 45);

  doc.setTextColor(30, 41, 59);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  const promoLines = doc.splitTextToSize(
    'Válido para inscripciones dentro de la fase de lanzamiento. Incluye acceso completo al campamento asignado, práctica guiada y todos los bonos detallados abajo.',
    170
  );
  doc.text(promoLines, 20, 53);

  // Barra visual de cupos
  doc.setFillColor(209, 250, 229);
  doc.roundedRect(20, 63, 105, 4.5, 1.5, 1.5, 'F');
  doc.setFillColor(16, 185, 129);
  doc.roundedRect(20, 63, 76, 4.5, 1.5, 1.5, 'F');
  doc.setTextColor(6, 95, 70);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.2);
  doc.text('Cupos limitados · Fase vigente', 129, 66.3);

  // Grid 2x2 de Bonos con iconos vectoriales
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('4 BONOS INCLUIDOS SIN COSTO ADICIONAL', 14, 83);

  const bonuses = [
    {
      tag: 'BONO 1',
      title: 'Reporte de Brechas para Padres',
      desc: 'Diagnóstico inicial de 10 min con mapa claro de fortalezas y campamento exacto a reforzar.',
      rgb: [16, 185, 129]
    },
    {
      tag: 'BONO 2',
      title: 'Plan Hermanos (Cupo Propio)',
      desc: 'Descuento especial para el 2° hermano con cuenta propia (1 cuenta = 1 estudiante, sin mezclar avances).',
      rgb: [14, 165, 233]
    },
    {
      tag: 'BONO 3',
      title: 'Guía de Trucos Ninja y Fórmulas',
      desc: 'Material descargable con atajos clave: Truco -1 en restas, PEMDAS, factorización y SOHCAHTOA.',
      rgb: [245, 158, 11]
    },
    {
      tag: 'BONO 4',
      title: 'Activación Automática QR 24/7',
      desc: 'Pagas por QR desde tu celular y el sistema verifica y activa el acceso en cuestión de segundos.',
      rgb: [99, 102, 241]
    }
  ];

  bonuses.forEach((b, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const bx = 14 + col * 94;
    const by = 88 + row * 40;

    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.35);
    doc.roundedRect(bx, by, 88, 36, 2.5, 2.5, 'FD');

    drawBonusIcon(doc, idx, bx + 10, by + 10, b.rgb);

    doc.setTextColor(b.rgb[0], b.rgb[1], b.rgb[2]);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.text(b.tag, bx + 18, by + 8);

    doc.setTextColor(15, 23, 42);
    doc.setFontSize(9.3);
    doc.text(b.title, bx + 18, by + 13.5);

    doc.setTextColor(71, 85, 105);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text(doc.splitTextToSize(b.desc, 78), bx + 5, by + 22);
  });

  // Preguntas Frecuentes
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('PREGUNTAS FRECUENTES', 14, 180);

  const faqs = [
    {
      q: '¿Qué pasa si el estudiante tiene muchas dudas o base débil?',
      a: 'Justamente para eso es el campamento: el diagnóstico inicial detecta la raíz y empieza desde el nivel exacto.'
    },
    {
      q: '¿Desde qué dispositivo puede practicar?',
      a: 'Desde cualquier celular, tablet o computadora con navegador web, en el horario que mejor se adapte a su familia.'
    },
    {
      q: '¿Cómo realizo el pago y cuándo inicia?',
      a: 'Por transferencia QR sin necesidad de NIT. Apenas envías el pago, el acceso queda activo de inmediato (en segundos).'
    }
  ];

  let fy = 186;
  faqs.forEach((f) => {
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.text(f.q, 14, fy);
    doc.setTextColor(71, 85, 105);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.text(doc.splitTextToSize(f.a, 182), 14, fy + 4.8);
    fy += 14.2;
  });

  // Banner CTA Final con tarjeta QR visual
  doc.setFillColor(15, 23, 42);
  doc.roundedRect(14, 232, 182, 42, 3, 3, 'F');
  doc.setFillColor(16, 185, 129);
  doc.rect(14, 232, 4, 42, 'F');

  doc.setTextColor(52, 211, 153);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('RESERVA TU CUPO HOY POR WHATSAPP', 24, 243);

  doc.setTextColor(241, 245, 249);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.2);
  doc.text('1. Responde a este chat indicando el grado escolar del estudiante.', 24, 252);
  doc.text('2. Escribe "QUIERO MI CUPO" para aplicar el 20% con el cupón CAMP20.', 24, 259);
  doc.text('3. Recibe tu QR de inscripción y comienza su nivelación en segundos.', 24, 266);

  // Tarjeta de beneficio rápido a la derecha del CTA (evita QR decorativo no escaneable)
  doc.setFillColor(30, 41, 59);
  doc.setDrawColor(16, 185, 129);
  doc.setLineWidth(0.5);
  doc.roundedRect(154, 238, 36, 30, 2.5, 2.5, 'FD');
  doc.setTextColor(52, 211, 153);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('20% OFF', 162.5, 248);
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(7.5);
  doc.text('CUPÓN: CAMP20', 159.5, 254.5);
  doc.setTextColor(148, 163, 184);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.8);
  doc.text('Pago QR 24/7', 163.5, 261);
  doc.textWithLink('proyectoedu.cloud', 160.5, 265.5, { url: 'https://proyectoedu.cloud' });

  drawPageFooter(doc, 4, 4);
}

fs.mkdirSync(OUTPUT_DIR, { recursive: true });
const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
drawPageOne(doc);
drawPageTwo(doc);
drawPageThree(doc);
drawPageFour(doc);
doc.save(OUTPUT_FILE);
console.log('PDF visual mejorado generado:', OUTPUT_FILE);
