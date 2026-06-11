# Adding Nested Routes and Pages

Now we wanna built our account section for our site .

`http://localhost:3000/account` :

- In Next.js `account` is called `Segment` .

No we want a 🔑 `Sub-route` :  
• `http://localhost:3000/account/reservations`  
• `http://localhost:3000/account/profile`

🧠 Remember that we built the `URL Structure` like this based on `our folder system` .  
So :

```
📂app → 📂account → 📂reservations
📂app → 📂account → 📂profile
```

- 🔑 Now like other folder these also need to get a `page.js` so that they become  
  `Routable` .

(Myself, Chat gpt ) :  
2 way of typing

🔑 Key idea

You should `decide where your data lives`:

Option A (static/mock data) :

```tsx
const bookings: Booking[] = [];
```

Option B (inside page from API) :

```tsx
export default async function Page() {
  const bookings: Booking[] = await getBookings();
}
```
