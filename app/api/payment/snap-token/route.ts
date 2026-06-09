import { NextRequest } from 'next/server';
import { apiFetchwithAuth } from '@/lib/api/express.server';
import { toRouteError, toRouteResponse } from '@/lib/api/route-response';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await apiFetchwithAuth('/payment/snap-token', {
      method: 'POST',
      body: JSON.stringify(body),
    });
    return toRouteResponse(result);
  } catch (error) {
    console.error('POST /api/payment/snap-token error:', error);
    return toRouteError('Gagal membuat pembayaran');
  }
}
