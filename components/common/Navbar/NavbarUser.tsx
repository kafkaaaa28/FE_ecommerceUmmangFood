'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { LogIn } from 'lucide-react';
import type { NavbarUserViewModel } from './navbar.types';

type NavbarUserProps = {
  user: NavbarUserViewModel;
};

export const NavbarUser = ({ user }: NavbarUserProps) => {
  if (user.state === 'loading') {
    return (
      <Button variant="ghost" className="relative rounded-full p-0" disabled>
        <Avatar className="h-8 w-8">
          <AvatarFallback></AvatarFallback>
        </Avatar>
      </Button>
    );
  }

  if (user.state === 'guest') {
    return (
      <Link href="/login">
        <Button variant="red">
          <LogIn className="h-4 w-4" />
          Masuk
        </Button>
      </Link>
    );
  }

  const { displayImage, displayName, navItems } = user;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative rounded-full p-0">
          <Avatar className="h-8 w-8">
            <AvatarImage src={displayImage} />
            <AvatarFallback>{displayName.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>{displayName}</DropdownMenuLabel>

        <DropdownMenuSeparator />
        {navItems.map((item) =>
          item.onClick ? (
            <DropdownMenuItem key={item.href} onClick={item.onClick} className="flex items-center">
              <item.icon className="mr-2 h-4 w-4" />
              {item.label}
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem asChild key={item.href}>
              <Link href={item.href} className="flex items-center">
                <item.icon className="mr-2 h-4 w-4" />
                {item.label}
              </Link>
            </DropdownMenuItem>
          ),
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
