const apiUrl = process.env.API_URL;
if (!apiUrl) {
  throw new Error('API_URL environment variable is not defined');
}
export async function apiFetch(path: string, init?: RequestInit, accessToken?: string) {
  const headers = new Headers(init?.headers);

  if (accessToken) {
    headers.set('Authorization', `Bearer ${accessToken}`);
  }

  headers.set('Content-Type', 'application/json');

  const response = await fetch(`${apiUrl}${path}`, {
    ...init,
    headers,
    cache: 'no-store',
  });

  return response.json();
}
