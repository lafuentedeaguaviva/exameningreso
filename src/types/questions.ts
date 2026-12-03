export type ErrorDimension = 
  | 'VACIO_CONCEPTUAL'
  | 'FALLA_CALCULO'
  | 'DESGASTE_TIEMPO'
  | 'DISTRACTOR_SEMANTICO';

export type PedagogicalUse = 'NIVELACION' | 'EXAMEN_OFICIAL' | 'AMBOS';

export interface QuestionOption {
  readonly id: string;
  readonly label: string; // 'A'..'E' o 'D1'..'D20' para bolsa ampliada de distractores
  readonly textLatex: string;
  readonly imageUrl?: string;
  readonly isCorrect: boolean;
  readonly cognitiveTrapType?: string;
  readonly explanationLatex?: string;
  readonly timesChosen?: number;
}

export interface SocraticScaffoldStep {
  readonly stepNumber: number;
  readonly guidingQuestion: string;
  readonly targetConcept: string;
}

export interface QuestionCanonical {
  readonly id: string;
  readonly institutionId: string;
  readonly careerId?: string;
  readonly subjectCode: string;
  readonly subjectName: string;
  readonly topic: string;
  readonly topicId?: string;
  readonly subtopic?: string;
  readonly subtopicId?: string;
  readonly conceptFamilyId?: string;
  readonly isMainQuestion?: boolean;
  readonly variantNumber?: number;
  readonly difficultyLevel: 1 | 2 | 3 | 4 | 5;
  readonly estimatedSeconds: number;
  readonly questionLatex: string;
  readonly diagramImageUrl?: string;
  readonly options: ReadonlyArray<QuestionOption>;
  readonly trapAnalysis?: string;
  readonly stepByStepSolution?: string;
  readonly examTip?: string;
  readonly mashalAnalogy?: string;
  readonly goldenRule?: string;
  readonly lifelineHint?: string;
  readonly bookId?: string;
  readonly bibliographicSource?: string;
  readonly pageReference?: string;
  readonly legalCitation?: string;
  readonly examSessionOrigin?: string;
  readonly readingId?: string;
  readonly readingTitle?: string;
  readonly readingContentMarkdown?: string;
  readonly readingSource?: string;
  readonly readingPage?: string;
  readonly timesAnswered?: number;
  readonly timesCorrect?: number;
  readonly socraticScaffold?: ReadonlyArray<SocraticScaffoldStep>;
  readonly status?: 'BORRADOR' | 'REVISION' | 'APROBADA' | 'OBSOLETA';
  readonly pedagogicalUse?: PedagogicalUse;
  readonly examId?: string;
  readonly reviewedBy?: string;
  readonly reviewDate?: string;
  readonly auditNotes?: string;
}

export interface QuestionFilterCriteria {
  readonly institutionId?: string;
  readonly careerId?: string;
  readonly examId?: string;
  readonly subjectCode?: string;
  readonly difficultyLevel?: number;
  readonly limit?: number;
}
