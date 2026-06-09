type RawApiResponse<data> = {
  ok: boolean;
  status: number;
  data: data | null;
  shouldAutoLogout?: boolean;
};

export type ApiState<data> = { type: 'success'; data: data } | { type: 'unauthenticated' } | { type: 'account_unavailable'; message: string } | { type: 'error'; message: string; status?: number; code?: string | null };

export function normalizeApiResponse<data>(response: RawApiResponse<data>, fallbackMessage = 'Terjadi kesalahan'): ApiState<data> {
  if (response.status === 401) {
    return { type: 'unauthenticated' };
  }

  if (response.status === 403 && (response.data as any)?.code === 'ACCOUNT_UNAVAILABLE') {
    return {
      type: 'account_unavailable',
      message: (response.data as any)?.message ?? 'Akun tidak tersedia',
    };
  }

  if (!response.ok) {
    return {
      type: 'error',
      message: (response.data as any)?.message ?? fallbackMessage,
      status: response.status,
      code: (response.data as any)?.code ?? null,
    };
  }

  return {
    type: 'success',
    data: response.data as data,
  };
}
export function getMutationErrorMessage(error: unknown, fallbackMessage: string) {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  if (error && typeof error === 'object' && 'message' in error && typeof error.message === 'string') {
    return error.message;
  }

  return fallbackMessage;
}
