# Experimenting With Caching and ISR

Let's try our some of the Next.js caching APIs in practice focusing on the implementation and the need for `Inceremntal Static Re-generation` .

to see caching in proction we cabine the `build` and `start` scripts .

```teminal
npm run build && npm run start
```

or writing our own script

```json
// package.json
"prod": "next build && next start"
```

🟥 : Downside of this is it will not listen for changes in our code  
So whenever we do something in our code, and want to see it live basically  
on a `production Sevrer` we need to quit this process and run it all over agian .

```text
Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /about
├ ○ /account
├ ○ /account/profile
├ ○ /account/reservations
├ ○ /cabins 👈
├ ● /cabins/[cabinId]
│ ├ /cabins/77
│ ├ /cabins/78
│ ├ /cabins/79
│ └ [+5 more paths]
└ ○ /icon.png

○  (Static)  prerendered as static content
●  (SSG)     prerendered as static HTML (uses generateStaticParams)
```

👀 : Let's go back to Original Data Source in Supbase and try to change some Data in the cabins .

⛔ : If we `Re-load` the → localhost:3000/`cabins`  
We still get the old Data, even if we `Re-load multiple times` tht value not gonna change .  
Is it because Browser cache ❔  
💡 :  
It's because the `Data Cache` and therfore of the `Full Route Cache` .  
🧠 : This page has been `Statically generated` so this means that this `Route` here has now  
Been `cached`, with this Data ( Data that was in place `when the page was statically generated` )  
So basically at that point in time `all the Data from our Website was set in stone` and now will be used for all the Users who will visit our page until  
we `Re-validate` that Data .  
🚀 : This is greate where the content is really `Static` for example like a blog or marketing page .  
🟥 : However here ew whave something like Data Intensive application or website and so that's not ideal .
💡 : First let's try to `Opt Out` the `Data Cache` which will `automatically` also `Opt Out`  
Also `Full Route Cache` .  
So what that means is that we make this Route → localhost:3000/`cabins` Dynamic again  
So we gonna `force it to become Dynamic Again` .  
🧠 Remember there was 2 way of doing that : we go with the one more sence which set the `revalidate` of this Route to `0` .  
Whic hmeans the Data will always be `Re-validated` which effectively make this page `Dynamic`

`📂cabins → 📄page.tsx` :

```tsx
import { Metadata } from "next";

import CabinList from "@/app/_components/CabinList";
import { Suspense } from "react";
import CircularProgress from "@mui/material/CircularProgress";
// import Spinner from "@/app/_components/Spinner";

🟩 export const revalidate = 0;

export const metadata: Metadata = {
  title: "Cabins",
};

export default function Page() {
  return (
    <div>
      <h1 className="text-4xl mb-5 text-accent-400 font-medium">
        Our Luxury Cabins
      </h1>

      <p className="text-primary-200 text-lg mb-10">
        Cozy yet luxurious cabins, located right in the heart of the Italian
        Dolomites. Imagine waking up to beautiful mountain views, spending your
        days exploring the dark forests around, or just relaxing in your private
        hot tub under the stars.
      </p>

      {/* <Suspense fallback={<Spinner />}> */}
      <Suspense fallback={<CircularProgress />}>
        <CabinList />
      </Suspense>
    </div>
  );
}

```

- 🔑 `revalidate = 0` :
  - ⛔ This value con not be Computed
  - ✅ Needs to be a value

We need to `build` and `start` in order to see the changes .

```text
Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /about
├ ○ /account
├ ○ /account/profile
├ ○ /account/reservations
├ ƒ /cabins 🟩👈
├ ● /cabins/[cabinId]
│ ├ /cabins/77
│ ├ /cabins/78
│ ├ /cabins/79
│ └ [+5 more paths]
└ ○ /icon.png


○  (Static)   prerendered as static content
●  (SSG)      prerendered as static HTML (uses generateStaticParams)
ƒ  (Dynamic)  server-rendered on demand
```

- Now this Route is `Rendered Dynamically`

- ✅ Now if we make changes in our Data Source and Re-load this Route ( page ) → `/cabins`  
  We'll have the Fresh Data .

