import { apiFetchClient } from '@/lib/api/express.client';
import axios from 'axios';
import { CreateAddressSchema, UpdateAddressSchema } from '../schema/address.schema';
export async function ApiCreateAddress(data: CreateAddressSchema) {
  const response = await apiFetchClient('/api/user/address', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  return response.data;
}

export const searchDestinations = async (query: string) => {
  const res = await axios.get('/api/user/address/search', {
    params: { query },
  });
  return res.data;
};
export const getAddresses = async () => {
  const response = await apiFetchClient(`/api/user/address`, {
    method: 'GET',
  });
  return response.data;
};
export const updateAddress = async (id: string, data: UpdateAddressSchema) => {
  const response = await apiFetchClient(`/api/user/address/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
  return response.data;
};

export const deleteAddress = async (id: string) => {
  const response = await apiFetchClient(`/api/user/address/${id}`, {
    method: 'DELETE',
  });
  return response.data;
};
