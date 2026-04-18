import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { LoadingButton } from '@/components/common/ButtonLoading';
import { formatDateID } from '@/lib/utils/format';
import { ConfirmDeleteDialog } from '@/components/common/Dialog/DialogDelete';
import { deletePhoneUser } from '../../api/api.client';
import { useSession } from 'next-auth/react';
import { useState } from 'react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
type DataphoneType = {
  phone: string;
  phoneVerifiedAt: string | Date | null;
};

type Props = {
  Dataphone: DataphoneType;
  phone: string;
  onphoneChange: (value: string) => void;
  phoneError?: string;
  hasPhoneFromDb: boolean;
  disabled?: boolean;
  submitting: boolean;
};

export function RequestOtpPhone({ Dataphone, phone, onphoneChange, phoneError, hasPhoneFromDb, disabled = false, submitting }: Props) {
  const { data: session } = useSession();
  const [openDeletePhone, setOpenDeletePhone] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  async function handleDeleteClick() {
    const token = session?.accessToken;
    if (!token) return;
    setLoading(true);
    try {
      await deletePhoneUser(Dataphone.phone, token);
      toast.success('Berhasil Menghapus Nomor telepon', { position: 'top-right' });
      router.refresh();
    } catch (error) {
      toast.error('gagal Menghapus Nomor telepon', { position: 'top-right' });
    } finally {
      setLoading(false);
      setOpenDeletePhone(false);
    }
  }
  return (
    <>
      <div className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="phone">Nomor Telepon</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="816453416598"
            className="focus-visible:ring-2 focus-visible:ring-red-400"
            value={hasPhoneFromDb ? Dataphone.phone : phone}
            onChange={(e) => onphoneChange(e.target.value)}
            disabled={disabled}
            required
          />
          {phoneError && <p className="text-sm text-red-500">{phoneError}</p>}
          {Dataphone.phoneVerifiedAt && (
            <div className="space-y-1">
              <Label className="text-muted-foreground">Tanggal Verifikasi</Label>
              <p className="text-sm">{formatDateID(Dataphone.phoneVerifiedAt)}</p>
            </div>
          )}
        </div>
        <div>
          <LoadingButton type={hasPhoneFromDb ? 'button' : 'submit'} variant="outline" isLoading={submitting} onClick={hasPhoneFromDb ? () => setOpenDeletePhone(true) : undefined}>
            {hasPhoneFromDb ? (submitting ? 'Menghapus...' : 'Hapus Nomor Telepon') : submitting ? 'Mengirim...' : 'Verifikasi Nomor Telepon'}
          </LoadingButton>
        </div>
      </div>
      <ConfirmDeleteDialog
        open={openDeletePhone}
        onOpenChange={setOpenDeletePhone}
        title="Hapus Nomor Telepon"
        description="Nomor telepon yang sudah dihapus harus diverifikasi ulang jika ditambahkan kembali."
        confirmText="Ya, hapus"
        isLoading={loading}
        onConfirm={handleDeleteClick}
      />
    </>
  );
}
