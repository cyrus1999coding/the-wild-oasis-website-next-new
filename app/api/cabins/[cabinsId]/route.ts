import type { Cabin, BookingDates } from "@/types";
import { getCabin, getBookedDatesByCabinId } from "@/app/_lib/data-service";

export async function GET(
  request: Request,
  { params }: { params: { cabinId: string } },
) {
  const { cabinId } = params;

  try {
    const [cabin, bookedDates]: [Cabin, BookingDates] = await Promise.all([
      getCabin(Number(cabinId)),
      getBookedDatesByCabinId(Number(cabinId)),
    ]);

    return Response.json({
      cabin,
      bookedDates,
    });
  } catch (error) {
    console.error(error);

    return Response.json({ error: "Failed to fetch data" }, { status: 500 });
  }
}
