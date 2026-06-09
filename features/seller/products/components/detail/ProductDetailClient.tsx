'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetCategories } from '@/features/seller/categories/hooks/use-categories';
import { useProductDetailController } from '../../controllers/useProductDetailController';
import { useUpdateProductController } from '../../controllers/UpdateProductController';
import { useGetProductById } from '../../hooks/use-products';
import { ProductAssetsDialog } from './ProductAssetsDialog';
import { ProductDetailError, ProductDetailLoading } from './ProductDetailState';
import { ProductDetailHeader } from './ProductDetailHeader';
import { ProductEditDialog } from './ProductEditDialog';
import { ProductImageDialog } from '../../../product-media/components/ProductImageDialog';
import { ProductMediaDialogs } from '../../../product-media/components/ProductMediaDialogs';
import { ProductMediaSection } from '../../../product-media/components/ProductMediaSection';
import { ProductOverviewCard } from './ProductOverviewCard';
import { ProductSummaryCard } from './ProductSummaryCard';
import { ProductVariantDialogs } from '@/features/seller/variants/components/ProductVariantDialogs';
import { ProductVariantsOverview } from '@/features/seller/variants/components/ProductVariantsOverview';
import { StockMovementDialog } from '@/features/seller/stock-movements/components/StockMovementDialog';

type ProductDetailClientProps = {
  productId: string;
};

export default function ProductDetailClient({ productId }: ProductDetailClientProps) {
  const { data: product, isError: isProductError, isLoading: isProductLoading } = useGetProductById(productId);
  const { data: categories } = useGetCategories();
  const updateProductController = useUpdateProductController(product ?? null);
  const { editOpen, form, handleEditSubmit, setEditOpen, updateMutation } = updateProductController;
  const detailController = useProductDetailController(product);
  const {
    closeGallery,
    gallery,
    mediaToDelete,
    previewMainImage,
    previewMedia,
    previewVariant,
    productLevelMedia,
    selectedMedia,
    selectedVariant,
    setMediaToDelete,
    setSelectedMedia,
    setSelectedVariant,
    setStockVariant,
    setVariantToDelete,
    stockVariant,
    variantToDelete,
    variants,
  } = detailController;

  if (isProductLoading) {
    return <ProductDetailLoading />;
  }

  if (isProductError || !product) {
    return <ProductDetailError />;
  }

  return (
    <>
      <div className="space-y-6 p-6">
        <ProductDetailHeader onEdit={() => setEditOpen(true)} />
        <ProductOverviewCard onPreviewMainImage={previewMainImage} product={product} />

        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <Card className="border-border/70">
            <CardHeader>
              <CardTitle>Kelola Varian dan Media</CardTitle>
            </CardHeader>
            <CardContent>
              <ProductAssetsDialog product={product} />
            </CardContent>
          </Card>

          <div className="space-y-6">
            <ProductMediaSection mediaItems={productLevelMedia} onDelete={setMediaToDelete} onEdit={setSelectedMedia} onPreview={previewMedia} />
            <ProductSummaryCard product={product} />
          </div>
        </div>

        <Card className="border-border/70">
          <CardHeader>
            <CardTitle>Varian Tersimpan</CardTitle>
            <CardDescription>Bagian ini menampilkan media per varian. Tombol `Lihat gambar` akan membuka gallery gambar milik varian tersebut.</CardDescription>
          </CardHeader>
          <CardContent>
            <ProductVariantsOverview
              onDeleteMedia={setMediaToDelete}
              onDeleteVariant={setVariantToDelete}
              onEditMedia={setSelectedMedia}
              onEditVariant={setSelectedVariant}
              onPreviewMedia={previewMedia}
              onPreviewVariant={previewVariant}
              onUpdateStock={setStockVariant}
              variants={variants}
            />
          </CardContent>
        </Card>
      </div>

      <ProductEditDialog categories={categories?.data ?? []} form={form} isLoading={updateMutation.isPending} onOpenChange={setEditOpen} onSubmit={handleEditSubmit} open={editOpen} />

      <ProductMediaDialogs mediaToDelete={mediaToDelete} onDeleteMediaChange={setMediaToDelete} onSelectedMediaChange={setSelectedMedia} productId={product.id} selectedMedia={selectedMedia} variants={variants} />

      <ProductVariantDialogs onSelectedVariantChange={setSelectedVariant} onVariantToDeleteChange={setVariantToDelete} productId={product.id} selectedVariant={selectedVariant} variantToDelete={variantToDelete} />

      <StockMovementDialog setStockVariant={setStockVariant} productId={product.id} variant={stockVariant} />

      <ProductImageDialog gallery={gallery} onOpenChange={closeGallery} />
    </>
  );
}
