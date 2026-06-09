import ProductsClient from '@/features/seller/products/components/layout/ProductsClient';

type ProductsPageProps = {
  searchParams: Promise<{
    create?: string;
  }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;

  return <ProductsClient defaultCreateOpen={params.create === '1'} />;
}
