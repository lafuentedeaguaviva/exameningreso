import { QuestionCanonical, ErrorDimension } from '../types/questions';
import { CareerAdmissionTarget } from '../types/admissions';
import { AdmissionGapResult } from '../types/gap';

export interface ExamAnswerRecord {
  readonly questionId: string;
  readonly selectedOptionId: string | null;
  readonly selectedOptionLabel: string | null;
  readonly isFlaggedForReview: boolean;
  readonly secondsSpent: number;
  readonly answeredAtElapsedSeconds?: number;
}

export interface FatigueSegmentMetric {
  readonly label: string; // ej: '0-10 min'
  readonly answeredCount: number;
  readonly correctCount: number;
  readonly accuracyPercentage: number;
  readonly averageSecondsPerQuestion: number;
}

export type ExamOriginMode = 'DIGITAL' | 'HOJA_OMR_IMPRESA' | 'REVANCHA_TRAMPAS';

export interface ExamSessionState {
  readonly sessionId: string;
  readonly mode?: ExamOriginMode;
  readonly omrSheetCode?: string;
  readonly career: CareerAdmissionTarget;
  readonly questions: ReadonlyArray<QuestionCanonical>;
  readonly currentQuestionIndex: number;
  readonly answers: Record<string, ExamAnswerRecord>;
  readonly timeRemainingSeconds: number;
  readonly totalDurationSeconds: number;
  readonly isCompleted: boolean;
  readonly startedAt: string;
  readonly finishedAt?: string;
}

export interface QuestionGradingResult {
  readonly question: QuestionCanonical;
  readonly answerRecord: ExamAnswerRecord;
  readonly isCorrect: boolean;
  readonly diagnosedErrorType: ErrorDimension;
}

export interface CompletedExamSummary {
  readonly sessionId: string;
  readonly mode?: ExamOriginMode;
  readonly omrSheetCode?: string;
  readonly career: CareerAdmissionTarget;
  readonly totalQuestions: number;
  readonly correctCount: number;
  readonly incorrectCount: number;
  readonly unansweredCount: number;
  readonly rawScorePercentage: number;
  readonly totalTimeSpentSeconds: number;
  readonly impulsiveAnswersCount: number;
  readonly blockedQuestionsCount: number;
  readonly fatigueSegments: ReadonlyArray<FatigueSegmentMetric>;
  readonly gapResult: AdmissionGapResult;
  readonly questionResults: ReadonlyArray<QuestionGradingResult>;
}
