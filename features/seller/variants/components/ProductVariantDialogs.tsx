import { ConfirmDeleteDialog } from '@/components/common/Dialog/DialogDelete';
import { FormDialog } from '@/components/common/Dialog/DialogForm';
import { useDeleteVariant } from '@/features/seller/variants/hooks/use-variant';
import type { ProductVariant } from '@/features/seller/variants/types/variants.types';
import { UpdateVariantController } from '../controller/updateVariantController';
import { VariantFormFields } from '../form/VariantFormFields';
import { UpdateVariantSchema } from '../schema/variant.schema';
type ProductVariantDialogsProps = {
  onSelectedVariantChange: (variant: ProductVariant | null) => void;
  onVariantToDeleteChange: (variant: ProductVariant | null) => void;
  productId: string;
  selectedVariant: ProductVariant | null;
  variantToDelete: ProductVariant | null;
};

export function ProductVariantDialogs({ onSelectedVariantChange, onVariantToDeleteChange, productId, selectedVariant, variantToDelete }: ProductVariantDialogsProps) {
  const deleteVariantMutation = useDeleteVariant();
  const onSuccess = () => onSelectedVariantChange(null);
  const { form, onSubmit, updateMutation } = UpdateVariantController(productId, selectedVariant, { onSuccess });

  const isLoading = updateMutation.isPending;
  return (
    <>
      <FormDialog
        className="sm:max-w-2xl"
        description="Perbarui identitas, harga, berat, dan stok varian agar data katalog tetap akurat."
        onOpenChange={(open) => {
          if (!open) {
            onSelectedVariantChange(null);
          }
        }}
        open={Boolean(selectedVariant)}
        title="Edit Varian"
      >
        {selectedVariant ? <VariantFormFields<UpdateVariantSchema> form={form} onSubmit={onSubmit} isLoading={isLoading} onCancel={() => onSelectedVariantChange(null)} submitLabel="Simpan Perubahan" mode="update" /> : null}
      </FormDialog>

      <ConfirmDeleteDialog
        confirmText="Ya, hapus varian"
        description="Varian akan dihapus dari produk ini. Pastikan varian tersebut memang tidak lagi digunakan."
        isLoading={deleteVariantMutation.isPending}
        onConfirm={() => {
          if (!variantToDelete) {
            return;
          }

          deleteVariantMutation.mutate(
            {
              productId,
              variantId: variantToDelete.id,
            },
            {
              onSuccess: () => {
                onVariantToDeleteChange(null);
              },
            },
          );
        }}
        onOpenChange={(open) => {
          if (!open) {
            onVariantToDeleteChange(null);
          }
        }}
        open={Boolean(variantToDelete)}
        title="Hapus Varian"
      />
    </>
  );
}
