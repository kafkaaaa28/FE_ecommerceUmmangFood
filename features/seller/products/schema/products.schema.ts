import { z } from 'zod';

const productStatusSchema = z.enum(['DRAFT', 'ACTIVE', 'INACTIVE']);
export const productFormSchema = z.object({
  name: z.string().trim().min(1, 'Nama produk wajib diisi'),
  description: z.string().trim().max(1000, 'Deskripsi maksimal 1000 karakter'),
  status: productStatusSchema,
  categoryId: z.string().trim(),
});

export type ProductFormSchema = z.infer<typeof productFormSchema>;

export const createProductSchema = productFormSchema;
export type CreateProductSchema = z.infer<typeof createProductSchema>;

export const updateProductSchema = productFormSchema.extend({
  id: z.string().trim().min(1, 'ID produk tidak valid'),
});

export type UpdateProductSchema = z.infer<typeof updateProductSchema>;
