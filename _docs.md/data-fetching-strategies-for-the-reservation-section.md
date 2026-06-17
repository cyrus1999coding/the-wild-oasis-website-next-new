# Data Fetching Strategies for the Reservation Section

Reservtions cabin which should be on each individual cabin pages .

- We need to `fetch a few type of Data` .
- We can do so in multiple places and multiple ways

We need to decide between al of that .

Different Statrategires when it comes to `Feching Multiple Pieces of Data` on a `Single Page`

We gonna have a `Date Picker` on the left side, And in the right side a `form`  
Whre the User can put in the `name`, `number of nights` and some other details .

```jsx
import { EyeSlashIcon, MapPinIcon, UsersIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
// import { notFound } from "next/navigation";

import { getCabin, getCabins } from "@/app/_lib/data-service";
import type { Cabin } from "@/types";
import TextExpander from "@/app/_components/TextExpander";
import DateSelector from "@/app/_components/DateSelector";
import ReservationForm from "@/app/_components/ReservationForm";

type PageProps = {
  params: Promise<{ cabinId: string }>;
};

// So MetadataProps in the Next.js +15 must be promise too
// Grok : They made params a Promise so they can do better Streaming and Parallel Data Fetching.
// It's a bit annoying at first, but it's the new standard.
// ⛔(Myself) Next.js has still problem with flushing title when changing the URL
type MetadataProps = {
  params: Promise<{ cabinId: string }>; // ← Add Promise
};

export async function generateMetadata({ params }: MetadataProps) {
  const { cabinId } = await params; // ← Must await
  const cabinIdNum = Number(cabinId);

  console.log("Raw cabinId:", cabinId);
  console.log("Number:", cabinIdNum);

  if (!cabinId || isNaN(cabinIdNum)) {
    return { title: "Invalid Cabin ID" };
  }

  const cabin: Cabin = await getCabin(cabinIdNum);

  if (!cabin) {
    return { title: `Cabin ${cabinIdNum} Not Found` };
  }

  return {
    title: `Cabin ${cabin.name}`,
    description: cabin.description?.slice(0, 160),
  };
}

export async function generateStaticParams() {
  const cabins = await getCabins();

  // we need to return aan object with the cabin.id Property
  return cabins.map((cabin) => ({
    cabinId: cabin.id.toString(),
  }));
}

export default async function Page({ params }: PageProps) {
  const { cabinId } = await params;

  const cabin = await getCabin(Number(cabinId));

  // ✅ This will trigger Next.js 404 page automatically
  // (Myself) → ⛔ It will creashed the Global error.tsx
  // if (!cabin) {
  //   notFound();
  // }

  const { name, maxCapacity, image, description } = cabin;
  return (
    <div className="max-w-6xl mx-auto mt-8">
      <div className="grid grid-cols-[3fr_4fr] gap-20 border border-primary-800 py-3 px-10 mb-24">
        <div className="relative scale-[1.15] -translate-x-3">
          <Image
            fill
            className="object-cover"
            src={image}
            alt={`Cabin ${name}`}
          />
        </div>

        <div>
          <h3 className="text-accent-100 font-black text-7xl mb-5 translate-x-63.5 bg-primary-950 p-6 pb-1 w-[150%]">
            Cabin {name}
          </h3>

          <p className="text-lg text-primary-300 mb-10">
            <TextExpander>{description}</TextExpander>
          </p>

          <ul className="flex flex-col gap-4 mb-7">
            <li className="flex gap-3 items-center">
              <UsersIcon className="h-5 w-5 text-primary-600" />
              <span className="text-lg">
                For up to <span className="font-bold">{maxCapacity}</span>{" "}
                guests
              </span>
            </li>
            <li className="flex gap-3 items-center">
              <MapPinIcon className="h-5 w-5 text-primary-600" />
              <span className="text-lg">
                Located in the heart of the{" "}
                <span className="font-bold">Dolomites</span> (Italy)
              </span>
            </li>
            <li className="flex gap-3 items-center">
              <EyeSlashIcon className="h-5 w-5 text-primary-600" />
              <span className="text-lg">
                Privacy <span className="font-bold">100%</span> guaranteed
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div>
        <h2 className="text-5xl font-semibold text-center">
          Reserve {name} today. Pay on arrival.
        </h2>

        <div className="grid grid-cols-2 border border-primary-800 min-h-100">
          {/* 👇 In this we going to need settings,cabin(prices) and bookings */}
          <DateSelector />
          {/* 👇 In this we going to need cabin */}
          <ReservationForm />
        </div>
      </div>
    </div>
  );
}

```

