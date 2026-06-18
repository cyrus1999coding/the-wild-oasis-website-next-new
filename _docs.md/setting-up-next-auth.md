# Setting Up NextAuth

Setting up **NextAuth** or **Auth.js**

Myself → Now is part of the `better-auth`  
Teacher → `Auth.js` → ( myself) Even `Auth.js` is now part of `better-auth` too .

🔑`better-auth` is just a library that simplifies `Authentication` in a `Next.js application`  
⛔ So it's not its own auth Service like `Supabase Authentication` .  
🧠 So in `Supabase` we also have a `Auth Service` hich we used in the first part, we're not gonna use that but instead this `library` like here which just makes it easier to use and integrate `Authentication` into an application .

So this library `better-auth` is gonna make it easy to connect to many differnet `Auth Providers` ( `Google`, `Githhub`, `Facebook` & etc.. ) .  
And we can also use our own Users fom our own Database Using a 🔑`Credential Provider`, but we keep it simple and use the `Google Provider` .

Alternative of using Lirary like this is to make even simpler by using an  
`All-in-one Service `like 🔑`Clerk` or 🔑`Lucia`

> npm install better-auth

we create a new file in our `📂_lib` called `📄auth.js` → `📂app → 📂_lib → 📄auth.ts`

Before writing any code we need to set up a few `Environment variables`

`.env.local` :

```text
RAPID_API_TOKEN=<RAPID_API_TOKEN>

SUPABASE_SERVICE_ROLE_KEY=<SUPABASE_SERVICE_ROLE_KEY>

SUPABASE_SECRET_KEY=<SUPABASE_SECRET_KEY>

NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co

NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<SUPABASE_PUBLISHABLE_KEY>

BETTER_AUTH_URL=http://localhost:3000

BETTER_AUTH_SECRET=<BETTER_AUTH_SECRET>
```

- 🔑 It's import to name them exactly like docs because **better-auth.js** is then  
  Going to Read them Automatically from this `.env.local` file  
  ⛔ So we're not gonna secify them anywhere else

- `BETTER_AUTH_SECRET` : We need to generate it `Manually` → https://string-gen.vercel.app/

Next we need to `Configure Google` in order to accept our `Log In` ↓  
`Google Developer Console` ( `Google Cloud` ) → https://console.cloud.google.com/apis/dashboard?pli=1

Start by Creating a new project ↓  
![alt text](image-4.png)

![alt text](image-5.png)

Then Select that, and ↓  
![alt text](image-6.png)

then going to `APIs and Services` → `OAuth Consent Screen`

![alt text](/_docs.md/consent.png)

![alt text](image-9.png)

- This is `kinda screen` that we see, when we `Log In` Using our google account  
  Into some application , So we first need to configure that

![alt text](image-11.png)

![alt text](image-12.png)

![alt text](image-13.png)

![alt text](image-14.png)

![alt text](image-15.png)

![alt text](image-17.png)

![alt text](image-18.png)

![alt text](image-19.png)

![alt text](image-20.png)

- Then in this publishable stauts ( `PUBLISH App` ) so that we can then move from testing basically  
  To Public Application

Now let's Go on the `APIs and Services` and then `Credentials` ↓  
![alt text](image-7.png)

- This is where we now need to `create new Creadentials` .

![alt text](image-21.png)

![alt text](image-22.png)

![alt text](image-23.png)

Thie first one should be exactly this ↓  
BETTER_AUTH_URL= http://localhost:3000  
The second one we can just type it by hand ↓  
http://localhost:3000/api/auth/callback/google

![alt text](image-24.png)

```json
{
  "web": {
    🔑"client_id": "<GOOGLE_CLIENT_ID>",
    "project_id": "new-wild-oasis-499804",
    "auth_uri": "https://accounts.google.com/o/oauth2/auth",
    "token_uri": "https://oauth2.googleapis.com/token",
    "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
    🔑"client_secret": "<GOOGLE_CLIENT_SECRET>",
    "redirect_uris": ["http://localhost:3000/api/auth/callback/google"],
    "javascript_origins": ["http://localhost:3000"]
  }
}
```

