# Creating a New Reservation

`ReservationForm` :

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

| Field        | Value                      | Need ❔ |
| ------------ | -------------------------- | ------- |
| id           | 33                         |         |
| created_at   | 2026-04-02 19:37:57.604+00 |         |
| startDate    | 2026-08-26 00:00:00        | ✅      |
| endDate      | 2026-09-17 00:00:00        | ✅      |
| numNights    | 5                          | ✅      |
| numGuests    | 4                          | ✅      |
| cabinPrice   | 1500                       | ✅      |
| extrasPrice  | 300                        | ✅      |
| totalPrice   | 1800                       | ✅      |
| status       | checked-out                | ✅      |
| hasBreakfast | true                       | ✅      |
| isPaid       | true                       | ✅      |
| observations | (empty)                    | ✅      |
| cabinId      | 79                         |         |
| guestId      | 33                         |         |

This is all Data that we need for `bookings`,  
We need to `Compute` them or get from somewhere that we already have it .

```tsx
"use client";

import type { Cabin } from "@/types";
import type { User } from "next-auth";
import { useReservation } from "./ReservationContext";
import { Avatar } from "@mui/material";
import { differenceInDays } from "date-fns";

type ReservationFormProps = {
  cabin: Cabin;
  user: User;
};

function ReservationForm({ cabin, user }: ReservationFormProps) {
  const { range } = useReservation();

  // CHANGE
  // const maxCapacity = 23;
  const { maxCapacity, regularPrice, discount } = cabin;

  const startDate = range?.from;
  const endData = range?.to;

  const numNights = differenceInDays(endData, startDate);
  const cabinPrice = numNights * (regularPrice - discount);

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

Now from all those Data the User is only going to provide the `Dates` which we aleady have,  
And then `number of guests` and the `observations`

the files aleady hace the currect name Attributes that we're going to pass to the` Server Action`

So let's create that `Server Action` ↓

`actions.ts` :

```ts
export async function createBooking(formData: FormData) {
  console.log(formData);
}
```

And then in our `<form />` passing that as an action Attribute .

```
FormData {
  numGuests: '1',
  observations: '123 mishe ?'
}
```

✅ so these are 2 point of Data that we need, what ever the rest pices of Data that we also need ?

How do we pass all these Data into the Server Action ❔  
💡 :  
⛔ We cant use the `hidden field` here because we have all different Data here  
✅ We need alternative solution ( using 🔑🔑`bind` Method)

```js
const bookingData = {
  startDate,
  endDate,
  numNights,
  cabinPrice,
  cabinId: id,
};
```

So all this data we need to somehow pass into the `Sevrer Action`

🔑`bind` :  
When we call the `bind` method on a function is to basically `set the disc Keyword` of that function  
And plus, which is the part that interests us is that it allows us to pass some  
Additional Arguments to the function .

So :

```tsx
"use client";

import type { Cabin } from "@/types";
import type { User } from "next-auth";
import { useReservation } from "./ReservationContext";
import { Avatar } from "@mui/material";
import { differenceInDays } from "date-fns";
import { createBooking } from "../_lib/actions";

type ReservationFormProps = {
  cabin: Cabin;
  user: User;
};