- Now `this page` `is Re-Generated for Each Request`, therefore it always getting fresh Data out of the Database .  
  ( Myself ) : we have to Manually reload the page in order to see the updated UI

In many situations what we need is kinda a **Middle Ground** between these 2 strategies :

- `Compelete Static` rendering
- `Compelete Dynamic` rendering

And that's where `Incremental Static Regeneration` comes into play .

🔑 `Incremental Static Regeneration` :  
Will `Regenerate a Static page` and `Fetch Fresh Data for it from time to time` and ve can  
Define that time using this `revalidate` value → `export const revalidate = 0;`

- 🥂 So it's not complicated we only need to set the value, And then the Next.js will Automatcally `Re-fetch` the Data `after the number of seconds that we specify` here,  
  And `swap that Data out and so cache it in the Data Cache again` and `Re-generate the Static pages as well` .

Assuming Once per dat the data is change → `export const revalidate = 3600;`  
Since we want to experiment let's do every 15 seconds → `export const revalidate = 15;`

```text
Route (app)                Revalidate  Expire
┌ ○ /
├ ○ /_not-found
├ ○ /about
├ ○ /account
├ ○ /account/profile
├ ○ /account/reservations
├ ○ /cabins                       15s      1y 🟩👈
├ ● /cabins/[cabinId]
│ ├ /cabins/77
│ ├ /cabins/78
│ ├ /cabins/79
│ └ [+5 more paths]
└ ○ /icon.png


○  (Static)  prerendered as static content
●  (SSG)     prerendered as static HTML (uses generateStaticParams)
```

- 🔑 Now it get's rendered again `Statically` .  
  ( Myself ) : again need to `Manually Re-load` to see Fresh UI . ❓
  💡 Teacher : 🔑🔑 The first User whow basically first come to the page after that time has passed  
  is the One who will Regneerate it for the next one, then that value will have been read in .  
  💡 This is why after i clicked it after that time for the 2ed time i saw the result .  
  ✅ This is ok becuase usually many users are visiting our page at the same time .

- For some time `page` is still `Static`, that's exactly the **Middle Ground** that we want  
  🔑 This is important for pages that get A lof of traffic ( During that time where the Dat ais still cached ) doesn't have to come from the Database .  
  🚀 Instead basically read from the `Data Cache` and `Full Route Cache`

- This `ISR` is great when :
  - ✅ Data changes from time to time
  - ⛔ Not constantly

Now let's keep going with testing some Revalidation and now at the `Component Level` what we did before was at the `Route Level` .  
But we can also use `Revalidation` at the `Component Level` or 🔑`at the Individual Fetch Level` .

`📂_components → 📄CabinList.tsx` :

```tsx
import type { Cabin } from "@/types";

import CabinCard from "@/app/_components/CabinCard";
import { getCabins } from "../_lib/data-service";

async function CabinList() {
  const cabins: Cabin[] = await getCabins();

  if (!cabins.length) return null;

  return (
    <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 xl:gap-14">
      {cabins.map((cabin) => (
        <CabinCard cabin={cabin} key={cabin.id} />
      ))}
    </div>
  );
}

export default CabinList;
```

- ⛔ we can't revalidate this `Fetch Request` → `await getCabins()`  
  This would not work right now because we're using the Supabase Library in the background  
  And not reallt the `Fetch API`

  ```js
  export async function getCabin(id) {
    const { data, error } = await supabase
      .from("cabins")
      .select("*")
      .eq("id", id)
      .single();

    // For testing
    // await new Promise((res) => setTimeout(res, 1000));

    if (error) {
      console.error(error);
      notFound();
    }

    return data;
  }
  ```

  In order to do that as we learned we need to pass the revalidate time to the `fetch function` .

- ✅ What we can do is to `Opt Out` of cahching for this `CabinList` Component .  
  And for that we use the Next.js `noStore function`

`📂_components → 📄CabinList.tsx` :

```tsx
import type { Cabin } from "@/types";

import { unstable_noStore as noStore } from "next/cache"; 🟩

import CabinCard from "@/app/_components/CabinCard";
import { getCabins } from "../_lib/data-service";

async function CabinList() {
  noStore(); 🟩

  const cabins: Cabin[] = await getCabins();

  if (!cabins.length) return null;

  return (
    <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 xl:gap-14">
      {cabins.map((cabin) => (
        <CabinCard cabin={cabin} key={cabin.id} />
      ))}
    </div>
  );
}

export default CabinList;
```

