# Deleting a Reservation

Implementing a Feature where Guests can delete an Upcoming Reservation if they want to .

`ReservationCard` :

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
              href={`/account/reservations/edit/${id}`}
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

We already have this → `<DeleteReservation>`

`DeleteReservation`:

```tsx
import { TrashIcon } from "@heroicons/react/24/solid";

type DeleteReservationProps = {
  bookingId: number;
};

function DeleteReservation({ bookingId }: DeleteReservationProps) {
  return (
    <button className="group flex items-center gap-2 uppercase text-xs font-bold text-primary-300 grow px-3 hover:bg-accent-600 transition-colors hover:text-primary-900">
      <TrashIcon className="h-5 w-5 text-primary-600 group-hover:text-primary-800 transition-colors" />
      <span className="mt-1">Delete</span>
    </button>
  );
}
export default DeleteReservation;
```

Once again we want to do so by creating a `Server Action` .

🧠 Remember how we can create `Server Action` in 2 different places :

1. in a Sevrer Component

In this case because this `<DeleteReservation>` is a `Server Component` do this ↓

```tsx
import { TrashIcon } from "@heroicons/react/24/solid";

type DeleteReservationProps = {
  bookingId: number;
};

function DeleteReservation({ bookingId }: DeleteReservationProps) {
  function deleteReservation() {
    "user server" 🟩

    // code
  }


  return (
    <button className="group flex items-center gap-2 uppercase text-xs font-bold text-primary-300 grow px-3 hover:bg-accent-600 transition-colors hover:text-primary-900">
      <TrashIcon className="h-5 w-5 text-primary-600 group-hover:text-primary-800 transition-colors" />
      <span className="mt-1">Delete</span>
    </button>
  );
}
export default DeleteReservation;
```

🔑🔑 : only by doing this `"user server"` on top of function this is now a `Server Action`  
And this is very Improtant because by default we cannot now if this `DeleteReservation` will really  
be a `Client` or `Server Compoennt` .  
🔑🔑 So we need to make sure that a `Server Action always stays on the Server` .  
that's why we always need the `"user server"` Directive in a `Server Action that is defined inside a Component` .

In this case we want all our Server Actions insise a Central place and this `DeleteReservation` will become a `Client Component` soon .

2. in a Central Place

`actions.ts` L

```ts
export async function DeleteReservation() {
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("You must be logged in");
  }
}
```

Now how would we know which reservation should be deleted ❔  
💡 :  
For that we'll need the id of this reservation, So how do we get that ❔

1. 🧠 Remember that we can **Invoke** `Server Actions` from `different places`  
   So in different ways basically .  
   The way we did it in the Guest Profile form → `<UpdateProfileForm />`  
   There all we did was to pass the `Server Action` as the action attribute of a `<form>`  
   And so then the `<form>` would take care of `Automatically passing in all` the `formData`  
   Into the function .  
   However THis time we don't have a `<form>` and instead call this `Server Action` from this  
   button → `<DeleteReservation />`  
   So will have to `Manually pass in` the Data that we need in there → DeleteReservation ( Server Action )  
   And what we do need is the `bookingId` .

   ```ts
   export async function DeleteReservation(bookinId: number) {
     const session = await auth();

     if (!session?.user?.email) {
       throw new Error("You must be logged in");
     }
   }
   ```

Let's go to `data-service` again ↓

```js
export async function deleteBooking(id) {
  const { data, error } = await supabase.from("bookings").delete().eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("Booking could not be deleted");
  }
  return data;
}
```

🧠 All we need is the code inside it .

So

```ts
export async function DeleteReservation(bookinId: number) {
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("You must be logged in");
  }

  const { error } = await supabase.from("bookings").delete().eq("id", bookinId);

  if (error) {
    // console.error(error);
    throw new Error("Booking could not be deleted");
  }
}
```

Now what we need to do is to get this `bookinId: number` into here

So let's come back to the `<DeleteReservation />` :

`DeleteReservation` :

```tsx
"use client"

import { TrashIcon } from "@heroicons/react/24/solid";

type DeleteReservationProps = {
  bookingId: number;
};

function DeleteReservation({ bookingId }: DeleteReservationProps) {
  // function deleteReservation() {
  //   "user server"

  //   // code
  // }

  return (
    <button
      onClick={} 🟩
      className="group flex items-center gap-2 uppercase text-xs font-bold text-primary-300 grow px-3 hover:bg-accent-600 transition-colors hover:text-primary-900"
    >
      <TrashIcon className="h-5 w-5 text-primary-600 group-hover:text-primary-800 transition-colors" />
      <span className="mt-1">Delete</span>
    </button>
  );
}
export default DeleteReservation;
```

- We'll add `onClick` Prop becasue again we're not gonna use a `<form>` but really  
  Invoke the `Server Action` Directly from a button click

- This `handling click` **require JavaScript** therefore this code needs to be run on the `Client` so we need the `"use client"` Directive now .  
  🧠 This was the Reason why we couldn't even declare the `Server Action` in this component even if we wanted to .

So

`DeleteReservation` :

```tsx
"use client";

import { TrashIcon } from "@heroicons/react/24/solid";
import { deleteReservation } from "../_lib/actions";

type DeleteReservationProps = {
  bookingId: number;
};

function DeleteReservation({ bookingId }: DeleteReservationProps) {
  // function deleteReservation() {
  //   "user server"

  //   // code
  // }

  return (
    <button
      onClick={() => deleteReservation(bookingId)}
      className="group flex items-center gap-2 uppercase text-xs font-bold text-primary-300 grow px-3 hover:bg-accent-600 transition-colors hover:text-primary-900"
    >
      <TrashIcon className="h-5 w-5 text-primary-600 group-hover:text-primary-800 transition-colors" />
      <span className="mt-1">Delete</span>
    </button>
  );
}
export default DeleteReservation;
```

🥂✅ Our code is working but our UI is not update itself, So how do we Update the UI ❔  
Mybe we need `some State` and then update the `State` so then the UI then Re-rendered as a result ❔  
💡 :  
⛔ That's not how it works in Next.js,  
🧠 Remember that Instead 🔑`what we want is to Re-validate the cache`  
✅ So it's always the same thing whe we have `Server Action` then we want the Result of that Action to be reflected on the UI all we do  
Is to Re-fetch the Data .  
So we clear the cache, get the fresh Data and that fresh Data will be rendered there  
⛔ So No `State` is involved or anything like that, and most of the Time all we do is to 🔑🔑`Re-validate the cache`

So

