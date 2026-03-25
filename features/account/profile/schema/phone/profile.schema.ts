import { verifyOtpSchema } from '@/lib/schemas/schema';
import { z } from 'zod';

const normalizePhone = (value: unknown): string => {
  if (typeof value !== 'string') return '';

  const raw = value.normalize('NFKC').trim();
  if (!raw) return '';

  const cleaned = raw.replace(/[^\d+]/g, '');

  const digits = cleaned.startsWith('+') ? cleaned.slice(1) : cleaned;

  if (!/^\d+$/.test(digits)) {
    return digits;
  }

  if (digits.startsWith('62')) return digits;
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  if (digits.startsWith('8')) return `62${digits}`;

  return digits;
};

const isValidPhone = (value: string) => {
  return /^628[1-9]\d{6,11}$/.test(value);
};

export const phoneSchema = z.object({
  phone: z
    .string()
    .trim()
    .min(1, 'Nomor HP wajib diisi')
    .transform((value) => normalizePhone(value))
    .refine((value) => isValidPhone(value), {
      message: 'Nomor HP tidak valid',
    }),
});
export const verifyPhoneOtpSchema = z.object({
  phone: z.string().trim().min(1, 'Nomor HP wajib diisi'),
  otp: verifyOtpSchema,
});
export type verifyPhoneInput = z.infer<typeof verifyPhoneOtpSchema>;
export type PhoneInput = z.infer<typeof phoneSchema>;
