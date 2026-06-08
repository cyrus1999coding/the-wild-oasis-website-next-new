# Navigating Between Pages

Using the `<link>` from `Next.js`

`📂app → 📄page.tsx` :

```tsx
import Link from "next/link";

export default function Page() {
  return (
    <>
      <h1>This is wild oasis welcome to the paradise.</h1>
      <Link className="bg-rose-50" href="/cabins">
        Explore luxury cabins
      </Link>
    </>
  );
}
```

- Here instead of `to` Prop, We specify the `href` Prop .
- `Link` will apply Few Opitimization Techniques like :  
  • `Pre-fetch` all the `Route`'s that are linked on a certian `page` ( only works in `Production` ) .  
  • Each `page` will download separately as a separate `chunk` will will also improve  
   Performance again .  
  • Each `page` that we visit in Browser will `cached` right in the Browser as well  
   So it wil stored there `temporarily` so that when we move around all these pages will  
   not have to be `Re-feched` again .

Just like `React Router`, `Next.js` also provides us with some `React Hooks` for `progrematic navigation` ( ⛔ Not work on the `Page` `Components` ) .  
Because they are `Server Components` and `React Hooks` don't work there .

This `📂app → 📂components` will create new `Route` in `Next.js` app called `/components` .  
⛔ This isn't work because we don't have a `page.tsx` in there .  
✅ We'll fix that a bit ;ater when we talk about how to Organize our project
with some better `Project Architecture` .
