# Partial Pre-Rendering

Brand new Rendering Strategy that might completely change the way we think about Rendering Next.js application in the future .

`Partial Pre-Rendering` ( PPR ) : A whole new way of Rendering

- Idea / Problem :
  Most pages don't need to be 100% Static or 100% Dynamic .  
  but rather the mix between these two .

- 🧠 Right now we know each Route in a Next.js app is either `Static` or `Dynamic`  
  But what if it doesn't have to be that way ❔  
  for example 👀 :  
  Imaging a website that `fully Static`,
  except for the `navigation` that displays the name of the currently logged in User .
  So `this 🔑website ( Myself : Nav exist in every Routes(pages) ) will be 100% Dynamically Rendered` because that User name can only  
  be known at `Request time` .
  🟥 :
  This is a Huge waste, Be cause most of each Route, except for that User name  
  That `User name could be rendered Statically at build time` and delivered via a `CDN`  
  Making the page a bit faster .
  🟩 :  
  This is the problem that `Partial Pre-Rendering` solve ✅

- `Partial Pre-Rendering` : New Rendering Strategy that combines  
  Best parts of the `Static` and `Dynamic` Rendering all `In the same Route` .  
  So its a `Middle Gorund` between `fully Static pages` and `fully Dynamic pages` .  
  🔑 It's call `Pre-Rendering` becasue that's basically the same as `Static`,  
  🔑 And `Partial` because the `Pre-rendering` only happens for a part of the page .

How it works ❔

💡 :

1. A fully `Static` so a `Pre-rendred` page, is served as fast as possible from a `CDN`  
   Whenever a User visits the page .  
   🚀 This makes the `Initial Loading` super fast and we call this a 🔑`Shell`  
   Because it `leaves in some holes` `for the Dynamic content` .

2. Maybe we have 2 Section of the `Static` page that need some `Dynamic Data` so those  
   Are the `holes` in the 🔑`Static Shell` .  
   Now in mean time the 🔑`Server` `Starts Rendering the Dynamic Content` which of course  
   takes a bit longer than just Sending the 🔑`Static Shell`.  
   But as sson as some 🔑`Rendering results are available` The `Server` `starts Streaming the Dynamic parts of the page`  
   to the `Client` `filling the holes that we had left` .

3. 🚀 As the result we end up with even faster pages that can mostly be devilered from  
   🔑 The `Edge` so from a `CDN` Even when `there are small Dynamically rendered parts` on page .
   🔑🔑 This means that pages are no longer forced `to be completely Dynamically rendered`  
   Just because one tiny part of the page depends on the `Incoming Request` or an `Un-cached Data Request` .

How do we impleement this in our app ❔

💡 :

`PPR` wasn't Avaolable when teacher is teaching .
But we see how its gonna work when really ships in the future .

- ⛔ as of Next.js v14, PPR is highly experimental and shouldn't be userd in Production
- ✅ `"next": "16.2.7"` my version .
- in future, we probably have to turn it on on the `next.config.ts` file ( Opt-In Feature )
- 🧠 Remember how `Static Rendering` is the Defualt Rendering Mechanism in Next.js and  
  therefore when `PPR` is enabled, Next.js will still tries to `Statically Render` as much of each Route as possible .  
  And this `Statically Rendered Part` will then become the 🔑 `Static Shell` that we talked about .
- Some parts of the Route might be `Dynamic` for example a Component that uses the  
  🔑`Coockies Function` .  
  Before `PPR` this would then make `the entire Route, Dynamic` .  
  But with `PPR` we can just place that 🔑`Dynamic Component` into a 🔑`Suspense Boundary` .  
  So this feature leverage the React API that we already now and so  
  🥂 We don't need to learn any new APIs in order to use `PPR` .
- So we used `Suspense Boundary` to tell Next.js whatever is inside the `Suspense`  
  So within that Boundary is `Dynamic` and therefore should be Dynamically Rendered .  
  🔑 Basically this is how we define those holes that we talked about
- It makes sense to use a `Boundary` in the form `Suspense` because  
  It basically 🔑`prevents the Dynamic part` (e.g. reading a `header` or `making a non-cached fetch request` )  
  From spreading to the rest of the Route, which would make `the Entire Route Dynamic` which we might not want .
- So essentially the `Suspense Boundary` 🔑`isolates` the `Dynamic Components or Sub-trees` that will be  
  `Dynamically Rendered` .
- While that `Dynamic Part` is Rendering, we can Provide a 🔑`Static Fallback` that will be rendered immediately by passing it to the `Suspense Component`.
- Then when the `Dynamic Part` is Rendering is done, Each Dynamic part will simple be inserted  
  Into the `Static Shell` replacing that `Suspence Fallback` that we jad specified initially .

📝 : It's just placing `Dynamic Components` `into Suspenses` . (PPR Next.js Doc) [https://nextjs.org/docs/app/guides/ppr-platform-guide]

# Next.js Partial Prerendering (PPR) Platform Guide

## Overview

**Partial Prerendering (PPR)** is a rendering strategy in Next.js that combines static and dynamic content within the same route.

