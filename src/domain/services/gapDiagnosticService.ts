import { scopedUserCareerKey } from './userSessionScope';

export interface SubjectDiagnosticBreakdown {
  readonly subjectId: string;
  readonly subjectName: string;
  readonly weightPercentage: number;
  readonly totalQuestions: number;
  readonly correctQuestions: number;
  readonly scoreObtained: number; // Sobre su peso porcentual
  readonly maxScore: number;      // El peso de la materia
  readonly masteryLevel: 'CRITICO' | 'EN_PROGRESO' | 'DOMINADO';
}

export interface CareerGapDiagnosticRecord {
  readonly careerId: string;
  readonly careerName: string;
  readonly cutoffScore: number;
  readonly hasTakenDiagnostic: boolean;
  readonly diagnosticScore: number; // 0 a 100
  readonly currentScore: number;    // 0 a 100 (actualizado con refuerzos)
  readonly realGap: number;         // currentScore - cutoffScore
  readonly admissionProbability: number; // 0% a 99%
  readonly totalReinforcementsCompleted: number;
  readonly diagnosticAttemptsUsed?: number; // Máximo 3 intentos permitidos
  readonly subjectBreakdown: ReadonlyArray<SubjectDiagnosticBreakdown>;
  readonly lastUpdatedIso: string;
}

const STORAGE_PREFIX = 'SELAH_GAP_DIAGNOSTIC_V2_';

export class GapDiagnosticService {
  public static readonly MAX_DIAGNOSTIC_ATTEMPTS = 3;

  private static getStorageKey(careerId: string): string {
    return scopedUserCareerKey(STORAGE_PREFIX, careerId);
  }

  public static getAttemptsUsed(record: CareerGapDiagnosticRecord | null): number {
    if (!record || !record.hasTakenDiagnostic) return 0;
    return Math.min(this.MAX_DIAGNOSTIC_ATTEMPTS, Math.max(1, record.diagnosticAttemptsUsed || 1));
  }

  public static canRetakeDiagnostic(record: CareerGapDiagnosticRecord | null): boolean {
    return this.getAttemptsUsed(record) < this.MAX_DIAGNOSTIC_ATTEMPTS;
  }

  /**
   * Obtiene el registro de diagnóstico para la carrera actual
   */
  public static getDiagnosticRecord(careerId: string, _defaultCutoff = 70.0): CareerGapDiagnosticRecord | null {
    try {
      const raw = localStorage.getItem(this.getStorageKey(careerId));
      if (!raw) return null;
      return JSON.parse(raw) as CareerGapDiagnosticRecord;
    } catch {
      return null;
    }
  }

  /**
   * Calcula la probabilidad sigmoidal de ingreso según la brecha neta
   */
  public static calculateAdmissionProbability(gap: number): number {
    // Sigmoide centrada en brecha = 0 con 50% de probabilidad
    const probability = 1 / (1 + Math.exp(-0.15 * gap));
    return Math.min(99, Math.max(5, Math.round(probability * 100)));
  }

  /**
   * Registra los resultados del Micro-Diagnóstico Inicial (5 preguntas por materia)
   */
  public static recordInitialDiagnostic(
    careerId: string,
    careerName: string,
    cutoffScore: number,
    subjectResults: ReadonlyArray<{
      subjectId: string;
      subjectName: string;
      weightPercentage: number;
      correctQuestions: number;
      totalQuestions: number;
    }>
  ): CareerGapDiagnosticRecord {
    let totalScore = 0;

    const breakdown: SubjectDiagnosticBreakdown[] = subjectResults.map(res => {
      const percentage = res.totalQuestions > 0 ? res.correctQuestions / res.totalQuestions : 0;
      const scoreObtained = Number((percentage * res.weightPercentage).toFixed(1));
      totalScore += scoreObtained;

      let masteryLevel: 'CRITICO' | 'EN_PROGRESO' | 'DOMINADO' = 'EN_PROGRESO';
      if (percentage < 0.5) {
        masteryLevel = 'CRITICO';
      } else if (percentage >= 0.8) {
        masteryLevel = 'DOMINADO';
      }

      return {
        subjectId: res.subjectId,
        subjectName: res.subjectName,
        weightPercentage: res.weightPercentage,
        totalQuestions: res.totalQuestions,
        correctQuestions: res.correctQuestions,
        scoreObtained,
        maxScore: res.weightPercentage,
        masteryLevel
      };
    });

    const roundedScore = Number(totalScore.toFixed(1));
    const realGap = Number((roundedScore - cutoffScore).toFixed(1));
    const admissionProbability = this.calculateAdmissionProbability(realGap);

    const existing = this.getDiagnosticRecord(careerId);
    const prevAttempts = this.getAttemptsUsed(existing);
    const nextAttempts = Math.min(this.MAX_DIAGNOSTIC_ATTEMPTS, prevAttempts + 1);

    const record: CareerGapDiagnosticRecord = {
      careerId,
      careerName,
      cutoffScore,
      hasTakenDiagnostic: true,
      diagnosticScore: roundedScore,
      currentScore: roundedScore,
      realGap,
      admissionProbability,
      totalReinforcementsCompleted: existing?.totalReinforcementsCompleted || 0,
      diagnosticAttemptsUsed: nextAttempts,
      subjectBreakdown: breakdown,
      lastUpdatedIso: new Date().toISOString()
    };

    try {
      localStorage.setItem(this.getStorageKey(careerId), JSON.stringify(record));
    } catch {
      // Ignorar fallas de storage
    }

    return record;
  }

