# Building the Guest's Reservations Page

quickly build the guest's reservation page, so that we can then moveo ne to learn more  
about hte Server Actions and how to use them .

http://localhost:3000/`account`/`reservations`

![alt text](image-49.png)

Which is gonna display all the past and future reservation that this user has made .

`PAGE: reservations` :

```tsx
import ReservationCard from "@/app/_components/ReservationCard";
import { Booking } from "@/types";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reservations",
};

export default function Page() {
  // change later
  const bookings: Booking[] = []; // ✅ only here

  return (
    <div>
      <h2 className="font-semibold text-2xl text-accent-400 mb-7">
        Your reservations
      </h2>

      {bookings.length === 0 ? (
        <p className="text-lg">
          You have no reservations yet. Check out our{" "}
          <a className="underline text-accent-500" href="/cabins">
            luxury cabins &rarr;
          </a>
        </p>
      ) : (
        <ul className="space-y-6">
          {bookings.map((booking) => (
            <ReservationCard booking={booking} key={booking.id} />
          ))}
        </ul>
      )}
    </div>
  );
}
```

- The most important thing is to fetch all the reservations made by this Guest  
  And for that we already have a function  
  `data-service` :

  ```ts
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

  export async function getBookings(guestId) {
    const { data, error, count } = await supabase
      .from("bookings")
      // We actually also need data on the cabins as well. But let's ONLY take the data that we actually need, in order to reduce downloaded data.
      .select(
        "id, created_at, startDate, endDate, numNights, numGuests, totalPrice, guestId, cabinId, cabins(name, image)",
      )
      .eq("guestId", guestId)
      .order("startDate");

    if (error) {
      console.error(error);
      throw new Error("Bookings could not get loaded");
    }

    return data;
  }
  ```

  - we're going to pass in the guestId of the currently logged in user

---

Typescript (chatgpt)

What Pick does

🔑`Pick` is a `built-in TypeScript utility type`.

Syntax:

> Pick<Type, Keys>

It creates a new type by selecting specific properties from another type.

Example:

```ts
type Person = {
  id: number;
  name: string;
  age: number;
};
```

type PersonPreview = Pick<Person, "name">;

Now PersonPreview becomes:

```ts
type PersonPreview = {
  name: string;
};
```

```ts
export type BookingListItem = Omit<Booking, "cabins"> & {
  cabins: Pick<Cabin, "name" | "image">;
};
```

Step 1: 🔑`Omit`

Suppose your original type is:

```ts
type Booking = {
  id: number;
  guestId: number;
  cabins: Cabin;
};
```

Then:

```ts
Omit<Booking, "cabins">
```

means:

> "Take everything from Booking except the cabins property."

Result:

```ts
{
  id: number;
  guestId: number;
}
```

Step 2: 🔑`&`

The & means "combine these types".

```ts
A & B
```
is like saying:
```ts
{
  ...A,
  ...B
}
```

---

So we get that Guest id using `session` again .

We don't have a way of creating reservations yet so my Hacking that by manually adding new booking in our supbase for now .

🔑 With our guest Id → 33

Now in the `PAGE: reservations` we get :  

```tsx
export default async function Page() {
  const session = await auth();

  const bookings: BookingListItem[] = await getBookings(
    Number(session?.user.guestId),
  );

  console.log("new booking:", bookings);

  return (
    <div>
      <h2 className="font-semibold text-2xl text-accent-400 mb-7">
        Your reservations
      </h2>

      {bookings.length === 0 ? (
        <p className="text-lg">
          You have no reservations yet. Check out our{" "}
          <Link className="underline text-accent-500" href="/cabins">
            luxury cabins &rarr;
          </Link>
        </p>
      ) : (
        <ul className="space-y-6">
          {bookings.map((booking) => (
            <ReservationCard booking={booking} key={booking.id} />
          ))}
        </ul>
      )}
    </div>
  );
}
```
```js
new booking: [
  {
    id: 28,
    created_at: '2026-05-04T19:37:57.604+00:00',
    startDate: '2026-05-14T00:00:00',
    endDate: '2026-05-24T00:00:00',
    numNights: 10,
    numGuests: 2,
    totalPrice: 2800,
    guestId: 33,
    cabinId: 77,
    cabins: {
      name: '001',
      image: 'https://djhffxwuqmljzoptwygw.supabase.co/storage/v1/object/public/cabin-images/cabin-001.jpg'
    }
  },
  {
    id: 27,
    created_at: '2026-05-17T19:37:57.604+00:00',
    startDate: '2026-06-06T00:00:00',
    endDate: '2026-06-13T00:00:00',
    numNights: 7,
    numGuests: 1,
    totalPrice: 1855,
    guestId: 33,
    cabinId: 77,
    cabins: {
      name: '001',
      image: 'https://djhffxwuqmljzoptwygw.supabase.co/storage/v1/object/public/cabin-images/cabin-001.jpg'
    }
  },
  {
    id: 29,
    created_at: '2026-05-10T19:37:57.604+00:00',
    startDate: '2026-06-18T00:00:00',
    endDate: '2026-06-24T00:00:00',
    numNights: 6,
    numGuests: 2,
    totalPrice: 1500,
    guestId: 33,
    cabinId: 77,
    cabins: {
      name: '001',
      image: 'https://djhffxwuqmljzoptwygw.supabase.co/storage/v1/object/public/cabin-images/cabin-001.jpg'
    }
  }
]
```

🥂✅  

![alt text](image-50.png)

The next steps that we ging to implement is the `edit button` and a `delete button`  
Before doing that let's make sure that the pas reservation can no longer be edited or deleted .