```ts
export async function deleteReservation(bookingId: number) {
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("You must be logged in");
  }

  const { error } = await supabase
    .from("bookings")
    .delete()
    .eq("id", bookingId);

  if (error) {
    console.log(error);
    throw new Error("Booking could not be deleted");
  }

  // 🔥 THIS IS REQUIRED so UI updates
  revalidatePath("/account/reservations");
}
```

- Now `all the Data` that is associated to this Route with this path → /`account`/`reservations`  
  Will be `Re-validated` .  
  🔑🔑 And if we had `multiple pices of Data` `that will fetched on this Route` then all of them  
  would be Re-validated this is how it works with the `revalidatePath`.  
  🔑🔑 As an alternative there is also `revalidateTag` which works by ading a tag to some pieces of Data  
  that is Fetched and then we can Re-validate only that piece of Data by passing in the tag .  
  🟩 :  
  🚩 `revalidateTag` VS `revalidatePath` :
  - `revalidatePath` is a bit easier
  - In this case because we're `fetching the Data with Supabase` `Not with a Fetch function`  
    This way, So then it is actually impossible or a lot harder to define a Tag there .

🥂✅ And everything is ok now, just a loading Indicator is missed now which we add that later

This is the Request made as we delete the cabin

| Field           | Value                                      |
| --------------- | ------------------------------------------ |
| Request URL     | http://localhost:3000/account/reservations |
| Request Method  | POST                                       |
| Status Code     | 200 OK                                     |
| Remote Address  | [::1]:3000                                 |
| Referrer Policy | strict-origin-when-cross-origin            |

we copy this as `CURL` :

```curl
curl ^"http://localhost:3000/account/reservations^" ^
  -H ^"Accept: text/x-component^" ^
  -H ^"Accept-Language: en-US,en;q=0.9,fa;q=0.8^" ^
  -H ^"Connection: keep-alive^" ^
  -H ^"Content-Type: text/plain;charset=UTF-8^" ^
  -b ^"authjs.csrf-token=26ddc46b5f47ebbeccb57789e8ec8d25ddcec31000a5aab46a248ff39535565a^%^7Cc0afa3ffcb6d3b00dcd4019f6cffe83acb3038628427486965a97c3576814822; authjs.callback-url=http^%^3A^%^2F^%^2Flocalhost^%^3A3000^%^2Faccount; authjs.session-token=eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2Q0JDLUhTNTEyIiwia2lkIjoiVFZGdjIwVVh3eERMTFVOQUNVTktwSjR4aVlNbWtmTW9CcGdSSUlfdHdvQVlQYkhWbkFsdW1ZcllEdWVpQmdnX2RYLWNOWUItX0VTRzZXSFkwQVdmUncifQ..34s1DVqOkgK_2dOjHgigPw.V1cuBNyAfw-TMn3Jy7VFzu14RpwD9bwjArfaphV0YWcIsu_siWTl5XT3cJfWOPRyxcRQWN5zYkCQTJltIFBsBcIQMZPtu0zE5htjlf2ijWYmmswUyohU2jAUwgE7MAFH3o2_w0TsmKAqkey7D9F1-zxrXHcZsl30pSMmcdT_ondeolpDy3UHw6PFFhtblp8wMiYZM35x58r70ydUKCspfwbxLSRgedmXvSjoEX-lhyDcEenLmXYiO8JqYHU7PXH_hTRdyy7J60drIm_0EmnipymkshXIFtO6GF1xkRHyGa5SMHJgy_QDAG_Mid1rrHx4Bl0if6cr9bxC1K28w9qNwaXeDj_cvgYI4XBxHrnxb4Xop4bvVHvDlh1ESKjtaPzM8mfDTzu3H66JSkhbjdaJpA.vZ-iojs0GjtnZtwa2H2zEoHcTP4tko9xKtvX6FUKJQw; __next_hmr_refresh_hash__=266^" ^
  -H ^"Origin: http://localhost:3000^" ^
  -H ^"Referer: http://localhost:3000/account/reservations^" ^
  -H ^"Sec-Fetch-Dest: empty^" ^
  -H ^"Sec-Fetch-Mode: cors^" ^
  -H ^"Sec-Fetch-Site: same-origin^" ^
  -H ^"User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36^" ^
  -H ^"next-action: 401f6eac708cb0237efd434b25b58f0c873c3f8061^" ^
  -H ^"next-router-state-tree: ^%^5B^%^22^%^22^%^2C^%^7B^%^22children^%^22^%^3A^%^5B^%^22account^%^22^%^2C^%^7B^%^22children^%^22^%^3A^%^5B^%^22reservations^%^22^%^2C^%^7B^%^22children^%^22^%^3A^%^5B^%^22__PAGE__^%^22^%^2C^%^7B^%^7D^%^2Cnull^%^2Cnull^%^2C0^%^5D^%^7D^%^2Cnull^%^2Cnull^%^2C0^%^5D^%^7D^%^2Cnull^%^2Cnull^%^2C0^%^5D^%^7D^%^2Cnull^%^2Cnull^%^2C20^%^5D^" ^
  -H ^"sec-ch-ua: ^\^"Google Chrome^\^";v=^\^"149^\^", ^\^"Chromium^\^";v=^\^"149^\^", ^\^"Not)A;Brand^\^";v=^\^"24^\^"^" ^
  -H ^"sec-ch-ua-mobile: ?0^" ^
  -H ^"sec-ch-ua-platform: ^\^"Windows^\^"^" ^
  -H ^"x-nextjs-html-request-id: 2n6Yzm3pu0cfSXpYfaFZl^" ^
  -H ^"x-nextjs-request-id: a259433e^" ^
  --data-raw ^"^[32^]^"
```

- `session-token` : Becuase of this we are `Authenicated` on the `Server`

- pasing this on `cmd` 

- curl ^"http://localhost:3000/account/reservations^" ^ :  
  `POST Request` was made to this `URL` here ( 🧠 Remember this when we checked our behind the scenes  )

- -H ^"next-action: 401f6eac708cb0237efd434b25b58f0c873c3f8061^" ^ :  
  `Next.js` Uniquely identifies each action with this id here  
  So this then basically becomes the `API Endpoint` that has been Automatically created .

- --data-raw ^"^[32^]^" :  
  🔑🔑 This `32` is the `bookingId` of the booking that we just deleted,  
  💀💀 What this means is htat if there was any `malicious User` that would be logged into our application  
  They could Right now `delete any Booking` that they wanted not just their own booking  
  All they'd have to do is to grab that code ( This request code as we did grab it )  
  and then change this id and then run this command and that would then right now  
  `delete any other Reservertion that we have` .

