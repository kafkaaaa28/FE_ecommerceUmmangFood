import type { Metadata } from 'next';
import { getUserProfile } from '@/features/account/profile/api/api';
import { ProfileHeader } from '@/features/account/profile/components/Profile/ProfileHeader';
import { ProfileSidebar } from '@/features/account/profile/components/Profile/ProfileSidebar';
import { ProfileTabs } from '@/features/account/profile/components/Profile/ProfileTabs';
import { ProfileNotLogin } from '@/features/account/profile/components/Profile/ProfileNotLogin';
import DialogLogout from '@/components/common/Dialog/DilaogLogout';
import { ProfileContentClient } from '@/features/account/profile/components/Profile/ProfileContentClient';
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
  if (profile.kind === 'guest') return <ProfileNotLogin />;
  if (profile.kind === 'error' && profile.shouldAutoLogout) return <DialogLogout open />;
  if (profile.kind === 'error') return <div>Gagal memuat profil.</div>;

  return (
    <main className="min-h-screen pb-10 pt-6">
      <div className="container mx-auto max-w-7xl px-4">
        <ProfileContentClient profile={profile.data.data} />
      </div>
    </main>
  );
}
