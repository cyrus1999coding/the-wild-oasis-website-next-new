🧠 Remember that we shouldn't add manually some tags to the HTML head like title ..  
All of those should add to the `metadata object` .

```tsx
export const metadata: Metadata = {
  title: {
    template: "%s / The Wild Oasis",
    default: "Welcome / The Wild Oasis",
  },

  description:
    "Luxurios cabin hotel, located in the heart of the italian Dolomites, surronded by beatiful mountains and dark forests",
};
```

- `template: "%s The Wild Oasis ",` :  
  The `%s` will replace by the individual pages metadata .

- `description` :
  - for SEO .
  - if defined in the `RootLayout` it will become meta for all the pages .

Next.js Convention for favicon its that the image should be directly inside the `📂app → 🔑 📄icon.png`, It need to be called `📄icon` and it can be any kind of image file .  
✅🚀 And with that the image wil automatically gets active (favicon is set up ) 👇 .

```html
<link
  rel="icon"
  href="/icon.png?icon.34veptpfbkri_.png"
  sizes="163x163"
  type="image/png"
/>
```

🔑 PNG for transparent background .
