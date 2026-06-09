import { NextRequest } from 'next/server';
import { apiFetchwithAuth } from '@/lib/api/express.server';
import { toRouteResponse } from '@/lib/api/route-response';

export async function GET(req: NextRequest) {
  const queryString = req.nextUrl.searchParams.toString();
  const result = await apiFetchwithAuth(`/products/stock-movements${queryString ? `?${queryString}` : ''}`, {
    method: 'GET',
  });

  return toRouteResponse(result);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const result = await apiFetchwithAuth('/products/stock-movements', {
    method: 'POST',
    body: JSON.stringify(body),
  });

  return toRouteResponse(result);
}
