import NextAuth, { type NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";
import { createGuest, getGuest } from "./data-service";

const authConfig: NextAuthConfig = {
  secret: process.env.AUTH_SECRET,

  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID!,
      clientSecret: process.env.AUTH_GOOGLE_SECRET!,
    }),
  ],

  callbacks: {
    authorized({ auth, request }) {
      const isLoggedIn = !!auth;
      // const isOnDashboard = request.nextUrl.pathname.startsWith("/dashboard");

      // if (isOnDashboard) {
      //   return isLoggedIn;
      // }

      return isLoggedIn;
    },

    async signIn({ user }) {
      try {
        if (!user.email) return false;

        const existingGuest = await getGuest(user.email);

        if (!existingGuest) {
          await createGuest({
            // don't forget the await otherwise Auth.js will immediately move on to the session Callback and then the getGuest try to get a use that hasn't been created yet
            email: user?.email,
            fullName: user?.name,
          });
        }

        return true;
      } catch (error) {
        console.error("Sign in error:", error);
        return false;
      }
    },

    async session({ session }) {
      const guest = await getGuest(session.user!.email!);

      session.user.guestId = guest?.id; // We can't do this is the signIn callback because at that point the session is not created yet So it needs to be this 2 step process

      return session;
    },
  },

  pages: {
    signIn: "/login",
  },
};

export const {
  auth,
  signIn,
  signOut,
  handlers: { GET, POST },
} = NextAuth(authConfig);
