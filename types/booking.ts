import type { Cabin } from "@/types/cabin";

export type Booking = {
  id: number;
  guestId: number;
  startDate: string;
  endDate: string;
  numNights: number;
  totalPrice: number;
  numGuests: number;
  status: string;
  created_at: string;
  cabins: Cabin;
};

export type BookingDate = Date;

export type BookingDates = BookingDate[];
