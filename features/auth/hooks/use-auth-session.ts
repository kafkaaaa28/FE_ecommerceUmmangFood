'use client';

import { useSession } from 'next-auth/react';
import { hasAuthenticatedSession, isSessionExpired } from '../lib/session-auth';

export function useAuthSession() {
  const sessionResult = useSession();
  const session = sessionResult.data;
  const status = sessionResult.status;
  const user = session?.user ?? null;

  return {
    ...sessionResult,
    session,
    status,
    user,
    isAuthenticated: hasAuthenticatedSession({ session, status }),
    isLoading: status === 'loading',
    isSessionExpired: isSessionExpired(session),
  };
}
