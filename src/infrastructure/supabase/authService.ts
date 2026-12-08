import { supabaseWrapper } from './supabaseClient';
import { AuthenticatedUser, AuthActionResult, PlanCode, PlanStatus, UserRole } from '../../types/auth';

const LOCAL_AUTH_STORAGE_KEY = 'selah_local_auth_session_v1';
const PRIMARY_ADMIN_EMAIL = 'amparo.lafuente.ayala@gmail.com';

function isPrimaryAdminEmail(email?: string | null): boolean {
  return (email || '').trim().toLowerCase() === PRIMARY_ADMIN_EMAIL;
}

interface ProfileRow {
  readonly id: string;
  readonly correo_electronico: string;
  readonly nombre_completo: string;
  readonly rol: UserRole;
  readonly codigo_plan: PlanCode;
  readonly estado_plan: PlanStatus;
  readonly plan_vence_en: string | null;
  readonly url_avatar: string | null;
  readonly diagnostico_gratis_usado?: boolean | null;
  readonly prueba_dia_1_inicio?: string | null;
  readonly prueba_dia_1_carrera_id?: string | null;
}

function mapProfileRowToUser(row: ProfileRow): AuthenticatedUser {
  const isPrimaryAdmin = isPrimaryAdminEmail(row.correo_electronico);
  return {
    id: row.id,
    email: row.correo_electronico,
    fullName: row.nombre_completo || row.correo_electronico.split('@')[0] || 'Postulante',
    role: isPrimaryAdmin ? 'ADMIN' : row.rol || 'ESTUDIANTE',
    planCode: isPrimaryAdmin ? 'PASE_FEBRERO_79' : row.codigo_plan || 'GRATIS',
    planStatus: isPrimaryAdmin ? 'ACTIVA' : row.estado_plan || 'ACTIVA',
    planExpiresAt: row.plan_vence_en ?? null,
    avatarUrl: row.url_avatar ?? undefined,
    isLocalSession: false,
    diagnosticoGratisUsado: Boolean(row.diagnostico_gratis_usado),
    pruebaDia1Inicio: row.prueba_dia_1_inicio ?? null,
    pruebaDia1CarreraId: row.prueba_dia_1_carrera_id ?? null
  };
}

function readLocalSession(): AuthenticatedUser | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(LOCAL_AUTH_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthenticatedUser;
  } catch {
    return null;
  }
}

function writeLocalSession(user: AuthenticatedUser | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (!user) {
      localStorage.removeItem(LOCAL_AUTH_STORAGE_KEY);
    } else {
      localStorage.setItem(LOCAL_AUTH_STORAGE_KEY, JSON.stringify(user));
    }
  } catch {
    // ignore storage errors
  }
}

/**
 * Wrapper agnóstico de autenticación (Correo + Contraseña y Google OAuth).
 * Usa Supabase Auth cuando está configurado y ofrece degradación segura en entorno local.
 */
