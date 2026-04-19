import NextAuth from 'next-auth';
import type { Provider } from '@auth/core/providers';
import Credentials from 'next-auth/providers/credentials';
import Google from 'next-auth/providers/google';
import { exchangeGoogleLogin, verifyOtp } from '@/features/auth/api/api';
import { verifyauthOtpSchema } from '@/features/auth/schema/auth.schema';
import { refreshAccessTokenOnce } from './auth.api';
import { AppToken } from './auth.types';
import { clearAuthToken, mergeTokenWithUser, toGoogleExchangePayload, toNextAuthUser } from './auth.utils';

const secret = process.env.BETTER_AUTH_SECRET;

if (!secret) {
  throw new Error('BETTER_AUTH_SECRET is not defined in environment variables');
}

const googleClientId = process.env.AUTH_GOOGLE_ID;
const googleClientSecret = process.env.AUTH_GOOGLE_SECRET;

const providers: Provider[] = [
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

        return toNextAuthUser(result.data);
      } catch (err) {
        console.error('AUTHORIZE ERROR', err);
        return null;
      }
    },
  }),
];

if (googleClientId && googleClientSecret) {
  providers.push(
    Google({
      clientId: googleClientId,
      clientSecret: googleClientSecret,
    }),
  );
}

export const { handlers, auth, signOut } = NextAuth({
  secret,
  session: { strategy: 'jwt', maxAge: 60 * 60 * 24 * 3 },
  pages: {
    signIn: '/login',
  },
  providers,
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider !== 'google') {
        return true;
      }

      if (!user.email || !account.providerAccountId) {
        return '/login?error=GoogleSigninFailed';
      }
      try {
        const result = await exchangeGoogleLogin(toGoogleExchangePayload(user, account));

        if (!result?.data) {
          return '/login?error=GoogleSigninFailed';
        }

        Object.assign(user, toNextAuthUser(result.data));
        return true;
      } catch (error) {
        console.error('GOOGLE_SIGNIN_ERROR', error);
        return '/login?error=GoogleSigninFailed';
      }
    },
    async jwt({ token, user }) {
      if (user?.accessToken && user.refreshToken && user.accessTokenExpiresAt && user.refreshTokenExpiresAt) {
        return mergeTokenWithUser(token as AppToken, user);
      }

      if (typeof token.accessTokenExpiresAt === 'number' && Date.now() < token.accessTokenExpiresAt - 5_000) {
        return token;
      }

      if (typeof token.refreshTokenExpiresAt !== 'number' || Date.now() >= token.refreshTokenExpiresAt) {
        return clearAuthToken(token as AppToken, 'SessionExpired');
      }

      const refreshed = await refreshAccessTokenOnce(token as AppToken);

      return refreshed;
    },

    async session({ session, token }) {
      if (token.error === 'SessionExpired' || !token.accessToken) {
        return {
          ...session,
          user: undefined,
          accessToken: undefined,
          error: token.error,
        };
      }

      if (token.user) {
        session.user = {
          ...session.user,
          ...token.user,
        };
      }

      session.accessToken = token.accessToken;
      session.error = token.error;
      return session;
    },
  },
});
