'use client';

import { useForm, useWatch } from 'react-hook-form';
import { UploadCloud } from 'lucide-react';
import { LoadingButton } from '@/components/common/ButtonLoading';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { readErrorMessage } from '@/lib/form/form.helpers';
import type { ProductVariant } from '../../variants/types/variants.types';
import { useUploadProductMedia } from '../hooks/use-product-media';
import { fromMediaVariantSelectValue, PRODUCT_LEVEL_MEDIA_VALUE, toMediaVariantSelectValue } from '../lib/product-media.helpers';
import { UploadProductMediaSchema, uploadProductMediaSchema } from '../schema/product-media.schema';

type UploadMediaFormValues = Omit<UploadProductMediaSchema, 'file'> & {
  file: File | null;
};

type UploadProductMediaFormProps = {
  productId: string;
  variants: ProductVariant[];
};

const DEFAULT_UPLOAD_VALUES: UploadMediaFormValues = {
  variantId: '',
  alt: '',
  sortOrder: 0,
  isPrimary: false,
  file: null,
};

export default function UploadProductMediaForm({ productId, variants }: UploadProductMediaFormProps) {
  const uploadProductMediaMutation = useUploadProductMedia();

  const uploadForm = useForm<UploadMediaFormValues>({
    defaultValues: DEFAULT_UPLOAD_VALUES,
  });

  const watchedUploadPrimary = useWatch({
    control: uploadForm.control,
    name: 'isPrimary',
  });
  const watchedUploadVariantId = useWatch({
    control: uploadForm.control,
    name: 'variantId',
  });

  const uploadErrors = uploadForm.formState.errors as Record<string, unknown>;

  const handleUploadMedia = async (values: UploadMediaFormValues) => {
    const parsed = uploadProductMediaSchema.safeParse({
      ...values,
      file: values.file,
    });

    if (!parsed.success) {
      const firstError = parsed.error.issues[0];

      if (firstError?.path[0]) {
        uploadForm.setError(firstError.path[0] as keyof UploadMediaFormValues, {
          message: firstError.message,
        });
      }

      return;
    }

    uploadProductMediaMutation.mutate(
      {
        productId,
        data: {
          file: parsed.data.file,
          variantId: parsed.data.variantId || null,
          alt: parsed.data.alt.trim() || null,
          sortOrder: parsed.data.sortOrder,
          isPrimary: parsed.data.isPrimary,
        },
      },
      {
        onSuccess: () => {
          uploadForm.reset(DEFAULT_UPLOAD_VALUES);
        },
      },
    );
  };

  return (
    <form className="space-y-4" onSubmit={uploadForm.handleSubmit(handleUploadMedia)}>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2 md:col-span-2">
          <Label>Hubungkan ke Varian</Label>
          <Select onValueChange={(value) => uploadForm.setValue('variantId', fromMediaVariantSelectValue(value), { shouldDirty: true })} value={toMediaVariantSelectValue(watchedUploadVariantId)}>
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
          <Label htmlFor="media-file">File Media</Label>
          <Input
            accept="image/*"
            id="media-file"
            type="file"
            onChange={(event) => {
              const file = event.target.files?.[0] ?? null;
              uploadForm.setValue('file', file, { shouldDirty: true });
              uploadForm.clearErrors('file');
            }}
          />
          {readErrorMessage(uploadErrors, 'file') ? <p className="text-sm text-destructive">{readErrorMessage(uploadErrors, 'file')}</p> : null}
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="upload-alt">Alt Text</Label>
          <Textarea id="upload-alt" placeholder="Deskripsi singkat gambar" rows={3} {...uploadForm.register('alt')} />
          {readErrorMessage(uploadErrors, 'alt') ? <p className="text-sm text-destructive">{readErrorMessage(uploadErrors, 'alt')}</p> : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="upload-sort-order">Urutan</Label>
          <Input id="upload-sort-order" min={0} type="number" {...uploadForm.register('sortOrder', { valueAsNumber: true })} />
          {readErrorMessage(uploadErrors, 'sortOrder') ? <p className="text-sm text-destructive">{readErrorMessage(uploadErrors, 'sortOrder')}</p> : null}
        </div>

        <div className="flex items-center gap-3 pt-8">
          <Checkbox checked={watchedUploadPrimary} id="upload-is-primary" onCheckedChange={(checked) => uploadForm.setValue('isPrimary', checked === true, { shouldDirty: true })} />
          <Label htmlFor="upload-is-primary">Jadikan media utama</Label>
        </div>
      </div>

      <div className="flex justify-end">
        <LoadingButton isLoading={uploadProductMediaMutation.isPending} type="submit">
          <UploadCloud className="h-4 w-4" />
          Upload Media
        </LoadingButton>
      </div>
    </form>
  );
}