- ❌ Browser :  
  {imported module ./Desktop/next-wild-oasis-website/nodemodules/next/dist/server/route-modules/app-page/vendored/rsc/react.js}.`createContext` is not a function

  The reason is `<DateSelector>` should be `Client Component` becasue otherwise  
  This .`createContext` that is necessary for the `react-day-picker` is not gonna work .

So let's get this Data :

- settings
- cabin
- bookings
  in this page and not in this Components → `<DateSelector />`, `<ReservationForm />`

`<DateSelector />` :  
Is already a `Client Component`

`<ReservationForm />` :  
Also have to be a `Client Component` in the future

🧠🔑 : The idea is  
⛔ To not fetch the Data in the `Client Components`
✅ Fetch Data on the Server and then pass it down as Props as we discussed many times before

🔑 Let's try to introduce some problems into this approach :  
What if some of these queries in the data-service take a long time ❔  
💡 : This may cause 🔑💀`Blocking WaterFall`, Because of the PAGE:[cabinId] so what this means is that we're  
`Fetching Multiple pieces` of Data that don't really depends on each other but `they are still Blocking one another`

`PAGE:[cabinId]` :

```tsx
const cabin: Cabin = await getCabin(Number(cabinId)); // 2sec
const settings: Settings = await getSettings(); // 2sec
const bookedDates: BookingDates = await getBookedDatesByCabinId(
  Number(cabinId),
);
```

🟥 and as the result → this `PAGE:[cabinId]` would take so long to render .  
🟩 🛠 :  
One approah to fixing this is to use 🔑`Promise.all`, and so we can `get this Data in Parallel`

```tsx
const cabin: Cabin = await getCabin(Number(cabinId));
const settings: Settings = await getSettings();
const bookedDates: BookingDates = await getBookedDatesByCabinId(
  Number(cabinId),
);

const [cabin, settings, bookedDates] = await Promise.all([
  getCabin(Number(cabinId)),
  getSettings(),
  getBookedDatesByCabinId(Number(cabinId)),
]);
```

- 🔑 Howevrer its not so ideal because this can only be as fast a the `slowest Promise`
- 🚀 We can do even better

🚀 Instead of `Fetching all the Data` on the `Parent Page` we can create bunch od different Components and then  
have `each Component`, `Fetch all the Data` that it needs and then those Components can be 🔑`Streamed in` as they  
Become ready .

So we get this ↓

```tsx
<div className="grid grid-cols-2 border border-primary-800 min-h-100">
  <DateSelector />

  <ReservationForm />
</div>
```

Moving this div into its own Component to `fetch` the Data that in need for these 2 Component ↓

- `<DateSelector />`
- `<ReservationForm />`

`Reservation.tsx` :

```tsx
import DateSelector from "@/app/_components/DateSelector";
import ReservationForm from "@/app/_components/ReservationForm";
import { BookingDates, Cabin } from "@/types";
import { Settings } from "@/types/settings";
import { getBookedDatesByCabinId, getSettings } from "../_lib/data-service";

type ReservationsProps = {
  cabin: Cabin;
};

async function Reservations({ cabin }: ReservationsProps) {
  const [settings, bookedDates]: [Settings, BookingDates] = await Promise.all([
    getSettings(),
    getBookedDatesByCabinId(Number(cabin.id)),
  ]);

  return (
    <div className="grid grid-cols-2 border border-primary-800 min-h-100">
      {/* 👇 In this we going to need settings,cabin(prices) and bookings */}
      <DateSelector />
      {/* 👇 In this we going to need cabin */}
      <ReservationForm />
    </div>
  );
}

export default Reservations;
```

- because we need cabin also in the PAGE: [cabinId], we just pas it down from there as Prop  
  To this `Reservations` Component .
- Even now the Entire page still gets block becasue getting  
  `settings` → `getSettings()` Or  
  `bookedDates` → `getBookedDatesByCabinId(Number(cabin.id))`
  May take time to load in .  
  So now it's time to fix that using `Streaming`

And finnally in order to active Steaming only for this `Reservation` Component, and remmeber  
for `Granular spinner` we use `Suspense` .

`PAGE: [cabinId]` :

```tsx
<Suspense fallback={<CircularProgress />}>
  <Reservations cabin={cabin} />
</Suspense>
```

🚀✅ : This way we dont have `BLOCKED UI` any more , using granular Suspense and this was one of the reason  
That we moved all this Data that is reallt only needed in that part into this `Reservations` Components .

