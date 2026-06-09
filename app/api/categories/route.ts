import { NextRequest } from 'next/server';
import { apiFetchwithAuth } from '@/lib/api/express.server';
import { toRouteError, toRouteResponse } from '@/lib/api/route-response';

export async function POST(req: NextRequest) {
  const body = await req.json();
  try {
    const result = await apiFetchwithAuth('/products/categories', {
      method: 'POST',
      body: JSON.stringify(body),
    });
    if (!result.ok) {
      console.error('CREATE CATEGORY FAILED:', result);
    }
    return toRouteResponse(result);
  } catch (error: any) {
    console.error('CREATE CATEGORY ERROR:', error?.response?.data || error);
    return toRouteError('Terjadi kesalahan saat membuat kategori');
  }
}
export async function GET(req: NextRequest) {
  const result = await apiFetchwithAuth('/products/categories', {
    method: 'GET',
  });

  return toRouteResponse(result);
}
