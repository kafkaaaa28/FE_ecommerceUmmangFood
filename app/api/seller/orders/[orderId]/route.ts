import { NextRequest } from 'next/server';
import { apiFetchwithAuth } from '@/lib/api/express.server';
import { toRouteError, toRouteResponse } from '@/lib/api/route-response';

export async function GET(req: NextRequest, { params }: { params: Promise<{ orderId: string }> }) {
  try {
    const { orderId } = await params;
    const result = await apiFetchwithAuth(`/seller/orders/${orderId}`, {
      method: 'GET',
    });
    return toRouteResponse(result);
  } catch (error) {
    console.error('GET /api/seller/orders/[orderId] error:', error);
    return toRouteError('Gagal mengambil detail pesanan');
  }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ orderId: string }> }) {
  try {
    const { orderId } = await params;
    const body = await req.json();
    const result = await apiFetchwithAuth(`/seller/orders/${orderId}/status`, {
      method: 'PATCH',
      body: JSON.stringify(body),
    });
    return toRouteResponse(result);
  } catch (error) {
    console.error('PATCH /api/seller/orders/[orderId] error:', error);
    return toRouteError('Gagal memperbarui status pesanan');
  }
}