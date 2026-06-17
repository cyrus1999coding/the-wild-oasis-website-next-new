# Using the Context API for State Management

Let's see how use `React Context API` for `State Management` in Next.js application .  
Starting by working with the `day-picker` .

![alt text](image-3.png)

So how can we `share, The state` between these `2 Components` ( both of them are `Client Components` ) ❔  
The `<ReservationForm>`, `<DateSelector>` ❔

💡 : We have `different options` for doing that .

1. First to `store the Date in the URL` again with the advantage that the page becomes sharable .  
   🧠 : Like we did eariler with the `<Filter />`

2. Create another Component ( `like a Parent Component` of the these 2 Components ), which we would then  
    Place inside `<Reservation />` ↓  
    🧠 `PAGE: [cabinId]` :

   ```tsx
   <div>
     <h2 className="text-5xl font-semibold text-center mb-10 text-accent-400">
       Reserve {cabin.name} today. Pay on arrival.
     </h2>

     <Suspense fallback={<CircularProgress />}>
       <Reservations cabin={cabin} />
     </Suspense>
   </div>
   ```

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
     const [settings, bookedDates]: [Settings, BookingDates] =
       await Promise.all([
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

   So basically in the `<Reservation />` having a `Client Component` that is a P`arent of these 2` → (`DateSelector`,`ReservationForm`)  
    and which can hold that State, So something like ↓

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
     const [settings, bookedDates]: [Settings, BookingDates] =
       await Promise.all([
         getSettings(),
         getBookedDatesByCabinId(Number(cabin.id)),
       ]);

     return (
       <div className="grid grid-cols-2 border border-primary-800 min-h-100">
         {/* 👇 Some Parent Component here */}
         <DateSelector
           settings={settings}
           bookedDates={bookedDates}
           cabin={cabin}
         />

         <ReservationForm cabin={cabin} />
         {/* 👆 Some Parent Component here */}
       </div>
     );
   }
   export default Reservations;
   ```

3. Use the `React Context API`

Let's analyze this options :

- ⛔ and specially why we should not have store this `Data in the URL`,  
  `Storing the Data Range in the URL` `create a new Navigation` which in this case we don't want .  
  🧠 Remember again the `Filter` Component, So whenever we clicked on one the buttons there  
  The `page would navigate to a different URL`, Which would then `Re-render the Server Component`  
  And as we already know `Re-rendering the Server Component` `will then Re-fetch all the Data that's on the page`,  
  So that then creates a 🟥 `Significant Delay` .  
  And in our case that's makes no sense at all .  
  So again in this situation if we were to click on Dates and then Store the date right in the URL  
  Then it would `Re-fetch all the Data that is necessary` in this `Server Component page` → `PAGE: [cabinId]`  
  So we don't want that .

- ✅ We could do the second option which is to create a Parent Comonent for these 2  
  And then 🔑 `Lift the State UP` like we're already used to doing .  
  But it's not so fun because we a;ready know how to that .

- ✅ Let's use the 3ed Option which is to Use the `Context API`, Just keep in mind that the  
  `Context API` is only gonna work for `Client Components` .  
  Because only those can `use the Hooks` that are necessary to Read the values out of the Context .  
  So if we wanted to `share a State` between `Client` and `Sevrer`, Then we would have to `use the URL` as we did in the `<Filter>` .  
  But right now we can indeed use a Context So right in the `📂_components` we'll create that `Context` ( No need to create a new folder just for 1 Context ) .

  `Reservation.tsx` :

  ```tsx
  "use client"; 🔑

  import { createContext, useState, ReactNode, use } from "react";
  import { DateRange } from "react-day-picker";

  type ReservationContextType = {
    range: DateRange | undefined;
    setRange: React.Dispatch<React.SetStateAction<DateRange | undefined>>;
  };

  const ReservationContext = createContext<ReservationContextType | undefined>(
    undefined,
  );

  const initialState: DateRange | undefined = undefined;

  function ReservationProvider({ children }: { children: ReactNode }) {
    const [range, setRange] = useState<DateRange | undefined>(initialState);

    return (
      <ReservationContext.Provider value={{ range, setRange }}>
        {children}
      </ReservationContext.Provider>
    );
  }

  function useReseration() {
    // const context = useContext(ReservationContext)
    // 👇 Instead of useContext, Part of React 19, Instead of useContext just use
    const context = use(ReservationContext);

    if (context === undefined)
      throw new Error("Context was used outside Provider");

    return context;
  }

  export { useReseration, ReservationProvider };
  ```

  - Another important thing is that, because we're using all of this `Hooks`,  
    So therfore the Components that we're wxporting from here nedds to become  
    a `Client Component`

Now with this `ReservationContext` in place we're ready to use this `ReservationProvider` Component  
In order to provide this State → `range, setRange`  
To our `Client Components` in our application, So how do we do that ❔  
💡 :

- 🔑 First of all let's consider tat usually a `Provider` shoould always be places as deep down as possible  
  In the Component Tree `in order to not cause unnecessary Re-renders` and that would be  
  in the Parent Component of the `<ReservationForm>`, `<DateSelector>`

- So right in the `<Reservation>` is where we can place our `ReservationContext`  
  🔑 However let's pretend that we also need this Data in some other places of the app  
  Which actually we're going to do a bit later .  
  So let's say we gonna Provide this state → `range, setRange`  
  To our Entire application Tree ( at least the Client Portion of that Tree ) .  
  🔑 And so a good place to place this Context is our `Global Layout` ( RootLayout )

  ```tsx
  import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
  import "./_styles/globals.css";
  import { Metadata } from "next";
  import type { ReactNode } from "react";

  import { Josefin_Sans } from "next/font/google";
  import Header from "@/app/_components/Header";
  import { ReservationProvider } from "./_components/ReservatinContext";

  const josefin = Josefin_Sans({
    subsets: ["latin"],
    display: "swap",
    // weight
  });

  console.log(josefin);
  // Title of all the pages
  // export const metadata: Metadata = {
  //   title: "The Wild Oasis",
  // };

  // Improved metadata ( advanced configuration )
  export const metadata: Metadata = {
    title: {
      template: "%s / The Wild Oasis",
      default: "Welcome / The Wild Oasis",
    },

    description:
      "Luxurios cabin hotel, located in the heart of the italian Dolomites, surronded by beatiful mountains and dark forests",
  };

  type RootLayoutProps = {
    children: ReactNode;
  };

  // or
  // export default function RootLayout({
  //   children,
  // }: {
  //   children: React.ReactNode;
  // }) { ... }

  export default function RootLayout({ children }: RootLayoutProps) {
    return (
      <AppRouterCacheProvider>
        <html lang="en">
          <body
            className={`${josefin.className} antialiased bg-primary-950 min-h-screen flex flex-col relative`}
          >
            <Header />
            {/* 🔑 grid itself make it to take all the veridtical itself */}
            <div className="flex-1 grid px-8 py-12 ">
              <main className="mx-auto max-w-7xl w-full">
                🟩
                <ReservationProvider>{children}</ReservationProvider>
                🟩
              </main>
            </div>
          </body>
        </html>
      </AppRouterCacheProvider>
    );
  }
  ```

  - 📍 But remeber the `<ReservationProvider>` is actually a `Client Component`  
    And the `{children}` here is whatever `page` that we're visiting .  
    So this `{children}` → Is actually a `Server Component`

  - 🔑 Basically what we're doing here is the same with that `<SelectCountry>` Component  
    So we're passing in a `Server Component` into a `Client Component` but just like before  
    ✅ There is no problem at all .  
    🔑🔑🔑 becasue the **children** here → `<ReservationProvider>{children}</ReservationProvider>`  
    `Has already been Rendered` on the `Server`, So the result is already there .  
    And the `React Elements have been created` .  
    And that's what we pass now into this `Client Component` → `<ReservationProvider>`  
    ⛔ What we couldn't do is to `set up this Context API` right `in this RootLayout`, Because they are `Client` Features .  
    ✅🔑 So in order to use the `Context API` in a Next.js Application this is the only way in which that works like we did .  
    So now all the Client Components are now be able to use our custom Hook that we exported from there ( `useReservation` ) .

Now let's make the DataSelector work again .

now we can get the `range` also in the `<ReservationForm>` that's why we set up context in the first place .

And what we're gonna do now is whwnever some dates are selected in the ↓  
http://localhost:3000/`cabins`  
Then we wanna display something that tells the User to not forget to `reserve the dates` → `<ReservationReminder>` .  
Which is another 🚀 good thing that Context API gives us because `range` is now preserved

And so as soon as we `Delete that State` → `range`  
🔑 The entire `Client part of the application is gonna get Re-rendered` just like in `normal React` that we've done before introducing `React Server Component` .  
We basically can think like we have 2 types of Trees :  
• `Server Component Tree`  
• `Client Component Tree`  
And if there is a Component of the top of the `Client Component Tree`, if that Component Re-renderes  
Then all `other Client Components` will Re-render as well .

So this is how `Context API` works in `Next.js`
