import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

const authConfig = {
  secret: process.env.AUTH_SECRET, // 🔑V5 need this
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
  ],
};

//  If we want to use our Credentials ( we would then have to load some Database 😄pretty confusing )
// import NextAuth from "next-auth"
// import Credentials from "next-auth/providers/credentials"

// export const { signIn, signOut, auth } = NextAuth({
//   providers: [
//     Credentials({
//       credentials: {
//         username: { label: "Username" },
//         password: { label: "Password", type: "password" },
//       },
//       async authorize({ request }) {
//         const response = await fetch(request)
//         if (!response.ok) return null
//         return (await response.json()) ?? null
//       },
//     }),
//   ],
// })

//

export const {
  auth,
  handlers: { GET, POST },
} = NextAuth(authConfig);
