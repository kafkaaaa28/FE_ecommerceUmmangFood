import { NextRequest } from 'next/server';
import { apiFetchwithAuth } from '@/lib/api/express.server';
import { toRouteError, toRouteResponse } from '@/lib/api/route-response';

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();

    const result = await apiFetchwithAuth(`/user/me`, {
      method: 'PUT',
      body: JSON.stringify(body),
    });

    return toRouteResponse(result);
  } catch (error) {
    console.error('PUT /user/me error:', error);

    return toRouteError('Internal server error');
  }
}
