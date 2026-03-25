'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Edit2,
  Camera,
  Package,
  CreditCard,
  Heart,
  Gift,
  Star,
  Shield,
  Settings,
  LogOut,
  ChevronRight,
  Clock,
  CheckCircle,
  XCircle,
  Truck,
  Wallet,
  Award,
  Bell,
  HelpCircle,
  FileText,
  MessageCircle,
  Share2,
  Copy,
  Plus,
  Home,
  Briefcase,
  Github,
  Instagram,
  Twitter,
  Facebook,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  // User data
  const user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+62 812-3456-7890',
    joinDate: '15 Maret 2023',
    memberTier: 'Gold',
    points: 2450,
    balance: 500000,
    addresses: [
      {
        id: 1,
        label: 'Rumah',
        address: 'Jl. Sudirman No. 123, RT 01/RW 02',
        city: 'Jakarta Selatan',
        province: 'DKI Jakarta',
        postalCode: '12190',
        isDefault: true,
      },
      {
        id: 2,
        label: 'Kantor',
        address: 'Jl. Gatot Subroto Kav. 56',
        city: 'Jakarta Selatan',
        province: 'DKI Jakarta',
        postalCode: '12950',
        isDefault: false,
      },
    ],
    paymentMethods: [
      {
        id: 1,
        type: 'credit_card',
        name: 'Visa Platinum',
        number: '**** **** **** 1234',
        expiry: '12/25',
        isDefault: true,
      },
      {
        id: 2,
        type: 'bank_transfer',
        name: 'BCA',
        number: '1234567890',
        isDefault: false,
      },
    ],
    recentOrders: [
      {
        id: 'ORD-001',
        date: '2024-01-15',
        total: 250000,
        status: 'delivered',
        items: 3,
      },
      {
        id: 'ORD-002',
        date: '2024-01-20',
        total: 750000,
        status: 'shipped',
        items: 2,
      },
      {
        id: 'ORD-003',
        date: '2024-01-25',
        total: 150000,
        status: 'processing',
        items: 1,
      },
    ],
    wishlist: [
      {
        id: 1,
        name: 'Smartphone XYZ Pro',
        price: 5999000,
        discount: 10,
        image: '/placeholder-product.jpg',
      },
      {
        id: 2,
        name: 'Headphone Bluetooth',
        price: 899000,
        discount: 15,
        image: '/placeholder-product.jpg',
      },
    ],
    reviews: [
      {
        id: 1,
        product: 'Smartphone XYZ Pro',
        rating: 5,
        comment: 'Produk sangat bagus, pengiriman cepat!',
        date: '2024-01-10',
      },
    ],
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      delivered: { color: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', icon: CheckCircle, label: 'Selesai' },
      shipped: { color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400', icon: Truck, label: 'Dikirim' },
      processing: { color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400', icon: Clock, label: 'Diproses' },
      cancelled: { color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', icon: XCircle, label: 'Dibatalkan' },
    };
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.processing;
    const Icon = config.icon;

    return (
      <Badge variant="outline" className={`${config.color} border-0`}>
        <Icon className="h-3 w-3 mr-1" />
        {config.label}
      </Badge>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-20 pb-12">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header dengan Cover Photo - ala Gojek */}
        <div className="relative mb-8">
          <div className="h-48 md:h-64 rounded-2xl overflow-hidden bg-gradient-to-r from-primary/20 via-primary/10 to-primary/5">
            <Image src="/placeholder-cover.jpg" alt="Cover" width={1200} height={300} className="w-full h-full object-cover opacity-50" />
          </div>

          {/* Profile Info Card - Floating di atas cover */}
          <div className="absolute -bottom-16 left-4 md:left-8 right-4 md:right-8">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-4 md:p-6">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                  {/* Avatar dengan Edit Button */}
                  <div className="relative -mt-12 md:mt-0">
                    <Avatar className="h-20 w-20 md:h-24 md:w-24 border-4 border-white dark:border-gray-900 shadow-lg">
                      <AvatarImage src="https://github.com/shadcn.png" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <Button size="icon" variant="secondary" className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full shadow-md">
                      <Camera className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* User Info */}
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                      <h1 className="text-2xl md:text-3xl font-bold">{user.name}</h1>
                      <Badge variant="secondary" className="w-fit bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">
                        <Award className="h-3 w-3 mr-1" />
                        Member {user.memberTier}
                      </Badge>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">{user.email}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        Bergabung {user.joinDate}
                      </span>
                      <span className="flex items-center">
                        <Star className="h-4 w-4 mr-1 text-yellow-500" />
                        {user.points} Poin
                      </span>
                    </div>
                  </div>

                  {/* Edit Profile Button */}
                  <Button onClick={() => setIsEditing(!isEditing)} className="w-full md:w-auto">
                    <Edit2 className="h-4 w-4 mr-2" />
                    Edit Profil
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Spacer untuk konten di bawah floating card */}
        <div className="h-24" />

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - ala DANA */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-4">
                {/* Balance Card */}
                <div className="bg-gradient-to-br from-primary to-primary/80 text-white rounded-xl p-4 mb-4">
                  <p className="text-sm opacity-90">Saldo Tersedia</p>
                  <p className="text-2xl font-bold mt-1">Rp {user.balance.toLocaleString('id-ID')}</p>
                  <Button variant="secondary" size="sm" className="w-full mt-3 bg-white/20 hover:bg-white/30 text-white border-0">
                    <Wallet className="h-4 w-4 mr-2" />
                    Top Up
                  </Button>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3 text-center">
                    <Package className="h-5 w-5 mx-auto mb-1 text-primary" />
                    <p className="text-lg font-bold">{user.recentOrders.length}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Pesanan</p>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3 text-center">
                    <Heart className="h-5 w-5 mx-auto mb-1 text-red-500" />
                    <p className="text-lg font-bold">{user.wishlist.length}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Wishlist</p>
                  </div>
                </div>

                {/* Navigation Menu */}
                <nav className="space-y-1">
                  {[
                    { icon: User, label: 'Overview', href: '#overview', active: true },
                    { icon: Package, label: 'Pesanan Saya', href: '#orders' },
                    { icon: Heart, label: 'Wishlist', href: '#wishlist' },
                    { icon: CreditCard, label: 'Pembayaran', href: '#payments' },
                    { icon: MapPin, label: 'Alamat', href: '#addresses' },
                    { icon: Star, label: 'Ulasan', href: '#reviews' },
                    { icon: Gift, label: 'Voucher Saya', href: '#vouchers' },
                    { icon: Shield, label: 'Keamanan', href: '#security' },
                    { icon: Settings, label: 'Pengaturan', href: '#settings' },
                  ].map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <Link key={index} href={item.href} className={`flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${item.active ? 'bg-primary/10 text-primary' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}>
                        <div className="flex items-center space-x-3">
                          <Icon className="h-4 w-4" />
                          <span className="text-sm">{item.label}</span>
                        </div>
                        <ChevronRight className="h-4 w-4 opacity-50" />
                      </Link>
                    );
                  })}
                </nav>

                <Separator className="my-4" />

                <Button variant="ghost" className="w-full justify-start text-red-600 dark:text-red-400 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20">
                  <LogOut className="h-4 w-4 mr-3" />
                  Keluar
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3 space-y-6">
            {/* Tabs Navigation */}
            <Tabs defaultValue="overview" className="w-full" onValueChange={setActiveTab}>
              <TabsList className="w-full justify-start overflow-x-auto">
                <TabsTrigger value="overview">Ringkasan</TabsTrigger>
                <TabsTrigger value="orders">Pesanan</TabsTrigger>
                <TabsTrigger value="wishlist">Wishlist</TabsTrigger>
                <TabsTrigger value="reviews">Ulasan</TabsTrigger>
                <TabsTrigger value="settings">Pengaturan</TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-6 mt-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Total Belanja</p>
                          <p className="text-2xl font-bold mt-1">Rp 2.5jt</p>
                          <p className="text-xs text-green-600 mt-1">↑ 12% dari bulan lalu</p>
                        </div>
                        <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center">
                          <Package className="h-6 w-6 text-primary" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Poin Aktif</p>
                          <p className="text-2xl font-bold mt-1">{user.points}</p>
                          <p className="text-xs text-gray-600 mt-1">Kadaluarsa 30 hari</p>
                        </div>
                        <div className="h-12 w-12 bg-yellow-500/10 rounded-full flex items-center justify-center">
                          <Star className="h-6 w-6 text-yellow-500" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Voucher</p>
                          <p className="text-2xl font-bold mt-1">3</p>
                          <p className="text-xs text-gray-600 mt-1">2 akan segera kadaluarsa</p>
                        </div>
                        <div className="h-12 w-12 bg-green-500/10 rounded-full flex items-center justify-center">
                          <Gift className="h-6 w-6 text-green-500" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Orders */}
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle>Pesanan Terbaru</CardTitle>
                      <CardDescription>3 pesanan terakhir Anda</CardDescription>
                    </div>
                    <Button variant="ghost" size="sm" asChild>
                      <Link href="#orders">Lihat Semua</Link>
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {user.recentOrders.map((order) => (
                        <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <div>
                            <p className="font-medium">{order.id}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{new Date(order.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                              {order.items} item • Rp {order.total.toLocaleString('id-ID')}
                            </p>
                          </div>
                          {getStatusBadge(order.status)}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Wishlist Preview */}
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle>Wishlist</CardTitle>
                      <CardDescription>Produk yang Anda sukai</CardDescription>
                    </div>
                    <Button variant="ghost" size="sm" asChild>
                      <Link href="#wishlist">Lihat Semua</Link>
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {user.wishlist.map((item) => (
                        <div key={item.id} className="flex items-center space-x-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <div className="h-16 w-16 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                            <Package className="h-8 w-8 text-gray-400" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium line-clamp-1">{item.name}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <p className="text-primary font-bold">Rp {(item.price * (1 - item.discount / 100)).toLocaleString('id-ID')}</p>
                              {item.discount > 0 && (
                                <>
                                  <p className="text-xs text-gray-400 line-through">Rp {item.price.toLocaleString('id-ID')}</p>
                                  <Badge variant="destructive" className="text-xs">
                                    -{item.discount}%
                                  </Badge>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Orders Tab */}
              <TabsContent value="orders" className="space-y-6 mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Riwayat Pesanan</CardTitle>
                    <CardDescription>Semua pesanan yang pernah Anda buat</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[...user.recentOrders, ...user.recentOrders].map((order, index) => (
                        <div key={index} className="border border-gray-200 dark:border-gray-800 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <p className="font-medium">{order.id}</p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{new Date(order.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                            </div>
                            {getStatusBadge(order.status)}
                          </div>
                          <Separator className="my-3" />
                          <div className="flex items-center justify-between">
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Total: <span className="font-bold text-gray-900 dark:text-gray-100">Rp {order.total.toLocaleString('id-ID')}</span>
                            </p>
                            <Button variant="outline" size="sm">
                              Lihat Detail
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Settings Tab - Edit Profile */}
              <TabsContent value="settings" className="space-y-6 mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Informasi Pribadi</CardTitle>
                    <CardDescription>Perbarui informasi profil Anda</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nama Lengkap</Label>
                        <Input id="name" defaultValue={user.name} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" defaultValue={user.email} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Nomor Telepon</Label>
                        <Input id="phone" defaultValue={user.phone} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="birthdate">Tanggal Lahir</Label>
                        <Input id="birthdate" type="date" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea id="bio" placeholder="Ceritakan tentang diri Anda..." />
                    </div>
                    <Button className="w-full md:w-auto">Simpan Perubahan</Button>
                  </CardContent>
                </Card>

                {/* Addresses */}
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle>Alamat Tersimpan</CardTitle>
                      <CardDescription>Kelola alamat pengiriman Anda</CardDescription>
                    </div>
                    <Button size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      Tambah Alamat
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {user.addresses.map((address) => (
                        <div key={address.id} className="border border-gray-200 dark:border-gray-800 rounded-lg p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start space-x-3">
                              <div className="mt-1">{address.label === 'Rumah' ? <Home className="h-5 w-5 text-gray-500" /> : <Briefcase className="h-5 w-5 text-gray-500" />}</div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <p className="font-medium">{address.label}</p>
                                  {address.isDefault && (
                                    <Badge variant="secondary" className="text-xs">
                                      Utama
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{address.address}</p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                  {address.city}, {address.province} {address.postalCode}
                                </p>
                              </div>
                            </div>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <Settings className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>Edit</DropdownMenuItem>
                                <DropdownMenuItem>Set sebagai Utama</DropdownMenuItem>
                                <DropdownMenuItem className="text-red-600">Hapus</DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Notifications Settings */}
                <Card>
                  <CardHeader>
                    <CardTitle>Pengaturan Notifikasi</CardTitle>
                    <CardDescription>Atur preferensi notifikasi Anda</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Notifikasi Pesanan</Label>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Dapatkan notifikasi tentang status pesanan</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Notifikasi Promo</Label>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Info tentang diskon dan penawaran spesial</p>
                      </div>
                      <Switch />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Email Newsletter</Label>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Dapatkan update produk terbaru via email</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
