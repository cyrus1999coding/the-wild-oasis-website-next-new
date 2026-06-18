# Getting the User Session

So now that our basic `authentication` works let's start customizing our website accoring to the `logged in User` .

Rendering the User image close to the Guest Area .

The big question is how do we get that Data about the currently logged in User into a Component ❔
💡🧠 : Remember from `auth.ts` we exported not only the `handlers` that we use for `logging in`  
And `sigin out`  
But also this `auth function` .

```ts
export const {
  auth,
  handlers: { GET, POST },
} = NextAuth(authConfig);
```

- 🔑 This `auth function`, We can call in any `Server Component` that we want  
  This function unlocks different stuff for us .

`Navigation.tsx` :

```tsx
import Link from "next/link";
import { auth } from "../_lib/auth";

export default async function Navigation() {
  const session = await auth();

  return (
    <nav className="z-10 text-xl">
      <ul className="flex gap-16 items-center">
        <li>
          <Link
            href="/cabins"
            className="hover:text-accent-400 text-white transition-colors"
          >
            Cabins
          </Link>
        </li>
        <li>
          <Link
            href="/about"
            className="hover:text-accent-400 text-white transition-colors"
          >
            About
          </Link>
        </li>
        <li>
          <Link
            href="/account"
            className="hover:text-accent-400 text-white transition-colors"
          >
            Guest area
          </Link>
        </li>
      </ul>
    </nav>
  );
}
```

- Return the 🔑`session` for us, So the curent `session` from the currently logged in User .

  ```js
  {
  user: {
    name: 'cyrus sa',
    email: 'cryrus1999coding@gmail.com',
    image: 'https://lh3.googleusercontent.com/a/ACg8ocLUUt7DDBUpY7NC0sNQpryQxRgTYcA-CNwKdKMQBQ6IyuuGdQ=s96-c'
  },
  expires: '2026-07-18T21:21:36.960Z'
  }
  ```

  And so we can make use of that .

- if we go to the http://localhost:3000/`api`/`auth`/`signout` and confirm that
  ```js
  null;
  ```

That was the first part that we Customized now the second part is that only logged in  
Users should be able to see this form right here → http://localhost:3000/cabins/77 (<`ReservationForm` />)  
So that can't do the Reservation

🔑 Another important thing ↓

`Navigation.tsx` :

```tsx
import Link from "next/link";
import { auth } from "../_lib/auth";
import { Avatar } from "@mui/material";

export default async function Navigation() {
  const session = await auth();

  console.log(session);

  return (
    <nav className="z-10 text-xl">
      <ul className="flex gap-16 items-center">
        <li>
          <Link
            href="/cabins"
            className="hover:text-accent-400 text-white transition-colors"
          >
            Cabins
          </Link>
        </li>
        <li>
          <Link
            href="/about"
            className="hover:text-accent-400 text-white transition-colors"
          >
            About
          </Link>
        </li>
        {session?.user?.image ? (
          <li>
            <Link
              href="/account"
              className="hover:text-accent-400 text-white transition-colors flex items-center gap-4"
            >
              <Avatar
                src={session.user.image ?? ""}
                slotProps={{
                  img: {
                    // 👇 Some situation need to correctly disply the images comming from google
                    referrerPolicy: "no-referrer",
                  },
                }}
              />
              <span>Guest area</span>
            </Link>
          </li>
        ) : (
          <li>
            <Link
              href="/account"
              className="hover:text-accent-400 text-white transition-colors"
            >
              Guest area
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}
```

- Whenever we do this → `const session = await auth();` in a Component  
  It will make the `Entire Route Dynamic` because this `auth()` works with  
  • 🔑 `Coockies`  
  • 🔑 `Headers`  
  And so this `auth()` function needs to Read this **Coockies** from the **Incoming Request**  
  🧠 Remember that `Reading Coockies` `Switch the Route to Dynamic Rendering` because  
  of course these **Coockies** can only be known at **Runtime**, So never at **Buildtime**

- In this situation Since we are calling the `auth()` function in `Navigation` which is  
  Part of a `RootLayout` .  
  So which is part of Every single Route this makes it so that basically  
  🔑 `Our Entire Website becomes Dynamic` .  
  So `every single Route` here `is now Dynamic` because of this image ( Avatar )  
  Because we called the `auth()` function and so  
  Inndirectly we're Reading **Headers** right in this `Navigation` now ( Again Switching the Rote to Dynamic ).

Ok, now lets go to the `Reservation.tsx` because its this `Server Component` that includes :  
• `<DateSelector />`  
• `<ReservationForm />`  
Which are `Client Components` .  
🔑 There is a way of using `auth.ts` in `Client Compoennts`, So in `getting the current Session on the Client Components` ( but we wont use that here ) .  
🚀 It's `highly benefitial` to keep this stuff right into the `Sevrer`, So basically only  
Dealing with `logged in` and `logged out` Users 🔑`right on the Server` .

