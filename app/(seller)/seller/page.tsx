import Link from 'next/link';
import { redirect } from 'next/navigation';
import { auth } from '@/auth/auth.config';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default async function SellerPage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/login?callbackUrl=/seller');
  }

  if (session.user.role !== 'SELLER') {
    redirect('/403');
  }

  return (
    <main className="min-h-screen bg-[#F6F6F8] py-8">
      <div className="grid w-full gap-6 px-4 md:px-6 lg:grid-cols-[1.3fr_0.7fr] lg:px-8">
        <Card className="border-[#E8D8DE] bg-white">
          <CardHeader className="space-y-4">
            <Badge className="w-fit bg-[#8C0E28] text-white hover:bg-[#8C0E28]">Seller Center</Badge>
            <div className="space-y-2">
              <CardTitle className="text-3xl text-[#31111A]">Selamat datang, {session.user.name || 'Seller'}.</CardTitle>
              <CardDescription className="max-w-2xl text-base text-[#6B4C55]">Akun penjual Anda sudah aktif. Gunakan halaman ini sebagai pintu masuk cepat untuk mengelola profil dan kembali ke etalase publik.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="red" size="lg">
              <Link href="/profile">Kelola Profil</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/">Lihat Beranda</Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="border-[#E8D8DE] bg-[#FFF9FB]">
          <CardHeader>
            <CardTitle className="text-[#31111A]">Ringkasan Akun</CardTitle>
            <CardDescription>Informasi dasar akun penjual yang sedang login.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-[#4D3440]">
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.2em] text-[#8C0E28]">Role</p>
              <p className="font-medium">SELLER</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.2em] text-[#8C0E28]">Nama</p>
              <p className="font-medium">{session.user.name || 'Belum diatur'}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.2em] text-[#8C0E28]">Email</p>
              <p className="break-all font-medium">{session.user.email}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
