import { NextRequest } from 'next/server';
import { apiFetchwithAuth } from '@/lib/api/express.server';
import { toRouteError, toRouteResponse } from '@/lib/api/route-response';

export async function POST(req: NextRequest) {
  const body = await req.json();

  try {
    const result = await apiFetchwithAuth('/addresses/seller', {
      method: 'POST',
      body: JSON.stringify(body),
    });

    return toRouteResponse(result);
  } catch (error) {
    console.error('CREATE STORE ADDRESS ERROR:', error);
    return toRouteError('Terjadi kesalahan saat menyimpan alamat toko');
  }
}
export async function GET() {
  try {
    const result = await apiFetchwithAuth('/addresses/seller', {
      method: 'GET',
    });

    return toRouteResponse(result);
  } catch (error) {
    console.error('FETCH STORE ADDRESS ERROR:', error);
    return toRouteError('Terjadi kesalahan saat mengambil alamat toko');
  }
}
