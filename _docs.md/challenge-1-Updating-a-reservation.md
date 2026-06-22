# CHALLENGE #1 Updating a Reservation

Implement the feature where Users can update their reservations .

Pretty difficult challenge .

1. Notice in the `reservationCard` Component that we have a `Brand new page` to  
   `Edit the reservations` .

```tsx
import { PencilSquareIcon } from "@heroicons/react/24/solid";
import { format, formatDistance, isPast, isToday, parseISO } from "date-fns";
import DeleteReservation from "@/app/_components/DeleteReservation";
import type { ReservationBooking } from "@/types";
import Image from "next/image";
import Link from "next/link";

export const formatDistanceFromNow = (dateStr: string): string =>
  formatDistance(parseISO(dateStr), new Date(), {
    addSuffix: true,
  }).replace("about ", "");

type ReservationCardProps = {
  booking: ReservationBooking;
};

function ReservationCard({ booking }: ReservationCardProps) {
  const {
    id,
    startDate,
    endDate,
    numNights,
    totalPrice,
    numGuests,
    created_at,
    cabins,
  } = booking;

  const cabin = Array.isArray(cabins) ? cabins[0] : cabins;

  if (!cabin) return null;

  const { name, image } = cabin;

  const isPastBooking = isPast(new Date(startDate));

  return (
    <div className="flex border border-primary-800">
      <div className="relative h-32 aspect-square">
        <Image
          fill
          src={image}
          alt={`Cabin ${name}`}
          className="object-cover border-r border-primary-800"
        />
      </div>

      <div className="grow px-6 py-3 flex flex-col">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold">
            {numNights} nights in Cabin {name}
          </h3>

          {isPastBooking ? (
            <span className="bg-yellow-800 text-yellow-200 h-7 px-3 uppercase text-xs font-bold flex items-center rounded-sm">
              past
            </span>
          ) : (
            <span className="bg-green-800 text-green-200 h-7 px-3 uppercase text-xs font-bold flex items-center rounded-sm">
              upcoming
            </span>
          )}
        </div>

        <p className="text-lg text-primary-300">
          {format(new Date(startDate), "EEE, MMM dd yyyy")} (
          {isToday(new Date(startDate))
            ? "Today"
            : formatDistanceFromNow(startDate)}
          ) &mdash; {format(new Date(endDate), "EEE, MMM dd yyyy")}
        </p>

        <div className="flex gap-5 mt-auto items-baseline">
          <p className="text-xl font-semibold text-accent-400">${totalPrice}</p>

          <p className="text-primary-300">&bull;</p>

          <p className="text-lg text-primary-300">
            {numGuests} guest{numGuests > 1 && "s"}
          </p>

          <p className="ml-auto text-sm text-primary-400">
            Booked {format(new Date(created_at), "EEE, MMM dd yyyy, p")}
          </p>
        </div>
      </div>

      <div className="flex flex-col border-l border-primary-800 w-25">
        {!isPastBooking && (
          <>
            <Link
              href={`/account/reservations/edit/${id}`} 🟩
              className="group flex items-center gap-2 uppercase text-xs font-bold text-primary-300 border-b border-primary-800 grow px-3 hover:bg-accent-600 transition-colors hover:text-primary-900"
            >
              <PencilSquareIcon className="h-5 w-5 text-primary-600 group-hover:text-primary-800 transition-colors" />
              <span className="mt-1">Edit</span>
            </Link>

            <DeleteReservation bookingId={id} />
          </>
        )}
      </div>
    </div>
  );
}

export default ReservationCard;

```

- /`account`/`reservations`/`edit`/`${id}`

So first we need to impletet a `Route` for this .

2. then in that page we probably need to get the currentBooking that we're trying to edit  
   And for that there hsould be a function in the `data-service`

```js
export async function getBooking(id) {
  const { data, error, count } = await supabase
    .from("bookings")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking could not get loaded");
  }

  return data;
}
```

3. Since we want to udpate that booking we should probably create a new `Server Action` and  
   Probably that should be called `updateResrvation` .

