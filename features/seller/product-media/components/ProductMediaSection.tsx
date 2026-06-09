import { GalleryVerticalEnd } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ProductMediaCard } from '@/features/seller/product-media/components/ProductMediaCard';
import type { ProductMedia } from '@/features/seller/product-media/types/product-media.types';

type ProductMediaSectionProps = {
  mediaItems: ProductMedia[];
  onDelete: (media: ProductMedia) => void;
  onEdit: (media: ProductMedia) => void;
  onPreview: (media: ProductMedia) => void;
};

export function ProductMediaSection({ mediaItems, onDelete, onEdit, onPreview }: ProductMediaSectionProps) {
  return (
    <Card className="border-border/70">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <GalleryVerticalEnd className="h-4 w-4 text-primary" />
          Media Level Produk
        </CardTitle>
      </CardHeader>
      <CardContent>
        {mediaItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed px-4 py-10 text-center text-sm text-muted-foreground">Belum ada media level produk.</div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {mediaItems.map((media) => (
              <ProductMediaCard key={media.id} media={media} onDelete={onDelete} onEdit={onEdit} onPreview={onPreview} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
