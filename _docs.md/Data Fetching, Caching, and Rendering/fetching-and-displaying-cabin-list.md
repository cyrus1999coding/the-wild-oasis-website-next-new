# Fetching and Displaying Cabin List

🚀 We don't need any :

- `useEffect`
- `State` to store that Data into and
- We don't even even need any `separate Data fetching libraries` in `React Server Component` .

All we do is await for `Data fetching function` right in an async function :

```tsx
export default async function Page() {
  console.log("Starting...");
  const cabins: Cabin[] = await getCabins();
  console.log(cabins);

  return ( ... )
}
```

🔑 All of this happens `right on the Server` and then `already rendered HTML` is what will be sent  
to the Browser .

🚀🧠 One of the greate thing about this Pattern (`RSC`) is that we're really close to the `Data Source` right in the `Server` .  
And many times don't even need the `API Layer` .  
In our case since we're using an `External Service`(Supabase) which relies on an API .  
We acually still do need the `API Layer` → `📂app → 📂data-service` .
But if we're using some other solution for example like `Vercel Key Value Data Storage` .  
There we could `Read the Data` `Directly` right in the `Server Component`s `without using any API Layer` .

---

Error that i get for the Image 👇

```
Invalid src prop (https://djhffxwuqmljzoptwygw.supabase.co/storage/v1/object/public/cabin-images/cabin-001.jpg) on `next/image`, hostname "djhffxwuqmljzoptwygw.supabase.co" is not configured under images in your `next.config.js`
See more info: https://nextjs.org/docs/messages/next-image-unconfigured-host
```

Any search params

o allow any search parameter, use the remote pattern object, omitting the `search` key.

`📂Root → 📄next.config.ts`

```ts
const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "assets.example.com",
        port: "",
        pathname: "/account123/**",
      },
    ],
  },
};
```

```ts
const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "djhffxwuqmljzoptwygw.supabase.co",
        port: "", // Don't need to specify
        pathname: "/storage/v1/object/public/cabin-images/**",
      },
    ],
  },
};
```

- For `Remote` `src` attr for `Image` we need to use that coming from Next.js docs
