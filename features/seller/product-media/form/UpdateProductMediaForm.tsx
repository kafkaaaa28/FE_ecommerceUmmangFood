'use client';

import { useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { readErrorMessage } from '@/lib/form/form.helpers';
import type { ProductVariant } from '../../variants/types/variants.types';
import { useUpdateProductMedia } from '../hooks/use-product-media';
import { fromMediaVariantSelectValue, PRODUCT_LEVEL_MEDIA_VALUE, toMediaVariantSelectValue } from '../lib/product-media.helpers';
import { UpdateProductMediaSchema, UpdateProductMediaSchemaInput, updateProductMediaSchema } from '../schema/product-media.schema';
import type { ProductMedia } from '../types/product-media.types';

type UpdateProductMediaFormProps = {
  media: ProductMedia;
  onCancel: () => void;
  onUpdated?: () => void;
  productId: string;
  variants: ProductVariant[];
};

const DEFAULT_EDIT_MEDIA_VALUES: UpdateProductMediaSchema = {
  variantId: '',
  alt: '',
  sortOrder: 0,
  isPrimary: false,
};

export default function UpdateProductMediaForm({ media, onCancel, onUpdated, productId, variants }: UpdateProductMediaFormProps) {
  const updateProductMediaMutation = useUpdateProductMedia();

  const form = useForm<UpdateProductMediaSchemaInput, unknown, UpdateProductMediaSchema>({
    resolver: zodResolver(updateProductMediaSchema),
    defaultValues: DEFAULT_EDIT_MEDIA_VALUES,
  });

  const watchedPrimary = useWatch({
    control: form.control,
    name: 'isPrimary',
  });
  const watchedVariantId = useWatch({
    control: form.control,
    name: 'variantId',
  });

  useEffect(() => {
    form.reset({
      variantId: media.variantId ?? '',
      alt: media.alt ?? '',
      sortOrder: media.sortOrder,
      isPrimary: media.isPrimary,
    });
  }, [form, media]);

  const errors = form.formState.errors as Record<string, unknown>;

  const handleSubmit = (values: UpdateProductMediaSchema) => {
    updateProductMediaMutation.mutate(
      {
        mediaId: media.id,
        productId,
        data: {
          variantId: values.variantId || null,
          alt: values.alt.trim() || null,
          sortOrder: values.sortOrder,
          isPrimary: values.isPrimary,
        },
      },
      {
        onSuccess: onUpdated,
      },
    );
  };

  return (
    <form className="space-y-4" onSubmit={form.handleSubmit(handleSubmit)}>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2 md:col-span-2">
          <Label>Hubungkan ke Varian</Label>
          <Select onValueChange={(value) => form.setValue('variantId', fromMediaVariantSelectValue(value), { shouldDirty: true, shouldValidate: true })} value={toMediaVariantSelectValue(watchedVariantId)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Pilih varian" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={PRODUCT_LEVEL_MEDIA_VALUE}>Media level produk</SelectItem>
              {variants.map((variant) => (
                <SelectItem key={variant.id} value={variant.id}>
                  {variant.variantName} {variant.sku ? `(${variant.sku})` : ''}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="edit-media-alt">Alt Text</Label>
          <Textarea id="edit-media-alt" placeholder="Deskripsi singkat gambar" rows={3} {...form.register('alt')} />
          {readErrorMessage(errors, 'alt') ? <p className="text-sm text-destructive">{readErrorMessage(errors, 'alt')}</p> : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="edit-media-sort-order">Urutan</Label>
          <Input id="edit-media-sort-order" min={0} type="number" {...form.register('sortOrder', { valueAsNumber: true })} />
          {readErrorMessage(errors, 'sortOrder') ? <p className="text-sm text-destructive">{readErrorMessage(errors, 'sortOrder')}</p> : null}
        </div>

        <div className="flex items-center gap-3 pt-8">
          <Checkbox checked={watchedPrimary} id="edit-media-primary" onCheckedChange={(checked) => form.setValue('isPrimary', checked === true, { shouldDirty: true, shouldValidate: true })} />
          <Label htmlFor="edit-media-primary">Jadikan media utama</Label>
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button onClick={onCancel} type="button" variant="outline">
          Batal
        </Button>
        <Button disabled={updateProductMediaMutation.isPending} type="submit">
          {updateProductMediaMutation.isPending ? 'Menyimpan...' : 'Simpan Perubahan'}
        </Button>
      </div>
    </form>
  );
}