- 📍 Note that in the `📂cabins → 📄page.tsx` ↓

  ```tsx
  import { Metadata } from "next";

  import CabinList from "@/app/_components/CabinList";
  import { Suspense } from "react";
  import CircularProgress from "@mui/material/CircularProgress";
  // import Spinner from "@/app/_components/Spinner";

  // For forcing the Route (page) Dynamic 👇
  // export const revalidate = 0;

  // For Making the Route (page) ISR 👇
  // export const revalidate = 15;
  // export const revalidate = 3600;

  export const metadata: Metadata = {
    title: "Cabins",
  };

  export default function Page() {
    return (
      <div>
        <h1 className="text-4xl mb-5 text-accent-400 font-medium">
          Our Luxury Cabins
        </h1>

        <p className="text-primary-200 text-lg mb-10">
          Cozy yet luxurious cabins, located right in the heart of the Italian
          Dolomites. Imagine waking up to beautiful mountain views, spending
          your days exploring the dark forests around, or just relaxing in your
          private hot tub under the stars.
        </p>

        {/* <Suspense fallback={<Spinner />}> */}
        <Suspense fallback={<CircularProgress />}>
          <CabinList />
        </Suspense>
      </div>
    );
  }
  ```

  - This `revalidate` is not active and so if the `noStore` wouldn't exist on the `CabinList`  
    Then our page → `/cabins`  
    would be back to `Static Rendering`

```text
Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /about
├ ○ /account
├ ○ /account/profile
├ ○ /account/reservations
├ ƒ /cabins 👈🟩
├ ● /cabins/[cabinId]
│ ├ /cabins/77
│ ├ /cabins/78
│ ├ /cabins/79
│ └ [+5 more paths]
└ ○ /icon.png


○  (Static)   prerendered as static content
●  (SSG)      prerendered as static HTML (uses generateStaticParams)
ƒ  (Dynamic)  server-rendered on demand
```

- (Myself) : again need to Re-load `Manualy` in order to see cahges

- Get the new Data `Imemediately`

- again the `/cabins` is Dynamic → like using the `export const revalidate = 0` on the Route ( page ) Level .

- 🔑🔑 Now we have **Component Tree** on this page → `/cabins`  
  Which has a **Non-Cached Data Request** baically .  
  🧠 As we learned thats's make the 🔑 `Entire page Rendered Dynamically` again .

- So in practice `Opt Out` one of the Components of the page ( Route ) out of the  
  `Data Cache` basically telling it shouldn't cache any Data .  
  Will `Opt Out` the 🔑 `Entire Route` out of the `Data Cache` because it will Dynamically generate this Entire Route itself .

Why should we ever do this `noStore();` Instead of just these `export const revalidate = 3600` which Re-validate the 🔑 `Entire Route` ❔  
💡 :  
Right now it makes no difference But if we think about `Partial Pre-Rendering` it makes a lot of sense .  
In that Scenario within `Partial Pre-Rendering`  
This `Entire Shell of the page` → `📂cabins → 📄page.tsx`

- ✅ Would still be `Static` .
- ⛔ in here :
  ```tsx
  /* <Suspense fallback={<Spinner />}> */
  <Suspense fallback={<CircularProgress />}>
    <CabinList />
  </Suspense>
  ```
  This `<CabinList />` since it's already wrapped in a `Suspense` would then become the  
  🔑`Dynamic hole` .  
  Which would be `rendered in the background` and then be `Streamed in` as soon as it's ready,  
  While this fallback would be Rendered in the begining .
  🔑🔑 So remember when we use the `PPR` only mentione part would become `Dynamic`  
  Again because by doing the `noStore()` the Component `Opt Out` of the `Data Cache`  
  So it's a 🔑`Un-Cached Data Fetching`

Notice how we've only talked about the `time based` `Re-validation` but
There is also `on demand` so `Manual Re-validation` :
🧠 : `revalidatePath`, `revalidateTag`  
🔑 These only make sense in `Server Actions` which we gonna learn about later, we talk and use them .
