import { Eye, PencilLine, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { ProductMedia } from '../types/product-media.types';

type ProductMediaCardProps = {
  media: ProductMedia;
  onDelete: (media: ProductMedia) => void;
  onEdit: (media: ProductMedia) => void;
  onPreview: (media: ProductMedia) => void;
};

export function ProductMediaCard({ media, onDelete, onEdit, onPreview }: ProductMediaCardProps) {
  return (
    <div className="flex gap-1 rounded-xl border bg-muted/20 p-2">
      <button className="shrink-0 overflow-hidden rounded-lg border bg-muted/40 cursor-pointer" onClick={() => onPreview(media)} type="button">
        <img alt={media.alt || 'Media produk'} className="h-24 w-24 object-cover transition hover:scale-[1.02]" src={media.url} />
      </button>

      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div className="space-y-1   ">
          <div className="flex flex-col gap-1">
            <div>
              {media.isPrimary && <Badge className="px-1.5 py-0 text-[10px]">Utama</Badge>}
              <Badge className="px-1.5 py-0 text-[10px]" variant="outline">
                #{media.sortOrder}
              </Badge>
            </div>
            <Badge className="px-1.5 py-0 text-[10px]" variant="secondary">
              {media.variantId ? 'Varian' : 'Produk'}
            </Badge>
          </div>

          <p className="text-[11px] text-muted-foreground">{media.type || 'IMAGE'}</p>
        </div>

        <div className="flex gap-1 pt-1">
          <Button className="h-7 w-7" onClick={() => onPreview(media)} size="icon" variant="outline">
            <Eye className="h-3.5 w-3.5" />
          </Button>
          <Button className="h-7 w-7" onClick={() => onEdit(media)} size="icon" variant="outline">
            <PencilLine className="h-3.5 w-3.5" />
          </Button>
          <Button className="h-7 w-7" onClick={() => onDelete(media)} size="icon" variant="ghost">
            <Trash2 className="h-3.5 w-3.5 text-destructive" />
          </Button>
        </div>
      </div>
    </div>
  );
}
