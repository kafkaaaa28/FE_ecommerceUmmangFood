import Link from 'next/link';
import { User, Package, Heart, CreditCard, MapPin, Star, Gift, Shield, Settings, Wallet, ChevronRight, LogOut } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const menu = [
  { href: '#overview', label: 'Ringkasan', icon: User },
  { href: '#orders', label: 'Pesanan', icon: Package },
  { href: '#wishlist', label: 'Wishlist', icon: Heart },
  { href: '#payments', label: 'Pembayaran', icon: CreditCard },
  { href: '#addresses', label: 'Alamat', icon: MapPin },
  { href: '#reviews', label: 'Ulasan', icon: Star },
  { href: '#vouchers', label: 'Voucher', icon: Gift },
  { href: '#security', label: 'Keamanan', icon: Shield },
  { href: '#settings', label: 'Pengaturan', icon: Settings },
];

export function ProfileSidebar({ profile }: { profile: any }) {
  return (
    <Card className="lg:sticky lg:top-24">
      <CardContent className="space-y-4 p-4">
        <section className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border bg-muted/40 p-3 text-center">
            <Package className="h-5 w-5 mx-auto mb-1 text-primary" />

            <p className="text-lg font-semibold">{profile?.stats?.totalOrders ?? 0}</p>
            <p className="text-xs text-muted-foreground">Pesanan</p>
          </div>
          <div className="rounded-lg border bg-muted/40 p-3 text-center">
            <Heart className="h-5 w-5 mx-auto mb-1 text-red-500" />

            <p className="text-lg font-semibold">{profile?.stats?.wishlistCount ?? 0}</p>
            <p className="text-xs text-muted-foreground">Wishlist</p>
          </div>
        </section>

        <nav aria-label="Menu profil" className="space-y-1">
          {menu.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className="flex items-center justify-between rounded-lg px-3 py-2 text-sm transition hover:bg-muted">
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            );
          })}
        </nav>
      </CardContent>
    </Card>
  );
}
