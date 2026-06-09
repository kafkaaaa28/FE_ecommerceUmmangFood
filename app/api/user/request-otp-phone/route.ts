import { NextRequest } from 'next/server';
import { apiFetchwithAuth } from '@/lib/api/express.server';
import { toRouteError, toRouteResponse } from '@/lib/api/route-response';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const result = await apiFetchwithAuth('/user/requestOtp-phone', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    return toRouteResponse(result);
  } catch (error) {
    console.error('POST /user/requestOtp-phone error:', error);

    return toRouteError('Internal server error');
  }
}
