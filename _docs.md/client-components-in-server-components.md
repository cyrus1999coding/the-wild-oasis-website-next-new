# Client Components in Server Components

let's use `Client Components` in `Server Components`

in the → http://localhost:3000/`cabins`/`77`  
we want to show a preview of the text and a button where User can click and that will expand the text and show all of it .

For that we need some interactivity ( User clicking a button) powered by JavaScript ( In this case by React ) .  
Now we need to create a `Client Component` for that functionality .

we need to place that Component inside this Page Component → `📂cabins → 📂[cabinId] → 📄page.tsx`  
Which is a `Server Component`

❌ Error ↓

```text
You're importing a module that depends on `useState` into a React Server Component module. This API is only available in Client Components. To fix, mark the file (or its parent) with the `"use client"` directive.
```

- ✅ So in the `TextExpander` we should use the `use client` Directive  
  And with this we cross the `Server-Client Boundary` and in the `TextExpander` are now on  
  The `Client` .

- So this description ↓

  `PAGE: [cabinId]` :

  ```tsx
  <p className="text-lg text-primary-300 mb-10">
    <TextExpander>{description}</TextExpander>
  </p>
  ```

  which we recieve in the `TextExpander` ↓

  `TextExpander` :

  ```tsx
  "use client"

  function TextExpander({ children, limit = 40 }: TextExpanderProps) { ... }
  ```

  - So the Data is passed from the `Server` to the `Client` is now passing over the `Server-Client Boundary` as well .

- ✅ This is perfectly fine `Client Components` are just as valid as `Server Components`  
  Because most applications needs interactivity like this .

- 🔑 We should always when possible whenever possible move `Client Components` as low  
  Into the `Component Tree` as possible .  
  Because as we already now all `Child Components` of `Client Components` will be `Client Components` by default .  
  And so they will then `not be Server Rendered` Even if they could be rendered on the Server perfectly fine .
  And so whenever it's possible to render on the `Server` that's 🚀 preferable because that make the `Initial Page load` faster .  
  But in this case because we're on the `end of the Tree` or the 🔑`Leaf` of hte Tree  
  Because there are no more child Components in `TextExpander` .

```tsx
return (
  <span>
    {displayText}
    {isString && (
      <>
        <Button
          // className="text-primary-700 border-b border-primary-700 leading-3 pb-1"
          variant="outlined"
          color="inherit"
          onClick={() => setIsExpanded((p) => !p)}
        >
          {isExpanded ? "Show less" : "Show more"}
        </Button>
        {/* For test lets import <Logo /> Server Component into this Client Component*/}
        <Logo />
      </>
    )}
  </span>
);
```

- This time `<Logo />` is not `Server Component` Anymore but a `Client Component` because the  
  `<Logo />` doesn't have `use client` Directive which cause it :
  - In `header` it is `Server Component` .
  - In `TextExpander` it is `Client Component`, because it's used as a `Child` .  
    Because now it is `inside or below the Client-Server Boundary` .
