import { apiFetchClientData } from '@/lib/api/express.client';
import type { CreateOrderInput, Order, OrderListResponse, SnapTokenResponse } from '../types/order.types';

export async function ApiCreateOrder(data: CreateOrderInput): Promise<Order> {
  return apiFetchClientData<Order>('/api/orders', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function ApiGetOrder(orderId: string): Promise<Order> {
  return apiFetchClientData<Order>(`/api/orders/${orderId}`, {
    method: 'GET',
  });
}

export async function ApiGetMyOrders(params?: { status?: string; page?: number }): Promise<OrderListResponse> {
  const searchParams = new URLSearchParams();
  if (params?.status) searchParams.set('status', params.status);
  if (params?.page) searchParams.set('page', String(params.page));
  const qs = searchParams.toString();
  return apiFetchClientData<OrderListResponse>(`/api/orders${qs ? `?${qs}` : ''}`, {
    method: 'GET',
  });
}

export async function ApiCreateSnapToken(orderId: string): Promise<SnapTokenResponse> {
  return apiFetchClientData<SnapTokenResponse>('/api/payment/snap-token', {
    method: 'POST',
    body: JSON.stringify({ orderId }),
  });
}