`Reservations.tsx`

```tsx
import DateSelector from "@/app/_components/DateSelector";
import ReservationForm from "@/app/_components/ReservationForm";
import { BookingDates, Cabin } from "@/types";
import { Settings } from "@/types/settings";
import { getBookedDatesByCabinId, getSettings } from "../_lib/data-service";
import { auth } from "../_lib/auth";
import LoginMessage from "./LoginMessage";

type ReservationsProps = {
  cabin: Cabin;
};

async function Reservations({ cabin }: ReservationsProps) {
  const [settings, bookedDates]: [Settings, BookingDates] = await Promise.all([
    getSettings(),
    getBookedDatesByCabinId(Number(cabin.id)),
  ]);

  const session = await auth();

  return (
    <div className="grid grid-cols-2 border border-primary-800 min-h-100">
      {/* 👇 In this we going to need settings,cabin(prices) and bookings */}
      <DateSelector
        settings={settings}
        bookedDates={bookedDates}
        cabin={cabin}
      />
      {/* 👇 In this we going to need cabin */}

      {session?.user ? (
        <ReservationForm cabin={cabin} user={session.user} />
      ) : (
        <LoginMessage />
      )}
    </div>
  );
}

export default Reservations;
```

- `<ReservationForm cabin={cabin} user={session.user} />` :  
  Here again we're passing the `Client-Server Boundary` .  
  So we're passing some Data right from the `Server` onto the `Client`

Now we can use that (`user={session.user}`) on the `<ReservationForm />`

`<ReservationForm />` :

```tsx
"use client";

import type { Cabin } from "@/types";
import type { User } from "next-auth";
import { useReservation } from "./ReservationContext";
import { Avatar } from "@mui/material";

type ReservationFormProps = {
  cabin: Cabin;
  user: User;
};

function ReservationForm({ cabin, user }: ReservationFormProps) {
  const { range } = useReservation();

  // CHANGE
  // const maxCapacity = 23;
  const { maxCapacity } = cabin;

  return (
    <div className="scale-[1.01]">
      <div className="bg-primary-800 text-primary-300 px-16 py-2 flex justify-between items-center">
        <p>Logged in as</p>

        <div className="flex gap-4 items-center">
          {/* <img
            // Important to display google profile images
            referrerPolicy='no-referrer'
            className='h-8 rounded-full'
            src={user.image}
            alt={user.name}
          /> */}
          <Avatar
            src={user.image ?? ""}
            alt={user.name ?? "User"}
            slotProps={{
              img: {
                // 👇 Some situation need to correctly disply the images comming from google
                referrerPolicy: "no-referrer",
              },
            }}
          />
          <p>{user.name}</p>
        </div>
      </div>

      {/* Temporarily display range */}
      <div className="text-primary-300 text-sm">
        {range?.from ? (
          <>
            <p>From: {range.from.toDateString()}</p>
            <p>To: {range?.to ? range.to.toDateString() : "Not selected"}</p>
          </>
        ) : (
          <p>Start by selecting dates</p>
        )}
      </div>

      <form className="bg-primary-900 py-10 px-16 text-lg flex gap-5 flex-col">
        <div className="space-y-2">
          <label htmlFor="numGuests">How many guests?</label>
          <select
            name="numGuests"
            id="numGuests"
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
            required
          >
            <option value="" key="">
              Select number of guests...
            </option>
            {/* 🔑🔑 👇 The values read forom the true cabin capacity*/}
            {Array.from({ length: maxCapacity }, (_, i) => i + 1).map((x) => (
              <option value={x} key={x}>
                {x} {x === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="observations">
            Anything we should know about your stay?
          </label>
          <textarea
            name="observations"
            id="observations"
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
            placeholder="Any pets, allergies, special requirements, etc.?"
          />
        </div>

        <div className="flex justify-end items-center gap-6">
          <p className="text-primary-300 text-base">Start by selecting dates</p>

          <button className="bg-accent-500 px-8 py-4 text-primary-800 font-semibold hover:bg-accent-600 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300">
            Reserve now
          </button>
        </div>
      </form>
    </div>
  );
}

export default ReservationForm;
```

Now our website is gettting better and better and working with `Authenticated` Users .

🔑 What we did was `Authentication` :  
**Getting the Information** about the **Current User** and making sure that the User  
Actually is who they Claim to be .

🔑 `Authorization` :  
Close cousin and always come coupled with `Authentication`,  
`Authorization` is `Allow Access of Certain Areas` of our website or application to users  
`that are actually logged in` and have the right Privilege to visit that part so in our case  
to `visit a Route` .  
And in this application the Route that we want to `Protect` so that needs some `Authorization`  
is this `Guest Area` .  
For protect that in next lecute that we need 🔑`Middleware` Which we learn in next lecture .
