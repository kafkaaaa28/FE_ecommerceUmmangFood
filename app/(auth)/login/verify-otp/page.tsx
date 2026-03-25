'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useVerifyOtpController } from '@/features/auth/controllers/useVerifyOtpController';
import { CardOtp } from '@/features/auth/component/CardOtp';
export default function VerifyOtpPage() {
  const params = useSearchParams();
  const router = useRouter();
  const email = params.get('email') ?? '';
  const callbackUrl = params.get('callbackUrl') ?? '/';
  if (!email) {
    return (
      <main className="h-full flex items-center justify-center px-4">
        <div className="w-full max-w-sm text-center space-y-6">
          <div className="space-y-2">
            <h1 className="text-xl font-semibold">Verifikasi OTP</h1>
            <p className="text-sm  text-red-400">Email tidak ditemukan. Silakan ulangi proses login.</p>
          </div>

          <Button variant={'red'} className="w-full cursor-pointer" onClick={() => router.push('/login')}>
            Kembali ke Login
          </Button>
        </div>
      </main>
    );
  }
  const c = useVerifyOtpController(email, callbackUrl);

  return (
    <div className=" w-full flex h-full md:h-auto items-center justify-center  items-center ">
      <div className="flex flex-col  h-full justify-center items-center gap-6 w-full max-w-sm text-center">
        <div className="space-y-1 flex flex-col items-center justify-center  mt-5 md:mt-0 ">
          <h1 className="text-2xl font-semibold tracking-tight">Verifikasi OTP</h1>
          <p className="text-sm text-muted-foreground">Masukkan OTP yang dikirim ke email.</p>
        </div>
        <div className="w-full  flex items-center justify-center h-full md:h-auto">
          <CardOtp submit={c.submit} email={email} otp={c.otp} onOtpChange={c.setOtp} otpError={c.otpError} submitting={c.submitting} onResend={c.resend} timeLeft={c.timeLeft} />
        </div>
      </div>
    </div>
  );
}
