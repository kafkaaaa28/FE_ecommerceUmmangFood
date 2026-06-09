import { NextRequest } from 'next/server';
import axios from 'axios';
import { getToken } from 'next-auth/jwt';
import { toRouteError, toRouteResponse } from '@/lib/api/route-response';
const apiUrl = process.env.API_URL;

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get('query');
    const token = await getToken({
      req,
      secret: process.env.BETTER_AUTH_SECRET,
    });
    if (!query || query.trim().length < 3) {
      return toRouteError('Query minimal 3 karakter', { status: 400, code: 'INVALID_QUERY' });
    }

    const res = await axios.get(`${apiUrl}/products/search-catalog`, {
      headers: {
        Authorization: `Bearer ${token?.accessToken}`,
      },
      params: {
        keyword: query.trim(),
        limit: 5,
      },
    });

    return toRouteResponse({
      ok: true,
      status: 200,
      data: res.data,
    });
  } catch (error: any) {
    console.error('SEARCH PRODUCTS ERROR:', error?.response?.data || error);

    const status = error?.response?.status || 500;
    const message = error?.response?.data?.message || error?.response?.data?.error || 'Gagal mengambil data produk';

    return toRouteError(message, { status });
  }
}
