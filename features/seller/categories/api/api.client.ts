import { apiFetchClient } from '@/lib/api/express.client';
import { CreateCategoryData, ResponseCategory } from '../categories.types';
export async function ApiCreateCategory(data: CreateCategoryData): Promise<ResponseCategory> {
  const response = await apiFetchClient('/api/categories', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  return response.data;
}
export async function ApiGetCategories(): Promise<{ data: ResponseCategory[] }> {
  const response = await apiFetchClient('/api/categories', {
    method: 'GET',
  });
  return response.data;
}
export async function ApiUpdateCategory(id: string, data: CreateCategoryData): Promise<ResponseCategory> {
  const response = await apiFetchClient(`/api/categories/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
  return response.data;
}
export async function ApiDeleteCategory(id: string): Promise<void> {
  await apiFetchClient(`/api/categories/${id}`, {
    method: 'DELETE',
  });
}
