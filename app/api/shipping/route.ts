import { NextRequest } from 'next/server';
import { apiFetchwithAuth } from '@/lib/api/express.server';
import { toRouteError, toRouteResponse } from '@/lib/api/route-response';

export async function POST(req: NextRequest) {
  const body = await req.json();
  try {
    const result = await apiFetchwithAuth('/shipping/cost', {
      method: 'POST',
      body: JSON.stringify(body),
    });
    if (!result.ok) {
      console.error('CREATE SHIPPING FAILED:', result);
    }
    return toRouteResponse(result);
  } catch (error: any) {
    console.error('CREATE SHIPPING ERROR:', error?.response?.data || error);
    return toRouteError('Terjadi kesalahan saat membuat pengiriman');
  }
}
