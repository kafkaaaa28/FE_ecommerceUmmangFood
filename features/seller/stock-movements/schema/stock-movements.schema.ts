import { z } from 'zod';

export const userStockMovementTypes = ['STOCK_IN', 'STOCK_OUT', 'ADJUSTMENT'] as const;

export const stockMovementSchema = z
  .object({
    inventoryId: z.string().trim().min(1, 'Inventory tidak ditemukan'),
    type: z.enum(userStockMovementTypes),
    qty: z.number().int('Jumlah harus bilangan bulat'),
    note: z.string().trim(),
  })
  .superRefine((data, ctx) => {
    const { type, qty } = data;

    if (type === 'STOCK_IN' && 'STOCK_OUT' && qty <= 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['qty'],
        message: 'Jumlah harus lebih dari 0 ',
      });
    }

    if (type === 'ADJUSTMENT' && qty === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['qty'],
        message: 'Penyesuaian tidak boleh 0',
      });
    }
  });

export type StockMovementSchema = z.infer<typeof stockMovementSchema>;
