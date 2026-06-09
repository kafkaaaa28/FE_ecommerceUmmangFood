import { NextRequest } from 'next/server';
import { apiFetchwithAuth } from '@/lib/api/express.server';
import { toRouteResponse } from '@/lib/api/route-response';

export async function POST(req: NextRequest) {
  const body = await req.json();

  const result = await apiFetchwithAuth('/addresses', {
    method: 'POST',
    body: JSON.stringify(body),
  });
  return toRouteResponse(result);
}
export async function GET(req: NextRequest) {
  const result = await apiFetchwithAuth('/addresses', {
    method: 'GET',
  });

  return toRouteResponse(result);
}
