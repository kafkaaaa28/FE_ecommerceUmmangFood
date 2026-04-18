'use client';

import { useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';

export function SessionGuard() {
  const { data: session } = useSession();

  useEffect(() => {
    if (session?.error === 'SessionExpired') {
      fetch('/api/auth/logout', { method: 'POST' }).finally(() => {
        signOut({ callbackUrl: '/login' });
      });
    }
  }, [session?.error]);

  return null;
}
