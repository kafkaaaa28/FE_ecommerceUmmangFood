import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { LoadingButton } from '@/components/common/ButtonLoading';
type Props = {
  Dataphone: string;
  phone: string;
  onphoneChange: (value: string) => void;
  phoneError?: string;
  hasPhoneFromDb: boolean;
  disabled?: boolean;
  submitting: boolean;
};

export function RequestOtpPhone({ Dataphone, phone, onphoneChange, phoneError, hasPhoneFromDb, disabled = false, submitting }: Props) {
  return (
    <div className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="phone">Nomor Telepon</Label>
        <Input
          id="phone"
          type="tel"
          placeholder="816453416598"
          className="focus-visible:ring-2 focus-visible:ring-red-400"
          value={hasPhoneFromDb ? Dataphone : phone}
          onChange={(e) => onphoneChange(e.target.value)}
          disabled={disabled}
          required
        />
        {phoneError && <p className="text-sm text-red-500">{phoneError}</p>}
      </div>
      <div>
        <LoadingButton type={hasPhoneFromDb ? 'button' : 'submit'} variant="outline" isLoading={submitting}>
          {hasPhoneFromDb ? (submitting ? 'Menghapus...' : 'Hapus Nomor Telepon') : submitting ? 'Mengirim...' : 'Verifikasi Nomor Telepon'}
        </LoadingButton>
      </div>
    </div>
  );
}
