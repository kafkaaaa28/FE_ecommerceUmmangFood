import { apiFetchClient } from '@/lib/api/express.client';
import { UserByIdResponse } from '../types';

export async function getUserById(id: string): Promise<UserByIdResponse> {
  const response = await apiFetchClient(`/api/user/me/${id}`, {
    method: 'GET',
  });
  return response.data.data as UserByIdResponse;
}

export async function updateProfile(name: string) {
  const response = await apiFetchClient('/api/user/me', {
    method: 'PUT',
    body: JSON.stringify({ name }),
  });

  return response;
}
export async function uploadProfileUser(file: File) {
  const formData = new FormData();
  formData.append('avatar', file);
  const response = await apiFetchClient('/api/user/image', {
    method: 'PATCH',
    body: formData,
  });
  return response;
}
export async function requestOtpPhone(phone: string) {
  const response = await apiFetchClient('/api/user/request-otp-phone', {
    method: 'POST',
    body: JSON.stringify({ phone }),
  });
  return response;
}
export async function VerifyOtpPhone(phone: string, otp: string) {
  const response = await apiFetchClient('/api/user/verify-otp-phone', {
    method: 'POST',
    body: JSON.stringify({ phone, otp }),
  });
  return response;
}
export async function deletePhoneUser(phone: string) {
  const response = await apiFetchClient('/api/user/delete-phone', {
    method: 'PUT',
    body: JSON.stringify({ phone }),
  });
  return response;
}
