# Building a Custom Sign In Page

The idea is to replace this button and the page for sign in that `Auth.js`  
Automatically provides for us with our custom `Sign in page`.

So let's create a `Route` called `Login` → `📂app → 📂login`

`SignInButton` :

```tsx
function SignInButton() {
  return (
    <button className="flex items-center gap-6 text-lg border border-primary-300 px-10 py-4 font-medium">
      <img
        src="https://authjs.dev/img/providers/google.svg"
        alt="Google logo"
        height="24"
        width="24"
      />
      <span>Continue with Google</span>
    </button>
  );
}

export default SignInButton;
```

`PAGE: login` :

```tsx
import SignInButton from "@/app/_components/SignInButton";

function Page() {
  return (
    <div className="flex flex-col gap-10 mt-10 items-center">
      <h2 className="text-3xl font-semibold">
        Sign in to access your guest area
      </h2>

      <SignInButton />
    </div>
  );
}

export default Page;
```

![alt text](image-27.png)

So this is a page that we want the user to go to, Whenever the User hits a `protected Route` .

Right now this is not happening whenever we clicked on the guest area we go back to that `Pre-built page`  
that we saw in the begining .

Now the question is how do we tell our Authentication that instead of going to this `Pre-built page`, We want to go  
To our `custom page` ❔  
💡 :  
Pretty easy right in the → `📂_lib → 📄auth.ts`

`📂_lib → 📄auth.ts` :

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
  handlers: { GET, POST },
} = NextAuth(authConfig);
```

- All we need to do is to add another field to our config called `pages`
- `signIn: "/login"` → We can create one for 🔑`signIn` and then specify the `Route`

🥂✅ Now when we click on the Guest Area we `get Re-directed` to that `login page` .

So this was the first step that we needed to do and now the second step is to make this button do something :  
![alt text](image-28.png)

Nothing happening because we didn't `connect this button` with the `Authentication Flow` itself .  
🔑 We can keep all that `Authentication Flow` on the 🔑🔑`Sevrer` and not have 🔑🔑`Client-Side Authenticaion` .
🚀 This is gonna give the User much better experience and in order to

---

GPT :

they mean:

❌ Don't do authentication with React event handlers like onClick={() => signIn()}
✅ Let a Server Action handle signIn()

---

And in order to do 🔑`Sevrer-Side Authentication`, We can just export 2 more functions in the `📂_lib → 📄auth.ts` for the `NextAuth` .

`📂_lib → 📄auth.ts` :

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
  signIn, 🟩
  signOut, 🟩
  handlers: { GET, POST },
} = NextAuth(authConfig);

```

- 🧠 So we're already exporting the `POST` and `GET` 🔑`handlers` and the `auth` 🔑`function` that  
  We've used to always retrieved the `current session` .

- Beside those we can also expost `signIn`, `signOut` :
  - `signIn` : this `signIn` 🔑`function` we can then call from this `<SignInButton />` tha we created .
  - `signOut` : like the `signIn` `function`, which we'll use in future to implement `signOut` functionality .

Now all we need to do is to somehow connect this `signIn` 🔑`function` with the `<SignInButton />` .  
🧠 Remember how we mentioned that this `Entire Flow` is gonna stay on the `Server` Therefore the `<SignInButton />`  
⛔ Can't be a Client Component .

⛔ Since this is a Server Component we can't do on this button some thing like this : ↓

```tsx
function SignInButton() {
  return (
    <button
      className="cursor-pointer flex items-center gap-6 text-lg border border-primary-300 px-10 py-4 font-medium"
      onClick={} ⛔
    >
      <img
        src="https://authjs.dev/img/providers/google.svg"
        alt="Google logo"
        height="24"
        width="24"
      />
      <span>Continue with Google</span>
    </button>
  );
}

export default SignInButton;
```

- 🔑🔑 ⛔ So we can't have the `onClick` because we can't have any `Interactivity` in a `Server Component`
- 🔑🔑 ✅ Instead what we need to do is create something called a `Server Action` .  
  We're not gonna go into what `Server Action` are yet but they basically `allow us to add Interactivity`  
  Also to `Server Components` ( 👀 : Usually to `<Form>`s)  
  So The idea is to `Connect a Server Action` with a `<Form>` and then in this case all that form is contain is  
  This button .  
  So that Once we clicked that button the `form will be submitted` .

`SignInButton`:

```tsx
function SignInButton() {
  return (
    <form>
      <button className="cursor-pointer flex items-center gap-6 text-lg border border-primary-300 px-10 py-4 font-medium">
        <img
          src="https://authjs.dev/img/providers/google.svg"
          alt="Google logo"
          height="24"
          width="24"
        />
        <span>Continue with Google</span>
      </button>
    </form>
  );
}

export default SignInButton;
```

