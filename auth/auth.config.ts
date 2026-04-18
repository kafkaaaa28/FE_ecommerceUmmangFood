import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { verifyOtp } from '@/features/auth/api/api';
import { verifyauthOtpSchema } from '@/features/auth/schema/auth.schema';
import { refreshAccessTokenOnce } from './auth.api';
import { AppToken } from './auth.types';
import { image } from 'framer-motion/client';
const secret = process.env.BETTER_AUTH_SECRET;
if (!secret) {
  throw new Error('BETTER_AUTH_SECRET is not defined in environment variables');
}
export const { handlers, auth, signOut } = NextAuth({
  secret,
  session: { strategy: 'jwt', maxAge: 60 * 60 * 24 * 3 },
  pages: {
    signIn: '/login',
  },
  providers: [
    Credentials({
      credentials: {
        email: { type: 'text' },
        otp: { type: 'text' },
      },
      async authorize(creds) {
        try {
          const parsed = verifyauthOtpSchema.safeParse({
            email: creds?.email,
            otp: creds?.otp,
          });

          if (!parsed.success) return null;

          const { email, otp } = parsed.data;

          const result = await verifyOtp(email, otp);
          if (!result?.data) return null;
          return {
            id: result.data.user.id,
            email: result.data.user.email,
            name: result.data.user.name,
            role: result.data.user.role,
            image: result.data.user.image,
            accessToken: result.data.accessToken,
            refreshToken: result.data.refreshToken,
            accessTokenExpiresAt: Date.now() + result.data.accessTokenExpiresInSeconds * 1000,
            refreshTokenExpiresAt: Date.now() + result.data.refreshTokenExpiresInSeconds * 1000,
          };
        } catch (err) {
          console.error('AUTHORIZE ERROR', err);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const next = {
          ...token,
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            image: user.image,
          },
          accessToken: user.accessToken,
          refreshToken: user.refreshToken,
          accessTokenExpiresAt: user.accessTokenExpiresAt,
          refreshTokenExpiresAt: (user as any).refreshTokenExpiresAt,
          error: undefined,
        };

        return next;
      }

      if (typeof token.accessTokenExpiresAt === 'number' && Date.now() < token.accessTokenExpiresAt - 5_000) {
        return token;
      }
      if (typeof token.refreshTokenExpiresAt !== 'number' || Date.now() >= token.refreshTokenExpiresAt) {
        return {
          ...token,
          error: 'SessionExpired',
          accessToken: undefined,
        };
      }
      const refreshed = await refreshAccessTokenOnce(token as AppToken);

      return refreshed;
    },

    async session({ session, token }) {
      if (token.error === 'SessionExpired' || !token.accessToken) {
        session.user = undefined as any;
        session.accessToken = undefined;
        session.error = token.error as string | undefined;
        return session;
      }

      if (token.user) {
        session.user = {
          ...session.user,
          id: token.user.id,
          email: token.user.email,
          name: token.user.name,
          role: token.user.role,
          image: token.user.image,
        };
      }

      session.accessToken = token.accessToken as string | undefined;
      session.error = token.error as string | undefined;
      return session;
    },
  },
});
