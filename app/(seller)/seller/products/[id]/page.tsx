import ProductDetailClient from '@/features/seller/products/components/detail/ProductDetailClient';

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  if (!id) {
    return <div>Product ID is required</div>;
  }
  return <ProductDetailClient productId={id} />;
}
