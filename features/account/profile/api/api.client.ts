import { apiFetch } from '@/lib/utils/api/express.client';

export async function getUserProfileClient() {
  const res = await fetch('/api/user/me');
  if (res.status === 401) return null;
  if (!res.ok) throw new Error('Failed to fetch user profile');
  return res.json();
}
export async function updateProfile(name: string) {
  const response = await fetch('/api/user/me', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });
  const data = await response.json();
  if (!response.ok) {
    return {
      status: response.status,
      code: data?.code ?? null,
      message: data?.message ?? 'Gagal Update Profile',
      shouldAutoLogout: data?.shouldAutoLogout ?? false,
    };
  }
  return data;
}
export async function uploadProfileUser(file: File) {
  const formData = new FormData();
  formData.append('avatar', file);
  const response = await fetch('/api/user/image', {
    method: 'PATCH',
    body: formData,
  });
  const data = await response.json();
  if (!response.ok) {
    return {
      status: response.status,
      code: data?.code ?? null,
      message: data?.message ?? 'Gagal upload avatar',
      shouldAutoLogout: data?.shouldAutoLogout ?? false,
    };
  }
  return data;
}
export async function requestOtpPhone(phone: string) {
  const response = await fetch('/api/user/request-otp-phone', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone }),
  });
  const data = await response.json();
  if (!response.ok) {
    return {
      status: response.status,
      code: data?.code ?? null,
      message: data?.message ?? 'Gagal request OTP phone',
      shouldAutoLogout: data?.shouldAutoLogout ?? false,
    };
  }

  return data;
}
export async function VerifyOtpPhone(phone: string, otp: string) {
  const response = await fetch('/api/user/verify-otp-phone', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone, otp }),
  });

  const data = await response.json();

  if (!response.ok) {
    return {
      status: response.status,
      code: data?.code ?? null,
      message: data?.message ?? 'Gagal request OTP phone',
      shouldAutoLogout: data?.shouldAutoLogout ?? false,
    };
  }

  return data;
}
export async function deletePhoneUser(phone: string, token?: string) {
  const response = await apiFetch('/user/delete-phone', {
    method: 'PUT',
    body: JSON.stringify({ phone }),
    token,
  });

  if (!response.ok) {
    return {
      status: response.status,
      code: response.data?.code ?? null,
      message: response.data?.message ?? 'Gagal request OTP phone',
      shouldAutoLogout: response.data?.shouldAutoLogout ?? false,
    };
  }

  return response;
}
