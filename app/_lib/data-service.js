import { eachDayOfInterval } from "date-fns";
import { supabase } from "./supabase";
import { notFound } from "next/navigation";

/////////////
// GET

export async function getCabin(id) {
  const { data, error } = await supabase
    .from("cabins")
    .select("*")
    .eq("id", id)
    .single();

  // For testing
  // await new Promise((res) => setTimeout(res, 1000));

  if (error) {
    console.error(error);
    notFound();
  }

  return data;
}

export async function getCabinPrice(id) {
  const { data, error } = await supabase
    .from("cabins")
    .select("regularPrice, discount")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
  }

  return data;
}

export const getCabins = async function () {
  // Simulate delay 👇
  new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 3000);
  });

  const { data, error } = await supabase
    .from("cabins")
    .select("id, name, maxCapacity, regularPrice, discount, image")
    .order("name");

  if (error) {
    console.error(error);
    throw new Error("Cabins could not be loaded");
  }

  return data;
};

// Guests are uniquely identified by their email address
export async function getGuest(email) {
  const { data, error } = await supabase
    .from("guests")
    .select("*")
    .eq("email", email)
    .single();

  console.log("data:", data);
  console.log("error:", error);

  // No error here! We handle the possibility of no guest in the sign in callback
  return data;
}

export async function getBooking(id) {
  const { data, error, count } = await supabase
    .from("bookings")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking could not get loaded");
  }

  return data;
}

export async function getBookings(guestId) {
  const { data, error, count } = await supabase
    .from("bookings")
    // We actually also need data on the cabins as well. But let's ONLY take the data that we actually need, in order to reduce downloaded data.
    .select(
      "id, created_at, startDate, endDate, numNights, numGuests, totalPrice, guestId, cabinId, cabins(name, image)",
    )
    .eq("guestId", guestId)
    .order("startDate");

  if (error) {
    console.error(error);
    throw new Error("Bookings could not get loaded");
  }

  return data;
}

// 👇 get all the dates that have already been booked
export async function getBookedDatesByCabinId(cabinId) {
  let today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  today = today.toISOString();

  // Getting all bookings
  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .eq("cabinId", cabinId)
    .or(`startDate.gte.${today},status.eq.checked-in`);

  if (error) {
    console.error(error);
    throw new Error("Bookings could not get loaded");
  }

  // Converting to actual dates to be displayed in the date picker
  const bookedDates = data
    .map((booking) => {
      return eachDayOfInterval({
        start: new Date(booking.startDate),
        end: new Date(booking.endDate),
      });
    })
    .flat();

  return bookedDates;
}

// 👇
export async function getSettings() {
  const { data, error } = await supabase.from("settings").select("*").single();

  if (error) {
    console.error(error);
    throw new Error("Settings could not be loaded");
  }

  return data;
}

// ❌ Deprecated
// export async function getCountries() {
//   try {
//     const res = await fetch(
//       "https://restcountries.com/v2/all?fields=name,flag",
//     );
//     const countries = await res.json();
//     return countries;
//   } catch {
//     throw new Error("Could not fetch countries");
//   }
// }

// ✅ New with chatgpt ( new version needs api key so i wont use it for now ) need to fix later
// export async function getCountries() {
//   const res = await fetch(
//     "https://api.restcountries.com/countries/v5?limit=1",
//     {
//       headers: {
//         Authorization: `Bearer ${process.env.RAPID_API_TOKEN}`,
//       },
//     },
//   );

//   const data = await res.json();

//   if (!Array.isArray(data)) {
//     console.error("API error response:", data);
//     return [];
//   }

//   console.log(data);

//   return data.map((country) => ({
//     name: country.names?.common ?? "",
//     flag: country.flag?.url_png ?? "",
//   }));
// }
// export async function getCountries() {
//   const response = await fetch(
//     "https://api.restcountries.com/countries/v5?response_fields=names.common,codes.alpha_2,flag.emoji&pretty=1",
//     {
//       headers: {
//         Authorization: `Bearer ${process.env.RAPID_API_TOKEN}`,
//       },
//     },
//   );

//   if (!response.ok) {
//     console.error("API failed:", response.status);
//     return [];
//   }

//   const json = await response.json();

//   // ✅ THIS is the correct array
//   const list = json?.data?.objects ?? [];

//   return list.map((country) => ({
//     name: country.names?.common ?? "",
//     flag: country.flag?.emoji ?? "",
//   }));
// }

// Mybe work ↓ maybe not for storing the images of flag inside the database i go with the simpler GPT approach ( ✅🥂 I tried that it works )
export async function getCountries() {
  const response = await fetch(
    "https://api.restcountries.com/countries/v5?response_fields=names.common,codes.alpha_2,flag.emoji&pretty=1",
    {
      headers: {
        Authorization: `Bearer ${process.env.RAPID_API_TOKEN}`,
      },
    },
  );

  if (!response.ok) {
    console.error("API failed:", response.status);
    return [];
  }

  const json = await response.json();

  const list = json?.data?.objects ?? [];

  return list.map((country) => ({
    name: country.names?.common ?? "",
    flag: `https://flagcdn.com/${country.codes?.alpha_2?.toLowerCase()}.svg`,
  }));
}

//   const data = await response.json();

//   if (!Array.isArray(data)) {
//     console.error("API error response:", data);
//     return [];
//   }

//   return data.map((country) => ({
//     name: country.names?.common ?? "",
//     flag: country.flag?.url_png ?? "",
//   }));
// }

// 👇 Typed Version
// export async function getCountries(): Promise<Country[]> {
//   try {
//     const res = await fetch(
//       "https://restcountries.com/v2/all?fields=name,flag"
//     );

//     const countries: Country[] = await res.json();

//     return countries;
//   } catch {
//     throw new Error("Could not fetch countries");
//   }
// }

/////////////
// CREATE

export async function createGuest(newGuest) {
  const { data, error } = await supabase.from("guests").insert([newGuest]);

  if (error) {
    console.error(error);
    throw new Error("Guest could not be created");
  }

  return data;
}

export async function createBooking(newBooking) {
  const { data, error } = await supabase
    .from("bookings")
    .insert([newBooking])
    // So that the newly created object gets returned!
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking could not be created");
  }

  return data;
}

//  We just needs the code inside these functions ↓
/////////////
// UPDATE

// The updatedFields is an object which should ONLY contain the updated data
export async function updateGuest(id, updatedFields) {
  const { data, error } = await supabase
    .from("guests")
    .update(updatedFields)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Guest could not be updated");
  }
  return data;
}

export async function updateBooking(id, updatedFields) {
  const { data, error } = await supabase
    .from("bookings")
    .update(updatedFields)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking could not be updated");
  }
  return data;
}

/////////////
// DELETE

export async function deleteBooking(id) {
  const { data, error } = await supabase.from("bookings").delete().eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("Booking could not be deleted");
  }
  return data;
}
