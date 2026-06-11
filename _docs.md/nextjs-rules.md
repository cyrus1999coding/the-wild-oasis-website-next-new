🧠 3. SUPER IMPORTANT Next.js rule

In Next.js:

```
Server-side (SAFE)
process.env.RAPID_API_TOKEN

Client-side (public only)
process.env.NEXT_PUBLIC_API_URL
```

🚀 5. Your case (correct setup)

`.env.local`

> RAPID_API_TOKEN=rc_live_xxx

`usage (server-only)`

> process.env.RAPID_API_TOKEN

⚠️ 6. Common mistake (important)

If you do this in Next.js client component:

> process.env.RAPID_API_TOKEN

👉 It becomes undefined or exposed incorrectly.

| Framework | Use                      |
| --------- | ------------------------ |
| Vite      | `import.meta.env.VITE_*` |
| Next.js   | `process.env.*`          |

Next.js env prefix rule

> NEXT*PUBLIC*

| Type       | Where it runs    |
| ---------- | ---------------- |
| Server env | Node.js (secure) |
| Client env | Browser (public) |

So Next.js forces you to be explicit.

.env.local

> NEXT_PUBLIC_API_URL=https://api.example.com

Usage in CLIENT component

```tsx
"use client";

console.log(process.env.NEXT_PUBLIC_API_URL);
```

- ✅ Works in browser
- ✅ Safe because it’s public

| Env variable              | Can be used in client? | Safe?                          |
| ------------------------- | ---------------------- | ------------------------------ |
| `NEXT_PUBLIC_*`           | ✅ yes                 | ❌ public (visible in browser) |
| normal env (`SECRET_KEY`) | ❌ no                  | ✅ safe (server only)          |
