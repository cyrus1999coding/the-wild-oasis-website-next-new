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
