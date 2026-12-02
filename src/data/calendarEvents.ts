import { AdmissionCalendarEvent } from '../types/calendar';

export const BOLIVIAN_ADMISSION_CALENDAR_EVENTS: ReadonlyArray<AdmissionCalendarEvent> = [
  // ==========================================
  // ESCUELAS DE MAESTROS (ESFM / NORMALES)
  // ==========================================
  {
    id: 'cal-esfm-2027',
    institutionAcronym: 'ESFM',
    institutionName: 'Escuelas Superiores de Formación de Maestros (27 ESFM + 20 UA)',
    category: 'NORMAL_DOCENTE',
    department: 'NACIONAL',
    eventTitle: 'Convocatoria Nacional y Examen Digital Centralizado',
    periodLabel: 'Diciembre a Enero',
    estimatedMonth: 'Enero (Segunda Quincena)',
    status: 'PROXIMO',
    bankDepositInfo: 'Banco Unión S.A. Cuenta Fiscal MinEdu (Bs. 108)',
    registrationFeeBOB: 108,
    officialUrl: 'https://minedu.gob.bo',
    keyAdvisory: '100 preguntas aleatorias en 120 minutos en recintos oficiales con computadora.'
  },

  // ==========================================
  // INSTITUTOS MILITARES (FF.AA.)
  // ==========================================
  {
    id: 'cal-colmil-2027',
    institutionAcronym: 'COLMIL',
    institutionName: 'Colegio Militar del Ejército "Cnl. Gualberto Villarroel"',
    category: 'INSTITUTO_MILITAR',
    department: 'LA_PAZ',
    eventTitle: 'Adquisición de Prospectos y Fase de Exámenes Intelectuales',
    periodLabel: 'Septiembre a Diciembre',
    estimatedMonth: 'Diciembre',
    status: 'ABIERTO',
    bankDepositInfo: 'Banco Unión Cta. Fiscal Ejército (~Bs. 450)',
    registrationFeeBOB: 450,
    officialUrl: 'https://ejercito.mil.bo',
    keyAdvisory: 'Balotas de Historia de Bolivia, Geografía, Matemáticas, Física/Química y Lenguaje. Natación previa obligatoria.'
  },
  {
    id: 'cal-colmilav-2027',
    institutionAcronym: 'COLMILAV',
    institutionName: 'Colegio Militar de Aviación "Tte. Edmundo Andrade"',
    category: 'INSTITUTO_MILITAR',
    department: 'SANTA_CRUZ',
    eventTitle: 'Admisión Nacional de Cadetes de Aviación',
    periodLabel: 'Septiembre a Noviembre',
    estimatedMonth: 'Noviembre - Diciembre',
    status: 'ABIERTO',
    bankDepositInfo: 'Banco Unión Cta. FAB (~Bs. 450)',
    registrationFeeBOB: 450,
    officialUrl: 'https://fab.bo',
    keyAdvisory: 'Énfasis en Matemáticas, Trigonometría y Física aplicada a la aeronáutica.'
  },

  // ==========================================
  // SISTEMA POLICIAL (UNIPOL)
  // ==========================================
  {
    id: 'cal-anapol-2027',
    institutionAcronym: 'ANAPOL / ESBAPOL',
    institutionName: 'Universidad Policial "Mcal. Antonio José de Sucre" (UNIPOL)',
    category: 'SISTEMA_POLICIAL',
    department: 'NACIONAL',
    eventTitle: 'Sistema de Admisión Digital S.A.D. y Prueba Intelectual',
    periodLabel: 'Noviembre a Febrero',
    estimatedMonth: 'Enero - Febrero',
    status: 'PROXIMO',
    bankDepositInfo: 'Banco Unión / Sistema S.A.D. (~Bs. 400)',
    registrationFeeBOB: 400,
    officialUrl: 'https://unipol.edu.bo',
    keyAdvisory: 'Exámenes de Conocimientos en Historia de Bolivia, Cívica, Lenguaje y Razonamiento Lógico.'
  },

  // ==========================================
  // UNIVERSIDADES PÚBLICAS AUTÓNOMAS (CEUB)
  // ==========================================
  {
    id: 'cal-umsa-med-2027',
    institutionAcronym: 'UMSA',
    institutionName: 'Universidad Mayor de San Andrés - Fac. de Medicina (FMENT)',
    category: 'UNIVERSIDAD_PUBLICA',
    department: 'LA_PAZ',
    eventTitle: 'Prueba de Suficiencia Académica (PSA) Medicina',
    periodLabel: 'Octubre a Enero',
    estimatedMonth: 'Enero',
    status: 'ABIERTO',
    bankDepositInfo: 'Banco FIE / Banco Unión Valores Facultativos (Bs. 250)',
    registrationFeeBOB: 250,
    officialUrl: 'https://sia.umsa.bo/preuniversitario',
    keyAdvisory: 'Nota mínima histórica de referencia: 89.5 puntos. Biología (35%), Química (30%), Física (20%), Lenguaje (15%).'
  },
  {
    id: 'cal-umss-fcyt-2027',
    institutionAcronym: 'UMSS',
    institutionName: 'Universidad Mayor de San Simón - Fac. de Ciencias y Tecnología (FCyT)',
    category: 'UNIVERSIDAD_PUBLICA',
    department: 'COCHABAMBA',
    eventTitle: 'Examen de Ingreso y Curso Preuniversitario SAGAA',
    periodLabel: 'Diciembre a Febrero',
    estimatedMonth: 'Febrero',
    status: 'PROXIMO',
    bankDepositInfo: 'Cajas Facultativas y Banco Unión (Bs. 180)',
    registrationFeeBOB: 180,
    officialUrl: 'https://sagaa.fcyt.umss.edu.bo',
    keyAdvisory: 'Evaluación rigurosa en Álgebra, Geometría, Trigonometría, Física y Química.'
  },
  {
    id: 'cal-uagrm-psa-2027',
    institutionAcronym: 'UAGRM',
    institutionName: 'Universidad Autónoma Gabriel René Moreno (Santa Cruz)',
    category: 'UNIVERSIDAD_PUBLICA',
    department: 'SANTA_CRUZ',
    eventTitle: 'Prueba de Suficiencia Académica Centralizada (PSA Gestión I)',
    periodLabel: 'Enero a Marzo',
    estimatedMonth: 'Febrero - Marzo',
    status: 'PROXIMO',
    bankDepositInfo: 'Simple QR / Banco Unión (Bs. 200)',
    registrationFeeBOB: 200,
    officialUrl: 'https://admisionweb.uagrm.edu.bo',
    keyAdvisory: 'Examen computarizado presencial en el Campus Universitario (100 preguntas).'
  },
  {
    id: 'cal-uto-fni-2027',
    institutionAcronym: 'UTO',
    institutionName: 'Universidad Técnica de Oruro - Fac. Nacional de Ingeniería (FNI)',
    category: 'UNIVERSIDAD_PUBLICA',
    department: 'ORURO',
    eventTitle: 'Examen Directo de Ingreso FNI (Ingenierías)',
    periodLabel: 'Noviembre a Febrero',
    estimatedMonth: 'Enero - Febrero',
    status: 'ABIERTO',
    bankDepositInfo: 'Cuentas Fiscales UTO (Bs. 180)',
    registrationFeeBOB: 180,
    officialUrl: 'https://uto.edu.bo',
    keyAdvisory: 'Matemáticas (45%), Física (35%), Química (20%). Nota mínima histórica FNI: ~64 puntos.'
  },
  {
    id: 'cal-usfx-med-2027',
    institutionAcronym: 'USFX',
    institutionName: 'Universidad San Francisco Xavier de Chuquisaca (Sucre)',
    category: 'UNIVERSIDAD_PUBLICA',
    department: 'CHUQUISACA',
    eventTitle: 'Admisión General Anual y Medicina Computarizada',
    periodLabel: 'Noviembre a Enero',
    estimatedMonth: 'Enero',
    status: 'ABIERTO',
    bankDepositInfo: 'Banco Unión Cta. USFX (Bs. 200)',
    registrationFeeBOB: 200,
    officialUrl: 'https://usfx.bo',
    keyAdvisory: 'Examen biométrico masivo en el Coliseo Universitario. Nota mínima Medicina: ~88 puntos.'
  }
];
