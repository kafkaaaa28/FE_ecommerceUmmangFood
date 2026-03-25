const AUTH_API = process.env.API_URL!;

export async function verifyOtp(email: string, otp: string) {
  const res = await fetch(`${AUTH_API}/auth/verify-otp`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, otp }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data;
}
