'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { CreateAddressSchema, createAddressSchema } from '../schema/address.schema';
import { useAddress, useCreateAddress } from '../hooks/use-address';
import { useState } from 'react';
export const CreateAddressController = () => {
  const [open, setOpen] = useState(false);

  const form = useForm<CreateAddressSchema>({
    resolver: zodResolver(createAddressSchema),
    defaultValues: {
      label: '',
      recipientName: '',
      phone: '',
      jalan: '',
      detail: '',
      kodePos: '',
      provinsi: '',
      kota: '',
      kecamatan: '',
      kelurahan: '',
      provinceId: null,
      cityId: null,
      districtId: null,
      subdistrictId: null,
    },
  });
  const CreateMution = useCreateAddress();
  const { destinations, fetchDestinations } = useAddress();
  const onSubmit = async (data: CreateAddressSchema) => {
    CreateMution.mutate(data, {
      onSuccess: () => {
        setOpen(false);
      },
    });
    form.reset();
  };
  return {
    form,
    onSubmit,
    destinations,
    open,
    setOpen,
    fetchDestinations,
  };
};
