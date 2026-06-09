'use client';
import { NavbarUser } from '@/components/common/Navbar/NavbarUser';
import { Search } from 'lucide-react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import SearchCatalog from './SearchCatalog';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavbarSellerController } from '../hooks/use-navbar-seller-controller';

const NavbarSeller = ({ name, image }: { name?: string | null; image?: string | null }) => {
  const { isSearchOpen, setIsSearchOpen, navbarUser } = useNavbarSellerController({ name, image });
  return (
    <nav className="bg-[#FAFAFA]/80 backdrop-blur-md border-b relative z-50 w-full border-[#E8D8DE] px-6">
      <div className="h-[70px] flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center p-3">
            <div className="flex w-full items-center overflow-hidden justify-center gap-2">
              <Avatar className="h-10 w-10 border-2 border-primary/20">
                <AvatarImage src="/ummangLogo.png" alt="Ummang Food" />
                <AvatarFallback>UF</AvatarFallback>
              </Avatar>

              <span className="text-md whitespace-nowrap font-bold">Ummang Food</span>
            </div>
          </div>

          <SidebarTrigger className="hover:bg-primary/10" />

          <div className="hidden lg:flex flex-col justify-center gap-1 max-w-[70%]">
            <h1 className="text-2xl font-semibold text-[#31111A] leading-tight">Dashboard Penjual</h1>
            <p className="text-sm text-[#6B4C55] leading-tight">Kelola produk, pesanan, dan profil penjual Anda.</p>
          </div>
        </div>

        <div className="flex items-center md:w-[500px] gap-4">
          <div className="hidden md:flex flex-1 max-w-md mx-4">
            <SearchCatalog setIsSearchOpen={setIsSearchOpen} />
          </div>

          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsSearchOpen((prev) => !prev)}>
            <Search className="h-5 w-5" />
          </Button>

          <NavbarUser user={navbarUser} />
        </div>
      </div>

      <AnimatePresence initial={false}>
        {isSearchOpen && (
          <motion.div
            key="mobile-search"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="md:hidden overflow-visible pb-4"
          >
            <SearchCatalog setIsSearchOpen={setIsSearchOpen} />
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default NavbarSeller;
