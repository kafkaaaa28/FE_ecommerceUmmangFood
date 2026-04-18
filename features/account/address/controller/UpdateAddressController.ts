// features/account/address/controller/UpdateAddressController.ts
import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useUpdateAddress } from '../hooks/use-address';
import { updateAddressSchema, type UpdateAddressSchema } from '../schema/address.schema';
import type { UpdateAddressInput } from '../types/Address.type';

const EMPTY_FORM: UpdateAddressSchema = {
  id: '',
  label: '',
  recipientName: '',
  phone: '',
  jalan: '',
  detail: null,
};

export const useUpdateAddressController = (initialData: UpdateAddressInput | null) => {
  const [editOpen, setEditOpen] = useState(false);
  const updateMutation = useUpdateAddress();

  const form = useForm<UpdateAddressSchema>({
    resolver: zodResolver(updateAddressSchema),
    defaultValues: EMPTY_FORM,
  });

  useEffect(() => {
    if (!editOpen) return;

    form.reset({
      id: initialData?.id ?? '',
      label: initialData?.label ?? '',
      recipientName: initialData?.recipientName ?? '',
      phone: initialData?.phone ?? '',
      jalan: initialData?.jalan ?? '',
      detail: initialData?.detail ?? null,
    });
  }, [initialData, editOpen, form]);

  const handleEditSubmit = (formData: UpdateAddressSchema) => {
    if (!formData.id) return;

    updateMutation.mutate({ id: formData.id, data: formData }, { onSuccess: () => setEditOpen(false) });
  };

  return {
    form,
    editOpen,
    setEditOpen,
    handleEditSubmit,
    updateMutation,
  };
};