function ReservationForm({ cabin, user }: ReservationFormProps) {
  const { range } = useReservation();

  // CHANGE
  // const maxCapacity = 23;
  const { maxCapacity, regularPrice, discount, id } = cabin;

  const startDate = range?.from;
  const endDate = range?.to;

  const numNights = differenceInDays(endData, startDate);
  const cabinPrice = numNights * (regularPrice - discount);

  const bookingData = {
    startDate,
    endDate,
    numNights,
    cabinPrice,
    cabinId: id,
  };

  createBooking.bind(null, bookingData);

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

      <form
        action={createBooking}
        className="bg-primary-900 py-10 px-16 text-lg flex gap-5 flex-col"
      >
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

- in here :

  ```ts
  const bookingData = {
    startDate,
    endDate,
    numNights,
    cabinPrice,
    cabinId: id,
  };

  createBooking.bind(null, bookingData);
  ```

  - `createBooking.bind(null)`; :  
    The first value that it takes its the disk Keyword which we dont interest in that so → `null`

  - `createBooking.bind(null, bookingData)` :  
    Adding some `additional Arguments` there .

So now its create a brand new function . so let's store that function and then use that as the  
Form `action` Attribute

```tsx
"use client";

import type { Cabin } from "@/types";
import type { User } from "next-auth";
import { useReservation } from "./ReservationContext";
import { Avatar } from "@mui/material";
import { differenceInDays } from "date-fns";
import { createBooking } from "../_lib/actions";

type ReservationFormProps = {
  cabin: Cabin;
  user: User;
};

function ReservationForm({ cabin, user }: ReservationFormProps) {
  const { range } = useReservation();

  // CHANGE
  // const maxCapacity = 23;
  const { maxCapacity, regularPrice, discount, id } = cabin;

  const startDate = range?.from;
  const endDate = range?.to;

  const numNights = differenceInDays(endData, startDate);
  const cabinPrice = numNights * (regularPrice - discount);

  const bookingData = {
    startDate,
    endDate,
    numNights,
    cabinPrice,
    cabinId: id,
  };

  const createBookingWithData = createBooking.bind(null, bookingData);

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

      <form
        action={createBooking}
        className="bg-primary-900 py-10 px-16 text-lg flex gap-5 flex-col"
      >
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

So this is now basically a function that has booking data bind to it and we're gonna use that as  
form `action` .

But first, when we use `.bind` the second Argument that we passed in here `will become the first Arguemnt` of the function that we're binding .  
So basically this are getting set by order .  
🧠 Right now the first parameter of the `createBooking` `Server Action` is formData ↓

```ts
export async function createBooking(formData: FormData) {
  console.log(formData);
}
```

And so now this formData would be set as this `bookingData` .

⛔ And we no longer see the `formData`,  
💡 Again because now this `bound` the first parameter of the function as this `bookingData` .  
But our `createBooking` `Server Action` is not prepared for that .  
that function is expecting the `formData` to be the `fiest Arguement`

So we need to change that :

```tsx
export async function createBooking(bookingData, formData) {
  console.log(formData);
}
```

- ✅

Let's build that Server Action now :

```ts
export async function createBooking(bookingData, formData) {
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("You must be logged in");
  }

  const newBooking = {
    ...bookingData,
    guestId: session.user.guestId,
    numGuests: Number(formData.get("numGuest")),
    observation: formData.get("observations").slice(0, 1000),
    extrasPrice: 0,
    totalPrice: bookingData.cabinPrice,
    isPaid: "false",
    hasBreakfast: false,
    status: "unconfirmed",
  };

  console.log(newBooking);
}
```

✅ that's all the data that we need to create the booking and so its time to create that booking ( `data-service` )

`data-service`:

```js
export async function createBooking(newBooking) {
  const { data, error } = await supabase
    .from("bookings")
    .insert([newBooking])
    // So that the newly created object gets returned!
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking could not be created");
  }

  return data;
}
```

So :

`actions.ts` :

```ts
export async function createBooking(bookingData, formData) {
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("You must be logged in");
  }

  const newBooking = {
    ...bookingData,
    guestId: session.user.guestId,
    numGuests: Number(formData.get("numGuest")),
    observation: formData.get("observations").slice(0, 1000),
    extrasPrice: 0,
    totalPrice: bookingData.cabinPrice,
    isPaid: "false",
    hasBreakfast: false,
    status: "unconfirmed",
  };

  console.log(newBooking);

  const { error } = await supabase.from("bookings").insert([newBooking]);
  // So that the newly created object gets returned!

  if (error) throw new Error("Booking could not be created");
}
```

- 🔑🔑 We should have Server Side validation too

🥂✅ This works the row created in the Database .

There are still few problems :

1. we dont have any visual feedback that its happening that
2. even worse that the dates are still selected ➕ If we clear the Daes manually they are not grayed out like other ones ( because they are booked now and should be disabled )

## Disabling the range that has been previously selected

💡 We want to call the `resetRange` function from `Context`,  
⛔ We do not have access to that function in the `Server` ( `Server Action` )

- because the Server doesn't have access to the Context
- That function ( resetRange ) will reset State so that only available in the Client Anyway .

✅ So Somehow we have to call that `resetRange` after the ( `Server Action` ) which we `.bind` that has been called .

We'll have to use a Trick

```tsx
"use client";

import type { Cabin } from "@/types";
import type { User } from "next-auth";
import { useReservation } from "./ReservationContext";
import { Avatar } from "@mui/material";
import { differenceInDays } from "date-fns";
import { createBooking } from "../_lib/actions";

type ReservationFormProps = {
  cabin: Cabin;
  user: User;
};

