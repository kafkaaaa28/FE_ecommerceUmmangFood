import { Plus, Shapes, Tag } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

type HeaderProductsProps = {
  productCount: number;
  categoryCount: number;
  setOpen: (open: boolean) => void;
};

export default function HeaderProducts({ productCount, categoryCount, setOpen }: HeaderProductsProps) {
  return (
    <section className="relative overflow-hidden rounded-3xl border bg-[linear-gradient(135deg,rgba(140,14,40,0.10),rgba(140,14,40,0.02)_50%,transparent_100%)] p-6 shadow-sm sm:p-8">
      <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -bottom-12 left-12 h-28 w-28 rounded-full bg-primary/8 blur-3xl" />

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-4">
          <Badge variant="outline" className="bg-background/80 backdrop-blur">
            Katalog Produk
          </Badge>

          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight">Kelola produk dengan tampilan yang rapi dan siap dijual</h1>
            <p className="text-sm leading-6 text-muted-foreground sm:text-base">
              Atur daftar produk, status publikasi, varian, dan kategori dari satu dashboard yang lebih nyaman dipakai setiap hari.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2 rounded-full border bg-background/80 px-3 py-1.5 backdrop-blur">
              <Shapes className="h-4 w-4 text-primary" />
              <span>{productCount} produk tersimpan</span>
            </div>
            <div className="flex items-center gap-2 rounded-full border bg-background/80 px-3 py-1.5 backdrop-blur">
              <Tag className="h-4 w-4 text-primary" />
              <span>{categoryCount} kategori siap dipakai</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button
            className="w-full sm:w-auto"
            size="lg"
            onClick={() => {
              setOpen(true);
            }}
          >
            <Plus className="h-4 w-4" />
            Tambah Produk
          </Button>
        </div>
      </div>
    </section>
  );
}
