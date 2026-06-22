# Back to the Cabin Page Finishing the Date Selector

Allowing our potential Guests to reserve a Cabin we're gonna do that  
in 2 parts .  
In this first part we're going to finish the `<DateSelector>` Component .

http://localhost:3000/cabins/77

![alt text](image-54.png)

At the single cabin page → `📂cabins → 📂[cabinId] → 📄 page.tsx`

`DateSelector` :

```tsx
"use client";

import { BookingDates, Cabin } from "@/types";
import { Settings } from "@/types/settings";
import { isWithinInterval } from "date-fns";
import { DayPicker, DateRange } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { useReservation } from "./ReservationContext";

function isAlreadyBooked(range: DateRange | undefined, datesArr: Date[]) {
  return (
    range?.from &&
    range?.to &&
    datesArr.some((date) =>
      isWithinInterval(date, {
        start: range.from!,
        end: range.to!,
      }),
    )
  );
}

type DateSelectorProps = {
  settings: Settings;
  bookedDates: BookingDates;
  cabin: Cabin;
};

function DateSelector({ settings, bookedDates, cabin }: DateSelectorProps) {
  const { range, setRange, resetRange } = useReservation();

  const regularPrice = 23;
  const discount = 23;
  const numNights = 23;
  const cabinPrice = 23;

  const { minBookingLength, maxBookingLength } = settings;

  return (
    <div className="flex flex-col justify-between">
      <DayPicker
        className="pt-12 place-self-center"
        mode="range"
        selected={range}
        onSelect={(selected) => setRange(selected)}
        // min={minBookingLength + 1}
        // max={maxBookingLength}
        startMonth={new Date()}
        endMonth={new Date(new Date().getFullYear() + 5, 11)}
        hidden={{ before: new Date() }}
        captionLayout="dropdown"
        numberOfMonths={2}
      />

      <div className="flex items-center justify-between px-8 bg-accent-500 text-primary-800 h-18">
        <div className="flex items-baseline gap-6">
          <p className="flex gap-2 items-baseline">
            {discount > 0 ? (
              <>
                <span className="text-2xl">${regularPrice - discount}</span>
                <span className="line-through font-semibold text-primary-700">
                  ${regularPrice}
                </span>
              </>
            ) : (
              <span className="text-2xl">${regularPrice}</span>
            )}
            <span>/night</span>
          </p>

          {numNights ? (
            <>
              <p className="bg-accent-600 px-3 py-2 text-2xl">
                <span>&times;</span> <span>{numNights}</span>
              </p>

              <p>
                <span className="text-lg font-bold uppercase">Total</span>{" "}
                <span className="text-2xl font-semibold">${cabinPrice}</span>
              </p>
            </>
          ) : null}
        </div>

        {range?.from || range?.to ? (
          <button
            className="border border-primary-800 py-2 px-4 text-sm font-semibold"
            onClick={resetRange}
          >
            Clear
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default DateSelector;
```

Here we have still some stuff to do

So let's grabing some of the Data from the cabin ↓

```tsx
"use client";

import { BookingDates, Cabin } from "@/types";
import { Settings } from "@/types/settings";
import { isWithinInterval } from "date-fns";
import { DayPicker, DateRange } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { useReservation } from "./ReservationContext";

function isAlreadyBooked(range: DateRange | undefined, datesArr: Date[]) {
  return (
    range?.from &&
    range?.to &&
    datesArr.some((date) =>
      isWithinInterval(date, {
        start: range.from!,
        end: range.to!,
      }),
    )
  );
}

type DateSelectorProps = {
  settings: Settings;
  bookedDates: BookingDates;
  cabin: Cabin;
};

function DateSelector({ settings, bookedDates, cabin }: DateSelectorProps) {
  const { range, setRange, resetRange } = useReservation();

  // const regularPrice = 23; 🟥
  // const discount = 23; 🟥
  // const numNights = 23; 🟥
  // const cabinPrice = 23; 🟥

  const { regularPrice, discount } = cabin; 🟩

  const numNights = 🟩
  range?.from && range?.to
    ? differenceInDays(range.to, range.from)
    : 0;

  const cabinDiscount = discount ?? 0;

  const cabinPrice = numNights * (regularPrice - cabinDiscount); 🟩

  const { minBookingLength, maxBookingLength } = settings;

  return (
    <div className="flex flex-col justify-between">
      <DayPicker
        className="pt-12 place-self-center"
        mode="range"
        selected={range}
        onSelect={(selected) => setRange(selected)}
        // min={minBookingLength + 1}
        // max={maxBookingLength}
        startMonth={new Date()}
        endMonth={new Date(new Date().getFullYear() + 5, 11)}
        hidden={{ before: new Date() }}
        captionLayout="dropdown"
        numberOfMonths={2}
      />

      <div className="flex items-center justify-between px-8 bg-accent-500 text-primary-800 h-18">
        <div className="flex items-baseline gap-6">
          <p className="flex gap-2 items-baseline">
            {discount > 0 ? (
              <>
                <span className="text-2xl">${regularPrice - discount}</span>
                <span className="line-through font-semibold text-primary-700">
                  ${regularPrice}
                </span>
              </>
            ) : (
              <span className="text-2xl">${regularPrice}</span>
            )}
            <span>/night</span>
          </p>

          {numNights ? (
            <>
              <p className="bg-accent-600 px-3 py-2 text-2xl">
                <span>&times;</span> <span>{numNights}</span>
              </p>

              <p>
                <span className="text-lg font-bold uppercase">Total</span>{" "}
                <span className="text-2xl font-semibold">${cabinPrice}</span>
              </p>
            </>
          ) : null}
        </div>

        {range?.from || range?.to ? (
          <button
            className="border border-primary-800 py-2 px-4 text-sm font-semibold"
            onClick={resetRange}
          >
            Clear
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default DateSelector;
```

