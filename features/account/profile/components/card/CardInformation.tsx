import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { UserProfile } from '../../types';
import { PhoneVerificationSection } from '../section/PhoneVerificationSection';
import { formatDateID } from '@/lib/utils/format';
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
            <Label htmlFor="name">Nama</Label>
            <Input id="name" type="text" value={profile.name ? profile.name : 'Tidak Tersedia'} disabled className="text-black" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue={profile.email} disabled className="text-black" />
            <p className="text-xs text-muted-foreground">Email tidak dapat diubah</p>
          </div>
          <PhoneVerificationSection
            Dataphone={{
              phone: profile.phone ?? '',
              phoneVerifiedAt: profile.phoneVerifiedAt ?? null,
            }}
          />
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

        <div className="grid gap-4 md:grid-cols-2 pt-2">
          <div className="space-y-1">
            <Label className="text-muted-foreground">Tanggal Bergabung</Label>

            <p className="text-sm">{formatDateID(profile.createdAt)}</p>
          </div>

          <div className="space-y-1">
            <Label className="text-muted-foreground">Terakhir Diperbarui</Label>
            <p className="text-sm">{formatDateID(profile.updatedAt)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CardInformation;
