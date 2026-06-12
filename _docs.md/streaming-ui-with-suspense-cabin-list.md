# Streaming UI With Suspense Cabin List

we wanan `Stream` a single piece of the UI ( list of cabins )

As we learned Privously we can use `loading.tsx` File in order to implement `Streaming`  
and show a loading indicator for an entire `Roure Segment` .

🟥 That `📂app → 📂cabins → 📄loading.js` was blocking the Entire UI because  
Some part of the `📂app → 📂cabins → 📄page.js` `doesn't depend on the fetched Data` .  
And could be loaded in immediately .

🟩 We should have more granular strategy of `Streaming Data` .  
Using `Suspense Boundary` for that .  
All we have to is to move `all the Data Fetching` `into it's own Component` and then wrap  
That component into a `Suspense Boundary` .

```tsx
import type { Cabin } from "@/types";

import CabinCard from "@/app/_components/CabinCard";
import { getCabins } from "../_lib/data-service";

export default async function CabinList() {
  const cabins: Cabin[] = await getCabins();

  return (
    <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 xl:gap-14">
      {cabins.map((cabin) => (
        <CabinCard cabin={cabin} key={cabin.id} />
      ))}
    </div>
  );
}
```

- 🔑 So we can use `async`/`await` not only on a `page`, But in any other  
  `Server Component` as well .

In next.js we should always have the `Data Fetching` as `close as possible` to the place  
That `actually needs that Data` .  
Which let's us implement more granular `Data Fetching Strantegy` .

`PAGE: cabins` :

```tsx
import { Metadata } from "next";

import CabinList from "@/app/_components/CabinList";
import { Suspense } from "react";
import CircularProgress from "@mui/material/CircularProgress";
// import Spinner from "@/app/_components/Spinner";

export const metadata: Metadata = {
  title: "Cabins",
};

export default async function Page() {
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

- ⛔ `<Suspense fallback={CircularProgress}>`
- ⛔ `<Suspense fallback={Spinner}>`
- ✅ `fallback` really need to be a `React ELement`

So basically `📂app → 📂cabins → 📄loading.js` has overwritten and replaced by this  
`Suspense Boundary` .

So beasically we have 2 Options when it comes to `Streaming` and showing `loading Indicators` :

1. More Global : `Steam in` & `Replace` the `Entire page` → `loading.tsx`  
   🟥 Can create Blcoking UI .

2. More Granular in our Streaming Approach : having only a certain Component which  
   `Fetches` Data `to be Streamed in` ( Replaced initially by a loading Indicator) .
   🚀🟩 Create better UX, it is a good idea to keep the `Data Fetching` as close to Components  
   Or even inside the Component itself that needs the Data . ( Best practive in `Next.js` )
