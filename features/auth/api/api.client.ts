const AUTH_API = process.env.NEXT_PUBLIC_AUTH_API_URL!;

export async function requestOtpApi(email: string) {
  const res = await fetch(`${AUTH_API}/auth/request-otp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
  if (!res.ok) throw new Error('Failed to request OTP');
  return res.json();
}

export async function Logout() {
  const res = await fetch('/api/auth/logout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  });
  console.log('response', res);
  if (!res.ok) throw new Error('Failed to request OTP phone');
  return res;
}