4. Then we add that Server Action to the `<form>` in the `PAGE: edit` and also making sure that  
   All the fields get passed with the currect name Attribute ( Just as we did previously with the `<UpdateProfileForm>`)

5. Make sure that in the `updateResrvation` `Server Action` we're as care ful in the  
   `deleteReservation` When it comes to the `correct User Authentication` & `Authorization` .  
   So that the User can only edit their own reservations .

At some point we'll notice that we have to pass the `bookingId` to the `updateResrvation` `Server Action` .

`PAGE: edit`

```tsx
export default function Page() {
  // CHANGE
  const reservationId = 23;
  const maxCapacity = 23;

  return (
    <div>
      <h2 className="font-semibold text-2xl text-accent-400 mb-7">
        Edit Reservation #{reservationId}
      </h2>

      <form className="bg-primary-900 py-8 px-12 text-lg flex gap-6 flex-col">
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
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
          />
        </div>

        <div className="flex justify-end items-center gap-6">
          <button className="bg-accent-500 px-8 py-4 text-primary-800 font-semibold hover:bg-accent-600 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300">
            Update reservation
          </button>
        </div>
      </form>
    </div>
  );
}
```

- Again we're going pass the `bookingId` into the `<form>` action ...
  So how do we do that ❔
  💡 :  
  🔑 There are `2 Options` but in this challenge we should probably go with the easy one  
  which works great for single values .  
  Which is add a `Hidden field` to this `form` .  
  🔑 `Hidden field` :  
  Simply an Input Element with the` type set to hidden` and then we can also set the `value` Prop to the `bookingId` .  
  And so then that value will get sent along to the `Server action` in the `formData` .  
  Then once we're on the `Server Action` that we're building, when it comes to really update the booking  
  There is once again some code that we can use :

  ```js
  export async function updateBooking(id, updatedFields) {
    const { data, error } = await supabase
      .from("bookings")
      .update(updatedFields)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error(error);
      throw new Error("Booking could not be updated");
    }
    return data;
  }
  ```

  Then in the end of the Server Action, once the booking had been updated we should **Re-direct**  
  Bck to the `reservations` page and for that we can use the `redirect function` that we never used 😄  
  But we can `import it form next/navigation` .

  Then we also need to think `what cache needs to be Re-validated` .  
  🔑🔑 Keep in mind that the `Re-validation` should happen before `Re-directing` .

So :

`PAGE: [bookingId]` / `📂account → 📂reservations → 📂edit → 📂[bookingId] → 📄page.tsx`

```tsx
type Props = {
  params: Promise<{
    bookingId: string;
  }>;
};

export default async function Page({ params }: Props) {
  const { bookingId } = await params;

  console.log(bookingId);

  const maxCapacity = 23;

  return (
    <div>
      <h2 className="font-semibold text-2xl text-accent-400 mb-7">
        Edit Reservation #{bookingId}
      </h2>

      <form className="bg-primary-900 py-8 px-12 text-lg flex gap-6 flex-col">
        <div className="space-y-2">
          <label htmlFor="numGuests">How many guests?</label>
          <select
            name="numGuests"
            id="numGuests"
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
            required
          >
            <option value="">Select number of guests...</option>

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
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
          />
        </div>

        <div className="flex justify-end items-center gap-6">
          <button className="bg-accent-500 px-8 py-4 text-primary-800 font-semibold hover:bg-accent-600 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300">
            Update reservation
          </button>
        </div>
      </form>
    </div>
  );
}
```

- Getting the Data from the `Params` and displaying it in the UI .  
  👀 : http://localhost:3000/account/reservations/edit/`31` → `📂edit → 📂[bookingId]`

Now let's get the corresposning booking :

`PAGE: [bookingId]` :