- Now we ned to copy-paste this once again into our `Environment Variables` .
- This will restricted for now for the Test Users that we added to that list earlier
- With this we're done for now with this Google Cloud, later on when we publiish this app to production  
  So when we deploy it, then in the URL part we gonna add those new URLs but for now itt's all we need ✅

Now back in auth.js we need to write some code again .

( With heelp of chatgpt )

`auth.ts` :

```ts
import { betterAuth } from "better-auth";

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,

  providers: {
    google: {
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    },
  },
});
```

- If we wanted to use our `own Credentials` which we would then have to load from some Database  
  Pretty confusing but for that we would use ↓

  ```ts
  import { betterAuth } from "better-auth";

  export const auth = betterAuth({
    secret: process.env.BETTER_AUTH_SECRET,
    baseURL: process.env.BETTER_AUTH_URL,

    providers: {
      google: {
        clientId: process.env.AUTH_GOOGLE_ID,
        clientSecret: process.env.AUTH_GOOGLE_SECRET,
      },

      // 👇 credential provider (email/password)
      credentials: {
        async authorize(credentials) {
          const { email, password } = credentials;

          // ⚠️ demo logic (replace with DB later)
          if (email === "test@gmail.com" && password === "123456") {
            return {
              id: "1",
              email,
              name: "Test User",
            };
          }

          return null; // login fails
        },
      },
    },
  });
  ```

  - For this i have to reac documentation .

GPT :
🧠 Big picture (what you just built)

Your auth.ts is only step 1/4:

```text
1. auth config (you did this)
2. API route handler (missing)
3. client login (missing)
4. session usage (missing)
```

Right now: you have the “engine”, but not the “wiring”.

✅ NEXT STEP 1 — Create the API route

This is REQUIRED.

`📁 app/api/auth/[...betterauth]/route.ts` :

```ts
import { auth } from "@/app/_lib/auth";

export const GET = auth.handler;
export const POST = auth.handler;
```

- This [...betterauth] is a 🔑`Catch all Segment`

🔑`Catch all Segment` : Means that all URLs start with /`api`/`auth` and then /`api`/`auth`/ WHATEVER  
will be handled by this `route.ts`

Right now nothing “visible” is happening yet. So we connect the UI.

✅ Step 1 — Create a login button

`📁 app/login/page.tsx (or any component)`

```tsx
"use client";

import { authClient } from "better-auth/client";

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center h-screen">
      <button
        onClick={() => authClient.signIn.social({ provider: "google" })}
        className="px-4 py-2 bg-black text-white rounded"
      >
        Sign in with Google
      </button>
    </div>
  );
}
```

🧭 STEP 1 — Fix the client (important foundation)

Create this file:

📁 `src/lib/auth-client.ts`

```ts
import { createAuthClient } from "better-auth/client";

export const authClient = createAuthClient();
```

- We use this on the `Client`

And also this ↓

```ts
import { auth } from "@/app/_lib/auth";

export const GET = auth.handler;
export const POST = auth.handler;
```

- Are the Route Handlers that we're going to use .
- 🔑 Remember in the `Route Handlers` we need to `export Handler Functions`

🚨 BUT you are using Better Auth

Better Auth:

❌ does NOT auto-create /signin page
❌ does NOT use /api/auth/signin

Instead it uses:

```text
your button → authClient.signIn.social()
→ redirects internally to Google
```

So visiting:

```text
http://localhost:3000/api/auth/signin
```

👉 will do NOTHING (normal)

🧭 What YOU should do instead
✅ 1. Do NOT open /signin manually

Ignore it completely.

✅ 2. Use your login button

You must trigger auth like this:

```ts
authClient.signIn.social({ provider: "google" })
```

That is the ONLY correct entry point.

✅ 3. Correct flow (important)

```ts
Button click
   ↓
Better Auth client
   ↓
Google OAuth
   ↓
Callback /api/auth/callback/google
   ↓
Back to app
```