  /**
   * Registra un Micro-Simulacro de práctica completado.
   * REGLA PEDAGÓGICA: Los Micro-Simulacros y Retos Mashal NO modifican el puntaje (currentScore) ni la brecha;
   * únicamente contabilizan la práctica realizada. El puntaje real solo se actualiza en el Simulador Oficial.
   */
  public static applyReinforcementImprovement(
    careerId: string,
    _subjectId: string,
    _correctCount: number,
    _totalQuestions: number,
    _difficultyMultiplier: number = 1.0
  ): CareerGapDiagnosticRecord | null {
    const existing = this.getDiagnosticRecord(careerId);
    if (!existing) return null;

    const updatedRecord: CareerGapDiagnosticRecord = {
      ...existing,
      totalReinforcementsCompleted: existing.totalReinforcementsCompleted + 1,
      lastUpdatedIso: new Date().toISOString()
    };

    try {
      localStorage.setItem(this.getStorageKey(careerId), JSON.stringify(updatedRecord));
    } catch {
      // Ignorar fallas
    }

    return updatedRecord;
  }

  /**
   * Actualiza el Puntaje Real (currentScore) y la Brecha Real únicamente cuando el estudiante
   * rinde el Simulador Oficial Completo (100 preguntas). No consume intentos del diagnóstico inicial.
   */
  public static recordOfficialSimulatorEvaluation(
    careerId: string,
    careerName: string,
    cutoffScore: number,
    subjectResults: ReadonlyArray<{
      subjectId: string;
      subjectName: string;
      weightPercentage: number;
      correctQuestions: number;
      totalQuestions: number;
    }>
  ): CareerGapDiagnosticRecord {
    const existing = this.getDiagnosticRecord(careerId);
    let totalScore = 0;

    const breakdown: SubjectDiagnosticBreakdown[] = subjectResults.map(res => {
      const percentage = res.totalQuestions > 0 ? res.correctQuestions / res.totalQuestions : 0;
      const scoreObtained = Number((percentage * res.weightPercentage).toFixed(1));
      totalScore += scoreObtained;

      let masteryLevel: 'CRITICO' | 'EN_PROGRESO' | 'DOMINADO' = 'EN_PROGRESO';
      if (percentage < 0.5) {
        masteryLevel = 'CRITICO';
      } else if (percentage >= 0.8) {
        masteryLevel = 'DOMINADO';
      }

      return {
        subjectId: res.subjectId,
        subjectName: res.subjectName,
        weightPercentage: res.weightPercentage,
        totalQuestions: res.totalQuestions,
        correctQuestions: res.correctQuestions,
        scoreObtained,
        maxScore: res.weightPercentage,
        masteryLevel
      };
    });

    const roundedScore = Number(totalScore.toFixed(1));
    const realGap = Number((roundedScore - cutoffScore).toFixed(1));
    const admissionProbability = this.calculateAdmissionProbability(realGap);

    const record: CareerGapDiagnosticRecord = {
      careerId,
      careerName,
      cutoffScore,
      hasTakenDiagnostic: true,
      diagnosticScore: existing ? existing.diagnosticScore : roundedScore,
      currentScore: roundedScore,
      realGap,
      admissionProbability,
      totalReinforcementsCompleted: existing?.totalReinforcementsCompleted || 0,
      diagnosticAttemptsUsed: existing?.diagnosticAttemptsUsed || 1,
      subjectBreakdown: breakdown,
      lastUpdatedIso: new Date().toISOString()
    };

    try {
      localStorage.setItem(this.getStorageKey(careerId), JSON.stringify(record));
    } catch {
      // Ignorar fallas de storage
    }

    return record;
  }
}
