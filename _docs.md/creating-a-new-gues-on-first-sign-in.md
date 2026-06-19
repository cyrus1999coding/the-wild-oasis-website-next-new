# Creating a New Guest on First Sign In

The last step in our `Authentication proccess` is to `connect a logged in User` with a  
Certain `Guest profile` in our Supabase Database .

Right now Users can successfully `log in` and `log out` off our application .  
`But no where we are actually storing some information about each of these possible users`, right ❔  
👀 for example :  
![alt text](image-29.png)  
here for the `Reservations`, if the user were to make a `Reservation` how would we storein our Database who actually made that `Reservation` ❔

![alt text](image-30.png)  
Or even i the guest profile how can this use customize this Data like `nation Id` or `Country`  
if we're not currently storing that Data anywhere ❔

💡 :  
That's where in our Supabase Database our `Guests Table` come into play again .  
So what we need to do is whenever a User `signs in` we need to check if there is a guest  
Aleardy with that `Id` in the `Guests Table`, And if so we just store the information like  
For example :  
🔑 `Guest Id` on the `session` and then from there on our app knows
The guest that has been logged in .  
Now if there i`sn't any Guest in the Table` yet then `we just create a new one` .  
💡 :  
The way we do that is by specifying yet another callback on the `📂_lib → 📄auth.ts`

🧠 :

