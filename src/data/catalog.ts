import { BolivianInstitution } from '../types/admissions';

export const BOLIVIAN_INSTITUTIONS_CATALOG: ReadonlyArray<BolivianInstitution> = [
  // ==========================================
  // 1. UNIVERSIDADES PÚBLICAS AUTÓNOMAS (CEUB)
  // ==========================================
  {
    id: 'umsa-la-paz',
    acronym: 'UMSA',
    fullName: 'Universidad Mayor de San Andrés',
    category: 'UNIVERSIDAD_PUBLICA',
    department: 'LA_PAZ',
    headquartersCity: 'La Paz',
    modalities: ['PSA', 'PREFACULTATIVO', 'EXCELENCIA'],
    calendar: {
      cycleName: 'Gestión Anual / Semestre I y II',
      convocatoryMonth: 'Octubre - Noviembre (I) / Mayo - Junio (II)',
      examMonth: 'Diciembre - Enero (I) / Julio (II)',
      registrationFeeBOB: 250,
      officialPortalUrl: 'https://sia.umsa.bo/preuniversitario'
    },
    keyRequirements: [
      'Título de Bachiller o Libreta del 6to de Secundaria',
      'Cédula de Identidad vigente boliviana',
      'Depósito bancario en Banco FIE o Banco Unión',
      'Formulario de preinscripción SIA firmado'
    ],
    careers: [
      // 1. Facultad de Medicina, Enfermería, Nutrición y Tecnología Médica (FMENT)
      {
        id: 'umsa-medicina',
        careerName: 'Medicina',
        facultyName: 'Facultad de Medicina, Enfermería y Nutrición (FMENT)',
        historicalCutoffScore: 89.5,
        admissionDifficulty: 'EXTREMA',
        estimatedApplicantsPerSeat: 18.5,
        typicalExamDurationMinutes: 100,
        subjectWeights: [
          { subjectId: 'bio', name: 'Biología Celular y Humana', weightPercentage: 35, defaultQuestionCount: 35 },
          { subjectId: 'qui', name: 'Química General y Orgánica', weightPercentage: 30, defaultQuestionCount: 30 },
          { subjectId: 'fis', name: 'Física Médica y Mecánica', weightPercentage: 20, defaultQuestionCount: 20 },
          { subjectId: 'len', name: 'Lenguaje y Comprensión', weightPercentage: 15, defaultQuestionCount: 15 }
        ]
      },
      {
        id: 'umsa-enfermeria',
        careerName: 'Enfermería',
        facultyName: 'Facultad de Medicina, Enfermería y Nutrición (FMENT)',
        historicalCutoffScore: 68.0,
        admissionDifficulty: 'MEDIA',
        estimatedApplicantsPerSeat: 6.2,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'bio', name: 'Biología Celular y Humana', weightPercentage: 40, defaultQuestionCount: 40 },
          { subjectId: 'qui', name: 'Química', weightPercentage: 30, defaultQuestionCount: 30 },
          { subjectId: 'len', name: 'Lenguaje y Comunicación', weightPercentage: 30, defaultQuestionCount: 30 }
        ]
      },
      {
        id: 'umsa-nutricion',
        careerName: 'Nutrición y Dietética',
        facultyName: 'Facultad de Medicina, Enfermería y Nutrición (FMENT)',
        historicalCutoffScore: 65.0,
        admissionDifficulty: 'MEDIA',
        estimatedApplicantsPerSeat: 5.1,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'bio', name: 'Biología y Anatomía', weightPercentage: 40, defaultQuestionCount: 40 },
          { subjectId: 'qui', name: 'Química Orgánica', weightPercentage: 35, defaultQuestionCount: 35 },
          { subjectId: 'len', name: 'Lenguaje', weightPercentage: 25, defaultQuestionCount: 25 }
        ]
      },

      // 2. Facultad de Ingeniería (FNI)
      {
        id: 'umsa-ing-sistemas',
        careerName: 'Ingeniería de Sistemas',
        facultyName: 'Facultad de Ingeniería (FNI)',
        historicalCutoffScore: 68.0,
        admissionDifficulty: 'ALTA',
        estimatedApplicantsPerSeat: 8.2,
        typicalExamDurationMinutes: 120,
        subjectWeights: [
          { subjectId: 'mat', name: 'Matemáticas (Álgebra y Cálculo)', weightPercentage: 40, defaultQuestionCount: 40 },
          { subjectId: 'fis', name: 'Física Clásica', weightPercentage: 35, defaultQuestionCount: 35 },
          { subjectId: 'qui', name: 'Química General', weightPercentage: 25, defaultQuestionCount: 25 }
        ]
      },
      {
        id: 'umsa-ing-civil',
        careerName: 'Ingeniería Civil',
        facultyName: 'Facultad de Ingeniería (FNI)',
        historicalCutoffScore: 67.5,
        admissionDifficulty: 'ALTA',
        estimatedApplicantsPerSeat: 7.8,
        typicalExamDurationMinutes: 120,
        subjectWeights: [
          { subjectId: 'mat', name: 'Matemáticas (Álgebra y Geometría)', weightPercentage: 40, defaultQuestionCount: 40 },
          { subjectId: 'fis', name: 'Física y Estática', weightPercentage: 35, defaultQuestionCount: 35 },
          { subjectId: 'qui', name: 'Química General', weightPercentage: 25, defaultQuestionCount: 25 }
        ]
      },
      {
        id: 'umsa-ing-industrial',
        careerName: 'Ingeniería Industrial',
        facultyName: 'Facultad de Ingeniería (FNI)',
        historicalCutoffScore: 66.0,
        admissionDifficulty: 'ALTA',
        estimatedApplicantsPerSeat: 7.0,
        typicalExamDurationMinutes: 120,
        subjectWeights: [
          { subjectId: 'mat', name: 'Matemáticas', weightPercentage: 40, defaultQuestionCount: 40 },
          { subjectId: 'fis', name: 'Física', weightPercentage: 35, defaultQuestionCount: 35 },
          { subjectId: 'qui', name: 'Química General', weightPercentage: 25, defaultQuestionCount: 25 }
        ]
      },
      {
        id: 'umsa-ing-quimica',
        careerName: 'Ingeniería Química',
        facultyName: 'Facultad de Ingeniería (FNI)',
        historicalCutoffScore: 63.0,
        admissionDifficulty: 'MEDIA',
        estimatedApplicantsPerSeat: 4.8,
        typicalExamDurationMinutes: 120,
        subjectWeights: [
          { subjectId: 'qui', name: 'Química General e Inorgánica', weightPercentage: 40, defaultQuestionCount: 40 },
          { subjectId: 'mat', name: 'Matemáticas', weightPercentage: 35, defaultQuestionCount: 35 },
          { subjectId: 'fis', name: 'Física', weightPercentage: 25, defaultQuestionCount: 25 }
        ]
      },

      // 3. Facultad de Ciencias Puras y Naturales (FCPN)
      {
        id: 'umsa-informatica',
        careerName: 'Informática',
        facultyName: 'Facultad de Ciencias Puras y Naturales (FCPN)',
        historicalCutoffScore: 62.0,
        admissionDifficulty: 'ALTA',
        estimatedApplicantsPerSeat: 9.0,
        typicalExamDurationMinutes: 100,
        subjectWeights: [
          { subjectId: 'mat', name: 'Matemáticas y Álgebra', weightPercentage: 40, defaultQuestionCount: 40 },
          { subjectId: 'log', name: 'Razonamiento Lógico y Algorítmico', weightPercentage: 35, defaultQuestionCount: 35 },
          { subjectId: 'fis', name: 'Física', weightPercentage: 25, defaultQuestionCount: 25 }
        ]
      },
      {
        id: 'umsa-matematica',
        careerName: 'Matemática',
        facultyName: 'Facultad de Ciencias Puras y Naturales (FCPN)',
        historicalCutoffScore: 56.0,
        admissionDifficulty: 'MEDIA',
        estimatedApplicantsPerSeat: 3.2,
        typicalExamDurationMinutes: 100,
        subjectWeights: [
          { subjectId: 'mat', name: 'Matemáticas Puras (Álgebra y Trigonometría)', weightPercentage: 60, defaultQuestionCount: 50 },
          { subjectId: 'log', name: 'Lógica Proposicional', weightPercentage: 40, defaultQuestionCount: 30 }
        ]
      },
      {
        id: 'umsa-biologia',
        careerName: 'Biología',
        facultyName: 'Facultad de Ciencias Puras y Naturales (FCPN)',
        historicalCutoffScore: 58.0,
        admissionDifficulty: 'MEDIA',
        estimatedApplicantsPerSeat: 4.1,
        typicalExamDurationMinutes: 100,
        subjectWeights: [
          { subjectId: 'bio', name: 'Biología y Ecología', weightPercentage: 50, defaultQuestionCount: 40 },
          { subjectId: 'qui', name: 'Química', weightPercentage: 30, defaultQuestionCount: 25 },
          { subjectId: 'mat', name: 'Matemáticas', weightPercentage: 20, defaultQuestionCount: 15 }
        ]
      },

      // 4. Facultad de Derecho y Ciencias Políticas
      {
        id: 'umsa-derecho',
        careerName: 'Derecho',
        facultyName: 'Facultad de Derecho y Ciencias Políticas',
        historicalCutoffScore: 65.0,
        admissionDifficulty: 'MEDIA',
        estimatedApplicantsPerSeat: 5.4,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'hist', name: 'Historia de Bolivia', weightPercentage: 35, defaultQuestionCount: 35 },
          { subjectId: 'civ', name: 'Educación Cívica y Constitución', weightPercentage: 35, defaultQuestionCount: 35 },
          { subjectId: 'len', name: 'Lenguaje y Literatura', weightPercentage: 30, defaultQuestionCount: 30 }
        ]
      },
      {
        id: 'umsa-ciencia-politica',
        careerName: 'Ciencia Política y Gestión Pública',
        facultyName: 'Facultad de Derecho y Ciencias Políticas',
        historicalCutoffScore: 58.0,
        admissionDifficulty: 'MODERADA',
        estimatedApplicantsPerSeat: 3.5,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'hist', name: 'Historia y Realidad Nacional', weightPercentage: 40, defaultQuestionCount: 40 },
          { subjectId: 'civ', name: 'Educación Ciudadana', weightPercentage: 30, defaultQuestionCount: 30 },
          { subjectId: 'len', name: 'Lenguaje y Redacción', weightPercentage: 30, defaultQuestionCount: 30 }
        ]
      },

      // 5. Facultad de Ciencias Económicas y Financieras (FCEF)
      {
        id: 'umsa-economia',
        careerName: 'Economía',
        facultyName: 'Facultad de Ciencias Económicas y Financieras (FCEF)',
        historicalCutoffScore: 64.0,
        admissionDifficulty: 'MEDIA',
        estimatedApplicantsPerSeat: 5.5,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'mat', name: 'Matemáticas y Aritmética', weightPercentage: 40, defaultQuestionCount: 40 },
          { subjectId: 'len', name: 'Lenguaje y Comprensión', weightPercentage: 30, defaultQuestionCount: 30 },
          { subjectId: 'hist_econ', name: 'Historia Económica de Bolivia', weightPercentage: 30, defaultQuestionCount: 30 }
        ]
      },
      {
        id: 'umsa-administracion',
        careerName: 'Administración de Empresas',
        facultyName: 'Facultad de Ciencias Económicas y Financieras (FCEF)',
        historicalCutoffScore: 63.0,
        admissionDifficulty: 'MEDIA',
        estimatedApplicantsPerSeat: 5.8,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'mat', name: 'Matemáticas Comerciales', weightPercentage: 40, defaultQuestionCount: 40 },
          { subjectId: 'len', name: 'Lenguaje', weightPercentage: 35, defaultQuestionCount: 35 },
          { subjectId: 'civ', name: 'Educación Cívica y Realidad', weightPercentage: 25, defaultQuestionCount: 25 }
        ]
      },
      {
        id: 'umsa-contaduria',
        careerName: 'Contaduría Pública / Auditoría',
        facultyName: 'Facultad de Ciencias Económicas y Financieras (FCEF)',
        historicalCutoffScore: 62.0,
        admissionDifficulty: 'MEDIA',
        estimatedApplicantsPerSeat: 5.0,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'mat', name: 'Matemáticas y Contabilidad Básica', weightPercentage: 45, defaultQuestionCount: 45 },
          { subjectId: 'len', name: 'Lenguaje', weightPercentage: 30, defaultQuestionCount: 30 },
          { subjectId: 'civ', name: 'Cívica', weightPercentage: 25, defaultQuestionCount: 25 }
        ]
      },

      // 6. Facultad de Ciencias Farmacéuticas y Bioquímicas
      {
        id: 'umsa-bioquimica',
        careerName: 'Bioquímica y Farmacia',
        facultyName: 'Facultad de Ciencias Farmacéuticas y Bioquímicas',
        historicalCutoffScore: 72.0,
        admissionDifficulty: 'ALTA',
        estimatedApplicantsPerSeat: 9.5,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'qui', name: 'Química General e Inorgánica', weightPercentage: 40, defaultQuestionCount: 40 },
          { subjectId: 'bio', name: 'Biología Celular', weightPercentage: 35, defaultQuestionCount: 35 },
          { subjectId: 'mat', name: 'Matemáticas y Física Básica', weightPercentage: 25, defaultQuestionCount: 25 }
        ]
      },

      // 7. Facultad de Odontología
      {
        id: 'umsa-odontologia',
        careerName: 'Odontología',
        facultyName: 'Facultad de Odontología',
        historicalCutoffScore: 75.0,
        admissionDifficulty: 'ALTA',
        estimatedApplicantsPerSeat: 11.0,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'bio', name: 'Biología y Anatomía Dentaria', weightPercentage: 40, defaultQuestionCount: 40 },
          { subjectId: 'qui', name: 'Química', weightPercentage: 30, defaultQuestionCount: 30 },
          { subjectId: 'fis', name: 'Física Médica', weightPercentage: 15, defaultQuestionCount: 15 },
          { subjectId: 'len', name: 'Lenguaje', weightPercentage: 15, defaultQuestionCount: 15 }
        ]
      },

      // 8. Facultad de Arquitectura, Artes, Diseño y Urbanismo (FAADU)
      {
        id: 'umsa-arquitectura',
        careerName: 'Arquitectura',
        facultyName: 'Facultad de Arquitectura, Artes, Diseño y Urbanismo (FAADU)',
        historicalCutoffScore: 66.0,
        admissionDifficulty: 'ALTA',
        estimatedApplicantsPerSeat: 8.0,
        typicalExamDurationMinutes: 120,
        subjectWeights: [
          { subjectId: 'geom_esp', name: 'Geometría del Espacio y Proyecciones', weightPercentage: 40, defaultQuestionCount: 40 },
          { subjectId: 'dib_tec', name: 'Dibujo Técnico y Expresión Gráfica', weightPercentage: 35, defaultQuestionCount: 35 },
          { subjectId: 'mat', name: 'Matemáticas Aplicadas', weightPercentage: 25, defaultQuestionCount: 25 }
        ]
      },
      {
        id: 'umsa-diseno-grafico',
        careerName: 'Diseño Gráfico',
        facultyName: 'Facultad de Arquitectura, Artes, Diseño y Urbanismo (FAADU)',
        historicalCutoffScore: 61.0,
        admissionDifficulty: 'MEDIA',
        estimatedApplicantsPerSeat: 5.5,
        typicalExamDurationMinutes: 100,
        subjectWeights: [
          { subjectId: 'exp_vis', name: 'Expresión Visual y Creatividad', weightPercentage: 45, defaultQuestionCount: 40 },
          { subjectId: 'hist_arte', name: 'Historia del Arte y Cultura', weightPercentage: 30, defaultQuestionCount: 25 },
          { subjectId: 'len', name: 'Lenguaje y Comunicación', weightPercentage: 25, defaultQuestionCount: 20 }
        ]
      },

      // 9. Facultad de Humanidades y Ciencias de la Educación
      {
        id: 'umsa-psicologia',
        careerName: 'Psicología',
        facultyName: 'Facultad de Humanidades y Ciencias de la Educación',
        historicalCutoffScore: 69.0,
        admissionDifficulty: 'ALTA',
        estimatedApplicantsPerSeat: 8.4,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'psic', name: 'Fundamentos de Psicología y Filosofía', weightPercentage: 40, defaultQuestionCount: 40 },
          { subjectId: 'len', name: 'Lenguaje, Comprensión y Semántica', weightPercentage: 35, defaultQuestionCount: 35 },
          { subjectId: 'bio', name: 'Biología y Sistema Nervioso', weightPercentage: 25, defaultQuestionCount: 25 }
        ]
      },
      {
        id: 'umsa-linguistica',
        careerName: 'Lingüística e Idiomas',
        facultyName: 'Facultad de Humanidades y Ciencias de la Educación',
        historicalCutoffScore: 62.0,
        admissionDifficulty: 'MEDIA',
        estimatedApplicantsPerSeat: 4.8,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'len', name: 'Gramática y Redacción Española', weightPercentage: 50, defaultQuestionCount: 45 },
          { subjectId: 'ing', name: 'Aptitud Lingüística e Inglés Básico', weightPercentage: 30, defaultQuestionCount: 25 },
          { subjectId: 'lit', name: 'Literatura Boliviana y Universal', weightPercentage: 20, defaultQuestionCount: 20 }
        ]
      },

      // 10. Facultad de Ciencias Sociales
      {
        id: 'umsa-comunicacion',
        careerName: 'Comunicación Social',
        facultyName: 'Facultad de Ciencias Sociales',
        historicalCutoffScore: 63.5,
        admissionDifficulty: 'MEDIA',
        estimatedApplicantsPerSeat: 6.0,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'len', name: 'Lenguaje, Ortografía y Redacción', weightPercentage: 40, defaultQuestionCount: 40 },
          { subjectId: 'hist', name: 'Historia Contemporánea de Bolivia', weightPercentage: 35, defaultQuestionCount: 35 },
          { subjectId: 'soc', name: 'Sociología y Realidad Nacional', weightPercentage: 25, defaultQuestionCount: 25 }
        ]
      },

      // 11. Facultad de Tecnología
      {
        id: 'umsa-tec-construcciones',
        careerName: 'Construcciones Civiles (Tecnología)',
        facultyName: 'Facultad de Tecnología',
        historicalCutoffScore: 57.0,
        admissionDifficulty: 'MODERADA',
        estimatedApplicantsPerSeat: 3.8,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'mat', name: 'Matemáticas y Geometría Práctica', weightPercentage: 45, defaultQuestionCount: 40 },
          { subjectId: 'fis', name: 'Física y Mediciones', weightPercentage: 35, defaultQuestionCount: 30 },
          { subjectId: 'qui', name: 'Química Básica', weightPercentage: 20, defaultQuestionCount: 20 }
        ]
      },

      // 12. Facultad de Agronomía
      {
        id: 'umsa-agronomia',
        careerName: 'Ingeniería Agronómica',
        facultyName: 'Facultad de Agronomía',
        historicalCutoffScore: 55.0,
        admissionDifficulty: 'MODERADA',
        estimatedApplicantsPerSeat: 3.0,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'bio', name: 'Botánica y Biología', weightPercentage: 40, defaultQuestionCount: 35 },
          { subjectId: 'qui', name: 'Química Agrícola', weightPercentage: 35, defaultQuestionCount: 30 },
          { subjectId: 'mat', name: 'Matemáticas', weightPercentage: 25, defaultQuestionCount: 25 }
        ]
      },

      // 13. Facultad de Ciencias Geológicas
      {
        id: 'umsa-geologia',
        careerName: 'Ingeniería Geológica',
        facultyName: 'Facultad de Ciencias Geológicas',
        historicalCutoffScore: 58.0,
        admissionDifficulty: 'MEDIA',
        estimatedApplicantsPerSeat: 3.5,
        typicalExamDurationMinutes: 100,
        subjectWeights: [
          { subjectId: 'mat', name: 'Matemáticas y Trigonometría', weightPercentage: 35, defaultQuestionCount: 35 },
          { subjectId: 'fis', name: 'Física', weightPercentage: 35, defaultQuestionCount: 35 },
          { subjectId: 'qui', name: 'Química y Mineralogía', weightPercentage: 30, defaultQuestionCount: 30 }
        ]
      }
    ]
  },
  {
    id: 'umss-cochabamba',
    acronym: 'UMSS',
    fullName: 'Universidad Mayor de San Simón',
    category: 'UNIVERSIDAD_PUBLICA',
    department: 'COCHABAMBA',
    headquartersCity: 'Cochabamba',
    modalities: ['PSA', 'PREFACULTATIVO'],
    calendar: {
      cycleName: 'Admisiones Semestre I y II',
      convocatoryMonth: 'Diciembre - Enero (I) / Junio - Julio (II)',
      examMonth: 'Febrero (I) / Julio - Agosto (II)',
      registrationFeeBOB: 180,
      officialPortalUrl: 'https://sagaa.fcyt.umss.edu.bo'
    },
    keyRequirements: [
      'Diploma de Bachiller legalizado o Libreta de 6to de secundaria',
      'Cédula de Identidad',
      'Comprobante de depósito bancario del valorado oficial'
    ],
    careers: [
      {
        id: 'umss-medicina',
        careerName: 'Medicina',
        facultyName: 'Facultad de Medicina',
        historicalCutoffScore: 86.0,
        admissionDifficulty: 'EXTREMA',
        estimatedApplicantsPerSeat: 15.0,
        typicalExamDurationMinutes: 100,
        subjectWeights: [
          { subjectId: 'bio', name: 'Morfología y Biología', weightPercentage: 35, defaultQuestionCount: 35 },
          { subjectId: 'qui', name: 'Química', weightPercentage: 30, defaultQuestionCount: 30 },
          { subjectId: 'fis', name: 'Física', weightPercentage: 20, defaultQuestionCount: 20 },
          { subjectId: 'len', name: 'Lenguaje y Comprensión', weightPercentage: 15, defaultQuestionCount: 15 }
        ]
      },
      {
        id: 'umss-fcyt-sistemas',
        careerName: 'Ingeniería de Sistemas / Informática',
        facultyName: 'Facultad de Ciencias y Tecnología (FCyT)',
        historicalCutoffScore: 66.5,
        admissionDifficulty: 'ALTA',
        estimatedApplicantsPerSeat: 7.5,
        typicalExamDurationMinutes: 120,
        subjectWeights: [
          { subjectId: 'arit_alg', name: 'Aritmética y Álgebra', weightPercentage: 30, defaultQuestionCount: 25 },
          { subjectId: 'geom_trig', name: 'Geometría y Trigonometría', weightPercentage: 30, defaultQuestionCount: 25 },
          { subjectId: 'fis', name: 'Física', weightPercentage: 25, defaultQuestionCount: 25 },
          { subjectId: 'qui', name: 'Química', weightPercentage: 15, defaultQuestionCount: 25 }
        ]
      }
    ]
  },
  {
    id: 'uagrm-santa-cruz',
    acronym: 'UAGRM',
    fullName: 'Universidad Autónoma Gabriel René Moreno',
    category: 'UNIVERSIDAD_PUBLICA',
    department: 'SANTA_CRUZ',
    headquartersCity: 'Santa Cruz de la Sierra',
    modalities: ['PSA', 'PREFACULTATIVO'],
    calendar: {
      cycleName: 'Prueba de Suficiencia Académica PSA I y II',
      convocatoryMonth: 'Enero - Febrero (I) / Junio (II)',
      examMonth: 'Febrero - Marzo (I) / Julio (II)',
      registrationFeeBOB: 200,
      officialPortalUrl: 'https://admisionweb.uagrm.edu.bo'
    },
    keyRequirements: [
      'Registro en plataforma web UAGRM Admisión',
      'Pago mediante Simple QR o ventanilla bancaria',
      'Presentación de Cédula de Identidad en recintos de cómputo'
    ],
    careers: [
      {
        id: 'uagrm-medicina',
        careerName: 'Medicina Humana',
        facultyName: 'Facultad de Ciencias de la Salud Humana',
        historicalCutoffScore: 84.0,
        admissionDifficulty: 'EXTREMA',
        estimatedApplicantsPerSeat: 14.0,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'bio', name: 'Biología y Anatomía', weightPercentage: 40, defaultQuestionCount: 40 },
          { subjectId: 'qui', name: 'Química', weightPercentage: 30, defaultQuestionCount: 30 },
          { subjectId: 'len', name: 'Lenguaje y Redacción', weightPercentage: 15, defaultQuestionCount: 15 },
          { subjectId: 'fis', name: 'Física', weightPercentage: 15, defaultQuestionCount: 15 }
        ]
      },
      {
        id: 'uagrm-comercial',
        careerName: 'Ingeniería Comercial / Financiera',
        facultyName: 'Facultad de Ciencias Económicas y Financieras',
        historicalCutoffScore: 62.0,
        admissionDifficulty: 'MEDIA',
        estimatedApplicantsPerSeat: 4.8,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'mat', name: 'Matemáticas y Razonamiento', weightPercentage: 40, defaultQuestionCount: 40 },
          { subjectId: 'leng', name: 'Lenguaje y Comprensión', weightPercentage: 30, defaultQuestionCount: 30 },
          { subjectId: 'hist', name: 'Historia y Geografía', weightPercentage: 30, defaultQuestionCount: 30 }
        ]
      }
    ]
  },
  {
    id: 'uto-oruro',
    acronym: 'UTO',
    fullName: 'Universidad Técnica de Oruro',
    category: 'UNIVERSIDAD_PUBLICA',
    department: 'ORURO',
    headquartersCity: 'Oruro',
    modalities: ['PSA', 'PREFACULTATIVO'],
    calendar: {
      cycleName: 'Gestión Anual / Semestral FNI',
      convocatoryMonth: 'Noviembre - Diciembre',
      examMonth: 'Enero - Febrero',
      registrationFeeBOB: 180,
      officialPortalUrl: 'https://uto.edu.bo'
    },
    keyRequirements: [
      'Certificado de Nacimiento y Cédula de Identidad',
      'Título de Bachiller o Libreta',
      'Depósito bancario en cuenta autorizada UTO'
    ],
    careers: [
      {
        id: 'uto-fni-civil',
        careerName: 'Ingeniería Civil / Minas / Metalurgia',
        facultyName: 'Facultad Nacional de Ingeniería (FNI)',
        historicalCutoffScore: 64.0,
        admissionDifficulty: 'ALTA',
        estimatedApplicantsPerSeat: 6.2,
        typicalExamDurationMinutes: 120,
        subjectWeights: [
          { subjectId: 'mat', name: 'Matemáticas (Álgebra, Trigonometría)', weightPercentage: 45, defaultQuestionCount: 45 },
          { subjectId: 'fis', name: 'Física General', weightPercentage: 35, defaultQuestionCount: 35 },
          { subjectId: 'qui', name: 'Química', weightPercentage: 20, defaultQuestionCount: 20 }
        ]
      },
      {
        id: 'uto-medicina',
        careerName: 'Medicina',
        facultyName: 'Facultad de Ciencias de la Salud',
        historicalCutoffScore: 82.0,
        admissionDifficulty: 'ALTA',
        estimatedApplicantsPerSeat: 10.5,
        typicalExamDurationMinutes: 100,
        subjectWeights: [
          { subjectId: 'bio', name: 'Biología', weightPercentage: 40, defaultQuestionCount: 40 },
          { subjectId: 'qui', name: 'Química', weightPercentage: 30, defaultQuestionCount: 30 },
          { subjectId: 'fis', name: 'Física', weightPercentage: 15, defaultQuestionCount: 15 },
          { subjectId: 'len', name: 'Lenguaje', weightPercentage: 15, defaultQuestionCount: 15 }
        ]
      },
      {
        id: 'uto-administracion',
        careerName: 'Administración de Empresas',
        facultyName: 'Facultad de Ciencias Económicas, Financieras y Administrativas (FCEFA)',
        historicalCutoffScore: 58.0,
        admissionDifficulty: 'MEDIA',
        estimatedApplicantsPerSeat: 5.2,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'mat', name: 'Matemática Aplicada', weightPercentage: 40, defaultQuestionCount: 24 },
          { subjectId: 'leng', name: 'Lenguaje y Redacción', weightPercentage: 30, defaultQuestionCount: 18 },
          { subjectId: 'his_bol', name: 'Historia de Bolivia', weightPercentage: 30, defaultQuestionCount: 18 }
        ]
      },
      {
        id: 'uto-contaduria',
        careerName: 'Contaduría Pública',
        facultyName: 'Facultad de Ciencias Económicas, Financieras y Administrativas (FCEFA)',
        historicalCutoffScore: 62.0,
        admissionDifficulty: 'MEDIA',
        estimatedApplicantsPerSeat: 6.0,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'mat', name: 'Matemática Aplicada', weightPercentage: 40, defaultQuestionCount: 24 },
          { subjectId: 'leng', name: 'Lenguaje y Redacción', weightPercentage: 30, defaultQuestionCount: 18 },
          { subjectId: 'his_bol', name: 'Historia de Bolivia', weightPercentage: 30, defaultQuestionCount: 18 }
        ]
      },
      {
        id: 'uto-economia',
        careerName: 'Economía / Ingeniería Comercial',
        facultyName: 'Facultad de Ciencias Económicas, Financieras y Administrativas (FCEFA)',
        historicalCutoffScore: 58.0,
        admissionDifficulty: 'MEDIA',
        estimatedApplicantsPerSeat: 4.9,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'mat', name: 'Matemática Aplicada', weightPercentage: 40, defaultQuestionCount: 24 },
          { subjectId: 'leng', name: 'Lenguaje y Redacción', weightPercentage: 30, defaultQuestionCount: 18 },
          { subjectId: 'his_bol', name: 'Historia de Bolivia', weightPercentage: 30, defaultQuestionCount: 18 }
        ]
      }
    ]
  },
  {
    id: 'usfx-chuquisaca',
    acronym: 'USFX',
    fullName: 'Universidad Mayor Real y Pontificia de San Francisco Xavier de Chuquisaca',
    category: 'UNIVERSIDAD_PUBLICA',
    department: 'CHUQUISACA',
    headquartersCity: 'Sucre',
    modalities: ['PSA', 'PREFACULTATIVO'],
    calendar: {
      cycleName: 'Admisión General Anual',
      convocatoryMonth: 'Noviembre - Diciembre',
      examMonth: 'Enero',
      registrationFeeBOB: 200,
      officialPortalUrl: 'https://usfx.bo'
    },
    keyRequirements: [
      'Documentación legal de bachiller',
      'Inscripción biométrica y examen computarizado centralizado en el Coliseo Universitario'
    ],
    careers: [
      {
        id: 'usfx-medicina',
        careerName: 'Medicina',
        facultyName: 'Facultad de Medicina',
        historicalCutoffScore: 88.0,
        admissionDifficulty: 'EXTREMA',
        estimatedApplicantsPerSeat: 16.0,
        typicalExamDurationMinutes: 100,
        subjectWeights: [
          { subjectId: 'bio', name: 'Biología', weightPercentage: 35, defaultQuestionCount: 35 },
          { subjectId: 'qui', name: 'Química', weightPercentage: 35, defaultQuestionCount: 35 },
          { subjectId: 'len', name: 'Lenguaje y Redacción', weightPercentage: 15, defaultQuestionCount: 15 },
          { subjectId: 'fis', name: 'Física', weightPercentage: 15, defaultQuestionCount: 15 }
        ]
      },
      {
        id: 'usfx-derecho',
        careerName: 'Derecho y Ciencias Políticas',
        facultyName: 'Facultad de Derecho, Ciencias Políticas y Sociales',
        historicalCutoffScore: 68.0,
        admissionDifficulty: 'MEDIA',
        estimatedApplicantsPerSeat: 6.0,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'hist', name: 'Historia de Bolivia y Universal', weightPercentage: 40, defaultQuestionCount: 40 },
          { subjectId: 'civ', name: 'Cívica y Constitución', weightPercentage: 30, defaultQuestionCount: 30 },
          { subjectId: 'len', name: 'Lenguaje y Literatura', weightPercentage: 30, defaultQuestionCount: 30 }
        ]
      }
    ]
  },
  {
    id: 'uatf-potosi',
    acronym: 'UATF',
    fullName: 'Universidad Autónoma Tomás Frías',
    category: 'UNIVERSIDAD_PUBLICA',
    department: 'POTOSI',
    headquartersCity: 'Potosí',
    modalities: ['PSA', 'PREFACULTATIVO'],
    calendar: {
      cycleName: 'Gestión Anual / Semestral',
      convocatoryMonth: 'Noviembre - Enero',
      examMonth: 'Febrero',
      registrationFeeBOB: 150,
      officialPortalUrl: 'https://uatf.edu.bo'
    },
    keyRequirements: ['Título de Bachiller', 'Cédula de Identidad', 'Depósito en Banco Unión'],
    careers: [
      {
        id: 'uatf-ingenieria-minas',
        careerName: 'Ingeniería Minera y Geológica',
        facultyName: 'Facultad de Ingeniería Minera',
        historicalCutoffScore: 60.0,
        admissionDifficulty: 'MEDIA',
        estimatedApplicantsPerSeat: 3.5,
        typicalExamDurationMinutes: 120,
        subjectWeights: [
          { subjectId: 'mat', name: 'Matemáticas', weightPercentage: 50, defaultQuestionCount: 50 },
          { subjectId: 'fis', name: 'Física', weightPercentage: 30, defaultQuestionCount: 30 },
          { subjectId: 'qui', name: 'Química', weightPercentage: 20, defaultQuestionCount: 20 }
        ]
      }
    ]
  },
  {
    id: 'uajms-tarija',
    acronym: 'UAJMS',
    fullName: 'Universidad Autónoma Juan Misael Saracho',
    category: 'UNIVERSIDAD_PUBLICA',
    department: 'TARIJA',
    headquartersCity: 'Tarija',
    modalities: ['PSA', 'PREFACULTATIVO'],
    calendar: {
      cycleName: 'Admisión Semestre I y II',
      convocatoryMonth: 'Diciembre (I) / Junio (II)',
      examMonth: 'Enero - Febrero (I) / Julio (II)',
      registrationFeeBOB: 170,
      officialPortalUrl: 'https://uajms.edu.bo'
    },
    keyRequirements: ['Cédula de Identidad', 'Valores universitarios'],
    careers: [
      {
        id: 'uajms-medicina',
        careerName: 'Medicina',
        facultyName: 'Facultad de Ciencias de la Salud',
        historicalCutoffScore: 83.0,
        admissionDifficulty: 'ALTA',
        estimatedApplicantsPerSeat: 11.0,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'bio', name: 'Biología', weightPercentage: 40, defaultQuestionCount: 40 },
          { subjectId: 'qui', name: 'Química', weightPercentage: 30, defaultQuestionCount: 30 },
          { subjectId: 'len', name: 'Lenguaje', weightPercentage: 15, defaultQuestionCount: 15 },
          { subjectId: 'fis', name: 'Física', weightPercentage: 15, defaultQuestionCount: 15 }
        ]
      }
    ]
  },
  {
    id: 'upea-el-alto',
    acronym: 'UPEA',
    fullName: 'Universidad Pública de El Alto',
    category: 'UNIVERSIDAD_PUBLICA',
    department: 'LA_PAZ',
    headquartersCity: 'El Alto',
    modalities: ['PSA', 'PREFACULTATIVO', 'EXCELENCIA'],
    calendar: {
      cycleName: 'Convocatorias Descentralizadas Semestrales',
      convocatoryMonth: 'Diciembre - Enero (I) / Junio (II)',
      examMonth: 'Enero - Febrero (I) / Julio (II)',
      registrationFeeBOB: 100,
      officialPortalUrl: 'https://upea.bo'
    },
    keyRequirements: ['Cédula de Identidad', 'Título de Bachiller', 'Depósito en Banco Unión'],
    careers: [
      {
        id: 'upea-medicina',
        careerName: 'Medicina',
        facultyName: 'Área de Ciencias de la Salud',
        historicalCutoffScore: 81.0,
        admissionDifficulty: 'ALTA',
        estimatedApplicantsPerSeat: 12.0,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'bio', name: 'Biología', weightPercentage: 40, defaultQuestionCount: 40 },
          { subjectId: 'qui', name: 'Química', weightPercentage: 30, defaultQuestionCount: 30 },
          { subjectId: 'len', name: 'Lenguaje', weightPercentage: 15, defaultQuestionCount: 15 },
          { subjectId: 'fis', name: 'Física', weightPercentage: 15, defaultQuestionCount: 15 }
        ]
      }
    ]
  },
  {
    id: 'uab-beni',
    acronym: 'UAB',
    fullName: 'Universidad Autónoma del Beni José Ballivián',
    category: 'UNIVERSIDAD_PUBLICA',
    department: 'BENI',
    headquartersCity: 'Trinidad',
    modalities: ['PSA', 'PREFACULTATIVO'],
    calendar: {
      cycleName: 'Gestión Anual / Semestral',
      convocatoryMonth: 'Diciembre - Enero',
      examMonth: 'Febrero',
      registrationFeeBOB: 150,
      officialPortalUrl: 'https://uabjb.edu.bo'
    },
    keyRequirements: ['Libreta Escolar', 'Cédula de Identidad'],
    careers: [
      {
        id: 'uab-veterinaria',
        careerName: 'Medicina Veterinaria y Zootecnia',
        facultyName: 'Facultad de Ciencias Pecuarias',
        historicalCutoffScore: 60.0,
        admissionDifficulty: 'MODERADA',
        estimatedApplicantsPerSeat: 3.0,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'bio', name: 'Biología', weightPercentage: 40, defaultQuestionCount: 40 },
          { subjectId: 'qui', name: 'Química', weightPercentage: 30, defaultQuestionCount: 30 },
          { subjectId: 'len', name: 'Lenguaje', weightPercentage: 30, defaultQuestionCount: 30 }
        ]
      }
    ]
  },
  {
    id: 'uap-pando',
    acronym: 'UAP',
    fullName: 'Universidad Amazónica de Pando',
    category: 'UNIVERSIDAD_PUBLICA',
    department: 'PANDO',
    headquartersCity: 'Cobija',
    modalities: ['PSA', 'PREFACULTATIVO'],
    calendar: {
      cycleName: 'Gestión Anual',
      convocatoryMonth: 'Diciembre - Enero',
      examMonth: 'Febrero',
      registrationFeeBOB: 150,
      officialPortalUrl: 'https://uap.edu.bo'
    },
    keyRequirements: ['Cédula de Identidad', 'Título de Bachiller'],
    careers: [
      {
        id: 'uap-medicina',
        careerName: 'Medicina',
        facultyName: 'Área de Ciencias de la Salud',
        historicalCutoffScore: 78.0,
        admissionDifficulty: 'ALTA',
        estimatedApplicantsPerSeat: 8.0,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'bio', name: 'Biología', weightPercentage: 40, defaultQuestionCount: 40 },
          { subjectId: 'qui', name: 'Química', weightPercentage: 30, defaultQuestionCount: 30 },
          { subjectId: 'len', name: 'Lenguaje', weightPercentage: 30, defaultQuestionCount: 30 }
        ]
      }
    ]
  },

  // ==========================================
  // 2. INSTITUTOS MILITARES DE FORMACIÓN (FF.AA.)
  // ==========================================
  {
    id: 'colmil-ejercito',
    acronym: 'COLMIL',
    fullName: 'Colegio Militar del Ejército "Cnl. Gualberto Villarroel"',
    category: 'INSTITUTO_MILITAR',
    department: 'LA_PAZ',
    headquartersCity: 'La Paz (Irpavi)',
    modalities: ['PROSPECTO_MILITAR'],
    calendar: {
      cycleName: 'Convocatoria Anual Cadetes',
      convocatoryMonth: 'Septiembre - Octubre',
      examMonth: 'Noviembre - Diciembre',
      registrationFeeBOB: 450,
      officialPortalUrl: 'https://ejercito.mil.bo'
    },
    keyRequirements: [
      'Nacionalidad boliviana de origen',
      'Edad de 17 a 22 años al 31 de diciembre',
      'Estado civil soltero(a) y sin hijos',
      'Estatura mínima reglamentaria y aptitud psicofísica',
      'Superar fases excluyentes: Médica, Psicológica, Física (natación obligatoria) e Intelectual'
    ],
    careers: [
      {
        id: 'colmil-ciencias-militares',
        careerName: 'Oficial de Ejército (Lic. en Ciencias Militares)',
        facultyName: 'Comando de Institutos Militares',
        historicalCutoffScore: 75.0,
        admissionDifficulty: 'EXTREMA',
        estimatedApplicantsPerSeat: 10.0,
        typicalExamDurationMinutes: 120,
        subjectWeights: [
          { subjectId: 'hist_bol', name: 'Historia de Bolivia y Cívica', weightPercentage: 25, defaultQuestionCount: 25 },
          { subjectId: 'geo_bol', name: 'Geografía de Bolivia', weightPercentage: 20, defaultQuestionCount: 20 },
          { subjectId: 'mat', name: 'Matemáticas (Álgebra y Geometría)', weightPercentage: 20, defaultQuestionCount: 20 },
          { subjectId: 'len', name: 'Lenguaje y Literatura', weightPercentage: 15, defaultQuestionCount: 15 },
          { subjectId: 'fis_quim', name: 'Física y Química Básica', weightPercentage: 20, defaultQuestionCount: 20 }
        ]
      }
    ]
  },
  {
    id: 'colmilav-fuerza-aerea',
    acronym: 'COLMILAV',
    fullName: 'Colegio Militar de Aviación "Tte. Edmundo Andrade"',
    category: 'INSTITUTO_MILITAR',
    department: 'SANTA_CRUZ',
    headquartersCity: 'Santa Cruz',
    modalities: ['PROSPECTO_MILITAR'],
    calendar: {
      cycleName: 'Convocatoria Anual Aviación',
      convocatoryMonth: 'Septiembre - Octubre',
      examMonth: 'Noviembre - Diciembre',
      registrationFeeBOB: 450,
      officialPortalUrl: 'https://fab.bo'
    },
    keyRequirements: [
      'Nacionalidad boliviana, soltero sin dependientes',
      'Pruebas oftalmológicas y barométricas especializadas'
    ],
    careers: [
      {
        id: 'colmilav-piloto-militar',
        careerName: 'Oficial de Aviación (Piloto Militar / Defensa Aérea)',
        facultyName: 'Comando General FAB',
        historicalCutoffScore: 78.0,
        admissionDifficulty: 'EXTREMA',
        estimatedApplicantsPerSeat: 12.0,
        typicalExamDurationMinutes: 120,
        subjectWeights: [
          { subjectId: 'mat', name: 'Matemáticas y Trigonometría', weightPercentage: 30, defaultQuestionCount: 30 },
          { subjectId: 'fis', name: 'Física (Mecánica y Fluidos)', weightPercentage: 25, defaultQuestionCount: 25 },
          { subjectId: 'hist_bol', name: 'Historia de Bolivia', weightPercentage: 15, defaultQuestionCount: 15 },
          { subjectId: 'geo_bol', name: 'Geografía de Bolivia', weightPercentage: 15, defaultQuestionCount: 15 },
          { subjectId: 'len', name: 'Lenguaje e Inglés Técnico Básico', weightPercentage: 15, defaultQuestionCount: 15 }
        ]
      }
    ]
  },
  {
    id: 'enm-escuela-naval',
    acronym: 'ENM',
    fullName: 'Escuela Naval Militar "Eduardo Abaroa"',
    category: 'INSTITUTO_MILITAR',
    department: 'LA_PAZ',
    headquartersCity: 'Caranavi / La Paz',
    modalities: ['PROSPECTO_MILITAR'],
    calendar: {
      cycleName: 'Convocatoria Anual Naval',
      convocatoryMonth: 'Octubre',
      examMonth: 'Noviembre - Diciembre',
      registrationFeeBOB: 400,
      officialPortalUrl: 'https://escuelanaval.edu.bo'
    },
    keyRequirements: [
      'Nacionalidad boliviana',
      'Prueba de natación y flotabilidad de 50 metros excluyente'
    ],
    careers: [
      {
        id: 'enm-oficial-mar',
        careerName: 'Oficial Naval (Lic. en Ciencias Navales)',
        facultyName: 'Armada Boliviana',
        historicalCutoffScore: 72.0,
        admissionDifficulty: 'ALTA',
        estimatedApplicantsPerSeat: 7.0,
        typicalExamDurationMinutes: 120,
        subjectWeights: [
          { subjectId: 'mat', name: 'Matemáticas', weightPercentage: 25, defaultQuestionCount: 25 },
          { subjectId: 'fis', name: 'Física', weightPercentage: 25, defaultQuestionCount: 25 },
          { subjectId: 'hist_civ', name: 'Historia Marítima y Cívica', weightPercentage: 25, defaultQuestionCount: 25 },
          { subjectId: 'len', name: 'Lenguaje y Redacción', weightPercentage: 25, defaultQuestionCount: 25 }
        ]
      }
    ]
  },
  {
    id: 'emse-sargentos',
    acronym: 'EMSE',
    fullName: 'Escuela Militar de Sargentos del Ejército "Maximiliano Paredes"',
    category: 'INSTITUTO_MILITAR',
    department: 'COCHABAMBA',
    headquartersCity: 'Tarata',
    modalities: ['PROSPECTO_MILITAR'],
    calendar: {
      cycleName: 'Convocatoria Anual Sargentos',
      convocatoryMonth: 'Octubre - Noviembre',
      examMonth: 'Diciembre',
      registrationFeeBOB: 350,
      officialPortalUrl: 'https://ejercito.mil.bo'
    },
    keyRequirements: ['Edad 17 a 22 años', 'Soltero', 'Libreta de servicio militar o bachiller'],
    careers: [
      {
        id: 'emse-sargento-ejercito',
        careerName: 'Sargento de Armas y Servicios',
        facultyName: 'Escuela Militar de Sargentos',
        historicalCutoffScore: 65.0,
        admissionDifficulty: 'ALTA',
        estimatedApplicantsPerSeat: 6.0,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'hist_bol', name: 'Historia y Cívica de Bolivia', weightPercentage: 35, defaultQuestionCount: 35 },
          { subjectId: 'len', name: 'Lenguaje y Ortografía', weightPercentage: 35, defaultQuestionCount: 35 },
          { subjectId: 'mat', name: 'Matemáticas Básicas', weightPercentage: 30, defaultQuestionCount: 30 }
        ]
      }
    ]
  },

  // ==========================================
  // 3. SISTEMA POLICIAL (UNIPOL)
  // ==========================================
  {
    id: 'anapol-policia',
    acronym: 'ANAPOL',
    fullName: 'Academia Nacional de Policías (UNIPOL)',
    category: 'SISTEMA_POLICIAL',
    department: 'LA_PAZ',
    headquartersCity: 'La Paz (Bajo Següencoma)',
    modalities: ['PROSPECTO_MILITAR'],
    calendar: {
      cycleName: 'Admisión Nacional Pregrado UNIPOL',
      convocatoryMonth: 'Noviembre - Diciembre',
      examMonth: 'Enero - Febrero',
      registrationFeeBOB: 400,
      officialPortalUrl: 'https://unipol.edu.bo'
    },
    keyRequirements: [
      'Nacionalidad boliviana',
      'Edad de 17 a 22 años cumplidos al 31 de diciembre',
      'Soltero(a) sin hijos ni dependientes',
      'Aprobación de exámenes médico, psicológico, físico y académico computarizado'
    ],
    careers: [
      {
        id: 'anapol-ciencias-policiales',
        careerName: 'Oficial de Policía (Lic. en Ciencias Policiales)',
        facultyName: 'Dirección Nacional de Instrucción y Enseñanza',
        historicalCutoffScore: 76.0,
        admissionDifficulty: 'EXTREMA',
        estimatedApplicantsPerSeat: 11.5,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'len_ort', name: 'Lenguaje y Ortografía', weightPercentage: 25, defaultQuestionCount: 25 },
          { subjectId: 'hist_civ', name: 'Historia de Bolivia y Constitución', weightPercentage: 25, defaultQuestionCount: 25 },
          { subjectId: 'geo', name: 'Geografía de Bolivia y Cívica', weightPercentage: 20, defaultQuestionCount: 20 },
          { subjectId: 'raz_log', name: 'Razonamiento Lógico-Matemático', weightPercentage: 30, defaultQuestionCount: 30 }
        ]
      }
    ]
  },
  {
    id: 'esbapol-nacional',
    acronym: 'ESBAPOL',
    fullName: 'Escuelas Básicas Policiales / FATESCIPOL (9 Departamentos)',
    category: 'SISTEMA_POLICIAL',
    department: 'NACIONAL',
    headquartersCity: 'Sedes en La Paz, Cbba, SCZ, Oruro, Potosí, Sucre, Tarija, Trinidad, Cobija',
    modalities: ['PROSPECTO_MILITAR'],
    calendar: {
      cycleName: 'Admisión Técnico Superior en Ciencias Policiales',
      convocatoryMonth: 'Diciembre',
      examMonth: 'Enero - Febrero',
      registrationFeeBOB: 350,
      officialPortalUrl: 'https://unipol.edu.bo'
    },
    keyRequirements: ['Bachiller', 'Edad 17 a 22 años', 'Pruebas físicas y conocimientos en cada sede departamental'],
    careers: [
      {
        id: 'esbapol-sargento-policia',
        careerName: 'Sargento de Policía (Técnico Superior Policial)',
        facultyName: 'FATESCIPOL Departamental',
        historicalCutoffScore: 68.0,
        admissionDifficulty: 'ALTA',
        estimatedApplicantsPerSeat: 8.0,
        typicalExamDurationMinutes: 90,
        subjectWeights: [
          { subjectId: 'len', name: 'Lenguaje y Redacción', weightPercentage: 30, defaultQuestionCount: 30 },
          { subjectId: 'hist_civ', name: 'Historia de Bolivia y DD.HH.', weightPercentage: 35, defaultQuestionCount: 35 },
          { subjectId: 'raz_mat', name: 'Razonamiento Lógico', weightPercentage: 35, defaultQuestionCount: 35 }
        ]
      }
    ]
  },

  // ==========================================
  // 4. ESCUELAS DE MAESTROS (ESFM / NORMALES)
  // ==========================================
  {
    id: 'esfm-normales-bolivia',
    acronym: 'ESFM',
    fullName: 'Escuelas Superiores de Formación de Maestras y Maestros (27 ESFM + 20 UA)',
    category: 'NORMAL_DOCENTE',
    department: 'NACIONAL',
    headquartersCity: 'Sedes a nivel nacional (Simón Bolívar, Enrique Finot, Franz Tamayo, etc.)',
    modalities: ['EXAMEN_CENTRALIZADO'],
    calendar: {
      cycleName: 'Convocatoria Nacional Centralizada MinEdu',
      convocatoryMonth: 'Diciembre',
      examMonth: 'Enero (Segunda Quincena)',
      registrationFeeBOB: 108,
      officialPortalUrl: 'https://minedu.gob.bo'
    },
    keyRequirements: [
      'Formulario de inscripción web MinEdu firmado',
      'Depósito bancario de Bs. 108 en Banco Unión',
      'Examen digital presencial de 100 preguntas (120 minutos)'
    ],
    careers: [
      {
        id: 'esfm-primaria-secundaria',
        careerName: 'Profesor(a) de Educación Secundaria / Primaria',
        facultyName: 'Dirección General de Formación de Maestros (DGFM)',
        historicalCutoffScore: 72.0,
        admissionDifficulty: 'ALTA',
        estimatedApplicantsPerSeat: 9.0,
        typicalExamDurationMinutes: 120,
        subjectWeights: [
          { subjectId: 'esfm_comprension_lectora', name: 'Comprensión Lectora', weightPercentage: 30, defaultQuestionCount: 30 },
          { subjectId: 'esfm_razonamiento_logico', name: 'Razonamiento Lógico', weightPercentage: 30, defaultQuestionCount: 30 },
          { subjectId: 'esfm_conocimientos_generales', name: 'Conocimientos Generales', weightPercentage: 20, defaultQuestionCount: 20 },
          { subjectId: 'esfm_habilidades_socioemocionales', name: 'Habilidades Socioemocionales', weightPercentage: 20, defaultQuestionCount: 20 }
        ]
      }
    ]
  }
];
