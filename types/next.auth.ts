import NextAuth from 'next-auth';
import { JWT } from 'next-auth/jwt';

declare module 'next-auth' {
  interface User {
    id: string;
    email: string;
    name: string;
    role: string;
    image: string | null;
    accessToken: string;
    refreshToken: string;
    accessTokenExpiresAt: number;
  }

  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      role: string;
      image: string | null;
    };
    accessToken?: string;
    error?: string;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    user?: {
      id: string;
      email: string;
      name: string;
      role: string;
      image: string | null;
    };
    accessToken?: string;
    refreshToken?: string;
    accessTokenExpiresAt?: number;
    error?: string;
  }
}
