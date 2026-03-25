'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Package, Star, CheckCircle, Clock, Truck, XCircle, Home, Briefcase, Plus, Settings as SettingsIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import type { OrderStatus, UserProfile } from '../../types';
import { formatCurrencyID, formatDateID } from '@/lib/utils/format';
import CardInformation from '..//card/CardInformation';

function getStatusBadge(status: OrderStatus) {
  const config = {
    delivered: {
      label: 'Selesai',
      className: 'bg-green-100 text-green-700',
      icon: CheckCircle,
    },
    shipped: {
      label: 'Dikirim',
      className: 'bg-blue-100 text-blue-700',
      icon: Truck,
    },
    processing: {
      label: 'Diproses',
      className: 'bg-yellow-100 text-yellow-700',
      icon: Clock,
    },
    cancelled: {
      label: 'Dibatalkan',
      className: 'bg-red-100 text-red-700',
      icon: XCircle,
    },
  } satisfies Record<
    OrderStatus,
    {
      label: string;
      className: string;
      icon: React.ComponentType<{ className?: string }>;
    }
  >;

  const item = config[status];
  const Icon = item.icon;

  return (
    <Badge variant="outline" className={`gap-1 border-0 ${item.className}`}>
      <Icon className="h-3 w-3" />
      {item.label}
    </Badge>
  );
}

