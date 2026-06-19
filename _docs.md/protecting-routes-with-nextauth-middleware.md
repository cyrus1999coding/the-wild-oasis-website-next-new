# Protecting Routes With NextAuth Middleware

Now that we now what `Middleware` is let's use a `Middleware function` Provided by `NextAuth`  
In order to Protect our Guest Area Routes from Un-authorized Users, So from Users that  
Aren't logged in .

As always in Next.js there is a **Convention file** for creating something new  
In this case for `Middleware` that is → `middleware.ts`  
🔑 What special about this one is that it's on the `Root folder`

`📂Root → 📄middleware.ts` :

```ts
// Creating our own Middleware to experiment a bit

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  return NextResponse.next();
}
```

### Middleware Request Snapshot

- **Method:** GET
- **URL:** /\_next/static/chunks/...js
- **Origin:** http://localhost:3000

#### Cookies

- Webstorm session cookie
- csrftoken
- authjs.csrf-token
- authjs.callback-url
- next HMR refresh hash

#### Headers (important ones)

- user-agent: Chrome 149
- accept: _/_
- sec-fetch-mode: cors
- x-forwarded-for: ::1

#### Next.js specific

- nextUrl.pathname: /\_next/static/chunks/...
- nextUrl.origin: http://localhost:3000

```ts
{
  cookies: RequestCookies {
    "Webstorm-e93fa097": {
      name: "Webstorm-e93fa097",
      value: "d6854133-8a66-40cb-9e69-4c4cf2f02865"
    },
    "csrftoken": {
      name: "csrftoken",
      value: "OvWDfdZs86mvBxkTGsUSFcqbhOc4OrOf"
    },
    "authjs.csrf-token": {
      name: "authjs.csrf-token",
      value: "09777ff31ed054bd38086371e38e313c301957b962b9fb8a8be720d76333328c|ed33068d9ed0b9a90d6c4b2b6fcb7332e4e2df8d307701d56d4f180d5977d06e"
    },
    "authjs.callback-url": {
      name: "authjs.callback-url",
      value: "http://localhost:3000"
    },
    "__next_hmr_refresh_hash__": {
      name: "__next_hmr_refresh_hash__",
      value: "2589"
    }
  },

  nextUrl: {
    href: "http://localhost:3000/_next/static/chunks/Desktop_next-wild-oasis-website_app_account_layout_tsx_0o4v50_._.js",
    origin: "http://localhost:3000",
    protocol: "http:",
    username: "",
    password: "",
    host: "localhost:3000",
    hostname: "localhost",
    port: "3000",
    pathname: "/_next/static/chunks/Desktop_next-wild-oasis-website_app_account_layout_tsx_0o4v50_._.js",
    search: "",
    searchParams: {},
    hash: ""
  },

  url: "http://localhost:3000/_next/static/chunks/Desktop_next-wild-oasis-website_app_account_layout_tsx_0o4v50_._.js",
  bodyUsed: false,
  cache: "default",
  credentials: "same-origin",
  destination: "",
  headers: {
    accept: "*/*",
    accept-encoding: "gzip, deflate, br, zstd",
    accept-language: "en-US,en;q=0.9,fa;q=0.8",
    connection: "keep-alive",
    cookie:
      "Webstorm-e93fa097=...; csrftoken=...; authjs.csrf-token=...; authjs.callback-url=...; __next_hmr_refresh_hash__=2589",
    host: "localhost:3000",
    if-modified-since: "Thu, 18 Jun 2026 21:24:08 GMT",
    if-none-match: 'W/"110-19edc9eb1ac"',
    sec-fetch-dest: "empty",
    sec-fetch-mode: "cors",
    sec-fetch-site: "none",
    sec-fetch-storage-access: "active",
    user-agent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36",
    x-forwarded-for: "::1",
    x-forwarded-host: "localhost:3000",
    x-forwarded-port: "3000",
    x-forwarded-proto: "http"
  },

  integrity: "",
  keepalive: false,
  method: "GET",
  mode: "cors",
  redirect: "follow",
  referrer: "about:client",
  referrerPolicy: "",

  signal: {
    aborted: false
  }
}
```

- So we've got all kind of stuff about the `Incoming Request` .
- `console.log(request)` → jusr debugging
- `NextResponse.next()` → continues the request
- `import { NextResponse } from "next/server";` :  
  🔑 `NextResponse` is a wrapper around that `Native Web Response` that we mentioned eariler .  
  Which on that we can call `.redirect() Method` and then we need to `construct a new URL`  
  Using the `URL Web API`

