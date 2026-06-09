import Image from 'next/image';
import Link from 'next/link';

export const NavbarBrand = () => {
  return (
    <Link href="/" className="flex items-center space-x-2">
      <Image src="/ummangLogo.png" alt="Ummang Logo" width={40} height={40} />
      <span className="hidden text-xl font-bold text-[#7E102D] sm:block">Ummang Food</span>
    </Link>
  );
};
