# Optimizing Images With Next.js Image Component

We can also optimized `images`, which we can use Next.js to also Optimize images .

🔑🚀 `Optimize images` is hugely important ( contribute to `page size`, `loading speed` ).

`📂app → 📂components → 📄Logo.tsx` :

```tsx
import Link from "next/link";
import Image from "next/image";

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-4 z-10">
      <Image src="/logo.png" height="60" width="60" alt="The Wild Oasis logo" />
      <span className="text-xl font-semibold text-primary-100">
        The Wild Oasis
      </span>
    </Link>
  );
}

export default Logo;
```

```html
<img
  alt="The Wild Oasis logo"
  loading="lazy"
  width="60"
  height="60"
  decoding="async"
  data-nimg="1"
  style="color:transparent"
  srcset="
    /_next/image?url=%2Flogo.png&amp;w=64&amp;q=75  1x,
    /_next/image?url=%2Flogo.png&amp;w=128&amp;q=75 2x
  "
  src="/_next/image?url=%2Flogo.png&amp;w=128&amp;q=75"
/>
```

- `srcset` : Optimize this image for responsive design `serving images in multiple sizes` .
- `loading="lazy"`
- and etc.

🚀 `Image` does :

1. Automatically serve currectly sized images in Moderan format for example `webp`  
   And it will `also only do this on demand` ( Only when it's actually necessary ) .

2. Image Component prevent Layout Shift ( because it forces us to specify the exact height and width ) .

3. It also Automatically `Lazy Loads` images 🔑`only when they enter the view port` .

🔑 the `Image` is a lot complicated here we only seeing 1 of the use cases .

Anoter way of using `Image` ( `Import the image` in the file 🔑`Statically Imported image`)

```tsx
import Link from "next/link";
import Image from "next/image";
import logo from "@/public/logo.png";

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-4 z-10">
      {/* Apporach 2 */}
      <Image
        src={logo}
        alt="The Wild Oasis logo"
        height="60"
        width="60"
        quality={90}
      />
      <span className="text-xl font-semibold text-primary-100">
        The Wild Oasis
      </span>
    </Link>
  );
}

export default Logo;
```

```html
<img
  alt="The Wild Oasis logo"
  loading="lazy"
  width="163"
  height="163"
  decoding="async"
  data-nimg="1"
  style="color:transparent"
  srcset="
    /_next/image?url=%2F_next%2Fstatic%2Fmedia%2Flogo.34veptpfbkri_.png&amp;w=256&amp;q=75 1x,
    /_next/image?url=%2F_next%2Fstatic%2Fmedia%2Flogo.34veptpfbkri_.png&amp;w=384&amp;q=75 2x
  "
  src="/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Flogo.34veptpfbkri_.png&amp;w=384&amp;q=75"
/>
```

- size is no longer currect ( the original size of the image will be applied ) but still we get all this stuff right here

- This way Next.js will be able to analyze the image first and then we do not  
  Need to specify the `height` & `width` ( At least it's not gonna be mandatory )

- we can add couple more properties like the 🔑 `quality`

Appraoch 3 ( `using responsive image `) :

```tsx
import Image from "next/image";
import Link from "next/link";

import bg from "@/public/bg.png";

export default function Page() {
  return (
    <main className="mt-24">
      <Image
        src={bg}
        className="object-cover object-top" 👈

        fill
        placeholder="blur"
        quality={80}

        alt="Mountains and forests with two cabins"
      />

      <div className="relative z-10 text-center">
        <h1 className="text-8xl text-primary-50 mb-10 tracking-tight font-normal">
          Welcome to paradise.
        </h1>
        <Link
          href="/cabins"
          className="bg-accent-500 px-8 py-6 text-primary-800 text-lg font-semibold hover:bg-accent-600 transition-all"
        >
          Explore luxury cabins
        </Link>
      </div>
    </main>
  );
}
```

- `fill` : This will `fills up the entire element`  
   🔑 Needs to have `parent element` with a `valid position` so in the `Parent element` with is ithe `Layout` we'll  
   Add the `relative position` .

  ```tsx
  export default function RootLayout({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
      <AppRouterCacheProvider>
        <html lang="en">
          <body
            className={`${josefin.className} antialiased bg-primary-950 min-h-screen flex flex-col relative 👈`}
          >
            <Header />
            <div className="flex-1 px-8 py-12 relative">
              <main className="mx-auto max-w-7xl">{children}</main>
            </div>
          </body>
        </html>
      </AppRouterCacheProvider>
    );
  }
  ```

- also needs to specify `className="object-cover"`

- 🚀 Automatically the image size is reduced even without `quality` property .

- `placeholder="blur"` only works for `images that statically imported` .

- again Next.js automataically configure the size ( `width` & `height` ) of the images based on the browser width & height, also make the size of the image more few .

## Important Technique

Achiving `Responsive Image` with the Technique .

1. `Statically import` the image .

2. giving it to `src` .  
   • ✅🔑 This is already works `max-width = 100%`  
   This is image in now Responsive without having us to do anything else .

What if it's not possible to `Statically import the image` sometimes we got the `image URL` ❔ for example from a Database ❔  
💡 :  
• In that case we either have to `set the dimensions`  
• Or we need to use the `fill` Prop that we've used earlier .

```tsx
<Image
  // src={image2}

  // Pretending that getting this image from a Database for example
  // We want Fluid Responsive image .
  fill
  src="/about-2.jpg"
  alt="Family that manages The Wild Oasis"
/>
```

- 🔑 With `fill` Prop it will take the `Entire view port` and ne we need to apply that technique .  
  Like we did earlier in the `Homepage` .

• That `<Image>` Needs to be inside some container and we then basically specify the size of that container and make the `<Image>` `fit to that container` → `object-fit` .

```tsx
<div className="relative👈 col-span-2 aspect-square👈">
  <Image
    // src={image2}

    // Pretending that getting this image from a Database for example
    // We want Fluid Responsive image .
    // ⛔ placeholder="blur"
    // ⛔ quality={80}
    fill 👈
    className="object-cover"👈
    src="/about-2.jpg"
    alt="Family that manages The Wild Oasis"
  />
</div>
```

- Note that we also needs to give the container the `size` .

- Since we have an image that we don't wanna give `any dimentions`
  Instead we place those `dimensions` here on the `Paren Element` .

- ⛔ Can't `placeholder="blur"` because this image is not `Statically imported` .
- ⛔ Can't `quality={80}` because it hasn't imported before hand ( Not `Statically imported` ) .
