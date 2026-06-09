import { auth } from '@/auth/auth.config';
import { redirect } from 'next/navigation';
import SellerOrdersClient from './SellerOrdersClient';

export default async function SellerOrdersPage() {
  const session = await auth();
  if (!session?.user) redirect('/login?callbackUrl=/seller/orders');
  if (session.user.role !== 'SELLER') redirect('/403');
  return <SellerOrdersClient />;
}
