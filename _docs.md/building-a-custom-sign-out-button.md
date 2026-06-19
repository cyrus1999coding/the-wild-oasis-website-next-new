# Building a Custom Sign Out Button

`auth.ts` :

```ts
import NextAuth, { type NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";

const authConfig: NextAuthConfig = {
  secret: process.env.AUTH_SECRET, // 🔑 required in v5

  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID!,
      clientSecret: process.env.AUTH_GOOGLE_SECRET!,
    }),
  ],

  callbacks: {
    authorized({ auth, request }) {
      // auth: Session | null
      // request: NextRequest

      // const isLoggedIn = !!auth?.user;
      const isLoggedIn = !!auth;

      const isOnDashboard = request.nextUrl.pathname.startsWith("/dashboard");

      if (isOnDashboard) {
        return isLoggedIn; // allow or deny
      }

      return isLoggedIn;
    },
  },
  pages: {
    signIn: "/login",
  },
};

export const {
  auth,
  signIn,
  signOut, 👈
  handlers: { GET, POST },
} = NextAuth(authConfig);

```

- We already exported this `signOut` function

So let's now create another very similar `Server Action`

`actions.ts` :

```ts
"use server";

import { signIn, signOut } from "./auth";

export async function signInAction() {
  await signIn("google", { redirectTo: "/account" });
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}
```

And now all we have to do is to wire that up with `<SignOutButton />` .  
🧠 Remember that `<SignOutButton />` is part of the `<SideNavigation />` which is a  
`Client Component` Meaning ↓  
The `<SignOutButton />` will also be a `Client Component` .

We might think that we can use the `onClick` Prop and the use that `Server Action` there

`SignOutButton` :

```tsx
// import { ArrowRightOnRectangleIcon } from "@heroicons/react/24/solid";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
function SignOutButton() {
  return (
    <button className="py-3 px-5 hover:bg-primary-900 hover:text-primary-100 transition-colors flex items-center gap-4 font-semibold text-primary-200 w-full"
    onClick = { } 🟩
    >
      <ExitToAppIcon className="h-5 w-5 text-primary-600" />
      <span>Sign out</span>
    </button>
  );
}

export default SignOutButton;
```

- In theroy we could
- But let's just do the exactly same thing that we did earlier

```tsx
// import { ArrowRightOnRectangleIcon } from "@heroicons/react/24/solid";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import { signOutAction } from "../_lib/actions";
function SignOutButton() {
  return (
    🟩<form action={signOutAction} >
      <button className="py-3 px-5 hover:bg-primary-900 hover:text-primary-100 transition-colors flex items-center gap-4 font-semibold text-primary-200 w-full">
        <ExitToAppIcon className="h-5 w-5 text-primary-600" />
        <span>Sign out</span>
      </button>
    </form>
  );
}

export default SignOutButton;
```

- But now we might think is not that a `Server Action` ❔ how can this work if we are in a `Client Component` ❔  
  💡 :  
  One of the very special things about `Sevrer Actions`, that they 🔑 can even be called from the `Client` .  
  🔑 And will `still only be executed on the` `Server` .

- 🥂✅ It's working

Now we need to somehow connect these `Authenticated Users` here, with the Guests from
our Supabase Database .
