'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { phoneSchema, type PhoneInput } from '../schema/phone/profile.schema';
import { useForm, Controller } from 'react-hook-form';
import { requestOtpPhone } from '../api/api.client';
export const phoneRequestController = () => {
  const [openDialogPhone, setOpenDialogPhone] = useState(false);
  const [phoneValue, setPhoneValue] = useState('');
  const form = useForm<PhoneInput>({
    resolver: zodResolver(phoneSchema),
    defaultValues: { phone: '' },
  });
  const submit = form.handleSubmit(async ({ phone }) => {
    try {
      await requestOtpPhone(phone);
      setPhoneValue(phone);
      setOpenDialogPhone(true);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Gagal mengirim OTP';
      form.setError('phone', {
        type: 'server',
        message,
      });
    }
  });

  return { submit, form, Controller, openDialogPhone, setOpenDialogPhone, phoneValue };
};
