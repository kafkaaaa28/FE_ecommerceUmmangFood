'use client';

import { Zap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { Product } from '@/features/seller/products/types/products.types';
import { useProductsSectionController } from '@/hooks/products/use-products-section-controller';
import { ProductCatalogCardContainer } from './components/ProductCatalogCardContainer';
import { ProductsSectionPagination } from './components/ProductsSectionPagination';
import { ProductsSectionStats } from './components/ProductsSectionStats';
import { ProductsSectionToolbar } from './components/ProductsSectionToolbar';
import { ProductsSectionTrustBadges } from './components/ProductsSectionTrustBadges';

type ProductsSectionClientProps = {
  initialProducts: Product[];
};

export default function ProductsSectionClient({ initialProducts }: ProductsSectionClientProps) {
  const { categories, stats, sortBy, selectedCategory, activePage, paginatedProducts, totalPages, setCurrentPage, onCategoryChange, onSortChange } = useProductsSectionController({
    initialProducts,
  });

  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-12 dark:from-gray-950 dark:to-gray-900 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-10 text-center">
          <Badge className="mb-4 gap-2 bg-primary/10 px-4 py-1 text-sm text-primary">
            <Zap className="h-3 w-3" />
            Koleksi Produk
          </Badge>
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">Produk Unggulan Kami</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">Temukan berbagai produk berkualitas dengan harga terbaik</p>
        </div>

        <ProductsSectionStats stats={stats} />

        <ProductsSectionToolbar categories={categories} selectedCategory={selectedCategory} sortBy={sortBy} onCategoryChange={onCategoryChange} onSortChange={onSortChange} />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {paginatedProducts.map((product) => (
            <ProductCatalogCardContainer key={product.id} product={product} />
          ))}
        </div>

        <ProductsSectionPagination currentPage={activePage} totalPages={totalPages} onPageChange={setCurrentPage} />

        <ProductsSectionTrustBadges />
      </div>
    </section>
  );
}
