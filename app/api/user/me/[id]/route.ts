import { apiFetchwithAuth } from '@/lib/api/express.server';
import { toRouteError, toRouteResponse } from '@/lib/api/route-response';
import { NextRequest } from 'next/server';

export async function GET(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;

  if (!id) {
    return toRouteError('ID tidak ditemukan', { status: 400, code: 'INVALID_ID' });
  }
  const result = await apiFetchwithAuth(`/user/me/${id}`, {
    method: 'GET',
  });

  return toRouteResponse(result);
}
