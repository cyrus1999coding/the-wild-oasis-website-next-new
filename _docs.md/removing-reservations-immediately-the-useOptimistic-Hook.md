# Removing Reservations Immediately The useOptimistic Hook

Let's go back to delete reservations, So that we can learn another `Modern React Hook`  
We're gonna use a Technique called 🔑`optimistic UI` in order to :  
🚀Improve the 🔑`perceieved Performance` of deleting a reservation .

🔑`optimistic UI` :  
Is a trick and a Technique that we can use in order to improve the `perceieved Performance` of  
a User Interface .  
And it's called `optimistic` because we assume that a Certain `A-Synchronous Operation` will `be successful` `before it has even finished`.  
So while it's still working in the background .

In this case what we're gonna do is to remove a booking in the ↓  
http://localhost:3000/`account`/`reservations`

![alt text](image-52.png)

From the UI `Immediately` when the user clicks thhe `delete button`, So while  
It's actually still being deleted in the background .  
So in this situation we're being Optimistic that the deletion will indeed be successful .  
And if it's not then the state will simply return and the UI will come bacl to this current form .
🚀 So the goal of this Technique is to improve the user Experience by a lot .  
Because it's makes the app fell so much faster and more Responsive without having all these loading spinners all oer the place .  
🔑 In really `Data Internsive` apps `optimistic UI` is a really nice Trick to make to app even better .

React gives us `useOptimistic` `Hook` for this Technique .  
This Hook allows to :

- Show a different `new State` while some `A-sync` `Action` is still happening .

Since we're using a Hook we need a Client Component because Hooks can only work in those

`PAGE: reservations` :

```tsx
import ReservationCard from "@/app/_components/ReservationCard";
import { auth } from "@/app/_lib/auth";
import { getBookings } from "@/app/_lib/data-service";
import { BookingListItem } from "@/types";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Reservations",
};

type ReservationBooking = Omit<BookingListItem, "cabins"> & {
  cabins: {
    name: string;
    image: string;
  }[];
};

export default async function Page() {
  const session = await auth();

  const bookings: ReservationBooking[] = await getBookings(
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

Here :

```tsx
<ul className="space-y-6">
  {bookings.map((booking) => (
    <ReservationCard booking={booking} key={booking.id} />
  ))}
</ul>
```

- We have this list of reservations, but it is right in the page → `PAGE: reservations`  
  So right in the `Server Component` .  
  So we need to take it from here and `Create a New Component` .

`ReservationList` :

```tsx
"use client";

import { ReservationBooking } from "@/types";
import ReservationCard from "./ReservationCard";

type ReservationListProps = {
  bookings: ReservationBooking[];
};

export default function ReservationList({ bookings }: ReservationListProps) {
  return (
    <ul className="space-y-6">
      {bookings.map((booking) => (
        <ReservationCard booking={booking} key={booking.id} />
      ))}
    </ul>
  );
}
```

🔑 So again `Passing Data from the Server` `to the Client` .

And then use that `ReservationList` inside the `PAGE: reservations` .

`PAGE: reservations` :

```tsx
import ReservationCard from "@/app/_components/ReservationCard";
import ReservationList from "@/app/_components/ReservationList";
import { auth } from "@/app/_lib/auth";
import { getBookings } from "@/app/_lib/data-service";
import { BookingListItem } from "@/types";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Reservations",
};

type ReservationBooking = Omit<BookingListItem, "cabins"> & {
  cabins: {
    name: string;
    image: string;
  }[];
};

export default async function Page() {
  const session = await auth();

  const bookings: ReservationBooking[] = await getBookings(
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
        <ReservationList bookings={bookings} /> 🟩
      )}
    </div>
  );
}
```

✅ Now everything works exactly as the same way,  
With the only difference being that these reservations are now `Entirely Rendered on the Client` and no longer on the `Server` .  
All we're doing in the `Server` is to `grab the Data` and then we `pass it` onto the `Client`  
Which is now responsible of Rendering the Reservations .

This was the first step that we needed to prepare this and now we can use the  
`useOptimistic Hook` in the `<ReservationList>`

🔑 Its comfusing

`ReservationList` :

```tsx
"use client";

