# 🔑 How can we share State between the Client and the Server ❔

💡 :  
🧠 We already know that we can `pass Data` from `Server` to the `Client`but  
How can we pass Data from the `Client` back to the `Sevrer` ❔
💡 :  
Let's find our by building a `Filter Component`

Let's say we want a Filter in the → localhost:3000/`cabins`  
To allow users to filter by the cabin Capaciy, In order to make this we need some Interactivity  
Or in other words we gonna have to implemenet a Client Component where the User can click  
And which some how register the filter that the User wants to apply .

But then we get back to that big question how do we then `Share the State` ( State of which filter )  
has been applied from the `Client` to the `Server Component` that actually Renders this cabins .  
🧠 Again this is very easy to `share State` from `Server` to `Client` we just need to send it or pass it as Prop .  
🔑 But the other way around is not so straightforward .

💡 :

1. Obvious and Easiest and Best way of doing that, is to `Store State in the URL` and then in the  
   `Server Component` we can `Read that Data` from the URL and Filter accordingly .

Start the part on the Server, Building a URL which a `Search Parameter` or a `Search Query`  
for example : localhost:3000/`cabins`?`capacity`=`small`  
this is what the URL is gonna look like .

And we have a way in Next.js of `getting this Data here into a page` .  
⛔ : We can't actually get it right in into the → `📂cabins → 📄page.tsx`  
🔑🔑 : ⛔ So we cant `get it` right into any Server Component that we want  
🔑🔑 : ✅ We can only `Read it` really in pages .

🧠 we already saw the params prob in the `📂[cabinId] → 📄page.txt`

`📂[cabinId] → 📄page.txt` :

```tsx
export default async function Page({ params }: PageProps) {
  const { cabinId } = await params;

  const cabin = await getCabin(Number(cabinId));

  // ✅ This will trigger Next.js 404 page automatically
  // (Myself) → ⛔ It will creashed the Global error.tsx
  // if (!cabin) {
  //   notFound();
  // }

  const { name, maxCapacity, image, description } = cabin;
  return ( ... )
}
```

But beside that there's also the 🔑`searchParams`

`📂cabins → 📄page.tsx` :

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
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Cabins",
};

// type PageProps = {
//   searchParams: Promise<{
//     [key: string]: string | string[] | undefined;
//   }>;
// };

// type PageProps = {
//   searchParams: Promise<{
//     capacity?: string;
//     // sort?: string;
//   }>;
// };

type PageProps = {
  searchParams: Promise<{
    capacity?: "all" | "small" | "medium" | "large";
  }>;
};

