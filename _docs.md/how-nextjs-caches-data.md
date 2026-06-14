# What `caching` means in the context of web application

## `caching` :

- Taking Data that `fetched` or `Computed`, 🔑`Storing` `fetched` or `computed` Data in the 🔑`temporary location` for future access,  
  Instead of having to re-fetch or re-compute the Data every time it's needed .

- This way when we need the same Data again in the future, we can just take it from the cache instead of Re-fetching or Re-computing it every time the Data is needed again .

- Next.js caches **very aggressivelt** : everything that is possible to cache is cached both on a `Server` and the `User Browser` .
  - Such as `fetch Data`
  - Visited Routes
  - ...

- Beside taking care of caching Next.js also provides APIs to 🔑`Re-validate` the different caches .  
  `Revalidating` is simply to remove all Data from the cache and update it with Fresh Data
  - So `Fetching` or `Compouting` fresh Data again based on the original Source

- 🧠 Idea behind `caching` :
  - Makes Next.js apps **More performant** ( faster page loads )
  - and **saves costs** ( Computing and data access )
    - 👀 : Imagine we have our Data in some `Content Management System` and we pay each time  
      that we access Data using API .  
      🚀 So if `caching` allows us to fetch the Data way less often we might end up paying a lot less for Data access .

- 🟥 `cahing` is always ON by default in Next.js apps leads to some Strange and Un-expected behaviors  
  Like the page displaying **Stale Data** on the Client so Data that hasn't been updated .  
  And some `caches` can't even be turned off it;s become very annoying to work with this cache

- 🟥 If we wanna control how Next.js `caches` Data we're in Very Confusing and hard time  
  Because there is so many Next.js APIs that affect and control `cache`, which can be really difficult  
  to grasp espessially for beginners .

## 4 different cachin Mechanism

3 of them 🔑`Store Data on Sevrer` :

1. Request Memoization :

Technique that caches the `Data that has been fetched` with similar `GET Request`
`During the Lifespan of one Request` by one User .  
In other words `Data is cached and Re-used` 🔑 `only during exactly one page Render`  
This way when the `Certain Route` `fetches the same Data` in mutliple places in the Component Tree during 1 Render  
🔑 `Only 1 Network Request will be made` .  
So this cache is a bit like a `short term memory for fetched Data` .

👀 : If we Fetched products in 5 different Components Next.js would :
✅🚀 only `get this Data from the API Once` .  
⛔ Not 5 times .

So this cache allows us to Fetch the same Data at multiple places in the tree, whithout making mutiple Network Requests .  
🚀 This way if need the same Data in 5 Components :  
⛔ We don't have to Fetch it all the way at the top of the Tree and pass it down to those 5 Components using Props .  
✅ We can just Fetch it everywhere and not worry about multiple Requests ➕ Making fewer Requests  
Also makes the `page faster` and `might even save costs` .

This Mechanism only works :

- with the 🔑`Native Fetch Function` .
- and when the `Requests` are exactly the same ( Same URL and Options Object ) .
- Also these is actually a 🔑 React Feature :
  ✅ and so it's only work in the `React Component Tree` .
  ⛔ Not in 🔑 `Route Handlers` or 🔑 `Server Actions` .

---

🔑 `Route Handlers` ( GPT ) :
In Next.js App Router, Route Handlers are `server-side functions` that `let you create API endpoints directly inside your application`.

They replace the old pages/api/\* API routes and are defined using a route.ts (or route.js) file.

**Folder Structure** :

```text
app/
├── api/
│   └── users/
│       └── route.ts
```

**Basic example** :

```tsx
// app/api/users/route.ts

export async function GET() {
  return Response.json({
    users: ["Alice", "Bob"],
  });
}
```

**Request:** :

```http
GET /api/users
```

**Response** :

```json
{
  "users": ["Alice", "Bob"]
}
```

Supported HTTP Methods  
You can export functions matching HTTP methods:

```tsx
export async function GET() {}
export async function POST() {}
export async function PUT() {}
export async function PATCH() {}
export async function DELETE() {}
export async function HEAD() {}
export async function OPTIONS() {}
```

