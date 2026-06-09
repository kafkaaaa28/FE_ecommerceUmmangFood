'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useCreateProduct } from '../hooks/use-products';
import { buildProductPayload } from '../lib/products.helpers';
import { CreateProductSchema, createProductSchema } from '../schema/products.schema';

const DEFAULT_VALUES: CreateProductSchema = {
  name: '',
  description: '',
  status: 'DRAFT',
  categoryId: '',
};

export const CreateProductController = (defaultOpen = false) => {
  const [open, setOpen] = useState(defaultOpen);
  const createMutation = useCreateProduct();

  const form = useForm<CreateProductSchema>({
    resolver: zodResolver(createProductSchema),
    defaultValues: DEFAULT_VALUES,
  });

  const onSubmit = (values: CreateProductSchema) => {
    createMutation.mutate(buildProductPayload(values), {
      onSuccess: () => {
        setOpen(false);
        form.reset(DEFAULT_VALUES);
      },
    });
  };

  return {
    form,
    onSubmit,
    open,
    setOpen,
    createMutation,
  };
};
