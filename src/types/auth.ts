export type UserRole = 'ESTUDIANTE' | 'REVISOR' | 'ADMIN';

export type PlanCode = 'GRATIS' | 'MENSUAL_35' | 'PASE_FEBRERO_79';

export type PlanStatus = 'ACTIVA' | 'PENDIENTE_PAGO' | 'VENCIDA';

export interface AuthenticatedUser {
  readonly id: string;
  readonly email: string;
  readonly fullName: string;
  readonly role: UserRole;
  readonly planCode: PlanCode;
  readonly planStatus: PlanStatus;
  readonly planExpiresAt: string | null;
  readonly avatarUrl?: string;
  readonly isLocalSession?: boolean;
  readonly diagnosticoGratisUsado?: boolean;
  readonly pruebaDia1Inicio?: string | null;
  readonly pruebaDia1CarreraId?: string | null;
}

export interface AuthActionResult {
  readonly ok: boolean;
  readonly user?: AuthenticatedUser | null;
  readonly message?: string;
  readonly requiresEmailConfirmation?: boolean;
}
