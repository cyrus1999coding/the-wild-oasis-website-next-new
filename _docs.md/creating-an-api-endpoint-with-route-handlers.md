# Creating an API Endpoint With Route Handlers

Buiding an `API End point` right from **Next.js** using a feature called `Route Handlers`

Creating our `API End point` in Next.js is not important anymore as it was  
Privously in the `Pages Router` .  
🔑 Because now in order to `Mutate Data` we have `Server Actions` .  
🚩 Privously in the `Pages Router` the only way to `Mutate Data` was to create `API End point`s .  
But in `App Router` is not necessary becasue with `React Server Component` Architecture  
We also have `Server Actions` now .

We can create a `Route Handler` by creating another Convention file called  
`Route.js` and this file can be in any folder that doesn't have `page.js` yet  
That's important because when a `Request` is sent to the `URL` that corresponds to the `Route Handler`  
⛔ No HTML is returned ( We cant send `HTML` and `JSON Data` at the same time ).  
✅ Instead the `Route Handler` is gonna be executed and usuallt return some `JSON` Data .

We can `export 1 or more functions` where each of them can correspond to 1 of the  
`HTML Verbs ` → `GET`, `PUT`, ...  
`📂app → 📂api → route.ts` :

```ts
export async function GET() {
  return Response.json({
    test: "test",
  });
}
```

- In order to send back a Response or even to check out the Request itself  
  This `Route Handler`s use Web Standards such as `Request` and `Response`

for creating something useful we gonna create an API Endpoint for `affiliates`,  
Where this affiliates can get Data about a cabin based on an Id passed as a parameter  
Like : http://localhost:3000/`api`/`cabins`/`90` similar to → `cabins`/[cabinsId]
So what we want is `api`/`cabins` and then some variable id

`api`/`cabins`/[cabinId]/`route.ts` :

```ts
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  console.log(request);

  const { id } = await params;
  console.log(id);

  return Response.json({
    id,
  });
}
```

```ts
 GET /api/cabins/90 200 in 2.4s (next.js: 2.4s, application-code: 14ms)
Request {
  method: 'GET',
  url: 'http://localhost:3000/api/cabins/90',
  headers: Headers {
    host: 'localhost:3000',
    connection: 'keep-alive',
    'cache-control': 'max-age=0',
    'sec-ch-ua': '"Google Chrome";v="149", "Chromium";v="149", "Not)A;Brand";v="24"',
    'sec-ch-ua-mobile': '?0',
    'sec-ch-ua-platform': '"Windows"',
    'upgrade-insecure-requests': '1',
    'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36',
    accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
    'sec-fetch-site': 'none',
    'sec-fetch-mode': 'navigate',
    'sec-fetch-user': '?1',
    'sec-fetch-dest': 'document',
    'accept-encoding': 'gzip, deflate, br, zstd',
    'accept-language': 'en-US,en;q=0.9,fa;q=0.8',
    cookie: 'Webstorm-e93fa097=d6854133-8a66-40cb-9e69-4c4cf2f02865; csrftoken=OvWDfdZs86mvBxkTGsUSFcqbhOc4OrOf',
    'x-forwarded-host': 'localhost:3000',
    'x-forwarded-port': '3000',
    'x-forwarded-proto': 'http',
    'x-forwarded-for': '::1'
  },
  destination: '',
  referrer: 'about:client',
  referrerPolicy: '',
  mode: 'cors',
  credentials: 'same-origin',
  cache: 'default',
  redirect: 'follow',
  integrity: '',
  keepalive: false,
  isReloadNavigation: false,
  isHistoryNavigation: false,
  signal: AbortSignal { aborted: false }
}
undefined
 GET /api/cabins/90 200 in 47ms
```

So something like this ↓


api`/`cabins`/[cabinId]/`route.ts` :

```ts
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
```
- 🐛 : Not working keep getting error