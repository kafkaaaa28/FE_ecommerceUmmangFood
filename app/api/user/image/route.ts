import { NextRequest } from 'next/server';
import { apiFetchwithAuth } from '@/lib/api/express.server';
import { toRouteError, toRouteResponse } from '@/lib/api/route-response';

export async function PATCH(req: NextRequest) {
  try {
    const formData = await req.formData();

    const result = await apiFetchwithAuth('/user/image', {
      method: 'PATCH',
      body: formData,
    });

    return toRouteResponse(result);
  } catch (error) {
    console.error('PATCH /user/image error:', error);
    return toRouteError('Internal server error');
  }
}
