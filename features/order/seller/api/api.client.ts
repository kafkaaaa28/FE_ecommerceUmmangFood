import { apiFetchClientData } from '@/lib/api/express.client';
import type { OrderListResponse } from '../../types/order.types';

export async function ApiGetSellerOrders(params?: { status?: string; page?: number }): Promise<OrderListResponse> {
  const searchParams = new URLSearchParams();
  if (params?.status) searchParams.set('status', params.status);
  if (params?.page) searchParams.set('page', String(params.page));
  const qs = searchParams.toString();
  return apiFetchClientData<OrderListResponse>(`/api/seller/orders${qs ? `?${qs}` : ''}`, {
    method: 'GET',
  });
}
