import { NextRequest } from 'next/server';
import { apiFetchwithAuth } from '@/lib/api/express.server';
import { toRouteError, toRouteResponse } from '@/lib/api/route-response';

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const query = new URLSearchParams();
    const status = searchParams.get('status');
    const page = searchParams.get('page');
    const search = searchParams.get('search');
    if (status) query.set('status', status);
    if (page) query.set('page', page);
    if (search) query.set('search', search);
    const queryString = query.toString();
    const result = await apiFetchwithAuth(`/seller/orders${queryString ? `?${queryString}` : ''}`, {
      method: 'GET',
    });
    return toRouteResponse(result);
  } catch (error) {
    console.error('GET /api/seller/orders error:', error);
    return toRouteError('Gagal mengambil daftar pesanan');
  }
}