```cmd
curl ^"http://localhost:3000/account/reservations^" ^
  -H ^"Accept: text/x-component^" ^
  -H ^"Accept-Language: en-US,en;q=0.9,fa;q=0.8^" ^
  -H ^"Connection: keep-alive^" ^
  -H ^"Content-Type: text/plain;charset=UTF-8^" ^
  -b ^"authjs.csrf-token=26ddc46b5f47ebbeccb57789e8ec8d25ddcec31000a5aab46a248ff39535565a^%^7Cc0afa3ffcb6d3b00dcd4019f6cffe83acb3038628427486965a97c3576814822; authjs.callback-url=http^%^3A^%^2F^%^2Flocalhost^%^3A3000^%^2Faccount; authjs.session-token=eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2Q0JDLUhTNTEyIiwia2lkIjoiVFZGdjIwVVh3eERMTFVOQUNVTktwSjR4aVlNbWtmTW9CcGdSSUlfdHdvQVlQYkhWbkFsdW1ZcllEdWVpQmdnX2RYLWNOWUItX0VTRzZXSFkwQVdmUncifQ..34s1DVqOkgK_2dOjHgigPw.V1cuBNyAfw-TMn3Jy7VFzu14RpwD9bwjArfaphV0YWcIsu_siWTl5XT3cJfWOPRyxcRQWN5zYkCQTJltIFBsBcIQMZPtu0zE5htjlf2ijWYmmswUyohU2jAUwgE7MAFH3o2_w0TsmKAqkey7D9F1-zxrXHcZsl30pSMmcdT_ondeolpDy3UHw6PFFhtblp8wMiYZM35x58r70ydUKCspfwbxLSRgedmXvSjoEX-lhyDcEenLmXYiO8JqYHU7PXH_hTRdyy7J60drIm_0EmnipymkshXIFtO6GF1xkRHyGa5SMHJgy_QDAG_Mid1rrHx4Bl0if6cr9bxC1K28w9qNwaXeDj_cvgYI4XBxHrnxb4Xop4bvVHvDlh1ESKjtaPzM8mfDTzu3H66JSkhbjdaJpA.vZ-iojs0GjtnZtwa2H2zEoHcTP4tko9xKtvX6FUKJQw; __next_hmr_refresh_hash__=266^" ^
  -H ^"Origin: http://localhost:3000^" ^
  -H ^"Referer: http://localhost:3000/account/reservations^" ^
  -H ^"Sec-Fetch-Dest: empty^" ^
  -H ^"Sec-Fetch-Mode: cors^" ^
  -H ^"Sec-Fetch-Site: same-origin^" ^
  -H ^"User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36^" ^
  -H ^"next-action: 401f6eac708cb0237efd434b25b58f0c873c3f8061^" ^
  -H ^"next-router-state-tree: ^%^5B^%^22^%^22^%^2C^%^7B^%^22children^%^22^%^3A^%^5B^%^22account^%^22^%^2C^%^7B^%^22children^%^22^%^3A^%^5B^%^22reservations^%^22^%^2C^%^7B^%^22children^%^22^%^3A^%^5B^%^22__PAGE__^%^22^%^2C^%^7B^%^7D^%^2Cnull^%^2Cnull^%^2C0^%^5D^%^7D^%^2Cnull^%^2Cnull^%^2C0^%^5D^%^7D^%^2Cnull^%^2Cnull^%^2C0^%^5D^%^7D^%^2Cnull^%^2Cnull^%^2C20^%^5D^" ^
  -H ^"sec-ch-ua: ^\^"Google Chrome^\^";v=^\^"149^\^", ^\^"Chromium^\^";v=^\^"149^\^", ^\^"Not)A;Brand^\^";v=^\^"24^\^"^" ^
  -H ^"sec-ch-ua-mobile: ?0^" ^
  -H ^"sec-ch-ua-platform: ^\^"Windows^\^"^" ^
  -H ^"x-nextjs-html-request-id: 2n6Yzm3pu0cfSXpYfaFZl^" ^
  -H ^"x-nextjs-request-id: a259433e^" ^
  --data-raw ^"^[50^]^"
```
  
