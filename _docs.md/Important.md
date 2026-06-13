1. If we `delete` the `📂page → 📄layout`, It willre-created automatically .

> We must have a `Root Layout`

2. The Component name that we export from a `page.tsx` can be anything but for Convention we also use the page for the Component .

- Each `folder` is responsible for each of the `Segements` in the URL .

3. Myself : The `folder and file` name `doesn't start as Capital case` letter , but the Component like before should start with Capitla Case .

4. Forcing Next.js to Dynamically render a Route

- We can `force` Next.js to render a Route Dynamically
  - `export const dynamic = 'force-dynamic';` → from page.js
  - `export const revalidate = 0;` → from page.js
  - `{ cache: 'no-store' }` → added to a `fetch` Request in any of the 🔑`Route's Server Components`  
    ( Myself ) : Route's Server Components is kind important .
  - `noStore()` → in any of the `Route's Server Components`
