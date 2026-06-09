import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { getMutationErrorMessage } from '@/lib/api/error/common';

import { ApiCalculateShippingCost } from '../api/api.client';
import type { ShippingCalculationResponse, ShippingRequest } from '../types/shipping.types';

export const ShippingKeys = {
  all: ['shipping'] as const,
};

export const useCalculateShippingCost = () => {
  const queryClient = useQueryClient();

  return useMutation<ShippingCalculationResponse, unknown, ShippingRequest>({
    mutationFn: (data: ShippingRequest) => ApiCalculateShippingCost(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ShippingKeys.all });
    },
    onError: (error) => {
      toast.error(getMutationErrorMessage(error, 'Gagal menghitung ongkos kirim'), { position: 'top-right' });
    },
  });
};
