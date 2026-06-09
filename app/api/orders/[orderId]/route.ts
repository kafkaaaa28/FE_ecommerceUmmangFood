import { NextRequest } from 'next/server';
import { apiFetchwithAuth } from '@/lib/api/express.server';
import { toRouteError, toRouteResponse } from '@/lib/api/route-response';

export async function GET(req: NextRequest, { params }: { params: Promise<{ orderId: string }> }) {
  try {
    const { orderId } = await params;
    const result = await apiFetchwithAuth(`/orders/${orderId}`, {
      method: 'GET',
    });
    return toRouteResponse(result);
  } catch (error) {
    console.error('GET /api/orders/[orderId] error:', error);
    return toRouteError('Gagal mengambil detail pesanan');
  }
}
