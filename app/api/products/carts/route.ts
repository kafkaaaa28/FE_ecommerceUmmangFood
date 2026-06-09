import { apiFetchwithAuth } from '@/lib/api/express.server';
import { toRouteResponse } from '@/lib/api/route-response';

export async function GET() {
  const result = await apiFetchwithAuth('/products/carts', {
    method: 'GET',
  });

  return toRouteResponse(result);
}
