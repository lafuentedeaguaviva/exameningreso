import { CareerAdmissionTarget } from './admissions';

export interface SubjectScoreInput {
  readonly subjectId: string;
  readonly subjectName: string;
  readonly weightPercentage: number;
  readonly correctCount: number;
  readonly totalQuestions: number;
  readonly averageSecondsPerQuestion: number;
  readonly conceptualErrorsCount: number;
}

export interface SubjectGapAnalysis {
  readonly subjectId: string;
  readonly subjectName: string;
  readonly rawScorePercentage: number; // 0 - 100
  readonly weightedScoreContribution: number; // rawScore * weight
  readonly potentialPointsToRecover: number; // cuántos puntos de la brecha se pueden rescatar aquí
  readonly priorityLevel: 'URGENTE' | 'ALTA' | 'MODERADA' | 'DOMINADA';
  readonly criticalTopicToReinforce: string;
}

export interface AdmissionGapResult {
  readonly career: CareerAdmissionTarget;
  readonly historicalCutoffScore: number;
  readonly studentRawScore: number;
  readonly studentWeightedScore: number;
  readonly gapScore: number; // (studentWeightedScore - historicalCutoffScore). Negativo = falta puntaje.
  readonly isAdmitted: boolean;
  readonly admissionProbabilityPercentage: number; // 0 - 100%
  readonly timeEfficiencyFactor: number; // 0.85 - 1.05
  readonly subjectsBreakdown: ReadonlyArray<SubjectGapAnalysis>;
  readonly prescriptiveRecommendation: string;
  readonly fastTrackPointsRecovery: {
    readonly requiredExtraHits: number;
    readonly targetSubjects: ReadonlyArray<string>;
    readonly projectedNewGap: number;
  };
}