import { ReservationBooking } from "@/types";
import ReservationCard from "./ReservationCard";
import { useOptimistic } from "react";

type ReservationListProps = {
  bookings: ReservationBooking[];
};

export default function ReservationList({ bookings }: ReservationListProps) {
  useOptimistic();

  return (
    <ul className="space-y-6">
      {bookings.map((booking) => (
        <ReservationCard booking={booking} key={booking.id} />
      ))}
    </ul>
  );
}
```

So let's see what kind of Data we need to pass into this Hook and also what we return

Now we always need to thinking about `2 types of State` :

1. `Actual State` ( so the actual `booking` Data )

2. `Optimistic State` :  
   The one where we already deleted the booking that is currently being deleted in the background .  
   So after clicking the delete button

So first of all we pass in the current state :

```tsx
"use client"

import { ReservationBooking } from "@/types";
import ReservationCard from "./ReservationCard";
import { useOptimistic } from "react";

type ReservationListProps = {
  bookings: ReservationBooking[];
};

export default function ReservationList({ bookings }: ReservationListProps) {
  useOptimistic(bookings) 🟩

  return (
    <ul className="space-y-6">
      {bookings.map((booking) => (
        <ReservationCard booking={booking} key={booking.id} />
      ))}
    </ul>
  );
}
```

- `useOptimistic(bookings)` :  
  Passing in the `current state` which is `bookings` and so this is the value  
  That's gonna be returned in the begining and also` while there is no A-synchronous action is running` .  
  So `while no Server Action is Pending` .

And then as the second part :

```tsx
"use client";

import { ReservationBooking } from "@/types";
import ReservationCard from "./ReservationCard";
import { useOptimistic } from "react";

type ReservationListProps = {
  bookings: ReservationBooking[];
};

export default function ReservationList({ bookings }: ReservationListProps) {
  useOptimistic(bookings, () => {});

  return (
    <ul className="space-y-6">
      {bookings.map((booking) => (
        <ReservationCard booking={booking} key={booking.id} />
      ))}
    </ul>
  );
}
```

- `useOptimistic(bookings, ()=> {})` :  
  We need an `Update Function`, let's leave that for later because that's the hardest part .  
  So for now we place an empty function here .

- So this is again the `Initial State` and the `Updating Function` .

`ReservationList` :

```tsx
"use client";

import { ReservationBooking } from "@/types";
import ReservationCard from "./ReservationCard";
import { useOptimistic } from "react";

type ReservationListProps = {
  bookings: ReservationBooking[];
};

export default function ReservationList({ bookings }: ReservationListProps) {
  const [optimisticBookings, optimisticDelete] = useOptimistic(
    bookings,
    () => {},
  );

  return (
    <ul className="space-y-6">
      {bookings.map((booking) => (
        <ReservationCard booking={booking} key={booking.id} />
      ))}
    </ul>
  );
}
```

- And then what we get back here is similar to `useState`

- `const [optimisticBookings ] = useOptimistic(bookings, ()=> {}) :`
  The first one is the `Optimisic State`, Once again that's the State that's gonna be  
  Returned in the begining and also while there is no `A-sync` `Action` is currently running .

- `const [optimisticBookings, optimisticDelete ] = useOptimistic(bookings, ()=> {})` :  
  Then the second part is a `Setter function`, this `optimisticDelete` is the function  
  That we're going to use, Whenver the User clicks on the delete button  
  Which will then make it so that the `State disapear 🔑immediately` from the page ↓  
  http://localhost:3000/`account`/`reservations` → `PAGE: reservations`

- `const [optimisticBookings, optimisticDelete ] = useOptimistic(bookings, ()=> {})` :  
  So before specifying this function → `()=> {}`  
  Which is the heart of the whole thing let's see how we're gonna use this `optimisticDelete` function .

🧠 Remember in the `<ReservationCard />` is where we have the `<DeleteReservation />`

🧠 `ReservationCard` :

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

🧠 `DeleteReservation` :

```tsx
"use client";

