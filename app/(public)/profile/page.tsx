import type { Metadata } from 'next';
import { getUserProfile } from '@/features/account/profile/api/api';
import { ProfileHeader } from '@/features/account/profile/components/Profile/ProfileHeader';
import { ProfileSidebar } from '@/features/account/profile/components/Profile/ProfileSidebar';
import { ProfileTabs } from '@/features/account/profile/components/Profile/ProfileTabs';
import { ProfileNotLogin } from '@/features/account/profile/components/Profile/ProfileNotLogin';
export const metadata: Metadata = {
  title: 'Profil Saya',
  description: 'Kelola profil, alamat, pembayaran, pesanan, wishlist, dan pengaturan akun Anda.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function ProfilePage() {
  const profile = await getUserProfile();
  if (!profile) {
    return <ProfileNotLogin />;
  }

  return (
    <main className="min-h-screen pb-10 pt-6">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="flex flex-col gap-10 lg:flex-row">
          <aside className="order-2 lg:order-1 lg:w-1/4">
            <ProfileSidebar profile={profile} />
          </aside>

          <section className="order-1 space-y-6 lg:order-2 lg:w-3/4">
            <ProfileHeader profile={profile} />
            <ProfileTabs profile={profile} />
          </section>
        </div>
      </div>
    </main>
  );
}
