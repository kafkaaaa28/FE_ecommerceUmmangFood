import { ConfirmDeleteDialog } from '@/components/common/Dialog/DialogDelete';
import { FormDialog } from '@/components/common/Dialog/DialogForm';
import UpdateProductMediaForm from '@/features/seller/product-media/form/UpdateProductMediaForm';
import { useDeleteProductMedia } from '@/features/seller/product-media/hooks/use-product-media';
import type { ProductMedia } from '@/features/seller/product-media/types/product-media.types';
import type { ProductVariant } from '@/features/seller/variants/types/variants.types';

type ProductMediaDialogsProps = {
  mediaToDelete: ProductMedia | null;
  onDeleteMediaChange: (media: ProductMedia | null) => void;
  onSelectedMediaChange: (media: ProductMedia | null) => void;
  productId: string;
  selectedMedia: ProductMedia | null;
  variants: ProductVariant[];
};

export function ProductMediaDialogs({ mediaToDelete, onDeleteMediaChange, onSelectedMediaChange, productId, selectedMedia, variants }: ProductMediaDialogsProps) {
  const deleteProductMediaMutation = useDeleteProductMedia();

  return (
    <>
      <FormDialog
        className="sm:max-w-xl"
        description="Kamu bisa memindahkan media ke level produk atau ke varian tertentu, lalu memperbarui alt text, urutan, dan status media utama."
        onOpenChange={(open) => {
          if (!open) {
            onSelectedMediaChange(null);
          }
        }}
        open={Boolean(selectedMedia)}
        title="Edit Media"
      >
        {selectedMedia ? <UpdateProductMediaForm key={selectedMedia.id} media={selectedMedia} onCancel={() => onSelectedMediaChange(null)} onUpdated={() => onSelectedMediaChange(null)} productId={productId} variants={variants} /> : null}
      </FormDialog>

      <ConfirmDeleteDialog
        confirmText="Ya, hapus media"
        description="Media akan dihapus. Jika media ini dipakai sebagai gambar utama, urutan tampilan produk bisa ikut berubah."
        isLoading={deleteProductMediaMutation.isPending}
        onConfirm={() => {
          if (!mediaToDelete) {
            return;
          }

          deleteProductMediaMutation.mutate(
            {
              mediaId: mediaToDelete.id,
              productId,
            },
            {
              onSuccess: () => {
                onDeleteMediaChange(null);
              },
            },
          );
        }}
        onOpenChange={(open) => {
          if (!open) {
            onDeleteMediaChange(null);
          }
        }}
        open={Boolean(mediaToDelete)}
        title="Hapus Media"
      />
    </>
  );
}
