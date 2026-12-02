export type InstitutionCategory = 
  | 'UNIVERSIDAD_PUBLICA'
  | 'INSTITUTO_MILITAR'
  | 'SISTEMA_POLICIAL'
  | 'NORMAL_DOCENTE'
  | 'INSTITUTO_TECNICO';

export type BolivianDepartment = 
  | 'LA_PAZ'
  | 'COCHABAMBA'
  | 'SANTA_CRUZ'
  | 'ORURO'
  | 'POTOSI'
  | 'CHUQUISACA'
  | 'TARIJA'
  | 'BENI'
  | 'PANDO'
  | 'NACIONAL';

export type AdmissionModalType = 
  | 'PSA'                 // Prueba de Suficiencia Académica (Directa)
  | 'PREFACULTATIVO'     // Curso Prefacultativo / CUP / Preu
  | 'PROSPECTO_MILITAR'  // Fases eliminatorias militar/policial
  | 'EXAMEN_CENTRALIZADO'// Examen único computarizado (ej. Normales MinEdu)
  | 'EXCELENCIA';        // Ingreso directo bachilleres destacados

export interface SubjectWeight {
  readonly subjectId: string;
  readonly name: string;
  readonly weightPercentage: number;
  readonly defaultQuestionCount: number;
}

export type SubInstitutionKind =
  | 'FACULTAD'
  | 'SEDE_REGIONAL'
  | 'ESCUELA_NORMAL'
  | 'INSTITUTO_TECNICO';

export type OfficialExamModality =
  | 'PSA_DIRECTO'
  | 'PREFACULTATIVO'
  | 'EXAMEN_UNICO_FACULTAD'
  | 'EXAMEN_UNICO_NACIONAL'
  | 'EXAMEN_POR_CARRERA'
  | 'ADMISION_ESPECIAL';

export type AcademicDegreeLevel = 'LICENCIATURA' | 'TECNICO_SUPERIOR';

export interface CareerAdmissionTarget {
  readonly id: string;
  readonly careerName: string;
  readonly facultyName: string;
  readonly subInstitutionType?: SubInstitutionKind;
  readonly branchCityOrMunicipality?: string;
  readonly examModality?: OfficialExamModality;
  readonly examName?: string;
  readonly academicDegree?: AcademicDegreeLevel;
  readonly historicalCutoffScore: number; // 0 to 100
  readonly admissionDifficulty: 'EXTREMA' | 'ALTA' | 'MEDIA' | 'MODERADA';
  readonly estimatedApplicantsPerSeat: number;
  readonly subjectWeights: ReadonlyArray<SubjectWeight>;
  readonly typicalExamDurationMinutes: number;
}

export interface AdmissionCalendarInfo {
  readonly cycleName: string; // ej: "Gestión 2025 - I"
  readonly convocatoryMonth: string; // ej: "Octubre - Noviembre"
  readonly examMonth: string;        // ej: "Diciembre - Enero"
  readonly registrationFeeBOB: number; // Costo valores en Bs
  readonly officialPortalUrl: string;
}

export interface BolivianInstitution {
  readonly id: string;
  readonly acronym: string;
  readonly fullName: string;
  readonly category: InstitutionCategory;
  readonly department: BolivianDepartment;
  readonly headquartersCity: string;
  readonly modalities: ReadonlyArray<AdmissionModalType>;
  readonly calendar: AdmissionCalendarInfo;
  readonly careers: ReadonlyArray<CareerAdmissionTarget>;
  readonly keyRequirements: ReadonlyArray<string>;
}

export interface FacultyGroup {
  readonly facultyName: string;
  readonly careers: ReadonlyArray<CareerAdmissionTarget>;
}

export interface ExamAdmissionGroup {
  readonly examId: string;
  readonly examName: string;
  readonly examModality: string;
  readonly durationMinutes: number;
  readonly subjectWeights: ReadonlyArray<SubjectWeight>;
  readonly facultyName: string;
  readonly careers: ReadonlyArray<CareerAdmissionTarget>;
}

export interface CrossCareerSearchResult {
  readonly career: CareerAdmissionTarget;
  readonly institution: {
    readonly id: string;
    readonly acronym: string;
    readonly fullName: string;
    readonly category: InstitutionCategory;
    readonly department: BolivianDepartment;
    readonly headquartersCity: string;
  };
  readonly matchedBy: 'career' | 'faculty' | 'subject' | 'institution';
  readonly matchedTerm: string;
}

export interface SelectedCareerTarget {
  readonly careerId: string;
  readonly careerName: string;
  readonly facultyName: string;
  readonly institutionId: string;
  readonly institutionAcronym: string;
  readonly institutionName: string;
  readonly department: BolivianDepartment;
  readonly cutoffScore: number;
  readonly examDurationMinutes: number;
  readonly examId?: string;
  readonly subjectWeights: ReadonlyArray<SubjectWeight>;
  readonly savedAtIso: string;
}
