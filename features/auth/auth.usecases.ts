import { requestOtpApi, Logout } from './api/api.client';
import { signIn, signOut } from 'next-auth/react';
import { DEFAULT_AUTH_CALLBACK_URL } from '@/auth/redirect';

export async function requestOtp(email: string) {
  await requestOtpApi(email);
}

export async function loginWithOtp(email: string, otp: string, callbackUrl?: string) {
  const res = await signIn('credentials', {
    email,
    otp,
    redirect: false,
    redirectTo: callbackUrl,
  });

  return res;
}

export async function loginWithGoogle(callbackUrl?: string) {
  await signIn('google', {
    redirectTo: callbackUrl ?? DEFAULT_AUTH_CALLBACK_URL,
  });
}

export async function logoutCurrent() {
  let logoutError: string | null = null;

  try {
    const res = await Logout();

    if (!res.ok) {
      logoutError = (typeof res.data === 'object' && res.data !== null && 'message' in res.data ? String(res.data.message) : null) ?? 'Failed to log out';
    }
  } catch (error) {
    logoutError = error instanceof Error ? error.message : 'Failed to log out';
  }

  const result = await signOut({
    redirect: false,
    callbackUrl: '/',
  });

  return {
    ok: !logoutError,
    message: logoutError,
    url: result?.url || '/',
  };
}
