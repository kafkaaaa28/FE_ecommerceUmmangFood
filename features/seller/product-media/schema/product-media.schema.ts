import { z } from 'zod';

export const uploadProductMediaSchema = z.object({
  variantId: z.string().trim(),
  alt: z.string().trim().max(255, 'Alt maksimal 255 karakter'),
  sortOrder: z.coerce.number().int('Urutan harus bilangan bulat').min(0, 'Urutan tidak boleh kurang dari 0'),
  isPrimary: z.boolean(),
  file: z.instanceof(File, { message: 'File media wajib dipilih' }),
});

export type UploadProductMediaSchema = z.infer<typeof uploadProductMediaSchema>;

export const updateProductMediaSchema = z.object({
  variantId: z.string().trim(),
  alt: z.string().trim().max(255, 'Alt maksimal 255 karakter'),
  sortOrder: z.coerce.number().int('Urutan harus bilangan bulat').min(0, 'Urutan tidak boleh kurang dari 0'),
  isPrimary: z.boolean(),
});

export type UpdateProductMediaSchemaInput = z.input<typeof updateProductMediaSchema>;
export type UpdateProductMediaSchema = z.infer<typeof updateProductMediaSchema>;
