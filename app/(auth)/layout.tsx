import Link from 'next/link';
import Image from 'next/image';
import { auth } from '@/auth/auth.config';
import { getRoleLandingPath } from '@/auth/redirect';
import { redirect } from 'next/navigation';

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (session?.user?.role) {
    redirect(getRoleLandingPath(session.user?.role));
  }
  return (
    <div className="bg-[#F6F6F8] flex items-center flex-col h-screen">
      <nav className="p-4 w-full flex items-center gap-2">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/ummangLogo.png" alt="Ummang Logo" width={40} height={40} />
          <p className="text-[#7E102D] font-bold text-xl">Ummang Food</p>
        </Link>
      </nav>
      {children}
    </div>
  );
}
