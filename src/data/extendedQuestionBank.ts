export interface DrillQuestion {
  readonly id: string;
  readonly subjectId: string;
  readonly subjectName: string;
  readonly difficulty: 'BASICO' | 'INTERMEDIO' | 'AVANZADO';
  readonly difficultyNumeric?: number; // 1..5 para escalera adaptativa
  readonly pedagogicalUse?: 'NIVELACION' | 'EXAMEN_OFICIAL' | 'AMBOS';
  readonly topic: string;
  readonly subtopic?: string;
  readonly questionText: string;
  readonly diagramImageUrl?: string;
  readonly options: ReadonlyArray<{
    readonly id: 'A' | 'B' | 'C' | 'D';
    readonly text: string;
  }>;
  readonly correctOptionId: 'A' | 'B' | 'C' | 'D';
  readonly justification: string;
  readonly trapExplanation?: string;
  readonly officialReference?: string;
  readonly readingId?: string;
  readonly readingTitle?: string;
  readonly readingContent?: string;
  readonly readingSource?: string;
  readonly readingPage?: string;
}

export const EXTENDED_QUESTION_BANK: ReadonlyArray<DrillQuestion> = [
  // =========================================================================
  // MATERIA: LEY 070 AVELINO SIÑANI & REALIDAD NACIONAL
  // =========================================================================
  {
    id: 'drill-ley070-bas-01',
    subjectId: 'ley070',
    subjectName: 'Ley 070 Avelino Siñani',
    difficulty: 'BASICO',
    topic: 'Fundamentos de la Educación Boliviana',
    questionText: 'Según el Art. 1 de la Ley 070, la educación en Bolivia se define principalmente como:',
    options: [
      { id: 'A', text: 'Descolonizadora, comunitaria, productiva, intracultural e intercultural.' },
      { id: 'B', text: 'Monolingüe castellana, enciclopedista y confesional católica obligatoria.' },
      { id: 'C', text: 'Un servicio mercantil individual de libre mercado sin rectoría estatal.' },
      { id: 'D', text: 'Privada en un 90% para garantizar la competitividad internacional.' }
    ],
    correctOptionId: 'A',
    justification: 'El Art. 1 establece el mandato descolonizador, comunitario y productivo del SEP.',
    officialReference: 'Ley 070 Art. 1'
  },
  {
    id: 'drill-ley070-bas-02',
    subjectId: 'ley070',
    subjectName: 'Ley 070 Avelino Siñani',
    difficulty: 'BASICO',
    topic: 'Escuela Ayllu de Warisata',
    questionText: '¿En qué año y quiénes fundaron la histórica Escuela Ayllu de Warisata?',
    options: [
      { id: 'A', text: 'En 1931, por Avelino Siñani y Elizardo Pérez.' },
      { id: 'B', text: 'En 1952, por Franz Tamayo y Jaime Mendoza.' },
      { id: 'C', text: 'En 1985, por Víctor Paz Estenssoro.' },
      { id: 'D', text: 'En 1825, por Simón Bolívar y Antonio José de Sucre.' }
    ],
    correctOptionId: 'A',
    justification: 'Warisata fue fundada el 2 de agosto de 1931 como cuna de la educación productiva indígena.',
    officialReference: 'Historia de la Educación Boliviana'
  },
  {
    id: 'drill-ley070-bas-03',
    subjectId: 'ley070',
    subjectName: 'Ley 070 Avelino Siñani',
    difficulty: 'BASICO',
    topic: 'Campos de Saberes',
    questionText: '¿Cuál de las siguientes opciones nombra correctamente los 4 Campos de Saberes y Conocimientos?',
    options: [
      { id: 'A', text: 'Cosmos y Pensamiento, Vida Tierra Territorio, Comunidad y Sociedad, Ciencia Tecnología y Producción.' },
      { id: 'B', text: 'Matemática, Lenguaje, Ciencias Naturales y Estudios Sociales tradicionales.' },
      { id: 'C', text: 'Física, Química, Biología y Filosofía exclusivamente.' },
      { id: 'D', text: 'Arte, Deporte, Tecnología y Religión católica.' }
    ],
    correctOptionId: 'A',
    justification: 'Los 4 campos integradores articulan todas las áreas curriculares en el Modelo Sociocomunitario.',
    officialReference: 'Currículo Base del SEP'
  },
  {
    id: 'drill-ley070-int-01',
    subjectId: 'ley070',
    subjectName: 'Ley 070 Avelino Siñani',
    difficulty: 'INTERMEDIO',
    topic: 'Intraculturalidad vs Interculturalidad',
    questionText: 'En el marco de la Ley 070, la Intraculturalidad se distingue de la Interculturalidad porque:',
    options: [
      { id: 'A', text: 'La intraculturalidad recupera y fortalece la propia identidad cultural; la interculturalidad promueve el diálogo simétrico entre culturas.' },
      { id: 'B', text: 'La intraculturalidad es para zonas urbanas y la interculturalidad exclusivamente para áreas rurales.' },
      { id: 'C', text: 'Son conceptos antagónicos que no pueden convivir en el aula de clases.' },
      { id: 'D', text: 'La intraculturalidad prohíbe el uso de idiomas extranjeros en el bachillerato.' }
    ],
    correctOptionId: 'A',
    justification: 'Intra mira hacia la raíz propia para autoafirmarse; Inter mira hacia la interacción armónica y equitativa.',
    officialReference: 'Glosario Curricular MinEdu'
  },
  {
    id: 'drill-ley070-int-02',
    subjectId: 'ley070',
    subjectName: 'Ley 070 Avelino Siñani',
    difficulty: 'INTERMEDIO',
    topic: 'Momentos Metodológicos',
    questionText: '¿Cuál es el orden secuencial e indisociable de los 4 momentos metodológicos en la planificación de aula?',
    options: [
      { id: 'A', text: 'Práctica, Teoría, Valoración y Producción.' },
      { id: 'B', text: 'Inicio, Desarrollo, Fijación y Evaluación tradicional.' },
      { id: 'C', text: 'Dictado, Copiado de pizarra, Ejercicios y Calificación numérica.' },
      { id: 'D', text: 'Exposición magistral, Resumen, Tarea para casa y Examen final.' }
    ],
    correctOptionId: 'A',
    justification: 'La metodología parte siempre de la vivencia o práctica comunitaria, teoriza, reflexiona su valor ético y produce.',
    officialReference: 'Guía Metodológica PROFOCOM'
  },
  {
    id: 'drill-ley070-int-03',
    subjectId: 'ley070',
    subjectName: 'Ley 070 Avelino Siñani',
    difficulty: 'INTERMEDIO',
    topic: 'Las 4 Dimensiones del Estudiante',
    questionText: 'Las dimensiones Ser, Saber, Hacer y Decidir evalúan respectivamente:',
    options: [
      { id: 'A', text: 'Principios ético-morales, conocimientos teóricos, destrezas prácticas y compromiso transformador comunitario.' },
      { id: 'B', text: 'Memoria de fechas, caligrafía, ortografía y asistencia a desfiles.' },
      { id: 'C', text: 'Nivel socioeconómico, vestimenta, puntualidad y notas de conducta.' },
      { id: 'D', text: 'Capacidad deportiva, expresión musical, matemática pura y oratoria.' }
    ],
    correctOptionId: 'A',
    justification: 'La evaluación holística comunitaria valora al ser integral y no únicamente la acumulación de datos teóricos.',
    officialReference: 'Reglamento de Evaluación MinEdu'
  },
  {
    id: 'drill-ley070-ava-01',
    subjectId: 'ley070',
    subjectName: 'Ley 070 Avelino Siñani',
    difficulty: 'AVANZADO',
    topic: 'Estructura Institucional del SEP',
    questionText: '¿Cuáles son los tres subsistemas que componen orgánicamente el Sistema Educativo Plurinacional según la Ley 070?',
    options: [
      { id: 'A', text: 'Educación Regular; Educación Alternativa y Especial; Educación Superior de Formación Profesional.' },
      { id: 'B', text: 'Educación Fiscal; Educación de Convenio; Educación Privada.' },
      { id: 'C', text: 'Educación Urbana; Educación Provincial; Educación Fronteriza.' },
      { id: 'D', text: 'Educación Inicial; Educación Primaria; Educación Secundaria exclusivamente.' }
    ],
    correctOptionId: 'A',
    justification: 'La estructura general del SEP se divide en los 3 subsistemas mencionados en el Art. 8 de la Ley 070.',
    trapExplanation: 'Trampa recurrente: confundir subsistemas estructurales con tipos de dependencia administrativa (fiscal, privado).',
    officialReference: 'Ley 070 Art. 8'
  },
  {
    id: 'drill-ley070-ava-02',
    subjectId: 'ley070',
    subjectName: 'Ley 070 Avelino Siñani',
    difficulty: 'AVANZADO',
    topic: 'Régimen Lingüístico Plurilingüe',
    questionText: 'En una región de predominio aymara, ¿cómo debe implementarse la enseñanza de idiomas según el Art. 7?',
    options: [
      { id: 'A', text: 'Primera lengua (materna originaria), segunda lengua (castellano) y una lengua extranjera desde el nivel inicial/primaria.' },
      { id: 'B', text: 'Exclusivamente en castellano durante los primeros 6 años para evitar confusiones gramaticales.' },
      { id: 'C', text: 'Solo en aymara sin enseñar castellano en ningún momento escolar.' },
      { id: 'D', text: 'La enseñanza en lengua originaria es optativa según decisión del director distrital.' }
    ],
    correctOptionId: 'A',
    justification: 'El uso de la lengua originaria como primera lengua en poblaciones de habla materna originaria es mandato constitucional.',
    trapExplanation: 'Asumir erróneamente que el castellano siempre debe ser la primera lengua de instrucción en todas las comunidades.',
    officialReference: 'Ley 070 Art. 7 Numeral 1'
  },
  {
    id: 'drill-ley070-ava-03',
    subjectId: 'ley070',
    subjectName: 'Ley 070 Avelino Siñani',
    difficulty: 'AVANZADO',
    topic: 'Rol de las ESFM en la Ley 070',
    questionText: 'Según el Art. 35, la formación de maestras y maestros en las ESFM tiene carácter:',
    options: [
      { id: 'A', text: 'Único, fiscal, gratuito y con grado académico terminal de Licenciatura.' },
      { id: 'B', text: 'Técnico superior con opción de convalidación universitaria pagada.' },
      { id: 'C', text: 'Descentralizado y transferido financieramente a los municipios locales.' },
      { id: 'D', text: 'Privado y sujeto a aranceles semestrales fijados por el mercado.' }
    ],
    correctOptionId: 'A',
    justification: 'La formación docente es fiscal, gratuita, con nivel de Licenciatura y exclusividad del Estado boliviano.',
    officialReference: 'Ley 070 Art. 35'
  },
  {
    id: 'drill-ley070-ava-04',
    subjectId: 'ley070',
    subjectName: 'Ley 070 Avelino Siñani',
    difficulty: 'AVANZADO',
    topic: 'Participación Comunitaria en la Gestión Educativa',
    questionText: '¿Cuál es la instancia máxima de participación comunitaria en la gestión educativa a nivel nacional según la Ley 070?',
    options: [
      { id: 'A', text: 'El Congreso Plurinacional de Educación.' },
      { id: 'B', text: 'El Tribunal Supremo Electoral.' },
      { id: 'C', text: 'La Junta Departamental de Auxilio Escolar.' },
      { id: 'D', text: 'El Comité Cívico Pro-Educación.' }
    ],
    correctOptionId: 'A',
    justification: 'El Congreso Plurinacional de Educación reúne a todos los sectores para evaluar y proyectar políticas educativas de Estado.',
    officialReference: 'Ley 070 Art. 92'
  },

  // =========================================================================
  // MATERIA: COMPRENSIÓN LECTORA & RAZONAMIENTO VERBAL
  // =========================================================================
  {
    id: 'drill-verb-bas-01',
    subjectId: 'verbal',
    subjectName: 'Comprensión Lectora y Verbal',
    difficulty: 'BASICO',
    topic: 'Sinonimia Contextual',
    questionText: 'En el enunciado: "El docente debe mostrar templanza ante los conflictos del aula", la palabra TEMPLANZA significa:',
    options: [
      { id: 'A', text: 'Serenidad, autocontrol y sobriedad emocional.' },
      { id: 'B', text: 'Irritabilidad y respuesta agresiva inmediata.' },
      { id: 'C', text: 'Indiferencia absoluta y abandono del grupo escolar.' },
      { id: 'D', text: 'Tristeza prolongada ante las dificultades.' }
    ],
    correctOptionId: 'A',
    justification: 'La templanza es la virtud que modera los impulsos y mantiene la calma en situaciones adversas.',
    officialReference: 'Prueba de Vocabulario MinEdu'
  },
  {
    id: 'drill-verb-bas-02',
    subjectId: 'verbal',
    subjectName: 'Comprensión Lectora y Verbal',
    difficulty: 'BASICO',
    topic: 'Idea Principal',
    questionText: 'En un texto argumentativo, la tesis del autor representa:',
    options: [
      { id: 'A', text: 'La postura o afirmación central que el autor defiende con argumentos.' },
      { id: 'B', text: 'Una anécdota sin importancia colocada al inicio del escrito.' },
      { id: 'C', text: 'La bibliografía citada en el pie de página.' },
      { id: 'D', text: 'El número de palabras que componen el párrafo final.' }
    ],
    correctOptionId: 'A',
    justification: 'La tesis es el núcleo proposicional alrededor del cual se articulan las razones justificativas.',
    officialReference: 'Guía de Comprensión de Textos'
  },
  {
    id: 'drill-verb-bas-03',
    subjectId: 'verbal',
    subjectName: 'Comprensión Lectora y Verbal',
    difficulty: 'BASICO',
    topic: 'Conectores Adversativos',
    questionText: '¿Cuál de los siguientes es un conector lógico que introduce una oposición o contraste?',
    options: [
      { id: 'A', text: 'Sin embargo' },
      { id: 'B', text: 'Por lo tanto' },
      { id: 'C', text: 'En primer lugar' },
      { id: 'D', text: 'Asimismo' }
    ],
    correctOptionId: 'A',
    justification: '"Sin embargo" contrapone dos proposiciones; "por lo tanto" es consecutivo y "asimismo" es copulativo.',
    officialReference: 'Batería Oficial de Conectores'
  },
  {
    id: 'drill-verb-int-01',
    subjectId: 'verbal',
    subjectName: 'Comprensión Lectora y Verbal',
    difficulty: 'INTERMEDIO',
    topic: 'Inferencia Crítica',
    questionText: 'Texto: "En 1900, el 85% de la población boliviana era analfabeta según el censo nacional; la escuela pública no existía en las haciendas porque el patrón consideraba que el indígena letrado se rebelaba". Del texto se infiere que:',
    options: [
      { id: 'A', text: 'El analfabetismo era un mecanismo estructural de dominación socioeconómica para preservar el pongueaje.' },
      { id: 'B', text: 'Las comunidades indígenas no tenían interés biológico en aprender a leer o escribir.' },
      { id: 'C', text: 'El gobierno de 1900 construyó escuelas en todas las provincias de Bolivia sin oposición patronal.' },
      { id: 'D', text: 'Los hacendados contrataban preceptores extranjeros para educar a los colonos campesinos.' }
    ],
    correctOptionId: 'A',
    justification: 'La privación educativa intencionada servía como instrumento de control sobre la servidumbre rural.',
    officialReference: 'Lectura Crítica Histórica - MinEdu'
  },
  {
    id: 'drill-verb-int-02',
    subjectId: 'verbal',
    subjectName: 'Comprensión Lectora y Verbal',
    difficulty: 'INTERMEDIO',
    topic: 'Analogías Verbales',
    questionText: 'Complete la analogía: MAESTRO es a ESCUELA como MÉDICO es a:',
    options: [
      { id: 'A', text: 'HOSPITAL' },
      { id: 'B', text: 'FARMACIA' },
      { id: 'C', text: 'ESTETOSCOPIO' },
      { id: 'D', text: 'PACIENTE' }
    ],
    correctOptionId: 'A',
    justification: 'Relación de sujeto profesional a su espacio o recinto institucional de desempeño profesional habitual.',
    officialReference: 'Razonamiento Analógico'
  },
  {
    id: 'drill-verb-int-03',
    subjectId: 'verbal',
    subjectName: 'Comprensión Lectora y Verbal',
    difficulty: 'INTERMEDIO',
    topic: 'Oraciones Eliminadas',
    questionText: '¿Qué oración resulta redundante o impertinente en el párrafo sobre el Lago Titicaca? (1) Es el lago navegable más alto del mundo. (2) Se encuentra a 3812 msnm entre Bolivia y Perú. (3) Alberga especies endémicas como la rana gigante. (4) El fútbol es el deporte más popular en Sudamérica.',
    options: [
      { id: 'A', text: 'Oración (4)' },
      { id: 'B', text: 'Oración (1)' },
      { id: 'C', text: 'Oración (2)' },
      { id: 'D', text: 'Oración (3)' }
    ],
    correctOptionId: 'A',
    justification: 'La oración 4 rompe por completo la unidad temática del ecosistema geográfico del Titicaca.',
    officialReference: 'Prueba de Coherencia Textual'
  },
  {
    id: 'drill-verb-ava-01',
    subjectId: 'verbal',
    subjectName: 'Comprensión Lectora y Verbal',
    difficulty: 'AVANZADO',
    topic: 'Identificación de Falacias Lógicas',
    questionText: 'En el debate: "No debemos implementar las TIC en colegios rurales porque quien propone el proyecto es un abogado y no un pedagogo titulado", se comete la falacia:',
    options: [
      { id: 'A', text: 'Argumentum ad hominem (ataque a la persona en lugar de refutar la propuesta).' },
      { id: 'B', text: 'Argumentum ad ignorantiam (apelar a la ignorancia).' },
      { id: 'C', text: 'Petición de principio (circularidad).' },
      { id: 'D', text: 'Post hoc ergo propter hoc (falsa causa temporal).' }
    ],
    correctOptionId: 'A',
    justification: 'Se descalifica la medida atacando la profesión del proponente en vez de examinar el mérito técnico de la idea.',
    officialReference: 'Lógica Proposicional y Argumentativa'
  },
  {
    id: 'drill-verb-ava-02',
    subjectId: 'verbal',
    subjectName: 'Comprensión Lectora y Verbal',
    difficulty: 'AVANZADO',
    topic: 'Comprensión Epistemológica Compleja',
    questionText: 'Texto: "La descolonización epistemológica no consiste en quemar la ciencia occidental, sino en despojarla de su pretensión de universalidad absoluta para ponerla en diálogo paritario con los saberes milenarios". La tesis fundamental del párrafo sostiene que:',
    options: [
      { id: 'A', text: 'La descolonización propone una ecología de saberes dialógica sin fundamentalismos excluyentes.' },
      { id: 'B', text: 'Debe prohibirse la física y la química en todo el currículo boliviano contemporáneo.' },
      { id: 'C', text: 'La ciencia europea contemporánea es completamente inútil para resolver problemas del altiplano.' },
      { id: 'D', text: 'Los saberes indígenas carecen de valor explicativo frente a los modelos extranjeros.' }
    ],
    correctOptionId: 'A',
    justification: 'Boaventura de Sousa Santos y lineamientos de ESFM: la descolonización es simetría dialógica, no destrucción ni negación ciega.',
    officialReference: 'Ensayos Pedagógicos Descolonizadores'
  },
  {
    id: 'drill-verb-ava-03',
    subjectId: 'verbal',
    subjectName: 'Comprensión Lectora y Verbal',
    difficulty: 'AVANZADO',
    topic: 'Tono y Postura del Autor',
    questionText: 'Cuando un autor describe un sistema educativo como "un engranaje paquidérmico que devora la creatividad del niño bajo el peso de un burocratismo alienante", su tono es predominantemente:',
    options: [
      { id: 'A', text: 'Crítico e hiperbólico.' },
      { id: 'B', text: 'Elogioso y complaciente.' },
      { id: 'C', text: 'Neutro e indiferente.' },
      { id: 'D', text: 'Objetivo y estadístico.' }
    ],
    correctOptionId: 'A',
    justification: 'Usa metáforas de gran fuerza estilística ("paquidérmico", "devora") para fustigar el formalismo escolar.',
    officialReference: 'Análisis Textual Crítico'
  },
  {
    id: 'drill-verb-ava-04',
    subjectId: 'verbal',
    subjectName: 'Comprensión Lectora y Verbal',
    difficulty: 'AVANZADO',
    topic: 'Análisis de Paradojas Semánticas',
    questionText: 'En la sentencia pedagógica: "El buen maestro es aquel que enseña a sus discípulos a prescindir de él", se formula una:',
    options: [
      { id: 'A', text: 'Paradoja que ilustra que el objetivo final de la educación es la autonomía del educando.' },
      { id: 'B', text: 'Contradicción absurda que aconseja despedir a los profesores de primaria.' },
      { id: 'C', text: 'Metonimia de causa para justificar la inasistencia docente.' },
      { id: 'D', text: 'Mentira evidente que desvaloriza la carrera docente formal.' }
    ],
    correctOptionId: 'A',
    justification: 'La paradoja encierra una verdad profunda: el éxito del docente radica en lograr que el estudiante aprenda por sí mismo con libertad.',
    officialReference: 'Filosofía de la Educación'
  },

  // =========================================================================
  // MATERIA: RAZONAMIENTO LÓGICO & MATEMÁTICO
  // =========================================================================
  {
    id: 'drill-log-bas-01',
    subjectId: 'logico',
    subjectName: 'Razonamiento Lógico',
    difficulty: 'BASICO',
    topic: 'Progresiones Numéricas Simples',
    questionText: '¿Cuál es el siguiente número en la serie: 4, 8, 12, 16, 20, ...?',
    options: [
      { id: 'A', text: '24' },
      { id: 'B', text: '22' },
      { id: 'C', text: '28' },
      { id: 'D', text: '26' }
    ],
    correctOptionId: 'A',
    justification: 'Progresión aritmética con razón constante r = +4. 20 + 4 = 24.',
    officialReference: 'Prueba de Aptitud Numérica'
  },
  {
    id: 'drill-log-bas-02',
    subjectId: 'logico',
    subjectName: 'Razonamiento Lógico',
    difficulty: 'BASICO',
    topic: 'Regla de Tres Simple Directa',
    questionText: 'Si 4 libros cuestan 120 Bs, ¿cuánto costarán 7 libros del mismo precio?',
    options: [
      { id: 'A', text: '210 Bs' },
      { id: 'B', text: '180 Bs' },
      { id: 'C', text: '240 Bs' },
      { id: 'D', text: '190 Bs' }
    ],
    correctOptionId: 'A',
    justification: 'Precio unitario = 120 / 4 = 30 Bs. 7 libros * 30 Bs = 210 Bs.',
    officialReference: 'Aritmética Preuniversitaria'
  },
  {
    id: 'drill-log-bas-03',
    subjectId: 'logico',
    subjectName: 'Razonamiento Lógico',
    difficulty: 'BASICO',
    topic: 'Porcentajes Elementales',
    questionText: '¿Cuánto es el 25% de 800 postulantes?',
    options: [
      { id: 'A', text: '200 postulantes' },
      { id: 'B', text: '250 postulantes' },
      { id: 'C', text: '150 postulantes' },
      { id: 'D', text: '180 postulantes' }
    ],
    correctOptionId: 'A',
    justification: 'El 25% equivale a la cuarta parte: 800 / 4 = 200.',
    officialReference: 'Cálculo de Proporciones'
  },
  {
    id: 'drill-log-int-01',
    subjectId: 'logico',
    subjectName: 'Razonamiento Lógico',
    difficulty: 'INTERMEDIO',
    topic: 'Ordenamiento Lineal',
    questionText: 'Cuatro amigos compiten en una carrera. Mario llegó antes que Pedro. Juan llegó después de Mario pero antes que Pedro. Si Luis llegó primero de todos, ¿quién llegó en tercer lugar?',
    options: [
      { id: 'A', text: 'Juan' },
      { id: 'B', text: 'Mario' },
      { id: 'C', text: 'Pedro' },
      { id: 'D', text: 'Luis' }
    ],
    correctOptionId: 'A',
    justification: 'El orden de llegada de 1ro a 4to es: 1° Luis, 2° Mario, 3° Juan, 4° Pedro.',
    officialReference: 'Lógica Recreativa y Ordenamiento'
  },
  {
    id: 'drill-log-int-02',
    subjectId: 'logico',
    subjectName: 'Razonamiento Lógico',
    difficulty: 'INTERMEDIO',
    topic: 'Progresiones Geométricas Alternas',
    questionText: 'Encuentre el término que falta en la sucesión: 2, 6, 18, 54, ...',
    options: [
      { id: 'A', text: '162' },
      { id: 'B', text: '108' },
      { id: 'C', text: '144' },
      { id: 'D', text: '216' }
    ],
    correctOptionId: 'A',
    justification: 'Cada término se multiplica por el factor constante 3: 54 * 3 = 162.',
    officialReference: 'Secuencias Numéricas ESFM'
  },
  {
    id: 'drill-log-int-03',
    subjectId: 'logico',
    subjectName: 'Razonamiento Lógico',
    difficulty: 'INTERMEDIO',
    topic: 'Problemas de Edades',
    questionText: 'Dentro de 10 años la edad de Roberto será el doble de la que tenía hace 5 años. ¿Qué edad tiene actualmente?',
    options: [
      { id: 'A', text: '20 años' },
      { id: 'B', text: '15 años' },
      { id: 'C', text: '25 años' },
      { id: 'D', text: '30 años' }
    ],
    correctOptionId: 'A',
    justification: 'Ecuación: x + 10 = 2(x - 5) -> x + 10 = 2x - 10 -> x = 20 años.',
    officialReference: 'Planteo de Ecuaciones'
  },
  {
    id: 'drill-log-ava-01',
    subjectId: 'logico',
    subjectName: 'Razonamiento Lógico',
    difficulty: 'AVANZADO',
    topic: 'Probabilidad Compuesta Condicionada',
    questionText: 'En un aula de 40 estudiantes, 24 estudian Aymara y 16 Quechua. Si 8 estudian ambos idiomas, ¿cuál es la probabilidad de que un estudiante elegido al azar estudie SOLO Quechua?',
    options: [
      { id: 'A', text: '8/40 = 20%' },
      { id: 'B', text: '16/40 = 40%' },
      { id: 'C', text: '24/40 = 60%' },
      { id: 'D', text: '12/40 = 30%' }
    ],
    correctOptionId: 'A',
    justification: 'Total Quechua = 16. Los que estudian solo Quechua = 16 - 8 = 8. Probabilidad = 8/40 = 1/5 = 20%.',
    officialReference: 'Teoría de Conjuntos y Probabilidad'
  },
  {
    id: 'drill-log-ava-02',
    subjectId: 'logico',
    subjectName: 'Razonamiento Lógico',
    difficulty: 'AVANZADO',
    topic: 'Operadores Matemáticos Arbitrarios',
    questionText: 'Si se define la operación: $a \\star b = \\frac{a^2 - b^2}{a + b} + 2ab$, calcule el valor de: $5 \\star 3$.',
    options: [
      { id: 'A', text: '32' },
      { id: 'B', text: '28' },
      { id: 'C', text: '30' },
      { id: 'D', text: '35' }
    ],
    correctOptionId: 'A',
    justification: '$(a^2 - b^2)/(a+b) = a - b$. Entonces $5 \\star 3 = (5 - 3) + 2(5)(3) = 2 + 30 = 32$.',
    officialReference: 'Operadores Matemáticos'
  },
  {
    id: 'drill-log-ava-03',
    subjectId: 'logico',
    subjectName: 'Razonamiento Lógico',
    difficulty: 'AVANZADO',
    topic: 'Velocidad y Encuentros',
    questionText: 'Dos minibuses parten simultáneamente de La Paz y Oruro en sentidos opuestos por la misma carretera (distancia 210 km) a velocidades constantes de 60 km/h y 80 km/h. ¿En cuánto tiempo se encontrarán?',
    options: [
      { id: 'A', text: '1 hora y 30 minutos (1.5 h)' },
      { id: 'B', text: '2 horas' },
      { id: 'C', text: '1 hora y 15 minutos' },
      { id: 'D', text: '1 hora y 45 minutos' }
    ],
    correctOptionId: 'A',
    justification: 'Velocidad relativa de aproximación = 60 + 80 = 140 km/h. Tiempo = d / V_rel = 210 / 140 = 1.5 horas = 1h 30m.',
    officialReference: 'Móviles y Cinemática Lógica'
  },
  {
    id: 'drill-log-ava-04',
    subjectId: 'logico',
    subjectName: 'Razonamiento Lógico',
    difficulty: 'AVANZADO',
    topic: 'Lógica Proposicional Simbólica',
    questionText: 'La negación lógica de la proposición: "Todos los maestros bolivianos aplican el modelo sociocomunitario" es:',
    options: [
      { id: 'A', text: 'Existe al menos un maestro boliviano que no aplica el modelo sociocomunitario.' },
      { id: 'B', text: 'Ningún maestro boliviano aplica el modelo sociocomunitario.' },
      { id: 'C', text: 'Todos los maestros bolivianos rechazan el modelo sociocomunitario.' },
      { id: 'D', text: 'Los maestros bolivianos solo trabajan en ciudades capitales.' }
    ],
    correctOptionId: 'A',
    justification: 'La negación formal de un cuantificador universal $(\\forall x, P(x))$ es un existencial negativo $(\\exists x, \\sim P(x))$.',
    officialReference: 'Lógica Cuantificacional'
  },

  // =========================================================================
  // MATERIA: CIENCIAS BIOLÓGICAS (MEDICINA / SALUD)
  // =========================================================================
  {
    id: 'drill-bio-bas-01',
    subjectId: 'bio',
    subjectName: 'Biología Celular y Humana',
    difficulty: 'BASICO',
    topic: 'Organelos Celulares',
    questionText: '¿Cuál es la función principal de las mitocondrias en la célula eucariota?',
    options: [
      { id: 'A', text: 'Producción de ATP mediante respiración celular y fosforilación oxidativa.' },
      { id: 'B', text: 'Síntesis de lípidos y detoxificación de fármacos.' },
      { id: 'C', text: 'Empaquetamiento y secreción de vesículas de Golgi.' },
      { id: 'D', text: 'Degradación de proteínas por el sistema proteasoma.' }
    ],
    correctOptionId: 'A',
    justification: 'La mitocondria es la central energética que genera la mayor parte del ATP aeróbico.',
    officialReference: 'Biología Celular de De Robertis'
  },
  {
    id: 'drill-bio-int-01',
    subjectId: 'bio',
    subjectName: 'Biología Celular y Humana',
    difficulty: 'INTERMEDIO',
    topic: 'Fisiología Cardiovascular',
    questionText: 'Durante la sístole ventricular isovolumétrica del ciclo cardíaco:',
    options: [
      { id: 'A', text: 'Los ventrículos se contraen con las válvulas aurículo-ventriculares y semilunares cerradas.' },
      { id: 'B', text: 'La sangre es expulsada masivamente hacia la arteria aorta y el tronco pulmonar.' },
      { id: 'C', text: 'Las aurículas se contraen llenando el 80% restante de los ventrículos.' },
      { id: 'D', text: 'La presión ventricular desciende a cero milímetros de mercurio.' }
    ],
    correctOptionId: 'A',
    justification: 'Es isovolumétrica porque la presión sube con todas las válvulas cerradas antes de abrir las sigmoideas.',
    officialReference: 'Fisiología Médica de Guyton'
  },
  {
    id: 'drill-bio-ava-01',
    subjectId: 'bio',
    subjectName: 'Biología Celular y Humana',
    difficulty: 'AVANZADO',
    topic: 'Regulación del Ciclo Celular G1/S',
    questionText: 'El complejo Ciclina D-CDK4/6 promueve la entrada a fase S debido a que fosforila directamente a:',
    options: [
      { id: 'A', text: 'La proteína del retinoblastoma (Rb), liberando al factor E2F.' },
      { id: 'B', text: 'La proteína p53, induciendo la apoptosis programada.' },
      { id: 'C', text: 'Las láminas nucleares para desarmar la envoltura nuclear.' },
      { id: 'D', text: 'La ADN polimerasa delta para iniciar la síntesis de cebadores.' }
    ],
    correctOptionId: 'A',
    justification: 'Rb hipofosforilada inhibe a E2F. Al ser fosforilada por Ciclina D-CDK4/6 se libera E2F activando la replicación.',
    officialReference: 'Biología Molecular de Lodish'
  }
];
