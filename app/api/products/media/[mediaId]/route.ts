import { NextRequest } from 'next/server';
import { apiFetchwithAuth } from '@/lib/api/express.server';
import { toRouteError, toRouteResponse } from '@/lib/api/route-response';

type RouteContext = {
  params: Promise<{
    mediaId: string;
  }>;
};

export async function GET(_: NextRequest, context: RouteContext) {
  const { mediaId } = await context.params;

  if (!mediaId) {
    return toRouteError('ID media tidak ditemukan', { status: 400, code: 'INVALID_MEDIA_ID' });
  }

  const result = await apiFetchwithAuth(`/products/media/${mediaId}`, {
    method: 'GET',
  });

  return toRouteResponse(result);
}

export async function PUT(req: NextRequest, context: RouteContext) {
  const { mediaId } = await context.params;

  if (!mediaId) {
    return toRouteError('ID media tidak ditemukan', { status: 400, code: 'INVALID_MEDIA_ID' });
  }

  const body = await req.json();
  const result = await apiFetchwithAuth(`/products/media/${mediaId}`, {
    method: 'PUT',
    body: JSON.stringify(body),
  });

  return toRouteResponse(result);
}

export async function DELETE(_: NextRequest, context: RouteContext) {
  const { mediaId } = await context.params;

  if (!mediaId) {
    return toRouteError('ID media tidak ditemukan', { status: 400, code: 'INVALID_MEDIA_ID' });
  }

  const result = await apiFetchwithAuth(`/products/media/${mediaId}`, {
    method: 'DELETE',
  });

  return toRouteResponse(result);
}
