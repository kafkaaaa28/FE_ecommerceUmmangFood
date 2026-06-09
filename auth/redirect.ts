export const DEFAULT_AUTH_CALLBACK_URL = '/auth-redirect';

export function getRoleLandingPath(role?: string | null) {
  if (role === 'SELLER') {
    return '/seller';
  }

  return '/';
}
