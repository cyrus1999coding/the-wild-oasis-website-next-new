# Setting Up Supabase

Project URL : https://djhffxwuqmljzoptwygw.supabase.co

PUBLISHABLE_KEY : sb_publishable_AncfVZnrU7JxAp7gyqokEg_HEUoHw2C

Teacher 👇

> npm install @supabase/supabase.js

Supbase docs 👇

> npm install @supabase/supabase-js @supabase/ssr

🔑 `📂_lib` : Related to our JavaScript file but not really Components

```tsx
import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
);
```

- `GPT` : The `!` tells TypeScript that you're sure the environment variables exist.

`.env.local` :

```
RAPID_API_TOKEN=rc_live_8bf2f66d759d41549aa42ecb34349004

NEXT_PUBLIC_SUPABASE_URL=https://djhffxwuqmljzoptwygw.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_AncfVZnrU7JxAp7gyqokEg_HEUoHw2C
```

- ( Teacher ) If we don't use `NEXT_PUBLIC_` it will leak to the Browser
- ( GPT ) Variables that start with `NEXT_PUBLIC_ `can be accessed from both server-side and client-side code .

chat GPT :

- 🔑 Variables without `NEXT_PUBLIC_` are server-only by default .
- 🔑 Variables with `NEXT_PUBLIC_` are intentionally exposed to the browser .

🔑✅ We can use `anon` `public` or `Publishable` Key even if our Fonr-end because we activated  
 The `RLS` .  
 So we can use these Keys in our `Front-End` without worrying some to steel it .

In the Next.js we need a way of by passing the `RLS` `Policies` that we've created eariler .  
So we need to use `service-role Key`

| Key                        | Safe in Browser? | Bypasses RLS? | Purpose                           |
| -------------------------- | ---------------- | ------------- | --------------------------------- |
| **Publishable / Anon Key** | ✅ Yes           | ❌ No         | Client-side apps, public access   |
| **Secret Key**             | ❌ No            | ✅ Yes        | Server-side access                |
| **Service Role Key**       | ❌ No            | ✅ Yes        | Administrative server-side access |

`Teacher` used the `Service Role Key` 
But `Myself` did `Secret Key` for now .

Now we can `fetch Data` and even 🔑 `perform Mutations` creating guests, bookings .