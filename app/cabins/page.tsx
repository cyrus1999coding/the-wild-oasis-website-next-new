import { Metadata } from "next";
import CabinCard from "../_components/CabinCard";
import { Cabin } from "@/types";
import { getCabins } from "../_lib/data-service";

export const metadata: Metadata = {
  title: "Cabins",
};

// const cabins: Cabin[] = [];

export default async function Page() {
  console.log("Starting...");
  const cabins: Cabin[] = await getCabins();
  console.log(cabins);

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

      {cabins.length > 0 && (
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 xl:gap-14">
          {cabins.map((cabin) => (
            <CabinCard cabin={cabin} key={cabin.id} />
          ))}
        </div>
      )}
    </div>
  );
}
