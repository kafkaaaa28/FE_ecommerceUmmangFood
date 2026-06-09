import { FormDialog } from '@/components/common/Dialog/DialogForm';
import type { ResponseCategory } from '@/features/seller/categories/categories.types';
import type { UseFormReturn } from 'react-hook-form';
import type { SubmitHandler } from 'react-hook-form';
import type { UpdateProductSchema } from '../../schema/products.schema';
import { ProductFormFields } from '../form/ProductFormFields';

type ProductEditDialogProps = {
  categories: ResponseCategory[];
  form: UseFormReturn<UpdateProductSchema>;
  isLoading: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: SubmitHandler<UpdateProductSchema>;
  open: boolean;
};

export function ProductEditDialog({ categories, form, isLoading, onOpenChange, onSubmit, open }: ProductEditDialogProps) {
  return (
    <FormDialog className="sm:max-w-2xl" description="Perbarui informasi produk agar katalog tetap rapi dan selalu akurat." onOpenChange={onOpenChange} open={open} title="Edit Produk">
      <ProductFormFields<UpdateProductSchema> categories={categories} form={form} isLoading={isLoading} onCancel={() => onOpenChange(false)} onSubmit={onSubmit} submitLabel="Simpan Perubahan" />
    </FormDialog>
  );
}
