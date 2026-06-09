'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useAuthSession } from '@/features/auth/hooks/use-auth-session';
import { useGetCart } from '@/features/seller/cart/hooks/use-cart';
import { useGetWishlist } from '@/features/seller/wishlist/hooks/usewishlist';
import { USER_NAV_ITEMS } from '@/components/common/Navbar/navbar.constants';
import type { NavbarUserViewModel } from '@/components/common/Navbar/navbar.types';

type UseNavbarControllerParams = {
  name: string;
  image: string;
};

export const useNavbarController = ({ name, image }: UseNavbarControllerParams) => {
  const { user: currentUser, status, isAuthenticated } = useAuthSession();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const pathname = usePathname();

  const { data: cart } = useGetCart({ enabled: isAuthenticated });
  const { data: wishlist } = useGetWishlist({ enabled: isAuthenticated });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  let navbarUser: NavbarUserViewModel;

  if (status === 'loading') {
    navbarUser = { state: 'loading' };
  } else if (!isAuthenticated || !currentUser) {
    navbarUser = { state: 'guest' };
  } else {
    const filteredNavItems = USER_NAV_ITEMS.filter((item) => {
      if (!item.roles) return true;
      return item.roles.includes(currentUser.role);
    });

    navbarUser = {
      state: 'authenticated',
      displayName: name || 'User',
      displayImage: image || '',
      navItems: filteredNavItems,
    };
  }

  return {
    pathname,
    cart,
    cartCount: cart?.totalQuantity ?? 0,
    wishlistCount: wishlist?.length ?? 0,
    isAuthenticated,
    isScrolled,
    isSearchOpen,
    isCartDrawerOpen,
    navbarUser,
    toggleSearch: () => setIsSearchOpen((prev) => !prev),
    setIsCartDrawerOpen,
  };
};
