import { describe, expect, it } from 'vitest';
import { AuthService } from './authService';

describe('AuthService security defaults', () => {
  it('never elevates any email to ADMIN client-side without a DB ADMIN row', async () => {
    const profile = await AuthService.fetchOrBuildProfile(
      'non-existent-user-id',
      'amparo.lafuente.ayala@gmail.com',
      'Admin Test'
    );

    expect(profile.role).toBe('ESTUDIANTE');
    expect(profile.planCode).toBe('GRATIS');
    expect(typeof profile.isLocalSession).toBe('boolean');
  });
});
