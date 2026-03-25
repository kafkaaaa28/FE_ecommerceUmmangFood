import { requestOtpApi, Logout } from './api/api.client';
import { signIn, signOut } from 'next-auth/react';

export async function requestOtp(email: string) {
  await requestOtpApi(email);
}

export async function loginWithOtp(email: string, otp: string, callbackUrl?: string) {
  const res = await signIn('credentials', {
    email,
    otp,
    redirect: false,
    callbackUrl,
  });

  return res;
}

export async function logoutCurrent() {
  let backendError: Error | null = null;

  try {
    await Logout();
  } catch (error) {
    console.log(error);
    backendError = error instanceof Error ? error : new Error('Failed to logout');
  }

  const result = await signOut({
    redirect: false,
    callbackUrl: '/',
  });

  return {
    ok: !backendError,
    error: backendError,
    url: result?.url || '/',
  };
}
