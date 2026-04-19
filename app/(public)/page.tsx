import { auth } from '@/auth/auth.config';

export default async function Page() {
  const session = await auth();

  if (!session) {
    return <div>Belum login</div>;
  }

  return (
    <div className="flex min-h-screen bg-red-100 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">{session.user?.email}</main>
    </div>
  );
}
