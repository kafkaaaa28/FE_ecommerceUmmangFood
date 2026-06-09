import type { AppToken } from './auth.types';
import { clearAuthToken } from './auth.utils';

type RefreshResponse = {
  data?: {
    user?: AppToken['user'];
    accessToken?: string;
    refreshToken?: string;
    accessTokenExpiresInSeconds?: number;
    refreshTokenExpiresInSeconds?: number;
  };
  user?: AppToken['user'];
  accessToken?: string;
  refreshToken?: string;
  accessTokenExpiresInSeconds?: number;
  refreshTokenExpiresInSeconds?: number;
};

export async function refreshAccessToken(token: AppToken): Promise<AppToken> {
  if (!token.refreshToken) {
    return clearAuthToken(token, 'SessionExpired');
  }

  try {
    const response = await fetch(`${process.env.API_URL}/auth/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        refreshToken: token.refreshToken,
      }),
      cache: 'no-store',
    });
    const text = await response.text();

    if (!response.ok) {
      console.error('Refresh failed:', response.status, text);

      if (response.status === 401) {
        return clearAuthToken(token, 'SessionExpired');
      }

      return {
        ...token,
        accessToken: undefined,
        error: 'RefreshAccessTokenError',
      };
    }

    let result: RefreshResponse;
    try {
      result = JSON.parse(text) as RefreshResponse;
    } catch {
      console.error('Invalid refresh response JSON:', text);
      return {
        ...token,
        accessToken: undefined,
        error: 'RefreshAccessTokenError',
      };
    }

    const data = result.data ?? result;

    if (!data?.accessToken || !data.accessTokenExpiresInSeconds) {
      console.error('Invalid refresh payload:', result);
      return {
        ...token,
        accessToken: undefined,
        error: 'RefreshAccessTokenError',
      };
    }

    return {
      ...token,
      user: data.user ?? token.user,
      accessToken: data.accessToken,
      refreshToken: data.refreshToken ?? token.refreshToken,
      accessTokenExpiresAt: Date.now() + data.accessTokenExpiresInSeconds * 1000,
      refreshTokenExpiresAt: data.refreshTokenExpiresInSeconds ? Date.now() + data.refreshTokenExpiresInSeconds * 1000 : token.refreshTokenExpiresAt,
      error: undefined,
    };
  } catch (error) {
    console.error('Refresh access token exception:', error);
    return {
      ...token,
      accessToken: undefined,
      error: 'RefreshAccessTokenError',
    };
  }
}

const refreshQueue = new Map<string, Promise<AppToken>>();

export async function refreshAccessTokenOnce(token: AppToken): Promise<AppToken> {
  if (!token.refreshToken) {
    return clearAuthToken(token, 'SessionExpired');
  }

  const key = token.user?.id ?? token.refreshToken;
  const existing = refreshQueue.get(key);

  if (existing) {
    return existing;
  }

  const promise = refreshAccessToken(token).finally(() => {
    refreshQueue.delete(key);
  });

  refreshQueue.set(key, promise);
  return promise;
}
