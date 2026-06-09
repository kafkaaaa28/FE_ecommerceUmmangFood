'use client';

import { CreateVariantController } from '../controller/createVariantController';
import { VariantFormFields } from './VariantFormFields';
import type { CreateVariantSchema } from '../schema/variant.schema';

type CreateVariantFormProps = {
  productId: string;
};

export function CreateVariantForm({ productId }: CreateVariantFormProps) {
  const { form, onSubmit, createMutation } = CreateVariantController(productId);

  return <VariantFormFields<CreateVariantSchema> form={form} onSubmit={onSubmit} isLoading={createMutation.isPending} onCancel={() => form.reset()} submitLabel="Simpan Varian" mode="create" />;
}
