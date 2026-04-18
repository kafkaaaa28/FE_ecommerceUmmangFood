import { apiFetch } from '@/lib/utils/api/express.client';
import axios from 'axios';
import { CreateAddressSchema, UpdateAddressSchema } from '../schema/address.schema';
export async function ApiCreateAddress(data: CreateAddressSchema) {
  const response = await fetch('/api/user/address', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  if (!response.ok) {
    throw {
      status: response.status,
      code: result?.code ?? null,
      message: result?.message ?? 'Gagal Tambah alamat',
      shouldAutoLogout: result?.shouldAutoLogout ?? false,
    };
  }

  return result;
}

export const searchDestinations = async (query: string) => {
  const res = await axios.get('/api/user/address/search', {
    params: { query },
  });
  return res.data;
};
export const getAddresses = async (token: string) => {
  const response = await apiFetch(`/addresses/user`, {
    method: 'GET',
    token,
  });
  return response.data;
};
export const updateAddress = async (id: string, data: UpdateAddressSchema, token: string) => {
  const response = await apiFetch(`/addresses/${id}`, {
    method: 'PUT',
    token,
    body: JSON.stringify(data),
  });
  return response.data;
};

export const deleteAddress = async (id: string, token: string) => {
  const response = await apiFetch(`/addresses/${id}`, {
    method: 'DELETE',
    token,
  });
  return response.data;
};
