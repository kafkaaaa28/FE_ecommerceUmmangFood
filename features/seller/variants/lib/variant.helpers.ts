import type { CreateVariantSchema, UpdateVariantSchema } from '../schema/variant.schema';
import type { ProductVariant, ProductVariantPayload, ProductVariantUpdatePayload } from '../types/variants.types';

export function buildVariantPayload(values: CreateVariantSchema): ProductVariantPayload {
  return {
    sku: values.sku.trim(),
    variantName: values.variantName.trim(),
    price: values.price,
    weightGram: values.weightGram ?? null,
    isActive: values.isActive ?? false,
    onHand: values.onHand ?? 0,
    reserved: values.reserved ?? 0,
    reorderLevel: values.reorderLevel ?? 0,
  };
}
export function updateVariantPayload(values: UpdateVariantSchema): ProductVariantUpdatePayload {
  return {
    id: values.id ?? null,
    sku: values.sku.trim(),
    variantName: values.variantName.trim(),
    price: values.price,
    weightGram: values.weightGram ?? null,
    isActive: values.isActive ?? false,
    reorderLevel: values.reorderLevel ?? 0,
  };
}

export function toCreateVariantFormValues(variant: ProductVariant): CreateVariantSchema {
  return {
    sku: variant.sku,
    variantName: variant.variantName,
    price: variant.price ?? 0,
    weightGram: variant.weightGram ?? null,
    isActive: variant.isActive,
    onHand: variant.inventory?.onHand ?? 0,
    reserved: variant.inventory?.reserved ?? 0,
    reorderLevel: variant.inventory?.reorderLevel ?? 0,
  };
}

export function toUpdateVariantFormValues(variant: ProductVariant): UpdateVariantSchema {
  return {
    id: variant.id,
    sku: variant.sku,
    variantName: variant.variantName,
    price: variant.price ?? 0,
    weightGram: variant.weightGram ?? null,
    isActive: variant.isActive,
    reorderLevel: variant.inventory?.reorderLevel ?? 0,
  };
}

export function getVariantAvailableStock(variant: ProductVariant) {
  const onHand = variant.inventory?.onHand ?? 0;
  const reserved = variant.inventory?.reserved ?? 0;

  return onHand - reserved;
}
