import { apiFetchwithAuth } from '@/lib/api/express.server';
export async function getUserProfile() {
  try {
    const response = await apiFetchwithAuth(`/user/me`, {
      method: 'GET',
    });
    if (response.status === 401 && response.data?.code === 'UNAUTHORIZED') {
      return {
        kind: 'guest' as const,
      };
    }
    if (!response.ok) {
      return {
        kind: 'error' as const,
        status: response.status,
        code: response.data?.code ?? null,
        message: response.data?.message ?? 'Gagal mengambil profile',
        shouldAutoLogout: response.status === 401,
      };
    }

    return { kind: 'success' as const, data: response.data.data };
  } catch (error) {
    console.error('Error fetching user profile:', error);
    return {
      kind: 'error' as const,
      status: 500,
      code: null,
      message: 'Internal error',
      shouldAutoLogout: false,
    };
  }
}
