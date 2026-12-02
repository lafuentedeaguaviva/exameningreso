import { QuestionCanonical, QuestionOption, ErrorDimension } from '../../types/questions';

export interface DialogueMessage {
  readonly role: 'user' | 'assistant' | 'system';
  readonly content: string;
  readonly timestamp: string;
}

export interface SocraticDialogueRequest {
  readonly question: QuestionCanonical;
  readonly selectedOption: QuestionOption;
  readonly conversationHistory: ReadonlyArray<DialogueMessage>;
  readonly currentPhase: 'REVIEW' | 'HEURISTIC' | 'RECTIFICATION' | 'SUMMARIZATION';
}

export interface SocraticDialogueResponse {
  readonly replyMessage: string;
  readonly nextPhase: 'REVIEW' | 'HEURISTIC' | 'RECTIFICATION' | 'SUMMARIZATION';
  readonly studentHasSynthesizedConcept: boolean;
}

export interface ErrorDiagnosisRequest {
  readonly question: QuestionCanonical;
  readonly selectedOption: QuestionOption;
  readonly secondsSpent: number;
}

export interface ErrorDiagnosisResponse {
  readonly diagnosedError: ErrorDimension;
  readonly clinicalExplanation: string;
  readonly recommendedAction: string;
}

export interface ILlmService {
  generateSocraticGuidance(request: SocraticDialogueRequest): Promise<SocraticDialogueResponse>;
  diagnoseError(request: ErrorDiagnosisRequest): Promise<ErrorDiagnosisResponse>;
}
