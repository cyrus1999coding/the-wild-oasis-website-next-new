import DateSelector from "@/app/_components/DateSelector";
import ReservationForm from "@/app/_components/ReservationForm";
import { BookingDates, Cabin } from "@/types";
import { Settings } from "@/types/settings";
import { getBookedDatesByCabinId, getSettings } from "../_lib/data-service";
import { auth } from "../_lib/auth";
import LoginMessage from "./LoginMessage";

type ReservationsProps = {
  cabin: Cabin;
};

async function Reservations({ cabin }: ReservationsProps) {
  const [settings, bookedDates]: [Settings, BookingDates] = await Promise.all([
    getSettings(),
    getBookedDatesByCabinId(Number(cabin.id)),
  ]);

  const session = await auth();

  return (
    <div className="grid grid-cols-2 border border-primary-800 min-h-100">
      {/* 👇 In this we going to need settings,cabin(prices) and bookings */}
      <DateSelector
        settings={settings}
        bookedDates={bookedDates}
        cabin={cabin}
      />
      {/* 👇 In this we going to need cabin */}

      {session?.user ? (
        <ReservationForm cabin={cabin} user={session.user} />
      ) : (
        <LoginMessage />
      )}
    </div>
  );
}

export default Reservations;