- Now once the button has clicked the `<form>` will automatically is submitted .
- And what will happen Once that submission is happening is what we pass to the 🔑`action` `Prop`
- In `action` Prop we can now pass in a 🔑 `Special Function` which again is called a `Server Action` .  
  There is mutiple places in which we can define a `Server Action` :
  - The best and most common one is to create a file `📄actions.ts` and then define them in there ↓  
    `📂_lib → 📄actions.ts`
    And the first thing we need to add to this file that contain our `Server Actions` is `use server`

    `📂_lib → 📄actions.ts` :

    ```ts
    "use server";

    import { signIn } from "./auth";

    export async function signInAction() {
      await signIn("google", { redirectTo: "/account" });
    }
    ```

    - we'll see why we gonna `use server` Directive later
    - Then we just 🔑`export a bunch of A-synch functions`
    - All this `signInAction` gonna do is to call that signIn function that we exported from `📂_lib → 📄auth.ts`
    - So basically we need to create this `Intermediary function` right here ( which is the `Server Action` )
    - `signIn() first Argument` : is gonna be the name of the `Provider`
      - If we had multiple Providers we could get this `Dynamically` using loop → 🧠 localhost:3000/`api`/`auth`/`providers`  
        Which on that we had a list of providers
    - `signIn() second Argument` : is the Object of options which we can can specify  
      We want the /`login` to then Re-direct to the /`account` `page` as soon as it has been sucessfull  
      So when the User Successfully logs in to the Google Provider they will get Re-directed to → /`account`  
      Which is our `Protected page`

And now all we have to is to import that right in the `<SignInButton />`

`SignInButton` :

```tsx
import { signInAction } from "../_lib/actions";

function SignInButton() {
  return (
    <form action={signInAction}>
      <button className="cursor-pointer flex items-center gap-6 text-lg border border-primary-300 px-10 py-4 font-medium">
        <img
          src="https://authjs.dev/img/providers/google.svg"
          alt="Google logo"
          height="24"
          width="24"
        />
        <span>Continue with Google</span>
      </button>
    </form>
  );
}

export default SignInButton;
```

- 🥂✅ : This will work on the `Server` just fine  
  Doing it's work on the background and Re-direct us to the http://localhost:3000/`account`

And now we can even get the User name from the Provider ( getting our name from the `auth` function )

`PAGE: account` :

```tsx
import { Metadata } from "next";
import { auth } from "../_lib/auth";

export const metadata: Metadata = {
  title: "Guest area",
};

export default async function Page() {
  const session = await auth();
  console.log(session);
  const firstName = session!.user!.name.split(" ").at(0);

  return (
    // <h2 className="font-semibold text-2xl text-accent-400 mb-7">
    //   Welcome, {session!.user!.name}
    // </h2>
    <h2 className="font-semibold text-2xl text-accent-400 mb-7">
      Welcome, {firstName}
    </h2>
  );
}
```

- 🥂✅ Working !

Also another important thing is that this `Server Action function` 🚀`never gonna leak into the Client`  
Which is a Key Insight about these `Server Actions` .

Next we're going to make the `<signOutButton>` work as well .

---

GPT

We can even Upgrade the button more ↓

Yes — and this is a nice upgrade.

Because you’re using a Server Action (form action={signInAction}), the loading state is handled using React’s useFormStatus (from react-dom).

✅ Step 1: Create a client button with loading state

You need a `Client Component` for the spinner:

```tsx
"use client";

import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import { useFormStatus } from "react-dom";

export default function SignInButtonUI() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      variant="outlined"
      disabled={pending}
      startIcon={
        pending ? (
          <CircularProgress size={18} />
        ) : (
          <img
            src="https://authjs.dev/img/providers/google.svg"
            alt="Google logo"
            width={24}
            height={24}
          />
        )
      }
    >
      {pending ? "Signing in..." : "Continue with Google"}
    </Button>
  );
}
```

✅ Step 2: Use it inside your Server Component form

```tsx
import { signInAction } from "../_lib/actions";
import SignInButtonUI from "./SignInButtonUI";

function SignInButton() {
  return (
    <form action={signInAction}>
      <SignInButtonUI />
    </form>
  );
}

export default SignInButton;
```

🧠 What’s happening

- You click the button
- The <form> submits
- signInAction runs on the server
- useFormStatus() detects: pending = true
- Button shows spinner + disables itself

🚀 Important concept your teacher is hinting at

Even though you're “avoiding client-side auth”:

- You still use a tiny client component
- BUT only for UI state (loading)
- NOT for authentication logic

👉 Auth stays server-side
👉 UI feedback is client-side

---
