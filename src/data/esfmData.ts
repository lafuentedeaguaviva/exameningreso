export interface ESFMSpecialty {
  readonly id: string;
  readonly name: string;
  readonly normalName: string;
  readonly cutoffScore: number;
  readonly applicantsPerSeat: number;
  readonly difficulty: 'EXTREMA' | 'ALTA' | 'MEDIA';
  readonly description: string;
  readonly subjectWeights: ReadonlyArray<{
    readonly id: string;
    readonly name: string;
    readonly weightPercentage: number;
  }>;
}

export const ESFM_SPECIALTIES: ReadonlyArray<ESFMSpecialty> = [
  {
    id: 'esfm-primaria',
    name: 'Educación Primaria Comunitaria Vocacional',
    normalName: 'ESFM Simón Bolívar (La Paz)',
    cutoffScore: 76.0,
    applicantsPerSeat: 14.2,
    difficulty: 'ALTA',
    description: 'La especialidad más demandada de Bolivia. Forma maestros integrales para 1ro a 6to de primaria bajo el modelo sociocomunitario productivo.',
    subjectWeights: [
      { id: 'verbal', name: 'Comprensión Lectora y Expresión Escrita', weightPercentage: 30 },
      { id: 'ley070', name: 'Ley 070 Avelino Siñani y Realidad del País', weightPercentage: 25 },
      { id: 'logico', name: 'Razonamiento Lógico Matemático', weightPercentage: 20 },
      { id: 'especialidad', name: 'Didáctica y Desarrollo Infantil en Primaria', weightPercentage: 25 }
    ]
  },
  {
    id: 'esfm-inicial',
    name: 'Educación Inicial en Familia Comunitaria',
    normalName: 'ESFM Simón Bolívar (La Paz)',
    cutoffScore: 78.5,
    applicantsPerSeat: 16.0,
    difficulty: 'EXTREMA',
    description: 'Especialidad de altísima exigencia orientada a la estimulación temprana, psicomotricidad y desarrollo afectivo-comunitario en niños de 4 y 5 años.',
    subjectWeights: [
      { id: 'verbal', name: 'Comprensión Lectora y Lenguaje Infantil', weightPercentage: 30 },
      { id: 'ley070', name: 'Ley 070 y Derechos de la Niñez (Código Niña/Niño)', weightPercentage: 25 },
      { id: 'logico', name: 'Nociones Lógicas y Espaciales', weightPercentage: 20 },
      { id: 'especialidad', name: 'Pedagogía y Psicología de la Primera Infancia', weightPercentage: 25 }
    ]
  },
  {
    id: 'esfm-sec-matematica',
    name: 'Secundaria: Especialidad Matemática',
    normalName: 'ESFM Mariscal Sucre (Chuquisaca)',
    cutoffScore: 72.0,
    applicantsPerSeat: 8.5,
    difficulty: 'ALTA',
    description: 'Formación docente en álgebra, geometría euclidiana y analítica, trigonometría y cálculo diferencial para educación secundaria.',
    subjectWeights: [
      { id: 'logico', name: 'Matemática Pura y Razonamiento Lógico', weightPercentage: 40 },
      { id: 'ley070', name: 'Ley 070 y Realidad Nacional', weightPercentage: 25 },
      { id: 'verbal', name: 'Comprensión de Textos Científicos', weightPercentage: 20 },
      { id: 'especialidad', name: 'Didáctica de la Matemática Secundaria', weightPercentage: 15 }
    ]
  },
  {
    id: 'esfm-sec-lenguaje',
    name: 'Secundaria: Comunicación y Lenguajes',
    normalName: 'ESFM Enrique Finot (Santa Cruz)',
    cutoffScore: 74.0,
    applicantsPerSeat: 11.0,
    difficulty: 'ALTA',
    description: 'Enfoque comunicativo, dialógico y crítico. Lingüística aplicada, literatura boliviana y universal, y producción de textos.',
    subjectWeights: [
      { id: 'verbal', name: 'Comprensión Lectora Crítica y Gramática', weightPercentage: 40 },
      { id: 'ley070', name: 'Ley 070 y Políticas Lingüísticas del Estado', weightPercentage: 25 },
      { id: 'logico', name: 'Razonamiento Lógico y Semántico', weightPercentage: 15 },
      { id: 'especialidad', name: 'Literatura Boliviana y Análisis del Discurso', weightPercentage: 20 }
    ]
  },
  {
    id: 'esfm-sec-fisica-quimica',
    name: 'Secundaria: Física - Química',
    normalName: 'ESFM Ángel Mendoza Justiniano (Oruro)',
    cutoffScore: 71.0,
    applicantsPerSeat: 7.8,
    difficulty: 'MEDIA',
    description: 'Ciencias experimentales, laboratorio escolar, cinemática, dinámica, estequiometría y química inorgánica/orgánica.',
    subjectWeights: [
      { id: 'especialidad', name: 'Física y Química Experimental', weightPercentage: 35 },
      { id: 'logico', name: 'Cálculo Matemático y Conversiones', weightPercentage: 25 },
      { id: 'ley070', name: 'Ley 070 y Educación Científica y Técnica', weightPercentage: 20 },
      { id: 'verbal', name: 'Comprensión Lectora', weightPercentage: 20 }
    ]
  },
  {
    id: 'esfm-sec-sociales',
    name: 'Secundaria: Ciencias Sociales e Historia',
    normalName: 'ESFM Santiago de Huata (La Paz)',
    cutoffScore: 73.5,
    applicantsPerSeat: 10.5,
    difficulty: 'ALTA',
    description: 'Historia crítica de los pueblos originarios, república de Bolivia, luchas sociales, geografía política y educación cívica.',
    subjectWeights: [
      { id: 'ley070', name: 'Historia Crítica de Bolivia y Ley 070', weightPercentage: 35 },
      { id: 'verbal', name: 'Comprensión Lectora y Ensayo Crítico', weightPercentage: 30 },
      { id: 'especialidad', name: 'Geopolítica y Realidad Plurinacional', weightPercentage: 20 },
      { id: 'logico', name: 'Lógica Social e Interpretación de Datos', weightPercentage: 15 }
    ]
  },
  {
    id: 'esfm-musical',
    name: 'Educación Musical',
    normalName: 'ESFM Bautista Saavedra (Santiago de Huata)',
    cutoffScore: 70.0,
    applicantsPerSeat: 6.5,
    difficulty: 'MEDIA',
    description: 'Teoría musical, solfeo, instrumentos autóctonos (zampoña, quena, charango) y dirección coral escolar comunitaria.',
    subjectWeights: [
      { id: 'especialidad', name: 'Teoría Musical, Solfeo e Instrumentos', weightPercentage: 35 },
      { id: 'verbal', name: 'Comprensión Lectora', weightPercentage: 25 },
      { id: 'ley070', name: 'Ley 070 y Culturas Originarias', weightPercentage: 25 },
      { id: 'logico', name: 'Aritmética del Compás y Acústica', weightPercentage: 15 }
    ]
  },
  {
    id: 'esfm-deportes',
    name: 'Educación Física y Deportes',
    normalName: 'ESFM Antonio José de Sucre (La Paz)',
    cutoffScore: 72.5,
    applicantsPerSeat: 12.0,
    difficulty: 'ALTA',
    description: 'Anatomía funcional, psicomotricidad, reglamento de disciplinas deportivas olímpicas y comunitarias, y primeros auxilios.',
    subjectWeights: [
      { id: 'especialidad', name: 'Anatomía del Deporte y Reglamento', weightPercentage: 35 },
      { id: 'ley070', name: 'Ley 070 y Salud Comunitaria', weightPercentage: 25 },
      { id: 'verbal', name: 'Comprensión Lectora', weightPercentage: 20 },
      { id: 'logico', name: 'Biometría y Tiempos de Rendimiento', weightPercentage: 20 }
    ]
  }
];

