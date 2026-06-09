'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useCreateVariant } from '../hooks/use-variant';
import { buildVariantPayload } from '../lib/variant.helpers';
import { createVariantSchema, CreateVariantSchema } from '../schema/variant.schema';

const DEFAULT_VALUES: CreateVariantSchema = {
  sku: '',
  variantName: '',
  price: 0,
  weightGram: null,
  isActive: false,
  onHand: 0,
  reserved: 0,
  reorderLevel: 0,
};

export const CreateVariantController = (productId: string) => {
  const createMutation = useCreateVariant();

  const form = useForm<CreateVariantSchema>({
    resolver: zodResolver(createVariantSchema),
    defaultValues: DEFAULT_VALUES,
  });

  const onSubmit = (values: CreateVariantSchema) => {
    createMutation.mutate(
      {
        productId,
        data: buildVariantPayload(values),
      },
      {
        onSuccess: () => {
          form.reset(DEFAULT_VALUES);
        },
      },
    );
  };

  return {
    form,
    onSubmit,
    createMutation,
  };
};
