import { FieldValues, Path, SubmitHandler, UseFormReturn } from 'react-hook-form';
import { LoadingButton } from '@/components/common/ButtonLoading';
import { TextField } from '@/components/common/form';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { readErrorMessage } from '@/lib/form/form.helpers';

type VariantFormShape = {
  sku: string;
  variantName: string;
  price: number;
  weightGram: number | null;
  isActive: boolean;
  onHand?: number;
  reserved?: number;
  reorderLevel: number;
};

type VariantFormFieldsProps<TFieldValues extends FieldValues & VariantFormShape> = {
  form: UseFormReturn<TFieldValues>;
  isLoading: boolean;
  onCancel: () => void;
  onSubmit: SubmitHandler<TFieldValues>;
  submitLabel: string;
  mode: 'create' | 'update';
};

export function VariantFormFields<TFieldValues extends FieldValues & VariantFormShape>({ form, isLoading, onCancel, onSubmit, submitLabel, mode }: VariantFormFieldsProps<TFieldValues>) {
  const watchedVariantActive = (form.watch('isActive' as Path<TFieldValues>) as boolean) ?? false;
  const isCreateMode = mode === 'create';

  return (
    <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="grid gap-4 md:grid-cols-2">
        <TextField id="variant-name" label="Nama Varian" placeholder="Contoh: 250gr" error={readErrorMessage(form.formState.errors, 'variantName')} {...form.register('variantName' as Path<TFieldValues>)} />

        <TextField id="variant-sku" label="SKU" placeholder="Contoh: SKU-001" error={readErrorMessage(form.formState.errors, 'sku')} {...form.register('sku' as Path<TFieldValues>)} />

        <TextField id="variant-price" label="Harga" type="number" placeholder="Contoh: 15000" error={readErrorMessage(form.formState.errors, 'price')} {...form.register('price' as Path<TFieldValues>, { valueAsNumber: true })} />

        <TextField
          id="variant-weight"
          label="Berat (gram)"
          type="number"
          placeholder="Contoh: 250"
          error={readErrorMessage(form.formState.errors, 'weightGram')}
          {...form.register('weightGram' as Path<TFieldValues>, {
            setValueAs: (value) => (value === '' ? null : Number(value)),
          })}
        />

        {isCreateMode && (
          <>
            <TextField id="variant-on-hand" label="Stok Awal" type="number" placeholder="Contoh: 100" error={readErrorMessage(form.formState.errors, 'onHand')} {...form.register('onHand' as Path<TFieldValues>, { valueAsNumber: true })} />

            <TextField
              id="variant-reserved"
              label="Reserved Awal"
              type="number"
              placeholder="Contoh: 10"
              error={readErrorMessage(form.formState.errors, 'reserved')}
              {...form.register('reserved' as Path<TFieldValues>, { valueAsNumber: true })}
            />
          </>
        )}

        <TextField
          id="variant-reorder-level"
          label="Reorder Level"
          type="number"
          placeholder="Contoh: 20"
          error={readErrorMessage(form.formState.errors, 'reorderLevel')}
          {...form.register('reorderLevel' as Path<TFieldValues>, { valueAsNumber: true })}
        />

        <div className="flex items-center gap-3 pt-8">
          <Checkbox
            checked={watchedVariantActive}
            id="variant-is-active"
            onCheckedChange={(checked) =>
              form.setValue('isActive' as Path<TFieldValues>, (checked === true) as TFieldValues[Path<TFieldValues>], {
                shouldDirty: true,
                shouldValidate: true,
              })
            }
          />
          <Label htmlFor="variant-is-active">Varian aktif</Label>
        </div>
      </div>

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button disabled={isLoading} onClick={onCancel} type="button" variant="outline">
          Batal
        </Button>
        <LoadingButton isLoading={isLoading} type="submit">
          {submitLabel}
        </LoadingButton>
      </div>
    </form>
  );
}