export interface ESFMQuestion {
  readonly id: string;
  readonly area: 'verbal' | 'ley070' | 'logico' | 'especialidad';
  readonly areaTitle: string;
  readonly enunciado: string;
  readonly opciones: ReadonlyArray<{
    readonly id: 'A' | 'B' | 'C' | 'D';
    readonly texto: string;
  }>;
  readonly correcta: 'A' | 'B' | 'C' | 'D';
  readonly justificacion: string;
  readonly trampaTipica?: string;
  readonly fuenteOficial: string;
}

export const ESFM_OFFICIAL_QUESTIONS: ReadonlyArray<ESFMQuestion> = [
  // ============================================================
  // ÁREA 1: COMPRENSIÓN LECTORA Y RAZONAMIENTO VERBAL (30%)
  // ============================================================
  {
    id: 'ESFM-VERB-001',
    area: 'verbal',
    areaTitle: 'Comprensión Lectora y Razonamiento Verbal',
    enunciado: 'Texto: "La brecha digital en Bolivia no responde únicamente a la falta de tendido de fibra óptica en el 76% de municipios rurales, sino a una interacción estructural entre la escasez de terminales escolares y la carencia de capacitación pedagógica previa en el 73% del magisterio". Según el texto, ¿cuál es la causa principal de la brecha digital?',
    opciones: [
      { id: 'A', texto: 'La interacción de baja infraestructura de transporte, déficit de dispositivos en escuelas y limitada formación docente previa.' },
      { id: 'B', texto: 'El rechazo deliberado de las comunidades campesinas al uso de teléfonos inteligentes.' },
      { id: 'C', texto: 'La prohibición gubernamental del internet en unidades educativas fiscales.' },
      { id: 'D', texto: 'La falta absoluta de satélites de telecomunicaciones en el espacio aéreo boliviano.' }
    ],
    correcta: 'A',
    justificacion: 'El texto explicita que la brecha es multifactorial: red de transporte insuficiente, carencia de equipamiento y falta de capacitación docente formal.',
    trampaTipica: 'Trampa de causalidad única: asumir que el problema es solo el dinero o solo la fibra óptica, ignorando los 3 pilares del texto.',
    fuenteOficial: 'Examen de Admisión ESFM - Ministerio de Educación de Bolivia'
  },
  {
    id: 'ESFM-VERB-002',
    area: 'verbal',
    areaTitle: 'Comprensión Lectora y Razonamiento Verbal',
    enunciado: 'En la frase: "La pedagogía liberadora busca erradicar la educación bancaria donde el educando es un mero recipiente pasivo", la palabra BANCARIA alude en este contexto a:',
    opciones: [
      { id: 'A', texto: 'Un sistema mercantilizado donde el conocimiento se deposita mecánicamente sin reflexión crítica.' },
      { id: 'B', texto: 'La administración financiera de los aranceles escolares y matrículas.' },
      { id: 'C', texto: 'La necesidad de abrir cuentas de ahorro infantil en cooperativas de crédito.' },
      { id: 'D', texto: 'La enseñanza obligatoria de matemáticas financieras y cálculo de intereses.' }
    ],
    correcta: 'A',
    justificacion: 'Concepto clásico de Paulo Freire incorporado en los lineamientos de las ESFM: la educación bancaria concibe al estudiante como un receptor pasivo donde el maestro "deposita" datos.',
    trampaTipica: 'Trampa de sentido literal: relacionar "bancaria" con dinero o bancos comerciales.',
    fuenteOficial: 'Guía de Lectura Crítica Docente - MinEdu'
  },
  {
    id: 'ESFM-VERB-003',
    area: 'verbal',
    areaTitle: 'Comprensión Lectora y Razonamiento Verbal',
    enunciado: 'Identifique el conector lógico que completa coherentemente la oración: "Los saberes ancestrales de los pueblos indígenas fueron históricamente marginados por el currículo colonial; __________, la Ley 070 los reivindica hoy como saberes de valor científico y pedagógico equivalente".',
    opciones: [
      { id: 'A', texto: 'sin embargo' },
      { id: 'B', texto: 'por consiguiente' },
      { id: 'C', texto: 'es decir' },
      { id: 'D', texto: 'en consecuencia' }
    ],
    correcta: 'A',
    justificacion: 'Se requiere un conector de oposición/adversativo ("sin embargo") que contraponga la marginación histórica del pasado con la reivindicación presente.',
    trampaTipica: 'Elegir conectores de causa o consecuencia ("por consiguiente") cuando la relación lógica entre las dos proposiciones es de claro contraste histórico.',
    fuenteOficial: 'Prueba de Razonamiento Verbal Centralizada ESFM'
  },
  {
    id: 'ESFM-VERB-004',
    area: 'verbal',
    areaTitle: 'Comprensión Lectora y Razonamiento Verbal',
    enunciado: 'Determine el antónimo contextual de la palabra RESIGNACIÓN en el enunciado: "Frente a las precariedades del aula rural, el maestro comunitario no actuó con resignación, sino con iniciativa transformadora".',
    opciones: [
      { id: 'A', texto: 'Rebeldía activa y determinación' },
      { id: 'B', texto: 'Conformismo y pasividad' },
      { id: 'C', texto: 'Tristeza y desconsuelo' },
      { id: 'D', texto: 'Paciencia y mansedumbre' },
    ],
    correcta: 'A',
    justificacion: 'La resignación implica sumisión o aceptar pasivamente el destino sin luchar. Su antónimo contextual es la determinación y la acción rebelde transformadora.',
    trampaTipica: 'Marcar sinónimos de resignación como "conformismo" en lugar del antónimo solicitado.',
    fuenteOficial: 'Batería Oficial de Comprensión Lectora y Vocabulario - MinEdu'
  },

  // ============================================================
  // ÁREA 2: LEY 070 AVELINO SIÑANI Y REALIDAD NACIONAL (25%)
  // ============================================================
  {
    id: 'ESFM-LEY-001',
    area: 'ley070',
    areaTitle: 'Ley 070 Avelino Siñani y Realidad del País',
    enunciado: 'Según la Ley 070 "Avelino Siñani - Elizardo Pérez", ¿cuál de las siguientes es una base fundamental de la educación boliviana?',
    opciones: [
      { id: 'A', texto: 'Es descolonizadora, liberadora, revolucionaria, antiimperialista y despatriarcalizadora.' },
      { id: 'B', texto: 'Es de doctrina católica obligatoria, monolingüe castellana y privatizadora.' },
      { id: 'C', texto: 'Es de financiamiento exclusivo mediante donaciones de organismos internacionales.' },
      { id: 'D', texto: 'Es elitista y selectiva en función del estrato socioeconómico de la familia.' }
    ],
    correcta: 'A',
    justificacion: 'Artículo 1, Numeral 1 de la Ley 070: "La educación es descolonizadora, liberadora, revolucionaria, antiimperialista, despatriarcalizadora y transformadora de las estructuras económicas y sociales".',
    trampaTipica: 'Confundir las bases del Código de la Educación de 1955 o la Ley 1565 con las bases de la Ley 070 actual.',
    fuenteOficial: 'Ley de la Educación N° 070 Avelino Siñani - Elizardo Pérez (Gaceta Oficial de Bolivia)'
  },
  {
    id: 'ESFM-LEY-002',
    area: 'ley070',
    areaTitle: 'Ley 070 Avelino Siñani y Realidad del País',
    enunciado: '¿Cuáles son los 4 campos de saberes y conocimientos que estructuran el Currículo del Sistema Educativo Plurinacional?',
    opciones: [
      { id: 'A', texto: 'Cosmos y Pensamiento, Vida Tierra Territorio, Comunidad y Sociedad, Ciencia Tecnología y Producción.' },
      { id: 'B', texto: 'Matemáticas, Lenguaje, Ciencias Naturales y Ciencias Sociales.' },
      { id: 'C', texto: 'Física, Química, Biología y Filosofía exclusivamente.' },
      { id: 'D', texto: 'Humanidades, Tecnología, Deportes y Artes.' }
    ],
    correcta: 'A',
    justificacion: 'La estructura curricular de la Ley 070 organiza todas las materias en 4 campos integradores: Cosmos y Pensamiento, Vida Tierra Territorio, Comunidad y Sociedad, Ciencia Tecnología y Producción.',
    trampaTipica: 'Mencionar las áreas disciplinares tradicionales de la primaria tradicional en lugar de los 4 Campos Sociocomunitarios.',
    fuenteOficial: 'Diseño Curricular Base del Sistema Educativo Plurinacional'
  },
  {
    id: 'ESFM-LEY-003',
    area: 'ley070',
    areaTitle: 'Ley 070 Avelino Siñani y Realidad del País',
    enunciado: '¿Quiénes fueron Avelino Siñani y Elizardo Pérez en la historia de la educación boliviana?',
    opciones: [
      { id: 'A', texto: 'Fundadores de la Escuela Ayllu de Warisata en 1931, pionera de la educación comunitaria y productiva indígena.' },
      { id: 'B', texto: 'Ministros de educación durante la Guerra del Pacífico en 1879.' },
      { id: 'C', texto: 'Presidentes de la República fundadores de la Universidad Mayor de San Andrés.' },
      { id: 'D', texto: 'Autores de la letra y música del Himno Nacional de Bolivia.' }
    ],
    correcta: 'A',
    justificacion: 'En 1931, el educador aymara Avelino Siñani y el profesor Elizardo Pérez crearon la histórica Escuela Ayllu de Warisata en el altiplano paceño, modelo pedagógico de autoabastecimiento y dignidad indígena.',
    trampaTipica: 'Asignarles cargos ministeriales gubernamentales cuando su obra fue una gesta social y comunitaria nacida en el ayllu.',
    fuenteOficial: 'Historia de la Escuela Ayllu de Warisata - MinEdu'
  },
  {
    id: 'ESFM-LEY-004',
    area: 'ley070',
    areaTitle: 'Ley 070 Avelino Siñani y Realidad del País',
    enunciado: '¿Cuál es la diferencia fundamental entre INTRACULTURALIDAD e INTERCULTURALIDAD en el Sistema Educativo Plurinacional?',
    opciones: [
      { id: 'A', texto: 'La intraculturalidad fortalece la propia identidad cultural originaria; la interculturalidad promueve el diálogo simétrico entre culturas.' },
      { id: 'B', texto: 'La intraculturalidad es para la ciudad y la interculturalidad es solo para el campo.' },
      { id: 'C', texto: 'Son términos exactamente idénticos sin distinción pedagógica en la norma.' },
      { id: 'D', texto: 'La interculturalidad implica olvidar las raíces propias para asimilar la cultura foránea dominante.' }
    ],
    correcta: 'A',
    justificacion: 'La intraculturalidad promueve el reconocimiento y revalorización hacia adentro de la propia identidad cultural. La interculturalidad fomenta la convivencia armónica e intercambio equitativo entre diversas identidades.',
    trampaTipica: 'Confundir el prefijo "intra" (hacia adentro, identidad propia) con "inter" (entre culturas distintas).',
    fuenteOficial: 'Glosario de Términos Pedagógicos de la Ley 070'
  },

  // ============================================================
  // ÁREA 3: RAZONAMIENTO LÓGICO Y NUMÉRICO (20%)
  // ============================================================
  {
    id: 'ESFM-LOG-001',
    area: 'logico',
    areaTitle: 'Razonamiento Lógico y Numérico',
    enunciado: 'En una Escuela Superior de Formación de Maestros, el 60% de los postulantes son mujeres y el 40% son varones. Si el 30% de las mujeres y el 20% de los varones postulan a Educación Primaria, ¿qué porcentaje del total de postulantes aspira a Educación Primaria?',
    opciones: [
      { id: 'A', texto: '26%' },
      { id: 'B', texto: '50%' },
      { id: 'C', texto: '24%' },
      { id: 'D', texto: '30%' }
    ],
    correcta: 'A',
    justificacion: 'Mujeres a primaria: 60% * 30% = 18%. Varones a primaria: 40% * 20% = 8%. Total postulantes a primaria: 18% + 8% = 26%.',
    trampaTipica: 'Sumar directamente 30% + 20% = 50%, olvidando que son porcentajes calculados sobre subgrupos de distinto tamaño.',
    fuenteOficial: 'Batería Oficial de Lógica Numérica ESFM'
  },
  {
    id: 'ESFM-LOG-002',
    area: 'logico',
    areaTitle: 'Razonamiento Lógico y Numérico',
    enunciado: 'Cinco profesores (Carlos, Daniel, Elena, Fernando y Gloria) se sientan en una fila de cinco sillas. Se sabe que: Elena está en el extremo izquierdo; Daniel está adyacente a Carlos y a Gloria; Fernando está en el extremo derecho. ¿Quién ocupa la silla del centro?',
    opciones: [
      { id: 'A', texto: 'Daniel' },
      { id: 'B', texto: 'Carlos' },
      { id: 'C', texto: 'Gloria' },
      { id: 'D', texto: 'Elena' }
    ],
    correcta: 'A',
    justificacion: 'Elena ocupa la posición 1 [Elena, _, _, _, Fernando en pos 5]. Como Daniel está al lado de Carlos y Gloria, los tres deben ir en las posiciones 2, 3 y 4 con Daniel en medio de ambos (posición 3 = centro).',
    trampaTipica: 'Intentar resolverlo sin dibujar el esquema lineal de las 5 posiciones en una hoja.',
    fuenteOficial: 'Prueba de Ordenamiento Lineal y Lógica Espacial - MinEdu'
  },
  {
    id: 'ESFM-LOG-003',
    area: 'logico',
    areaTitle: 'Razonamiento Lógico y Numérico',
    enunciado: 'Determine el número que continúa lógicamente la serie numérica: 3, 7, 15, 31, 63, ...',
    opciones: [
      { id: 'A', texto: '127' },
      { id: 'B', texto: '126' },
      { id: 'C', texto: '120' },
      { id: 'D', texto: '95' }
    ],
    correcta: 'A',
    justificacion: 'La regla de progresión es duplicar y sumar 1 (o sumar potencias de 2: +4, +8, +16, +32, +64): 63 * 2 + 1 = 127 (o 63 + 64 = 127).',
    trampaTipica: 'Sumar un número fijo como si fuera una progresión aritmética simple.',
    fuenteOficial: 'Prueba Centralizada de Agilidad Mental ESFM'
  },

  // ============================================================
  // ÁREA 4: ESPECIALIDAD Y DIDÁCTICA DOCENTE (25%)
  // ============================================================
  {
    id: 'ESFM-ESP-001',
    area: 'especialidad',
    areaTitle: 'Conocimientos de la Especialidad y Didáctica',
    enunciado: 'En el Modelo Educativo Sociocomunitario Productivo (MESCP), ¿cuáles son los 4 momentos metodológicos de una clase?',
    opciones: [
      { id: 'A', texto: 'Práctica, Teoría, Valoración y Producción.' },
      { id: 'B', texto: 'Inicio, Desarrollo, Cierre y Evaluación tradicional.' },
      { id: 'C', texto: 'Explicación del maestro, Copiado en cuaderno, Tarea y Examen escrito.' },
      { id: 'D', texto: 'Observación pasiva, Memorización, Repetición y Calificación.' }
    ],
    correcta: 'A',
    justificacion: 'La metodología del MESCP se articula de manera indisociable en: Práctica (partir de la experiencia o contacto con la realidad), Teoría (reflexión crítica de conceptos), Valoración (postura ética del beneficio comunitario) y Producción (elaboración de un producto tangible o intangible).',
    trampaTipica: 'Marcar el formato de didáctica tradicional conductista (Inicio, Desarrollo, Cierre).',
    fuenteOficial: 'Unidad de Formación Docente PROFOCOM - MinEdu'
  },
  {
    id: 'ESFM-ESP-002',
    area: 'especialidad',
    areaTitle: 'Conocimientos de la Especialidad y Didáctica',
    enunciado: '¿Cuáles son las 4 dimensiones de la formación integral del ser humano que se evalúan en el Sistema Educativo Plurinacional?',
    opciones: [
      { id: 'A', texto: 'Ser, Saber, Hacer y Decidir.' },
      { id: 'B', texto: 'Memoria, Conducta, Asistencia y Puntualidad.' },
      { id: 'C', texto: 'Lectura, Escritura, Cálculo y Dibujo.' },
      { id: 'D', texto: 'Física, Intelectual, Emocional y Económica.' }
    ],
    correcta: 'A',
    justificacion: 'Las 4 dimensiones evaluadas en el libreto escolar: SER (principios y valores sociocomunitarios), SABER (conocimientos teóricos y científicos), HACER (habilidades y aplicaciones prácticas) y DECIDIR (impacto social transformador en la comunidad).',
    trampaTipica: 'Confundir las 4 dimensiones de la persona con áreas académicas tradicionales de evaluación cuantitativa.',
    fuenteOficial: 'Reglamento de Evaluación del Desarrollo Curricular - MinEdu'
  }
];

