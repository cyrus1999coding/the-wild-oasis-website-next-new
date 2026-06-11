Next.js includes nice Performance Optimization for Fonts

`Slef Host` any `google fonts` that we want without that font being downloaded from google .

🟩 :

- Preventing Layout shift
- Improve Performace ( Needs to be downloaded from some google Server )
- Improve Privacy ( might be problem `GDPR Regulation` if from google fonts )

```tsx
import { Josefin_Sans } from "next/font/google";

import { Josefin_Sans } from "next/font/google";

// Configuring ( select currect subset)
const josefin = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
  // weight
});

console.log(josefin);
```

```js
{
  className: 'josefin_sans_a7657d0a-module__NSxjgW__className',
  style: {
    fontFamily: "'Josefin Sans', 'Josefin Sans Fallback'",
    fontStyle: 'normal'
  }
}
```

```tsx
<body className={`${josefin.className} 👈 bg-primary-950 min-h-screen`}>
  <header>
    <Logo />
    <Navigation />
  </header>

  <main>{children}</main>

  <footer>Copyright by The Wild Oasis</footer>
</body>
```

- 🔑 Also, We can even import owr own google phonts from our computer with `font/local` .
- `Josefin_Sans` is function
- the `classname` is matter for us which is classname that genrated by `Next.js` which will then reference the font file that we `Self Hosted` somewhere .  
  We need to use that classname in our `<body>` .
