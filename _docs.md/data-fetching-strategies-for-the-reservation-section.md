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

        <div>
          <DateSelector />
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
