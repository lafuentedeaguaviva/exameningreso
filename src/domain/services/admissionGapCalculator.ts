import { CareerAdmissionTarget } from '../../types/admissions';
import { SubjectScoreInput, SubjectGapAnalysis, AdmissionGapResult } from '../../types/gap';

/**
 * Motor Matemático Puro de Cálculo de Brecha de Aprobación (Admission Gap Index - AGI).
 * Desacoplado de la UI y de la persistencia.
 */
export class AdmissionGapCalculator {
  /**
   * Calcula el AGI comparando el desempeño del estudiante contra la nota mínima histórica de referencia
   * considerando ponderaciones oficiales de facultad y penalizaciones de tiempo.
   */
  public static calculate(
    career: CareerAdmissionTarget,
    subjectInputs: ReadonlyArray<SubjectScoreInput>
  ): AdmissionGapResult {
    let accumulatedWeightedScore = 0;
    let totalTimeRatioSum = 0;
    let totalQuestionsEvaluated = 0;

    const subjectsBreakdown: SubjectGapAnalysis[] = [];

    for (const input of subjectInputs) {
      const rawPct = input.totalQuestions > 0 
        ? (input.correctCount / input.totalQuestions) * 100 
        : 0;

      const weightedContribution = (rawPct * input.weightPercentage) / 100;
      accumulatedWeightedScore += weightedContribution;
      totalQuestionsEvaluated += input.totalQuestions;

      // Cálculo de ratio de tiempo contra el estándar esperado (ej. 90 segundos)
      const expectedSeconds = 90;
      const timeRatio = input.averageSecondsPerQuestion > 0
        ? input.averageSecondsPerQuestion / expectedSeconds
        : 1.0;
      totalTimeRatioSum += timeRatio;

      // Puntos potenciales a recuperar si el estudiante eleva este tema al 85%
      const maxPossibleWeighted = (85 * input.weightPercentage) / 100;
      const recoverable = Math.max(0, maxPossibleWeighted - weightedContribution);

      let priority: SubjectGapAnalysis['priorityLevel'] = 'DOMINADA';
      if (rawPct < 50) {
        priority = 'URGENTE';
      } else if (rawPct < 70) {
        priority = 'ALTA';
      } else if (rawPct < 85) {
        priority = 'MODERADA';
      }

      subjectsBreakdown.push({
        subjectId: input.subjectId,
        subjectName: input.subjectName,
        rawScorePercentage: Number(rawPct.toFixed(1)),
        weightedScoreContribution: Number(weightedContribution.toFixed(2)),
        potentialPointsToRecover: Number(recoverable.toFixed(2)),
        priorityLevel: priority,
        criticalTopicToReinforce: input.conceptualErrorsCount > 1
          ? 'Nivelación en definiciones base y despeje operativo'
          : 'Optimización de velocidad y simulacros cronometrados'
      });
    }

    // Factor de eficiencia de tiempo (Ct): Penaliza si se promedia más de 120 seg/reactivo
    const avgTimeRatio = subjectInputs.length > 0 ? totalTimeRatioSum / subjectInputs.length : 1.0;
    let timeEfficiencyFactor = 1.0;
    if (avgTimeRatio > 1.3) {
      timeEfficiencyFactor = 0.94; // Penalización del 6% por riesgo severo de tiempo en examen real
    } else if (avgTimeRatio > 1.1) {
      timeEfficiencyFactor = 0.97;
    } else if (avgTimeRatio < 0.85 && accumulatedWeightedScore > 70) {
      timeEfficiencyFactor = 1.02; // Bonificación de agilidad mental comprobada
    }

    const finalAdjustedScore = accumulatedWeightedScore * timeEfficiencyFactor;
    const gapScore = finalAdjustedScore - career.historicalCutoffScore;
    const isAdmitted = gapScore >= 0;

    // Estimación probabilística con función sigmoide adaptada a Bolivia
    const k = 0.18; // Sensibilidad de la curva
    const probability = 1 / (1 + Math.exp(-k * gapScore));
    const admissionProbabilityPercentage = Math.min(99, Math.max(1, Math.round(probability * 100)));

    // Estrategia de recuperación rápida (Fast-Track)
    const urgentSubjects = [...subjectsBreakdown]
      .filter(s => s.priorityLevel === 'URGENTE' || s.priorityLevel === 'ALTA')
      .sort((a, b) => b.potentialPointsToRecover - a.potentialPointsToRecover);

    const targetSubjects = urgentSubjects.slice(0, 2).map(s => s.subjectName);
    const recoverableTop = urgentSubjects.slice(0, 2).reduce((sum, s) => sum + s.potentialPointsToRecover, 0);
    const projectedNewGap = gapScore + recoverableTop;
    const extraHitsRequired = Math.max(1, Math.ceil(Math.abs(gapScore) / 2.5));

    const recommendation = this.buildPrescriptiveText(
      career.careerName,
      gapScore,
      isAdmitted,
      urgentSubjects
    );

    return {
      career,
      historicalCutoffScore: career.historicalCutoffScore,
      studentRawScore: Number(accumulatedWeightedScore.toFixed(2)),
      studentWeightedScore: Number(finalAdjustedScore.toFixed(2)),
      gapScore: Number(gapScore.toFixed(2)),
      isAdmitted,
      admissionProbabilityPercentage,
      timeEfficiencyFactor: Number(timeEfficiencyFactor.toFixed(2)),
      subjectsBreakdown,
      prescriptiveRecommendation: recommendation,
      fastTrackPointsRecovery: {
        requiredExtraHits: extraHitsRequired,
        targetSubjects: targetSubjects.length > 0 ? targetSubjects : ['Refuerzo de materias clave con mayor peso'],
        projectedNewGap: Number(projectedNewGap.toFixed(2))
      }
    };
  }

  private static buildPrescriptiveText(
    careerName: string,
    gap: number,
    isAdmitted: boolean,
    urgentSubjects: ReadonlyArray<SubjectGapAnalysis>
  ): string {
    if (isAdmitted) {
      return `¡Puntaje competitivo para ${careerName}! Tu resultado supera la nota mínima de referencia por +${gap.toFixed(1)} puntos. Recuerda que la admisión final depende de las plazas disponibles y del nivel general de la convocatoria oficial; mantén tu ritmo de simulacros para consolidar este rendimiento.`;
    }

    const gapAbs = Math.abs(gap).toFixed(1);
    if (urgentSubjects.length === 0) {
      return `Te encuentras a solo ${gapAbs} puntos de alcanzar la nota mínima de referencia en ${careerName}. Afinar la velocidad y precisión en los simulacros te colocará en una posición altamente competitiva.`;
    }

    const topDeficit = urgentSubjects[0];
    return `Estás a ${gapAbs} puntos de alcanzar la nota mínima de referencia en ${careerName}. La mayor oportunidad de mejora está en "${topDeficit.subjectName}" (donde puedes recuperar aproximadamente +${topDeficit.potentialPointsToRecover} puntos). Fortalecer esta materia aumentará significativamente tu probabilidad de ingreso.`;
  }
}
