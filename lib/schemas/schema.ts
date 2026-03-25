import { z } from 'zod';

export const verifyOtpSchema = z
  .string()
  .trim()
  .min(1, 'Kode OTP wajib diisi')
  .regex(/^\d{6}$/, 'Kode OTP harus 6 digit angka');
