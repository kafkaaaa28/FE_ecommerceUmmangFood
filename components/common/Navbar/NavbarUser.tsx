'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { toast } from 'sonner';
import { LogOut, User, Package, Truck, Settings, LogIn } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { logoutCurrent } from '@/features/auth/auth.usecases';
import { useRouter } from 'next/navigation';
import { useLogout } from '@/features/auth/hooks/use.logout';
export const NavbarUser = () => {
  const { data: session, status } = useSession();
  const user = session?.user;
  const { handleLogout, isLoading } = useLogout();
  const router = useRouter();
  if (status === 'loading') {
    return (
      <Button variant="ghost" className="relative rounded-full p-0" disabled>
        <Avatar className="h-8 w-8">
          <AvatarFallback>...</AvatarFallback>
        </Avatar>
      </Button>
    );
  }

  if (status === 'unauthenticated') {
    return (
      <Link href="/login">
        <Button variant="red">
          <LogIn className="h-4 w-4" />
          Masuk
        </Button>
      </Link>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative rounded-full p-0">
          <Avatar className="h-8 w-8">
            <AvatarImage src={'https://github.com/shadcn.png'} />
            <AvatarFallback>{user?.name?.slice(0, 2).toUpperCase() ?? 'U'}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>{user?.name ?? 'User'}</DropdownMenuLabel>

        <DropdownMenuSeparator />

        <DropdownMenuItem asChild>
          <Link href="/profile" className="flex items-center">
            <User className="mr-2 h-4 w-4" />
            Profil Saya
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <Link href="/orders" className="flex items-center">
            <Package className="mr-2 h-4 w-4" />
            Pesanan Saya
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <Link href="/addresses" className="flex items-center">
            <Truck className="mr-2 h-4 w-4" />
            Alamat Pengiriman
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem asChild>
          <Link href="/settings" className="flex items-center">
            <Settings className="mr-2 h-4 w-4" />
            Pengaturan
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem className="flex items-center text-red-600 focus:text-red-600" onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          {isLoading ? 'Loading...' : 'Keluar'}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
