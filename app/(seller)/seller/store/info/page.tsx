import { redirect } from 'next/navigation';
import { auth } from '@/auth/auth.config';
import StoreInfoPageClient from '@/features/seller/store-address/components/StoreInfoPageClient';

export default async function SellerStoreInfoPage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/login?callbackUrl=/seller/store/info');
  }

  if (session.user.role !== 'SELLER') {
    redirect('/403');
  }

  return <StoreInfoPageClient />;
}
