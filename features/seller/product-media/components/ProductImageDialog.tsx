'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import type { ImageGalleryState } from '../../products/lib/product-detail-gallery';

type ProductImageDialogProps = {
  gallery: ImageGalleryState | null;
  onOpenChange: (open: boolean) => void;
};

export function ProductImageDialog({ gallery, onOpenChange }: ProductImageDialogProps) {
  return (
    <Dialog open={Boolean(gallery)} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-hidden sm:max-w-4xl">
        {gallery ? <ProductImageDialogBody gallery={gallery} key={`${gallery.title}-${gallery.initialIndex}-${gallery.items.map((item) => item.id).join('-')}`} /> : null}
      </DialogContent>
    </Dialog>
  );
}

function ProductImageDialogBody({ gallery }: { gallery: ImageGalleryState }) {
  const [activeIndex, setActiveIndex] = useState(gallery.initialIndex);
  const activeItem = gallery.items[activeIndex] ?? gallery.items[0];

  return (
    <>
      <DialogHeader>
        <DialogTitle>{gallery.title}</DialogTitle>
        <DialogDescription>{`${gallery.items.length} gambar tersedia. Klik thumbnail untuk melihat ukuran lebih besar.`}</DialogDescription>
      </DialogHeader>

      <div className="space-y-4">
        <div className="overflow-hidden rounded-2xl border bg-muted/20">
          <img alt={activeItem.alt || gallery.title || 'Preview gambar'} className="max-h-[60vh] w-full object-contain" src={activeItem.url} />
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium">{activeItem.alt || 'Tanpa deskripsi gambar'}</p>
          {activeItem.label ? <p className="text-xs text-muted-foreground">{activeItem.label}</p> : null}
        </div>

        {gallery.items.length > 1 ? (
          <div className="grid max-h-40 grid-cols-4 gap-3 overflow-y-auto md:grid-cols-6">
            {gallery.items.map((item, index) => (
              <button
                key={item.id}
                className={`overflow-hidden rounded-xl border transition ${index === activeIndex ? 'border-primary ring-2 ring-primary/20' : 'border-border hover:border-primary/50'}`}
                onClick={() => setActiveIndex(index)}
                type="button"
              >
                <img alt={item.alt || `Thumbnail ${index + 1}`} className="h-20 w-full object-cover" src={item.url} />
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </>
  );
}
