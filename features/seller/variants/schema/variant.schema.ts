import { z } from 'zod';
const nonNegativeNumber = z.number().min(0, 'Harga tidak boleh kurang dari 0');
const nonNegativeInteger = (label: string) => z.number().int(`${label} harus bilangan bulat`).min(0, `${label} tidak boleh kurang dari 0`);

const nullableNumberInput = z.number().int('Berat harus bilangan bulat').min(0, 'Berat tidak boleh kurang dari 0').nullable();
const baseVariantSchema = z.object({
  sku: z.string().trim().min(1, 'SKU varian wajib diisi'),
  variantName: z.string().trim().min(1, 'Nama varian wajib diisi'),
  price: nonNegativeNumber,
  weightGram: nullableNumberInput,
  isActive: z.boolean(),
  reorderLevel: nonNegativeInteger('Reorder level'),
});
export const createVariantSchema = baseVariantSchema
  .extend({
    onHand: nonNegativeInteger('Stok awal'),
    reserved: nonNegativeInteger('Reserved awal'),
  })
  .refine((data) => data.reserved <= data.onHand, {
    message: 'Reserved tidak boleh melebihi stok awal',
    path: ['reserved'],
  });

export const updateVariantSchema = baseVariantSchema.extend({
  id: z.string().trim().min(1, 'ID varian wajib diisi'),
});

export type CreateVariantSchema = z.infer<typeof createVariantSchema>;
export type UpdateVariantSchema = z.infer<typeof updateVariantSchema>;