export default async function Page({
  searchParams: searchParamsPromise,
}: PageProps) {
  const searchParams = await searchParamsPromise;

  console.log(searchParams);

  const filter = searchParams?.capacity ?? "all";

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
        <CabinList filter={filter} />
      </Suspense>
    </div>
  );
}
```

- which can be able to recieve that Data as a Prop
- http://localhost:3000/cabins → {}
- http://localhost:3000/cabins?`capacity`=`small` → {"capacity": "small"}
- This is a Great way of `Sharing the State` between the `Client` and the `Server`  
  All we need to do is to implement some way of getting the Data to the URL  
  And then 🔑`Reading the Data` `from the URL` to the `Server` .
- 🔑🧠 Again the `seachParams` `only avaiable` on the `page.tsx` not in Server Components
- And then pass this `filter` to the `Server Component` that needs the Data ↓  
  `<CabinList filter={filter} />` .

  `CabinList.tsx`

  ```tsx
  import type { Cabin } from "@/types";

  // import { unstable_noStore as noStore } from "next/cache";

  import CabinCard from "@/app/_components/CabinCard";
  import { getCabins } from "../_lib/data-service";

  type CabinListProps = {
    filter: "all" | "small" | "medium" | "large";
  };

  async function CabinList({ filter }: CabinListProps) {
    // noStore();

    const cabins: Cabin[] = await getCabins();

    if (!cabins.length) return null;

    let filteredCabins = cabins;

    if (filter === "small") {
      filteredCabins = cabins.filter((cabin) => cabin.maxCapacity <= 3);
    }

    if (filter === "medium") {
      filteredCabins = cabins.filter(
        (cabin) => cabin.maxCapacity >= 4 && cabin.maxCapacity <= 7,
      );
    }

    if (filter === "large") {
      filteredCabins = cabins.filter((cabin) => cabin.maxCapacity >= 8);
    }

    return (
      <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 xl:gap-14">
        {filteredCabins.map((cabin) => (
          <CabinCard cabin={cabin} key={cabin.id} />
        ))}
      </div>
    );
  }

  export default CabinList;
  ```

- 🔑🔑 One important thing about the `searchParams` is that  
  this `searchParams` :  
  ⛔ `can't be known at Run time ( Myself: i think teacher ment the Built time )` What this means that whenever  
  We make use of the `searchParams` the `page.tsx` can no longet be `Statically Rendered` .  
  So right now this cabins overview page → localhost:3000/`cabins` (`📂cabins → 📄page.tsx`) will now  
  Always be `Dynamically Rendered` .  
  Meaning the `revalidate` → `export const revalidate = 3600;` which make the page `ISR`  
  ⛔ Is no longer takes any effect . ( Because this only applies to `Statically Generated` pages )  
  ✅ So there is no need to `Revalidate` the page that is `Dynamically Rendered`  
  🧠🔑 ( Myself, Chatgpt ) :  
  If by params you mean dynamic route segments such as → /cabins/123  
  with:

  ```tsx
  export default function Page({
    params,
  }: {
    params: Promise<{ cabinId: string }>;
  }) {
    // ...
  }
  ```

  then no, using params by itself does not make the page Dynamic.  
  Or with using of 🧠`generateStaticParams`

- 🔑🔑 `GPT`: One more thing: if you want the `Suspense fallback` to show when the filter changes, `you should give CabinList a key`:

  ```tsx
  <Suspense fallback={<CircularProgress />}>
    <CabinList filter={filter} key={filter} />
  </Suspense>
  ```

  The key prop is a special React prop that tells React:

  "This is a completely different component now. Throw away the old one and create a new one."

  Without the key:

  ```tsx
  <Suspense fallback={<CircularProgress />}>
    <CabinList filter={filter} />
  </Suspense>
  ```

  When the URL changes from: `/cabins?capacity=small` to → /cabins?capacity=large  
  React sees ↓

  ```tsx
  <CabinList filter="small" />
  ```

  becoming

  ```tsx
  <CabinList filter="large" />
  ```

  and says:

  > "Same component (CabinList), just different props."

  So React may reuse the existing component instance rather than remounting it.

  🚀 With:

  ```tsx
  <Suspense fallback={<CircularProgress />}>
    <CabinList filter={filter} key={filter} />
  </Suspense>
  ```

  when the filter changes: <CabinList filter="small" key="small" /> to → <CabinList filter="large" key="large" />  
  React sees:

  ```text
  key changed:
  small → large
  ```

  and says:

  "This is a new component.", So it :
  - 🔑`Unmounts` the `old CabinList` .
  - Shows the `Suspense fallback` (CircularProgress)
  - `Mounts` a `fresh CabinList`
  - Waits for `getCabins()` to finish
  - Renders the `new list`

  One small correction: if your goal is specifically `to reset the Suspense boundary`, the more common pattern is:

  ```tsx
  <Suspense key={filter} fallback={<CircularProgress />}>
    <CabinList filter={filter} />
  </Suspense>
  ```

  Putting the `key` on the `Suspense boundary` itself `guarantees the boundary resets` `when the filter changes`. In Next.js App Router, this is usually the pattern you'll see in examples.

## So the `Server` Part is almost done

