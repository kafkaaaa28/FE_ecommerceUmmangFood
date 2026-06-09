'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { DEFAULT_AUTH_CALLBACK_URL } from '@/auth/redirect';
import { loginWithGoogle, requestOtp } from '../auth.usecases';
import { loginEmailSchema, type LoginEmailInput } from '../schema/auth.schema';
import { getLoginErrorMessage } from '@/auth/login-error';

export function useLoginEmailController() {
  const router = useRouter();
  const params = useSearchParams();
  const callbackUrl = params.get('callbackUrl') ?? DEFAULT_AUTH_CALLBACK_URL;
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState(false);
  const form = useForm<LoginEmailInput>({
    resolver: zodResolver(loginEmailSchema),
    defaultValues: { email: '' },
  });

  const submit = form.handleSubmit(async ({ email }) => {
    await requestOtp(email);
    router.push(`/login/verify-otp?email=${encodeURIComponent(email)}&callbackUrl=${encodeURIComponent(callbackUrl)}`);
  });

  const submitGoogle = async () => {
    if (isGoogleSubmitting) return;

    setIsGoogleSubmitting(true);
    try {
      await loginWithGoogle(callbackUrl);
    } finally {
      setIsGoogleSubmitting(false);
    }
  };

  return {
    form,
    submit,
    submitGoogle,
    googleError: getLoginErrorMessage(params.get('error')),
    isGoogleSubmitting,
    Controller,
  };
}
