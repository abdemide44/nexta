import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";

process.env.NEXTAUTH_URL ??=
  process.env.URL ??
  process.env.DEPLOY_PRIME_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined);

export const authOptions = {
  providers: [
    GoogleProvider(<GoogleAuth>{
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
};

export default NextAuth(authOptions);
