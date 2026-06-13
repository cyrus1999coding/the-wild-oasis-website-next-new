# Dynamic Route Segments Building the Cabin Page

Individual cabin pages in order to that we need to learn  
🔑 `Dynamic Route Segments` .

Something like localhost:3000/`cabins`/`1`
Something like localhost:3000/`cabins`/`89`

How can we do this ❔ When we don't know this `id`s in Advance ❔  
⛔ And even if we knew like 20 `id` then we not going to create like 20 `folders` for `a child Route of cabins` .  
💡 This is when we use `Dynamic Route Segments` .  
🔑 It's called `Dynamic Segments` becuase that can be anything it's `not Pre-determined` .  
Instead this `Dyanmic part of the Route` is :

- `gonna be filled at Request Time` .
- Or it cna also be Pre-rendered ( for later ) .

Hw we can Implement a Dynamic Segment :

1. first it is of course a `child Segment` ( `Child Route` ) of → localhost:3000/`cabins`
2. So again it needs to be a folder isnide `cabins` → `📂app → 📂cabins → 🟩📂[cabinId]`
3. `cabins` → `📂app → 📂cabins → 🟩📂[cabinId]` → `cabinId` is the name of what we want to give this URL  
   Something like localhost:3000/`cabins`/`1`  
   So this here is the id of the cabin .
4. as always in here we need a `📄page.tsx`  
   `cabins` → `📂app → 📂cabins → 📂[cabinId] → 🟩page.tsx`
5. The way we get that `id`, on any `page` or even a `layout` for that matter  
   That is associated with a `Dynamic Route Segment` get's access to a 🔑`params Arguement` ( 🔑`params Prop` )

---

about `page props` ( `TypeScript` )

In Next.js 15+:

```js
params;
searchParams;
```

became `async` in `Server Components`, so the recommended typing is:

```js
type PageProps = {
  params: Promise<{ cabinId: string }>;
};
```

and then

```js
const { cabinId } = await params;
```

If you're not using the newest async route params feature (or your project hasn't opted into it), you can still use:

```js
type PageProps = {
  params: {
    cabinId: string;
  };
};

export default function Page({ params }: PageProps) {
  console.log(params.cabinId);
}
```

Check what TypeScript is complaining about. If you're seeing:

```js
Type '{ params: { cabinId: string; } }' does not satisfy the constraint 'PageProps'
```

then you're on the newer async params version and should use the `Promise` version.

( Myself ) Why devtools Next says that http://localhost:3000/cabins/`77` is `Static Route` ❓  
devtool :  
The path /cabins/77 is marked as "static" since it will be prerendered during the build time.  
With Static Rendering, routes are rendered at build time, or in the background after data revalidation.  
Static rendering is useful when a route has data that is not personalized to the user and can be known at build time, such as a static blog post or a product page.  
[Learn more](https://nextjs.org/docs/app/getting-started/server-and-client-components#static-rendering-default)

💡 ( Chat GPT ) :

This is a very common point of confusion in Next.js.

You're thinking:

> The page gets cabinId from the URL at runtime, so it must be dynamic.

But in Next.js, `"dynamic route"` and `"dynamic rendering"` are two different things.

1. [cabinId] is a `dynamic route segment`

This:

```md
app / cabins / [cabinId] / page.tsx;
```

means:

```md
/cabins/1
/cabins/77
/cabins/123
```

are all valid URLs.

The route parameter is dynamic.

🔑 But the `page` can still be `statically rendered`  
Suppose your page is:

```tsx
export default async function Page({ params }: PageProps) {
  const { cabinId } = await params;
  const cabin = await getCabin(cabinId);

  return <CabinView cabin={cabin} />;
}
```

and `getCabin()` 🔑`does something cacheable`:

```tsx
await fetch(url, {
  next: { revalidate: 3600 },
});
```

or `fetches from a database` in `a way Next.js can treat as static`.  
There is:

- no `cookies()`
- no `headers()`
- no `authentication`
- no `cache: "no-store"`
- no `dynamic = "force-dynamic"`

So Next.js says:

> This `  ` `depends only on the URL parameter` and `cacheable data`. I can `pre-render` or `cache` it.

Therefore the route is considered static.

3. Dynamic URL ≠ Dynamic rendering

For example:

```md
/cabins/1
/cabins/2
/cabins/3
```

Each URL is different.

But the content is the same for everyone visiting that URL.

So Next.js can cache:

```md
/cabins/1 → `cached HTML`
/cabins/2 → `cached HTML`
/cabins/3 →` cached HTML`
```

What would make it truly `dynamic`?

If you do:

```tsx
import { cookies } from "next/headers";

export default async function Page() {
  const cookieStore = await cookies();
}
```

or

```tsx
export const dynamic = "force-dynamic";
```

or

```tsx
await fetch(url, {
  cache: "no-store",
});
```

then Next.js must render on every request.

Now DevTools would show it as dynamic.

5. Your cabin page

Based on the code you've shown throughout this chat:

```tsx
const cabin = await getCabin(cabinId);
```

and you're not using:

- `cookies`
- `headers`
- `auth/session` data
- `no-store`
- `force-dynamic`

the page is likely:

> Static Route Rendering

even though:

> [cabinId]

is a dynamic route segment.

`Easy memory trick` :

Think of two separate questions:

Can the URL change ❔

```md
/cabins/1
/cabins/77
/cabins/99
```

➡️ `Dynamic route segment` ([cabinId])

Must the server render on every request ❔

> No

➡️` Static rendering`

So a page can be:

```md
Dynamic URL

- Static Rendering
```

at the same time, and that's exactly what's happening with your /cabins/77 page.

---

Teacher : Maybe when we are in the dev mode we can't see the caching

GPT 🔑 : Yes, that's often true in Next.js development mode.

When you run:

> npm run dev

Next.js prioritizes fast feedback and fresh data, so many caching behaviors are disabled or bypassed.

For example:

```tsx
const data = await fetch(url, {
  next: { revalidate: 3600 },
});
```

in production,` Next.js may cache and revalidate this data according to your settings`.

In development:

- Requests are often re-fetched on every refresh.
- Revalidation behavior may not appear to work as it will in production.
- You might see logs from data-fetching functions every time you reload.

How to test the real caching behavior :

Build and run the production version:

```cmd
npm run build
npm run start
```

Now visit the page and test again. This is much closer to how caching will behave when deployed.

👀 :

```tsx
export async function getCabin(id: string) {
  console.log("Fetching cabin...");

  const res = await fetch(`/api/cabins/${id}`, {
    next: { revalidate: 3600 },
  });

  return res.json();
}
```

In development, `"Fetching cabin..."` may appear on nearly every request.  
In production, Next.js can serve cached data and you may not see it run every time .

One exception

🔑 If you `explicitly disable caching`:

```tsx
fetch(url, {
  cache: "no-store",
});
```

or

```tsx
export const dynamic = "force-dynamic";
```

then 🔑`it will stay dynamic in both development and production`.

So if you're testing `revalidate`, `force-cache`, or `static data caching` and it doesn't seem to work in npm run dev, that's normal. The most reliable way to verify caching behavior is with:

```cmd
npm run build
npm run start
```