One thing we can do is to `Re-direct` the User .

`middleware.ts` :

```ts
// Creating our own Middleware to experiment a bit

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  console.log(request);

  return NextResponse.redirect(new URL("/about", request.url));
}
```

- `request.url` : we always need to provide the Current URL
- So here we're now indeed `returning a Response` and in this case  
  `Re-directing` the User .  
  So no matter where the User is they will always go to /`about`  
  ❌ : We get Error ↓
  Too Many Redirects Errors  
  💡 :  
  🧠 Middlware by default runs `for every Single Route`, which create like an 🔑 `Infinite Loop` where we're always Re-directed to the /`about`

🛠 :

```tsx
export function middleware(request: NextRequest) {
  const url = request.nextUrl;

  if (url.pathname !== "/about") {
    return NextResponse.redirect(new URL("/about", request.url));
  }

  return NextResponse.next();
}
```

🛠 : Only `run the Middleware` for `Ceratin Route` → using 🔑`matcher`

`middlewate.ts` :

```tsx
// Creating our own Middleware to experiment a bit

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  console.log(request);

  return NextResponse.redirect(new URL("/about", request.url));
}

export const config = {
  matcher: ["/account"],
};
```

No the `Middlware only applied` when we go to the → /`account`  
And we can even add some more for example → `matcher: ["/account", "/cabins"],`

This just one example of what we can do with Middlware  
🧠 Remember how we also can send some `JSON back as a Response`

Now let's work on the `Authorization`, So let's make use `Middleware` that comming from `Auth.js` Library  
Actually we're going to use this auth function Once again ↓

`auth.ts` :

```ts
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

export const {
  auth, 👈
  handlers: { GET, POST },
} = NextAuth(authConfig);
```

- So this `auth` function has many differnet functionalities so it serves to :
  - Getting the current `session` as we aleady did previously
  - 🔑 It also serves right as a `Middleware`

So

`middlewate.ts` :

```ts
import { auth } from "@/app/_lib/auth";

export const middleware = auth;

export const config = {
  matcher: ["/account"],
};
```

- 🔑 Basically we immediately we `Export` `middleware`, which was `Imported` `auth`  
  So we just change the name of `auth` to `middleware` and `immediately export that`  
  This way is really explicit

- ✅ This is all we have to do in the `middleware`, so agian this `auth` **serves** as a `Middleware function` .  
  But its not all we have to do We also need to add something to our configuration in the `📂_lib → 📄auth.ts`  
  Which is so called 🔑`callback`

`📂_lib → 📄auth.ts` :

```ts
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
  callbacks: {
    authorized() {},
  },
};
export const {
  auth,
  handlers: { GET, POST },
} = NextAuth(authConfig);
```

- This `authorized` needs to return either **true** or **false**  
  If we return true then the **current user** is **Authorized** to go through onto that Route that is being Protected .  
  But if we return false then he can't do that .

- Basically the `NextAuth` (`Auth.js`) is going to call this function here whenever one User tries to  
  Acces this page → http://localhost:3000/`account`  
  Or this Route that has been Protected .  
  And so in this case we're only matching /`account`  
  🧠 :

  ```ts
  import { auth } from "@/app/_lib/auth";

  export const middleware = auth;

  export const config = {
    matcher: ["/account"],
  };
  ```

  - And so of course this Middleware here → `middleware = auth`  
    That does the `Authorization` only runs for /`account`  
    This is how we know that we are only protecting that Route

  - So again once the User hit this /`account` Route, then the `authorized() {}` callback will be  
    called, and it will be called  
    `By passing some Data` .

```ts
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
  callbacks: {
    authorized({ auth }) {},
  },
};
export const {
  auth,
  handlers: { GET, POST },
} = NextAuth(authConfig);
```

- `authorized({auth,request})` :
  - `auth` is current session
  - `request`, we also gets access to the `request` Object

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
};

export const {
  auth,
  handlers: { GET, POST },
} = NextAuth(authConfig);
```

- !! : Trick to convert any value into `Boolean`
- as we can see we can do 🔑 `Advanced Authorization Stuff` as well but usually we jsut keep it very  
  Simple .

🥂 Now if we're not logged in and try to goes on the Guest Area we're `Automatically Re-rdirected` to a `signin page` .  
Because we're `not Authorized to access that Protected` page and instead Re-directed where we can `signin`  
And after `sigin in` We immediately see the `User right in the Naviagtion`

in next step we try to create our own `Sign Out button` and also our own `Sign In page`