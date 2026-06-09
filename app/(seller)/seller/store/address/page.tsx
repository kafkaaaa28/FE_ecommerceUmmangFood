import { redirect } from 'next/navigation';
import { auth } from '@/auth/auth.config';
import StoreAddressPageClient from '@/features/seller/store-address/components/StoreAddressPageClient';

export default async function SellerStoreAddressPage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/login?callbackUrl=/seller/store/address');
  }

  if (session.user.role !== 'SELLER') {
    redirect('/403');
  }

  return <StoreAddressPageClient />;
}
