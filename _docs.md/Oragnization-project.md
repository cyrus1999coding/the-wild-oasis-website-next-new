# Project Organization

For Components :

🟥 Apprach 1 :

`Co-locate Components` :

Saving `Inner Components` to the exact same file as the `Parent Components` .  
👀 :

```
📂app → 📂cabins
📄 page.tsx
📄 Counter.tsx 👈
```

- Since only `page.tsx` is Routable it's completely safe to do so  
  ✅localhost:3000/Counter is not accessible .

🟥 :

1. This `Counter.tsx` should now really only be used inside of this `📂cabins → page.tsx`, If we needed it in any other `page` or any other `Route`  
    Then we would still needed a `📂components` folder ( Common folder for all the components ) and then place that `Counter.tsx` there .  
   We always gonna need this `📂components` anyway

2. It doesn't make sense to have `📂components` folder where some of the Components live and then have  
   Some other components that live along the `pages` .

3. If we need multiple components in a `page` then the `📂cabins` can be very crowded .

🟩 Apprach 2 :

`Dedicated component folder` : for All Re-usable logic UI

⛔ `📂app → 📂components` : will actually `create a new Route` .  
💀 `Cause Security issue` .
✅ So we need to `📂app → 📂_components` ( make this `Private` and `opt this folder out` of the Router )

✅ We can create a `📂src` right in the `Root Directory`, that `📂src` can hold the `📂app` 👉 `📂src → 📂app`  
And the the `📂components` could then live in the `📂src` 👉 `📂src → 📂components` .  
Basically taking the `📂components` compeletely out of the `📂app` .

`📂Root → 📂public` :

- Contains the `files` like `images` for exmaple that should be loaded directly onto our website ( Accessible from everywhere ) .

`📄data-service.js` & `📄global.css` :  
`📄data-service.js` : All the function that we're gonna use later to connect to our Supabase API .

So we'll create `📂app → 📂_styles` and  
🔑 for data service `📂app → 📂_lib` ( `_lib` is Next.js Convention for some files that we need in the application but which doesn't belong to any of the components )

for project strunct we can read more on Next.js Documentation 

🔑 `import Counter from "@/app/_components/Counter";` :  
- `@` represent our Root Folder  