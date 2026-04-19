'use client';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { FcGoogle } from 'react-icons/fc';
import { LoginForm } from './LoginForm';
import { useLoginEmailController } from '../controllers/useLoginEmailController';
import Image from 'next/image';
import { LoadingButton } from '@/components/common/ButtonLoading';
export function CardLogin() {
  const { form, submit, submitGoogle, googleError, isGoogleSubmitting, Controller } = useLoginEmailController();
  const { errors, isSubmitting } = form.formState;
  return (
    <Card className="w-full h-full flex flex-col max-w-sm backdrop-blur bg-white shadow-xl border-1">
      <div className="flex flex-col gap-4 items-center justify-center">
        <Image src="/ummangLogo.png" alt="Ummang Logo" width={50} height={50} />
        <span className="font-bold text-[#7E102D] text-xl">Ummang Food</span>
      </div>
      <CardContent>
        <form onSubmit={submit} className="flex flex-col gap-5">
          <Controller control={form.control} name="email" render={({ field }) => <LoginForm email={field.value} onEmailChange={field.onChange} emailError={errors.email?.message} submitting={isSubmitting} />} />
        </form>
      </CardContent>

      <CardFooter className="flex flex-col gap-3">
        {googleError && <p className="w-full text-sm text-red-500 text-center">{googleError}</p>}

        <div className="flex items-center w-full gap-3">
          <div className="flex-1 h-px bg-muted" />
          <span className="text-sm text-muted-foreground">Atau</span>
          <div className="flex-1 h-px bg-muted" />
        </div>

        <LoadingButton type="button" variant="outline" className="w-full flex items-center gap-2" isLoading={isGoogleSubmitting} onClick={submitGoogle}>
          <FcGoogle size={18} />
          {isGoogleSubmitting ? 'Mengalihkan...' : 'Lanjutkan dengan Google'}
        </LoadingButton>
      </CardFooter>
    </Card>
  );
}