import { TrashIcon } from "@heroicons/react/24/solid";
import { deleteReservation } from "../_lib/actions";
import { useTransition } from "react";
import { CircularProgress } from "@mui/material";

type DeleteReservationProps = {
  bookingId: number;
};

function DeleteReservation({ bookingId }: DeleteReservationProps) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (confirm("Are you sure you want to delete this reservation ?")) {
      startTransition(() => deleteReservation(bookingId));
    }
  }

  return (
    <button
      onClick={handleDelete}
      className="group flex items-center gap-2 uppercase text-xs font-bold text-primary-300 grow px-3 hover:bg-accent-600 transition-colors hover:text-primary-900"
    >
      {!isPending ? (
        <>
          <TrashIcon className="h-5 w-5 text-primary-600 group-hover:text-primary-800 transition-colors" />
          <span className="mt-1">Delete</span>
        </>
      ) : (
        <span className="mx-auto">
          <CircularProgress />
        </span>
      )}
    </button>
  );
}
export default DeleteReservation;
```

- `onClick={handleDelete}` :  
  Here we have the `handleDelete` function which is the Server Action that we  
  Created earlier ↓

  ```ts
  export async function deleteReservation(bookingId: number) {
    const session = await auth();

    if (!session?.user?.email) {
      throw new Error("You must be logged in");
    }

    // 🐛 ↓
    // const guestBookings = await getBookings(!session?.user.guestId)
    // 🛠 ↓
    const guestBookings = await getBookings(session?.user.guestId);
    const guestBookingsIds = guestBookings.map((booking) => booking.id);

    if (!guestBookingsIds.includes(bookingId)) {
      throw new Error("You are not allowed to delete this booking");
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

  - So now we're going to delete this function from here So deleting the delete function  
    So removing the `deleteReservation` `Server Action` from the `<DeleteReservation>`  
    And place it all the way in the `<ReservationList />`

So in the `<ReservationList />` is where we gonna `handling all the State Updates` for this list .  
And so there is where we need this `deleteReservation` `Server Action` .  
And then in the `<DeleteReservation>` we're gonna do something else .

So :

```tsx
"use client";

import { TrashIcon } from "@heroicons/react/24/solid";
// import { deleteReservation } from "../_lib/actions"; 🟥
import { useTransition } from "react";
import { CircularProgress } from "@mui/material";

type DeleteReservationProps = {
  bookingId: number;
};

function DeleteReservation({ bookingId }: DeleteReservationProps) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (confirm("Are you sure you want to delete this reservation ?")) {
      startTransition(() => deleteReservation(bookingId));
    }
  }

  return (
    <button
      onClick={handleDelete}
      className="group flex items-center gap-2 uppercase text-xs font-bold text-primary-300 grow px-3 hover:bg-accent-600 transition-colors hover:text-primary-900"
    >
      {!isPending ? (
        <>
          <TrashIcon className="h-5 w-5 text-primary-600 group-hover:text-primary-800 transition-colors" />
          <span className="mt-1">Delete</span>
        </>
      ) : (
        <span className="mx-auto">
          <CircularProgress />
        </span>
      )}
    </button>
  );
}
export default DeleteReservation;
```

And placing that in the `<ReservationList />` .

`ReservationList` :

```tsx
"use client"

import { ReservationBooking } from "@/types";
import ReservationCard from "./ReservationCard";
import { useOptimistic } from "react";
import { deleteReservation } from "../_lib/actions"; 🟩

type ReservationListProps = {
  bookings: ReservationBooking[];
};

export default function ReservationList({ bookings }: ReservationListProps) {
  const [optimisticBookings, optimisticDelete ] = useOptimistic(bookings, ()=> {})

  return (
    <ul className="space-y-6">
      {bookings.map((booking) => (
        <ReservationCard booking={booking} key={booking.id} />
      ))}
    </ul>
  );
}
```

And for now all we're gonna do is to `restore the funcionaliy` that we have right now ↓

`ReservationList` :

```tsx
"use client"

import { ReservationBooking } from "@/types";
import ReservationCard from "./ReservationCard";
import { useOptimistic } from "react";
import { deleteReservation } from "../_lib/actions"; 🟩

type ReservationListProps = {
  bookings: ReservationBooking[];
};

export default function ReservationList({ bookings }: ReservationListProps) {
  const [optimisticBookings, optimisticDelete ] = useOptimistic(bookings, ()=> {})

  async function handleDelete(bookingId) { 🟩
    await deleteReservation(bookingId)
  }

  return (
    <ul className="space-y-6">
      {bookings.map((booking) => (
        <ReservationCard
          booking={booking}
          key={booking.id}
          onDelete={handleDelete} 🟩
        />
      ))}
    </ul>
  );
}

```

- So we're just gonna `pass a function` here now into the `<ReservationCard />` and then  
  Into the `<DeleteReservation />`

- And now we can just pass in a Prop to the `<ReservationCard />`

And now we have to accept this `onDelete` Prop everywhere .

So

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
  onDelete: (id: string) => void;
};
function ReservationCard({ booking, onDelete 🟩}: ReservationCardProps) {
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

            <DeleteReservation bookingId={id} onDelete={onDelete} /> // 🟩
          </>
        )}
      </div>
    </div>
  );
}

