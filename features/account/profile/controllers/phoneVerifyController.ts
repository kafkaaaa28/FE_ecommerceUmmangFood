'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { verifyPhoneOtpSchema, type verifyPhoneInput } from '../schema/phone/profile.schema';
import { requestOtpPhone, VerifyOtpPhone } from '../api/api.client';

export function useVerifyPhoneOtpController(phone: string, open: boolean, onSuccess?: () => void) {
  const [timeLeft, setTimeLeft] = useState(60);
  const [isActive, setIsActive] = useState(false);

  const form = useForm<verifyPhoneInput>({
    resolver: zodResolver(verifyPhoneOtpSchema),
    defaultValues: { phone: '', otp: '' },
    mode: 'onSubmit',
  });

  useEffect(() => {
    if (!phone) return;
    form.setValue('phone', phone, { shouldValidate: true });
  }, [phone, form]);

  useEffect(() => {
    if (!open) {
      setIsActive(false);
      setTimeLeft(60);
      form.reset({ phone, otp: '' });
      return;
    }

    setIsActive(true);
    setTimeLeft(60);
    form.reset({ phone, otp: '' });
  }, [open, phone, form]);

  useEffect(() => {
    if (!open || !isActive) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [open, isActive]);

  const otp = form.watch('otp');

  const setOtp = (v: string) => {
    form.setValue('otp', v, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const submit = form.handleSubmit(async ({ otp }) => {
    try {
      await VerifyOtpPhone(phone, otp);
      onSuccess?.();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'OTP salah atau kadaluarsa.';
      form.setError('otp', {
        type: 'server',
        message,
      });
    }
  });

  const resend = async () => {
    if (!phone) return;
    await requestOtpPhone(phone);
    setTimeLeft(60);
    setIsActive(true);
  };

  return {
    form,
    otp,
    setOtp,
    submit,
    resend,
    timeLeft,
    isActive,
    otpError: form.formState.errors.otp?.message,
    submitting: form.formState.isSubmitting,
  };
}