```tsx
import { getBooking, getCabin } from "@/app/_lib/data-service";

type Props = {
  params: Promise<{
    bookingId: string;
  }>;
};

type bookingIdSpecificProps = {
  numGuests: number;
  observations: string;
  cabinId: number;
};

export default async function Page({ params }: Props) {
  const { bookingId } = await params;
  // const booking = await getBooking(Number(bookingId)); ↓
  const { numGuests, observations, cabinId }: bookingIdSpecificProps =
    await getBooking(Number(bookingId));
  const { maxCapacity }: { maxCapacity: number } = await getCabin(cabinId);

  return (
    <div>
      <h2 className="font-semibold text-2xl text-accent-400 mb-7">
        Edit Reservation #{bookingId}
      </h2>

      <form className="bg-primary-900 py-8 px-12 text-lg flex gap-6 flex-col">
        <div className="space-y-2">
          <label htmlFor="numGuests">How many guests?</label>
          <select
            name="numGuests"
            id="numGuests"
            defaultValue={numGuests}
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
            required
          >
            <option value="">Select number of guests...</option>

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
            defaultValue={observations}
            name="observations"
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
          />
        </div>

        <div className="flex justify-end items-center gap-6">
          <button className="bg-accent-500 px-8 py-4 text-primary-800 font-semibold hover:bg-accent-600 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300">
            Update reservation
          </button>
        </div>
      </form>
    </div>
  );
}
```

- Here we only allowing to chaning the `observation` and `numGuests` .  
  So these ones are the only 2 that the User is ablt to update later

- At this point the options in the select is rendered Dynamically

- We also making sure that we have right names → `numGuests`, `observations`

- We'also need to set the `dafaultValue`s again

http://localhost:3000/account/reservations/edit/`31`

![alt text](image-51.png)

Now it's time to create the `Server Action`, So

`actions.ts` :

```ts
export async function updateBooking(formData: FormData) {
  console.log(formData);
}
```

So let's get the corresposning code of data-service too :

```js
export async function updateBooking(id, updatedFields) {
  const { data, error } = await supabase
    .from("bookings")
    .update(updatedFields)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking could not be updated");
  }
  return data;
}
```

So ↓

`actions.ts` :

```ts
export async function updateBooking(formData: FormData) {
  console.log(formData);

  // const { data, error } = await supabase
  //   .from("bookings")
  //   .update(updatedFields)
  //   .eq("id", id)
  //   .select()
  //   .single();

  // if (error) {
  //   console.error(error);
  //   throw new Error("Booking could not be updated");
  // }
}
```

Let's no specify that action Attribute to the `<form>` ↓

```tsx
import { updateBooking } from "@/app/_lib/actions";
import { getBooking, getCabin } from "@/app/_lib/data-service";

type PageProps = {
  params: Promise<{
    bookingId: string;
  }>;
};

type bookingIdSpecificProps = {
  numGuests: number;
  observations: string;
  cabinId: number;
};

export default async function Page({ params }: PageProps) {
  const { bookingId } = await params;
  // const booking = await getBooking(Number(bookingId)); ↓
  const { numGuests, observations, cabinId }: bookingIdSpecificProps =
    await getBooking(Number(bookingId));
  const { maxCapacity }: { maxCapacity: number } = await getCabin(cabinId);

  return (
    <div>
      <h2 className="font-semibold text-2xl text-accent-400 mb-7">
        Edit Reservation #{bookingId}
      </h2>

      <form
        action={updateBooking} 🟩
        className="bg-primary-900 py-8 px-12 text-lg flex gap-6 flex-col"
      >
        <div className="space-y-2">
          <label htmlFor="numGuests">How many guests?</label>
          <select
            name="numGuests"
            id="numGuests"
            defaultValue={numGuests}
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
            required
          >
            <option value="">Select number of guests...</option>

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
            defaultValue={observations}
            name="observations"
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
          />
        </div>

        <div className="flex justify-end items-center gap-6">
          <button className="bg-accent-500 px-8 py-4 text-primary-800 font-semibold hover:bg-accent-600 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300">
            Update reservation
          </button>
        </div>
      </form>
    </div>
  );
}
```

So we can now see the values in the console ↓

```js
FormData { numGuests: '2', observations: '123123123' }
```

Now let's also pass in the bookingId as we mentioned earlier in those instructions,  
With that `hidden Input Filed` .

