import { NextRequest } from 'next/server';
import { apiFetchwithAuth } from '@/lib/api/express.server';
import { toRouteError, toRouteResponse } from '@/lib/api/route-response';

type RouteContext = {
  params: Promise<{
    productId: string;
  }>;
};

export async function GET(_: NextRequest, context: RouteContext) {
  const { productId } = await context.params;

  if (!productId) {
    return toRouteError('ID produk tidak ditemukan', { status: 400, code: 'INVALID_PRODUCT_ID' });
  }

  const result = await apiFetchwithAuth(`/products/${productId}/variants`, {
    method: 'GET',
  });

  return toRouteResponse(result);
}

export async function POST(req: NextRequest, context: RouteContext) {
  const { productId } = await context.params;

  if (!productId) {
    return toRouteError('ID produk tidak ditemukan', { status: 400, code: 'INVALID_PRODUCT_ID' });
  }

  const body = await req.json();
  const result = await apiFetchwithAuth(`/products/${productId}/variants`, {
    method: 'POST',
    body: JSON.stringify(body),
  });

  return toRouteResponse(result);
}
