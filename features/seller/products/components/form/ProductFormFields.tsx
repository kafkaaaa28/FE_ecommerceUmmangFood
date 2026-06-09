import { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import { Package2 } from 'lucide-react';
import { LoadingButton } from '@/components/common/ButtonLoading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ResponseCategory } from '@/features/seller/categories/categories.types';
import { createSlug } from '@/lib/utils/text';
import type { ProductStatus } from '../../types/products.types';
import { readErrorMessage } from '@/lib/form/form.helpers';
import { TextAreaField, TextField } from '@/components/common/form';
type ProductFormShape = {
  name: string;
  description: string;
  status: ProductStatus;
  categoryId: string;
};

type ProductFormFieldsProps<TFormValues extends FieldValues & ProductFormShape> = {
  categories: ResponseCategory[];
  form: UseFormReturn<TFormValues>;
  isLoading: boolean;
  onCancel: () => void;
  onSubmit: (values: TFormValues) => void;
  submitLabel: string;
};

const PRODUCT_STATUS_OPTIONS: Array<{ label: string; value: ProductStatus }> = [
  { label: 'Draft', value: 'DRAFT' },
  { label: 'Aktif', value: 'ACTIVE' },
  { label: 'Nonaktif', value: 'INACTIVE' },
];
const NO_CATEGORY_VALUE = '__no_category__';

export function ProductFormFields<TFormValues extends FieldValues & ProductFormShape>({ categories, form, isLoading, onCancel, onSubmit, submitLabel }: ProductFormFieldsProps<TFormValues>) {
  const productName = form.watch('name' as Path<TFormValues>) as string;
  const selectedCategoryId = (form.watch('categoryId' as Path<TFormValues>) as string) || NO_CATEGORY_VALUE;
  const selectedStatus = (form.watch('status' as Path<TFormValues>) as ProductStatus) || 'DRAFT';
  const slugPreview = createSlug(productName);

  return (
    <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2 md:col-span-2">
          <TextField id="variant-name" label="Nama Varian" placeholder="Contoh: 250gr" error={readErrorMessage(form.formState.errors, 'name')} {...form.register('name' as Path<TFormValues>)} />
        </div>

        <div className="space-y-2">
          <Label>Status Produk</Label>
          <Select
            onValueChange={(value) => {
              form.setValue('status' as Path<TFormValues>, value as TFormValues[Path<TFormValues>], {
                shouldDirty: true,
                shouldValidate: true,
              });
            }}
            value={selectedStatus}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Pilih status" />
            </SelectTrigger>
            <SelectContent>
              {PRODUCT_STATUS_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Kategori</Label>
          <Select
            onValueChange={(value) => {
              const normalizedValue = value === NO_CATEGORY_VALUE ? '' : value;

              form.setValue('categoryId' as Path<TFormValues>, normalizedValue as TFormValues[Path<TFormValues>], {
                shouldDirty: true,
                shouldValidate: true,
              });
            }}
            value={selectedCategoryId}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Pilih kategori" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={NO_CATEGORY_VALUE}>Tanpa kategori</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="product-slug-preview">Slug Otomatis</Label>
          <div className="flex items-center gap-2 rounded-xl border bg-muted/40 px-3 py-3 text-sm text-muted-foreground">
            <Package2 className="h-4 w-4 text-primary" />
            <Input className="border-0 bg-transparent px-0 py-0 shadow-none focus-visible:ring-0" id="product-slug-preview" readOnly value={slugPreview || 'Slug akan dibuat otomatis dari nama produk'} />
          </div>
        </div>

        <div className="space-y-2 md:col-span-2">
          <TextAreaField
            id="variant-description"
            label="Deskripsi Varian"
            placeholder="Contoh: Varian kopi dengan kemasan 250gr, cocok untuk pemula yang ingin mencoba rasa kopi kami."
            error={readErrorMessage(form.formState.errors, 'description')}
            {...form.register('description' as Path<TFormValues>)}
          />
        </div>
      </div>

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button type="button" variant="outline" onClick={onCancel}>
          Batal
        </Button>
        <LoadingButton isLoading={isLoading} type="submit">
          {submitLabel}
        </LoadingButton>
      </div>
    </form>
  );
}
