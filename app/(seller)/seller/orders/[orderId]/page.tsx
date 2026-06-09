import { auth } from '@/auth/auth.config';
import { redirect } from 'next/navigation';
import SellerOrderDetailClient from './SellerOrderDetailClient';

export default async function SellerOrderDetailPage({ params }: { params: Promise<{ orderId: string }> }) {
  const session = await auth();
  if (!session?.user) redirect('/login?callbackUrl=/seller/orders');
  if (session.user.role !== 'SELLER') redirect('/403');
  const { orderId } = await params;
  return <SellerOrderDetailClient orderId={orderId} />;
}