- `const { regularPrice, discount } = cabin;` :
  And from them we can compute the `number of nights` and `cabin price`

- `const numNights  = differenceInDays(range)` :  
  We get `range` from the Context that we set up way back .  
  🧠 :

  ```tsx
  "use client";

  import {
    createContext,
    useState,
    ReactNode,
    use,
    Dispatch,
    SetStateAction,
  } from "react";
  import { DateRange } from "react-day-picker";

  type ReservationContextType = {
    range: DateRange | undefined;
    setRange: Dispatch<SetStateAction<DateRange | undefined>>;
    resetRange: () => void;
  };

  const ReservationContext = createContext<ReservationContextType | undefined>(
    undefined,
  );

  function ReservationProvider({ children }: { children: ReactNode }) {
    const [range, setRange] = useState<DateRange | undefined>(undefined);

    function resetRange() {
      setRange(undefined);
    }

    return (
      <ReservationContext.Provider value={{ range, setRange, resetRange }}>
        {children}
      </ReservationContext.Provider>
    );
  }

  function useReservation() {
    const context = use(ReservationContext);

    if (!context) {
      throw new Error("Context was used outside Provider");
    }

    return context;
  }

  export { ReservationProvider, useReservation };
  ```

  So

  ```tsx
  const numNights =
    range?.from && range?.to ? differenceInDays(range.to, range.from) : 0;
  ```

- `const cabinPrice = numNights * (regularPrice - (discount ?? 0));` :  
  And now we have the actual Data that we need nicely computed

✅ So this part is done

Next maybe we have wondered earlier why we are passing in the `bookedDates` ❔ ↓  
`function DateSelector({ settings, bookedDates, cabin }: DateSelectorProps) { .. }`  
💡 :  
The idea is that we `block all the dates` that have been already booked so that they connot be booked again .  
For disabling dates we can set up `disabled` Prop

```tsx
"use client";

import { Cabin } from "@/types";
import { Settings } from "@/types/settings";
import {
  differenceInDays,
  isPast,
  isSameDay,
  isWithinInterval,
} from "date-fns";
import { DayPicker, DateRange } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { useReservation } from "./ReservationContext";

type BookingDates = Date[];

function isAlreadyBooked(range: DateRange | undefined, datesArr: Date[]) {
  return (
    range?.from &&
    range?.to &&
    datesArr.some((date) =>
      isWithinInterval(date, {
        start: range.from!,
        end: range.to!,
      }),
    )
  );
}

type DateSelectorProps = {
  settings: Settings;
  bookedDates: BookingDates;
  cabin: Cabin;
};

function DateSelector({ settings, bookedDates, cabin }: DateSelectorProps) {
  const { range, setRange, resetRange } = useReservation();

  // const regularPrice = 23;
  // const discount = 23;
  // const numNights = 23;
  // const cabinPrice = 23;

  const { regularPrice, discount } = cabin;
  const numNights =
    range?.from && range?.to ? differenceInDays(range.to, range.from) : 0;

  const cabinDiscount = discount ?? 0;

  const cabinPrice = numNights * (regularPrice - cabinDiscount);

  const { minBookingLength, maxBookingLength } = settings;

  return (
    <div className="flex flex-col justify-between">
      <DayPicker
        className="pt-12 place-self-center"
        mode="range"
        selected={range}
        onSelect={(selected) => setRange(selected)}
        // min={minBookingLength + 1}
        // max={maxBookingLength}
        startMonth={new Date()}
        endMonth={new Date(new Date().getFullYear() + 5, 11)}
        hidden={{ before: new Date() }}
        captionLayout="dropdown"
        numberOfMonths={2}
        disabled={(curDate) =>
          isPast(curDate) ||
          bookedDates.some((date) => isSameDay(date, curDate))
        }
      />

      <div className="flex items-center justify-between px-8 bg-accent-500 text-primary-800 h-18">
        <div className="flex items-baseline gap-6">
          <p className="flex gap-2 items-baseline">
            {cabinDiscount > 0 ? (
              <>
                <span className="text-2xl">
                  ${regularPrice - cabinDiscount}
                </span>
                <span className="line-through font-semibold text-primary-700">
                  ${regularPrice}
                </span>
              </>
            ) : (
              <span className="text-2xl">${regularPrice}</span>
            )}
            <span>/night</span>
          </p>

          {numNights ? (
            <>
              <p className="bg-accent-600 px-3 py-2 text-2xl">
                <span>&times;</span> <span>{numNights}</span>
              </p>

              <p>
                <span className="text-lg font-bold uppercase">Total</span>{" "}
                <span className="text-2xl font-semibold">${cabinPrice}</span>
              </p>
            </>
          ) : null}
        </div>

        {range?.from || range?.to ? (
          <button
            className="border border-primary-800 py-2 px-4 text-sm font-semibold"
            onClick={resetRange}
          >
            Clear
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default DateSelector;
```

