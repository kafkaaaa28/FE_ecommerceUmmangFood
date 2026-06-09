import Link from 'next/link';
import { NAV_LINKS } from './navbar.constants';

type NavbarDesktopLinksProps = {
  pathname: string;
};

export const NavbarDesktopLinks = ({ pathname }: NavbarDesktopLinksProps) => {
  return (
    <div className="hidden items-center space-x-1 lg:flex">
      {NAV_LINKS.map((link) => {
        const Icon = link.icon;
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.href}
            href={link.href}
            className={`flex items-center space-x-1 rounded-full px-3 py-2 text-sm font-medium transition-all ${isActive ? 'bg-[#7E102D] text-primary-foreground' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}
          >
            <Icon className="h-4 w-4" />
            <span>{link.label}</span>
          </Link>
        );
      })}
    </div>
  );
};
