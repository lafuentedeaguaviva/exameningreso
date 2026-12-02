import { QuestionCanonical } from './questions';

export type ChallengeStatus = 'PENDIENTE' | 'EN_PROGRESO' | 'COMPLETADO';

export interface SocraticGuidedItem {
  readonly id: string;
  readonly question: QuestionCanonical;
  readonly isCompleted: boolean;
}

export interface StudyChallenge {
  readonly id: string;
  readonly weekNumber: number;
  readonly orderIndex: number;
  readonly title: string;
  readonly subjectCode: string;
  readonly subjectName: string;
  readonly potentialPointsToRecover: number;
  readonly status: ChallengeStatus;
  readonly estimatedMinutes: number;
  readonly microLessonSummaryLatex: string;
  readonly keyTakeaway: string;
  readonly priorityLevel: 'CRITICA' | 'INTERMEDIA' | 'MANTENIMIENTO';
  readonly mashalAnalogia?: string;
  readonly trucoExamen?: string;
  readonly familyConceptId?: string; // Clasificador común para agrupar retos similares (ej: 'len_inferencia')
  readonly parentChallengeId?: string; // Auto-referencial: ID del reto principal si este es un similar
  readonly variantIndex?: number; // 1 = Principal, 2..5 = Retos similares de 'Tu Turno'
  readonly questions: ReadonlyArray<QuestionCanonical>;
  readonly verificationQuestion?: QuestionCanonical;
  readonly isVerificationPassed?: boolean;
}

export interface StudentRoadmap {
  readonly careerId: string;
  readonly careerName: string;
  readonly historicalCutoffScore: number;
  readonly currentSimulatedScore: number;
  readonly currentGapScore: number;
  readonly admissionProbabilityPercentage: number;
  readonly totalChallenges: number;
  readonly completedChallenges: number;
  readonly pointsRecoveredTotal: number;
  readonly challenges: ReadonlyArray<StudyChallenge>;
}
