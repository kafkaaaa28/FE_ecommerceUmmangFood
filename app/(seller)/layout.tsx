import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { getUserProfile } from '@/features/account/profile/api/api';
import { AppSidebarSeller } from '@/features/seller/components/AppSidebarSeller';
import NavbarSeller from '@/features/seller/components/NavbarSeller';

export default async function Layout({ children }: { children: React.ReactNode }) {
  const userProfile = await getUserProfile();

  return (
    <SidebarProvider>
      <div className="flex">
        <AppSidebarSeller />
      </div>
      <SidebarInset className="min-w-0 overflow-x-hidden transition-all duration-300 ease-in-out">
        <div className="fixed top-0 left-0 right-0 z-50">
          <NavbarSeller name={userProfile.data?.name} image={userProfile.data?.image} />
        </div>
        <div className="min-w-0 pt-17">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
