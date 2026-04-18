const apiUrl = process.env.API_URL;
if (!apiUrl) {
  throw new Error('API_URL environment variable is not defined');
}
import { auth } from '@/auth/auth.config';

export async function apiFetchwithAuth(path: string, init?: RequestInit) {
  const headers = new Headers(init?.headers);
  const session = await auth();
  if (session) {
    headers.set('Authorization', `Bearer ${session.accessToken}`);
  }

  const isFormData = init?.body instanceof FormData;

  if (!isFormData && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(`${apiUrl}${path}`, {
    ...init,
    headers,
    cache: 'no-store',
  });
  const data = await response.json().catch(() => null);
  const shouldAutoLogout = (response.status === 403 && data?.code === 'ACCOUNT_UNAVAILABLE') || (response.status === 401 && (data?.code === 'SESSION_NOT_FOUND' || data?.code === 'INVALID_REFRESH_TOKEN'));

  return {
    ok: response.ok,
    status: response.status,
    data,
    shouldAutoLogout,
  };
}
