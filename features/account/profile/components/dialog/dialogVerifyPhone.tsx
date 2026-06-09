'use client';

import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { toast } from 'sonner';
import { VerifyOtpFormPhone } from '../form/VerifyOtpPhone';
import { useVerifyPhoneOtpController } from '../../controllers/phoneVerifyController';
import { useRouter } from 'next/navigation';
type DialogVerifyOtpPhoneProps = {
  phone: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function DialogVerifyOtpPhone({ phone, open, onOpenChange }: DialogVerifyOtpPhoneProps) {
  const router = useRouter();
  const otpController = useVerifyPhoneOtpController(phone, open, () => {
    onOpenChange(false);
    toast.success('Berhasil Verifikasi Nomor Telepon', { position: 'top-center' });
    router.refresh();
  });

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogTitle className="text-lg font-semibold">Verifikasi Nomor Telepon</AlertDialogTitle>
      <AlertDialogDescription>Masukkan kode OTP yang telah dikirim ke nomor telepon Anda untuk memverifikasi kepemilikan nomor tersebut.</AlertDialogDescription>
      <AlertDialogContent className="sm:max-w-sm">
        <form onSubmit={otpController.submit}>
          <VerifyOtpFormPhone
            phone={phone}
            otp={otpController.otp}
            onOtpChange={otpController.setOtp}
            otpError={otpController.otpError}
            submitting={otpController.submitting}
            onResend={otpController.resend}
            timeLeft={otpController.timeLeft}
          />
        </form>
        <AlertDialogFooter>
          <AlertDialogCancel>Ganti Nomor Telepon</AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
