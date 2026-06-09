import type { Session } from 'next-auth';

type SessionStateParams = {
  session: Session | null | undefined;
  status: 'authenticated' | 'loading' | 'unauthenticated';
};

export function isSessionExpired(session: Session | null | undefined) {
  return session?.error === 'SessionExpired';
}

export function hasAuthenticatedSession({ session, status }: SessionStateParams) {
  return status === 'authenticated' && Boolean(session?.user) && !isSessionExpired(session);
}
