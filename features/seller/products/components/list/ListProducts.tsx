'use client';

import { Search, ShoppingBag } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { FormDialog } from '@/components/common/Dialog/DialogForm';
import { ConfirmDeleteDialog } from '@/components/common/Dialog/DialogDelete';
import { ResponseCategory } from '@/features/seller/categories/categories.types';
import { CreateProductController } from '../../controllers/CreateProductController';
import { useProductListController } from '../../controllers/useProductListController';
import { ALL_CATEGORIES_FILTER, ALL_STATUSES_FILTER, UNCATEGORIZED_FILTER } from '../../lib/products.filters';
import type { ProductStatusFilter } from '../../lib/products.filters';
import { CreateProductSchema, UpdateProductSchema } from '../../schema/products.schema';
import type { Product } from '../../types/products.types';
import { ProductCard } from './ProductCard';
import { ProductFormFields } from '../form/ProductFormFields';

type ListProductsProps = {
  categories: ResponseCategory[];
  createForm: ReturnType<typeof CreateProductController>['form'];
  isCategoriesError: boolean;
  isCategoriesLoading: boolean;
  isCreating: boolean;
  isProductsError: boolean;
  isProductsLoading: boolean;
  onCreateSubmit: ReturnType<typeof CreateProductController>['onSubmit'];
  openCreate: boolean;
  products: Product[];
  setOpenCreate: (open: boolean) => void;
};

export function ListProducts({ categories, createForm, isCategoriesError, isCategoriesLoading, isCreating, isProductsError, isProductsLoading, onCreateSubmit, openCreate, products, setOpenCreate }: ListProductsProps) {
  const {
    deleteMutation,
    filteredProducts,
    filters,
    handleDeleteOpenChange,
    handleEditOpenChange,
    onConfirmDeleteProduct,
    onDeleteProduct,
    onEditProduct,
    openDeleteProduct,
    selectedProduct,
    setCategoryFilter,
    setSearchTerm,
    setStatusFilter,
    updateProductController,
  } = useProductListController(products);
  const { editOpen, form, handleEditSubmit, updateMutation } = updateProductController;
  if (isProductsError || isCategoriesError) {
    return (
      <Card>
        <CardContent className="py-16 text-center">
          <p className="text-sm text-destructive">Data produk belum bisa dimuat. Coba refresh halaman atau cek koneksi API produk.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card className="border-border/70">
        <CardHeader className="gap-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <CardTitle>Daftar Produk</CardTitle>
              <CardDescription>{filteredProducts.length} produk tampil pada katalog seller</CardDescription>
            </div>

            <div className="grid gap-3 lg:grid-cols-3">
              <div className="relative min-w-0 sm:min-w-72">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input className="pl-9" onChange={(event) => setSearchTerm(event.target.value)} placeholder="Cari nama, slug, SKU varian..." value={filters.searchTerm} />
              </div>

              <Select disabled={isCategoriesLoading} onValueChange={setCategoryFilter} value={filters.categoryId}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Filter kategori" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL_CATEGORIES_FILTER}>Semua kategori</SelectItem>
                  <SelectItem value={UNCATEGORIZED_FILTER}>Tanpa kategori</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select onValueChange={(value) => setStatusFilter(value as ProductStatusFilter)} value={filters.status}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Filter status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL_STATUSES_FILTER}>Semua status</SelectItem>
                  <SelectItem value="DRAFT">Draft</SelectItem>
                  <SelectItem value="ACTIVE">Aktif</SelectItem>
                  <SelectItem value="INACTIVE">Nonaktif</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {isProductsLoading ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="space-y-3 rounded-3xl border p-5">
                  <Skeleton className="h-16 w-full rounded-2xl" />
                  <Skeleton className="h-5 w-2/3" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-24 w-full rounded-2xl" />
                  <div className="grid grid-cols-2 gap-3">
                    <Skeleton className="h-20 rounded-2xl" />
                    <Skeleton className="h-20 rounded-2xl" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Skeleton className="h-9 rounded-xl" />
                    <Skeleton className="h-9 rounded-xl" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-dashed px-6 py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-semibold">{products.length === 0 ? 'Belum ada produk di katalog' : 'Produk tidak ditemukan'}</h3>
                <p className="max-w-md text-sm text-muted-foreground">
                  {products.length === 0 ? 'Mulai tambahkan produk pertama agar katalog toko kamu terlihat lebih siap dan profesional.' : 'Coba ubah kata kunci pencarian atau filter kategori supaya hasilnya lebih relevan.'}
                </p>
              </div>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} onDelete={onDeleteProduct} onEdit={onEditProduct} product={product} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <FormDialog className="sm:max-w-2xl" description="Lengkapi informasi inti produk untuk mulai membangun katalog seller." onOpenChange={setOpenCreate} open={openCreate} title="Tambah Produk Baru">
        <ProductFormFields<CreateProductSchema> categories={categories} form={createForm} isLoading={isCreating} onCancel={() => setOpenCreate(false)} onSubmit={onCreateSubmit} submitLabel="Simpan Produk" />
      </FormDialog>

      <FormDialog className="sm:max-w-2xl" description="Perbarui informasi produk agar katalog tetap rapi dan selalu akurat." onOpenChange={handleEditOpenChange} open={editOpen} title="Edit Produk">
        <ProductFormFields<UpdateProductSchema> categories={categories} form={form} isLoading={updateMutation.isPending} onCancel={() => handleEditOpenChange(false)} onSubmit={handleEditSubmit} submitLabel="Simpan Perubahan" />
      </FormDialog>

      <ConfirmDeleteDialog
        confirmText="Ya, hapus"
        description={`Produk "${selectedProduct?.name || ''}" akan dihapus dari katalog. Tindakan ini tidak bisa dibatalkan.`}
        isLoading={deleteMutation.isPending}
        onConfirm={onConfirmDeleteProduct}
        onOpenChange={handleDeleteOpenChange}
        open={openDeleteProduct}
        title="Hapus Produk"
      />
    </>
  );
}
