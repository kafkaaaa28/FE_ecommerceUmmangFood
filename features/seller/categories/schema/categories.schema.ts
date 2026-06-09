import { z } from 'zod';

export const createCategorySchema = z.object({
  name: z.string().min(1, 'Nama kategori wajib diisi'),
  slug: z.string().optional(),
});

export type CreateCategorySchema = z.infer<typeof createCategorySchema>;
export const updateCategorySchema = z.object({
  id: z.string().uuid('ID kategori tidak valid'),
  name: z.string().min(1, 'Nama kategori wajib diisi'),
  slug: z.string().min(1, 'Slug wajib diisi'),
});

export type UpdateCategorySchema = z.infer<typeof updateCategorySchema>;
