import { BolivianDepartment } from './admissions';

export interface UserProfile {
  readonly id: string;
  readonly fullName: string;
  readonly phoneE164: string; // ej: "+591 71234567"
  readonly department: BolivianDepartment;
  readonly highSchoolName?: string;
  readonly graduationYear?: number;
  readonly targetCategory: 'UNIVERSIDAD_PUBLICA' | 'NORMAL_DOCENTE' | 'SISTEMA_POLICIAL' | 'INSTITUTO_MILITAR';
  readonly targetInstitutionId: string;
  readonly targetCareerId: string;
  readonly avatarInitials: string;
  readonly studyStreakDays: number;
  readonly totalExamsCompleted: number;
  readonly createdAt: string;
  // Identidad pública para competencias (opcional para no romper perfiles ya guardados)
  readonly nickname?: string;
  readonly avatarEmoji?: string;
  readonly city?: string;
  readonly showSchoolInRanking?: boolean;
}

/** Avatares disponibles para la Arena Competitiva (sin fotos para proteger a menores de edad). */
export const COMPETITIVE_AVATAR_OPTIONS: ReadonlyArray<string> = [
  '🦅', '🦙', '🐆', '🐺', '🦉', '🐉',
  '🦁', '🐯', '🦊', '🐼', '🚀', '⚡',
  '🔥', '🎯', '🧠', '📚', '🏔️', '⭐'
];

export const NICKNAME_MIN_LENGTH = 3;
export const NICKNAME_MAX_LENGTH = 18;

export const DEFAULT_USER_PROFILE: UserProfile = {
  id: 'usr-default-01',
  fullName: 'Gabriel Mamani Flores',
  phoneE164: '+591 71234567',
  department: 'LA_PAZ',
  highSchoolName: 'Colegio San Calixto (La Paz)',
  graduationYear: 2024,
  targetCategory: 'UNIVERSIDAD_PUBLICA',
  targetInstitutionId: 'umsa-la-paz',
  targetCareerId: 'umsa-medicina',
  avatarInitials: 'GM',
  studyStreakDays: 5,
  totalExamsCompleted: 4,
  createdAt: new Date().toISOString(),
  nickname: '',
  avatarEmoji: '🦅',
  city: 'La Paz',
  showSchoolInRanking: true
};
