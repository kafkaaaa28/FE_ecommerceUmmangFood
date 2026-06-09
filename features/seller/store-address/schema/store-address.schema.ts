import { z } from 'zod';

export const createStoreAddressSchema = z.object({
  districtId: z.string().min(1, 'Area wajib dipilih'),
  label: z.string().min(1, 'Label alamat wajib diisi').trim(),
  storeName: z.string().min(1, 'Nama toko wajib diisi').trim(),
});

export type CreateStoreAddressSchema = z.infer<typeof createStoreAddressSchema>;
