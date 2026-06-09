import { apiFetchClientData } from '@/lib/api/express.client';
import type { ShippingCalculationResponse, ShippingRequest } from '../types/shipping.types';

export function ApiCalculateShippingCost(data: ShippingRequest) {
  return apiFetchClientData<ShippingCalculationResponse>('/api/shipping', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}
