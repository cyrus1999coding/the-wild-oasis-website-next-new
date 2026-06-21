# Another Loading Indicator The useTransition Hook

Different way of Rendering `Loading Indicator` while a `Server Action` is hapening .

🧠 Remember how back in the `<UpdateProfileForm />` we used the new Hook called `useFormStatus` in order to Render a Loading Indicator .

🧠 :

```tsx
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

export default U;
```

🔑 Again if we use a `Server Action` as the `action Attribute` of a `<form>` then this is the way to go .

However in the `<DeleteReservation />` we're not using a `<form>` right ?  
⛔ Therefore we can also not use that `useFormStatus` Hook  
✅ Instead we can do a similar thing by using the `useTransiton` Hook ( Introduced in React v18 ) as being a so-called 🔑`Concurrent Feature` .

We didn't talk about this Hook yet in the Course becasue it's a bit difficult see it in action where it is actually useful .  
But now it will be usefull .

`useTransition` :

- Allows us to `mark` a `State Update` as a so-called `Transition`  
  And when a `State Update` is marked as a `Transition` by using the `useTransition` Hook  
  🔑 That `State Update` will happen without blocking the UI, So which means that the `UI will stay Responsive during a Re-render`  
  And we also get an `Indication that a State Transition is happening` .  
  This can usefull in Vanilla React for `very State Update` that `might Block the UI` .

- In **Next.js** we can use this Hook to `Mark a Server Action` `as a Transition` too  
  Which is gonna allow us to get that `Indication` that something is happening in the Background  
  And that's exactly what we want .

So ↓

```tsx
"use client";

import { TrashIcon } from "@heroicons/react/24/solid";
import { deleteReservation } from "../_lib/actions";
import { useTransition } from "react";

type DeleteReservationProps = {
  bookingId: number;
};

function DeleteReservation({ bookingId }: DeleteReservationProps) {
  // function deleteReservation() {
  //   "user server"

  //   // code
  // }
  const [isPending] = useTransition();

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

- `isPending` :  
  Is a boolean which is gonna be `true` while the `State Transition` is happening  
  And in that case we can display some `Loading Indicator` .

- `startTransition` :  
  this is a function that we use to `Wrap the Heave State Update` into  
  So what do mean by that ❔ So how do we wrap that `stateTransition` ❔

First of all let's export this into its own function :

```tsx
"use client";

import { TrashIcon } from "@heroicons/react/24/solid";
import { deleteReservation } from "../_lib/actions";
import { useTransition } from "react";

type DeleteReservationProps = {
  bookingId: number;
};

function DeleteReservation({ bookingId }: DeleteReservationProps) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    deleteReservation(bookingId);
  }

  return (
    <button
      onClick={handleDelete}
      className="group flex items-center gap-2 uppercase text-xs font-bold text-primary-300 grow px-3 hover:bg-accent-600 transition-colors hover:text-primary-900"
    >
      <TrashIcon className="h-5 w-5 text-primary-600 group-hover:text-primary-800 transition-colors" />
      <span className="mt-1">Delete</span>
    </button>
  );
}
export default DeleteReservation;
```

Now all we need to do is to wrap the ( `deleteReservation(bookingId)` ) into `startTransition` .

So :

```tsx
"use client";

import { TrashIcon } from "@heroicons/react/24/solid";
import { deleteReservation } from "../_lib/actions";
import { useTransition } from "react";

type DeleteReservationProps = {
  bookingId: number;
};

function DeleteReservation({ bookingId }: DeleteReservationProps) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(() => deleteReservation(bookingId));
  }

  return (
    <button
      onClick={handleDelete}
      className="group flex items-center gap-2 uppercase text-xs font-bold text-primary-300 grow px-3 hover:bg-accent-600 transition-colors hover:text-primary-900"
    >
      <TrashIcon className="h-5 w-5 text-primary-600 group-hover:text-primary-800 transition-colors" />
      <span className="mt-1">Delete</span>
    </button>
  );
}
export default DeleteReservation;
```

- in `startTransition` we need to pass an callback function

Another thing that we might want to is to have a confirm alert So :

```tsx
"use client";

import { TrashIcon } from "@heroicons/react/24/solid";
import { deleteReservation } from "../_lib/actions";
import { useTransition } from "react";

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
      <TrashIcon className="h-5 w-5 text-primary-600 group-hover:text-primary-800 transition-colors" />
      <span className="mt-1">Delete</span>
    </button>
  );
}
export default DeleteReservation;
```

Anyway we `Wrapped the function` that is `our Heavy startTransition` which in the case of `Next.js`  
Might just be a `Server Action` that is happening .  
So we just place that into a callback function that we then pass into `startTransition`  
And by doing that ( `deleteReservation` ) is Marked as a Transition . 


So ↓  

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

- 🥂✅ Work as expected, So the reservation has been deleted and the cache has also been revalidated  
  And so now it disapeared from the UI .

🔑 This is basically the recipe that we need to follow if we want to Render a Loading Indicator in case  
that we `directly`  
Call a` Server Action from a button` .

Behind the scene :  
This works because **Next.js** is using 🔑 `Suspense Boundaries` for all of this .  
🧠 Also Remember how earlier we have mentioned that `All navigations` in **Next.js** Wrapped into `Transitions` by the Framework Automatically .  
So `Transitions` are big part of a `Modern React` .