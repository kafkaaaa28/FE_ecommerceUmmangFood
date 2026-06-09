'use client';

import { CreateVariantForm } from '@/features/seller/variants/form/CreateVariantForm';
import UploadProductMediaForm from '@/features/seller/product-media/form/UploadProductMediaForm';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Product } from '../../types/products.types';

type ProductAssetsDialogProps = {
  onOpenChange?: (open: boolean) => void;
  open?: boolean;
  product: Product | null;
};

export function ProductAssetsDialog({ onOpenChange, open, product }: ProductAssetsDialogProps) {
  if (!product) {
    return null;
  }

  const showCloseButton = onOpenChange && open !== undefined;

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border bg-muted/30 p-4">
        <h3 className="font-medium">{product.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {product.variants.length} varian tersimpan dan {product.productMedias.length} media level produk sudah terhubung.
        </p>
      </div>

      <Tabs className="space-y-4" defaultValue="variant">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="variant">Tambah Varian</TabsTrigger>
          <TabsTrigger value="upload">Upload Media</TabsTrigger>
        </TabsList>

        <TabsContent value="variant">
          <CreateVariantForm productId={product.id} />
        </TabsContent>

        <TabsContent value="upload">
          <UploadProductMediaForm productId={product.id} variants={product.variants} />
        </TabsContent>
      </Tabs>

      {showCloseButton ? (
        <div className="flex justify-end">
          <Button onClick={() => onOpenChange(false)} type="button" variant="outline">
            Tutup
          </Button>
        </div>
      ) : null}
    </div>
  );
}