export const AuthService = {
  isCloudAuthConfigured(): boolean {
    return supabaseWrapper.hasActiveConnection();
  },

  async fetchOrBuildProfile(
    userId: string,
    fallbackEmail: string,
    fallbackName?: string,
    fallbackAvatar?: string
  ): Promise<AuthenticatedUser> {
    const client = supabaseWrapper.getClient();
    if (!client) {
      return {
        id: userId,
        email: fallbackEmail,
        fullName: fallbackName || fallbackEmail.split('@')[0] || 'Postulante',
        role: 'ESTUDIANTE',
        planCode: 'GRATIS',
        planStatus: 'ACTIVA',
        planExpiresAt: null,
        avatarUrl: fallbackAvatar,
        isLocalSession: true
      };
    }

    const { data, error } = await client
      .from('cuentas_usuario')
      .select(
        'id, correo_electronico, nombre_completo, rol, codigo_plan, estado_plan, plan_vence_en, url_avatar, diagnostico_gratis_usado, prueba_dia_1_inicio, prueba_dia_1_carrera_id'
      )
      .eq('id', userId)
      .maybeSingle();

    if (!error && data) {
      return mapProfileRowToUser(data as ProfileRow);
    }

    // Fallback seguro si el trigger aún no creó la fila o la migración no se ejecutó todavía
    const isPrimaryAdmin = isPrimaryAdminEmail(fallbackEmail);
    return {
      id: userId,
      email: fallbackEmail,
      fullName: fallbackName || fallbackEmail.split('@')[0] || 'Postulante',
      role: isPrimaryAdmin ? 'ADMIN' : 'ESTUDIANTE',
      planCode: isPrimaryAdmin ? 'PASE_FEBRERO_79' : 'GRATIS',
      planStatus: 'ACTIVA',
      planExpiresAt: null,
      avatarUrl: fallbackAvatar,
      isLocalSession: false
    };
  },

  async getCurrentUser(): Promise<AuthenticatedUser | null> {
    const client = supabaseWrapper.getClient();
    if (!client) {
      return readLocalSession();
    }

    const { data, error } = await client.auth.getUser();
    if (error || !data?.user) {
      return readLocalSession();
    }

    const u = data.user;
    return this.fetchOrBuildProfile(
      u.id,
      u.email || '',
      (u.user_metadata?.full_name as string) || (u.user_metadata?.name as string) || undefined,
      (u.user_metadata?.avatar_url as string) || undefined
    );
  },

  onAuthStateChange(
    callback: (user: AuthenticatedUser | null) => void,
    onPasswordRecovery?: () => void
  ): () => void {
    const client = supabaseWrapper.getClient();
    if (!client) {
      return () => undefined;
    }

    const { data } = client.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY') {
        onPasswordRecovery?.();
      }
      if (!session?.user) {
        callback(readLocalSession());
        return;
      }
      const u = session.user;
      this.fetchOrBuildProfile(
        u.id,
        u.email || '',
        (u.user_metadata?.full_name as string) || (u.user_metadata?.name as string) || undefined,
        (u.user_metadata?.avatar_url as string) || undefined
      ).then(callback);
    });

    return () => {
      data.subscription.unsubscribe();
    };
  },

  async signInWithEmail(email: string, password: string): Promise<AuthActionResult> {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      return { ok: false, message: 'Ingresa tu correo y contraseña.' };
    }

    const client = supabaseWrapper.getClient();
    if (!client) {
      return {
        ok: false,
        message: 'Supabase no está configurado en este navegador. Configúralo en Ajustes o usa el acceso local de prueba.'
      };
    }

    const { data, error } = await client.auth.signInWithPassword({
      email: cleanEmail,
      password
    });

    if (error || !data.user) {
      return {
        ok: false,
        message:
          error?.message === 'Invalid login credentials'
            ? 'Correo o contraseña incorrectos.'
            : error?.message || 'No se pudo iniciar sesión.'
      };
    }

    writeLocalSession(null);
    const profile = await this.fetchOrBuildProfile(
      data.user.id,
      data.user.email || cleanEmail,
      (data.user.user_metadata?.full_name as string) || undefined
    );

    return { ok: true, user: profile };
  },

  async signUpWithEmail(params: {
    readonly email: string;
    readonly password: string;
    readonly fullName: string;
  }): Promise<AuthActionResult> {
    const cleanEmail = params.email.trim().toLowerCase();
    const cleanName = params.fullName.trim();

    if (!cleanName || cleanName.length < 3) {
      return { ok: false, message: 'Ingresa tu nombre completo (mínimo 3 caracteres).' };
    }
    if (!cleanEmail.includes('@')) {
      return { ok: false, message: 'Ingresa un correo electrónico válido.' };
    }
    if (params.password.length < 6) {
      return { ok: false, message: 'La contraseña debe tener al menos 6 caracteres.' };
    }

    const client = supabaseWrapper.getClient();
    if (!client) {
      return {
        ok: false,
        message: 'Supabase no está configurado en este navegador. Configúralo en Ajustes o usa el acceso local de prueba.'
      };
    }

    const { data, error } = await client.auth.signUp({
      email: cleanEmail,
      password: params.password,
      options: {
        data: { full_name: cleanName },
        emailRedirectTo: typeof window !== 'undefined' ? window.location.origin : undefined
      }
    });

    if (error) {
      return { ok: false, message: error.message || 'No se pudo crear la cuenta.' };
    }

    if (data.user && !data.session) {
      return {
        ok: true,
        requiresEmailConfirmation: true,
        message: '¡Cuenta creada! Revisa tu bandeja de entrada (o spam) para confirmar tu correo e ingresar.'
      };
    }

    if (data.user) {
      writeLocalSession(null);
      const profile = await this.fetchOrBuildProfile(data.user.id, cleanEmail, cleanName);
      return { ok: true, user: profile };
    }

    return { ok: false, message: 'No se pudo completar el registro.' };
  },

  async signInWithGoogle(): Promise<AuthActionResult> {
    const client = supabaseWrapper.getClient();
    if (!client) {
      return {
        ok: false,
        message: 'No pudimos conectar con el servicio de acceso en este momento. Recarga la página e intenta nuevamente.'
      };
    }

    const { error } = await client.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: typeof window !== 'undefined' ? window.location.origin : undefined,
        queryParams: {
          access_type: 'offline',
          prompt: 'select_account'
        }
      }
    });

    if (error) {
      return { ok: false, message: error.message || 'No se pudo conectar con Google.' };
    }

    return { ok: true };
  },

  async resetPassword(email: string): Promise<AuthActionResult> {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail.includes('@')) {
      return { ok: false, message: 'Escribe tu correo para enviarte el enlace de recuperación.' };
    }

    const client = supabaseWrapper.getClient();
    if (!client) {
      return { ok: false, message: 'Supabase no está configurado.' };
    }

    const { error } = await client.auth.resetPasswordForEmail(cleanEmail, {
      redirectTo: typeof window !== 'undefined' ? window.location.origin : undefined
    });

    if (error) {
      return { ok: false, message: error.message };
    }

    return {
      ok: true,
      message: 'Te enviamos un enlace de recuperación a tu correo electrónico.'
    };
  },

  async updatePassword(newPassword: string): Promise<AuthActionResult> {
    if (!newPassword || newPassword.length < 6) {
      return { ok: false, message: 'La nueva contraseña debe tener al menos 6 caracteres.' };
    }
    const client = supabaseWrapper.getClient();
    if (!client) {
      return { ok: false, message: 'Supabase no está configurado en este navegador.' };
    }

    const { error } = await client.auth.updateUser({ password: newPassword });
    if (error) {
      return { ok: false, message: error.message || 'No se pudo actualizar la contraseña.' };
    }
    return {
      ok: true,
      message: '¡Contraseña actualizada correctamente! Ya puedes continuar estudiando.'
    };
  },

  async markFreeDiagnosticStarted(
    user: AuthenticatedUser,
    careerId: string
  ): Promise<AuthenticatedUser> {
    const nowIso = new Date().toISOString();
    const updatedUser: AuthenticatedUser = {
      ...user,
      diagnosticoGratisUsado: true,
      pruebaDia1Inicio: user.pruebaDia1Inicio || nowIso,
      pruebaDia1CarreraId: user.pruebaDia1CarreraId || careerId
    };

    if (user.isLocalSession) {
      writeLocalSession(updatedUser);
      return updatedUser;
    }

    const client = supabaseWrapper.getClient();
    if (client) {
      await client
        .from('cuentas_usuario')
        .update({
          diagnostico_gratis_usado: true,
          prueba_dia_1_inicio: updatedUser.pruebaDia1Inicio,
          prueba_dia_1_carrera_id: updatedUser.pruebaDia1CarreraId,
          fecha_actualizacion: nowIso
        })
        .eq('id', user.id);
    }

    return updatedUser;
  },

  async signOut(): Promise<void> {
    writeLocalSession(null);
    const client = supabaseWrapper.getClient();
    if (client) {
      await client.auth.signOut();
    }
  },

  /**
   * Sesión local de demostración/pruebas (solo si el usuario elige probar roles en modo offline).
   */
  signInLocalDemo(role: UserRole, planCode: PlanCode = 'GRATIS'): AuthenticatedUser {
    const labelMap: Record<UserRole, string> = {
      ESTUDIANTE: 'Postulante Demo',
      REVISOR: 'Lic. Revisor Académico',
      ADMIN: 'Administrador proyectoedu.cloud'
    };
    const user: AuthenticatedUser = {
      id: `local-${role.toLowerCase()}-01`,
      email: `${role.toLowerCase()}@proyectoedu.cloud`,
      fullName: labelMap[role],
      role,
      planCode,
      planStatus: 'ACTIVA',
      planExpiresAt: planCode === 'PASE_FEBRERO_79' ? '2027-02-28T23:59:59-04:00' : null,
      isLocalSession: true
    };
    writeLocalSession(user);
    return user;
  },

  updateLocalDemoPlan(planCode: PlanCode, expiresAt: string | null): AuthenticatedUser | null {
    const current = readLocalSession();
    if (!current) return null;
    const updated: AuthenticatedUser = {
      ...current,
      planCode,
      planStatus: 'ACTIVA',
      planExpiresAt: expiresAt
    };
    writeLocalSession(updated);
    return updated;
  }
};