```
0:{"a":"$@1","f":"","q":"","i":true,"b":"development"}
1:D"$2"
1:E{"digest":"147675806","name":"SyntaxError","message":"Unexpected non-whitespace character after JSON at position 4 (line 1 column 5)","stack":[["JSON.parse","",null,null,0,0,false]],"env":"Server","owner":null}

C:\Users\Home>
C:\Users\Home>
C:\Users\Home>curl ^"http://localhost:3000/account/reservations^" ^
More?   -H ^"Accept: text/x-component^" ^
More?   -H ^"Accept-Language: en-US,en;q=0.9,fa;q=0.8^" ^
More?   -H ^"Connection: keep-alive^" ^
More?   -H ^"Content-Type: text/plain;charset=UTF-8^" ^
More?   -b ^"authjs.csrf-token=26ddc46b5f47ebbeccb57789e8ec8d25ddcec31000a5aab46a248ff39535565a^%^7Cc0afa3ffcb6d3b00dcd4019f6cffe83acb3038628427486965a97c3576814822; authjs.callback-url=http^%^3A^%^2F^%^2Flocalhost^%^3A3000^%^2Faccount; authjs.session-token=eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2Q0JDLUhTNTEyIiwia2lkIjoiVFZGdjIwVVh3eERMTFVOQUNVTktwSjR4aVlNbWtmTW9CcGdSSUlfdHdvQVlQYkhWbkFsdW1ZcllEdWVpQmdnX2RYLWNOWUItX0VTRzZXSFkwQVdmUncifQ..34s1DVqOkgK_2dOjHgigPw.V1cuBNyAfw-TMn3Jy7VFzu14RpwD9bwjArfaphV0YWcIsu_siWTl5XT3cJfWOPRyxcRQWN5zYkCQTJltIFBsBcIQMZPtu0zE5htjlf2ijWYmmswUyohU2jAUwgE7MAFH3o2_w0TsmKAqkey7D9F1-zxrXHcZsl30pSMmcdT_ondeolpDy3UHw6PFFhtblp8wMiYZM35x58r70ydUKCspfwbxLSRgedmXvSjoEX-lhyDcEenLmXYiO8JqYHU7PXH_hTRdyy7J60drIm_0EmnipymkshXIFtO6GF1xkRHyGa5SMHJgy_QDAG_Mid1rrHx4Bl0if6cr9bxC1K28w9qNwaXeDj_cvgYI4XBxHrnxb4Xop4bvVHvDlh1ESKjtaPzM8mfDTzu3H66JSkhbjdaJpA.vZ-iojs0GjtnZtwa2H2zEoHcTP4tko9xKtvX6FUKJQw; __next_hmr_refresh_hash__=266^" ^
More?   -H ^"Origin: http://localhost:3000^" ^
More?   -H ^"Referer: http://localhost:3000/account/reservations^" ^
More?   -H ^"Sec-Fetch-Dest: empty^" ^
More?   -H ^"Sec-Fetch-Mode: cors^" ^
More?   -H ^"Sec-Fetch-Site: same-origin^" ^
More?   -H ^"User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36^" ^
More?   -H ^"next-action: 401f6eac708cb0237efd434b25b58f0c873c3f8061^" ^
More?   -H ^"next-router-state-tree: ^%^5B^%^22^%^22^%^2C^%^7B^%^22children^%^22^%^3A^%^5B^%^22account^%^22^%^2C^%^7B^%^22children^%^22^%^3A^%^5B^%^22reservations^%^22^%^2C^%^7B^%^22children^%^22^%^3A^%^5B^%^22__PAGE__^%^22^%^2C^%^7B^%^7D^%^2Cnull^%^2Cnull^%^2C0^%^5D^%^7D^%^2Cnull^%^2Cnull^%^2C0^%^5D^%^7D^%^2Cnull^%^2Cnull^%^2C0^%^5D^%^7D^%^2Cnull^%^2Cnull^%^2C20^%^5D^" ^
More?   -H ^"sec-ch-ua: ^\^"Google Chrome^\^";v=^\^"149^\^", ^\^"Chromium^\^";v=^\^"149^\^", ^\^"Not)A;Brand^\^";v=^\^"24^\^"^" ^
More?   -H ^"sec-ch-ua-mobile: ?0^" ^
More?   -H ^"sec-ch-ua-platform: ^\^"Windows^\^"^" ^
More?   -H ^"x-nextjs-html-request-id: 2n6Yzm3pu0cfSXpYfaFZl^" ^
More?   -H ^"x-nextjs-request-id: a259433e^" ^
More?   --data-raw ^"^[50^]^"
3:I["[project]/Desktop/next-wild-oasis-website/node_modules/next/dist/client/components/layout-router.js [app-client] (ecmascript)",["/_next/static/chunks/0wom_105-yvp._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app__components_ReservationContext_tsx_1ckagcr._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app_layout_tsx_1i6xy6d._.js"],"LoadingBoundaryProvider"]
5:I["[project]/Desktop/next-wild-oasis-website/node_modules/next/dist/next-devtools/userspace/app/segment-explorer-node.js [app-client] (ecmascript)",["/_next/static/chunks/0wom_105-yvp._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app__components_ReservationContext_tsx_1ckagcr._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app_layout_tsx_1i6xy6d._.js"],"SegmentViewNode"]
b:I["[project]/Desktop/next-wild-oasis-website/node_modules/@mui/material/Box/Box.mjs [app-client] (ecmascript)",["/_next/static/chunks/0wom_105-yvp._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app__components_ReservationContext_tsx_1ckagcr._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app_layout_tsx_1i6xy6d._.js","/_next/static/chunks/0wom_024r9rq._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app_loading_tsx_0o4v50_._.js"],"default"]
d:I["[project]/Desktop/next-wild-oasis-website/node_modules/@mui/material/CircularProgress/CircularProgress.mjs [app-client] (ecmascript)",["/_next/static/chunks/0wom_105-yvp._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app__components_ReservationContext_tsx_1ckagcr._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app_layout_tsx_1i6xy6d._.js","/_next/static/chunks/0wom_024r9rq._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app_loading_tsx_0o4v50_._.js"],"default"]
12:"$Sreact.fragment"
22:I["[project]/Desktop/next-wild-oasis-website/node_modules/@mui/material-nextjs/v13-appRouter/appRouterV13.mjs [app-client] (ecmascript)",["/_next/static/chunks/0wom_105-yvp._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app__components_ReservationContext_tsx_1ckagcr._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app_layout_tsx_1i6xy6d._.js"],"default"]
37:I["[project]/Desktop/next-wild-oasis-website/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)",["/_next/static/chunks/0wom_105-yvp._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app__components_ReservationContext_tsx_1ckagcr._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app_layout_tsx_1i6xy6d._.js"],""]
39:I["[project]/Desktop/next-wild-oasis-website/node_modules/next/dist/client/image-component.js [app-client] (ecmascript)",["/_next/static/chunks/0wom_105-yvp._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app__components_ReservationContext_tsx_1ckagcr._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app_layout_tsx_1i6xy6d._.js"],"Image"]
41:I["[project]/Desktop/next-wild-oasis-website/app/_components/ReservationContext.tsx [app-client] (ecmascript)",["/_next/static/chunks/0wom_105-yvp._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app__components_ReservationContext_tsx_1ckagcr._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app_layout_tsx_1i6xy6d._.js"],"ReservationProvider"]
43:I["[project]/Desktop/next-wild-oasis-website/node_modules/next/dist/client/components/layout-router.js [app-client] (ecmascript)",["/_next/static/chunks/0wom_105-yvp._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app__components_ReservationContext_tsx_1ckagcr._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app_layout_tsx_1i6xy6d._.js"],"default"]
44:I["[project]/Desktop/next-wild-oasis-website/app/error.tsx [app-client] (ecmascript)",["/_next/static/chunks/0wom_105-yvp._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app__components_ReservationContext_tsx_1ckagcr._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app_layout_tsx_1i6xy6d._.js","/_next/static/chunks/0wom_0wsz5in._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app_error_tsx_08e8u-8._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app_error_tsx_0o4v50_._.js"],"default"]
4a:I["[project]/Desktop/next-wild-oasis-website/node_modules/next/dist/client/components/render-from-template-context.js [app-client] (ecmascript)",["/_next/static/chunks/0wom_105-yvp._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app__components_ReservationContext_tsx_1ckagcr._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app_layout_tsx_1i6xy6d._.js"],"default"]
6c:I["[project]/Desktop/next-wild-oasis-website/app/_components/SideNaviagtion.tsx [app-client] (ecmascript)",["/_next/static/chunks/0wom_105-yvp._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app__components_ReservationContext_tsx_1ckagcr._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app_layout_tsx_1i6xy6d._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_0v3rxq1._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app_account_layout_tsx_0o4v50_._.js"],"default"]
81:I["[project]/Desktop/next-wild-oasis-website/node_modules/next/dist/lib/framework/boundary-components.js [app-client] (ecmascript)",["/_next/static/chunks/0wom_105-yvp._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app__components_ReservationContext_tsx_1ckagcr._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app_layout_tsx_1i6xy6d._.js"],"OutletBoundary"]
83:"$Sreact.suspense"
91:I["[project]/Desktop/next-wild-oasis-website/node_modules/next/dist/lib/framework/boundary-components.js [app-client] (ecmascript)",["/_next/static/chunks/0wom_105-yvp._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app__components_ReservationContext_tsx_1ckagcr._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app_layout_tsx_1i6xy6d._.js"],"ViewportBoundary"]
9b:I["[project]/Desktop/next-wild-oasis-website/node_modules/next/dist/lib/framework/boundary-components.js [app-client] (ecmascript)",["/_next/static/chunks/0wom_105-yvp._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app__components_ReservationContext_tsx_1ckagcr._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app_layout_tsx_1i6xy6d._.js"],"MetadataBoundary"]
:HL["/_next/static/chunks/%5Broot-of-the-server%5D__11047sq._.css","style"]
6:D"$8"
6:D"$7"
6:D"$a"
6:["$","$Lb","l",{"sx":{"display":"flex","justifyContent":"center","padding":4},"children":["$","$Ld",null,{},"$7","$c",1]},"$7","$9",1]
17:D"$1f"
17:D"$18"
17:D"$21"
25:D"$27"
25:D"$26"
25:D"$29"
2b:D"$2d"
2b:D"$2c"
2b:D"$34"
2b:D"$2e"
2b:D"$36"
2b:["$","$L37",null,{"href":"/","className":"flex items-center gap-4 z-10","children":[["$","$L39",null,{"src":{"src":"/_next/static/media/logo.34veptpfbkri_.png","width":163,"height":163,"blurWidth":8,"blurHeight":8,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAABE0lEQVR42gEIAff+AAMCAQJEOiFBvp9av+3DbfbpvWv2t5lkv0A2JUEDAgICAD4yHEHTt23a9NJ+//HOgf/w0pH/8t2w/8qxhNo+NSZBAJFgLr/Gk1f/2bV1/8ehaf/Ap3v/5siJ/9uqX/+hekO/AIlcNvaaYjP/mmU0/39XM/9nUTn/oIBL/8aTSf+dcDz2AGVKNfZlSzX/X0k1/2VSPP9YTT7/QUA6/2hTOf9jTTX2AEA0K79CPTf/Uko8/556Rv+ZdEL/QEI8/yk1Of8jKiu/ABMTEkE8QTvaU1NF/4hxSv+CbUf/R01D/yQ0NdoJDhBBAAEBAQITExFBMzYwvzlCPPYwPzz2Hy4uvwkPEEEAAQECGxp4jerc4O4AAAAASUVORK5CYII="},"height":"60","width":"60","alt":"The Wild Oasis logo","quality":90},"$2c","$38",1],["$","span",null,{"className":"text-xl font-semibold text-primary-100","children":"The Wild Oasis"},"$2c","$3a",1]]},"$2e","$35",1]
3b:D"$3d"
3b:D"$3c"
25:["$","header",null,{"className":"border-b border-primary-900 px-8 py-5","children":["$","div",null,{"className":"flex justify-between items-center max-w-7xl mx-auto","children":["$2b","$L3b"]},"$26","$2a",1]},"$26","$28",1]
4c:D"$4e"
4c:D"$4d"
4c:D"$50"
53:D"$55"
53:D"$54"
53:D"$57"
53:["$","$L37",null,{"href":"/","className":"inline-block bg-accent-500 text-primary-800 px-6 py-3 text-lg","children":"Go back home"},"$54","$56",1]
4c:["$","main",null,{"className":"text-center space-y-6 mt-4","children":[["$","h1",null,{"className":"text-3xl font-semibold","children":"This page could not be found :("},"$4d","$51",1],["$","p",null,{"className":"text-gray-500","children":"The page you are looking for doesn’t exist or has been moved."},"$4d","$52",1],"$53"]},"$4d","$4f",1]
17:["$","$L22",null,{"children":["$","html",null,{"lang":"en","children":["$","body",null,{"className":"josefin_sans_a7657d0a-module__NSxjgW__className antialiased bg-primary-950 min-h-screen flex flex-col relative","children":["$25",["$","div",null,{"className":"flex-1 grid px-8 py-12 ","children":["$","main",null,{"className":"mx-auto max-w-7xl w-full","children":["$","$L41",null,{"children":["$","$L43",null,{"parallelRouterKey":"children","error":"$44","errorStyles":["$","$L5",null,{"type":"error","pagePath":"error.tsx","children":[]},null,"$45",0],"errorScripts":[["$","script","script-0",{"src":"/_next/static/chunks/0wom_0wsz5in._.js","async":true},null,"$46",0],["$","script","script-1",{"src":"/_next/static/chunks/Desktop_next-wild-oasis-website_app_error_tsx_08e8u-8._.js","async":true},null,"$47",0],["$","script","script-2",{"src":"/_next/static/chunks/Desktop_next-wild-oasis-website_app_error_tsx_0o4v50_._.js","async":true},null,"$48",0]],"template":["$","$L4a",null,{},null,"$49",1],"templateStyles":"$undefined","templateScripts":"$undefined","notFound":["$","$L5","c-not-found",{"type":"not-found","pagePath":"not-found.tsx","children":["$4c",[]]},null,"$4b",0],"forbidden":"$undefined","unauthorized":"$undefined","segmentViewBoundaries":[["$","$L5",null,{"type":"boundary:not-found","pagePath":"not-found.tsx@boundary"},null,"$58",1],["$","$L5",null,{"type":"boundary:loading","pagePath":"loading.tsx@boundary"},null,"$59",1],["$","$L5",null,{"type":"boundary:error","pagePath":"error.tsx@boundary"},null,"$5a",1],["$","$L5",null,{"type":"boundary:global-error","pagePath":"__next_builtin__global-error.js"},null,"$5b",1]]},null,"$42",1]},"$18","$40",1]},"$18","$3f",1]},"$18","$3e",1]]},"$18","$24",1]},"$18","$23",1]},"$18","$20",1]
60:D"$68"
60:D"$61"
60:D"$6a"
60:["$","div",null,{"className":"grid grid-cols-[16rem_1fr] h-full gap-12","children":[["$","$L6c",null,{},"$61","$6b",1],["$","div",null,{"className":"py-1","children":["$","$L43",null,{"parallelRouterKey":"children","error":"$undefined","errorStyles":"$undefined","errorScripts":"$undefined","template":["$","$L4a",null,{},null,"$6f",1],"templateStyles":"$undefined","templateScripts":"$undefined","notFound":"$undefined","forbidden":"$undefined","unauthorized":"$undefined","segmentViewBoundaries":["$undefined","$undefined","$undefined","$undefined"]},null,"$6e",1]},"$61","$6d",1]]},"$61","$69",1]
75:D"$79"
75:D"$76"
7c:D"$7e"
7c:D"$7d"
7c:D"$80"
7c:["$","$L81",null,{"children":["$","$83",null,{"name":"Next.MetadataOutlet","children":"$@84"},"$7d","$82",1]},"$7d","$7f",1]
87:D"$8a"
87:D"$88"
87:D"$8b"
87:null
8c:D"$8e"
8c:D"$8d"
8c:D"$90"
92:D"$94"
92:D"$93"
8c:["$","$L91","a259433ev",{"children":"$L92"},"$8d","$8f",1]
95:D"$97"
95:D"$96"
95:D"$99"
9d:D"$9f"
9d:D"$9e"
95:["$","div","a259433em",{"hidden":true,"children":["$","$L9b",null,{"children":["$","$83",null,{"name":"Next.Metadata","children":"$L9d"},"$96","$9c",1]},"$96","$9a",1]},"$96","$98",1]
0:{"a":"$@1","f":[[["",{"children":["account",{"children":["reservations",{"children":["__PAGE__",{}]}]}]},"$undefined","$undefined",20],[["$","$L3",null,{"loading":[["$","$L5","c-loading",{"type":"loading","pagePath":"loading.tsx","children":"$6"},null,"$4",0],[],[["$","script","script-0",{"src":"/_next/static/chunks/0wom_024r9rq._.js","async":true},null,"$e",0],["$","script","script-1",{"src":"/_next/static/chunks/Desktop_next-wild-oasis-website_app_loading_tsx_0o4v50_._.js","async":true},null,"$f",0]]],"children":["$","$L5","layout",{"type":"layout","pagePath":"layout.tsx","children":["$","$12","c",{"children":[[["$","link","0",{"rel":"stylesheet","href":"/_next/static/chunks/%5Broot-of-the-server%5D__11047sq._.css","precedence":"next_static/chunks/[root-of-the-server]__11047sq._.css","crossOrigin":"$undefined","nonce":"$undefined"},null,"$13",0],["$","script","script-0",{"src":"/_next/static/chunks/0wom_105-yvp._.js","async":true,"nonce":"$undefined"},null,"$14",0],["$","script","script-1",{"src":"/_next/static/chunks/Desktop_next-wild-oasis-website_app__components_ReservationContext_tsx_1ckagcr._.js","async":true,"nonce":"$undefined"},null,"$15",0],["$","script","script-2",{"src":"/_next/static/chunks/Desktop_next-wild-oasis-website_app_layout_tsx_1i6xy6d._.js","async":true,"nonce":"$undefined"},null,"$16",0]],"$17"]},null,"$11",1]},null,"$10",0]},null,"$2",2],{"children":[["$","$L5","layout",{"type":"layout","pagePath":"account/layout.tsx","children":["$","$12","c",{"children":[[["$","script","script-0",{"src":"/_next/static/chunks/Desktop_next-wild-oasis-website_0v3rxq1._.js","async":true,"nonce":"$undefined"},null,"$5e",0],["$","script","script-1",{"src":"/_next/static/chunks/Desktop_next-wild-oasis-website_app_account_layout_tsx_0o4v50_._.js","async":true,"nonce":"$undefined"},null,"$5f",0]],"$60"]},null,"$5d",1]},null,"$5c",0],{"children":[["$","$12","c",{"children":[null,["$","$L43",null,{"parallelRouterKey":"children","error":"$undefined","errorStyles":"$undefined","errorScripts":"$undefined","template":["$","$L4a",null,{},null,"$72",1],"templateStyles":"$undefined","templateScripts":"$undefined","notFound":"$undefined","forbidden":"$undefined","unauthorized":"$undefined","segmentViewBoundaries":["$undefined","$undefined","$undefined","$undefined"]},null,"$71",1]]},null,"$70",0],{"children":[["$","$12","c",{"children":[["$","$L5","c-page",{"type":"page","pagePath":"account/reservations/page.tsx","children":"$L75"},null,"$74",1],[["$","script","script-0",{"src":"/_next/static/chunks/Desktop_next-wild-oasis-website_0n1zm03._.js","async":true,"nonce":"$undefined"},null,"$7a",0],["$","script","script-1",{"src":"/_next/static/chunks/Desktop_next-wild-oasis-website_app_account_reservations_page_tsx_1evqa5l._.js","async":true,"nonce":"$undefined"},null,"$7b",0]],"$7c"]},null,"$73",0],{},null,false,null]},null,false,"$@85"]},null,false,null]},null,false,null],["$","$12","h",{"children":["$87","$8c","$95"]},null,"$86",0],false]],"q":"","i":true,"b":"development"}
a0:[]
85:D"$a1"
85:"$Wa0"
1:D"$a2"
1:"$undefined"
92:D"$a3"
92:[["$","meta","0",{"charSet":"utf-8"},"$7d","$a4",0],["$","meta","1",{"name":"viewport","content":"width=device-width, initial-scale=1"},"$7d","$a5",0]]
ad:I["[project]/Desktop/next-wild-oasis-website/node_modules/next/dist/lib/metadata/generate/icon-mark.js [app-client] (ecmascript)",["/_next/static/chunks/0wom_105-yvp._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app__components_ReservationContext_tsx_1ckagcr._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app_layout_tsx_1i6xy6d._.js"],"IconMark"]
84:D"$a6"
84:null
9d:D"$a7"
9d:[["$","title","0",{"children":"Reservations / The Wild Oasis"},"$7d","$a8",0],["$","meta","1",{"name":"description","content":"Luxurios cabin hotel, located in the heart of the italian Dolomites, surronded by beatiful mountains and dark forests"},"$7d","$a9",0],["$","link","2",{"rel":"icon","href":"/favicon.ico?favicon.2vob68tjqpejf.ico","sizes":"256x256","type":"image/x-icon"},"$7d","$aa",0],["$","link","3",{"rel":"icon","href":"/icon.png?icon.34veptpfbkri_.png","sizes":"163x163","type":"image/png"},"$7d","$ab",0],["$","$Lad","4",{},"$7d","$ac",0]]
12e:I["[project]/Desktop/next-wild-oasis-website/node_modules/@mui/material/Avatar/Avatar.mjs [app-client] (ecmascript)",["/_next/static/chunks/0wom_105-yvp._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app__components_ReservationContext_tsx_1ckagcr._.js","/_next/static/chunks/Desktop_next-wild-oasis-website_app_layout_tsx_1i6xy6d._.js"],"default"]
3b:D"$b9"
3b:D"$bb"
3b:D"$bc"
3b:D"$c0"
3b:D"$c2"
3b:D"$c3"
3b:D"$c8"
3b:D"$c9"
3b:D"$cb"
3b:D"$cc"
3b:D"$d1"
3b:D"$d2"
3b:D"$d7"
3b:D"$d8"
3b:D"$dd"
3b:D"$de"
3b:D"$e2"
3b:D"$e3"
3b:D"$116"
119:D"$11b"
119:D"$11a"
119:D"$11d"
119:["$","$L37",null,{"href":"/cabins","className":"hover:text-accent-400 text-white transition-colors","children":"Cabins"},"$11a","$11c",1]
11f:D"$121"
11f:D"$120"
11f:D"$123"
11f:["$","$L37",null,{"href":"/about","className":"hover:text-accent-400 text-white transition-colors","children":"About"},"$120","$122",1]
125:D"$12a"
125:D"$126"
125:D"$12c"
125:["$","$L37",null,{"href":"/account","className":"hover:text-accent-400 text-white transition-colors flex items-center gap-4","children":[["$","$L12e",null,{"src":"https://lh3.googleusercontent.com/a/ACg8ocLUUt7DDBUpY7NC0sNQpryQxRgTYcA-CNwKdKMQBQ6IyuuGdQ=s96-c","slotProps":{"img":{"referrerPolicy":"no-referrer"}}},"$3c","$12d",1],["$","span",null,{"children":"Guest area"},"$3c","$12f",1]]},"$126","$12b",1]
3b:["$","nav",null,{"className":"z-10 text-xl","children":["$","ul",null,{"className":"flex gap-16 items-center","children":[["$","li",null,{"children":"$119"},"$3c","$118",1],["$","li",null,{"children":"$11f"},"$3c","$11e",1],["$","li",null,{"children":"$125"},"$3c","$124",1]]},"$3c","$117",1]},"$3c","$115",1]
75:D"$132"
75:D"$134"
75:D"$135"
75:D"$136"
75:D"$138"
75:D"$139"
75:D"$13b"
75:D"$13c"
75:D"$13e"
75:D"$13f"
75:D"$141"
75:D"$142"
75:D"$144"
75:D"$145"
75:D"$149"
75:D"$14a"
75:D"$14e"
75:D"$150"
75:D"$151"
75:D"$155"
75:D"$157"
75:D"$158"
75:D"$172"
175:D"$177"
175:D"$176"
175:D"$179"
175:["$","div","28",{"className":"flex border border-primary-800","children":[["$","div",null,{"className":"relative h-32 aspect-square","children":["$","$L39",null,{"fill":true,"src":"https://djhffxwuqmljzoptwygw.supabase.co/storage/v1/object/public/cabin-images/cabin-001.jpg","alt":"Cabin 001","className":"object-cover border-r border-primary-800"},"$176","$17b",1]},"$176","$17a",1],["$","div",null,{"className":"grow px-6 py-3 flex flex-col","children":[["$","div",null,{"className":"flex items-center justify-between","children":[["$","h3",null,{"className":"text-xl font-semibold","children":[10," nights in Cabin ","001"]},"$176","$17e",1],["$","span",null,{"className":"bg-yellow-800 text-yellow-200 h-7 px-3 uppercase text-xs font-bold flex items-center rounded-sm","children":"past"},"$176","$17f",1]]},"$176","$17d",1],["$","p",null,{"className":"text-lg text-primary-300","children":["Thu, May 14 2026"," (","1 month ago",") — ","Sun, May 24 2026"]},"$176","$180",1],["$","div",null,{"className":"flex gap-5 mt-auto items-baseline","children":[["$","p",null,{"className":"text-xl font-semibold text-accent-400","children":["$$",2800]},"$176","$182",1],["$","p",null,{"className":"text-primary-300","children":"•"},"$176","$183",1],["$","p",null,{"className":"text-lg text-primary-300","children":[2," guest","s"]},"$176","$184",1],["$","p",null,{"className":"ml-auto text-sm text-primary-400","children":["Booked ","Mon, May 04 2026, 11:07 PM"]},"$176","$185",1]]},"$176","$181",1]]},"$176","$17c",1],["$","div",null,{"className":"flex flex-col border-l border-primary-800 w-25","children":false},"$176","$186",1]]},"$176","$178",1]
187:D"$189"
187:D"$188"
187:D"$18b"
187:["$","div","33",{"className":"flex border border-primary-800","children":[["$","div",null,{"className":"relative h-32 aspect-square","children":["$","$L39",null,{"fill":true,"src":"https://djhffxwuqmljzoptwygw.supabase.co/storage/v1/object/public/cabin-images/cabin-003.jpg","alt":"Cabin 003","className":"object-cover border-r border-primary-800"},"$188","$18d",1]},"$188","$18c",1],["$","div",null,{"className":"grow px-6 py-3 flex flex-col","children":[["$","div",null,{"className":"flex items-center justify-between","children":[["$","h3",null,{"className":"text-xl font-semibold","children":[5," nights in Cabin ","003"]},"$188","$190",1],["$","span",null,{"className":"bg-yellow-800 text-yellow-200 h-7 px-3 uppercase text-xs font-bold flex items-center rounded-sm","children":"past"},"$188","$191",1]]},"$188","$18f",1],["$","p",null,{"className":"text-lg text-primary-300","children":["Tue, May 26 2026"," (","27 days ago",") — ","Sun, May 17 2026"]},"$188","$192",1],["$","div",null,{"className":"flex gap-5 mt-auto items-baseline","children":[["$","p",null,{"className":"text-xl font-semibold text-accent-400","children":["$$",1800]},"$188","$194",1],["$","p",null,{"className":"text-primary-300","children":"•"},"$188","$195",1],["$","p",null,{"className":"text-lg text-primary-300","children":[4," guest","s"]},"$188","$196",1],["$","p",null,{"className":"ml-auto text-sm text-primary-400","children":["Booked ","Thu, Apr 02 2026, 11:07 PM"]},"$188","$197",1]]},"$188","$193",1]]},"$188","$18e",1],["$","div",null,{"className":"flex flex-col border-l border-primary-800 w-25","children":false},"$188","$198",1]]},"$188","$18a",1]
199:D"$19b"
199:D"$19a"
199:D"$19d"
199:["$","div","29",{"className":"flex border border-primary-800","children":[["$","div",null,{"className":"relative h-32 aspect-square","children":["$","$L39",null,{"fill":true,"src":"https://djhffxwuqmljzoptwygw.supabase.co/storage/v1/object/public/cabin-images/cabin-001.jpg","alt":"Cabin 001","className":"object-cover border-r border-primary-800"},"$19a","$19f",1]},"$19a","$19e",1],["$","div",null,{"className":"grow px-6 py-3 flex flex-col","children":[["$","div",null,{"className":"flex items-center justify-between","children":[["$","h3",null,{"className":"text-xl font-semibold","children":[6," nights in Cabin ","001"]},"$19a","$1a2",1],["$","span",null,{"className":"bg-yellow-800 text-yellow-200 h-7 px-3 uppercase text-xs font-bold flex items-center rounded-sm","children":"past"},"$19a","$1a3",1]]},"$19a","$1a1",1],["$","p",null,{"className":"text-lg text-primary-300","children":["Thu, Jun 18 2026"," (","4 days ago",") — ","Wed, Jun 24 2026"]},"$19a","$1a4",1],["$","div",null,{"className":"flex gap-5 mt-auto items-baseline","children":[["$","p",null,{"className":"text-xl font-semibold text-accent-400","children":["$$",1500]},"$19a","$1a6",1],["$","p",null,{"className":"text-primary-300","children":"•"},"$19a","$1a7",1],["$","p",null,{"className":"text-lg text-primary-300","children":[2," guest","s"]},"$19a","$1a8",1],["$","p",null,{"className":"ml-auto text-sm text-primary-400","children":["Booked ","Sun, May 10 2026, 11:07 PM"]},"$19a","$1a9",1]]},"$19a","$1a5",1]]},"$19a","$1a0",1],["$","div",null,{"className":"flex flex-col border-l border-primary-800 w-25","children":false},"$19a","$1aa",1]]},"$19a","$19c",1]
1ab:D"$1ad"
1ab:D"$1ac"
1ab:D"$1af"
1ab:["$","div","31",{"className":"flex border border-primary-800","children":[["$","div",null,{"className":"relative h-32 aspect-square","children":["$","$L39",null,{"fill":true,"src":"https://djhffxwuqmljzoptwygw.supabase.co/storage/v1/object/public/cabin-images/cabin-002.jpg","alt":"Cabin 002","className":"object-cover border-r border-primary-800"},"$1ac","$1b1",1]},"$1ac","$1b0",1],["$","div",null,{"className":"grow px-6 py-3 flex flex-col","children":[["$","div",null,{"className":"flex items-center justify-between","children":[["$","h3",null,{"className":"text-xl font-semibold","children":[3," nights in Cabin ","002"]},"$1ac","$1b4",1],["$","span",null,{"className":"bg-yellow-800 text-yellow-200 h-7 px-3 uppercase text-xs font-bold flex items-center rounded-sm","children":"past"},"$1ac","$1b5",1]]},"$1ac","$1b3",1],["$","p",null,{"className":"text-lg text-primary-300","children":["Sun, Jun 21 2026"," (","Today",") — ","Wed, Jun 24 2026"]},"$1ac","$1b6",1],["$","div",null,{"className":"flex gap-5 mt-auto items-baseline","children":[["$","p",null,{"className":"text-xl font-semibold text-accent-400","children":["$$",1065]},"$1ac","$1b8",1],["$","p",null,{"className":"text-primary-300","children":"•"},"$1ac","$1b9",1],["$","p",null,{"className":"text-lg text-primary-300","children":[2," guest","s"]},"$1ac","$1ba",1],["$","p",null,{"className":"ml-auto text-sm text-primary-400","children":["Booked ","Sat, Jul 25 2026, 11:07 PM"]},"$1ac","$1bb",1]]},"$1ac","$1b7",1]]},"$1ac","$1b2",1],["$","div",null,{"className":"flex flex-col border-l border-primary-800 w-25","children":false},"$1ac","$1bc",1]]},"$1ac","$1ae",1]
75:["$","div",null,{"children":[["$","h2",null,{"className":"font-semibold text-2xl text-accent-400 mb-7","children":"Your reservations"},"$76","$173",1],["$","ul",null,{"className":"space-y-6","children":["$175","$187","$199","$1ab"]},"$76","$174",1]]},"$76","$171",1]
```

