# Static vs Dynamic Route Caching

`Static Route` :

A route is static when Next.js can render it ahead of time and reuse the result.

Example:

```tsx
export default async function Page() {
  const cabins = await getCabins();

  return <CabinList cabins={cabins} />;
}
```

If `getCabins()` uses `cacheable fetches`, Next.js may render the page once and serve the same HTML to many users.

Benefits:

- ⚡ Very fast
- ⚡ Can be served from CDN
- ⚡ Lower server load

`Dynamic Route` :

A route is dynamic when Next.js must render it on every request.

Examples:

```tsx
import { cookies } from "next/headers";

export default async function Page() {
  const cookieStore = await cookies();

  // Uses request-specific data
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

Benefits:

- Always fresh
- Can use request-specific data (cookies, auth, headers)

Tradeoff:

- Slower than static
- More server work

What happens to caching ?

`Static route + cached fetch`

```tsx
await fetch(url, {
  next: { revalidate: 3600 },
});
```

Next.js `can cache` both:

- The `fetched data`
- The `rendered page`

This is where you get the biggest performance gains.

`Dynamic route + cached fetch`

```tsx
export const dynamic = "force-dynamic";

await fetch(url, {
  next: { revalidate: 3600 },
});
```

The route is rendered on every request.

However, `the fetch itself may still be cached`.

Think of it like:

```
Request
   ↓
Render page every time
   ↓
Fetch data
   ↓
Maybe use cached data
```

The `page isn't cached`, but `the data can be`.

Example from your cabins app

Cabin details page ( app/cabins/[cabinId]/page.tsx )  
could be static:

```tsx
const cabin = await getCabin(cabinId);
```

- because the cabin data is the same for everyone.

Account page ( app/account/page.tsx )

is usually dynamic:

```tsx
const session = await auth();
```

- because each user sees different information.

`Rule of thumb` :

Ask:

Would every visitor see the same content ❔

If yes → Static is usually best.

If no (user-specific, cookies, authentication, request data) → Dynamic.

And remember:

`Static vs Dynamic` `controls page rendering`.

`fetch() caching` `controls data fetching`.

They are related, but they're not exactly the same thing.

Cookie Vs Cache :

🍪 Cookie :  
A small piece of data stored in the user's browser.

Used for things like:

- Login sessions
- Remembering preferences
- Authentication

Example:

```tsx
userId = 123;
theme = dark;
```

🔑 The `browser` `sends cookies with requests` `to the server`.

📦 Cache :  
Stored data used to avoid recomputing or refetching something.

Used for:

- Faster page loads
- Reducing database/API requests
- mproving performance

Example:

```
Cabins API response
↓
Saved in cache
↓
Next request uses cached data instead of calling API again
```

Simple analogy :  
🍪 Cookie = Information about the user  
📦 Cache = Information about the data/page  
Examples:  
• "Ali is logged in" → Cookie
• "List of cabins" → Cache  
That's the easiest way to remember the difference.
