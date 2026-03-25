export async function getUserProfileClient() {
  const res = await fetch('/api/user/me');
  if (res.status === 401) return null;
  if (!res.ok) throw new Error('Failed to fetch user profile');
  return res.json();
}
export async function requestOtpPhone(phone: string) {
  const res = await fetch('/api/user/request-otp-phone', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone }),
  });
  if (!res.ok) throw new Error('Failed to request OTP phone');
  return res.json();
}
export async function VerifyOtpPhone(phone: string, otp: string) {
  const res = await fetch('/api/user/verify-otp-phone', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone, otp }),
  });

  if (!res.ok) throw new Error('Failed to Verify OTP phone');
  return res.json();
}
