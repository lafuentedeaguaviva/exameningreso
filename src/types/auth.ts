export type UserRole = 'ESTUDIANTE' | 'REVISOR' | 'ADMIN';

export type AppModuleId = 'INGRESO_UNIVERSITARIO' | 'CAMPAMENTOS';

export type PlanCode =
  | 'GRATIS'
  | 'MENSUAL_35'
  | 'PASE_FEBRERO_79'
  | 'CAMPAMENTO_4_SEMANAS_49'
  | 'CAMPAMENTO_VERANO_69'
  | 'CAMPAMENTO_HERMANOS_89'
  | 'COMBO_TOTAL_119';

export type PlanStatus = 'ACTIVA' | 'PENDIENTE_PAGO' | 'VENCIDA';

export interface ModuleEntitlement {
  readonly moduleId: AppModuleId;
  readonly planCode: PlanCode;
  readonly status: PlanStatus;
  readonly expiresAt: string | null;
}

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
  readonly moduleEntitlements?: ReadonlyArray<ModuleEntitlement>;
  readonly preferredModule?: AppModuleId;
}

export interface AuthActionResult {
  readonly ok: boolean;
  readonly user?: AuthenticatedUser | null;
  readonly message?: string;
  readonly requiresEmailConfirmation?: boolean;
}
