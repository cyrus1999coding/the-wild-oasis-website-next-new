# Static Site Generation (SSG)

Now that our website is `Completely Static` let's export it as a `Static Site` through  
A proceses called 🔑`Static Site Generation` (SSG) .  
So that we could then very easily deploy it to `any Hosting Provider` `that supports Static Sites` .

They way we do `Static Site Generation` is with same command as before → `npm run build`  
However we need to change someting in the → `Root → 📄next.config.ts`

`Root → 📄next.config.ts` :

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "djhffxwuqmljzoptwygw.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/cabin-images/**",
      },
    ],
  },
  output: "export",
};

export default nextConfig;
```

- Need to specify `output` and set it to `"export"` → `output = "export"`  
  By doing this our site basically gets exported Compeletely as 🔑`Static Assets` that we can deploy anywhere .

- This will then `create a Brand New Folder` in the `Root` → `📂out` or we can rename this to `📂dist`

```md
Route (app)
┌ ○ /
├ ○ /\_not-found
├ ○ /about
├ ○ /account
├ ○ /account/profile
├ ○ /account/reservations
├ ○ /cabins
├ ● /cabins/[cabinId]
│ ├ /cabins/77
│ ├ /cabins/78
│ ├ /cabins/79
│ └ [+5 more paths]
└ ○ /icon.png

○ (Static) prerendered as static content
● (SSG) prerendered as static HTML (uses generateStaticParams)
```

❌ : If we would attemp to do this while we had some `Dynamic Routes` for example because we  
didn't use `generateStaticParmas`, or `using cookies` or ... Any reason that made any Static Routes switch to Dynamic Rendering then we would get an Error while attemping to do this .  
If we didn't do that and have some `Dynamic Routes`

✅ : Since our entire site is now Static there is no problem .

`out` :

```text
out/
├── _next/
│
├── _not-found/
│
├── about/
│
├── account/
│
├── cabins/
│
├── __next_PAGE__
├── __next_full
├── __next_head
├── __next_index
├── __next_tree
│
├── _not-found.html
├── _not-found.txt
│
├── 404.html
│
├── about.html
├── about.txt
│
├── about-1.jpg
├── about-2.jpg
│
├── account.html
├── account.txt
│
├── bg.png
│
├── cabins.html
├── cabins.txt
│
├── favicon.ico
├── icon.png
│
├── index.html
├── index.txt
│
└── logo.png
```

this `out` is what we take and deploy it to any Hosting Provider .  
🟥 Deploying Next.js app in complicated in we don't use `Vercel` .  
🟩 we'll do deploy it with `Vercel`, and with this `out` is really easy to deploy it anywhere .  
🚀 Again because there is no `Sevrer Side Code` is here now .  
Its `all Static Assests` .

We can using `live server extension` see the `📄index.html` in the `📂out`  
⛔ images doesn't work at first
✅ Every thing else is working  
✅ gives `SPA` fealing because Next.js ships some code which makes all of this works in the background .
✅ Actually in order for this to work notice how we have these `📄.txt` files also for each of the `📄.html` files if we open them up 👇

`📂out → 📄index.tsx`:

```txt
1:I[64568,["/_next/static/chunks/3uv7fut28ml8v.js","/_next/static/chunks/3lgeeyo2y_r4w.js"],"LoadingBoundaryProvider"]
2:I[28932,["/_next/static/chunks/3uv7fut28ml8v.js","/_next/static/chunks/3lgeeyo2y_r4w.js","/_next/static/chunks/3go033wfsnahn.js","/_next/static/chunks/1t2u1vf6c_yyh.js"],"default"]
3:I[78616,["/_next/static/chunks/3uv7fut28ml8v.js","/_next/static/chunks/3lgeeyo2y_r4w.js","/_next/static/chunks/3go033wfsnahn.js","/_next/static/chunks/1t2u1vf6c_yyh.js"],"default"]
4:"$Sreact.fragment"
5:I[80191,["/_next/static/chunks/3uv7fut28ml8v.js","/_next/static/chunks/3lgeeyo2y_r4w.js"],"default"]
6:I[3201,["/_next/static/chunks/3uv7fut28ml8v.js","/_next/static/chunks/3lgeeyo2y_r4w.js"],""]
7:I[80174,["/_next/static/chunks/3uv7fut28ml8v.js","/_next/static/chunks/3lgeeyo2y_r4w.js"],"Image"]
8:I[64568,["/_next/static/chunks/3uv7fut28ml8v.js","/_next/static/chunks/3lgeeyo2y_r4w.js"],"default"]

"children":[["$","li",null,{"children":["$","$L6",null,{"href":"/cabins","className":"hover:text-accent-400 text-white transition-colors","children":"Cabins"}]}],["$","li",null,{"children":["$","$L6",null,{"href":"/about","className":"hover:text-accent-400 text-white transition-colors","children":"About"}]}],["$","li",null,{"children":["$","$L6",null,{"href":"/account","className":"hover:text-accent-400 text-white transition-colors","children":"Guest area"}]}]]}]}]]}]}],["$","div",null,{"className":"flex-1 grid px-8 py-12 ","children":["$","main",null,{"classNam
```

- what we have is actually a Real `React Server Components Payload` ( our `RSC Payload` )

- We have some link to `chunks` ( Part of the `Bundle` )

- `"children":["$", ... ]` : some actual content in the form that looks very similar to `React Element` .

- This is basically what's necessary for Next.js for implement 🔑`Client-Side navigation` .  
  Make it feel that we're still on `SPA` all that code is in `📂out → 📂_next/`  
  `📂out → 📂_next/` :

  ```md
  _next/  
   • 1t8pvofOM8JB3ecoKhLm_/
  ↓ static/
  • 1t8pvofOM8JB3ecoKhLm\_/
  • chunks/
  • media/
  ```

- Why all the iamges that we Optimized using Next.js Image Component is not working ❔  
  💡 :  
  Because these images that we optimized were Optimized behind the scenes `By Vercel`  
  on the `Vercel Server` Using their own `image Optimzation API` .  
  So that `Optimzation` happens `Dynamically` on a Server which we now no longer have .  
  Therefore we can't use this `Vercel Service` anymore .
  We can fix this in 2 ways .
  1. We can choose to not optimize image at all .
  2. 🔑 Create our `own custom Loader` that will then use a different Service for example :  
     👀 : `Cloudinary` .  
     So we can write our simple `loader` which will then make our website work again .  
     Simply by optimizing the images with this service or other one ( a bit Complex ) .
    