| id ( int8) | created_at ( timestamptz )    | fullName ( text ) | email ( text ) | nationality( text ) | nationalId ( text ) | countryFlag ( text )       |
| :--------- | :---------------------------- | :---------------- | :------------- | :------------------ | :------------------ | :------------------------- |
| 1          | 2026-06-02 09:30:59.457843+00 | Jonas Schmedtmann | hello@jonas.io | Portugal            | 3525436345          | https://flagcdn.com/pt.svg |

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
    signIn() {}, 🟩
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
```

- This `signIn` **Callback** `runs before` the `actual Sign Up process happens` .  
  That means we can perform all kinds of Operations here that are assosiated with the  
  `Signing in` process .
  - 🧠 So its a bit like `Middleware`, if you think about it it happens
    **after** the User has Put in their credentials, But **before** they're actually really logged in into the application .

- In our case we gonna create a new Guest when the User signs in for the first time  
  So when there is `not a Guest with that email` on the `Guests Table` yet, And if  
  `There is one` we don't do anything here .

- So for that we have some functions in `📂_lib → 📄data-service.js`

  ```js
  // Guests are uniquely identified by their email address
  export async function getGuest(email) {
    const { data, error } = await supabase
      .from("guests")
      .select("*")
      .eq("email", email)
      .single();

    // No error here! We handle the possibility of no guest in the sign in callback
    return data;
  }
  ```

  - 🔑 if there is no Guest, Supbabase by defualt it will simply return `null`
  - Also we don't do any error handling here because we gonna do that in `signin` `Callback`

So :

`auth.ts`

```ts
import NextAuth, { type NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";
import { getGuest } from "./data-service";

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
    signIn() {
      try {
        getGuest();
      } catch {}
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
```

- How do we know this email we should pass in to `getGuest()` ❔  
  💡 :  
  Luckily for us this `signIn()` function here `get's passed in some information`  
  `signIn`({`user`, `account`, `profile`})  
  Here we only need the `user`

```ts
  callbacks: {
  authorized({ auth, request }) { ... },
  async signIn({ user, account, profile }) {
    try {
      const existingGuest = await getGuest(user.email);

      return true
    } catch {
      return false
    }
  },
},
```

In order to move on in the `Sign In` process, we need to return `true` if everything went well .  
And if not we return `false`

`GPT fix Type` :

```ts
 callbacks: {
    authorized({ auth, request }) {
      const isLoggedIn = !!auth;
      const isOnDashboard = request.nextUrl.pathname.startsWith("/dashboard");

      if (isOnDashboard) {
        return isLoggedIn;
      }

      return true;
    },

    async signIn({ user }) {
      try {
        // if (!user.email) return false;

        const existingGuest = await getGuest(user.email);

        // do something with existingGuest if needed
        console.log(existingGuest);

        return true;
      } catch (error) {
        console.error(error);
        return false; // <-- required
      }
    },
  },
```

- So if some error happens in the `getGuest` then we would move to the `catch block`  
  And then we return false .  
  Then the user is not going to become `logged in` .

- On itself this `callback function` all doing is to `get the Guest Data` about the User  
  That `is currently trying to log in` .  
  So again that's on it's own not really useful, this is only useful in order to know  
  If `there is aleady a User or not` .

And so if there is no `existingGuest` then we want to `create a new Guest` with this ↓

`data-service` :

```js
export async function createGuest(newGuest) {
  const { data, error } = await supabase.from("guests").insert([newGuest]);

  if (error) {
    console.error(error);
    throw new Error("Guest could not be created");
  }

  return data;
}
```

- `createGuest(newGuest)` : were we pass a new Object and so that will then gfet inserted into our Database .

So :

`auth.ts` :

```ts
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
      const isOnDashboard = request.nextUrl.pathname.startsWith("/dashboard");

      if (isOnDashboard) {
        return isLoggedIn;
      }

      return true;
    },

    async signIn({ user }) {
      try {
        if (!user.email) return false;

        const existingGuest = await getGuest(user.email);

        if (!existingGuest) {
          await createGuest({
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
```

🔑🔑 super important

🔑 However the `new Guest id` still not anywhere in our application .

for example in the `account page` ↓

`📂account → page.tsx` :

```tsx
import { Metadata } from "next";
import { auth } from "../_lib/auth";

export const metadata: Metadata = {
  title: "Guest area",
};

export default async function Page() {
  const session = await auth(); 👈

  return (
    <h2 className="font-semibold text-2xl text-accent-400 mb-7">
      Welcome, {session?.user?.name}
    </h2>
  );
}

```

- `const session = await auth();` :  
  ⛔ The session will still not have that `Guest Id`, Even though we're gonna need it  
  We will need it to `get all the reservations` that are associated to the `Guest` .  
  And so all over the place we're going to need the `Guest Id` so that we can again  
  Create new reservations, see our current reservations and update our profile .

We can go fetch that Id in `all different places` `Manually` but we can also do it in  
One just cental place by specifying `yet another callback` .

```ts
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
      const isOnDashboard = request.nextUrl.pathname.startsWith("/dashboard");

      if (isOnDashboard) {
        return isLoggedIn;
      }

      return true;
    },

    async signIn({ user }) {
      try {
        if (!user.email) return false;

        const existingGuest = await getGuest(user.email);

        if (!existingGuest) {
          await createGuest({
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

    async session () {} 🟩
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

```

- `async session () {}` :  
  It calls `session` and it runs :
  - after the `signIn` callback
  - And also each time that the `session is checked out` ( for example when we that `auth` function )
- Here we 🔑`get access to the session`, and so there is a perfect place to add the `Guest Id` to that `session`

```tsx
callbacks: {
    authorized({ auth, request }) {
      const isLoggedIn = !!auth;
      const isOnDashboard = request.nextUrl.pathname.startsWith("/dashboard");

      if (isOnDashboard) {
        return isLoggedIn;
      }

      return true;
    },

    async signIn({ user }) {
      try {
        if (!user.email) return false;

        const existingGuest = await getGuest(user.email);

        if (!existingGuest) {
          await createGuest({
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

    async session ({session}) {

    }
  },
```

- `async session ({session}) { }` :  
  Which is gonna be exactly the same as this ↓  
  `PAGE: account` :

  ```tsx
  import { Metadata } from "next";
  import { auth } from "../_lib/auth";

  export const metadata: Metadata = {
    title: "Guest area",
  };

  export default async function Page() {
    const session = await auth(); 👈

    return (
      <h2 className="font-semibold text-2xl text-accent-400 mb-7">
        Welcome, {session?.user?.name}
      </h2>
    );
  }
  ```

- `async session ({session, user}) { ... }` :  
  Then we also get access to the `user`, which we can get it from `session` too

And we can do some 🔑`Mutations`, Nutating the `session` Object :

```ts
    async session({ session }) {
      const guest = await getGuest(session.user!.email!);

      session.user.guestId = guest?.id;

      return session;
    },
```

- We also need to return a `session` here otherwise  
  💀 The whole thing will be broken and we ❌`get no session` once we call `auth` .

- And so now we should get the Guest Id that we gonna need all over the place in our app  
  Just from this place

Let's log the session in the console on the `PAGE: account` :

```tsx
import { Metadata } from "next";
import { auth } from "../_lib/auth";

export const metadata: Metadata = {
  title: "Guest area",
};

export default async function Page() {
  const session = await auth();

  console.log(session);

  return (
    <h2 className="font-semibold text-2xl text-accent-400 mb-7">
      Welcome, {session?.user?.name}
    </h2>
  );
}
```
- 🐛 I get `null`  
- 💡 GPT FUcked me ↓  
  ```ts
      authorized({ auth, request }) {
      const isLoggedIn = !!auth;
      // const isOnDashboard = request.nextUrl.pathname.startsWith("/dashboard");

      // if (isOnDashboard) {
      //   return isLoggedIn;
      // }

      return isLoggedIn;
    },

  ```
  just had to return isLoggedIn not in the functing dashboard

- 🥂🥂✅✅ Now i get :  
  ```
  {
    "id": 33,
    "created_at": "2026-06-19T23:47:21.110051+00:00",
    "fullName": "cyrus sa",
    "email": "cryrus1999coding@gmail.com",
    "nationality": null,
    "nationalId": null,
    "countryFlag": null
  }
  ```
  Now we can use that `Guest Id` ( "id": 33, ) to performing all Operation we need . 