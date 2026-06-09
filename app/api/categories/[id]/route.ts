import { NextRequest } from 'next/server';
import { apiFetchwithAuth } from '@/lib/api/express.server';
import { toRouteError, toRouteResponse } from '@/lib/api/route-response';

export async function PUT(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const body = await req.json();

  const { id } = await context.params;

  if (!id) {
    return toRouteError('ID tidak ditemukan', { status: 400, code: 'INVALID_ID' });
  }
  const result = await apiFetchwithAuth(`/products/categories/${id}`, {
    method: 'PUT',
    body: JSON.stringify(body),
  });

  return toRouteResponse(result);
}
export async function DELETE(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;

  if (!id) {
    return toRouteError('ID tidak ditemukan', { status: 400, code: 'INVALID_ID' });
  }
  const result = await apiFetchwithAuth(`/products/categories/${id}`, {
    method: 'DELETE',
  });
  return toRouteResponse(result);
}