```tsx
import { updateBooking } from "@/app/_lib/actions";
import { getBooking, getCabin } from "@/app/_lib/data-service";

type PageProps = {
  params: Promise<{
    bookingId: string;
  }>;
};

type bookingIdSpecificProps = {
  numGuests: number;
  observations: string;
  cabinId: number;
};

export default async function Page({ params }: PageProps) {
  const { bookingId } = await params;
  // const booking = await getBooking(Number(bookingId)); ↓
  const { numGuests, observations, cabinId }: bookingIdSpecificProps =
    await getBooking(Number(bookingId));
  const { maxCapacity }: { maxCapacity: number } = await getCabin(cabinId);

  return (
    <div>
      <h2 className="font-semibold text-2xl text-accent-400 mb-7">
        Edit Reservation #{bookingId}
      </h2>

      <form
        action={updateBooking}
        className="bg-primary-900 py-8 px-12 text-lg flex gap-6 flex-col"
      >
        <input type="hidden" value={bookingId} name="bookingId" /> 🟩
        <div className="space-y-2">
          <label htmlFor="numGuests">How many guests?</label>
          <select
            name="numGuests"
            id="numGuests"
            defaultValue={numGuests}
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
            required
          >
            <option value="">Select number of guests...</option>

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
            defaultValue={observations}
            name="observations"
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
          />
        </div>
        <div className="flex justify-end items-center gap-6">
          <button className="bg-accent-500 px-8 py-4 text-primary-800 font-semibold hover:bg-accent-600 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300">
            Update reservation
          </button>
        </div>
      </form>
    </div>
  );
}
```

So now we should also get that id in the console .

```js
FormData {
  '$ACTION_ID_409732a75f13207c5402dddcba9602b0638f32bd27': '',
  bookingId: '31',
  numGuests: '2',
  observations: '123123123'
}
```

- 🔑 Again `Server Actions` they do not have access to the URL  
  🧠 Remember that they're basically just API Endpoints that run completely independently of the current URL .  
  ⛔ And so we can't get any of the `Params` that we get in a `Server Component` in the` Server Actions` .

So we again reach the `Autheniticaion` & `Authorization` part :

```ts
export async function updateBooking(formData: FormData) {
  console.log(formData);

  const bookingId = Number(formData.get("bookingId"));

  // Checking Authneication and Authorization
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("You must be logged in");
  }

  const guestBookings = await getBookings(session?.user.guestId);
  const guestBookingsIds = guestBookings.map((booking) => booking.id);

  if (!guestBookingsIds.includes(bookingId)) {
    throw new Error("You are not allowed to update this booking");
  }

  // If there is no error

  const updateData = {
    numGuests: Number(formData.get("numGuests")),
    observations: formData.get("observations")?.slice(0, 1000),
  };

  const { error } = await supabase
    .from("bookings")
    .update(updateData)
    .eq("id", bookingId)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking could not be updated");
  }
}
```

- `Autheniticaion` & `Authorization` part like before

- 🚀🔑 `observations: formData.get("observations")?.slice(0, 1000)`, :  
  This is all the protection that we need because Supbase itself protects us  
  A lot about stuff like `SQL Injection` .

With this we're almost done and remember that in the end we want to `Re-direct` back to the  
reservations page .

So :

```ts
export async function updateBooking(formData: FormData) {
  console.log(formData);

  const bookingId = Number(formData.get("bookingId"));

  // Checking Authneication
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("You must be logged in");
  }

  // checking Authorization
  const guestBookings = await getBookings(session?.user.guestId);
  const guestBookingsIds = guestBookings.map((booking) => booking.id);

  if (!guestBookingsIds.includes(bookingId)) {
    throw new Error("You are not allowed to update this booking");
  }

  // If there is no error Building Upate Data

  const updateData = {
    numGuests: Number(formData.get("numGuests")),
    observations: formData.get("observations")?.slice(0, 1000),
  };

  // The Mutation
  const { error } = await supabase
    .from("bookings")
    .update(updateData)
    .eq("id", bookingId)
    .select()
    .single();

  // Some error handling
  if (error) {
    console.error(error);
    throw new Error("Booking could not be updated");
  }

  // redirecting
  redirect("/account/reservations") 🟩
}
```

