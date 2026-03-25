import { CardLogin } from '@/features/auth/component/CardLogin';

export default function Login() {
  return (
    <div className=" w-full flex h-full items-center justify-center  items-center ">
      <div className="flex flex-col  h-full justify-center items-center gap-6 w-full max-w-sm text-center">
        <div className="space-y-1 flex flex-col items-center justify-center  mt-5 md:mt-0 ">
          <h1 className="text-2xl font-bold tracking-tight">Log In</h1>
          <p className="text-sm text-muted-foreground">Silakan masuk ke akun Anda</p>
          <p className="text-sm text-muted-foreground">Login dengan email untuk melanjutkan belanja, cek pesanan, dan nikmati promo spesial.</p>
        </div>
        <div className="w-full  flex items-center justify-center h-full md:h-auto">
          <CardLogin />
        </div>
      </div>
    </div>
  );
}