finnally let's pass the Data we need :

`Reservations` :

```tsx
import DateSelector from "@/app/_components/DateSelector";
import ReservationForm from "@/app/_components/ReservationForm";
import { BookingDates, Cabin } from "@/types";
import { Settings } from "@/types/settings";
import { getBookedDatesByCabinId, getSettings } from "../_lib/data-service";

type ReservationsProps = {
  cabin: Cabin;
};

async function Reservations({ cabin }: ReservationsProps) {
  const [settings, bookedDates]: [Settings, BookingDates] = await Promise.all([
    getSettings(),
    getBookedDatesByCabinId(Number(cabin.id)),
  ]);

  return (
    <div className="grid grid-cols-2 border border-primary-800 min-h-100">
      {/* 👇 In this we going to need settings,cabin(prices) and bookings */}
      <DateSelector
        settings={settings}
        bookedDates={bookedDates}
        cabin={cabin}
      />
      {/* 👇 In this we going to need cabin */}
      <ReservationForm cabin={cabin} />
    </div>
  );
}

export default Reservations;
```

- 🔑 Idealy, `Client Components` should only `be passed` Minimal amount of Data  
  So here we're passing in the `Entire Objects` like the entire settings and entire cabin  
  Even though we're not oging to need all of it .  
  ✅ But here is ok because we need 3,3 properties from each of them

and let's clear the` PAGE: [cabinId]` a bit ↓

`PAGE: [cabinId]` :

```tsx
...

export default async function Page({ params }: PageProps) {
  const { cabinId } = await params;

  const cabin: CabinType = await getCabin(Number(cabinId));
  return (
    <div className="max-w-6xl mx-auto mt-8">
      <Cabin cabin={cabin} />


      <div>
        <h2 className="text-5xl font-semibold text-center mb-10 text-accent-400">
          Reserve {cabin.name} today. Pay on arrival.
        </h2>

        <Suspense fallback={<CircularProgress />}>
          <Reservations cabin={cabin} />
        </Suspense>
      </div>
    </div>
  );
}

```

- 🔑 This ↓

  ```tsx
  <h2 className="text-5xl font-semibold text-center mb-10 text-accent-400">
    Reserve {cabin.name} today. Pay on arrival.
  </h2>
  ```

  Is the reason whe we can't fetch the cabin Data right in the `Cabin.tsx`, because we need the cabin also in the  
  `PAGE: [cabinId]` and the `Reservation.tsx` .

- 🧠 Remember from the cache lecture there is something called 🔑`Request Memomization`, Which allows us to do  
  A similar `Fetch Request` in multiple places of the Tree and it will then get `duplicated` .  
  🚀 So only one Request to the Original Data Source will be made .  
  We could make use of that hree but in `situation like this we would like to keep it simple and fetch it once` and  
  then pass it as a Prop (`Because it's just 1 level deep in the Tree`)

`Cabin.tsx` :

```tsx
function Cabin({ cabin }: CabinProps) {
  const { name, maxCapacity, image, description } = cabin;

  return (
    <div className="grid grid-cols-[3fr_4fr] gap-20 border border-primary-800 py-3 px-10 mb-24">
      <div className="relative scale-[1.15] -translate-x-3">
        <Image
          fill
          className="object-cover"
          src={image}
          alt={`Cabin ${name}`}
        />
      </div>

      <div>
        <h3 className="text-accent-100 font-black text-7xl mb-5 translate-x-63.5 bg-primary-950 p-6 pb-1 w-[150%]">
          Cabin {name}
        </h3>

        <p className="text-lg text-primary-300 mb-10">
          <TextExpander>{description}</TextExpander>
        </p>

        <ul className="flex flex-col gap-4 mb-7">
          <li className="flex gap-3 items-center">
            <UsersIcon className="h-5 w-5 text-primary-600" />
            <span className="text-lg">
              For up to <span className="font-bold">{maxCapacity}</span> guests
            </span>
          </li>
          <li className="flex gap-3 items-center">
            <MapPinIcon className="h-5 w-5 text-primary-600" />
            <span className="text-lg">
              Located in the heart of the{" "}
              <span className="font-bold">Dolomites</span> (Italy)
            </span>
          </li>
          <li className="flex gap-3 items-center">
            <EyeSlashIcon className="h-5 w-5 text-primary-600" />
            <span className="text-lg">
              Privacy <span className="font-bold">100%</span> guaranteed
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
```
