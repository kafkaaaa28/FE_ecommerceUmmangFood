import { ApiGetProductsPublic } from '@/features/seller/products/api/api';
import ProductsSectionClient from './ProductsSectionClient';

function EmptyProductsSection() {
  return (
    <section className="py-16 container mx-auto px-4 md:px-6">
      <div className="text-center py-20">
        <div className="inline-flex rounded-full bg-muted px-4 py-2 text-sm text-muted-foreground">Belum ada produk tersedia</div>
        <h2 className="mt-4 text-2xl font-semibold">Katalog sedang disiapkan</h2>
        <p className="mt-2 text-muted-foreground">Silakan cek kembali nanti untuk melihat produk terbaru kami.</p>
      </div>
    </section>
  );
}

export default async function ProductsSection() {
  const products = await ApiGetProductsPublic({
    status: 'ACTIVE',
  });
  if (products.length === 0) {
    return <EmptyProductsSection />;
  }

  return <ProductsSectionClient initialProducts={products} />;
}
