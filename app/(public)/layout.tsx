import Navbar from '@/components/common/Navbar/Navbar';
import { getUserProfile } from '@/features/account/profile/api/api';

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const userProfile = await getUserProfile();
  return (
    <>
      <Navbar name={userProfile?.data?.name ?? 'User'} image={userProfile?.data?.image ?? ''} />
      {children}
    </>
  );
}