🥂✅ : Every thing working as exepected  
And for some reason it seems that we don't even need the  
Re-validation on the /`account`/`reservations` .

🔑🔑 Teacher had Stale Data in the → /`account`/`reservations`/[bookingId]  
Which after updating the form, the old pre-populated field gets shown

Data in-consistancy :

We have `2` guests in the → /`account`/`reservations`  
and in the form might have `1` → /`account`/`reservations`/[bookingId]

🔑🔑 I hadn't that problem

So what what we need to do is to `Re-validate` .  
🧠🔑 Remember that `Re-validate` have to happen before `Re-directing`

```ts
export async function updateBooking(formData: FormData) {
  console.log(formData);

  const bookingId = Number(formData.get("bookingId"));

  // Checking Authneication and Authorization
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("You must be logged in");
  }

  const guestBookings = await getBookings(session?.user.guestId);
  const guestBookingsIds = guestBookings.map((booking) => booking.id);

  if (!guestBookingsIds.includes(bookingId)) {
    throw new Error("You are not allowed to update this booking");
  }

  // If there is no error

  const updateData = {
    numGuests: Number(formData.get("numGuests")),
    observations: formData.get("observations")?.slice(0, 1000),
  };

  const { error } = await supabase
    .from("bookings")
    .update(updateData)
    .eq("id", bookingId)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking could not be updated");
  }

  revalidatePath("account/reservations"); 🟩

  redirect("/account/reservations");
}
```

🐛 ( In teacher case ) : `We still have the old Data` → /`account`/`reservations`/[bookingId] coressponding `<form />` Filed .  
💡 :  
The reason is this `revalidatePath("account/reservations");` :  
✅ 🔑🔑 Is only updating this path → /`account`/`reservations`  
⛔ But not any child path → /`account`/`reservations`/[bookingId]

So we need to :

```ts
export async function updateBooking(formData: FormData) {
  console.log(formData);

  const bookingId = Number(formData.get("bookingId"));

  // Checking Authneication and Authorization
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("You must be logged in");
  }

  const guestBookings = await getBookings(session?.user.guestId);
  const guestBookingsIds = guestBookings.map((booking) => booking.id);

  if (!guestBookingsIds.includes(bookingId)) {
    throw new Error("You are not allowed to update this booking");
  }

  // If there is no error

  const updateData = {
    numGuests: Number(formData.get("numGuests")),
    observations: formData.get("observations")?.slice(0, 1000),
  };

  const { error } = await supabase
    .from("bookings")
    .update(updateData)
    .eq("id", bookingId)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking could not be updated");
  }

  revalidatePath(`account/reservations/edit/${bookingId}`) 🟩
  revalidatePath("account/reservations")

  redirect("/account/reservations")
}

```

- 🛠✅🔑 Dynamically reading the bookingId in order to `Re-validate` .

- So now this Server Action is doing 2 `Re-validations`

🥂✅ So we've done it .

There is just 1 final thing that we have to do is to add a `Loading Indicator` telling us that we're updating .  
So how can we do that ❔  
💡 :  
Just in exactly the same way as in the Guest Profile → 🧠 `useFormStatus()` Hook

So we'll make a re-usable Client Component Button in order to Re-use that .

`SubmitButton.tsx` :

```tsx
"use client";

import React from "react";
import { useFormStatus } from "react-dom";

type SubmitButtonProps = {
  children: React.ReactNode;
  pendingLabel?: string;
};

export default function SubmitButton({
  children,
  pendingLabel = "Loading...",
}: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="bg-accent-500 px-8 py-4 text-primary-800 font-semibold hover:bg-accent-600 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300"
    >
      {pending ? pendingLabel : children}
    </button>
  );
}
```

So :

