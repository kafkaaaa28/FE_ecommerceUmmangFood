import Link from 'next/link';
import { ArrowLeft, PencilLine } from 'lucide-react';
import { Button } from '@/components/ui/button';

type ProductDetailHeaderProps = {
  onEdit: () => void;
};

export function ProductDetailHeader({ onEdit }: ProductDetailHeaderProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <Button asChild variant="ghost">
        <Link href="/seller/products">
          <ArrowLeft className="h-4 w-4" />
          Kembali ke daftar produk
        </Link>
      </Button>

      <Button onClick={onEdit} variant="outline">
        <PencilLine className="h-4 w-4" />
        Edit Produk
      </Button>
    </div>
  );
}
