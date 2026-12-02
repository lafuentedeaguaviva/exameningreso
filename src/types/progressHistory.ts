export type ProgressActivityType =
  | 'SIMULACRO'
  | 'DIAGNOSTICO'
  | 'REVANCHA'
  | 'SPRINT'
  | 'ARENA';

export type ProgressDateRange = '7D' | '30D' | 'ALL';

export type ProgressSyncStatus = 'SYNCED' | 'LOCAL_PENDING';

export interface ProgressHistoryEntry {
  readonly id: string;
  readonly careerId: string;
  readonly institutionId?: string | null;
  readonly activityType: ProgressActivityType;
  readonly scorePct: number;
  readonly cutoffScore?: number | null;
  readonly correctAnswers: number;
  readonly totalQuestions: number;
  readonly durationSeconds: number;
  readonly subjectBreakdown: Readonly<Record<string, number>>;
  readonly notes?: string | null;
  readonly recordedAt: string; // ISO 8601
  readonly syncStatus: ProgressSyncStatus;
}

export interface RecordProgressInput {
  readonly careerId: string;
  readonly institutionId?: string | null;
  readonly activityType: ProgressActivityType;
  readonly scorePct: number;
  readonly cutoffScore?: number | null;
  readonly correctAnswers: number;
  readonly totalQuestions: number;
  readonly durationSeconds: number;
  readonly subjectBreakdown?: Readonly<Record<string, number>>;
  readonly notes?: string | null;
  readonly recordedAt?: string;
}

export interface SubjectProgressDelta {
  readonly subjectName: string;
  readonly firstPct: number;
  readonly latestPct: number;
  readonly deltaPct: number;
  readonly sessionsCount: number;
}

export interface ProgressImprovementSummary {
  readonly totalSessions: number;
  readonly firstScore: number | null;
  readonly latestScore: number | null;
  readonly deltaPts: number;
  readonly bestScore: number | null;
  readonly recent7dAverage: number | null;
  readonly cutoffScore: number;
  readonly distanceToCutoff: number | null;
  readonly availableSubjects: ReadonlyArray<string>;
  readonly subjectDeltas: ReadonlyArray<SubjectProgressDelta>;
  readonly topImprovedSubject: SubjectProgressDelta | null;
}

export interface ProgressFetchResult {
  readonly entries: ReadonlyArray<ProgressHistoryEntry>;
  readonly source: 'SUPABASE' | 'LOCAL_CACHE';
  readonly syncedPendingCount: number;
  readonly errorMessage?: string;
}