Example:

```tsx
export async function POST(request: Request) {
  const body = await request.json();

  return Response.json({
    received: body,
  });
}
```

**Dynamic Routes** :

```text
app/
└── api/
    └── users/
        └── [id]/
            └── route.ts
```

```tsx
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  return Response.json({ id });
}
```

Request:

```http
GET /api/users/123
```

Response:

```json
{
  "id": "123"
}
```

Access Query Parameters :

```tsx
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const page = searchParams.get("page");

  return Response.json({ page });
}
```

Request:

```http
GET /api/posts?page=2
```

Reading Headers

```tsx
import { headers } from "next/headers";

export async function GET() {
  const headerList = await headers();

  const userAgent = headerList.get("user-agent");

  return Response.json({ userAgent });
}
```

Reading Cookies

```tsx
import { cookies } from "next/headers";

export async function GET() {
  const cookieStore = await cookies();

  const token = cookieStore.get("token");

  return Response.json({ token });
}
```

Setting Cookies

```tsx
import { cookies } from "next/headers";

export async function POST() {
  const cookieStore = await cookies();

  cookieStore.set("theme", "dark");

  return Response.json({ success: true });
}
```

`Caching Behavior`

🔑 `By default, Route Handlers are dynamic`.

```tsx
export async function GET() {
  const data = await fetch("https://api.example.com/posts");

  return Response.json(data);
}
```

You can control caching:

```tsx
export const revalidate = 60;
```

or

```tsx
const data = await fetch(url, {
  next: {
    revalidate: 60,
  },
});
```

Typical Use Cases
Database Operations

```tsx
export async function GET() {
  const users = await db.user.findMany();

  return Response.json(users);
}
```

authenication

```tsx
export async function POST(request: Request) {
  const { email, password } = await request.json();

  const user = await login(email, password);

  return Response.json(user);
}
```

Webhooks

```tsx
export async function POST(request: Request) {
  const payload = await request.json();

  // Handle Stripe webhook

  return new Response("ok");
}
```

Proxying External APIs

```tsx
export async function GET() {
  const data = await fetch("https://external-api.com/data");

  return Response.json(await data.json());
}
```

🚩 `Route Handlers` vs `Server Actions`

| Route Handlers                 | Server Actions                       |
| ------------------------------ | ------------------------------------ |
| Create HTTP endpoints          | Call server code directly from React |
| Accessible by external clients | Only callable from your app          |
| Use GET, POST, PUT, DELETE     | Usually used for mutations           |
| Good for APIs and webhooks     | Good for form submissions            |

Use `Route Handlers `when you need an API endpoint (/api/\*), webhooks, integrations, or external access.  
Use `Server Actions` when only your Next.js app needs to execute server-side logic.

---

2. Data cache

Stores all the Data that has been Fetched either :

- in a `specific Route`
- Or in a `single Fech Request`

🔑 What **Unique** about this cache is that the Data stays there forever, Unless we decide  
To `Re-validate the cache` .  
which means to clrea it and Re-fetch the Data, This means `that Data is available across Multiple Requests` from `Different Users` .  
🔑 And it even survives `when the app is Re-deployed` So :  
👀 : If we had 1 milion Users Requesting the same Data over time Next.js will  
`only have made 1 Fetch Request`, So `every User would get the exact same Data` .  
🔑 This `sound like a Static Pages` right, where every User gets the exact same page ❔  
💡 :  
It's because that's 🔑 `this Data actually Feeds into Static pages` or in other words  
It's this Data that is used to 🔑 `Statically Render Routes`

When this Data is `Re-validated` the `Coresponding State page` will 🔑 `Re-generated` .  
And this is the whole idea behind 🔑`ISR` ( `Incremenetal Static Regeneration` )  
So its this cache mechanism and then `Re-validating` it that makes `ISR` Feature possible .  
🚀 So this is also a great cahce, boosing performance as it prevents so `many network requests` to the Original Data Source .  
🔑🔑 By far the most important one for us, because it's 🔑`Configurable` meanning that  
is also the most confusing one .

3. Full Route cache

