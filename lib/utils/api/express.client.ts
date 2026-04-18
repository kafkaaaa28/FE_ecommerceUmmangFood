const apiUrl = process.env.NEXT_PUBLIC_AUTH_API_URL;

if (!apiUrl) {
  throw new Error('API_URL environment variable is not defined');
}

type ApiFetchOptions = RequestInit & {
  token?: string;
};

export async function apiFetch(path: string, options?: ApiFetchOptions) {
  const headers = new Headers(options?.headers);

  headers.set('Content-Type', 'application/json');

  if (options?.token) {
    headers.set('Authorization', `Bearer ${options.token}`);
  }
  const response = await fetch(`${apiUrl}${path}`, {
    ...options,
    headers,
    cache: 'no-store',
  });
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw {
      status: response.status,
      code: data?.code ?? null,
      message: data?.message ?? 'API request failed',
    };
  }

  return {
    ok: response.ok,
    status: response.status,
    data,
  };
}