export default ReservationCard;
```

And

`DeleteReservation` :

```tsx
"use client";

import { TrashIcon } from "@heroicons/react/24/solid";
// import { deleteReservation } from "../_lib/actions";
import { useTransition } from "react";
import { CircularProgress } from "@mui/material";

type DeleteReservationProps = {
  bookingId: number;
  onDelete: (id: number) => void;
};

function DeleteReservation({ bookingId, onDelete }: DeleteReservationProps) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (confirm("Are you sure you want to delete this reservation ?")) {
      startTransition(() => {
        // deleteReservation(bookingId) 🟥
        onDelete(bookingId); 🟩
      });
    }
  }

  return (
    <button
      onClick={handleDelete}
      className="group flex items-center gap-2 uppercase text-xs font-bold text-primary-300 grow px-3 hover:bg-accent-600 transition-colors hover:text-primary-900"
    >
      {!isPending ? (
        <>
          <TrashIcon className="h-5 w-5 text-primary-600 group-hover:text-primary-800 transition-colors" />
          <span className="mt-1">Delete</span>
        </>
      ) : (
        <span className="mx-auto">
          <CircularProgress />
        </span>
      )}
    </button>
  );
}
export default DeleteReservation;

```

- So again replace the `deleteReservation` `Server Action` that we had eariler  
  With the `onDelete` Prop .  
  🔑 Which for now basically it's exactly the same .
  🧠 :

  ```tsx
  async function handleDelete(bookingId: number) {
    await deleteReservation(bookingId);
  }
  ```

  - All this does is to call that `deleteReservation` `Server Action` we had eariler

![alt text](image-53.png)

🔑 I got type error but the page was exactly the same .

🔑🔑 So this is `how we trigger` an `A-sync Operaion` that will be ruuning in the background ↓ .

```ts
async function handleDelete(bookingId: number) {
  await deleteReservation(bookingId);
}
```

But now we also want to impleemnt the `Optimistic Update` so the one that immediately  
Deletes part of the UI .  
🔑 So we're also gonna call that `optimisticDelete` function that we get from the `useOptimistic`

So :

`ReservationList` :

```tsx
"use client";

import { ReservationBooking } from "@/types";
import ReservationCard from "./ReservationCard";
import { useOptimistic } from "react";
import { deleteReservation } from "../_lib/actions";

type ReservationListProps = {
  bookings: ReservationBooking[];
};

export default function ReservationList({ bookings }: ReservationListProps) {
  const [optimisticBookings, optimisticDelete] = useOptimistic(
    bookings,
    () => {},
  );

  async function handleDelete(bookingId: number) {
    optimisticDelete(bookingId);
    await deleteReservation(bookingId);
  }

  return (
    <ul className="space-y-6">
      {bookings.map((booking) => (
        <ReservationCard
          booking={booking}
          key={booking.id}
          onDelete={handleDelete}
        />
      ))}
    </ul>
  );
}
```

- `optimisticDelete(bookingId);` :  
  This one is also need the `bookingId` because otherwise how would we know which of the  
  bookings we should remove .  
  So jsut like `deleteReservation` also needs the exact same information .

Next :

```tsx
"use client";

