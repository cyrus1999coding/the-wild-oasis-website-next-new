# Highlighting Current Side Navigation Link

Let's use a `Next.js provided hook` (🔑usePathname) in order to highlight the current link  
in the `side navigation` .

---

Side Notes :
🔑 If we check to Component tree ↓  
⛔ We can't see any of the Component's names that we created as `Server Components`  
So no where in there we have like a `Page Component`, or `CabinList` .  
💡 That's because those are already been rendered on the `Server` .
✅ But we have `button` → which is `TextExpander` we created in the previous lecture .  
Teacher → Show exactly the name what we gave it .  
Myself → just `button`

Teacher : rendered by → hydrateRoot()  
Myself : rendered by → react-dom@19.3.0-canary-3f0b9e61-20260317

Means that this Component `TextExpander` ( `button` ) first `rendered` on the `Server`,  
And then it has been `Hydrated` on the `Client` just as we learned which was rendered by React ( 🔑 THIS Part is like what i had )

Also we have `Suspense Boundary` in the `React Component Tree` ( DevTools), where we can set it `true` or `false` → suspended : `true` or `false`  
Myself : i didn't see that → `suspended`

---

There is no way of doing these using `Server-Side Rendering`, again `Next.js provided hook` that  
Give us the current URL and so we can compare that with the URL of each of these links and mark them as `active` correspondingly .

```tsx
import { usePathname } from "next/navigation";

function SideNavigation() {
  const pathName = usePathname()

  return (
    <nav className="border-r border-primary-900">
      <ul className="flex flex-col gap-2 h-full text-lg">
        {navLinks.map((link) => (
          <li key={link.name}>
            <Link
              className="py-3 px-5 hover:bg-primary-900 hover:text-primary-100 transition-colors flex items-center gap-4 font-semibold text-primary-200"
              href={link.href}
            >
              {link.icon}
              <span>...
  )
}
```

- ❌ Since this is a Hook we get an Error → You're importing a module that depends on `usePathname` into a React Server Component module. This API is only available in Client Components. To fix, mark the file (or its parent) with the `"use client"` directive.
- ✅ So again we need to `use client` Directive

- http://localhost:3000/`account`/`reservations` → console.log(pathName); → /`account`/`reservations`
- http://localhost:3000/`account` → console.log(pathName); → /`account`

So we can have some conditional styling .

- 🔑 Sometimes we need to switch to a `Client Component` only in order to be able  
  `Using React Hooks` .

( Myself ) : 🔑 This time `SideNavigation` is shown up in the ✅ `React Devtools`  
I think previously that was because i used a MUI Component . ↓

```text
rendered by
Layout @
layout.tsx:12
hydrateRoot()
react-dom@19.3.0-canary-3f0b9e61-20260317
```
