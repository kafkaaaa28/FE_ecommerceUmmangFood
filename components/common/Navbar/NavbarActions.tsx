'use client';

import { Bell, Heart, Search, ShoppingCart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { NavbarUser } from './NavbarUser';
import type { NavbarUserViewModel } from './navbar.types';

type NavbarActionsProps = {
  cartCount: number;
  wishlistCount: number;
  user: NavbarUserViewModel;
  onOpenCart: () => void;
  onToggleSearch: () => void;
};

export const NavbarActions = ({ cartCount, wishlistCount, user, onOpenCart, onToggleSearch }: NavbarActionsProps) => {
  return (
    <div className="flex items-center space-x-2">
      <Button variant="ghost" size="icon" className="md:hidden" onClick={onToggleSearch}>
        <Search className="h-5 w-5" />
      </Button>

      <Button variant="ghost" size="icon" className="relative">
        <Heart className="h-5 w-5" />
        {wishlistCount > 0 && (
          <Badge variant="destructive" className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center p-0 text-xs">
            {wishlistCount}
          </Badge>
        )}
      </Button>

      <Button variant="ghost" size="icon" onClick={onOpenCart} className="relative">
        <ShoppingCart className="h-5 w-5" />
        {cartCount > 0 && (
          <Badge variant="destructive" className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center p-0 text-xs">
            {cartCount}
          </Badge>
        )}
      </Button>

      <Button variant="ghost" size="icon" className="relative">
        <Bell className="h-5 w-5" />
        <span className="absolute right-0 top-0 h-2 w-2 rounded-full bg-red-500" />
      </Button>

      <NavbarUser user={user} />
    </div>
  );
};