- What we get back here iis another `RSC Payload`

- 💀💀 And that row in deleted just like that 

So we need to fix that, So let's do extra Protction, they way we going to implement this is :  
- Get all the `bookings` by the User and then check if the `Id` that has been passed in is actually `a booking of the User` .  
  And if not we throw a new Error

```ts
export async function deleteReservation(bookingId: number) {
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("You must be logged in");
  }

  const guestBookings = await getBookings(!session?.user.guestId)
  const guestBookingsIds = guestBookings.map((booking)=>booking.id)

  if(!guestBookingsIds.includes(bookingId)) {
    throw new Error("You are not allowed to delete this booking")
  }

  const { error } = await supabase
    .from("bookings")
    .delete()
    .eq("id", bookingId);

  if (error) {
    console.log(error);
    throw new Error("Booking could not be deleted");
  }

  // 🔥 THIS IS REQUIRED so UI updates
  revalidatePath("/account/reservations");
}
```

- 🥂 Now it fixed and we'll see the message in the console 

---

GPT :

1. Server Action (runs on server only)

- Must start with `"use server"`
- Handles DB + auth logic
- Must revalidate UI after mutation

```ts
"use server";

import { revalidatePath } from "next/cache";
import { auth } from "./auth";
import { supabase } from "./supabase";

export async function deleteReservation(bookingId: number) {
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("You must be logged in");
  }

  const { error } = await supabase
    .from("bookings")
    .delete()
    .eq("id", bookingId);

  if (error) {
    throw new Error("Booking could not be deleted");
  }

  // refresh UI after delete
  revalidatePath("/account/reservations");
}
```

2. Client Component (button click)

- Can trigger Server Action
- Use useTransition for loading state
- Keeps UI smooth

```tsx
"use client";

import { deleteReservation } from "../_lib/actions";
import { useTransition } from "react";

type Props = {
  bookingId: number;
};

export default function DeleteReservation({ bookingId }: Props) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(() => {
      deleteReservation(bookingId);
    });
  }

  return (
    <button onClick={handleDelete} disabled={isPending}>
      {isPending ? "Deleting..." : "Delete"}
    </button>
  );
}
```

3. Core Idea

- Server Action → database + auth logic
- Client → triggers action (button click)
- revalidatePath() → updates UI automatically

4. Important Notes

- onClick works, but `<form action={...}> `is the official pattern
- Always revalidate after delete/update
- Never run DB logic in client components

---
