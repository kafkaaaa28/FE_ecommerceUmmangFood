import { NextRequest } from 'next/server';
import { apiFetchwithAuth } from '@/lib/api/express.server';
import { toRouteError, toRouteResponse } from '@/lib/api/route-response';

type RouteContext = {
  params: Promise<{
    movementId: string;
  }>;
};

export async function GET(_: NextRequest, context: RouteContext) {
  const { movementId } = await context.params;

  if (!movementId) {
    return toRouteError('ID riwayat stok tidak ditemukan', { status: 400, code: 'INVALID_STOCK_MOVEMENT_ID' });
  }

  const result = await apiFetchwithAuth(`/products/stock-movements/${movementId}`, {
    method: 'GET',
  });

  return toRouteResponse(result);
}

export async function PUT(req: NextRequest, context: RouteContext) {
  const { movementId } = await context.params;

  if (!movementId) {
    return toRouteError('ID riwayat stok tidak ditemukan', { status: 400, code: 'INVALID_STOCK_MOVEMENT_ID' });
  }

  const body = await req.json();
  const result = await apiFetchwithAuth(`/products/stock-movements/${movementId}`, {
    method: 'PUT',
    body: JSON.stringify(body),
  });

  return toRouteResponse(result);
}

export async function DELETE(_: NextRequest, context: RouteContext) {
  const { movementId } = await context.params;

  if (!movementId) {
    return toRouteError('ID riwayat stok tidak ditemukan', { status: 400, code: 'INVALID_STOCK_MOVEMENT_ID' });
  }

  const result = await apiFetchwithAuth(`/products/stock-movements/${movementId}`, {
    method: 'DELETE',
  });

  return toRouteResponse(result);
}
