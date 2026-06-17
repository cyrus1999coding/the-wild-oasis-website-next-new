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