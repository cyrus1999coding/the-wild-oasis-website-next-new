# Error Handling Setting Up Error Boundaries

we wanan set up a `Gloabal Error Boundary` .

for example : http://localhost:3000/cabins/123123 :

- this `id` → 123123 is not exist

This is more than a `Not Found Error` which we gonna deal with later .  
So let's generate another simpler Error here .

✅ :

```tsx
<li className="flex gap-3 items-center">
  <UsersIcon className="h-5 w-5 text-primary-600" />
  <span className="text-lg">
    For up to <span className="font-bold">{maxCapacity}</span> guests
  </span>
</li>
```

❌ :

```tsx
<li className="flex gap-3 items-center">
  <UsersIcon className="h-5 w-5 text-primary-600" />
  <span className="text-lg">
    For up to <span className="font-bold">{capacity.max}</span> guests
  </span>
</li>
```

So we want is to set up a `Gloabal Error Boundary` that will then automatically wrap the  
Entire Application into a `React Error Boundary`  
(🧠vey similar to the `Error Boudnary` that we set up `Manually` eariler in the course  
But here everything is gonna happen kind of `Automatically` ) .

All we have to is to use another `Convention FIle` called `error.tsx`

`Error Boudnary` → `error.tsx` : Need to be `Client Component`

(Myself / Chatgpt) :  
In the `App Router (app/ directory)`, `error.tsx` is `automatically treated as a Client Component requirement`, because it must:

- Handle runtime errors in the browser
- Support React hooks like useEffect, useState (often used in error boundaries)
- Allow user interactions like “Try again”

But your file is currently `a Server Component by default`, because in Next.js App Router:

> Every component is a Server Component unless you explicitly mark it otherwise.  
> So Next.js throws this error:
> error.tsx must be a Client Component

✅ Fix

Just add this at the very top of the file:

```tsx
"use client"; 👈

export default function Error() {
  return (
    <main className="flex justify-center items-center flex-col gap-6">
      <h1 className="text-3xl font-semibold">Something went wrong!</h1>
      <p className="text-lg">ERROR!</p>

      <button className="inline-block bg-accent-500 text-primary-800 px-6 py-3 text-lg">
        Try again
      </button>
    </main>
  );
}
```

- `Error` component name is arbitrary .

Form Next.js docs → `📂app → 📄error.tsx`

```tsx
"use client"; // Error boundaries must be Client Components

import Button from "@mui/material/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
  unstable_retry;
  //
}) {
  return (
    <div>
      <h2>Something went wrong!</h2>
      <p>{error.message}</p>

      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
```

🔑🧠 Keep in mind that when we `set up Manually` the `Error Boundary` is that  
This works for :  
• ✅ `All errors` and `Exceptions` that happen anywhere in the app but only in 🔑`Rendering` .  
• ⛔ Any `Errors` that will happen in `callback function` will be caught by `React Error Boundary` .

🔑⛔ This `📂app → 📄error.tsx` will `not catch errors` that might happen in the `RootLayout` .  
👀 :  
in `📂app → 📄layout.tsx` we might have `Data Fetching` which is  
✅ Compeletely fine ( Because that's another `Server Component` ) .  
But if that `Data Fetching` create some Error then our `Error Boundary` → `📂app → 📄error.tsx`  
⛔ Would not catch that  
If we still want to `catch any Errors` even if they are at the `RootLayout` then we would need to create a file called  
🔑🔑`global-error.tsx` That will then `replace the entire layout` so Even the `RootLayout` will then be gone .  
The idea behind that is pertty similar but the 🔑`global-error.tsx` `Needs to define its own HTML` & `<body>` just like the `RootLayout` .  
In our case we don't need the `📂app → 📄global-error.tsx` so there is no need to create that file .

---

GPT

⚠️ Important Next.js detail

In the `App Router`, `special files` have rules:

- `error.tsx` → must be Client Component
- `loading.tsx` → can be server, but often client
- `layout.tsx` → server by default
- `page.tsx` → server by default

![alt text](image.png)  
( Next.js error doc ) [https://nextjs.org/docs/app/api-reference/file-conventions/error]

---
