import { 
  ILlmService, 
  SocraticDialogueRequest, 
  SocraticDialogueResponse, 
  ErrorDiagnosisRequest, 
  ErrorDiagnosisResponse 
} from '../../domain/services/ILlmService';
import { ErrorClassifier } from '../../domain/services/errorClassifier';

/**
 * Implementación local y ultra-rápida del servicio socrático (Mock / Zero-Cost).
 * Provee respuestas pedagógicas contextuales basadas en el andamiaje del reactivo
 * sin necesidad de llamadas de red ni costos de API en modo desarrollo.
 */
export class MockSocraticLlmService implements ILlmService {
  public async diagnoseError(request: ErrorDiagnosisRequest): Promise<ErrorDiagnosisResponse> {
    return ErrorClassifier.classify(request);
  }

  public async generateSocraticGuidance(request: SocraticDialogueRequest): Promise<SocraticDialogueResponse> {
    const { question, selectedOption, currentPhase } = request;
    const scaffold = question.socraticScaffold;

    // Fase 1: Review
    if (currentPhase === 'REVIEW') {
      const step1 = scaffold?.[0]?.guidingQuestion || 
        `Observa bien lo que te pide el enunciado de ${question.topic}. Antes de calcular, ¿qué ley o principio fundamental gobierna este fenómeno?`;
      
      return {
        replyMessage: `Elegiste la opción [${selectedOption.label}]. Revisemos juntos el planteamiento: ${step1}`,
        nextPhase: 'HEURISTIC',
        studentHasSynthesizedConcept: false
      };
    }

    // Fase 2: Heuristic
    if (currentPhase === 'HEURISTIC') {
      const step2 = scaffold?.[1]?.guidingQuestion || 
        `Bien, ahora compara las unidades y las condiciones del enunciado. ¿Hay alguna restricción o valor que deba permanecer constante?`;

      return {
        replyMessage: `Buen avance en tu razonamiento. ${step2}`,
        nextPhase: 'RECTIFICATION',
        studentHasSynthesizedConcept: false
      };
    }

    // Fase 3: Rectification
    if (currentPhase === 'RECTIFICATION') {
      return {
        replyMessage: `Exacto. Si aplicas esa condición sobre la fórmula, ¿qué término se cancela y cuál opción coincide con tu deducción?`,
        nextPhase: 'SUMMARIZATION',
        studentHasSynthesizedConcept: false
      };
    }

    // Fase 4: Summarization
    return {
      replyMessage: `¡Excelente deducción! Has llegado al razonamiento correcto por ti mismo. Recuerda: en exámenes de admisión como el de ${question.institutionId.toUpperCase()}, identificar esta condición inicial te ahorra más de 45 segundos. ¿Listo para el siguiente reactivo?`,
      nextPhase: 'SUMMARIZATION',
      studentHasSynthesizedConcept: true
    };
  }
}

export const defaultLlmService: ILlmService = new MockSocraticLlmService();
