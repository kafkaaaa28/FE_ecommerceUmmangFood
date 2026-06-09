import { NextRequest } from 'next/server';
import { apiFetchwithAuth } from '@/lib/api/express.server';
import { toRouteError, toRouteResponse } from '@/lib/api/route-response';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await apiFetchwithAuth('/orders', {
      method: 'POST',
      body: JSON.stringify(body),
    });
    return toRouteResponse(result);
  } catch (error) {
    console.error('POST /api/orders error:', error);
    return toRouteError('Gagal membuat pesanan');
  }
}

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const query = new URLSearchParams();
    const status = searchParams.get('status');
    const page = searchParams.get('page');
    if (status) query.set('status', status);
    if (page) query.set('page', page);
    const queryString = query.toString();
    const result = await apiFetchwithAuth(`/orders${queryString ? `?${queryString}` : ''}`, {
      method: 'GET',
    });
    return toRouteResponse(result);
  } catch (error) {
    console.error('GET /api/orders error:', error);
    return toRouteError('Gagal mengambil daftar pesanan');
  }
}
