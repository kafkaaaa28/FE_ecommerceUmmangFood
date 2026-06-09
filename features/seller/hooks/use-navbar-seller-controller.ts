'use client';

import { useState } from 'react';
import { Bell, LogOut, User } from 'lucide-react';
import type { NavbarItem, NavbarUserViewModel } from '@/components/common/Navbar/navbar.types';
import { useLogout } from '@/features/auth/hooks/use.logout';

type UseNavbarSellerControllerParams = {
  name?: string | null;
  image?: string | null;
};

export const useNavbarSellerController = ({ name, image }: UseNavbarSellerControllerParams) => {
  const { handleLogout, isLoading } = useLogout();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navItems: NavbarItem[] = [
    { href: '/profile', label: 'Profil Saya', icon: User },
    { href: '/notifications', label: 'Notifikasi', icon: Bell },
    {
      href: '#',
      label: isLoading ? 'Keluar...' : 'Keluar',
      icon: LogOut,
      onClick: () => handleLogout(),
    },
  ];

  const navbarUser: NavbarUserViewModel = {
    state: 'authenticated',
    displayName: name ?? 'Seller',
    displayImage: image ?? '',
    navItems,
  };

  return {
    isSearchOpen,
    setIsSearchOpen,
    navbarUser,
  };
};