Stores the 🔑 `entire Static pages` in the form of `HTML` And `RSC Payload` at `Build time` .  
🧠 As we already learned `Static pages` only have to be built once and then can be served  
to multiple users .

So this cache is whats `enables Static Pages` to wrok the way they do .  
Basically acting like 🔑`Storing Mechanism for these Static Routes`

So again conceptually the `Full Route cache` is nothing more than `building Static Routes` .  
and Storing them as `HTML` And `RSC Payload` .

🚩 `Full Route cache` & `Data cache` :

🔑 Since this cache is so Related to the `Data cache`, The `Full Route cache` is persisted  
Until the `Data cache` is `Invalidated` .  
So until the `Data cache` is cleared basically this makes sense  
Because if the Under laying Data is changes then the page needs to be `Re-generated` and Stored in the cache again in order to reflect the latest Data .

⛔ Unline the `Data cache` this `Full Route cache` is not survive Re-deploys .  
It will be cleared when we deploy a new version of the application .

on `Client` :

4. Router cache ( Also known as the 🔑`Client-Side cache` )

Storing all the `Pre-fetched pages` right into the Browser, as well as `all pages` that User visits  
While `navigating around the application` .  
🔑 This Applies to both `Static` & `Dynamic` Routes becuase 🔑 the Browser doesn't care about how the Route was generated at all it doesn't even know about that .

🧠 The idea behind this cache is having 🔑`all the pages stored in memory` allows for  
`Instant or almost Instant Navigations` which gives the User the feel of `SPA` with no hard Re-loads .

🟥 :  
⛔ pages are `not Requested from the Server again` as the User navigates back and forth which can lead to` Stale Data` being displayed .  
⛔ pages are 🔑`store for 30 seconds` if they are `Dynamic` and for `5 minuts` if they are `Static` with  
No way of Re-validating this cache ( of Updating this cached pages ) .  
So unless the User performs the Hard Reload or Close and Re-open the Tab we run into possibility of rendering  
the Outdated Data .

This is how caching work :
✅ in `Production` so in our deployed apps
⛔ Not during developement in the developement there is almost no caching happening so that we can  
always see the fresh Data .

## How we can configure each of these 4 cache ( How we can Re-validate each cache and how we can Opt Out )

Request Memoization :

(`Re-validate`) :

⛔ There is no way of Re-validating it because this concept doesn't really apply here  
Memoization only happens ober the `lifespan` of a `single page Render` .  
So the Data isn't even persisted anywhere, and we can't `Re-validate` it

(`Opt Out`) :

✅ We can use an `AbortController` with the `Fetch Function`

Data cache :

(`Re-validate`) :

✅ We can set the Data cache to be `Automatically Re-validated` after ceratin amount of time has passed  
We can do so for all the Data for certain page by 🔑`exporting a Re-validate const from page.tsx` set to  
Number of seconds after which the `cache should be cleared` and the Data be `Re-fetched` .

👀 :

```tsx
// page.js
export const revalidate = <time>;
```

✅ Alternatively we can` Re-validate` `only the Result of the Certain fetch Request` by using this API ( Time based again ) ↓

```tsx
fetch('...', {next: {revalidate: <time>}})
```

✅ And there is also `on demand Re-validation` ↓

```text
revalidaetPath or revalidateTag
```

- Where we can Manually call the `revalidaetPath` or `revalidateTag` function in order to Re-validate the  
  cache 🔑`on a certain path` or on the 🔑`certain tag`

🔑🧠 As we learned Previously the `Full Route Cache` is Persisted until the `Data cache` is `Re-validate`  
This means `Re-validating` `Data cache` will also `Re-validate` the `Full Route Cache` .  
Again this makes sense because the `Static pages` depends on the cache Data and if that Data is no longer fresh  
Then the pages need to be `Re-geenrated` in the `Full Route Cache` again .  
And remember this is exactly the concept of `Incremental Static Regeneration` .

(`Opt Out`) :

✅ If we don't want to cache at all we can `Opt the Entire page Out` of the `Data cache` simply by  
Exporting the revalidate const like before in `time baed Re-validation` but this time set to 0 seconds :

