import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { UserProfile } from '../../types';
import { PhoneVerificationSection } from '../section/PhoneVerificationSection';

const CardInformation = ({ profile }: { profile: UserProfile }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Informasi Pribadi</CardTitle>
        <CardDescription>Perbarui informasi dasar akun Anda</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Nama Lengkap</Label>
            <Input id="name" defaultValue={profile.name ?? ''} placeholder="Masukkan nama lengkap" />
            <p className="text-xs text-muted-foreground">Opsional</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue={profile.email} disabled className="bg-muted/50" />
            <p className="text-xs text-muted-foreground">Email tidak dapat diubah</p>
          </div>

          <PhoneVerificationSection Dataphone={profile.phone ?? ''} />
          <div className="space-y-2">
            <Label>Status Akun</Label>
            <div className="flex items-center gap-2">
              <Badge variant={profile.status === 'ACTIVE' ? 'default' : 'destructive'} className="capitalize">
                {profile.status === 'ACTIVE' ? 'Aktif' : profile.status === 'SUSPENDED' ? 'Ditangguhkan' : 'Tidak Aktif'}
              </Badge>
              {profile.role === 'BUYER' && (
                <Badge variant="outline" className="capitalize">
                  Pembeli
                </Badge>
              )}
              {profile.role === 'SELLER' && (
                <Badge variant="outline" className="capitalize bg-primary/10">
                  Penjual
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* Informasi Tambahan */}
        <div className="grid gap-4 md:grid-cols-2 pt-2">
          {/* Tanggal Bergabung */}
          <div className="space-y-1">
            <Label className="text-muted-foreground">Tanggal Bergabung</Label>
            <p className="text-sm">
              {new Date(profile.createdAt).toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </p>
          </div>

          {/* Terakhir Diperbarui */}
          <div className="space-y-1">
            <Label className="text-muted-foreground">Terakhir Diperbarui</Label>
            <p className="text-sm">
              {new Date(profile.updatedAt).toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </div>
        </div>

        {/* Tombol Aksi */}
        <div className="flex gap-3 pt-2">
          <Button variant={'red'} type="submit">
            Simpan Perubahan
          </Button>
          {!profile.phoneVerifiedAt && profile.phone && (
            <Button variant="outline" type="button">
              Verifikasi Nomor Telepon
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default CardInformation;
