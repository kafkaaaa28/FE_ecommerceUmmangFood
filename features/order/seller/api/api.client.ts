import { apiFetchClientData } from '@/lib/api/express.client';
import type { Order, OrderListResponse } from '../../types/order.types';

export async function ApiGetSellerOrders(params?: { status?: string; page?: number; search?: string }): Promise<OrderListResponse> {
  const searchParams = new URLSearchParams();
  if (params?.status) searchParams.set('status', params.status);
  if (params?.page) searchParams.set('page', String(params.page));
  if (params?.search) searchParams.set('search', params.search);
  const qs = searchParams.toString();
  return apiFetchClientData<OrderListResponse>(`/api/seller/orders${qs ? `?${qs}` : ''}`, {
    method: 'GET',
  });
}

export async function ApiGetSellerOrder(orderId: string): Promise<Order> {
  return apiFetchClientData<Order>(`/api/seller/orders/${orderId}`, {
    method: 'GET',
  });
}

export async function ApiUpdateOrderStatus(orderId: string, status: string): Promise<Order> {
  return apiFetchClientData<Order>(`/api/seller/orders/${orderId}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}
