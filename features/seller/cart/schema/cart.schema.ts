import { z } from 'zod';

export const cartItemCreateSchema = z.object({
  variantId: z.string().min(1, 'ID varian produk diperlukan'),
  quantity: z.coerce.number().int().min(1, 'Quantity minimal 1').optional().default(1),
});

export const cartItemUpdateSchema = z.object({
  variantId: z.string().min(1, 'ID varian produk diperlukan'),
  quantity: z.coerce.number().int().min(1, 'Quantity minimal 1'),
});
export const cartItemDeleteSchema = z.object({
  variantId: z.string().min(1, 'ID varian produk diperlukan'),
});
