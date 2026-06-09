'use client';

import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useUpdateProduct } from '../hooks/use-products';
import { buildProductPayload, toProductFormValues } from '../lib/products.helpers';
import { UpdateProductSchema, updateProductSchema } from '../schema/products.schema';
import type { Product } from '../types/products.types';

const EMPTY_VALUES: UpdateProductSchema = {
  id: '',
  name: '',
  description: '',
  status: 'DRAFT',
  categoryId: '',
};

type UpdateProductControllerOptions = {
  onUpdated?: () => void;
};

export const useUpdateProductController = (initialData: Product | null, options?: UpdateProductControllerOptions) => {
  const [editOpen, setEditOpen] = useState(false);
  const updateMutation = useUpdateProduct();

  const form = useForm<UpdateProductSchema>({
    resolver: zodResolver(updateProductSchema),
    defaultValues: EMPTY_VALUES,
  });

  useEffect(() => {
    if (!editOpen || !initialData) {
      return;
    }

    form.reset({
      id: initialData.id,
      ...toProductFormValues(initialData),
    });
  }, [editOpen, form, initialData]);

  const handleEditSubmit = (values: UpdateProductSchema) => {
    if (!values.id) {
      return;
    }

    updateMutation.mutate(
      {
        productId: values.id,
        data: buildProductPayload(values),
      },
      {
        onSuccess: () => {
          setEditOpen(false);
          options?.onUpdated?.();
        },
      },
    );
  };

  return {
    form,
    editOpen,
    setEditOpen,
    handleEditSubmit,
    updateMutation,
  };
};
