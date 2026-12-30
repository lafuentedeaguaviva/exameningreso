export type SchoolLevel = 'SECUNDARIA_BASICA' | 'SECUNDARIA_MEDIA' | 'PREUNIVERSITARIO';

export type CampsSubView = 'CAMINO' | 'CUADERNO' | 'HISTORIAL' | 'HORARIO' | 'ESCUELAS';

export type CampSchoolId =
  | 'ESC_MATEMATICAS'
  | 'ESC_FISICA'
  | 'ESC_QUIMICA'
  | 'ESC_LECTURA_VIDA'
  | 'ESC_LENGUAJE'
  | 'ESC_IDIOMAS'
  | 'ESC_HEBREO'
  | 'ESC_PARASHA';

export interface SubjectHierarchyNode {
  readonly id: string;
  readonly name: string;
  readonly code: string;
  readonly parentSubjectId: string | null;
  readonly hierarchyLevel: 1 | 2;
  readonly availableInCamps: boolean;
  readonly colorHex: string;
  readonly icon: string;
  readonly visualOrder: number;
}

export interface CampRouteDefinition {
  readonly id: string;
  readonly schoolId: CampSchoolId;
  readonly subjectId: string;
  readonly name: string;
  readonly description: string;
  readonly suggestedGrade: string;
  readonly durationWeeks: number;
  readonly isSequential: boolean;
  readonly icon: string;
  readonly colorHex: string;
  readonly visualOrder: number;
}

export type SequentialTopicStatus = 'BLOQUEADO' | 'DISPONIBLE' | 'EN_PROGRESO' | 'DOMINADO';

export interface SequentialTopicProgress {
  readonly topicId: string;
  readonly status: SequentialTopicStatus;
  readonly bestScorePct: number;
  readonly unlockedBySufficiency: boolean;
  readonly attempts: number;
  readonly updatedAtIso: string;
}
