# Error Handling Not Found Errors

Now let's talk about hw we can handle `not found Errors` and  
Even `Manually creating them` .

the `📄error.tsx` that we made in previous part → `📂app → 📄error.tsx`  
Should be more of a `Not Found Error` .

unlike the previous part if the user goes to → http://localhost:3000/cabins/`772`  
if user want to go to some `Route` that is `never defined` → http://localhost:3000/`test`  
Then Next.js will `automatically` gives us the → `404 | The page could not be found`

Maybe we don't want that default `Not Found Error` but our own one .  
Another convention for that is `not-found.tsx` → `📂app → 📂cabins → 📄not-found.tsx`

```tsx
import Link from "next/link";

function NotFound() {
  return (
    <main className="text-center space-y-6 mt-4">
      <h1 className="text-3xl font-semibold">
        This page could not be found :(
      </h1>
      <Link
        href="/"
        className="inline-block bg-accent-500 text-primary-800 px-6 py-3 text-lg"
      >
        Go back home
      </Link>
    </main>
  );
}

export default NotFound;
```

In Next.js `Not Found page` can actually be shown in 2 ways :

1. `Automatic` way :  
   simply if the URL doesnt't exist that we've seen eariler .

2. `Manually` trigger this `Not Fount` page by calling the `notFound()` function  
   That's what we're going to do in this case .
   going to place where we fetch the data → `📂_lib → getCabin(id)` and call that function there .

   ```js
   import { eachDayOfInterval } from "date-fns";
   import { supabase } from "./supabase";
   import { notFound } from "next/navigation"; 👈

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
   ```

   ✅ Now we get what we wanted for → http://localhost:3000/cabins/`123123`

To tae this 1 step frture we can create more personlizied error message here only for the `cabins` .  
We can create another `not-found.tsx` but in the `📂app→ 📂cabins → 📂[cabinId] → 🟩📄not-found.tsx`  
Basicallt the `Not Found Error` that only works on this Route
