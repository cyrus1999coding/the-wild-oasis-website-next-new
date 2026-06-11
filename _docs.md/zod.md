> npm install zod

🧩 Step 2: Create a schema (this replaces “just types” for external data)

Instead of only doing:

```ts
export type Booking = { ... }
```

You define a runtime schema:

```tsx
import { z } from "zod";

export const BookingSchema = z.object({
  id: z.number(),
  guestId: z.number(),
  startDate: z.string(),
  endDate: z.string(),
  numNights: z.number(),
  totalPrice: z.number(),
  numGuests: z.number(),
  status: z.string(),
  created_at: z.string(),
  cabins: z.object({
    name: z.string(),
    image: z.string(),
  }),
});
```

🧠 Step 3: Infer TypeScript type from Zod (VERY important)

Now you DON’T manually write the type:

```ts
export type Booking = z.infer<typeof BookingSchema>;
```

👉 This means:

- Zod = single source of truth
- TypeScript type is generated automatically

🚀 Step 4: Use it when fetching data (this is the real value)

```ts
const res = await fetch("/api/bookings");
const data = await res.json();

// validate runtime data
const bookings = BookingSchema.array().parse(data);
```

🔥 What just happened?

Without Zod:

- TypeScript assumes data is correct ❌
- wrong API data can crash your UI ❌

With Zod:

- data is checked at runtime ✅
- wrong data throws error immediately ✅
- you know EXACTLY where the problem is ✅


💥 Safe version (recommended in real apps)

Instead of .parse() (which throws), use:

```ts
const result = BookingSchema.array().safeParse(data);

if (!result.success) {
  console.error(result.error);
  return;
}
```

const bookings = result.data;