import { ErrorDiagnosisRequest, ErrorDiagnosisResponse } from './ILlmService';

/**
 * Clasificador determinístico y pedagógico de la dimensión de error.
 * Analiza la opción seleccionada, el tiempo de respuesta y los distractores docentes.
 */
export class ErrorClassifier {
  public static classify(request: ErrorDiagnosisRequest): ErrorDiagnosisResponse {
    const { question, selectedOption, secondsSpent } = request;

    // Camino 1: Si acertó
    if (selectedOption.isCorrect) {
      return {
        diagnosedError: 'CORRECTA' as any,
        clinicalExplanation: 'Respuesta acertada con dominio conceptual del tema.',
        recommendedAction: 'Consolidar con ejercicios de mayor complejidad o reducir tiempo.'
      };
    }

    // Camino 2: Desgaste de Tiempo (si superó ampliamente el tiempo estimado y respondió apurado)
    const timeLimitThreshold = question.estimatedSeconds * 1.35;
    if (secondsSpent > timeLimitThreshold) {
      return {
        diagnosedError: 'DESGASTE_TIEMPO',
        clinicalExplanation: `Empleaste ${secondsSpent}s (el estándar es de ${question.estimatedSeconds}s). La fatiga de tiempo provocó una elección apresurada en los segundos finales.`,
        recommendedAction: 'Entrenar descarte rápido de alternativas y gestión de cronómetro.'
      };
    }

    // Camino 3: Distractor Semántico / Trampa Docente
    if (question.trapAnalysis && question.trapAnalysis.toLowerCase().includes(selectedOption.label.toLowerCase())) {
      return {
        diagnosedError: 'DISTRACTOR_SEMANTICO',
        clinicalExplanation: `Caíste en la trampa típica diseñada para este examen: ${question.trapAnalysis}`,
        recommendedAction: 'Releer cuidadosamente los conectores lógicos ("excepto", "siempre que", "transición") antes de marcar.'
      };
    }

    // Camino 4: Falla de Cálculo Operativo (especialmente en materias cuantitativas)
    const quantitativeSubjects = ['mat', 'fis', 'qui', 'arit_alg', 'geom_trig'];
    if (quantitativeSubjects.includes(question.subjectCode)) {
      return {
        diagnosedError: 'FALLA_CALCULO',
        clinicalExplanation: 'Identificaste el marco general del problema, pero ocurrió un desvío aritmético, de signos o despeje algebraico.',
        recommendedAction: 'Revisar paso a paso la transposición de términos y el análisis dimensional de unidades.'
      };
    }

    // Camino 5: Vacío Conceptual (por defecto)
    return {
      diagnosedError: 'VACIO_CONCEPTUAL',
      clinicalExplanation: `No se identificó el postulado o definición clave requerida para resolver este reactivo de ${question.topic}.`,
      recommendedAction: 'Iniciar sesión con el Tutor Socrático para reconstruir la definición base.'
    };
  }
}
