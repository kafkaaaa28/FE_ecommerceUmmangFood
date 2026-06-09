import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function ProductDetailLoading() {
  return (
    <div className="space-y-6 p-6">
      <Skeleton className="h-10 w-40" />
      <Skeleton className="h-48 w-full rounded-3xl" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-28 rounded-3xl" />
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Skeleton className="h-[32rem] rounded-3xl" />
        <div className="space-y-6">
          <Skeleton className="h-72 rounded-3xl" />
          <Skeleton className="h-72 rounded-3xl" />
        </div>
      </div>
    </div>
  );
}

export function ProductDetailError() {
  return (
    <div className="space-y-6 p-6">
      <Button asChild variant="ghost">
        <Link href="/seller/products">
          <ArrowLeft className="h-4 w-4" />
          Kembali ke daftar produk
        </Link>
      </Button>

      <Card>
        <CardContent className="py-16 text-center">
          <p className="text-sm text-destructive">Detail produk belum bisa dimuat. Coba refresh halaman</p>
        </CardContent>
      </Card>
    </div>
  );
}
