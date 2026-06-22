import type { Cabin } from "@/types/cabin";

export type BookingStatus = "confirmed" | "checked-in" | "checked-out";

// Full booking (when you fetch one booking with full cabin data)
export type Booking = {
  id: number;
  guestId: number;
  cabinId: number;
  startDate: string;
  endDate: string;
  numNights: number;
  totalPrice: number;
  numGuests: number;
  status: BookingStatus;
  created_at: string;

  cabins: Cabin; // ← must be "cabins" to match Supabase
};

export type BookingDates = {
  startDate: string;
  endDate: string;
}[];

// For the list view (what your current query returns)

// export type BookingListItem = {
//   id: number;
//   guestId: number;
//   cabinId: number;
//   startDate: string;
//   endDate: string;
//   numNights: number;
//   totalPrice: number;
//   numGuests: number;
//   status: BookingStatus;
//   created_at: string;
//   cabins: Pick<Cabin, "name" | "image">;   // ← also "cabins"
// };

// ✅ FIX OPTION A (recommended)

export type BookingListItem = {
  id: number;
  created_at: string;
  startDate: string;
  endDate: string;
  numNights: number;
  numGuests: number;
  totalPrice: number;
  guestId: number;
  cabinId: number;
  cabins: {
    name: string;
    image: string;
  };
};
export type ReservationBooking = Omit<BookingListItem, "cabins"> & {
  cabins: {
    name: string;
    image: string;
  }[];
};

// Date range for UI
export type BookingDateRange = {
  startDate: Date | null;
  endDate: Date | null;
};