export function ProfileTabs({ profile }: { profile: UserProfile }) {
  const [tab, setTab] = useState('overview');

  return (
    <Tabs value={tab} onValueChange={setTab} className="w-full">
      <TabsList className="flex w-full justify-start overflow-x-auto">
        <TabsTrigger value="overview">Ringkasan</TabsTrigger>
        <TabsTrigger value="orders">Pesanan</TabsTrigger>
        <TabsTrigger value="wishlist">Wishlist</TabsTrigger>
        <TabsTrigger value="reviews">Ulasan</TabsTrigger>
        <TabsTrigger value="settings">Pengaturan</TabsTrigger>
      </TabsList>

      <TabsContent value="overview" className="mt-6 space-y-6" id="overview">
        <section className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">Total Belanja</p>
              <p className="mt-1 text-2xl font-bold">{formatCurrencyID(profile?.stats?.totalSpent ?? 0) ?? 'Rp 0'}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">Poin Aktif</p>
              <p className="mt-1 text-2xl font-bold">{profile.points}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">Voucher Aktif</p>
              <p className="mt-1 text-2xl font-bold">{profile.stats?.activeVouchers ?? 0}</p>
            </CardContent>
          </Card>
        </section>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Pesanan Terbaru</CardTitle>
              <CardDescription>Aktivitas pesanan terbaru Anda</CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setTab('orders')}>
              Lihat Semua
            </Button>
          </CardHeader>

          <CardContent className="space-y-4">
            {profile?.recentOrders?.map((order) => (
              <article key={order.id} className="flex items-center justify-between rounded-lg border bg-muted/30 p-4">
                <div>
                  <p className="font-medium">{order.code}</p>
                  <p className="text-sm text-muted-foreground">{order.createdAt}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {order.itemsCount} item • {formatCurrencyID(order.total)}
                  </p>
                </div>
                {getStatusBadge(order.status)}
              </article>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Wishlist</CardTitle>
              <CardDescription>Produk yang Anda simpan</CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setTab('wishlist')}>
              Lihat Semua
            </Button>
          </CardHeader>

          <CardContent className="grid gap-4 sm:grid-cols-2">
            {profile?.wishlist?.map((item) => {
              const finalPrice = item.price * (1 - item.discountPercentage / 100);

              return (
                <article key={item.id} className="flex gap-4 rounded-lg border bg-muted/30 p-3">
                  <div className="relative h-16 w-16 overflow-hidden rounded-md bg-muted">
                    {item.imageUrl ? (
                      <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <Package className="h-6 w-6 text-muted-foreground" />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <Link href={`/products/${item.slug}`} className="line-clamp-1 font-medium hover:underline">
                      {item.name}
                    </Link>

                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-primary">{formatCurrencyID(finalPrice)}</p>
                      {item.discountPercentage > 0 ? (
                        <>
                          <p className="text-xs text-muted-foreground line-through">{formatCurrencyID(item.price)}</p>
                          <Badge variant="destructive">-{item.discountPercentage}%</Badge>
                        </>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="orders" className="mt-6" id="orders">
        <Card>
          <CardHeader>
            <CardTitle>Riwayat Pesanan</CardTitle>
            <CardDescription>Daftar pesanan terbaru Anda</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {profile?.recentOrders?.map((order) => (
              <article key={order.id} className="rounded-lg border p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="font-medium">{order.code}</p>
                    <p className="text-sm text-muted-foreground">{formatDateID(order.createdAt)}</p>
                  </div>
                  {getStatusBadge(order.status)}
                </div>

                <Separator className="my-3" />

                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    Total: <span className="font-semibold text-foreground">{formatCurrencyID(order.total)}</span>
                  </p>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/account/orders/${order.id}`}>Lihat Detail</Link>
                  </Button>
                </div>
              </article>
            ))}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="wishlist" className="mt-6" id="wishlist">
        <Card>
          <CardHeader>
            <CardTitle>Wishlist</CardTitle>
            <CardDescription>Produk favorit Anda</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            {profile?.wishlist?.map((item) => (
              <article key={item.id} className="rounded-lg border p-4">
                <Link href={`/products/${item.slug}`} className="font-medium hover:underline">
                  {item.name}
                </Link>
                <p className="mt-2 text-sm text-muted-foreground">Harga normal: {formatCurrencyID(item.price)}</p>
                <p className="text-sm font-semibold text-primary">Harga akhir: {formatCurrencyID(item.price * (1 - item.discountPercentage / 100))}</p>
              </article>
            ))}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="reviews" className="mt-6" id="reviews">
        <Card>
          <CardHeader>
            <CardTitle>Ulasan Saya</CardTitle>
            <CardDescription>Review produk yang pernah Anda kirim</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {(profile?.reviews ?? []).map((review) => (
              <article key={review.id} className="rounded-lg border p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-medium">{review.productName}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{formatDateID(review.createdAt)}</p>
                  </div>
                  <Badge variant="secondary" className="gap-1">
                    <Star className="h-3.5 w-3.5" />
                    {review.rating}/5
                  </Badge>
                </div>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">{review.comment}</p>
              </article>
            ))}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="settings" className="mt-6 space-y-6" id="settings">
        <CardInformation profile={profile} />

        <Card id="addresses">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Alamat Tersimpan</CardTitle>
              <CardDescription>Kelola alamat pengiriman Anda</CardDescription>
            </div>
            <Button size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Tambah Alamat
            </Button>
          </CardHeader>

          <CardContent className="space-y-4">
            {profile?.addresses?.map((address) => (
              <article key={address.id} className="rounded-lg border p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-3">
                    <div className="mt-1">{address.label.toLowerCase().includes('kantor') ? <Briefcase className="h-5 w-5 text-muted-foreground" /> : <Home className="h-5 w-5 text-muted-foreground" />}</div>

                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{address.label}</p>
                        {address.isDefault ? <Badge variant="secondary">Utama</Badge> : null}
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {address.recipientName} • {address.phone}
                      </p>
                      <p className="text-sm text-muted-foreground">{address.addressLine}</p>
                      <p className="text-sm text-muted-foreground">
                        {address.city}, {address.province} {address.postalCode}
                      </p>
                    </div>
                  </div>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <SettingsIcon className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Edit</DropdownMenuItem>
                      <DropdownMenuItem>Jadikan utama</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">Hapus</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </article>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pengaturan Notifikasi</CardTitle>
            <CardDescription>Atur preferensi notifikasi akun</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Notifikasi Pesanan</Label>
                <p className="text-sm text-muted-foreground">Update status pesanan dan pengiriman</p>
              </div>
              <Switch defaultChecked={profile?.notificationPreferences?.orderUpdates} />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <Label>Notifikasi Promo</Label>
                <p className="text-sm text-muted-foreground">Info diskon dan campaign terbaru</p>
              </div>
              <Switch defaultChecked={profile?.notificationPreferences?.promotions} />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <Label>Email Newsletter</Label>
                <p className="text-sm text-muted-foreground">Update berkala via email</p>
              </div>
              <Switch defaultChecked={profile?.notificationPreferences?.newsletter} />
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
