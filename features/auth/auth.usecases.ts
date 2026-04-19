import { ok } from 'assert';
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
    redirectTo: callbackUrl,
  });

  return res;
}

export async function loginWithGoogle(callbackUrl?: string) {
  await signIn('google', {
    redirectTo: callbackUrl ?? '/',
  });
}

export async function logoutCurrent(token?: string) {
  const res = await Logout(token);
  console.log(res, `Logout response from backend`);

  if (!res.ok) {
    throw {
      status: res.status,
      code: res.code,
      message: res.message,
    };
  }

  const result = await signOut({
    redirect: false,
    callbackUrl: '/',
  });

  return {
    ok: res.ok,
    url: result?.url || '/',
  };
}
