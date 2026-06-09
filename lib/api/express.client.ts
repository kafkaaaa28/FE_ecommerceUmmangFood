const apiUrl = process.env.NEXT_PUBLIC_AUTH_API_URL;

if (!apiUrl) {
  throw new Error('API_URL environment variable is not defined');
}

type ApiFetchOptions = RequestInit & {
  token?: string;
};

type ApiRouteEnvelope = {
  ok?: boolean;
  status?: number;
  data?: unknown;
  shouldAutoLogout?: boolean;
  code?: string | null;
  message?: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function getErrorMessage(payload: unknown, fallbackMessage: string): string {
  if (!isRecord(payload)) {
    return fallbackMessage;
  }

  if (typeof payload.message === 'string' && payload.message.trim()) {
    return payload.message;
  }

  if ('data' in payload) {
    return getErrorMessage(payload.data, fallbackMessage);
  }

  return fallbackMessage;
}

function getErrorCode(payload: unknown): string | null {
  if (!isRecord(payload)) {
    return null;
  }

  if (typeof payload.code === 'string') {
    return payload.code;
  }

  if ('data' in payload) {
    return getErrorCode(payload.data);
  }

  return null;
}

function getShouldAutoLogout(payload: unknown): boolean {
  return isRecord(payload) && 'shouldAutoLogout' in payload && typeof payload.shouldAutoLogout === 'boolean' ? payload.shouldAutoLogout : false;
}

function isApiRouteEnvelope(payload: unknown): payload is ApiRouteEnvelope {
  return isRecord(payload) && 'ok' in payload && typeof payload.ok === 'boolean';
}

function buildClientError(payload: unknown, status: number) {
  const error = new Error(getErrorMessage(payload, 'Request failed')) as Error & {
    status?: number;
    code?: string | null;
    shouldAutoLogout?: boolean;
    data?: unknown;
  };

  error.status = status;
  error.code = getErrorCode(payload);
  error.shouldAutoLogout = getShouldAutoLogout(payload);
  error.data = payload;

  return error;
}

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
    throw buildClientError(data, response.status);
  }

  return {
    ok: response.ok,
    status: response.status,
    data,
  };
}

export async function apiFetchClient(path: string, init?: RequestInit) {
  const requestHeaders = new Headers(init?.headers);
  const isFormData = init?.body instanceof FormData;

  if (!isFormData && !requestHeaders.has('Content-Type')) {
    requestHeaders.set('Content-Type', 'application/json');
  }
  const response = await fetch(path, {
    ...init,
    headers: requestHeaders,
  });
  const data = await response.json().catch(() => null);

  if (isApiRouteEnvelope(data)) {
    if (!data.ok) {
      throw buildClientError(data, data.status ?? response.status);
    }

    return {
      ok: true,
      status: data.status ?? response.status,
      data: data.data,
      shouldAutoLogout: data.shouldAutoLogout ?? false,
    };
  }

  if (!response.ok) {
    throw buildClientError(data, response.status);
  }

  return {
    ok: true,
    status: response.status,
    data,
  };
}

export async function apiFetchClientData<TData = unknown>(path: string, init?: RequestInit): Promise<TData> {
  const response = await apiFetchClient(path, init);

  return response.data as TData;
}