👀 :

```tsx
// page.js
export const revalidate = 0;
```

- `revalidate = 0` : means to always `revalidate` which effectively `Opt the Entire page Out` of the `Data Cache` it 🔑 `turned the cache off`.

We can also `force` the `entire page to become Dynamic` with the Dynamic constant :

👀 :

```tsx
// page.js
export const dynamic = `force-dynamic`;
```

- This will also 🔑 `turns of the Data Cache` because this 🔑🔑`Data Cache` is only for `Static Data`

We can also `turns of caching for single Fetch Request` using this API ( `Indiviual Requests` ) ↓

```tsx
fetch("...", { cache: "no-store" });
```

And also for `Indiviual Server Components` :

```tsx
noStore();
```

- By calling `noStore()` function inside of it .

🔑🔑 Using any of this APIs will `force` the `Entire page` to become `Dynamic` unless `we're using the Partial Pre-Rendering` ( That's the whole different level of complexity we'll leave that aside here )

🔑 What matter is that `as the page becomes Dynamic`  
⛔ the `Full Route Cache` will no longer caches it, Becuase this `cache` is only for `Static pages`  
🔑 Therefore just like `Re-validation`, Opting Out 1 `cache` also Optes Out the other one as they are closely tied together .

Router Cache :

(`Re-validate`) :

✅ This one also `gets Re-validated` by `Manually Re-validating the Data Cache` with :

```text
relavidatePath or revalidateTag
```

- As long as it's being done in a 🔑 `Server Action`

And once again it make sence that it works this way because if `we declare the Data in cache` `as being old`  
by `Re-validating` it then the `pages that are Cached in the user's Browser` and `depends on this Data`  
Should also be `refreshed with the fresh Data` .

✅ There are 2 more ways of `Re-validate` the `Router Cache` :

- which is forcing a Re-load with `router.refresh`

- `Setting or deleting` a `Cookie` in a `Server Action` :
  ```tsx
  cookies.set;
  cookies.delete;
  ```

(`Opt Out`) :

⛔ It's not possible to Opt Out this cache

When the Users, use our app they expect the Data that they see to be always Up-to-Date and we can  
⛔ Not guarantee that because of this cache .  
If the `Data on the page is Updated by something other than Re-validation`  
So `without the cache knwoing about This Upate` we are out ou luck !  
👀 :
Nice example of this with the wild oasis app, in this app if the` Under-laying Data` is `Updated` by the  
`Vanilla React app` that we've built eariler, Then `the Next.js app that we're building right now`  
⛔ Wouldn't know about this change, It would have no way of knowing the Data has changed in the background .  
And it would then use the `Old Data` for the 🔑`Duration of the Router Cache` :  
- `30 Sec` if it's `Dynamic page`
- `5 Min` if it's `Static page`

🟥🟥 ↑ This is really bad and makes it hard to `build truely Dynamic Experiences` 



# Next.js Data Caching Guide

focusing on the App Router (Next.js 13+ / 14+ / 15).

## Overview

Next.js provides multiple layers of caching to improve performance and reduce server load. Understanding these caching mechanisms is essential for building efficient applications.

## 1. Request Memoization

Request memoization prevents duplicate data fetching during a single render.

### Example

```tsx
async function getUser(id: string) {
  const res = await fetch(`https://api.example.com/users/${id}`);
  return res.json();
}

