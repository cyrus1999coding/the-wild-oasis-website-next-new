import { Metadata } from "next";

import CabinList from "@/app/_components/CabinList";
import { Suspense } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import Filter from "@/app/_components/Filter";
import ReservationReminder from "../_components/ReservationReminder";
// import Spinner from "@/app/_components/Spinner";

// For forcing the Route (page) Dynamic 👇
// export const revalidate = 0;

// For Making the Route (page) ISR 👇
// export const revalidate = 15;

// Because of seachParams this oage now getting Rendereded Dynamically which there is no need for revalidate the page
// export const revalidate = 3600;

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

      <Filter />

      {/* <Suspense fallback={<Spinner />}> */}
      {/* <Suspense fallback={<CircularProgress />}>
        <CabinList filter={filter} />
      </Suspense> */}

      {/* <Suspense fallback={<CircularProgress />}>
        <CabinList filter={filter} key={filter} />
        </Suspense> */}

      {/* 👇 Can visiually see the spinnner agian ( wheneer the component inside is suspending ) */}
      <Suspense key={filter} fallback={<CircularProgress />}>
        <CabinList filter={filter} />
        <ReservationReminder />
      </Suspense>
    </div>
  );
}