- ChatGPT : The object inside the Promise

  ```tsx
  {
  [key: string]: string | string[] | undefined;
  }
  ```

  This is called an 🔑`index signature`.  
  It means:  
  The object can have any string key, and the value can be:
  - `a string`
  - `an array of strings`
  - `undefined`
  - 👀 Exmaple URLs :
    - /cabins?capacity=4  
      searchParams resolves to:
      ```tsx
      {
        capacity: "4";
      }
      ```
    - /cabins?capacity=4&sort=name  
      resolves to:
      ```tsx
      {
        capacity: "4",
        sort: "name"
      }
      ```
    - URL with repeated values:  
      /cabins?filter=luxury&filter=mountain  
      resolves to:
      ```tsx
      {
        filter: ["luxury", "mountain"];
      }
      ```
      which is why TypeScript includes:
      ```tsx
      string[]
      ```
    - Missing parameter  
      then :
      ```tsx
      params.capacity;
      ```
      is
      ```tsx
      undefined;
      ```
      which is why the type includes:
      ```tsx
      undefined;
      ```
  - More specific typing (recommended)  
    If you know exactly which query params your page supports, you can make the type stricter:

    ```tsx
    type PageProps = {
      searchParams: Promise<{
        capacity?: string;
        sort?: string;
      }>;
    };
    ```

    Then:

    ```tsx
    const params = await searchParams;

    params.capacity; // string | undefined
    params.sort; // string | undefined
    ```

    🔑 This gives better `autocomplete` and type safety than:

    ```tsx
    [key: string]: string | string[] | undefined;
    ```

    which allows any query parameter name. For a cabins page, the stricter version is usually preferable.

---

So the Server Part is done we are now be able to :

- `Read the Data` from the `URL`
- Act accordingly

Now all we need to do is to get that Data into the URL ( Needs to happen on `Client` )

`Filter.tsx` :

```tsx
"use client";

import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

function Filter() {
  // useParams() (for route params) → in Client Components

  const router = useRouter();
  // 👉 Gives you navigation control in Next.js App Router
  // You use it to change the URL programmatically
  // Example: router.replace("/cabins?capacity=small")

  const pathname = usePathname();
  // 👉 Gives you the current route path only (NO query params)
  // Example:
  // /cabins?capacity=small → "/cabins"

  const searchParams = useSearchParams();
  // 👉 Gives you access to the query string (URL parameters)
  // Example:
  // /cabins?capacity=small → searchParams.get("capacity") === "small"

  // Read current value from the URL
  // Example: /cabins?capacity=small → "small"
  const activeFilter = searchParams.get("capacity") ?? "all";

  const handleChange = (
    _: React.MouseEvent<HTMLElement>,
    value: string | null,
  ) => {
    // value = the selected toggle button value
    // Example: "small", "medium", "large"
    // OR null if user unselects (ToggleButtonGroup behavior)

    if (!value) return; // prevent setting null into URL

    // Copy existing query params from the URL ( WEB API to manupulate the URL Query Parmeters)
    const params = new URLSearchParams(searchParams);

    // Update only the "capacity" param
    params.set("capacity", value);

    // Navigate to same page but with updated query string
    // replace() → does NOT add a new history entry (better for filters)
    router.replace(`${pathname}?${params.toString()}`, {
      scroll: false, // prevents page from jumping to top
    });
  };

  return (
    <ToggleButtonGroup
      value={activeFilter} // controls which button is selected
      exclusive // only ONE button can be active at a time
      onChange={handleChange} // called whenever user clicks a button
      size="small"
      sx={{
        mb: 4,

        // styles ALL toggle buttons
        "& .MuiToggleButton-root": {
          color: "var(--color-primary-200)",
          borderColor: "var(--color-primary-800)",

          "&:hover": {
            bgcolor: "var(--color-primary-900)",
          },

          // styles ACTIVE (selected) button
          "&.Mui-selected": {
            bgcolor: "var(--color-accent-400)",
            color: "var(--color-primary-950)",

            "&:hover": {
              bgcolor: "var(--color-accent-500)",
            },
          },
        },
      }}
    >
      <ToggleButton value="all">All cabins</ToggleButton>
      <ToggleButton value="small">1—3 Guests</ToggleButton>
      <ToggleButton value="medium">4—7 Guests</ToggleButton>
      <ToggleButton value="large">8+ Guests</ToggleButton>
    </ToggleButtonGroup>
  );
}

export default Filter;
```

