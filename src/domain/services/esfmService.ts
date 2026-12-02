import { 
  ESFM_SPECIALTIES, 
  ESFM_OFFICIAL_QUESTIONS, 
  ESFMSpecialty, 
  ESFMQuestion 
} from '../../data/esfmData';
import { MISIONES_DIDACTICAS_ESFM } from '../../data/misionesDidacticasESFM';

const STORAGE_ACTIVE_SPECIALTY_KEY = 'selah_esfm_active_specialty_id';
const STORAGE_COMPLETED_MISSIONS_KEY = 'selah_esfm_completed_missions';

export interface ESFMAreaGapDetail {
  readonly areaId: 'verbal' | 'ley070' | 'logico' | 'especialidad';
  readonly areaName: string;
  readonly weightPercentage: number;
  readonly currentScorePercent: number;
  readonly targetScorePercent: number;
  readonly questionsGap: number; // Preguntas que le faltan acertar
  readonly status: 'CRITICO' | 'ALERTA' | 'SEGURO';
  readonly recommendedMissionDay: number;
  readonly recommendedAction: string;
}

export interface ESFMGapDiagnostic {
  readonly specialty: ESFMSpecialty;
  readonly currentOverallScore: number;
  readonly cutoffScore: number;
  readonly netGap: number;
  readonly admissionProbability: number;
  readonly areas: ReadonlyArray<ESFMAreaGapDetail>;
  readonly urgentPriorityArea: string;
}

export class ESFMService {
  /**
   * Obtiene todas las especialidades docentes
   */
  public static getSpecialties(): ReadonlyArray<ESFMSpecialty> {
    return ESFM_SPECIALTIES;
  }

  /**
   * Obtiene la especialidad activa guardada
   */
  public static getActiveSpecialty(): ESFMSpecialty {
    if (typeof window === 'undefined') {
      return ESFM_SPECIALTIES[0];
    }
    try {
      const savedId = localStorage.getItem(STORAGE_ACTIVE_SPECIALTY_KEY);
      const match = ESFM_SPECIALTIES.find(s => s.id === savedId);
      return match || ESFM_SPECIALTIES[0];
    } catch {
      return ESFM_SPECIALTIES[0];
    }
  }

  /**
   * Guarda la especialidad activa
   */
  public static setActiveSpecialty(specialtyId: string): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_ACTIVE_SPECIALTY_KEY, specialtyId);
    } catch (err) {
      console.error('Error saving active ESFM specialty:', err);
    }
  }

  /**
   * Obtiene las 30 misiones didácticas
   */
  public static getAllMissions() {
    return MISIONES_DIDACTICAS_ESFM;
  }

  /**
   * Progreso de misiones
   */
  public static getCompletedMissionDays(): number[] {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(STORAGE_COMPLETED_MISSIONS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  public static markMissionAsCompleted(day: number): number[] {
    const current = this.getCompletedMissionDays();
    if (!current.includes(day)) {
      const updated = [...current, day];
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_COMPLETED_MISSIONS_KEY, JSON.stringify(updated));
      }
      return updated;
    }
    return current;
  }

  /**
   * Diagnóstico Detallado de la Brecha AGI para Maestros
   */
  public static calculateESFMGapDiagnostic(userScorePerArea?: {
    verbal?: number;
    ley070?: number;
    logico?: number;
    especialidad?: number;
  }): ESFMGapDiagnostic {
    const specialty = this.getActiveSpecialty();
    const cutoff = specialty.cutoffScore;

    // Puntajes simulados o del último examen (default base si recién empieza)
    const verbalScore = userScorePerArea?.verbal ?? 65;
    const ley070Score = userScorePerArea?.ley070 ?? 48; // Área donde más fallan
    const logicoScore = userScorePerArea?.logico ?? 62;
    const especialidadScore = userScorePerArea?.especialidad ?? 58;

    // Ponderación global
    const currentOverallScore = Math.round(
      (verbalScore * 0.30) +
      (ley070Score * 0.25) +
      (logicoScore * 0.20) +
      (especialidadScore * 0.25)
    );

    const netGap = Math.round((cutoff - currentOverallScore) * 10) / 10;

    // Desglose área por área
    const areas: ESFMAreaGapDetail[] = [
      {
        areaId: 'verbal',
        areaName: 'Comprensión Lectora y Razonamiento Verbal',
        weightPercentage: 30,
        currentScorePercent: verbalScore,
        targetScorePercent: 82,
        questionsGap: Math.max(0, Math.ceil((82 - verbalScore) / 6)),
        status: verbalScore >= 80 ? 'SEGURO' : verbalScore >= 65 ? 'ALERTA' : 'CRITICO',
        recommendedMissionDay: 1,
        recommendedAction: 'Practica la "Regla del Detective": evita marcar suposiciones no escritas.'
      },
      {
        areaId: 'ley070',
        areaName: 'Ley 070 Avelino Siñani y Realidad Nacional',
        weightPercentage: 25,
        currentScorePercent: ley070Score,
        targetScorePercent: 80,
        questionsGap: Math.max(0, Math.ceil((80 - ley070Score) / 7)),
        status: ley070Score >= 75 ? 'SEGURO' : ley070Score >= 55 ? 'ALERTA' : 'CRITICO',
        recommendedMissionDay: 13,
        recommendedAction: '⚠️ ZONA CRÍTICA: Aquí pierdes el cupo. Repasa los 4 Campos y los Fundamentos de Warisata.'
      },
      {
        areaId: 'logico',
        areaName: 'Razonamiento Lógico y Numérico',
        weightPercentage: 20,
        currentScorePercent: logicoScore,
        targetScorePercent: 75,
        questionsGap: Math.max(0, Math.ceil((75 - logicoScore) / 8)),
        status: logicoScore >= 75 ? 'SEGURO' : logicoScore >= 60 ? 'ALERTA' : 'CRITICO',
        recommendedMissionDay: 2,
        recommendedAction: 'Usa el método visual de "La Fila del Cine" para ordenamiento sin marearte.'
      },
      {
        areaId: 'especialidad',
        areaName: specialty.name,
        weightPercentage: 25,
        currentScorePercent: especialidadScore,
        targetScorePercent: 78,
        questionsGap: Math.max(0, Math.ceil((78 - especialidadScore) / 7)),
        status: especialidadScore >= 75 ? 'SEGURO' : especialidadScore >= 55 ? 'ALERTA' : 'CRITICO',
        recommendedMissionDay: 19,
        recommendedAction: 'Domina los 4 Momentos Metodológicos del MESCP (Práctica, Teoría, Valoración y Producción).'
      }
    ];

    // Probabilidad estimada
    const probability = Math.min(96, Math.max(15, Math.round(100 - (netGap * 4.2))));

    return {
      specialty,
      currentOverallScore,
      cutoffScore: cutoff,
      netGap,
      admissionProbability: probability,
      areas,
      urgentPriorityArea: 'Ley 070 Avelino Siñani y Realidad Nacional'
    };
  }

  /**
   * Obtiene preguntas oficiales para el simulador
   */
  public static getOfficialQuestions(): ReadonlyArray<ESFMQuestion> {
    return ESFM_OFFICIAL_QUESTIONS;
  }
}