Instead of choosing between:

* **Static Rendering (SSG)** — fast but not personalized
* **Dynamic Rendering (SSR)** — personalized but slower

PPR allows a page to serve a prerendered static shell immediately while streaming dynamic content as it becomes available.

---

## How PPR Works

When a user requests a page:

1. Next.js serves a prerendered static shell.
2. Dynamic sections are replaced with placeholders.
3. Dynamic content is streamed into the page as data becomes available.
4. Everything is delivered through a single HTTP request.

### Example

```text
┌─────────────────────────────┐
│ Header (Static)             │
├─────────────────────────────┤
│ Product Details (Static)    │
├─────────────────────────────┤
│ Cart (Dynamic)              │
│ Loading...                  │
├─────────────────────────────┤
│ Recommendations (Dynamic)   │
│ Loading...                  │
└─────────────────────────────┘
```

The static content appears immediately while dynamic content streams in afterward.

---

## Benefits

### Faster Initial Page Load

Users see meaningful content immediately instead of waiting for the entire page to render.

### Improved Core Web Vitals

Static shells reduce Time to First Byte (TTFB) and improve perceived performance.

### Better User Experience

Personalized and dynamic data can load independently without blocking the rest of the page.

### Single Request Architecture

Static and dynamic content are delivered together, reducing network overhead.

---

## Platform Requirements

### Minimum Requirement

A Node.js server running:

```bash
next start
```

All Next.js features, including PPR, work correctly from a single origin server.

### Streaming Support

PPR requires HTTP streaming for optimal performance.

Without streaming:

* The application still works.
* Responses are buffered and sent as a complete response.
* Performance benefits are reduced.

### Shared Cache (Recommended)

For multi-instance deployments:

* Shared cache improves consistency.
* Reduces stale responses across instances.
* Helps coordinate cache invalidation and tags.

---

## Feature Support Matrix

| Feature                    | Streaming Required | Shared Cache Recommended |
| -------------------------- | ------------------ | ------------------------ |
| Server Components          | Yes                | No                       |
| ISR (Time-based)           | No                 | Yes                      |
| ISR (On-demand)            | No                 | Yes                      |
| Partial Prerendering (PPR) | Yes                | Yes                      |
| Cache Components           | Yes                | Yes                      |
| Middleware / Proxy         | No                 | No                       |

Source: Next.js Platform Deployment Guide.

---

## Enabling PPR

### Step 1: Configure Next.js

```ts
// next.config.ts

import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    ppr: 'incremental',
  },
}

export default nextConfig
```

The `"incremental"` mode allows gradual adoption of PPR on selected routes.

---

### Step 2: Enable PPR on a Route

```tsx
// app/dashboard/layout.tsx

export const experimental_ppr = true

export default function Layout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
```

PPR applies to all nested routes beneath this layout.

---

## Using Suspense Boundaries

PPR relies on React Suspense to separate static and dynamic regions.

```tsx
import { Suspense } from 'react'

export const experimental_ppr = true

export default function Page() {
  return (
    <section>
      <h1>Static Content</h1>

      <Suspense fallback={<Loading />}>
        <UserProfile />
      </Suspense>
    </section>
  )
}
```

The `<h1>` is prerendered into the static shell, while `<UserProfile />` is streamed dynamically.

---

## Dynamic APIs and PPR

Components become dynamic when they access request-specific APIs such as:

* `cookies()`
* `headers()`
* `searchParams`

Example:

```tsx
import { cookies } from 'next/headers'

export async function User() {
  const session = (await cookies()).get('session')

  return <div>{session?.value}</div>
}
```

Wrap dynamic components in `Suspense` to keep the rest of the page prerenderable.

---

## Deployment Considerations

### Recommended

* Streaming-enabled Node.js hosting
* Shared cache for multi-instance deployments
* CDN for serving static shells

### Optional

* Edge stitching for additional performance optimizations

Edge stitching improves performance but is not required for correctness.

---

## Limitations

### Experimental Feature

PPR has historically been experimental and may change between Next.js releases. Verify support in your installed version before enabling it in production.

### Streaming Dependency

Without streaming support, pages still render correctly but lose most of the performance advantages.

### CSP Nonce Incompatibility

Nonce-based Content Security Policies require fully dynamic rendering and are incompatible with PPR because static shells cannot access request-specific nonces.

---

## When to Use PPR

PPR is a strong fit for pages that contain:

* Static marketing content
* Product descriptions
* Documentation pages
* Navigation and layouts

Combined with:

* User-specific data
* Shopping carts
* Dashboards
* Personalized recommendations
* Authentication-dependent content

Examples:

* E-commerce product pages
* SaaS dashboards
* News websites
* Personalized landing pages

---

## Summary

Partial Prerendering combines the advantages of static and dynamic rendering:

* Fast static shell delivery
* Dynamic content streaming
* Improved perceived performance
* Better scalability
* Component-level rendering flexibility

By leveraging React Suspense boundaries, Next.js can prerender static content while streaming personalized data independently, resulting in faster and more responsive applications.
