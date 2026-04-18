import { z } from 'zod';
export const UpdateProfileSchema = z.object({
  name: z.string().trim().min(1, 'Nama wajib diisi').max(100, 'Nama Terlalu panjang'),
});
export type UpdateProfileInput = z.infer<typeof UpdateProfileSchema>;
