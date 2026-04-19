import type { GoogleExchangePayload } from '@/auth/auth.types';

const AUTH_API = process.env.API_URL!;
const INTERNAL_AUTH_TOKEN = process.env.AUTH_INTERNAL_TOKEN;

export async function verifyOtp(email: string, otp: string) {
  const res = await fetch(`${AUTH_API}/auth/verify-otp`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, otp }),
    cache: 'no-store',
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data;
}

export async function exchangeGoogleLogin(input: GoogleExchangePayload) {
  if (!INTERNAL_AUTH_TOKEN) {
    throw new Error('AUTH_INTERNAL_TOKEN is not defined');
  }

  const res = await fetch(`${AUTH_API}/auth/google/exchange`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-internal-token': INTERNAL_AUTH_TOKEN,
    },
    body: JSON.stringify(input),
    cache: 'no-store',
  });

  if (!res.ok) {
    const message = await res.text();
    throw new Error(`Google exchange failed: ${res.status} ${message}`);
  }

  return res.json();
}
