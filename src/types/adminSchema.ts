/**
 * Tipos de Dominio 1-a-1 con 01_ESTRUCTURA_SUPABASE_SELAH.sql
 * Sin campos ficticios: refleja exactamente las columnas reales de PostgreSQL.
 */

export interface InstitutionTypeRecord {
  readonly id: string; // PK ej: 'UNIVERSIDAD', 'FACULTAD', 'ESCUELA_NORMAL', 'SEDE_REGIONAL'
  readonly nombre: string;
  readonly descripcion: string;
  readonly activo: boolean;
}

export type DepartmentCode =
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

export interface InstitutionRecord {
  readonly id: string; // PK ej: 'umsa', 'umsa-fment', 'esfm', 'esfm-simon-bolivar'
  readonly institucion_padre_id: string | null; // NULL = Institución Matriz / Padre
  readonly tipo_institucion: string; // FK -> tipos_institucion.id
  readonly nombre: string;
  readonly sigla: string;
  readonly departamento: DepartmentCode;
  readonly ciudad_o_municipio: string;
  readonly logo_url: string;
  readonly activo: boolean;
}

export type ExamModalityCode =
  | 'EXAMEN_UNICO_NACIONAL'
  | 'EXAMEN_UNICO_FACULTAD'
  | 'EXAMEN_POR_CARRERA'
  | 'PREFACULTATIVO'
  | 'PSA_DIRECTO'
  | 'ADMISION_ESPECIAL';

export interface SubjectRecord {
  readonly id: string; // PK ej: 'matematicas', 'fisica', 'quimica', 'biologia', 'lenguaje'
  readonly nombre: string;
  readonly codigo: string;
  readonly area_conocimiento: string;
  readonly descripcion: string;
  readonly color_hex: string;
  readonly icono: string;
  readonly activo: boolean;
}

export interface ExamSubjectWeightRecord {
  readonly id?: string;
  readonly examen_id: string;
  readonly materia_id: string;
  readonly ponderacion_porcentaje: number;
  readonly cantidad_preguntas_examen: number;
  readonly orden_en_examen: number;
  readonly es_materia_filtro: boolean;
}

export interface AdmissionExamRecord {
  readonly id: string; // PK ej: 'exam-umsa-fment', 'exam-esfm-unico'
  readonly institucion_id: string; // FK -> instituciones.id (Facultad, Sede o Matriz)
  readonly nombre_examen: string;
  readonly modalidad: ExamModalityCode;
  readonly duracion_minutos: number;
  readonly cantidad_preguntas_total: number;
  readonly activo: boolean;
}

export type DegreeLevelCode = 'LICENCIATURA' | 'TECNICO_SUPERIOR';

export interface CareerProgramRecord {
  readonly id: string; // PK ej: 'umsa-medicina'
  readonly institucion_id: string; // FK -> instituciones.id (Facultad, Normal o Subsede)
  readonly examen_admision_id: string | null; // FK -> examenes_admision.id
  readonly nombre_carrera: string;
  readonly codigo: string;
  readonly grado_academico: DegreeLevelCode;
  readonly puntaje_corte: number;
  readonly duracion_examen_minutos: number;
  readonly duracion_anios: number;
  readonly activo: boolean;
}

export interface TopicRecord {
  readonly id: string;
  readonly materia_id: string;
  readonly nombre: string;
  readonly codigo_tema: string;
  readonly orden: number;
  readonly activo: boolean;
}

export interface SubtopicRecord {
  readonly id: string;
  readonly tema_id: string;
  readonly nombre: string;
  readonly codigo_subtema: string;
  readonly formula_o_resumen_latex?: string;
  readonly dato_flashcard_frente?: string;
  readonly dato_flashcard_reverso?: string;
  readonly orden: number;
  readonly activo: boolean;
}

export interface AdminTableCounts {
  readonly roles: number;
  readonly tipos_institucion: number;
  readonly instituciones: number;
  readonly examenes_admision: number;
  readonly carreras_programas: number;
  readonly materias: number;
  readonly examen_materias: number;
  readonly temas_materia: number;
  readonly subtemas_materia: number;
  readonly libros_bibliografia_oficial: number;
  readonly lecturas_base: number;
  readonly preguntas_banco_canonico: number;
  readonly catalogo_retos_socraticos: number;
  readonly consultas_frecuentes_tutor: number;
  readonly buzon_dudas_pendientes_ia: number;
  readonly sos_tareas_cache: number;
  readonly perfiles_usuario: number;
}

export interface AdminCatalogSnapshot {
  readonly tiposInstitucion: ReadonlyArray<InstitutionTypeRecord>;
  readonly instituciones: ReadonlyArray<InstitutionRecord>;
  readonly materias: ReadonlyArray<SubjectRecord>;
  readonly examenes: ReadonlyArray<AdmissionExamRecord>;
  readonly examenMaterias: ReadonlyArray<ExamSubjectWeightRecord>;
  readonly carreras: ReadonlyArray<CareerProgramRecord>;
  readonly temas: ReadonlyArray<TopicRecord>;
  readonly subtemas: ReadonlyArray<SubtopicRecord>;
  readonly isFromCloud: boolean;
}
