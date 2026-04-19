import { apiFetch } from '@/lib/utils/api/express.client';

export async function requestOtpApi(email: string) {
  const res = await apiFetch(`/auth/request-otp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });

  if (!res.ok) {
    throw {
      status: res.status,
      code: res.data?.code ?? null,
      message: res.data?.message ?? 'Gagal meminta OTP',
    };
  }

  return res.data;
}

export async function Logout(token?: string) {
  const res = await apiFetch('/auth/logout', {
    method: 'POST',
    token,
  });
  if (!res.ok) {
    throw {
      status: res.status,
      code: res.data?.code ?? null,
      message: res.data?.message ?? 'Gagal Logout',
    };
  }
  return res.data;
}
