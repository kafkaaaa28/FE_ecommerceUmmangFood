'use client';

import { useGetCategories } from '@/features/seller/categories/hooks/use-categories';
import { CreateProductController } from '../../controllers/CreateProductController';
import { useGetProducts } from '../../hooks/use-products';
import HeaderProducts from './HeaderProducts';
import { ListProducts } from '../list/ListProducts';
import StatsProducts from '../list/StatsProducts';

type ProductsClientProps = {
  defaultCreateOpen?: boolean;
};

export default function ProductsClient({ defaultCreateOpen = false }: ProductsClientProps) {
  const { data: categories, isError: isCategoriesError, isLoading: isCategoriesLoading } = useGetCategories();
  const { data: products, isError: isProductsError, isLoading: isProductsLoading } = useGetProducts();
  const createProductController = CreateProductController(defaultCreateOpen);
  const { createMutation, form, onSubmit, open, setOpen } = createProductController;
  return (
    <div className="space-y-6 p-6">
      <HeaderProducts categoryCount={categories?.data?.length ?? 0} productCount={products?.length ?? 0} setOpen={setOpen} />
      <StatsProducts products={products ?? []} />
      <ListProducts
        categories={categories?.data ?? []}
        createForm={form}
        isCategoriesError={isCategoriesError}
        isCategoriesLoading={isCategoriesLoading}
        isCreating={createMutation.isPending}
        isProductsError={isProductsError}
        isProductsLoading={isProductsLoading}
        onCreateSubmit={onSubmit}
        openCreate={open}
        products={products ?? []}
        setOpenCreate={setOpen}
      />
    </div>
  );
}
