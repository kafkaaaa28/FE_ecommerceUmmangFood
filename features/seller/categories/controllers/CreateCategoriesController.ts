'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { CreateCategorySchema, createCategorySchema } from '../schema/categories.schema';
import { useCreateCategory } from '../hooks/use-categories';
import { useState } from 'react';
import { createSlug } from '@/lib/utils/text';
export const useCreateCategoryController = () => {
  const [open, setOpen] = useState(false);

  const form = useForm<CreateCategorySchema>({
    resolver: zodResolver(createCategorySchema),
    defaultValues: {
      name: '',
      slug: '',
    },
  });
  const createMutation = useCreateCategory();
  const onSubmit = async (data: CreateCategorySchema) => {
    const slug = createSlug(data.name);
    const payload = {
      ...data,
      slug,
    };

    createMutation.mutate(payload, {
      onSuccess: () => {
        setOpen(false);
        form.reset();
      },
    });
  };
  return {
    form,
    onSubmit,
    open,
    setOpen,
  };
};
