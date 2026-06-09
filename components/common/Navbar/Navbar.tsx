'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { AppDrawer } from '../Drawer';
import { CartDrawerContainer } from '@/features/seller/cart/components/CartDrawerContainer';
import { useNavbarController } from '@/hooks/navbar/use-navbar-controller';
import { NavbarActions } from './NavbarActions';
import { NavbarBrand } from './NavbarBrand';
import { NavbarDesktopLinks } from './NavbarDesktopLinks';
import { NavbarMobileMenu } from './NavbarMobileMenu';
import { NavbarSearchField } from './NavbarSearchField';

export type NavbarProps = {
  name: string;
  image: string;
};

const Navbar = ({ name, image }: NavbarProps) => {
  const { pathname, cart, cartCount, wishlistCount, isAuthenticated, isScrolled, isSearchOpen, isCartDrawerOpen, navbarUser, toggleSearch, setIsCartDrawerOpen } = useNavbarController({ name, image });

  return (
    <>
      <header className={`fixed top-0 z-50 w-full transition-all duration-300 ${isScrolled ? 'bg-white/80 shadow-sm backdrop-blur-md dark:bg-gray-950/80' : 'bg-white dark:bg-gray-950'}`}>
        <nav className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between lg:h-20">
            <NavbarMobileMenu pathname={pathname} />
            <NavbarBrand />
            <NavbarDesktopLinks pathname={pathname} />

            <div className="mx-4 hidden max-w-md flex-1 md:flex">
              <NavbarSearchField />
            </div>

            <NavbarActions cartCount={cartCount} wishlistCount={wishlistCount} user={navbarUser} onOpenCart={() => setIsCartDrawerOpen(true)} onToggleSearch={toggleSearch} />
          </div>

          <AnimatePresence>
            {isSearchOpen && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="pb-4 md:hidden">
                <NavbarSearchField />
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </header>
      <div className="h-16 lg:h-20" />
      <AppDrawer direction="right" title={'Keranjang Saya'} description={'Daftar produk yang telah ditambahkan ke keranjang Anda.'} open={isCartDrawerOpen} onOpenChange={setIsCartDrawerOpen}>
        <CartDrawerContainer data={cart} isAuthenticated={isAuthenticated} isOpenDrawerCart={isCartDrawerOpen} />
      </AppDrawer>
    </>
  );
};

export default Navbar;
