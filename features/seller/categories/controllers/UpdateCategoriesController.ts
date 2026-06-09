import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useUpdateCategory } from '../hooks/use-categories';
import { type UpdateCategorySchema, updateCategorySchema } from '../schema/categories.schema';
import { UpdateCategoryData } from '../categories.types';

const EMPTY_FORM: UpdateCategorySchema = {
  id: '',
  name: '',
  slug: '',
};

export const useUpdateCategoryController = (initialData: UpdateCategoryData | null) => {
  const [editOpen, setEditOpen] = useState(false);
  const updateMutation = useUpdateCategory();

  const formUpdate = useForm<UpdateCategorySchema>({
    resolver: zodResolver(updateCategorySchema),
    defaultValues: EMPTY_FORM,
  });

  useEffect(() => {
    if (!editOpen) return;

    formUpdate.reset({
      id: initialData?.id ?? '',
      name: initialData?.name ?? '',
      slug: initialData?.slug ?? '',
    });
  }, [initialData, editOpen, formUpdate]);

  const handleEditSubmit = (formData: UpdateCategorySchema) => {
    if (!formData.id) return;

    updateMutation.mutate({ id: formData.id, data: formData }, { onSuccess: () => setEditOpen(false) });
  };

  return {
    formUpdate,
    editOpen,
    setEditOpen,
    handleEditSubmit,
    updateMutation,
  };
};
