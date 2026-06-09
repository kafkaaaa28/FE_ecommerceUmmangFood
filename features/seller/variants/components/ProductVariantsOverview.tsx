import { ImageIcon, Package2, PackagePlus, PencilLine, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ProductMediaCard } from '@/features/seller/product-media/components/ProductMediaCard';
import type { ProductMedia } from '@/features/seller/product-media/types/product-media.types';
import { getVariantAvailableStock } from '@/features/seller/variants/lib/variant.helpers';
import type { ProductVariant } from '@/features/seller/variants/types/variants.types';
import { formatCurrencyID } from '@/lib/utils/format';
import { buildVariantGallery, getVariantPreviewUrl } from '../../products/lib/product-detail-gallery';

type ProductVariantsOverviewProps = {
  onDeleteMedia: (media: ProductMedia) => void;
  onDeleteVariant: (variant: ProductVariant) => void;
  onEditMedia: (media: ProductMedia) => void;
  onEditVariant: (variant: ProductVariant) => void;
  onPreviewMedia: (media: ProductMedia) => void;
  onPreviewVariant: (variant: ProductVariant) => void;
  onUpdateStock: (variant: ProductVariant) => void;
  variants: ProductVariant[];
};

export function ProductVariantsOverview({ onDeleteMedia, onDeleteVariant, onEditMedia, onEditVariant, onPreviewMedia, onPreviewVariant, onUpdateStock, variants }: ProductVariantsOverviewProps) {
  if (variants.length === 0) {
    return <div className="rounded-2xl border border-dashed px-4 py-10 text-center text-sm text-muted-foreground">Belum ada varian. Tambahkan varian baru dari panel pengelolaan di bawah.</div>;
  }

  return (
    <div className="grid gap-4">
      {variants.map((variant) => {
        const previewUrl = getVariantPreviewUrl(variant);
        const availableStock = getVariantAvailableStock(variant);
        const variantGallery = buildVariantGallery(variant);
        const canUpdateStock = Boolean(variant.inventory?.id);

        return (
          <div key={variant.id} className="space-y-4 rounded-2xl border bg-muted/20 p-4">
            <div className="flex items-start gap-4">
              <button
                className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border bg-muted bg-cover bg-center text-primary"
                onClick={() => {
                  if (variantGallery.length > 0) {
                    onPreviewVariant(variant);
                  }
                }}
                type="button"
              >
                {previewUrl ? <img alt={variant.variantName} className="h-full w-full object-cover" src={previewUrl} /> : <Package2 className="h-6 w-6" />}
              </button>

              <div className="min-w-0 flex-1 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-semibold">{variant.variantName}</h3>
                  <Badge variant={variant.isActive ? 'default' : 'secondary'}>{variant.isActive ? 'Aktif' : 'Nonaktif'}</Badge>
                  <Badge variant="outline">{variant.sku}</Badge>
                </div>

                <div className="grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
                  <p>Harga: {variant.price !== null ? formatCurrencyID(variant.price) : '-'}</p>
                  <p>Berat: {variant.weightGram !== null ? `${variant.weightGram} gram` : '-'}</p>
                  <p>Stok Gudang: {variant.inventory?.onHand ?? 0}</p>
                  <p>Stok Siap Jual: {availableStock}</p>
                  <p>Stok Dipesan / Sedang Diproses: {variant.inventory?.reserved ?? 0}</p>
                  <p>Media terhubung: {variant.productMedias.length}</p>
                </div>

                {variantGallery.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    <Button onClick={() => onPreviewVariant(variant)} size="sm" type="button" variant="outline">
                      <ImageIcon className="h-4 w-4" />
                      Lihat gambar
                    </Button>
                    <Button onClick={() => onEditVariant(variant)} size="sm" type="button" variant="outline">
                      <PencilLine className="h-4 w-4" />
                      Edit varian
                    </Button>
                    <Button disabled={!canUpdateStock} onClick={() => onUpdateStock(variant)} size="sm" type="button" variant="outline">
                      <PackagePlus className="h-4 w-4" />
                      Update stok
                    </Button>
                    <Button className="text-destructive hover:text-destructive" onClick={() => onDeleteVariant(variant)} size="sm" type="button" variant="outline">
                      <Trash2 className="h-4 w-4" />
                      Hapus varian
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm text-muted-foreground">Belum ada media yang terhubung ke varian ini.</p>
                    <Button onClick={() => onEditVariant(variant)} size="sm" type="button" variant="outline">
                      <PencilLine className="h-4 w-4" />
                      Edit varian
                    </Button>
                    <Button disabled={!canUpdateStock} onClick={() => onUpdateStock(variant)} size="sm" type="button" variant="outline">
                      <PackagePlus className="h-4 w-4" />
                      Update stok
                    </Button>
                    <Button className="text-destructive hover:text-destructive" onClick={() => onDeleteVariant(variant)} size="sm" type="button" variant="outline">
                      <Trash2 className="h-4 w-4" />
                      Hapus varian
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {variant.productMedias.length > 0 ? (
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {variant.productMedias.map((media) => (
                  <ProductMediaCard key={media.id} media={media} onDelete={onDeleteMedia} onEdit={onEditMedia} onPreview={onPreviewMedia} />
                ))}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
