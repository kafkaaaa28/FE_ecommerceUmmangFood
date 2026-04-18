'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { UpdateProfileSchema, type UpdateProfileInput } from '../schema/profile/profile.schema';
import { useForm } from 'react-hook-form';
import { updateProfile } from '../api/api.client';

type Props = {
  profile: { name?: string };
  onSuccess?: (name: string) => void;
};

export const UpdateProfileUserController = ({ profile, onSuccess }: Props) => {
  const form = useForm<UpdateProfileInput>({
    resolver: zodResolver(UpdateProfileSchema),
    defaultValues: {
      name: profile.name ?? '',
    },
  });

  const submit = form.handleSubmit(async ({ name }) => {
    const result = await updateProfile(name);

    if (!result?.ok) {
      form.setError('name', {
        type: 'server',
        message: result?.data?.message ?? result?.message ?? 'Gagal Update Profile',
      });
      return;
    }

    onSuccess?.(name);
  });

  return { submit, form, submitting: form.formState.isSubmitting };
};
