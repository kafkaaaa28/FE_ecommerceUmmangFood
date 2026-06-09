const apiUrl = process.env.API_URL;
if (!apiUrl) {
  throw new Error('API_URL environment variable is not defined');
}
import { headers } from 'next/headers';
import { getToken } from 'next-auth/jwt';
type NextAuthRequest = NonNullable<Parameters<typeof getToken>[0]>['req'];
const API_PREFIX = '/api';

export async function apiFetchwithAuth(path: string, init?: RequestInit) {
  const requestHeaders = new Headers(init?.headers);

  const fullPath = path.startsWith('/') ? `${API_PREFIX}${path}` : `${API_PREFIX}/${path}`;

  const token = await getToken({
    req: {
      headers: Object.fromEntries((await headers()).entries()),
    } as NextAuthRequest,
    secret: process.env.BETTER_AUTH_SECRET,
  });
  if (!token?.accessToken) {
    return {
      ok: false,
      status: 401,
      data: {
        code: 'UNAUTHORIZED',
        message: 'Unauthorized',
      },
      shouldAutoLogout: true,
    };
  }
  if (token?.accessToken) {
    requestHeaders.set('Authorization', `Bearer ${token.accessToken}`);
  }

  const isFormData = init?.body instanceof FormData;

  if (!isFormData && !requestHeaders.has('Content-Type')) {
    requestHeaders.set('Content-Type', 'application/json');
  }

  const response = await fetch(`${apiUrl}${fullPath}`, {
    ...init,
    headers: requestHeaders,
    cache: 'no-store',
  });
  const data = await response.json().catch(() => null);
  const shouldAutoLogout = (response.status === 403 && data?.code === 'ACCOUNT_UNAVAILABLE') || (response.status === 401 && (data?.code === 'SESSION_NOT_FOUND' || data?.code === 'INVALID_REFRESH_TOKEN'));
  if (!response.ok) {
    return {
      ok: false,
      status: response.status,
      data: {
        code: data?.code || 'FETCH_FAILED',
        message: data?.message || 'Fetch request failed',
      },
      shouldAutoLogout,
    };
  }
  return {
    ok: response.ok,
    status: response.status,
    data,
    shouldAutoLogout,
  };
}

export async function apiFetchPublic(path: string, init?: RequestInit) {
  const requestHeaders = new Headers(init?.headers);

  const fullPath = path.startsWith('/') ? `${API_PREFIX}${path}` : `${API_PREFIX}/${path}`;

  const isFormData = init?.body instanceof FormData;

  if (!isFormData && !requestHeaders.has('Content-Type')) {
    requestHeaders.set('Content-Type', 'application/json');
  }

  const response = await fetch(`${apiUrl}${fullPath}`, {
    ...init,
    headers: requestHeaders,
    cache: 'no-store',
  });
  const data = await response.json().catch(() => null);

  return {
    ok: response.ok,
    status: response.status,
    data,
    shouldAutoLogout: false,
  };
}
