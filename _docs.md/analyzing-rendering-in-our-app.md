# Analyzing Rendering in Our App

To see how each Route is rendered we need to `build` the site using `build` Command .

```md
Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /about
├ ○ /account
├ ○ /account/profile
├ ○ /account/reservations
├ ○ /cabins
├ ƒ /cabins/[cabinId]
└ ○ /icon.png


○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand
```

- `ƒ /cabins/[cabinId]` :  
  is `Dynamic Route` because it has the `Dynamic Semgent`, and the  
  `cabinId` can not be known by Next.js at `build time`  
  So Next.js doesn't know which possible id can be visit on our page .  
  Therefore it will not run this URL → http://localhost:3000/cabins/`123123`  
  And `Pre-render the HTML` as `the Static Content` .  
  💡 :  
  There is a way we can tell it which `Id`s might actually exist .  
  So this is why Next.js count that as a `Dynamic Route` . 

- When we deploy ur app to `Vercel` all of these stuff happens automatically behind the scenes . 