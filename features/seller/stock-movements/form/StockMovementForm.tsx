'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { LoadingButton } from '@/components/common/ButtonLoading';
import { TextField } from '@/components/common/form';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { readErrorMessage } from '@/lib/form/form.helpers';
import { USER_STOCK_MOVEMENT_OPTIONS } from '../lib/stock-movement.helpers';
import type { ProductVariant } from '../../variants/types/variants.types';
import type { UserStockMovementType } from '../types/stock-movements.types';
import { CreateStockMovementController } from '../controller/CreateStockMovementController';

type StockMovementFormProps = {
  onCancel: () => void;
  productId: string;
  variant: ProductVariant;
};

export function StockMovementForm({ onCancel, productId, variant }: StockMovementFormProps) {
  const { form, createMutation, onSubmit } = CreateStockMovementController({ productId, variant });

  const selectedType = form.watch('type');

  return (
    <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="rounded-lg border bg-muted/30 p-4">
        <p className="font-medium">{variant.variantName}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Stok gudang {variant.inventory?.onHand ?? 0}, reserved {variant.inventory?.reserved ?? 0}, reorder level {variant.inventory?.reorderLevel ?? 0}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label>Jenis Perubahan</Label>
          <Select
            onValueChange={(value) => {
              form.setValue('type', value as UserStockMovementType, { shouldDirty: true, shouldValidate: true });
            }}
            value={selectedType}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Pilih jenis" />
            </SelectTrigger>
            <SelectContent>
              {USER_STOCK_MOVEMENT_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {readErrorMessage(form.formState.errors, 'type') ? <p className="text-sm text-destructive">{readErrorMessage(form.formState.errors, 'type')}</p> : null}
        </div>

        <TextField id="stock-movement-qty" label="Jumlah" placeholder="Contoh: 10" type="number" error={readErrorMessage(form.formState.errors, 'qty')} {...form.register('qty', { valueAsNumber: true })} />

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="stock-movement-note">Catatan</Label>
          <Textarea id="stock-movement-note" placeholder="Contoh: Restock dari gudang utama" {...form.register('note')} />
          {readErrorMessage(form.formState.errors, 'note') ? <p className="text-sm text-destructive">{readErrorMessage(form.formState.errors, 'note')}</p> : null}
        </div>
      </div>

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button disabled={createMutation.isPending} onClick={onCancel} type="button" variant="outline">
          Batal
        </Button>
        <LoadingButton isLoading={createMutation.isPending} type="submit">
          Simpan Perubahan Stok
        </LoadingButton>
      </div>
    </form>
  );
}