```tsx
import SubmitButton from "@/app/_components/SubmitButton";
import { updateBooking } from "@/app/_lib/actions";
import { getBooking, getCabin } from "@/app/_lib/data-service";

type PageProps = {
  params: Promise<{
    bookingId: string;
  }>;
};

type bookingIdSpecificProps = {
  numGuests: number;
  observations: string;
  cabinId: number;
};

export default async function Page({ params }: PageProps) {
  const { bookingId } = await params;
  // const booking = await getBooking(Number(bookingId)); ↓
  const { numGuests, observations, cabinId }: bookingIdSpecificProps =
    await getBooking(Number(bookingId));
  const { maxCapacity }: { maxCapacity: number } = await getCabin(cabinId);

  return (
    <div>
      <h2 className="font-semibold text-2xl text-accent-400 mb-7">
        Edit Reservation #{bookingId}
      </h2>

      <form
        action={updateBooking}
        className="bg-primary-900 py-8 px-12 text-lg flex gap-6 flex-col"
      >
        <input type="hidden" value={bookingId} name="bookingId" />

        <div className="space-y-2">
          <label htmlFor="numGuests">How many guests?</label>
          <select
            name="numGuests"
            id="numGuests"
            defaultValue={numGuests}
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
            required
          >
            <option value="">Select number of guests...</option>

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
            defaultValue={observations}
            name="observations"
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
          />
        </div>

        <div className="flex justify-end items-center gap-6">
          <SubmitButton pendingLabel="Updating...">Update Profile</SubmitButton>{" "}
          🟩
        </div>
      </form>
    </div>
  );
}
```

🥂✅ Works Great Congrats, Now we `Delete` and `Edit` each single Reservations .

🧠 Side note :  
In the `<UpdateProfileForm />`

`UpdateProfileForm` :

```tsx
"use client";

import type { Guest } from "@/types";
// import SelectCountry from "@/app/_components/SelectCountry";
import { useState } from "react";

import { ReactNode } from "react";
import { updateGuest } from "../_lib/actions";
import { useFormStatus } from "react-dom";

type UpdateProfileFormProps = {
  children: ReactNode;
  guest: Guest;
};

function UpdateProfileForm({ children, guest }: UpdateProfileFormProps) {
  const [count, setCount] = useState();

  const { fullName, email, nationality, nationalId, countryFlag } = guest;

  // CHANGE ( Later we fix this ↓ )
  // const countryFlag = "pt.jpg";
  // const nationality = "portugal";

  return (
    <form
      action={updateGuest}
      className="bg-primary-900 py-8 px-12 text-lg flex gap-6 flex-col"
    >
      <div className="space-y-2">
        <label>Full name</label>
        <input
          disabled
          defaultValue={fullName}
          name="fullName"
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
        />
      </div>

      <div className="space-y-2">
        <label>Email address</label>
        <input
          defaultValue={email}
          name="email"
          disabled
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor="nationality">Where are you from?</label>

          <img
            src={countryFlag}
            alt={`${nationality} flag`}
            className="h-5 rounded-sm"
          />
        </div>

        {/* <div className="flex items-center gap-2">
          <label htmlFor="nationality">Where are you from?</label>
          <span className="text-2xl">{countryFlag}</span>
        </div> */}

        {/* Needs to be passed as Prop to work  */}
        {/* <SelectCountry
        name="nationality"
        id="nationality"
        className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
        defaultCountry={nationality}
        /> */}
        {children}
      </div>

      <div className="space-y-2">
        <label htmlFor="nationalId">National ID number</label>
        <input
          defaultValue={nationalId}
          name="nationalId"
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
        />
      </div>

      <div className="flex justify-end items-center gap-6">
        <Button />
      </div>
    </form>
  );
}

function Button() {
  const { pending, action, data, method } = useFormStatus();

  return (
    <button
      className="bg-accent-500 px-8 py-4 text-primary-800 font-semibold hover:bg-accent-600 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300"
      disabled={pending}
    >
      {pending ? "Update profile" : "Update Profile"}
    </button>
  );
}

export default UpdateProfileForm;
```

- 🧠 Remember that how me made this `UpdateProfileForm` a `Client Component` on purpose earlier  
  So that we could pass in the `Server Component` as `children`  
  And we never ended up using this `State` → `[count, setCount] = useState();`  
  And so this `UpdateProfileForm` didn't have to be a `Client Component` .  
  🔑 It was important for **educational purposes** so that we can see  
  How to pass a `Server Component` as `Props` `into a Client Component` .
