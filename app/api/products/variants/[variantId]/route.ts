import { NextRequest } from 'next/server';
import { apiFetchwithAuth } from '@/lib/api/express.server';
import { toRouteError, toRouteResponse } from '@/lib/api/route-response';

type RouteContext = {
  params: Promise<{
    variantId: string;
  }>;
};

export async function GET(_: NextRequest, context: RouteContext) {
  const { variantId } = await context.params;

  if (!variantId) {
    return toRouteError('ID varian tidak ditemukan', { status: 400, code: 'INVALID_VARIANT_ID' });
  }

  const result = await apiFetchwithAuth(`/products/variants/${variantId}`, {
    method: 'GET',
  });

  return toRouteResponse(result);
}

export async function PUT(req: NextRequest, context: RouteContext) {
  const { variantId } = await context.params;

  if (!variantId) {
    return toRouteError('ID varian tidak ditemukan', { status: 400, code: 'INVALID_VARIANT_ID' });
  }

  const body = await req.json();
  const result = await apiFetchwithAuth(`/products/variants/${variantId}`, {
    method: 'PUT',
    body: JSON.stringify(body),
  });

  return toRouteResponse(result);
}

export async function DELETE(_: NextRequest, context: RouteContext) {
  const { variantId } = await context.params;

  if (!variantId) {
    return toRouteError('ID varian tidak ditemukan', { status: 400, code: 'INVALID_VARIANT_ID' });
  }

  const result = await apiFetchwithAuth(`/products/variants/${variantId}`, {
    method: 'DELETE',
  });

  return toRouteResponse(result);
}
