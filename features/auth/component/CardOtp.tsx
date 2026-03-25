'use client';
import { Card, CardContent } from '@/components/ui/card';
import { VerifyOtpView } from './VerifyOtpView';
export function CardOtp({
  submit,
  email,
  otp,
  onOtpChange,
  otpError,
  submitting,
  onResend,
  timeLeft,
}: {
  submit: () => void;
  email: string;
  otp: string;
  onOtpChange: (v: string) => void;
  otpError?: string;
  submitting: boolean;
  onResend: () => void;
  timeLeft: number;
}) {
  return (
    <Card className="w-full h-full flex flex-col max-w-sm backdrop-blur bg-white shadow-xl border-1">
      <CardContent>
        <form onSubmit={submit}>
          <VerifyOtpView email={email} otp={otp} onOtpChange={onOtpChange} otpError={otpError} submitting={submitting} onResend={onResend} timeLeft={timeLeft} />
        </form>
      </CardContent>
    </Card>
  );
}
