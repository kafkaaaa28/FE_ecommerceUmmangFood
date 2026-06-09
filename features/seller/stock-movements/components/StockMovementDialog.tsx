import { FormDialog } from '@/components/common/Dialog/DialogForm';
import type { ProductVariant } from '../../variants/types/variants.types';
import { StockMovementForm } from '../form/StockMovementForm';

type StockMovementDialogProps = {
  setStockVariant: (variant: ProductVariant | null) => void;
  productId: string;
  variant: ProductVariant | null;
};

export function StockMovementDialog({ setStockVariant, productId, variant }: StockMovementDialogProps) {
  return (
    <FormDialog
      className="sm:max-w-2xl"
      description="Catat stok masuk, stok keluar, atau penyesuaian manual untuk varian ini."
      onOpenChange={(open) => {
        if (!open) {
          setStockVariant(null);
        }
      }}
      open={Boolean(variant)}
      title="Update Stok Varian"
    >
      {variant ? (
        <StockMovementForm
          onCancel={() => {
            setStockVariant(null);
          }}
          productId={productId}
          variant={variant}
        />
      ) : null}
    </FormDialog>
  );
}
