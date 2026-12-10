import {
  UserProfile,
  DEFAULT_USER_PROFILE,
  NICKNAME_MIN_LENGTH,
  NICKNAME_MAX_LENGTH
} from '../../types/user';
import { getActiveScopeUserName, scopedUserKey } from './userSessionScope';

const USER_STORAGE_KEY = 'SELAH_USER_PROFILE_V1';

function buildInitialsFromName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'ES';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

/** Identidad pública que se muestra en rankings (nunca nombre real ni celular). */
export interface CompetitivePublicIdentity {
  readonly nickname: string;
  readonly avatarEmoji: string;
  readonly city: string;
  readonly highSchool: string;
  readonly hasCustomNickname: boolean;
}

const DEPARTMENT_LABELS: Record<string, string> = {
  LA_PAZ: 'La Paz',
  COCHABAMBA: 'Cochabamba',
  SANTA_CRUZ: 'Santa Cruz',
  ORURO: 'Oruro',
  CHUQUISACA: 'Sucre',
  POTOSI: 'Potosí',
  TARIJA: 'Tarija',
  BENI: 'Trinidad',
  PANDO: 'Cobija'
};

export class UserProfileService {
  public static getProfile(): UserProfile {
    const authName = getActiveScopeUserName();
    try {
      const saved = localStorage.getItem(scopedUserKey(USER_STORAGE_KEY));
      const base: UserProfile = saved
        ? { ...DEFAULT_USER_PROFILE, ...JSON.parse(saved) }
        : DEFAULT_USER_PROFILE;

      const isDefaultPlaceholder =
        !base.fullName?.trim() ||
        base.fullName.trim().toLowerCase() === DEFAULT_USER_PROFILE.fullName.toLowerCase();

      if (authName && (!saved || isDefaultPlaceholder)) {
        return {
          ...base,
          fullName: authName,
          avatarInitials: buildInitialsFromName(authName)
        };
      }
      return base;
    } catch {
      if (authName) {
        return {
          ...DEFAULT_USER_PROFILE,
          fullName: authName,
          avatarInitials: buildInitialsFromName(authName)
        };
      }
      return DEFAULT_USER_PROFILE;
    }
  }

  public static updateProfile(profile: UserProfile): void {
    try {
      localStorage.setItem(scopedUserKey(USER_STORAGE_KEY), JSON.stringify(profile));
    } catch {
      // ignore
    }
  }

  public static incrementExamsCompleted(): UserProfile {
    const current = this.getProfile();
    const updated: UserProfile = {
      ...current,
      totalExamsCompleted: current.totalExamsCompleted + 1,
      studyStreakDays: current.studyStreakDays + 1
    };
    this.updateProfile(updated);
    return updated;
  }

  /** Limpia el nick: sin espacios dobles, sin símbolos raros, longitud permitida. */
  public static sanitizeNickname(raw: string): string {
    return raw
      .replace(/[^\p{L}\p{N}_.\- ]/gu, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, NICKNAME_MAX_LENGTH);
  }

  public static validateNickname(raw: string): string | null {
    const clean = this.sanitizeNickname(raw);
    if (clean.length === 0) return null; // vacío = opcional
    if (clean.length < NICKNAME_MIN_LENGTH) {
      return `El nick debe tener al menos ${NICKNAME_MIN_LENGTH} caracteres.`;
    }
    return null;
  }

  public static getDepartmentCapital(department: string): string {
    return DEPARTMENT_LABELS[department] || department.replace('_', ' ');
  }

  public static buildCompetitiveIdentity(profile: UserProfile): CompetitivePublicIdentity {
    const cleanNick = this.sanitizeNickname(profile.nickname || '');
    const hasCustomNickname = cleanNick.length >= NICKNAME_MIN_LENGTH;
    const firstName = profile.fullName.trim().split(/\s+/)[0] || 'Postulante';
    const showSchool = profile.showSchoolInRanking !== false;

    return {
      nickname: hasCustomNickname ? cleanNick : `${firstName}${profile.avatarInitials.slice(-1)}`,
      avatarEmoji: profile.avatarEmoji || '🦅',
      city: (profile.city || '').trim() || this.getDepartmentCapital(profile.department),
      highSchool: showSchool ? (profile.highSchoolName || '').trim() : '',
      hasCustomNickname
    };
  }
}
