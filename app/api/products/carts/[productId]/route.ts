import { NextRequest } from 'next/server';
import { apiFetchwithAuth } from '@/lib/api/express.server';
import { toRouteError, toRouteResponse } from '@/lib/api/route-response';
import { cartItemCreateSchema, cartItemDeleteSchema, cartItemUpdateSchema } from '@/features/seller/cart/schema/cart.schema';

type RouteContext = {
  params: Promise<{
    productId: string;
  }>;
};

export async function POST(req: NextRequest, context: RouteContext) {
  const { productId } = await context.params;

  if (!productId) {
    return toRouteError('ID produk tidak ditemukan', {
      status: 400,
      code: 'INVALID_PRODUCT_ID',
    });
  }

  const parseResult = cartItemCreateSchema.safeParse(await readOptionalJson(req));

  if (!parseResult.success) {
    return toRouteError(parseResult.error.issues[0]?.message ?? 'Payload keranjang tidak valid', {
      status: 400,
      code: 'INVALID_CART_PAYLOAD',
    });
  }

  const result = await apiFetchwithAuth(`/products/carts/${productId}`, {
    method: 'POST',
    body: JSON.stringify(parseResult.data),
  });

  return toRouteResponse(result);
}

export async function PATCH(req: NextRequest, context: RouteContext) {
  const { productId } = await context.params;

  if (!productId) {
    return toRouteError('ID produk tidak ditemukan', {
      status: 400,
      code: 'INVALID_PRODUCT_ID',
    });
  }

  const parseResult = cartItemUpdateSchema.safeParse(await readOptionalJson(req));

  if (!parseResult.success) {
    return toRouteError(parseResult.error.issues[0]?.message ?? 'Payload keranjang tidak valid', {
      status: 400,
      code: 'INVALID_CART_PAYLOAD',
    });
  }

  const result = await apiFetchwithAuth(`/products/carts/${productId}`, {
    method: 'PATCH',
    body: JSON.stringify(parseResult.data),
  });

  return toRouteResponse(result);
}

export async function DELETE(req: NextRequest, context: RouteContext) {
  const { productId } = await context.params;

  if (!productId) {
    return toRouteError('ID produk tidak ditemukan', {
      status: 400,
      code: 'INVALID_PRODUCT_ID',
    });
  }

  const parseResult = cartItemDeleteSchema.safeParse(await readOptionalJson(req));

  if (!parseResult.success) {
    return toRouteError(parseResult.error.issues[0]?.message ?? 'Payload keranjang tidak valid', {
      status: 400,
      code: 'INVALID_CART_PAYLOAD',
    });
  }

  const result = await apiFetchwithAuth(`/products/carts/${productId}`, {
    method: 'DELETE',
    body: JSON.stringify(parseResult.data),
  });

  return toRouteResponse(result);
}

async function readOptionalJson(req: NextRequest) {
  const rawBody = await req.text();

  if (!rawBody.trim()) {
    return {};
  }

  try {
    return JSON.parse(rawBody);
  } catch {
    return {};
  }
}
