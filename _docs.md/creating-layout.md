# Creating a Layout

We're gonna add a `Global Layout` to our application .

Each and every `Next.js` app or Website needs to have 1 `Global Layout` which we call `Root Layout` .  
🧠 Eeariler when we delete the `📂app → 📄layout.tsx` `Next.js` create 1 Automatically for us .

`📂app → 📄layout.tsx`

```tsx
export default function RootLayout() {}
```

- We can name it whatever we want tbut the convention for `Root Layout` is to call it just that .
- 🔑 This `layout` here will wrap all the application ( will apply ot every single `Route` in the app ) .  
  THerefore it needs to contain the `<hmtl>` & `<body>` Tag .  
  So the global html structure will come from this `RootLayout` for example :

  ```tsx
  export default function RootLayout() {
    return <html lang="en"></html>;
  }
  ```

  This `lang="en"` will make it to the Server sSide Rendered html .

- We don't need the `<head>` Element, Because we have some other ways of influencing this stuff that  
  Usually goes into the `<head>`

- The `<hmtl>` & `<body>` are Mandatory .

`📂app → 📄layout.tsx` :

```tsx
import Navigation from "./components/Navigation";

export default function RootLayout() {
  return (
    <html lang="en">
      <body>
        <Navigation />
      </body>
    </html>
  );
}
```

- The content of each `page` is longer been seen ❔  
  💡 Whatever is rendered in each `page` will be whatevre is returned from the `RootLayout` .  
  Right now we're returning the `<body>` & the `<Navigation />` and that's everything that apear on all the `page`s .  
  We get `content of each page` into the `layout`with concept of 🔑 `children` Prop comes into play .

The `children` Prop `during renedring` will be `populated with the child page` or even a `child layout` if it exists .

`📂app → 📄layout.tsx` :

```tsx
import Navigation from "./components/Navigation";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        <main>{children}</main>
      </body>
    </html>
  );
}
```

- 🧠 In `React Router` we had `outlet` .

- ✅ The content ( tsx returned from each `page` ) will be `children` Prop of the `RootLayout` Automatically by `Next.js` .

- 🔑 Whatever is part of the `layout` will not be Re-rendered as we `navigate` through the application .

`📂app → 📄layout.tsx` :

```tsx
import Navigation from "./components/Navigation";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        <main>{children}</main>
        <footer>Copyright by The Wild Oasis</footer>
      </body>
    </html>
  );
}
```

- 🔑 This `<footer>` & `<Navigation />` that's not in the `children` Prop are sharing  
  between all the `page`s ( Sharing the UI across the entire application ) .

- We can export some 🔑 `page` `Meta Data` from this `RootLayout` like :  
  • `pages title` ( stuff that typically go to the `<head>` Element ) .

`📂app → 📄layout.tsx` :

```tsx
import Logo from "./components/Logo";
import Navigation from "./components/Navigation";

export const metadata = {
  title: "The Wild Oasis",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header>
          <Logo />
          <Navigation />
        </header>
        <main>{children}</main>
        <footer>Copyright by The Wild Oasis</footer>
      </body>
    </html>
  );
}
```

- This `RootLayout` just like all the `page`s are something that we call `React Server Components`, So the components that run or are rendered right on the `Server` .
