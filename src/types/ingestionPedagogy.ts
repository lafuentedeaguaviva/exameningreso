export type OfficialDocumentKind =
  | 'TEXTO_GUIA_OFICIAL'
  | 'LIBRO_BASE'
  | 'NORMA_LEGAL'
  | 'COMPENDIO_EXAMENES';

export interface OfficialBookMetadata {
  readonly isOfficial: boolean;
  readonly bookId: string;
  readonly title: string;
  readonly authorOrEditorial: string;
  readonly editionYear: string;
  readonly documentType: OfficialDocumentKind;
  readonly showAsOfficialMaterialButton: boolean;
  readonly pdfUrl?: string;
  readonly backupFolderPath: string;
  readonly fileSha256Hash?: string;
  readonly originalFileName?: string;
}

export interface DuplicateBookMatch {
  readonly bookId: string;
  readonly tituloLibro: string;
  readonly autorOEditorial: string | null;
  readonly edicionAnio: string | null;
  readonly institucionId: string | null;
  readonly fechaCreacion: string | null;
  readonly matchReason: 'SHA256_EXACT' | 'TITLE_AND_EDITION';
  readonly existingCounts: {
    readonly questions: number;
    readonly explainedQuestions: number;
    readonly readings: number;
    readonly socraticChallenges: number;
    readonly tutorFaqs: number;
  };
}

export interface ChallengeOptionJson {
  readonly id: 'A' | 'B' | 'C' | 'D';
  readonly texto: string;
}

export interface GeneratedSocraticChallengeItem {
  readonly id: string;
  readonly materiaId: string;
  readonly temaId: string;
  readonly subtemaId: string;
  readonly familiaConceptoId: string;
  readonly retoPadreId: string | null;
  readonly esRetoPrincipal: boolean;
  readonly ordenEnFamilia: number; // 1..5
  readonly titulo: string;
  readonly enunciadoProblema: string;
  readonly opciones: ReadonlyArray<ChallengeOptionJson>;
  readonly opcionCorrecta: 'A' | 'B' | 'C' | 'D';
  readonly trampaTipica: string;
  readonly solucionPasoAPaso: string;
  readonly tipExamen: string;
  readonly reglaDeOro: string;
  readonly analogiaMashal: string;
  readonly dificultad: 'BASICO' | 'INTERMEDIO' | 'AVANZADO';
  readonly sourceQuestionId?: string;
}

export type TutorFaqCategory =
  | 'ACADEMICA'
  | 'TRAMPA_DISTRACTOR'
  | 'ESTRATEGIA_TIEMPO'
  | 'CONVOCATORIA_ADMISION'
  | 'BLOQUEO_SOCIOEMOCIONAL'
  | 'METODO_ESTUDIO';

export interface SocraticGuideStep {
  readonly paso: number;
  readonly pregunta: string;
}

export interface GeneratedTutorFaqItem {
  readonly id: string;
  readonly institucionId: string;
  readonly examenAdmisionId?: string | null;
  readonly carreraId?: string | null;
  readonly materiaId: string;
  readonly temaId: string;
  readonly subtemaId: string;
  readonly preguntaId: string | null;
  readonly familiaConceptoId: string;
  readonly opcionTrampaLetra: 'A' | 'B' | 'C' | 'D' | null;
  readonly preguntaFrecuente: string;
  readonly palabrasClave: ReadonlyArray<string>;
  readonly pistaSocraticaSinSpoiler: string;
  readonly pasosGuiaSocratica: ReadonlyArray<SocraticGuideStep>;
  readonly respuestaIsaMarkdown: string;
  readonly analogiaDidactica: string;
  readonly tipOroExamen: string;
  readonly categoria: TutorFaqCategory;
  readonly orden: number;
}

export interface OfficialMaterialBookRecord {
  readonly id: string;
  readonly materia_id: string | null;
  readonly institucion_id: string | null;
  readonly titulo_libro: string;
  readonly autor_o_editorial: string | null;
  readonly edicion_anio: string | null;
  readonly tipo_documento: OfficialDocumentKind;
  readonly pdf_url: string | null;
  readonly es_oficial?: boolean;
  readonly mostrar_como_material_oficial?: boolean;
  readonly carpeta_respaldo?: string | null;
}

export interface OfficialMaterialReadingRecord {
  readonly id: string;
  readonly materia_id: string;
  readonly tema_id: string | null;
  readonly institucion_id: string | null;
  readonly libro_id: string | null;
  readonly titulo: string;
  readonly contenido_markdown: string;
  readonly autor_o_fuente: string | null;
  readonly pagina_referencia: string | null;
  readonly tiempo_lectura_segundos: number;
}

export interface PedagogicalBatchProgress {
  readonly phase: 'IDLE' | 'SOCRATIC_CHALLENGES' | 'TUTOR_FAQS';
  readonly completedFamilies: number;
  readonly totalFamilies: number;
  readonly itemsGenerated: number;
  readonly tokensUsed: number;
  readonly tokensSavedEstimate: number;
  readonly costUsd: number;
  readonly statusMessage: string;
  readonly retriesCount: number;
}
