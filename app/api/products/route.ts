import { NextRequest } from 'next/server';
import { apiFetchwithAuth } from '@/lib/api/express.server';
import { toRouteResponse } from '@/lib/api/route-response';

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = new URLSearchParams();

  const categoryId = searchParams.get('categoryId');
  const status = searchParams.get('status');

  if (categoryId) {
    query.set('categoryId', categoryId);
  }

  if (status) {
    query.set('status', status);
  }

  const queryString = query.toString();
  const result = await apiFetchwithAuth(`/products${queryString ? `?${queryString}` : ''}`, {
    method: 'GET',
  });

  return toRouteResponse(result);
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  const result = await apiFetchwithAuth('/products', {
    method: 'POST',
    body: JSON.stringify(body),
  });

  return toRouteResponse(result);
}