export interface ESFMInstitutionEntry {
  readonly id: string;
  readonly nombre: string;
  readonly tipo: 'ESFM' | 'UA';
  readonly departamento:
    | 'La Paz'
    | 'Cochabamba'
    | 'Santa Cruz'
    | 'Chuquisaca'
    | 'Oruro'
    | 'Potosí'
    | 'Tarija'
    | 'Beni'
    | 'Pando';
  readonly municipioSede: string;
  readonly especialidadesDestacadas: string;
}

export const ESFM_NATIONAL_DIRECTORY: ReadonlyArray<ESFMInstitutionEntry> = [
  // LA PAZ
  { id: 'esfm-lp-1', nombre: 'ESFM Simón Bolívar', tipo: 'ESFM', departamento: 'La Paz', municipioSede: 'La Paz (Alto Obrajes)', especialidadesDestacadas: 'Inicial, Primaria, Secundaria (Física, Química, Biología, Lenguaje)' },
  { id: 'esfm-lp-2', nombre: 'ESFM Antonio José de Sucre', tipo: 'ESFM', departamento: 'La Paz', municipioSede: 'La Paz / El Alto', especialidadesDestacadas: 'Educación Física y Deportes, Educación Musical, Artes Plásticas' },
  { id: 'esfm-lp-3', nombre: 'ESFM Tecnológico y Humanístico El Alto (THEA)', tipo: 'ESFM', departamento: 'La Paz', municipioSede: 'El Alto', especialidadesDestacadas: 'Técnica Tecnológica Productiva, Matemática, Física - Química' },
  { id: 'esfm-lp-4', nombre: 'ESFM Warisata', tipo: 'ESFM', departamento: 'La Paz', municipioSede: 'Warisata (Omasuyos)', especialidadesDestacadas: 'Primaria, Agropecuaria, Ciencias Sociales, Lengua Originaria Aymara' },
  { id: 'esfm-lp-5', nombre: 'ESFM Santiago de Huata (Bautista Saavedra)', tipo: 'ESFM', departamento: 'La Paz', municipioSede: 'Santiago de Huata', especialidadesDestacadas: 'Educación Musical, Ciencias Sociales, Primaria Vocacional' },
  { id: 'esfm-lp-6', nombre: 'ESFM Villa Aroma', tipo: 'ESFM', departamento: 'La Paz', municipioSede: 'Lahuachaca (Sica Sica)', especialidadesDestacadas: 'Primaria, Biología - Geografía, Agropecuaria' },
  { id: 'ua-lp-1', nombre: 'UA Caranavi / Ancocagua / Corpa', tipo: 'UA', departamento: 'La Paz', municipioSede: 'Yungas / Altiplano', especialidadesDestacadas: 'Primaria Comunitaria y Especialidades Productivas' },

  // COCHABAMBA
  { id: 'esfm-cb-1', nombre: 'ESFM Simón Rodríguez', tipo: 'ESFM', departamento: 'Cochabamba', municipioSede: 'Quillacollo (Sede Central)', especialidadesDestacadas: 'Inicial, Primaria, Matemática, Comunicación y Lenguajes, Música' },
  { id: 'esfm-cb-2', nombre: 'ESFM Ismael Montes', tipo: 'ESFM', departamento: 'Cochabamba', municipioSede: 'Vacas', especialidadesDestacadas: 'Educación Primaria, Agroecología, Lengua Quechua' },
  { id: 'esfm-cb-3', nombre: 'ESFM Manuel Ascencio Villarroel', tipo: 'ESFM', departamento: 'Cochabamba', municipioSede: 'Paracaya (Punata)', especialidadesDestacadas: 'Biología - Geografía, Física - Química, Educación Física' },
  { id: 'ua-cb-1', nombre: 'UA Sacaba / Tarata / Villa Tunari / Cercado', tipo: 'UA', departamento: 'Cochabamba', municipioSede: 'Valles y Trópico', especialidadesDestacadas: 'Educación Inicial, Primaria, Técnica Tecnológica y Deportes' },

  // SANTA CRUZ
  { id: 'esfm-sc-1', nombre: 'ESFM Enrique Finot', tipo: 'ESFM', departamento: 'Santa Cruz', municipioSede: 'Santa Cruz de la Sierra', especialidadesDestacadas: 'Inicial, Primaria, Comunicación y Lenguajes, Matemática, Artes' },
  { id: 'esfm-sc-2', nombre: 'ESFM Rafael Chávez Ortiz', tipo: 'ESFM', departamento: 'Santa Cruz', municipioSede: 'Portachuelo', especialidadesDestacadas: 'Primaria, Ciencias Naturales, Matemática, Agropecuaria' },
  { id: 'esfm-sc-3', nombre: 'ESFM Pluriétnica del Oriente y Chaco', tipo: 'ESFM', departamento: 'Santa Cruz', municipioSede: 'Camiri', especialidadesDestacadas: 'Primaria, Lengua Guaraní, Ciencias Sociales' },
  { id: 'esfm-sc-4', nombre: 'ESFM Multiétnica Indígena de Concepción', tipo: 'ESFM', departamento: 'Santa Cruz', municipioSede: 'Concepción (Chiquitania)', especialidadesDestacadas: 'Educación Inicial y Primaria Intercultural Bilingüe' },
  { id: 'ua-sc-1', nombre: 'UA Vallegrande / San Julián / Charagua', tipo: 'UA', departamento: 'Santa Cruz', municipioSede: 'Valles Cruceños / Chaco', especialidadesDestacadas: 'Primaria, Técnica Tecnológica y Educación Productiva' },

  // CHUQUISACA
  { id: 'esfm-ch-1', nombre: 'ESFM Mariscal Sucre', tipo: 'ESFM', departamento: 'Chuquisaca', municipioSede: 'Sucre', especialidadesDestacadas: 'Matemática, Física - Química, Música, Educación Física, Inicial' },
  { id: 'esfm-ch-2', nombre: 'ESFM Simón Bolívar de Cororo', tipo: 'ESFM', departamento: 'Chuquisaca', municipioSede: 'Cororo (Tarabuco)', especialidadesDestacadas: 'Educación Primaria Comunitaria, Lengua Quechua' },
  { id: 'esfm-ch-3', nombre: 'ESFM Franz Tamayo', tipo: 'ESFM', departamento: 'Chuquisaca', municipioSede: 'Villa Serrano', especialidadesDestacadas: 'Educación Primaria, Ciencias Naturales' },
  { id: 'ua-ch-1', nombre: 'UA Macharetí', tipo: 'UA', departamento: 'Chuquisaca', municipioSede: 'Macharetí (Chaco)', especialidadesDestacadas: 'Primaria e Interculturalidad Guaraní' },

  // ORURO
  { id: 'esfm-or-1', nombre: 'ESFM Ángel Mendoza Justiniano', tipo: 'ESFM', departamento: 'Oruro', municipioSede: 'Oruro', especialidadesDestacadas: 'Física - Química, Matemática, Artes Plásticas, Educación Física' },
  { id: 'esfm-or-2', nombre: 'ESFM René Barrientos Ortuño', tipo: 'ESFM', departamento: 'Oruro', municipioSede: 'Caracollo', especialidadesDestacadas: 'Primaria, Ciencias Sociales, Lengua Originaria' },
  { id: 'ua-or-1', nombre: 'UA Corque / Pampa Aullagas / Challapata', tipo: 'UA', departamento: 'Oruro', municipioSede: 'Altiplano Oruro', especialidadesDestacadas: 'Primaria, Técnica Tecnológica y Agropecuaria' },

  // POTOSÍ
  { id: 'esfm-pt-1', nombre: 'ESFM Eduardo Avaroa', tipo: 'ESFM', departamento: 'Potosí', municipioSede: 'Potosí', especialidadesDestacadas: 'Inicial, Primaria, Matemática, Ciencias Sociales, Lenguaje' },
  { id: 'esfm-pt-2', nombre: 'ESFM José David Berríos', tipo: 'ESFM', departamento: 'Potosí', municipioSede: 'Caiza "D"', especialidadesDestacadas: 'Educación Primaria, Agropecuaria' },
  { id: 'esfm-pt-3', nombre: 'ESFM Franz Tamayo', tipo: 'ESFM', departamento: 'Potosí', municipioSede: 'Llica', especialidadesDestacadas: 'Educación Primaria Comunitaria, Física - Química' },
  { id: 'esfm-pt-4', nombre: 'ESFM Mcal. Andrés de Santa Cruz', tipo: 'ESFM', departamento: 'Potosí', municipioSede: 'Chayanta', especialidadesDestacadas: 'Primaria, Lengua Quechua y Aymara' },
  { id: 'ua-pt-1', nombre: 'UA Atocha / San Luis de Sacaca', tipo: 'UA', departamento: 'Potosí', municipioSede: 'Sud y Norte Potosí', especialidadesDestacadas: 'Primaria y Técnica Productiva' },

  // TARIJA
  { id: 'esfm-tj-1', nombre: 'ESFM Juan Misael Saracho', tipo: 'ESFM', departamento: 'Tarija', municipioSede: 'Canasmoro (San Lorenzo)', especialidadesDestacadas: 'Inicial, Primaria, Educación Física, Matemática, Ciencias Naturales' },
  { id: 'ua-tj-1', nombre: 'UA Gran Chaco / UA Tarija', tipo: 'UA', departamento: 'Tarija', municipioSede: 'Yacuiba / Cercado', especialidadesDestacadas: 'Inicial, Primaria y Técnica Tecnológica' },

  // BENI
  { id: 'esfm-bn-1', nombre: 'ESFM Clara Parada de Pinto', tipo: 'ESFM', departamento: 'Beni', municipioSede: 'Trinidad', especialidadesDestacadas: 'Inicial, Primaria, Comunicación y Lenguajes, Educación Física' },
  { id: 'esfm-bn-2', nombre: 'ESFM Riberalta', tipo: 'ESFM', departamento: 'Beni', municipioSede: 'Riberalta', especialidadesDestacadas: 'Primaria, Ciencias Naturales, Matemática' },
  { id: 'ua-bn-1', nombre: 'UA Lorenza Congo', tipo: 'UA', departamento: 'Beni', municipioSede: 'San Ignacio de Moxos', especialidadesDestacadas: 'Educación Musical, Primaria Intercultural' },

  // PANDO
  { id: 'esfm-pd-1', nombre: 'ESFM Puerto Rico', tipo: 'ESFM', departamento: 'Pando', municipioSede: 'Puerto Rico', especialidadesDestacadas: 'Primaria Comunitaria, Ciencias Naturales, Técnica Productiva' },
  { id: 'ua-pd-1', nombre: 'UA Cobija / Filadelfia', tipo: 'UA', departamento: 'Pando', municipioSede: 'Cobija / Filadelfia', especialidadesDestacadas: 'Educación Inicial y Primaria' }
];
