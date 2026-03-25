import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { InputOTPWithSeparator } from '@/components/common/InputOTPWithSeparator';
import { LoadingButton } from '@/components/common/ButtonLoading';
type Props = {
  email: string;
  otp: string;
  onOtpChange: (v: string) => void;
  otpError?: string;
  submitting: boolean;
  onResend: () => void;
  timeLeft: number;
};
export function VerifyOtpView({ email, otp, onOtpChange, otpError, submitting, onResend, timeLeft }: Props) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" value={email} readOnly />
      </div>

      <div className="space-y-2">
        <Label htmlFor="otp">OTP (6 digit)</Label>
        <InputOTPWithSeparator otp={otp} onOtpChange={onOtpChange} />
      </div>

      {otpError && <p className="text-sm text-destructive">{otpError}</p>}

      <LoadingButton type="submit" variant={'red'} isLoading={submitting} className="w-full cursor-pointer">
        {submitting ? 'Memverifikasi...' : 'Login'}
      </LoadingButton>
      {timeLeft > 0 && <p className="text-sm text-muted-foreground">Kirim ulang dalam {timeLeft} detik</p>}
      <LoadingButton type="button" disabled={timeLeft > 0} variant="outline" onClick={onResend} className="w-full cursor-pointer">
        Kirim ulang OTP
      </LoadingButton>
    </div>
  );
}