import { ReservationBooking } from "@/types";
import ReservationCard from "./ReservationCard";
import { useOptimistic } from "react";
import { deleteReservation } from "../_lib/actions";

type ReservationListProps = {
  bookings: ReservationBooking[];
};

export default function ReservationList({ bookings }: ReservationListProps) {
  const [optimisticBookings, optimisticDelete] = useOptimistic(
    bookings,
    () => {},
  );

  async function handleDelete(bookingId: number) {
    optimisticDelete(bookingId);
    await deleteReservation(bookingId);
  }

  return (
    <ul className="space-y-6">
      {/* {bookings.map((booking) => (
        <ReservationCard
          booking={booking}
          key={booking.id}
          onDelete={handleDelete}
        />
      ))} */}
      {optimisticBookings.map((booking) => (
        <ReservationCard
          booking={booking}
          key={booking.id}
          onDelete={handleDelete}
        />
      ))}
    </ul>
  );
}
```

- Replace the `bookings` witht the `optimisticBookings` that we got from `useOptimisic` .  
  🧠 Remember that `optimisticBookings` in the begining will simply be exactly the same  
  as the bookings that we pass in to the `ReservationList` so basically this `initial State`  
  And the State that will also be the current one while nothing is happenning ↓
  ```js
  const [optimisticBookings, optimisticDelete] = useOptimistic(
    bookings, 👈
    () => {},
  );
  ```

And so now we're ready to implement this 🔑`Update Function` → `() => {}`

`ReservationList`

```tsx
"use client";

import { ReservationBooking } from "@/types";
import ReservationCard from "./ReservationCard";
import { useOptimistic } from "react";
import { deleteReservation } from "../_lib/actions";

type ReservationListProps = {
  bookings: ReservationBooking[];
};

export default function ReservationList({ bookings }: ReservationListProps) {
  const [optimisticBookings, optimisticDelete] = useOptimistic(
    bookings,
    (currBookings, bookingId) => {},
  );

  async function handleDelete(bookingId: number) {
    optimisticDelete(bookingId);
    await deleteReservation(bookingId);
  }

  return (
    <ul className="space-y-6">
      {/* {bookings.map((booking) => (
        <ReservationCard
          booking={booking}
          key={booking.id}
          onDelete={handleDelete}
        />
      ))} */}
      {optimisticBookings.map((booking) => (
        <ReservationCard
          booking={booking}
          key={booking.id}
          onDelete={handleDelete}
        />
      ))}
    </ul>
  );
}
```

- `(currBookings) => {}` :  
  So this `Update Function` will always take in the `current State` ( here the current bookings in this case )

- `(currBookings, bookingId) => {}` :
  And then it will also take in 🔑`whatever we pass` into this `optimisticDelete` function so into this `Setter Function` → ( `Setter Function `) .  
  🧠 And it is actually a bit similar to the `useReducer` Hook and the `reducer function` .  
  🧠 Basically we getting a value that will help us determine the 🔑🔑`next Optimistic State`  
  So have the `current State` and some value that help us again determine the `Optimistic State`

So what we're gonna do is to 🔑🔑 `Manually determine` what the State should be like,  
So `what should be Rendered Optimistically` ( again: right after clicking one of the deletion buttons and while that A-sync work is happening in the background ) .

So :

`ReservationList` :

```tsx
"use client";

import { ReservationBooking } from "@/types";
import ReservationCard from "./ReservationCard";
import { useOptimistic } from "react";
import { deleteReservation } from "../_lib/actions";

type ReservationListProps = {
  bookings: ReservationBooking[];
};

