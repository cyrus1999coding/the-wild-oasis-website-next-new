import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id?: string;
      guestId?: string; // ← This is what you need
      email?: string | null;
      name?: string | null;
      image?: string | null;
    };
  }

  // Optional: Extend User type too
  interface User {
    guestId?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    guestId?: string;
  }
}
