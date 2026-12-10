/**
 * Fuente única de verdad para el aislamiento de datos por Usuario + Carrera.
 * Garantiza que cada cuenta (y cada carrera dentro de la cuenta) mantenga su propio
 * diagnóstico, plan, actividades diarias, retos, trampas y avance sin mezclarse jamás.
 */

let activeScopeUserId: string | null = null;
let activeScopeUserName: string | null = null;

export function setActiveScopeUserId(userId: string | null): void {
  activeScopeUserId = userId ? userId.trim() : null;
}

export function getActiveScopeUserId(): string | null {
  return activeScopeUserId;
}

export function setActiveScopeUserName(fullName: string | null): void {
  const clean = (fullName || '').trim();
  activeScopeUserName = clean.length > 0 ? clean : null;
}

export function getActiveScopeUserName(): string | null {
  return activeScopeUserName;
}

export function getActiveCloudUserId(): string | null {
  if (!activeScopeUserId) return null;
  if (activeScopeUserId.startsWith('local-')) return null;
  if (!activeScopeUserId.includes('-')) return null;
  return activeScopeUserId;
}

export function scopedUserKey(baseKey: string): string {
  return `${baseKey}::${activeScopeUserId || 'guest'}`;
}

export function scopedUserCareerKey(baseKey: string, careerId: string): string {
  return `${baseKey}::${activeScopeUserId || 'guest'}::${careerId}`;
}
