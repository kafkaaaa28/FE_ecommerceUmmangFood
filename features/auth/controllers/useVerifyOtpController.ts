'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { DEFAULT_AUTH_CALLBACK_URL } from '@/auth/redirect';
import { verifyauthOtpSchema, type VerifyauthOtpInput } from '../schema/auth.schema';
import { requestOtp, loginWithOtp } from '../auth.usecases';

export function useVerifyOtpController(emailFromQuery: string, callbackUrl: string) {
  const [timeLeft, setTimeLeft] = useState(60);
  const [isActive, setIsActive] = useState(true);
  const router = useRouter();
  const form = useForm<VerifyauthOtpInput>({
    resolver: zodResolver(verifyauthOtpSchema),
    defaultValues: { email: emailFromQuery, otp: '' },
    mode: 'onSubmit',
  });

  useEffect(() => {
    form.setValue('email', emailFromQuery, { shouldValidate: true });
  }, [emailFromQuery, form]);

  useEffect(() => {
    if (!isActive) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsActive(false);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isActive]);

  const otp = form.watch('otp');

  const setOtp = (v: string) => form.setValue('otp', v, { shouldValidate: true, shouldDirty: true });

  const submit = form.handleSubmit(async ({ email, otp }) => {
    const result = await loginWithOtp(email, otp, callbackUrl);

    if (result?.error === 'CredentialsSignin') {
      form.setError('otp', { message: 'OTP salah atau kadaluarsa.' });
      return;
    }
    router.push(result?.url ?? callbackUrl ?? DEFAULT_AUTH_CALLBACK_URL);
  });

  const resend = async () => {
    setIsActive(false);
    setTimeLeft(60);
    setIsActive(true);
    await requestOtp(emailFromQuery);
  };

  return {
    timeLeft,
    otp,
    setOtp,
    submit,
    resend,
    otpError: form.formState.errors.otp?.message,
    submitting: form.formState.isSubmitting,
  };
}