function ReservationForm({ cabin, user }: ReservationFormProps) {
  const { range, resetRange } = useReservation(); 🟩

  // CHANGE
  // const maxCapacity = 23;
  const { maxCapacity, regularPrice, discount, id } = cabin;

  const startDate = range?.from;
  const endDate = range?.to;

  const numNights = differenceInDays(endData, startDate);
  const cabinPrice = numNights * (regularPrice - discount);

  const bookingData = {
    startDate,
    endDate,
    numNights,
    cabinPrice,
    cabinId: id,
  };

  const createBookingWithData = createBooking.bind(null, bookingData);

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

      <form
        action={createBookingWithData}
        className="bg-primary-900 py-10 px-16 text-lg flex gap-5 flex-col"
      >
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

- action={createBookingWithData} :  
  Instead of this we will have to Manually call this function here so :
- like this
  ```ts
  action={(formData) => {
    createBookingWithData;
  }}
  ```
  Now we'll have to pass the `formData`, because as we already now this action will call whatever function here  
  automatically with the formData so this function will always recieve that so we can do that here  
  Manually and passing that to the `createBookingWithData`

```js
        action={async (formData) => {
          await createBookingWithData(formData);
          resetRange();
        }}
```

- And once the `Server Action` work is done we can call the `resetRange()`
- ✅🥂 Now the range gets reset

## revalidate Data once again

```ts
export async function createBooking(bookingData, formData) {
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("You must be logged in");
  }

  const newBooking = {
    ...bookingData,
    guestId: session.user.guestId,
    numGuests: Number(formData.get("numGuest")),
    observation: formData.get("observations").slice(0, 1000),
    extrasPrice: 0,
    totalPrice: bookingData.cabinPrice,
    isPaid: "false",
    hasBreakfast: false,
    status: "unconfirmed",
  };

  console.log(newBooking);

  const { error } = await supabase.from("bookings").insert([newBooking]);
  // So that the newly created object gets returned!

  if (error) throw new Error("Booking could not be created");

  revalidatePath(`/cabins/${bookingData.cabinId}`); 🟩
}
```

- revalidatePath :  
  `Resting the Browser cache`and then `Re-filled with the fresh Data` .

🧠 Rememeber that this on Demand Re-validation with `revalidatePath` :

- doesn't only clear the `Browser cache` with is also called the `Router Cache`  
  🔑 But also at least for the Static Sites the `Data cache` & the `full Rotue Cache`  
  Which are located on the Server .  
  🧠 THIS only apply for `Statically Generated pages` and this page is `Dynamic` and so in ourcase this will  
  Only clear the `Browser cache` because that's only one that exists .

- 🔑🥂 Woeks but nore that this effects are not immediate ( still need some loading indicator for better UI )

### Loading Indication

for that let's replace that button with with our Re-usable one which we built earlier

```ts
        <div className="flex justify-end items-center gap-6">
          <p className="text-primary-300 text-base">Start by selecting dates</p>

          {/* <button className="bg-accent-500 px-8 py-4 text-primary-800 font-semibold hover:bg-accent-600 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300"></button> */}

          <SubmitButton pendingLabel="Reserving">Reserve now</SubmitButton>
        </div>
```

- 🥂 This is working too


### one more feature 
After we do reservation we get redirected to some differnet page which they thank us for our purchase   
Creating new Route called thankyou 
`PAGE: thankyou`
```tsx
import Link from "next/link";

export default function Page() {
  return (
    <div className="text-center space-y-6 mt-4">
      <h1 className="text-3xl font-semibold">
        Thank you for your reservation!
      </h1>
      <Link
        href="/account/reservations"
        className="underline text-xl text-accent-500 inline-block"
      >
        Manage your reservations &rarr;
      </Link>
    </div>
  );
}

```

And in the `actions.ts`  

```ts
export async function createBooking(bookingData, formData) {
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("You must be logged in");
  }

  const newBooking = {
    ...bookingData,
    guestId: session.user.guestId,
    numGuests: Number(formData.get("numGuest")),
    observation: formData.get("observations").slice(0, 1000),
    extrasPrice: 0,
    totalPrice: bookingData.cabinPrice,
    isPaid: "false",
    hasBreakfast: false,
    status: "unconfirmed",
  };

  console.log(newBooking);

  const { error } = await supabase.from("bookings").insert([newBooking]);
  // So that the newly created object gets returned!

  if (error) throw new Error("Booking could not be created");

  revalidatePath(`/cabins/${bookingData.cabinId}`)

  redirect("/thankyou")
}

```
We can have that Route in the cabins folder too and redirect accordingly 