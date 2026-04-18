import { z } from 'zod';

export const createAddressSchema = z.object({
  provinsi: z.string().min(1, 'Provinsi wajib diisi').trim(),

  kota: z.string().min(1, 'Kota wajib diisi').trim(),

  kecamatan: z.string().min(1, 'Kecamatan wajib diisi').trim(),

  kelurahan: z.string().min(1, 'Kelurahan wajib diisi').trim(),

  kodePos: z
    .string()
    .regex(/^\d{5}$/, 'Kode pos harus 5 digit angka')
    .optional(),

  districtId: z.string().nullable(),

  subdistrictId: z.string().nullable(),

  label: z.string().min(1, 'Label alamat wajib diisi').trim(),

  recipientName: z.string().min(1, 'Nama penerima wajib diisi').trim(),

  phone: z
    .string()
    .min(9, 'Nomor telepon terlalu pendek')
    .max(15, 'Nomor telepon terlalu panjang')
    .regex(/^[0-9+]+$/, 'Nomor telepon hanya boleh angka dan +')
    .transform((val) => val.replace(/\s+/g, '')),

  provinceId: z.string().nullable(),

  cityId: z.string().nullable(),

  jalan: z.string().min(1, 'Alamat jalan wajib diisi').trim(),

  detail: z.string().trim().nullable(),
});
export const updateAddressSchema = z.object({
  id: z.string(),
  label: z.string().min(1, 'Label alamat wajib diisi').trim(),

  recipientName: z.string().min(1, 'Nama penerima wajib diisi').trim(),

  phone: z
    .string()
    .min(9, 'Nomor telepon terlalu pendek')
    .max(15, 'Nomor telepon terlalu panjang')
    .regex(/^[0-9+]+$/, 'Nomor telepon hanya boleh angka dan +')
    .transform((val) => val.replace(/\s+/g, '')),

  jalan: z.string().min(1, 'Alamat jalan wajib diisi').trim(),

  detail: z.string().trim().nullable(),
});
export type UpdateAddressSchema = z.infer<typeof updateAddressSchema>;
export type CreateAddressSchema = z.infer<typeof createAddressSchema>;