// Called multiple times in the same render
const user1 = await getUser("123");
const user2 = await getUser("123");
```

Next.js automatically deduplicates identical `fetch()` requests within the same render cycle.

### Characteristics

- Only applies during a single request/render.
- Cleared after rendering completes.
- Works automatically with `fetch()`.

---

## 2. Data Cache

The Data Cache stores the results of `fetch()` requests across requests and deployments.

### Default Behavior

```tsx
const data = await fetch("https://api.example.com/posts", {
  cache: "force-cache",
});
```

The response is cached and reused for future requests.

### Time-Based Revalidation

```tsx
const data = await fetch("https://api.example.com/posts", {
  next: { revalidate: 3600 }, // 1 hour
});
```

After 1 hour:

1. Cached data is served.
2. Background revalidation begins.
3. Cache updates when fresh data is available.

### Disable Caching

```tsx
const data = await fetch("https://api.example.com/posts", {
  cache: "no-store",
});
```

Every request fetches fresh data.

---

## 3. Full Route Cache

Next.js caches the rendered output of static routes.

### Static Route Example

```tsx
export default async function Page() {
  const posts = await getPosts();

  return <PostsList posts={posts} />;
}
```

The generated HTML and React Server Component payload are cached.

### Benefits

- Faster page loads.
- Reduced server rendering.
- Lower infrastructure costs.

### Opt Out

```tsx
export const dynamic = "force-dynamic";
```

or

```tsx
export const revalidate = 0;
```

---

## 4. Router Cache (Client-Side)

The Router Cache stores React Server Component payloads in the browser.

### What Gets Cached?

- Visited routes
- Prefetched routes
- Shared layouts
- Loading states

### Example

```tsx
<Link href="/dashboard">Dashboard</Link>
```

When navigating:

1. Route may be prefetched.
2. Payload is cached in memory.
3. Navigation becomes nearly instant.

---

## 5. Revalidation

### Time-Based Revalidation

```tsx
export const revalidate = 60;
```

The page is regenerated at most once every 60 seconds.

### Fetch-Level Revalidation

```tsx
await fetch("https://api.example.com/posts", {
  next: {
    revalidate: 60,
  },
});
```

---

## 6. On-Demand Revalidation

### Revalidate Path

```tsx
import { revalidatePath } from "next/cache";

export async function createPost() {
  // Save post

  revalidatePath("/posts");
}
```

Invalidates cached content for a route.

### Revalidate Tag

```tsx
await fetch("https://api.example.com/posts", {
  next: {
    tags: ["posts"],
  },
});
```

```tsx
import { revalidateTag } from "next/cache";

revalidateTag("posts");
```

Invalidates all cached fetches using the `posts` tag.

---

## 7. Cache Components with `unstable_cache`

```tsx
import { unstable_cache } from "next/cache";

const getUsers = unstable_cache(
  async () => {
    return db.user.findMany();
  },
  ["users"],
  {
    revalidate: 300,
  },
);
```

Useful for:

- Database queries
- CMS calls
- Expensive computations

---

## 8. Dynamic Rendering

These APIs force dynamic rendering:

```tsx
cookies();
headers();
searchParams;
```

Example:

```tsx
import { cookies } from "next/headers";

export default async function Page() {
  const cookieStore = await cookies();

  return <div>{cookieStore.get("theme")?.value}</div>;
}
```

Because output depends on the request, Next.js cannot fully cache the route.

---

## Cache Hierarchy

```text
Browser
 └── Router Cache

Server
 ├── Request Memoization
 ├── Data Cache
 └── Full Route Cache
```

## Quick Reference

| Use Case                | Recommendation         |
| ----------------------- | ---------------------- |
| Static content          | `force-cache`          |
| Frequently updated data | `revalidate`           |
| User-specific data      | `no-store`             |
| CMS content             | Tag-based revalidation |
| Database queries        | `unstable_cache`       |
| Real-time data          | Dynamic rendering      |

## Common Patterns

### Static Data

```tsx
await fetch(url, {
  cache: "force-cache",
});
```

### ISR

```tsx
await fetch(url, {
  next: { revalidate: 60 },
});
```

### Always Fresh

```tsx
await fetch(url, {
  cache: "no-store",
});
```

### Tag-Based Invalidation

```tsx
await fetch(url, {
  next: {
    tags: ["products"],
  },
});
```

```tsx
revalidateTag("products");
```

---

## Summary

Next.js caching consists of:

1. **Request Memoization** – deduplicates fetches during a render.
2. **Data Cache** – stores fetch results across requests.
3. **Full Route Cache** – stores rendered routes.
4. **Router Cache** – client-side navigation cache.
5. **Revalidation APIs** – refresh cached data when needed.

Choosing the correct caching strategy depends on how frequently your data changes and whether the content is user-specific.
