import { NextRequest } from 'next/server';
import { apiFetchwithAuth } from '@/lib/api/express.server';
import { toRouteError, toRouteResponse } from '@/lib/api/route-response';

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();

    const result = await apiFetchwithAuth('/user/delete-phone', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    return toRouteResponse(result);
  } catch (error) {
    console.error('PUT /user/delete-phone error:', error);

    return toRouteError('Internal server error');
  }
}