- This ois no longer a `Server Component` not a `Page`  
  ⛔ so we can't get The `searchParams` as `Props` like we did earlier .
  ✅ In the `Client` we need to use the `useSearchParams` Hook .
- `const params = new URLSearchParams(searchParams);` :  
  On this `params` that resulted from that new `Web API` → `URLSearchParams`  
  We can do all kinda of things .  
  • parmas.`set()` → setting differnet paramters
  • parmas.`delete()` → delete them
  • ...

- for navigating to new URL, We can use `.replace()` function that which is provided to us  
  By the 🔑`useRouter` Hook .  
  🧠 Like `useNavigate` in the React Router .

- 🔑`usePathname` for get the → /cabins

- GPT : if you want `history entries` for `filters`, you should use:

  ```tsx
  router.push("/cabins?capacity=small");
  ```

  ✔ adds new history entry  
  ✔ keeps every filter step  
  ✔ Back button goes through each filter change  
  Example history:

  ```tsx
  /cabins
  /cabins?small
  /cabins?medium
  /cabins?large
  ```

  Back button → goes step by step

  But for filter its better to use `.replace()`

- Why we we get no Spinner when changing the filter ❔  
  💡🔑 : `A navigation (page Transitions) in Next.js` is always `Wrapped in a React Transition`  
  🔑 And in a `Transition` the `Suspense will not hide the already rendered content` so that's just the  
  `Default behavior of Suspense` that we're seeing here .

  🛠 : By passing in a `Unique key` to the `Suspense` :

  ```tsx
  <Suspense fallback={<CircularProgress />}>
    <CabinList filter={filter} key={filter} />
  </Suspense>
  ```

  | Goal                      | Best choice        |
  | ------------------------- | ------------------ |
  | reset only list           | `key` on component |
  | reset whole loading state | `key` on Suspense  |

🔑 Another importnat thing ↓

`PAGE: cabins` :

```tsx
export default async function Page({
  searchParams: searchParamsPromise,
}: PageProps) {
  const searchParams = await searchParamsPromise;

  console.log(searchParams);

  const filter = searchParams?.capacity ?? "all";

  return ( ... )
}
```

- Whenever this `searchParams` changes, which is a result of the URL changing  
  🔑🔑 This `Page` ( `Server Component` ) will `Re-render` .  
  🧠🔑 Remember how we saied that whenever there is a `navigation` a `Server Component` gets Re-render ( which is the situation we have right here with the `FIlter` which cause `navigation` ) .  
  And Re-rendering this `Page` ( `Server Component` ) will then ofcourse  
  Re-render the `<CabiinList>` ↓

  ```tsx
  <Suspense key={filter} fallback={<CircularProgress />}>
    <CabinList filter={filter} />
  </Suspense>
  ```

  Because that is a `Child Component`, Ans so just like in `Client-Side React`  
  🔑 In `Server Side React` also the `entire Child Component Tree` will `Re-render` .  
  And so this → `<CabinList filter={filter} /> `
  Will `Re-fetch` because it's running again the Data because the `whole Component will run again`, and this is why we see that `loading Spinner` .

- 🔑 The reason that `suspense` fallback is not shown its because  
  All `page navigation` are `Automatically wrapped in Transitions` in Next.js and so  
  in that case `Suspense will not re-render the fallback` ( read more in docs )  
  And the way we fix that is to pass a Unique key .  
  
