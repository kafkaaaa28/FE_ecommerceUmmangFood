import { Input } from '@base-ui/react';
import { Package, Search, Tag } from 'lucide-react';
import type { SearchCatalogCategory, SearchCatalogProduct } from '../api/api.client';
import { Skeleton } from '@/components/ui/skeleton';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchCatalogController } from '../hooks/use-search-catalog-controller';

const SearchCatalog = ({ setIsSearchOpen }: { setIsSearchOpen: (isOpen: boolean) => void }) => {
  const { query, products, categories, isError, isPending, shouldShowResults, onQueryChange, closeResults } = useSearchCatalogController({
    setIsSearchOpen,
  });
  return (
    <div className="relative w-full">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />

      <Input
        type="search"
        placeholder="Cari produk, kategori..."
        className="w-full pl-10 pr-4 py-2 rounded-full border-gray-200 dark:border-gray-700 focus:border-primary bg-gray-100 "
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
      />

      {shouldShowResults && (
        <div className="absolute left-0 right-0 top-full mt-2 z-50 rounded-xl border bg-white dark:bg-gray-900 shadow-lg overflow-hidden">
          {/* 🔄 Skeleton */}
          {isPending && (
            <div className="p-3 space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3">
                  <Skeleton className="h-10 w-10 rounded-md" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {!isPending && isError && <div className="p-4 text-sm text-red-500">Gagal memuat data</div>}

          {!isPending && !isError && products.length === 0 && categories.length === 0 && <div className="p-4 text-sm text-gray-500">Tidak ditemukan</div>}

          {!isPending && !isError && (
            <div className="max-h-80 overflow-y-auto">
              {products.length > 0 && (
                <>
                  <p className="px-3 py-2 text-xs text-gray-500">Produk</p>
                  {products.map((product: SearchCatalogProduct) => (
                    <Link key={product.id} onClick={closeResults} href={`/seller/products/${product.id}`} className="flex items-center gap-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer">
                      {product.productMedias?.[0]?.url ? (
                        <Image src={product.productMedias[0].url} alt={product.name} width={40} height={40} className="h-10 w-10 rounded-md object-cover" />
                      ) : (
                        <div className="h-10 w-10 bg-gray-200 flex items-center justify-center rounded-md">
                          <Package className="h-5 w-5 text-gray-400" />
                        </div>
                      )}

                      <span className="text-sm truncate">{product.name}</span>
                    </Link>
                  ))}
                </>
              )}

              {categories.length > 0 && (
                <>
                  <p className="px-3 py-2 text-xs text-gray-500">Kategori</p>
                  {categories.map((category: SearchCatalogCategory) => (
                    <Link
                      key={category.id}
                      href={`/seller/products/categories?category=${encodeURIComponent(category.slug)}`}
                      onClick={closeResults}
                      className="flex items-center gap-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                    >
                      <Tag className="h-5 w-5 text-gray-400" />
                      <p className="text-sm">{category.name}</p>
                    </Link>
                  ))}
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchCatalog;
