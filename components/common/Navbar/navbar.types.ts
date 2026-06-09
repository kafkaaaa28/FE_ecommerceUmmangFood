import type { ComponentType } from 'react';
import type { LucideIcon } from 'lucide-react';

export type NavbarItem = {
  href: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  onClick?: () => void;
  roles?: string[];
};

export type NavLink = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export type NavbarUserViewModel =
  | {
      state: 'loading';
    }
  | {
      state: 'guest';
    }
  | {
      state: 'authenticated';
      displayName: string;
      displayImage: string;
      navItems: NavbarItem[];
    };
