import type { JWT } from 'next-auth/jwt';

export interface AppToken extends JWT {
  accessToken?: string;
  refreshToken?: string;
  expiresAt?: number;
  error?: string;
}
