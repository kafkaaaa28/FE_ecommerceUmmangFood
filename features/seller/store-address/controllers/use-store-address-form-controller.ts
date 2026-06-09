'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMemo, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useAddress } from '@/features/account/address/hooks/use-address';
import { useCreateStoreAddress } from '../hooks/use-store-address';
import { createStoreAddressSchema, type CreateStoreAddressSchema } from '../schema/store-address.schema';

export const useStoreAddressFormController = () => {
  const form = useForm<CreateStoreAddressSchema>({
    resolver: zodResolver(createStoreAddressSchema),
    defaultValues: {
      districtId: '',
      label: '',
      storeName: '',
    },
  });
  const { destinations, fetchDestinations } = useAddress();
  const createStoreAddressMutation = useCreateStoreAddress();
  const [selectedDestinationLabel, setSelectedDestinationLabel] = useState('');

  const destinationOptions = useMemo(
    () =>
      destinations.map((item) => ({
        label: `${item.name}, ${item.district}, ${item.city}`,
        value: item.id,
        meta: item,
      })),
    [destinations],
  );

  const selectedDistrictId = useWatch({
    control: form.control,
    name: 'districtId',
  });
  const selectedDestination = destinations.find((item) => item.districtId === selectedDistrictId) ?? null;

  const handleDestinationChange = (value: string) => {
    const selectedOption = destinationOptions.find((option) => option.value === value);

    if (!selectedOption?.meta?.districtId) {
      return;
    }

    form.setValue('districtId', selectedOption.meta.districtId, {
      shouldDirty: true,
      shouldValidate: true,
    });
    setSelectedDestinationLabel(selectedOption.label);
  };

  const handleSubmit = (data: CreateStoreAddressSchema) => {
    createStoreAddressMutation.mutate(data, {
      onSuccess: () => {
        form.reset();
        setSelectedDestinationLabel('');
      },
    });
  };

  return {
    form,
    destinationOptions,
    selectedDestination,
    selectedDestinationValue: destinationOptions.find((option) => option.meta?.districtId === selectedDistrictId)?.value ?? '',
    selectedDestinationLabel,
    isSubmitting: createStoreAddressMutation.isPending,
    onSearchDestination: fetchDestinations,
    onDestinationChange: handleDestinationChange,
    onSubmit: form.handleSubmit(handleSubmit),
  };
};
