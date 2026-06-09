import { Home, LayoutDashboard, LayoutGrid, LogOut, Package, Settings, Store, User } from 'lucide-react';
import type { NavLink, NavbarItem } from './navbar.types';

export const NAV_LINKS: NavLink[] = [
  { href: '/', label: 'Beranda', icon: Home },
  { href: '/categories', label: 'Kategori', icon: LayoutGrid },
  { href: '/products', label: 'Produk', icon: Package },
  { href: '/stores', label: 'Toko', icon: Store },
];

export const USER_NAV_ITEMS: NavbarItem[] = [
  { href: '/profile', label: 'Profil Saya', icon: User },
  {
    href: '/auth-redirect',
    label: 'Dashboard',
    icon: LayoutDashboard,
    roles: ['ADMIN', 'SELLER'],
  },
  { href: '/orders', label: 'Pesanan Saya', icon: Package },
  { href: '/address', label: 'Alamat Saya', icon: Store },
  { href: '/settings', label: 'Pengaturan', icon: Settings },
  { href: '/logout', label: 'Keluar', icon: LogOut },
];

export const SEARCH_PLACEHOLDER = 'Cari kategori sambal, atau produk...';
