'use client';

import { useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useUpdateVariant } from '../hooks/use-variant';
import { toUpdateVariantFormValues, updateVariantPayload } from '../lib/variant.helpers';
import { updateVariantSchema, UpdateVariantSchema } from '../schema/variant.schema';
import type { ProductVariant } from '../types/variants.types';

const DEFAULT_VALUES: UpdateVariantSchema = {
  id: '',
  sku: '',
  variantName: '',
  price: 0,
  weightGram: null,
  isActive: false,
  reorderLevel: 0,
};
type UpdateVariantControllerOptions = {
  onSuccess?: () => void;
};
export const UpdateVariantController = (productId: string, variant: ProductVariant | null, options?: UpdateVariantControllerOptions) => {
  const updateMutation = useUpdateVariant();
  const form = useForm<UpdateVariantSchema>({
    resolver: zodResolver(updateVariantSchema),
    defaultValues: DEFAULT_VALUES,
  });

  useEffect(() => {
    if (!variant) {
      form.reset(DEFAULT_VALUES);
      return;
    }

    form.reset(toUpdateVariantFormValues(variant));
  }, [form, variant]);

  const onSubmit = (values: UpdateVariantSchema) => {
    updateMutation.mutate(
      {
        productId,
        variantId: values.id,
        data: updateVariantPayload(values),
      },
      {
        onSuccess: () => {
          form.reset(DEFAULT_VALUES);
          options?.onSuccess?.();
        },
      },
    );
  };

  return {
    form,
    onSubmit,
    updateMutation,
  };
};
