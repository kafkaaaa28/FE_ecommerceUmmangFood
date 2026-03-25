import { auth } from '@/auth/auth.config';
import { apiFetch } from '@/lib/express.server';
export async function apiFetchWithAuth(path: string, init?: RequestInit) {
  const session = await auth();
  console.log('session with', session);
  if (!session?.accessToken) {
    return {
      ok: false,
      status: 401,
      data: null,
    };
  }
  return apiFetch(path, init, session?.accessToken);
}