export default function ReservationList({ bookings }: ReservationListProps) {
  const [optimisticBookings, optimisticDelete] = useOptimistic(
    bookings,
    (currBookings, bookingId) => {
      return currBookings.filter((booking) => booking.id !== bookingId);
    },
  );

  async function handleDelete(bookingId: number) {
    optimisticDelete(bookingId);
    await deleteReservation(bookingId);
  }

  return (
    <ul className="space-y-6">
      {/* {bookings.map((booking) => (
        <ReservationCard
          booking={booking}
          key={booking.id}
          onDelete={handleDelete}
        />
      ))} */}
      {optimisticBookings.map((booking) => (
        <ReservationCard
          booking={booking}
          key={booking.id}
          onDelete={handleDelete}
        />
      ))}
    </ul>
  );
}
```

- Here we `returning` the 🔑 `Next Optmistic State` .
- What this `filter` doing to basically only keep all the bookings wherre the booking.id  
  Is different from the one that we passed in .  
  So basically if they are the same `that wouldn't be included in the 🔑 Next Optimistic State` .  
  🔑 So then as soon as the State is returned the UI will Imediately get Update ↓
  ```ts
  async function handleDelete(bookingId: number) {
    optimisticDelete(bookingId); // 👈 Because of this
    await deleteReservation(bookingId);
  }
  ```
  🔑 And then start deleting the reservation actually from the Supabase
  ```ts
  async function handleDelete(bookingId: number) {
    optimisticDelete(bookingId);
    await deleteReservation(bookingId); // 👈 deleting from Supabase after
  }
  ```
  So the `A-sync Operation` `in the form of Server Action` that we set up earlier .

In order to test this let's add an `Artificial Delay` to our `Server Action` ↓

```ts
export async function deleteReservation(bookingId: number) {
  await new Promise((res) => setTimeout(res, 2000)); // 👈

  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("You must be logged in");
  }

  // 🐛 ↓
  // const guestBookings = await getBookings(!session?.user.guestId)
  // 🛠 ↓
  const guestBookings = await getBookings(session?.user.guestId);
  const guestBookingsIds = guestBookings.map((booking) => booking.id);

  if (!guestBookingsIds.includes(bookingId)) {
    throw new Error("You are not allowed to delete this booking");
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

🥂 ✅ 🥂 : It's working, we don't see that `Artificial Delay` after deleting it's get  
Deleted Immediately .
🔑 : it gone from supasbase too, because otherwise it should get back in the UI again .\

🔑 AS we mentioned from the begining `we're being Optimistic`, so we assume that the `Operation` in the  
`Server Action will be succesful` and that's why we immediatelty delete the elemenet from the UI .  
But if the `Operation is not successfull` then the Data should be put back, Thi is what this `useOptimistic Hook is handling` in the background .  
Keeping that State somewhere and in case that Operation is not successfull it will then roll back the whole thing 


```ts
export async function deleteReservation(bookingId: number) {
  await new Promise((res) => setTimeout(res, 2000));

  throw new Error("testing "); // 👈 Manually throwing an Error

  const session = await auth(); 

  if (!session?.user?.email) {
    throw new Error("You must be logged in");
  }

  // 🐛 ↓
  // const guestBookings = await getBookings(!session?.user.guestId)
  // 🛠 ↓
  const guestBookings = await getBookings(session?.user.guestId);
  const guestBookingsIds = guestBookings.map((booking) => booking.id);

  if (!guestBookingsIds.includes(bookingId)) {
    throw new Error("You are not allowed to delete this booking");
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

🥂✅ : Now after that 2 seconds the element will back .

🔑 Another thing :  
Notice how when we go from → http://localhost:3000/`account`
to → http://localhost:3000/`account`/`reservations`  
We get no `loading indicator`, It's just take sometime and we don't get any loading spinner .
💡 :  
🔑🔑 In the docs it say that the `loading.tsx` that we had in → `📂app → 📄loading.tsx`  
Would allso be applied to a `Child Route`s but apparently that's not the cass .

So we copy-paste that `📂app → 📄loading.tsx`  also into the /`account` Route too .  
🥂✅ That' work now, that spinner now will be `Streamed in` too