- ✅ Now the days that are booked gets grayed out

- `.some()` Mehord :  
  When something is true 🔑`Once` the entire thing will become true .

🧠 Remember that if we `select a range of Dates` in 1 Cabin that will also move over to other cabins ❔  
Because those dates are saved in the `Context` .  
💀🐛 This might cause a Problem .

In order to fix that let's create a new range to display and if it contains one of the dates that is already booked  
Then will be set that to empty range.

So

```tsx
"use client";

import { Cabin } from "@/types";
import { Settings } from "@/types/settings";
import {
  differenceInDays,
  isPast,
  isSameDay,
  isWithinInterval,
} from "date-fns";
import { DayPicker, DateRange } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { useReservation } from "./ReservationContext";

type BookingDates = Date[];

function isAlreadyBooked(range: DateRange | undefined, datesArr: Date[]) {
  return (
    range?.from &&
    range?.to &&
    datesArr.some((date) =>
      isWithinInterval(date, {
        start: range.from!,
        end: range.to!,
      }),
    )
  );
}

type DateSelectorProps = {
  settings: Settings;
  bookedDates: BookingDates;
  cabin: Cabin;
};

function DateSelector({ settings, bookedDates, cabin }: DateSelectorProps) {
  const { range, setRange, resetRange } = useReservation();

  const displayRange = isAlreadyBooked(range, bookedDates) ? {} : range; ✅

  // const regularPrice = 23;
  // const discount = 23;
  // const numNights = 23;
  // const cabinPrice = 23;

  const { regularPrice, discount } = cabin;
  const numNights =
    range?.from && range?.to ? differenceInDays(range.to, range.from) : 0;

  const cabinDiscount = discount ?? 0;

  const cabinPrice = numNights * (regularPrice - cabinDiscount);

  const { minBookingLength, maxBookingLength } = settings;

  return (
    <div className="flex flex-col justify-between">
      <DayPicker
        className="pt-12 place-self-center"
        mode="range"
        selected={range}
        onSelect={(selected) => setRange(selected)}
        // min={minBookingLength + 1}
        // max={maxBookingLength}
        startMonth={new Date()}
        endMonth={new Date(new Date().getFullYear() + 5, 11)}
        hidden={{ before: new Date() }}
        captionLayout="dropdown"
        numberOfMonths={2}
        disabled={(curDate) =>
          isPast(curDate) ||
          bookedDates.some((date) => isSameDay(date, curDate))
        }
      />

      <div className="flex items-center justify-between px-8 bg-accent-500 text-primary-800 h-18">
        <div className="flex items-baseline gap-6">
          <p className="flex gap-2 items-baseline">
            {cabinDiscount > 0 ? (
              <>
                <span className="text-2xl">
                  ${regularPrice - cabinDiscount}
                </span>
                <span className="line-through font-semibold text-primary-700">
                  ${regularPrice}
                </span>
              </>
            ) : (
              <span className="text-2xl">${regularPrice}</span>
            )}
            <span>/night</span>
          </p>

          {numNights ? (
            <>
              <p className="bg-accent-600 px-3 py-2 text-2xl">
                <span>&times;</span> <span>{numNights}</span>
              </p>

              <p>
                <span className="text-lg font-bold uppercase">Total</span>{" "}
                <span className="text-2xl font-semibold">${cabinPrice}</span>
              </p>
            </>
          ) : null}
        </div>

        {range?.from || range?.to ? (
          <button
            className="border border-primary-800 py-2 px-4 text-sm font-semibold"
            onClick={resetRange}
          >
            Clear
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default DateSelector;

```
