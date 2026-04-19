'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { logoutCurrent } from '../auth.usecases';
import { useSession } from 'next-auth/react';
export function useLogout() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const { data: session } = useSession();
  const handleLogout = async () => {
    if (isLoading) return;

    setIsLoading(true);
    try {
      const result = await logoutCurrent(session?.accessToken);
      console.log(result);
      if (!result.ok) {
        toast.error('Logout server gagal, tapi sesi lokal sudah ditutup', {
          position: 'top-center',
        });
      }
      toast.success('Logout Berhasil', { position: 'top-center' });
      router.push(result.url);
      router.refresh();
    } catch {
      toast.error('Logout gagal', { position: 'top-center' });
    } finally {
      setIsLoading(false);
    }
  };

  return { handleLogout, isLoading };
}
